// Salida de audio: limitador suave, mesa o sala, y tecleo de demostración.
// Todo es sintético y local. «keyAudio.out» lleva solo las teclas, sin sala.

// Dónde se escucha. Preferencia de este navegador, no forma parte del build.
const LISTEN_MODES=["desk","close","room"];
// Superficie de la mesa según el fondo elegido: [nivel de las reflexiones, corte Hz, parte que resuena, modos [Hz, ms]].
// La madera devuelve graves medios, una alfombrilla los apaga y el mármol es duro y casi no resuena.
const DESK_AC={
  wood:[1,5200,.42,[[168,26],[247,19],[392,12]]],walnut:[1,4600,.46,[[151,28],[226,20],[355,13]]],
  marble:[1.12,9000,.1,[[610,7],[980,5]]],mat:[.55,2300,.16,[[142,9]]],felt:[.6,1900,.14,[[150,8]]],
  studio:[.9,6200,.24,[[205,14],[330,10]]],plain:[.85,4800,.28,[[190,16],[300,11]]]
};
const listenMode=()=>LISTEN_MODES.includes(keyAudio.mode)?keyAudio.mode:"desk";
// Respuesta al impulso corta y estéreo: reflexiones del tablero, sus modos y, en «sala», una cola difusa de 90 ms.
function spaceImpulse(ctx,kind,room){
  const sr=ctx.sampleRate,[level,cut,share,modes]=DESK_AC[kind]||DESK_AC.plain;
  const n=Math.ceil(sr*(room?.2:.07)),buf=ctx.createBuffer(2,n,sr);
  for(const ch of [0,1]){
    const rand=studioRandom(7411+ch*977),taps=new Float32Array(n),body=new Float32Array(n),tail=new Float32Array(n);
    // El primer rebote en la mesa llega unas décimas de ms después del sonido directo.
    let t=.0005,g=1;
    for(let i=0;i<11;i++){
      taps[Math.min(n-1,Math.round(t*sr))]+=g*(rand()<.78?1:-1);
      t+=.0006+rand()*.0016;g*=.74+rand()*.1
    }
    for(const [i,[hz,ms]] of modes.entries()){
      const w=2*Math.PI*hz*(1+(ch?.006:-.006))/sr,k=Math.exp(-1/(sr*ms*.001));
      let env=1/(i+1);
      for(let j=0;j<n;j++){body[j]+=env*Math.sin(w*j)*Math.min(1,j/(sr*.0012));env*=k}
    }
    if(room){
      const from=Math.round(sr*.006),k=Math.exp(-1/(sr*.03));let env=1;
      for(let j=from;j<n;j++){tail[j]=env*(rand()*2-1)*Math.min(1,(j-from)/(sr*.004));env*=k}
    }
    // Cada parte con su energía: así el nivel no depende de la frecuencia de muestreo.
    const unit=x=>{const e=Math.sqrt(power(x))||1;for(let i=0;i<x.length;i++)x[i]/=e;return x};
    const k1=1-Math.exp(-2*Math.PI*cut/sr),k2=1-Math.exp(-2*Math.PI*3400/sr);
    let a=0,b=0;
    for(let i=0;i<n;i++){a+=k1*(taps[i]-a);taps[i]=a;b+=k2*(tail[i]-b);tail[i]=b}
    unit(taps);unit(body);if(room)unit(tail);
    const out=buf.getChannelData(ch),fade=Math.round(sr*.008);
    for(let i=0;i<n;i++)
      out[i]=level*(.19*Math.sqrt(1-share)*taps[i]+.085*Math.sqrt(share)*body[i]+(room?.17*tail[i]:0))*Math.min(1,(n-1-i)/fade)
  }
  return buf
}
// Recta hasta 0,72 y redondeada hasta 0,98. Antes un compresor aplastaba el ataque de cada tecla hasta 7 dB;
// esto solo actúa si se juntan varios golpes fuertes, y no «bombea».
function softClipCurve(){
  const curve=new Float32Array(4097);
  for(let i=0;i<curve.length;i++){
    const x=(i-2048)/1024,a=Math.abs(x);
    curve[i]=Math.sign(x)*(a<.72?a:.72+.26*Math.tanh((a-.72)/.26))
  }
  return curve
}
function outputChain(ctx){
  const out=ctx.createGain(),drive=ctx.createGain(),clip=ctx.createWaveShaper();
  drive.gain.value=.5*1.42;   // la curva cubre de -2 a 2
  clip.curve=softClipCurve();
  out.connect(drive);drive.connect(clip);clip.connect(ctx.destination);
  return {out,drive,space:null,spaceKey:""}
}
// Cambia de mesa o de sala solo cuando hace falta. La cola anterior termina de sonar.
function updateSpace(){
  const {ctx,out,chain}=keyAudio;
  if(!ctx||!chain)return;
  const mode=listenMode(),kind=BGS[st.bg]?.[3]||"plain",key=mode==="close"?"close":mode+"|"+kind;
  if(key===chain.spaceKey)return;
  const old=chain.space;
  if(old){out.disconnect(old);setTimeout(()=>old.disconnect(),400)}
  chain.space=null;chain.spaceKey=key;
  if(mode==="close")return;
  const node=ctx.createConvolver();
  node.normalize=false;node.buffer=spaceImpulse(ctx,kind,mode==="room");
  out.connect(node);node.connect(chain.drive);chain.space=node
}

