// Mallas, materiales y texturas. Se carga con Three.js al entrar en 3D.
function rrShape(w,d,r){const s=new THREE.Shape(),x=-w/2,y=-d/2;r=Math.min(r,w/2,d/2);
  s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+d-r);s.quadraticCurveTo(x+w,y+d,x+w-r,y+d);
  s.lineTo(x+r,y+d);s.quadraticCurveTo(x,y+d,x,y+d-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s}
function isoShape(g,r){ // forma de la L invertida centrada en su caja 1.5 x 2 (y hacia arriba = fondo del teclado)
  const pts=[[0,0],[1.5,0],[1.5,2],[.25,2],[.25,1],[0,1]].map(([a,b])=>[a,b]);
  // contracción simple para el hueco entre teclas
  const p=[[g,g],[1.5-g,g],[1.5-g,2-g],[.25+g,2-g],[.25+g,1-g],[g,1-g]].map(([a,b])=>new THREE.Vector2(a-.75,1-b));
  const s=new THREE.Shape();
  const n=p.length;
  for(let i=0;i<n;i++){const a=p[(i+n-1)%n],b=p[i],c=p[(i+1)%n];
    const v1=a.clone().sub(b).normalize().multiplyScalar(r),v2=c.clone().sub(b).normalize().multiplyScalar(r);
    const s1=b.clone().add(v1),s2=b.clone().add(v2);
    if(i===0)s.moveTo(s1.x,s1.y);else s.lineTo(s1.x,s1.y);
    s.quadraticCurveTo(b.x,b.y,s2.x,s2.y);}
  s.closePath();return s;
}
function wedge(geo,hBase,zFront,tanA){const p=geo.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<=0)continue;p.setY(i,y+(y/hBase)*(zFront-p.getZ(i))*tanA)}p.needsUpdate=true;geo.computeVertexNormals()}
function roundPoly(poly,r,m,ne){
  const n=poly.length,P=poly.map(q=>new THREE.Vector2(q[0],q[1])),C=[],out=[];
  for(let i=0;i<n;i++){const A=P[(i+n-1)%n],V=P[i],B=P[(i+1)%n],ra=Math.min(r,A.distanceTo(V)/2-1e-4,B.distanceTo(V)/2-1e-4);
    C.push([V.clone().add(A.clone().sub(V).normalize().multiplyScalar(ra)),V,V.clone().add(B.clone().sub(V).normalize().multiplyScalar(ra))])}
  for(let i=0;i<n;i++){const [p1,V,p2]=C[i];
    for(let j=0;j<=m;j++){const t=j/m,a=(1-t)*(1-t),b=2*(1-t)*t,c=t*t;out.push([a*p1.x+b*V.x+c*p2.x,a*p1.y+b*V.y+c*p2.y])}
    const q=C[(i+1)%n][0];for(let j=1;j<=ne;j++){const t=j/(ne+1);out.push([p2.x+(q.x-p2.x)*t,p2.y+(q.y-p2.y)*t])}}
  return out;
}
const rectPoly=(w,d,cz=0)=>[[w/2,-d/2+cz],[w/2,d/2+cz],[-w/2,d/2+cz],[-w/2,-d/2+cz]];
// niveles de la pared de la keycap (de abajo arriba): más niveles = canto superior redondeado y suave
const CAP_FX=[0,.18,.42,.66,.79,.855,.902,.95,.98,1],CAP_FY=[0,.2,.46,.7,.84,.91,.957,.985,.997,1],CAP_AO=[.10,.19,.34,.54,.73,.84,.93,.97,.99,1];
// malla de keycap: paredes desde la base hasta la cara superior + cara superior con dish (cilíndrico o esférico)
function buildCap(bot,top,c,H,tilt,dish,cyl,space=false){
  const N=bot.length,pos=[],uv=[],idx=[];
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;top.forEach(([x,z])=>{x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)});
  const hw=(x1-x0)/2,xc=(x0+x1)/2,tt=Math.tan(tilt);
  const hd=(z1-z0)/2;
  const yTop=(x,z,s)=>{
    const dx=(x-xc)/hw,dz=(z-c[1])/hd;
    // La barra espaciadora se curva hacia fuera de delante a atrás.
    const inset=space?-.052*(1-dz*dz):cyl?dish*(1-dx*dx):dish*(1-s*s);
    return H+tt*(c[1]-z)-inset;
  };
  const UV=(x,z)=>[(x-x0)/(x1-x0),1-(z-z0)/(z1-z0)];
  const FX=CAP_FX,FY=CAP_FY,AO=CAP_AO,ty=top.map(([x,z])=>yTop(x,z,1)),col=[];
  for(let j=0;j<FX.length;j++)for(let i=0;i<N;i++){const [bx,bz]=bot[i],[tx,tz]=top[i];pos.push(bx+(tx-bx)*FX[j],ty[i]*FY[j],bz+(tz-bz)*FX[j]);uv.push(i/N,FY[j]);col.push(AO[j],AO[j],AO[j])}
  for(let j=0;j<FX.length-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,u=(j+1)*N+i,v=(j+1)*N+(i+1)%N;idx.push(a,u,b,b,u,v)}
  const wallN=idx.length,base=pos.length/3,S=dish===0?[1]:!studioDetail()?[1,.8,.55,.28]:[1,.95,.88,.79,.68,.57,.46,.35,.25,.16,.08,.03];
  for(const sc of S)for(let i=0;i<N;i++){const x=c[0]+(top[i][0]-c[0])*sc,z=c[1]+(top[i][1]-c[1])*sc;pos.push(x,yTop(x,z,sc),z);uv.push(...UV(x,z));const a=1;col.push(a,a,a)}
  const ci=pos.length/3;pos.push(c[0],yTop(c[0],c[1],0),c[1]);uv.push(...UV(c[0],c[1]));col.push(1,1,1);
  for(let r=0;r<S.length-1;r++)for(let i=0;i<N;i++){const o=base+r*N+i,o2=base+r*N+(i+1)%N,n=base+(r+1)*N+i,n2=base+(r+1)*N+(i+1)%N;idx.push(o,n,o2,o2,n,n2)}
  const lr=base+(S.length-1)*N;for(let i=0;i<N;i++)idx.push(lr+i,ci,lr+(i+1)%N);
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);
  g.addGroup(0,wallN,1);g.addGroup(wallN,idx.length-wallN,0);g.computeVertexNormals();
  // Las dos superficies tienen UV independientes. Comparte las normales del labio
  // para que el reflejo pase de la pared a la cara superior sin un corte.
  const normals=g.attributes.normal,v=new THREE.Vector3(),w=new THREE.Vector3();
  for(let i=0;i<N;i++){
    const wall=base-N+i,face=base+i;
    v.fromBufferAttribute(normals,wall).add(w.fromBufferAttribute(normals,face)).normalize();
    normals.setXYZ(wall,v.x,v.y,v.z);normals.setXYZ(face,v.x,v.y,v.z)
  }
  return{geo:g,topY:yTop(c[0],c[1],0),topW:x1-x0,topD:z1-z0,c,
    surface:(x,z)=>yTop(c[0]+x,c[1]+z,Math.hypot(x/hw,z/hd))};
}
function capGeo(k,row){
  const P=PROF3[st.profile]||PROF3.cherry,g=.025,mm=1/19.05;
  const H=P.h[row]*mm,tilt=P.tl[row]*Math.PI/180,dish=P.dish*mm,segments=studioDetail()?8:4,ne=Math.max(3,Math.round((k.iso?2:Math.max(k.w,k.h))*(studioDetail()?6:3)));
  if(roundStockKey(k)){
    // Two semicircles joined by straight sides on modifiers.
    const n=studioDetail()?20:10;
    const ring=r=>Array.from({length:2*(n+1)},(_,i)=>{
      const side=i<=n?1:-1,t=(i%(n+1)/n-.5)*Math.PI;
      return [side*((k.w-1)/2+Math.cos(t)*r),side*Math.sin(t)*r]
    });
    const depth=.024,angle=tilt*.3;
    const cg=buildCap(ring(.463),ring(.411),[0,0],.46,angle,depth,false,k.id==="space");
    // Keep front legends usable when the user changes their position.
    const front={xc:0,zb:.463,zt:.411,yt:.46-Math.tan(angle)*.411,w:k.w-.44,wb:k.w-.38,wt:k.w-.5};
    return Object.assign(cg,{round:true,front,isoTopD:0,tilt:angle,dishD:k.id==="space"?0:depth,cyl:false})
  }
  let bot,top,c,isoTopD=0;
  if(k.iso){
    const L=(gx,gb,gf)=>[[-.75+gx,-1+gb],[.75-gx,-1+gb],[.75-gx,1-gf],[-.5+gx,1-gf],[-.5+gx,-gf],[-.75+gx,-gf]];
    bot=roundPoly(L(g,g,g),P.rb,segments,ne);top=roundPoly(L(g+P.ix,g+P.ib,g+P.fr),P.rt,segments,ne);c=[.12,-.3];isoTopD=1-2*g-P.ib-P.fr;
  }else{
    const R2=(ix,ib,fr)=>[[k.w/2-ix,-k.h/2+ib],[k.w/2-ix,k.h/2-fr],[-k.w/2+ix,k.h/2-fr],[-k.w/2+ix,-k.h/2+ib]];
    bot=roundPoly(R2(g,g,g),P.rb,segments,ne);top=roundPoly(R2(g+P.ix,g+P.ib,g+P.fr),P.rt,segments,ne);c=[0,(P.ib-P.fr)/2];
  }
  const cg=buildCap(bot,top,c,H,tilt,dish,P.cyl&&!k.iso&&k.h<2,k.id==="space");cg.isoTopD=isoTopD;cg.tilt=tilt;cg.dishD=k.id==="space"?0:dish;cg.cyl=P.cyl&&!k.iso&&k.h<2;
  { // geometría de la cara frontal (para las leyendas impresas en el frontal)
    const zb=(k.iso?1:k.h/2)-g,zt=zb-P.fr,yt=H+Math.tan(tilt)*(c[1]-zt)-(k.id==="space"?0:(P.cyl&&!k.iso&&k.h<2)?dish:0);
    const wb=(k.iso?1.25:k.w)-2*g,wt=wb-2*P.ix;cg.front={xc:k.iso?.125:0,zb,zt,yt,w:(wb+wt)/2,wb,wt}}
  return cg;
}
// Double injection: use wall height (not world Y) so the boundary follows
// the sculpted crown, including the ISO return. One existing wall draw call.
function puddingWall(cap,led){
  const mat=new THREE.MeshStandardMaterial({color:cap,roughness:.44,transparent:true,
    emissive:led||0,envMapIntensity:.52,vertexColors:true});
  mat.name="pudding-diffuser";
  mat.customProgramCacheKey=()=>"pudding-wall-v2";
  mat.onBeforeCompile=shader=>{
    shader.vertexShader="varying vec3 vSkirt;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n vSkirt=vec3(position.x,uv.y,position.z);");
    shader.fragmentShader="varying vec3 vSkirt;\n"+shader.fragmentShader.replace(
      "#include <color_fragment>",`
        #include <color_fragment>
        // Local space, in key pitches. A single LED spreads into the skirt.
        // Corners and the ends of the stabilised keys receive less direct light.
        float y=vSkirt.y;
        float lower=1.0-smoothstep(.631,.669,y);
        float radius2=dot(vSkirt.xz,vSkirt.xz);
        float spread=1.0/(1.0+2.9*max(0.,radius2-.15));
        float scatter=smoothstep(.0,.26,y)*(1.0-smoothstep(.29,.718,y));
        float lip=1.0-smoothstep(.025,.11,y);
        float frost=.34+.17*y+.075*lip;
        vec3 milk=vec3(.89,.94,1.)*frost;
        diffuseColor.rgb=mix(diffuseColor.rgb,milk,lower);
        diffuseColor.a=mix(1.,.715+.12*lip+.13*(1.-spread)+.09*y,lower);
        totalEmissiveRadiance*=lower*(.115+.19*scatter+spread*(.24+.61*scatter));
      `)
  };
  return mat
}
/* artisans en 3D: resina esculpida encima de la keycap.
   - cada capa rellena sale de la superficie de la tecla (nada flota) y las de encima sobresalen un poco más
   - los trazos (bigotes, nervios de alas, bocas) son cordones redondos que siguen el dibujo
   - los brillos semitransparentes se pintan encima como barniz
   - todo sigue la inclinación de la fila (perfiles esculpidos) y el hueco del dish */
