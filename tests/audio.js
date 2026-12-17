// Ejecutar con page.evaluate una vez cargado el banco de producción.
(() => {
  const ctx=new OfflineAudioContext(1,1,48000);
  const preset=name=>presetState(PRESETS.findIndex(p=>p[1]===name),0,DEFAULT);
  const board=preset("5075B Plus");
  const render=(state,kind,up)=>keyBuffer(ctx,state,kind,up).getChannelData(0);
  const check=(ok,msg)=>{if(!ok)throw Error(msg)};
  const rms=x=>Math.sqrt(x.reduce((s,v)=>s+v*v,0)/x.length);
  const diff=(a,b)=>a.some((v,i)=>Math.abs(v-b[i])>.001);
  const kinds=["space","enterAnsi","enterIso","bksp","shift","numpad","other"];
  for(const [id,iso,expected] of [["space",false,"space"],["bksp",false,"bksp"],
    ["enter",false,"enterAnsi"],["enter",true,"enterIso"],["rshift",false,"shift"],
    ["kpenter",true,"numpad"],["kpplus",false,"numpad"],["kp0",false,"numpad"]]){
    check(keyVoice(id,true,iso)===expected,id);
  }
  check(!keyVoice("lshift",false,true),"Short ISO Shift");
  for(const s of [board,preset("BlackWidow V3"),preset("Apex Pro TKL"),{...board,sw:BASE_SW[0]}]){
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
  // Centinela: cambiar solo la toma de Enter no debe alterar otras teclas.
  const pack=keyAudio.packs.get(voiceOf(board.sw).pack);
  for(const up of [false,true]){
    const slot=up?"r5":"p5",original=pack[slot],before=kinds.map(k=>render(board,k,up));
    try{
      pack[slot]=new Float32Array(original.length);keyAudio.cache.clear();
      kinds.forEach((k,i)=>check(diff(before[i],render(board,k,up))===k.startsWith("enter"),k+" "+slot))
    }finally{pack[slot]=original;keyAudio.cache.clear()}
  }
  return true
})()
