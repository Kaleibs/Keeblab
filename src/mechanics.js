// Policarbonato transparente: se ve por sus cantos, por el reflejo del estudio y por la luz que lo atraviesa.
function clearMould(shell){
  shell.customProgramCacheKey=()=>"switch-clear-2";
  shell.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace("#include <output_fragment>",`
      float edge=1.-abs(dot(normal,normalize(vViewPosition)));
      diffuseColor.a=clamp(diffuseColor.a+.55*edge*edge*edge+.8*max(0.,dot(outgoingLight,vec3(.33))-.12),0.,.95);
      #include <output_fragment>`)
  };
}
// Relieve de la marca en la franja trasera: una arista clara y otra en sombra.
function mouldStamp(brand,clear,color){
  const canvas=document.createElement("canvas");
  canvas.width=384;canvas.height=96;
  const c=canvas.getContext("2d"),label=String(brand||"").toUpperCase();
  c.textAlign="center";c.textBaseline="middle";c.font="bold 62px sans-serif";
  c.fillStyle="rgba(255,255,255,.5)";c.fillText(label,194,52,350);
  c.fillStyle=clear?"#59646c":shade(color,-.42);c.fillText(label,191,47,350);
  c.globalAlpha=.75;c.fillStyle=clear?"#aab4bb":shade(color,.03);c.fillText(label,192.5,49.5,350);
  const map=new THREE.CanvasTexture(canvas);map.encoding=THREE.sRGBEncoding;map.anisotropy=4;
  return new THREE.MeshStandardMaterial({map,transparent:true,opacity:.8,depthWrite:false,roughness:.5})
}
// Puntos moldeados del difusor.
function diffuserMap(){
  if(K3.diffuserMap)return K3.diffuserMap;
  const canvas=document.createElement("canvas");canvas.width=512;canvas.height=224;
  const c=canvas.getContext("2d");c.fillStyle="#dcdcdc";c.fillRect(0,0,512,224);
  for(let y=0,row=0;y<230;y+=9.5,row++)for(let x=(row%2)*5.5;x<520;x+=11){
    c.fillStyle="#b9b9b9";c.beginPath();c.arc(x+.8,y+1,4,0,7);c.fill();
    c.fillStyle="#fff";c.beginPath();c.arc(x-.6,y-.8,2.9,0,7);c.fill()
  }
  const map=new THREE.CanvasTexture(canvas);map.encoding=THREE.sRGBEncoding;map.anisotropy=8;
  map.userData.keep=1;return K3.diffuserMap=map
}
function washMap(){
  if(K3.washMap)return K3.washMap;
  const canvas=document.createElement("canvas");canvas.width=128;canvas.height=64;
  const c=canvas.getContext("2d");c.setTransform(1,0,0,.8,0,0);
  const g=c.createRadialGradient(64,74,3,64,74,62);
  g.addColorStop(0,"#fff");g.addColorStop(.3,"#8a8a8a");g.addColorStop(.7,"#262626");g.addColorStop(1,"#000");
  c.fillStyle=g;c.fillRect(0,0,128,80);
  const map=new THREE.CanvasTexture(canvas);map.encoding=THREE.sRGBEncoding;
  map.userData.keep=1;return K3.washMap=map
}
// Acabado del plástico inyectado. El fondo de las bolsas ve menos cielo pero recibe rebotes de su propio
// color, y el LED (bajo la ventana) ilumina de verdad las caras que lo miran.
//  clear: la carcasa conduce la luz por dentro · soft: plástico lechoso que deja pasar parte
function mouldFinish(mat,{cavity=.35,soft=0,glitter=null,clear=false}={}){
  const previous=mat.onBeforeCompile,cache=mat.customProgramCacheKey();
  mat.customProgramCacheKey=()=>cache+"-mould2-"+[cavity,soft,glitter,clear].join();
  mat.onBeforeCompile=(sh,r)=>{
    previous.call(mat,sh,r);
    sh.vertexShader="varying vec3 partPos;\nvarying vec3 partFace;\n"+sh.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n partPos=position;partFace=normal;");
    let code=`
      #ifdef USE_COLOR
        // vColor es el color del LED de esta tecla, no un tinte del plástico.
        vec3 toLed=vec3(0.,.07,-.25)-partPos;
        float ledFar=dot(toLed,toLed),facing=dot(normalize(partFace),normalize(toLed));
        float spot=1./(1.+ledFar*${clear?"105.":"95."});
        ${clear?`float facet=.16+1.5*pow(abs(facing),4.)+.35*smoothstep(.5,1.,1.-abs(facing));
        vec3 piped=vColor*spot*facet*3.6;
        outgoingLight+=piped;diffuseColor.a=clamp(diffuseColor.a+dot(piped,vec3(.4)),0.,.96);`
        :`outgoingLight+=vColor*diffuseColor.rgb*spot*(1.9*max(0.,facing)+${(soft*7).toFixed(2)});`}
      #endif
    `;
    if(soft)code+=`outgoingLight+=diffuseColor.rgb*${(soft*.6).toFixed(3)}*(.35+.65*smoothstep(.0,.31,partPos.y));
      outgoingLight=mix(outgoingLight,vec3(dot(outgoingLight,vec3(.3,.5,.2)))*1.12,${(soft*1.2).toFixed(3)});\n`;
    if(glitter)code+=`
      vec3 cell=partPos*52.,id=floor(cell);
      vec3 rnd=fract(sin(vec3(dot(id,vec3(127.1,311.7,74.7)),dot(id,vec3(269.5,183.3,246.1)),dot(id,vec3(113.5,271.9,124.6))))*43758.5453);
      if(rnd.x<${(glitter[0]*.3).toFixed(3)}&&length(fract(cell)-.5-(rnd-.5)*.5)<.17){
        vec3 fleck=${glitter[1]?"rnd.y<.3?vec3(.5,.06,.05):rnd.y<.6?vec3(.05,.32,.12):vec3(.75,.55,.2)":"vec3(.92,.9,.95)"};
        outgoingLight=mix(outgoingLight,fleck*(.45+.6*rnd.z),.7);diffuseColor.a=max(diffuseColor.a,.8);
      }\n`;
    sh.fragmentShader="varying vec3 partPos;\nvarying vec3 partFace;\n"+sh.fragmentShader
      .replace("#include <color_fragment>","")
      .replace("vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;",`
        float moSky=mix(${cavity.toFixed(2)},1.,smoothstep(.01,.24,partPos.y));
        vec3 moBounce=1./(1.-min(diffuseColor.rgb*.9,vec3(.88))*(1.-moSky));
        if(klPass.x<.5)moBounce*=moSky;
        vec3 totalDiffuse=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*moBounce${clear?"*.2":""};`)
      .replace("vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;",`
        vec3 moMirror=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix);
        float moOpen=mix(.42,1.,moSky)*mix(${clear?".7":".42"},1.,smoothstep(-.3,.4,moMirror.y+partPos.y*.5));
        #ifdef USE_CLEARCOAT
          clearcoatSpecular*=moOpen;
        #endif
        vec3 totalSpecular=(reflectedLight.directSpecular+reflectedLight.indirectSpecular)*moOpen;`)
      .replace("#include <output_fragment>",code+"#include <output_fragment>")
  };
  return mat
}
// La pieza del LED emite el color de su tecla.
function ledFinish(mat,power,spread){
  mat.customProgramCacheKey=()=>"mould-led-"+power+!!spread;
  mat.onBeforeCompile=sh=>{
    sh.fragmentShader=sh.fragmentShader.replace("#include <emissivemap_fragment>",
      `#include <emissivemap_fragment>
      #ifdef USE_COLOR
        totalEmissiveRadiance+=vColor*${power.toFixed(2)}${spread?`*(.3+.7*texture2D(map,vUv).r)*
          (.34+1.15*exp(-dot((vUv-vec2(.5,.08))*vec2(2.1,1.35),(vUv-vec2(.5,.08))*vec2(2.1,1.35))))`:""};
      #endif`)
  };
  return mat
}

