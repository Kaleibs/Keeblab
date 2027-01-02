// Captura lo que suena de verdad al pulsar las teclas del teclado 3D, con el teclado físico
// o con un clic del ratón: la salida del motor después del compresor y del panorama
// estéreo, tal y como llega a los altavoces. No genera ningún sonido: solo escucha.
// Playwright pulsa y suelta las teclas; la tecla se hunde con su animación.
(() => {
  if (window.__rig) return true;
  const rig = window.__rig = { chunks: [], rec: false, m: new Map() };
  // La escucha corre en el hilo de audio (AudioWorklet): el 3D puede ocupar el hilo
  // principal sin que se pierdan muestras. Los bloques llegan en orden por el puerto.
  const TAP = `class Tap extends AudioWorkletProcessor{
    constructor(){super();this.on=false;this.port.onmessage=e=>{if(e.data==="flush")this.port.postMessage("flushed");else this.on=e.data}}
    process(inputs){const x=inputs[0];if(this.on){const z=new Float32Array(128);
      this.port.postMessage([x&&x[0]?x[0].slice():z,x&&x[1]?x[1].slice():x&&x[0]?x[0].slice():z])}return true}}
    registerProcessor("keeblab-tap",Tap)`;
  rig.install = async () => {
    if (rig.tap) return true;
    const ctx = keyAudio.ctx;
    // Desde file:// un blob no carga como módulo; una URL data: sí, y también desde http.
    await ctx.audioWorklet.addModule("data:text/javascript," + encodeURIComponent(TAP));
    const tap = new AudioWorkletNode(ctx, "keeblab-tap", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: "explicit" });
    const mute = ctx.createGain(); mute.gain.value = 0;
    keyAudio.out.connect(tap); tap.connect(mute); mute.connect(ctx.destination);
    tap.port.onmessage = e => { if (e.data === "flushed") rig.flushed?.(); else if (rig.rec) {
      rig.chunks.push(e.data);
      if (rig.primed && rig.chunks.length * 128 >= rig.sr * .03) rig.primed()
    } };
    rig.tap = tap; rig.sr = ctx.sampleRate;
    // Guarda la última pulsación: la aplicación la borra de K3.press al acabar la animación y,
    // con fotogramas lentos, un sondeo podría no llegar a verla suelta.
    const press = press3D;
    press3D = function (id, down, ...rest) { const q = press(id, down, ...rest); if (down && q) rig.last = q; return q };
    return true
  };
  // Espera 30 ms de audio real antes de enviar el evento. Si el primer bloque
  // ya contiene el golpe, cut lo puede confundir con la cola de la tecla anterior.
  rig.arm = async () => {
    rig.chunks = []; rig.rec = true; rig.last = null;
    try {
      await new Promise((resolve, reject) => {
        const timer = setTimeout(() => reject(Error("AudioWorklet sin muestras")), 10000);
        rig.primed = () => { clearTimeout(timer); resolve(); rig.primed = null };
        rig.tap.port.postMessage(true)
      });
      return true
    } finally { rig.primed = null }
  };
  rig.stop = async () => {
    rig.tap.port.postMessage(false);
    await new Promise(r => { rig.flushed = r; rig.tap.port.postMessage("flush") });
    rig.rec = false;
    const n = rig.chunks.reduce((a, c) => a + c[0].length, 0), L = new Float32Array(n), R = new Float32Array(n);
    let o = 0;
    for (const [a, b] of rig.chunks) { L.set(a, o); R.set(b, o); o += a.length }
    rig.L = L; rig.R = R; rig.chunks = [];
    return n / rig.sr
  };
  function spectrum(x, sr, tail = false) {
    const N = 8192, re = new Float64Array(N), im = new Float64Array(N), n = Math.min(N, x.length);
    // El tramo empieza en silencio y el golpe llega en los primeros milisegundos: una ventana de Hann
    // completa lo borraba y medía casi solo la cola. Basta con un fundido de salida. Para medir solo
    // la cola (tail), como en el traqueteo, sí interesa la ventana completa.
    for (let i = 0; i < n; i++) re[i] = x[i] * (tail ? .5 - .5 * Math.cos(2 * Math.PI * i / n) : .5 + .5 * Math.cos(Math.PI * i / n));
    for (let i = 1, j = 0; i < N; i++) { let b = N >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]] } }
    for (let len = 2; len <= N; len <<= 1) {
      const a = -2 * Math.PI / len;
      for (let i = 0; i < N; i += len) for (let k = 0; k < len / 2; k++) {
        const c = Math.cos(a * k), s = Math.sin(a * k), p = i + k + len / 2;
        const xr = re[p] * c - im[p] * s, xi = re[p] * s + im[p] * c;
        re[p] = re[i + k] - xr; im[p] = im[i + k] - xi; re[i + k] += xr; im[i + k] += xi
      }
    }
    const P = new Float64Array(N / 2);
    for (let i = 0; i < N / 2; i++) P[i] = re[i] * re[i] + im[i] * im[i];
    return P
  }
  const bandOf = (P, sr, lo, hi) => { let s = 0; for (let i = Math.ceil(lo * 8192 / sr); i < Math.min(P.length, hi * 8192 / sr); i++) s += P[i]; return s };
  // Ponderación A (IEC 61672), más próxima a la sonoridad percibida que la RMS plana.
  const aWeight = f => { const f2 = f * f, ra = 12194 ** 2 * f2 * f2 / ((f2 + 20.6 ** 2) * Math.sqrt((f2 + 107.7 ** 2) * (f2 + 737.9 ** 2)) * (f2 + 12194 ** 2)); return ra * ra * 1.585 };
  // Métricas de un tramo estéreo. La energía suma L² + R², que no depende del panorama;
  // el espectro usa L + R, cuya forma tampoco cambia con él.
  function metrics(L, R, sr) {
    const n = L.length, mono = new Float32Array(n);
    let e = 0, late = 0, peak = 0, at = 0, top = 0;
    for (let i = 0; i < n; i++) {
      const p = L[i] * L[i] + R[i] * R[i]; mono[i] = L[i] + R[i]; e += p;
      if (i > sr * .025) late += p;
      if (p > peak) { peak = p; at = i }
      top = Math.max(top, Math.abs(L[i]), Math.abs(R[i]));
    }
    peak = Math.sqrt(peak);
    let first = 0, acc = 0, t95 = 0;
    for (let i = 0; i < n; i++) if (Math.sqrt(L[i] * L[i] + R[i] * R[i]) > peak * .1) { first = i; break }
    for (let i = 0; i < n; i++) if ((acc += L[i] * L[i] + R[i] * R[i]) >= .95 * e) { t95 = (i + 1) * 1000 / sr; break }
    const P = spectrum(mono, sr);
    let total = 0, c = 0, wa = 0;
    for (let i = 1; i < P.length; i++) { const f = i * sr / 8192; total += P[i]; c += P[i] * f; wa += P[i] * aWeight(f) }
    return {
      P, sr, mono,
      rms: 10 * Math.log10(e / n + 1e-20), rmsA: 10 * Math.log10(e / n * wa / total + 1e-20), peak: top, t95,
      attack: (at - first) * 1000 / sr, centroid: c / total, hf: bandOf(P, sr, 4000, sr / 2) / total,
      lowMid: bandOf(P, sr, 200, 700) / total, low: bandOf(P, sr, 150, 400) / total, late: late / e
    }
  }
  const strip = m => m && Object.fromEntries(Object.entries(m).filter(([k]) => !["P", "mono"].includes(k)));
  // Separa la pulsación y la liberación de una toma grabada: cada buffer dura 210 ms y
  // la tecla se mantiene 300 ms, así que entre los dos hay silencio digital.
  rig.cut = async (name, win = .215) => {
    await rig.stop();
    const { L, R, sr } = rig, thr = 1e-5, len = Math.round(sr * win);
    const loud = i => Math.abs(L[i]) + Math.abs(R[i]) > thr;
    // La escucha llega con unos milisegundos de retraso: si la grabación empieza con la cola
    // de la tecla anterior, se salta hasta 20 ms de silencio antes de buscar el nuevo golpe.
    let on = 0, quiet = 0;
    if (loud(0)) { while (on < L.length && quiet < sr * .02) { quiet = loud(on) ? 0 : quiet + 1; on++ } }
    while (on < L.length && !loud(on)) on++;
    if (on >= L.length) throw Error("sin sonido: " + name);
    // Retorno: el siguiente ataque, 13 dB más que 3 ms antes en bloques de 1 ms, aunque
    // la cola de la pulsación siga sonando (un clic de ratón suelta la tecla a los 102 ms).
    const n = Math.max(1, Math.round(sr * .001)), energy = i => { let e = 0; for (let j = i; j < i + n && j < L.length; j++) e += L[j] * L[j] + R[j] * R[j]; return e / n };
    let pk = 0; for (let i = on; i < on + len && i < L.length; i += n) pk = Math.max(pk, energy(i));
    const floor = Math.max(thr * thr, pk * 1e-5); // a menos de 50 dB del golpe: no una ondulación de la cola
    // Un retorno que crece sobre la cola tarda unos milisegundos: se compara con 3 ms antes.
    let up = on + len;
    const back = [energy(up - 3 * n), energy(up - 2 * n), energy(up - n)];
    while (up < L.length) { const e = energy(up); if (e > floor && e > back[0] * 20) break; back.shift(); back.push(e); up += n }
    while (up > on + len && loud(up - 1) && energy(up - n) < energy(up)) up--;
    const seg = s => s < L.length ? metrics(L.subarray(s, Math.min(L.length, s + len)), R.subarray(s, Math.min(R.length, s + len)), sr) : null;
    const res = { press: seg(on), release: seg(up) };
    rig.m.set(name, res);
    return { press: strip(res.press), release: strip(res.release) }
  };
  rig.band = (name, lo, hi, which = "press") => { const m = rig.m.get(name)[which]; return bandOf(m.P, m.sr, lo, hi) };
  // Diferencia entre los espectros de dos pulsaciones, cada uno con energía 1: 0 es el mismo sonido y 1, nada en común.
  rig.diff = (a, b) => {
    const [P, Q] = [a, b].map(n => rig.m.get(n).press.P), sum = X => X.reduce((s, v, i) => i ? s + v : 0, 0), p = sum(P), q = sum(Q);
    let d = 0; for (let i = 1; i < P.length; i++) d += Math.abs(P[i] / p - Q[i] / q);
    return d / 2
  };
  // Energía 1,8-4 kHz entre 4 y 30 ms después del inicio: el traqueteo del cable del estabilizador.
  rig.rattle = name => {
    const m = rig.m.get(name).press, y = new Float32Array(m.mono.length);
    y.set(m.mono.subarray(Math.round(m.sr * .004), Math.round(m.sr * .03)));
    return bandOf(spectrum(y, m.sr, true), m.sr, 1800, 4000)
  };
  // Grabación continua para los WAV: mezcla a mono y remuestrea lo capturado (no sintetiza nada).
  rig.export = async rate => {
    await rig.stop();
    const { L, R, sr } = rig, n = L.length;
    const src = new AudioBuffer({ length: n, numberOfChannels: 2, sampleRate: sr });
    src.copyToChannel(L, 0); src.copyToChannel(R, 1);
    const off = new OfflineAudioContext(1, Math.ceil(n * rate / sr), rate), node = off.createBufferSource();
    node.buffer = src; node.connect(off.destination); node.start();
    const x = (await off.startRendering()).getChannelData(0);
    let peak = 0; const pcm = new Int16Array(x.length);
    for (let i = 0; i < x.length; i++) { peak = Math.max(peak, Math.abs(x[i])); pcm[i] = Math.max(-32768, Math.min(32767, Math.round(x[i] * 32767))) }
    const bytes = new Uint8Array(pcm.buffer); let bin = "";
    for (let i = 0; i < bytes.length; i += 32768) bin += String.fromCharCode(...bytes.subarray(i, i + 32768));
    return { b64: btoa(bin), peak }
  };
  // Configuración del teclado que se va a pulsar (la misma que aplica el selector de modelos)
  // y nuevo montaje del 3D, como al elegir un modelo en la aplicación.
  rig.set = spec => {
    const i = PRESETS.findIndex(p => p[1] === spec.board);
    if (i < 0) throw Error("modelo " + spec.board);
    replaceSt(presetState(i, 0, st));
    if (spec.sw) { const sw = BASE_SW.find(s => s.name === spec.sw); if (!sw) throw Error("switch " + spec.sw); st.sw = sw }
    Object.assign(st, spec.set || {}, { mode: "3d" });
    K3.refit = true; render();
    // Cada medida empieza con la toma de la primera pulsación de esa tecla.
    keyAudio.lastId = null;
    // Cada pulsación usa otra toma: al comparar un factor del teclado se parte siempre de la misma.
    keyAudio.take = 0;
    document.activeElement?.blur?.();
    return true
  };
  const capOf = id => { let obj = null; K3.group?.traverse(o => { if (!obj && o.userData.kid === id) obj = o }); return obj };
  rig.ready = ids => !!(K3.ok && K3.group && !K3.pending && !K3.asm && ids.every(id => K3.keyMap?.has(id) && capOf(id)));
  // Punto de la pantalla sobre la cara superior de una keycap, para pulsarla con el ratón.
  rig.screenOf = id => {
    const obj = capOf(id); if (!obj) return null;
    const box = new THREE.Box3().setFromObject(obj), c = box.getCenter(new THREE.Vector3());
    c.y = box.max.y; c.project(K3.cam);
    const r = K3.r.domElement.getBoundingClientRect();
    return [r.left + (c.x + 1) / 2 * r.width, r.top + (1 - c.y) / 2 * r.height]
  };
  rig.released = id => rig.last?.id === id && !rig.last.down;
  rig.down = id => !!K3.press?.get(id)?.down;
  return true
})()
