"""Factory layouts, platform transitions and printed 3D textures."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width":1280,"height":850})
    errors = []
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.goto((root/"index.html").as_uri())
    page.evaluate("""() => {
      wzClose();
      for(const [m,count,usb,plat] of [
        ["Reclusa X Mini 65%",69,"left","mx"],["QK60 HE",61,"left","he"],
        ["Neo65 Sonic HE+",67,"center","he"],["Magger60 HE",61,"left","he"]
      ]){
        applyPreset(PRESETS.findIndex(p=>p[1]===m),0);
        const keys=buildLayout(st.size,st.std==="iso").keys;
        if(keyCount(keys)!==count||st.look.u!==usb||st.plat!==plat||st.look.t)throw Error(m);
      }
      if(!artById(st.keyOv.space.art)||st.keyOv.w.cap!=="#a43e27")throw Error("Magger graphics");
      const i=PRESETS.findIndex(p=>p[1]==="Magger60 HE");
      const variants=PRESETS[i][2].vars;
      if(variants.length!==6||new Set(variants.map(v=>v.caseColor)).size!==6)throw Error("Magger finishes");
      for(const [j,v] of variants.entries()){
        const s=presetState(i,j,DEFAULT),saved=decodeState(encodeState(s)),g=caseGeom(saved);
        if(saved.caseColor!==v.caseColor||saved.material!==v.material||Math.abs(g.w-291)>.01||
           Math.abs(g.d-110)>.01||Math.abs(g.hf-17.5)>.01||g.ang!==7)throw Error(v.n);
      }
      document.querySelector("#secCaps").open=true;
      renderThemes();
      if(document.querySelector("#presetHint button"))throw Error("pack inside preset");
      const buttons=document.querySelectorAll("#secCaps #themes .love-card");
      if(buttons.length!==2)throw Error("missing R1/R3");
      for(const button of buttons){
        button.click();
        if(Object.values(st.keyOv).some(o=>o.stock)||!st.keyOv.space.art.startsWith("love_"))throw Error("pack cleanup");
      }
      for(const k of KITS.filter(k=>k.ansiOnly)){
        const s=kitState(KITS.indexOf(k),{...st,std:"iso"});
        if(s.plat!=="he"||s.std!=="ansi"||Math.abs(k.parts.reduce((n,p)=>n+p[1],0)-k.price)>.001)throw Error(k.m);
      }
      for(const n of ["Raw HE 40","Raw HE 50","Optical Brown (KS-22)","Optical Red (KS-22)"]){
        const sw=BASE_SW.find(s=>s.name===n);
        if(platOfSw(sw)!==(n.startsWith("Raw")?"he":"optical")||swCompat(sw,"mx"))throw Error(n);
      }
      st.mode="3d";render()
    }""")
    page.wait_for_function("K3.ok&&K3.group",timeout=60000)
    print(page.evaluate("""()=>{
      let feet=0;K3.group.traverse(o=>{if(o.name==="magger-foot")feet++});
      if(!K3.group.getObjectByName("magger-shell")||!K3.group.getObjectByName("magger-weight")||
        feet!==4)throw Error("Magger body");
      for(const id of ["love_space","love_r1_space","love_bksp","love_enter","love_isoenter","nv_love_r3_broken_black"]){
        const a=artById(id),iso=id==="love_isoenter";
        const t=legendTexture({id:"enter",x:0,y:0,iso,w:2,h:1},a.base,"#ffffff",
          {topW:id.endsWith("space")?6:1.6,topD:iso?1.8:.7},a);
        const cv=t.image,d=cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data;
        if(!d.some((v,i)=>i%4===0&&Math.abs(v-d[0])>25))throw Error("blank "+id);
        t.dispose()
      }
      return [PRESETS.length,KITS.length,BASE_SW.length];
    }"""))
    assert not errors, errors
    browser.close()
