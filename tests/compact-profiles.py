"""Factory controls, restore and shared mechanical geometry on the standalone page."""
from pathlib import Path
import os
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width": 1380, "height": 850}, reduced_motion="reduce")
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.goto((root/"index.html").as_uri()+"?lang=es")
    page.evaluate("""()=>{wzClose(); st.mode="2d"; document.querySelector("#preset").closest("details").open=true}""")
    search = page.locator("#presetSearch")
    search.fill("missing-board")
    assert page.locator("#presetB").is_disabled()
    for name,count,usb,variants in [("QK60 HE",61,"left",8),("BH65",68,"left",2),
                                  ("Kafka HE",67,"center",12),("Hummingbird68",68,"center",6)]:
        search.fill(name.replace(" ",""))
        assert page.locator("#preset option:not([disabled])").count()==1
        search.press("Enter")
        assert page.locator("#presetVar button").count()==variants
        print(page.evaluate("""([name,count,usb])=>{
          if (!st.caseModel.endsWith(name)||st.look.u!==usb||st.plat!=="he"||st.std!=="ansi")
            throw Error("model "+st.caseModel);
          const i=+document.querySelector("#preset").value;
          for(let j=0;j<PRESETS[i][2].vars.length;j++){
            const s=presetState(i,j,DEFAULT),saved=decodeState(encodeState(s)),g=caseGeom(saved);
            if(keyCount(g.keys)!==count||s.ks!==saved.ks||s.sw.name!==saved.sw.name||
                (s.look.fc||"")!==(saved.look.fc||"")||s.stab!==saved.stab)throw Error(name+" variant "+j);
            if(name==="Kafka HE"&&s.rgb)throw Error("RGB");
            if(name==="Hummingbird68"&&!physicalFit(saved).rows.some(x=>x.id==="calibration"))
              throw Error("calibration")
          }
          st.view="switches";renderKeyboard();
          if(document.querySelectorAll('#kb use[href="#switchMould"]').length!==count)throw Error("SVG");
          return [name,count,st.sw.name]
        }""",[name,count,usb]),flush=True)
    search.fill("")
    page.evaluate("""()=>{document.querySelector("#quality3d").value="studio";st.mode="3d";render()}""")
    page.wait_for_function("K3.ok&&K3.group&&!K3.pending",timeout=120000)
    print(page.evaluate("""()=>{
      stop3D(); finishAssembly();
      for(const [model,part] of [["BH65","bh-support"],["Kafka HE","kafka-wood"],
        ["QK60 HE","trim-qk"],["Hummingbird68","bird-foot"]]){
        const i=PRESETS.findIndex(p=>p[1]===model);
        const s=presetState(i,0,DEFAULT);s.mode="3d";s.view="switches";replaceSt(s);
        assembleModel();finishAssembly();emptyTrash();
        if(!K3.group.getObjectByName(part)||!K3.group.getObjectByName("he-magnet"))
          throw Error("mesh "+model);
      }
      for(const [name,part] of [["Optical Red (KS-22)","optical-gate"],["Raptor MX Extreme",""]]){
        st.sw=BASE_SW.find(s=>s.name===name);st.plat=platOfSw(st.sw);replaceMechanisms("switches");
        if((part&&!K3.group.getObjectByName(part))||K3.group.getObjectByName("he-magnet"))
          throw Error("swap "+name)
      }
      const state=presetState(PRESETS.findIndex(p=>p[1]==="AL66"),0,DEFAULT);
      state.view="switches";state.mode="3d";replaceSt(state);renderKeyboard();assembleModel();finishAssembly();
      if(!st.sideLight||st.look.t!==2||document.querySelector("#switchMould").getAttribute("transform")!=="rotate(180)")throw Error("AL66");
      const lens=K3.swInst.find(m=>m.geometry===K3.geoC.get("lens"));
      if(!(lens.userData.items[0].oz>0))throw Error("LED orientation");
      const moving=K3.swInst.find(m=>m.userData.mv===1);
      const old=moving.instanceMatrix.array.slice(0,16);swSet(moving,0,0,1,1,0);
      if(!old.every((n,i)=>Math.abs(n-moving.instanceMatrix.array[i])<1e-5))throw Error("rotated stem");
      return "mechanisms OK"
    }"""),flush=True)
    if os.getenv("FULL_CATALOG"):
        for script in ["models.js","fidelity.js"]:
            print(page.evaluate((root/"tests"/script).read_text()),flush=True)
    assert not errors,errors
    browser.close()
