// Keycaps modeladas de cero a partir de fotos: huella, paredes, filete del canto y cuenco.
// Medidas en milímetros salvo que se diga; 1u = 19,05 mm.
const CAP_MM=1/19.05;
// f: radio del filete entre la pared y la cara superior; b: barriga de la pared.
const CAP_SHAPE={
  cherry:{f:.42,b:.06},oem:{f:.45,b:.08},asa:{f:.75,b:.12},msa:{f:.95,b:.15},low:{f:.5,b:0},mog:{f:1.7,b:.42},
  sa:{f:.7,b:.22},mt3:{f:.5,b:.1},kat:{f:.75,b:.12},xda:{f:.8,b:.1},osa:{f:.8,b:.14},ksa:{f:.8,b:.18},mda:{f:1,b:.2},
  moa:{f:1.7,b:.45},dsa:{f:.6,b:.08}
};
// Altura de cada anillo de la pared, de la base al arranque del filete.
const CAP_WALL=[0,.035,.16,.36,.58,.8,1],CAP_FILLET=[.2,.4,.6,.8];

// Altura del cuenco en un punto. Un solo muestreador para la malla y para lo que se apoya encima.
function capCrown(x,z,x0,x1,z0,z1,c,H,tt,dish,cyl,space){
  const u=Math.min(1,Math.abs((x-c[0])/(x<c[0]?c[0]-x0:x1-c[0])));
  const v=Math.min(1,Math.abs((z-c[1])/(z<c[1]?c[1]-z0:z1-c[1])));
  const side=1-u*u,end=1-v*v;
  // La barra espaciadora es convexa de delante atrás, y más plana en los extremos.
  const inset=space?-.052*end*(.82+.18*side):dish*side*(cyl?1:end);
  return H+tt*(c[1]-z)-inset;
}
// Cuánto cielo ve la pared a esa altura: las teclas vecinas la tapan más cuanto más abajo.
function capSky(f,H,inset){
  const rise=(1-f)*H,gap=.05+inset*f+inset;
  return 1-rise/Math.hypot(rise,gap)
}
function buildCap(bot,top,c,H,tilt,dish,cyl,space=false,shape=CAP_SHAPE.cherry){
  const N=bot.length,pos=[],uv=[],col=[],idx=[],fine=studioDetail();
  let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;
  for(const [x,z] of top){x0=Math.min(x0,x);x1=Math.max(x1,x);z0=Math.min(z0,z);z1=Math.max(z1,z)}
  const tt=Math.tan(tilt),yTop=(x,z)=>capCrown(x,z,x0,x1,z0,z1,c,H,tt,dish,cyl,space);
  const UV=(x,z)=>[(x-x0)/(x1-x0),1-(z-z0)/(z1-z0)];
  // Por cada punto del contorno: arista ideal, y los dos puntos donde el filete deja la pared y llega al cuenco.
  const rim=top.map(([x,z],i)=>{
    const [bx,bz]=bot[i],y=yTop(x,z),h=Math.hypot(bx-x,bz-z)||1e-6,nx=(bx-x)/h,nz=(bz-z)/h;
    const len=Math.hypot(h,y),r=Math.min(shape.f*CAP_MM,len*.3);
    const px=x-nx*r,pz=z-nz*r;
    return {x,y,z,nx,nz,h,wall:1-r/len,px,pz,py:yTop(px,pz)}
  });
  const put=(x,y,z,s,t,sky)=>{pos.push(x,y,z);uv.push(s,t);col.push(sky,sky,sky)};
  const levels=fine?CAP_WALL:[0,.05,.45,1];
  levels.forEach((t,j)=>rim.forEach((q,i)=>{
    const f=t*q.wall,[bx,bz]=bot[i],belly=4*f*(1-f)*shape.b*CAP_MM-(j?0:.18*CAP_MM);
    put(bx+(q.x-bx)*f+q.nx*belly,q.y*f,bz+(q.z-bz)*f+q.nz*belly,i/N,f,capSky(f,q.y,q.h))
  }));
  const steps=fine?CAP_FILLET:[.5];
  for(const t of steps)rim.forEach((q,i)=>{
    const [bx,bz]=bot[i],ax=bx+(q.x-bx)*q.wall,ay=q.y*q.wall,az=bz+(q.z-bz)*q.wall,a=(1-t)*(1-t),b=2*t*(1-t),d=t*t;
    put(a*ax+b*q.x+d*q.px,a*ay+b*q.y+d*q.py,a*az+b*q.z+d*q.pz,i/N,1-(1-q.wall)*(1-t),1)
  });
  // El último anillo del filete se repite como borde de la cara superior, que lleva sus propios UV.
  rim.forEach((q,i)=>put(q.px,q.py,q.pz,i/N,1,1));
  const rows=levels.length+steps.length+1;
  for(let j=0;j<rows-1;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N,u=a+N,v=b+N;idx.push(a,u,b,b,u,v)}
  const wallN=idx.length,base=pos.length/3;
  const S=dish===0?[1]:fine?[1,.93,.84,.74,.63,.52,.41,.3,.2,.11,.04]:[1,.8,.55,.28];
  for(const s of S)for(const q of rim){const x=c[0]+(q.px-c[0])*s,z=c[1]+(q.pz-c[1])*s;put(x,yTop(x,z),z,...UV(x,z),1)}
  const mid=pos.length/3;put(c[0],yTop(c[0],c[1]),c[1],...UV(c[0],c[1]),1);
  for(let r=0;r<S.length-1;r++)for(let i=0;i<N;i++){const o=base+r*N+i,o2=base+r*N+(i+1)%N,n=o+N,n2=o2+N;idx.push(o,n,o2,o2,n,n2)}
  const last=base+(S.length-1)*N;for(let i=0;i<N;i++)idx.push(last+i,mid,last+(i+1)%N);
  const g=new THREE.BufferGeometry();
  g.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
  g.setAttribute("uv",new THREE.Float32BufferAttribute(uv,2));
  g.setAttribute("color",new THREE.Float32BufferAttribute(col,3));
  g.setIndex(idx);g.addGroup(0,wallN,1);g.addGroup(wallN,idx.length-wallN,0);g.computeVertexNormals();
  const normals=g.attributes.normal,v=new THREE.Vector3(),w=new THREE.Vector3();
  for(let i=0;i<N;i++){
    const wall=base-N+i,face=base+i;
    v.fromBufferAttribute(normals,wall).add(w.fromBufferAttribute(normals,face)).normalize();
    normals.setXYZ(wall,v.x,v.y,v.z);normals.setXYZ(face,v.x,v.y,v.z)
  }
  return{geo:g,rim:N,lip:rows-3,topY:yTop(c[0],c[1]),topW:x1-x0,topD:z1-z0,c,wall:rim[0].wall,
    surface:(x,z)=>yTop(c[0]+x,c[1]+z)}
}
function capGeo(k,row){
  const id=PROF3[st.profile]?st.profile:"cherry",P=PROF3[id],shape=CAP_SHAPE[id]||CAP_SHAPE.cherry,g=.025;
  const H=P.h[row]*CAP_MM,tilt=P.tl[row]*Math.PI/180,dish=P.dish*CAP_MM,fine=studioDetail(),space=isSpace(k.id);
  const seg=fine?9:4,ne=Math.max(3,Math.round((k.iso?2:Math.max(k.w,k.h))*(fine?6:3)));
  if(roundStockKey(k)){
    // Dos semicírculos unidos por lados rectos en las modificadoras.
    const n=fine?20:10;
    const ring=r=>Array.from({length:2*(n+1)},(_,i)=>{
      const side=i<=n?1:-1,t=(i%(n+1)/n-.5)*Math.PI;
      return [side*((k.w-1)/2+Math.cos(t)*r),side*Math.sin(t)*r]
    });
    const depth=.024,angle=tilt*.3;
    const cg=buildCap(ring(.463),ring(.411),[0,0],.46,angle,depth,false,space,{f:.55,b:0});
    const front={xc:0,zb:.463,zt:.411,yt:cg.surface(0,.411),w:k.w-.44,wb:k.w-.38,wt:k.w-.5};
    return Object.assign(cg,{round:true,front,isoTopD:0,tilt:angle,dishD:space?0:depth,cyl:false})
  }
  const cyl=P.cyl&&!k.iso&&k.h<2,c=k.iso?[.12,-.3]:[0,(P.ib-P.fr)/2];
  const outline=k.iso
    ?(x,b,f)=>[[-.75+x,-1+b],[.75-x,-1+b],[.75-x,1-f],[-.5+x,1-f],[-.5+x,-f],[-.75+x,-f]]
    :(x,b,f)=>[[k.w/2-x,-k.h/2+b],[k.w/2-x,k.h/2-f],[-k.w/2+x,k.h/2-f],[-k.w/2+x,-k.h/2+b]];
  const cg=buildCap(roundPoly(outline(g,g,g),P.rb,seg,ne),roundPoly(outline(g+P.ix,g+P.ib,g+P.fr),P.rt,seg,ne),
    c,H,tilt,dish,cyl,space,shape);
  // Cara frontal, para las leyendas impresas ahí.
  const xc=k.iso?.125:0,zb=(k.iso?1:k.h/2)-g,zt=zb-P.fr,yt=cg.surface(xc-c[0],zt-c[1]);
  const wb=(k.iso?1.25:k.w)-2*g,wt=wb-2*P.ix;
  return Object.assign(cg,{isoTopD:k.iso?1-2*g-P.ib-P.fr:0,tilt,dishD:space?0:dish,cyl,
    front:{xc,zb,zt,yt,w:(wb+wt)/2,wb,wt,belly:shape.b*CAP_MM}})
}

