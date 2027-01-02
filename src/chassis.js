// Coordenadas del frontal de cada pieza: +Z apunta al observador.
// El puerto usa la misma unidad de 19,05 mm que los interruptores.
function buildRear(G,{cw,cd,pad,hF,backH,bvs,cmat,fmats}){
  const L=st.look,high=studioDetail(),mag=maggerCase(st),section=shellSpec(st);
  const metal=(color,roughness=.24,metalness=.88)=>new THREE.MeshStandardMaterial({color,roughness,metalness});
  const rubber=metal(0x28282d,.83,0),black=metal(0x0b0b10,.64,0);
  const nickel=metal(0xcfd2da),steel=metal(0x797e89,.32),resin=metal(0x32353e,.32,.05);
  const add=(parent,geometry,mat,x,y,z)=>{
    const m=new THREE.Mesh(geometry,mat);m.position.set(x,y,z);parent.add(m);return m
  };
  const shapes=new Map();
  function slab(parent,mat,x,y,z,w,h,r,depth,b=.004,hole=null){
    const key=[w,h,r,depth,b,hole].join("/");
    if(!shapes.has(key)){
      const s=rrShape(w,h,r);
      if(hole)s.holes.push(rrShape(...hole));
      shapes.set(key,new THREE.ExtrudeGeometry(s,{depth,bevelEnabled:b>0,bevelThickness:b,bevelSize:b,bevelSegments:high?3:1,curveSegments:high?9:5}))
    }
    return add(parent,shapes.get(key),mat,x,y,z)
  }

  const usb=new THREE.Group();usb.name="usb-c";G.add(usb);
  const side=L.u==="sl"||L.u==="sr",sign=L.u==="sl"?-1:1;
  if(side){
    usb.rotation.y=sign*Math.PI/2;
    usb.position.set(sign*(cw/2+bvs),hF*.68,-cd/2+1.05)
  }else if(L.u==="front"){
    // Reservar el centro para el distintivo y dejar libres los selectores.
    const extra=L.b==="front"||bodyOf().fx?.includes("frontLed");
    usb.position.set(extra?-cw*.34:0,hF*(st.wrist?.64:.46),cd/2+bvs)
  }
  else{
    usb.rotation.y=Math.PI;
    const inset=mag?MAGGER.usbX/19.05-bvs:section?.usb?section.usb-bvs:pad+1.4;
    usb.position.set(L.u==="center"?0:(L.u==="right"?1:-1)*(cw/2-inset),mag?backH-.43:backH*(bodyOf().fx?.includes("backpiece")?.74:.55),-cd/2-bvs)
  }
  // Cerco fresado, blindaje hueco y lengüeta de doble cara.
  // Recorte local en la pared. No afecta al material compartido de la placa.
  for(const mat of new Set(fmats)){
    const compile=mat.onBeforeCompile,key=mat.customProgramCacheKey();
    mat.customProgramCacheKey=()=>key+"-port-"+side;
    mat.onBeforeCompile=(sh,r)=>{
      compile.call(mat,sh,r);
      sh.uniforms.portCenter={value:usb.position};
      sh.vertexShader="varying vec3 shellPoint;\n"+sh.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\n shellPoint=position;");
      sh.fragmentShader="varying vec3 shellPoint; uniform vec3 portCenter;\n"+sh.fragmentShader.replace("#include <clipping_planes_fragment>",`
        #include <clipping_planes_fragment>
        vec3 delta=abs(shellPoint-portCenter).${side?"zyx":"xyz"};
        if(delta.z<0.12 && length(max(delta.xy-vec2(0.153,0.008),0.0))<0.116)discard;
      `)
    }
  }
  slab(usb,black,0,0,-.106,.565,.284,.138,.012,.003);
  slab(usb,black,0,0,-.094,.557,.265,.123,.093,.003,[.493,.207,.102]);
  slab(usb,steel,0,0,-.006,.584,.285,.133,.011,.004,[.55,.253,.122]);
  slab(usb,nickel,0,0,-.09,.468,.181,.087,.081,.003,[.442,.151,.073]);
  slab(usb,resin,0,0,-.094,.362,.039,.015,.065,.003);
  if(high){
    const gold=metal(0xe5b758,.2,.77);
    const pins=new THREE.InstancedMesh(new THREE.BoxGeometry(.012,.003,.049),gold,24);
    for(let i=0;i<24;i++)pins.setMatrixAt(i,new THREE.Matrix4().makeTranslation((i%12-5.5)*.026,i<12?-.023:.023,-.054));
    usb.add(pins);
    for(const q of [-1,1])slab(usb,nickel,q*.192,0,-.059,.021,.025,.005,.015,.001);
    slab(usb,black,0,-.084,-.005,.003,.012,.001,.001,0)
  }
  const step=side?-sign:L.u==="right"||L.u==="front"?1:-1;
  for(let i=0;i<L.t;i++){
    const x=step*(.705+.508*i),s=i%2?-1:1;
    slab(usb,black,x,0,-.009,.397,.138,.036,.028,.007);
    slab(usb,resin,x+s*.087,0,.017,.163,.11,.015,.062,.007);
    slab(usb,metal(i%2?0xf08d52:0x61d4ba,.38,.19),x-s*.108,0,.02,.094,.035,.01,.004,.001);
    if(high)for(let k=-2;k<=2;k++)slab(usb,steel,x+s*.087+k*.03,0,.08,.008,.085,.003,.009,.002)
  }

  if(st.caseModel==="Weikav Nut65"&&section){
    const lens=new THREE.Group();lens.name="nut65-front";G.add(lens);
    lens.position.set(0,hF*.26,cd/2+bvs);
    const span=cw*.93;
    slab(lens,black,0,0,-.006,span+.18,.193,.054,.014,.003);
    for(let i=0;i<4;i++){
      const glow=st.rgb?new THREE.MeshBasicMaterial({map:rgbTexture(),toneMapped:false}):resin;
      if(st.rgb){glow.map.repeat.x=.25;glow.map.offset.x=i*.25;glow.userData.led=1.6}
      add(lens,new THREE.BoxGeometry(span/4-.08,.078,.012),glow,(i-1.5)*span/4,0,.012)
    }
    const bridge=new THREE.Mesh(new THREE.BoxGeometry(.49,.36,1.08),cmat);
    bridge.name="nut65-blocker";
    bridge.position.set(-cw/2+pad+12.75,hF-.16,2);
    bridge.rotation.x=Math.atan((backH-hF)/cd);bridge.position.y+=(cd/2-bridge.position.z)*Math.tan(bridge.rotation.x);
    G.add(bridge)
  }
  if(section){
    // Local XY is the sloped top deck. +Y points to the USB edge.
    const slope=(backH-hF)/cd,top=new THREE.Group();
    top.rotation.x=-Math.PI/2+Math.atan(slope);
    top.position.y=(backH+hF)/2+section.b;
    top.name="trim-"+section.line;
    const trim=(mat,x,y,w,h,r=.025,z=.004,depth=.009)=>slab(top,mat,x,y,z,w,h,r,depth,.002);
    const print=(text,x,y,w,h,color)=>{
      const cv=document.createElement("canvas");cv.width=512;cv.height=Math.round(512*h/w);
      const c=cv.getContext("2d");c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";
      c.font="italic 900 "+Math.round(cv.height*.86)+"px sans-serif";c.fillText(text,256,cv.height/2,504);
      const map=new THREE.CanvasTexture(cv);map.encoding=THREE.sRGBEncoding;map.anisotropy=4;
      add(top,new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false}),x,y,.039)
    };
    if(section.line==="kafka"){
      // A concave lower edge, with the same grain across the top and front.
      const fc=st.look.fc||"#79533d",map=woodTexture();
      const oak=new THREE.MeshStandardMaterial({color:fc,map,roughness:.55});
      const w=cw/2,y=-cd/2+.166;
      trim(oak,0,y,cw,.344,.024,.002,.019);
      const outline=new THREE.Shape();
      outline.moveTo(-w,hF+section.b+.02);outline.lineTo(-w,.026);
      outline.quadraticCurveTo(0,hF*.65,w,.026);outline.lineTo(w,hF+section.b+.02);outline.closePath();
      add(G,new THREE.ExtrudeGeometry(outline,{depth:.052,curveSegments:36,bevelEnabled:false}),
        oak,0,0,cd/2+bvs-.047).name="kafka-wood";
      print("kafka",0,cd/2-.155,.72,.127,"#83817b")
    }
    const deck=luminkeyDeck(st);
    if(deck){
      // Cotas desde la esquina del bloque de teclas; se centran sobre la tapa inclinada.
      const {padT}=boardMargins(st,...KB_WH),X=(x,w)=>-cw/2+pad+x+w/2,Y=(y,h)=>cd/2-padT-y-h/2;
      const put=(mat,[x,y,w,h],r,z=.003,depth=.016)=>trim(mat,X(x,w),Y(y,h),w,h,r,z,depth);
      const lamp=c=>{const m=new THREE.MeshBasicMaterial({color:c,toneMapped:false});m.userData.led=1.3;return m};
      const note=(text,x,y,w,h,color,turn=0)=>{
        const cv=document.createElement("canvas");cv.width=512;cv.height=Math.round(512*h/w);
        const c=cv.getContext("2d");c.fillStyle=color;c.textAlign="center";c.textBaseline="middle";
        c.font="700 "+Math.round(cv.height*.78)+"px sans-serif";c.fillText(text,256,cv.height/2,500);
        const map=new THREE.CanvasTexture(cv);map.encoding=THREE.sRGBEncoding;map.anisotropy=4;
        add(top,new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false}),x,y,.026).rotation.z=turn
      };
      if(deck.strip)put(metal(luminkeyTrim(),.3),deck.strip,.03);
      if(deck.name)note("Magger",X(deck.name[0]-.05,.8),Y(deck.name[1]-.09,.18),.72,.16,lum(st.caseColor)>.4?"rgba(20,20,24,.45)":"rgba(255,255,255,.4)");
      if(deck.badge){
        const [x,y,w,h]=deck.badge;put(metal(0xb9b8bc,.34),deck.badge,.02);
        note("MAGGER ultra",X(x,w),Y(y,h),h*.9,w*.8,"#26262a",Math.PI/2)
      }
      if(deck.pill){
        const [x,y,w,h]=deck.pill;put(black,deck.pill,h/2-.004);
        LUMINKEY_LED.forEach((c,i)=>add(top,new THREE.CircleGeometry(.055,20),lamp(c),X(x,w)+(i-1)*.48,Y(y,h),.024))
      }
      if(deck.wedge){
        const [x,y,w,h]=deck.wedge,s=new THREE.Shape(),x0=-cw/2+pad+x,y1=cd/2-padT-y;
        s.moveTo(x0,y1-h);s.lineTo(x0+.34,y1);s.lineTo(x0+w,y1);s.lineTo(x0+w,y1-h);s.closePath();
        add(top,new THREE.ExtrudeGeometry(s,{depth:.022,bevelEnabled:true,bevelThickness:.006,bevelSize:.006,bevelSegments:2}),metal(LUMINKEY_COPPER,.3),0,0,.003);
        add(top,new THREE.PlaneGeometry(w*.2,h*.42),lamp("#5fe3d0"),x0+w*.8,y1-h*.5,.033)
      }
    }
    if(section.line==="bh"){
      const glow=st.rgb&&st.sideLight?new THREE.MeshBasicMaterial({map:rgbTexture(),toneMapped:false}):resin;
      if(st.rgb&&st.sideLight)glow.userData.led=1.6;
      for(const q of [-1,1]){
        const face=new THREE.Group();G.add(face);face.rotation.y=q*Math.PI/2;
        face.position.set(q*(cw/2+bvs),hF*.57,0);
        slab(face,black,0,0,.001,cd*.79,.191,.09,.009);
        slab(face,glow,0,0,.012,cd*.755,.105,.05,.009).name="bh-side";
        trim(resin,q*(cw/2-.186),0,.027,cd-.06,.011)
      }
      trim(glow,-cw/2+.73,cd/2-.23,.88,.14,.054);
      print("NuPhyX",cw/2-1.11,cd/2-.23,1.31,.2,"#a3afbf");
      print("BH65",cw/2-1.04,-cd/2+.23,1.09,.21,"#a3afbf")
    }
    if(section.line==="qk"){
      const y=cd/2-.304;
      trim(cmat,-cw/2+2.01,y,3.44,.43,.06,.003,.029);
      print("QK60 ᴴᴱ",-cw/2+1.024,y,1.25,.25,"#151720");
      trim(resin,-cw/2+2.72,y,1.68,.112,.014,.033);
      trim(resin,0,-y,10.05,.081);
      for(const sign of [-1,1]){
        const side=new THREE.Group();side.rotation.y=sign*Math.PI/2;G.add(side);
        side.position.set(sign*(cw/2+bvs),backH*.58,-cd*.288);
        slab(side,black,0,0,0,1.32,.62,.06,.025);
        slab(side,metal(qkTrim()),0,0,.026,.81,.45,.04,.071);
      }
      for(let i=0;i<3;i++){
        trim(resin,cw*.384-i*.21,y,.038,.34,.009);
        slab(G,resin,1.2,.61+i*.12,-cd/2-bvs-.018,10.12,.048,.014,.018)
      }
    }
    if(top.children.length)G.add(top)
  }
  const bottom=new THREE.Group();bottom.rotation.x=Math.PI/2;bottom.name="underside";G.add(bottom);
  const model=st.customBase?null:modelBase(st);
  const shell=bottomMat(bodyOf(),cmat).clone();
  if(model?.design==="mode"&&!L.c2){shell.color.set(0xbe7755);shell.metalness=.87;shell.roughness=.32}
  if(!shell.map)finishSurface(shell,.58);
  const baseR=section?Math.max(.035,section.r-section.step):bvs===.025?.16:bvs===.09||bodyOf().top?.5:.31;
  const recess=mag?.39:section?section.step*2:.107;
  slab(bottom,shell,0,0,-.026,cw+2*bvs-recess,cd+2*bvs-recess,mag?.064:baseR,.028,.008);
  const screw=new THREE.CylinderGeometry(.067,.07,.009,high?32:12).rotateX(Math.PI/2);
  const socket=new THREE.CircleGeometry(.032,6);
  if(model){
    bottom.userData.profile=model.name;
    return buildModelBase(model,{bottom,shell,cw,cd,slab,add,high,metal,rubber,black,steel,nickel,resin,screw,socket})
  }
  for(const x of [-1,1])for(const y of [-1,1]){
    const fx=x*(cw/2-1.03),fy=y*(cd/2-.44);
    slab(bottom,black,fx,fy,.01,1.29,.306,.145,.009,.005);
    slab(bottom,rubber,fx,fy,.022,1.217,.228,.11,.035,.013);
    if(high){
      const sx=x*(cw/2-.44),sy=y*(cd/2-1.02);
      slab(bottom,black,sx,sy,.009,.177,.177,.088,.006,.003);
      add(bottom,screw,steel,sx,sy,.02);
      add(bottom,socket,black,sx,sy,.025).rotation.z=x*y*.37
    }
  }
  const large=L.w==="large",bar=L.w==="bar",glass=L.w==="glass";
  const w=cw*(large?.78:bar?.69:.52),h=cd*(large?.55:bar?.135:.355);
  if(L.w!=="none"){
    const col=L.wf==="pvd"?"#414047":L.wf==="colored"?shade(st.caseColor,-.08):
      st.material!=="brass"&&lum(st.caseColor)>.55?"#dcb974":"#c7c9d2";
    const plate=glass?new THREE.MeshPhysicalMaterial({color:0x778698,metalness:.32,roughness:.13,clearcoat:1}):
      metal(col,L.wf==="mirror"?.09:L.wf==="brushed"?.39:.235,.91);
    if(!glass&&L.wf==="brushed"&&high){
      const data=new Uint8Array(128*512*4),rand=studioRandom(187);
      for(let y=0;y<512;y++){
        const line=rand()*32;
        for(let x=0;x<128;x++){
          const i=4*(y*128+x);
          data[i]=data[i+1]=data[i+2]=198+line+rand()*25;data[i+3]=255
        }
      }
      const grain=new THREE.DataTexture(data,128,512);
      grain.wrapS=grain.wrapT=THREE.RepeatWrapping;grain.repeat.set(.36,1.2);
      grain.magFilter=THREE.LinearFilter;grain.generateMipmaps=true;grain.minFilter=THREE.LinearMipmapLinearFilter;grain.needsUpdate=true;
      plate.map=grain
    }
    slab(bottom,black,0,0,.01,w+.134,h+.134,.214,.009,.004);
    slab(bottom,glass?steel:polishMat(col),0,0,.019,w+.076,h+.076,.185,.012,.009);
    slab(bottom,plate,0,0,.031,w,h,.15,.014,.008);
    if(high&&!bar&&!glass){
      const inset=new THREE.RingGeometry(.049,.073,32);
      for(const sx of [-1,1])for(const sy of [-1,1]){
        const x=sx*(w/2-.216),y=sy*(h/2-.216);
        add(bottom,inset,steel,x,y,.054);
        add(bottom,socket,black,x,y,.055).rotation.z=sx*sy*.6
      }
    }
  }
  if(L.b==="back"&&L.bt){
    const mark=badgeMesh(Math.min(3.2,w*.82),Math.min(.64,h*.72));
    if(mark){mark.position.z=(L.w==="none"?.011:.054)+(L.bs==="printed"?.001:.018);bottom.add(mark)}
  }
}
