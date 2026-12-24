// Escultor de artisans. Cada figura es un campo de distancias (volúmenes que se funden, se restan y se
// repiten) que se convierte en malla al usarla por primera vez. Así las formas son redondas y continuas,
// como una pieza modelada, y el código ocupa mucho menos que las mallas.
// Unidades: 1 = una tecla (19,05 mm). Y hacia arriba, Z hacia quien escribe, origen en la cara superior.
const {hypot,abs,min,max,sin,cos,sqrt,PI,floor,atan2}=Math;
const clamp01=v=>v<0?0:v>1?1:v;
const SDF={
  ball:(cx,cy,cz,r)=>(x,y,z)=>hypot(x-cx,y-cy,z-cz)-r,
  egg:(cx,cy,cz,a,b,c)=>(x,y,z)=>{x-=cx;y-=cy;z-=cz;const k=hypot(x/a,y/b,z/c);return k<1e-4?-min(a,b,c):k*(k-1)/hypot(x/a/a,y/b/b,z/c/c)},
  // cápsula con dos radios
  rod:([ax,ay,az],[bx,by,bz],r,q=r)=>{const dx=bx-ax,dy=by-ay,dz=bz-az,l=dx*dx+dy*dy+dz*dz||1e-9;
    return(x,y,z)=>{x-=ax;y-=ay;z-=az;const t=clamp01((x*dx+y*dy+z*dz)/l);return hypot(x-dx*t,y-dy*t,z-dz*t)-r-(q-r)*t}},
  box:(cx,cy,cz,a,b,c,r=.01)=>{a-=r;b-=r;c-=r;return(x,y,z)=>{x=abs(x-cx)-a;y=abs(y-cy)-b;z=abs(z-cz)-c;
    return hypot(max(x,0),max(y,0),max(z,0))+min(max(x,y,z),0)-r}},
  // cilindro vertical de canto redondeado; q: radio arriba (tronco de cono)
  drum:(cx,cy,cz,r,h,e=.01,q=r)=>(x,y,z)=>{y-=cy;const t=clamp01(y/h*.5+.5),a=hypot(x-cx,z-cz)-(r+(q-r)*t)+e,b=abs(y)-h+e;
    return (hypot(max(a,0),max(b,0))+min(max(a,b),0)-e)*(1/hypot(1,(q-r)/(2*h)))},
  ring:(cx,cy,cz,R,r)=>(x,y,z)=>hypot(hypot(x-cx,z-cz)-R,y-cy)-r,
  // cordón: cadena de cápsulas fundidas [x,y,z,radio]
  cord:(pts,k=.01)=>SDF.join(k,...pts.slice(1).map((b,i)=>SDF.rod(pts[i],b,pts[i][3],b[3]))),
  join:(k,...f)=>{const n=f.length;return(x,y,z)=>{let d=f[0](x,y,z);for(let i=1;i<n;i++){const e=f[i](x,y,z);
    if(k>0){const h=max(k-abs(d-e),0)/k;d=min(d,e)-h*h*k*.25}else if(e<d)d=e}return d}},
  cut:(k,a,...f)=>(x,y,z)=>{let d=a(x,y,z);for(const g of f){const e=-g(x,y,z);if(k>0){const h=max(k-abs(d-e),0)/k;d=max(d,e)+h*h*k*.25}else if(e>d)d=e}return d},
  both:(k,a,b)=>(x,y,z)=>{const d=a(x,y,z),e=b(x,y,z),h=k>0?max(k-abs(d-e),0)/k:0;return max(d,e)+h*h*k*.25},
  twin:f=>(x,y,z)=>f(abs(x),y,z), // simetría izquierda-derecha
  at:(f,dx,dy,dz,s=1)=>(x,y,z)=>f((x-dx)/s,(y-dy)/s,(z-dz)/s)*s,
  // gira la figura (grados) alrededor de un punto: primero Z, luego X, luego Y
  turn:(f,rx,ry,rz,px=0,py=0,pz=0)=>{const q=PI/180,a=cos(rx*q),A=sin(rx*q),b=cos(ry*q),B=sin(ry*q),c=cos(rz*q),C=sin(rz*q);
    return(x,y,z)=>{x-=px;y-=py;z-=pz;let t=x*b-z*B;z=x*B+z*b;x=t;t=y*a+z*A;z=z*a-y*A;y=t;t=x*c+y*C;y=y*c-x*C;x=t;return f(x+px,y+py,z+pz)}},
  // n copias alrededor del eje vertical
  spin:(f,n,off=0)=>(x,y,z)=>{const s=2*PI/n,a=atan2(x,z)-off,b=a-s*floor(a/s+.5),r=hypot(x,z);return f(r*sin(b),y,r*cos(b))},
  bump:(f,amp,g)=>(x,y,z)=>{const d=f(x,y,z);return abs(d)<amp*4+.03?d+amp*g(x,y,z):d},
  // muchas piezas repartidas a lo largo de X [centro, medio ancho, volumen]: solo se miran las cercanas
  strip:list=>{const bins=new Map();for(const [x,w,f] of list)for(let i=floor((x-w-.2)*8);i<=floor((x+w+.2)*8);i++)bins.has(i)?bins.get(i).push(f):bins.set(i,[f]);
    return(x,y,z)=>{let d=.19;const b=bins.get(floor(x*8));if(b)for(const f of b){const e=f(x,y,z);if(e<d)d=e}return d}},
  shell:(f,t)=>(x,y,z)=>abs(f(x,y,z))-t
};
const NOISE=(()=>{const g=new Float32Array(4096);let s=77;for(let i=0;i<4096;i++){s=s*16807%2147483647;g[i]=s/2147483647*2-1}return g})();
function noise3(x,y,z){
  const X=floor(x),Y=floor(y),Z=floor(z);let u=x-X,v=y-Y,w=z-Z;u=u*u*(3-2*u);v=v*v*(3-2*v);w=w*w*(3-2*w);
  const h=(i,j,k)=>NOISE[(i&15)|(j&15)<<4|(k&15)<<8],m=(a,b,t)=>a+(b-a)*t;
  return m(m(m(h(X,Y,Z),h(X+1,Y,Z),u),m(h(X,Y+1,Z),h(X+1,Y+1,Z),u),v),m(m(h(X,Y,Z+1),h(X+1,Y,Z+1),u),m(h(X,Y+1,Z+1),h(X+1,Y+1,Z+1),u),v),w)
}
const fbm3=(x,y,z)=>noise3(x,y,z)*.6+noise3(x*2.1,y*2.1,z*2.1)*.28+noise3(x*4.3,y*4.3,z*4.3)*.12;