// Plástico de una keycap. La pared no ve todo el cielo, pero las teclas vecinas le devuelven luz de su
// mismo color: por eso en las fotos los laterales claros se ven saturados y los negros no se hunden.
function capFinish(abs,params,led){
  const opts={...params,vertexColors:true,metalness:0,roughness:abs?.36:.6,envMapIntensity:abs?.56:.5};
  if(!studioDetail())return new THREE.MeshStandardMaterial(opts);
  if(abs)Object.assign(opts,{clearcoat:.16,clearcoatRoughness:.3});
  const mat=new THREE.MeshPhysicalMaterial(opts);
  mat.customProgramCacheKey=()=>"keeblab-cap-v2";
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uGrain={value:studioGrain()};
    shader.uniforms.uStrength={value:abs?.3:1};
    shader.uniforms.uSpill={value:led||new THREE.Color(0)};
    shader.vertexShader="varying vec3 vPiece;\nvarying vec3 vFacing;\n"+shader.vertexShader.replace(
      "#include <begin_vertex>","#include <begin_vertex>\n vPiece=position;vFacing=normal;");
    shader.fragmentShader=`
      varying vec3 vPiece;
      varying vec3 vFacing;
      uniform sampler2D uGrain;
      uniform float uStrength;
      uniform vec3 uSpill;
    `+shader.fragmentShader
      .replace("#include <color_fragment>",`
        // El plástico blanco de verdad devuelve algo menos de luz que el papel: deja sitio al sombreado del cuenco.
        float capSky=vColor.r;
        diffuseColor.rgb*=mix(1.,.86,smoothstep(.3,.9,max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b))));
      `)
      .replace("#include <roughnessmap_fragment>",`
        #include <roughnessmap_fragment>
        // Textura del molde proyectada por cada cara, sin estirarse en las paredes.
        vec3 side=normalize(vFacing);side*=side*side*side*abs(side);side/=side.x+side.y+side.z;
        vec4 mould=texture2D(uGrain,vPiece.xz*.95)*side.y+texture2D(uGrain,vPiece.xy*.95)*side.z+texture2D(uGrain,vPiece.zy*.95)*side.x-.5;
        // La ondulación suave pesa poco: basta una lectura, con las tres proyecciones mezcladas en la coordenada.
        vec4 soft=texture2D(uGrain,(vPiece.zx*side.y+vPiece.yx*side.z+vPiece.yz*side.x)*.47+.31)-.5;
        roughnessFactor=clamp(roughnessFactor+(mould.b*.12+soft.b*.04)*uStrength,.08,1.);
        diffuseColor.rgb*=1.+(mould.a*.06+soft.a*.015)*uStrength;
        float low=1.-smoothstep(0.,.36,vPiece.y);
        totalEmissiveRadiance+=uSpill*low*low*(.075+.36*diffuseColor.rgb);
      `)
      .replace("#include <normal_fragment_maps>",`
        #include <normal_fragment_maps>
        vec3 bump=vec3(mould.r+soft.r*.35,mould.g+soft.g*.35,mould.b)*.17*uStrength;
        normal=normalize(normal+mat3(viewMatrix)*bump);
      `)
      .replace("vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;",`
        vec3 bounce=1./(1.-min(diffuseColor.rgb*.92,vec3(.9))*(1.-capSky));
        if(klPass.x<.5)bounce*=capSky;
        vec3 totalDiffuse=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*bounce;`)
      .replace("vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;",`
        vec3 mirror=inverseTransformDirection(reflect(-geometry.viewDir,geometry.normal),viewMatrix);
        float openSky=mix(1.,smoothstep(-.35,.4,mirror.y),.85*(1.-capSky*.6))*mix(.5,1.,capSky);
        #ifdef USE_CLEARCOAT
          clearcoatSpecular*=openSky;
        #endif
        vec3 totalSpecular=(reflectedLight.directSpecular+reflectedLight.indirectSpecular)*openSky;`)
  };
  return mat
}