const ART3=new Map();
function artShapes(a){
  if(ART3.has(a.id))return ART3.get(a.id);
  const ld=new THREE.SVGLoader(),ctx=document.createElement("canvas").getContext("2d");
  const out=a.L.map(([d,c,o])=>{
    let kind=!/Z/i.test(d)?"stroke":o?"gloss":"fill";
    if(kind==="fill"&&c.toLowerCase()===String(a.base).toLowerCase())kind="inlay";
    const data=ld.parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${d}" fill-rule="evenodd"/></svg>`);
    const p2=new Path2D(d),pts=[];data.paths.forEach(q=>q.subPaths.forEach(sp=>pts.push(sp.getPoints(24))));
    const inside=(x,y)=>ctx.isPointInPath(p2,x,y,"evenodd");
    return{kind,c,d,o:o||1,shapes:kind==="stroke"?null:data.paths.flatMap(q=>THREE.SVGLoader.createShapes(q)),pts,inside}});
  ART3.set(a.id,out);return out;
}
// Pulido de resina: celdas de esmalte con borde de metal, sin inflar cada
// dibujo sobre una cuadrícula. Se conservan las perforaciones del vector.
function addArt3D(mesh,a,cg,inside){
  const [vw,vh]=a.vb||[100,100],rot=!!a.vb&&cg.topD>cg.topW*1.2,TW=rot?cg.topD:cg.topW,TD=rot?cg.topW:cg.topD,sc=Math.min(TW/vw,TD/vh)*(inside?.86:.94),L=artShapes(a);
  const G0=new THREE.Group();G0.position.set(cg.c[0],inside?cg.topY*.57:cg.topY,cg.c[1]);G0.rotation.x=(cg.tilt||0)*(inside?.55:1);mesh.add(G0); // dentro: la figura queda encapsulada a media altura
  const G=new THREE.Group();if(rot)G.rotation.y=Math.PI/2;G0.add(G);
  const dishD=inside?0:(cg.dishD||0),hw=TW/2,hd=TD/2;
  const capAt=(x,y)=>{const lx=(x-vw/2)*sc/hw,lz=(y-vh/2)*sc/hd;return dishD*Math.min(1,cg.cyl?lx*lx:lx*lx+lz*lz)}; // altura de la cara de la tecla bajo el punto
  let nFill=0;
  const detailed=studioDetail(),base=inside?.046:dishD+.038,step=.008,tops=[];
  const resin=c=>detailed?new THREE.MeshPhysicalMaterial({
    color:c,roughness:.24,clearcoat:.85,clearcoatRoughness:.14,ior:1.48,envMapIntensity:1.05
  }):new THREE.MeshStandardMaterial({color:c,roughness:.28,envMapIntensity:.85});
  const edge=new THREE.MeshStandardMaterial({color:lum(a.base)<.32?0xe1b876:0xb88a63,metalness:.8,roughness:.28,envMapIntensity:1.35});
  const hAt=(x,y,upto)=>{
    let h=null;
    for(let j=0;j<upto;j++)if(L[j].kind==="fill"&&L[j].inside(x,y))h=Math.max(h??0,tops[j]);
    return h
  };
  L.forEach((ly,i)=>{
    if(ly.kind==="fill"){
      const hTop=tops[i]=base+step*nFill++;
      const bt=.003/sc,bs=.0038/sc;
      const geo=new THREE.ExtrudeGeometry(ly.shapes,{depth:(hTop+.005)/sc-2*bt,
        bevelEnabled:true,bevelThickness:bt,bevelSize:bs,bevelSegments:detailed?3:1,curveSegments:detailed?20:10});
      geo.rotateX(Math.PI/2);geo.scale(sc,sc,sc);geo.translate(-vw/2*sc,hTop-bt*sc,-vh/2*sc);
      const mat=resin(ly.c),m=new THREE.Mesh(geo,detailed?[mat,edge]:mat);
      m.castShadow=!inside;m.receiveShadow=true;m.renderOrder=2;G.add(m);
      return}
    // puntos de apoyo: encima de la capa que tenga debajo o, si no hay ninguna, sobre la propia tecla
    const sup=(x,y)=>{const h=hAt(x,y,i);return h==null?capAt(x,y):h};
    if(ly.kind==="stroke"){
      const r=.71*sc;
      ly.pts.forEach(pp=>{if(pp.length<2)return;// Include intermediate supports even on straight SVG segments.
        const points=[pp[0]];
        for(let j=1;j<pp.length;j++){
          const count=Math.ceil(pp[j].distanceTo(pp[j-1])/(detailed?3:6));
          for(let t=1;t<=count;t++)points.push(pp[j-1].clone().lerp(pp[j],t/count))
        }
        if(points.length<2)return;
        const v=points.map(q=>new THREE.Vector3((q.x-vw/2)*sc,sup(q.x,q.y)+r*.26,(q.y-vh/2)*sc));
        const curve=new THREE.CatmullRomCurve3(v,false,"centripetal",.2);
        const tg=new THREE.TubeGeometry(curve,Math.max(8,v.length*2),r,detailed?8:5,false);
        const m=new THREE.Mesh(tg,resin(ly.c));m.castShadow=true;G.add(m);
        for(const e of[v[0],v[v.length-1]]){const cap=new THREE.Mesh(new THREE.SphereGeometry(r,detailed?10:6,detailed?6:4),m.material);cap.position.copy(e);G.add(cap)}});
      return}
    // brillo / barniz semitransparente encima
    const geo=new THREE.ShapeGeometry(ly.shapes,24);geo.rotateX(Math.PI/2);geo.scale(sc,sc,sc);
    const pos=geo.attributes.position;
    for(let q=0;q<pos.count;q++){const x=pos.getX(q)/sc,y=pos.getZ(q)/sc;pos.setXYZ(q,(x-vw/2)*sc,sup(x,y)+.0035,(y-vh/2)*sc)}
    geo.computeVertexNormals();
    const m=new THREE.Mesh(geo,ly.kind==="inlay"?new THREE.MeshStandardMaterial({color:new THREE.Color(ly.c),roughness:.55,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2})
      :new THREE.MeshPhysicalMaterial({color:new THREE.Color(ly.c),transparent:true,opacity:ly.o*.85,roughness:.12,clearcoat:1,depthWrite:false,side:THREE.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2}));
    G.add(m)});
  // Low relief stone set into the centre of the enamel. Flat normals keep
  // each facet visible without refraction, a cube camera or a texture.
  const stone={sakura:[50,50,5.6,0xffcb71],star:[50,52,7,0xfff2bb],moon:[78,26,3.8,0xbce9ff]}[a.id];
  if(stone){
    const [x,y,r,c]=stone,h=hAt(x,y,L.length)??0;
    const gem=new THREE.CylinderGeometry(.49*r*sc,r*sc,.55*r*sc,8,1);
    const jewel=new THREE.Mesh(gem,new THREE.MeshStandardMaterial({color:c,
      flatShading:true,metalness:.37,roughness:.14,envMapIntensity:1.55}));
    jewel.name="artisan-jewel";jewel.position.set((x-vw/2)*sc,h+.24*r*sc,(y-vh/2)*sc);
    G.add(jewel);
    if(detailed){
      const rim=new THREE.Mesh(new THREE.TorusGeometry(r*sc,r*sc*.11,5,16),edge);
      rim.rotation.x=Math.PI/2;rim.position.set(jewel.position.x,h,jewel.position.z);G.add(rim)
    }
  }
}
/* las texturas de las leyendas se guardan entre reconstrucciones: cambiar el color de la carcasa, el peso o el fondo no las vuelve a dibujar
   (es lo más caro de cada reconstrucción). Se reconocen por todo lo que cambia su dibujo; las menos usadas se liberan. */
const LEGC=new Map();
function carbonStock(){
  return st.caseModel==="Akko 5075 V5 TMR"&&st.capMat==="ABS"&&st.legendPos==="front"&&!st.customBase
}
function legendTextureC(k,top,leg,cg,art){
  const sig=[studioDetail(),carbonStock(),!!cg.round,k.id,k.x,k.y,k.w,k.h,k.iso?1:0,top,leg,cg.topW,cg.topD,cg.isoTopD,art?[art.id,art.el?1:0,art.print?1:0].join(","):"",art?"":JSON.stringify(keyLegend(k)),
    st.legendPos,st.ks,st.kanaCol,st.pat.id!=="none"?[st.pat.id,st.pat.col,st.pat.op,KB_WH].join(","):"",document.fonts?document.fonts.status:""].join("|");
  let t=LEGC.get(sig);(K3.legUsed||(K3.legUsed=new Set())).add(sig);if(t){LEGC.delete(sig);LEGC.set(sig,t);return t}
  t=legendTexture(k,top,leg,cg,art);t.userData.keep=1;LEGC.set(sig,t);
  if(LEGC.size>(K3.cmp?232:LOWMEM?112:180)){const [k0,t0]=LEGC.entries().next().value;LEGC.delete(k0);t0.dispose()}
  return t}
function legendTexture(k,top,leg,cg,art){
  const PX=studioDetail()?384:192,cw=Math.max(48,Math.round(cg.topW*PX)),ch=Math.max(48,Math.round(cg.topD*PX)); // más píxeles: leyendas y estampados nítidos de cerca
  const cv=document.createElement("canvas");cv.width=cw;cv.height=ch;const c=cv.getContext("2d");
  c.fillStyle=top;c.fillRect(0,0,cw,ch);
  if(!art&&cg.round&&c.roundRect&&top!=="#000000"){
    c.beginPath();c.roundRect(2,2,cw-4,ch-4,ch/2);
    c.strokeStyle="rgba(226,224,205,.36)";c.lineWidth=PX*.013;c.stroke()
  }
  if(!art&&carbonStock()&&studioDetail()&&top!=="#000000"&&!st.keyOv[k.id]){
    // Deterministic fibres in the existing cached texture, no extra draw call.
    let seed=1+Math.round(k.x*37+k.y*503);
    const rand=()=>((seed=seed*16807%2147483647)/2147483647);
    c.save();
    for(let i=0;i<cw*ch/360;i++){
      const x=rand()*cw,y=rand()*ch;
      c.setTransform(1,0,0,1,x,y);c.rotate(rand()*Math.PI);
      c.fillStyle=rand()<.48?"rgba(230,235,244,.064)":"rgba(0,0,0,.24)";
      c.fillRect(-10,-5,9+rand()*25,3+rand()*12)
    }
    c.restore()
  }
  if(art&&!art.img&&!art.print){ // resina: el color tiene profundidad, más claro en el centro y más denso en los bordes
    const g2=c.createRadialGradient(cw*.45,ch*.4,Math.min(cw,ch)*.08,cw/2,ch/2,Math.max(cw,ch)*.75);g2.addColorStop(0,shade(top,.16));g2.addColorStop(.6,top);g2.addColorStop(1,shade(top,-.22));c.fillStyle=g2;c.fillRect(0,0,cw,ch);
    let sd=(k.id.length*7919)%2147483647||1;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
    for(let i=0;i<cw*ch/900;i++){c.fillStyle=`rgba(255,255,255,${.05+rnd()*.16})`;const r=.6+rnd()*1.3;c.beginPath();c.arc(rnd()*cw,rnd()*ch,r,0,7);c.fill()}}
  if(!art&&top!=="#000000"&&st.pat.id!=="none"){const PP=128,pc=patCanvas(KB_WH[0],KB_WH[1],PP);if(pc){const w2=k.iso?1.5:k.w,h2=k.iso?2:k.h;c.globalAlpha=st.pat.op;c.drawImage(pc,k.x*PP,k.y*PP,w2*PP,h2*PP,0,0,cw,ch);c.globalAlpha=1}}
  if(art&&art.print){const [vw,vh]=art.vb||[100,100],ah=k.iso?Math.round(cg.isoTopD*PX):ch,sc=Math.min(cw/vw,ah/vh)*.9;
    c.save();c.translate((cw-vw*sc)/2,(ah-vh*sc)/2);c.scale(sc,sc);c.lineCap="round";c.lineJoin="round";
    art.L.forEach(([d,col,o])=>{const p2=new Path2D(d);c.globalAlpha=o||1;if(/Z/i.test(d)){c.fillStyle=col;c.fill(p2,"evenodd")}else{c.strokeStyle=col;c.lineWidth=4;c.stroke(p2)}});c.restore();c.globalAlpha=1}
  else if(art){if(art.img&&art.el){const m=Math.max(cw/art.el.width,ch/art.el.height),w=art.el.width*m,h=art.el.height*m;c.drawImage(art.el,(cw-w)/2,(ch-h)/2,w,h)}}
  const L=art?null:keyLegend(k);
  if(L){
    const ctr=st.legendPos==="center",ah=k.iso?Math.round(cg.isoTopD*PX):ch,pad=PX*.09,cx=cw/2,cy=ah/2;
    const LF=legFont(),font=(s,w)=>`${w||500} ${Math.round(s)}px ${LF}`;
    const put=(s,x,y,size,al,w,op)=>{c.font=font(size,w);c.textAlign=al||"left";c.globalAlpha=op||1;c.fillStyle=leg;c.fillText(s,x,y);c.globalAlpha=1};
    const alt=s=>{if(!s)return;if(L.k)put(s,cw-pad,pad+PX*.15,PX*.14,"right",500,.72);else put(s,cw-pad,ah-pad,PX*.17,"right",500,.72)};
    const kput=(s,x,y,size,al,op)=>{c.font=`500 ${Math.round(size)}px ${KFONT}`;c.textAlign=al;c.globalAlpha=op||1;c.fillStyle=st.kanaCol||leg;c.fillText(s,x,y);c.globalAlpha=1};
    if(L.k&&st.legendPos!=="front"){if(st.legendPos==="top")kput(L.k,pad,ah-pad,PX*.2,"left",.92);else kput(L.k,cw-pad,ah-pad,PX*.21,"right",.92)}
    const top=st.legendPos==="top",front=st.legendPos==="front";
    if(front){} // la leyenda va en la cara frontal (frontLegend), la parte de arriba queda lisa
    else if(L.t==="icon"){const p2=LEG_ICONS[L.m];if(p2){const sz=Math.min(ah*.42,PX*.34),x0=top||L.m==="dash"?cx-sz/2:pad,y0=top?pad*.6:L.m==="dash"?cy-sz/2:pad*.6;
      c.save();c.translate(x0,y0);c.scale(sz/100,sz/100);c.fillStyle=leg;c.fill(new Path2D(p2),"evenodd");c.restore()}}
    else if(L.t==="kana")kput(L.m,cx,cy+PX*.12,PX*.34,"center");
    else if(top&&L.t==="letter"){put(L.b,cx,pad+PX*.26,PX*.27,"center",600);alt(L.a)}
    else if(top&&L.t==="sym"){if(L.s){put(L.s,cx,pad+PX*.2,PX*.2,"center");put(L.b,cx,pad+PX*.43,PX*.2,"center")}else put(L.b,cx,pad+PX*.26,PX*.26,"center");alt(L.a)}
    else if(top&&L.t==="mod"){let fs=PX*(symbolLegend(L.m)?.28:.16);c.font=font(fs);const w=c.measureText(L.m).width;if(w>cw-2*pad)fs=Math.max(PX*.1,fs*(cw-2*pad)/w);put(L.m,cx,pad+fs*1.1,fs,"center")}
    else if(L.t==="arrow")put(L.m,cx,cy+PX*.11,PX*.32,"center",600);
    else if(L.t==="art"){c.font=font(PX*.46,700);const w=c.measureText(L.m).width;put(L.m,cx,cy+PX*.16,PX*.46*Math.min(1,(cw-pad)/w),"center",700)}
    else if(L.t==="letter"){if(ctr)put(L.b,cx,cy+PX*.1,PX*.3,"center",600);else put(L.b,pad,pad+PX*.24,PX*.28,"left",600);alt(L.a)}
    else if(L.t==="sym"){
      if(ctr){if(L.s){put(L.s,cx,cy-PX*.03,PX*.22,"center");put(L.b,cx,cy+PX*.24,PX*.22,"center")}else put(L.b,cx,cy+PX*.1,PX*.28,"center")}
      else{if(L.s){put(L.s,pad,pad+PX*.2,PX*.22);put(L.b,pad,ah-pad,PX*.22)}else put(L.b,pad,pad+PX*.24,PX*.28)}
      alt(L.a)}
    else{
      let fs=PX*(symbolLegend(L.m)?.3:.17);const maxW=cw-2*pad,words=L.m.split(" ");c.font=font(fs);let lines=[L.m];
      if(c.measureText(L.m).width>maxW&&words.length>1)lines=[words[0],words.slice(1).join(" ")];
      const lw=Math.max(...lines.map(s=>c.measureText(s).width));if(lw>maxW)fs=Math.max(PX*.11,fs*maxW/lw);
      lines.forEach((s,i)=>{if(ctr)put(s,cx,cy+fs*.35+(i-(lines.length-1)/2)*fs*1.25,fs,"center");else put(s,pad,pad+fs+i*fs*1.25,fs)});
    }
  }
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=Math.min(16,K3.r.capabilities.getMaxAnisotropy());
  return tx;
}
function knobTextures(){ // relieve del moleteado y cepillado circular de la tapa (compartidos)
  if(K3.knobTex)return K3.knobTex;
  const a=document.createElement("canvas");a.width=1024;a.height=8;const c=a.getContext("2d");
  for(let i=0;i<1024;i++){const v=128+100*Math.sin(i/1024*Math.PI*2*120);c.fillStyle=`rgb(${v},${v},${v})`;c.fillRect(i,0,1,8)}
  const knurl=new THREE.CanvasTexture(a);knurl.wrapS=THREE.RepeatWrapping;
  const b=document.createElement("canvas");b.width=b.height=256;const d=b.getContext("2d");d.fillStyle="#c9ccd2";d.fillRect(0,0,256,256);
  for(let r2=4;r2<128;r2+=1.2){const tone=137+Math.round(98*Math.sin(r2*17));d.strokeStyle=`rgba(${tone},${tone},${tone},.19)`;d.beginPath();d.arc(128,128,r2,0,Math.PI*2);d.stroke()}
  const brushed=new THREE.CanvasTexture(b);brushed.encoding=THREE.sRGBEncoding;
  knurl.userData.keep=brushed.userData.keep=1;return(K3.knobTex={knurl,brushed})}
