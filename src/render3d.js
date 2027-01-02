// Revelado del 3D: escena en HDR, resplandor de los LED, curva de color y, con la cámara quieta,
// acumulación de muestras (luz de estudio con superficie, luz de cielo con oclusión real y bordes limpios).
// Al moverse se dibuja una sola pasada, así que girar el teclado cuesta lo mismo que antes.
const FILM={on:false,n:0,shown:0,max:0};
// Una sola lista compartida por todos los materiales (three clona los vectores, no los Float32Array).
// x: 0 pasada normal · 1 foco principal · 2 cielo;  y: +1 cámara por encima, -1 por debajo;  z: oclusión en reflejos;  w: peso
const FILM_PASS=new Float32Array([0,1,.72,1]);

const FILM_CURVE=`
  // Curva neutra (Khronos PBR Neutral): el color de la keycap elegido llega igual a la pantalla
  // y solo se comprimen los brillos.
  vec3 klCurve(vec3 c){
    c=max(c,vec3(0.));
    float x=min(c.r,min(c.g,c.b)),toe=x<.08?x-6.25*x*x:.04;
    c-=toe;
    float peak=max(c.r,max(c.g,c.b));
    const float start=.76;
    if(peak<start)return c;
    float d=1.-start,top=1.-d*d/(peak+d-start);
    c*=top/peak;
    return mix(c,vec3(top),1.-1./(.15*(peak-top)+1.));
  }`;

function filmChunks(){
  const lib=THREE.ShaderLib,C=THREE.ShaderChunk;
  if(lib.physical.uniforms.klPass)return;
  C.tonemapping_pars_fragment=C.tonemapping_pars_fragment.replace("vec3 CustomToneMapping( vec3 color ) { return color; }",
    FILM_CURVE+"\nvec3 CustomToneMapping( vec3 color ) { return klCurve( color * toneMappingExposure ); }");
  lib.physical.uniforms.klPass={value:FILM_PASS};
  lib.shadow.uniforms.klPass={value:FILM_PASS};
  const loop=C.lights_fragment_begin.lastIndexOf("RE_Direct( directLight, geometry, material, reflectedLight );");
  if(loop<0)return;
  const end=loop+"RE_Direct( directLight, geometry, material, reflectedLight );".length;
  const begin=`
    vec3 klSunD=vec3(0.),klSunS=vec3(0.),klSunC=vec3(0.);
  `+C.lights_fragment_begin.slice(0,end)+`
    #if ( UNROLLED_LOOP_INDEX == 0 )
      klSunD=reflectedLight.directDiffuse;klSunS=reflectedLight.directSpecular;
      #ifdef USE_CLEARCOAT
        klSunC=clearcoatSpecular;
      #endif
    #endif
  `+C.lights_fragment_begin.slice(end);
  lib.physical.fragmentShader=lib.physical.fragmentShader
    .replace("void main() {","uniform vec4 klPass;\nvoid main() {")
    .replace("#include <lights_fragment_begin>",()=>begin)
    .replace("#include <aomap_fragment>",()=>`#include <aomap_fragment>
      if(klPass.x<.5){
        // En movimiento no hay oclusión de verdad: las caras de lado reciben algo menos de cielo, como al afinar.
        float klSide=mix(.66,1.,smoothstep(-.15,.75,inverseTransformDirection(normal,viewMatrix).y*klPass.y));
        reflectedLight.directDiffuse=klSunD+(reflectedLight.directDiffuse-klSunD)*klSide;
        reflectedLight.indirectDiffuse*=klSide;
      }else{
        // Foco: solo la luz principal, con su sombra. Cielo: el resto de la luz, tapada por lo que haya
        // en una dirección al azar de la semiesfera. La media de muchas pasadas es la oclusión real.
        float klSun=klPass.w,klSky=0.,klRef=0.;
        if(klPass.x>1.5){
          klSun=0.;float seen=1.,sky=1.;
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            if(receiveShadow){
              seen=getShadow(directionalShadowMap[0],directionalLightShadows[0].shadowMapSize,directionalLightShadows[0].shadowBias,
                directionalLightShadows[0].shadowRadius,vDirectionalShadowCoord[0]);
              float up=inverseTransformDirection(normal,viewMatrix).y*klPass.y;
              sky=2.*seen*max(dot(normal,directionalLights[0].direction),0.)+.5*(1.-up)*mix(.3,1.,seen);
            }
          #endif
          klSky=sky*klPass.w;klRef=mix(1.,sky,klPass.z)*klPass.w;
        }
        reflectedLight.directDiffuse=klSunD*klSun+(reflectedLight.directDiffuse-klSunD)*klSky;
        reflectedLight.directSpecular=klSunS*klSun+(reflectedLight.directSpecular-klSunS)*klRef;
        reflectedLight.indirectDiffuse*=klSky;
        reflectedLight.indirectSpecular*=klRef;
        #ifdef USE_CLEARCOAT
          clearcoatSpecular=klSunC*klSun+(clearcoatSpecular-klSunC)*klRef;
        #endif
      }`);
  // Suelo: la parte del foco que falta y la parte del cielo que falta, por separado.
  lib.shadow.fragmentShader=lib.shadow.fragmentShader
    .replace("void main() {",`
      uniform vec4 klPass;
      void main() {
        if(klPass.x>.5){
          float seen=getShadowMask(),a;
          vec3 w=inverseTransformDirection(directionalLights[0].direction,viewMatrix);
          a=klPass.x>1.5?.40*(1.-2.*seen*max(w.y,0.)):.36*(1.-seen);
          gl_FragColor=vec4(vec3(.012,.009,.022),a*klPass.w);
          return;
        }`);
}