const PIGMENT=new Map();
function pigment(hex){let c=PIGMENT.get(hex);if(!c){const q=new THREE.Color(hex);PIGMENT.set(hex,c=[q.r,q.g,q.b])}return c}

// Bolita de 6 caras subdividida una vez: suficiente para la purpurina.
function sprinkle({dots,c},out){
  const {pos,nor,col,idx}=out,C=pigment(c),n=6;
  for(const [x,y,z,r] of dots){const b=pos.length/3;
    for(let j=0;j<=4;j++)for(let i=0;i<n;i++){const v=j/4*PI,u=i/n*2*PI,a=sin(v)*cos(u),e=cos(v),d=sin(v)*sin(u);
      pos.push(x+a*r,y+e*r,z+d*r);nor.push(a,e,d);col.push(...C)}
    for(let j=0;j<4;j++)for(let i=0;i<n;i++){const p=b+j*n+i,q=b+j*n+(i+1)%n;idx.push(p,q,p+n,q,q+n,p+n)}}
}

// Redes de superficie sobre una rejilla dispersa: primero se localizan los bloques que toca la superficie
// y solo ahí se afina. out recibe posiciones, normales, color e índices.
function* carve(part,whole,reach,depth,fine,out){
  const f=part.d,B=.05,nx=Math.ceil(2*reach/B),ny=Math.ceil(1.25/B),nz=Math.ceil(2*depth/B),ox=-nx*B/2,oy=-.2,oz=-nz*B/2,live=[];
  let x0=1e9,x1=-1,y0=1e9,y1=-1,z0=1e9,z1=-1;
  for(let k=0;k<nz;k++,yield)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){
    if(abs(f(ox+(i+.5)*B,oy+(j+.5)*B,oz+(k+.5)*B))>B*1.05)continue;
    live.push(i,j,k);x0=min(x0,i);x1=max(x1,i);y0=min(y0,j);y1=max(y1,j);z0=min(z0,k);z1=max(z1,k)
  }
  if(!live.length)return;
  // Piezas pequeñas (ojos, botones) con más detalle; las grandes, con un tope de vértices.
  const cells=live.length/3,n=part.n&&fine?part.n:max(3,min(fine?12:7,Math.round(sqrt((fine?(reach>1?26000:11000):3200)/cells)))),h=B/n;
  const W=(x1-x0+1)*n+1,H=(y1-y0+1)*n+1,D=(z1-z0+1)*n+1,WH=W*H,F=new Float32Array(WH*D).fill(NaN),id=new Int32Array(WH*D).fill(-1);
  const X=ox+x0*B,Y=oy+y0*B,Z=oz+z0*B;
  for(let q=0;q<live.length;q+=3){if(q%48===0)yield;const a=(live[q]-x0)*n,b=(live[q+1]-y0)*n,c=(live[q+2]-z0)*n;
    for(let k=c;k<=c+n;k++)for(let j=b;j<=b+n;j++)for(let i=a,o=k*WH+j*W+a;i<=a+n;i++,o++)if(F[o]!==F[o])F[o]=f(X+i*h,Y+j*h,Z+k*h)}
  const {pos,nor,col,idx}=out,E=h*.6,tint=typeof part.c==="function"?part.c:null,flat=tint?null:pigment(part.c||"#ffffff"),wash=part.wash??.55;
  const V=[0,1,W,W+1,WH,WH+1,WH+W,WH+W+1];
  for(let q=0;q<live.length;q+=3){if(q%48===0)yield;const a=(live[q]-x0)*n,b=(live[q+1]-y0)*n,c=(live[q+2]-z0)*n;
    for(let k=c;k<c+n;k++)for(let j=b;j<b+n;j++)for(let i=a;i<a+n;i++){
      const o=k*WH+j*W+i;let mask=0;for(let e=0;e<8;e++)if(F[o+V[e]]<0)mask|=1<<e;
      if(mask===0||mask===255)continue;
      let sx=0,sy=0,sz=0,m=0;
      for(let e=0;e<8;e++)for(let ax=1;ax<8;ax<<=1){if(e&ax)continue;const g=e|ax,p=F[o+V[e]],r=F[o+V[g]];if((p<0)===(r<0))continue;
        const t=p/(p-r);sx+=(e&1)+(ax===1?t:0);sy+=(e>>1&1)+(ax===2?t:0);sz+=(e>>2&1)+(ax===4?t:0);m++}
      let x=X+(i+sx/m)*h,y=Y+(j+sy/m)*h,z=Z+(k+sz/m)*h;
      let gx=f(x+E,y,z)-f(x-E,y,z),gy=f(x,y+E,z)-f(x,y-E,z),gz=f(x,y,z+E)-f(x,y,z-E),l=hypot(gx,gy,gz)||1;gx/=l;gy/=l;gz/=l;
      const s=max(-h,min(h,f(x,y,z)));x-=gx*s;y-=gy*s;z-=gz*s;
      // Oclusión horneada: cuánto espacio libre hay delante de cada punto. En las pintadas a mano hace de aguada.
      let ao=1;for(const r of [.022,.06,.13])ao-=max(0,r-min(whole(x+gx*r,y+gy*r,z+gz*r),r))/r*(r<.03?.26:.24);
      ao=1-(1-max(.12,ao))*wash;
      const C=tint?pigment(tint(x,y,z,gx,gy,gz)):flat;
      id[o]=pos.length/3;pos.push(x,y,z);nor.push(gx,gy,gz);col.push(C[0]*ao,C[1]*ao,C[2]*ao)
    }}
  // Un cuadrado por cada arista que cruza la superficie.
  const quad=(a,b,c,d,flip)=>{if(a<0||b<0||c<0||d<0)return;flip?idx.push(a,c,b,a,d,c):idx.push(a,b,c,a,c,d)};
  yield;
  for(let k=1;k<D-1;k++){if(k%8===0)yield;for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const o=k*WH+j*W+i,s=F[o];if(s!==s)continue;const neg=s<0;
    let t=F[o+1];if(t===t&&(t<0)!==neg)quad(id[o-W-WH],id[o-WH],id[o],id[o-W],!neg);
    t=F[o+W];if(t===t&&(t<0)!==neg)quad(id[o-1-WH],id[o-WH],id[o],id[o-1],neg);
    t=F[o+WH];if(t===t&&(t<0)!==neg)quad(id[o-1-W],id[o-W],id[o],id[o-1],!neg)}}
}

