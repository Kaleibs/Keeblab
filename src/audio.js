// Banco local de pulsaciones, con reserva sintética para errores de red.
// Retornos independientes, grabados o modelados. El audio sólo se abre con un gesto del usuario.
const keyAudio={on:false,cache:new Map(),voices:new Set(),serial:0};
function loadStrikes(){
  if(keyAudio.loading)return keyAudio.loading;
  const tag=$("#strikes");
  keyAudio.loading=(async()=>{
    const bytes=tag.dataset.src?
      await fetch(tag.dataset.src).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}):
      Uint8Array.from(atob(tag.textContent),c=>c.charCodeAt(0)).buffer;
    // 3 grupos de once muestras PCM mono de 44,1 kHz, prefijadas con su longitud.
    const view=new DataView(bytes),bank=[];
    let pos=0;
    for(let k=0;k<33;k++){
      const n=view.getUint16(pos,true);pos+=2;
      if(!n||n>5292)throw Error();
      const clip=new Float32Array(n);
      for(let i=0;i<n;i++,pos+=2)clip[i]=view.getInt16(pos,true)/32768;
      bank.push(clip)
    }
    const data=new Uint8Array(bytes,pos),end=data.indexOf(10);
    if(end<0||end>10000)throw Error("Invalid sample header");
    const directory=JSON.parse(new TextDecoder().decode(data.subarray(0,end)));
    const pcm=data.subarray(end+1),expand=Float32Array.from({length:256},(_,i)=>
      Math.sign(i-128)*Math.expm1(Math.abs(i-128)*Math.log(256)/127)/255);
    const packs=new Map();
    for(const [name,slots] of Object.entries(directory)){
      const pack={};
      for(const [slot,[offset,n]] of Object.entries(slots)){
        if(offset<0||n<1||n>2880||offset+n>pcm.length)throw Error("Invalid sample range");
        pack[slot]=Float32Array.from(pcm.subarray(offset,offset+n),v=>expand[v])
      }
      packs.set(name,pack)
    }
    keyAudio.packs=packs;
    keyAudio.bank=bank;keyAudio.cache.clear()
  })().catch(()=>{keyAudio.loading=null});
  return keyAudio.loading
}
// tono del conjunto, corte (Hz), resonancia de la caja (Hz), duración relativa
const BOARD_AUDIO=new Map([
  ["Yunzii AL80",             [.84, 3650, 330, .86]],
  ["Yunzii B75 Pro",          [.93, 5120, 448, .78]],
  ["Yunzii AL71 (68%)",       [1.01,6900, 526, .94]],
  ["Akko 5075B Plus",         [.92, 4750, 392, .78]],
  ["Akko 3068B Plus",         [1.07,7800, 585,1.14]],
  ["Razer BlackWidow V4 75%", [.99, 6400, 440, .79]],
  ["Razer BlackWidow V3",     [1,   9950, 615,1.13]],
  ["Razer Huntsman Mini",     [1.12,8250, 628, .66]],
  ["Razer Huntsman V3 Pro TKL",[1.08,8650,524, .79]],
  ["Razer Huntsman V3 Pro Mini",[1.15,9700,674,.73]],
  ["AULA F75",                [.86, 3900, 325, .75]],
  ["AULA F75 Max",            [.89, 4280, 375, .80]],
  ["Wooting 60HE",            [1.07,8600, 590,1.04]],
  ["Wooting 80HE",            [.98, 6850, 438, .82]]
]);
// Solo enlaces. El vídeo identifica su propio montaje aunque se cambie el switch.
// [id, descripción del switch en el vídeo, segundo inicial opcional]
const BOARD_VIDEOS=new Map([
  ["Yunzii AL80",["-cJyCWQmfnc","Cocoa Cream V2"]],
  ["Yunzii B75 Pro",["W2hgN7grVXE","Milk",106]],
  ["Yunzii AL71 (68%)",["BjPvItlwCmk","Crystal White"]],
  ["Akko 5075B Plus",["n8gcLIyMNUQ","Black & Silver · V3 Cream Yellow Pro / Blue Pro"]],
  ["Akko 3068B Plus",["9SH6FB7TOsE","Jelly Black"]],
  ["Razer BlackWidow V4 75%",["txhcD_uL124","Orange"]],
  ["Razer BlackWidow V3",["ge2e3I_Ety8","Green"]],
  ["Razer Huntsman Mini",["eJtlMc_Ig0w","Linear Optical Red"]],
  ["Razer Huntsman V3 Pro TKL",["3JvhgI-rv8A","",840]],
  ["Razer Huntsman V3 Pro Mini",["txe6DKJ1kmE","",296]]
]);
const SWITCH_VIDEOS=new Map([
  ["Yunzii Cocoa Cream V2",["GEt4Gl10No0","Yunzii AL68"]],
  ["Yunzii Milk",["7cTmTqjgMXs","KBD67 Lite / MonsGeek M3",109]],
  ["Akko V3 Cream Yellow Pro",["vUoHgR3UYiw","GMK67"]],
  ["Razer Green",["83C1GMDtJeA","BlackWidow V3 TKL"]]
]);
function audioReference(link,video,label,en){
  link.hidden=!video;
  if(!video){link.removeAttribute("href");link.textContent="";return}
  const [id,detail,start]=video;
  link.href="https://www.youtube.com/watch?v="+id+(start?"&t="+start+"s":"");
  link.textContent=label+(detail?" · "+detail:"");
  link.title=en?"YouTube reference only. The preview uses local audio.":"Referencia de YouTube. La preescucha usa audio local."
}
const STOCK_AUDIO=new Map([
  ["Cherry MX Black","mxblack"],["Kailh Box Navy","boxnavy"],
  ["NovelKeys Cream","cream"],["Drop Invyr Holy Panda","holypanda"],
  ["Razer Green","green"],["Akko CS Lavender Purple","lavender"]
]);
function sampleFor(state){
  const sw=state.sw;
  if(state.caseModel==="SteelSeries Apex Pro TKL"&&sw.brand==="SteelSeries"&&sw.name==="OmniPoint 2.0")return "apex";
  return STOCK_AUDIO.get(sw.brand+" "+sw.name)
}
function recordedSwitch(sw){
  return sw.brand==="Cherry"&&["MX Red","MX Brown","MX Blue"].includes(sw.name)
}
function soundCaption(state){
  const en=I18N.lang==="en",name=sampleFor(state),sw=state.sw;
  if(localRecording(state))return en?"Your recording · modeled release":"Tu grabación · retorno simulado";
  if(!keyAudio.bank&&keyAudio.on)return en?"Synthesized":"Sintetizado";
  if(name==="apex")return en?"Apex Pro TKL V2 sample · modeled release":"Muestra del Apex Pro TKL V2 · retorno simulado";
  if(name==="green")return en?"Green sample from BlackWidow Elite · modeled release":"Muestra Green de BlackWidow Elite · retorno simulado";
  if(name==="lavender")return en?"Akko Lavender sample · modeled release":"Muestra Akko Lavender · retorno simulado";
  if(name)return en?"Switch samples · modeled case":"Muestras del switch · carcasa simulada";
  if(recordedSwitch(sw))return en?"Recorded press · modeled release":"Pulsación grabada · retorno simulado";
  return (en?"Simulation":"Simulación")+(state.caseModel?" · "+state.caseModel:"")
}
// Las muestras personales nunca se incluyen en un enlace o un archivo .keeblab.
const ownAudio=new Map();
function recordingId(s){
  return "keeblab-clip-"+JSON.stringify([s.caseModel||s.kit||s.size,s.material,s.sw.brand,s.sw.name])
}
function localRecording(s){
  const id=recordingId(s);
  if(!ownAudio.has(id)){
    let clip=null;
    try{
      const data=store.get(id,null);
      if(typeof data==="string"&&data.length<=15000){
        const bytes=Uint8Array.from(atob(data),c=>c.charCodeAt(0));
        if(bytes.length&&!(bytes.length%2))clip=Float32Array.from(new Int16Array(bytes.buffer),v=>v/32768)
      }
    }catch{}
    ownAudio.set(id,clip)
  }
  return ownAudio.get(id)
}
async function importStrike(file){
  if(!file)return;
  const en=I18N.lang==="en",id=recordingId(st);
  try{
    if(file.size>3000000)throw Error();
    const buffer=await new OfflineAudioContext(1,1,24000).decodeAudioData(await file.arrayBuffer());
    if(buffer.duration>10)throw Error();
    const samples=buffer.getChannelData(0),abs=samples.map(Math.abs),peak=abs.reduce((m,x)=>Math.max(m,x),0);
    if(!(peak>.002))throw Error();
    const start=Math.max(0,abs.findIndex(x=>x>peak*.09)-44);
    const clip=samples.slice(start,start+4800);
    if(clip.length<240)throw Error();
    for(let i=0;i<clip.length;i++)clip[i]*=.74/peak*Math.min(1,i/20,(clip.length-i-1)/240);
    const pcm=Int16Array.from(clip,x=>Math.round(x*32767));
    const saved=store.set(id,btoa(String.fromCharCode(...new Uint8Array(pcm.buffer))));
    ownAudio.set(id,clip);keyAudio.cache.clear();
    if(recordingId(st)===id){soundUI();if(keyAudio.on)previewSwitch(st)}
    if(!saved)toast(en?"Recording kept for this session only":"Grabación disponible solo en esta sesión")
  }catch{toast(en?"Choose a clear, isolated key press (up to 10 seconds, 3 MB).":"Elige una pulsación aislada y clara (máximo 10 s y 3 MB).")}
}
function initRecording(){
  const file=$("#strikeFile"),reset=$("#strikeClear");
  if(I18N.lang==="en"){
    $("#ownStrike summary").textContent="Use my own recording";
    $("#ownStrike p").textContent="Choose one clean press without music (max 10 s, 3 MB). The first 200 ms of the strike stay on this device for this keyboard and switch.";
    $("#strikeChoose").textContent="Choose audio";reset.textContent="Reset"
  }
  $("#strikeChoose").onclick=()=>file.click();
  file.onchange=()=>{importStrike(file.files[0]);file.value=""};
  reset.onclick=()=>{
    try{localStorage.removeItem(recordingId(st))}catch{}
    ownAudio.delete(recordingId(st));keyAudio.cache.clear();soundUI()
  }
}
function soundUI(){
  const en=I18N.lang==="en",label=en?"Sound":"Sonido";
  const hint=$("#swAudioLabel");
  if(hint)hint.textContent=soundCaption(st);
  $("#strikeClear").hidden=!localRecording(st);
  const swName=st.sw.brand+" "+st.sw.name;
  audioReference($("#boardRecording"),BOARD_VIDEOS.get(st.caseModel),
    (en?"YouTube reference · ":"Referencia de YouTube · ")+st.caseModel,en);
  audioReference($("#switchRecording"),SWITCH_VIDEOS.get(swName),
    (en?"YouTube · Same switch · ":"YouTube · Mismo switch · ")+swName,en);
  for(const id of ["keySound","tsSound"]){
    const button=$("#"+id),board=id==="keySound"&&K3.cmp?[K3.cmp.a,K3.cmp.b][K3.cmp.side||0]:st,sw=board.sw;
    button.setAttribute("aria-pressed",String(keyAudio.on));
    button.querySelector("span").textContent=label;
    button.title=label+" · "+sw.brand+" "+sw.name+(keyAudio.on?" · "+soundCaption(board):"");
    button.setAttribute("aria-label",button.title)
  }
}
async function previewSwitch(state){
  const token=++keyAudio.serial;
  if(!unlockSound())return;
  await loadStrikes();
  if(!keyAudio.on||token!==keyAudio.serial)return;
  soundUI();
  toast(state.sw.brand+" "+state.sw.name+" · "+soundCaption(state));
  playKey(state,"a",false,false);playKey(state,"a",false,true,.116)
}
function setSound(on){
  keyAudio.on=on;store.set("keeblab-sound",on);soundUI();
  if(!on){++keyAudio.serial;silenceKeys()}
}
function initKeyAudio(){
  initRecording();
  keyAudio.on=store.get("keeblab-sound",false)===true;
  soundUI();
  for(const button of [$("#keySound"),$("#tsSound")])button.onclick=e=>{
    if(e.detail)button.blur();
    setSound(!keyAudio.on);
    if(keyAudio.on){
      const c=button.id==="keySound"&&K3.cmp;
      previewSwitch(c?(c.side?c.b:c.a):st)
    }
  }
}
function silenceKeys(){
  for(const v of keyAudio.voices){v.stop();v.disconnect()}
  keyAudio.voices.clear()
}
function soundUnavailable(){
  if(!keyAudio.on)return;
  keyAudio.on=false;soundUI();store.set("keeblab-sound",false);
  toast(I18N.lang==="en"?"Audio unavailable in this browser":"Audio no disponible en este navegador")
}
function unlockSound(){
  if(!keyAudio.on)return false;
  try{
    if(!keyAudio.ctx){
      const ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});
      const out=ctx.createDynamicsCompressor();
      out.threshold.value=-13;out.ratio.value=5;out.attack.value=.002;out.release.value=.075;
      out.connect(ctx.destination);
      Object.assign(keyAudio,{ctx,out})
    }
    const ctx=keyAudio.ctx;
    if(ctx.state!=="running")ctx.resume().catch(soundUnavailable);
    if(!keyAudio.loading)loadStrikes().then(soundUI);
    return true
  }catch{soundUnavailable();return false}
}