function filmPass(fragment,uniforms,extra){
  return new THREE.ShaderMaterial({uniforms,depthTest:false,depthWrite:false,toneMapped:false,...extra,
    vertexShader:"varying vec2 vAt;void main(){vAt=uv;gl_Position=vec4(position.xy,0.,1.);}",
    fragmentShader:"varying vec2 vAt;\n"+fragment})
}
function initFilm(){
  filmChunks();
  const r=K3.r,gl=r.getContext(),info=gl.getExtension("WEBGL_debug_renderer_info");
  const name=info?String(gl.getParameter(info.UNMASKED_RENDERER_WEBGL)):"";
  // Sin GPU (dibujo por software) se mantiene la pasada directa; ?hq la fuerza para las capturas.
  const software=/swiftshader|llvmpipe|software|basic render/i.test(name)&&!/[?&]hq\b/.test(location.search);
  FILM.on=r.capabilities.isWebGL2&&!!(r.extensions.has("EXT_color_buffer_float")||r.extensions.has("EXT_color_buffer_half_float"))&&!software;
  r.toneMapping=THREE.CustomToneMapping;
  if(!FILM.on)return;
  FILM.sum=r.extensions.has("EXT_float_blend")&&r.extensions.has("EXT_color_buffer_float")&&!LOWMEM?THREE.FloatType:THREE.HalfFloatType;
  FILM.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));FILM.quad.frustumCulled=false;
  FILM.stage=new THREE.Scene();FILM.stage.add(FILM.quad);FILM.eye=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
  FILM.add=filmPass("uniform sampler2D tScene;void main(){gl_FragColor=min(texture2D(tScene,vAt),vec4(24.));}",{tScene:{value:null}},
    {transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.AddEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendSrcAlpha:THREE.OneFactor,blendDstAlpha:THREE.OneFactor});
  FILM.copy=filmPass("uniform sampler2D tScene;void main(){gl_FragColor=texture2D(tScene,vAt);}",{tScene:{value:null}},{blending:THREE.NoBlending});
  FILM.bright=filmPass(`uniform sampler2D tScene;uniform vec2 px;uniform float gain;
    void main(){
      vec3 sum=vec3(0.);float w=0.;
      for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++){
        vec3 c=max(texture2D(tScene,vAt+vec2(float(x),float(y))*px*1.33).rgb,vec3(0.));
        float peak=max(c.r,max(c.g,c.b)),k=1./(1.+peak); // un punto suelto muy brillante no parpadea
        float tint=1.-min(c.r,min(c.g,c.b))/max(peak,.001); // los LED tienen color; un reflejo blanco en el metal apenas resplandece
        sum+=c*min(1.,4./max(peak,.001))*smoothstep(1.8,4.,peak)*mix(.22,1.,smoothstep(.08,.5,tint))*k;w+=k; // un reflejo quemado no inunda lo de al lado
      }
      gl_FragColor=vec4(sum/w*gain,1.);
    }`,{tScene:{value:null},px:{value:new THREE.Vector2()},gain:{value:1}});
  FILM.blur=filmPass(`uniform sampler2D tScene;uniform vec2 px;
    void main(){
      vec4 c=texture2D(tScene,vAt)*.1964;
      c+=(texture2D(tScene,vAt+px*1.411)+texture2D(tScene,vAt-px*1.411))*.2969;
      c+=(texture2D(tScene,vAt+px*3.294)+texture2D(tScene,vAt-px*3.294))*.0945;
      c+=(texture2D(tScene,vAt+px*5.176)+texture2D(tScene,vAt-px*5.176))*.0104;
      gl_FragColor=c;
    }`,{tScene:{value:null},px:{value:new THREE.Vector2()}});
  FILM.develop=filmPass(FILM_CURVE+`
    uniform sampler2D tScene,tSum,tGlow,tHalo;
    uniform float settled,count,exposure,glow;
    float grain(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
    void main(){
      vec4 c=texture2D(tScene,vAt);
      if(settled>0.)c=mix(c,texture2D(tSum,vAt)/count,settled);
      c.a=clamp(c.a,0.,1.);
      vec3 body=c.a>.001?c.rgb/c.a:vec3(0.);
      vec3 light=(texture2D(tGlow,vAt).rgb*.62+texture2D(tHalo,vAt).rgb*.38)*glow*exposure;
      vec3 o=klCurve(body*exposure+light*c.a);
      vec3 spill=klCurve(light)*(1.-c.a); // el halo también se ve sobre el fondo de la página
      o=mix(1.055*pow(max(o,vec3(0.)),vec3(.41666))-.055,o*12.92,vec3(lessThanEqual(o,vec3(.0031308))));
      spill=pow(max(spill,vec3(0.)),vec3(.41666))*smoothstep(vec3(0.),vec3(.03),spill)*.7;
      o+=(grain(gl_FragCoord.xy)-.5)/255.; // sin escalones en los degradados
      gl_FragColor=vec4(clamp(o,0.,1.)*c.a+spill*(1.-c.a),max(c.a,max(spill.r,max(spill.g,spill.b))*.85));
    }`,{tScene:{value:null},tSum:{value:null},tGlow:{value:null},tHalo:{value:null},
      settled:{value:0},count:{value:1},exposure:{value:1},glow:{value:.55}},{blending:THREE.NoBlending});
  FILM.size=new THREE.Vector2()
}
// Con stencil la profundidad es de 24 bits; la de 16 deja dientes de sierra en los cantos.
function filmTarget(w,h,type,samples=0,depth=false){
  const t=new THREE.WebGLRenderTarget(w,h,{type,samples,depthBuffer:depth,stencilBuffer:depth,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false})
  // Al juntar las muestras del suavizado three.js copia también la profundidad y el stencil, que aquí nadie usa. En Windows
  // esa copia pasa por el procesador y se llevaba unos 12 ms por fotograma, más que dibujar el teclado entero.
  if(samples)K3.r.properties.get(t).__ignoreDepthValues=true;
  return t
}
function filmResize(samples){
  const {x:w,y:h}=K3.r.getDrawingBufferSize(FILM.size);
  if(FILM.w===w&&FILM.h===h&&FILM.samples===samples)return;
  filmFree();
  const half=THREE.HalfFloatType,q=n=>Math.max(1,Math.ceil(n));
  Object.assign(FILM,{w,h,samples,scene:filmTarget(w,h,half,samples,true),
    glowA:filmTarget(q(w/4),q(h/4),half),glowB:filmTarget(q(w/4),q(h/4),half),
    haloA:filmTarget(q(w/14),q(h/14),half),haloB:filmTarget(q(w/14),q(h/14),half)})
}
function filmFree(){for(const k of ["scene","tap","total","keep","glowA","glowB","haloA","haloB"]){FILM[k]?.dispose();FILM[k]=null}FILM.w=0}
function filmQuad(material,target,clear=true){
  const r=K3.r,auto=r.autoClear,shadows=r.shadowMap.needsUpdate;
  FILM.quad.material=material;r.shadowMap.needsUpdate=false;r.setRenderTarget(target);r.autoClear=clear;
  r.render(FILM.stage,FILM.eye);r.autoClear=auto;r.shadowMap.needsUpdate=shadows
}
function filmScene(target=FILM.scene){
  underLight();
  const r=K3.r,curve=r.toneMapping;
  r.toneMapping=THREE.NoToneMapping;r.setRenderTarget(target);r.render(K3.scene,K3.cam);
  r.toneMapping=curve
}
function filmGlow(){
  const {bright,blur}=FILM,soft=(from,to,x,y)=>{
    blur.uniforms.tScene.value=from.texture;blur.uniforms.px.value.set(x/from.width,y/from.height);filmQuad(blur,to)};
  bright.uniforms.tScene.value=FILM.scene.texture;bright.uniforms.px.value.set(1/FILM.w,1/FILM.h);
  filmQuad(bright,FILM.glowA);
  soft(FILM.glowA,FILM.glowB,1,0);soft(FILM.glowB,FILM.glowA,0,1);
  soft(FILM.glowA,FILM.haloA,1,0);soft(FILM.haloA,FILM.haloB,0,1);
  soft(FILM.haloB,FILM.haloA,2,0);soft(FILM.haloA,FILM.haloB,0,2)
}
function filmDevelop(){
  const u=FILM.develop.uniforms;
  u.tScene.value=(FILM.still||FILM.scene).texture;u.tSum.value=FILM.total?.texture||null;
  u.tGlow.value=FILM.glowA.texture;u.tHalo.value=FILM.haloB.texture;
  u.settled.value=FILM.shown;u.count.value=Math.max(1,FILM.n);u.exposure.value=K3.r.toneMappingExposure;
  filmQuad(FILM.develop,null)
}
// La refracción obliga a dibujar la escena dos veces: solo se usa con la imagen quieta. Al moverse, la resina
// es una transparencia normal y el fundido del afinado pasa de una a otra.
function clearGlass(refract){K3.glass?.forEach(g=>{g.still.visible=refract;g.move.visible=!refract})}
// Compila a la vez los shaders de una escena recién montada, sin parar la página. three.js pregunta por los uniformes
// nada más enlazar y eso obliga a esperar: aquí se responde "ninguno" y se leen de verdad cuando la gráfica acaba.
const warm={list:null,group:null,since:0,kept:new WeakSet()};
function warmShaders(){
  if(warm.list)return; // primero se termina la tanda anterior; el teclado nuevo se prepara justo después
  warm.group=K3.group;
  const r=K3.r,gl=r.getContext(),ext=gl.getExtension("KHR_parallel_shader_compile");
  if(r.debug.checkShaderErrors)return;
  sculptSwatches();shadowSwatches();
  const ask=gl.getProgramParameter,blind=new Set();
  gl.getProgramParameter=function(p,k){
    if(k===gl.ACTIVE_UNIFORMS&&!(ext&&ask.call(gl,p,ext.COMPLETION_STATUS_KHR))){blind.add(p);return 0}
    return ask.call(gl,p,k)
  };
  const curve=r.toneMapping;
  if(FILM.on){filmResize(4);r.setRenderTarget(FILM.scene);r.toneMapping=THREE.NoToneMapping} // igual que filmScene: si no, three.js los compila otra vez
  try{r.compile(K3.scene,K3.cam)}finally{delete gl.getProgramParameter;r.setRenderTarget(null);r.toneMapping=curve}
  if(blind.size){warm.list=r.info.programs.filter(p=>blind.has(p.program));warm.ext=ext;warm.done=new Set();warm.since=performance.now()}
}
// Las sombras usan otro material, que three.js no compila por adelantado: una muestra oculta de cada variante
// (cara que proyecta, y pieza suelta o repetida) para que no se compile de golpe al poner la primera figura.
function shadowSwatches(){
  const box=K3.shadowProbe??=Object.assign(new THREE.Group(),{visible:false,seen:new Set()});
  const flip={[THREE.FrontSide]:THREE.BackSide,[THREE.BackSide]:THREE.FrontSide,[THREE.DoubleSide]:THREE.DoubleSide};
  const need=(side,many)=>{
    const key=side+"|"+many;if(box.seen.has(key))return;box.seen.add(key);
    const mat=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,side}),tri=new THREE.BufferGeometry();
    box.add(many?new THREE.InstancedMesh(tri,mat,1):new THREE.Mesh(tri,mat))
  };
  K3.group.traverse(o=>{if(o.isMesh&&o.castShadow)for(const m of [].concat(o.material))need(m.shadowSide??flip[m.side],!!o.isInstancedMesh)});
  if(sculptQueue.length)need(THREE.DoubleSide,false);
  if(!box.parent)K3.scene.add(box)
}
// Los shaders ya compilados no se tiran al cambiar de pieza: sin esto, el de la resina se recompilaba en cada tecla.
function keepShaders(){
  const all=K3.r.info.programs;if(all.length>160)return;
  for(const p of all)if(!warm.kept.has(p)){warm.kept.add(p);p.usedTimes++}
}
// Mientras la gráfica prepara el teclado nuevo se sigue viendo, y girando, el anterior.
function holdView(){
  const old=K3.seen;
  if(!old||old===K3.group)return;
  if(old.parent!==K3.scene)K3.scene.add(old);
  K3.group.visible=false;
  if(K3.drag||K3.auto||K3.damping)K3.damping=K3.ctl.update();
  if(warm.eye?.equals(K3.cam.position))return;
  (warm.eye??=new THREE.Vector3()).copy(K3.cam.position);
  drawScene(true);K3.r.shadowMap.needsUpdate=K3.dirty=true
}
function dropHeld(){
  if(!K3.seen&&K3.group)stageReady();
  if(K3.seen&&K3.seen!==K3.group&&K3.seen.parent===K3.scene)K3.scene.remove(K3.seen);
  if(K3.group)K3.group.visible=true;
  K3.seen=K3.group;warm.eye=null
}
// true cuando ya se puede dibujar. wait: terminar ahora mismo, aunque haya que esperar a la gráfica.
function shadersReady(wait){
  if(!warm.list)return true;
  const r=K3.r,gl=r.getContext(),list=warm.list;
  if(!wait){
    const next=list.find(p=>p.program&&!warm.done.has(p)&&!(warm.ext&&gl.getProgramParameter(p.program,warm.ext.COMPLETION_STATUS_KHR)));
    if(next){
      // Si tarda demasiado, o el navegador no sabe avisar, se espera a uno por fotograma y no a todos seguidos.
      if(performance.now()-warm.since>(warm.ext?6000:300)){gl.getProgramParameter(next.program,gl.LINK_STATUS);warm.done.add(next)}
      return false
    }
  }
  warm.list=null;
  for(const p of list)if(p.program){const Uniforms=p.getUniforms().constructor,real=new Uniforms(gl,p.program);p.getUniforms=()=>real}
  K3.scene.traverse(o=>[].concat(o.material||[]).forEach(m=>{
    const own=r.properties.get(m),p=own.currentProgram;
    if(p&&list.includes(p))own.uniformsList=p.getUniforms().constructor.seqWithValue(p.getUniforms().seq,own.uniforms)
  }));
  return !!wait||K3.group===warm.group // si entretanto ha cambiado el teclado, falta preparar el nuevo
}
// Una pasada: lo que se ve mientras la cámara o una tecla se mueven.
function drawScene(held){
  if(!held)shadersReady(true);
  if(!FILM.on){underLight();K3.r.render(K3.scene,K3.cam);return}
  clearGlass(false);
  if(FILM.n)K3.r.shadowMap.needsUpdate=true; // el mapa de sombras era el de una muestra
  FILM.n=FILM.shown=FILM.rest=FILM.slow=0;FILM.still=null;
  filmResize(4);FILM_PASS[0]=0;filmScene();filmGlow();filmDevelop()
}
function filmSamples(){return studioDetail()?96:48}
const radical=(i,b)=>{let f=1,x=0;for(i++;i;i=Math.floor(i/b)){f/=b;x+=f*(i%b)}return x};
// Muestra i de n: una de cada tres para el foco (superficie de una ventana de estudio) y dos para el cielo.
function filmSample(i){
  const {sun,cam,r}=K3,kind=i%3?2:1,keep={p:sun.position.clone(),radius:sun.shadow.radius,cam:cam.position.clone()};
  const len=keep.p.length(),below=cam.position.y<K3.ctl.target.y-.02;
  if(kind===1){
    const j=Math.floor(i/3),a=2*Math.PI*radical(j,3),rad=Math.sqrt(radical(j,2))*Math.tan((2.2+rig.softness*.052)*Math.PI/180);
    const dir=keep.p.clone().normalize(),u=new THREE.Vector3(0,1,0).cross(dir).normalize(),v=dir.clone().cross(u);
    sun.position.copy(dir).addScaledVector(u,Math.cos(a)*rad).addScaledVector(v,Math.sin(a)*rad).setLength(len);sun.shadow.radius=1.3
  }else{
    const j=i-1-Math.floor(i/3),y=.02+.97*radical(j,3),a=2*Math.PI*radical(j,2),q=Math.sqrt(1-y*y);
    sun.position.set(Math.cos(a)*q,below?-y:y,Math.sin(a)*q).multiplyScalar(len);sun.shadow.radius=9
  }
  FILM_PASS[0]=kind;FILM_PASS[1]=below?-1:1;FILM_PASS[3]=kind===1?3:1.5;
  K3.softShadows?.forEach(m=>m.uniforms.uReal.value=1);
  // Subpíxel para los bordes y, si hay desenfoque, un punto de la apertura del objetivo.
  const P=cam.projectionMatrix.elements,p8=P[8],p9=P[9],focus=cam.position.distanceTo(K3.ctl.target);
  let dx=0,dy=0;
  if(optics.blur>0){
    const a=2*Math.PI*radical(i,5),q=Math.sqrt(radical(i,7))*optics.blur*.00042*focus;
    dx=Math.cos(a)*q;dy=Math.sin(a)*q;
    cam.position.add(new THREE.Vector3(dx,dy,0).applyQuaternion(cam.quaternion))
  }
  P[8]+=(radical(i,2)*2-1)*1.1/FILM.w-P[0]*dx/focus;
  P[9]+=(radical(i,3)*2-1)*1.1/FILM.h-P[5]*dy/focus;
  r.shadowMap.needsUpdate=true;filmScene(FILM.tap);
  P[8]=p8;P[9]=p9;cam.position.copy(keep.cam);cam.updateMatrixWorld();
  sun.position.copy(keep.p);sun.shadow.radius=keep.radius;FILM_PASS[0]=0;
  K3.softShadows?.forEach(m=>m.uniforms.uReal.value=0);
  FILM.add.uniforms.tScene.value=FILM.tap.texture;filmQuad(FILM.add,FILM.total,false)
}
function filmBegin(){
  clearGlass(true);
  FILM.tap??=filmTarget(FILM.w,FILM.h,THREE.HalfFloatType,0,true); // sin MSAA: el subpíxel de cada muestra ya limpia los bordes
  FILM.total??=filmTarget(FILM.w,FILM.h,FILM.w*FILM.h>9e6?THREE.HalfFloatType:FILM.sum);
  // La escena se reutiliza en cada muestra: guardar antes la pasada normal para fundirla con el resultado.
  FILM.keep??=filmTarget(FILM.w,FILM.h,THREE.HalfFloatType);
  FILM.copy.uniforms.tScene.value=FILM.scene.texture;filmQuad(FILM.copy,FILM.keep);FILM.still=FILM.keep;
  K3.r.setRenderTarget(FILM.total);K3.r.clear();K3.r.setRenderTarget(null)
}
// Se llama en cada fotograma sin cambios. Devuelve true mientras quede algo por afinar.
function settleScene(){
  if(!FILM.on||!FILM.scene||!K3.group||K3.auto||FILM.slow>8)return false;
  const max=filmSamples();
  if(FILM.n>=max&&FILM.shown>=1)return false;
  if(K3.lowRes||sculptQueue.length){FILM.rest=0;return true} // esperar a la resolución completa y a que estén todas las figuras
  if(performance.now()<UI.until){FILM.at=performance.now();return true} // la gráfica, para la barra mientras se mueve
  const now=performance.now(),dt=now-(FILM.at||0);FILM.at=now;
  if(!FILM.n){
    if(!FILM.rest){FILM.rest=now;return true}
    if(now-FILM.rest<130)return true; // no empezar entre dos pulsaciones seguidas
    filmBegin();FILM.batch=1;FILM.fade=null
  }else if(dt<24)FILM.batch=Math.min(6,FILM.batch+1);
  else if(dt>45){
    // Solo cuenta como equipo justo si ni una muestra por fotograma llega a tiempo.
    if(FILM.batch===1&&dt>180&&FILM.n>4)FILM.slow++;
    FILM.batch=Math.max(1,FILM.batch>>1)
  }
  for(let k=0;k<FILM.batch&&FILM.n<max;k++)filmSample(FILM.n++);
  // No enseñar la media hasta que haya bastantes muestras para que no se vea ruido.
  // y repartir el fundido en ocho décimas aunque la gráfica acabe antes: sin salto al parar.
  if(FILM.n<max*.35)return true;
  FILM.fade??=now;
  const t=Math.min((FILM.n/max-.35)/.65+.02,(now-FILM.fade)/800,1);
  FILM.shown=Math.max(FILM.shown,t*t*(3-2*t));filmDevelop();
  return true
}
// Foto fija para el PNG: todas las muestras de golpe, con un tope de tiempo.
function drawStill(){
  shadersReady(true);dropHeld();
  if(!FILM.on){flushSculpts();drawScene();return}
  flushSculpts();
  const {x,y}=K3.r.getDrawingBufferSize(FILM.size),gl=K3.r.getContext(),px=new Uint8Array(4),max=filmSamples()*1.5;
  filmResize(x*y>9e6?0:4);FILM_PASS[0]=0;filmScene();filmGlow();filmBegin();FILM.n=0;
  const t0=performance.now();
  while(FILM.n<max){
    for(let k=0;k<6;k++)filmSample(FILM.n++);
    gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px); // espera a la GPU para medir de verdad
    const each=(performance.now()-t0)/FILM.n;
    if(FILM.n===6&&each>260)break;
    if(FILM.n>=36&&performance.now()-t0>7000)break
  }
  FILM.shown=FILM.n>=36?1:0;filmDevelop();FILM.n=Math.max(1,FILM.n)
}
