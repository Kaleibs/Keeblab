// Artisans en 3D: materiales, reparto del modelado y montaje de la tecla. Las formas están en sculptor.js y artisans3d.js.
// Acabados. "base" toma el color de fondo que elige el usuario; "cast" es la keycap de resina colada de las pintadas.
const LAYER=.0105; // capa de impresión de 0,2 mm
const SCULPT_LOOK={ // luz que atraviesa la pieza, relieve fino, manchas de brillo, mezcla de pigmento, canto gastado
  paint:[.34,.55,.16,.16,.30],gloss:[.42,.10,.05,.08,.08],metal:[0,.25,.07,.02,.3],jelly:[.8,.05,.03,.05,0],glass:[0,.03,0,0,0],
  base:[.5,.25,.12,.10,.1],pla:[.30,.12,.08,.05,.10],silk:[.12,.08,.06,.04,.12],cast:[.22,.08,.07,0,0]};
const SCULPT_GLSL=`
  float klRnd(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
  float klNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(klRnd(i),klRnd(i+vec3(1,0,0)),f.x),mix(klRnd(i+vec3(0,1,0)),klRnd(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(klRnd(i+vec3(0,0,1)),klRnd(i+vec3(1,0,1)),f.x),mix(klRnd(i+vec3(0,1,1)),klRnd(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float klFbm(vec3 p){return klNoise(p)*.55+klNoise(p*2.13+7.)*.29+klNoise(p*4.31+3.)*.16;}
  // Relieve de la superficie: pincelada y piel de naranja muy finas.
  float klSkin(vec3 p){return klNoise(p*vec3(95.,70.,95.))*.6+klNoise(p*210.)*.4;}
`;
function sculptMaterial(kind,base,fine){
  const P=o=>new (fine?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial)({vertexColors:kind!=="cast",...o});
  const coat=(clearcoat,clearcoatRoughness)=>fine?{clearcoat,clearcoatRoughness}:{};
  if(kind==="glow")return new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  if(kind==="beam")return new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.26,depthWrite:false});
  const m=P(kind==="paint"?{roughness:.52,envMapIntensity:.6,...coat(.22,.38)}
    :kind==="gloss"?{roughness:.2,envMapIntensity:.9,...coat(1,.06)}
    :kind==="metal"?{roughness:.36,metalness:.88,envMapIntensity:1.15,...coat(.001,.5)}
    :kind==="jelly"?{roughness:.12,transparent:true,opacity:.8,envMapIntensity:1.1,...coat(1,.04)}
    :kind==="glass"?{roughness:.05,transparent:true,opacity:.2,depthWrite:false,envMapIntensity:1.8,...coat(1,.03)}
    :kind==="base"?{color:mixHex(base,"#ffffff",.13),roughness:.5,envMapIntensity:.45,...coat(.25,.3)}
    :kind==="cast"?{color:base,roughness:.3,envMapIntensity:.75,...coat(.8,.1)}
    :kind==="silk"?{roughness:.33,metalness:.28,envMapIntensity:1.05,...coat(.001,.5)}:{roughness:.6,envMapIntensity:.5,...coat(.001,.5)});
  m.shadowSide=THREE.DoubleSide; // sin esto la luz se cuela por debajo de la figura y dibuja un borde blanco
  if(!fine)return m;
  const [through,relief,smudge,mottle,worn]=SCULPT_LOOK[kind],print=kind==="pla"||kind==="silk",cast=kind==="cast";
  m.customProgramCacheKey=()=>"keeblab-sculpt-"+(print?"print":cast?"cast":"skin");
  m.onBeforeCompile=s=>{
    s.uniforms.uLayer={value:1/LAYER};s.uniforms.uLook={value:new THREE.Vector4(through,relief,smudge,mottle)};s.uniforms.uWorn={value:worn};
    s.vertexShader=(cast?"":"attribute vec3 bake;\n")+"varying vec3 vPrint,vPrintN,vBake;\n"+s.vertexShader.replace("#include <begin_vertex>",
      "#include <begin_vertex>\n vPrint=position;vPrintN=normal;vBake="+(cast?"vec3(1.,.25,0.)":"bake")+";");
    let f=s.fragmentShader;
    f="varying vec3 vPrint,vPrintN,vBake;uniform float uLayer,uWorn;uniform vec4 uLook;\n"+SCULPT_GLSL+f
      .replace("#include <color_fragment>",`#include <color_fragment>
        float klFar=length(fwidth(vPrint)),klNear=1.-smoothstep(.004,.014,klFar); // de lejos el detalle fino se promedia
        float klMot=klFbm(vPrint*9.+2.)-.5,klHollow=max(0.,-vBake.z),klEdge=max(0.,vBake.z);
        diffuseColor.rgb*=1.+uLook.w*klMot*2.;
        // Aguada en los surcos y pincel seco en los cantos, como en una miniatura pintada.
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*diffuseColor.rgb*.55,klHollow*.42*min(1.,uWorn*4.));
        diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*.55+vec3(.42,.40,.37),klEdge*uWorn*(.55+klMot));
        ${cast?`// Resina colada: vetas de pigmento que se retuercen y algo de mica.
        vec3 klQ=vPrint*vec3(3.1,4.4,3.1);klQ+=2.6*vec3(klFbm(klQ+4.),klFbm(klQ+11.),klFbm(klQ+19.));
        float klVein=smoothstep(.34,.72,klFbm(klQ*.9));
        diffuseColor.rgb=mix(diffuseColor.rgb*.72,diffuseColor.rgb*1.18+vec3(.035),klVein);
        diffuseColor.rgb+=klNear*step(.985,klRnd(floor(vPrint*150.)))*.10*klVein;`:""}
        ${print?`// Cada capa es un cordón de plástico: canto redondeado y surco más oscuro. En las tapas se ven las pasadas en diagonal.
        float klTop=smoothstep(.93,.985,abs(normalize(vPrintN).y));
        float klWob=(klNoise(vPrint*vec3(16.,3.,16.))-.5)*.5; // ninguna capa sale igual que la de abajo
        float klPh=mix(vPrint.y*uLayer+klWob*.35,(vPrint.x+vPrint.z)*uLayer*.36,klTop)*6.28318;
        float klSee=1.-smoothstep(1.1,2.9,fwidth(klPh)),klRow=klRnd(vec3(floor(vPrint.y*uLayer),3.,7.))-.5;
        diffuseColor.rgb*=1.+klSee*(1.-klTop)*klRow*.09;
        diffuseColor.rgb*=1.-klSee*mix(.24,.1,klTop)*pow(.5-.5*cos(klPh),3.);`:""}`)
      .replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor=clamp(roughnessFactor+uLook.z*(klFbm(vPrint*23.)-.42)*2.+klHollow*.25,.04,1.);`)
      .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        if(klNear>0.){
          float k0=klSkin(vPrint);vec3 kg=vec3(klSkin(vPrint+vec3(.0022,0.,0.)),klSkin(vPrint+vec3(0.,.0022,0.)),klSkin(vPrint+vec3(0.,0.,.0022)))-k0;
          normal=normalize(normal-(viewMatrix*vec4(kg,0.)).xyz*uLook.y*klNear*1.1);
        }
        ${print?`normal=normalize(normal+klSee*sin(klPh)*(viewMatrix*vec4(mix(vec3(0.,.46,0.),vec3(.12,0.,.12),klTop),0.)).xyz);`:""}`)
      .replace("vec3 totalDiffuse =",`{
        // Lo hundido no refleja el estudio, y lo fino se enciende por dentro con el color de la pieza.
        float klShut=clamp(vBake.x*1.5-.32,0.,1.);klShut*=klShut;
        klShut*=smoothstep(-.35,.35,inverseTransformDirection(normal,viewMatrix).y); // debajo está el teclado, no el estudio
        reflectedLight.indirectSpecular*=klShut;reflectedLight.directSpecular*=mix(.12,1.,klShut);
        #ifdef USE_CLEARCOAT
          clearcoatSpecular*=klShut;
        #endif
        #if NUM_DIR_LIGHTS > 0
          float klTurn=dot(normal,directionalLights[0].direction),klPassSun=klPass.x<.5?1.:klPass.x<1.5?klPass.w:0.;
          float klSoft=max(0.,(klTurn+.55)/1.55);klSoft=klSoft*klSoft-max(0.,klTurn)*.85;
          vec3 klInk=sqrt(max(diffuseColor.rgb,vec3(0.)))*diffuseColor.rgb;
          reflectedLight.directDiffuse+=klInk*directionalLights[0].color*RECIPROCAL_PI*uLook.x*klPassSun*max(0.,klSoft)*(.35+1.5*vBake.y)*mix(.45,1.,vBake.x);
        #endif
      }
      vec3 totalDiffuse =`);
    s.fragmentShader=f
  };
  return m
}

