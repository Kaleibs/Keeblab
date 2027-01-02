// Controles en 3D. Cada uno va en un hueco real de la tapa: la pieza de carcasa se genera con el agujero ya hecho,
// así la rueda asienta en su avellanado y el cristal queda dentro de la carcasa. Datos y estilos en controls.js.
// Coordenadas de la cubierta inclinada: y=0 es la tapa de la carcasa y z crece hacia el usuario.

// Contorno cerrado de un rectángulo redondeado o un círculo centrado en (x,z).
function cutPath(cx,cz,w,d,r){
  const out=[],n=r>=Math.min(w,d)/2-.001?18:6;r=Math.min(r,w/2-.0005,d/2-.0005);
  for(let q=0;q<4;q++){
    const sx=q===0||q===3?1:-1,sz=q<2?1:-1;
    for(let i=0;i<=n;i++){const t=(q+i/n)*Math.PI/2;out.push([cx+sx*(w/2-r)+r*Math.cos(t),cz+sz*(d/2-r)+r*Math.sin(t)])}
  }
  return out
}
function capShape(pts){const s=new THREE.Shape();pts.forEach(([x,z],i)=>i?s.lineTo(x,-z):s.moveTo(x,-z));s.closePath();return s}
// Banda entre dos contornos con el mismo número de puntos. dir=1 mira hacia fuera, -1 hacia dentro del agujero.
function bandGeometry(A,ya,B,yb,dir=1){
  const pos=[],uv=[],idx=[],n=A.length;let run=0;
  for(let i=0;i<=n;i++){
    const a=A[i%n],b=B[i%n];if(i)run+=Math.hypot(a[0]-A[i-1][0],a[1]-A[i-1][1]);
    pos.push(a[0],ya,a[1],b[0],yb,b[1]);uv.push(run,ya,run,yb)
  }
  for(let i=0;i<n;i++){const k=2*i;dir>0?idx.push(k,k+2,k+1,k+1,k+2,k+3):idx.push(k,k+1,k+2,k+1,k+3,k+2)}
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);g.computeVertexNormals();return g
}
// Pieza de tapa con sus huecos. box en coordenadas de la cubierta; out: lados que se funden con el marco (sin chaflán).
function deckTile(box,out,holes,depth,mat,parent){
  const ring=d=>{
    const x0=box.x0+(out.L?0:d),x1=box.x1-(out.R?0:d),z0=box.z0+(out.T?0:d),z1=box.z1-(out.B?0:d);
    const pts=[],corner=(x,z,sx,sz,round)=>{
      const r=round?.07:0;for(let i=0;i<=5;i++){
        const q=sx>0?(sz>0?0:3):(sz>0?1:2),t=(q+i/5)*Math.PI/2;pts.push([x-sx*r+r*Math.cos(t),z-sz*r+r*Math.sin(t)])}
    };
    corner(x1,z1,1,1,!out.R&&!out.B);corner(x0,z1,-1,1,!out.L&&!out.B);corner(x0,z0,-1,-1,!out.L&&!out.T);corner(x1,z0,1,-1,!out.R&&!out.T);
    return pts
  };
  const add=(g,m=mat)=>{const o=new THREE.Mesh(g,m);o.castShadow=o.receiveShadow=true;o.name="control-deck";parent.add(o);return o};
  const top=ring(.03),mid=ring(0),shape=capShape(top),ch=.016;
  for(const h of holes)shape.holes.push(capShape(cutPath(h.x,h.z,h.w+2*ch,h.d+2*ch,h.r+ch)));
  const cap=new THREE.ShapeGeometry(shape,1).rotateX(-Math.PI/2),uv=cap.attributes.uv,p=cap.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setXY(i,p.getX(i),p.getZ(i));
  add(cap);add(bandGeometry(top,0,mid,-.04));add(bandGeometry(mid,-.04,mid,-depth));
  for(const h of holes){
    const a=cutPath(h.x,h.z,h.w+2*ch,h.d+2*ch,h.r+ch),b=cutPath(h.x,h.z,h.w,h.d,h.r);
    add(bandGeometry(a,0,b,-ch,-1));add(bandGeometry(b,-ch,b,-h.depth,-1));
    add(new THREE.ShapeGeometry(capShape(b),1).rotateX(-Math.PI/2),h.floor).position.y=-h.depth
  }
}
// Sombra de contacto suave alrededor de una pieza redonda.
function contactRing(parent,r,strength=.5){
  if(!K3.ringTex){
    const cv=document.createElement("canvas");cv.width=cv.height=128;const c=cv.getContext("2d"),g=c.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,"rgba(0,0,0,1)");g.addColorStop(.62,"rgba(0,0,0,.95)");g.addColorStop(.78,"rgba(0,0,0,.32)");g.addColorStop(1,"rgba(0,0,0,0)");
    c.fillStyle=g;c.fillRect(0,0,128,128);K3.ringTex=new THREE.CanvasTexture(cv);K3.ringTex.userData.keep=1
  }
  const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:K3.ringTex,color:0,transparent:true,opacity:strength,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}));
  m.scale.set(r*3.1,1,r*3.1);m.position.set(.03,.002,.05);parent.add(m)
}
// Cilindro con el agarre tallado en la propia geometría: estrías finas, acanalado, moleteado u ondas.
function gripGeometry(r,h,grip){
  const spec={fine:[88,.018],flute:[34,.05],knurl:[64,.02],ripple:[13,.055]}[grip];
  if(!spec)return new THREE.CylinderGeometry(r,r,h,96,1,true);
  const [n,depth]=spec,seg=n*(grip==="ripple"?10:4),rows=grip==="knurl"?14:1,g=new THREE.CylinderGeometry(r,r,h,seg,rows,true),p=g.attributes.position;
  for(let i=0;i<p.count;i++){
    const x=p.getX(i),y=p.getY(i),z=p.getZ(i),t=Math.atan2(z,x);
    let f;
    if(grip==="knurl"){const q=y/h*n*h/(2*Math.PI*r);f=Math.max(Math.cos((t/(2*Math.PI)+q/n)*n*2*Math.PI),Math.cos((t/(2*Math.PI)-q/n)*n*2*Math.PI))*.5-.5}
    else if(grip==="ripple")f=Math.abs(Math.sin(t*n/2))-1;
    else f=Math.min(0,Math.cos(t*n)*1.6-.6)/2.2;
    const k=1+depth*f;p.setX(i,x*k);p.setZ(i,z*k)
  }
  g.computeVertexNormals();return g
}
// Cara torneada: surcos concéntricos y los reflejos en aspa que deja el torno.
function spunTexture(){
  if(K3.spunTex)return K3.spunTex;
  const cv=document.createElement("canvas");cv.width=cv.height=512;const c=cv.getContext("2d");
  c.fillStyle="#dcdcdc";c.fillRect(0,0,512,512);
  const g=c.createConicGradient?c.createConicGradient(.7,256,256):null;
  if(g){for(const [o,v] of [[0,255],[.12,168],[.25,238],[.37,160],[.5,255],[.62,168],[.75,238],[.87,160],[1,255]])g.addColorStop(o,`rgb(${v},${v},${v})`);c.fillStyle=g;c.fillRect(0,0,512,512)}
  for(let r=2;r<256;r+=1.4){const v=Math.sin(r*12.7)*.5+.5;c.strokeStyle=v>.5?`rgba(255,255,255,${.16*v})`:`rgba(0,0,0,${.2*(1-v)})`;c.lineWidth=1;c.beginPath();c.arc(256,256,r,0,7);c.stroke()}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;t.userData.keep=1;return(K3.spunTex=t)
}
function controlMetal(col,rough=.32,extra={}){return new THREE.MeshStandardMaterial({color:new THREE.Color(col),metalness:.96,roughness:rough,envMapIntensity:1.05,...extra})}
function controlPlastic(col,rough=.42){return new THREE.MeshStandardMaterial({color:new THREE.Color(col),metalness:.04,roughness:rough,envMapIntensity:.6})}
const controlFloor=()=>new THREE.MeshStandardMaterial({color:0x0b0b0d,roughness:.9});
function controlPart(parent,g,m,x=0,y=0,z=0){const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;parent.add(o);return o}

