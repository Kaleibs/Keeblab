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
    const split=bytes.byteLength-4-view.getUint32(bytes.byteLength-4,true);
    if(split<=pos||split>=bytes.byteLength-4)throw Error("Invalid bank size");
    function unpack(data){
      const end=data.indexOf(10);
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
      return packs
    }
    const packs=unpack(new Uint8Array(bytes,pos,split-pos));
    keyAudio.pbt=unpack(new Uint8Array(bytes,split,bytes.byteLength-4-split));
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
  ["Yunzii AL66",["6PFf6i_b9wo","Milk"]],["Yunzii AL68",["_tnnq0KjpKo","Milk"]],["Yunzii B75 Pro Max",["755J662xqL4","Candy"]],["Yunzii QL75",["NmewdnMh9jA","Cocoa Cream V2"]],
  ["Akko MOD68 HE",["RmyzpFH7Vyk","AstroAim"]],["Akko 5075 V5 TMR",["b-fs5XHzeI4","Prism HE"]],["Yunzii Wood68",["AXrd6T5kShk","Candy",170]],
  ["Akko 5075B Plus",["n8gcLIyMNUQ","Black & Silver · V3 Cream Yellow Pro / Blue Pro"]],
  ["Akko 3068B Plus",["xyAZwd26WMA","V3 Cream Yellow Pro · ISO DE"]],
  ["AULA F75",["efs36WEdby0","Reaper"]],
  ["AULA F75 Max",["6BMfk0QjUKo",""]],
  ["Wooting 60HE",["2GJEyTl2aNY","ABS / Tofu60"]],
  ["Wooting 80HE",["pCcPLR2GOio","Lekker L60 V2"]],
  ["Razer BlackWidow V4 75%",["txhcD_uL124","Orange"]],
  ["Razer BlackWidow V3",["ge2e3I_Ety8","Green"]],
  ["Razer Reclusa X Mini 65%",["8YClr7M-fsI","Reclusa X Mini 65%"]],
  ["Luminkey Magger60 HE",["DMw8npSxfGw","Magger · 06:04"]],
  ["Qwertykeys QK60 HE",["chtcRsyf42c","Pumpkin"]],
  ["Qwertykeys Neo65 Sonic HE+",["3AOeFt-KGVs","Sonic HE+"]],
  ["Razer Huntsman Mini",["eJtlMc_Ig0w","Linear Optical Red"]],
  ["Razer Huntsman V3 Pro TKL",["3JvhgI-rv8A","",840]],
  ["Razer Huntsman V3 Pro Mini",["txe6DKJ1kmE","",296]]
]);
const SWITCH_VIDEOS=new Map([
  ["Yunzii Cocoa Cream V2",["GEt4Gl10No0","Yunzii AL68"]],
  ["Everglide Oreo",["HHFK-GbECWA",""]],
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
  ["Razer Green","green"],["Akko CS Lavender Purple","lavender"],
  // Josh Comeau, button-sounds (MIT): Leobog Hi75 con Reaper, NuPhy Halo75 V2 con Raspberry
  // y UHK 60 v2 con "Silent Pink", con pulsación y retorno grabados.
  ["AULA Reaper de serie","reaper"],["Leobog Reaper","reaper"],["NuPhy Raspberry (Gateron)","raspberry"],
  ["Kailh Box Silent Pink","silentpink"],
  // Paquetes propios de Mechvibes (Hải Nguyễn), con pulsación y retorno grabados.
  ["Everglide Oreo","oreo"],["Everglide Crystal Violet","crystal"]
]);
function sampleFor(state){
  const sw=state.sw;
  if(state.caseModel==="SteelSeries Apex Pro TKL"&&sw.brand==="SteelSeries"&&sw.name==="OmniPoint 2.0")return "apex";
  return STOCK_AUDIO.get(sw.brand+" "+sw.name)
}
function recordedSwitch(sw){
  return sw.brand==="Cherry"&&["MX Red","MX Brown","MX Blue"].includes(sw.name)
}
// De qué grabación sale el sonido: real (ese mismo switch), familia (una versión hermana)
// o aproximado (la toma de otro switch del banco, con material, tipo, recorrido y fuerza encima).
const PACK_SOURCE={mxblack:"Cherry MX Black",mxbrown:"Cherry MX Brown",mxblue:"Cherry MX Blue",redink:"Gateron Red Ink",
  blackink:"Gateron Black Ink",alpaca:"Primekb Alpaca",cream:"NovelKeys Cream",holypanda:"Drop Invyr Holy Panda",
  boxnavy:"Kailh Box Navy",turquoise:"ZealPC Turquoise Tealios",topre:"Topre",green:"Razer Green",
  apex:"SteelSeries OmniPoint 2.0",lavender:"Akko CS Lavender Purple",reaper:"Leobog Reaper",
  raspberry:"NuPhy Raspberry",silentpink:"Silent Pink",oreo:"Everglide Oreo",crystal:"Everglide Crystal Purple"};
