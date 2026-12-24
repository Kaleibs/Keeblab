// Ejecutar con page.evaluate una vez cargado el banco de producción.
(() => {
  const ctx=new OfflineAudioContext(1,1,48000);
  const preset=name=>presetState(PRESETS.findIndex(p=>p[1]===name),0,DEFAULT);
  const board=preset("5075B Plus");
  const render=(state,kind,up)=>keyBuffer(ctx,state,kind,up).getChannelData(0);
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const rms=x=>Math.sqrt(x.reduce((s,v)=>s+v*v,0)/x.length);
  const diff=(a,b)=>a.some((v,i)=>Math.abs(v-b[i])>.001);
  for(const [id,hz] of TRAVEL_HZ){
    const sw=BASE_SW.find(s=>s.brand+" "+s.name===id);
    check(sw&&hz>=1000&&hz<4000,id+" travel reference");
    const state={...board,sw};
    const down=render(state,0,false),up=render(state,0,true);
    try{
      TRAVEL_HZ.set(id,hz*.57);keyAudio.cache.clear();
      check(!diff(up,render(state,0,true))&&diff(down,render(state,0,false)),id+" travel isolation")
    }finally{TRAVEL_HZ.set(id,hz);keyAudio.cache.clear()}
  }
  const late=keyAudio.packs.get("blackink").r7;
  const aligned=alignedClip(late,24000,true);
  check(clipInfo(late,24000).onset>.034&&clipInfo(aligned,24000).onset<.004,"late Black Ink release");
  check(aligned!==late&&aligned[0]===0&&power(aligned)>.88*power(late),"preserve return");
  for(const bank of [keyAudio.packs,keyAudio.pbt])for(const [name,slots] of bank)
    for(const [id,clip] of Object.entries(slots))if(id[0]==="r"){
      const x=alignedClip(clip,24000,true),end=releaseEnd(clipInfo(x,24000));
      check(clipInfo(x,24000).onset<end-.006&&power(x)>.87*power(clip),name+" "+id)
    }
  for(const [first,next] of [["K65 PLUS","BlackWidow V4 75%"],["K2","Halo75 V2"]]){
    const a=preset(first),b=preset(next);
    keyPlaces.clear();keyPlace(a,"f9",false);
    const warm=keyPlace(b,"f9",false);
    keyPlaces.clear();
    check(warm[0]===keyPlace(b,"f9",false)[0],next+" stereo after "+first)
  }
  let referenced=0;
  for(const sw of BASE_SW){
    const s={...board,sw},key=sw.brand+" "+sw.name,g=SWITCH_GUIDE.get(key);
    if(audioSource(s,false).level!=="real"){
      check(g&&RESPONSE[g[0]]&&(/^[a-zA-Z0-9_-]{11}$/.test(g[2])||g[2].startsWith("https://")),key+" guide");
      referenced++
    }
    const a=render(s,0,false),b=render(s,0,true);
    check(diff(a,b)&&rms(a)>.0001&&rms(b)>.00001&&[a,b].every(x=>x.every(v=>Number.isFinite(v)&&Math.abs(v)<.921)),key+" dynamics")
  }
  check(referenced===SWITCH_GUIDE.size,"Guide coverage");
  for(const sw of BASE_SW.filter(w=>w.brand==="Cherry"&&["MX Red","MX Black","MX Brown","MX Blue"].includes(w.name)||w.type==="EC")){
    const s={...board,sw,capMat:sw.type==="EC"?"PBT":"ABS"};
    const bank=materialPack(s);
    check(["r0","r5","r6","r7"].every(k=>bank?.[k]?.length&&rms(bank[k])>.001),sw.name+" returns");
    check(diff(render(s,"bksp",true),render(s,"enterAnsi",true)),sw.name+" stabilized returns")
  }
  const kinds=["space","enterAnsi","enterIso","bksp","shift","numpad","other"];
  for(const [id,iso,expected] of [["space",false,"space"],["bksp",false,"bksp"],
    ["enter",false,"enterAnsi"],["enter",true,"enterIso"],["rshift",false,"shift"],
    ["kpenter",true,"numpad"],["kpplus",false,"numpad"],["kp0",false,"numpad"]]){
    check(keyVoice(id,true,iso)===expected,id);
  }
  check(!keyVoice("lshift",false,true),"Short ISO Shift");
  const pbt=["MX Black","MX Brown","MX Blue"].map(name=>{
    const s={...board,sw:BASE_SW.find(w=>w.brand==="Cherry"&&w.name===name)};
    const pack=pbtSource(s);
    check(pack&&Object.keys(pack).length===12&&!pbtSource({...s,capMat:"ABS"}),name+" PBT");
    for(const slot of ["p5","r5"]){
      const original=pack[slot],up=slot==="r5",before=kinds.map(k=>render(s,k,up));
      try{
        pack[slot]=new Float32Array(original.length);keyAudio.cache.clear();
        kinds.forEach((k,i)=>check(diff(before[i],render(s,k,up))===k.startsWith("enter"),name+k+slot))
      }finally{pack[slot]=original;keyAudio.cache.clear()}
    }
    return s
  });
  for(const s of [...pbt,board,preset("BlackWidow V3"),preset("Apex Pro TKL"),{...board,sw:BASE_SW[0]}]){
    const groups=[[],[]];
    for(const kind of kinds){
      const down=render(s,kind,false),up=render(s,kind,true);
      check(diff(down,up)&&rms(up)<rms(down),s.sw.name+" "+kind+" release");
      for(const [i,x] of [down,up].entries()){
        check(x.every(v=>Number.isFinite(v)&&Math.abs(v)<=.921)&&rms(x)>.0001,"range");
        check(groups[i].every(y=>diff(x,y)),s.sw.name+" duplicate "+kind);
        groups[i].push(x)
      }
    }
  }
  // Barra espaciadora y Enter: cuerpo grave propio, nivel cercano al de una letra y un solo golpe.
  const deep=x=>{
    const k=1-Math.exp(-2*Math.PI*800/ctx.sampleRate);let a=0,b=0,sum=0;
    for(const v of x){a+=k*(v-a);b+=k*(a-b);sum+=b*b}
    return sum/power(x)
  };
  for(const sw of BASE_SW){
    const s={...board,sw},name=sw.brand+" "+sw.name,letter=render(s,0,false),bar=render(s,"space",false),enter=render(s,"enterAnsi",false);
    check(deep(bar)>.3&&(sw.type==="EC"||deep(bar)>deep(letter)),name+" space body "+deep(bar).toFixed(2));
    check(deep(bar)>deep(enter),name+" space deeper than Enter");
    for(const x of [bar,enter]){
      const level=10*Math.log10(heardPower(x,ctx.sampleRate)/heardPower(letter,ctx.sampleRate));
      check(level>-5&&level<8,name+" wide level "+level.toFixed(1));
    }
    check(diff(bar,keyBuffer(ctx,s,"space",false,1).getChannelData(0)),name+" identical spaces")
  }
  // El Enter del MX Brown y el espacio del MX Red traían el golpe fuerte 30-40 ms tarde.
  const lag=(clip,rate)=>{
    let main=0;for(let i=1;i<clip.length;i++)if(Math.abs(clip[i])>Math.abs(clip[main]))main=i;
    return main/rate
  };
  const brown=keyAudio.pbt.get("MX Brown").p5,red=keyAudio.bank[9];
  for(const [clip,rate] of [[brown,24000],[red,44100]]){
    const tight=tightClip(alignedClip(clip,rate,false),rate,.01);
    check(lag(clip,rate)>.025&&lag(tight,rate)<.016,"late strike "+lag(tight,rate))
  }
  // Centinela: cambiar solo la toma de Enter no debe alterar otras teclas.
  const pack=keyAudio.packs.get(voiceOf(board.sw).pack);
  for(const up of [false,true]){
    const slot=up?"r5":"p5",original=pack[slot],before=kinds.map(k=>render(board,k,up));
    try{
      pack[slot]=new Float32Array(original.length);keyAudio.cache.clear();
      kinds.forEach((k,i)=>check(diff(before[i],render(board,k,up))===k.startsWith("enter"),k+" "+slot))
    }finally{pack[slot]=original;keyAudio.cache.clear()}
  }
  // Mismo preset, switch, material, tecla, toma y frecuencia de muestreo.
  check(board.sw.name==="V3 Cream Yellow Pro"&&board.capMat==="PBT","preset");
  function t95(x){
    const target=.95*x.reduce((s,v)=>s+v*v,0);
    let sum=0;
    for(let i=0;i<x.length;i++)if((sum+=x[i]*x[i])>=target)return (i+1)*1000/ctx.sampleRate;
    throw Error("No energy")
  }
  for(const up of [false,true]){
    const all=Object.keys(PROFILES).map(profile=>render({...board,profile},0,up));
    all.forEach((x,i)=>check(all.slice(0,i).every(y=>diff(x,y)),"duplicate cap "+i));
    const trio=["cherry","xda","sa"].map(profile=>render({...board,profile},0,up));
    const levels=trio.map(rms),times=trio.map(t95);
    check(20*Math.log10(Math.max(...levels)/Math.min(...levels))<.5,"profile RMS");
    check(times[1]>times[0]+1&&times[2]>times[1]+1,"T95 "+times);
    // Medir la respuesta a un impulso para aislar el perfil de la grabación.
    const modes=["cherry","xda","sa"].map(profile=>{
      const x=new Float32Array(4800);x[1]=1;
      capResponse(x,ctx.sampleRate,CAP_SOUND[profile],null,up,false);
      let crossings=0;
      for(let i=480;i<1440;i++)if(x[i-1]<0&&x[i]>=0)crossings++;
      return crossings
    });
    check(new Set(modes).size===3,"resonances "+modes)
  }
  check(keyAudio.cache.size<=32,"cache");
  const link=document.createElement("a");
  const targets=PRESETS.filter(([brand])=>["Akko","Razer","Yunzii"].includes(brand));
  for(const [brand,model] of targets){
    const ref=BOARD_VIDEOS.get(brand+" "+model);
    if(model==="Bun Wonderland 5075 V5"){
      const sw=preset(model).sw;
      check(!ref&&SWITCH_GUIDE.has(sw.brand+" "+sw.name),"Piano Pro switch-only reference")
    }else check(ref&&/^[a-zA-Z0-9_-]{11}$/.test(ref[0]),model+" reference")
  }
  audioReference(link,BOARD_VIDEOS.get(board.caseModel),"Akko",false);
  check(link.href==="https://www.youtube.com/watch?v=n8gcLIyMNUQ","5075B Plus");
  audioReference(link,BOARD_VIDEOS.get("Akko 3068B Plus"),"Akko",true);
  check(link.textContent.includes("V3 Cream Yellow Pro")&&link.href.includes("xyAZwd26WMA"),"3068B variant");
  audioReference(link,undefined,"",false);
  check(link.hidden&&!link.hasAttribute("href"),"stale video");
  check(!sampleFor(board)&&SWITCH_VIDEOS.has(board.sw.brand+" "+board.sw.name),"Akko simulation");
  return true
})()
