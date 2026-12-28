"""Check the model library and finish options on the shipped page."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    page=browser.new_page(viewport={"width":1280,"height":820},reduced_motion="reduce")
    errors=[]
    page.on("pageerror",lambda e: errors.append(str(e)))
    page.goto((root/"index.html").as_uri()+"?lang=es")
    stats=page.evaluate("""()=>{
      wzClose();
      let finishes=0,kitCols=0,measured=0;
      const all=[...PRESETS.map((_,i)=>presetState(i,0,DEFAULT)),...KITS.map((_,i)=>kitState(i,DEFAULT))];
      for(const s of all){
        const n=s.caseModel,g=caseGeom(s),a=stockCase(s);
        if(!a||!CASE_LINES.has(n)||(!shellSpec(s)&&!maggerCase(s)))throw Error("profile "+n);
        if(g.hole.x<=0||g.hole.y<=0||g.hole.y+g.hole.h>=g.d||g.hole.x+g.hole.w>=g.w)throw Error("frame "+n);
        const size=a.footprint||(!a.col?[SPECS[n]?.w,SPECS[n]?.d]:[]);
        if(size[0]&&Math.abs(size[0]-g.w)+Math.abs(size[1]-g.d)<.01)measured++;
        if(s.look.f&&Math.abs(g.hf-s.look.f)>.01)throw Error("front height "+n);
        if(n==="Weikav Nut65"&&(s.std!=="ansi"||s.look.u!=="center"||keyCount(g.keys)!==67||
          Math.abs(g.w-314)+Math.abs(g.d-113)>.01))throw Error("Nut65 "+keyCount(g.keys));
        if(s.kit)kitCols+=a.col.length;
        const options=modelFinishes(s);
        if(!options.length)throw Error("no colours "+n);
        for(const [label,color,material] of options){
          if(!label||!/^#[0-9a-f]{6}$/i.test(color)||!MATERIALS[material])throw Error("colour "+n+label);
          const copy=decodeState(encodeState({...s,caseColor:color,material}));
          if(copy.caseColor.toLowerCase()!==color.toLowerCase()||copy.material!==material)throw Error("save "+n+label);
          finishes++;
        }
      }
      if([...GMK,...KAP].some(x=>!NOVELTY_KITS[x[0]]))throw Error("missing brand");
      st.mode="2d";applyKit(KITS.findIndex(x=>x.m==="Nut65"));
      document.querySelector("#secCaps").open=true;renderThemes();
      applyPack(ALI.find(x=>x[0]==="Love Story R1"));
      document.querySelector("#modelFinish button:last-child").click();
      if(st.keyOv.space.art!=="love_r1_space"||Math.abs(caseGeom(st).w-314)>.001)throw Error("finish reset");
      document.querySelector("#filterNov").click();
      const count=document.querySelectorAll("#themes .theme:not([hidden])").length;
      if(count!==Object.keys(NOVELTY_KITS).length)throw Error("filter "+count);
      for(const n of ["GMK 9009","GMK WoB","GMK BoW","GMK Shoko"]){
        applyPack(GMK.find(x=>x[0]===n));
        const first=document.querySelector("#novOptions button:not([disabled])");
        if(!first)throw Error(n);
        first.click();
        if(!Object.values(st.keyOv).some(x=>x.nov===first.dataset.nov))throw Error("unable to select "+n)
      }
      st.mode="3d";render();
      return {models:all.length,finishes,kitCols,measured,sets:count,options:Object.values(NOVELTY_KITS).flat().reduce((a,v)=>a+v.keys.length,0)}
    }""")
    print(stats,flush=True)
    page.wait_for_function("K3.ok&&K3.group&&!K3.pending",timeout=120000)
    if os.getenv("FULL_CATALOG"):
        for start in range(0,stats["models"],10):
            print("checking",start,flush=True)
            page.evaluate("""start=>{
              stop3D();
              for(let i=start;i<Math.min(start+10,PRESETS.length+KITS.length);i++){
                const s=i<PRESETS.length?presetState(i,0,DEFAULT):kitState(i-PRESETS.length,DEFAULT);
                replaceSt(s);
                renderKeyboard();assembleModel();emptyTrash();
                const mesh=K3.group.getObjectByName(maggerCase(st)?"magger-shell":"shell-"+shellSpec(st).line);
                if(!mesh||!K3.group.getObjectByName("underside"))throw Error("mesh "+s.caseModel);
                mesh.geometry.computeBoundingBox();
                const size=mesh.geometry.boundingBox.getSize(new THREE.Vector3()),g=caseGeom(s);
                if(![...size.toArray(),...mesh.geometry.attributes.normal.array].every(Number.isFinite)||
                  Math.abs(size.x*19.05-g.w)>.01||Math.abs(size.z*19.05-g.d)>.01)throw Error("bounds "+s.caseModel);
              }
            }""",start)
    assert not errors,errors
    browser.close()