// PC transparente. Dos pasadas que filtran lo de detrás con el color del plástico (caras de dentro y de fuera)
// y una última que solo añade lo que devuelve la superficie: reflejos, aristas y una veladura mínima.
function clearFilter(color,side){
  const c=new THREE.Color(color),peak=Math.max(c.r,c.g,c.b,.001),sat=1-Math.min(c.r,c.g,c.b)/peak;
  // Cuanto más teñido, más filtra; el incoloro apenas oscurece.
  for(const ch of ["r","g","b"])c[ch]=Math.pow(c[ch]/peak,.55)*(.86-.06*sat);
  return new THREE.MeshBasicMaterial({color:c,side,transparent:true,depthWrite:false,blending:THREE.MultiplyBlending,toneMapped:false,fog:false})
}
function clearPlastic(color,opacity,roughness,edge=.55,gloss=.7){
  const studio=studioDetail(),opts={color,transparent:true,opacity,roughness,depthWrite:false,envMapIntensity:.9};
  const mat=studio?new THREE.MeshPhysicalMaterial({...opts,clearcoat:.9*gloss,clearcoatRoughness:.07}):new THREE.MeshStandardMaterial(opts);
  mat.customProgramCacheKey=()=>"clear-cap-2";
  mat.onBeforeCompile=shader=>{
    shader.uniforms.uClear={value:new THREE.Vector2(edge,gloss)};
    shader.fragmentShader="uniform vec2 uClear;\n"+shader.fragmentShader.replace("#include <output_fragment>",`
      // De canto se atraviesa más plástico: coge más color y deja ver menos.
      float rimK=pow(1.-abs(dot(normal,normalize(vViewPosition))),2.6)*uClear.x;
      outgoingLight+=diffuseColor.rgb*rimK*.5;
      diffuseColor.a=clamp(diffuseColor.a+rimK+uClear.y*max(0.,dot(outgoingLight,vec3(.33))-.3),0.,.92);
      #include <output_fragment>`)
  };
  return mat
}
// mats: materiales ya hechos en este montaje; las teclas del mismo color los comparten.
function clearCap(mats,k,cg,cap,leg,art,led,lit){
  const lib=K3.geoC||(K3.geoC=new Map()),keep=(id,make)=>{if(!lib.has(id)){const g=make();g.userData.keep=1;lib.set(id,g)}return lib.get(id)};
  const id="clear|"+cap+"|"+led;
  if(!mats.has(id)){
    const pale=mixHex(cap,"#ffffff",.12),wall=clearPlastic(mixHex(cap,"#ffffff",.3),.1,.09,1,.85),top=clearPlastic(pale,.1,.34,.6,.25);
    if(led)for(const [m,f] of [[wall,.2],[top,.05]]){m.emissive=new THREE.Color(led).multiply(new THREE.Color(pale));m.emissiveIntensity=f}
    mats.set(id,{wall,top,back:clearFilter(cap,THREE.BackSide),front:clearFilter(cap,THREE.FrontSide),
      skin:clearPlastic(cap,.04,.14,.4,.4),post:clearPlastic(mixHex(cap,"#ffffff",.35),.16,.16,1.3,.5),none:new THREE.MeshBasicMaterial({visible:false})})
  }
  const M=mats.get(id),m=new THREE.Mesh(cg.geo,[M.top,M.wall]);
  m.name="clear-cap";m.renderOrder=14;m.castShadow=true;
  const add=(geo,mat,order)=>{const o=new THREE.Mesh(geo,mat);o.renderOrder=order;m.add(o);return o};
  add(cg.geo,M.back,10);
  // Hueco interior: deja paredes de 1,5 mm y un techo de 1,6.
  const wall=1.5*CAP_MM*2,roof=1-1.6*CAP_MM/cg.topY;
  add(cg.geo,M.skin,12).scale.set((k.w-wall)/k.w,roof,(k.h-wall)/k.h);
  // Poste de 5,5 mm que baja del techo y abraza la cruz del switch sin tocar la carcasa.
  const h=cg.topY*roof,posts=hasStab(k)?[-stabOffset(k),0,stabOffset(k)]:[0];
  for(const x of posts)add(keep("clearPost"+h.toFixed(3),()=>new THREE.CylinderGeometry(2.75*MM,2.75*MM,h-.005,32,1,true).translate(0,h/2+.0025,0)),M.post,11).position.x=x;
  add(cg.geo,M.front,13);
  // Grabado opaco sobre la tapa.
  const ink=new THREE.MeshStandardMaterial({map:legendTextureC(k,"clear",leg,cg,art),transparent:true,depthWrite:false,roughness:.5,envMapIntensity:.5,
    polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});
  if(!art){ink.emissive=new THREE.Color(0xffffff);ink.emissiveMap=ink.map;ink.emissiveIntensity=lit?.8:.16}
  add(cg.geo,[ink,M.none],15);
  return m
}