function buildDial(g,s,seat){
  const col=controlColor(s.col),{r,h}=s,metal=s.mat==="metal",mk=(c,q)=>metal?controlMetal(c,q):controlPlastic(c,q+.12);
  const base=s.gap?s.gap:-seat*.8,ch=Math.min(.045,h*.12),body=h-ch-base;
  if(s.gap)controlPart(g,new THREE.CylinderGeometry(r*.42,r*.42,s.gap+seat,40),controlMetal("#8b8e95",.3),0,(s.gap-seat)/2,0); // eje a la vista
  controlPart(g,gripGeometry(r,body,s.grip),mk(col,.34),0,base+body/2,0);
  const lathe=(pts,m)=>controlPart(g,new THREE.LatheGeometry(pts.map(([x,y])=>new THREE.Vector2(x,y)),96),m);
  lathe([[r*.5,base],[r-.012,base]].reverse(),mk(shade(col,-.4),.6));
  const edge=mk(mixHex(col,"#ffffff",.22),.13);
  lathe([[r-.004,h-ch-.012],[r,h-ch],[r-ch*.35,h-ch*.3],[r-ch,h]],edge);                       // chaflán pulido a diamante
  const face=r-ch;
  if(s.face==="screen"){
    const glass=screenPane({...SCREEN_BASE,edge:.02,round:1},2*face-.03,2*face-.03,face);glass.position.y=h-.004;g.add(glass);
    lathe([[face,h],[face-.015,h-.01]],controlFloor());return
  }
  const fm=metal?controlMetal(col,.3,{map:spunTexture()}):controlPlastic(col,.4);
  if(s.face==="dish"){
    lathe([[face,h],[face*.8,h-.004],[face*.74,h-.02]],edge);
    const pts=[];for(let i=0;i<=10;i++){const q=i/10;pts.push([face*.74*(1-q),h-.02-.035*Math.sin(q*Math.PI/2)])}
    const dish=lathe(pts,fm),uv=dish.geometry.attributes.uv,p=dish.geometry.attributes.position;
    for(let i=0;i<uv.count;i++)uv.setXY(i,.5+p.getX(i)/(2*r),.5+p.getZ(i)/(2*r))
  }else controlPart(g,new THREE.CircleGeometry(face,96).rotateX(-Math.PI/2),fm,0,h,0)
}
// Tambor horizontal medio hundido en su ranura.
function buildDrum(g,w,R,y,s){
  const col=controlColor(s.col),metal=s.mat==="metal",drum=new THREE.Group();drum.rotation.z=Math.PI/2;drum.position.y=y;g.add(drum);
  const m=metal?controlMetal(col,.33):controlPlastic(col,.5),rim=metal?controlMetal(mixHex(col,"#ffffff",.2),.15):m,b=Math.min(.035,w*.1);
  controlPart(drum,gripGeometry(R,w-2*b,s.grip),m);
  for(const q of[-1,1])controlPart(drum,new THREE.CylinderGeometry(q>0?R*.86:R,q>0?R:R*.86,b,64),rim,0,q*(w-b)/2,0);
  return drum
}
// Cristal con la imagen por detrás: el borde negro y la zona activa van en la misma pieza, con un solo reflejo.
function screenPane(s,w,d,r){
  const g=new THREE.Group(),pts=cutPath(0,0,w,d,r),e=Math.min(.014,w*.02),inner=cutPath(0,0,w-2*e,d-2*e,Math.max(.004,r-e));
  const cv=screenCanvas(w,d,s,studioDetail()?420:280);drawScreen(cv);
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;K3.screenTex={tx,cv};
  const rim=new THREE.MeshPhysicalMaterial({color:0x0a0a0c,roughness:.1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.9});
  const face=new THREE.MeshPhysicalMaterial({color:0x040405,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:st.screen==="off"?0:1.05,roughness:s.px==="oled"?.09:.13,clearcoat:.9,clearcoatRoughness:.04,envMapIntensity:.55});
  const geo=new THREE.ShapeGeometry(capShape(inner),1).rotateX(-Math.PI/2),uv=geo.attributes.uv,p=geo.attributes.position;
  for(let i=0;i<uv.count;i++)uv.setXY(i,.5+p.getX(i)/w,.5-p.getZ(i)/d);
  const front=new THREE.Mesh(geo,face);front.receiveShadow=true;front.name="screen-glass";g.add(front);
  const side=new THREE.Mesh(bandGeometry(inner,0,pts,-e),rim),wall=new THREE.Mesh(bandGeometry(pts,-e,pts,-.09),rim);g.add(side,wall);
  return g
}
// Marco metálico con chaflán alrededor del módulo.
function bezelRing(w,d,r,t,y0,y1,m){
  const g=new THREE.Group(),c=.018,A=cutPath(0,0,w,d,r),B=cutPath(0,0,w-2*c,d-2*c,Math.max(.01,r-c)),C=cutPath(0,0,w-2*t,d-2*t,Math.max(.01,r-t));
  const shape=capShape(B);shape.holes.push(capShape(C));
  const add=o=>{const q=new THREE.Mesh(o,m);q.castShadow=q.receiveShadow=true;g.add(q);return q};
  add(new THREE.ShapeGeometry(shape,1).rotateX(-Math.PI/2)).position.y=y1;
  add(bandGeometry(B,y1,A,y1-c));add(bandGeometry(A,y1-c,A,y0));add(bandGeometry(C,y1,C,y0,-1));return g
}
function iconMesh(name,size,col){
  const shapes=[];
  for(const part of CONTROL_ICONS[name].split("M").filter(Boolean)){ // solo rectas: M, L, H, V y Z
    let x=0,y=0;const pts=[];
    for(const [,op,args] of ("L"+part).matchAll(/([LHVZlhv])([^LHVZlhv]*)/g)){
      const n=(args.match(/-?\d*\.?\d+/g)||[]).map(Number);
      if(op==="L")for(let i=0;i<n.length;i+=2)pts.push([x=n[i],y=n[i+1]]);
      else if(op==="H")pts.push([x=n[0],y]);else if(op==="V")pts.push([x,y=n[0]]);
      else if(op==="h")pts.push([x+=n[0],y]);else if(op==="v")pts.push([x,y+=n[0]]);
      else if(op==="l")for(let i=0;i<n.length;i+=2)pts.push([x+=n[i],y+=n[i+1]])
    }
    if(pts.length>2)shapes.push(capShape(pts))
  }
  const m=new THREE.Mesh(new THREE.ShapeGeometry(shapes).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:new THREE.Color(col),roughness:.6,side:THREE.DoubleSide}));
  m.scale.set(size,1,size);return m
}
function buildButton(g,k,w,d,y=0){
  const col=buttonColor(k),r=k.round?Math.min(w,d)/2:Math.min(w,d)*.24,m=k.mat==="metal"?controlMetal(col,.34):controlPlastic(col,.4);
  const b=.022,h=k.rise||.075,A=cutPath(0,0,w,d,r),B=cutPath(0,0,w-2*b,d-2*b,Math.max(.01,r-b));
  controlPart(g,new THREE.ShapeGeometry(capShape(B),1).rotateX(-Math.PI/2),m,0,y+h,0);
  controlPart(g,bandGeometry(B,y+h,A,y+h-b),m);controlPart(g,bandGeometry(A,y+h-b,A,y-.08),m);
  if(k.icon==="ring")controlPart(g,new THREE.RingGeometry(Math.min(w,d)*.17,Math.min(w,d)*.26,40).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({color:0xaeb3bb}),0,y+h+.0015,0);
  else if(k.icon){const i=iconMesh(k.icon,Math.min(w,d)*.27,lum(col)>.5?"#26282d":"#c9ccd2");i.position.y=y+h+.0015;g.add(i)}
}

