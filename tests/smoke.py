"""Pruebas de humo de KeebLab (Playwright + Chromium por software).
Uso:  python3 tests/smoke.py [ruta/a/index.html]
Recorre todos los teclados, kits, packs, tamaños, artisans, exportaciones, asistente, probador,
la interfaz móvil y pulsa todos los controles del panel en 2D y 3D buscando errores de JavaScript."""
import sys,time,json,pathlib,os
from playwright.sync_api import sync_playwright
HTML=pathlib.Path(sys.argv[1] if len(sys.argv)>1 else pathlib.Path(__file__).parent.parent/"index.html").resolve()
URL=HTML.as_uri()
if HTML.parent.name=="dist":  # la versión de varios archivos es para servidor: por file:// el navegador bloquea las fuentes (CORS)
    import http.server,threading,functools
    srv=http.server.ThreadingHTTPServer(("127.0.0.1",0),functools.partial(http.server.SimpleHTTPRequestHandler,directory=str(HTML.parent)))
    srv.RequestHandlerClass.log_message=lambda *a:None
    threading.Thread(target=srv.serve_forever,daemon=True).start();URL=f"http://127.0.0.1:{srv.server_port}/{HTML.name}"
ARGS=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"]
R={};fails=[]
def check(name,ok,info=""):
    R[name]=info if info!="" else ok
    if not ok:fails.append(f"{name}: {info}")
