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
  const rainy=model("Rainy 75 Standard"),he=model("60HE");
  const errors=(s,v)=>physicalFit(s,v).rows.filter(r=>r.level==="error").map(r=>r.id);
  check(!errors(rainy,{space:6.25,rshift:1.75}).length,"stock Rainy");
  check(errors(rainy,{space:7,rshift:2.75}).length===2,"width mismatch");
  check(errors({...rainy,size:"60"}).includes("format"),"format");
  check(errors({...rainy,sw:he.sw,plat:"he"}).includes("pcb"),"PCB");
  check(errors({...he,sw:rainy.sw}).includes("switch"),"HE");
  check(physicalFit(he).rows.some(r=>r.id==="polarity"),"HE polarity unknown");
  check(physicalFit({...rainy,std:"iso"}).rows.some(r=>r.id==="iso"),"ISO adaptation");
  return true;
})()
