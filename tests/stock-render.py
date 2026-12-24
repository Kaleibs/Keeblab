"""Factory model smoke test for file:// and the split distribution."""
import functools
import http.server
import os
from pathlib import Path
import threading
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parents[1]
handler = functools.partial(http.server.SimpleHTTPRequestHandler, directory=str(root / 'dist'))
server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
threading.Thread(target=server.serve_forever, daemon=True).start()
errors = []
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_EXECUTABLE') or None,
        args=['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'])
    for mobile, lang, name, split in [(False,'es','BlackWidow V4 75%',False), (True,'en','Halo75 V2',True),
                                      (True,'es','RS7 V3',True), (False,'en','5075B Plus',True),
                                      (True,'en','AL80',False), (False,'es','3068B Plus',False),
                                      (True,'es','EG75',False), (False,'en','AL71 (68%)',True),
                                      (False,'es','Evo75',True), (True,'en','AL68',True),
                                      (True,'es','G PRO X 60',True), (False,'en','K552 Kumara',False),
                                      (True,'en','K556 Devarajas',False), (False,'es','Gungnyr TKL Pro',True),
                                      (True,'en','QL75',True), (False,'es','5075 V5 TMR',False),
                                      (True,'es','MK80',False), (False,'en','M1 V5 HE',True),
                                      (True,'en','Serike V2 TKL',True), (False,'es','Serike V2 Ivory',False), (True,'es','X85',True),
                                      (False,'es','K100 RGB',False), (True,'en','K100 RGB',True)]:
        options = dict(pw.devices['iPhone 13']) if mobile else dict(viewport=dict(width=1152,height=760))
        page = browser.new_page(**{**options, 'device_scale_factor':1, 'reduced_motion':'reduce'})
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text) if m.type=='error' and 'favicon' not in m.text else None)
        page.add_init_script('localStorage.setItem("keeblab-quality",JSON.stringify("lite"))')
        url = f'http://127.0.0.1:{server.server_port}/index.html' if split else (root/'index.html').as_uri()
        page.goto(url+'?lang='+lang)
        page.locator('[data-wz="editor"]').click()
        assert page.locator('html').get_attribute('lang') == lang
        count = page.evaluate("""name=>{
          const i=PRESETS.findIndex(p=>p[1]===name);
          applyPreset(i,0);
          const n=buildLayout(st.size,st.std==="iso").keys.filter(k=>!k.dev).length;
          if(st.mode!=="2d"||!document.querySelector("#kb [data-id='enter']"))throw Error(name);
          if(name.startsWith("Serike")&&(!document.querySelector("#kb [data-id='semicolon']")?.textContent.includes("Ñ")||
             !buildLayout(st.size,true).keys.some(k=>k.id==="enter"&&k.iso)))throw Error("factory ISO ES");
          if(name==="K100 RGB"&&!document.querySelector("#kb [data-id='macro6']")?.textContent.includes("G6"))throw Error("K100 macro legends");
          if(name==="QL75"&&Number(document.querySelector("#kb [data-id='a'] rect").getAttribute("rx"))<22)throw Error("round 2D key");
          st.mode="3d";render();return n
        }""",name)
        page.wait_for_function('K3.ok&&K3.group&&!K3.asm&&!K3.pending&&!K3.anim',timeout=120000)
        assert page.locator('#three canvas').is_visible()
        assert page.evaluate("""n=>{
          const ids=new Set();
          K3.group.traverse(o=>{if(o.userData.kid)ids.add(o.userData.kid)});
          return ids.size===n&&K3.r.info.render.calls>0&&K3.r.getContext().getError()===0
        }""",count),name
        if name.startswith('Serike'):
            assert count == (85 if name.endswith('TKL') else 105)
        if name == 'K100 RGB':
            assert count == 110 and page.evaluate('st.plat==="optical"')
            page.evaluate("applyPreset(PRESETS.findIndex(p=>p[1]==='K100 RGB'),1)")
            page.wait_for_function('!K3.pending&&!K3.asm&&!K3.anim',timeout=30000)
            assert page.evaluate("""() => {
              const ids=new Set();
              K3.group.traverse(o=>{if(o.userData.kid?.startsWith("macro"))ids.add(o.userData.kid)});
              return st.plat==="mx"&&ids.size===6
            }""")
        if name == 'X85':
            assert count == 81 and page.evaluate('st.std==="ansi"&&st.lang==="en"')
        if name == 'QL75':
            assert count==84 and page.evaluate('!!K3.group.getObjectByName("paper-rest")')
        if name in ('5075 V5 TMR','M1 V5 HE'):
            assert count==(83 if page.evaluate('st.std')=='iso' else 82)
            assert page.evaluate('buildLayout(st.size,st.std==="iso").keys.some(k=>k.id==="knob")')
        if name == 'BlackWidow V4 75%':
            assert count == (82 if page.evaluate('st.std') == 'iso' else 81) and page.evaluate('!!K3.group.getObjectByName("media-roller")')
        if name == 'Halo75 V2':
            assert count == 83 and page.evaluate('st.profile==="msa"&&st.legendPos==="center"')
        if name in ('EG75','AL71 (68%)'):
            page.evaluate("""()=>{
              st.capMat='PUD';st.rgb=true;
              for(const [id,art] of [['s','moon'],['d','sakura'],['f','cat']])
                st.keyOv[id]={art,cap:artById(art).base,leg:'#fff'};
              render()
            }""")
            page.wait_for_function('!K3.pending&&!K3.asm&&!K3.anim&&K3.group.getObjectByName("artisan-jewel")',timeout=30000)
            assert page.evaluate("""()=>{
              let n=0;
              K3.group.traverse(o=>{if(o.material?.[1]?.name==='pudding-diffuser')n++});
              K3.r.render(K3.scene,K3.cam);
              return n>30&&K3.r.getContext().getError()===0
            }""")
        page.evaluate('loadStrikes()')
        assert page.evaluate('keyAudio.packs.size===19')
        if split and not mobile:
            for test in ('models','audio','fidelity'):
                assert page.evaluate((root/'tests'/(test+'.js')).read_text())
        page.close()
        assert not errors,errors
        print(name, lang, 'mobile' if mobile else 'desktop', count, 'OK',flush=True)
    browser.close()
server.shutdown()