// Las formas las calcula sculptor(): sculptor.js + artisans3d.js, reunidos por build.mjs.
const SCULPTOR=sculptor(),sculptCache=new Map();
const sculptKey=(id,size,deep)=>[id,studioDetail(),size,deep].join("|");
function keepSculpt(key,meshes){
  const set=(meshes||[]).map(({kind,pos,nor,col,idx,bake})=>{const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.BufferAttribute(pos,3));g.setAttribute("normal",new THREE.BufferAttribute(nor,3));
    g.setAttribute("color",new THREE.BufferAttribute(col,3));g.setAttribute("bake",new THREE.BufferAttribute(bake,3,true));
    g.setIndex(new THREE.BufferAttribute(idx,1));g.userData.keep=1;return[kind,g]});
  sculptCache.set(key,set);
  if(sculptCache.size>72){const [old,gone]=sculptCache.entries().next().value;sculptCache.delete(old);gone.forEach(([,g])=>g.dispose())}
  return set
}
function sculptGeometry(id,size,deep=1){
  const key=sculptKey(id,size,deep),set=sculptCache.get(key);
  if(set){sculptCache.delete(key);sculptCache.set(key,set);return set}
  const steps=SCULPTOR.steps(id,size,deep,studioDetail());let r;do r=steps.next();while(!r.done);
  return keepSculpt(key,r.value)
}
// Modelar una figura cuesta entre 0,1 y 2 s la primera vez. Al montar un teclado lo hacen hilos aparte y cada una
// aparece al terminar. Si el navegador no deja crear hilos, se modelan aquí a ratos cortos entre fotogramas.
const sculptQueue=[],sculptCrew=[];
let sculptNow=true,sculptAlone=typeof Worker==="undefined";
function hireSculptor(){
  const url=URL.createObjectURL(new Blob([`const K=(${sculptor})();onmessage=({data:[key,args]})=>{const s=K.steps(...args);let r;do r=s.next();while(!r.done);
    postMessage([key,r.value],r.value?r.value.flatMap(m=>[m.pos.buffer,m.nor.buffer,m.col.buffer,m.idx.buffer,m.bake.buffer]):[])}`],{type:"text/javascript"}));
  const w=new Worker(url),one={w,key:null};
  w.onmessage=({data:[key,meshes]})=>{one.key=null;URL.revokeObjectURL(url);if(!sculptCache.has(key))keepSculpt(key,meshes)};
  w.onerror=()=>{sculptAlone=true;sculptCrew.splice(0).forEach(o=>o.w.terminate())};
  sculptCrew.push(one);return one
}
function sculptMesh(id,size,base,deep=1,dress){
  const g=new THREE.Group(),fine=studioDetail();g.name="artisan-figure";
  const fill=set=>{
    for(const [kind,geo] of set||[]){
      const m=new THREE.Mesh(geo,sculptMaterial(kind,base,fine));
      m.name="artisan-"+kind;m.castShadow=!["glow","jelly","beam","glass"].includes(kind);m.receiveShadow=kind!=="glow";g.add(m)
    }
    dress?.(g)
  };
  const key=sculptKey(id,size,deep);
  if(sculptNow||sculptCache.has(key))fill(sculptGeometry(id,size,deep));
  else sculptQueue.push({g,fill,key,args:[id,size,deep,fine]});
  return g
}
// Una muestra oculta de cada acabado, para que sus shaders se compilen con el teclado y no al aparecer la figura.
function sculptSwatches(){
  const fine=studioDetail();
  if(!sculptQueue.length||K3.swatches?.fine===fine)return;
  if(K3.swatches){K3.scene.remove(K3.swatches);dispose3D(K3.swatches)}
  const g=K3.swatches=new THREE.Group(),tri=new THREE.BufferGeometry();g.fine=fine;g.visible=false;
  for(const [name,n] of [["position",3],["normal",3],["color",3],["bake",3]])tri.setAttribute(name,new THREE.BufferAttribute(new Float32Array(9),n));
  for(const kind of ["paint","gloss","metal","jelly","glass","base","pla","silk","glow","beam"]){
    const m=new THREE.Mesh(tri,sculptMaterial(kind,"#ffffff",fine));m.receiveShadow=kind!=="glow";g.add(m)
  }
  K3.scene.add(g);lightSurfaces(g)
}
function showSculpt(job){
  sculptQueue.splice(sculptQueue.indexOf(job),1);job.fill(sculptCache.get(job.key));lightSurfaces(job.g);job.g.updateMatrixWorld(true);
  K3.r.shadowMap.needsUpdate=true;return true
}
// Reparte las figuras pendientes y coloca una ya terminada. Devuelve true si ha aparecido alguna.
function sculptNext(ms=9){
  for(let i=sculptQueue.length;i--;){let top=sculptQueue[i].g;while(top.parent)top=top.parent;if(top!==K3.scene)sculptQueue.splice(i,1)} // el teclado ya se cambió por otro
  if(!sculptQueue.length)return false;
  const ready=sculptQueue.find(j=>sculptCache.has(j.key));if(ready)return showSculpt(ready);
  if(!sculptAlone)try{
    const crew=Math.max(1,Math.min(4,(navigator.hardwareConcurrency||4)-2));
    for(const {key,args} of sculptQueue){
      if(sculptCrew.some(o=>o.key===key))continue;
      const one=sculptCrew.find(o=>!o.key)||(sculptCrew.length<crew?hireSculptor():null);if(!one)break;
      one.key=key;one.w.postMessage([key,args])
    }
    return false
  }catch{sculptAlone=true}
  const job=sculptQueue[0],until=performance.now()+ms;
  job.steps??=SCULPTOR.steps(...job.args);
  let r;do r=job.steps.next();while(!r.done&&performance.now()<until);
  if(!r.done)return false;
  keepSculpt(job.key,r.value);return showSculpt(job)
}
// Todas a la vez y sin esperar, para capturas y pruebas.
function flushSculpts(){while(sculptQueue.length){const job=sculptQueue[0];sculptGeometry(...job.args.slice(0,3));showSculpt(job)}}

