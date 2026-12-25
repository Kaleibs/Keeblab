// Vuelve a hacer src/artisans.webp: la hoja de fotos de los artisans que usan el 2D, el panel y el PNG.
//   node build.mjs --dev && node tools/artisan-photos.cjs && node build.mjs
// Necesita Playwright con Chromium. Las figuras salen del propio motor 3D, así que 2D y 3D siempre coinciden.
const {chromium}=require("playwright"),fs=require("fs"),path=require("path");
const root=path.join(__dirname,"..");
(async()=>{
  const open=()=>chromium.launch({args:["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader","--ignore-gpu-blocklist"]});
  const only=process.argv[2]?.split(","); // ids sueltos: solo se repiten esas fotos
  const count=4,parts=await Promise.all([...Array(count)].map(async(_,part)=>{ // un navegador por parte: las pestañas de uno solo se turnan
    const browser=await open(),page=await browser.newPage({viewport:{width:900,height:600},reducedMotion:"reduce"});
    page.on("pageerror",e=>{throw e});
    await page.addInitScript(()=>localStorage.setItem("keeblab-quality",'"studio"'));
    await page.goto("file://"+path.join(root,"index.html")+"?hq");
    const shots=await page.evaluate(async([part,count,only])=>{
      document.querySelector('[data-wz="editor"]')?.click();
      st.rgb=false;st.mode="3d";render();
      await new Promise(done=>{const t=setInterval(()=>{if(K3.ok&&K3.group&&!K3.pending){clearInterval(t);done()}},50)});
      finishAssembly();cancelAnimationFrame(K3.raf);K3.raf=-1;K3.anim=null;
      K3.scene.remove(K3.group);if(K3.desk)K3.desk.visible=false;K3.scene.children.forEach(o=>{if(o.isMesh)o.visible=false});
      K3.sun.shadow.mapSize.set(768,768);K3.sun.shadow.map?.dispose();K3.sun.shadow.map=null; // de sobra para una sola tecla
      const shots=[];
      for(const a of ART_SHOTS)ART_SHEET.at.get(a.id).forEach(spot=>shots.push([a,spot]));
      FILM.develop.uniforms.glow.value=0; // el halo dejaría una mancha alrededor del recorte
      const out=[];
      for(let i=part;i<shots.length;i+=count){
        const [a,[x,y,w,h]]=shots[i];if(only&&!only.includes(a.id))continue;
        const span=w/h,resin=a.k==="resin",g=sculptMesh(a.id,a.wide?span-.14:1,a.base);
        g.children.filter(m=>m.name==="artisan-base").forEach(m=>g.remove(m)); // el lecho lo pinta el 2D con el color elegido
        K3.scene.add(g);g.updateMatrixWorld(true);lightSurfaces(g);
        const s=K3.sun.shadow.camera,m=span/2+.4;Object.assign(s,{left:-m,right:m,top:m,bottom:-m});s.updateProjectionMatrix();
        K3.r.setPixelRatio(1);K3.r.setSize(w*2,h*2,false);
        const tilt=ART_VIEW[a.k]*Math.PI/180,D=1/2/Math.tan(5*Math.PI/180),c=new THREE.Vector3(0,resin?.33:.3,0);
        Object.assign(K3.cam,{fov:10,aspect:span});K3.cam.updateProjectionMatrix();
        K3.ctl.target.copy(c);K3.cam.position.set(0,c.y+D*Math.sin(tilt),D*Math.cos(tilt));K3.cam.lookAt(c);K3.cam.updateMatrixWorld();
        filmResize(4);FILM_PASS[0]=0;K3.r.shadowMap.needsUpdate=true;filmScene();filmGlow();filmBegin();
        FILM.n=0;while(FILM.n<30)filmSample(FILM.n++);
        FILM.shown=1;filmDevelop();
        const cv=document.createElement("canvas");cv.width=w;cv.height=h;const q=cv.getContext("2d");q.imageSmoothingQuality="high";
        q.drawImage(K3.r.domElement,0,0,w,h);out.push([x,y,w,h,cv.toDataURL()]);
        K3.scene.remove(g)
      }
      return out
    },[part,count,only]);
    await browser.close();return shots
  }));
  const browser=await open(),page=await browser.newPage(),file=path.join(root,"src/artisans.webp");
  await page.goto("file://"+path.join(root,"index.html"));
  const url=await page.evaluate(async([list,old])=>{
    const cv=document.createElement("canvas");cv.width=ART_SHEET.w;cv.height=ART_SHEET.h;const q=cv.getContext("2d");
    const load=src=>new Promise((ok,ko)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=ko;i.src=src});
    if(old)q.drawImage(await load(old),0,0);
    for(const [x,y,w,h,src] of list){const i=await load(src);q.clearRect(x,y,w,h);q.drawImage(i,x,y)}
    return cv.toDataURL("image/webp",.8)
  },[parts.flat(),only&&fs.existsSync(file)?"data:image/webp;base64,"+fs.readFileSync(file).toString("base64"):null]);
  fs.writeFileSync(file,Buffer.from(url.split(",")[1],"base64"));
  console.log(path.relative(root,file),Math.round(fs.statSync(file).size/1024)+" KB",parts.flat().length,"fotos");
  await browser.close()
})().catch(e=>{console.error(e);process.exit(1)});