// Grabaciones directas con matiz: [nivel, texto es, texto en].
const SOURCE_NOTE={
  reaper:["real","Grabación real del Reaper (Leobog Hi75, Josh Comeau)","Real Reaper recording (Leobog Hi75, Josh Comeau)"],
  raspberry:["real","Grabación real del Raspberry (NuPhy Halo75 V2, Josh Comeau)","Real Raspberry recording (NuPhy Halo75 V2, Josh Comeau)"],
  silentpink:["family","Grabación de un «Silent Pink» en un UHK 60 v2 (Josh Comeau); el fabricante no consta","Recording of a “Silent Pink” on a UHK 60 v2 (Josh Comeau); maker not stated"],
  oreo:["real","Grabación real del Oreo (Mechvibes)","Real Oreo recording (Mechvibes)"],
  crystal:["family","Grabación del «Crystal Purple» de Everglide (Mechvibes); puede ser otra versión","Recording of Everglide's “Crystal Purple” (Mechvibes); may be another version"]
};
// Versiones hermanas grabadas: [toma, texto es, texto en].
const FAMILY_AUDIO=new Map([
  ["Gateron Ink Red V2",["redink","Grabación de la primera versión (Red Ink)","Recording of the first version (Red Ink)"]],
  ["Gateron Ink Black V2",["blackink","Grabación de la primera versión (Black Ink)","Recording of the first version (Black Ink)"]],
  ["JWK Alpaca V2",["alpaca","Grabación del Alpaca original","Recording of the original Alpaca"]],
  ["Drop Holy Panda X",["holypanda","Grabación del Holy Panda original (Invyr)","Recording of the original Holy Panda (Invyr)"]],
  ["Topre Realforce 45g",["topre","Grabación de otro Topre","Recording of another Topre board"]]
]);
function audioSource(state,own=true){
  const sw=state.sw,en=I18N.lang==="en";
  if(own&&(localRecording(state)||localRecording(state,true)))return {level:"real",text:en?"Your recording":"Tu grabación"};
  const direct=sampleFor(state),note=SOURCE_NOTE[direct];
  if(note)return {level:note[0],text:en?note[2]:note[1]};
  if(recordedSwitch(sw)||direct)return {level:"real",text:en?"Real recording of this switch":"Grabación real de este switch"};
  const pack=voiceOf(sw).pack,family=FAMILY_AUDIO.get(sw.brand+" "+sw.name);
  if(family&&family[0]===pack)return {level:"family",text:en?family[2]:family[1]};
  const from=PACK_SOURCE[pack]||"";
  return {level:"approx",text:en?`Approximation from a ${from} recording`:`Aproximado a partir de una grabación de ${from}`}
}
function pbtSource(s){
  return s.capMat==="PBT"&&s.sw.brand==="Cherry"&&keyAudio.pbt?.get(s.sw.name)
}
function materialPack(s){
  if(s.sw.brand==="Cherry"&&s.capMat==="ABS")return keyAudio.pbt?.get("ABS "+s.sw.name);
  if(s.sw.type==="EC"&&s.capMat==="PBT")return keyAudio.pbt?.get("Topre Purple Hybrid");
  return pbtSource(s)
}
function soundCaption(state,kind=0){
  const en=I18N.lang==="en",name=sampleFor(state),sw=state.sw;
  const down=localRecording(state,false,kind),up=localRecording(state,true,kind);
  if(down&&up)return en?"Your press and release":"Pulsación y liberación propias";
  if(down)return en?"Your press · built-in release":"Pulsación propia · retorno del motor";
  if(up)return en?"Built-in press · your release":"Pulsación del motor · retorno propio";
  if(!keyAudio.bank&&keyAudio.on)return en?"Synthesized":"Sintetizado";
  if(materialPack(state)&&state.sw.type==="EC")return en?"Topre Purple Hybrid PBT sample · modeled Realforce":"Muestra Topre Purple Hybrid PBT · Realforce simulado";
  if(materialPack(state)&&state.capMat==="ABS")return en?"Recorded ABS press and return · modeled case":"Pulsación y retorno ABS grabados · carcasa simulada";
  if(pbtSource(state))return en?"PBT press and release · modeled case and layout":"Pulsación y retorno PBT grabados · carcasa y distribución simuladas";
  if(name==="apex")return en?"Apex Pro TKL V2 sample · modeled release":"Muestra del Apex Pro TKL V2 · retorno simulado";
  if(name==="green")return en?"Green sample from BlackWidow Elite · modeled release":"Muestra Green de BlackWidow Elite · retorno simulado";
  if(name==="lavender")return en?"Akko Lavender sample · modeled release":"Muestra Akko Lavender · retorno simulado";
  if(SOURCE_NOTE[name])return en?"Recorded press and release · modeled case":"Pulsación y retorno grabados · carcasa simulada";
  if(name)return en?"Switch samples · modeled case":"Muestras del switch · carcasa simulada";
  if(recordedSwitch(sw))return en?"Recorded press · modeled release":"Pulsación grabada · retorno simulado";
  const measured=BOARD_VOICE[state.caseModel]?.r;
  return (en?"Simulation":"Simulación")+(state.caseModel?" · "+state.caseModel:"")+
    (measured===2?(en?" · tuned to recordings of this model":" · ajustada con grabaciones de este modelo"):
      measured===1?(en?" · tuned to recordings of similar models":" · ajustada con grabaciones de modelos parecidos"):"")
}
// Las muestras personales nunca se incluyen en un enlace o un archivo .keeblab.
const ownAudio=new Map(),pendingRecordings=new Map();
function recordingId(s,up=false,kind=0){
  // Keep the legacy key for regular presses. Never copy a letter onto a stabiliser.
  const key="keeblab-clip-"+JSON.stringify([s.caseModel||s.kit||s.size,s.material,s.sw.brand,s.sw.name]);
  return key+(kind?"/"+kind:"")+(up?"/up":"")
}
function localRecording(s,up=false,kind=0){
  const id=recordingId(s,up,kind);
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
async function importStrike(file,up=false,kind=0,id=recordingId(st,up,kind)){
  if(!file)return;
  const en=I18N.lang==="en",ticket={};
  pendingRecordings.set(id,ticket);
  try{
    if(file.size>3000000)throw Error();
    const buffer=await new OfflineAudioContext(1,1,24000).decodeAudioData(await file.arrayBuffer());
    if(pendingRecordings.get(id)!==ticket)return;
    if(buffer.duration>10)throw Error();
    // A dual-mono interface can carry the mic on either channel. Select
    // the strongest signal instead of summing out-of-phase stereo.
    let samples,peak=0;
    for(let n=0;n<buffer.numberOfChannels;n++){
      const channel=buffer.getChannelData(n);
      let max=0;
      for(const x of channel)max=Math.max(max,Math.abs(x));
      if(Number.isFinite(max)&&max>peak){peak=max;samples=channel}
    }
    if(!(peak>.002))throw Error();
    const start=Math.max(0,samples.findIndex(x=>Math.abs(x)>peak*.09)-44);
    const clip=samples.slice(start,start+4800);
    if(clip.length<240)throw Error();
    for(let i=0;i<clip.length;i++)clip[i]*=.74/peak*Math.min(1,i/20,(clip.length-i-1)/240);
    const pcm=Int16Array.from(clip,x=>Math.round(x*32767));
    const saved=store.set(id,btoa(String.fromCharCode(...new Uint8Array(pcm.buffer))));
    ownAudio.set(id,clip);keyAudio.cache.clear();
    if(recordingId(st,up,kind)===id){soundUI();if(keyAudio.on)previewSwitch(st,kind)}
    if(!saved)toast(en?"Recording kept for this session only":"Grabación disponible solo en esta sesión")
  }catch{
    if(pendingRecordings.get(id)===ticket)toast(en?"Choose an isolated press or release (up to 10 seconds, 3 MB).":"Elige una pulsación o liberación aislada (máximo 10 s y 3 MB).")
  }finally{if(pendingRecordings.get(id)===ticket)pendingRecordings.delete(id)}
}
function recordingKind(){return $("#strikeKind").value||0}
function recordingStatus(){
  const kind=recordingKind(),en=I18N.lang==="en";
  for(const up of [false,true]){
    const has=!!localRecording(st,up,kind),label=up?(en?"Release":"Liberación"):(en?"Press":"Pulsación");
    const button=$(up?"#releaseChoose":"#strikeChoose");
    button.textContent=label+(has?" ✓":"");
    $(up?"#releaseClear":"#strikeClear").hidden=!has
  }
}
function initRecording(){
  const file=$("#strikeFile"),select=$("#strikeKind"),en=I18N.lang==="en";
  if(en){
    $("#ownStrike summary").textContent="Use my own recording";
    $("#ownStrike p").textContent="Choose a separate audio file for each event (max 10 s, 3 MB). The first 200 ms stay on this device for this keyboard, switch and key group. Missing events use the built-in sound.";
    select.setAttribute("aria-label","Key group");
    ["Regular keys","Space","ANSI Enter","ISO Enter","Backspace"].forEach((t,i)=>select.options[i].text=t);
    $("#strikeClear").textContent="Remove press";$("#releaseClear").textContent="Remove release";
    $("#strikeListen").textContent="Listen to both"
  }
  let target;
  select.onchange=recordingStatus;
  for(const up of [false,true]){
    $(up?"#releaseChoose":"#strikeChoose").onclick=()=>{
      const kind=recordingKind();target=[up,kind,recordingId(st,up,kind)];file.click()
    };
    $(up?"#releaseClear":"#strikeClear").onclick=()=>{
      const id=recordingId(st,up,recordingKind());
      pendingRecordings.delete(id);
      try{localStorage.removeItem(id)}catch{}
      ownAudio.delete(id);keyAudio.cache.clear();soundUI()
    }
  }
  file.onchange=()=>{importStrike(file.files[0],...(target||[]));file.value="";target=null};
  $("#strikeListen").onclick=()=>previewSwitch(st,recordingKind());
  recordingStatus()
}
function soundUI(){
  const en=I18N.lang==="en",label=en?"Sound":"Sonido";
  const hint=$("#swAudioLabel");
  if(hint){
    // Indicador: si suena la grabación real de este switch o una aproximación (y de cuál).
    const src=audioSource(st),mark=document.createElement("b");
    mark.className="src "+src.level;mark.textContent=src.text;
    hint.replaceChildren(mark,document.createTextNode(" · "+soundCaption(st)))
  }
  recordingStatus();
  const swName=st.sw.brand+" "+st.sw.name;
  audioReference($("#boardRecording"),BOARD_VIDEOS.get(st.caseModel),
    (en?"YouTube reference · ":"Referencia de YouTube · ")+st.caseModel,en);
  const ref=SWITCH_GUIDE.get(swName),link=$("#switchRecording"),custom=SWITCH_VIDEOS.get(swName);
  if(!custom&&ref?.[2].startsWith("https://")){
    link.href=ref[2];link.hidden=false;link.textContent=(en?"Specifications · ":"Ficha · ")+swName;link.title=link.textContent
  }else{
    const video=custom||(ref&&[ref[2],"",ref[3]]);
    const prefix=!custom&&ref?.[4]?(en?"Related version":"Variante relacionada"):(en?"Reference":"Referencia");
    audioReference(link,video,"YouTube · "+prefix+" · "+swName,en)
  }
  acousticUI();
  for(const id of ["keySound","tsSound"]){
    const button=$("#"+id),board=id==="keySound"&&K3.cmp?[K3.cmp.a,K3.cmp.b][K3.cmp.side||0]:st,sw=board.sw;
    button.setAttribute("aria-pressed",String(keyAudio.on));
    button.querySelector("span").textContent=label;
    button.title=label+" · "+sw.brand+" "+sw.name+(keyAudio.on?" · "+soundCaption(board):"");
    button.setAttribute("aria-label",button.title)
  }
}
async function previewSwitch(state,kind=0){
  const token=++keyAudio.serial;
  if(!unlockSound())return;
  await loadStrikes();
  if(!keyAudio.on||token!==keyAudio.serial)return;
  soundUI();
  toast(state.sw.brand+" "+state.sw.name+" · "+soundCaption(state,kind));
  const id=kind==="enterIso"||kind==="enterAnsi"?"enter":kind||"a";
  const gap=localRecording(state,false,kind)?.length/24000||0;
  playKey(state,id,!!kind,false,0,kind==="enterIso");
  playKey(state,id,!!kind,true,Math.max(.116,gap+.015),kind==="enterIso")
}
function setSound(on){
  keyAudio.on=on;store.set("keeblab-sound",on);soundUI();
  if(!on){++keyAudio.serial;stopTyping();silenceKeys()}
}
function initKeyAudio(){
  initRecording();initAcoustic();initListening();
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
  keyAudio.voices.clear();keyAudio.takes?.clear()
}
function soundUnavailable(){
  if(!keyAudio.on)return;
  keyAudio.on=false;soundUI();store.set("keeblab-sound",false);
  toast(I18N.lang==="en"?"Audio unavailable in this browser":"Audio no disponible en este navegador")
}
function soundContext(){
  if(!keyAudio.ctx){
    const ctx=new (window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"});
    const chain=outputChain(ctx);
    Object.assign(keyAudio,{ctx,out:chain.out,chain})
  }
  return keyAudio.ctx
}
function unlockSound(){
  if(!keyAudio.on)return false;
  try{
    const ctx=soundContext();
    if(ctx.state!=="running")ctx.resume().catch(soundUnavailable);
    if(!keyAudio.loading)loadStrikes().then(soundUI);
    return true
  }catch{soundUnavailable();return false}
}

// Ajustes auditivos relativos. No son mediciones de laboratorio.
// Elegir una familia acústica antes de ajustar el tono. Cada grupo tiene
// ataques separados y las vueltas se toman de otra grabación. El remuestreo
// se limita a pocos puntos: el timbre lo cambian ecualizaciones y resonancias.
// Materiales [tapa, base, tallo] contrastados (REFERENCES.md, tanda 5). null = sin dato.
// Fuentes: kbd.news, Milktooth, rtings, Monaco Keys, Tom's Hardware, Canada Computers.
const SW_MAT=new Map([
  ["Gateron Oil King",["nylon","ink","pom"]],["Gateron Ink Black V2",["ink","ink","pom"]],["Gateron Ink Red V2",["ink","ink","pom"]],
  ["JWK Alpaca V2",["pc","nylon","pom"]],["JWK Ultimate Black",["pc","nylon","pom"]],
  ["HMX Hyacinth V2",["pc","nylon","pom"]],["HMX Xinhai",["pa12","nylon","pom"]],["HMX Swift",["pa12","nylon","ly"]],["HMX Cloud",["pa12","nylon","ly"]],
  ["NovelKeys Cream",["pom","pom","pom"]],["Kailh Box Cream",["pom","pom","pom"]],
  ["KTT Kang White V3",["pc","nylon","pom"]],["KTT Rose",["pc","nylon","pom"]],
  ["Gazzew Boba U4",["boba","boba",null]],["Gazzew Boba U4T",["boba","boba",null]],
  ["Durock Mocha Silk",["pok","pok","pom"]],["Durock Daybreak",["pc","nylon",null]],["Durock Koala",["pc","nylon","pom"]],["Durock T1",["pc","pc","pom"]],["JWK C³ Kiwi",["pe","pe","pom"]],
  ["HMX Sunset Gleam V2",["pc","nylon",null]],["TTC Gold Pink",["pc","nylon",null]],
  ["Akko CS Lavender Purple",["pc","nylon","pom"]],["Akko CS Rose Red",["pc","nylon","pom"]],
  ["Akko V3 Cream Yellow Pro",["pc","nylon","pom"]],["Akko V3 Cream Blue Pro",["pc","nylon","pom"]],
  ["Outemu Red",["pc","nylon",null]],["Outemu Brown",["pc","nylon",null]],["Outemu Blue",["pc","nylon",null]],["Leobog Reaper",["pc","nylon","pom"]],["NuPhy Raspberry (Gateron)",["pc","nylon",null]]
]);
// [graves medios en dB a 520 Hz, agudos en dB desde 3 kHz] de cada plástico. El nylon
// (PA66) amortigua y oscurece; PC, POK e INK suenan duros y brillantes; POM y UHMW,
// densos y suaves; el plástico "boba" de Gazzew es el más blando y grave.
const HOUSING_AC={nylon:[2,-2.2],pa12:[1.4,-1.2],pc:[-1,2.2],pok:[-.6,1.8],ink:[-.4,1.4],pom:[.6,.6],pe:[1.4,-.6],boba:[2.4,-2.6],mix:[0,0],
  // Mezclas propias de HMX (series P y N), nylon con fibra, PA6, POM con Kevlar y ABS.
  blend:[1.2,-.6],gf:[.8,.7],pa6:[1.9,-1.9],kpom:[0,1.9],abs:[1,-.4]};
const STEM_AC={pom:[.3,-.2],ly:[-.3,.6],pok:[-.3,.6],pe:[.4,-.4],h2:[.4,-.5],cer:[.1,.4],nylon:[.6,-.6],pp:[.5,-.8]};
// Materiales del switch grabado en cada toma del banco. El color de un switch que usa la
// toma de otro es la diferencia entre sus materiales y los del grabado.
const PACK_MAT={mxblack:["nylon","nylon"],mxbrown:["nylon","nylon"],mxblue:["nylon","nylon"],
  redink:["ink","ink","pom"],blackink:["ink","ink","pom"],alpaca:["pc","nylon","pom"],cream:["pom","pom","pom"],
  boxnavy:["pc","nylon"],turquoise:["pc","nylon"],lavender:["pc","nylon","pom"],holypanda:["pc","nylon","pom"],
  reaper:["pc","nylon","pom"],raspberry:["pc","nylon"],silentpink:["pc","nylon"],crystal:["abs","abs","pom"],oreo:["pc","nylon"]};
function materialAc(top,bottom,stem){
  const [tb,tt]=HOUSING_AC[top]||HOUSING_AC.mix,[bb,bt]=HOUSING_AC[bottom]||HOUSING_AC.mix,[sb,sTilt]=STEM_AC[stem]||[0,0];
  return {body:.4*tb+.6*bb+sb,tilt:.6*tt+.4*bt+sTilt}
}
function plasticOf(text){
  return /\bPA ?12\b/i.test(text)?"pa12":/nylon|nailon|\bPA ?(?:6|66)?\b/i.test(text)?"nylon":/UHMW|\bU?PE\b|polietileno/i.test(text)?"pe":
    /\bPOK\b/i.test(text)?"pok":/\bLY\b/.test(text)?"ly":/\bPOM\b|\bH2\b/i.test(text)?"pom":/\bPC\b|policarbonato/i.test(text)?"pc":null
}
function housingOf(sw){
  const n=(sw.note||"")+" "+sw.name,known=SW_MAT.get(sw.brand+" "+sw.name);
  // El tallo se lee aparte: «tallo H2 (POM+PTFE)» no dice nada de la carcasa.
  const stemText=n.match(/tallo(?: de)? ([^,;.]*)|(POM) stem/i),shellText=n.replace(/tallo[^,;.]*/i,"");
  const pair=shellText.match(/\b(PC|PA ?\d+|POM|POK|nylon) ?\/ ?(?:(?:PC|PA ?\d+|POM|POK|nylon) ?\/ ?)?(PC|PA ?\d+|POM|POK|nylon)\b/i);
  const of=re=>plasticOf(shellText.match(re)?.[1]||""),lid=of(/\b(?:top|tapa)(?: de)? ([^,;.]*)/i),floor=of(/\bbase(?: de)? ([^,;.]*)/i);
  const whole=plasticOf(shellText);
  let top,bottom,stem=known?.[2]||(stemText?plasticOf(stemText[1]||stemText[2]):null);
  if(known)[top,bottom]=known;
  else if(pair){top=plasticOf(pair[1]);bottom=plasticOf(pair[2])}
  else if(lid||floor){top=lid||floor;bottom=floor||"nylon"}
  else if(/todo POM|full POM/i.test(n))top=bottom=stem="pom";
  else if(whole&&whole!=="pc")top=bottom=whole;
  // Cherry fabrica la carcasa de los MX y MX2A en nylon (PA66) arriba y abajo.
  else if(sw.brand==="Cherry"&&/^MX/.test(sw.name))top=bottom="nylon";
  // Una tapa transparente casi siempre es de PC sobre una base de nylon (Gateron, Kailh Box...).
  else if(whole==="pc"||housingLook(sw.housing).clear){top="pc";bottom="nylon"}
  else if(sw.housing==="m")top=bottom="nylon";
  else top=bottom="mix";
  // La tapa radia sobre todo el chasquido (agudos); la base recibe el tope (graves).
  return {label:top===bottom?top:top+"/"+bottom,...materialAc(top,bottom,stem),top,bottom,stem}
}
// [low-mid gain, treble gain, decay ms, return gain]. Relative voicing,
// not SPL. Avoid inferring housing or actuation from a marketing colour.
// RTINGS, Mid Actuation Peak Frequency. Friction during travel only.
// See docs/segunda-pasada.md for variants and limitations.
const TRAVEL_HZ=new Map([
  ["Gateron Oil King",1076],["Gazzew Boba U4T",3694],["Gazzew Boba U4",3666],
  ["Kailh Box Jade",3168],["Akko V3 Cream Yellow Pro",1029],["Cherry MX Clear",1965]
]);
const RESPONSE={
  deep:[1.35,-1.45,12,.94],bright:[-.65,1.3,5.8,1.04],soft:[.35,-1.15,5.2,.88],
  silent:[.15,-1.8,3.8,.78],magnetic:[.6,-.5,6.8,.93],click:[-.2,.65,5,1.03],
  tactile:[.45,.25,7.2,.96],linear:[.2,-.25,8.4,.98],dome:[1,-1.2,10,.89]
};
function voiceOf(sw){
  const name=sw.name,t=sw.type,silent=/^(SL|ST)$/.test(t)||/silent|silencioso|phoenix|fairy|zilents|roselios|boba u4$|deep sea|dolphin|frozen/i.test(name);
  const tactile=["T","ST"].includes(t),force=Number(sw.force)||50,travel=Number(sw.travel)||4;
  const bar=t==="C"&&/box/i.test(name),clicky=t==="C";
  // Tono conocido por la ficha. Si no consta, se estima por el nombre.
  const tone=SW_TONE.get(sw.brand+" "+name);
  const dark=tone?tone[0]==="thock":/oil king|ink black|milky|rosewood|morandi|u4|black lotus|nixie|matcha|black pro|reaper|wisteria/i.test(name)||(sw.brand==="Gateron"&&/^Yellow( Pro)?$/.test(name));
  // "Clear" solo indica un sonido agudo si la carcasa es transparente: el MX Clear de Cherry
  // es un táctil de nylon con el tallo transparente.
  const crisp=tone?tone[0]==="clack":/speed|silver|xinhai|hyacinth|jade|mirror|baby kangaroo|ice|white|piano/i.test(name)||/clear/i.test(name)&&sw.housing==="c";
  const creamy=tone?tone[0]==="cream":/cream|milk|kang white|smoothie|sakura|banana|mint|macchiato|gift|pom|botany|mocha/i.test(name);
  const magnetic=t==="HE"||t==="AO",optical=/optical|óptico|opx/i.test(name);
  let hash=37;
  for(const c of sw.brand+" "+name)hash=(Math.imul(hash,31)+c.charCodeAt(0))>>>0;
  // Un lineal de recorrido corto toca fondo con el poste del tallo («long pole»): se parte de las dos tomas
  // de ese tipo, Reaper y Raspberry. Los silenciosos parten de la toma de un switch silencioso.
  const pole=t==="L"&&travel<=3.7&&!dark&&!crisp;
  let pack=tone?.[1]?tone[1]:silent&&!magnetic&&t!=="EC"?"silentpink":pole?(creamy?"raspberry":"reaper"):t==="EC"?"topre":bar?"boxnavy":t==="C"?(/green/i.test(name)?"green":"mxblue"):
    tactile?(/lavender|purple|ocean|lilac/i.test(name)?"lavender":/brown|orange|copper/i.test(name)?"mxbrown":crisp&&SWITCH_GUIDE.get(sw.brand+" "+name)?.[0]!=="deep"?"oreo":"holypanda"):
    magnetic||optical?(crisp?"turquoise":"apex"):dark?"blackink":creamy?"cream":crisp?"turquoise":
    /red|pink|rose/i.test(name)?"redink":force>=58?"mxblack":"alpaca";
  // Antes: hasta un 21 % de remuestreo. Ahora como mucho un 6 % y el resto en el espectro.
  const pitch=(dark?.95:creamy?.975:crisp?1.035:t==="EC"?.975:magnetic?1.015:1)*
    (1+(.5-(hash%97)/97)*.036+(4-travel)*.018-(force-50)*.0009);
  const mat=housingOf(sw),rec=PACK_MAT[pack]?materialAc(...PACK_MAT[pack]):{body:0,tilt:0};
  // Material desconocido: suena como el switch grabado, sin corrección.
  const known=mat.top!=="mix",housing=mat.label,hBody=known?mat.body-rec.body:0,hTop=known?mat.tilt-rec.tilt:0;
  // "Cream" es a menudo solo el nombre de una serie (Akko V3 Cream: tapa de PC). El tono
  // cremoso de POM solo se añade si el material no consta o si de verdad es POM; si no,
  // ya lo da la toma y el material contrastado.
  // La toma del Raspberry ya es cremosa: apagarla otra vez la dejaría sin brillo.
  const soft=creamy&&pack!=="raspberry"&&(tone||!SW_MAT.has(sw.brand+" "+name)||mat.top==="pom");
  // Tallo en caja (Kailh Box): apenas bailan, menos ruido grave de roce y un tope más definido.
  // Akko V3 Cream Yellow / Blue Pro: tallo de POM en caja parcial (kbd.news, Milktooth), a medio camino.
  const box=/\bbox\b/i.test(name)&&!bar?1:sw.brand==="Akko"&&/^V3 Cream (Yellow|Blue) Pro$/.test(name)?.5:0;
  const body=(dark?2.6:soft?1.5:crisp?-1:t==="EC"?1.8:0)+hBody-box*.8;
  const tilt=(dark?-2.8:soft?-1.4:crisp?2.4:t==="C"?1.2:magnetic?.6:0)+box*1.2;
  const cutoff=silent?(pack==="silentpink"?2700:1250):dark?4200:soft?6200:crisp?11000:t==="C"?11500:sw.housing==="c"?9800:8200;
  const guide=SWITCH_GUIDE.get(sw.brand+" "+name);
  const response=RESPONSE[guide?.[0]]||RESPONSE[silent?"silent":clicky?"click":tactile?"tactile":magnetic?"magnetic":"linear"];
  return {pack,pitch,cutoff,silent,semi:!silent&&pack==="silentpink",bar,clicky,magnetic,travel,tactile,force,hash,housing,body,tilt,shell:hTop,response,band:guide?.[1]||0}
}
// Tomas hechas en un teclado ya montado, con sus espumas: [ganancia de las letras, graves de las teclas
// anchas en dB, cuánto excitan la cavidad de otra carcasa].
const TAKE_TRIM={raspberry:[1.22,-3,1.3],oreo:[1.06,-3.4,1.2]};
// Sonido propio de cada estabilizador: [nivel de los contactos, tono relativo, agudos dB, cuerpo de la tecla].
// Parten de la descripción de cada ficha. El alambre de un Costar va al aire; los de perfil bajo tienen menos masa.
const STAB_AC={screw:[1,1,0,1],clip:[1.12,1,0,1],plate:[1,1,0,1],costar:[1.6,1.2,1.3,.86],top:[.95,1,0,1],low:[.85,1.22,1,.7]};
const STAB_MODEL_AC={
  ws_v31:[.55,.92,-2,1.06],tx_ap_screw:[.72,1,0,1],tx_ap_clip:[.76,1,0,1],owlab_v3:[.75,.98,-.5,1.02],gateron_ink:[.85,.97,-.4,1.04],
  c3_equalz_v3:[.85,1,0,1],knight_v4:[.8,1.05,1.2,.98],tx_ap_long:[.75,1.04,.8,1],staebies_v21:[.68,1,0,1],maiz_clip:[.7,.95,-1.1,1.03],
  tx_ap_top:[.7,.96,-.9,1.02],consi_v3:[.85,1,.2,1],kailh_choc_v2:[1,1.05,.4,1],gateron_low:[.9,.98,0,1]
};
function stabVoice(state){
  const a=STAB_AC[state.stab]||STAB_AC.screw,b=STAB_MODEL_AC[state.stabModel]||[1,1,0,1];
  return [a[0]*b[0],a[1]*b[1],a[2]+b[2],a[3]*b[3]]
}
// En los bancos 5, 6 y 7 son Enter, Espacio y Retroceso. Solo Enter usa 5.
// El Enter ISO comparte el golpe base con ANSI, con una cavidad y unos apoyos distintos.
// [ranura, frecuencia relativa, intervalo entre apoyos en ms, corte relativo,
//  superficie en unidades: el Enter ISO ocupa unas 2,75 u entre sus dos filas]
const WIDE_KEYS={
  space:     [6,.52,3.8,.72,6.25],
  enterAnsi: [5,.84,2.1,.94,2.25],
  enterIso:  [5,.62,2.9,.84,2.75],
  bksp:      [7,.93,1.7,1.04,2],
  shift:     [null,.77,2.5,.89,2.5],
  numpad:    [null,.96,1.9,.98,2],
  other:     [null,.88,2,.95,2]
};
function keyVoice(id,stab,iso){
  if(isSpace(id))return "space";
  if(id==="bksp")return id;
  if(id==="enter")return iso?"enterIso":"enterAnsi";
  if(!stab)return 0;
  if(id==="lshift"||id==="rshift")return "shift";
  return id.startsWith("kp")?"numpad":"other"
}
// Parámetros de escucha, no mediciones. Frecuencia del primer modo (Hz),
// constante de caída (ms), energía relativa en amplitud y brillo del ataque.
// El perfil no modifica la velocidad de la muestra del switch. Las keycaps altas y gruesas
// (SA, MT3, XDA) radian más energía modal que las bajas, además de durar más.
const CAP_SOUND={
  msa:[974,10.1,.56,.94], asa:[943,10.6,.59,.9], low:[1760,3.8,.24,.89], mog:[985,9.3,.55,1],
  cherry:[1190, 6.0,.38,1.00], oem:[1070, 8.3,.48,.96],
  xda:   [ 960,12.0,.70, .85], dsa:[1360, 4.7,.33,1.09],
  sa:    [ 680,20.0,.95, .76], mt3:[ 745,15.8,.82,.80],
  kat:   [ 875,10.4,.58, .90], osa:[ 985, 9.5,.55,.93],
  ksa:   [ 790,14.2,.70, .84], mda:[ 910,12.2,.62,.86],
  moa:   [1020,10.8,.58, .92]
};
// Material de la keycap: [frecuencia de los modos, caída, brillo añadido].
// El ABS y el PC son más finos o rígidos que el PBT: modos más altos y menos amortiguados.
const CAP_MATERIAL={POM:[.96,.79,-.035],PBT:[1,1,0],ABS:[1.05,.82,.12],PUD:[1.06,.88,.05],JEL:[1.13,.72,.1]};
function capResponse(data,sr,profile,wide,up,silent,material,modes){
  const [hz,ms,mix,brightness0]=profile,[mf,md,mb]=CAP_MATERIAL[material]||CAP_MATERIAL.PBT;
  const brightness=brightness0+mb;
  const base=hz*mf*(wide?Math.sqrt(wide[1]):1)*(up?1.12:1);
  const seconds=ms*md*.00068*(up?.98:1)*(silent?.46:1);
  const wet=new Float32Array(data.length);
  // Excitar cuatro modos amortiguados con el propio transitorio. Los agudos
  // se apagan antes. La excitación diferencial evita amplificar continua.
  for(const [ratio,weight] of [[1,1],[1.43,.85],[2.12,.68],[3.17,.5]]){
    // Cada keycap y cada golpe excitan los modos en sitios algo distintos: sin esto todas las teclas daban la misma nota.
    const w=2*Math.PI*base*ratio*(modes?.84+.32*modes():1)/sr,r=Math.exp(-Math.sqrt(ratio)/(sr*seconds));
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
  const fade=Math.exp(-1/(seconds*13.3*sr));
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

// ---------- Construcción del teclado ----------
// Valores de escucha relativos, documentados en vendor/audio/PROGRESS.md.
// Placa: [rigidez 0-1, amortiguación 0-1, modo de flexión en Hz, agudos dB, graves medios dB]
const PLATE_AC={
  steel:[1,.15,2650,2.4,-1.2], alu:[.8,.27,2250,1.1,0], brass:[.95,.12,1750,1.4,1.6],
  cf:[.78,.35,2450,1,-.4], fr4:[.6,.45,1950,-.5,.9], pc:[.36,.62,1500,-2.8,2],
  pp:[.26,.79,1230,-3.7,2.7], pom:[.3,.76,1300,-3.4,2.6], none:[.14,.86,1150,-4.4,3.1]
};
// Montaje: [aislamiento 0-1, sensibilidad a la posición 0-1, cavidad dB, caída relativa de la cavidad]
const MOUNT_AC={
  tray:[0,1,2.4,1.25], integrated:[.04,.65,1.6,1.1], top:[.22,.45,.9,1],
  oring:[.6,.3,0,.85], gasket:[.55,.34,0,.86], leaf:[.62,.3,-.2,.82]
};
// Carcasa: [cavidad en Hz para un 65 %, caída en ms, nivel relativo, agudos dB, paredes dB].
// Las paredes de plástico o madera vibran y colorean los graves medios aunque la cavidad
// esté llena de espuma; el metal, denso y rígido, apenas lo hace.
const CASE_AC={
  alu:[315,19,.42,.5,0], ecoat:[305,18,.4,0,0], brass:[255,27,.46,1,-.4], abs:[385,14,.62,-.4,1.6],
  pc:[420,12,.55,1.9,1], acr:[440,11,.55,2.4,.8], wood:[290,9,.3,-2,1.2]
};
// Espumas: 0 ninguna, 1 de carcasa, 2 carcasa y sándwich, 3 pila completa con IXPE o PET.
// [nivel de la cavidad, caída de la cavidad, nivel del modo de placa, agudos dB, presencia a 4,2 kHz dB]
const FOAM_AC=[[1,1,1,0,0],[.58,.7,.85,-.4,0],[.38,.55,.6,-.9,.4],[.27,.5,.5,-1.2,2.2]];
const FOAM_N=["Sin espuma","Espuma de carcasa","Carcasa y sándwich","Completa (IXPE / PET)"];
const PLATE_N={steel:"acero",alu:"aluminio",brass:"latón",cf:"fibra de carbono",fr4:"FR4",pc:"PC",pp:"PP",pom:"POM",none:"sin placa"};
const MOUNT_N={tray:"tray mount",integrated:"placa integrada",top:"top mount",oring:"O-ring",gasket:"gasket",leaf:"leaf spring"};
// Construcción de serie: [placa, montaje, espumas, lubricación de stabs, fuente].
// v = ficha o análisis contrastado (REFERENCES.md), e = estimación por clase de producto.
const BOARD_BUILD=new Map([
  ["Yunzii AL80",["pc","gasket",3,1,"e"]],["Yunzii B75 Pro",["pc","gasket",3,1,"e"]],
  ["Glorious GMMK Pro",["alu","gasket",1,0,"v"]],["Glorious GMMK 2 65%",["alu","integrated",1,0,"v"]],
  ["Akko 5075B Plus",["pc","gasket",3,1,"v"]],["Akko 3068B Plus",["steel","tray",2,0,"e"]],
  ["Corsair K70 RGB PRO",["alu","integrated",0,0,"e"]],["Corsair K65 RGB MINI",["steel","integrated",0,0,"e"]],
  ["Corsair K65 PLUS",["steel","gasket",2,1,"e"]],["Razer BlackWidow V4 75%",["fr4","gasket",2,1,"e"]],
  ["Razer BlackWidow V3",["alu","integrated",0,0,"e"]],["Razer Huntsman Mini",["alu","integrated",0,0,"e"]],
  ["Logitech G PRO X TKL",["steel","integrated",0,0,"e"]],["Logitech G512",["alu","integrated",0,0,"e"]],
  ["Mars Gaming MK80",["steel","integrated",0,0,"e"]],["Mars Gaming MK80 Blanco",["steel","integrated",0,0,"e"]],
  ["Newskill Serike V2 TKL",["alu","integrated",0,0,"e"]],["Newskill Serike V2 Ivory",["alu","integrated",0,0,"e"]],
  ["Redragon K552 Kumara",["steel","integrated",0,0,"e"]],["Redragon K617 Fizz",["steel","integrated",0,0,"e"]],
  ["Redragon K556 Devarajas",["alu","integrated",0,0,"e"]],["Keychron Q1 Pro",["pc","gasket",2,1,"v"]],
  ["Ajazz AK820 Pro",["pc","gasket",3,1,"e"]],["Keychron K2",["steel","tray",1,0,"e"]],
  ["Keychron K8",["steel","tray",1,0,"e"]],["Keychron K6",["steel","tray",1,0,"e"]],
  ["Keychron V1 (con rueda)",["steel","tray",2,1,"e"]],["Keychron Q2",["steel","gasket",2,1,"e"]],
  ["Ducky One 3 Mini",["steel","tray",2,0,"e"]],["Ducky One 3 SF",["steel","tray",2,0,"e"]],
  ["Ducky One 3 TKL",["steel","tray",2,0,"e"]],["Ducky One 3",["steel","tray",2,0,"e"]],
  ["HyperX Alloy Origins 60",["alu","integrated",0,0,"e"]],["HyperX Alloy Origins Core",["alu","integrated",0,0,"e"]],
  ["SteelSeries Apex Pro TKL",["alu","integrated",0,0,"e"]],["Wooting 60HE",["steel","tray",2,1,"v"]],
  ["Wooting 80HE",["pc","gasket",2,1,"v"]],["ASUS ROG Azoth",["pc","gasket",3,1,"e"]],
  ["Epomaker TH80 Pro",["pc","gasket",2,0,"e"]],["Epomaker RT100",["pc","gasket",2,0,"e"]],
  ["AULA F75",["pc","gasket",3,1,"v"]],["MonsGeek FUN60 Pro",["alu","tray",2,1,"e"]],
  ["MonsGeek FUN60 Ultra",["alu","tray",2,1,"e"]],["Gamakay TK75 Pro",["pc","gasket",3,1,"e"]],
  ["Gamakay LK75",["pc","gasket",3,1,"e"]],["Royal Kludge R75",["pc","gasket",3,1,"e"]],
  ["AULA F75 Max",["pc","gasket",3,1,"v"]],["Royal Kludge RK61",["steel","tray",0,0,"e"]],
  ["Royal Kludge RK84",["steel","tray",0,0,"e"]],["Logitech G PRO X 60",["steel","integrated",1,0,"e"]],
  ["Corsair K100 RGB",["alu","integrated",0,0,"e"]],["Razer Huntsman V3 Pro TKL",["alu","integrated",1,0,"e"]],
  ["Glorious GMMK 3 Pro 75%",["alu","gasket",2,1,"v"]],["Leopold FC900R",["steel","tray",1,0,"e"]],
  ["Leopold FC750R",["steel","tray",1,0,"e"]],["Varmilo VA87M",["steel","tray",1,0,"e"]],
  ["Krom Kasic",["steel","integrated",0,0,"e"]],["Tempest K20 Beast",["steel","integrated",0,0,"e"]],
  ["Trust GXT 865 Asta",["steel","integrated",0,0,"e"]],["Keychron Q1 HE",["alu","gasket",3,1,"v"]],
  ["MonsGeek M1W V3",["pc","gasket",3,1,"e"]],["Corsair K70 MAX",["alu","integrated",2,1,"e"]],
  ["Ajazz AK680 MAX",["pc","gasket",2,1,"e"]],["NuPhy Halo75 V2",["pc","gasket",3,1,"e"]],
  ["Razer Huntsman V3 Pro Mini",["alu","integrated",1,0,"e"]],["Yunzii AL71 (68%)",["pc","gasket",3,1,"v"]],
  ["Newskill Gungnyr TKL Pro",["alu","integrated",0,0,"e"]],["GravaStar Mercury K1 Pro",["pc","gasket",2,1,"e"]],
  ["GravaStar Mercury K1",["pc","gasket",2,1,"e"]],["ATK 68 V2",["fr4","tray",2,1,"e"]],
  ["ATK RS6 Ultra",["fr4","gasket",2,1,"e"]],["ATK Edge 75 HE",["fr4","gasket",2,1,"e"]],
  ["8BitDo Retro Mechanical Keyboard",["steel","tray",1,0,"e"]],["8BitDo Retro 108",["steel","tray",1,0,"e"]],
  ["Qwertykeys Evo80",["pc","gasket",3,1,"e"]],["Evoworks Evo75",["pc","gasket",3,1,"e"]],
  ["IQUNIX EZ80",["pc","gasket",3,1,"e"]],["IQUNIX ZX75",["pc","gasket",3,1,"e"]],
  // Tanda 6. "v": placa y montaje documentados; "e": alguno de los dos estimado.
  ["Yunzii AL66",["pc","gasket",3,1,"v"]],["MelGeek Viva63 HE",["fr4","gasket",2,1,"v"]],["ATK RS6+",["alu","tray",3,1,"v"]],
  ["Qwertykeys QK60 HE",["alu","leaf",2,1,"v"]],["Womier SK75 TMR",["alu","gasket",2,1,"e"]],["PMO Wave 75 Pro",["fr4","gasket",3,1,"v"]],
  ["Luminkey Luminkey80 MK II",["pom","gasket",2,1,"e"]],["Yunzii Wood68",["pc","tray",3,1,"e"]],["IQUNIX EC75",["alu","gasket",3,1,"e"]],
  ["MelGeek Real81",["alu","gasket",3,1,"v"]],
  // Tanda 7
  ["Weikav EG75",["fr4","gasket",3,1,"e"]],["Yunzii AL68",["pc","gasket",3,1,"e"]],["Akko MOD68 HE",["alu","gasket",2,1,"e"]],
  ["Akko 5075 V5 TMR",["alu","gasket",3,1,"e"]],["ATK RS7 V3",["alu","gasket",3,1,"e"]],["ATK RS7 Turbo",["alu","gasket",3,1,"e"]],
  ["MonsGeek M1 V5 HE",["alu","gasket",3,1,"e"]],["MonsGeek M3 V5 HE",["alu","gasket",3,1,"e"]],["Glorious GMMK 3 HE 75%",["pc","gasket",2,1,"e"]],
  ["Glorious GMMK 3 Pro HE 75%",["alu","gasket",2,1,"e"]],["Qwertykeys QK100 Mk2",["pc","gasket",2,1,"e"]],["Qwertykeys Neo75",["pp","gasket",2,1,"e"]],
  // Tanda 8
  ["Wobkey Rainy 75 Standard",["pp","gasket",3,1,"v"]],["Wobkey Rainy 75 Pro",["fr4","gasket",3,1,"v"]],["Yunzii B75 Pro Max",["pc","gasket",3,1,"e"]],
  ["Yunzii QL75",["pc","top",2,1,"e"]],["ATK RS8 Air",["alu","gasket",3,1,"v"]],["ATK RS8 Neo",["pc","gasket",3,1,"v"]],["ATK Hex 80 V2",["cf","gasket",2,1,"v"]],
  ["ATK RS6 V2",["alu","gasket",2,1,"e"]],["Attack Shark X85",["alu","gasket",3,1,"e"]],["Attack Shark X68 HE",["alu","tray",2,1,"e"]]
]);
// Las marcas de gama de entrada no suelen lubricar sus switches de serie.
const DRY_SWITCHES=/^(Outemu|Mars Gaming|Krom|Tempest|Trust|Newskill|Royal Kludge|Redragon|HyperX)$/;
// Modelos concretos que salen de fábrica sin lubricar. Cherry solo lubrica la serie MX2A; el
// MX Clear se vende como MX1A-C1xx (Deskthority), y en las fichas de Cherry los MX1A no llevan
// lubricación adicional (REFERENCES.md, tanda 9).
const DRY_MODELS=new Set(["Cherry MX Clear"]);
function plateOfName(s){
  s=String(s||"").toLowerCase();
  return /acero|steel/.test(s)?"steel":/lat[óo]n|brass/.test(s)?"brass":/fibra|carbon/.test(s)?"cf":
    /fr4/.test(s)?"fr4":/pom/.test(s)?"pom":/\bpc\b|policarbonato/.test(s)?"pc":/alum/.test(s)?"alu":null
}
function mountOfName(s){
  s=String(s||"").toLowerCase();
  return /leaf/.test(s)?"leaf":/gasket/.test(s)?"gasket":/o-ring/.test(s)?"oring":/top mount|block/.test(s)?"top":/tray/.test(s)?"tray":null
}
function buildOf(state){
  const model=state.caseModel||state.kit||"",known=BOARD_BUILD.get(model),find=typeof kitByName==="function"?kitByName:()=>null;
  // La ficha de un kit está documentada: manda sobre una estimación por tipo de teclado
  // (TH80 Pro y M1W V3 existen como kit y como teclado montado).
  const kit=state.kit&&find(state.kit)||(known?.[4]!=="v"&&find(model))||null,preset=kit?null:known;
  let plate,mount,foam,stabLube,source;
  if(preset){[plate,mount,foam,stabLube,source]=preset}
  else if(kit){
    plate=plateOfName((kit.plates||[])[0])||"alu";mount=mountOfName(kit.mount)||"gasket";
    const f=(kit.foam||[]).join(" ");
    foam=/ixpe|pet/i.test(f)?3:(kit.foam||[]).length>=2?2:(kit.foam||[]).length?1:0;
    stabLube=kit.stab?.lube?1:0;source="kit"
  }else{
    const plastic=state.material==="abs";
    plate="alu";mount=plastic?"tray":"gasket";foam=plastic?1:2;stabLube=1;source="custom"
  }
  const lubeStock=/lubricad|lubed|prelub/i.test(state.sw.note+" "+state.sw.name)?"factory":
    DRY_SWITCHES.test(state.sw.brand)||DRY_MODELS.has(state.sw.brand+" "+state.sw.name)?"none":"factory";
  const own=STAB_PROD.find(s=>s.id===state.stabModel);
  if(own)stabLube=own.lube?1:0;
  const user={plate:PLATE_AC[state.acPlate]?state.acPlate:"",mount:MOUNT_AC[state.acMount]?state.acMount:"",
    foam:/^[0-3]$/.test(state.acFoam||"")?+state.acFoam:null,lube:["none","factory","hand"].includes(state.acLube)?state.acLube:"",
    stab:state.acStab==="yes"?1:state.acStab==="no"?0:null};
  return {plate:user.plate||plate,mount:user.mount||mount,foam:user.foam??foam,lube:user.lube||lubeStock,
    stabLube:user.stab??stabLube,source,stock:{plate,mount,foam,lube:lubeStock,stabLube},
    edited:!!(user.plate||user.mount||user.foam!=null||user.lube||user.stab!=null)}
}
// Posición normalizada de cada tecla dentro de su distribución.
const keyPlaces=new Map();
function keyPlace(state,id,iso){
  // Two boards of the same size can have different F-key spacing.
  const tag=JSON.stringify([state.caseModel,state.size,iso,state.look?.scr]);
  let map=keyPlaces.get(tag);
  if(!map){
    map=new Map();
    try{
      const keys=withSt(state,()=>buildLayout(state.size,iso,state)).keys.filter(k=>k.id&&!k.dev);
      let W=0,H=0;
      for(const k of keys){W=Math.max(W,k.x+(k.w||1));H=Math.max(H,k.y+(k.h||1))}
      for(const k of keys)map.set(k.id,[(k.x+(k.w||1)/2)/W,(k.y+(k.h||1)/2)/H])
    }catch{}
    if(keyPlaces.size>=64)keyPlaces.delete(keyPlaces.keys().next().value);
    keyPlaces.set(tag,map)
  }
  return map.get(id)||[.5,.5]
}
// 0 borde, 1 zona intermedia, 2 centro. Pocas zonas para no agotar la caché.
function keyZone([x,y]){
  const edge=Math.max(Math.abs(x-.5)*2,Math.abs(y-.5)*1.4);
  return edge>.72?0:edge>.38?1:2
}

// ---------- Utilidades DSP sin dependencias ----------
// Filtro biquad (Robert Bristow-Johnson) aplicado en el sitio.
function eq(data,sr,type,f,q,db){
  if(!db)return;
  const A=Math.pow(10,db/40),w=2*Math.PI*Math.min(f,sr*.45)/sr,cs=Math.cos(w),sn=Math.sin(w),al=sn/(2*q);
  let b0,b1,b2,a0,a1,a2;
  if(type==="peak"){b0=1+al*A;b1=-2*cs;b2=1-al*A;a0=1+al/A;a1=-2*cs;a2=1-al/A}
  else{
    const s=2*Math.sqrt(A)*al,sign=type==="high"?1:-1;
    b0=A*((A+1)+sign*(A-1)*cs+s);b1=-2*sign*A*((A-1)+sign*(A+1)*cs);b2=A*((A+1)+sign*(A-1)*cs-s);
    a0=(A+1)-sign*(A-1)*cs+s;a1=2*sign*((A-1)-sign*(A+1)*cs);a2=(A+1)-sign*(A-1)*cs-s
  }
  b0/=a0;b1/=a0;b2/=a0;a1/=a0;a2/=a0;
  let x1=0,x2=0,y1=0,y2=0;
  for(let i=0;i<data.length;i++){
    const x=data[i],y=b0*x+b1*x1+b2*x2-a1*y1-a2*y2;
    x2=x1;x1=x;y2=y1;y1=y;data[i]=y
  }
}
// Paso banda de ganancia unitaria en el centro (RBJ). Devuelve una copia filtrada.
function bandpass(data,sr,f,q){
  const w=2*Math.PI*f/sr,al=Math.sin(w)/(2*q),a0=1+al,b0=al/a0,b2=-al/a0,a1=-2*Math.cos(w)/a0,a2=(1-al)/a0;
  const out=new Float32Array(data.length);let x1=0,x2=0,y1=0,y2=0;
  for(let i=0;i<data.length;i++){const x=data[i],y=b0*x+b2*x2-a1*y1-a2*y2;x2=x1;x1=x;y2=y1;y1=y;out[i]=y}
  return out
}
// Resonador de dos polos excitado por la propia señal derivada.
// Devuelve la respuesta sin mezclar para poder igualar su energía.
function resonate(data,sr,hz,ms){
  const out=new Float32Array(data.length);
  if(!(hz>20&&hz<sr*.45))return out;
  const r=Math.exp(-1/(ms*.001*sr)),w=2*Math.PI*hz/sr,a=2*r*Math.cos(w),b=r*r;
  let y1=0,y2=0;
  for(let i=1;i<data.length;i++){
    const y=(data[i]-data[i-1])+a*y1-b*y2;
    y2=y1;y1=y;out[i]=y
  }
  return out
}
const power=x=>{let s=0;for(let i=0;i<x.length;i++)s+=x[i]*x[i];return s};
function addScaled(data,wet,level){
  const dry=power(data),p=power(wet);
  if(!dry||!p||!level)return;
  const g=level*Math.sqrt(dry/p);
  for(let i=0;i<data.length;i++)data[i]+=g*wet[i]
}

// Nivel, ataque y fin del cuerpo de cada toma (80 % de su energía), medidos una vez.
const clipInfos=new WeakMap();
function clipInfo(clip,rate){
  if(!clipInfos.has(clip)){
    const n=Math.min(clip.length,Math.round(rate*.04));let sum=0,total=0,peak=0;
    for(let i=0;i<clip.length;i++){const v=clip[i]*clip[i];if(i<n)sum+=v;total+=v;peak=Math.max(peak,Math.abs(clip[i]))}
    let onset=0,body=clip.length,acc=0;
    while(onset<clip.length&&Math.abs(clip[onset])<peak*.3)onset++;
    for(let i=0;i<clip.length;i++)if((acc+=clip[i]*clip[i])>=total*.8){body=i;break}
    // Último golpe fuerte: en un clicky o un táctil el tope llega después del clic o del bulto.
    let last=clip.length-1;
    while(last>onset&&Math.abs(clip[last])<peak*.3)last--;
    clipInfos.set(clip,{level:Math.sqrt(sum/Math.max(1,n))||.12,onset:onset/rate,body:body/rate,last:last/rate})
  }
  return clipInfos.get(clip)
}
// Trim a quiet lead-in only when the impact is clearly isolated. In particular,
// Black Ink r7's main transient is later than the old 34 ms release window.
const alignedSamples=new WeakMap();
function alignedClip(clip,rate,up){
  if(!clip)return clip;
  if(alignedSamples.has(clip))return alignedSamples.get(clip);
  const info=clipInfo(clip,rate);
  const start=Math.floor(rate*(info.onset-(up?.003:.004)));
  let result=clip;
  if(start>rate*.004){
    const pre=power(clip.subarray(0,start)),full=power(clip);
    // Keep multi-impact recordings (click bar, tactile event) intact.
    if(full>0&&pre/full<(up?.105:.025)){
      result=clip.slice(start);
      const ramp=Math.max(1,Math.round(rate*.001));
      for(let i=0;i<Math.min(result.length,ramp);i++)result[i]*=i/ramp
    }
  }
  alignedSamples.set(clip,result);
  return result
}
// Algunas tomas de teclas grandes y de retornos llevan un primer roce y el golpe fuerte 20 o 40 ms
// después: suenan como dos teclas o con retraso. Se acorta el hueco entre los dos contactos con
// un fundido, sin tocar ninguno de los dos golpes ni la velocidad de la toma.
const tightSamples=new WeakMap();
function tightClip(clip,rate,gap){
  if(!clip)return clip;
  if(tightSamples.has(clip))return tightSamples.get(clip);
  const win=Math.round(rate*.001),env=new Float32Array(Math.ceil(clip.length/win));
  for(let i=0;i<clip.length;i++)env[Math.floor(i/win)]+=clip[i]*clip[i];
  let main=0;
  for(let i=1;i<env.length;i++)if(env[i]>env[main])main=i;
  let first=0,result=clip;
  while(first<main&&env[first]<env[main]*.012)first++;
  const from=(first+4)*win,to=main*win-Math.round(rate*.003),fade=Math.round(rate*.0015);
  if((main-first)*win>rate*gap&&to-from>fade){
    // Conserva el primer contacto (4 ms) y deja el hueco en «gap».
    const keep=Math.max(from,Math.min(to-fade,first*win+Math.round(rate*(gap-.003))));
    result=new Float32Array(clip.length-(to-keep));
    result.set(clip.subarray(0,keep));result.set(clip.subarray(to),keep);
    for(let i=0;i<fade;i++){
      const k=(i+1)/(fade+1);
      result[keep-fade+i]=clip[keep-fade+i]*(1-k)+clip[to-fade+i]*k
    }
  }
  tightSamples.set(clip,result);
  return result
}
function releaseEnd(info){
  return Math.min(.070,Math.max(.034,info.onset+.019,Math.min(info.body+.009,.048)))
}
// Nivel de referencia de una letra (heardPower con amp = 1) y del retorno frente a ella.
const HEARD=2e-4,UP_HEARD=1.2;
// Cuerpo de una tecla ancha: [modo fundamental en Hz, caída en ms, energía frente al golpe, agudos en dB,
// nivel frente a una letra en dB]. Las tomas del banco están grabadas muy cerca del switch y casi no
// traen el «toc» de la barra, que sale de la keycap larga apoyada en la placa y la carcasa.
// Referencias del propio banco con cuerpo real: Raspberry (Halo75 V2) y Topre Purple Hybrid.
const WIDE_BODY={
  space:[228,15,1.5,-4,2], enterIso:[285,11.5,.95,-2.4,1.4], enterAnsi:[335,9.5,.62,-1.5,1],
  shift:[305,10,.7,-1.6,1], bksp:[365,8,.45,-1,.6], numpad:[385,7.5,.4,-.8,.4], other:[350,8.5,.5,-1,.6]
};
function wideBody(data,sr,kind,at,{up,silent,tune,damp,lift,random}){
  const [hz,ms,share,top]=WIDE_BODY[kind];
  // Una toma que es casi solo chasquido (el Enter del MX Blue) se baja algo más de agudos.
  const k4=1-Math.exp(-2*Math.PI*4000/sr);let low=0,hiss=0;
  for(const x of data){low+=k4*(x-low);hiss+=(x-low)*(x-low)}
  const total=power(data);
  if(!total)return;
  const depth=()=>{
    const k=1-Math.exp(-2*Math.PI*800/sr);let a=0,b=0,sum=0;
    for(const x of data){a+=k*(x-a);b+=k*(a-b);sum+=b*b}
    return sum/power(data)
  };
  eq(data,sr,"high",2300,.7,(top*Math.max(0,1-1.4*depth())-25*Math.max(0,hiss/total-.15))*(up?.6:1));
  const dry=power(data);
  if(!dry)return;
  // Cada pulsación cae en un punto algo distinto de la barra: cambia la mezcla de modos.
  const spot=random()-.5,detune=1+(random()-.5)*.02,base=hz*tune*detune*(up?1.3:1);
  const wet=new Float32Array(data.length),first=Math.max(0,Math.round(at*sr)),rise=sr*(silent?.0016:.0007);
  for(const [ratio,weight,fall] of [[1,1,1],[1.88,.74+spot*.3,.72],[2.93,.42-spot*.24,.5],[4.4,.2,.34]]){
    const w=2*Math.PI*base*ratio/sr,k=Math.exp(-1/(sr*ms*.001*fall*damp*(up?.6:1)));
    let env=weight*(silent&&ratio>2?.4:1);
    for(let i=first;i<wet.length;i++){
      const t=i-first;
      wet[i]+=env*Math.sin(w*t)*Math.min(1,t/rise);env*=k
    }
  }
  // Solo se añade el cuerpo que le falta a la toma: una barra grabada en un teclado montado ya lo trae.
  const goal=share*lift*(up?.5:1)*(silent?1.15:1);
  addScaled(data,wet,Math.sqrt(Math.max(goal*.04,goal-2.4*depth())))
}
// Nivel aproximado al oído: potencia por encima de unos 500 Hz (primer orden, como la curva A).
// ---------- Timbre medido de cada teclado ----------
// BOARD_VOICE (src/board-voices.js) guarda lo que hay que sumar, banda a banda, para acercar el sonido de cada
// premontado a lo medido en grabaciones reales. Son solo números: no se incluye ninguna grabación.
const VOICE_HZ=[125,200,315,500,800,1250,2000,3150,5000,8000,11000];
function voiceOfBoard(state){
  const model=state.caseModel||state.kit||"";
  return BOARD_VOICE[model]||BOARD_VOICE[state.material==="abs"?"_abs":"_metal"]||null
}
// Las medidas incluyen el switch de serie: con otro switch solo se conserva la parte de la caja.
const stockSwitches=new Map();
function voiceAmount(state){
  if(!stockSwitches.size)for(const [brand,model,cfg] of PRESETS)if(cfg.sw)stockSwitches.set(brand+" "+model,cfg.sw);
  const own=stockSwitches.get(state.caseModel);
  return !own||own.name===state.sw.name&&own.brand===state.sw.brand?1:.6
}
function applyVoice(data,sr,gains,amount){
  const before=power(data);
  VOICE_HZ.forEach((hz,i)=>eq(data,sr,i===0?"low":i===10?"high":"peak",hz,i===0||i===10?.7:1.55,gains[i]*amount));
  const after=power(data);
  if(before>0&&after>0){const k=Math.sqrt(before/after);for(let i=0;i<data.length;i++)data[i]*=k}
}
// Chasquido de aire del golpe: las tomas van a 24 kHz y sin esto todo suena tapado.
function airBurst(data,sr,at,level,random){
  const n=Math.round(sr*.018),first=Math.max(0,Math.round(at*sr));
  let peak=0,low=0,slow=0;for(const x of data)peak=Math.max(peak,Math.abs(x));
  for(let i=0;i<n&&first+i<data.length;i++){
    const e=random()*2-1;low+=(e-low)*.42;slow+=(low-slow)*.3;
    data[first+i]+=(e-low+.5*(low-slow))*peak*level*Math.min(1,i/(sr*.0003))*(Math.exp(-i/(sr*.0016))+.22*Math.exp(-i/(sr*.006)))
  }
}
// Cola difusa de la caja: muchas reflexiones cortas e irregulares en vez de dos notas afinadas.
function boxBloom(data,sr,ms,level,random,tone=2600){
  let low=0;const src=new Float32Array(data.length),k=1-Math.exp(-2*Math.PI*tone/sr);
  for(let i=0;i<src.length;i++){low+=(data[i]-low)*k;src[i]=low}
  const wet=new Float32Array(data.length),end=ms*.001*4.2,gap=.00052;
  for(let t=.0011;t<end;t+=gap){
    const d=Math.round((t+random()*gap)*sr),g=(random()<.5?-1:1)*Math.exp(-t*1000/ms);
    for(let i=d;i<wet.length;i++)wet[i]+=src[i-d]*g
  }
  const a=power(data),b=power(wet);if(!a||!b)return;
  const g=level*Math.sqrt(a/b);for(let i=0;i<data.length;i++)data[i]+=wet[i]*g
  const keep=Math.sqrt(a/power(data));for(let i=0;i<data.length;i++)data[i]*=keep
}
function heardPower(data,sr){
  const k=1-Math.exp(-2*Math.PI*500/sr);let low=0,sum=0;
  for(const x of data){low+=k*(x-low);sum+=(x-low)*(x-low)}
  return sum/sr
}
function keyBuffer(ctx,state,kind,up,take=0,zone=1){
  const wide=WIDE_KEYS[kind];
  const sw=state.sw,p=voiceOf(sw),sr=ctx.sampleRate,model=state.caseModel||state.kit||"";
  const build=buildOf(state);
  const key=JSON.stringify([model,state.size,sw.brand,sw.name,sw.type,sw.force,sw.bottom,sw.pre,sw.travel,sw.housing,sw.note,
    state.material,state.capMat,state.profile,build.plate,build.mount,build.foam,build.lube,build.stabLube,
    wide&&state.stabModel,wide&&state.stab,kind,up,take,zone,sr]);
  if(keyAudio.cache.has(key))return keyAudio.cache.get(key);
  const random=studioRandom(p.hash+take*97+(up?201:0)+zone*389),buf=ctx.createBuffer(1,Math.ceil(sr*.21),sr);
  const data=buf.getChannelData(0),metal=["brass","alu","ecoat"].includes(state.material);
  const compact=/^(40|60|65)/.test(state.size),small=compact?1.09:state.size==="100"?.9:1;
  const [tune,filter,resonance,tail]=BOARD_AUDIO.get(model)||[small,metal?9000:6300,(metal?515:399)*small,metal?1.08:.87];
  const own=localRecording(state,up,kind),direct=sampleFor(state),cherry=recordedSwitch(sw);
  const pack=direct||p.pack,pbt=materialPack(state),source=pbt||keyAudio.packs?.get(pack);
  const slot=wide?.[0];
  // Nunca usar p* para un retorno ni pedir Enter para Shift, +, 0 o Intro numérico.
  let clip=up ? source?.["r"+(slot??0)]||source?.r0 :
    source?.["p"+(slot??take%5)]||source?.["p"+take%5]||source?.p0;
  let rate=24000;
  if(!pbt?.p0&&cherry&&!up){
    const base=({"MX Red":0,"MX Brown":1,"MX Blue":2})[sw.name]*11;
    clip=keyAudio.bank?.[base+(slot==null?take%8:slot+3)];
    rate=44100
  }
  if(own){clip=own;rate=24000}
  else{
    clip=alignedClip(clip,rate,up);
    if(up||slot!=null)clip=tightClip(clip,rate,up?.007:.01)
  }
  const fixed=pbt||direct||cherry,raw=!!own;
  // Los dos bancos se normalizaron de forma distinta. Igualar cada toma por su energía
  // de los primeros 40 ms para que el volumen dependa del tipo de switch y no del banco.
  // En un táctil con muestra ajena el bulto suena antes del tope: dejar 4 ms delante.
  const lead=clip&&!raw&&!up&&!fixed&&p.tactile?Math.round(sr*.004):0;
  const info=clip&&clipInfo(clip,rate),calibrate=info&&!raw?Math.min(2.5,Math.max(.5,.12/info.level)):1;
  const [plateStiff,plateDamp,plateHz,plateTop,plateBody]=PLATE_AC[build.plate];
  const [isolation,placeSense,hollow,cavityDecay]=MOUNT_AC[build.mount];
  const [caseHz,caseMs,caseLevel,caseTop,caseWall]=CASE_AC[state.material]||CASE_AC.alu;
  const [foamCavity,foamDecay,foamPlate,foamTop,foamPop]=FOAM_AC[build.foam];
  // El ajuste por modelo se reparte: un poco de tono y el resto como inclinación espectral.
  const boardPitch=1+(tune-1)*.35,boardTilt=(tune-1)*8;
  const capPitch=state.capMat==="ABS"||state.capMat==="JEL"?1.008:1;
  const pitch=raw?1:(fixed?1:p.pitch)*(direct==="apex"?1:boardPitch)*capPitch;
  // El filtro por modelo ya no tiene que imitar la caja (lo hacen la ecualización y las
  // resonancias): se suaviza. El clic de un clicky sale del propio switch y apenas se filtra.
  const cutoff=raw?12000:Math.max(p.clicky&&!up?9000:0,Math.min(fixed?11800:p.cutoff,filter*(up?1.2:1.5)))*(wide?.[3]??1);
  const strength=Math.min(1.13,.77+(Number(sw.bottom)||p.force+12)*.0035);
  // Retorno: un muelle más duro devuelve el vástago con más energía contra el tope superior.
  const spring=Math.pow(Math.max(30,p.force)/50,.38);
  const lubed=build.lube==="hand"?.82:build.lube==="factory"?.93:1;
  const amp=raw?.87:(up?(p.silent?.26:.34)*spring*lubed:.76)*strength*(p.silent?.42:1)*(p.clicky&&!up?1.15:1);
  // Variación sutil entre tomas: ±0,5 dB y unas décimas de ms. Las anchas ya varían de timbre (wideBody):
  // mover en ellas los contactos del cable respecto a la toma los cancelaba en unas pulsaciones y no en otras.
  const vary=raw?1:1+(random()-.5)*(wide?.04:.12),jitter=raw||wide?0:(random()-.5)*.0003;
  // Same switch, cap material and key. Keep a parallel path for the recorded
  // attack and return so the simulated case does not mask their transients.
  const matched=!raw&&pbt&&(!wide||slot!=null)&&
    (pbt[(up?"r":"p")+(slot??(up?0:take%5))]||(!up&&rate===44100&&clip));
  const clean=matched?new Float32Array(data.length):null;
  if(clip){
    const step=rate*pitch/sr,lp=1-Math.exp(-2*Math.PI*cutoff/sr);
    const decay=Math.exp(-(raw?0:p.silent?63:up?15:Math.max(0,1.08-tail)*19)/sr);
    // Las tomas largas de estos tres bancos incluyen otro transitorio tardío.
    // Cerrar el ataque con un fundido antes de que suene al mantener pulsada la tecla.
    // El retorno es un único choque contra el tope superior. Lo que suena después
    // en las tomas (rebotes, el dedo, otras teclas) se cierra con un fundido.
    const end=raw?clip.length:up?Math.min(clip.length,rate*releaseEnd(info)):["green","apex","lavender"].includes(pack)?
      Math.min(clip.length,rate*.063):clip.length;
    // Keep the recorded envelope on the parallel path. Short returns can
    // have a second contact just before the end (MX Blue Enter, for example).
    const dryGain=amp*vary*calibrate;
    const dryFade=clean&&up?Math.max(.001,Math.min(.004,end/rate-info.last)):.006;
    let low=0,envelope=dryGain;
    for(let i=0;i+lead<data.length;i++){
      const cursor=i*step,j=Math.floor(cursor);if(j>=end-1)break;
      const x=clip[j]+(clip[j+1]-clip[j])*(cursor-j);
      low+=lp*(x-low);
      const fade=Math.min(1,(end-cursor)/(rate*.006));
      if(clean)clean[i+lead]=x*Math.min(1,(end-cursor)/(rate*dryFade))*dryGain;
      data[i+lead]=(raw?x:low*fade)*envelope;envelope*=decay
    }
  }
  // Golpe corto: ruido filtrado por un resonador. Sin senos sostenidos ni pitidos.
  function hit(at,hz,decay,gain,noise,rand=random){
    const first=Math.max(0,Math.round(sr*(at+jitter)));if(first>=data.length)return;
    const r=Math.exp(-1/(decay*sr)),w=2*Math.PI*Math.min(hz,sr*.45)/sr,a=2*r*Math.cos(w),b=r*r;
    const burst=Math.max(6,Math.round(sr*.0005)),n=Math.min(data.length-first,Math.ceil(decay*sr*7)+burst);
    const tone=new Float32Array(n),grit=new Float32Array(n);
    let y1=0,y2=0,low=0,peak=0;
    for(let k=0;k<n;k++){
      const e=k<burst?(rand()*2-1)*(1-k/burst):0;
      low+=(e-low)*(p.silent?.19:.74);
      const y=e+a*y1-b*y2;y2=y1;y1=y;tone[k]=y;grit[k]=low;
      peak=Math.max(peak,Math.abs(y))
    }
    if(!peak)return;
    for(let k=0;k<n;k++)data[first+k]+=amp*gain*(tone[k]/peak+noise*grit[k]*.6)*Math.min(1,k/(sr*.00034))
  }
  // El tope se oye en el ataque de la toma. Solo la síntesis sin muestra estima el recorrido.
  const impact=info?lead/sr+info.onset/pitch:up?0:Math.min(.016,p.travel*.0026);
  // Las espumas y el aislamiento absorben parte de la cola de la toma, que incluye
  // la caja en la que se grabó. El ataque de los primeros 4 ms no se toca. En las teclas
  // grandes la cola es sobre todo keycap y estabilizador, que la espuma apenas toca.
  if(clip&&!raw){
    const absorb=Math.min(.78,[0,.25,.45,.6][build.foam]+isolation*.25)*(wide?.4:1),from=Math.round(sr*(Math.max(lead/sr+Math.max(info.body,info.last+.002)/pitch,impact+.004)));
    const k=Math.exp(-1/(sr*.009));let env=1;
    for(let i=from;i<data.length;i++){env*=k;data[i]*=1-absorb*(1-env)}
  }
  if(!clip){
    if(up){
      // Modeled top-out for packs without returns. A jacket resets more
      // softly than its downstroke. Do not replay the bottom-out click.
      const speed=Math.max(.76,Math.min(1.25,spring*Math.sqrt(p.travel/4)));
      const top=p.silent?1150:p.magnetic?2130:p.tactile?1720:1970;
      hit(.0004,top*pitch*speed,p.silent?.0016:.0032,.27,1.55);
      hit(.0008,880*pitch,.005,.16,.56);
      if(p.clicky&&!p.bar)hit(.0026/speed,3310*pitch,.0018,.055,1.28)
    }else{
      hit(impact,1600*pitch,.004,.145,2);hit(impact,710*pitch,.009,.12,.7);
      if(p.clicky)hit(.001,4000*pitch,.0035,.19,2.4)
    }
  }
  if(!raw){
    // Lubricación: roce del vástago antes del tope y vibración del muelle si va en seco.
    if(build.lube!=="hand"&&!p.magnetic){
      const until=Math.round(sr*(up?.004:Math.max(.002,impact-.0004))),level=amp*(build.lube==="none"?.03:.011);
      let low=0;
      for(let i=0;i<until&&i<data.length;i++){
        low+=((random()*2-1)-low)*.55;
        data[i]+=low*level*Math.sin(Math.PI*i/until)
      }
    }
    if(build.lube==="none"&&!p.silent){
      hit(impact+.0012,6150*pitch,.011,.007,0);hit(impact+.0012,8930*pitch,.008,.004,0)
    }
    if(!fixed&&!up&&p.tactile)hit(clip?Math.max(0,impact-.0012-(+sw.pre||1.7)*.0006):Math.min(.009,(+sw.pre||1.7)*.003),1090*pitch,.0027,.041,1.3);
    if(p.bar&&up&&!clip)hit(.003,2940*pitch,.002,.048,1.45);
    // Silent Pink comes from a UHK; the source does not establish a Kailh BOX.
    // Keep its transient and damp the tail like a related recording.
    if(!fixed||direct==="silentpink"){
      // A tiny mid-travel component, deliberately separate from bottom-out.
      const [bodyDB,edgeDB,tailMs,returnGain]=direct==="silentpink"?
        [.1,-.45,5.6,.93]:p.response;
      // Heavy MX Clear spring and pronounced tactile event. Keep the
      // measured mid-travel band separate from the bottom-out transient.
      if(sw.brand==="Cherry"&&sw.name==="MX Clear"){
        if(!up)hit(Math.max(0,impact-.002),TRAVEL_HZ.get("Cherry MX Clear"),.0022,.063,.8);
        eq(data,sr,"high",3800,.8,-2.2);
        // Golpe seco de tono medio y con poco cuerpo: el resorte duro no debe
        // engordar los graves medios como en un táctil de carcasa PC/nylon lubricado.
        eq(data,sr,"peak",700,.8,up?-1.6:-4.4)
      }
      // Cream Yellow Pro: short bright bottom-out, lighter upper stop.
      // Qualitative tuning, not measured SPL or a recording of the 5075B.
      if(sw.brand==="Akko"&&sw.name==="V3 Cream Yellow Pro"){
        eq(data,sr,"peak",up?2950:2280,1.05,up?.65:1.55);
        eq(data,sr,"high",4800,.75,up?-.85:.55)
      }
      const travel=Math.max(.65,Math.min(1.12,p.travel/4));
      const mass=Math.max(.75,Math.min(1.3,(Number(sw.bottom)||p.force+10)/62));
      const time=tailMs*travel*(up?.66:1)*(.85+.15*mass);
      if(!up){
        const id=sw.brand+" "+sw.name;
        const band=TRAVEL_HZ.get(id)||(!p.silent&&[0,1110,1740,3220,4930][p.band]);
        if(band&&id!=="Cherry MX Clear")
          hit(Math.max(0,impact-.0018),band,.0011,p.silent?.009:.018,.35)
      }else if(sw.brand==="Gazzew"&&sw.name==="Boba U4"){
        // Damped upper stop. U4T retains the harder return of the proxy.
        eq(data,sr,"high",2200,.7,-3.1)
      }
      eq(data,sr,"peak",710*mass,.8,bodyDB*(wide?.55:1));
      eq(data,sr,"high",up?2950:3500,.72,edgeDB+(1-travel)*2);
      const start=Math.round((impact+.002)*sr);
      const decay=Math.exp(-1/(sr*.001*time));
      let env=1;
      for(let j=0;j<data.length;j++){
        if(j>=start)env*=decay;
        data[j]*=(up?returnGain:1)*(.68+.32*env)
      }
    }
    if(wide){
      const [,body,gap,,units]=wide;
      // El cuerpo de la keycap ancha se añade al final (wideBody); aquí van el cable y sus apoyos.
      const dry=!build.stabLube,[contact,wireHz,stabTop]=stabVoice(state),bare=state.stab==="costar";
      const tick=(dry?(state.stab==="plate"?.075:.06):bare?.026:.014)*contact*(up?.74:1);
      // El estabilizador es siempre el mismo: sus contactos no cambian entre las variantes de la tecla.
      const cable=studioRandom(p.hash+(up?201:0)+zone*389);
      // Los apoyos del cable son contactos metálicos: su brillo depende poco del tamaño.
      hit(impact+.0004,1740*wireHz*Math.sqrt(body)*pitch,.003,tick,1.2,cable);
      hit(impact+gap*(up?.0007:.001),2210*wireHz*Math.sqrt(body)*pitch,.0036,tick*.77,1.35,cable);
      // Cable sin lubricar: un segundo contacto tras el rebote, mayor cuanto más larga es la tecla.
      // La toma de la tecla grande ya trae el cable de su teclado. Lubricado, ese traqueteo
      // (1,8-4 kHz después del tope) se atenúa unos 12 dB.
      if(!dry&&clip){
        const rattle=bandpass(data,sr,2700,.9),from=Math.round(sr*(impact+.0025));
        for(let i=from;i<data.length;i++)data[i]-=(bare?.45:.75)*rattle[i]*Math.min(1,(i-from)/(sr*.0015))
      }
      if(dry)for(const [at,g,hz] of [[2.4,1.1,2900],[4.1,.7,3350],[5.6,.4,2700]])
        hit(impact+gap*at*.001*(up?.8:1),hz*wireHz*pitch,bare?.0034:.0022,tick*g*Math.min(2.1,units/2.5),1.5,cable);
      eq(data,sr,"high",2600,.7,stabTop*(up?.7:1));
      // Una keycap más ancha mueve más aire por debajo de 400 Hz. Un pistón pequeño radia
      // una potencia proporcional al cuadrado de su superficie (+6 dB por cada doble) y la
      // tecla más pesada baja algo más despacio: se toman +4,5 dB por doble de superficie,
      // medidos frente a la tecla que se grabó en la toma (Enter 2,25u, espacio 6,25u,
      // retroceso 2u, el resto 1u). Enter ISO (2,75u de superficie) queda +1,3 dB sobre ANSI.
      const taken=slot!=null&&!raw&&((cherry&&!up)||source?.[(up?"r":"p")+slot]);
      const recorded=taken?[,,,,,2.25,6.25,2][slot]:1;
      eq(data,sr,"low",380,.7,(up?.5:1)*Math.min(6,4.5*Math.log2(units/recorded)));
    }else if(direct!=="apex")// Resonancia propia del modelo, amortiguada por las espumas y el aislamiento.
      hit(impact,resonance*pitch*(.88+.24*random()),.006*tail*foamDecay*(1-isolation*.35),.037*Math.sqrt(foamCavity),1.15);
    // Tono del switch, la placa, la carcasa y las espumas.
    // Una toma del propio switch ya contiene su carcasa y su tallo: no se colorea otra vez.
    const genuine=pbt||direct||(cherry&&!up);
    eq(data,sr,"peak",520,.9,(genuine?0:p.body)+plateBody+(build.lube==="hand"?.8:0));
    // La carcasa del switch (unos 15 mm de plástico) resuena entre 2 y 6 kHz: ahí se nota
    // si la tapa es de PC, nylon o POM, por debajo del brillo general de la placa.
    eq(data,sr,"high",2000,.7,(genuine?0:p.shell)+(state.capMat==="ABS"?.4:0));
    // El clic de un clicky se radia por encima de la placa: la construcción lo filtra menos.
    const reach=p.clicky&&!up?.45:1;
    eq(data,sr,"high",3000,.7,(genuine?0:p.tilt)+reach*(plateTop+caseTop*(1-isolation*.5)+foamTop-isolation*2.35+boardTilt)+
      (state.capMat==="POM"?-.8:state.capMat==="ABS"?1:state.capMat==="JEL"?1.6:state.capMat==="PUD"?.6:0)-(build.lube==="hand"?.9:build.lube==="factory"?.42:-.55));
    eq(data,sr,"peak",4200,1.4,foamPop+(build.plate==="steel"?.8:0));
    // El aislamiento del gasket suaviza los primeros milisegundos del impacto.
    if(isolation>0){
      const n=Math.max(1,Math.round(sr*.00025*isolation)),end=Math.min(data.length,Math.round(sr*(impact+.003)));
      let sum=0;const hist=new Float32Array(n);
      for(let i=0;i<end;i++){
        sum+=data[i]-hist[i%n];hist[i%n]=data[i];
        data[i]=data[i]*(1-isolation*.72)+sum/n*isolation*.72
      }
    }
    // Cavidad de la carcasa: más grave en teclados grandes y en el centro de un tray mount.
    const size=state.size.startsWith("100")?.8:/^(98|tkl)/.test(state.size)?.87:state.size.startsWith("75")?.94:state.size.startsWith("60")?1.07:state.size==="40"?1.2:1;
    const centre=(zone-1)*placeSense;
    const cavityHz=caseHz*size*(1-centre*.05)*(wide?.9:1);
    const cavityMs=caseMs*foamDecay*cavityDecay*(1+centre*.18);
    const hollowGain=Math.pow(10,(hollow*(1+centre*.6))/20);
    // Una caja real no canta una nota: varios modos muy amortiguados, distintos en cada zona del teclado.
    const cavity=new Float32Array(data.length),modes=studioRandom((p.hash^(wide?zone*7919:take*104729))>>>0);
    for(const [ratio,gain] of [[1,.62],[1.31,.5],[1.74,.42],[2.27,.36],[3.05,.26]]){
      const mode=resonate(data,sr,cavityHz*ratio*(wide?.95+.1*modes():.86+.28*modes()),Math.min(5,cavityMs*.36)/Math.sqrt(ratio));
      for(let i=0;i<cavity.length;i++)cavity[i]+=gain*mode[i]
    }
    addScaled(data,cavity,caseLevel*foamCavity*hollowGain*.42*(up?.7:1)*(p.silent?.6:1)*(genuine||wide?1:TAKE_TRIM[p.pack]?.[2]||1));
    eq(data,sr,"peak",cavityHz,.9,caseWall*(1-isolation*.3));
    // Modo de flexión de la placa: corto y amortiguado según el material y las espumas.
    const ring=resonate(data,sr,plateHz*(wide?1:.9+.2*modes()),(2+7*(1-plateDamp))*(1-isolation*.4));
    addScaled(data,ring,plateStiff*.2*foamPlate*(build.mount==="integrated"?1.6:1)*(1-isolation*.45)*(up?.6:1));
    if(metal&&!p.silent)hit(impact+.001,2520*pitch,.008,.003*foamPlate,1);
    capResponse(data,sr,CAP_SOUND[state.profile]||CAP_SOUND.cherry,wide,up,p.silent,state.capMat,wide?null:modes);
    if(clean){
      const target=power(data),ref=power(clean);
      if(ref>0&&target>0){
        const mix=up?(wide?.64:.68):(p.clicky?.58:.49);
        const trim=mix*Math.sqrt(target/ref);
        for(let i=0;i<data.length;i++)data[i]=data[i]*(1-mix)+clean[i]*trim;
        const level=Math.sqrt(target/Math.max(1e-12,power(data)));
        for(let i=0;i<data.length;i++)data[i]*=level
      }
    }
    // Los retornos Cherry grabados llevan mucho siseo por encima de 5 kHz.
    if(up&&pbt)eq(data,sr,"high",5000,.7,-4);
    if(wide)wideBody(data,sr,kind,impact,{up,silent:p.silent,random,tune:Math.sqrt(resonance/430),
      damp:(.62+.38*foamDecay)*(1.12-.24*plateDamp),lift:stabVoice(state)[3]*Math.pow(10,plateBody*.06)*(p.clicky&&!up?.8:1)});
    // Raspberry y Oreo se grabaron en teclados muy concretos: su barra trae mucho grave y sus letras van
    // más bajas. En otro switch de la misma familia se deshace la mitad de esa diferencia.
    const trim=!direct&&!genuine&&TAKE_TRIM[p.pack];
    if(trim){
      if(wide)eq(data,sr,"low",330,.7,trim[1]);
      else for(let i=0;i<data.length;i++)data[i]*=trim[0]
    }
    if(p.semi)for(let i=0;i<data.length;i++)data[i]*=.5;
    // Timbre del teclado: medido en grabaciones reales cuando las hay.
    const voice=voiceOfBoard(state);
    // El chasquido llega filtrado por la placa, el montaje, las espumas y el lubricante, como el resto del golpe.
    const crisp=Math.pow(10,(1.6*reach*(plateTop+foamTop-isolation*2.35)+(build.lube==="hand"?-2.4:build.lube==="factory"?-.6:1.8)+(genuine?0:2.6*(p.tilt+p.shell)))/20);
    airBurst(data,sr,impact,(p.silent?.05:.17)*(up?.8:1)*crisp,random);
    // Sin espuma la cola dura más y se oye más; en el centro de un tray mount, también.
    // Una keycap alta y hueca (SA) también alarga la cola.
    const high=Math.pow((CAP_SOUND[state.profile]||CAP_SOUND.cherry)[1]/8,.5);
    const roomy=(.3+.7*foamDecay)*(1+centre*.3);
    boxBloom(data,sr,(voice?.t||9)*(1-.35*isolation)*roomy*1.12*high,(up?.3:.5)*(p.silent?.5:1)*Math.sqrt(foamCavity)*(1+centre*.35),random,2600*(1-centre*.18));
    // Una placa atornillada a la caja radia más que una sobre silicona, y en su centro suena más hueca.
    if(centre>0)eq(data,sr,"peak",430,.8,centre*1.8);
    const radiated=Math.pow(10,(hollow*.6-isolation*1.6)/20);for(let i=0;i<data.length;i++)data[i]*=radiated;
    if(voice)applyVoice(data,sr,wide?(kind.startsWith("space")?voice.s:voice.n):voice.l,(up?.7:1)*voiceAmount(state));
    // Cada banco se grabó con su distancia y su ganancia. Acerca (no iguala) las teclas grandes y los
    // retornos a un nivel común, que conserva fuerza, lubricación y tipo de switch a través de «amp».
    if(wide||up||pbt||cherry){
      const goal=HEARD*amp*amp*(p.silent?.15:1)*(up?UP_HEARD:1)*Math.pow(10,(wide?WIDE_BODY[kind][4]:0)/10);
      const fix=Math.min(2.2,Math.max(.5,Math.pow(goal/Math.max(1e-12,heardPower(data,sr)),up?.3:wide?.35:.45)));
      for(let i=0;i<data.length;i++)data[i]*=fix
    }
  }
  let peak=0,finite=true;
  for(const x of data){if(!Number.isFinite(x)){finite=false;break}peak=Math.max(peak,Math.abs(x))}
  if(!finite)data.fill(0);
  else if(peak>.92)for(let i=0;i<data.length;i++)data[i]*=.92/peak;
  if(keyAudio.cache.size>=96)keyAudio.cache.delete(keyAudio.cache.keys().next().value);
  keyAudio.cache.set(key,buf);return buf
}
const keyTones=new Map();
function keyTone(id){
  let tone=keyTones.get(id);
  if(!tone){
    let hash=2166136261;for(const c of id)hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;
    const random=studioRandom(hash%2147483647||1);for(let i=0;i<4;i++)random();
    const dB=()=>(random()*2-1)*2.6;
    tone={rate:.982+random()*.036,bands:[[420+random()*500,1.1,dB()],[1150+random()*900,1.3,dB()],[2700+random()*2200,1.1,dB()]]};
    keyTones.set(id,tone)
  }
  return tone
}
function playKey(state,id,stab,up,delay=0,iso=state.std==="iso"){
  if(!keyAudio.on||!keyAudio.ctx)return;
  const {ctx,out,voices}=keyAudio;
  try{
    const v=ctx.createBufferSource(),kind=keyVoice(id,stab,iso),place=keyPlace(state,id,iso);
    // Cada pulsación usa otra toma: ni la misma tecla ni sus vecinas repiten la anterior.
    let slot=((keyAudio.take??0)+1)%8;
    if(!up){keyAudio.take=slot;keyAudio.lastId=id}
    // El espacio casi nunca se repite seguido: sin un turno propio sonaría siempre idéntico.
    if(!up&&kind)slot=keyAudio.wideTurn=((keyAudio.wideTurn??-1)+1)%4;
    // A held key can overlap another. Remember its own take until keyup.
    const takes=keyAudio.takes||=new Map();
    if(!up) takes.set(id,slot);
    else {slot=takes.get(id)??slot;takes.delete(id)}
    v.buffer=keyBuffer(ctx,state,kind,up,slot,keyZone(place));
    v.playbackRate.value=localRecording(state,up,kind)?1:keyTone(id).rate*(.994+Math.random()*.012);
    if(voices.size>=16){const old=voices.values().next().value;old.stop();voices.delete(old)}
    // Imagen estéreo discreta según la columna, como al escuchar el teclado de frente.
    let tail=v;
    if(ctx.createStereoPanner){const pan=ctx.createStereoPanner();pan.pan.value=(place[0]-.5)*.5;v.connect(pan);tail=pan}
    // Nadie pulsa siempre igual: hasta ±1 dB, los meñiques algo más flojos, y un golpe más fuerte suena también algo más brillante.
    const force=localRecording(state,up,kind)?0:Math.random()+Math.random()-1,reach=-.9*Math.abs(place[0]-.5)*2*(kind?0:1),nodes=[v,tail];
    if(force||reach){
      const level=ctx.createGain(),shine=ctx.createBiquadFilter();
      level.gain.value=Math.pow(10,(force*(up?.6:1)+reach)/20);
      shine.type="highshelf";shine.frequency.value=2600;shine.gain.value=force*(up?1:1.9);
      tail.connect(shine);shine.connect(level);tail=level;nodes.push(shine,level)
    }
    // Cada tecla tiene su sitio en la placa: un color propio y fijo, además de la variación de cada golpe.
    if(!localRecording(state,up,kind))for(const [hz,q,db] of keyTone(id).bands){
      const node=ctx.createBiquadFilter();node.type="peaking";node.frequency.value=hz;node.Q.value=q;node.gain.value=db*(kind?.5:1);
      tail.connect(node);tail=node;nodes.push(node)
    }
    updateSpace();
    tail.connect(out);voices.add(v);
    v.onended=()=>{voices.delete(v);for(const node of nodes)node.disconnect()};
    v.start(ctx.currentTime+delay)
  }catch{soundUnavailable()}
}
function testerSound(ids,up){
  if(!ids.length||!unlockSound())return;
  const k=TS.keys.find(k=>k.id===ids[0]);
  if(k&&!k.dev)playKey(st,k.id,hasStab(k),up,0,!!k.iso)
}
// Controles de construcción acústica. Vacío = construcción de serie.
const AC_FIELDS=[["acPlate","plate"],["acMount","mount"],["acFoam","foam"],["acLube","lube"],["acStab","stabLube"]];
function acousticUI(){
  const box=$("#acHint");if(!box)return;
  const en=I18N.lang==="en",b=buildOf(st),s=b.stock;
  for(const [id] of AC_FIELDS){const el=$("#"+id);if(el&&el.value!==(st[id]||""))el.value=st[id]||""}
  const plate=en?{steel:"steel plate",alu:"aluminum plate",brass:"brass plate",cf:"carbon fiber plate",fr4:"FR4 plate",pc:"PC plate",pp:"PP plate",pom:"POM plate",none:"plateless"}[s.plate]:
    s.plate==="none"?"sin placa":"placa de "+PLATE_N[s.plate];
  const mount=en?{tray:"tray mount",integrated:"integrated plate",top:"top mount",oring:"O-ring",gasket:"gasket",leaf:"leaf spring"}[s.mount]:MOUNT_N[s.mount];
  const foam=en?["no foam","case foam","case and sandwich foam","full foam stack (IXPE / PET)"][s.foam]:FOAM_N[s.foam].toLowerCase();
  const lube=en?{none:"dry switches",factory:"factory-lubed switches",hand:"hand-lubed switches"}[s.lube]:
    {none:"switches en seco",factory:"switches lubricados de fábrica",hand:"switches lubricados a mano"}[s.lube];
  const stabs=en?(s.stabLube?"lubed stabilizers":"dry stabilizers"):(s.stabLube?"stabs lubricados":"stabs en seco");
  const origin={v:en?"spec sheet checked":"ficha contrastada",e:en?"estimated for this class of keyboard":"estimado por tipo de teclado",
    kit:en?"from the kit spec sheet":"según la ficha del kit",custom:en?"typical for this case material":"habitual en este material"}[b.source];
  box.textContent=audioSource(st).text+". "+(en?"Stock: ":"De serie: ")+[plate,mount,foam,lube,stabs].join(", ")+" · "+origin+
    (b.edited?(en?" · your changes only affect the preview":" · tus cambios solo afectan a la preescucha"):"")
}
function initAcoustic(){
  for(const [id] of AC_FIELDS){
    const el=$("#"+id);if(!el)continue;
    el.addEventListener("change",()=>{
      st[id]=el.value;keyAudio.cache.clear();acousticUI();
      render();
      if(keyAudio.on)previewSwitch(st)
    })
  }
}
