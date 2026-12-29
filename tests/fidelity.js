(()=>{
  const check=(v,msg)=>{if(!v)throw Error(msg)};
  const model=name=>presetState(PRESETS.findIndex(p=>p[1]===name),0,{...st,std:"iso"});
  for(const [name,plate] of [["Rainy 75 Standard","pp"],["Rainy 75 Pro","fr4"]]){
    const s=model(name),g=caseGeom(s);
    check(s.std==="ansi"&&g.keys.length===81&&new Set(g.keys.map(k=>k.id)).size===81,name);
    check(Math.abs(g.w-317.5)<.01&&Math.abs(g.d-139.7)<.01,name+" mm");
    check(buildOf(s).plate===plate,name+" plate");
    for(const a of g.keys)for(const b of g.keys)if(a!==b)
      check(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,"overlap "+a.id+"/"+b.id);
  }
  check(buildOf(model("Neo75")).plate==="pp","Neo75");
  for(const [name,info] of NEW_BOARDS){
    const i=PRESETS.findIndex(p=>p[0]+" "+p[1]===name);
    // los kits con medidas publicadas pasan los mismos controles que los teclados
    const kit=KITS.findIndex(k=>k.b+" "+k.m===name);check(i>=0||kit>=0,"missing "+name);
    const s=i>=0?presetState(i,0,DEFAULT):{...kitState(kit),std:"ansi"},g=caseGeom(s),keys=g.keys.filter(k=>!k.dev);
    check(s.caseModel===name&&decodeState(encodeState(s)).caseModel===name,"roundtrip "+name);
    check(!physicalFit(s).rows.some(r=>r.level==="error"),"fit "+name);
    check(!info.keys||keys.length===info.keys,"keys "+name);
    check(SPECS[name].src.length&&(i>=0?BOARD_BUILD.has(name):buildOf(s).source==="kit")&&modelBase(s).approx,"sources "+name);
    check(new Set(keys.map(k=>k.id)).size===keys.length,"duplicate "+name);
    // The ISO return occupies 1.5u on the upper row and 1.25u below it.
    const flat=g.keys.filter(k=>!k.on).flatMap(k=>k.iso&&k.id==="enter"?
      [{...k,h:1},{...k,x:k.x+.25,y:k.y+1,w:k.w-.25,h:1}]:[k]); // las piezas montadas sobre otra comparten sitio
    for(const a of flat)for(const b of flat)if(a!==b)
      check(a.x+a.w<=b.x||b.x+b.w<=a.x||a.y+a.h<=b.y||b.y+b.h<=a.y,"overlap "+name+" "+a.id+"/"+b.id);
  }
  check(model("5075B Plus").profile==="asa","Akko ASA");
  const idx=PRESETS.findIndex(p=>p[1]==="3068B Plus");
  check(presetState(idx,0,DEFAULT).profile==="cherry"&&presetState(idx,1,DEFAULT).profile==="asa","3068 revisions");
  const rainy=model("Rainy 75 Standard"),he=model("60HE");
  const errors=(s,v)=>physicalFit(s,v).rows.filter(r=>r.level==="error").map(r=>r.id);
  check(!errors(rainy,{space:6.25,rshift:1.75}).length,"stock Rainy");
  check(errors(rainy,{space:7,rshift:2.75}).length===2,"width mismatch");
  check(errors({...rainy,size:"60"}).includes("format"),"format");
  check(errors({...rainy,sw:he.sw,plat:"he"}).includes("pcb"),"PCB");
  check(errors({...he,sw:rainy.sw}).includes("switch"),"HE");
  check(physicalFit(he).rows.some(r=>r.id==="polarity"),"HE polarity unknown");
  check(physicalFit({...rainy,std:"iso"}).rows.some(r=>r.id==="iso"),"ISO adaptation");
  const ctx=new OfflineAudioContext(1,1,48000);
  const energy=buf=>buf.getChannelData(0).reduce((sum,v)=>sum+v*v,0);
  for(const other of ["xda","sa"]){
    const inputs=[rainy,{...rainy,profile:other}];
    const [a,b]=listeningPair(ctx,inputs,true);
    const x=a.buffer.getChannelData(0),y=b.buffer.getChannelData(0);
    check(x.some((v,i)=>Math.abs(v-y[i])>.001),"profile "+other);
    check(x.every((v,i)=>Math.abs(v)<.841&&Math.abs(y[i])<.841),"headroom");
    check(Math.abs(energy(a.buffer)/energy(b.buffer)-1)<.00001,"matched RMS");
    const again=listeningPair(ctx,inputs,true)[0].buffer.getChannelData(0);
    check(x.every((v,i)=>v===again[i]),"repeatable sequence");
  }
  return true;
})()