function frontLegend(k,cg,col,glow){ // plano pegado a la cara frontal de la keycap con la leyenda
  const L=keyLegend(k);if(!L||!cg.front)return null;const F=cg.front;
  let s2=L.t==="mod"?L.m:L.t==="sym"?(L.s?L.s+" "+L.b:L.b):L.t==="letter"?L.b:L.m;if(!s2)return null;if(L.k)s2+=" "+L.k;
  const len=Math.hypot(F.yt,F.zb-F.zt),PX=320,cv=document.createElement("canvas");cv.width=Math.max(32,Math.round(F.w*PX));cv.height=Math.max(16,Math.round(len*PX));
  const c=cv.getContext("2d"),FF=(L.k||L.t==="kana")?KFONT:legFont();let fs=cv.height*(symbolLegend(s2)?.6:.36);c.font=`700 ${fs}px ${FF}`;const tw=c.measureText(s2).width;if(tw>cv.width*.8){fs*=cv.width*.8/tw;c.font=`700 ${fs}px ${FF}`}
  c.textAlign="center";c.textBaseline="middle";c.fillStyle=col;
  if(L.t==="icon"){
    const d=LEG_ICONS[L.m];if(!d)return null;
    const size=Math.min(cv.width*.6,cv.height*.58);
    c.translate((cv.width-size)/2,(cv.height-size)/2);c.scale(size/100,size/100);
    c.fill(new Path2D(d),"evenodd")
  }else c.fillText(s2,cv.width/2,cv.height*.5);
  const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;tx.anisotropy=8;
  const mat=new THREE.MeshStandardMaterial({map:tx,transparent:true,depthWrite:false,roughness:.6,polygonOffset:true,polygonOffsetFactor:-2});
  if(glow){mat.emissive=new THREE.Color(0xffffff);mat.emissiveMap=tx;mat.emissiveIntensity=.9}
  // malla que sigue la curva real de la pared frontal (mismos niveles que buildCap) para que no quede enterrada
  const FX=CAP_FX,FY=CAP_FY,pos=[],uv=[],idx=[],th=Math.atan2(F.zb-F.zt,F.yt),oy=Math.sin(th)*.006,oz=Math.cos(th)*.006;
  FX.forEach((fx,j)=>{const z=F.zb+(F.zt-F.zb)*fx,y=F.yt*FY[j],hw=(F.wb/2+(F.wt-F.wb)/2*fx)*.86;
    pos.push(F.xc-hw,y+oy,z+oz,F.xc+hw,y+oy,z+oz);uv.push(.07,FY[j]*.92+.04,.93,FY[j]*.92+.04)});
  for(let j=0;j<FX.length-1;j++){const a2=j*2;idx.push(a2,a2+1,a2+2,a2+1,a2+3,a2+2)}
  const gg=new THREE.BufferGeometry();gg.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));gg.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));gg.setIndex(idx);gg.computeVertexNormals();
  return new THREE.Mesh(gg,mat)}
function caseMaterial(){
  const col=new THREE.Color(st.caseColor),m=st.material;
  const o={color:col,metalness:.1,roughness:.6};
  if(m==="alu")Object.assign(o,{metalness:.67,roughness:.36});
  if(m==="ecoat")Object.assign(o,{metalness:.05,roughness:.88});
  if(m==="abs")Object.assign(o,{metalness:0,roughness:.55});
  if(m==="brass")Object.assign(o,{metalness:.95,roughness:.18});
  if(m==="pc")Object.assign(o,{metalness:0,roughness:.3,transparent:true,opacity:.62});
  if(m==="acr")Object.assign(o,{metalness:0,roughness:.05,transparent:true,opacity:.38});
  if(m==="wood")Object.assign(o,{metalness:0,roughness:.55,map:woodTexture()});
  o.envMapIntensity=((m==="alu"||m==="brass")?.9:.45)*(1-.45*lum(st.caseColor)); // los colores claros no se queman
  if(m==="alu"||m==="ecoat"){Object.assign(o,{clearcoat:m==="alu"?.32:.12,clearcoatRoughness:m==="alu"?.38:.7});return new THREE.MeshPhysicalMaterial(o)} // capa de óxido sellada del anodizado: brillo suave que marca las formas aunque la carcasa sea negra
  return new THREE.MeshStandardMaterial(o);
}
function rgbTexture(){const t=new THREE.CanvasTexture(rgbCanvas(512,96));t.encoding=THREE.sRGBEncoding;return t}
function pcbTexture(W,H){
  const PX=48,cv=document.createElement("canvas");cv.width=Math.round(W*PX);cv.height=Math.round(H*PX);const c=cv.getContext("2d");
  c.fillStyle="#123a28";c.fillRect(0,0,cv.width,cv.height);c.strokeStyle="#1f5a3e";c.lineWidth=2;
  for(let i=0;i<60;i++){c.beginPath();let x=Math.random()*cv.width,y=Math.random()*cv.height;c.moveTo(x,y);for(let j=0;j<4;j++){if(j%2)x+=(Math.random()-.5)*160;else y+=(Math.random()-.5)*120;c.lineTo(x,y)}c.stroke()}
  c.fillStyle="#c9a24a";for(let i=0;i<220;i++)c.fillRect(Math.random()*cv.width,Math.random()*cv.height,3,3);
  c.fillStyle="#0b0b0b";for(let i=0;i<6;i++)c.fillRect(Math.random()*(cv.width-60),Math.random()*(cv.height-40),40+Math.random()*30,22+Math.random()*16);
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;return t;
}
function plateAO(keys,W,H,cw,cd,pad,padT,col){
  const w=cw-.2,d=cd-.2,PX=studioDetail()?80:40;
  const key=[W,H,cw,cd,pad,padT,col,PX,st.view,keys.map(k=>k.dev?"":[k.x,k.y,k.w,k.h,k.iso?1:0].join(",")).join(";")].join("|");
  plateAO.c=plateAO.c||new Map();let cv=plateAO.c.get(key); // la sombra de la placa solo cambia si cambia el layout o el color: se reutiliza
  if(!cv){cv=plateAOdraw(keys,w,d,cw,cd,pad,padT,W,H,col,PX);plateAO.c.set(key,cv);if(plateAO.c.size>12)plateAO.c.delete(plateAO.c.keys().next().value)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.repeat.set(1/w,1/d);t.offset.set(.5,.5);t.anisotropy=8;return t}
function plateAOdraw(keys,w,d,cw,cd,pad,padT,W,H,col,PX){
  const cv=document.createElement("canvas");cv.width=Math.round(w*PX);cv.height=Math.round(d*PX);const c=cv.getContext("2d");
  c.fillStyle=col;c.fillRect(0,0,cv.width,cv.height);
  const X=x=>(x/w+.5)*cv.width,Y=z=>(z/d+.5)*cv.height;
  c.save();c.shadowColor="rgba(0,0,0,.6)";c.shadowBlur=PX*.28;c.fillStyle="rgba(0,0,0,.3)";
  const rect=(x,z,kw,kh)=>c.fillRect(X(x+.1),Y(z+.1),(kw-.2)*PX,(kh-.2)*PX);
  for(const k of keys){if(k.dev)continue;const x0=-cw/2+pad+k.x,z0=-cd/2+padT+k.y;
    if(st.view==="switches"){
      const x=x0+(k.iso?.875:k.w/2),z=z0+k.h/2;
      rect(x-.5,z-.5,1,1);
      if(hasStab(k))for(const sign of [-1,1]){
        const off=sign*stabOffset(k);
        if(k.h>=2)rect(x-.48,z+off-.28,.96,.56);
        else rect(x+off-.28,z-.48,.56,.96)
      }
    }else if(k.iso){rect(x0,z0,1.5,1);rect(x0+.25,z0+1,1.25,1)}else rect(x0,z0,k.w,k.h)}
  c.restore();
  const gap=openingGap(st),hx=X(-cw/2+pad-gap),hz=Y(-cd/2+padT-gap),hw=(W+2*gap)*PX,hh=(H+2*gap)*PX,e=PX*.4;
  const lg2=(x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,"rgba(0,0,0,.5)");g.addColorStop(1,"rgba(0,0,0,0)");return g};
  c.fillStyle=lg2(hx,0,hx+e,0);c.fillRect(hx,hz,e,hh);c.fillStyle=lg2(hx+hw,0,hx+hw-e,0);c.fillRect(hx+hw-e,hz,e,hh);
  c.fillStyle=lg2(0,hz,0,hz+e);c.fillRect(hx,hz,hw,e);c.fillStyle=lg2(0,hz+hh,0,hz+hh-e);c.fillRect(hx,hz+hh-e,hw,e);
  return cv}
