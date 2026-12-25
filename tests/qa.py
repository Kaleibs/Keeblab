"""Regression cases for both production HTML builds; run with Playwright/Chromium."""
import functools
import http.server
import json
import os
import pathlib
import sys
import threading
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright


path = pathlib.Path(sys.argv[1]).resolve()
url = path.as_uri()
if path.parent.name == "dist":
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *_):
            pass

    server = http.server.ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(QuietHandler, directory=path.parent)
    )
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/{path.name}"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    )
    errors = []

    for mobile in (False, True):
        for lang, share_title, tester_title in (
            ("es", "Copiar enlace con el build", "Probador de teclado · KeebLab"),
            ("en", "Copy a link to the build", "Keyboard tester · KeebLab"),
        ):
            context = browser.new_context(**(playwright.devices["iPhone 13"] if mobile else {}))
            page = context.new_page()
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.goto(f"{url}?lang={lang}&probar-extra=1")
            expect(page.locator("#wzBody .card img")).to_have_count(2)
            page.wait_for_function("[...document.querySelectorAll('#wzBody img')].every(i => i.naturalWidth > 0)")
            page.locator('[data-wz="editor"]').click()
            expect(page.locator("#wz")).to_be_hidden()
            assert page.evaluate("!window.THREE && !document.querySelector('#swList .swi, #themes .theme, #arts .art')")
            assert page.evaluate("!keyAudio.bank && !keyAudio.ctx && !window.buildModel && !loadKana.pending")
            if mobile:
                page.locator("#moreTools").click()
                expect(page.locator("#shareB")).to_be_visible()
                page.keyboard.press("Escape")
                expect(page.locator("#shareB")).to_be_hidden()
                page.locator('#mnav [data-s="secSw"]').click()
                expect(page.locator("#swList .swi").first).to_be_visible()
                page.locator("#mClose").click()
            expect(page.locator("html")).to_have_attribute("lang", lang)
            expect(page.locator("#shareB")).to_have_attribute("title", share_title)
            expect(page.locator("#tester")).to_be_hidden()
            assert page.evaluate("!!document.querySelector('#kb g') && !K3.ok")
            if mobile:
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

            page.evaluate("""() => {
                const look = document.querySelector('[data-l="b"]');
                look.value = 'tr';
                look.dispatchEvent(new Event('change'));
            }""")
            assert page.evaluate("st.look.b === 'tr' && !K3.ok && !K3.pending && !K3.raf")
            page.evaluate("st.name='QA build'; render()")
            page.wait_for_function("location.hash.startsWith('#b=') && decodeState(location.hash.slice(3))?.name==='QA build'")
            build_hash = urlsplit(page.url).fragment
            page.evaluate("tsOpen()")
            expect(page.locator("#tester")).to_be_visible()
            expect(page).to_have_title(tester_title)
            assert parse_qs(urlsplit(page.url).query, keep_blank_values=True)["probar"] == [""]
            page.go_back()
            expect(page.locator("#tester")).to_be_hidden()
            page.go_forward()
            expect(page.locator("#tester")).to_be_visible()
            page.locator("#tsBack").click()
            page.wait_for_function("!new URLSearchParams(location.search).has('probar')")
            assert parse_qs(urlsplit(page.url).query) == {"lang": [lang], "probar-extra": ["1"]}
            assert page.evaluate("decodeState(location.hash.slice(3)).name") == "QA build"

            page.goto(f"{url}?lang={lang}&probar-extra=1&probar#{build_hash}")
            expect(page.locator("#tester")).to_be_visible()
            page.locator("#tsBack").click()
            expect(page.locator("#tester")).to_be_hidden()
            assert parse_qs(urlsplit(page.url).query) == {"lang": [lang], "probar-extra": ["1"]}
            assert page.evaluate("decodeState(location.hash.slice(3)).name") == "QA build"

            target = "es" if lang == "en" else "en"
            # Cambiar de idioma antes de los 250 ms del guardado automático.
            expect(page.locator(f'[data-setlang="{target}"]:visible')).to_be_visible()
            page.evaluate("""lang => {
                st.name = 'Último cambio';
                render();
                document.querySelector('[data-setlang="' + lang + '"]').click();
            }""", target)
            expect(page.locator("html")).to_have_attribute("lang", target)
            expect(page.locator("#shareB")).to_have_attribute(
                "title", "Copy a link to the build" if target == "en" else "Copiar enlace con el build"
            )
            assert page.evaluate("st.name") == "Último cambio"
            page.evaluate("wzClose(); st.mode='3d'; render()")
            page.wait_for_function("K3.ok && K3.group && K3.r.domElement.width > 0", timeout=60000)
            expect(page.locator("#three canvas")).to_be_visible()
            quality = page.locator("#quality3d")
            expect(quality).to_have_attribute("aria-label", "3D quality" if target=="en" else "Calidad 3D")
            if not mobile and lang=="es":
                scene = page.evaluate("encodeState(st)")
                for level in ("lite", "studio"):
                    page.evaluate("window.previousModel = K3.group; void 0")
                    quality.select_option(level)
                    page.wait_for_function("K3.group !== previousModel && !K3.pending", timeout=60000)
                    assert page.evaluate("encodeState(st)") == scene
                    assert page.evaluate("store.get('keeblab-quality')") == level
                    assert page.evaluate("K3.sun.shadow.mapSize.x === Math.min(K3.r.capabilities.maxTextureSize, studioDetail()?4096:1024)")
                    assert page.evaluate("""() => {
                        const caps = {};
                        K3.group.traverse(m => { if(m.userData.kid) caps[m.userData.kid] = m });
                        return ['f','j'].every(id=>caps[id]?.children.length>0) &&
                            Object.values(caps).every(m=>m.geometry.attributes.normal.array.every(Number.isFinite));
                    }""")
                # Montaje en tiempo real. No modificar el reloj ni llamar a stepAsm desde la prueba.
                page.evaluate("""() => {
                    window.assemblyFrames = [];
                    const poll = () => {
                        const a = K3.asm;
                        if (a?.mode === "full") assemblyFrames.push(a.last);
                        if (!a && assemblyFrames.length) return;
                        requestAnimationFrame(poll)
                    };
                    document.querySelector("#replayAssembly").click();
                    requestAnimationFrame(poll);
                }""")
                page.wait_for_function("assemblyFrames.length>=6 && !K3.asm && !K3.pending",timeout=60000)
                assert page.evaluate("assemblyFrames.some(ms=>ms>100 && ms<600)")
                assert page.evaluate("!keyAudio.bank && !keyAudio.ctx")
                models = page.evaluate(pathlib.Path(__file__).with_name("models.js").read_text())
                print("3D catalogue", models)
                assert models["entries"] == page.evaluate("PRESETS.length+KITS.length")
                assert models["switches"] == page.evaluate("BASE_SW.length")
                assert page.evaluate("""() => {
                    const test = presetState(PRESETS.findIndex(p=>p[1]==="GMMK Pro"),0);
                    const neo = kitState(KITS.findIndex(k=>k.m==="Neo60 Core"),test);
                    const original = modelBase(test);
                    const kit = modelBase(neo);
                    const old=cloneSt(test);
                    delete old.caseModel;
                    delete old.customBase;
                    return original.design==="glorious" && original.feet==="six" &&
                        kit.design==="orbit60" && kit.feet==="round" && !neo.customBase &&
                        modelBase(sanitize(old)).name===original.name;
                }""")
                assert page.evaluate("""() => {
                    const k = capGeo({id:'space',w:6.25,h:1},5);
                    return k.surface(0,0) > (k.surface(0,.25)+k.surface(0,-.25))/2;
                }""")
            page.evaluate("""() => {
                window.oldGroup = K3.group;
                const color = document.querySelector('#caseColor');
                color.value = '#aabbcc';
                color.dispatchEvent(new Event('input'));
            }""")
            page.wait_for_function("st.caseColor === '#aabbcc' && K3.group !== oldGroup")
            if lang == "es":
                page.evaluate("st.view='switches'; st.std='iso'; st.size='65'; render()")
                page.wait_for_function("!K3.pending && !K3.asm && !K3.anim && K3.stabG.some(g=>g.userData.rod)", timeout=60000)
                page.locator("#macro").click()
                page.wait_for_function("!K3.anim && K3.ctl.getDistance() < 10", timeout=60000)
                assert page.evaluate("""() => {
                    if (document.documentElement.scrollWidth > innerWidth) return false;
                    const g = K3.stabG.find(g => g.userData.stab === 'enter');
                    if (!g || stabCount().s2 !== 2 || stabCount().sp !== 1) return false;
                    const shaft = g.children.find(c => c.userData.mv);
                    const rest = shaft.position.y;
                    press3D('enter', true);
                    K3.press.get('enter').t0 -= 100;
                    stepPress();
                    if (shaft.position.y >= rest || g.userData.rod.rotation.x <= 0) return false;
                    press3D('enter', false);
                    K3.press.get('enter').tUp -= 500;
                    stepPress();
                    return shaft.position.y === rest && g.userData.rod.rotation.x === 0;
                }""")
                # El visor conserva los selectores y el foco al alternar A/B.
                page.evaluate("cmpOpen(); document.querySelector('#cmpA').focus(); void 0")
                assert page.evaluate("""() => {
                    const picker=document.querySelector('#cmpA');
                    cmpRender();
                    const stable=picker===document.querySelector('#cmpA');
                    cmpClose();
                    return stable && !keyAudio.on && !keyAudio.ctx;
                }""")
                page.locator("#keySound").click()
                expect(page.locator("#keySound")).to_have_attribute("aria-pressed","true")
                page.wait_for_function("keyAudio.ctx?.state==='running'")
                page.wait_for_function("keyAudio.bank?.length === 33 && keyAudio.packs?.size === 19")
                assert page.evaluate(pathlib.Path(__file__).with_name("audio.js").read_text(encoding="utf-8"))
                assert page.evaluate(pathlib.Path(__file__).with_name("fidelity.js").read_text(encoding="utf-8"))
                assert page.evaluate("""() => {
                    const state = model => presetState(PRESETS.findIndex(p=>p[1]===model),0);
                    const a=state("5075B Plus"), b=state("3068B Plus");
                    if(a.sw.name!==b.sw.name || sampleFor(state("BlackWidow V3"))!=="green" ||
                       sampleFor(state("Apex Pro TKL"))!=="apex") return false;
                    const first = keyBuffer(keyAudio.ctx,a,0,false).getChannelData(0);
                    const second = keyBuffer(keyAudio.ctx,b,0,false).getChannelData(0);
                    return first!==second && first.some((v,i)=>Math.abs(v-second[i])>.02) &&
                      PRESETS.every((_,i)=>[false,true].every(up=>{
                        const x=keyBuffer(keyAudio.ctx,presetState(i,0),0,up).getChannelData(0);
                        return x.every(v=>Number.isFinite(v)&&Math.abs(v)<=1)&&x.some(v=>Math.abs(v)>.001);
                      }));
                }""")
                assert page.evaluate("""() => {
                    const clip = (i,take=0,up=false) =>
                        keyBuffer(keyAudio.ctx,{...st,sw:BASE_SW[i]},0,up,take).getChannelData(0);
                    const red=clip(0),brown=clip(2),blue=clip(3),other=clip(0,1),release=clip(0,0,true);
                    const rms=data=>Math.sqrt(data.reduce((n,x)=>n+x*x,0)/data.length);
                    const values=[red,brown,blue,other,release].map(rms);
                    return [0,2,3].every(i=>recordedSwitch(BASE_SW[i])) &&
                        !recordedSwitch(BASE_SW[1]) && new Set(values).size===5 &&
                        rms(release)<rms(red) && rms(clip(7))<rms(red)*.55
                }""")
                page.keyboard.down("a")
                assert page.evaluate("K3.press.get('a')?.down && K3.press.get('a').sound")
                page.keyboard.up("a")
                assert page.evaluate("""() => {
                    const stats=new Set();
                    for(const sw of BASE_SW){
                        const data=keyBuffer(keyAudio.ctx,{...st,sw},0,false).getChannelData(0);
                        const rms=Math.sqrt(data.reduce((sum,x)=>sum+x*x,0)/data.length);
                        if(!Number.isFinite(rms)||rms<.001||data.some(x=>Math.abs(x)>1))return false;
                        stats.add(rms)
                    }
                    return !K3.press.get('a')?.down && stats.size>10 && keyAudio.cache.size<=32;
                }""")
                page.locator("#keySound").click()
                assert page.evaluate("!keyAudio.on && keyAudio.voices.size===0")
                assert page.evaluate("""() => {
                    const before=K3.group,bg=document.querySelector('#bg');
                    bg.selectedIndex=1;bg.dispatchEvent(new Event('change'));
                    return !K3.pending && K3.group===before
                }""")
                expect(page.locator("#ver, #verM")).to_have_count(0)
                expect(page.locator("#camSel option[value=bottom]")).to_have_text("Underside")
                page.locator("#lightButton").click()
                expect(page.locator("#lightPanel")).to_be_visible()
                assert page.evaluate("""() => {
                    const group = K3.group, before = encodeState(st), pos = K3.cam.position.clone();
                    const input = (key, value) => {
                        const el = document.getElementById('light-'+key);
                        el.value = value;
                        el.dispatchEvent(new Event('input',{bubbles:true}));
                    };
                    input('az',90); input('color','#ff0000'); input('ev',10);
                    return K3.group===group && pos.equals(K3.cam.position) && encodeState(st)===before &&
                        K3.sun.color.r>.999 && K3.sun.color.g===0 && K3.sun.color.b===0 && K3.sun.position.x>0 &&
                        Math.abs(K3.r.toneMappingExposure-1.62)<1e-5 && store.get('keeblab-light').az===90;
                }""")
                page.locator("#lightPanel footer button").click()
                assert page.evaluate("rig.az===lightDefaults.az && rig.color===lightDefaults.color")
                page.select_option("#camSel", "settings")
                expect(page.locator("#opticsControls")).to_be_visible()
                page.locator("#lens-fov").fill("42")
                assert page.evaluate("K3.cam.fov===42")
                page.locator("#saveView").click()
                expect(page.locator("#recallView")).to_be_enabled()
                page.locator("#lens-fov").fill("24")
                page.locator("#recallView").click()
                page.wait_for_function("!K3.anim && K3.cam.fov===42")
                page.select_option("#camSel", "settings")
                page.locator("#opticsControls .resetLens").click()
                page.wait_for_function("!K3.anim && K3.cam.fov===26")
                page.locator("#lightButton").click()
                page.keyboard.press("Escape")
                expect(page.locator("#lightPanel")).to_be_hidden()
                page.select_option("#camSel","bottom")
                page.wait_for_function("!K3.anim && K3.cam.position.y < 0", timeout=60000)
                assert page.evaluate("!!K3.group.getObjectByName('underside')")
                page.select_option("#camSel","port")
                page.wait_for_function("!K3.anim && K3.ctl.getDistance()<4", timeout=60000)
                assert page.evaluate("""() => {
                    const port=K3.group.getObjectByName("usb-c").getWorldPosition(new THREE.Vector3());
                    if(port.distanceTo(K3.ctl.target)>.001)return false;
                    const el=K3.r.domElement,r=el.getBoundingClientRect();
                    const x=Math.round(r.left+r.width*.61),y=Math.round(r.top+r.height*.5);
                    const ray=new THREE.Raycaster();
                    ray.setFromCamera({x:2*(x-r.left)/r.width-1,y:1-2*(y-r.top)/r.height},K3.cam);
                    const hit=ray.intersectObject(K3.group,true)[0].point;
                    const old=hit.clone().project(K3.cam),d=hit.distanceTo(K3.cam.position);
                    el.dispatchEvent(new WheelEvent('wheel',{clientX:x,clientY:y,deltaY:-150,cancelable:true}));
                    K3.cam.updateMatrixWorld();
                    const now=hit.clone().project(K3.cam);
                    return hit.distanceTo(K3.cam.position)<d*.9 && Math.hypot(now.x-old.x,now.y-old.y)<.001;
                }""")
                if not mobile:
                    page.evaluate("""() => {
                        st.wrist=true;
                        Object.assign(st.look,{u:"front",b:"front",bt:"QA",t:3,f:12});
                        render();
                    }""")
                    page.wait_for_function("!K3.pending && !K3.anim && K3.ctl.target.z>0", timeout=60000)
                    assert page.evaluate("""() => {
                        const port=K3.group.getObjectByName("usb-c");
                        const ray=new THREE.Raycaster();
                        ray.setFromCamera(new THREE.Vector2(),K3.cam);
                        const hit=ray.intersectObject(K3.group,true)[0];
                        return port.position.x<-.95 && hit.point.distanceTo(K3.ctl.target)<.01;
                    }""")
                page.locator("#camFit").click()
                page.wait_for_function("!K3.anim && K3.ctl.getDistance()>10", timeout=60000)
                page.evaluate("st.view='caps'")
            page.evaluate("render(); st.mode='2d';render()")
            assert page.evaluate("!K3.pending && !K3.raf")
            expect(page.locator("#kb")).to_be_visible()
            if not mobile:
                page.locator("#fileOpen").set_input_files({
                    "name": "qa.keeblab", "mimeType": "application/json",
                    "buffer": json.dumps({"app": "KeebLab", "state": {
                        "name": "QA imported", "theme": None, "sw": None, "bg": 0.5
                    }}).encode(),
                })
                page.wait_for_function("st.name === 'QA imported' && st.bg === 0")
                expect(page.locator("#kb")).to_be_visible()
                prompts = []

                def dismiss(dialog):
                    prompts.append(dialog.message)
                    dialog.dismiss()

                page.once("dialog", dismiss)
                page.evaluate("""() => {
                    st.keyOv.q = {cap:'#ff0000', leg:'#ffffff', art:'img:qatest'};
                    share();
                }""")
                assert len(prompts) == 1 and ".keeblab" in prompts[0], prompts
                assert ("igualmente" in prompts[0]) == (target == "es"), prompts

            if not mobile and lang == "es":
                assert page.evaluate("sanitize([]) === null && sanitize({}) === null")
                assert page.evaluate("""() => {
                    applyPreset(PRESETS.findIndex(([b,m]) => b==='Glorious' && m==='GMMK Pro'));
                    const base = st.retail;
                    applyPack(GMK.find(p => gmkInfo(p[0])?.r));
                    const caps = st.kcPrice;
                    if(!caps || cmpInfo('cur').price.v !== base + caps) return false;
                    st.caseColor='#112233';
                    st.grad.on=true;
                    document.querySelector('#cpInvert').click();
                    document.querySelector('#cpUndo').click();
                    if(!st.grad.on || st.kcPrice !== caps || priceInfo().total !== base) return false;
                    if(buyItems().some(([k])=>k==='Switches') || !buyItems().some(([k])=>k==='Keycaps')) return false;
                    st.sw = {...BASE_SW.find(s=>s.eur && s.name!==st.sw.name && swCompat(s))};
                    const total = base + keyCount(buildLayout(st.size,st.std==='iso').keys)*st.sw.eur + caps;
                    return Math.abs(cmpInfo('cur').price.v-total)<.001 && buyItems().some(([k])=>k==='Switches');
                }""")
                assert page.evaluate("""() => {
                    Object.assign(WZ,{mode:'own',budget:200,color:'azul',feel:'tactil'});
                    const choices = wzOwn();
                    return choices.length===3 && choices.every(r=>{
                        wzApply(r);
                        st.mode='2d';
                        render();
                        const saved = decodeState(encodeState(st));
                        return Math.abs(withSt(saved,()=>priceInfo().total+st.kcPrice)-r.total)<.001;
                    });
                }""")
                page.evaluate("""() => {
                  window.revoked = [];
                  const revoke = URL.revokeObjectURL;
                  URL.revokeObjectURL = (url) => { revoked.push(url); revoke.call(URL, url); };
                  loadPhoto(new File(['invalid'], 'invalid.png', {type: 'image/png'}));
                }""")
                page.wait_for_function("revoked.length === 1")
                page.evaluate("""() => {
                  openPhoto();
                  const c = document.createElement('canvas');
                  c.width = c.height = 1;
                  const cx = c.getContext('2d'); cx.fillStyle = '#ff0000'; cx.fillRect(0,0,1,1);
                  c.toBlob(blob => loadPhoto(new File([blob], 'pixel.png', {type: 'image/png'})));
                }""")
                canvas = page.locator("#pmImg canvas")
                expect(canvas).to_be_visible()
                canvas.click()
                assert page.evaluate("PHOTO.cols.alpha === '#ff0000'")

            print(f"{path}: {'móvil' if mobile else 'escritorio'} {lang}, 2D/3D y navegación OK", flush=True)
            context.close()
    # Sin WebGL, dos intentos consecutivos deben dejar el editor 2D utilizable.
    page = browser.new_page()
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.add_init_script("""
        const getContext = HTMLCanvasElement.prototype.getContext;
        HTMLCanvasElement.prototype.getContext = function(type, ...args) {
            return type.includes('webgl') ? null : getContext.call(this, type, ...args);
        };
    """)
    page.goto(url)
    page.evaluate("wzClose()")
    for _ in range(2):
        page.evaluate("st.mode='3d';render()")
        page.wait_for_function("st.mode === '2d' && !K3.ok")
        expect(page.locator("#kb")).to_be_visible()
        expect(page.locator("#three canvas")).to_have_count(0)
    page.close()
    # Revelado completo (?hq lo fuerza sin GPU): resina con refracción, figura impresa, afinado y vuelta al movimiento.
    page = browser.new_page(viewport={"width": 760, "height": 520}, reduced_motion="reduce")
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    page.on("console", lambda m: errors.append(m.text) if m.type == "error" else None)
    page.add_init_script('localStorage.setItem("keeblab-quality",JSON.stringify("studio"))')
    page.goto(url + "?hq&debug")
    page.evaluate("""() => {
        wzClose();
        for (const [id, art] of [["d","heart"],["f","pr_duck"],["g","cat"],["space","katana"]])
            st.keyOv[id] = {cap: artById(art).base, leg: "#ffffff", art};
        st.mode = "3d"; render()
    }""")
    page.wait_for_function("K3.ok && K3.group && !K3.pending", timeout=90000)
    film = page.evaluate("""() => {
        finishAssembly(); flushSculpts(); cancelAnimationFrame(K3.raf); K3.raf = -1;
        K3.r.setPixelRatio(1); K3.r.setSize(240, 150, false); K3.sun.shadow.mapSize.set(512, 512); K3.sun.shadow.map?.dispose(); K3.sun.shadow.map = null;
        const px = () => {
            const cv = document.createElement("canvas"); cv.width = 240; cv.height = 150;
            const c = cv.getContext("2d"); c.drawImage(K3.r.domElement, 0, 0);
            const d = c.getImageData(0, 0, 240, 150).data; let sum = 0, seen = 0;
            for (let i = 0; i < d.length; i += 4) if (d[i+3] > 200) { sum += (d[i] + d[i+1] + d[i+2]) / 3; seen++ }
            return [seen, sum / Math.max(1, seen)]
        };
        drawScene(); const moving = px();
        filmBegin(); while (FILM.n < 12) filmSample(FILM.n++);
        FILM.shown = 1; filmDevelop(); const still = px();
        const glass = [...K3.glass].map(g => g.still.visible && !g.move.visible);
        const pass = FILM_PASS[0], kinds = new Set(); K3.group.traverse(o => { if (o.name.startsWith("artisan-")) kinds.add(o.name) });
        drawScene();
        const calm = [...K3.glass].every(g => !g.still.visible && g.move.visible);
        return {glass, calm, on: FILM.on, moving, still, pass, reset: FILM.n, kinds: [...kinds], gl: K3.r.getContext().getError()}
    }""")
    assert film["on"] and film["gl"] == 0 and film["pass"] == 0 and film["reset"] == 0, film
    assert film["calm"] and len(film["glass"]) == 2 and all(film["glass"]), film
    assert {"artisan-resin", "artisan-pla", "artisan-paint"} <= set(film["kinds"]), film
    # Al quedarse quieta, la imagen gana sombras pero no cambia de exposición.
    assert film["moving"][0] > 5000 and film["still"][0] > 5000 and abs(film["moving"][1] - film["still"][1]) < 45, film
    print(f"{path}: revelado HDR y artisans OK", film["moving"], film["still"], flush=True)
    page.close()
    # Acústica: Playwright pulsa teclas (y hace clic) en la vista 3D y se graba lo que suena.
    # dist/ compila el mismo motor: allí basta la versión rápida.
    sys.path.insert(0, str(pathlib.Path(__file__).parent))
    import acoustics
    quick_audio = "--quick" in sys.argv
    page = browser.new_page(viewport={"width": 1400, "height": 900},
                            device_scale_factor=.75 if quick_audio else 1,
                            reduced_motion="reduce" if quick_audio else "no-preference")
    # Calidad ligera durante la grabación: el sonido no depende de ella y, por software, montar
    # un modelo con calidad de estudio puede pasar de los 90 s de espera en CI. La matriz visual
    # anterior ya ha recorrido los niveles de calidad del visor.
    page.add_init_script('localStorage.setItem("keeblab-quality",JSON.stringify("lite"))')
    page.on("pageerror", lambda exc: errors.append(str(exc)))
    acoustics.run(page, url, quick=path.parent.name == "dist" or quick_audio, log=lambda m: print(f"{path}: {m}", flush=True))
    page.close()
    assert not errors, errors
    browser.close()
