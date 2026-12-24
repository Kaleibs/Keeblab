"""Audit every factory state in the shipped app; optionally print its inventory."""
from pathlib import Path
import json
import os
import sys
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None)
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.goto((root / "index.html").as_uri() + "?lang=es")
    data = page.evaluate("""() => {
      const inventory=[],sources=Object.fromEntries(FACTORY_VARIANT_REFS);
      const refFor=n=>sources[n]||"";
      for(const [i,[brand,name,c]] of PRESETS.entries()){
        const full=brand+" "+name;
        for(const [v,choice] of (c.vars?.length?c.vars:[null]).entries()){
          const s=presetState(i,v,{...DEFAULT,std:"ansi",lang:"en"});
          const round=decodeState(encodeState(s)), count=keyCount(buildLayout(s.size,s.std==="iso",s).keys);
          const expected=choice?.sw||c.sw;
          if(!s.sw.name||!expected||s.sw.name!==expected.name||s.sw.brand!==expected.brand
            ||!swCompat(s.sw,s.plat)||round.sw.name!==s.sw.name||round.caseColor!==s.caseColor||
            round.profile!==s.profile||round.capMat!==s.capMat||round.std!==s.std||round.lang!==s.lang)
            throw Error("Stock save/restore: "+full+" "+v);
          const g=caseGeom(s),a=buildLayout(s.size,s.std==="iso",s),keys=a.keys;
          if(![g.w,g.d].every(f=>Number.isFinite(f)&&f>0)||new Set(keys.filter(k=>!k.dev).map(k=>k.id)).size!==keyCount(keys))
            throw Error("Geometry: "+full+" "+v);
          if(choice?.caseColor&&s.caseColor!==choice.caseColor)throw Error("Color: "+full+" "+v);
          inventory.push([full,choice?.n||s.themeName,s.caseColor,s.sw.brand+" "+s.sw.name,
            s.std.toUpperCase()+"-"+s.lang.toUpperCase(),count,
            g.w.toFixed(1)+" × "+g.d.toFixed(1),refFor(full),SPECS[full]?.src?.[0]||""])
        }
      }
      const idx=(b,n)=>PRESETS.findIndex(p=>p[0]===b&&p[1]===n);
      const rapid=presetState(idx("Logitech","PRO X2 RAPID"),0,DEFAULT);
      const a=buildLayout(rapid.size,false,rapid),b=withSt(rapid,()=>buildLayout(rapid.size,false));
      if(JSON.stringify(a)!==JSON.stringify(b)||!a.keys.some(k=>k.id==="screen")||keyCount(a.keys)!==84)
        throw Error("inactive PRO X2 RAPID display");
      const k100=idx("Corsair","K100 RGB");
      for(const [v,platform] of [[0,"optical"],[1,"mx"]]){
        const s=presetState(k100,v,{...DEFAULT,std:"iso",lang:"es"});
        const {keys}=buildLayout(s.size,false,s),g=caseGeom(s);
        const rail=keys.filter(k=>k.id.startsWith("macro"));
        if(s.plat!==platform||s.std!=="ansi"||s.lang!=="en"||keyCount(keys)!==110||rail.length!==6||
           rail.some((k,i)=>k.x!==0||legendFor(k.id,"en",false).m!=="G"+(i+1))||
           keys.filter(k=>!rail.includes(k)).some(k=>k.x<=1)||
           Math.abs(g.w-470)>.1||Math.abs(g.d-166)>.1)
          throw Error("K100 US "+platform);
        if(buildLayout(s.size,false,{...s,customBase:true}).keys.some(k=>k.id.startsWith("macro")))
          throw Error("K100 macro rail leaked into generic build");
      }
      const akko=presetState(idx("Akko","5075B Plus"),0,DEFAULT);
      if(!stockAppearance(akko)||stockAppearance({...akko,profile:"sa"})||
          stockAppearance({...akko,theme:{...akko.theme,alpha:"#abcdef"}}))
        throw Error("custom caps identified as factory");
      const saved={...WZ};
      try{
        const id=idx("Razer","BlackWidow V3");
        WZ.budget=300;
        WZ.feel="lineal";
        const linear=wzPrebuiltCandidates().filter(r=>r.i===id);
        WZ.feel="tactil";
        const tactile=wzPrebuiltCandidates().filter(r=>r.i===id);
        if(!linear.some(r=>r.name.includes("Yellow"))||linear.some(r=>r.name.includes("Green"))||
           !tactile.some(r=>r.name.includes("Green"))||tactile.some(r=>r.name.includes("Yellow")))
          throw Error("wizard factory switch filter");
      }finally{Object.assign(WZ,saved)}
      const at=(k,id)=>k.find(x=>x.id===id),has=(k,id)=>!!at(k,id);
      for(const [brand,name,expected,checks] of [
        ["ATK","Edge 75 HE",82,k=>k.some(x=>x.id==="prtsc")&&!k.some(x=>x.id==="knob")],
        ["Attack Shark","X85",81,k=>k.some(x=>x.id==="end")&&!k.some(x=>x.id==="ralt")],
        ["Yunzii","B75 Pro",82,k=>k.some(x=>x.id==="end")&&!k.some(x=>x.id==="prtsc")],
        ["Yunzii","AL68",66,k=>k.some(x=>x.id==="esc")&&!k.some(x=>x.id==="grave")],
        ["Yunzii","AL80",79,k=>at(k,"screen").y>at(k,"pgdn").y&&at(k,"knob").y<1],
        ["Qwertykeys","QK100 Mk2",100,k=>has(k,"screen")&&has(k,"matrix")&&has(k,"touch")&&!has(k,"knob")],
        ["Razer","Huntsman V3 Pro TKL",84,k=>has(k,"knob")&&!has(k,"screen")&&k.filter(x=>x.id==="btn").length===2],
        ["Gamakay","LK75",83,k=>at(k,"knob").w>=2],
        ["MelGeek","Viva63 HE",64,k=>k.some(x=>x.id==="up")&&k.some(x=>x.id==="knob")&&k.some(x=>x.id==="screen")],
        ["8BitDo","Retro 108",108,k=>k.some(x=>x.id==="extra4")],
        ["Wobkey","Crush 80",88,k=>has(k,"f13")&&has(k,"leds")],
        ["Lemokey","L3",91,k=>at(k,"knob").x<1&&has(k,"extra4")],
        ["Lemokey","P1 Pro",81,k=>has(k,"knob")],
        ["Keychron","Q3 HE",87,k=>at(k,"knob").x<at(k,"prtsc").x],
        ["Keychron","Q65 Max",72,k=>at(k,"knob").x<1&&has(k,"macro4")],
        ["NuPhy","Air60 V2",64,k=>at(k,"lshift").w===2&&has(k,"up")],
        ["Lofree","Block 98",98,k=>k.filter(x=>x.id==="knob").length===2],
        ["HHKB","Professional HYBRID Type-S",60,k=>at(k,"lctrl").y===2&&at(k,"grave").x===14&&!has(k,"caps")],
        ["HHKB","Studio",60,k=>has(k,"stick")&&k.filter(x=>x.id==="btn").length===3],
        ["Epomaker","TH40",44,k=>has(k,"space2")&&!has(k,"esc")],
        ["Royal Kludge","S98",98,k=>has(k,"screen")&&has(k,"knob")],
        ["AULA","F99",99,k=>at(k,"kp0").w===1],
        ["Luminkey","Luminkey75 V2",81,k=>has(k,"knob")],
      ]){
        const s=presetState(idx(brand,name),0,DEFAULT);
        const {keys}=buildLayout(s.size,false,s);
        if(keyCount(keys)!==expected||!checks(keys))throw Error(name+" factory layout")
      }
      for(const [name,expected,check] of [
        ["Zuoya GMK81",79,k=>!has(k,"knob")&&has(k,"screen")],
        ["Chilkey ND75",80,k=>!has(k,"knob")&&at(k,"screen").y>at(k,"pgdn").y&&at(k,"screen").h>1],
        ["Weikav Nut75",82,k=>!has(k,"screen")&&at(k,"knob").y>4],
        ["Wuque Studio Zoom75 TIGA",80,k=>at(k,"knob").y>4&&at(k,"screen").y<1],
        ["Wuque Studio Zoom65 V3",67,k=>at(k,"screen").w<=1&&!has(k,"knob")],
        ["Wuque Studio Zoom98",103,k=>has(k,"screen")&&!has(k,"knob")],
        ["Qwertykeys QK65 MK3",63,k=>has(k,"screen")&&has(k,"matrix")&&!has(k,"knob")],
        ["Qwertykeys QK80 MK2",84,k=>has(k,"screen")&&has(k,"matrix")&&!has(k,"knob")],
        ["MonsGeek M2 (QMK)",98,k=>!k.some(x=>x.id==="knob")],
        ["MonsGeek M5W",108,k=>k.some(x=>x.id==="extra4")],
        ["Keychron Q6 Max (Barebone, knob)",108,k=>k.find(x=>x.id==="knob").x<k.find(x=>x.id==="prtsc").x],
        ["Keychron Q3 Pro (Barebone)",87,k=>k.find(x=>x.id==="knob").x<k.find(x=>x.id==="prtsc").x],
        ["KPrepublic BM40 RGB Hotswap (PCB ortolineal)",47,k=>k.every(x=>x.w===1||x.id==="space")],
        ["KBDfans Athena75",80,k=>has(k,"screen")&&has(k,"btn")],
        ["KBDfans Agar",60,k=>at(k,"lctrl").y===2],
        ["MM Studio Class65 V3",71,k=>at(k,"f5").y===4&&at(k,"f5").x===0],
        ["Qwertykeys Neo98",101,k=>at(k,"kp0").w===2&&has(k,"f13")],
        ["Qwertykeys Neo70",71,k=>has(k,"ins")&&!has(k,"f1")],
        ["CannonKeys Satisfaction75 R2",81,k=>at(k,"knob").y>at(k,"screen").y],
        ["Leobog Hi75",81,()=>true],["Leobog Hi8",80,()=>true],
      ]){
        const s=kitState(KITS.findIndex(k=>k.b+" "+k.m===name),{...DEFAULT,std:"ansi"});
        const {keys}=buildLayout(s.size,false,s);
        if(keyCount(keys)!==expected||!check(keys))throw Error(name+" kit layout "+keyCount(keys))
      }
      // Every board starts with Esc, stays inside its plate and has readable backlit legends.
      const boards=PRESETS.flatMap(([b,n,c],i)=>(c.vars?.length?c.vars:[null]).map((_,v)=>presetState(i,v,DEFAULT)))
        .concat(KITS.map((_,i)=>kitState(i,DEFAULT)));
      for(const s of boards)for(const iso of [false,true]){
        const {keys,W,H}=buildLayout(s.size,iso,s),ids=keys.map(k=>k.id);
        // The TH40 has no Esc key; HHKB layouts keep grave in the top right corner.
        const grave=keys.find(k=>k.id==="grave");
        if(ids.includes("esc")===(s.caseModel==="Epomaker TH40")||(/^6[05]/.test(s.size)&&grave&&grave.x<1))throw Error("Esc: "+s.name);
        if(keys.some(k=>k.x<-.01||k.y<-.01||k.x+k.w>W+.01||k.y+k.h>H+.01))throw Error("Bounds: "+s.name);
        const flat=keys.filter(k=>!k.on&&!k.iso&&!k.margin);
        for(const a of flat)for(const b of flat)if(a!==b&&(a.dev||b.dev)&&a.x+a.w>b.x+.01&&b.x+b.w>a.x+.01&&a.y+a.h>b.y+.01&&b.y+b.h>a.y+.01)
          throw Error("Overlap: "+s.name+" "+a.id+" "+b.id);
        withSt(s,()=>{setBoard(keys,W,H);
          for(const k of keys){if(k.dev)continue;const {cap,leg}=capColors(k),c=legColor(k,leg);
            if(c!==leg&&contrast(c,cap)<2.99)throw Error("Legend: "+s.name+" "+k.id)}})
      }
      // Fixed row lighting gives one colour to each physical row.
      const asta=presetState(idx("Trust","GXT 865 Asta"),0,DEFAULT);
      withSt(asta,()=>{const {keys,W,H}=buildLayout(asta.size,false);setBoard(keys,W,H);
        ["esc","grave","tab","caps","lshift","lctrl"].forEach((id,i)=>{const k=keys.find(k=>k.id===id);
          if(rgbAt(0,(k.y+.5)/H)!==ROW_PAL[i])throw Error("Row light "+id)})});
      const old=sanitize({size:"65",keyOv:{grave:{cap:"#112233",leg:"#ffffff"}}});
      if(old.keyOv.esc?.cap!=="#112233"||old.keyOv.grave)throw Error("Esc override migration");
      return {models:PRESETS.length,variants:inventory.length,firstPartyModels:FACTORY_VARIANT_REFS.size,inventory}
    }""")
    assert not errors, errors
    if "--markdown" in sys.argv:
        esc = lambda s: str(s or "—").replace("|", "&#124;")
        print("# Comprobación de premontados\n")
        print(f'**{data["models"]} modelos · {data["variants"]} configuraciones.** '
              f'{data["firstPartyModels"]} modelos con fuente de variantes contrastada en esta pasada. '
              'La prueba comprueba qué carga KeebLab; no valida por sí sola el teclado real.\n')
        print("El color mostrado es aproximado. Las medidas son del modelo renderizado, no certifican cotas de fabricación. "
              "En modelos sin referencia de variante, el acabado, el switch y la distribución pueden requerir confirmación. "
              "La última columna es una referencia previa de catálogo, no verificación de todas las variantes.\n")
        print("| Modelo | Variante que carga | Carcasa | Switch | Distribución | Teclas | Render (mm) | Fuente de variantes | Referencia previa |")
        print("|---|---|---|---|---|---:|---|---|---|")
        for model, variant, col, sw, layout, count, dims, refs, spec in data["inventory"]:
            row = [model, variant, col, sw, layout, count, dims, f"[Fuente]({refs})" if refs else "Sin confirmar",
                   f"[Referencia]({spec})" if spec else "—"]
            print("| " + " | ".join(map(esc, row)) + " |")
    else:
        print(json.dumps({k:v for k,v in data.items() if k != "inventory"}, ensure_ascii=False))