function mountControls(deck,d){
  const {keys,W,H,cw,cd,pad,padT,a,zF,bvt,well,cmat,cut,trans}=d,X=x=>-cw/2+pad+x,Z=y=>(-cd/2+padT+y-zF)/Math.cos(a);
  const root=new THREE.Group();root.position.y=bvt;root.name="controls";deck.add(root);K3.screenTex=null;
  const mat=cmat.clone();Object.assign(mat,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1});
  if(["alu","ecoat","abs","brass"].includes(st.material))finishSurface(mat,st.material==="alu"?.8:st.material==="brass"?.24:.56);
  const floor=controlFloor(),o=trans?cut-.002:cut+.052,g=.03;
  for(const t of controlTiles(keys,W,H)){
    const gap=s=>t.out[s]?o:t.join[s]?0:-g,box={x0:X(t.x0)-gap("L"),x1:X(t.x1)+gap("R"),z0:Z(t.y0)-gap("T"),z1:Z(t.y1)+gap("B")},holes=[],mounts=[];
    // Recorta una pieza ancha para que siempre quede tapa alrededor de su hueco.
    const inset=(k,m)=>{
      const edge=(out,v)=>out?0:v,q=.055;
      const x0=Math.max(X(k.x)+m,box.x0+edge(t.out.L,q)),x1=Math.min(X(k.x+k.w)-m,box.x1-edge(t.out.R,q)),z0=Math.max(Z(k.y)+m,box.z0+edge(t.out.T,q)),z1=Math.min(Z(k.y+k.h)-m,box.z1-edge(t.out.B,q));
      return {x:(x0+x1)/2,z:(z0+z1)/2,w:x1-x0,d:z1-z0}
    };
    for(const k of t.items){
      if(k.id==="blank")continue;
      const own=new THREE.Group(),x=X(k.x+k.w/2+(k.dx||0)),z=Z(k.y+k.h/2),sit=k.on?1:0,hole=(w,dd,r,depth)=>k.on||holes.push({x:own.position.x,z:own.position.z,w,d:dd,r,depth,floor});
      own.position.set(x,sit?.006:0,z);own.name="control-"+k.id;root.add(own);
      if(k.id==="screen"&&k.on){
        const s=screenStyle(k),p=screenPane(s,k.w,k.h,Math.max(.02,s.r));p.position.y=.002;own.add(p)
      }else if(k.id==="plate"&&k.glow){
        const {x,z,w,d:dd}=inset(k,.03);own.position.set(x,0,z);hole(w,dd,Math.min(.06,dd/2-.002),.04);
        const m=st.rgb?new THREE.MeshBasicMaterial(st.rgbMode==="solid"?{color:new THREE.Color(st.rgbColor),toneMapped:false}:{map:rgbTexture(),toneMapped:false}):new THREE.MeshStandardMaterial({color:0x26272b,roughness:.5});
        if(st.rgb)m.userData.led=1.3;
        controlPart(own,new THREE.PlaneGeometry(w-.012,dd-.012).rotateX(-Math.PI/2),m,0,-.008,0)
      }else if(k.id==="plate"){
        const {x,z,w,d:dd}=inset(k,.025),c=plateColor(k),m=c?(k.col==="case"&&!["alu","ecoat","brass"].includes(st.material)?controlPlastic(c,.45):controlMetal(c,.36)):new THREE.MeshPhysicalMaterial({color:0x060607,roughness:.1,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:.6});
        own.position.set(x,0,z);hole(w+.004,dd+.004,.09,.08);const b=.016,A=cutPath(0,0,w,dd,.09),B=cutPath(0,0,w-2*b,dd-2*b,.075);
        controlPart(own,new THREE.ShapeGeometry(capShape(B),1).rotateX(-Math.PI/2),m,0,-.002,0);controlPart(own,bandGeometry(B,-.002,A,-.002-b),m);controlPart(own,bandGeometry(A,-.002-b,A,-.08),m)
      }else if(k.id==="leds"){
        const m=new THREE.MeshBasicMaterial({color:new THREE.Color(LED_COLOR),toneMapped:false});
        for(const [u,v,q,b] of ledBars(k)){const bar=new THREE.Mesh(new THREE.ShapeGeometry(capShape(cutPath(0,0,q,b,Math.min(q,b)/2)),1).rotateX(-Math.PI/2),m);bar.position.set(u-k.w/2,.003,v-k.h/2);own.add(bar)}
      }else if(k.id==="touch"){
        controlPart(own,new THREE.ShapeGeometry(capShape(cutPath(0,0,k.w,k.h,.06)),1).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0x0d0e10,roughness:.55}),0,.002,0);
        const at=[],q=new THREE.Matrix4();for(let u=.07;u<k.w-.04;u+=.085)for(let v=.08;v<k.h-.03;v+=.085)at.push([u-k.w/2,v-k.h/2]);
        const dots=new THREE.InstancedMesh(new THREE.CircleGeometry(.018,10).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:0x33353b,roughness:.4}),at.length);
        at.forEach(([u,v],n)=>dots.setMatrixAt(n,q.makeTranslation(u,.004,v)));own.add(dots)
      }else if(k.id==="screen"){
        const s=screenStyle(k),{x,z,w,d:dd}=inset(k,s.mount==="bezel"?.05:.035);own.position.set(x,0,z);
        if(s.mount==="bezel"){
          const mc=s.frame?controlColor(s.frame):mixHex(st.caseColor,"#ffffff",lum(st.caseColor)<.25?.2:.1),e=s.bezel,up=s.rise||.05;
          hole(w+.004,dd+.004,s.r+.002,.12);own.add(bezelRing(w,dd,s.r,e,-.1,up,MATERIALS[st.material].translucent||st.material==="abs"&&!s.frame?controlPlastic(mc,.45):controlMetal(mc,.3)));
          const p=screenPane(s,w-2*e,dd-2*e,Math.max(.02,s.r-e*.7));p.position.y=up-.014;own.add(p)
        }else{
          hole(w,dd,s.r,.1);const p=screenPane(s,w-.02,dd-.02,s.r-.01);p.position.y=s.mount==="key"?.16:-.004;own.add(p);
          if(s.mount==="key")own.add(bezelRing(w-.004,dd-.004,s.r,.012,-.09,.15,controlPlastic("#0c0c0e",.3)))
        }
      }else if(k.id==="matrix"){
        const q=sit?{x,z,w:k.w*.92,d:k.h*.92}:inset(k,.04),w=q.w,dd=q.d;own.position.set(q.x,sit?.014:0,q.z);hole(w,dd,.07,.08);buildMatrix(own,k,w-.02,dd-.02)
      }else if(k.id==="btn"){
        const w=k.w*.8,dd=k.h*.8;hole(w+.04,dd+.04,(k.round?Math.min(w,dd)/2:Math.min(w,dd)*.24)+.02,.09);buildButton(own,k,w,dd)
      }else{
        const s=knobStyle(k);
        if(s.t==="roller"||s.t==="wheel"){
          const w=s.t==="wheel"?s.w||.42:s.w||Math.min(k.w*.8,1.3),dd=s.d||(s.t==="wheel"?.62:.5),R=dd*.54,out=s.out||R*.52;
          hole(w+.07,dd+.05,.06,R*.9);buildDrum(own,w,R,out-R,s);own.name="media-roller"
        }else if(s.t==="lever"){
          hole(.4,.72,.2,.2);const lever=new THREE.Group();own.add(lever);
          const drum=buildDrum(lever,.28,.24,.02,{...s,grip:s.grip==="fine"?"flute":s.grip});drum.scale.set(1,1,1.12)
        }else{
          // Avellanado alrededor de la rueda. Si no cabe entre las teclas, la rueda vuela sobre un hueco más estrecho.
          const seat=.1,room=Math.min(x-box.x0,box.x1-x,z-box.z0,box.z1-z)-.045,want=s.r+.035+s.gap*.4,wide=room>=want;
          const q=Math.min(wide?want:s.r*.82,room);hole(2*q,2*q,q+.05,seat);
          contactRing(own,s.r,s.gap?.3:.42);buildDial(own,wide&&!sit||s.gap?s:{...s,gap:.03},sit?.004:seat)
        }
      }
    }
    deckTile(box,Object.fromEntries([..."LRTB"].map(s=>[s,t.out[s]||t.join[s]])),holes,well+bvt-.002,mat,root)
  }
  for(const k of keys)if(k.id==="stick"){ // palanca de puntero, a la altura de los capuchones
    const own=new THREE.Group(),m=controlPlastic("#17181b",.75);own.position.set(X(k.x+k.w/2),0,Z(k.y+k.h/2));own.name="control-stick";root.add(own);
    controlPart(own,new THREE.CylinderGeometry(.06,.07,.5,20),m,0,.2,0);controlPart(own,new THREE.CylinderGeometry(k.w*.42,k.w*.46,.09,28),m,0,.47,0)
  }
  for(const k of keys)if(k.dev&&k.margin){ // rodillo montado en el marco superior (BlackWidow V4 75%)
    const s=knobStyle(k),own=new THREE.Group(),w=k.w*.76,z=k.y-Math.min(.265,padT*.47);
    own.position.set(X(k.x+k.w/2),0,Z(z));own.name="media-roller";root.add(own);frameDrum(own,w,Math.min(.44,padT*.8),s)
  }
}
// Rodillo sobre el marco: cuna en relieve con fondo oscuro.
function frameDrum(own,w,d,s){
  own.add(bezelRing(w+.13,d+.1,.07,.045,-.01,.035,controlPlastic(shade(st.caseColor,lum(st.caseColor)<.25?.05:-.2),.5)));
  controlPart(own,new THREE.PlaneGeometry(w+.06,d+.03).rotateX(-Math.PI/2),controlFloor(),0,.012,0);
  buildDrum(own,w,d*.52,-d*.52+.17,s)
}
function buildMatrix(own,k,w,d){
  controlPart(own,new THREE.ShapeGeometry(capShape(cutPath(0,0,w,d,.06)),1).rotateX(-Math.PI/2),new THREE.MeshPhysicalMaterial({color:0x07080a,roughness:.2,clearcoat:.8,envMapIntensity:.6}),0,-.008,0);
  const on=[],off=[];dotMatrix(k,(u,v,lit)=>(lit?on:off).push([(u-.5)*w*.9,(v-.5)*d*.8]));
  const dot=new THREE.CircleGeometry(.021,12).rotateX(-Math.PI/2),q=new THREE.Matrix4();
  for(const [list,m] of [[on,new THREE.MeshBasicMaterial({color:new THREE.Color(st.screen==="off"?"#24262b":k.col||"#f4f6ff"),toneMapped:false})],[off,new THREE.MeshStandardMaterial({color:0x1d1f24,roughness:.5})]]){
    const i=new THREE.InstancedMesh(dot,m,list.length);list.forEach(([x,z],n)=>i.setMatrixAt(n,q.makeTranslation(x,-.006,z)));own.add(i)
  }
}
function mountStrip(deck,{W,cw,cd,pad,padT,a,zF,bvt}){
  const z=(-cd/2+padT*.47-zF)/Math.cos(a),h=Math.min(.42,padT-.24),dark=controlFloor();
  for(const i of stripItems(W)){
    const own=new THREE.Group();own.position.set(-cw/2+pad+i.x,bvt,z);own.name="control-strip";deck.add(own);
    if(i.t==="btn"){
      const w=i.w,d=Math.min(i.h,h),r=i.round?Math.min(w,d)/2:Math.min(w,d)*.24;
      controlPart(own,new THREE.ShapeGeometry(capShape(cutPath(0,0,w+.045,d+.045,r+.022)),1).rotateX(-Math.PI/2),dark,0,.004,0); // holgura alrededor del botón
      buildButton(own,i,w,d)
    }else if(i.t==="ring"){
      const s={...KNOB_BASE,...i,r:Math.min(i.r,padT*.44)};contactRing(own,s.r,.4);buildDial(own,s,.02)
    }else frameDrum(own,i.w,h-.04,{...KNOB_BASE,col:"metal",...i})
  }
}
function mountSideControls(G,{cw,cd,hF,bvs}){
  const s=controlsOf().side;if(!s)return;
  if(s.roller!=null){
    const g=new THREE.Group();g.position.set(-cw/2-bvs+.23,hF*.5,-cd/2+cd*s.roller);G.add(g);
    controlPart(g,gripGeometry(.3,.2,"flute"),controlPlastic("#2b2c31",.55));
    controlPart(g,new THREE.BoxGeometry(.02,.26,.5),controlFloor(),-.226,0,0)
  }
  if(s.slide!=null){
    const x=cw/2+bvs,z=-cd/2+cd*s.slide;
    controlPart(G,new THREE.BoxGeometry(.012,.16,.44),controlFloor(),x,hF*.5,z);controlPart(G,new THREE.BoxGeometry(.06,.1,.18),controlPlastic("#33353b",.5),x+.01,hF*.5,z-.08)
  }
}