/* superficie de mesa en 3D (madera, alfombrilla, mármol…): textura procedural que recibe sombras y se funde con el fondo */
function deskTexture(kind){const random=studioRandom(731),N=1024,cv=document.createElement("canvas");cv.width=cv.height=N;const c=cv.getContext("2d"),R=(a,b)=>a+random()*(b-a);
  const noise=(amt,alpha)=>{const im=c.getImageData(0,0,N,N),d=im.data;for(let i=0;i<d.length;i+=4){const n=(random()-.5)*amt;d[i]+=n;d[i+1]+=n;d[i+2]+=n;if(alpha)d[i+3]=255}c.putImageData(im,0,0)};
  if(kind==="wood"||kind==="walnut"){const base=kind==="wood"?["#8a5f3c","#7a5232","#94683f","#6f4a2d"]:["#3d2719","#33200f","#47301f","#2c1b10"];const pw=N/4;
    for(let p=0;p<4;p++){c.fillStyle=base[p%base.length];c.fillRect(p*pw,0,pw,N);c.save();c.beginPath();c.rect(p*pw,0,pw,N);c.clip();
      for(let i=0;i<70;i++){const x=p*pw+R(0,pw),w=R(.6,3.2);c.strokeStyle=`rgba(${kind==="wood"?"40,22,8":"10,5,2"},${R(.05,.22)})`;c.lineWidth=w;c.beginPath();c.moveTo(x,0);
        for(let y=0;y<=N;y+=32)c.lineTo(x+Math.sin(y/R(60,140)+i)*R(2,7),y);c.stroke()}
      if(random()<.7){const ky=R(100,N-100),kx=p*pw+R(20,pw-20);for(let r=26;r>2;r-=4){c.strokeStyle=`rgba(30,15,5,${.08})`;c.lineWidth=2;c.beginPath();c.ellipse(kx,ky,r*.55,r*1.6,0,0,Math.PI*2);c.stroke()}}
      c.restore();c.fillStyle="rgba(0,0,0,.35)";c.fillRect(p*pw,0,2,N)}
    noise(14)}
  else if(kind==="mat"){c.fillStyle="#1c1d20";c.fillRect(0,0,N,N);noise(18);for(let i=0;i<N;i+=3){c.fillStyle=`rgba(255,255,255,${R(0,.025)})`;c.fillRect(0,i,N,1)}}
  else if(kind==="felt"){
    c.fillStyle="#2f5a42";c.fillRect(0,0,N,N);noise(26);
    if(studioDetail()){
      c.lineWidth=.85;
      for(let j=0;j<32000;j++){
        const x=R(0,N),y=R(0,N),a=R(0,Math.PI),length=R(2,8);
        c.strokeStyle=j%2?"rgba(150,185,132,.12)":"rgba(17,44,36,.19)";
        c.beginPath();c.moveTo(x,y);c.lineTo(x+Math.cos(a)*length,y+Math.sin(a)*length);c.stroke()
      }
    }
  }
  else if(kind==="marble"){c.fillStyle="#efedea";c.fillRect(0,0,N,N);c.filter="blur(1.5px)";
    for(let i=0;i<14;i++){c.strokeStyle=`rgba(120,118,115,${R(.08,.3)})`;c.lineWidth=R(.8,3.5);c.beginPath();let x=R(0,N),y=0;c.moveTo(x,y);while(y<N){x+=R(-40,40);y+=R(20,60);c.lineTo(x,y)}c.stroke()}
    c.filter="none";noise(8)}
  else{c.fillStyle="#e9e8e4";c.fillRect(0,0,N,N);noise(6)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;return t}
function updateDesk(){if(!K3.ok)return;const kind=(BGS[st.bg]||[])[3]||"",key=kind+":"+studioDetail();if(updateDesk.kind===key)return;updateDesk.kind=key;
  if(K3.desk){K3.scene.remove(K3.desk);K3.desk.geometry.dispose();K3.desk.material.map&&K3.desk.material.map.dispose();K3.desk.material.dispose();K3.desk=null}
  if(K3.floor)K3.floor.visible=!kind;if(!kind){K3.dirty=true;return}
  const map=deskTexture(kind),rep={wood:2.2,walnut:2.2,mat:6,felt:5,marble:1.6,studio:3}[kind]||2;map.repeat.set(rep,rep);
  const m=new THREE.Mesh(new THREE.PlaneGeometry(64,64),new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:{wood:.62,walnut:.5,mat:.95,felt:.98,marble:.25,studio:.85}[kind],metalness:0,envMapIntensity:kind==="marble"?.8:.35}));
  m.material.onBeforeCompile=sh=>{sh.vertexShader=sh.vertexShader.replace("#include <common>","#include <common>\nvarying vec2 vDeskP;").replace("#include <begin_vertex>","#include <begin_vertex>\nvDeskP=position.xy;");
    sh.fragmentShader=sh.fragmentShader.replace("#include <common>","#include <common>\nvarying vec2 vDeskP;").replace("#include <output_fragment>","diffuseColor.a*=1.0-smoothstep(11.0,27.0,length(vDeskP*vec2(1.0,1.25)));\n#include <output_fragment>")};
  if(studioDetail()){
    // The same grain drives colour and microrelief. Keep polished surfaces flat.
    const relief={wood:.036,walnut:.028,mat:.016,felt:.027}[kind];
    if(relief){m.material.bumpMap=map;m.material.bumpScale=relief}
  }
  lightSurfaces(m);
  m.rotation.x=-Math.PI/2;m.position.y=-.004;m.renderOrder=-3;K3.scene.add(m);K3.desk=m;K3.r.shadowMap.needsUpdate=true;K3.dirty=true}
function loadArtImg(a){ // imagen de un artisan propio como elemento <img> (cacheado)
  if(!a||!a.img)return a;if(!loadArtImg.c)loadArtImg.c=new Map();
  let im=loadArtImg.c.get(a.id);if(!im){im=new Image();im.src=a.img;loadArtImg.c.set(a.id,im);im.onload=()=>schedule3D()}
  return Object.assign({},a,{el:im.complete&&im.naturalWidth?im:null});
}
function badgeTexture(text,style,w,h){ // textura de la placa: lisa con bisel o con el texto del usuario (nunca logos de marca)
  const PX=256,cv=document.createElement("canvas");cv.width=Math.round(w*PX);cv.height=Math.round(h*PX);const c=cv.getContext("2d");
  const base={silver:"#d7d9de",gold:"#d6b25a",black:"#1b1c1f",printed:"rgba(0,0,0,0)",light:"#f4f4f6",lightg:"#121315"}[style]||"#d7d9de";
  if(style!=="printed"){const g=c.createLinearGradient(0,0,cv.width,cv.height);g.addColorStop(0,shade(base,.18));g.addColorStop(.5,base);g.addColorStop(1,shade(base,-.18));c.fillStyle=g;c.fillRect(0,0,cv.width,cv.height)}
  if(text){let fs=cv.height*.55;c.font=`700 ${fs}px ${FONT}`;const tw=c.measureText(text).width;if(tw>cv.width*.86){fs*=cv.width*.86/tw;c.font=`700 ${fs}px ${FONT}`}
    c.textAlign="center";c.textBaseline="middle";
    const ink=style==="black"?"#c9ccd2":style==="printed"?(lum(st.caseColor)>.55?"#2a2b2f":"#d9dce2"):style==="light"?"#7a5cff":style==="lightg"?"#44d62c":shade(base,-.55);
    if(style!=="printed"&&style!=="light"&&style!=="lightg"){c.fillStyle="rgba(255,255,255,.35)";c.fillText(text,cv.width/2+1,cv.height/2+1)}
    c.fillStyle=ink;c.fillText(text,cv.width/2,cv.height/2)}
  else if(style!=="printed"){c.strokeStyle="rgba(0,0,0,.18)";c.lineWidth=2;c.strokeRect(5,5,cv.width-10,cv.height-10)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function badgeMesh(w,h){const L=st.look,tx=badgeTexture(L.bt,L.bs,w,h);
  if(L.bs==="printed")return L.bt?new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false})):null;
  const g=new THREE.BoxGeometry(w,h,.035);
  const mat=L.bs==="light"||L.bs==="lightg"?new THREE.MeshStandardMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:L.bs==="lightg"?.9:.55,roughness:.4})
    :new THREE.MeshStandardMaterial({map:tx,metalness:L.bs==="black"?.4:1,roughness:L.bs==="black"?.45:.22,envMapIntensity:1});
  const side=new THREE.MeshStandardMaterial({color:new THREE.Color(L.bs==="gold"?"#b8933e":L.bs==="black"?"#121214":"#b9bcc2"),metalness:1,roughness:.3});
  const m=new THREE.Mesh(g,[side,side,side,side,mat,side]);m.castShadow=true;return m}
function gapTexture(){const cv=document.createElement("canvas"),W=512,H=128;cv.width=W;cv.height=H;const c=cv.getContext("2d");
  c.fillStyle="#0b0c0f";c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,"rgba(255,255,255,.07)");g.addColorStop(1,"rgba(255,255,255,0)");c.fillStyle=g;c.fillRect(0,0,W,H*.5);
  c.textAlign="center";c.textBaseline="middle";const x0=W-W*.39;
  for(let i=0;i<3;i++){const cx=x0+i*W*.15,on=i===0;if(on){const r=c.createRadialGradient(cx,H*.38,0,cx,H*.38,26);r.addColorStop(0,"rgba(190,255,215,.9)");r.addColorStop(1,"rgba(190,255,215,0)");c.fillStyle=r;c.fillRect(cx-30,H*.38-30,60,60)}
    c.fillStyle=on?"#f2fff6":"#2c2f35";c.beginPath();c.arc(cx,H*.38,8,0,Math.PI*2);c.fill();c.fillStyle="#9aa0a8";c.font="600 24px system-ui,sans-serif";c.fillText(GAP_ICONS[i],cx,H*.78)}
  const L=st.look;if(L.bt&&L.b==="none"){c.textAlign="left";c.fillStyle="#d6d9de";c.font="800 40px system-ui,sans-serif";c.fillText(L.bt.slice(0,12),W*.06,H*.52)}
  const t=new THREE.CanvasTexture(cv);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t}
function buildNumGap(deck,d){const gap=numGap(d.keys);if(!gap)return false;
  const w=gap.w-.16,dz=.8,hgt=.22,tx=gapTexture();
  const top=new THREE.MeshPhysicalMaterial({map:tx,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.3,roughness:.22,clearcoat:.6,clearcoatRoughness:.12,envMapIntensity:.4}),side=new THREE.MeshStandardMaterial({color:0x101114,roughness:.5});
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,hgt,dz),[side,side,top,side,side,side]);m.castShadow=true;m.receiveShadow=true;
  const zz=-d.cd/2+d.padT+gap.y+.5;m.position.set(-d.cw/2+d.pad+gap.x+gap.w/2,-d.well+hgt/2,(zz-d.zF)/Math.cos(d.a));deck.add(m);return true}
function buildBadge(G,deck,d){const L=st.look,gapped=buildNumGap(deck,d);
  if(L.ind!=="none"&&!(gapped&&L.ind==="tr")){ // LEDs de estado
    const lm=new THREE.MeshBasicMaterial({color:0xf2fff6,toneMapped:false}),gm=new THREE.CylinderGeometry(.035,.035,.03,16);
    let x0,zz,horiz=true;
    if(L.ind==="tr"){x0=d.cw/2-d.pad-1.1;zz=-d.cd/2+d.padT*.5}
    else if(L.ind==="esc"){x0=-d.cw/2+d.pad+.15;zz=-d.cd/2+d.padT*.5}
    else{const up=d.keys.find(k=>k.id==="up");if(up&&!d.keys.some(k=>!k.dev&&Math.abs(k.y-(up.y-1))<.01&&Math.abs(k.x-up.x)<.6)){x0=-d.cw/2+d.pad+up.x+.2;zz=-d.cd/2+d.padT+up.y-.5}else{x0=d.cw/2-d.pad-1.1;zz=-d.cd/2+d.padT*.5}}
    for(let i=0;i<3;i++){const m=new THREE.Mesh(gm,i===1?lm:new THREE.MeshStandardMaterial({color:0x2a2c30,roughness:.3}));
      const zz2=zz;m.position.set(x0+i*.26,(L.ind==="arrows"&&zz>-d.cd/2+d.padT?-d.well:d.bvt)+.01,(zz2-d.zF)/Math.cos(d.a));deck.add(m)}}
  if(L.b==="none")return;
  const top=["tr","tc","tl"].includes(L.b);
  if(top||L.b==="br"||L.b==="arrows"){
    let x,z,bz,w=1.05;
    if(top){bz=Math.max(.1,d.padT-.18);z=-d.cd/2+d.padT/2;x=L.b==="tr"?d.cw/2-d.pad-w/2-.15:L.b==="tl"?-d.cw/2+d.pad+w/2+.15:0}
    else if(L.b==="br"){bz=Math.max(.1,d.padB-.18);z=d.cd/2-d.padB/2;x=d.cw/2-d.pad-w/2-.15}
    else{const up=d.keys.find(k=>k.id==="up");if(!up)return;bz=.38;w=1.6;x=-d.cw/2+d.pad+up.x+.5;z=-d.cd/2+d.padT+up.y-.55}
    const h=Math.min(.32,bz),m=badgeMesh(w,h);if(!m)return;
    m.rotation.x=-Math.PI/2;const onPlate=L.b==="arrows";m.position.set(x,(onPlate?-d.well:d.bvt)+.02,(z-d.zF)/Math.cos(d.a));deck.add(m);return}
  if(L.b==="front"){const m=badgeMesh(1.3,Math.min(.3,d.hF*.4));if(!m)return;m.position.set(0,d.hF*.45,d.cd/2+d.bvs+.02);G.add(m);return}
  if(L.b==="back")return; // inscripción en la base
  if(L.b==="space"&&st.view!=="switches"){const sp=d.keys.find(k=>k.id==="space");if(!sp)return;const m=badgeMesh(.9,.11);if(!m)return;
    const cz=-d.cd/2+d.padT+sp.y+sp.h;m.position.set(-d.cw/2+d.pad+sp.x+sp.w/2,-d.well+.42,(cz-d.zF)/Math.cos(d.a)+.005);m.rotation.x=-.2;deck.add(m)}}