// Piezas en unidades de tecla. La placa es y=0, el norte apunta a -z.
// En la vista sin teclas, conservar la carcasa, la placa y las otras piezas.
function replaceMechanisms(mode){
  const switches=mode==="switches",old=switches?K3.swInst:K3.stabG;
  for(const item of old){
    K3.parts.deck.remove(item);
    (K3.trash??=[]).push(item)
  }
  if(switches)K3.swInst=[];else K3.stabG=[];
  mountMechanisms(K3.parts,mode);
  indexMechanisms();
  K3.r.shadowMap.needsUpdate=true;K3.dirty=true
}
function mountMechanisms({keys,sw,deck,cw,cd,pad,padT,zF,a,well,trans,fl},mode="full"){
    const KG=(k,f)=>{const C=K3.geoC||(K3.geoC=new Map());if(!C.has(k)){const g=f();g.userData.keep=1;C.set(k,g)}return C.get(k)}; // geometrías fijas: se crean una vez y se reutilizan en cada reconstrucción
    const ext=(shape,depth,bev)=>new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:1,curveSegments:2}).rotateX(-Math.PI/2);
    const rrShape=(w,d,r)=>{const sh=new THREE.Shape(),x=-w/2,y=-d/2;sh.moveTo(x+r,y);sh.lineTo(x+w-r,y);sh.quadraticCurveTo(x+w,y,x+w,y+r);sh.lineTo(x+w,y+d-r);sh.quadraticCurveTo(x+w,y+d,x+w-r,y+d);sh.lineTo(x+r,y+d);sh.quadraticCurveTo(x,y+d,x,y+d-r);sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y);return sh};
    const crossG=KG("cross",()=>mouldCross());

    const detailed=sw||trans||fl,studio=studioDetail();
    const {box,mag,raw,optical,split:oil}=switchMould(st.sw),brand=st.sw.brand;
    const {hc,clear,tint,base:baseCol}=housingLook(st.sw.housing);
    const plastic=(color,roughness=.43)=>new THREE.MeshStandardMaterial({color,roughness,envMapIntensity:studio?.57:.41});
    const dark=plastic(0x111217,.69),stem=plastic(st.sw.stem,.39);
    const shell=studio&&clear&&detailed?
      new THREE.MeshPhysicalMaterial({color:tint||0xd6dcdb,clearcoat:.9,clearcoatRoughness:.09,roughness:.145}):
      plastic(clear?tint||0xdbe0df:hc,.30);
    // Un plástico teñido absorbe más luz que el transparente limpio.
    if(clear)Object.assign(shell,{transparent:true,opacity:tint?.5:.1,depthWrite:false,envMapIntensity:1.15});
    if(clear&&studio&&detailed)clearMould(shell);
    if(studio&&detailed){
      finishSurface(stem,.17);
      if(!clear)finishSurface(shell,.37);
      const mats=st.sw.mats||SW_MAT.get(brand+" "+st.sw.name)||[];
      const soft={pa12:.085,pc:.07,pe:.06,abs:.05,blend:.04}[mats[0]]||0;
      mouldFinish(stem,{cavity:.4,soft:.03});
      mouldFinish(shell,{cavity:clear?.8:.34,clear,soft:clear?0:soft,glitter:GLITTER_SW.get(brand+" "+st.sw.name)});
    }
    if(!detailed){shell.color.multiplyScalar(.14);shell.envMapIntensity=.1}
    const part=(name,w,d,h,b=.006)=>KG(name,()=>ext(rrShape(w,d,Math.min(w,d)*.13),h,b));
    // Moldes huecos. La guía central permite bajar la cruceta dentro de la carcasa.
    const bezel=(name,w,d,h,iw,id,r=.035)=>KG(name,()=>{
      const shape=rrShape(w,d,r);
      shape.holes.push(rrShape(iw,id,.014));
      return ext(shape,h,.005)
    });
    const plate=st.stab==="plate",costar=st.stab==="costar",top=st.stab==="top",low=st.stab==="low",prod=stabProd();
    const finish=stabFinish();
    const metal=new THREE.MeshStandardMaterial({color:finish.wire,metalness:.93,roughness:.2,envMapIntensity:1.55});
    const housing=plastic(finish.body,.36);
    if(finish.alpha<1&&detailed)Object.assign(housing,{transparent:true,opacity:finish.alpha,depthWrite:false});
    if(studio&&detailed)finishSurface(housing,.29);
    const slide=plastic(finish.slider,.29);
    if(studio&&detailed){mouldFinish(housing,{cavity:.4});mouldFinish(slide,{cavity:.45,soft:.03})}
    const brass=new THREE.MeshStandardMaterial({color:0xd9a94e,metalness:.92,roughness:.27,envMapIntensity:1.4});
    const wedge=top?plastic(0xe0b24a,.36):null;
    const hole=KG("hole",()=>new THREE.PlaneGeometry(.76,.76).rotateX(-Math.PI/2));
    const wirePath=(P,r)=>{const cp=new THREE.CurvePath();let prev=P[0];for(let i=1;i<P.length-1;i++){const a=P[i-1],bb=P[i],c=P[i+1],d1=bb.clone().sub(a),d2=c.clone().sub(bb),rr=Math.min(r,d1.length()/2,d2.length()/2);
        const p0=bb.clone().addScaledVector(d1.normalize(),-rr),p1=bb.clone().addScaledVector(d2.normalize(),rr);cp.add(new THREE.LineCurve3(prev,p0));cp.add(new THREE.QuadraticBezierCurve3(p0,bb,p1));prev=p1}
      cp.add(new THREE.LineCurve3(prev,P[P.length-1]));return cp};
    const pos=[];K3.swIdx={};
    for(const k of keys){if(k.dev)continue;
      let cx=-cw/2+pad+k.x+k.w/2,cz=-cd/2+padT+k.y+k.h/2;if(k.iso){cx=-cw/2+pad+k.x+.875;cz=-cd/2+padT+k.y+1}
      K3.swIdx[k.id]=pos.length;pos.push([cx,(cz-zF)/Math.cos(a),k]);

      if(mode==="switches"||!hasStab(k))continue;
      const off=stabOffset(k),sg=new THREE.Group();
      sg.position.set(cx,-well,(cz-zF)/Math.cos(a));if(k.h>=2)sg.rotation.y=Math.PI/2;else sg.rotation.y=Math.PI; // el alambre queda hacia el usuario
      sg.userData.stab=k.id;deck.add(sg);K3.stabG.push(sg);
      const put=(geo,mat,x,y,z,moving=false)=>{
        const mesh=new THREE.Mesh(geo,mat);mesh.position.set(x,y,z);
        mesh.castShadow=mesh.receiveShadow=sw;
        if(moving)mesh.userData.mv=1;
        sg.add(mesh);return mesh
      };
      for(const q of [-1,1]){
        const x=q*off;
        if(!detailed){
          put(part("stabBase",.31,.55,.18),housing,x,0,0);
          put(part("stabHidden",.145,.145,.32),slide,x,.14,0,true);
          continue
        }
        if(costar){
          // Sin caja ni corredera: el inserto cuelga de la keycap y el alambre queda a la vista.
          put(part("costarCut",.2,.5,.008,.002),dark,x,.003,-.05);
          put(part("costarInsert",.118,.2,.29,.005),slide,x,.12,0,true);
          put(part("costarFoot",.074,.135,.1,.004),slide,x,.035,0,true);
          put(crossG,slide,x,0,0,true);
          // Clip de placa: dos paredes y un gancho por encima del alambre.
          const cx=x-q*.14;
          put(part("costarBase",.2,.17,.034,.004),housing,cx,.012,-.413);
          for(const sign of [-1,1])put(part("costarWall",.15,.03,.1,.003),housing,cx,.034,-.413+sign*.047);
          put(part("costarHook",.15,.075,.022,.003),housing,cx,.112,-.426);
          continue
        }
        // Hueco de la placa, caja con la ranura del alambre y corredera.
        const pcb=!plate&&!low;
        put(part("cutout",.36,.7,.004,.002),dark,x,.002,.012);
        put(KG("stabHousing",mouldStab),housing,x,0,0);
        put(KG("stabSlide",mouldStabSlide),slide,x,0,0,true);
        put(crossG,slide,x,0,0,true);
        if(top){
          // Cuña que entra desde arriba y abre las patillas en el PCB.
          put(part("topDeck",.31,.13,.1,.006),housing,x,.012,.37);
          put(part("topWedge",.135,.07,.075,.006),wedge,x,.09,.37);
          put(part("topSlot",.075,.018,.006,.002),dark,x,.166,.37)
        }else if(st.stab==="screw"){
          put(KG("bossCut",()=>new THREE.CircleGeometry(.115,28).rotateX(-Math.PI/2)),dark,x,.0045,.395);
          put(KG("boss",()=>new THREE.CylinderGeometry(.106,.106,.03,28)),housing,x,.012,.395);
          put(KG("screw",mouldScrew),brass,x,.022,.395).rotation.y=.5*q;
          for(const t of [0,Math.PI/2])put(KG("phillips",()=>new THREE.BoxGeometry(.066,.004,.015)),dark,x,.0875,.395).rotation.y=.5*q+t
        }else if(pcb){
          // Patillas del modelo de clip.
          for(const sign of [-1,1])put(part("clipLock",.05,.075,.085,.005),housing,x+sign*.075,.004,.35)
        }else put(part("tab",.3,.07,.05),housing,x,.012,.345)
      }
      if(!detailed)continue;
      // El travesaño se apoya en los dos clips detrás del switch. Los extremos
      // giran con él alrededor del eje X y quedan dentro de las correderas.
      // En los de PCB el travesaño corre bajo la placa y solo asoman los brazos por la ranura.
      const wp=[[-off,.207,.396],[-off,0,0],[off,0,0],[off,.207,.396]].map(p=>new THREE.Vector3(...p));
      const wire=put(KG("rod"+off,()=>new THREE.TubeGeometry(wirePath(wp,.06),
        Math.round(80+off*40),.021,12,false)),metal,0,plate||low||costar?.068:-.1,-.433);
      sg.userData.rod=wire;
      // Los de perfil bajo son un tercio más cortos.
      if(low)sg.scale.y=.68;
    }
    if(mode==="stabs")return;
    const M4=new THREE.Matrix4(),Qz=new THREE.Quaternion(),Pv=new THREE.Vector3(),S1=new THREE.Vector3(1,1,1),ZA=new THREE.Vector3(0,0,1);
    // cada pieza guarda el centro del switch y su desplazamiento: el montaje y la pulsación mueven el switch entero como una unidad
    const south=southFacing(st)?new THREE.Quaternion(0,1,0,0):null;
    const inst=(geo,mat,parts,shadow,mv)=>{const im=new THREE.InstancedMesh(geo,mat,pos.length*parts.length),items=[];let n=0;
      im.userData.south=south;
      for(const [x,z] of pos)for(const [dx,oy,dz,rz=0] of parts){
        const ox=south?-dx:dx,oz=south?-dz:dz;
        items.push({x,y:-well,z,ox,oy,oz,rz});
        Qz.setFromAxisAngle(ZA,rz);if(south)Qz.premultiply(south);
        Pv.set(x+ox,-well+oy,z+oz);M4.compose(Pv,Qz,S1);im.setMatrixAt(n++,M4)
      }
      im.instanceMatrix.needsUpdate=true;im.castShadow=!!shadow;im.receiveShadow=true;im.userData.items=items;im.userData.np=parts.length;im.userData.mv=mv||0;deck.add(im);K3.swInst.push(im);return im};

    const add=(g,m,y,z=0,mv=0)=>inst(g,m,[[0,y,z]],!m.transparent,mv);
    if(sw&&mode==="full"){add(hole,dark,.003);K3.swInst.pop()}
    if(!detailed){
      shell.roughness=.85; // casi tapado por la tecla: sin esto, una esquina del chaflán destella en blanco
      add(part("covered",.714,.714,.252),shell,0);
      add(part("post",.22,.215,.2),stem,.25,0,1);
      const clears=pos.map(p=>!!keyOverride(p[2])?.jel);
      if(clears.includes(true)){
        // Bajo una tecla transparente se ve el switch: tapa moldeada solo en esas posiciones.
        const body=plastic(clear?tint||0x626a6e:hc,.26);if(studio)finishSurface(body,.3);
        for(const [geo,mat] of [[KG(box?"boxCover":"roof",()=>mouldTop(box)),body],[KG("flange",mouldFlange),body]]){
          const im=add(geo,mat,0),none=new THREE.Matrix4().makeScale(0,0,0);
          clears.forEach((c,i)=>{if(!c)im.setMatrixAt(i,none)})
        }
      }
      return
    }
    const base=plastic(baseCol||(box?0xe8e5de:clear?tint?shade(tint,-.25):mag?0xb9c2c4:0x6b7072:shade(hc,-.28)),.38);
    if(studio){finishSurface(base,.29);if(detailed)mouldFinish(base,{cavity:.4})}
    const floor=plastic(shade(baseCol||(clear?"#5b6770":hc),-.45),.6);
    add(part("foot",.7,.7,.012),floor,.003);
    add(KG("flange",mouldFlange),clear&&!baseCol&&!mag&&!box?shell:base,0);
    // Tapa moldeada: marco, cuerpo, paneles laterales y ventana del LED.
    const roof=KG(box?"boxCover":"roof",()=>mouldTop(box));
    if(clear&&studio){
      // Una pieza transparente es un solo cuerpo: primero su cara interior y luego solo la superficie más cercana.
      const inside=shell.clone();
      Object.assign(inside,{side:THREE.BackSide,opacity:shell.opacity*.6,envMapIntensity:.5,customProgramCacheKey:shell.customProgramCacheKey,onBeforeCompile:shell.onBeforeCompile});
      add(roof,inside,0).renderOrder=0;
      const depth=add(roof,new THREE.MeshBasicMaterial({colorWrite:false,transparent:true}),0);
      depth.renderOrder=1;depth.castShadow=false;
    }
    add(roof,shell,0).renderOrder=2;
    const name=brand+" "+st.sw.name,diffused=DIFFUSER_SW.has(name),glow=st.rgb;
    const stamp=KG("stamp",()=>new THREE.PlaneGeometry(.29,.0725).rotateX(-Math.PI/2));
    add(stamp,mouldStamp(brand,clear,hc),.3128,.243).renderOrder=3;
    if(!diffused)add(KG("windowShelf",mouldWindow),shell,0);
    const lens=ledFinish(plastic(glow?0xffffff:diffused?shade(clear?tint||"#dde1df":hc,.3):0xd9d6c6,.3),diffused?.62:1.5,diffused);
    const LEDs=add(KG(diffused?"diffuser":"lens",()=>{
      if(diffused)return mouldDiffuser().translate(0,-.2,.25);
      const m=mouldMesh();m.block(-1.3,1.3,-.4,.4,-.8,.8,.12,.2);return m.geo()
    }),lens,diffused?.2:.045,diffused?-.25:-.247);
    if(diffused){lens.map=diffuserMap();if(!glow&&studio)mouldFinish(lens,{cavity:1,soft:.05})}
    if(glow)pos.forEach(([,,k],i)=>{
      const tint=new THREE.Color(rgbAt((k.x+k.w/2)/KB_WH[0],(k.y+k.h/2)/KB_WH[1]));
      LEDs.setColorAt(i,tint.lerp(new THREE.Color(0xffffff),.045))
    });
    if(glow&&!diffused){
      // Luz que el LED deja en la pared retrasada de la ventana.
      const wash=add(KG("wash",()=>new THREE.PlaneGeometry(.43,.225).rotateY(Math.PI)),
        new THREE.MeshBasicMaterial({map:washMap(),transparent:true,opacity:clear?.5:.62,blending:THREE.AdditiveBlending,depthWrite:false}),.2,-.2195);
      wash.castShadow=false;wash.renderOrder=4;
      wash.instanceColor=LEDs.instanceColor
    }
    if(oil)add(part("splitLens",.032,.1,.02,.002),shell,.1,-.26);
    if(clear&&studio){
      inst(part("lowerWall",.034,.336,.116,.005),base,[[-.183,.055,0],[.183,.055,0]]);
      add(KG("springGuide",()=>new THREE.CylinderGeometry(.062,.069,.113,16)),base,.107);
      const spring=KG("spring",()=>{
        const pts=[];
        for(let i=0;i<=96;i++){
          const t=i/96,a=t*16*Math.PI;
          const y=t<.125?.16*t:t>.875?.25-(1-t)*.16:.02+(t-.125)*.28;
          pts.push(new THREE.Vector3(.096*Math.cos(a),y,.096*Math.sin(a)))
        }
        return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),96,.009,5,false)
      });
      add(spring,new THREE.MeshStandardMaterial({color:0xcac1ab,metalness:.95,roughness:.19,envMapIntensity:1.32}),.055,0,2);
      add(KG("springSeat",()=>new THREE.TorusGeometry(.098,.014,7,24).rotateX(Math.PI/2)),base,.066);
      if(mag){
        add(KG("magnet",()=>new THREE.CylinderGeometry(.051,.051,.097,16)),plastic(0x6c7077,.24),.172,0,1).name="he-magnet"
      }else if(box&&st.sw.type==="C"){
        add(KG("clickBar",()=>new THREE.CylinderGeometry(.01,.01,.46,8).rotateZ(Math.PI/2)),metal,.16,-.18)
      }
      if(st.plat==="mx"&&!/optical/i.test(st.sw.name)){
        const copper=new THREE.MeshStandardMaterial({color:0xd79c50,roughness:.29,metalness:.83});
        inst(part("contact",.041,.019,.146,.003),copper,[[-.085,.062,.214],[.085,.062,.214]]);
        add(part("leaf",.201,.018,.036,.002),copper,.188,.207);
        add(KG("springLeaf",()=>new THREE.BoxGeometry(.143,.126,.009).rotateX(-.37)),copper,.138,.17);
        inst(KG("pad",()=>new THREE.SphereGeometry(.017,8,6)),metal,
          [[-.051,.143,.179],[.051,.143,.179]])
      }
    }
    if(optical){
      // Optical shutters travel with the stem, without the MX contact leaf.
      add(part("opticalGate",.165,.028,.132,.002),dark,.118,.074,1).name="optical-gate";
      inst(part("opticalRail",.022,.069,.128,.002),base,[[-.104,.083,.073],[.104,.083,.073]])
    }
    add(KG(box?"boxStem":"stem",()=>mouldStem(box)),stem,0,0,1);
    add(crossG,stem,0,0,1);
    const guard=raw?"raw":box?"box":/Pumpkin/.test(name)?"hp":"";
    if(guard)add(KG("guard"+guard,()=>mouldGuard(guard)),stem,0,0,1);
    if(glow&&studio)for(const m of K3.swInst)if(/-mould2-/.test(m.material.customProgramCacheKey?.()||"")){
      // Cada pieza conoce el color de su LED.
      const n=m.userData.np;
      if(m.count===LEDs.count)m.instanceColor=LEDs.instanceColor;
      else for(let i=0,c=new THREE.Color();i<LEDs.count;i++){LEDs.getColorAt(i,c);for(let q=0;q<n;q++)m.setColorAt(i*n+q,c)}
    }
    if(clear&&studio)inst(part("sliderLeg",.042,.033,.11,.004),stem,[[-.06,.1,.126],[.06,.1,.126]],false,1)
}

