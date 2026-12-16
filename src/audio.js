// Banco local de pulsaciones, con reserva sintética para errores de red.
// El retorno es siempre modelado. El audio sólo se abre con un gesto del usuario.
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
    if(pos!==bytes.byteLength)throw Error();
    keyAudio.bank=bank;keyAudio.cache.clear()
  })().catch(()=>{keyAudio.loading=null});
  return keyAudio.loading
}
function recordedSwitch(sw){
  return sw.brand==="Cherry"&&["MX Red","MX Brown","MX Blue"].includes(sw.name)
}
function soundCaption(sw){
  const en=I18N.lang==="en";
  if(!keyAudio.bank)return en?"Synthesized":"Sintetizado";
  return recordedSwitch(sw)?(en?"Recorded press · modeled release":"Pulsación grabada · retorno simulado"):
    (en?"Modeled from samples":"Simulación con muestras")
}
function soundUI(){
  const en=I18N.lang==="en",label=en?"Sound":"Sonido";
  const hint=$("#swAudioLabel");
  if(hint)hint.textContent=keyAudio.bank?soundCaption(st.sw):
    recordedSwitch(st.sw)?(en?"Recorded press · modeled release":"Pulsación grabada · retorno simulado"):
    (en?"Modeled sound":"Sonido simulado");
  for(const id of ["keySound","tsSound"]){
    const button=$("#"+id),sw=(id==="keySound"&&K3.cmp?[K3.cmp.a,K3.cmp.b][K3.cmp.side||0]:st).sw;
    button.setAttribute("aria-pressed",String(keyAudio.on));
    button.querySelector("span").textContent=label;
    button.title=label+" · "+sw.brand+" "+sw.name+(keyAudio.on?" · "+soundCaption(sw):"");
    button.setAttribute("aria-label",button.title)
  }
}
async function previewSwitch(state){
  const token=++keyAudio.serial;
  if(!unlockSound())return;
  await loadStrikes();
  if(!keyAudio.on||token!==keyAudio.serial)return;
  soundUI();
  toast(state.sw.brand+" "+state.sw.name+" · "+soundCaption(state.sw));
  playKey(state,"a",false,false);playKey(state,"a",false,true,.116)
}
function setSound(on){
  keyAudio.on=on;store.set("keeblab-sound",on);soundUI();
  if(!on){++keyAudio.serial;silenceKeys()}
}
function initKeyAudio(){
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
function voiceOf(sw){
  const type=sw.type,name=sw.name,silent=/^(SL|ST)$/.test(type)||/silent|silencioso/i.test(name);
  const bar=type==="C"&&/box/i.test(name),thick=bar&&/jade|navy/i.test(name);
  const deep=/oil king|ink black|milky yellow|rosewood|morandi|boba u4|alpaca|cream yellow/i.test(name);
  const bright=/speed|silver|xinhai|hyacinth|magnetic jade|baby kangaroo/i.test(name);
  const tactile=["T","ST","EC"].includes(type),exact=recordedSwitch(sw);
  const group=type==="C"?2:tactile?1:0;
  let hash=37;
  for(const c of sw.brand+" "+name)hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
  const force=+sw.force||50,travel=+sw.travel||4;
  const pitch=exact?1:(deep?.83:thick?.88:bright?1.12:type==="EC"?.76:type==="HE"?1.05:1)*
    (1+(.5-(hash%97)/97)*.042+(4-travel)*.045-(force-50)*.0014);
  const cutoff=silent?1640:deep?3600:type==="EC"?2300:bright?10100:sw.housing==="c"?9050:6700;
  const gain=(silent?.26:thick?1.22:1)*Math.min(1.13,.77+(+sw.bottom||force+12)*.0035);
  return {hash,silent,bar,thick,deep,exact,group,pitch,cutoff,gain,travel,tactile}
}
function keyBuffer(ctx,state,wide,up,take=0){
  const sw=state.sw,p=voiceOf(sw),sr=ctx.sampleRate;
  const key=[sw.brand,sw.name,sw.type,sw.force,sw.bottom,sw.pre,sw.travel,sw.housing,
    state.material,state.capMat,state.profile,wide&&state.stabModel,wide&&state.stab,wide,up,take,sr].join("|");
  if(keyAudio.cache.has(key))return keyAudio.cache.get(key);
  const random=studioRandom(p.hash+take*97+(up?201:0)),buf=ctx.createBuffer(1,Math.ceil(sr*.195),sr);
  const data=buf.getChannelData(0),metal=["brass","alu","ecoat"].includes(state.material);
  const pitch=p.pitch*(up?1.24:1)*(state.capMat==="ABS"?1.025:1)*(state.profile==="sa"?.935:1);
  const amp=p.gain*(up?.39:.77),slot=wide===3?10:wide===2?9:wide?8:take;
  // El clic de la camisa se produce en la bajada. La barra del BOX
  // también suena al volver, con un impacto más ligero.
  const source=up&&p.group===2&&!p.bar?0:p.group;
  const clip=keyAudio.bank?.[source*11+slot];
  const impact=up?0:Math.min(.016,p.travel*.0026);
  if(clip){
    // Interpolación fraccional y amortiguación del plástico. La tapa al soltar
    // tiene menos cuerpo, y su resonancia termina antes que la del fondo.
    const rate=44100*pitch/sr,lp=1-Math.exp(-2*Math.PI*p.cutoff/sr);
    const damping=Math.exp(-(up?62:p.silent?72:0)/sr);
    let low=0,body=0,envelope=amp;
    for(let i=0;i<data.length;i++){
      const t=i*rate,j=Math.floor(t);if(j>=clip.length-1)break;
      const x=clip[j]+(clip[j+1]-clip[j])*(t-j);
      low+=lp*(x-low);body+=.09*(low-body);
      const mix=p.exact&&!up?x:low+(p.deep?.39:up?-.52:0)*body;
      data[i]=mix*envelope;envelope*=damping
    }
  }
  // Ataque breve, resonancias no armónicas del conjunto, barra y muelle.
  function hit(at,hz,decay,gain,noise){
    const first=Math.round(sr*at),omega=2*Math.PI*hz/sr,d=Math.exp(-1/(decay*sr));
    let env=amp*gain,low=0;
    for(let i=first;i<data.length&&env>.00002;i++,env*=d){
      low+=((random()*2-1)-low)*(p.silent?.19:.74);
      data[i]+=env*(Math.sin((i-first)*omega)+noise*low)*Math.min(1,(i-first)/(sr*.00034))
    }
  }
  if(!clip){
    hit(impact,1610*pitch,.004,.145,2);
    hit(impact,680*pitch,.009,.12,.7);
    if(p.group===2)hit(.001,4020*pitch,.0035,.19,2.4)
  }
  if(!p.exact&&p.tactile)hit(Math.min(.009,(+sw.pre||1.7)*.003),1090*pitch,.0027,.057,1.3);
  if(p.bar)hit(up?.003:.009,p.thick?2460:3820,.0028,.1,1.3);
  if(!p.silent&&sw.type!=="EC")hit(impact+.001,metal?2870:2340,.016,.005,1);
  hit(impact,(wide===2?226:wide?337:427)*pitch,wide===2?.022:.011,clip?.038:.14,.32);
  hit(impact,(metal?822:591)*pitch,metal?.012:.006,.028,.53);
  if(wide){
    const lubed=STAB_PROD.find(s=>s.id===state.stabModel)?.lube;
    hit(impact+.003,2080*pitch,.005,lubed?.013:state.stab==="plate"?.046:.029,1.45)
  }
  let peak=0;for(const x of data)peak=Math.max(peak,Math.abs(x));
  if(peak>.92)for(let i=0;i<data.length;i++)data[i]*=.92/peak;
  if(keyAudio.cache.size>=32)keyAudio.cache.delete(keyAudio.cache.keys().next().value);
  keyAudio.cache.set(key,buf);return buf
}
function playKey(state,id,stab,up,delay=0){
  if(!keyAudio.on||!keyAudio.ctx)return;
  const {ctx,out,voices}=keyAudio;
  try{
    const v=ctx.createBufferSource(),wide=id==="space"?2:id==="bksp"?3:stab?1:0;
    if(!up&&!wide)keyAudio.take=((keyAudio.take??-1)+1)%8;
    v.buffer=keyBuffer(ctx,state,wide,up,wide?0:keyAudio.take||0);
    v.playbackRate.value=.986+Math.random()*.028;
    if(voices.size>=16){const old=voices.values().next().value;old.stop();voices.delete(old)}
    v.connect(out);voices.add(v);v.onended=()=>{voices.delete(v);v.disconnect()};
    v.start(ctx.currentTime+delay)
  }catch{soundUnavailable()}
}
function testerSound(ids,up){
  if(!ids.length||!unlockSound())return;
  const k=TS.keys.find(k=>k.id===ids[0]);
  if(k&&!k.dev)playKey(st,k.id,hasStab(k),up)
}