// ---------- Tecleo de demostración ----------
// Escribe una frase con ritmo de persona y baja las teclas del 3D. «<» es un Retroceso.
const TYPE_TEXT={es:"hola asi suena este tecks<<lado\n",en:"hello this is how it soun<nds\n"};
const typing={timers:new Set(),held:new Map(),button:null};
function stopTyping(){
  for(const t of typing.timers)clearTimeout(t);
  typing.timers.clear();
  for(const [id,release] of typing.held){typing.held.delete(id);release()}
  if(typing.button)typingLabel()
}
function typingLabel(){
  const b=typing.button,en=I18N.lang==="en",on=typing.timers.size>0;
  if(!b)return;
  b.setAttribute("aria-pressed",String(on));
  b.textContent=on?(en?"Stop":"Parar"):(en?"Type a phrase":"Teclear una frase")
}
function typingPlan(text,random=Math.random){
  // Media de unos 105 ms entre teclas, con pausas tras el espacio y antes de corregir o de pulsar Enter.
  const plan=[];let t=.08;
  [...text].forEach((ch,i)=>{
    const id=ch===" "?"space":ch==="\n"?"enter":ch==="<"?"bksp":ch,prev=text[i-1];
    if(i)t+=.082+random()*.046+(prev===" "?.03:0)+(ch==="<"&&prev!=="<"?.17:0)+(ch==="\n"?.14:0)+(prev==="<"&&ch!=="<"?.09:0);
    plan.push([t,id,.062+random()*.034+(id==="space"?.012:0)])
  });
  return plan
}
async function typePhrase(){
  if(typing.timers.size){stopTyping();return}
  if(!keyAudio.on)setSound(true);
  if(!unlockSound())return;
  await loadStrikes();
  if(!keyAudio.on||typing.timers.size)return;
  const at=(ms,run)=>{const timer=setTimeout(()=>{typing.timers.delete(timer);run();if(!typing.timers.size)typingLabel()},ms);typing.timers.add(timer)};
  for(const [t,id,hold] of typingPlan(TYPE_TEXT[I18N.lang]||TYPE_TEXT.es)){
    at(t*1000,()=>{
      const moving=st.mode==="3d"&&!K3.cmp?press3D(id,true):null,state=st,wide=id.length>1;
      if(!moving)playKey(state,id,wide,false);
      typing.held.set(id,()=>moving?press3D(id,false):playKey(state,id,wide,true))
    });
    at((t+hold)*1000,()=>{const up=typing.held.get(id);typing.held.delete(id);up?.()})
  }
  typingLabel()
}
function initListening(){
  keyAudio.mode=store.get("keeblab-listen","desk");
  const el=$("#acListen");
  el.value=listenMode();
  window.addEventListener("blur",stopTyping);
  el.addEventListener("change",()=>{
    keyAudio.mode=el.value;store.set("keeblab-listen",el.value);updateSpace();
    if(keyAudio.on)previewSwitch(st)
  })
}