// Las piezas de cada switch comparten un índice. Sólo las superficies exteriores
// intervienen en el clic, sin probar cada espira ni los adornos de la carcasa.
function indexMechanisms(){
  const keys=K3.keyMap=new Map(),targets=K3.hitTargets=[];
  K3.switchIds=[];
  for(const [id,j] of Object.entries(K3.swIdx)){
    K3.switchIds[j]=id;keys.set(id,{j,L:[],mv:[]})
  }
  K3.group.traverse(o=>{
    const k=keys.get(o.userData.kid);
    if(k){o.userData.y0=o.position.y;k.L.push(o);targets.push(o)}
  });
  for(const g of K3.stabG){
    const k=keys.get(g.userData.stab);
    k.rod=g.userData.rod;k.mv=g.children.filter(o=>o.userData.mv);
    for(const o of k.mv)o.userData.y0=o.position.y
  }
  if(st.view==="switches"){
    const surfaces=new Set(["roof","boxCover","stem","boxStem","cross","flange","foot"].map(n=>K3.geoC.get(n)));
    targets.push(...K3.stabG,...K3.swInst.filter(m=>surfaces.has(m.geometry)))
  }
}
function mechanismHit(ray){
  if(K3.asm||K3.pending)return;
  let result,dist=Infinity;
  for(const [side,board] of (K3.cmp?K3.pair||[]:[K3]).entries()){
    if(board.worldBox&&!ray.ray.intersectsBox(board.worldBox))continue;
    const hit=ray.intersectObjects(board.hitTargets,true)[0];
    if(!hit||hit.distance>=dist)continue;
    let o=hit.object,id;
    if(hit.instanceId!=null)id=board.switchIds[Math.floor(hit.instanceId/o.userData.np)];
    else{
      while(o&&!o.userData.kid&&!o.userData.stab)o=o.parent;
      id=o&&(o.userData.kid||o.userData.stab)
    }
    if(id){result={id,side};dist=hit.distance}
  }
  return result
}

function inspectMechanism(){
  if(!K3.group||K3.cmp||st.view!=="switches"||!K3.ok)return;
  finishAssembly();
  const pair=K3.stabG.find(g=>g.userData.stab==="bksp")||K3.stabG[0];
  if(!pair)return;
  if(K3.auto)$("#autoRot").click();
  K3.autoFrame=false;
  const t=pair.getWorldPosition(new THREE.Vector3());
  t.y+=.21;
  const off=new THREE.Vector3(-1.22,3.54,3.1).multiplyScalar(Math.max(1,1.08/K3.cam.aspect));
  K3.anim={t:0,s:performance.now(),p0:K3.cam.position.clone(),p1:t.clone().add(off),t0:K3.ctl.target.clone(),t1:t,dur:680};
  K3.dirty=true;
  $("#hint3d").style.opacity="0";
}
