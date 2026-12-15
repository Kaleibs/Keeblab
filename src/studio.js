// Acabados del visor. Las preferencias de GPU pertenecen al equipo, no al enlace del teclado.
function initTools(){
  const trigger=$("#moreTools"),actions=$("#actions"),en=I18N.lang==="en";
  trigger.setAttribute("aria-label",en?"More tools":"Más herramientas");
  $("#macro span").textContent=en?"Detail":"Detalle";
  $("#macro").title=en?"Zoom in and click a switch to press it":"Acércate y pulsa un switch con un clic";
  $("#macro").addEventListener("click",inspectMechanism);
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
  const s=K3.sun.shadow;
  K3.r.shadowMap.type=studioDetail()?THREE.PCFShadowMap:THREE.PCFSoftShadowMap;
  s.radius=studioDetail()?2.35:1;
  const n=Math.min(K3.r.capabilities.maxTextureSize,studioDetail()?4096:1024);
  if(s.mapSize.x!==n){
    if(s.map){s.map.dispose();s.map=null}
    s.mapSize.set(n,n);
  }
  K3.r.shadowMap.needsUpdate=true;
}
function studioPixelRatio(w,h){
  const high=studioDetail(),dpr=window.devicePixelRatio||1;
  const ideal=high?Math.max(1.75,Math.min(2.5,dpr*1.25)):Math.min(1.4,dpr);
  const max=K3.r.capabilities.maxTextureSize;
  return Math.min(ideal,Math.sqrt((high?12e6:2.4e6)/(w*h)),max/w,max/h);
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
function finishSurface(mat,amount,led=null){
  if(!studioDetail())return mat;
  mat.customProgramCacheKey=()=>"keeblab-finish-v1";
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uGrain={value:studioGrain()};
    shader.uniforms.uStrength={value:amount};
    shader.uniforms.uSpill={value:led||new THREE.Color(0)};
    shader.vertexShader="varying vec3 vPiece;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n vPiece=position;");
    shader.fragmentShader=`
      varying vec3 vPiece;
      uniform sampler2D uGrain;
      uniform float uStrength;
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
        totalEmissiveRadiance+=uSpill*bounce*bounce*(0.075+0.36*diffuseColor.rgb);
      `)
      .replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        normal=normalize(normal+mat3(viewMatrix)*vec3(grain.r,grain.b,grain.g)*0.092*uStrength);
      `);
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
      leftLED:{value:strip(0)},rightLED:{value:strip(1)}},
    vertexShader:`
      varying vec2 ground;
      void main(){
        ground=position.xy+sign(position.xy)*2.6;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(ground,0.0,1.0);
      }`,
    fragmentShader:`
      varying vec2 ground;
      uniform vec2 halfSize;
      uniform float radius;
      uniform vec3 leftLED,rightLED;
      float distanceToBody(vec2 p){
        vec2 v=abs(p)-halfSize+radius;
        return length(max(v,0.0))+min(max(v.x,v.y),0.0)-radius;
      }
      void main(){
        float gap=max(distanceToBody(ground),0.0);
        float penumbra=max(distanceToBody(ground-vec2(0.23,-0.36)),0.0);
        float a=0.43*exp(-gap*9.0)+0.22*exp(-gap*3.4)+0.24*exp(-penumbra*1.55);
        float spill=exp(-abs(abs(ground.x)-halfSize.x)*2.6)*
          (1.0-smoothstep(halfSize.y*0.45,halfSize.y*0.87,abs(ground.y)));
        vec3 tint=ground.x<0.0?leftLED:rightLED;
        gl_FragColor=vec4(vec3(0.012,0.009,0.022)+tint*0.42*spill,a*(1.0-smoothstep(1.75,2.55,gap)));
      }`
  });
  // Extender sólo en el shader impide que la penumbra se cuente al comparar dimensiones.
  const shadow=new THREE.Mesh(new THREE.PlaneGeometry(w,d),mat);
  shadow.frustumCulled=false;
  shadow.rotation.x=-Math.PI/2;shadow.position.y=.003;shadow.renderOrder=-1;
  return shadow;
}

function capFinish(abs,params,led){
  const opts={...params,vertexColors:true,metalness:0,roughness:abs?.35:.61,
    envMapIntensity:abs?.47:.36};
  if(!studioDetail())return new THREE.MeshStandardMaterial(opts);
  if(abs)Object.assign(opts,{clearcoat:.22,clearcoatRoughness:.29});
  return finishSurface(new THREE.MeshPhysicalMaterial(opts),abs?.34:1,led);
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