with sync_playwright() as p:
    b=p.chromium.launch(args=ARGS,executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None)
    pg=b.new_page(viewport={"width":1440,"height":900},accept_downloads=True,locale="es-ES")
    pg.add_init_script("addEventListener('DOMContentLoaded', () => { window.threeAtBoot = !!window.THREE }, {once: true})")
    errs=[]
    pg.on("pageerror",lambda e:errs.append("pageerror: "+str(e)))
    pg.on("console",lambda m:m.type=="error" and "ERR_" not in m.text and errs.append("console: "+m.text))
    pg.goto(URL);time.sleep(.6)
    check("carga",pg.evaluate("typeof render==='function'&&!!document.querySelector('#kb g')"))
    check("three_perezoso",pg.evaluate("window.threeAtBoot === false"))
    pg.evaluate("wzClose()")
    # datos
    check("datos",True,pg.evaluate("({switches:BASE_SW.length,presets:PRESETS.length,kits:KITS.length,packs:GMK.length+THEMES.length+ALI.length,artisans:ARTISANS.length})"))
    # 2D: tamaños x ISO/ANSI x pantallas
    n=pg.evaluate("""()=>{let n=0;for(const size of Object.keys(SIZES))for(const std of ['iso','ansi'])for(const scr of ['','fr','under','key','end','top']){st.look.scr=scr;Object.assign(st,{size,std});render();n++}st.look.scr='';return n}""")
    check("layouts_2d",n>0,n)
    check("presets_2d",True,pg.evaluate("()=>{PRESETS.forEach((p,i)=>{applyPreset(i);(p[2].vars||[]).forEach((_,v)=>applyPreset(i,v))});return PRESETS.length}"))
    check("kits_2d",True,pg.evaluate("()=>{KITS.forEach((_,i)=>applyKit(i));return KITS.length}"))
    check("packs_2d",True,pg.evaluate("()=>{let n=0;for(const L of [GMK,THEMES,ALI])L.forEach(pk=>{applyPack(pk);n++});return n}"))
    check("vista_switches_2d",True,pg.evaluate("()=>{st.view='switches';BASE_SW.forEach(s=>{st.sw=Object.assign({},s);render()});st.view='caps';render();return BASE_SW.length}"))
    # estado en el enlace
    rt=pg.evaluate("()=>{applyPreset(5);const a=JSON.stringify(sanitize(st));const b=JSON.stringify(decodeState(encodeState(st)));return a===b}")
    check("enlace_ida_vuelta",rt,rt)
    # Regresiones: datos importados y navegación
    valid=pg.evaluate("""()=>{const a=sanitize({theme:null,sw:null,bg:.5});
      const b=sanitize({size:'constructor',material:'constructor',profile:'constructor',plat:'constructor',pat:{id:'constructor'},sw:{type:'constructor',housing:'constructor'}});
      return a.theme.alpha===DEFAULT.theme.alpha&&a.bg===0&&!!a.sw&&b.size===DEFAULT.size&&b.material==='alu'&&b.profile==='cherry'&&b.pat.id==='none'&&b.sw.type==='L'&&b.sw.housing==='k'}""")
    check("regresion_validacion",valid)
    pg.evaluate("""()=>{const u=new URL(location.href);u.searchParams.set('lang','en');history.replaceState(null,'',u.href);tsOpen()}""")
    check("regresion_url_probador",pg.evaluate("new URL(location.href).searchParams.get('lang')==='en'&&new URL(location.href).searchParams.has('probar')"))
    pg.evaluate("tsClose()")
    pg.wait_for_function("!new URL(location.href).searchParams.has('probar')")
    check("regresion_url_salida",pg.evaluate("new URL(location.href).searchParams.get('lang')==='en'"))
    # 3D
    pg.evaluate("st.mode='3d';render()")
    pg.wait_for_function("!!window.THREE&&K3.ok",timeout=60000)
    check("three_cargado_3d",True)
    # SwiftShader puede tardar varios segundos por fotograma. El montaje limita
    # su avance a 50 ms por cuadro, así que hay que esperar al final real.
    pg.wait_for_function("K3.ok&&K3.group&&!K3.asm",timeout=90000)
    pr=pg.evaluate("()=>{build3D();if(K3.asm){K3.asm.s-=1e5;stepAsm()}const id=buildLayout(st.size,st.std==='iso').keys.find(k=>k.id&&!k.dev).id;press3D(id,true);const a=K3.press.size;press3D(id,false);return a===1&&K3.press.get(id).down===false}")
    check("pulsar_3d",pr,pr)
    assembly=pg.evaluate(pathlib.Path(__file__).with_name("assembly.js").read_text())
    check("montaje_por_componente",all(assembly.values()),assembly)
    check("presets_3d",True,pg.evaluate("()=>{PRESETS.forEach((_,i)=>{applyPreset(i);build3D();emptyTrash()});return PRESETS.length}"))
    check("kits_3d",True,pg.evaluate("()=>{KITS.forEach((_,i)=>{applyKit(i);build3D();emptyTrash()});return KITS.length}"))
    mesa=pg.evaluate("()=>{const r=[];BGS.forEach((b,i)=>{st.bg=i;render();r.push(!!b[3]===!!K3.desk&&K3.floor.visible===!b[3])});st.bg=0;render();return r.every(Boolean)&&!K3.desk}")
    check("mesas_3d",mesa,mesa)
    cmpv=pg.evaluate("""()=>{const ids=['cur',...PRESETS.map((_,i)=>'p:'+i),...KITS.map((_,i)=>'k:'+i)];let bad=[];
      for(const id of ids){try{const I=cmpInfo(id);if(!I||!(I.price.v>=0)||!(I.geo.w>100))bad.push(id);cmpTable(I,cmpInfo('cur'));cmpShapes(I,cmpInfo('cur'))}catch(e){bad.push(id+':'+e.message)}}
      return bad.length?bad.slice(0,5).join(' | '):ids.length+' ok'}""")
    check("comparador_todos",cmpv.endswith(" ok"),cmpv)
    c3=pg.evaluate("""()=>{
      const view=st.view;
      st.view="switches";
      K3.cmp={a:presetState(0,0,cmpBase()),b:kitState(0,cmpBase()),na:'A',nb:'B',side:0};
      buildCompare();
      const [a,b]=K3.pair;
      const both=K3.group.children.length===2 && !a.worldBox.intersectsBox(b.worldBox) &&
        K3.pair.every(p=>p.state.view==='switches' && p.hitTargets.length && !p.keyMap.get('a').L.length);
      cmpSelect(1);
      const press=press3D('a',true);
      const correct=press?.state===b.state && press?.swInst===b.swInst && K3.press.size===1;
      cmpSelect(0);
      press3D('a',false,1);
      const released=press?.down===false;
      st.view=view;cmp3DExit();build3D();emptyTrash();
      return both&&correct&&released&&!K3.cmp&&!K3.pair
    }""")
    check("comparador_3d",c3,c3)
    dis=pg.evaluate("()=>{const r=[];for(const sh of Object.keys(BODIES))for(const sz of ['60','75k','tkl','100']){st.look.sh=sh;st.size=sz;st.rgb=!st.rgb;build3D();emptyTrash();r.push(K3.group.children.length>0)}st.look.sh='';return r.length+':'+r.every(Boolean)}")
    check("disenos_carcasa_3d",dis.endswith(":true"),dis)
    leg=pg.evaluate("()=>{build3D();emptyTrash();const n=LEGC.size;st.caseColor='#123456';build3D();emptyTrash();return [n,LEGC.size]}")
    check("leyendas_reutilizadas",leg[0]==leg[1],leg)
    check("materiales_3d",True,pg.evaluate("""()=>{let n=0;for(const material of Object.keys(MATERIALS))for(const view of ['caps','switches'])for(const rgb of [true,false]){Object.assign(st,{material,view,rgb});build3D();n++}st.view='caps';return n}"""))
    check("artisans_3d",True,pg.evaluate("""()=>{st.size='100';st.std='iso';st.keyOv={};const one=ARTISANS.filter(a=>!a.wide),wide=ARTISANS.filter(a=>a.wide);
      const ks=buildLayout('100',true).keys.filter(k=>!k.dev&&k.w===1&&k.h===1);one.forEach((a,i)=>st.keyOv[ks[i%ks.length].id]={cap:a.base,leg:'#fff',art:a.id});
      const wk=['space','lshift','rshift','bksp','enter','tab','caps','kpplus','kp0'];wide.forEach((a,i)=>st.keyOv[wk[i%wk.length]]={cap:a.base,leg:'#fff',art:a.id});build3D();
      let m=0;K3.group.traverse(o=>{if(o.isMesh)m++});return m}"""))
    pg.evaluate("st.keyOv={};render()");time.sleep(6)
    with pg.expect_download(timeout=240000) as d: pg.evaluate("setTimeout(()=>$('#pngB').click(),0)")
    check("png_3d",d.value.path() is not None,"ok")
    # memoria: muchas reconstrucciones no deben acumular geometrías ni texturas
    mem=pg.evaluate("()=>new Promise(res=>{const a=[K3.r.info.memory.geometries,K3.r.info.memory.textures];let i=0;const go=()=>{applyPack(GMK[i%GMK.length]);build3D();K3.dirty=true;if(++i<15)requestAnimationFrame(()=>requestAnimationFrame(go));else setTimeout(()=>res([a,[K3.r.info.memory.geometries,K3.r.info.memory.textures],K3.r.info.programs.length]),800)};go()})")
    check("memoria_3d",mem[1][0]<=mem[0][0]*1.5+20 and mem[1][1]<=mem[0][1]*1.5+20,mem)
    pg.evaluate("st.mode='2d';render()");time.sleep(.5)
    with pg.expect_download(timeout=120000) as d: pg.evaluate("setTimeout(()=>$('#pngB').click(),0)")
    check("png_2d",d.value.path() is not None,"ok")
    # asistente: nunca pasa del presupuesto
    wz=pg.evaluate("""()=>{const bad=[];let n=0;for(const mode of ['pre','own'])for(const budget of [30,60,90,120,160,220,300,450])for(const c of WZ_COLORS.map(c=>c[0]))for(const feel of ['tactil','lineal']){
      Object.assign(WZ,{mode,budget,color:c,feel});const r=mode==='pre'?wzPrebuilt():wzOwn();n++;r.forEach(x=>{if(x.total>budget+.01)bad.push([mode,budget,c,feel,x.name,x.total])})}return {n,bad:bad.slice(0,5)}}""")
    check("asistente",not wz["bad"],wz)
    # v35: dónde comprar, personalizador de colores, recomendaciones con motivos, aleatorio coherente, pulsar teclas en 3D
    nb=pg.evaluate("()=>{renderBuy.open=true;render();return document.querySelectorAll('#spec .buyr a.buyb').length}")
    check("comprar",nb>=4,nb)
    cp=pg.evaluate("""()=>{const out=[];for(const id of Object.keys(CP_SCHEMES)){const t=cpScheme(id,'#3a7bd5');out.push(['alpha','mod','accent'].every(g=>contrast(t[g],t[g+'Leg'])>=3))}
      st.theme={alpha:'#777777',alphaLeg:'#808080',mod:'#222222',modLeg:'#2a2a2a',accent:'#ffff00',accentLeg:'#ffff66'};document.querySelector('#cpFix').click();
      const fixed=['alpha','mod','accent'].every(g=>contrast(st.theme[g],st.theme[g+'Leg'])>=4.5);document.querySelector('#cpUndo').click();return [out.every(Boolean),fixed,st.theme.alphaLeg==='#808080']}""")
    check("colores",all(cp),cp)
    why=pg.evaluate("()=>{Object.assign(WZ,{mode:'own',budget:200,color:'azul',feel:'tactil'});const a=wzOwn();Object.assign(WZ,{mode:'pre',budget:120});const b=wzPrebuilt();return a.concat(b).every(x=>x.why&&x.why.length)&&a.length===3&&b.length===3}")
    check("motivos_asistente",why,why)
    rb=pg.evaluate("()=>{const r=[];for(let i=0;i<25;i++){randomBuild();r.push(!!SIZES[st.size]&&!!MATERIALS[st.material]&&!['HE','EC','AO'].includes(st.sw.type)&&!!st.themeName)}return r.every(Boolean)}")
    check("aleatorio",rb,rb)
    # drivers: todos los teclados y kits tienen entrada, enlaces https y bloque «Configurar»; nada se pide a internet al mostrarlos
    dr=pg.evaluate("""()=>{const keys=[...PRESETS.map(p=>p[0]+' '+p[1]),...KITS.map(k=>k.b+' '+k.m)],bad=[];
      for(const k of keys){const d=DRIVERS[k];if(!d){bad.push('sin entrada: '+k);continue}
        if(!d.l.length&&!d.n)bad.push('vacío: '+k);if(!d.s&&!d.q)bad.push('sin nombre: '+k);
        for(const l of d.l){if(!/^https:\\/\\/[^ ]+$/.test(l.u))bad.push('enlace: '+k);if(l.t==='json'&&!d.l.some(x=>/usevia|launcher/.test(x.u)))bad.push('JSON sin VIA: '+k)}
        const seen=d.l.map(l=>l.u+l.d+l.std);if(new Set(seen).size!==seen.length)bad.push('repetido: '+k)}
      for(const k of Object.keys(DRIVERS))if(!keys.includes(k))bad.push('sobra: '+k);return bad}""")
    check("drivers_datos",not dr,dr or "ok")
    reqs=[];pg.on("request",lambda r:reqs.append(r.url) if r.url.startswith("http") and "127.0.0.1" not in r.url else None)
    ui=pg.evaluate("""()=>{const bad=[],pick=(s,i)=>{s.value=i;s.dispatchEvent(new Event('change',{bubbles:true}))},ok=(b,k)=>b&&b.dataset.k===k&&b.querySelectorAll('a[target=_blank][rel~=noopener]').length===DRIVERS[k].l.length;
      PRESETS.forEach((p,i)=>{pick($('#preset'),i);if(!ok($('#presetCfg .drv'),p[0]+' '+p[1]))bad.push(p[1])});
      KITS.forEach((k,i)=>{pick($('#kitSel'),i);if(!ok($('#kitCard .drv'),k.b+' '+k.m))bad.push(k.m)});
      const kit=KITS.findIndex(k=>k.m==='M1 V5 VIA');pick($('#kitSel'),kit);applyKit(kit);
      for(const std of ['iso','ansi']){st.std=std;render();for(const q of ['#kitCard','#spec']){const g=$(q+' .drvb .tag');if(!g||g.textContent!==std.toUpperCase()||!g.classList.contains('ok'))bad.push(q+' '+std)}}
      const j=PRESETS.findIndex(p=>p[1]==='AL66');applyPreset(j);if(!ok($('#spec .drv'),'Yunzii AL66'))bad.push('ficha');
      st.kit='';st.caseModel='';render();if($('#spec .drv'))bad.push('ficha sin modelo');return bad}""")
    check("drivers_panel",not ui and not reqs,[ui,reqs[:3]])
    e=b.new_page(viewport={"width":1440,"height":900});e.goto(URL+"?lang=en");time.sleep(.6)
    es=e.evaluate("""()=>{const box=document.createElement('div');document.body.append(box);const bad=new Set(),re=/[áéíóúñ¿¡«»]|\\b(de|del|el|la|los|las|con|sin|para|solo|según|web de|versión|tu|cable y)\\b/i;
      const look=k=>{for(const std of ['iso','ansi']){box.replaceChildren(driverBlock(k,std));const w=document.createTreeWalker(box,4);while(w.nextNode()){const t=I18N.T(w.currentNode.nodeValue);if(re.test(t))bad.add(t)}}};Object.keys(DRIVERS).forEach(look);box.remove();return [...bad]}""")
    check("drivers_en",not es,es or "ok");e.close()
    # todos los controles del panel, en 2D y en 3D
    for mode in ["2d","3d"]:
        pg.evaluate(f"st.mode='{mode}';render()");time.sleep(3 if mode=="3d" else .3)
        cnt=pg.evaluate("""async()=>{document.querySelectorAll('aside details').forEach(d=>d.open=true);let n=0;
          const els=[...document.querySelectorAll('aside button, aside .sw, aside .theme, aside .art, aside .swi')].filter(e=>!/fileOpen|cClear|pReset|artFile|fileSave/.test(e.id)&&!e.hasAttribute("data-setlang")&&e.offsetParent);
          for(const e of els){try{e.click();n++}catch(err){}}
          for(const s of document.querySelectorAll('aside select')){for(const o of [...s.options].slice(0,6)){s.value=o.value;s.dispatchEvent(new Event('change',{bubbles:true}));n++}}
          for(const i of document.querySelectorAll('aside input[type=checkbox]')){i.click();i.click();n+=2}
          for(const i of document.querySelectorAll('aside input[type=color]')){i.value='#3366cc';i.dispatchEvent(new Event('input',{bubbles:true}));n++}
          for(const i of document.querySelectorAll('aside input[type=range]')){i.value=i.min||0;i.dispatchEvent(new Event('input',{bubbles:true}));n++}
          await new Promise(r=>setTimeout(r,300));if(typeof PAINT!=='undefined'&&PAINT.on)setPaint(false);return n}""")
        time.sleep(2 if mode=="3d" else .3)
        check("controles_"+mode,cnt>100,cnt)
    pg.evaluate("st.mode='2d';render()")
    # probador de teclado
    pg.evaluate("tsOpen()");time.sleep(.3)
    for k in ["KeyQ","KeyW","Digit1","Space","ShiftLeft","Enter"]:pg.keyboard.press(k)
    check("probador",pg.evaluate("TS.S.q.n===1&&TS.S.space.n===1"),pg.evaluate("[TS.S.q.n,TS.S.space.n]"))
    pg.evaluate("tsClose()")
    # móvil
    m=b.new_page(viewport={"width":390,"height":844},has_touch=True,is_mobile=True)
    m.on("pageerror",lambda e:errs.append("movil: "+str(e)))
    m.goto(URL);time.sleep(.5);m.evaluate("wzClose()")
    ok=m.evaluate("document.documentElement.classList.contains('mob')&&document.documentElement.scrollWidth<=innerWidth")
    for sec in ["secKb","secCaps","secPaint","secSw","secCase"]:
        m.click(f"#mnav button[data-s={sec}]");time.sleep(.2)
    check("movil",ok and m.evaluate("MOB.sec==='secCase'"),ok)
    check("errores_js",not errs,errs[:10])
    b.close()
print(json.dumps(R,ensure_ascii=False,indent=1))
if fails:
    print("\nFALLOS:\n- "+"\n- ".join(fails));sys.exit(1)
print("\nTodo OK")
