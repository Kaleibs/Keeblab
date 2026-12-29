// Secciones concéntricas de una tapa de inyección hueca. Hay paredes interior y
// exterior, hombros escalonados, reborde de cierre y pozo para el vástago.
function switchCover(box){
  const pos=[],uv=[],segments=4;
  function contour(w,d,r,h){
    const pts=[];
    for(let i=0;i<4;i++){
      const cx=(i===0||i===3?1:-1)*(w/2-r),cz=(i<2?1:-1)*(d/2-r);
      for(let j=0;j<=segments;j++){
        const angle=(i+j/segments)*Math.PI/2;
        pts.push([cx+r*Math.cos(angle),h,cz+r*Math.sin(angle)])
      }
    }
    return pts
  }
  const neck=box?.316:.298;
  const rings=[
    [.712,.702,.041,0],[.733,.723,.049,.008],[.733,.723,.049,.03],
    [.721,.71,.043,.037],[.681,.666,.045,.04],[.58,.569,.043,.147],
    [.564,.554,.044,.154],[.545,.535,.044,.157],
    [neck+.044,.331,.033,.157],[neck+.031,.319,.026,.167],
    [neck,.285,.019,.167],[neck-.012,.274,.016,.158],
    [neck-.012,.274,.016,.093],[neck+.024,.313,.021,.093],
    [neck+.024,.313,.021,.133],[.52,.508,.037,.133],
    [.643,.634,.039,.018],[.643,.634,.039,0]
  ].map(p=>contour(...p));
  for(let i=0;i<rings.length;i++){
    const a=rings[i],b=rings[(i+1)%rings.length];
    for(let j=0;j<a.length;j++){
      const k=(j+1)%a.length;
      for(const p of [a[j],b[j],a[k],b[j],b[k],a[k]]){
        pos.push(...p);uv.push(p[0]+.5,p[2]+.5)
      }
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  g.computeVertexNormals();return g
}

// Mejora los reflejos en los cantos del policarbonato sin un segundo pase de refracción.
function clearMould(shell){
  shell.customProgramCacheKey=()=>"switch-fresnel-1";
  shell.onBeforeCompile=shader=>{
    shader.fragmentShader=shader.fragmentShader.replace("#include <output_fragment>",`
      float edge = 1.0-abs(dot(normal,normalize(vViewPosition)));
      diffuseColor.a = clamp(diffuseColor.a + 0.53*edge*edge + 0.085*length(outgoingLight),0.0,0.93);
      #include <output_fragment>`)
  };
}
function mouldStamp(brand,clear,color){
  const canvas=document.createElement("canvas");
  canvas.width=384;canvas.height=72;
  const c=canvas.getContext("2d");
  c.textAlign="center";c.textBaseline="middle";
  c.font="bold 51px sans-serif";
  const label=String(brand||"").toUpperCase();
  c.fillStyle="rgba(255,255,255,.62)";c.fillText(label,192,40,362);
  c.fillStyle=clear?"#536069":shade(color,-.54);c.fillText(label,192,35,362);
  const map=new THREE.CanvasTexture(canvas);map.encoding=THREE.sRGBEncoding;map.anisotropy=4;
  return new THREE.MeshStandardMaterial({map,transparent:true,opacity:.85,depthWrite:false,roughness:.48})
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
    const crossG=KG("cross",()=>{const a=.105,t1=.0307,t2=.0344,sh=new THREE.Shape();[[-a,-t1],[-t2,-t1],[-t2,-a],[t2,-a],[t2,-t1],[a,-t1],[a,t1],[t2,t1],[t2,a],[-t2,a],[-t2,t1],[-a,t1]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));return ext(sh,.115,.006)});

    const detailed=sw||trans||fl,studio=studioDetail();
    const {box,mag,raw,optical,split:oil}=switchMould(st.sw),brand=st.sw.brand;
    const {hc,clear,tint,base:baseCol}=housingLook(st.sw.housing);
    const plastic=(color,roughness=.43)=>new THREE.MeshStandardMaterial({color,roughness,envMapIntensity:studio?.57:.41});
    const dark=plastic(0x111217,.69),seat=plastic(0x26272e),stem=plastic(st.sw.stem,.39);
    const shell=studio&&clear&&detailed?
      new THREE.MeshPhysicalMaterial({color:tint||0xc2d7e5,clearcoat:.9,clearcoatRoughness:.09,roughness:.145}):
      plastic(clear?tint||0xd4e3ef:hc,.30);
    // Un plástico teñido absorbe más luz que el transparente limpio.
    if(clear)Object.assign(shell,{transparent:true,opacity:tint?.46:.17,depthWrite:false,envMapIntensity:.97});
    if(clear&&studio&&detailed)clearMould(shell);
    if(studio&&detailed){
      finishSurface(stem,.17);
      if(!clear)finishSurface(shell,.37);
      // La cavidad oscurece el pie de la cruceta y la junta de las dos mitades.
      for(const m of [stem,shell]){
        const previous=m.onBeforeCompile,cache=m.customProgramCacheKey(),isStem=m===stem;
        m.customProgramCacheKey=()=>cache+"-cavity-"+isStem;
        m.onBeforeCompile=(sh,r)=>{
          previous.call(m,sh,r);
          sh.vertexShader="varying float partHeight;\n"+sh.vertexShader.replace(
            "#include <begin_vertex>","#include <begin_vertex>\n partHeight=position.y;");
          sh.fragmentShader="varying float partHeight;\n"+sh.fragmentShader.replace(
            "#include <output_fragment>","outgoingLight*=mix("+(isStem?".64":".76")+",1.,smoothstep(.0,.115,partHeight));\n#include <output_fragment>");
        }
      }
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
    const housing=plastic(finish.body,.36),lining=plastic(0x171820,.47);
    if(finish.alpha<1&&detailed)Object.assign(housing,{transparent:true,opacity:finish.alpha,depthWrite:false});
    if(studio&&detailed)finishSurface(housing,.29);
    const slide=plastic(finish.slider,.29);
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
      sg.position.set(cx,-well,(cz-zF)/Math.cos(a));if(k.h>=2)sg.rotation.y=Math.PI/2;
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
          put(crossG,slide,x,.41,0,true);
          // Clip de placa: dos paredes y un gancho por encima del alambre.
          const cx=x-q*.14;
          put(part("costarBase",.2,.17,.034,.004),housing,cx,.012,-.413);
          for(const sign of [-1,1])put(part("costarWall",.15,.03,.1,.003),housing,cx,.034,-.413+sign*.047);
          put(part("costarHook",.15,.075,.022,.003),housing,cx,.112,-.426);
          continue
        }
        // Caja, pestañas de anclaje y corredera. La altura de las tres cruces coincide.
        put(part("cutout",.388,.8,.008,.002),dark,x,.003,-.04);
        put(bezel("socket",.325,.57,.175,.21,.23),housing,x,.012,0);
        put(bezel("lip",.31,.343,.066,.19,.207),housing,x,.183,0);
        put(part("slider",.164,.18,.365),slide,x,.043,0,true);
        put(crossG,slide,x,.41,0,true);
        for(const sign of [-1,1]){
          put(part("rib",.027,.255,.152,.003),housing,x+sign*.16,.024,-.017);
          put(part("latch",.047,.18,.122,.003),housing,x+sign*.109,.014,-.33);
        }
        if(studio){
          // Casquillo con ranura de entrada y eje transversal del alambre.
          const pin=x-q*.037;
          put(KG("bearing",()=>new THREE.TorusGeometry(.04,.017,7,18,Math.PI*1.72)
            .rotateZ(-Math.PI*.36).rotateY(Math.PI/2)),housing,pin,.068,-.413);
          put(part("saddle",.144,.103,.071),housing,pin,.021,-.344);
          put(bezel("collar",.226,.236,.02,.183,.195,.02),lining,x,.246,0);
          for(const sign of [-1,1]){
            put(part("slideRib",.017,.055,.189,.002),slide,x+sign*.083,.197,0,true);
            put(part("webStab",.029,.13,.051,.003),housing,x+sign*.122,.19,.175)
          }
        }
        if(plate||low)put(part("tab",.353,.087,.059),housing,x,.019,.287);
        else if(top){
          // Cuña que entra desde arriba y abre las patillas en el PCB.
          put(part("topDeck",.245,.135,.03,.004),housing,x,.166,.262);
          put(part("topWedge",.112,.066,.062,.005),wedge,x,.19,.262);
          put(part("topSlot",.062,.016,.006,.002),dark,x,.257,.262);
        }
        else if(st.stab==="screw"){
          if(studio)put(KG("washer",()=>new THREE.CylinderGeometry(.068,.072,.012,24)),lining,x,.197,.229);
          put(KG("insert",()=>new THREE.CylinderGeometry(.047,.054,.014,24)),metal,x,.209,.229);
          put(KG("bore",()=>new THREE.CylinderGeometry(.024,.024,.004,6)),dark,x,.217,.229).rotation.y=.4*q;
        }else put(part("clipLock",.13,.052,.11),housing,x,.015,.29);
      }
      if(!detailed)continue;
      // El travesaño se apoya en los dos clips detrás del switch. Los extremos
      // giran con él alrededor del eje X y quedan dentro de las correderas.
      const T=off-.02,L=off+.103;
      const wp=[[-T,.207,.396],[-L,.207,.396],[-L,0,0],[L,0,0],[L,.207,.396],[T,.207,.396]]
        .map(p=>new THREE.Vector3(...p));
      const wire=put(KG("rod"+off,()=>new THREE.TubeGeometry(wirePath(wp,.052),
        Math.round(100+off*45),.019,12,false)),metal,0,.068,-.413);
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
      return
    }
    const base=plastic(baseCol||(box?0xe8e5de:clear?tint?shade(tint,-.25):mag?0xb5c6ce:0x616d77:shade(hc,-.28)),.38);
    if(studio)finishSurface(base,.29);
    add(part("foot",.733,.733,.049),base,.012);
    add(bezel("lower",.73,.73,.079,.593,.59),baseCol||box||mag?base:shell,.063);
    add(bezel("joint",.749,.741,.017,.592,.582),base,.138);
    // Cubierta troncopiramidal con chaflanes y abertura real para el stem.
    const roof=studio?KG(box?"boxCover":"roof",()=>switchCover(box)):
      bezel("simpleCover",.692,.684,.154,.296,.285,.054);
    add(roof,shell,.157);
    const rim=plastic(clear?tint||0xb4bfca:shade(hc,.045),.28);
    if(studio){
      const mould=clear?shell:rim;
      // Una guía independiente a cada lado, con una ranura visible entre ellas.
      const guides=[[-.184,.312,0],[.184,.312,0]];
      inst(part("slideGuide",.028,.24,.018,.003),mould,guides,true);
      inst(part("railLine",.012,.202,.003,.001),clear?plastic(0x75818c,.21):base,
        [[-.208,.315,0],[.208,.315,0]]);
      const stamp=KG("stamp",()=>new THREE.PlaneGeometry(.315,.065).rotateX(-Math.PI/2));
      const mark=add(stamp,mouldStamp(brand,clear,hc),.318,.211);
      mark.renderOrder=3;
      inst(part("seal",.047,.048,.009,.003),mould,
        [-1,1].flatMap(q=>[[.232*q,.313,-.208],[.232*q,.313,.208]]));
    }else add(bezel("guide",.348,.327,.019,.282,.267,.019),rim,.309);
    inst(part("catch",.069,.137,.139,.004),base,[[-.344,.054,0,-.17],[.344,.054,0,.17]],true);
    inst(part("snap",.052,.096,.029,.003),rim,[[-.377,.119,0],[.377,.119,0]]);
    // Lente de LED, nervios del molde y contacto elástico de los MX.
    const glow=st.rgb&&!oil;
    add(part("window",.247,.075,.006,.003),clear?rim:dark,.314,-.216);
    const lens=plastic(glow?0xffffff:clear?0xc1c5ce:0x31343c,.14);
    const LEDs=add(part("lens",.191,.046,.006,.005),lens,.323,-.216);
    if(glow)pos.forEach(([,,k],i)=>{
      const tint=new THREE.Color(rgbAt((k.x+k.w/2)/KB_WH[0],(k.y+k.h/2)/KB_WH[1]));
      LEDs.setColorAt(i,tint.lerp(new THREE.Color(0xffffff),.045).multiplyScalar(1.7))
    });
    if(oil)add(part("splitLens",.032,.062,.015,.002),shell,.321,-.216);
    if(studio){
      // Clips de retención sobre los dos laterales del molde y pasadores de guía.
      const lug=part("lug",.045,.082,.103,.003);
      inst(lug,rim,[[-.33,.137,-.163,-.29],[.33,.137,-.163,.29],
        [-.33,.137,.163,-.29],[.33,.137,.163,.29]],true);
      inst(part("lock",.034,.093,.027,.003),base,[-1,1].flatMap(q=>
        [[.36*q,.145,-.163],[.36*q,.145,.163]]));
      inst(KG("mouldPin",()=>new THREE.CylinderGeometry(.013,.015,.003,14)),base,
        [[-.233,.324,.21],[.233,.324,.21]]);
      inst(part("fin",.012,.11,.016,.002),clear?shell:rim,[-1,1].flatMap(q=>
        [[q*.233,.314,-.057],[q*.254,.314,-.057]]));
      const bar=KG("slotBar",()=>new THREE.BoxGeometry(.27,.044,.022).rotateX(-.68));
      add(bar,base,.26,.301);
      inst(part("slotEdge",.033,.056,.084,.004),clear?shell:rim,[[-.137,.212,.301],[.137,.212,.301]]);
      inst(part("mouldRib",.021,.067,.117,.003),clear?shell:rim,
        [-1,1].flatMap(q=>[[q*.239,.163,.261],[q*.239,.163,-.261]]))
    }
    if(studio&&raw){
      inst(part("rawLip",.069,.115,.016,.005),rim,[[0,.312,-.245],[0,.312,.245]]);
    }
    if(clear&&studio){
      inst(part("lowerWall",.034,.336,.116,.005),base,[[-.183,.055,0],[.183,.055,0]]);
      add(KG("springGuide",()=>new THREE.CylinderGeometry(.062,.069,.113,16)),base,.107);
      inst(KG("pillar",()=>new THREE.CylinderGeometry(.021,.032,.18,12)),shell,
        [-1,1].flatMap(q=>[[.232*q,.15,-.219],[.232*q,.15,.219]]));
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
    add(part("stem",.229,.224,.17,.009),stem,.231,0,1);
    add(crossG,stem,.41,0,1);
    if(studio){
      if(box||raw)add(bezel("dustGuard",.264,.252,.093,.224,.219,.05),stem,.409,0,1);
      inst(part("rail",.024,.12,.117,.002),stem,[[-.125,.27,0],[.125,.27,0]],false,1);
      const slot=plastic(shade(st.sw.stem,-.38));
      if(!box&&!raw){
        inst(part("stemRecess",.047,.042,.002,.001),slot,
          [-1,1].flatMap(q=>[[q*.074,.411,-.073],[q*.074,.411,.073]]),false,1);
        inst(part("stemEar",.019,.172,.028,.002),stem,[[-.107,.388,0],[.107,.388,0]],false,1)
      }
      if(clear)inst(part("sliderLeg",.042,.033,.087,.004),stem,[[-.06,.185,.126],[.06,.185,.126]],false,1)
    }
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
    const surfaces=new Set(["roof","simpleCover","boxCover","lower","stem","cross","guide","foot"].map(n=>K3.geoC.get(n)));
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