// Acabados. "base" toma el color de fondo que elige el usuario.
const LAYER=.0105; // capa de impresión de 0,2 mm
function sculptMaterial(kind,base,fine){
  const P=o=>new (fine?THREE.MeshPhysicalMaterial:THREE.MeshStandardMaterial)({vertexColors:true,...o});
  const coat=(clearcoat,clearcoatRoughness)=>fine?{clearcoat,clearcoatRoughness}:{};
  if(kind==="paint")return P({roughness:.46,envMapIntensity:.62,...coat(.35,.34)});
  if(kind==="gloss")return P({roughness:.16,envMapIntensity:1,...coat(1,.05)});
  if(kind==="metal")return P({roughness:.27,metalness:.94,envMapIntensity:1.25});
  if(kind==="glow")return new THREE.MeshBasicMaterial({vertexColors:true,toneMapped:false});
  if(kind==="jelly")return P({roughness:.12,transparent:true,opacity:.8,envMapIntensity:1.1,...coat(1,.04)});
  if(kind==="beam")return new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.26,depthWrite:false});
  if(kind==="base")return P({color:base,roughness:.5,envMapIntensity:.45,...coat(.25,.3)});
  const silk=kind==="silk",m=P({roughness:silk?.33:.62,metalness:silk?.28:0,envMapIntensity:silk?1.05:.5});
  if(!fine)return m;
  m.customProgramCacheKey=()=>"keeblab-print";
  m.onBeforeCompile=s=>{
    s.uniforms.uLayer={value:1/LAYER};
    s.vertexShader="varying vec3 vPrint,vPrintN;\n"+s.vertexShader.replace("#include <begin_vertex>","#include <begin_vertex>\n vPrint=position;vPrintN=normal;");
    s.fragmentShader="varying vec3 vPrint,vPrintN;uniform float uLayer;\n"+s.fragmentShader
      // Cada capa es un cordón de plástico: canto redondeado y surco más oscuro. En las tapas se ven las pasadas en diagonal.
      .replace("#include <color_fragment>",`#include <color_fragment>
        float klTop=smoothstep(.93,.985,abs(normalize(vPrintN).y));
        float klPh=mix(vPrint.y*uLayer,(vPrint.x+vPrint.z)*uLayer*.36,klTop)*6.28318;
        float klSee=1.-smoothstep(1.1,2.9,fwidth(klPh));
        diffuseColor.rgb*=1.-klSee*mix(.2,.1,klTop)*pow(.5-.5*cos(klPh),3.);`)
      .replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        normal=normalize(normal+klSee*sin(klPh)*(viewMatrix*vec4(mix(vec3(0.,.42,0.),vec3(.12,0.,.12),klTop),0.)).xyz);`)
  };
  return m
}

const sculptCache=new Map();
// Malla de una figura, separada por acabado. size: largo útil en teclas (solo cambia en las piezas anchas).
// Es un generador: cada yield es un punto donde se puede devolver el control a la página.
function* sculptSteps(id,size,deep=1){
  const fine=studioDetail(),key=[id,fine,size,deep].join("|");let set=sculptCache.get(key);
  if(set){sculptCache.delete(key);sculptCache.set(key,set);return set}
  const make=SCULPTS[id];if(!make)return null;
  const parts=make(size,deep),f=parts.filter(p=>p.d&&p.m!=="glow"&&p.m!=="beam").map(p=>p.d),wide=size>1.2;
  const floorY=parts.floor??0,whole=(x,y,z)=>{let d=y-floorY+.02;for(const g of f){const e=g(x,y,z);if(e<d)d=e}return d};
  const by=new Map();
  for(const p of parts){const m=p.m||"paint";if(!by.has(m))by.set(m,{pos:[],nor:[],col:[],idx:[]});if(p.dots)sprinkle(p,by.get(m));else yield* carve(p,whole,wide?size/2+.15:.6,Math.max(.6,deep/2+.15),fine,by.get(m))}
  set=[...by].map(([m,{pos,nor,col,idx}])=>{const g=new THREE.BufferGeometry();
    g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));g.setAttribute("normal",new THREE.Float32BufferAttribute(nor,3));
    g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));g.setIndex(idx);g.userData.keep=1;return[m,g]});
  sculptCache.set(key,set);
  if(sculptCache.size>72){const [old,gone]=sculptCache.entries().next().value;sculptCache.delete(old);gone.forEach(([,g])=>g.dispose())}
  return set
}
function sculptGeometry(id,size,deep=1){
  const steps=sculptSteps(id,size,deep);let r;do r=steps.next();while(!r.done);return r.value
}
// Modelar una figura cuesta entre 0,05 y 1 s la primera vez. Al montar un teclado se hacen a ratos cortos entre
// fotograma y fotograma, y cada una aparece al terminar.
const sculptQueue=[];
let sculptNow=true;
function sculptMesh(id,size,base,deep=1,dress){
  const g=new THREE.Group(),fine=studioDetail();g.name="artisan-figure";
  const fill=set=>{
    for(const [kind,geo] of set||[]){
      const m=new THREE.Mesh(geo,sculptMaterial(kind,base,fine));
      m.name="artisan-"+kind;m.castShadow=!["glow","jelly","beam"].includes(kind);m.receiveShadow=kind!=="glow";g.add(m)
    }
    dress?.(g)
  };
  if(sculptNow||sculptCache.has([id,fine,size,deep].join("|")))fill(sculptGeometry(id,size,deep));
  else sculptQueue.push({g,fill,args:[id,size,deep]});
  return g
}
// Avanza la figura pendiente durante unos milisegundos. Devuelve true si ha aparecido una.
function sculptNext(ms=9){
  const until=performance.now()+ms;
  while(sculptQueue.length){
    const job=sculptQueue[0];let top=job.g;while(top.parent)top=top.parent;
    if(top!==K3.scene){sculptQueue.shift();continue} // el teclado ya se cambió por otro
    job.steps??=sculptSteps(...job.args);
    let r;do r=job.steps.next();while(!r.done&&performance.now()<until);
    if(!r.done)return false;
    sculptQueue.shift();job.fill(r.value);lightSurfaces(job.g);job.g.updateMatrixWorld(true);
    K3.r.shadowMap.needsUpdate=true;return true
  }
  return false
}
function flushSculpts(){while(sculptQueue.length)sculptNext(1e4)}

// Keycap de resina colada: más alta que el perfil elegido, paredes casi rectas y cara superior abombada.
const resinCaps=new Map();
function resinCap(k){
  const key=[studioDetail(),k.iso?"iso":k.w,k.h].join("|");let cg=resinCaps.get(key);if(cg)return cg;
  const g=.025,seg=studioDetail()?10:4,n=Math.max(3,Math.round((k.iso?2:Math.max(k.w,k.h))*(studioDetail()?6:3)));
  const at=q=>k.iso?[[-.75+q,-1+q],[.75-q,-1+q],[.75-q,1-q],[-.5+q,1-q],[-.5+q,-q],[-.75+q,-q]]
    :[[k.w/2-q,-k.h/2+q],[k.w/2-q,k.h/2-q],[-k.w/2+q,k.h/2-q],[-k.w/2+q,-k.h/2+q]];
  cg=buildCap(roundPoly(at(g),.08,seg,n),roundPoly(at(g+.065),.13,seg,n),k.iso?[.12,-.3]:[0,0],.655,0,-.035,false);
  cg.geo.userData.keep=1;resinCaps.set(key,cg);return cg
}
function resinMaterials(col){
  const tint=new THREE.Color(mixHex(col,"#ffffff",.5));
  const move=new THREE.MeshPhysicalMaterial({color:new THREE.Color(mixHex(col,"#8a94a0",.5)),transparent:true,opacity:.13,roughness:.07,
    clearcoat:1,clearcoatRoughness:.04,ior:1.5,envMapIntensity:1.5,depthWrite:false});
  if(!FILM.on||!studioDetail())return{move};
  const still=new THREE.MeshPhysicalMaterial({color:0xffffff,transmission:1,thickness:.12,ior:1.42,roughness:.02,
    attenuationColor:tint,attenuationDistance:.24,specularIntensity:.9,envMapIntensity:.6});
  still.visible=false;
  const pair={move,still};(K3.glass??=new Set()).add(pair);move.addEventListener("dispose",()=>K3.glass.delete(pair));
  return pair
}
// Arista pulida: un hilo de luz por el borde superior y por el de abajo, que es lo que dibuja el bloque de resina.
function resinEdges(cg){
  if(cg.edges)return cg.edges;
  const P=cg.geo.attributes.position,line=(from,n,y)=>{const pts=[];for(let i=0;i<n;i++)pts.push(new THREE.Vector3(P.getX(from+i),P.getY(from+i)+y,P.getZ(from+i)));return pts};
  const N=cg.rim,fine=studioDetail();
  cg.edges=[line((CAP_FX.length-3)*N,N,.002),line(0,N,.004)].map((pts,i)=>{
    const g=new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts,true),pts.length,i?.007:.0085,fine?5:3,true);g.userData.keep=1;return g});
  return cg.edges
}
// Tecla completa de un artisan esculpido: keycap y figura, lista para colocar en su sitio.
function artisanKey(k,art,cap,cg,led){
  const w=k.iso?1.25:k.w,h=k.iso?2:k.h,cx=k.iso?.125:0;
  if(art.k==="resin"){
    const {move,still}=resinMaterials(cap),box=resinCap(k),m=new THREE.Mesh(box.geo,[move,move]),tall=art.wide&&h>w;
    m.name="artisan-resin";m.renderOrder=3;m.castShadow=m.receiveShadow=false;
    if(still){const q=new THREE.Mesh(box.geo,[still,still]);q.name="artisan-glass";q.castShadow=q.receiveShadow=false;m.add(q)}
    resinEdges(box).forEach((geo,i)=>{
      const q=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:mixHex(cap,"#ffffff",.78),transparent:true,opacity:i?.16:.3,depthWrite:false}));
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
  else{top=capFinish(true,{color:new THREE.Color(cap)});side=capFinish(true,{color:new THREE.Color(shade(cap,-.045))})}
  const m=new THREE.Mesh(cg.geo,[top,side]),f=sculptMesh(art.id,1,cap);
  f.scale.setScalar(Math.min(1.12,Math.max(.86,Math.min(cg.topW,cg.isoTopD||cg.topD)/.64)));
  f.position.set(cg.c[0],cg.topY-.012,cg.c[1]);f.rotation.x=cg.tilt||0;
  m.castShadow=m.receiveShadow=true;m.add(f);return m
}
