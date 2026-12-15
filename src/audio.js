// Síntesis local. El perfil describe el mecanismo, no una grabación del fabricante.
const keyAudio={on:false,cache:new Map(),voices:new Set()};
function initKeyAudio(){
  const button=$("#keySound"),en=I18N.lang==="en";
  button.querySelector("span").textContent=en?"Sound":"Sonido";
  button.title=en?"Simulated switch sound · press a key or tap the model":"Sonido simulado del switch · escribe o toca una tecla del modelo";
  button.setAttribute("aria-label",button.title);
  keyAudio.on=store.get("keeblab-sound",false)===true;
  button.setAttribute("aria-pressed",String(keyAudio.on));
  button.onclick=e=>{
    if(e.detail)button.blur();
    keyAudio.on=!keyAudio.on;
    if(keyAudio.on&&unlockSound()){
      const s=K3.pair?.[K3.cmp?.side]?.state||st;
      toast((en?"Simulated sound · ":"Sonido simulado · ")+s.sw.brand+" "+s.sw.name);
      playKey(s,"a",false,false);
    }else silenceKeys();
    button.setAttribute("aria-pressed",String(keyAudio.on));
    store.set("keeblab-sound",keyAudio.on);
  };
}
function silenceKeys(){
  for(const v of keyAudio.voices){v.stop();v.disconnect()}
  keyAudio.voices.clear()
}
function soundUnavailable(){
  if(!keyAudio.on)return;
  keyAudio.on=false;$("#keySound").setAttribute("aria-pressed","false");
  store.set("keeblab-sound",false);
  toast(I18N.lang==="en"?"Audio unavailable in this browser":"Audio no disponible en este navegador")
}
function unlockSound(){
  if(!keyAudio.on)return false;
  try{
    if(!keyAudio.ctx){
      const ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});
      const out=ctx.createDynamicsCompressor();
      out.threshold.value=-12;out.ratio.value=5;out.attack.value=.002;out.release.value=.075;
      out.connect(ctx.destination);
      Object.assign(keyAudio,{ctx,out})
    }
    const ctx=keyAudio.ctx;
    if(ctx.state!=="running")ctx.resume().catch(soundUnavailable);
    return true
  }catch{soundUnavailable();return false}
}
// Impacto de plástico, resonancia de tecla y placa, y transitorio de la lámina.
// Se reutilizan las muestras de cada combinación, incluso al escribir muy rápido.
function keyBuffer(ctx,state,wide,up){
  const sw=state.sw,type=sw.type,silent=type==="SL"||type==="ST",click=type==="C";
  const key=[sw.brand,sw.name,type,sw.force,sw.travel,sw.housing,state.material,state.capMat,wide,up,ctx.sampleRate].join("|");
  if(keyAudio.cache.has(key))return keyAudio.cache.get(key);
  let seed=127;
  for(const ch of sw.brand+" "+sw.name)seed=(Math.imul(seed,31)+ch.charCodeAt(0))>>>0;
  const random=studioRandom(seed),sr=ctx.sampleRate;
  const buf=ctx.createBuffer(1,Math.ceil(sr*.155),sr),data=buf.getChannelData(0);
  const pitch=(.93+.14*random())*(up?1.27:1)*(sw.housing==="clear"?1.09:1)*
    (silent?.73:type==="HE"?1.08:type==="EC"?.75:1)*(state.capMat==="ABS"?1.1:1);
  const level=(up?.56:1)*(silent?.28:1)*Math.min(1.2,.65+(+sw.force||50)*.006);
  const offset=up?0:Math.min(.014,(+sw.travel||4)*.0025);
  const metal=["brass","alu","ecoat"].includes(state.material);
  function mode(t,hz,decay,gain,noise=0){
    const first=Math.round(sr*t),omega=2*Math.PI*hz/sr,d=Math.exp(-1/(decay*sr));
    let env=level*gain,low=0;
    for(let i=first;i<data.length&&env>.00005;i++,env*=d){
      low+=((random()*2-1)-low)*(silent?.19:.74);
      data[i]+=env*(Math.sin((i-first)*omega)+noise*low)*Math.min(1,(i-first)/(sr*.00045))
    }
  }
  mode(offset,wide===2?226:wide?338:415,wide===2?.023:.012,.135);
  mode(offset,(metal?812:605)*pitch,metal?.012:.007,.095,.46);
  mode(offset,1680*pitch,.004,.128,1.95);
  if(!silent)mode(offset,3180*pitch,.0024,.065,1.2);
  if(click)mode(.001,4260*pitch,.0035,.18,2.4);
  if(type==="T"||type==="ST"||type==="EC")mode(.002,940*pitch,.003,.085,.95);
  if(wide)mode(offset+.003,2060*pitch,.006,.052,1.28);
  if(keyAudio.cache.size>=32)keyAudio.cache.delete(keyAudio.cache.keys().next().value);
  keyAudio.cache.set(key,buf);return buf
}
function playKey(state,id,stab,up,delay=0){
  if(!keyAudio.on||!keyAudio.ctx)return;
  const {ctx,out,voices}=keyAudio;
  try{
    const v=ctx.createBufferSource();
    v.buffer=keyBuffer(ctx,state,id==="space"?2:stab?1:0,up);
    v.playbackRate.value=.984+Math.random()*.032;
    if(voices.size>=16){const old=voices.values().next().value;old.stop();voices.delete(old)}
    v.connect(out);voices.add(v);v.onended=()=>{voices.delete(v);v.disconnect()};
    v.start(ctx.currentTime+delay)
  }catch{soundUnavailable()}
}
