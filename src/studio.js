const LOWMEM=!!((navigator.deviceMemory&&navigator.deviceMemory<=4)||(window.matchMedia&&matchMedia("(pointer:coarse)").matches)); // móviles y equipos justos de memoria: texturas más ligeras
// Acabados del visor. Las preferencias de GPU pertenecen al equipo, no al enlace del teclado.
function initTools(){
  const trigger=$("#moreTools"),actions=$("#actions"),en=I18N.lang==="en";
  trigger.setAttribute("aria-label",en?"More tools":"Más herramientas");
  $("#macro span").textContent=en?"Detail":"Detalle";
  $("#macro").title=en?"Zoom in and click a switch to press it":"Acércate y pulsa un switch con un clic";
  $("#macro").addEventListener("click",()=>{if(K3.ok)inspectMechanism()});
  const toggle=open=>trigger.setAttribute("aria-expanded",String(open));
  trigger.onclick=()=>toggle(trigger.getAttribute("aria-expanded")!=="true");
  document.addEventListener("click",e=>{
    if(!trigger.contains(e.target)&&!e.target.closest("#bg"))toggle(false)
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&trigger.getAttribute("aria-expanded")==="true"){
      toggle(false);trigger.focus()
    }
  });
  document.addEventListener("focusin",e=>{
    if(!trigger.contains(e.target)&&!actions.contains(e.target))toggle(false)
  });
}
function studioDetail(){
  const q=$("#quality3d").value;
  return q==="studio"||(q==="auto"&&!LOWMEM);
}
function initQuality(){
  const el=$("#quality3d"),saved=store.get("keeblab-quality","auto");
  if(["auto","studio","lite"].includes(saved))el.value=saved;
  if(I18N.lang==="en"){
    el.setAttribute("aria-label","3D quality");
    el.title="Studio improves surface detail and shadows. Choose Lite if rotation stutters.";
    [...el.options].forEach((opt,i)=>opt.textContent=["Auto quality","Studio","Lite"][i]);
  }
  el.onchange=()=>{
    store.set("keeblab-quality",el.value);
    if(K3.ok){setShadowSize();K3.lw=0;resize3D()}
    render();
  };
}
function setShadowSize(){
  studioShadowFilter();
  const s=K3.sun.shadow;
  K3.r.shadowMap.type=studioDetail()?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
  s.radius=studioDetail()?4.65*rig.softness*.01:1;
  const n=Math.min(K3.r.capabilities.maxTextureSize,studioDetail()?4096:1024);
  if(s.mapSize.x!==n){
    if(s.map){s.map.dispose();s.map=null}
    s.mapSize.set(n,n);
  }
  K3.r.shadowMap.needsUpdate=true;
}
function studioPixelRatio(w,h){
  const high=studioDetail(),dpr=window.devicePixelRatio||1;
  // El revelado ya limpia los bordes (MSAA y muestras subpíxel): no hace falta dibujar tan grande.
  const ideal=high&&FILM.on?Math.max(1.5,Math.min(LOWMEM?1.75:2.25,dpr*1.1)):high?Math.max(2,Math.min(LOWMEM?2:2.75,dpr*1.32)):Math.min(1.4,dpr);
  const max=K3.r.capabilities.maxTextureSize;
  return Math.min(ideal,Math.sqrt((high?(LOWMEM?5e6:14e6):2.4e6)/(w*h)),max/w,max/h);
}

function studioRandom(seed){
  return ()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
}

// Veta periódica en el sentido largo del marco. El color procede del material.
function woodTexture(){
  if(K3.wood)return K3.wood;
  const W=1024,H=512,data=new Uint8Array(W*H*4),random=studioRandom(206);
  const wave=x=>Math.sin(2*Math.PI*x);
  for(let x=0;x<W;x++){
    const u=x/W;
    for(let y=0;y<H;y++){
      const v=y/H,curve=v+.008*wave(u+v*2)+.003*wave(3*u-4*v)+.001*wave(9*u+3*v);
      const bands=wave(31*curve+.6*wave(12*curve)+.24*wave(u+curve*5));
      const pore=wave(122*curve+.45*wave(32*curve))*.5+.5;
      const grain=.92+.075*bands-.16*pore**6+.05*wave(7*curve)+.07*(random()-.5);
      const i=(y*W+x)*4;
      data[i]=data[i+1]=data[i+2]=Math.min(255,grain*255);data[i+3]=255;
    }
  }
  const t=new THREE.DataTexture(data,W,H);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(.0625,.215);
  t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;
  t.userData.keep=1;t.needsUpdate=true;
  return K3.wood=t;
}