// anillo de un rectángulo redondeado: 4 esquinas de NC tramos (el mismo número de puntos en todos los anillos para unirlos con quads)
function rrRing(cx,cz,w,d,r,NC){r=Math.max(.008,Math.min(r,w/2-.001,d/2-.001));const P=[],hx=w/2-r,hz=d/2-r,C=[[hx,hz],[-hx,hz],[-hx,-hz],[hx,-hz]];
  for(let k=0;k<4;k++)for(let i=0;i<=NC;i++){const t=(k+i/NC)*Math.PI/2,c=Math.cos(t),s=Math.sin(t);P.push([cx+C[k][0]+r*c,cz+C[k][1]+r*s])}return P}
/* o: {W0,D0,R (contorno exterior), hole:{x0,x1,z0,z1,r}, prof:[{k:"o"|"h", d, y, m, s(suave)}], NC}
   cada punto del perfil es un anillo: "o" = contorno exterior metido d hacia dentro; "h" = hueco de las teclas agrandado d */
function sweepShell(o){const NC=o.NC||10,pos=[],uv=[],col=[],byM=new Map(),rings=[];
  const ringOf=p=>p.k==="h"?rrRing((o.hole.x0+o.hole.x1)/2,(o.hole.z0+o.hole.z1)/2,o.hole.x1-o.hole.x0+2*p.d,o.hole.z1-o.hole.z0+2*p.d,o.hole.r+p.d,NC)
                             :rrRing(0,0,o.W0-2*p.d,o.D0-2*p.d,o.R-p.d,NC);
  const addRing=(pts,y,top,ao)=>{const base=pos.length/3;let s=0;pts.forEach((q,i)=>{if(i)s+=Math.hypot(q[0]-pts[i-1][0],q[1]-pts[i-1][1]);pos.push(q[0],y,q[1]);uv.push(top?q[0]:s,top?q[1]:y);col.push(ao,ao,ao)});return base};
  const n=4*(NC+1);let prev=null;
  o.prof.forEach((p,j)=>{const pts=ringOf(p),flat=j>0&&Math.abs(p.y-o.prof[j-1].y)<1e-6&&p.k!==o.prof[j-1].k;
    // anillo "de entrada" (cierra el tramo anterior) y "de salida" (abre el siguiente): si el punto es suave se comparten y la normal se promedia
    const ao=p.ao==null?1:p.ao,inR=addRing(pts,p.y,flat,ao),outR=p.s?inR:addRing(pts,p.y,!!(o.prof[j+1]&&Math.abs(o.prof[j+1].y-p.y)<1e-6&&o.prof[j+1].k!==p.k),ao);
    if(prev!==null){const idx=byM.get(p.m)||[];byM.set(p.m,idx);
      for(let i=0;i<n;i++){const i2=(i+1)%n,a=prev+i,b=prev+i2,c=inR+i,d=inR+i2;idx.push(a,c,b,b,c,d)}}
    rings.push(inR);prev=outR});
  const g=new THREE.BufferGeometry();g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));g.setAttribute("color",new THREE.Float32BufferAttribute(col,3)); // oclusión ambiental horneada: oscurece donde la carcasa toca la mesa y el fondo del hueco de las teclas
  const all=[];[...byM.keys()].sort((a,b)=>a-b).forEach(m=>{const idx=byM.get(m);g.addGroup(all.length,idx.length,m);all.push(...idx)});g.setIndex(all);return g}
// cizalla de la inclinación: por encima de yT (la parte superior) todo se inclina igual que la placa; por debajo, en proporción
function shearDeck(g,yT,zF,tanA){const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<=0)continue;p.setY(i,y+Math.min(1,y/yT)*(zF-p.getZ(i))*tanA)}p.needsUpdate=true;g.computeVertexNormals()}
// perfil lateral según el diseño: alturas en unidades de tecla (1 u = 19,05 mm)
function caseProfile(edge,B,hF,bvt,well,fl){const P=[],top=hF+bvt,o=(d,y,m,s,ao)=>P.push({k:"o",d,y,m,s:!!s,ao});
  const split=B.seam?Math.min(top-.2,Math.max(.18,(B.split||.42)*hF)):0,mb=B.seam?1:0;
  o(.05,0,mb,false,.45);o(0,.05,mb,false,.72);{const ya=Math.min(.22,B.seam?split-.12:top-.32);if(ya>.08)o(0,ya,mb,false,.95)} // canto inferior achaflanado (más oscuro donde toca la mesa)
  if(B.seam==="groove"){o(0,split-.035,mb);o(.04,split,3);o(0,split+.035,3)}
  else if(B.seam==="scoop"){o(0,split-.09,mb);for(let i=1;i<=5;i++){const t=i/5*Math.PI/2;o(.07*(1-Math.cos(t)),split-.09+.09*Math.sin(t),mb,i<5)} // la base se curva hacia dentro (filete cóncavo)
    o(.075,split+.012,3);o(0,split+.03,0)} // escalón de la carcasa superior
  else if(B.seam==="halo"){o(0,split-.07,1);o(0,split-.07,3);o(0,split+.02,3);o(0,split+.02,0)} // banda de luz entre la base translúcida y la tapa
  const mt=B.seam?0:0;
  if(B.top==="fillet"){const r=Math.min(.24,top*.3);o(0,top-r,mt);for(let i=1;i<=8;i++){const t=i/8*Math.PI/2;o(r*(1-Math.cos(t)),top-r+r*Math.sin(t),mt,i<8)}}
  else if(B.top==="raised"){const r=.12;o(0,top+.06-r,mt);for(let i=1;i<=6;i++){const t=i/6*Math.PI/2;o(r*(1-Math.cos(t)),top+.06-r+r*Math.sin(t),mt,i<6)}
    for(let i=1;i<=6;i++){const t=i/6;o(r+t*.3,top+.06-.06*(1-Math.cos(t*Math.PI))/2,mt,i<6)}} // el marco baja suave hasta la tapa
  else if(edge==="round"){const r=Math.min(.16,top*.25);o(0,top-r,mt);for(let i=1;i<=7;i++){const t=i/7*Math.PI/2;o(r*(1-Math.cos(t)),top-r+r*Math.sin(t),mt,i<7)}}
  else if(edge==="sharp"){o(0,top-.02,mt);o(.02,top,mt)}
  else{const c=edge==="diamond"?.09:.075;o(0,top-c,mt);o(c,top,edge==="diamond"?2:mt);o(c,top,mt)} // chaflán (pulido a diamante si toca)
  P.push({k:"h",d:.05,y:top,m:0});P.push({k:"h",d:0,y:top-.05,m:4});P.push({k:"h",d:0,y:Math.max(.02,hF-well-.004),m:4,ao:.3}); // borde del hueco y pared interior
  return{P,split}}
function polishMat(col){return new THREE.MeshStandardMaterial({color:new THREE.Color(mixHex(col,"#ffffff",.55)),metalness:1,roughness:.1,envMapIntensity:1.25})}
function seamMat(B){if(B.seam!=="halo")return new THREE.MeshStandardMaterial({color:0x0a0a0c,roughness:.7});
  if(st.rgb){const t=rgbTexture();t.wrapS=THREE.RepeatWrapping;t.repeat.set(1/24,1);return new THREE.MeshBasicMaterial({map:t,toneMapped:false})}return new THREE.MeshPhysicalMaterial({color:0xf2f4f7,roughness:.35,transparent:true,opacity:.9,emissive:0xffffff,emissiveIntensity:.08})}
function bottomMat(B,cmat){if(!B.seam)return cmat;
  if(B.bottom==="frost"){const c=new THREE.Color(st.rgb?"#c9c2e8":"#dfe3e8");return new THREE.MeshPhysicalMaterial({color:c,roughness:.5,transparent:true,opacity:.88,clearcoat:.3,clearcoatRoughness:.5,envMapIntensity:.5,emissive:st.rgb?new THREE.Color(rgbAt(.5,.5)):new THREE.Color(0),emissiveIntensity:st.rgb?.18:0})}
  const m=cmat.clone();m.color=new THREE.Color(st.look&&st.look.c2?st.look.c2:st.caseColor);return m}
/* detalles propios de cada diseño de carcasa (sacados de las fotos y reseñas de cada modelo) */
function taperTube(curve,r0,r1,seg,rad){const g=new THREE.TubeGeometry(curve,seg,1,rad,false),p=g.attributes.position,C=new THREE.Vector3();
  for(let i=0;i<=seg;i++){const t=i/seg,r=r0+(r1-r0)*t;curve.getPointAt(t,C);for(let j=0;j<=rad;j++){const k=i*(rad+1)+j;p.setXYZ(k,C.x+(p.getX(k)-C.x)*r,C.y+(p.getY(k)-C.y)*r,C.z+(p.getZ(k)-C.z)*r)}}
  p.needsUpdate=true;g.computeVertexNormals();return g}