// Ajustes auditivos relativos. No son mediciones de laboratorio.
// Elegir una familia acústica antes de ajustar el tono. Cada grupo tiene
// ataques separados y las vueltas se toman de otra grabación.
function voiceOf(sw){
  const name=sw.name,t=sw.type,silent=/^(SL|ST)$/.test(t)||/silent|silencioso|phoenix|fairy|zilents|roselios|boba u4$|deep sea|dolphin|frozen/i.test(name);
  const tactile=["T","ST"].includes(t),force=Number(sw.force)||50,travel=Number(sw.travel)||4;
  const bar=t==="C"&&/box/i.test(name);
  const dark=/oil king|ink black|milky|rosewood|morandi|u4|black lotus|nixie|matcha|black pro|reaper|wisteria|gateron yellow/i.test(name);
  const crisp=/speed|silver|xinhai|hyacinth|jade|mirror|baby kangaroo|ice|clear|white|piano/i.test(name);
  const creamy=/cream|milk|kang white|smoothie|sakura|banana|mint|macchiato|gift|pom|botany|mocha/i.test(name);
  const magnetic=t==="HE"||t==="AO",optical=/optical|óptico|opx/i.test(name);
  let hash=37;
  for(const c of sw.brand+" "+name)hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
  let pack=t==="EC"?"topre":bar?"boxnavy":t==="C"?(/green/i.test(name)?"green":"mxblue"):
    tactile?(/lavender|purple|ocean|lilac/i.test(name)?"lavender":/brown|orange|copper/i.test(name)?"mxbrown":"holypanda"):
    magnetic||optical?(crisp?"turquoise":"apex"):dark?"blackink":creamy?"cream":crisp?"turquoise":
    /red|pink|rose/i.test(name)?"redink":force>=58?"mxblack":"alpaca";
  const pitch=(dark?.79:creamy?.90:crisp?1.13:t==="EC"?.91:magnetic?1.06:1)*
    (1+(.5-(hash%97)/97)*.096+(4-travel)*.057-(force-50)*.0027);
  const cutoff=silent?1250:dark?3270:creamy?4650:crisp?10200:t==="C"?11000:sw.housing==="c"?9050:6800;
  return {pack,pitch,cutoff,silent,bar,magnetic,travel,tactile,force,hash}
}
// En los bancos 5, 6 y 7 son Enter, Espacio y Retroceso. Solo Enter usa 5.
// El Enter ISO comparte el golpe base con ANSI, con una cavidad y unos apoyos distintos.
// [ranura, frecuencia relativa, caída en ms, intervalo entre apoyos en ms, corte relativo]
const WIDE_KEYS={
  space:     [6,.52,19,3.8,.72],
  enterAnsi: [5,.84,12,2.1,.94],
  enterIso:  [5,.73,15,2.9,.84],
  bksp:      [7,.93,10,1.7,1.04],
  shift:     [null,.77,13,2.5,.89],
  numpad:    [null,.96,11,1.9,.98],
  other:     [null,.88,12,2,.95]
};
function keyVoice(id,stab,iso){
  if(id==="space"||id==="bksp")return id;
  if(id==="enter")return iso?"enterIso":"enterAnsi";
  if(!stab)return 0;
  if(id==="lshift"||id==="rshift")return "shift";
  return id.startsWith("kp")?"numpad":"other"
}
// Parámetros de escucha, no mediciones. Frecuencia del primer modo (Hz),
// constante de caída (ms), energía relativa en amplitud y brillo del ataque.
// El perfil no modifica la velocidad de la muestra del switch.
const CAP_SOUND={
  cherry:[1190, 6.0,.38,1.00], oem:[1070, 8.3,.42,.96],
  xda:   [ 960,12.0,.52, .85], dsa:[1360, 4.7,.35,1.09],
  sa:    [ 680,20.0,.56, .76], mt3:[ 745,15.8,.53,.80],
  kat:   [ 875,10.4,.45, .90], osa:[ 985, 9.5,.44,.93],
  ksa:   [ 790,14.2,.51, .84], mda:[ 910,12.2,.47,.86],
  moa:   [1020,10.8,.46, .92]
};
function capResponse(data,sr,profile,wide,up,silent){
  const [hz,ms,mix,brightness]=profile;
  const base=hz*(wide?Math.sqrt(wide[1]):1)*(up?1.12:1);
  const seconds=ms*.001*(up?.66:1)*(silent?.46:1);
  const wet=new Float32Array(data.length);
  // Excitar cuatro modos amortiguados con el propio transitorio. Los agudos
  // se apagan antes. La excitación diferencial evita amplificar continua.
  for(const [ratio,weight] of [[1,1],[1.43,.78],[2.12,.54],[3.17,.35]]){
    const w=2*Math.PI*base*ratio/sr,r=Math.exp(-Math.sqrt(ratio)/(sr*seconds));
    const a=2*r*Math.cos(w),b=r*r;
    let last=0,older=0;
    for(let i=1;i<data.length;i++){
      const y=data[i]-data[i-1]+a*last-b*older;
      wet[i]+=weight*y;older=last;last=y
    }
  }
  let dryPower=0,wetPower=0;
  for(let i=0;i<data.length;i++){
    dryPower+=data[i]*data[i];wetPower+=wet[i]*wet[i]
  }
  if(!dryPower||!wetPower)return;
  // Conservar la energía de esta toma, incluidos los retornos y switches silenciosos.
  const level=mix*Math.sqrt(dryPower/wetPower),lp=1-Math.exp(-2*Math.PI*2300/sr);
  // Amortiguar la cola de la toma original después del impacto principal.
  const fade=Math.exp(-1/(seconds*6*sr));
  let low=0,power=0,envelope=1;
  for(let i=0;i<data.length;i++){
    low+=lp*(data[i]-low);
    if(i>sr*.018)envelope*=fade;
    data[i]=(low+brightness*(data[i]-low))*envelope+level*wet[i];
    power+=data[i]*data[i]
  }
  const gain=Math.sqrt(dryPower/power);
  for(let i=0;i<data.length;i++)data[i]*=gain
}
function keyBuffer(ctx,state,kind,up,take=0){
  const wide=WIDE_KEYS[kind];
  const sw=state.sw,p=voiceOf(sw),sr=ctx.sampleRate,model=state.caseModel||state.kit||"";
  const key=JSON.stringify([model,state.size,sw.brand,sw.name,sw.type,sw.force,sw.bottom,sw.pre,sw.travel,sw.housing,
    state.material,state.capMat,state.profile,wide&&state.stabModel,wide&&state.stab,kind,up,take,sr]);
  if(keyAudio.cache.has(key))return keyAudio.cache.get(key);
  const random=studioRandom(p.hash+take*97+(up?201:0)),buf=ctx.createBuffer(1,Math.ceil(sr*.21),sr);
  const data=buf.getChannelData(0),metal=["brass","alu","ecoat"].includes(state.material);
  const compact=/^(40|60|65)/.test(state.size),small=compact?1.09:state.size==="100"?.9:1;
  const [tune,filter,resonance,tail]=BOARD_AUDIO.get(model)||[small,metal?9000:6300,(metal?515:399)*small,metal?1.08:.87];
  const own=localRecording(state),direct=sampleFor(state),cherry=recordedSwitch(sw);
  const pack=direct||p.pack,source=keyAudio.packs?.get(pack);
  const slot=wide?.[0];
  // Nunca usar p* para un retorno ni pedir Enter para Shift, +, 0 o Intro numérico.
  let clip=up ? source?.["r"+(slot??0)]||source?.r0 :
    source?.["p"+(slot??take%5)]||source?.["p"+take%5]||source?.p0;
  let rate=24000;
  if(cherry&&!up){
    const base=({"MX Red":0,"MX Brown":1,"MX Blue":2})[sw.name]*11;
    clip=keyAudio.bank?.[base+(slot==null?take%8:slot+3)];
    rate=44100
  }
  if(own&&!up){clip=own;rate=24000}
  const fixed=direct||cherry,raw=own&&!up;
  const pitch=raw?1:(fixed?1:p.pitch)*(direct==="apex"?1:tune)*
    (state.capMat==="ABS"?1.024:.991);
  const cutoff=raw?12000:Math.min(fixed?11800:p.cutoff,filter*(up?.84:1.04))*(wide?.[4]??1);
  const strength=Math.min(1.13,.77+(Number(sw.bottom)||p.force+12)*.0035);
  const amp=raw?.87:(up?(p.silent?.26:.34):.76)*strength*(p.silent?.27:1);
  if(clip){
    const step=rate*pitch/sr,lp=1-Math.exp(-2*Math.PI*cutoff/sr);
    const decay=Math.exp(-(raw?0:p.silent?63:up?15:Math.max(0,1.08-tail)*19)/sr);
    // Las tomas largas de estos tres bancos incluyen otro transitorio tardío.
    // Cerrar el ataque con un fundido antes de que suene al mantener pulsada la tecla.
    const end=!raw&&!up&&["green","apex","lavender"].includes(pack)?
      Math.min(clip.length,rate*.063):clip.length;
    let low=0,envelope=amp;
    for(let i=0;i<data.length;i++){
      const cursor=i*step,j=Math.floor(cursor);if(j>=end-1)break;
      const x=clip[j]+(clip[j+1]-clip[j])*(cursor-j);
      low+=lp*(x-low);
      data[i]=(raw?x:low*Math.min(1,(end-cursor)/(rate*.006)))*envelope;envelope*=decay
    }
  }
  // Ataque y resonancia corta. Evitar el pitido tonal al final de las muestras.
  function hit(at,hz,decay,gain,noise){
    const first=Math.round(sr*at),omega=2*Math.PI*hz/sr,d=Math.exp(-1/(decay*sr));
    let env=amp*gain,low=0;
    for(let i=first;i<data.length&&env>.00002;i++,env*=d){
      low+=((random()*2-1)-low)*(p.silent?.19:.74);
      data[i]+=env*(Math.sin((i-first)*omega)+noise*low)*Math.min(1,(i-first)/(sr*.00034))
    }
  }
  const impact=up?0:Math.min(.016,p.travel*.0026);
  if(!clip){
    hit(impact,1600*pitch,.004,.145,2);hit(impact,710*pitch,.009,.12,.7);
    if(sw.type==="C")hit(.001,4000*pitch,.0035,.19,2.4)
  }
  if(!raw){
    if(!fixed&&!up&&p.tactile)hit(Math.min(.009,(+sw.pre||1.7)*.003),1090*pitch,.0027,.041,1.3);
    if(p.bar&&up)hit(.003,2940*pitch,.002,.048,1.45);
    if(!p.silent&&metal)hit(impact+.001,2520*pitch,.008,.003,1);
    if(wide){
      const [,body,ms,gap]=wide,lubed=STAB_PROD.find(s=>s.id===state.stabModel)?.lube;
      // El retorno golpea el tope superior. Menos cuerpo y apoyos más próximos.
      const hz=resonance*body*pitch*(up?1.31:1),duration=ms*.001*tail*(up?.58:1);
      const tick=(lubed?.009:state.stab==="plate"?.031:.018)*(up?.74:1);
      hit(impact,hz,duration,up?.036:.064,.58);
      hit(impact+.0008,hz*1.69,duration*.52,up?.026:.034,.85);
      hit(impact+.0004,1740*body*pitch,.003,tick,1.2);
      hit(impact+gap*(up?.0007:.001),2210*body*pitch,.0036,tick*.77,1.35)
    }else if(direct!=="apex")hit(impact,resonance*pitch,.008*tail,.037,1.15)
    capResponse(data,sr,CAP_SOUND[state.profile]||CAP_SOUND.cherry,wide,up,p.silent)
  }
  let peak=0;for(const x of data)peak=Math.max(peak,Math.abs(x));
  if(peak>.92)for(let i=0;i<data.length;i++)data[i]*=.92/peak;
  if(keyAudio.cache.size>=32)keyAudio.cache.delete(keyAudio.cache.keys().next().value);
  keyAudio.cache.set(key,buf);return buf
}
function playKey(state,id,stab,up,delay=0,iso=state.std==="iso"){
  if(!keyAudio.on||!keyAudio.ctx)return;
  const {ctx,out,voices}=keyAudio;
  try{
    const v=ctx.createBufferSource(),kind=keyVoice(id,stab,iso);
    // Mantener el mismo timbre al repetir una tecla y alternar tomas cercanas.
    let slot=id.charCodeAt(0)%8;
    if(!up&&id===keyAudio.lastId)slot=(keyAudio.take+1)%8;
    if(!up){keyAudio.take=slot;keyAudio.lastId=id}
    v.buffer=keyBuffer(ctx,state,kind,up,kind||up?0:slot);
    v.playbackRate.value=localRecording(state)?1:.994+Math.random()*.012;
    if(voices.size>=16){const old=voices.values().next().value;old.stop();voices.delete(old)}
    v.connect(out);voices.add(v);v.onended=()=>{voices.delete(v);v.disconnect()};
    v.start(ctx.currentTime+delay)
  }catch{soundUnavailable()}
}
function testerSound(ids,up){
  if(!ids.length||!unlockSound())return;
  const k=TS.keys.find(k=>k.id===ids[0]);
  if(k&&!k.dev)playKey(st,k.id,hasStab(k),up,0,!!k.iso)
}