// Una sola textura de grano por contexto. Semilla fija para que el acabado
// permanezca anclado a la pieza al girar, cambiar el color y exportar.
function studioGrain(){
  if(K3.studioGrain)return K3.studioGrain;
  const size=256,data=new Uint8Array(size*size*4);
  const random=studioRandom(127);
  for(let i=0;i<data.length;i++)data[i]=random()*256;
  const t=new THREE.DataTexture(data,size,size);
  t.wrapS=t.wrapT=THREE.RepeatWrapping;
  t.generateMipmaps=true;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;
  t.needsUpdate=true;
  return K3.studioGrain=t;
}

// Coordenadas locales en unidades de tecla. El muestreo oblicuo evita costuras
// en las paredes verticales y no altera los UV reservados a las leyendas.
// Una pared casi vertical refleja las piezas de al lado, no la caja de luz del
// estudio, y con luz rasante el grano del plástico se hace sombra a sí mismo.
function wallReflection(shader,low,lift){
  shader.fragmentShader=shader.fragmentShader.replace(
    "vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;",`
    vec3 bounceDir=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix);
    float openSky=mix(${low.toFixed(2)},1.,smoothstep(-.12,.42,bounceDir.y+${lift}));
    float graze=mix(${low.toFixed(2)},1.,smoothstep(.02,.6,dot(geometry.normal,geometry.viewDir)));
    graze=mix(graze,1.,smoothstep(.55,.9,inverseTransformDirection(geometry.normal,viewMatrix).y));
    #ifdef USE_CLEARCOAT
      clearcoatSpecular*=openSky*graze;
    #endif
    vec3 totalSpecular=reflectedLight.directSpecular*graze+reflectedLight.indirectSpecular*openSky;`)
}
function finishSurface(mat,amount,led=null,cap=false){
  if(!studioDetail())return mat;
  mat.customProgramCacheKey=()=>"keeblab-finish-v3"+(cap?"c":"");
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uFinish={value:new THREE.Vector2(cap?1:0,mat.metalness>.55?1:0)};
    shader.uniforms.uGrain={value:studioGrain()};
    shader.uniforms.uStrength={value:amount};
    shader.uniforms.uSpill={value:led||new THREE.Color(0)};
    shader.vertexShader="varying vec3 vPiece;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n vPiece=position;");
    shader.fragmentShader=`
      varying vec3 vPiece;
      uniform sampler2D uGrain;
      uniform float uStrength;
      uniform vec2 uFinish;
      uniform vec3 uSpill;
    `+shader.fragmentShader
      .replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        vec2 surfaceUV=vPiece.xz+vPiece.y*vec2(0.73,0.87);
        vec3 grain=(texture2D(uGrain,surfaceUV*0.68).rgb+
          texture2D(uGrain,vPiece.xy*0.73-vPiece.z*vec2(0.61,0.92)).gbr-1.)*0.6;
        float fleck=texture2D(uGrain,surfaceUV*0.19).a-0.5;
        roughnessFactor=clamp(roughnessFactor+(grain.b*0.18+fleck*0.038)*uStrength,0.055,1.);
        diffuseColor.rgb*=1.0+(grain.b*0.10+fleck*0.028)*uStrength;
        float bounce=1.0-smoothstep(0.0,0.36,vPiece.y);
        // The cap skirt receives less skylight in the gap between switches.
        diffuseColor.rgb*=1.0-0.24*uFinish.x*bounce*bounce;
        if(uFinish.y>0.5){
          float brush=texture2D(uGrain,vec2(vPiece.x*0.042,(vPiece.z+vPiece.y)*1.6)).r-0.5;
          roughnessFactor=clamp(roughnessFactor+brush*0.09,0.055,1.);
          grain.g+=brush*0.26;
        }
        totalEmissiveRadiance+=uSpill*bounce*bounce*(0.075+0.36*diffuseColor.rgb);
      `)
      .replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(grain.r,grain.b,grain.g)*0.092*uStrength);
      `);
    if(cap)wallReflection(shader,.12,"max(0.,vPiece.y-.12)*.55");
  };
  return mat;
}

