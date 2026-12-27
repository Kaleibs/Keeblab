"""Pack alternatives are compatible, inspectable and retained in share state."""
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os
from pathlib import Path
from threading import Thread
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
handler = functools.partial(SimpleHTTPRequestHandler, directory=root / "dist")
with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
    Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
    for url in [(root / "index.html").as_uri(), f"http://127.0.0.1:{server.server_port}/index.html"]:
        for lang,w in [("es",1440),("en",390)]:
            p = browser.new_page(viewport={"width":w,"height":920}, is_mobile=w==390,
                has_touch=w==390, device_scale_factor=1)
            errors=[];p.on("pageerror", lambda e:errors.append(str(e)))
            p.goto(f"{url}?lang={lang}")
            p.wait_for_function("typeof renderNovelties==='function' && !!document.querySelector('#kb g')")
            p.evaluate("""() => {
              wzClose();
              const catalogue=[...GMK,...ALI,...KAP], names=new Set(catalogue.map(x=>x[0]));
              for(const [name, groups] of Object.entries(NOVELTY_KITS)){
                if(!names.has(name))throw Error('Unreachable pack: '+name);
                for(const g of groups){
                  if(!/^https:\\/\\//.test(g.source)||!g.keys.length)throw Error('Missing source: '+name);
                  const signatures=new Set();
                  for(const opt of g.keys){
                    const [art,es,en,width,row,height,iso]=opt,A=artById(art);
                    if(!A?.L.length||!es||!en||width<1||width>7||!['top','q','a','lower',null].includes(row))
                      throw Error('Invalid alternative '+name+' '+JSON.stringify(opt));
                    if(iso&&(width!==1.5||height!==2||!A.portrait))throw Error('ISO geometry '+art);
                    const sig=JSON.stringify([art,width,row,height,iso]);
                    if(signatures.has(sig))throw Error('Duplicate '+sig);
                    signatures.add(sig);
                  }
                }
              }
              st.caseModel='';st.size='100';st.std='ansi';st.mode='2d';
              document.querySelector('#secCaps').open=true;renderThemes();
              applyPack(ALI.find(p=>p[0]==='Love Story'));
              document.querySelector('#novPanel').open=true;
            }""")
            if w==390: p.locator('#mnav [data-s=secCaps]').click()
            p.locator("#novSlot").select_option("esc")
            p.get_by_role("button", name=("Corazón sobre crema · 1u" if lang=="es" else "Heart on cream · 1u")).click()
            assert p.evaluate("st.keyOv.esc.nov==='nv_love_r3_heart_cream' && !!document.querySelector('#kb [data-id=esc] path')")
            assert p.evaluate("decodeState(encodeState(st)).keyOv.esc.nov==='nv_love_r3_heart_cream'")
            p.locator("#novReset").click()
            assert p.evaluate("st.keyOv.esc.art==='love_esc' && !st.keyOv.esc.nov")
            p.locator("#novSlot").select_option("enter")
            assert p.locator("[data-nov=love_isoenter]").is_disabled()
            p.evaluate("st.std='iso';render()")
            assert p.locator("[data-nov=love_enter]").is_disabled()
            p.locator("[data-nov=love_isoenter]").click()
            assert p.evaluate("st.keyOv.enter.art==='love_enter' && st.keyOv.enter.iso.nov==='love_isoenter'")
            p.evaluate("""() => {
              st=decodeState(encodeState(st));
              applyPack(KAP[0]);
              if(st.keyOv.enter?.art||st.keyOv.q||st.keyOv.esc?.art)throw Error('Old pack artwork survived save and swap');
              st.std='ansi';render();
            }""")
            p.locator("#novSlot").select_option("enter")
            p.locator("[data-nov=nv_ghost_ansi_black]").click()
            assert p.evaluate("st.keyOv.enter.nov==='nv_ghost_ansi_black'")
            p.evaluate("st.std='iso';render()")
            assert p.evaluate("!keyOverride(noveltyLayout().find(k=>k.id==='enter'))?.nov")
            p.locator("[data-nov=nv_ghost_iso_black]").click()
            assert p.evaluate("keyOverride(noveltyLayout().find(k=>k.id==='enter')).nov==='nv_ghost_iso_black'")
            p.locator("#novReset").click()
            assert p.evaluate("!keyOverride(noveltyLayout().find(k=>k.id==='enter'))?.nov")
            p.evaluate("st.std='ansi';render()")
            assert p.evaluate("keyOverride(noveltyLayout().find(k=>k.id==='enter'))?.nov==='nv_ghost_ansi_black'")
            if w==1440:
                p.evaluate("st.mode='3d';render()")
                p.wait_for_function("K3.ok && K3.group && K3.r.domElement.isConnected",timeout=45000)
                assert p.evaluate("K3.r.domElement.width > 0 && K3.r.info.render.calls > 0")
            assert not errors, errors
            print(f"PASS {url} {lang} {w}px: alternatives, real fit, reset, share, pack swap",flush=True)
            p.close()
    browser.close()
