// The same timings and sample choices for both sides. One gain per keyboard
// preserves the attack / release ratio and differences between key sizes.
const audition={token:0};
function listeningPair(ctx,states,match){
  const sr=ctx.sampleRate;
  const pattern=["a","s","d","space","enter","bksp"];
  const frames=Math.ceil(sr*1.72);
  const pair=states.map(state=>{
    const buffer=ctx.createBuffer(1,frames,sr),pcm=buffer.getChannelData(0);
    const iso=state.std==="iso";
    pattern.forEach((id,index)=>{
      const kind=keyVoice(id,false,iso),zone=keyZone(keyPlace(state,id,iso));
      for(const up of [false,true]){
        const start=Math.round(sr*(index*.27+(up?.102:0)));
        const sample=keyBuffer(ctx,state,kind,up,kind?0:index,zone).getChannelData(0);
        for(let i=0;i<sample.length;i++)pcm[start+i]+=sample[i]
      }
    });
    let energy=0,peak=0;
    for(const x of pcm){energy+=x*x;peak=Math.max(peak,Math.abs(x))}
    return {buffer,peak,rms:Math.sqrt(energy/frames)}
  });
  const target=Math.min(...pair.map(p=>p.rms));
  const gains=pair.map(p=>match&&target>0?target/p.rms:1);
  const safety=.84/Math.max(.84,...pair.map((p,i)=>p.peak*gains[i]));
  pair.forEach((p,i)=>{
    const pcm=p.buffer.getChannelData(0);
    for(let j=0;j<pcm.length;j++)pcm[j]*=gains[i]*safety
  });
  return pair
}
function stopListening(){
  audition.token++;
  clearTimeout(audition.timer);
  if(audition.node){
    audition.node.onended=null;audition.node.stop();audition.node.disconnect();audition.node=null
  }
  audition.clear?.();audition.clear=null
}
window.addEventListener("pagehide",stopListening);
document.addEventListener("visibilitychange",()=>{if(document.hidden)stopListening()});
function acousticPanel(parent,a,b){
  const en=I18N.lang==="en",t=(es,eng)=>en?eng:es;
  function el(tag,container,text){
    const node=document.createElement(tag);container.append(node);
    if(text)node.textContent=text;
    return node
  }
  const root=el("section",parent);root.className="listen";root.dataset.noi18n="";
  el("h3",root,t("Comparador acústico","Sound comparison"));
  el("p",root,t("A · S · D · Espacio · Enter · Retroceso","A · S · D · Space · Enter · Backspace"));
  const grid=el("div",root);grid.className="listenGrid";
  const states=[a,b].map(s=>({...s})),cards=[];
  const describe=(s,index)=>{
    const {info}=cards[index];
    info.textContent=keyAudio.bank?audioSource(s).text+" · "+soundCaption(s):audioSource(s).text
  };
  states.forEach((s,i)=>{
    const side=i?"B":"A",card=el("div",grid),btn=el("button",card,"▶ "+t("Escuchar ","Play ")+side);
    card.style.setProperty("--accent",CMP_COL[i]);
    btn.className="btn";btn.dataset.play=side;btn.onclick=()=>play([i]);
    el("strong",card,s.sw.brand+" "+s.sw.name);
    const profile=el("select",card);profile.setAttribute("aria-label",t("Perfil ","Profile ")+side);
    for(const [id,p] of Object.entries(PROFILES))profile.append(new Option(p.n,id));
    profile.value=s.profile;
    profile.onchange=()=>{stopListening();s.profile=profile.value};
    cards.push({card,info:el("small",card)});describe(s,i)
  });
  const label=el("label",root),match=el("input",label);
  match.type="checkbox";match.checked=audition.match!==false;match.onchange=()=>{audition.match=match.checked;stopListening()};
  label.append(t(" Igualar volumen (RMS)"," Match volume (RMS)"));
  const controls=el("div",root);controls.className="listenActions";
  const both=el("button",controls,"▶ A → B"),stop=el("button",controls,t("Parar","Stop"));
  both.className=stop.className="btn";stop.disabled=true;
  both.dataset.play="AB";both.onclick=()=>play([0,1]);stop.onclick=stopListening;
  const status=el("output",controls);status.setAttribute("aria-live","polite");
  el("small",root,t("Los perfiles solo cambian la escucha. El montaje se simula. No mide decibelios reales.",
    "Profile changes affect this preview only. The build is modeled. This does not measure real sound pressure."));
  async function play(order){
    stopListening();const token=audition.token;
    status.textContent=t("Preparando…","Preparing…");stop.disabled=false;
    audition.clear=()=>{stop.disabled=true;status.textContent="";cards.forEach(c=>c.card.classList.remove("playing"))};
    try{
      const ctx=soundContext();
      await Promise.all([ctx.resume(),loadStrikes()]);
      if(token!==audition.token||!root.isConnected)return;
      if(!keyAudio.bank)throw Error("Audio bank unavailable");
      states.forEach(describe);
      const pair=listeningPair(ctx,states,match.checked);
      const stride=pair[0].buffer.length+Math.round(.32*ctx.sampleRate);
      const buffer=ctx.createBuffer(1,stride*(order.length-1)+pair[0].buffer.length,ctx.sampleRate);
      order.forEach((side,i)=>buffer.copyToChannel(pair[side].buffer.getChannelData(0),0,i*stride));
      const node=audition.node=ctx.createBufferSource();
      node.buffer=buffer;updateSpace();node.connect(keyAudio.out);
      const highlight=side=>{
        cards.forEach((c,i)=>c.card.classList.toggle("playing",side===i));
        status.textContent=t("Suena ","Playing ")+(side?"B":"A")
      };
      node.onended=()=>{if(token===audition.token){node.disconnect();audition.node=null;stopListening()}};
      node.start();highlight(order[0]);
      if(order.length>1)audition.timer=setTimeout(()=>highlight(order[1]),1000*stride/ctx.sampleRate)
    }catch{
      if(token===audition.token){stopListening();status.textContent=t("Audio no disponible","Audio unavailable")}
    }
  }
}