// El plano de sombra usa el contorno real, incluida la esquina redondeada.
// Dos radios simulan el contacto cercano y la penumbra de la ventana superior.
function contactShadow(w,d,r=.32,light=false){
  const strip=x=>new THREE.Color(light?rgbAt(x,.5):0);
  const mat=new THREE.ShaderMaterial({
    transparent:true,depthWrite:false,
    uniforms:{halfSize:{value:new THREE.Vector2(w/2,d/2)},radius:{value:r},
      uReal:{value:0},uCast:{value:K3.penumbra},uLight:{value:K3.contactLight},leftLED:{value:strip(0)},rightLED:{value:strip(1)}},
    vertexShader:`
      varying vec2 ground;
      void main(){
        ground=position.xy+sign(position.xy)*2.6;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(ground,0.0,1.0);
      }`,
    fragmentShader:`
      varying vec2 ground;
      uniform vec2 halfSize,uCast,uLight;
      uniform float radius,uReal;
      uniform vec3 leftLED,rightLED;
      float distanceToBody(vec2 p){
        vec2 v=abs(p)-halfSize+radius;
        return length(max(v,0.0))+min(max(v.x,v.y),0.0)-radius;
      }
      void main(){
        float gap=max(distanceToBody(ground),0.0);
        float penumbra=max(distanceToBody(ground-uCast),0.0);
        float a=0.46*exp(-gap*10.0)+0.24*exp(-gap*3.1)+0.26*uLight.y*exp(-penumbra*1.68/uLight.x)/uLight.x;
        float spill=exp(-abs(abs(ground.x)-halfSize.x)*2.6)*
          (1.0-smoothstep(halfSize.y*0.45,halfSize.y*0.87,abs(ground.y)));
        vec3 tint=ground.x<0.0?leftLED:rightLED;
        gl_FragColor=vec4(vec3(0.012,0.009,0.022)+tint*0.42*spill,mix(a*(1.0-smoothstep(1.75,2.55,gap)),0.62*exp(-gap*9.0)+0.2*min(1.0,spill*dot(tint,vec3(0.6)))*exp(-gap*1.6),uReal));
      }`
  });
  // Extender sólo en el shader impide que la penumbra se cuente al comparar dimensiones.
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);
  shadow.frustumCulled=false;
  (K3.softShadows??=new Set()).add(mat);mat.addEventListener("dispose",()=>K3.softShadows.delete(mat));
  shadow.rotation.x=-Math.PI/2;shadow.position.y=.003;shadow.renderOrder=-1;
  return shadow;
}

function capFinish(abs,params,led){
  const opts={...params,vertexColors:true,metalness:0,roughness:abs?.335:.54,
    envMapIntensity:abs?.53:.43};
  if(!studioDetail())return new THREE.MeshStandardMaterial(opts);
  if(abs)Object.assign(opts,{clearcoat:.22,clearcoatRoughness:.29});
  return finishSurface(new THREE.MeshPhysicalMaterial(opts),abs?.34:1,led,true);
}

function addHomingBar(mesh,cg,cap){
  const bar=new THREE.Mesh(new THREE.CapsuleGeometry(.016,.194,4,10),
    new THREE.MeshStandardMaterial({color:cap,roughness:.48,envMapIntensity:.35}));
  bar.rotation.z=Math.PI/2;
  const z=cg.topD*.29;
  bar.position.set(0,cg.surface(0,z)+.004,cg.c[1]+z);
  bar.castShadow=bar.receiveShadow=true;
  mesh.add(bar);
}

