"""Regression for Tofu60 cases and Taro/Tako: standalone and served builds."""
import functools
import http.server
import os
import pathlib
import threading
from playwright.sync_api import sync_playwright

root = pathlib.Path(__file__).resolve().parents[1]
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=root / "dist")
with http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever, daemon=True).start()
    browser = pw.chromium.launch(
        executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    )
    for base in [(root / "index.html").as_uri(), f"http://127.0.0.1:{server.server_port}/index.html"]:
        for lang, width in [("es", 1440), ("en", 390)]:
            p = browser.new_page(viewport={"width": width, "height": 850})
            errors = []
            p.on("pageerror", lambda e: errors.append(str(e)))
            p.goto(f"{base}?lang={lang}")
            p.wait_for_function("typeof applyKit==='function' && !!document.querySelector('#kb g')")
            p.evaluate("""() => {
              wzClose(); renderThemes();
              const kits = KITS.filter(k => /^Tofu60 (Redux|3[.]0)/.test(k.m));
              if (kits.length !== 3) throw Error('missing or duplicate Tofu kit');
              const taro = GMK.find(p => p[0] === 'GMK Taro');
              const tako = GMK.find(p => p[0] === 'GMK Tako');
              for (const k of kits) for (const std of ['ansi','iso']) {
                st.std = std;
                KITCOL[k.m] = k.col.findIndex(([n]) => /purple|lavender/i.test(n));
                if (KITCOL[k.m] < 0) throw Error('missing purple/lavender case');
                const i = KITS.indexOf(k);
                document.querySelector('#kitSel').value = i;
                renderKitCard();
                if (!document.querySelector('#kitCard b').textContent.includes('Tofu60')) throw Error('kit UI');
                applyKit(i);
                if (st.caseModel !== 'KBDfans ' + k.m || st.plat !== 'mx') throw Error('wrong kit/platform');
                if (k.m === 'Tofu60 3.0' && st.look.a !== 9) throw Error('wrong angle');
                const keys = buildLayout(st.size, std === 'iso').keys;
                if (!!keys.find(key => key.id === 'enter')?.iso !== (std === 'iso')) throw Error('wrong Enter');
                document.querySelectorAll('#themes .theme').forEach(t => {
                  if (t.dataset.g === 'g' && GMK[+t.dataset.i] === tako) t.click();
                });
                if (st.themeName !== 'GMK Tako' || st.capMat !== 'ABS' || st.profile !== 'cherry'
                    || keyLegend({id:'q'}).k !== 'た' || st.keyOv.enter.art !== 'p_tako') throw Error('Tako application '+JSON.stringify([st.themeName,st.capMat,st.profile,keyLegend({id:'q'}),st.keyOv.enter,document.querySelectorAll('#themes .theme').length]));
                const saved = decodeState(encodeState(st));
                if (saved.keyOv.enter.art !== 'p_tako' || saved.kana !== 'sub') throw Error('Tako share state');
                applyPack(taro);
                if (st.themeName !== 'GMK Taro' || st.kana !== 'off' || st.keyOv.enter?.art
                    || st.keyOv.esc.art !== 'p_boba' || st.keyOv.enter.cap !== '#e6c63c'
                    || st.keyOv.up.cap !== st.keyOv.esc.cap || st.capMat !== 'ABS'
                    || gmkInfo(st.themeName).c) throw Error('Taro application');
              }
              document.querySelector('#themes .theme[data-g=k]').click();
              if (st.themeName !== 'KAP Ghost' || st.capMat !== 'PBT' || st.profile !== 'cherry'
                   || st.keyOv.esc.txt !== '↻' || st.kana !== 'off' || st.accArrows) throw Error('KAP Ghost application');
              applyPack(taro);
              if(st.keyOv.esc.art !== 'p_boba' || st.keyOv.esc.txt) throw Error('Ghost → Taro cleanup');
              const love = ALI.find(p => p[0] === 'Love Story');
              document.querySelector('#themes .theme[data-g=a][data-i="'+ALI.indexOf(love)+'"]').click();
              if (st.themeName !== 'Love Story' || st.capMat !== 'PBT' || st.kcPrice !== 0 || st.kana !== 'off'
                   || st.keyOv.esc.cap !== '#242326' || st.keyOv['1'].cap !== '#e5ded2'
                   || st.keyOv.q.art !== 'love_q' || st.keyOv.space.art !== 'love_space'
                   || keyOverride({id:'enter',iso:true}).art !== 'love_isoenter'
                   || keyOverride({id:'enter'}).art !== 'love_enter'
                   || Object.keys(st.keyOv).length < 85
                   || !document.querySelector('#kb [data-id=q] path')) throw Error('Love Story application');
              if (decodeState(encodeState(st)).keyOv.enter.iso.art !== 'love_isoenter') throw Error('Love Story share state');
              const redux = KITS.findIndex(k=>k.m.startsWith('Tofu60 Redux V2'));
              document.querySelector('#kitSel').value=redux;
              renderKitCard();
              document.querySelector('[data-tofu-combo="Love Story R1"]').click();
              if(st.themeName!=='Love Story R1' || st.caseColor!=='#285e59' ||
                 st.keyOv.lshift.art!=='love_r1_lshift' || st.keyOv.space.art!=='love_r1_space' ||
                 st.keyOv.lwin.art!=='love_r1_lwin' || st.keyOv.rwin.art!=='love_r1_rwin') throw Error('R1 kit');
              document.querySelector('[data-tofu-combo="GMK Tako"]').click();
              if(st.themeName!=='GMK Tako' || st.caseColor!=='#5b557b')throw Error('Tako kit');
              document.querySelector('[data-tofu-combo="Love Story"]').click();
              if(st.themeName!=='Love Story' || st.caseColor!=='#a58777' ||
                 artById('love_bksp').L.some(([,c])=>c!=='#2c2423')) throw Error('R3 kit and eyes');
              const tofu3=KITS.findIndex(k=>k.m==='Tofu60 3.0');
              applyKit(tofu3);
              st.mode = '3d'; render();
            }""")
            p.wait_for_function("""K3.ok && (() => {
              let found = false;
              K3.group?.traverse(o => {if(o.name==='tofu-rear-accent') found=true});
              return found;
            })()""", timeout=60000)
            assert not errors, errors
            print(f"PASS {base} {lang} {width}px ANSI/ISO, Taro/Tako/Ghost/Love Story, 3D", flush=True)
            p.close()
    browser.close()
