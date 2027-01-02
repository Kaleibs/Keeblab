// Moldes de switches y estabilizadores, medidos sobre fotos ortográficas.
// Cotas en milímetros con la placa en y=0 y el lado del LED hacia -z.
const MM=1/19.05;

// Malla de caras planas. Las normales se funden solo donde el ángulo es suave,
// así los radios brillan seguidos y los cantos del molde quedan nítidos.
function mouldMesh(){
  const pos=[],quad=(a,b,c,d)=>pos.push(...a,...b,...c,...a,...c,...d);
  const m={
    quad,
    // Une secciones con el mismo número de puntos, de abajo arriba y en sentido antihorario visto desde +y.
    loft(rings,{top=false,bottom=false}={}){
      for(let i=0;i+1<rings.length;i++){
        const a=rings[i],b=rings[i+1],n=a.length;
        for(let j=0;j<n;j++){const k=(j+1)%n;quad(a[j],b[j],b[k],a[k])}
      }
      const cap=(ring,up)=>{for(let j=1;j+1<ring.length;j++)pos.push(...ring[0],...(up?ring[j+1]:ring[j]),...(up?ring[j]:ring[j+1]))};
      if(top)cap(rings[rings.length-1],true);
      if(bottom)cap(rings[0],false);
      return m
    },
    // Bloque con los cantos superiores achaflanados.
    block(x0,x1,y0,y1,z0,z1,ch=.12,r=.12){
      return m.loft([mouldRing(x0,x1,z0,z1,r,y0,1),mouldRing(x0,x1,z0,z1,r,y1-ch,1),mouldRing(x0+ch,x1-ch,z0+ch,z1-ch,r,y1,1)],{top:true})
    },
    // Placa vertical: contorno convexo en el plano (z,y), entre dos x.
    slab(outline,x0,x1,ch=.1){
      const cz=outline.reduce((s,p)=>s+p[0],0)/outline.length,cy=outline.reduce((s,p)=>s+p[1],0)/outline.length;
      const at=(x,k)=>outline.map(([z,y])=>[x,cy+(y-cy)*k,cz+(z-cz)*k]),k=1-ch/1.6;
      const R=[at(x0,k),at(x0+ch,1),at(x1-ch,1),at(x1,k)];
      const area=outline.reduce((s,p,i)=>{const q=outline[(i+1)%outline.length];return s+p[0]*q[1]-q[0]*p[1]},0);
      if(area<0)R.reverse();
      return m.loft(R,{top:true,bottom:true})
    },
    geo(crease=.87){return creased(pos.map(v=>v*MM),crease)}
  };
  return m
}
// Rectángulo redondeado en x/z a la altura y. r admite un radio por esquina [+x+z, -x+z, -x-z, +x-z].
function mouldRing(x0,x1,z0,z1,r,y,segments=5){
  const R=Array.isArray(r)?r:[r,r,r,r],out=[];
  for(let i=0;i<4;i++){
    const cx=i===0||i===3?x1-R[i]:x0+R[i],cz=i<2?z1-R[i]:z0+R[i];
    for(let j=0;j<=segments;j++){
      const t=(i+j/segments)*Math.PI/2;
      out.push([cx+R[i]*Math.cos(t),y,cz+R[i]*Math.sin(t)])
    }
  }
  return out
}
function creased(pos,crease){
  const n=pos.length/9,face=new Float32Array(n*3),at=new Map(),keys=new Array(n*3),norm=new Float32Array(n*9);
  for(let f=0;f<n;f++){
    const p=f*9,ax=pos[p+3]-pos[p],ay=pos[p+4]-pos[p+1],az=pos[p+5]-pos[p+2],bx=pos[p+6]-pos[p],by=pos[p+7]-pos[p+1],bz=pos[p+8]-pos[p+2];
    face[f*3]=ay*bz-az*by;face[f*3+1]=az*bx-ax*bz;face[f*3+2]=ax*by-ay*bx;
    for(let v=0;v<3;v++){
      const q=p+v*3,k=Math.round(pos[q]*2e4)+","+Math.round(pos[q+1]*2e4)+","+Math.round(pos[q+2]*2e4);
      keys[f*3+v]=k;let l=at.get(k);if(!l)at.set(k,l=[]);l.push(f)
    }
  }
  const limit=Math.cos(crease),len=f=>Math.hypot(face[f*3],face[f*3+1],face[f*3+2])||1e-12;
  for(let i=0;i<keys.length;i++){
    const f=i/3|0,lf=len(f);let x=0,y=0,z=0;
    for(const g of at.get(keys[i])){
      const dot=(face[f*3]*face[g*3]+face[f*3+1]*face[g*3+1]+face[f*3+2]*face[g*3+2])/(lf*len(g));
      if(dot>=limit||g===f){x+=face[g*3];y+=face[g*3+1];z+=face[g*3+2]}
    }
    const l=Math.hypot(x,y,z)||1;norm[i*3]=x/l;norm[i*3+1]=y/l;norm[i*3+2]=z/l
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("normal",new THREE.BufferAttribute(norm,3));
  // Los planos superiores usan x/z como coordenadas de textura.
  const uv=new Float32Array(pos.length/3*2);
  for(let i=0;i<uv.length/2;i++){uv[i*2]=pos[i*3]+.5;uv[i*2+1]=.5-pos[i*3+2]}
  g.setAttribute("uv",new THREE.BufferAttribute(uv,2));
  return g
}

// Tapa superior tipo MX: marco perimetral, cuerpo con la pared del LED retrasada,
// paneles laterales inclinados y las dos aletas que enmarcan la ventana del LED.
// Las cuatro bolsas de las esquinas quedan abiertas, como en la pieza real.
function mouldTop(box){
  const m=mouldMesh(),ox=box?3.35:3.95,oz=box?3.2:3.1;
  // Marco. Por los lados baja hasta la placa entre los dos labios de la base.
  m.loft([
    mouldRing(-7.3,7.3,-7.3,7.3,1.1,.82),mouldRing(-7.3,7.3,-7.3,7.3,1.1,1.3),
    mouldRing(-6.75,6.75,-6.75,6.75,1,2.28),mouldRing(-6.62,6.62,-6.62,6.62,.95,2.4),
    mouldRing(-6.02,6.02,-6.02,6.02,.5,2.4),mouldRing(-5.9,5.9,-5.9,5.9,.45,2.28),
    mouldRing(-5.75,5.75,-5.75,5.75,.4,.1)
  ]);
  for(const s of [-1,1])m.block(s<0?-7.05:6.1,s<0?-6.1:7.05,0,.95,-5.6,5.6,.05,.1);
  // Cuerpo y hueco del vástago.
  const back=[1.2,1.2,.14,.14];
  m.loft([
    mouldRing(-5.1,5.1,-3.97,6.75,[1,1,.14,.14],.1),mouldRing(-5.1,5.1,-3.97,6.75,[1,1,.14,.14],2),
    mouldRing(-5.1,5.1,-3.97,6.56,back,4.7),mouldRing(-5.1,5.1,-3.97,6.38,back,5.45),
    mouldRing(-5.04,5.04,-3.94,6.2,back,5.8),mouldRing(-4.9,4.9,-3.82,5.98,back,5.94),
    mouldRing(-ox-.12,ox+.12,-oz-.12,oz+.12,.32,5.94),mouldRing(-ox,ox,-oz,oz,.3,5.82),
    mouldRing(-ox,ox,-oz,oz,.3,1.6)
  ]);
  for(const s of [-1,1]){
    // Panel lateral inclinado.
    const X=(a,b)=>s>0?[a,b]:[-b,-a],row=(y,x,z)=>mouldRing(...X(4.7,x),-z,z,s>0?[.22,.05,.05,.22]:[.05,.22,.22,.05],y,3);
    m.loft([row(.6,6.9,3.3),row(2.3,6.78,3.24),row(5.62,5.27,3.16),row(5.86,5.08,3.08)],{top:true});
    // Aleta de la ventana del LED.
    m.slab([[-3.8,1],[-6.6,1],[-6.6,2.28],[-6.42,2.45],[-4.2,5.72],[-4.02,5.84],[-3.8,5.84]],...X(4.12,5.1));
    // Refuerzo trasero dentro de la bolsa.
    m.block(...X(4.9,5.5),.5,3.3,3.9,4.7,.1,.05);
  }
  return m.geo()
}
// Repisa y nervios que se ven dentro de la ventana cuando no hay difusor.
function mouldWindow(){
  const m=mouldMesh();
  m.block(-4.15,4.15,.6,1.95,-6.2,-5.35,.08,.05);
  for(const s of [-1,1]){
    m.block(s<0?-4.15:2,s<0?-2:4.15,.6,1.8,-5.4,-3.9,.08,.05);
    m.block(s*1.45-.17,s*1.45+.17,1.2,5.5,-4.16,-3.9,.08,.03)
  }
  return m.geo()
}
// Difusor de una pieza, a ras de las aletas; lleva la textura de puntos en su cara inclinada.
function mouldDiffuser(){
  const m=mouldMesh();
  m.slab([[-3.92,1],[-6.38,1],[-6.38,2.18],[-6.24,2.38],[-4.2,5.42],[-4.08,5.5],[-3.92,5.5]],-4.04,4.04,.12);
  const g=m.geo(),p=g.attributes.position,uv=g.attributes.uv;
  for(let i=0;i<p.count;i++)uv.setXY(i,p.getX(i)/MM/8.08+.5,(p.getY(i)/MM-2.2)/3.3);
  return g
}
// Labios de la base que apoyan en la placa: cuatro esquinas y la lengüeta central.
function mouldFlange(){
  const m=mouldMesh();
  for(const z of [-1,1]){
    const Z=(a,b)=>z>0?[a,b]:[-b,-a];
    for(const x of [-1,1]){
      const X=(a,b)=>x>0?[a,b]:[-b,-a],corner=x>0?(z>0?0:3):(z>0?1:2),r=[.15,.15,.15,.15];r[corner]=1.15;
      const ring=(d,y)=>mouldRing(...X(2.9+d,7.8-d),...Z(5.7,7.8-d),r.map(v=>Math.max(.05,v-d)),y,4);
      m.loft([ring(.06,0),ring(0,.1),ring(0,.66),ring(.16,.82)],{top:true});
      // Pinza de la tapa, visible en el fondo de cada bolsa.
      m.block(...X(5.45,6.2),0,z<0?2.05:2.35,...Z(3.65,5.7),.14,.08)
    }
    m.block(-1.05,1.05,0,1.18,...Z(6.4,7.78),.14,.12);
    m.block(-2.95,2.95,0,.34,...Z(5.9,7),.05,.05)
  }
  return m.geo()
}
// Vástago: corredera con el canto superior achaflanado; la cruz sale directa de ella.
function mouldStem(box){
  const m=mouldMesh(),x=box?3.05:3.55,z=box?2.95:2.75;
  m.loft([mouldRing(-x,x,-z,z,.22,2.4,3),mouldRing(-x,x,-z,z,.22,5.96,3),mouldRing(-x+.12,x-.12,-z+.12,z-.12,.2,6.16,3),mouldRing(-x+.3,x-.3,-z+.3,z-.3,.16,6.23,3)],{top:true});
  return m.geo()
}
// Cruz MX de 4,0 mm con brazos de 1,17 y 1,29. Los cantos de entrada van achaflanados.
function mouldCross(y0=6.1,y1=9.7){
  const m=mouldMesh(),a=2,t=.585,u=.645;
  const ring=(d,y)=>{const A=a-d,T=t-d*.55,U=u-d*.55;
    return [[A,T],[U,T],[U,A],[-U,A],[-U,T],[-A,T],[-A,-T],[-U,-T],[-U,-A],[U,-A],[U,-T],[A,-T]].map(([x,z])=>[x,y,z])};
  m.loft([ring(0,y0),ring(0,y1-.3),ring(.07,y1-.09),ring(.2,y1)]);
  // La tapa es cóncava: se cierra por rectángulos.
  const A=a-.2,T=t-.11,U=u-.11;
  for(const [x0,x1,z0,z1] of [[-A,A,-T,T],[-U,U,T,A],[-U,U,-A,-T]])
    m.quad([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0]);
  // Marcas del molde en dos brazos.
  m.block(-.3,.3,y0,y1-1.15,1.95,2.06,.03,.03);
  return m.geo()
}
// Paredes antipolvo: anillo cerrado en los Box y dos C enfrentadas en los HP.
function mouldGuard(kind){
  const m=mouldMesh(),y=9.6;
  if(kind==="hp"){
    for(const s of [-1,1]){
      const X=(a,b)=>s>0?[a,b]:[-b,-a];
      m.block(...X(2.55,3.35),6,y,-2.45,2.45,.14,.14);
      for(const z of [-1,1])m.block(...X(1.45,2.7),6,y,z>0?1.75:-2.45,z>0?2.45:-1.75,.14,.12)
    }
    return m.geo()
  }
  const w=kind==="raw"?2.52:2.95,d=kind==="raw"?2.4:2.85,r=kind==="raw"?.95:.55,t=.42;
  m.loft([mouldRing(-w,w,-d,d,r,6),mouldRing(-w,w,-d,d,r,y-.15),mouldRing(-w+.12,w-.12,-d+.12,d-.12,r-.1,y),
    mouldRing(-w+t,w-t,-d+t,d-t,r-.2,y),mouldRing(-w+t,w-t,-d+t,d-t,r-.2,6)]);
  return m.geo()
}

// Purpurina dentro del plástico: densidad y color de las motas.
const GLITTER_SW=new Map([["HMX Quantum",[.5,1]],["HMX Reze",[.42,0]],["HMX Iris",[.3,0]],["HMX Grey",[.24,0]],["Akko Starlit",[.4,0]],["Keygeek Roxy",[.46,0]]]);

// Caja de estabilizador tipo Cherry. El alambre entra por -z; la ventana y el tornillo van al otro lado.
function mouldStab(){
  const m=mouldMesh(),h=4.35;
  for(const s of [-1,1]){
    const X=(a,b)=>s>0?[a,b]:[-b,-a];
    m.block(...X(2.42,3.3),0,h,-3.2,5.9,.22,.16);          // costados
    m.block(...X(1.02,3.3),0,3.05,-6.7,-3.05,.3,.2);       // hombros de la ranura del alambre
    m.block(...X(1.02,1.75),0,3.75,-5.9,-3.05,.22,.12);    // guía a cada lado de la ranura
    m.block(...X(1.6,2.6),0,h,3.7,5.0,.12,.05);
    m.block(...X(3.2,3.62),0,1.05,-2.4,2.4,.2,.1);         // aleta que apoya en la placa
  }
  m.block(-2.6,2.6,0,h,2.95,3.75,.16,.06);                 // travesaño entre corredera y ventana
  m.block(-3.3,3.3,0,h,4.95,5.9,.22,.16);                  // frente
  m.block(-2.5,2.5,0,h-.35,-3.3,-2.95,.1,.05).block(-2.6,2.6,0,1.1,3.6,5.1,.05,.05);
  return m.geo()
}
// Corredera del estabilizador; la cruz es la misma que la del switch.
function mouldStabSlide(){
  const m=mouldMesh();
  m.loft([mouldRing(-2.28,2.28,-2.72,2.8,.25,.6,3),mouldRing(-2.28,2.28,-2.72,2.8,.25,5.95,3),
    mouldRing(-2.16,2.16,-2.6,2.68,.22,6.15,3),mouldRing(-2,2,-2.44,2.52,.2,6.23,3)],{top:true});
  for(const s of [-1,1])m.block(s<0?-2.5:2.1,s<0?-2.1:2.5,.6,5.2,-.7,.7,.12,.06);
  return m.geo()
}
// Tornillo M2 de cabeza Phillips con su casquillo moleteado.
function mouldScrew(){
  const m=mouldMesh(),star=(r,y)=>Array.from({length:40},(_,i)=>{const t=i/40*Math.PI*2,k=r*(i%2?.93:1);return [k*Math.cos(t),y,k*Math.sin(t)]}),
    ring=(r,y)=>Array.from({length:24},(_,i)=>{const t=i/24*Math.PI*2;return [r*Math.cos(t),y,r*Math.sin(t)]});
  m.loft([star(1.75,0),star(1.75,.5),star(1.6,.62)],{top:true});
  m.loft([ring(1.35,.6),ring(1.35,.85),ring(1.1,1.12),ring(.7,1.24)],{top:true});
  return m.geo()
}