// El foco direccional usa la cámara ortográfica de Three r147. Mantenemos las
// 17 lecturas de PCF: cuatro estiman la separación, trece filtran sobre un disco.
// El camino PCF_SOFT de Ligero sigue intacto.
function studioShadowFilter(){
  const chunks=THREE.ShaderChunk,src=chunks.shadowmap_pars_fragment;
  if(src.includes("klSeparation"))return;
  const fn=src.indexOf("float getShadow("),branch="#if defined( SHADOWMAP_TYPE_PCF )";
  const start=src.indexOf(branch,fn),end=src.indexOf("#elif defined( SHADOWMAP_TYPE_PCF_SOFT )",start);
  if(fn<0||start<0||end<0)return;
  const tap=(i,n)=>{
    const a=2.39996323*i,r=Math.sqrt((i+.5)/n);
    return "vec2("+(r*Math.cos(a)).toFixed(5)+","+(r*Math.sin(a)).toFixed(5)+")"
  };
  const inner=Array.from({length:4},(_,i)=>
    "unpackRGBAToDepth(texture2D(shadowMap,shadowCoord.xy+klStep*"+tap(i,4)+"))");
  const outer=Array.from({length:13},(_,i)=>
    "texture2DCompare(shadowMap,shadowCoord.xy+klDisk*"+tap(i,13)+",shadowCoord.z)");
  chunks.shadowmap_pars_fragment=src.slice(0,start)+branch+`
    vec2 klStep=vec2(1.45)/shadowMapSize;
    vec4 klSeparation=shadowCoord.zzzz-vec4(${inner.join(",")});
    float klBlur=smoothstep(.00035,.009,max(max(klSeparation.x,klSeparation.y),max(klSeparation.z,klSeparation.w)));
    vec2 klDisk=mix(1.24,shadowRadius,klBlur)/shadowMapSize;
    shadow=(dot(step(klSeparation,vec4(0.)),vec4(1.))+${outer.join("+")})/17.;
  `+src.slice(end)
}

// Geometrías inmutables compartidas entre colores, modelos y lados A/B.
const capLibrary=new Map();
function cachedCap(k,row){
  const key=[studioDetail(),roundStockKey(k),st.profile,k.iso?"iso":k.w,k.h,row,isSpace(k.id)].join("|");
  let cap=capLibrary.get(key);
  if(cap)capLibrary.delete(key);
  else{
    cap=capGeo(k,row);cap.geo.userData.keep=1;
    if(capLibrary.size>=128){
      const [old,entry]=capLibrary.entries().next().value;
      capLibrary.delete(old);entry.geo.dispose()
    }
  }
  capLibrary.set(key,cap);return cap
}

// Feather the edges of the reflection cards once, when generating the PMREM.
function softboxMaterial(col,power){
  return new THREE.ShaderMaterial({
    side:THREE.DoubleSide,uniforms:{radiance:{value:new THREE.Color(col).multiplyScalar(power)}},
    vertexShader:"varying vec2 vPanel;void main(){vPanel=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
    fragmentShader:"varying vec2 vPanel;uniform vec3 radiance;void main(){vec2 q=abs(vPanel*2.-1.);float d=max(q.x,q.y);float falloff=(1.-smoothstep(.72,1.,d))*(1.12-.18*dot(q,q));gl_FragColor=vec4(radiance*falloff,1.);}"
  })
}
// Three r147 has no environmentRotation. Rotate the filtered reflection vector
// in world space with the key light. Reuse the PMREM and the material program.
const reflectionMaterials=new WeakSet();
function lightSurfaces(group){
  const chunk=THREE.ShaderChunk.envmap_physical_pars_fragment;
  if(!chunk?.includes("textureCubeUV( envMap, reflectVec,"))return;
  const source="uniform vec3 klWindow;\n"+chunk
    .replace("textureCubeUV( envMap, reflectVec, roughness )",
      "textureCubeUV( envMap, vec3(klWindow.x*reflectVec.x-klWindow.y*reflectVec.z,reflectVec.y,klWindow.y*reflectVec.x+klWindow.x*reflectVec.z), roughness )")
    .replace("return envMapColor.rgb * envMapIntensity","return envMapColor.rgb * envMapIntensity * klWindow.z");
  function attach(mat){
    if(FILM.on&&mat?.isMeshBasicMaterial&&!mat.toneMapped&&!mat.userData.lit){
      mat.userData.lit=1;mat.color.multiplyScalar(mat.userData.led||2.8) // los LED brillan más que el papel blanco: en HDR dan halo
    }
    if(!mat?.isMeshStandardMaterial||reflectionMaterials.has(mat))return;
    reflectionMaterials.add(mat);
    const previous=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>key+"|window";
    mat.onBeforeCompile=function(shader,renderer){
      previous.call(this,shader,renderer);
      shader.uniforms.klWindow={value:K3.studioLight};
      shader.fragmentShader=shader.fragmentShader.replace("#include <envmap_physical_pars_fragment>",source)
    }
  }
  group.traverse(o=>Array.isArray(o.material)?o.material.forEach(attach):attach(o.material))
}