function buildBodyFx(G,deck,d){const B=bodyOf(),fx=B.fx||[];if(!fx.length)return;
  const {cw,cd,pad,padT,hF,backH,bvs,bvt,zF,a,keys,well,W,split,tanA}=d,X=x=>-cw/2+pad+x,Z=z=>-cd/2+padT+z,DZ=z=>(z-zF)/Math.cos(a),has=f=>fx.includes(f);
  const chrome=()=>new THREE.MeshStandardMaterial({color:0xe9ecf1,metalness:1,roughness:.08,envMapIntensity:1.35});
  const ledMat=(u)=>st.rgb?new THREE.MeshBasicMaterial({color:new THREE.Color(rgbAt(u,.5)),toneMapped:false}):new THREE.MeshPhysicalMaterial({color:0x1a1b1f,roughness:.15,clearcoat:1,transparent:true,opacity:.92});
  const topY=z=>hF+bvt+(zF-z)*tanA; // altura de la tapa en una z del mundo
  if(has("frontLed")){ // tira LED en el frontal (Evo80)
    const w=Math.min(cw*.46,8),m=new THREE.Mesh(new THREE.BoxGeometry(w,.045,.03),st.rgb?new THREE.MeshBasicMaterial({map:rgbTexture(),toneMapped:false}):ledMat(.5));
    m.position.set(0,hF*(st.look.u==="front"?.85:.66),cd/2+bvs+.006);G.add(m)}
  if(has("mirror")){const up=keys.find(k=>k.id==="up"); // acento pulido a espejo con LEDs entre el bloque de navegación y las flechas (Evo80)
    if(up&&!keys.some(k=>!k.dev&&k.y<up.y-.01&&k.y+k.h>up.y-1+.01&&k.x+k.w>up.x-1+.01&&k.x<up.x+2-.01)){
      const g=new THREE.Group(),bar=new THREE.Mesh(new THREE.BoxGeometry(2.7,.06,.62),chrome());bar.castShadow=true;g.add(bar);
      for(let i=0;i<3;i++){const l=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,.012,20),st.rgb?new THREE.MeshBasicMaterial({color:new THREE.Color(rgbAt((up.x+i)/W,.6)),toneMapped:false}):new THREE.MeshStandardMaterial({color:0x2a2c31,roughness:.3}));l.position.set((i-1)*.6,.036,0);g.add(l)}
      g.position.set(X(up.x+.5),-well+.04,DZ(Z(up.y-.5)));deck.add(g)}}
  if(has("backpiece")){ // trasera aparte con las baterías, en otro color (Evo)
    const w=Math.min(cw*.62,11),dz=.5,h=Math.max(.35,backH*.5),geo=new THREE.ExtrudeGeometry(rrShape(w,dz,.14),{depth:h-.06,bevelEnabled:true,bevelThickness:.03,bevelSize:.03,bevelSegments:3,curveSegments:12});
    geo.rotateX(-Math.PI/2);geo.translate(0,.03,0);const m2=caseMaterial();m2.color=new THREE.Color(bodyC2());
    const m=new THREE.Mesh(geo,m2);m.position.set(0,0,-cd/2-bvs-dz/2+.02);m.castShadow=m.receiveShadow=true;G.add(m)}
  if(has("ribs")){ // exoesqueleto de los Mercury: nervios en relieve que nacen abajo y suben ondulando por los laterales y el frontal hasta un anillo
    // pulido que rodea las teclas. Van fundidos con la pared (medio hundidos) y del color de la carcasa con brillo de metal pulido
    const mat=new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(st.caseColor,"#e9edf2",.42)),metalness:1,roughness:.2,clearcoat:.4,clearcoatRoughness:.2,envMapIntensity:1.2}),o=.22,xo=cw/2+bvs-o,zt=-cd/2-bvs+o,zb=cd/2+bvs-o;
    { // anillo sobre la tapa, a media anchura del marco
      const r=.45,pts=[],add=(x,z)=>pts.push(new THREE.Vector3(x,bvt+.006,DZ(z)));
      for(let k=0;k<4;k++){const cx=[xo-r,-(xo-r),-(xo-r),xo-r][k],cz=[zb-r,zb-r,zt+r,zt+r][k];for(let i=0;i<=6;i++){const t=(k+i/6)*Math.PI/2;add(cx+r*Math.cos(t),cz+r*Math.sin(t))}}
      const m=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),300,.04,10,true),mat);m.scale.y=.55;m.castShadow=true;deck.add(m)}
    // cada nervio es un tubo aplastado contra la pared: queda como un relieve ancho y bajo, medio hundido en la carcasa
    const vein=(pts,r0,r1,ax,w0)=>{const g=taperTube(new THREE.CatmullRomCurve3(pts),r0,r1,140,14),p=g.attributes.position;
      for(let i=0;i<p.count;i++){if(ax==="x")p.setX(i,w0+(p.getX(i)-w0)*.32);else p.setZ(i,w0+(p.getZ(i)-w0)*.32)}p.needsUpdate=true;g.computeVertexNormals();
      const m=new THREE.Mesh(g,mat);m.castShadow=true;m.receiveShadow=true;G.add(m)};
    for(const sg of[-1,1]){const xw=sg*(cw/2+bvs); // laterales: tres nervios que suben en diagonal ondulando
      [[.08,.9,.2,0],[.3,.66,.16,1.3],[.55,.38,.13,2.4]].forEach(([f0,f1,r0,ph])=>{const pts=[];
        for(let i=0;i<=12;i++){const t=i/12,z=cd/2-.2-(f0+(f1-f0)*t)*(cd-.4),yT=hF+bvt+(zF-z)*tanA;pts.push(new THREE.Vector3(xw,.1+(yT-.28)*Math.pow(t,.85)+.07*Math.sin(t*Math.PI*2+ph),z))}
        vein(pts,r0,.06,"x",xw)})}
    for(const f of[-.34,0,.34]){const x=f*(cw-1),zf=cd/2+bvs,pts=[];for(let i=0;i<=10;i++){const t=i/10;pts.push(new THREE.Vector3(x+.4*Math.sin(t*Math.PI)*(f<0?-1:1),.1+(hF+bvt-.3)*t,zf))}
      vein(pts,.18,.06,"z",zf)}}
  if(has("claws")){ // patas traseras en forma de garra (Mercury K1 Pro): nacen en las esquinas de atrás, se arquean hacia fuera y apoyan la punta en la mesa
    const mat=caseMaterial(),pol=new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(st.caseColor,"#e9edf2",.5)),metalness:1,roughness:.15,clearcoat:.5,envMapIntensity:1.3});
    for(const sg of[-1,1]){const zb=-cd/2-bvs,yb=topY(zb),x0=cw/2+bvs;
      const P=[[x0-.45,yb-.2,zb+.35],[x0+.05,yb+.18,zb-.25],[x0+.45,yb*.62,zb-.85],[x0+.5,.03,zb-1.12]].map(([x,y,z])=>new THREE.Vector3(sg*x,y,z)),cv=new THREE.CatmullRomCurve3(P);
      const leg=new THREE.Mesh(taperTube(cv,.3,.05,120,20),mat);leg.castShadow=leg.receiveShadow=true;G.add(leg);
      const j=new THREE.Mesh(new THREE.TorusGeometry(.28,.05,12,40),pol);j.position.copy(cv.getPointAt(.18));j.lookAt(cv.getPointAt(.24));G.add(j); // articulación
      const toe=new THREE.Mesh(new THREE.ConeGeometry(.07,.16,16),pol);toe.position.copy(P[3]).add(new THREE.Vector3(0,.04,0));toe.rotation.x=Math.PI;G.add(toe)}}
  if(has("dials")){ // diales giratorios (modo y volumen) arriba a la izquierda y LED rojo de encendido (8BitDo)
    const z=DZ(-cd/2+padT*.48),kn=knobTextures(),dm=new THREE.MeshStandardMaterial({color:new THREE.Color(shade(st.caseColor,-.42)),roughness:.5,bumpMap:kn.knurl,bumpScale:.006});
    [[.75,.36],[1.85,.36]].forEach(([x,r])=>{const g=new THREE.Group(),c=new THREE.Mesh(new THREE.CylinderGeometry(r,r*1.04,.24,64),dm);c.position.y=.12;c.castShadow=true;g.add(c);
      const cap=new THREE.Mesh(new THREE.CylinderGeometry(r*.8,r*.8,.012,48),new THREE.MeshStandardMaterial({color:new THREE.Color(shade(st.caseColor,-.3)),roughness:.35}));cap.position.y=.246;g.add(cap);
      const mk=new THREE.Mesh(new THREE.BoxGeometry(.04,.01,r*.6),new THREE.MeshStandardMaterial({color:0xf2f2f2,roughness:.4}));mk.position.set(0,.255,-r*.45);mk.rotation.y=x>1?-.8:.6;g.add(mk);
      g.position.set(X(x),bvt,z);deck.add(g)});
    for(let i=0;i<3;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.5,.1,.3),new THREE.MeshStandardMaterial({color:new THREE.Color(shade(st.caseColor,-.35)),roughness:.45}));b.position.set(X(2.9+i*.68),bvt+.05,z);b.castShadow=true;deck.add(b)}
    const led=new THREE.Mesh(new THREE.SphereGeometry(.075,20,12,0,Math.PI*2,0,Math.PI/2),new THREE.MeshBasicMaterial({color:0xff2a2a,toneMapped:false}));led.position.set(X(W-.45),bvt,z);deck.add(led);
    const ring=new THREE.Mesh(new THREE.TorusGeometry(.1,.018,8,28).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:0x3a3b3f,roughness:.4,metalness:.3}));ring.position.set(X(W-.45),bvt+.005,z);deck.add(ring)}
  if(has("sideCuts")){ // ventanas mecanizadas en los raíles laterales (IQUNIX EZ)
    const dark=new THREE.MeshStandardMaterial({color:0x0d0e10,roughness:.85}),rim=new THREE.MeshStandardMaterial({color:new THREE.Color(mixHex(st.caseColor,"#ffffff",.35)),metalness:.9,roughness:.2});
    for(const sg of[-1,1])for(let i=0;i<3;i++){const L=cd*.2,h=Math.min(.22,(split||hF*.45)*.5),zc=cd/2-cd*(.22+i*.28),yc=(split||hF*.45)*.55;
      const s=new THREE.Mesh(new THREE.ShapeGeometry(rrShape(L,h,h/2),12),dark);s.rotation.y=sg*Math.PI/2;s.position.set(sg*(cw/2+bvs+.004),yc,zc);G.add(s);
      const r=new THREE.Mesh(new THREE.ShapeGeometry((()=>{const o=rrShape(L+.05,h+.05,(h+.05)/2);o.holes.push(rrShape(L,h,h/2));return o})(),12),rim);r.rotation.y=sg*Math.PI/2;r.position.set(sg*(cw/2+bvs+.005),yc,zc);G.add(r)}}
  if(has("fcover")){const f=keys.filter(k=>!k.dev&&k.y<.01),nx=keys.filter(k=>!k.dev&&k.y>.5).reduce((m,k)=>Math.min(m,k.y),9); // la tapa de la fila F es otra pieza: junta que cruza la carcasa
    if(f.length&&nx<9){const zl=Z((1+nx)/2),gm=new THREE.MeshStandardMaterial({color:0x08080a,roughness:.8}),th=pad+bvs-.08;
      for(const sg of[-1,1]){const m=new THREE.Mesh(new THREE.BoxGeometry(th,.006,.022),gm);m.position.set(sg*(cw/2+bvs-th/2),bvt+.002,DZ(zl));deck.add(m);
        const hh=topY(zl)-(split||hF*.4),v=new THREE.Mesh(new THREE.BoxGeometry(.006,hh,.022),gm);v.position.set(sg*(cw/2+bvs+.002),(split||hF*.4)+hh/2,zl);G.add(v)}
      if(st.look.fc){const mm=new THREE.MeshPhysicalMaterial({color:new THREE.Color(st.look.fc),metalness:.72,roughness:.34,clearcoat:.3,clearcoatRoughness:.4,envMapIntensity:.9}),z0=-cd/2-bvs+.01,zw=-cd/2+padT;
        const box=(w,h,dz,x,y,zc,par)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,dz),mm);m.position.set(x,y,par===G?zc:DZ(zc));m.receiveShadow=true;(par||deck).add(m);return m};
        box(cw+2*bvs-.02,.01,zw-z0,0,bvt+.004,(z0+zw)/2);                                   // franja trasera
        for(const sg of[-1,1])box(th,.01,zl-zw,sg*(cw/2+bvs-th/2-.01),bvt+.004,(zw+zl)/2);   // laterales hasta la junta
        box(cw-2*pad+.04,.012,zl-zw,0,-well+.008,(zw+zl)/2)}}}                                 // fondo plateado entre las teclas de la fila F
}
// Rear paper rest, twin platen wheels and carriage lever, in deck coordinates.
function typewriterRest(deck,cw,cd,padT,a,cmat){
  const g=new THREE.Group(),dark=new THREE.MeshStandardMaterial({color:0x202126,roughness:.36}),
    metal=new THREE.MeshStandardMaterial({color:0x9b9b99,metalness:.78,roughness:.26});
  g.name="paper-rest";g.position.z=(-cd+padT*.46)/Math.cos(a);deck.add(g);
  function part(geometry,material,x,y,z){
    const m=new THREE.Mesh(geometry,material);m.position.set(x,y,z);
    m.castShadow=true;m.receiveShadow=true;g.add(m);return m
  }
  function slab(w,d,h,r,mat,x,y,z){
    const geo=new THREE.ExtrudeGeometry(rrShape(w,d,r),{depth:h,bevelThickness:.045,bevelSize:.04,bevelSegments:2,curveSegments:5});
    geo.rotateX(-Math.PI/2);return part(geo,mat,x,y,z)
  }
  slab(cw-1.08,padT*.78,.52,.57,cmat,0,0,0);
  slab(cw-2.28,.93,.12,.43,dark,0,.535,0);
  slab(cw-2.54,.48,.29,.2,metal,0,.65,-.19).rotation.x=-.26;
  for(const s of [-1,1]){
    const x=s*(cw/2-.23);
    part(new THREE.CylinderGeometry(.57,.57,.52,24),dark,x,.64,0).rotation.z=Math.PI/2;
    part(new THREE.CylinderGeometry(.45,.45,.04,24),metal,x+s*.26,.64,0).rotation.z=Math.PI/2
  }
  const x=-cw/2+1;
  const arm=new THREE.CatmullRomCurve3([[x,.5,.36],[x,1.08,.38],[x-.72,1.13,.66],[x-.84,1.12,1.25],[x-.84,1.09,2.1]].map(p=>new THREE.Vector3(...p)));
  part(new THREE.TubeGeometry(arm,17,.087,8),metal,0,0,0);
  slab(.24,.77,.13,.1,dark,x-.84,1.02,2.18);
  for(let i=0;i<5;i++)part(new THREE.CylinderGeometry(.045,.045,.02,8),dark,cw/2-2.9+i*.26,.585,1.08)
}
function buildModel(){
  if(!K3.ok)return;
  // la escena anterior se libera después de dibujar la nueva: así los shaders compilados se reutilizan en vez de recompilarse en cada cambio
  if(K3.group){K3.scene.remove(K3.group);(K3.trash=K3.trash||[]).push(K3.group)}
  const G0=new THREE.Group();K3.group=G0;K3.scene.add(G0);K3.legUsed=new Set();K3.swInst=[];K3.stabG=[];K3.press&&K3.press.clear();
  const G=new THREE.Group();G.position.y=.07;G0.add(G);
  const {keys,W,H}=buildLayout(st.size,st.std==="iso");
  setBoard(keys,W,H);const LK=st.look||DEFAULT.look,fl=st.floating,{pad,padT,padB}=boardMargins(st,W,H),cw=W+2*pad,cd=H+padT+padB,hF=LK.f?Math.max(.6,Math.min(1.6,LK.f/19.05)):(fl?.7:.9),tanA=Math.tan((LK.a||6)*Math.PI/180),zF=cd/2,well=fl?.03:.36;
  const first=K3.size===undefined;K3.size=cw;
  {const sc=K3.sun.shadow.camera,m=Math.hypot(cw,cd)/2+1.1;Object.assign(sc,{left:-m,right:m,top:m,bottom:-m});sc.updateProjectionMatrix()}
  G0.add(contactShadow(cw+.12,cd+.12,.32,st.sideLight&&st.rgb));
  const cmat=caseMaterial();
  // marco con hueco para las teclas
  const edge=LK.e==="auto"?(["alu","brass","ecoat"].includes(st.material)?"chamfer":"round"):LK.e;
  const bvt=edge==="round"?.1:edge==="sharp"?.025:.07,bvs=edge==="round"?.09:edge==="sharp"?.025:.07,B=bodyOf();
  const {P:prof,split}=caseProfile(edge,B,hF,bvt,well,fl);
  const cut=openingGap(st);
  const fg=sweepShell({W0:cw+2*bvs,D0:cd+2*bvs,R:(edge==="round"||B.top?.5:edge==="sharp"?.14:.32)+bvs,NC:12,prof,
    hole:{x0:-cw/2+pad-cut,x1:-cw/2+pad+W+cut,z0:-cd/2+padT-cut,z1:-cd/2+padT+H+cut,r:.12}});
  shearDeck(fg,Math.max(.02,hF-well-.004),zF,tanA);
  const cmV=cmat.clone();cmV.vertexColors=true;const fmats=[cmV,bottomMat(B,cmV),polishMat(st.caseColor),seamMat(B),cmV];fmats.forEach(m=>m.vertexColors=true);
  if(["alu","ecoat","abs","brass"].includes(st.material)){
    const grain=st.material==="alu"?.8:st.material==="brass"?.24:.56;
    for(const mat of new Set(fmats.slice(0,2)))finishSurface(mat,grain);
  }
  const frame=new THREE.Mesh(fg,fmats);frame.castShadow=true;frame.receiveShadow=true;G.add(frame);
  // fondo + placa
  const sw=st.view==="switches";
  const plateCol=sw||MATERIALS[st.material].translucent?"#7d838b":shade(st.caseColor,-.45);
  const pg=new THREE.ExtrudeGeometry(rrShape(cw-.2,cd-.2,.25),{depth:hF-well,bevelEnabled:false});
  pg.rotateX(-Math.PI/2);wedge(pg,hF-well,zF,tanA);
  const trans=!!MATERIALS[st.material].translucent;
  if(!trans){const aoT=plateAO(keys,W,H,cw,cd,pad,padT,plateCol);
    const plate=new THREE.Mesh(pg,[new THREE.MeshStandardMaterial({map:aoT,metalness:sw?.35:.3,roughness:sw?.55:.6,envMapIntensity:.35}),cmat]);
    plate.receiveShadow=true;G.add(plate)}
  else{pg.dispose();const fl=new THREE.ExtrudeGeometry(rrShape(cw-.2,cd-.2,.25),{depth:.08,bevelEnabled:false});fl.rotateX(-Math.PI/2);
    G.add(new THREE.Mesh(fl,cmat))}
  // patas de goma, puerto USB-C y peso trasero
  const backH=hF+cd*tanA;
  buildRear(G,{cw,cd,pad,hF,backH,bvs,cmat,fmats});
  // cubierta inclinada donde van las teclas
  const deck=new THREE.Group();const a=Math.atan(tanA);
  deck.position.set(0,hF,zF);deck.rotation.x=a;G.add(deck);
  if(isQL75(st))typewriterRest(deck,cw,cd,padT,a,cmat);
  const ys=capRows(keys);
  // An offset arrow cluster is not an extra sculpted keycap row.
  const layout=keyBlocks(st);
  const splitRows=layout?.size===st.size&&layout.layout;
  const rowOf=y=>sculptedRow(y,ys,splitRows);
  const sideM=new Map();
  const T=st.theme;
  const zc=(-cd/2+padT+H/2-zF)/Math.cos(a);
  if(trans){ // por dentro: placa fina, PCB con pistas y componentes
    const plt=new THREE.Mesh(new THREE.BoxGeometry(W+.18,.05,H+.18),new THREE.MeshStandardMaterial({color:0x9aa0a8,metalness:.85,roughness:.35}));plt.position.set(0,-well-.025,zc);plt.receiveShadow=true;deck.add(plt);
    const pcb=new THREE.Mesh(new THREE.BoxGeometry(W+.1,.06,H+.1),[0,1,2,3,4,5].map(i=>new THREE.MeshStandardMaterial(i===2?{map:pcbTexture(W,H),roughness:.55}:{color:0x0f2a1f,roughness:.6})));pcb.position.set(0,-well-.24,zc);deck.add(pcb);
  }
  if(st.rgb&&!sw){ // brillo RGB bajo las teclas (se ve entre keycaps y a través de carcasas translúcidas)
    const gt=new THREE.CanvasTexture(rgbKeyCanvas(keys,W,H,40));gt.encoding=THREE.sRGBEncoding;
    const glow=new THREE.Mesh(new THREE.PlaneGeometry(W,H).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:gt,transparent:true,opacity:trans?.82:.61,toneMapped:false,depthWrite:false}));
    glow.position.set(0,-well+.012,zc);deck.add(glow);
    if(trans){ // tira LED alrededor del PCB: se ve a través de las paredes
      const lm=new THREE.MeshBasicMaterial({map:rgbTexture(),toneMapped:false});
      [[W+.16,.09,.035,0,(H+.16)/2],[W+.16,.09,.035,0,-(H+.16)/2],[.035,.09,H+.16,(W+.16)/2,0],[.035,.09,H+.16,-(W+.16)/2,0]].forEach(([w,h,d,x,z])=>{
        const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),lm);m.position.set(x,-well-.17,zc+z);deck.add(m)});
      const pl=new THREE.PointLight(0xb98cff,.6,cw);pl.position.set(0,.25,0);G.add(pl)}
  }
  const twin=st.size==="65k"&&(st.caseModel==="Yunzii AL66"||st.caseModel==="Yunzii AL68");
  const al71=st.size==="65"&&st.caseModel==="Yunzii AL71 (68%)";
  if(twin||al71||rainy75(st)||splitRows){
    // Puentes de aluminio entre los bloques de función, navegación y cursores.
    const rib=(x,y,w,d)=>{
      const mesh=new THREE.Mesh(new THREE.ExtrudeGeometry(rrShape(w,d,Math.min(.045,w*.3)),{
        depth:well+bvt-.03,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:2
      }).rotateX(-Math.PI/2),cmat);
      mesh.name=splitRows?"case-divider":"rainy-divider";
      mesh.position.set(-cw/2+pad+x+w/2,-well,(-cd/2+padT+y+d/2-zF)/Math.cos(a));
      mesh.castShadow=mesh.receiveShadow=true;deck.add(mesh)
    };
    if(twin)rib(12.54,4.02,.42,.96);
    else if(al71){
      rib(15.04,0,.17,3.13);rib(14.04,4.04,.17,1.12);
      rib(16.29,3.05,.92,1.1);rib(15.24,3.04,1,.12)
    }
    else {
    if(splitRows){
      rib(1.045,0,.16,1);rib(5.295,0,.16,1);rib(9.545,0,.16,1);
      if(splitRows==="split80")rib(13.79,0,W-13.79,1);
      if(splitRows==="short80")rib(12.54,5.29,.53,.9);
      if(splitRows==="short80"||splitRows==="plain81")rib(13.79,0,1.29,1);
      if(splitRows==="dial80")rib(13.79,0,1.29,1);
      if(splitRows==="dial81"||splitRows==="lcd80")rib(13.79,0,.17,1);
      if(splitRows==="knob81")rib(13.79,0,.91,1);
      if(W>16.2)rib(16.16,1.19,W-16.16,H-1.19)
    }else{
      rib(1.05,0,.4,1);rib(5.55,0,.15,1);rib(9.8,0,.15,1);rib(14.05,0,1.025,1)
    }
    rib(0,1.055,W,.14);rib(15.17,4.3,.93,1);rib(13.04,4.31,1.03,.88)
    }
  }
  const parts={keys,sw,deck,cw,cd,pad,padT,zF,a,well,trans,fl};
  K3.parts=sw&&!K3.cmp?parts:null;
  mountMechanisms(parts);
  if(!sw){
    for(const k of keys){
      if(k.dev)continue;
      const cg=cachedCap(k,rowOf(k.y)),{cap,leg}=capColors(k),ov=st.keyOv[k.id],art=ov&&loadArtImg(artById(ov.art));
      const lc=art?leg:legColor(k,leg),tx=legendTextureC(k,cap,lc,cg,art),abs=st.capMat==="ABS";
      const resinKey=art&&!art.print,clearResin=resinKey&&!art.img; // los artisans de diseño: resina transparente con el dibujo dentro
      let top=clearResin?new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(cap,"#ffffff",.45)),transparent:true,opacity:.24,roughness:.105,clearcoat:1,clearcoatRoughness:.09,ior:1.52,specularIntensity:1,envMapIntensity:1.7,depthWrite:false}) // resina transparente: deja ver el interior y brilla en los cantos
        :resinKey?new THREE.MeshPhysicalMaterial({map:tx,roughness:.1,clearcoat:1,clearcoatRoughness:.03,ior:1.5,specularIntensity:1,envMapIntensity:.95,vertexColors:true}) // artisan: keycap entera de resina pulida
        :capFinish(abs,{map:tx});
      let sideOverride=clearResin?top:resinKey?new THREE.MeshPhysicalMaterial({color:new THREE.Color(shade(cap,-.1)),roughness:.1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.95,vertexColors:true}):null;
      const shell=capShell(k);
      if(!resinKey&&!ov?.metal&&(shell==="PUD"||shell==="JEL")){
        const led=st.rgb?new THREE.Color(rgbAt((k.x+k.w/2)/W,(k.y+k.h/2)/H)):null;
        if(shell==="PUD")sideOverride=puddingWall(cap,led);
        else{
          const pass=.22+.78*Math.min(1,lum(cap)/.6);
          Object.assign(top,{transparent:true,opacity:.72+(1-pass)*.24,roughness:.18,envMapIntensity:.6});
          sideOverride=new THREE.MeshStandardMaterial({color:shade(cap,-.04),transparent:true,
            opacity:.62+(1-pass)*.3,roughness:.22,envMapIntensity:.5,vertexColors:true});
          if(led){
            top.emissive=led;top.emissiveIntensity=.35*pass;
            sideOverride.emissive=led;sideOverride.emissiveIntensity=.4*pass
          }
        }
      }
      const metal=ov&&ov.metal;
      if(metal){top=new THREE.MeshPhysicalMaterial({map:tx,metalness:.9,roughness:.26,clearcoat:.4,clearcoatRoughness:.3,envMapIntensity:1.35});
        sideOverride=new THREE.MeshStandardMaterial({color:new THREE.Color(shade(cap,-.08)),metalness:.92,roughness:.3,envMapIntensity:1.25})}
      if(!metal&&!art&&lc!==leg&&lum(lc)>lum(cap)){top.emissive=new THREE.Color(0xffffff);top.emissiveMap=legendTextureC(k,"#000000",lc,cg,null);top.emissiveIntensity=.9}
      const led=st.rgb&&studioDetail()?rgbAt((k.x+k.w/2)/W,(k.y+k.h/2)/H):null;
      const sk=cap+"|"+abs+"|"+led;
      if(!sideOverride&&!sideM.has(sk))sideM.set(sk,capFinish(abs,{color:new THREE.Color(shade(cap,-.045))},led?new THREE.Color(led):null));
      const side=sideM.get(sk);
      const m=new THREE.Mesh(cg.geo,[top,sideOverride||side]);
      if(!art&&["f","j","kp5"].includes(k.id))addHomingBar(m,cg,cap);
      if(clearResin){m.renderOrder=3;m.castShadow=false;
        let sd=0;for(const ch of k.id)sd=(sd*31+ch.charCodeAt(0))%9973;
        const H0=cg.topY,bw=k.iso?1.2:k.w-.07,bd=k.iso?.9:k.h-.07,tw=cg.topW,td=k.iso?cg.isoTopD:cg.topD,cz0=k.iso?-.45:0,cx0=k.iso?.12:0;
        const cms=(studioDetail()?[0,1,2]:[0,1]).map(j=>{const t=new THREE.CanvasTexture(resinCloud(cap,sd+1+j*97,k.iso?1.25:k.w,k.iso?1:k.h));t.encoding=THREE.sRGBEncoding;t.anisotropy=8;
          return new THREE.MeshStandardMaterial({map:t,transparent:true,opacity:j?.55:.9,depthWrite:false,side:THREE.DoubleSide,roughness:.3,envMapIntensity:.5})});
        // humo en muchas capas finas a distintas alturas: volumen continuo (como la resina vertida en varias tandas)
        (studioDetail()?[.06,.19,.32,.41]:[.12,.34]).forEach((t,i)=>{const w=bw+(tw-bw)*t,d=bd+(td-bd)*t,pl=new THREE.Mesh(new THREE.PlaneGeometry(w*.95,d*.95).rotateX(-Math.PI/2),cms[i%cms.length]);
          pl.position.set(cx0,H0*t,cz0+(cg.c[1]-cz0)*t);pl.rotation.y=i%2?Math.PI:0;pl.renderOrder=1;m.add(pl)});
        addArt3D(m,art,cg,true)}
      else if(art&&!art.img&&!art.print)addArt3D(m,art,cg);
      if(!art&&st.legendPos==="front"){const fl2=frontLegend(k,cg,lc,lc!==leg&&lum(lc)>lum(cap));if(fl2)m.add(fl2)}
      const cx=-cw/2+pad+k.x+(k.iso?.75:k.w/2),cz=-cd/2+padT+k.y+(k.iso?1:k.h/2);
      { // ninguna tecla real queda perfectamente alineada: holgura del stem de ±0,1 mm y ±0,2°
        let hsh=0;for(const ch of k.id)hsh=(hsh*31+ch.charCodeAt(0))|0;const rr=n=>((Math.sin(hsh*12.9898+n*78.233)*43758.5453)%1+1)%1-.5;
        m.rotation.y=rr(1)*.007;m.rotation.z=rr(2)*.005;m.rotation.x=rr(3)*.004;
        m.position.set(cx+rr(4)*.006,-well+.33+rr(5)*.004,(cz-zF)/Math.cos(a)+rr(6)*.006)}
      if(!clearResin&&shell!=="JEL")m.castShadow=true;m.receiveShadow=true;m.userData.kid=k.id;deck.add(m);
    }
  }
  if(st.media){ // botones multimedia y rueda de volumen moleteada
    const zt=(-cd/2+padT*.45-zF)/Math.cos(a),xr=cw/2-pad-.55,dk=new THREE.MeshStandardMaterial({color:lum(st.caseColor)>.55?0x2a2b2f:0x101012,roughness:.45,metalness:.2});
    const ft=bvt+.01; // la tapa del marco queda un pelín por encima del plano de las teclas (bisel)
    for(let i=0;i<4;i++){const b=new THREE.Mesh(new THREE.BoxGeometry(.44,.13,.26),dk);b.position.set(xr-.95-i*.62,ft+.03,zt);b.castShadow=true;deck.add(b)}
    const r=.27,cyl=new THREE.CylinderGeometry(r,r,.62,72,1),pp=cyl.attributes.position;
    for(let i=0;i<pp.count;i++){const x=pp.getX(i),z=pp.getZ(i),rr=Math.hypot(x,z);if(rr>r*.99){const f=Math.cos(Math.atan2(z,x)*36)>0?1:.94;pp.setX(i,x*f);pp.setZ(i,z*f)}}
    cyl.computeVertexNormals();cyl.rotateZ(Math.PI/2);
    const roll=new THREE.Mesh(cyl,new THREE.MeshStandardMaterial({color:0x8a8e95,metalness:.9,roughness:.3,envMapIntensity:1}));roll.position.set(xr,ft+.06,zt);roll.castShadow=true;deck.add(roll);
    const slot=new THREE.Mesh(new THREE.BoxGeometry(.72,.02,.62),new THREE.MeshStandardMaterial({color:0x050506,roughness:.9}));slot.position.set(xr,ft+.004,zt);deck.add(slot)}
  if(st.sideLight&&bodyOf().seam!=="halo"){for(const sg of[-1,1]){const col=st.rgb?rgbAt(sg>0?1:0,.5):"#d9dce2";
    const occupied=LK.u===(sg<0?"sl":"sr");
    const start=occupied?Math.max(-cd*.31,-cd/2+1.52+LK.t*.51):-cd*.31,end=cd*.31;
    const m=new THREE.Mesh(new THREE.BoxGeometry(.05,.16,end-start),st.rgb?new THREE.MeshBasicMaterial({color:new THREE.Color(col),toneMapped:false}):new THREE.MeshStandardMaterial({color:0xd9dce2,roughness:.3,transparent:true,opacity:.7}));
    m.position.set(sg*(cw/2+bvs+.005),hF*.42,(start+end)/2);G.add(m)}}
  if(st.wrist){const wc=wristColor(),wd=1.75,gap=LK.u==="front"?.57:.3,wh=.42,ws=rrShape(cw-.4,wd,.45);
    const wg=new THREE.ExtrudeGeometry(ws,{depth:wh-.16,bevelEnabled:true,bevelThickness:.08,bevelSize:.12,bevelSegments:6,curveSegments:20});
    wg.rotateX(-Math.PI/2);wg.translate(0,.08,0);
    const wr=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({color:new THREE.Color(wc),roughness:.9,metalness:0,envMapIntensity:.3*(1-.5*lum(wc))}));
    wr.position.set(0,-.07,cd/2+bvs+gap+wd/2);wr.castShadow=true;wr.receiveShadow=true;G.add(wr);
    const sh2=contactShadow(cw-.2,wd,.45);sh2.position.z=cd/2+bvs+gap+wd/2;G0.add(sh2)}
  buildBadge(G,deck,{cw,cd,pad,padT,padB,hF,backH,bvs,bvt,zF,a,keys,well});
  buildBodyFx(G,deck,{cw,cd,pad,padT,hF,backH,bvs,bvt,zF,a,keys,well,W,split,tanA});
  if(st.size==="98s"&&scrMode()==="top"){const tv=new THREE.Group(),z=-cd/2+.12,y0=hF+(zF-z)*tanA;
    const body=new THREE.Mesh(new THREE.BoxGeometry(2.7,1.65,.7),new THREE.MeshStandardMaterial({color:0x5a3d2b,roughness:.55}));body.position.y=.82;body.castShadow=true;tv.add(body);
    const cv=document.createElement("canvas");cv.width=440;cv.height=260;drawScreen(cv);const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;K3.tvTex={tx,cv};
    const scr=new THREE.Mesh(new THREE.PlaneGeometry(2.25,1.3),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.set(0,.84,.352);tv.add(scr);
    tv.position.set(-cw/2+pad+1.6,y0,z);G.add(tv)}
  K3.screenTex=null;
  for(const k of keys){if(!k.dev)continue;
    const cx=-cw/2+pad+k.x+k.w/2,cz=-cd/2+padT+k.y+k.h/2,g=new THREE.Group();g.position.set(cx,bvt,(cz-zF)/Math.cos(a));deck.add(g);
    { // la carcasa cubre el hueco de la rueda/pantalla: sale de la tapa, como en los teclados de verdad
      const eL=k.x<=.01?.14:.03,eR=k.x+k.w>=W-.01?.14:.03,eT=k.y<=.01?.14:.03,eB=k.y+k.h>=H-.01?.14:.03;
      const fill=new THREE.Mesh(new THREE.BoxGeometry(k.w+eL+eR,well+bvt,k.h+eT+eB),cmat);fill.position.set(cx+(eR-eL)/2,(bvt-well)/2,(cz+(eB-eT)/2-zF)/Math.cos(a));fill.receiveShadow=true;deck.add(fill)}
    if(k.id==="screen"){
      const bw=k.w-.1,bd=k.h-.14,bh=.3;
      const bez=new THREE.Mesh(new THREE.BoxGeometry(bw,bh,bd),new THREE.MeshStandardMaterial({color:0x0b0b0e,roughness:.35,metalness:.2}));bez.position.y=bh/2;bez.castShadow=true;g.add(bez);
      const cv=document.createElement("canvas");cv.width=Math.round((bw-.12)*220);cv.height=Math.round((bd-.12)*220);drawScreen(cv);
      const tx=new THREE.CanvasTexture(cv);tx.encoding=THREE.sRGBEncoding;K3.screenTex={tx,cv};
      const scr=new THREE.Mesh(new THREE.PlaneGeometry(bw-.12,bd-.12).rotateX(-Math.PI/2),new THREE.MeshBasicMaterial({map:tx,toneMapped:false}));scr.position.y=bh+.002;g.add(scr);
      const glass=new THREE.Mesh(new THREE.PlaneGeometry(bw-.04,bd-.04).rotateX(-Math.PI/2),new THREE.MeshPhysicalMaterial({color:0xffffff,transparent:true,opacity:.08,roughness:.05,clearcoat:1,envMapIntensity:1}));glass.position.y=bh+.006;g.add(glass);
    }else if(k.roller){
      // BlackWidow V4 75%. Horizontal media roller and two separate low buttons.
      g.name="media-roller";
      const dark=new THREE.MeshStandardMaterial({color:0x242528,metalness:.18,roughness:.48});
      const ink=new THREE.MeshStandardMaterial({color:0xbfc4c8,roughness:.65});
      g.scale.x=k.w/2;
      const rollerZ=-.5-Math.min(.265,padT*.47);
      for(const x of [-.45,.45]){
        const geo=new THREE.ExtrudeGeometry(rrShape(.61,.61,.304),{depth:.075,bevelSize:.02,bevelThickness:.018,bevelSegments:2,curveSegments:4});
        const key=new THREE.Mesh(geo.rotateX(-Math.PI/2),dark);
        key.position.set(x,.023,.07);key.castShadow=true;g.add(key);
        const symbol=x<-.4?new THREE.CircleGeometry(.098,3):new THREE.PlaneGeometry(.105,.09);
        const icon=new THREE.Mesh(symbol.rotateX(-Math.PI/2),ink);
        icon.position.set(x,.118,.07);g.add(icon)
      }
      const recess=new THREE.Mesh(new THREE.BoxGeometry(1.54,.03,.54),dark);
      recess.position.set(0,.015,rollerZ);g.add(recess);
      const drum=new THREE.Mesh(new THREE.CylinderGeometry(.216,.216,1.37,32).rotateZ(Math.PI/2),
        new THREE.MeshStandardMaterial({color:0x48494d,metalness:.68,roughness:.32,bumpMap:knobTextures().knurl,bumpScale:.018}));
      drum.position.set(0,.036,rollerZ);drum.castShadow=true;g.add(drum)
    }else{
      // rueda mecanizada: cuerpo liso con moleteado fino (solo relieve, sin dientes), chaflán pulido y tapa cepillada en círculos
      const mc=new THREE.Color(lum(st.caseColor)<.18?"#9fa3aa":shade(st.caseColor,.1)),r=.36,hK=.5;
      const kn=knobTextures();
      const side=new THREE.Mesh(new THREE.CylinderGeometry(r,r,hK-.04,128,1,true),new THREE.MeshStandardMaterial({color:mc,metalness:1,roughness:.36,bumpMap:kn.knurl,bumpScale:.005,envMapIntensity:.9}));
      side.position.y=.02+(hK-.04)/2;side.castShadow=true;g.add(side);
      const prof=[[r,0],[r,.004],[r-.04,.04],[0,.04]].map(([x,y])=>new THREE.Vector2(x,y)); // chaflán pulido continuo con el cuerpo
      const ch=new THREE.Mesh(new THREE.LatheGeometry(prof,128),new THREE.MeshStandardMaterial({color:mc,metalness:1,roughness:.12,envMapIntensity:1.1}));ch.position.y=.02+hK-.04;g.add(ch);
      const top=new THREE.Mesh(new THREE.CircleGeometry(r-.04,96).rotateX(-Math.PI/2),new THREE.MeshStandardMaterial({color:mc,metalness:1,roughness:.28,map:kn.brushed,envMapIntensity:.9}));top.position.y=.02+hK+.001;g.add(top);
      const mark=new THREE.Mesh(new THREE.BoxGeometry(.028,.006,.11),new THREE.MeshStandardMaterial({color:0x2a2b2f,roughness:.5}));mark.position.set(0,.02+hK+.004,-r*.55);g.add(mark);
      const ring=new THREE.Mesh(new THREE.TorusGeometry(r+.012,.012,10,96).rotateX(Math.PI/2),new THREE.MeshStandardMaterial({color:0x0c0c0e,roughness:.6}));ring.position.y=.012;g.add(ring); // junta oscura en la base
    }
  }
  indexMechanisms();
  const sizeKey=st.size+st.std;K3.dims={w:cw,d:cd,h:hF+cd*tanA+.9};G.updateMatrixWorld(true);
  const nb=new THREE.Box3().setFromObject(G),ob=K3.box;
  const changed=!ob||nb.min.distanceTo(ob.min)+nb.max.distanceTo(ob.max)>.05;
  const kp=!first&&changed&&!K3.autoFrame&&!K3.refit&&K3.lastSize===sizeKey?camKeep():null;
  K3.box=nb;
  lightSurfaces(G0);
  if(K3.cmp)return;
  if(first){K3.cam.position.copy(camPos("iso"));K3.ctl.target.copy(camTarget());K3.ctl.update()}
  else if(K3.refit||K3.lastSize!==sizeKey)camTo(K3.autoFrame||K3.refit?K3.view:"iso"); // preset nuevo o tamaño nuevo: reencuadra
  else if(!K3.cmp&&$("#camSel").value==="port")inspectPort(true);
  else if(changed){if(K3.autoFrame)camTo(K3.view);else if(kp)camRestore(kp,true)} // reposamuñecas, multimedia…: que siga cabiendo
  K3.refit=false;K3.lastSize=sizeKey;
  K3.r.shadowMap.needsUpdate=true;K3.dirty=true;
}


// Displays and media controls have their own offsets, not keycap rows.
function capRows(keys){
  return [...new Set(keys.filter(k=>!k.dev).map(k=>k.y))].sort((a,b)=>a-b)
}
function sculptedRow(y,ys,splitRows){
  if(st.size==="65"&&st.caseModel==="Yunzii AL71 (68%)")return Math.min(5,1+Math.floor(y));
  return rainy75(st)||splitRows?Math.min(5,Math.round(y)):Math.max(0,5-(ys.length-1-ys.indexOf(y)))
}