// Keycap de resina colada: más alta que el perfil elegido, paredes casi rectas y cara superior abombada.
const resinCaps=new Map();
function resinCap(k){
  const key=[studioDetail(),k.iso?"iso":k.w,k.h].join("|");let cg=resinCaps.get(key);if(cg)return cg;
  const g=.025,seg=studioDetail()?10:4,n=Math.max(3,Math.round((k.iso?2:Math.max(k.w,k.h))*(studioDetail()?6:3)));
  const at=q=>k.iso?[[-.75+q,-1+q],[.75-q,-1+q],[.75-q,1-q],[-.5+q,1-q],[-.5+q,-q],[-.75+q,-q]]
    :[[k.w/2-q,-k.h/2+q],[k.w/2-q,k.h/2-q],[-k.w/2+q,k.h/2-q],[-k.w/2+q,-k.h/2+q]];
  cg=buildCap(roundPoly(at(g),.08,seg,n),roundPoly(at(g+.065),.13,seg,n),k.iso?[.12,-.3]:[0,0],.655,0,-.035,false,false,{f:.9,b:0});
  cg.geo.userData.keep=1;resinCaps.set(key,cg);return cg
}
function resinMaterials(col,long){
  const tint=new THREE.Color(mixHex(col,"#ffffff",.62));
  // Al mirar una pared de lado la luz cruza más resina: gana color y reflejo, y el bloque se ve macizo.
  const body=(mat,name)=>{mat.customProgramCacheKey=()=>"keeblab-resin-"+name;return mat};
  const move=body(new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(col,"#a9b4c2",.45)),transparent:true,opacity:.15,roughness:.07,
    clearcoat:1,clearcoatRoughness:.04,ior:1.5,envMapIntensity:1.5,depthWrite:false}),"move");
  move.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <output_fragment>",`
    float klRim=1.-abs(dot(normal,normalize(vViewPosition)));
    diffuseColor.a=mix(diffuseColor.a,.62,klRim*klRim*klRim);
    #include <output_fragment>`)};
  if(!FILM.on||!studioDetail())return{move};
  const still=body(new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:1,thickness:long?.05:.15,ior:1.45,roughness:.02,
    attenuationColor:tint,attenuationDistance:long?.3:.95,specularIntensity:1,envMapIntensity:.95}),"still");
  still.onBeforeCompile=s=>{s.uniforms.uTint={value:new THREE.Color(mixHex(col,"#a9b4c2",.45))};
    s.fragmentShader="uniform vec3 uTint;\n"+s.fragmentShader.replace("#include <output_fragment>",`
    float klRim=1.-abs(dot(normal,normalize(vViewPosition)));
    outgoingLight=mix(outgoingLight,(reflectedLight.indirectDiffuse+reflectedLight.directDiffuse)*uTint+outgoingLight*.35,.62*klRim*klRim*klRim);
    #include <output_fragment>`)};
  still.visible=false;
  const pair={move,still};(K3.glass??=new Set()).add(pair);move.addEventListener("dispose",()=>K3.glass.delete(pair));
  return pair
}
// Arista pulida: un hilo de luz por el borde superior y por el de abajo, que es lo que dibuja el bloque de resina.
function resinEdges(cg){
  if(cg.edges)return cg.edges;
  const P=cg.geo.attributes.position,line=(from,n,y)=>{const pts=[];for(let i=0;i<n;i++)pts.push(new THREE.Vector3(P.getX(from+i),P.getY(from+i)+y,P.getZ(from+i)));return pts};
  const N=cg.rim,fine=studioDetail();
  cg.edges=[line(cg.lip*N,N,.002),line(0,N,.004)].map((pts,i)=>{
    const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),pts.length,i?.007:.0085,fine?5:3,true);g.userData.keep=1;return g});
  return cg.edges
}
// Tecla completa de un artisan esculpido: keycap y figura, lista para colocar en su sitio.
function artisanKey(k,art,cap,cg,led){
  const w=k.iso?1.25:k.w,h=k.iso?2:k.h,cx=k.iso?.125:0;
  if(art.k==="resin"){
    const {move,still}=resinMaterials(cap,art.wide),box=resinCap(k),m=new THREE.Mesh(box.geo,[move,move]),tall=art.wide&&h>w;
    m.name="artisan-resin";m.renderOrder=3;m.castShadow=m.receiveShadow=false;
    if(still){const q=new THREE.Mesh(box.geo,[still,still]);q.name="artisan-glass";q.castShadow=q.receiveShadow=false;m.add(q)}
    resinEdges(box).forEach((geo,i)=>{
      const q=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:mixHex(cap,"#ffffff",.78),transparent:true,opacity:i?.10:.17,depthWrite:false}));
      q.renderOrder=4;q.name="artisan-edge";m.add(q)});
    // El LED de debajo tiñe la resina del fondo.
    const lit=led&&(g=>g.children.forEach(q=>{if(q.name==="artisan-base"){q.material.emissive=new THREE.Color(led);q.material.emissiveIntensity=.035}}));
    const f=art.wide?sculptMesh(art.id,Math.max(1.2,(tall?h:w)-.14),cap,1,lit):sculptMesh(art.id,w,cap,h,lit);
    if(tall)f.rotation.y=Math.PI/2;
    f.position.x=cx;m.add(f);
    return m
  }
  let top,side;
  if(art.k==="pla"){top=sculptMaterial("pla",cap,studioDetail());top.color.set(cap);side=top}
  else{top=sculptMaterial("cast",cap,studioDetail());top.color.set(cap);side=top}
  const m=new THREE.Mesh(cg.geo,[top,side]),f=sculptMesh(art.id,1,cap);
  f.scale.setScalar(Math.min(1.12,Math.max(.86,Math.min(cg.topW,cg.isoTopD||cg.topD)/.64)));
  f.position.set(cg.c[0],cg.topY-.012,cg.c[1]);f.rotation.x=cg.tilt||0;
  m.castShadow=m.receiveShadow=true;m.add(f);return m
}
