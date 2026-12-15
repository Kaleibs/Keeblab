// Piezas en unidades de tecla. La placa es y=0, el norte apunta a -z.
function hasStab(k){return !k.dev&&(k.w>=2||k.h>=2)}
function stabOffset(k){return k.w>=7?3:k.w>=6?2.625:.625}
function mountMechanisms({keys,sw,deck,cw,cd,pad,padT,zF,a,well,trans,fl}){
    const KG=(k,f)=>{const C=K3.geoC||(K3.geoC=new Map());if(!C.has(k)){const g=f();g.userData.keep=1;C.set(k,g)}return C.get(k)}; // geometrías fijas: se crean una vez y se reutilizan en cada reconstrucción
    const ext=(shape,depth,bev)=>new THREE.ExtrudeGeometry(shape,{depth,bevelEnabled:true,bevelThickness:bev,bevelSize:bev,bevelSegments:1,curveSegments:2}).rotateX(-Math.PI/2);
    const rrShape=(w,d,r)=>{const sh=new THREE.Shape(),x=-w/2,y=-d/2;sh.moveTo(x+r,y);sh.lineTo(x+w-r,y);sh.quadraticCurveTo(x+w,y,x+w,y+r);sh.lineTo(x+w,y+d-r);sh.quadraticCurveTo(x+w,y+d,x+w-r,y+d);sh.lineTo(x+r,y+d);sh.quadraticCurveTo(x,y+d,x,y+d-r);sh.lineTo(x,y+r);sh.quadraticCurveTo(x,y,x+r,y);return sh};
    const crossG=KG("cross",()=>{const a=.105,t1=.0307,t2=.0344,sh=new THREE.Shape();[[-a,-t1],[-t2,-t1],[-t2,-a],[t2,-a],[t2,-t1],[a,-t1],[a,t1],[t2,t1],[t2,a],[-t2,a],[-t2,t1],[-a,t1]].forEach(([x,y],i)=>i?sh.lineTo(x,y):sh.moveTo(x,y));return ext(sh,.115,.006)});

    const detailed=sw||trans||fl,studio=studioDetail();
    const hc=HOUSING[st.sw.housing]||"#1d1d1f",clear=hc==="clear";
    const plastic=(color,roughness=.43)=>new THREE.MeshStandardMaterial({color,roughness,envMapIntensity:.46});
    const dark=plastic(0x111217,.69),seat=plastic(0x26272e),stem=plastic(st.sw.stem,.32);
    const shell=studio&&clear&&detailed?
      new THREE.MeshPhysicalMaterial({color:0xc2d7e5,clearcoat:.74,clearcoatRoughness:.14,roughness:.19}):
      plastic(clear?0xd4e3ef:hc,.30);
    if(clear)Object.assign(shell,{transparent:true,opacity:.33,depthWrite:false,envMapIntensity:1.12});
    if(!detailed){shell.color.multiplyScalar(.14);shell.envMapIntensity=.1}
    const part=(name,w,d,h,b=.006)=>KG(name,()=>ext(rrShape(w,d,Math.min(w,d)*.13),h,b));
    // Moldes huecos. La guía central permite bajar la cruceta dentro de la carcasa.
    const bezel=(name,w,d,h,iw,id,r=.035)=>KG(name,()=>{
      const shape=rrShape(w,d,r);
      shape.holes.push(rrShape(iw,id,.014));
      return ext(shape,h,.005)
    });
    const plate=st.stab==="plate",prod=stabProd();
    const gold=/gold|oro/i.test((prod?.n||"")+" "+(prod?.note||""));
    const metal=new THREE.MeshStandardMaterial({color:gold?0xeabc63:0xd9dce1,metalness:.93,roughness:.2,envMapIntensity:1.55});
    const housing=plastic(plate?0x3e4148:0x2d2e35,.36),lining=plastic(0x171820,.47);
    if(studio&&detailed){
      finishSurface(housing,.29);finishSurface(stem,.17);
      if(!clear)finishSurface(shell,.37)
    }
    const slide=plastic(prod?.id==="gateron_ink"?0x61545f:0xe9e5d8,.29);
    const hole=KG("hole",()=>new THREE.PlaneGeometry(.76,.76).rotateX(-Math.PI/2));
    const wirePath=(P,r)=>{const cp=new THREE.CurvePath();let prev=P[0];for(let i=1;i<P.length-1;i++){const a=P[i-1],bb=P[i],c=P[i+1],d1=bb.clone().sub(a),d2=c.clone().sub(bb),rr=Math.min(r,d1.length()/2,d2.length()/2);
        const p0=bb.clone().addScaledVector(d1.normalize(),-rr),p1=bb.clone().addScaledVector(d2.normalize(),rr);cp.add(new THREE.LineCurve3(prev,p0));cp.add(new THREE.QuadraticBezierCurve3(p0,bb,p1));prev=p1}
      cp.add(new THREE.LineCurve3(prev,P[P.length-1]));return cp};
    const pos=[];K3.swIdx={};
    for(const k of keys){if(k.dev)continue;
      let cx=-cw/2+pad+k.x+k.w/2,cz=-cd/2+padT+k.y+k.h/2;if(k.iso){cx=-cw/2+pad+k.x+.875;cz=-cd/2+padT+k.y+1}
      K3.swIdx[k.id]=pos.length;pos.push([cx,(cz-zF)/Math.cos(a),k]);

      if(!hasStab(k))continue;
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
        if(plate)put(part("tab",.353,.087,.059),housing,x,.019,.287);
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
    }
    const M4=new THREE.Matrix4(),Qz=new THREE.Quaternion(),Pv=new THREE.Vector3(),S1=new THREE.Vector3(1,1,1),ZA=new THREE.Vector3(0,0,1);
    // cada pieza guarda el centro del switch y su desplazamiento: el montaje y la pulsación mueven el switch entero como una unidad
    const inst=(geo,mat,parts,shadow,mv)=>{const im=new THREE.InstancedMesh(geo,mat,pos.length*parts.length),items=[];let n=0;
      for(const [x,z] of pos)for(const [ox,oy,oz,rz] of parts){items.push({x,y:-well,z,ox,oy,oz,rz:rz||0});Qz.setFromAxisAngle(ZA,rz||0);Pv.set(x+ox,-well+oy,z+oz);M4.compose(Pv,Qz,S1);im.setMatrixAt(n++,M4)}
      im.instanceMatrix.needsUpdate=true;im.castShadow=!!shadow;im.receiveShadow=true;im.userData.items=items;im.userData.np=parts.length;im.userData.mv=mv||0;deck.add(im);K3.swInst.push(im);return im};

    const add=(g,m,y,z=0,mv=0)=>inst(g,m,[[0,y,z]],!m.transparent,mv);
    if(sw){add(hole,dark,.003);K3.swInst.pop()}
    if(!detailed){
      add(part("covered",.714,.714,.252),shell,0);
      add(part("post",.22,.215,.2),stem,.25,0,1);
      return
    }
    const base=plastic(clear?0x4c5562:shade(hc,-.28));
    add(part("foot",.733,.733,.049),base,.012);
    add(bezel("lower",.73,.73,.079,.593,.59),shell,.063);
    add(bezel("joint",.749,.741,.017,.592,.582),base,.138);
    // Cubierta troncopiramidal con chaflanes y abertura real para el stem.
    const roof=KG("roof",()=>{
      const g=bezel("mould",.724,.711,.155,.296,.285,.059).clone();
      const p=g.attributes.position;
      for(let i=0;i<p.count;i++){
        const x=p.getX(i),z=p.getZ(i);
        if(Math.max(Math.abs(x),Math.abs(z))<.22)continue;
        const t=Math.max(0,Math.min(1,p.getY(i)/.155));
        p.setXYZ(i,x*(1-.185*t),p.getY(i),z*(1-.18*t));
      }
      g.computeVertexNormals();return g
    });
    add(roof,shell,.157);
    const rim=plastic(clear?0xb7c7d2:shade(hc,.055),.29);
    add(bezel("guide",.348,.327,.019,.282,.267,.019),rim,.309);
    inst(part("catch",.069,.137,.139,.004),base,[[-.344,.054,0,-.17],[.344,.054,0,.17]],true);
    inst(part("snap",.052,.096,.029,.003),rim,[[-.377,.119,0],[.377,.119,0]]);
    // Lente de LED, nervios del molde y contacto elástico de los MX.
    add(part("window",.247,.097,.012,.003),seat,.309,-.228);
    const lens=st.rgb?new THREE.MeshBasicMaterial({toneMapped:false}):plastic(0xc1c5ce,.21);
    const LEDs=add(part("lens",.189,.068,.018,.004),lens,.323,-.228);
    if(st.rgb)pos.forEach(([x,z,k],i)=>{
      const tint=new THREE.Color(rgbAt((k.x+k.w/2)/KB_WH[0],(k.y+k.h/2)/KB_WH[1]));
      LEDs.setColorAt(i,tint.lerp(new THREE.Color(0xffffff),.14))
    });
    inst(part("web",.072,.048,.021,.003),rim,[[-.224,.308,.21],[.224,.308,.21],[-.224,.308,-.21],[.224,.308,-.21]]);
    if(studio){
      // Clips de retención sobre los dos laterales del molde y pasadores de guía.
      const lug=part("lug",.045,.082,.103,.003);
      inst(lug,rim,[[-.33,.137,-.163,-.29],[.33,.137,-.163,.29],
        [-.33,.137,.163,-.29],[.33,.137,.163,.29]],true);
      inst(part("lock",.034,.093,.027,.003),base,[-1,1].flatMap(q=>
        [[.36*q,.145,-.163],[.36*q,.145,.163]]));
      inst(KG("mouldPin",()=>new THREE.CylinderGeometry(.022,.024,.009,14)),base,
        [[-.211,.313,.083],[.211,.313,.083]]);
      inst(part("fin",.012,.094,.015,.002),rim,[-1,1].flatMap(q=>
        [[q*.225,.31,-.069],[q*.252,.31,-.069]]));
      add(part("catchFace",.178,.054,.013,.003),base,.309,.223);
      add(part("latchSlot",.117,.02,.005,.002),seat,.322,.223)
    }
    if(clear&&studio){
      inst(KG("pillar",()=>new THREE.CylinderGeometry(.03,.04,.18,12)),rim,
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
      add(spring,new THREE.MeshStandardMaterial({color:0xc2bbb2,metalness:.89,roughness:.28}),.055,0,2);
      if(st.plat==="mx"){
        const copper=new THREE.MeshStandardMaterial({color:0xd79c50,roughness:.29,metalness:.83});
        inst(part("contact",.041,.019,.146,.003),copper,[[-.085,.062,.214],[.085,.062,.214]]);
        add(part("leaf",.201,.018,.036,.002),copper,.188,.207);
        add(KG("springLeaf",()=>new THREE.BoxGeometry(.143,.126,.009).rotateX(-.37)),copper,.138,.17);
        inst(KG("pad",()=>new THREE.SphereGeometry(.017,8,6)),metal,
          [[-.051,.143,.179],[.051,.143,.179]])
      }
    }
    add(part("stem",.246,.234,.176),stem,.231,0,1);
    add(crossG,stem,.41,0,1);
    if(studio){
      if(/\bbox\b/i.test(st.sw.name))add(bezel("dustGuard",.264,.252,.093,.224,.219,.05),stem,.409,0,1);
      inst(part("rail",.024,.12,.117,.002),stem,[[-.125,.27,0],[.125,.27,0]],false,1);
      const slot=plastic(shade(st.sw.stem,-.38));
      inst(part("stemRecess",.046,.044,.002,.001),slot,[[-.076,.409,-.074],[.076,.409,-.074],[-.076,.409,.074],[.076,.409,.074]],false,1)
    }
}

// Las piezas de cada switch comparten un índice. Sólo las superficies exteriores
// intervienen en el clic, sin probar cada espira ni los adornos de la carcasa.
function mechanismHit(ray){
  if(K3.asm||K3.cmp)return;
  const targets=[];
  if(st.view==="switches"){
    const names=["roof","lower","stem","cross","guide","foot"];
    const surfaces=new Set(names.map(n=>K3.geoC.get(n)));
    targets.push(...K3.stabG,...K3.swInst.filter(m=>surfaces.has(m.geometry)));
  }else K3.group.traverse(o=>{if(o.userData.kid)targets.push(o)});
  const hit=ray.intersectObjects(targets,true)[0];if(!hit)return;
  let o=hit.object;
  if(hit.instanceId!=null){
    const i=Math.floor(hit.instanceId/o.userData.np);
    return Object.keys(K3.swIdx).find(id=>K3.swIdx[id]===i)
  }
  while(o&&!o.userData.kid&&!o.userData.stab)o=o.parent;
  return o&&(o.userData.kid||o.userData.stab)
}

function inspectMechanism(){
  if(!K3.group||K3.cmp||st.view!=="switches"||!K3.ok)return;
  if(K3.asm){K3.asm.s-=1e5;stepAsm()}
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
