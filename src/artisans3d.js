// Las figuras. Cada una devuelve piezas {d: volumen, c: color o función de color, m: acabado}.
// "resin": escena dentro de resina transparente (y=0 es el fondo de la tecla). El resto va encima de la keycap.
const SCULPTS=(()=>{
  const {ball,egg,rod,box,drum,ring,cord,join,cut,both,twin,at,turn,spin,bump,shell,strip}=SDF;
  const P=(d,c,m="paint",wash,n)=>({d,c,m,wash,n}),L=(d,c,n)=>P(d,c,"pla",undefined,n),K=(d,c,n)=>P(d,c,"silk",undefined,n);
  const soft=(d,w=.007)=>clamp01(.5-d/(2*w)); // 1 dentro, 0 fuera: borde de pintura sin dientes
  const mixed=(a,b,t)=>t<=0?a:t>=1?b:mixHex(a,b,Math.round(t*12)/12);
  // Ojo de cristal pintado: pupila, iris que se aclara abajo y dos reflejos, todo en la propia esfera.
  const eyes=(x,y,z,r,c="#121014",iris)=>{const glow=iris||mixHex(c,"#8a6a58",.55);
    return [P(twin(ball(x,y,z,r)),(X,Y,Z)=>{const u=(X-(X<0?-x:x))/r,v=(Y-y)/r,w=(Z-z)/r;
      if(hypot(u+.34,v-.46,w-.80)<.33||hypot(u-.36,v+.30,w-.86)<.14)return "#ffffff";
      return mixed(c,glow,clamp01((-v-.02)*1.5)*soft(hypot(u,v+.12)-.80,.1)*soft(.40-hypot(u,v-.08),.1))},"gloss",.12)]};
  // Mechones finos que salen del centro de la cara hacia fuera.
  const hair=(cx,cy,cz)=>(x,y,z)=>{x-=cx;y-=cy;z-=cz;const q=hypot(x,y)+.012,r=hypot(q,z);x/=q;y/=q;
    return noise3(x*8,y*8,z/r*4+r*3)*.55+noise3(x*19+5,y*19,z/r*7)*.6};
  const smile=(y,z,w,r=.008,drop=.03)=>cord([[-w,y,z-.006,r],[-w*.55,y-drop*.8,z,r],[0,y-drop,z+.003,r],[w*.55,y-drop*.8,z,r],[w,y,z-.006,r]],.004);
  // lecho de resina teñida: ocupa el fondo de la tecla y toma el color elegido
  let HALF=.43,DEEP=.43; // medio ancho y medio fondo del lecho: crecen con la tecla
  // Llega casi a las paredes y solo tiene relieve por arriba, como una capa ya curada.
  const pour=(a,b,h,amp,f)=>bump(box(0,h/2+.004,0,a,h/2,b,.035),amp,(x,y,z)=>-fbm3(x*f+3,y*f,z*f)*1.3*clamp01((y-h+.05)/.05));
  // Fondos con escena: nubes, piedras, cristales o agua, recortados por las paredes de la tecla.
  const floorOf=(kind,seed=7)=>{
    const a=HALF+.018,b=DEEP+.018,wall=box(0,.2,0,a,.24,b,.03);let s=seed;const q=()=>(s=s*16807%2147483647)/2147483647;
    const n=Math.round(15*(a/.448)*(b/.448)),spot=()=>[(q()*2-1)*a*.95,(q()*2-1)*b*.95];
    let f,tone=(x,y,z)=>mixed("#ffffff","#7d7d8a",.4+fbm3(x*5+9,y*5,z*5)*1.2+(.20-y)*2.2);
    if(kind==="cloud")f=bump(join(.035,box(0,.08,0,a,.09,b,.02),...[...Array(n)].map(()=>{const [x,z]=spot();return egg(x,.15+q()*.035,z,.10+q()*.05,.065+q()*.03,.09+q()*.05)})),.007,(x,y,z)=>-fbm3(x*13,y*13,z*13));
    else if(kind==="rock")f=bump(join(.006,box(0,.07,0,a,.08,b,.01),...[...Array(n+6)].map(()=>{const [x,z]=spot(),r=.05+q()*.065;return turn(box(x,.145,z,r,r*(.5+q()*.3),r*(.7+q()*.3),r*.32),q()*36-18,q()*180,q()*36-18,x,.145,z)})),.006,(x,y,z)=>fbm3(x*24,y*24,z*24));
    else if(kind==="crystal"){
      const shard=(x,z,r,h,t,o)=>{const e=turn((X,Y,Z)=>{X-=x;Z-=z;let d=-9;for(let i=0;i<3;i++){const c=cos(i*PI/3+o),k=sin(i*PI/3+o);d=max(d,abs(X*c+Z*k))}return max(d-r,(d*1.25+Y-h)*.62)},t[0],0,t[1],x,0,z);return e};
      f=join(0,bump(box(0,.07,0,a,.085,b,.01),.012,(x,y,z)=>-fbm3(x*12,y*12,z*12)),...[...Array(n+8)].map(()=>{const [x,z]=spot(),far=clamp01(hypot(x/a,z/b));return shard(x,z,.034+q()*.034,.20+q()*.07+far*.17*q(),[z*50+q()*20-10,-x*50+q()*20-10],q()*3)}));
      tone=(x,y,z)=>mixed("#8d8d98","#ffffff",(y-.13)*6+noise3(x*17,y*3,z*17)*.4)}
    else{ // agua con ondas alrededor de la flor
      f=bump(box(0,.085,0,a,.095,b,.012),.007,(x,y,z)=>{const r=hypot(x,z-.02);return y>.1?-sin(r*62-1)*Math.exp(-r*3.2)*1.3-noise3(x*9,2,z*9)*.7:0});
      tone=(x,y,z)=>mixed("#ffffff","#6f7f8c",.35+noise3(x*7,2,z*7)*.8+(.13-y)*5)}
    return P(both(.01,f,wall),tone,"base",.9)};
  // purpurina y burbujas: bolitas sueltas, sin pasar por el escultor
  const flake=(n,seed,y0,y1,R,r,c,m="metal",hx=R)=>{const dots=[];let s=seed;const q=()=>(s=s*16807%2147483647)/2147483647;
    for(let i=0;i<n;i++)dots.push([(q()*2-1)*hx,y0+q()*(y1-y0),(q()*2-1)*R,r*(.6+q()*.7)]);return{dots,c,m}};
  const heart=(cx,cy,cz,s,depth=.5)=>(x,y,z)=>{ // corazón hinchado, tumbado y mirando arriba y al frente
    x=abs(x-cx)/s;y=(y-cy)/s;z=(z-cz)/s;
    const e=hypot(x*.98-.0,(y-.62*x)*1.05,z/depth);return (e-.78+.08*max(0,-y))*s*.62*min(1,depth*1.5)};
  const tilt=(f,a,y,z=0)=>turn(f,-a,0,0,0,y,z);
  const petal=(R,w,h,lift)=>(x,y,z)=>{ // pétalo curvado que sale del eje
    const t=clamp01(z/R),W=w*sqrt(max(.02,sin(PI*min(1,.16+t*.84)))),Y=lift*t*t;
    return max(abs(y-Y-x*x*1.2)-h,hypot(x/W,(z-R*.52)/(R*.52))*W*.9-W*.9)*.62};
  const star5=(R,q,h)=>(x,y,z)=>{const s=2*PI/5,a=atan2(x,y),b=abs(a-s*floor(a/s+.5)),r=hypot(x,y),u=r*cos(b),v=r*sin(b);
    const ax=R,bx=q*cos(PI/5),by=q*sin(PI/5),l=hypot(by,ax-bx),d=((u-ax)*by+v*(ax-bx))/l;return (d+abs(z)*(R*.42/h))*.78};
  const wing=(pts,t)=>join(.02,...pts.map(q=>rod(q[0],q[1],t,q[2]??t*.6)));
  const spun=(c,a)=>{const q=a*PI/180,k=cos(q),j=sin(q);return(x,y,z,nx,ny,nz)=>c(x*k-z*j,y,x*j+z*k,nx*k-nz*j,ny,nx*j+nz*k)};
  const S={};

  /* ---------- pintadas a mano ---------- */
  S.skull=()=>{
    const head=join(.09,egg(0,.33,-.03,.30,.285,.32),box(0,.13,.10,.155,.10,.13,.05),twin(egg(.19,.24,.12,.10,.075,.12)));
    const holes=[twin(egg(.118,.29,.285,.083,.088,.16)),twin(rod([.018,.175,.27],[.034,.142,.30],.021,.026)),twin(egg(.30,.27,.08,.05,.09,.09))];
    const teeth=twin(cut(.004,box(.06,.075,.205,.085,.055,.035,.022),...[.0,.037,.074,.111].map(x=>box(x,.07,.24,.0045,.07,.03,.002)),box(0,.078,.25,.2,.005,.04,.002)));
    const bone=(x,y,z)=>{const hole=min(...holes.map(h=>h(x,y,z)));return hole<.02&&z>.08?mixed("#8a7150","#1d1512",soft(hole+.006,.022)):mixed("#efe4cc","#b99e74",.18+max(0,.24-y)*1.2+fbm3(x*7,y*7,z*7)*.9)};
    return [P(bump(cut(.035,head,...holes),.006,(x,y,z)=>fbm3(x*14,y*14,z*14)),bone,"paint",1),P(teeth,(x,y,z)=>mixed("#efe6d2","#a98d62",max(0,.09-y)*6),"paint",1),
      P(twin(ball(.116,.285,.205,.019)),"#a45cff","glow",0)]};
  S.cat=()=>{
    const E=[.125,.285,.235,.056],fur=(x,y,z,nx,ny,nz)=>{
      const e=hypot(abs(x)-E[0],y-E[1],z-E[2]);if(e<.074)return "#3a1f12";
      const j=noise3(x*30,y*30,z*30)*.05,a=abs(x)+j,muz=hypot(a*.9,(y-.17)*1.15,z-.27);
      const s=sin(a*50+y*7)>.25&&y>.37&&a<.19&&z>-.15||a>.2&&sin(y*58+a*14)>.25,t=.5+noise3(x*46,y*46,z*20)*.8;
      return muz<.155||y<.07?mixed("#fff6e6","#ead2b0",t*.6):s?mixed("#b4551a","#8c3a10",t):mixed("#f0a045","#d67f2a",t)};
    const ear=turn(cut(.012,both(.015,rod([.17,.38,-.03],[.235,.625,-.045],.125,.012),box(.2,.45,-.055,.2,.3,.07,.03)),both(.01,rod([.18,.38,.03],[.226,.555,.02],.074,.01),box(.2,.45,.03,.2,.3,.05,.02))),0,-10,0);
    const head=join(.05,egg(0,.265,-.02,.315,.245,.27),twin(ear),twin(egg(.062,.175,.235,.082,.062,.075)),egg(0,.12,.21,.07,.045,.06),twin(egg(.22,.17,.11,.10,.08,.12)),twin(egg(.12,.36,.18,.07,.035,.06)));
    const paws=join(.03,twin(egg(.15,.035,.285,.082,.058,.095)),egg(0,.10,-.05,.27,.13,.25));
    const toes=twin(join(0,...[-.027,.027].map(q=>rod([.15+q,.02,.40],[.15+q,.085,.345],.007))));
    const socket=twin(ball(E[0],E[1],E[2]+.008,E[3]+.004)),hairs=hair(0,.22,.25);
    return [P(bump(cut(.012,join(.04,head,paws),socket,toes,(x,y)=>y+.012),.0065,(x,y,z)=>hairs(x,y,z)*clamp01((hypot(x,y-.17)-.10)*7)),fur,"paint",.9),
      P(twin(both(.01,rod([.178,.39,.012],[.224,.56,-.004],.062,.01),box(.2,.45,.012,.2,.3,.032,.02))),(x,y,z)=>mixed("#eda59c","#b9635f",(.5-y)*4),"paint",.6),
      ...eyes(...E,"#10140a","#9ccb3d"),P(join(.012,egg(0,.222,.302,.032,.018,.018),rod([0,.215,.308],[0,.2,.31],.012,.006)),"#c9505e","gloss",.3),
      P(join(.004,rod([0,.2,.31],[0,.168,.312],.0055),twin(cord([[0,.168,.312,.0055],[.032,.15,.314,.0055],[.066,.158,.302,.0045]]))),"#5b2f1e"),
      P(twin(join(0,...[[.215,.02],[.19,-.005],[.168,-.035]].map(([y,d])=>cord([[.10,y-.01,.295,.0045],[.24,y+d*.6,.275,.0035],[.37,y+d-.02,.2,.0015]])))),"#fffaf0","gloss",0)]};
  S.ghost=()=>{
    // una sábana de verdad: pliegues que nacen en la cabeza y se abren abajo
    const fold=(x,y,z)=>{const a=atan2(x,z),d=clamp01((.40-y)*2.6);return d*(.032*sin(a*7+.6)+.018*sin(a*12+y*9)+.01*sin(a*23+2))};
    const cloth=(x,y,z)=>{const t=clamp01((.44-y)/.44),r=.215+.10*t*t+fold(x,y,z),top=hypot(x/.98,(y-.40)*1.05,z/.96)-.222;
      return (y>.40?top:hypot(x,z)-r)*.62};
    const hem=(x,y,z)=>.012+.022*sin(atan2(x,z)*7+.6+PI)-y,body=both(.012,join(.05,cloth,twin(rod([.2,.29,.09],[.325,.315,.17],.062,.034)),rod([0,.55,-.01],[.035,.66,-.05],.10,.022)),hem);
    const E=[.086,.385,.192],hole=twin(egg(E[0],E[1],E[2]+.02,.046,.062,.06)),mouth=egg(0,.275,.235,.034,.042,.05);
    return [P(cut(.014,body,hole,mouth),(x,y,z)=>min(hole(x,y,z),mouth(x,y,z))<.004?"#171022":mixed("#fbf8f2","#aaa2cc",(.30-y)*1.2-fold(x,y,z)*9),"paint",1),
      P(join(0,twin(egg(E[0],E[1],E[2]-.012,.043,.058,.03)),egg(0,.275,.208,.03,.038,.02)),"#0d0914","gloss",.1),
      P(twin(ball(E[0]-.004,E[1]+.012,E[2]+.012,.0125)),"#ffd27a","glow",0),
      // farolillo de papel en la mano
      P(egg(.325,.17,.21,.052,.062,.052),(x,y)=>abs(y-.17)<.044?mixed("#fff0a8","#ff9a2e",abs(y-.17)*17):"#3a2418","glow",0),P(join(0,drum(.325,.232,.21,.026,.008,.003),drum(.325,.108,.21,.026,.008,.003),turn(ring(.325,.262,.21,.026,.0045),90,0,0,.325,.262,.21)),"#4a3020","paint",.6)]};
  S.slime=()=>{ // moco de mazmorra: se ha tragado una llave y gotea por los lados de la tecla
    const drip=(x,z,y,r)=>cord([[x*.8,.05,z*.8,r*1.3],[x,.0,z,r],[x*1.1,y,z*1.1,r*1.12]],.03);
    const blob=join(.07,egg(-.02,.17,-.03,.29,.24,.27),egg(.09,.27,-.05,.17,.17,.16),egg(0,.02,.0,.35,.055,.34),drip(.15,.345,-.12,.042),drip(-.17,.345,-.055,.036),drip(.36,.05,-.10,.036),drip(-.355,.12,-.05,.032));
    const pit=(x,y,z)=>min(...[[-.19,.27,.13,.03],[.17,.14,.21,.022],[-.05,.38,.10,.018],[.22,.33,.04,.02]].map(([a,b,c,r])=>hypot(x-a,y-b,z-c)-r));
    const lid=(x,y,z,r)=>both(.004,ball(x,y,z,r*1.12),(X,Y,Z)=>y+r*.22-Y+(Z-z)*.12);
    return [P(cut(.012,blob,pit),(x,y,z)=>mixed("#2c8f3f","#b9ee5c",y*2.3+noise3(x*5,y*5,z*5)*.35),"jelly",.6),
      P(turn(join(0,ring(-.1,.17,.02,.05,.013),rod([-.05,.17,.02],[.10,.17,.02],.013),box(.085,.17,.05,.011,.012,.03,.003),box(.05,.17,.045,.011,.012,.024,.003)),62,18,12,0,.17,.04),"#d9a63a","metal",.4),
      P(join(0,ball(-.16,.36,.17,.068),ball(.055,.45,.12,.052)),(x,y,z)=>{const L=x<-.05,u=L?(x+.16)/.068:(x-.055)/.052,v=L?(y-.36)/.068:(y-.45)/.052,w=L?(z-.17)/.068:(z-.12)/.052;
        return hypot(u+.3,v-.4,w-.85)<.24?"#ffffff":hypot((u-.08)*1.9,v+.08)<.62&&w>0?"#14100a":hypot(u-.05,v+.08)<.66&&w>0?"#e79a22":"#f7f3dc"},"gloss",.15),
      P(join(0,lid(-.16,.36,.17,.068),lid(.055,.45,.12,.052)),"#4f9f3a","gloss",.4),
      P(cord([[-.13,.215,.255,.009],[-.04,.185,.29,.010],[.08,.20,.268,.010],[.14,.245,.225,.008]],.005),"#1f5a22","gloss",0),
      P(join(0,rod([-.045,.19,.285],[-.043,.225,.285],.013,.003),rod([.075,.205,.268],[.074,.236,.266],.012,.003)),"#fbf6df","gloss",0)]};
  S.shroom=()=>{ // amanita: láminas debajo del sombrero, anillo colgando y verrugas en relieve
    const cap=(x,y,z)=>{const a=atan2(x,z),R=.335+.012*sin(a*3+1)+.008*sin(a*7);return cut(.012,(X,Y,Z)=>(hypot(X/R,(Y-.355)/.255,Z/R)-1)*.235,(X,Y,Z)=>(hypot(X/(R-.02),(Y-.325)/.115,Z/(R-.02))-1)*.11,(X,Y)=>Y-.315)(x,y,z)};
    const wart=[],q=(i,k)=>NOISE[(i*37+k*101)&4095];
    for(let i=0;i<30;i++){const t=(i+.6)/30,a=i*2.4,h=1-t*.93,r=sqrt(1-h*h);wart.push([sin(a)*r*.327,.355+h*.25,cos(a)*r*.327,.024+.022*abs(q(i,1))+.012*h])}
    const near=(x,y,z)=>{let d=9;for(const [a,b,c,r] of wart)d=min(d,hypot(x-a,y-b,z-c)-r);return d};
    const gills=spin(box(0,.335,.17,.0045,.055,.145,.003),44);
    const stem=join(.03,bump(join(.05,rod([.012,-.01,0],[0,.36,0],.098,.068),egg(.01,.0,0,.145,.075,.145)),.006,(x,y,z)=>noise3(atan2(x,z)*7,y*8,2)),ring(.012,.045,0,.118,.014),ring(.012,.082,0,.106,.011));
    const skirt=(x,y,z)=>{const a=atan2(x,z),r=hypot(x,z),t=clamp01((.262-y)/.07);return max(abs(r-.075-.055*t-.008*sin(a*9)*t)-.0075,abs(y-.227)-.036)*.7};
    const leaf=(x,z,a,s)=>turn(at((X,Y,Z)=>max(abs(Y-.03*sin(Z*9+1))-.007,hypot(X/(.055*sqrt(max(.03,sin(PI*min(1,.08+clamp01((Z+.12)/.24)*.9))))),Z/.12)*.05-.05)*.7,x,.02,z,s),0,a,0,x,.02,z);
    return [P(cap,(x,y,z,nx,ny)=>ny<-.25?"#f2e3c4":mixed(mixed("#d92a18","#8d0d10",(.44-y)*3.2+fbm3(x*7,y*7,z*7)*.4),"#e8571f",clamp01((y-.54)*5)),"gloss",.8),
      P(both(.006,(x,y,z)=>near(x,y,z)+.007*noise3(x*60,y*60,z*60),(x,y,z)=>-cap(x,y,z)-.004),(x,y,z)=>mixed("#fffaf0","#d9c8a4",.3+noise3(x*50,y*50,z*50)*.7),"paint",.9),
      P(both(.003,gills,(x,y,z)=>hypot(x,z)-.31),"#efdcb8","paint",1),P(stem,(x,y,z)=>mixed("#f6ecd6","#a98c60",(.10-y)*4+noise3(x*30,y*9,z*30)*.35),"paint",1),P(skirt,"#f3e6c9","paint",1),
      P(bump(egg(0,-.02,.0,.30,.055,.30),.022,(x,y,z)=>-abs(noise3(x*26,y*26,z*26))-.4*noise3(x*60,y*60,z*60)),(x,y,z)=>mixed("#6f9a35","#28471a",.45+noise3(x*28,y*28,z*28)),"paint",1),
      P(join(0,leaf(.2,.2,40,1),leaf(-.22,.13,-70,.85)),(x,y,z)=>x>0?mixed("#c9742a","#8a3c14",.4+noise3(x*20,y,z*20)):mixed("#d9a13a","#93591a",.4+noise3(x*20,y,z*20)),"paint",.8)]};
  S.rose=()=>{
    // capullo en espiral y tres coronas de pétalos abiertos
    const bud=(x,y,z)=>{const r=hypot(x,z),a=atan2(x,z),t=(r-.012-a*.0088)/.055,w=abs(t-floor(t+.5))*.055,top=.44-.9*r*r-.03*sin(a*3+r*30);
      return max(w-.0145,max(r-.17,y-top,.1-y))*.6};
    const crown=(n,R,w,l,y,o)=>at(spin(petal(R,w,.016,l),n,o),0,y,0);
    const red=(x,y,z)=>mixed("#c81f3f","#5e0618",clamp01(.75-hypot(x,z)*1.3-(y-.2)*.9)+fbm3(x*9,y*9,z*9)*.3);
    return [P(bud,red,"paint",1,7),P(crown(5,.30,.17,.24,.16,.3),red,"paint",1,7),P(crown(5,.345,.19,.15,.105,.93),red,"paint",1,7),P(crown(6,.375,.17,.05,.06,.1),red,"paint",1,7),
      P(at(spin(petal(.42,.10,.012,-.01),5,.5),0,.02,0),(x,y,z)=>mixed("#2f6b34","#17401d",.3+fbm3(x*12,y*9,z*12)),"paint",1)]};
  S.paw=()=>{
    const pads=[[.225,.245,.185,.05,.062,.036],[.083,.335,.262,.05,.066,.038]];
    const base=join(.05,egg(0,.18,-.04,.285,.21,.27),twin(egg(.215,.215,.10,.095,.115,.10)),twin(egg(.083,.295,.17,.092,.115,.105)),egg(0,.13,.2,.15,.11,.09));
    const tuft=(x,y,z)=>{return noise3(x*48,y*9+z*5,z*26)*.75+noise3(x*90,y*17,z*50)*.35};
    const main=join(.035,egg(0,.115,.275,.075,.058,.045),twin(egg(.07,.09,.262,.056,.048,.042)),egg(0,.155,.262,.05,.04,.035));
    const claw=join(0,...[-1,1].flatMap(q=>pads.map(([x,y,z,,h])=>cord([[x*q,y+h*.8,z+.01,.016],[x*q,y+h+.022,z+.045,.010],[x*q,y+h+.02,z+.075,.002]],.004))));
    return [P(cut(.012,bump(base,.012,tuft),(x,y)=>y+.01),(x,y,z)=>mixed("#fffaf2","#c9a883",.12+(.13-y)*2.4+noise3(x*40,y*9,z*40)*.45),"paint",.95),
      P(bump(join(0,main,...pads.map(p=>twin(egg(...p)))),.0025,(x,y,z)=>noise3(x*70,y*70,z*70)),(x,y,z)=>mixed("#ee8d9d","#c65d74",.35+noise3(x*13,y*13,z*13)*.8),"gloss",.6),P(claw,(x,y,z)=>mixed("#f4e6d2","#c59c86",(.3-z)*6),"gloss",.3)]};
  S.bat=()=>{
    const lob=u=>.10*abs(sin(u*PI*3)),w=(x,y,z)=>{x=abs(x);const u=clamp01((x-.08)/.34),top=.40+.15*sin(u*PI*.85),low=.13+lob(u)+.16*u,zz=-.07+.14*u*u;return max(abs(z-zz)-.011-.004*sin(u*PI*6),x-.42,y-top,low-y)*.55};
    const arm=twin(join(.006,cord([[.09,.40,-.05,.026],[.20,.54,-.055,.02],[.40,.555,.06,.012],[.42,.60,.07,.004]],.01),...[[.415,.32,.06],[.30,.155,.0],[.19,.135,-.04]].map(([a,b,c])=>cord([[.21,.535,-.045,.015],[(.21+a)/2+.02,(.535+b)/2+.02,(c-.045)/2+.004,.010],[a,b,c,.005]],.004))));
    const E=[.07,.385,.152,.042],body=join(.045,egg(0,.18,0,.15,.175,.135),egg(0,.36,.03,.17,.15,.145),egg(0,.315,.155,.062,.045,.05),twin(cut(.008,both(.01,rod([.10,.46,.01],[.165,.665,-.01],.078,.01),box(.13,.57,.0,.2,.2,.04,.02)),rod([.108,.47,.055],[.158,.62,.035],.045,.008))));
    const feet=twin(join(0,...[-.03,0,.03].map(q=>cord([[.07+q*.4,.03,.10,.018],[.07+q,.012,.165,.014],[.07+q*1.15,-.004,.195,.005]],.004))));
    return [P(bump(cut(.008,body,twin(ball(E[0],E[1],E[2]+.008,E[3]+.003))),.009,(x,y,z)=>noise3(x*42,y*11,z*42)*.8+noise3(x*80,y*22,z*80)*.3),(x,y,z)=>{const e=hypot(abs(x)-E[0],y-E[1],z-E[2])<.055;return e?"#120a18":mixed(z>.07&&y<.25?"#8a6fa6":"#4a3660","#1d1428",.35+noise3(x*42,y*11,z*42)*.55)},"paint",.9),
      P(w,(x,y,z)=>mixed("#5d2c55","#1c0f22",.4+noise3(x*13,y*13,1)*.6+(.3-y)),"paint",.8),P(arm,"#2b1c38","paint",.9),P(feet,"#2b1c38","paint",1),
      ...eyes(...E,"#16040a","#d8452f"),P(join(.006,twin(egg(.016,.335,.205,.016,.013,.012)),ball(0,.345,.2,.014)),"#c77f9f","gloss",.5),
      P(twin(rod([.027,.298,.19],[.028,.262,.196],.0105,.002)),"#fffbe9","gloss",.1),P(cord([[-.05,.302,.182,.004],[0,.293,.205,.0045],[.05,.302,.182,.004]],.003),"#0e0713")]};
  S.demon=()=>{ // máscara de oni: ceño, arrugas, colmillos y boca abierta
    const brow=twin(cord([[.022,.355,.262,.034],[.10,.40,.255,.042],[.20,.445,.17,.03]],.02));
    const face=join(.035,egg(0,.28,-.02,.285,.27,.255),brow,twin(egg(.175,.24,.17,.075,.06,.07)),join(.02,egg(0,.275,.255,.042,.05,.045),twin(egg(.04,.25,.25,.03,.026,.03))),egg(0,.07,.18,.12,.075,.09),twin(rod([.27,.30,-.02],[.40,.42,-.09],.06,.01)));
    const mouth=(x,y,z)=>max(hypot(x/.155,(y-.145-x*x*1.1)/.048)*.048-.048,.12-z),sock=twin(egg(.105,.33,.235,.06,.036,.05));
    const line=twin(join(0,cord([[.055,.225,.27,.006],[.11,.21,.25,.009],[.165,.15,.2,.006]],.005),cord([[.05,.43,.235,.005],[.10,.47,.2,.008],[.16,.49,.13,.005]],.005),cord([[.03,.475,.222,.004],[.08,.515,.17,.007],[.13,.53,.1,.004]],.005)));
    const head=cut(.012,face,mouth,sock,line,(x,y)=>y+.012);
    const horn=twin(bump(cord([[.13,.48,.03,.066],[.20,.59,.05,.052],[.235,.69,.09,.032],[.225,.775,.13,.007]],.03),.005,(x,y,z)=>sin(y*120+noise3(x*20,y*20,z*20)*2)));
    return [P(head,(x,y,z)=>max(-9,mouth(x,y,z))<.004&&z>.12?"#2a0508":mixed("#cf1f26","#5a0710",.18+(.2-y)*1.4+fbm3(x*9,y*9,z*9)*.7),"paint",1),
      P(horn,(x,y,z)=>mixed("#241a1a","#e7d5af",(y-.52)*4+noise3(x*30,y*8,z*30)*.3),"paint",1),
      P(twin(ball(.105,.325,.205,.046)),(x,y,z)=>{const u=abs(x)-.103,v=y-.325;return abs(u)<.007&&abs(v)<.03?"#140404":hypot(u,v)<.03?mixed("#ffe14a","#ff7a12",hypot(u,v)*34):"#f2d9b0"},"gloss",.3),
      P(join(0,twin(cord([[.112,.118,.232,.021],[.125,.175,.262,.017],[.122,.235,.272,.003]],.006)),twin(rod([.05,.19,.25],[.05,.142,.262],.016,.005)),twin(rod([.017,.19,.256],[.017,.158,.264],.014,.008)),twin(rod([.03,.105,.25],[.03,.135,.26],.014,.008)),twin(rod([.07,.108,.245],[.07,.14,.255],.014,.006))),(x,y)=>mixed("#fff4d8","#b98f56",abs(y-.15)*-6+.35),"gloss",.6),
      P(twin(cord([[.03,.395,.292,.014],[.10,.44,.285,.02],[.205,.50,.19,.006]],.01)),"#17110f","paint",.9),
      P(join(.01,...[...Array(13)].map((_,i)=>{const a=(i/12-.5)*2.6;return rod([sin(a)*.2,.05,cos(a)*.17-.02],[sin(a)*.27,-.0,cos(a)*.24-.02],.04,.012)})),"#17110f","paint",1)]};
  S.dragon=()=>{
    const head=join(.07,egg(0,.32,-.06,.21,.18,.2),egg(0,.23,.16,.135,.095,.18),twin(egg(.12,.40,.06,.07,.05,.09)),rod([0,.22,-.12],[0,-.02,-.2],.19,.24));
    const scales=(x,y,z)=>{const u=x*26+floor(y*26)*.5,v=y*26;return z>.2?0:-hypot(u-floor(u)-.5,v-floor(v)-.5)*.9+.3};
    const horns=twin(cord([[.12,.45,-.08,.05],[.19,.56,-.16,.038],[.22,.68,-.17,.022],[.21,.77,-.12,.006]],.02));
    const spikes=join(0,...[[.50,-.03,.05],[.51,-.13,.055],[.44,-.24,.055],[.32,-.33,.05]].map(([y,z,r])=>rod([0,y-.05,z],[0,y+.075,z-.05],r*.62,.004)));
    return [P(bump(cut(.012,head,box(0,.185,.26,.2,.008,.16,.004),twin(ball(.05,.265,.325,.018))),.008,scales),(x,y,z)=>y<.18&&z>-.05?"#c9d67a":mixed("#2e8f57","#0f4227",.25+(.3-y)*1.2+fbm3(x*7,y*7,z*7)*.6),"paint",1),
      P(horns,(x,y)=>mixed("#6d5637","#efe0ba",(y-.45)*3.4),"paint",1),P(spikes,"#d9893a","paint",.8),
      P(twin(ball(.142,.345,.115,.048)),"#ffc928","gloss",.1),P(twin(egg(.163,.348,.152,.01,.033,.016)),"#140d04","gloss",0),
      P(twin(join(0,rod([.075,.19,.29],[.075,.145,.30],.014,.002),rod([.1,.19,.2],[.1,.155,.205],.012,.002))),"#fffbe8","gloss",.1),
      P(twin(wing([[[.2,.22,-.12],[.36,.40,-.16]],[[.2,.2,-.12],[.38,.27,-.12]]],.022)),"#1f6b41","paint",.8)]};
  S.fairy=()=>{
    const w=(cx,cy,a,b,r)=>turn(egg(cx,cy,-.06,a,b,.014),0,0,r,cx,cy,-.06);
    return [P(twin(join(.01,w(.20,.42,.15,.10,-35),w(.17,.21,.11,.075,30))),"#cdeaff","jelly",0),
      P(twin(join(0,...[[.20,.42,.15,.10,-35],[.17,.21,.11,.075,30]].flatMap(([cx,cy,a,b,r])=>[-.62,-.2,.2,.62].map(k=>turn(rod([cx-a*.95,cy,-.046],[cx+a*.93*sqrt(1-k*k),cy+b*k*.93,-.046],.0045,.002),0,0,r,cx,cy,-.06))))),"#8f7fd0","paint",0),
      P(join(.02,(x,y,z)=>(hypot(x,z)-.05-.13*clamp01((.27-y)*4)-.012*sin(atan2(x,z)*8)*clamp01((.24-y)*6))*.6+max(0,y-.32)+max(0,-y)),(x,y)=>mixed("#b06be6","#f3b3ea",(.2-y)*5),"paint",.8),
      P(join(.02,ball(0,.43,.0,.098),rod([0,.27,0],[0,.35,0],.045,.03),twin(rod([.045,.30,.01],[.13,.2,.1],.024,.018))),"#ffd9c0","paint",.5),
      P(bump(join(.03,cut(.02,ball(0,.45,-.015,.115),box(0,.40,.11,.075,.07,.07,.03)),ball(0,.575,-.02,.05),twin(egg(.09,.40,-.02,.035,.085,.05))),.007,(x,y,z)=>noise3(x*48,y*9,z*48)),(x,y,z)=>mixed("#ffd772","#c98a2b",.3+noise3(x*30,y*12,z*30)*.5),"paint",.8),
      ...eyes(.036,.425,.092,.0165),P(at(star5(.05,.022,.02),.135,.27,.13),"#ffd447","metal",0),P(rod([.13,.2,.1],[.135,.25,.128],.007,.007),"#d5a83c","metal",0)]};
  S.angel=()=>{
    const feather=(x,y,z)=>{x=abs(x);const d=join(.02,...[[.36,.56,.05],[.385,.44,.05],[.355,.33,.045],[.29,.24,.04],[.21,.18,.035]].map(([a,b,r],i)=>
      rod([.1,.36-.02*i,-.05],[a,b,-.02],.03,r*.72)))(x,y,z);return max(d,abs(z+.03)-.03)};
    return [P(bump(feather,.004,(x,y)=>sin((abs(x)*.5-y)*110)),(x,y)=>mixed("#ffffff","#c9d6ef",.4-(y-.15)*1.2),"paint",.9),
      P(tilt(at(heart(0,0,0,.23,.62),0,.27,.09),12,.27,.09),"#ff6d9a","gloss",.35),
      P(tilt(ring(0,.62,.02,.115,.018),-14,.62,.02),"#f0c044","metal",.2),P(rod([0,.05,0],[0,-.03,0],.07,.12),"#ffffff","paint",.6)]};

  /* ---------- dentro de resina transparente ---------- */
  S.heart=()=>[floorOf("cloud"),P(tilt(at(heart(0,0,0,.27,.66),0,.335,.02),38,.335,.02),(x,y,z)=>mixed("#f2305c","#a90c33",.4-(y-.3)*1.5),"gloss",.3),flake(26,5,.18,.5,.32,.0085,"#ffe2ea")];
  S.hearts=()=>[floorOf("crystal",31),P(tilt(at(heart(0,0,0,.15,.66),-.145,.36,-.02),38,.36,-.02),"#ff5c9b","gloss",.3),P(tilt(at(heart(0,0,0,.175,.66),.13,.29,.10),38,.29,.1),"#a673ff","gloss",.3),
    P(tilt(at(heart(0,0,0,.10,.66),-.12,.235,.2),38,.235,.2),"#ffc4da","gloss",.3),flake(30,8,.18,.52,.33,.0085,"#ffd9f2")];
  S.moon=()=>[floorOf("cloud",77),P(tilt(cut(.02,egg(-.02,.36,0,.205,.205,.075),egg(.085,.405,.0,.17,.17,.16)),32,.36),(x,y,z)=>mixed("#ffe9a6","#d9ae52",.45+fbm3(x*11,y*11,z*11)*1.3),"paint",.6),
    P(tilt(join(0,at(star5(.055,.024,.02),.14,.42,.0),at(star5(.034,.015,.014),.21,.29,.03),at(star5(.03,.013,.012),.06,.33,.02)),32,.36),"#fff3c4","metal",0),flake(46,21,.2,.55,.34,.0065,"#ffffff","gloss")];
  S.star=()=>[floorOf("crystal",5),P(tilt(at(star5(.25,.115,.085),0,.33,0),36,.33),(x,y,z,nx,ny)=>nx>0?"#ffc21f":"#ffe07a","gloss",.2),flake(40,31,.18,.54,.34,.008,"#ffe9a8")];
  S.bolt=()=>{const pt=[[.07,.26],[-.13,-.04],[-.015,-.04],[-.075,-.27],[.135,.06],[.02,.06]];
    const poly=(x,y,z)=>{let d=1e9,s=1;for(let i=0,j=5;i<6;j=i++){const [ax,ay]=pt[i],[bx,by]=pt[j],ex=bx-ax,ey=by-ay,wx=x-ax,wy=y-ay,t=clamp01((wx*ex+wy*ey)/(ex*ex+ey*ey));
      d=min(d,hypot(wx-ex*t,wy-ey*t));const a=y>=ay,b=y<by,c=ex*wy>ey*wx;if(a&&b&&c||!a&&!b&&!c)s=-s}
      d*=s;return hypot(max(d,0),max(abs(z)-.032,0))+min(max(d,abs(z)-.032),0)-.014};
    return [floorOf("rock",9),P(tilt(at(poly,0,.345,0),34,.345),(x,y)=>mixed("#ffd21c","#ff9d00",(.34-y)*3),"gloss",.25),flake(26,13,.18,.5,.33,.007,"#aee9ff","glow")]};
  S.cross=()=>{const arm=(x,y,z)=>{const a=abs(y+.04),b=abs(x);const v=max(b-.036-.03*clamp01((a-.13)*9),a-.235,abs(z)-.028),h=max(abs(y-.05)-.034-.03*clamp01((b-.09)*9),b-.155,abs(z)-.028);return min(v,h)*.75-.006};
    return [floorOf("rock",21),P(tilt(at(arm,0,.35,0),34,.35),(x,y,z)=>mixed("#ffffff","#cfc6e2",.3+fbm3(x*16,y*16,z*16)*1.2),"metal",.7),P(tilt(ball(0,.40,.036,.034),34,.35),"#8a3cf0","gloss",0),
      P(tilt(at(turn(ring(0,0,0,.078,.012),90,0,0),0,.40,0),34,.35),"#c9a45a","metal",.6),flake(22,17,.18,.5,.33,.007,"#cdb8ff")]};
  S.sakura=()=>{const pet=(x,y,z)=>{const r=.235,t=clamp01(z/r),notch=hypot(x,z-r*1.07)-.036,W=.105*sqrt(max(0,sin(PI*min(1,.1+t*.86))));
      return max(max(hypot(x/max(W,.01),(z-r*.55)/(r*.52))*.075-.075,abs(y-.05*t*t-x*x*1.6)-.009)*.7,-notch)};
    const one=(s,dx,dy,dz,rx,rz)=>turn(at(spin(pet,5),dx,dy,dz,s),rx,0,rz,dx,dy,dz);
    const pink=(cx,cy,cz)=>(x,y,z)=>mixed("#f0709c","#ffe3ec",hypot(x-cx,y-cy,z-cz)*5.4);
    return [floorOf("water"),P(one(1.06,0,.33,.02,34,0),pink(0,.33,.02),"paint",.5),P(one(.5,.23,.24,.21,30,-12),pink(.23,.24,.21),"paint",.4),P(one(.42,-.25,.26,.19,28,14),pink(-.25,.26,.19),"paint",.4),
      P(turn(at(spin(rod([0,.01,0],[0,.045,.055],.005,.0045),9),0,.335,.02),34,0,0,0,.33,.02),"#fff0b8"),P(turn(at(spin(ball(0,.05,.06,.0125),9),0,.335,.02),34,0,0,0,.33,.02),"#f5b62d","gloss",0),flake(20,41,.18,.5,.33,.007,"#ffd4e2")]};

  /* ---------- figuritas impresas en 3D ---------- */
  /* ---------- mascotas y objetos propios ---------- */
  S.sheep=()=>{ // Nimba, la ovejita nube
    const q=(i,k)=>NOISE[(i*53+k*97)&4095],puffs=[...Array(46)].map((_,i)=>{const h=1-(i+.5)/46*1.55,r=sqrt(max(0,1-h*h)),a=i*2.4;return egg(sin(a)*r*.255,.255+h*.175,cos(a)*r*.245-.03,.072+.016*q(i,1),.066,.072)});
    const E=[.075,.265,.283,.034],face=join(.03,egg(0,.255,.20,.145,.13,.10),egg(0,.205,.255,.075,.055,.05));
    const horn=twin(bump(cord([...Array(9)].map((_,i)=>{const a=-.4+i*.62,r=.082*(1-i*.085);return[.235+i*.006,.33+sin(a)*r,.09+cos(a)*r,.035*(1-i*.095)]}),.008),.003,(x,y,z)=>sin(atan2(y-.33,z-.09)*22)));
    return [P(bump(join(.022,egg(0,.25,-.03,.23,.18,.21),...puffs),.004,(x,y,z)=>noise3(x*50,y*50,z*50)),(x,y,z)=>mixed("#ffffff","#b9c4ee",(.30-y)*1.6+noise3(x*6,y*6,z*6)*.3),"paint",1),
      P(cut(.006,join(.02,face,twin(turn(egg(.185,.275,.17,.075,.026,.045),0,0,-24,.13,.29,.17))),twin(ball(E[0],E[1],E[2]+.008,E[3]+.002))),(x,y,z)=>hypot(abs(x)-.115,(y-.222)*1.2)<.03&&z>.2?"#f2a2bd":mixed("#6d5f94","#4a3f6c",(.27-y)*4),"paint",.7),
      P(horn,(x,y,z)=>mixed("#f3dfae","#b98c4c",.4+sin(atan2(y-.33,z-.09)*22)*.4),"paint",.9),...eyes(...E,"#120e1e","#8fb4ff"),P(egg(0,.222,.304,.019,.012,.012),"#2a2140","gloss",.2),P(smile(.196,.302,.026,.0045,.012),"#2a2140"),
      P(at(star5(.046,.021,.016),0,.355,.262),"#ffd84f","metal",0),P(twin(join(.01,rod([.12,.07,.12],[.125,.0,.13],.04,.036))),"#4a3f6c","paint",1),
      P(join(.004,ring(0,.148,.19,.062,.006),ball(0,.128,.262,.024)),"#e0ae3c","metal",.3)]};
  S.moth=()=>{ // Vesper, la polilla de luto
    const wing=(cx,cy,a,b,r)=>(x,y,z)=>{const c=cos(r),k=sin(r),X=abs(x)-cx,Y=y-cy,u=X*c+Y*k,v=Y*c-X*k,n=atan2(v/b,u/a),R=1+.05*sin(n*9)-.10*max(0,cos(n*2+1.2));return max((hypot(u/a,v/b)-R)*b*.75,abs(z+.07-.16*max(0,abs(x)-.08)-.003*cos(n*16))-.010)};
    const up=wing(.235,.44,.235,.165,.50),low=wing(.185,.20,.165,.13,-.45),W=join(.004,up,low);
    const paint=(x,y,z)=>{const X=abs(x),m=hypot(X-.29,y-.49),n=hypot(X-.312,y-.507),e=hypot(X-.21,y-.18);if(m<.068&&n>.056)return "#ffe9ac";if(n<.017)return "#ffe9ac";if(e<.046&&e>.028)return "#f0bccd";if(e<.014)return "#ffe9ac";
      const vein=abs(sin(atan2(y-.33,X-.05)*11));const edge=max(up(x,y,z),low(x,y,z)-0)>-.024&&min(up(x,y,z),low(x,y,z))>-.026;return edge?mixed("#caa6b8","#7a5568",.5+noise3(x*60,y*60,1)):vein<.13?"#24101f":mixed("#a2375f","#3c1a3a",hypot(X-.1,y-.33)*2.6-.1+noise3(x*22,y*22,1)*.3)};
    const E=[.068,.42,.108,.041],body=join(.03,egg(0,.385,.0,.125,.115,.11),egg(0,.16,-.01,.082,.16,.08));
    const ruff=bump(join(.02,ring(0,.285,.015,.075,.06),egg(0,.27,.05,.10,.06,.075)),.017,(x,y,z)=>noise3(atan2(x,z)*15,y*11,2)+.5*noise3(atan2(x,z)*33,y*20,4));
    const ant=twin(join(.003,cord([[.045,.48,.04,.010],[.10,.58,.06,.008],[.185,.645,.10,.004]],.003),...[.25,.42,.58,.74,.88].flatMap(t=>[-1,1].map(k=>{const x=.045+.14*t,y=.48+.165*sqrt(t),z=.04+.06*t,l=.055*(1.1-t*.6);return rod([x,y,z],[x+k*l*.75,y+(k<0?l*.8:-l*.1)+.012,z+.01],.0055,.0025)}))));
    return [P(W,paint,"paint",.6,11),P(bump(body,.006,(x,y,z)=>noise3(x*46,y*16,z*46)+(y<.25?sin(y*85)*.8:0)),(x,y,z)=>hypot(abs(x)-E[0],y-E[1],z-E[2])<.052?"#170c17":mixed("#57405f","#251629",.4+noise3(x*40,y*14,z*40)*.6),"paint",.9),
      P(ruff,(x,y,z)=>mixed("#fff4e4","#bfa9a6",.25+(.28-y)*4+noise3(atan2(x,z)*15,y*11,2)*.5),"paint",1),...eyes(...E,"#0d0610","#b14a72"),P(ant,"#d9b98a","paint",.6),
      P(smile(.368,.112,.022,.0045,.012),"#170c17"),P(twin(egg(.10,.378,.083,.02,.012,.012)),"#c06a86","paint",.2),P(join(0,turn(heart(0,.25,.128,.05,.5),0,0,0)),"#b3122f","gloss",.1),P(ring(0,.283,.03,.108,.005),"#d5a83c","metal",.2),
      P(twin(join(0,rod([.03,.05,.03],[.05,-.01,.07],.012,.009),rod([.06,.2,.06],[.10,.15,.12],.012,.008))),"#251629")]};
  S.raven=()=>{ // Don Grajo, cuervo con chistera
    const fe=(x,y,z)=>{const u=x*16+floor(y*17+z*4)*.5,v=y*17+z*4,a=u-floor(u)-.5,b=v-floor(v);return .5-hypot(a*1.2,b-.9)*.9};
    const E=[.092,.375,.142,.036],body=join(.05,egg(0,.18,-.03,.20,.185,.20),egg(0,.36,.03,.155,.135,.145),rod([0,.15,-.18],[0,.09,-.38],.085,.03),twin(egg(.185,.19,-.05,.05,.15,.17)));
    const beak=join(.008,cord([[0,.345,.15,.045],[0,.338,.215,.031],[0,.315,.268,.015],[0,.295,.283,.004]],.01),rod([0,.312,.15],[0,.298,.24],.028,.007));
    const hat=turn(join(0,drum(.02,.49,.0,.158,.012,.008),drum(.02,.595,.0,.092,.105,.01,.108),ring(.02,.49,.0,.150,.013)),-9,0,-11,.02,.49,0);
    return [P(cut(.008,bump(body,.011,(x,y,z)=>fe(abs(x),y,z)),(x,y)=>y+.012,twin(ball(E[0],E[1],E[2]+.006,E[3]+.002))),(x,y,z,nx)=>mixed(mixed("#2b3350","#0f1120",.35+fe(abs(x),y,z)*.5),"#5a3f86",clamp01(abs(nx)*.55*fe(abs(x),y,z)*1.8)),"paint",.9),
      P(beak,(x,y,z)=>mixed("#4d4a52","#1d1b21",(.35-y)*9+noise3(x*30,y*30,z*12)*.4),"gloss",.6),...eyes(...E,"#0b0709","#f2b134"),P(hat,(x,y,z)=>mixed("#2a2430","#17131c",.5+noise3(x*40,y*40,z*40)),"paint",.9),
      P(turn(drum(.02,.522,0,.0985,.020,.004,.0995),-9,0,-11,.02,.49,0),"#8f1f3a","paint",.5),P(at(join(.006,spin(turn(egg(0,.008,.018,.018,.007,.019),-24,0,0),5),ball(0,.013,0,.011)),.105,.535,.075,1.15),"#e8c7d2","paint",1),
      P(join(0,turn(ring(E[0],E[1],E[2]+.035,.047,.0055),84,0,0,E[0],E[1],E[2]+.035),cord([[.135,.36,.16,.003],[.165,.27,.165,.003],[.13,.2,.18,.003]],.002)),"#dcae48","metal",.2),
      P(join(.006,twin(rod([.0,.245,.19],[.062,.262,.19],.012,.028)),ball(0,.247,.198,.016)),"#8f1f3a","paint",.8),P(twin(join(.004,...[-.035,0,.035].map(k=>cord([[.075,.09,.08,.017],[.075,.014,.125,.014],[.075+k,.002,.205,.007]],.006)))),"#6b5a4c","paint",1)]};
  S.teddy=()=>{ // Retal, el osito remendado
    const plush=(x,y,z)=>noise3(x*55,y*55,z*55)*.7+noise3(x*110,y*110,z*110)*.4;
    const f=join(.03,egg(0,.40,.02,.195,.165,.17),twin(egg(.155,.52,.0,.066,.066,.04)),egg(0,.355,.165,.085,.066,.06),egg(0,.15,-.01,.165,.165,.14),twin(rod([.13,.24,.03],[.225,.12,.13],.056,.06)),twin(rod([.09,.06,.06],[.145,.035,.22],.07,.075)));
    const seam=join(0,(x,y,z)=>max(hypot(x,0)-.004,.02-z,y-.565),(x,y,z)=>max(abs(y-.40+.35*x)-.004,.02-z,.04-x));
    const st=[...Array(5)].map((_,i)=>[0,.06+i*.045]).concat([[0,.475],[0,.515]]),mend=join(0,...st.map(([x,y])=>{const z=y>.4?.17-.6*(y-.45)*1.1:.135+.02*sin(y*12);return rod([-.02,y,z],[.02,y+.008,z],.0058)}));
    const button=(x,y,z,r)=>cut(.002,turn(join(.002,drum(x,y,z,r,.009,.004),ring(x,y+.007,z,r*.86,.0055)),74,x<0?-20:20,0,x,y,z),...[-1,1].map(k=>ball(x+k*r*.24,y,z+.012,r*.13)));
    return [P(cut(.006,bump(f,.007,plush),seam,(x,y)=>y+.012),(x,y,z)=>{const p=max(abs(x+.085)-.052,abs(y-.17)-.05)<0&&z>0;if(p)return (floor(x*70)+floor(y*70))&1?"#7b3a52":"#c98a9c";if(hypot(x/1.2,y-.355)<.075&&z>.14||hypot(abs(x)-.155,y-.52)<.04&&z>.0)return mixed("#d8c6b4","#a08c80",.4+plush(x,y,z)*.5);return mixed("#8d7f92","#54475c",.4+plush(x,y,z)*.6+(.2-y)*.8)},"paint",1),
      P(mend,"#f0dfc8","paint",.4),P(button(-.078,.425,.178,.040),"#1b1720","gloss",.7),P(button(.080,.425,.176,.046),"#c23a52","gloss",.7),P(join(0,rod([-.090,.425,.192],[-.066,.425,.192],.004),rod([.068,.425,.192],[.092,.425,.192],.004)),"#f0dfc8"),
      P(join(.01,egg(0,.385,.226,.027,.019,.014)),"#1b1720","gloss",.2),P(join(.002,rod([0,.372,.23],[0,.345,.228],.0042),smile(.345,.226,.032,.0042,.013)),"#1b1720"),
      P(join(0,cord([[-.075,.245,.135,.012],[0,.235,.165,.012],[.075,.245,.135,.012]],.004),twin(turn(egg(.045,.238,.175,.045,.03,.016),0,0,14,0,.238,.175)),ball(0,.238,.182,.017)),(x,y,z)=>mixed("#2d2436","#14101a",.4+noise3(x*30,y*30,z*30)*.6),"paint",.8),
      P(join(0,rod([-.215,.165,.10],[-.255,.15,.15],.006),...[0,1,2].map(i=>rod([-.20+i*.012,.10+i*.022,.185],[-.245-i*.004,.115+i*.022,.182],.0055))),"#f0dfc8")]};
  S.potion=()=>{ // matraz de alquimista
    const glass=join(.05,ball(0,.225,0,.228),rod([0,.40,0],[0,.55,0],.068,.062)),lip=ring(0,.575,0,.066,.018);
    const liquid=both(.006,ball(0,.225,0,.202),(x,y,z)=>y-.30-.012*sin(x*22+z*9)),bub=[[.06,.27,.12,.026],[-.08,.22,.14,.019],[.11,.17,.11,.015],[-.03,.30,.10,.022],[.02,.14,.17,.012],[-.12,.29,.05,.02],[.0,.335,.05,.017],[.05,.36,-.02,.012]];
    return [P(join(0,shell(cut(.004,glass,(x,y)=>.56-y>0?9:-9),.008),lip),"#f2fbff","glass",0),P(liquid,(x,y,z)=>mixed("#ff62b8","#6a1bd0",(.27-y)*3.6+fbm3(x*8,y*8,z*8)*.8),"gloss",.1),
      P(join(0,...bub.map(b=>ball(...b))),"#ffd3ee","gloss",0),P(bump(drum(0,.615,0,.050,.055,.012,.060),.006,(x,y,z)=>-abs(noise3(x*50,y*50,z*50))),(x,y,z)=>mixed("#c99a62","#8b6134",.4+noise3(x*45,y*45,z*45)),"paint",1),
      P(join(.004,ring(0,.43,0,.073,.011),ring(0,.448,0,.072,.011),cord([[.05,.435,.055,.009],[.09,.37,.13,.008],[.085,.32,.18,.007]],.004)),(x,y,z)=>mixed("#c8a878","#7c5d36",.5+.5*sin((x+y*2+z)*240)),"paint",1),
      P(turn(box(.085,.255,.215,.052,.062,.006,.004),-4,20,-8,.085,.255,.215),(x,y,z)=>{const u=x-.085,v=y-.255,h=hypot(abs(u)-.013,v-.008);return h<.016||(abs(u)+abs(v+.008)<.030&&v<.004)?"#9c1f3c":mixed("#f4e2b8","#c39f64",.3+noise3(x*40,y*40,1)*.8+max(abs(u)/.052,abs(v)/.062)*.3)},"paint",.8),
      P(join(.01,ring(0,.018,0,.16,.028),drum(0,.0,0,.17,.022,.008)),(x,y,z)=>mixed("#6d4a2c","#3d2817",.4+noise3(x*8,y*40,z*30)),"paint",1)]};
  const chestBody=(open)=>{const wood=(x,y,z)=>{const p=abs((x*7.5+.5)-floor(x*7.5+.5)-.5);return -clamp01((p-.43)*14)*.9-abs(noise3(x*40,y*6,z*6))*.35},lid=(x,y,z)=>max(hypot((z+.0)/.19,(y-.0)/.155)*.155-.155,-y,abs(x)-.285)*.85;
    const lidAt=f=>turn(at(f,0,.265,-.0),-open,0,0,0,.265,-.19),band=x=>twin(box(x,.125,0,.026,.146,.203,.006));
    const inner=(x,y,z)=>max(hypot(z/.155,y/.12)*.12-.12,-y-.02,abs(x)-.25);
    return{wood:join(0,cut(.004,bump(box(0,.125,0,.285,.14,.19,.012),.006,wood),box(0,.20,0,.252,.11,.157,.01)),lidAt(cut(.004,bump(lid,.006,wood),inner))),
      iron:join(0,cut(.003,join(0,band(.225),twin(box(.276,.125,.181,.016,.146,.016,.005))),box(0,.20,0,.252,.12,.157,.01)),lidAt(cut(.003,(x,y,z)=>max(hypot(z/.203,y/.168)*.168-.168,-y,abs(abs(x)-.225)-.026)*.85,inner)),lidAt(cut(.003,(x,y,z)=>max(hypot(z/.2,y/.165)*.165-.165,abs(y-.012)-.014,abs(x)-.293)*.85,inner)),...[-1,1].flatMap(k=>[.05,.21].map(y=>ball(.225*k,y,.204,.011)))),
      tone:(x,y,z)=>mixed("#a8683a","#53301a",.35+noise3(x*30,y*5,z*5)*.6+(NOISE[floor(x*7.5+9.5)*31&4095])*.25)}};
  S.chest=()=>{ // cofre abierto con monedas, gema y pergamino
    const c=chestBody(62),q=(i,k)=>NOISE[(i*41+k*89)&4095],coin=[...Array(34)].map((_,i)=>{const x=q(i,1)*.22,z=q(i,2)*.125,y=.20+.075*(1-abs(x)/.25)*(1-abs(z)/.2)+.02*q(i,3);return turn(drum(x,y,z,.043,.0075,.003),q(i,4)*48,0,q(i,5)*48,x,y,z)});
    const fallen=[[.16,.008,.30,8],[.05,.008,.33,0],[.21,.02,.27,32]].map(([x,y,z,a])=>turn(drum(x,y,z,.043,.0075,.003),a,0,a*.6,x,y,z));
    const gem=(x,y,z)=>{let d=-9;for(let i=0;i<8;i++){const a=i*PI/4;d=max(d,(x*cos(a)+z*sin(a))*.80+abs(y+.008)*.62-.045)}return max(d,y-.022)};
    return [P(c.wood,c.tone,"paint",1),P(c.iron,(x,y,z)=>mixed("#c79a4a","#6d4d22",.35+noise3(x*30,y*30,z*30)*.9),"metal",1),P(join(0,box(0,.175,0,.24,.03,.15,.01),...coin,...fallen),(x,y,z)=>mixed("#ffd552","#c98d1e",.35+noise3(x*30,y*30,z*30)),"metal",.8),
      P(turn(at(gem,.10,.305,.07,1.25),24,0,-16,.10,.305,.07),(x,y,z,nx,ny,nz)=>mixed("#38e0a0","#067a55",.5-ny*.4+nx*.3),"gloss",.2),P(turn(at(gem,-.13,.30,.075,1.0),30,0,20,-.13,.30,.075),(x,y,z,nx,ny)=>mixed("#ff5a78","#9b0f36",.5-ny*.4+nx*.3),"gloss",.2),
      P(join(.002,box(0,.225,.205,.036,.045,.010,.006)),(x,y)=>hypot(x,y-.235)<.010||abs(x)<.005&&y<.235&&y>.205?"#120c08":"#d9ae58","metal",.7)]};
  S.golem=()=>{ // Musgo, el gólem de las ruinas
    const rough=(f,a=.012)=>bump(f,a,(x,y,z)=>fbm3(x*15,y*15,z*15)*1.5+.35*noise3(x*46,y*46,z*46));
    const block=(x,y,z,a,b,c,rx,ry,rz)=>turn(box(x,y,z,a,b,c,.03),rx,ry,rz,x,y,z);
    const E=[.068,.445,.128],body=join(.006,block(0,.215,-.02,.155,.115,.12,4,6,0),block(0,.43,.0,.145,.10,.125,-4,-5,3),block(.245,.28,.02,.075,.075,.075,10,20,12),block(-.245,.285,.0,.08,.072,.08,-8,-15,-10),block(.275,.115,.09,.07,.085,.07,-8,12,-6),block(-.275,.12,.08,.074,.085,.075,10,-8,6),block(.095,.055,.05,.072,.065,.09,0,8,0),block(-.095,.055,.05,.074,.065,.09,0,-6,0));
    const slot=join(.006,twin(box(E[0],E[1],E[2],.034,.020,.05,.008)),box(0,.385,.135,.06,.008,.03,.003));
    const rune=join(0,rod([0,.27,.112],[0,.165,.118],.0085),rod([0,.27,.112],[.042,.235,.115],.0085),rod([.042,.235,.115],[0,.205,.116],.0085),rod([-.036,.165,.118],[.036,.165,.118],.0085));
    const crack=(x,y,z)=>abs(noise3(x*6+3,y*6,z*6))*.11+.0015-.007*clamp01(noise3(x*3,y*3+5,z*3)*2.2),stone=rough(cut(.004,body,slot,at(rune,0,0,-.004,1.0),(x,y)=>y+.012));
    const moss=bump(both(.012,at(body,0,-.012,0),(x,y,z)=>.42-y-.16*fbm3(x*7,2,z*7)*1.6+(abs(x)>.17?-.12+(y<.3?.10:0):0)+max(0,.5-y)*.0),.016,(x,y,z)=>-abs(noise3(x*34,y*34,z*34))-.4*noise3(x*70,y*70,z*70));
    void crack;
    return [P(stone,(x,y,z)=>mixed("#a9a698","#5d5c58",.42+fbm3(x*8,y*8,z*8)*1.1+(.2-y)*.7),"paint",1),P(both(.01,at(moss,0,.010,0),(x,y,z)=>.50-y+.09*noise3(x*9,1,z*9)),(x,y,z)=>mixed("#7fa83a","#35561f",.45+noise3(x*30,y*30,z*30)),"paint",1),
      P(twin(box(E[0],E[1],E[2]-.026,.032,.019,.02,.006)),"#7dfff0","glow",0),P(at(rune,0,0,-.006,1),"#7dfff0","glow",0),
      P(join(.004,cord([[.05,.52,.0,.007],[.055,.60,.01,.006],[.04,.645,.02,.005]],.003),turn(egg(.09,.585,.015,.038,.007,.02),0,0,28,.055,.585,.015)),"#4f8a35","paint",.6),P(at(join(.002,spin(turn(egg(0,.004,.026,.018,.006,.022),-28,0,0),5)),.04,.65,.022,1.15),"#ffd9ec","paint",.5),P(ball(.04,.659,.022,.013),"#ffc531","gloss",0)]};

  S.pr_arcade=()=>{ // recreativa de salón
    const side=(x,y,z)=>max(y-.70,-y,-z-.17,z-(y<.27?.17:y<.34?.17+(y-.27)*.5:y<.56?.205-(y-.34)*.62:.115+(y>.60?.06:0)))*.75;
    const cab=(x,y,z)=>max(side(x,y,z)+(abs(x)<.155?.022:0),abs(x)-.185),scr=turn(box(0,.445,.115,.130,.098,.012,.006),-31.5,0,0,0,.445,.115);
    const px=(x,y)=>{const i=floor((x+.13)/.0217),j=floor((y-.35)/.0217);return[i,j]};
    return [L(cut(.003,cab,scr,box(0,.655,.16,.15,.032,.03,.003)),(x,y,z)=>abs(x)>.155?(sin((y+z*.8)*26)>.55?"#ffb52e":"#2e2a78"):y<.27?"#25225f":"#1b1a26"),
      P(turn(box(0,.445,.105,.128,.096,.010,.005),-31.5,0,0,0,.445,.115),(x,y)=>{const [i,j]=px(x,y);const ship=j===1&&abs(i-5.5)<1.6||j===2&&abs(i-5.5)<.6,foe=j>4&&j<8&&(i+j)%3===0&&i>1&&i<10,shot=i===5&&j===4;return ship?"#5dffb0":foe?(j&1?"#ff5fa8":"#ffd84f"):shot?"#ffffff":"#141a4a"},"glow",0,14),
      P(box(0,.655,.135,.148,.030,.012,.004),(x,y)=>abs(y-.655)<.012&&sin(x*95)>-.3?"#ff4f86":"#ffe9b0","glow",0),L(turn(box(0,.302,.215,.158,.012,.052,.006),14,0,0,0,.302,.215),"#3a3a46"),
      P(join(.004,rod([-.085,.31,.215],[-.085,.365,.222],.008),ball(-.085,.378,.224,.023)),"#e33b3b","gloss",.2),P(ball(.02,.318,.215,.0165),"#ffcf3a","gloss",.2),P(ball(.066,.316,.225,.0165),"#3fc7ff","gloss",.2),P(ball(.112,.318,.215,.0165),"#67e06c","gloss",.2),
      L(join(0,box(-.05,.14,.172,.028,.045,.008,.004),box(.05,.14,.172,.028,.045,.008,.004)),"#8d8f9c")]};
  S.pr_sword=()=>{ // espada clavada en la roca
    const sw=f=>turn(f,-6,14,7,0,.2,0),stone=bump(join(.02,egg(0,.09,0,.29,.15,.25),box(-.13,.07,.12,.12,.09,.10,.03),box(.15,.06,.05,.13,.10,.12,.04),box(.02,.13,-.09,.13,.11,.10,.04)),.016,(x,y,z)=>fbm3(x*11,y*11,z*11)*1.7);
    const blade=(x,y,z)=>max(abs(x)*.42+abs(z)*.95-.026,abs(x)-.048,y-.60,.12-y)*.85;
    return [L(cut(.006,stone,(x,y)=>y+.012),(x,y,z,nx,ny)=>ny>.45&&noise3(x*13,2,z*13)>-.05?"#7fae4a":mixed("#9b9da1","#6d6f75",.5+noise3(x*14,y*14,z*14))),K(sw(cut(.002,blade,box(0,.4,.028,.007,.17,.010,.004))),(x,y)=>"#cfd8e2"),
      K(sw(join(.008,cord([[-.135,.63,0,.018],[-.07,.605,0,.021],[0,.60,0,.028],[.07,.605,0,.021],[.135,.63,0,.018]],.008),ball(0,.795,0,.032))),"#e8b23a"),L(sw(bump(rod([0,.62,0],[0,.77,0],.021),.004,(x,y,z)=>sin(y*170+atan2(x,z)))),"#5a2f7a"),P(sw(twin(ball(0,.602,.024,.017))),"#ff3f66","gloss",.1)]};
  S.pr_voxel=()=>{ // corazón de píxeles hecho con cubos
    const map=[".XX.XX.","XWXXXXD","XXXXXXD","XXXXXXD",".XXXXD.","..XXD..","...D..."],u=.082,cells=[];map.forEach((r,j)=>[...r].forEach((c,i)=>c!=="."&&cells.push([(i-3)*u,.075+(6-j)*u,c])));
    const f=join(0,...cells.map(([x,y])=>box(x,y,0,u*.485,u*.485,.085,.007))),at0=q=>turn(q,-12,0,0,0,.05,0);
    return [L(at0(f),(x,y,z)=>{const Y=.05+(y-.05)*cos(.21)+z*sin(.21),i=Math.round(x/u+3),j=6-Math.round((Y-.075)/u),c=map[j]?.[i];return c==="W"?"#ffe3e8":c==="D"?"#a3173a":"#ef2f4f"}),L(cut(.003,box(0,.012,.0,.20,.035,.13,.012),box(0,.05,.125,.2,.012,.012,.002)),"#2d2a38")]};
  S.pr_stick=()=>[L(join(.004,cut(.004,box(0,.09,0,.31,.095,.235,.03),box(0,.193,0,.285,.008,.21,.02))),(x,y)=>y>.17?"#2b2e3a":"#e24b3a"),L(join(.01,drum(-.13,.195,.0,.066,.014,.008),drum(-.13,.215,.0,.036,.018,.008)),"#15161c"),K(rod([-.13,.2,0],[-.112,.40,.015],.0175,.015),"#c9ced8"),P(ball(-.110,.445,.018,.070),"#1fb7ff","gloss",.2),
    ...[[.06,.075,"#ffd23f"],[.155,.035,"#59d86b"],[.06,-.055,"#ff5fa2"],[.155,-.095,"#a57bff"]].map(([x,z,c])=>K(join(.003,drum(x,.200,z,.041,.012,.004),drum(x,.215,z,.031,.016,.010)),c)),
    L(cord([[-.05,.06,-.23,.018],[-.03,.05,-.32,.018],[.10,.03,-.34,.017],[.24,.02,-.32,.016]],.01),"#15161c"),L(twin(join(0,drum(.24,-.004,.17,.035,.014,.004),drum(.24,-.004,-.17,.035,.014,.004))),"#15161c")];
  S.pr_mimic=()=>{ // cofre trampa
    const c=chestBody(40),tooth=(x,y,z,h,k)=>rod([x,y,z],[x*1.02,y+h,z+k],.022,.003);
    const T=join(0,...[-.20,-.12,-.04,.04,.12,.20].flatMap((x,i)=>[tooth(x,.255,.165,.075+.02*(i&1),.0),turn(tooth(x+.035,.275,.165,-.075,.0),-40,0,0,0,.265,-.19)]).slice(0,-1));
    return [L(c.wood,(x,y,z)=>mixed("#9c5f34","#6b3d20",.5+noise3(x*26,y*4,z*4))),K(c.iron,"#d6a743"),L(box(0,.20,0,.245,.04,.15,.01),"#3a0f1c"),L(T,"#fff4dc"),
      K(join(.02,cord([[0,.23,.0,.075],[.01,.265,.15,.078],[.03,.20,.25,.072],[.05,.08,.285,.062],[.07,.025,.36,.045]],.05)),(x,y,z)=>abs(x-.02-z*.1)<.008?"#b42f5c":"#ef5f8d"),
      P(turn(twin(ball(.10,.335,.055,.052)),-14,0,0,0,.3,0),(x,y,z)=>{const u=(abs(x)-.10)/.052,v=y-.335,w=z;return hypot(u*2.6,(v+.0)/.052)<.85&&w>.02?"#17100a":"#ffd93f"},"gloss",.1)]};
  S.pr_redpanda=()=>{ // panda rojo dormido en rosca
    const tail=[...Array(11)].map((_,i)=>{const a=-1.9+i*.36;return[sin(a)*.27,.085,cos(a)*.245,.060+.028*sin(i/10*PI)]}),ang=(x,z)=>atan2(x,z);
    const f=cut(.01,join(.05,egg(0,.17,-.05,.265,.175,.22),egg(-.08,.225,.13,.165,.13,.13),twin(egg(.0,-9,0,.01,.01,.01)),egg(-.215,.335,.09,.05,.055,.03),egg(.045,.345,.09,.05,.055,.03)),(x,y)=>y+.012);
    return [L(f,(x,y,z)=>{const u=x+.08,v=y-.225;if(hypot(u*.9,v+.045,(z-.25)*.8)<.062)return "#fff3e4";if(z>.13&&hypot(abs(u)-.085,v-.055)<.036)return "#fff3e4";if(z>.13&&hypot(abs(u)-.125,v+.02)<.036)return "#fff3e4";if(y>.33&&z>.10)return "#fff3e4";return y<.06?"#4a241c":"#c4532a"}),
      L(join(.02,cord(tail,.02)),(x,y,z)=>sin(ang(x,z)*9)>.1?"#e9a064":"#a83f20"),P(join(0,turn(ring(0,0,0,.0,.0),0,0,0),...[-1,1].map(k=>cord([[-.08+k*.045,.238,.255,.006],[-.08+k*.072,.226,.250,.007],[-.08+k*.10,.238,.232,.006]],.003))),"#24110d","gloss",.1),
      P(egg(-.08,.208,.268,.02,.014,.014),"#24110d","gloss",.1),L(join(.01,egg(-.17,.045,.235,.055,.045,.07),egg(.03,.045,.255,.055,.045,.07)),"#4a241c")]};
  S.pr_duck=()=>{
    const body=join(.07,egg(0,.17,-.03,.25,.18,.30),rod([0,.18,-.24],[0,.33,-.36],.10,.03),twin(egg(.225,.20,-.05,.06,.10,.17)));
    return [L(cut(.01,join(.05,body,ball(0,.43,.09,.175)),(x,y)=>y+.012),"#ffcb1f"),L(join(.03,egg(0,.405,.265,.085,.026,.085),egg(0,.385,.25,.065,.02,.07)),"#ff7a1c"),...eyes(.085,.47,.222,.027)]};
  S.pr_frog=()=>{
    const body=join(.06,egg(0,.19,-.02,.27,.19,.24),twin(ball(.145,.36,.09,.088)),twin(egg(.27,.10,-.02,.105,.115,.16)),twin(rod([.15,.12,.17],[.2,.02,.26],.045,.05)));
    return [L(cut(.012,body,(x,y)=>y+.012),(x,y,z,nx,ny,nz)=>mixed("#58b947","#dff2a4",soft(max(hypot(x/1.0,(y-.09)*1.15)-.145,.1-z),.012))),P(twin(ball(.15,.375,.142,.05)),"#fdfdf4","gloss",.1),P(twin(ball(.152,.378,.172,.029)),"#101010","gloss",0),
      L(smile(.225,.222,.13,.009,.035),"#2b6a28"),L(twin(egg(.19,.215,.185,.032,.02,.02)),"#f49aa8")]};
  S.pr_capy=()=>{
    const fur=join(.06,egg(0,.18,-.07,.23,.19,.27),box(0,.34,.10,.135,.115,.17,.085),twin(ball(.115,.46,-.01,.036)),twin(rod([.13,.08,.12],[.13,.0,.16],.062,.055)),twin(rod([.15,.08,-.2],[.15,.0,-.18],.07,.06)));
    return [L(cut(.01,fur,(x,y)=>y+.012),(x,y,z)=>mixed("#a8764a","#5b3a26",soft(hypot(x*.9,(y-.335)*1.1,(z-.30)*.9)-.085,.025))),...eyes(.128,.405,.165,.026),P(twin(egg(.036,.345,.268,.013,.01,.01)),"#21130c","gloss",0),
      L(ball(0,.535,.05,.092),"#ff8c1a"),L(join(0,rod([0,.61,.05],[0,.645,.05],.01,.008),egg(.035,.635,.05,.035,.01,.018)),"#3f8d35")]};
  S.pr_axo=()=>{
    const gill=twin(join(0,...[[.375,.46],[.42,.325],[.385,.195]].flatMap(([a,b])=>[rod([.2,.29,-.03],[a,b,-.05],.034,.017),...[.55,.72,.89].flatMap(t=>[-1,1].map(e=>rod([.2+(a-.2)*t,.29+(b-.29)*t,-.04],[.2+(a-.2)*(t+.1)-(b-.29)*.17*e,.29+(b-.29)*(t+.1)+(a-.2)*.2*e,-.03],.012,.007)))])));
    return [L(cut(.01,join(.05,egg(0,.27,.05,.245,.175,.2),egg(0,.13,-.12,.15,.13,.22),rod([0,.12,-.25],[.12,.12,-.38],.075,.02),twin(rod([.12,.09,.05],[.2,.0,.14],.045,.04))),(x,y)=>y+.012),"#f8b6c8"),L(gill,"#e2557f"),
      ...eyes(.145,.30,.2,.029),L(smile(.245,.238,.06,.0075,.022),"#a13c5b"),L(twin(egg(.18,.235,.185,.03,.018,.02)),"#ff8fae")]};
  S.pr_octo=()=>{
    const legs=spin(cord([[0,.13,.13,.085],[0,.055,.25,.066],[0,.045,.335,.048],[0,.095,.375,.03]],.02),8,.39);
    return [K(cut(.01,join(.05,egg(0,.33,-.01,.235,.235,.225),legs),(x,y)=>y+.012),(x,y)=>mixed("#7a45d8","#ff7ec2",(y-.08)*2)),...eyes(.095,.305,.192,.032),P(smile(.255,.218,.035,.007,.02),"#2a1140","gloss",0)]};
  S.pr_dino=()=>{
    const f=join(.05,egg(0,.20,-.03,.165,.18,.175),rod([0,.28,0],[0,.43,.06],.115,.1),egg(0,.47,.12,.14,.115,.18),cord([[0,.14,-.2,.12],[0,.09,-.31,.075],[.07,.07,-.40,.03]],.03),twin(egg(.15,.09,-.03,.075,.105,.105)),twin(rod([.15,.025,.03],[.155,.018,.13],.052,.05)),twin(rod([.12,.30,.10],[.135,.27,.205],.034,.025)));
    const sp=join(0,...[[.57,.0],[.49,-.1],[.37,-.18],[.25,-.26],[.16,-.34]].map(([y,z])=>rod([0,y-.05,z],[0,y+.045,z-.035],.045,.006)));
    return [L(cut(.01,f,(x,y)=>y+.012,box(0,.425,.28,.2,.008,.12,.003)),(x,y,z)=>mixed("#36a878","#cdf2c8",soft(max(hypot(x,(y-.18)*.72)-.092,.06-z),.012))),L(sp,"#ff9b3d"),...eyes(.112,.52,.175,.031),
      P(twin(ball(.045,.50,.292,.011)),"#1b4433","gloss",0)]};
  S.pr_dragon=()=>{ // el dragón articulado que imprime todo el mundo: segmentos enganchados en espiral
    const pts=[];for(let i=0;i<17;i++){const t=i/16,a=.55+t*7.4,r=.30*(1-t*.62);pts.push([sin(a)*r,.10-.03*t,cos(a)*r,.112*(1-t*.62),a])}
    const seg=join(0,...pts.slice(1).map(([x,y,z,r,a])=>turn(join(.01,egg(x,y,z,r*.62,r*.86,r*.86),rod([x,y+r*.5,z],[x-r*.35,y+r*1.45,z],r*.36,.005),join(0,egg(x,y-r*.3,z+r*.8,r*.3,r*.3,r*.35),egg(x,y-r*.3,z-r*.8,r*.3,r*.3,r*.35))),0,a*180/PI,0,x,y,z)));
    const [hx,,hz]=pts[0];
    const head=turn(join(.035,egg(hx,.21,hz,.125,.105,.135),egg(hx,.18,hz+.14,.08,.06,.095),at(twin(cord([[.06,.0,-.04,.034],[.10,.10,-.13,.024],[.10,.17,-.2,.006]],.01)),hx,.27,hz),at(twin(egg(.105,.02,-.05,.05,.02,.05)),hx,.19,hz)),0,18,0,hx,.19,hz);
    const c=(x,y,z)=>mixed("#18b7c9","#c23bd6",.5+(x*1.1-z*.7)*1.15);
    return [K(cut(.006,seg,(x,y)=>y+.012),c),K(head,c),P(turn(at(twin(ball(.092,0,0,.027)),hx,.245,hz+.07),0,18,0,hx,.19,hz),"#0c0c12","gloss",0)]};
  S.pr_boat=()=>{ // el barquito con el que se calibra cualquier impresora
    const hull=(x,y,z)=>{const t=clamp01((z+.36)/.74),w=.20*sqrt(max(0,1-t*t*t*t))*(.74+.26*clamp01(y/.2)),deck=.19+.11*max(0,t-.35)*max(0,t-.35)*3.2;
      return max((abs(x)-w)*.8,y-deck,-y-.012,abs(z-.01)-.375)*.86-.006};
    const cabin=cut(.004,box(0,.33,-.07,.135,.165,.125,.012),box(0,.355,-.07,.095,.085,.3,.02),box(0,.355,-.07,.3,.085,.082,.02));
    return [L(cut(.006,hull,(x,y,z)=>hull(x*1.17,y+0,z*1.1)+.012+max(0,.115-y)*3),"#ff6a13"),L(join(0,cabin,box(0,.505,-.07,.165,.016,.16,.01),cut(.003,drum(0,.565,-.12,.05,.06,.008),drum(0,.6,-.12,.03,.06,.003)),
      cut(.003,box(0,.24,-.29,.075,.05,.055,.008),box(0,.27,-.29,.055,.05,.036,.006)),turn(drum(.175,.25,.14,.032,.01,.004),0,0,90,.175,.25,.14)),"#ff6a13"),
      L(turn(cut(.002,ring(0,.31,.075,.04,.008),ball(9,9,9,1)),70,0,0,0,.31,.075),"#ff6a13")]};
  S.pr_cactus=()=>{
    const rib=(f,cx,cz)=>bump(f,.011,(x,y,z)=>-cos(atan2(x-cx,z-cz)*10));
    const body=join(.03,rib(rod([0,.2,0],[0,.50,0],.125,.115),0,0),cord([[.09,.32,0,.05],[.235,.335,0,.058],[.255,.46,0,.056]],.03),cord([[-.09,.38,0,.045],[-.215,.40,0,.05],[-.225,.50,0,.048]],.03));
    return [L(body,"#4fae5a"),L(cut(.006,join(.004,drum(0,.085,0,.165,.10,.012,.205),drum(0,.18,0,.225,.028,.012)),drum(0,.21,0,.19,.03,.004)),"#d9774a"),L(bump(drum(0,.17,0,.19,.02,.004),.012,(x,y,z)=>noise3(x*40,y*40,z*40)),"#6e4a31"),
      L(join(0,at(spin(egg(0,0,.035,.022,.012,.034),6),0,.625,0),ball(0,.632,0,.02)),"#ff6fa8"),...eyes(.05,.39,.118,.019),P(smile(.355,.126,.022,.0045,.012),"#173b1c","gloss",0)]};
  S.pr_moai=()=>{
    const f=cut(.018,join(.03,box(0,.30,-.05,.145,.34,.12,.055),box(0,.485,.075,.155,.034,.055,.022),box(0,.095,.075,.115,.075,.062,.04),join(.02,rod([0,.47,.09],[0,.30,.165],.026,.036),twin(egg(.034,.275,.14,.035,.028,.045))),twin(box(.155,.33,-.05,.022,.17,.045,.016)),box(0,.18,.10,.082,.013,.045,.012),box(0,.148,.10,.078,.013,.043,.012)),
      twin(egg(.082,.415,.115,.052,.036,.05)),(x,y)=>y+.012);
    return [L(turn(bump(f,.004,(x,y,z)=>noise3(x*30,y*30,z*30)),-9,0,0),(x,y,z)=>mixed("#a3a5a6","#77797c",.5+fbm3(x*16,y*16,z*16)*1.4))]};
  S.pr_rocket=()=>{
    const hull=(x,y,z)=>{const t=clamp01((y-.12)/.56),r=.155*sqrt(max(0,1-pow3(t)*.98))*(1-.22*clamp01((.26-y)*5));return max(hypot(x,z)-r,.12-y,y-.69)*.72};
    const pow3=t=>t*t*t;
    return [L(hull,(x,y)=>y>.52?"#e5383b":"#f3f3f0"),L(spin(cut(.004,box(0,.13,.19,.017,.145,.10,.008),turn(box(0,.32,.27,.05,.12,.16,.004),35,0,0,0,.32,.27)),3,PI),"#e5383b"),L(drum(0,.095,0,.075,.035,.008,.095),"#54575e"),
      L(turn(ring(0,.40,.15,.058,.014),90,0,0,0,.40,.15),"#54575e"),P(egg(0,.40,.128,.052,.052,.03),"#49b6f0","gloss",.1),L(join(.02,...[[.0,.0,.09],[.09,.05,.07],[-.09,.05,.07],[.03,-.10,.07],[.14,-.06,.055],[-.12,-.08,.06]].map(([a,b,r])=>ball(a,.0,b,r))),"#d9dce2")]};
  S.pr_snail=()=>{
    const spiral=(x,y,z)=>{y-=.30;z+=.06;const r=hypot(y,z),a=atan2(y,z),t=r-.034*(a/(2*PI)),k=t/.068,q=abs(k-floor(k+.5))*.068;return max(hypot(max(r-.2,0),x*1.0)-.11-.02*clamp01((.2-r)*5),.0-.02+.012-q*.55)*.8};
    return [K(join(.0,(x,y,z)=>max(hypot((x)/.135,(y-.30)/.225,(z+.06)/.225)*.135-.135,-9)*.8+.007*cos((hypot(y-.30,z+.06)-.0119*atan2(y-.30,z+.06))*74)),(x,y,z)=>mixed("#e2762b","#ffd27a",.5+.5*sin((hypot(y-.30,z+.06)-.0119*atan2(y-.30,z+.06))*74))),
      L(cut(.01,join(.05,cord([[0,.04,-.36,.03],[0,.055,-.1,.085],[0,.06,.17,.08],[0,.17,.27,.075],[0,.27,.29,.083]],.04),twin(rod([.035,.31,.29],[.085,.45,.32],.02,.016))),(x,y)=>y+.012),"#e9cfa2"),
      P(twin(ball(.088,.465,.323,.032)),"#141014","gloss",0),L(smile(.265,.366,.03,.006,.015),"#7a4a2b"),P(null,"")].slice(0,4).filter(p=>p.d&&spiral)};
  S.pr_corgi=()=>{
    const b=join(.05,egg(0,.255,-.0,.26,.235,.24),twin(egg(.125,.235,.13,.135,.15,.14)),twin(rod([.13,.08,.1],[.14,.0,.12],.075,.068)));
    return [L(cut(.01,b,(x,y)=>y+.012),(x,y,z)=>z>.05&&hypot(x*.95,(y-.18)*1.0)<.215?"#fff6e8":y<.075?"#fff6e8":"#e59a45"),L(egg(0,.385,.2,.05,.055,.05),"#fff6e8"),
      P(egg(0,.275,.243,.016,.02,.016),"#d98a86","paint",.3)]};
  S.pr_poop=()=>{
    const c=[];for(let i=0;i<=34;i++){const t=i/34,a=t*17.5,r=.225*(1-t)**.8;c.push([sin(a)*r,.085+t*.40,cos(a)*r,.105*(1-t*.72)])}c.push([.03,.60,.02,.008]);
    return [K(cut(.01,join(.03,cord(c,.02),rod([0,.05,0],[0,.38,0],.2,.03)),(x,y)=>y+.012),"#8a5634"),P(twin(egg(.085,.285,.225,.045,.055,.03)),"#ffffff","gloss",.1),P(twin(egg(.08,.28,.25,.022,.029,.018)),"#15100d","gloss",0),
      P(both(.004,egg(0,.17,.285,.085,.05,.045),(x,y)=>y-.185),"#ffffff","gloss",.1)]};
  S.pr_d20=()=>{
    const g=(1+sqrt(5))/2,n=[];for(const a of [-1,1])for(const b of [-1,1]){for(const c of [-1,1])n.push([a,b,c]);n.push([0,a/g,b*g],[a/g,b*g,0],[a*g,0,b/g])}
    const N=n.map(v=>{const l=hypot(...v);return v.map(q=>q/l)}),ico=(x,y,z)=>{let d=-1e9;for(const v of N){const e=x*v[0]+y*v[1]+z*v[2];if(e>d)d=e}return d-.262};
    const b=turn(ico,-20.9+8,0,0),num=[rod([-.075,.05,0],[-.035,.05,0],.011),rod([-.035,.05,0],[-.035,.0,0],.011),rod([-.035,.0,0],[-.075,-.05,0],.011),rod([-.075,-.05,0],[-.03,-.05,0],.011),turn(ring(0,0,0,.0,.0),0,0,0)];
    const zero=(x,y,z)=>hypot(abs(hypot((x-.04)/.7,y)-.05)*.8,z)-.011,txt=turn(join(0,...num.slice(0,4),zero),-62,0,0);
    const place=at(txt,0,.29+.262*sin(62*PI/180)-.0,.262*cos(62*PI/180));
    const flat=(x,y,z)=>ico(...rot(x,y-.29,z));const th=.0;const rot=(x,y,z)=>{ // apoyado sobre una cara, con el 20 mirando arriba
      return [x*cos(th)-z*sin(th),y,x*sin(th)+z*cos(th)]};
    let best=N[0],bs=-9;for(const v of N){const s=v[1]*.86+v[2]*.5-abs(v[0]);if(s>bs){bs=s;best=v}}
    const [ux,uy,uz]=best,ry=[0,uz,-uy],rl=hypot(...ry)||1,U=[1,0,0],V=[0,uz/rl,-uy/rl]; // ejes de la cara del 20
    const face=(x,y,z)=>{y-=.29;const h=x*ux+y*uy+z*uz-.262,u=x*U[0],v=y*V[1]+z*V[2];return join(0,...num.slice(0,4),zero)(u,v,h)};
    void b;void place;
    return [K(cut(.003,flat,face),(x,y,z)=>mixed("#7a1fd0","#1f7be0",.5+(x+y-.3)*1.3)),P(both(0,face,(x,y,z)=>flat(x,y,z)+.0045),"#ffe07a","metal",0)]};
  S.pr_pumpkin=()=>{
    const f=(x,y,z)=>{const a=atan2(x,z),r=.30+.022*abs(cos(a*5))-.03;return (hypot(x/r,(y-.215)/.215,z/r)-1)*.2};
    const cutFace=[twin((x,y,z)=>max(abs(x-.115)+max(0,y-.235)*.8-.07,.235-y,y-.335,.05-z)*.8),(x,y,z)=>max(abs(x)-.185+.4*abs(y-.14),abs(y-.13-x*x*1.5)-.045+.022*(sin(x*58)>0?1:0),.05-z)*.6];
    return [L(cut(.004,f,...cutFace,egg(0,.22,0,.21,.16,.21)),"#f47a1a"),P(egg(0,.2,.06,.2,.15,.165),"#ff9d1c","glow",0),L(cord([[0,.40,0,.045],[.015,.49,0,.034],[.06,.545,.01,.03]],.02),"#4d7a34")]};
  S.pr_ramen=()=>{
    const bowl=cut(.006,both(.01,egg(0,.33,0,.345,.33,.345),(x,y)=>y-.31),egg(0,.34,0,.305,.285,.305));
    const nood=(x,y,z)=>{const u=x+.03*sin(z*22),k=u/.034;return hypot((k-floor(k+.5))*.034,y-.285-.018*sin(z*19+floor(k+.5)*2.1)-.03*(1-hypot(x,z)*3))-.0145};
    return [L(join(.004,bowl,drum(0,.015,0,.15,.028,.008)),(x,y,z)=>y>.235&&y<.285&&hypot(x,z)>.29&&sin(atan2(x,z)*18)>0?"#ffffff":"#c8252b"),P(drum(0,.255,0,.295,.012,.004),"#c98136","gloss",.2),L(both(.004,nood,(x,y,z)=>max(hypot(x,z)-.27,y-.36)),"#f6d98a"),
      P(turn(egg(.115,.335,.09,.085,.05,.07),0,20,0,.115,.335,.09),(x,y,z,nx,ny)=>ny>.55&&hypot(x-.115,(z-.09))<.036?"#ff9d1e":"#fffaf0","gloss",.2),L(turn(drum(-.125,.335,.09,.07,.016,.006),18,0,10,-.125,.335,.09),(x,y,z,nx,ny)=>{const r=hypot(x+.125,z-.09);return ny>.5&&abs(r-.03-.006*sin(atan2(x+.125,z-.09)*3))<.009?"#ff5f8f":"#fff"}),
      L(box(-.02,.40,-.19,.10,.12,.008,.004),"#1e3a2a"),L(join(0,rod([.02,.33,-.1],[.40,.50,.02],.012,.015),rod([.02,.34,-.05],[.42,.48,.08],.012,.015)),"#8a5a34")]};
  S.pr_saturn=()=>[K(tilt(ball(0,.36,0,.215),0,.36),(x,y)=>["#e8b46a","#d18b45","#f3cf92","#c97b3c","#edc07c"][floor((y+1)*24)%5]),L(turn((x,y,z)=>{const r=hypot(x,z);return max(abs(y-.36)-.008,abs(r-.335)-.075,.010-abs(r-.352))*.9},22,0,16,0,.36,0),"#c4a877"),L(join(.03,drum(0,.0,0,.15,.03,.012),rod([0,.02,0],[0,.18,0],.035,.03)),"#33363d")];
  S.pr_ufo=()=>[K(join(.03,egg(0,.43,0,.36,.07,.36),drum(0,.385,0,.16,.03,.01)),"#aeb6c2"),P(both(.004,ball(0,.455,0,.165),(x,y)=>.46-y),"#7fe8b8","gloss",.1),P(spin(ball(0,.425,.325,.024),8),"#ffe15a","glow",0),
    P((x,y,z)=>max(hypot(x,z)-.27+.45*y,abs(y-.18)-.19)*.8,"#9dffc4","beam",0),L(join(.02,egg(0,.17,0,.10,.062,.065),egg(.115,.205,0,.05,.042,.042),...[[.06,.035],[.06,-.035],[-.06,.035],[-.06,-.035]].map(([a,b])=>rod([a,.14,b],[a*1.15,.075,b],.017,.014))),(x,y,z)=>noise3(x*17+4,y*17,z*17)>.05?"#26262a":"#fbfbf8"),P(egg(.158,.198,0,.018,.024,.028),"#f0a5a8")];
  S.pr_robot=()=>[L(join(.006,box(0,.17,0,.17,.13,.12,.035),twin(rod([.2,.24,.0],[.25,.10,.06],.038,.042)),twin(box(.085,.02,.02,.06,.035,.09,.02))),"#7f8b99"),L(box(0,.43,.0,.21,.125,.15,.05),"#a9b4c0"),P(box(0,.43,.145,.165,.082,.015,.03),"#101318","gloss",.1),
    P(twin(egg(.07,.44,.158,.027,.034,.01)),"#4ff0ff","glow",0),P(both(.0,(x,y,z)=>hypot(abs(hypot(x,y-.42)-.035),z-.16)-.007,(x,y)=>y-.4),"#4ff0ff","glow",0),L(join(0,rod([0,.55,0],[0,.62,0],.012),ball(0,.64,0,.032),twin(turn(drum(.225,.43,0,.045,.018,.006),0,0,90,.225,.43,0))),"#ff7a2f"),
    P(join(0,ball(-.05,.2,.12,.018),ball(0,.2,.12,.018)),"#ff4d4d","gloss",0),L(box(.03,.125,.118,.07,.016,.008,.004),"#3b434d")];
  S.pr_penguin=()=>[L(cut(.01,join(.04,egg(0,.24,0,.215,.255,.2),ball(0,.45,.01,.165),twin(turn(egg(.215,.25,.01,.04,.14,.08),0,0,14,.215,.25,.01))),(x,y)=>y+.012),(x,y,z)=>z>.03&&(hypot(x/.145,(y-.21)/.19)<1||hypot((abs(x)-.055)/.075,(y-.445)/.085)<1)?"#fbfbf7":"#22283a"),
    ...eyes(.062,.468,.158,.021),L(rod([0,.42,.16],[0,.41,.225],.036,.012),"#ff9a1f"),L(twin(egg(.09,.012,.14,.075,.03,.10)),"#ff9a1f"),L(join(.012,ring(0,.335,.01,.165,.034),rod([.09,.32,.16],[.115,.17,.2],.034,.032)),(x,y,z)=>sin(atan2(x,z)*14+y*50)>0?"#e23b3b":"#ffffff",9)];
  S.pr_bee=()=>[L(egg(0,.25,-.02,.205,.185,.265),(x,y,z)=>mixed("#ffc928","#2b2320",z>.135?0:soft(abs((z+1)*11.5/2-floor((z+1)*11.5/2)-.75)*.174-.0435,.006))),...eyes(.085,.30,.2,.03),P(smile(.245,.232,.032,.0065,.018),"#2b2320","gloss",0),
    P(twin(turn(egg(.155,.46,-.05,.125,.018,.085),0,0,28,.155,.46,-.05)),"#d9f1ff","jelly",0),L(twin(join(0,cord([[.05,.40,.13,.011],[.08,.50,.19,.01]]),ball(.082,.512,.197,.022))),"#2b2320"),L(rod([0,.25,-.26],[0,.25,-.34],.03,.004),"#2b2320"),L(join(.03,rod([0,-.0,0],[0,.12,0],.10,.05)),"#7cc66a")];
  S.pr_house=()=>{
    const cap=cut(.012,join(.03,egg(0,.36,0,.34,.27,.34),rod([0,.5,0],[.03,.69,-.02],.13,.02)),(x,y)=>y-.33);
    const dots=[[.17,.50,.2,.05],[-.12,.55,.17,.045],[.02,.44,.32,.045],[-.27,.43,.14,.05],[.28,.41,.08,.045],[0,.53,-.25,.06],[.1,.62,.05,.035]];
    return [L(cap,(x,y,z)=>mixed("#e04438","#fff6e6",soft(min(...dots.map(([a,b,c,r])=>hypot(x-a,y-b,z-c)-r))))),L(cut(.004,join(.02,rod([0,.0,0],[0,.32,0],.21,.17),box(.0,.0,.0,.25,.02,.25,.02)),box(0,.12,.235,.062,.10,.04,.03),box(.155,.22,.13,.034,.034,.05,.01)),"#f4e3c3"),
      L(join(.002,box(0,.11,.19,.058,.10,.012,.03)),"#8a5a34"),P(ball(.035,.11,.208,.01),"#f0c34a","metal",0),P(ball(.13,.22,.11,.05),"#ffd873","glow",0),L(join(.01,...[...Array(12)].map((_,i)=>rod([sin(i*.52)*.29,-.01,cos(i*.52)*.29],[sin(i*.52)*.31,.05+.03*(i%3),cos(i*.52)*.31],.03,.008))),"#5bb04d")]};
  S.pr_pad=()=>{
    const b=join(.06,box(0,.20,.0,.24,.055,.13,.05),twin(rod([.235,.2,.02],[.29,.15,.19],.095,.066)));
    const t=f=>turn(f,24,0,0,0,.2,0);
    return [L(t(b),"#eceef2"),L(t(join(0,box(-.2,.265,-.03,.055,.018,.018,.006),box(-.2,.265,-.03,.018,.018,.055,.006))),"#2c2e36"),L(t(twin(join(0,drum(.085,.27,.075,.04,.03,.01),drum(.085,.30,.075,.05,.012,.008)))),"#2c2e36"),
      ...[["#e84a4a",.05,0],["#4a8be8",-.05,0],["#f2c23a",0,-.05],["#46b862",0,.05]].map(([c,a,q])=>P(t(ball(.2+a,.256,-.03+q,.022)),c,"gloss",.1)),L(t(box(0,.262,-.02,.045,.01,.03,.008)),"#2c2e36"),L(join(.02,drum(0,.0,0,.18,.03,.012),box(0,.09,.04,.07,.09,.03,.015)),"#8a63d2")]};
  S.pr_vase=()=>[K((x,y,z)=>{const t=clamp01(y/.62),R=.17+.11*sin(t*PI*.92+.25)-.07*t+.03*max(0,t-.85)*6,a=atan2(x,z)+t*2.6,r=R+.018*cos(a*8);return max(abs(hypot(x,z)-r)-.017,y-.62,-y-.012)*.72},(x,y)=>mixed("#0aa5a0","#f2c14e",y*1.55),7),
    K((x,y,z)=>max(hypot(x,z)-.17,abs(y)-.02),"#0aa5a0")];
  S.pr_tree=()=>{
    const tier=(y,r,h)=>(x,Y,z)=>{const a=atan2(x,z),t=clamp01((Y-y)/h),R=r*(1-t)*(1+.09*cos(a*9))+.012;return max(hypot(x,z)-R,Y-y-h,y-Y+.05*(hypot(x,z)/r))*.62};
    const f=join(.008,tier(.10,.30,.26),tier(.24,.245,.24),tier(.38,.185,.25)),balls=[[.6,.17,.255],[2.1,.16,.26],[3.5,.17,.26],[5,.16,.255],[.0,.31,.19],[1.5,.30,.2],[2.9,.31,.19],[4.3,.30,.2],[.8,.44,.13],[3.0,.44,.13],[5.1,.44,.13]];
    const pick=k=>join(0,...balls.filter((_,i)=>i%3===k).map(([a,y,r])=>ball(sin(a)*r,y,cos(a)*r,.028)));
    return [L(f,(x,y,z,nx,ny)=>mixed("#23804a","#eef6f2",(ny-.74)*9)),L(drum(0,.05,0,.05,.07,.006),"#7a4c2c"),L(drum(0,.0,0,.2,.022,.01),"#f4f6f8"),P(pick(0),"#e23a3a","gloss",0),P(pick(1),"#f2c53d","metal",0),P(pick(2),"#4aa8ef","gloss",0),P(at(star5(.075,.034,.03),0,.665,0),"#ffd447","metal",0)]};
  S.pr_snowman=()=>[L(cut(.01,join(.02,egg(0,.165,0,.235,.19,.225),ball(0,.43,.0,.165)),(x,y)=>y+.012),"#f8fafc"),...eyes(.055,.465,.142,.02),L(rod([0,.425,.155],[.015,.415,.285],.028,.005),"#ff8a24"),P(join(0,ball(0,.25,.212,.018),ball(0,.17,.225,.018)),"#1a1b20","gloss",0),
    L(join(.004,drum(0,.565,-.01,.17,.012,.006),drum(0,.655,-.01,.112,.085,.01)),"#23252c"),L(drum(0,.598,-.01,.116,.02,.004),"#d8343a"),L(join(.012,ring(0,.315,.0,.135,.035),rod([.07,.30,.14],[.10,.17,.205],.034,.03)),(x,y,z)=>sin(atan2(x,z)*13+y*45)>0?"#d8343a":"#2f9150"),
    L(twin(join(0,rod([.2,.24,0],[.375,.36,.03],.014,.009),rod([.31,.315,.02],[.35,.40,.0],.009,.006))),"#6d4a30")];
  S.pr_castle=()=>{
    const merlon=(R,n,y,h)=>(x,Y,z)=>{const s=2*PI/n,a=atan2(x,z),b=abs(a-s*floor(a/s+.5))*R;return max(b-.03,abs(hypot(x,z)-R)-.02,abs(Y-y)-h)};
    const stone=(x,y,z)=>{const row=floor(y/.062),u=atan2(x,z)*3.4+(row&1)*.5,a=abs(y/.062-row-.5),b=abs(u-floor(u)-.5);return a>.43||b>.45?-1:0};
    const tower=bump(join(0,drum(0,.23,0,.2,.25,.01,.178),drum(0,.5,0,.225,.035,.008)),.0045,(x,y,z)=>-stone(x,y,z));
    return [L(join(0,cut(.004,tower,both(0,box(0,.09,.2,.05,.09,.08,.045),(x,y)=>-y-.05),box(0,.35,.19,.014,.05,.06,.01),box(0,.35,.19,.035,.012,.06,.006)),merlon(.205,9,.56,.035)),"#a7abb3"),L(box(0,.08,.165,.05,.085,.02,.03),"#6d452a"),
      L(rod([0,.5,0],[0,.75,0],.009),"#55585f"),L((x,y,z)=>max(abs(z-.012*sin(x*40))-.007,abs(x-.075)-.07,abs(y-.70)-.04+max(0,x-.075)*.25)*.8,"#d8343a"),L(join(.02,...[...Array(9)].map((_,i)=>ball(sin(i*.7)*.24,-.0,cos(i*.7)*.24,.055+.012*(i%3)))),"#5fae52")]};
  S.pr_fox=()=>{ // low poly: planos en vez de curvas
    const planes=(list)=>(x,y,z)=>{x=abs(x);let d=-1e9;for(const [a,b,c,q] of list){const e=a*x+b*y+c*z-q;if(e>d)d=e}return d};
    const n=(a,b,c,q)=>{const l=hypot(a,b,c);return[a/l,b/l,c/l,q]};
    const at0=(f,y,z)=>(X,Y,Z)=>f(X,Y-y,Z-z);
    const head=at0(planes([n(1,.25,.35,.17),n(.6,-.8,.45,.13),n(.3,.9,.3,.13),n(0,.2,-1,.13),n(.75,.1,.75,.165),n(.15,.55,1,.19),n(0,-1,.1,.115),n(1,1,-.2,.19)]),.40,.05);
    const body=at0(planes([n(1,.35,.3,.19),n(1,-.3,-.4,.21),n(.3,.6,1,.2),n(0,.5,-1,.22),n(.5,1,0,.23),n(0,-1,0,.165),n(.4,-.2,1,.2)]),.155,-.04);
    const c=(x,y,z,nx,ny,nz)=>{const s=nx*.5+ny*.4;return y<.34&&z>.12?"#fbeedd":s>.35?"#ff8b3a":s<-.1?"#d85e18":"#f0752a"};
    return [L(join(0,body,rod([0,.36,.18],[0,.335,.30],.055,.022)),c),L(head,c),L(twin(turn((x,y,z)=>max(abs(x-.115)*1.25+(y-.48)*.55-.075,abs(z-.02)-.035+(y-.48)*.12,.42-y)*.72,0,0,-8,.115,.48,.02)),(x,y)=>y>.585?"#2c2320":"#f0752a"),
      L(turn((x,y,z)=>{const t=clamp01((y)/.42);return (max(abs(x),abs(z),(abs(x)+abs(z))*.72)-.095*sin(PI*min(1,.14+t*.9))+max(0,y-.42)+max(0,-y))*.7},0,20,-38,.16,.04,-.18),(x,y)=>y>.31?"#fbeedd":"#e2691f"),
      P(twin(egg(.078,.415,.192,.018,.021,.012)),"#141010","gloss",0),P(egg(0,.338,.318,.022,.018,.016),"#141010","gloss",0)]};
  // de tres cuartos se reconocen mejor
  for(const [id,a] of [["pr_boat",-38],["pr_moai",-20],["pr_snail",-52],["pr_dino",-16],["pr_house",-14],["pr_castle",-14]]){
    const make=S[id];S[id]=()=>make().map(p=>({...p,d:turn(p.d,0,a,0),c:typeof p.c==="function"?spun(p.c,a):p.c}))}

  for(const id of ["heart","hearts","moon","star","bolt","cross","sakura"]){const make=S[id];S[id]=(Q=1,D=1)=>{HALF=max(.43,Q/2-.07);DEEP=max(.43,D/2-.07);return make()}}

  /* ---------- piezas anchas (Q = largo en teclas) ---------- */
  const wideBed=(Q,h=.16,amp=.02,f=4)=>P(pour(Q/2+.018,.448,h+.02,amp,f),(x,y,z)=>mixed("#ffffff","#8b8b96",.5+fbm3(x*3+9,y*4,z*4)*1.5),"base",.5);
  const blossom=(s,x,y,z,rx=30,rz=0)=>{const pet=(X,Y,Z)=>{const r=.235,t=clamp01(Z/r),W=.105*sqrt(max(0,sin(PI*min(1,.1+t*.86))));return max(max(hypot(X/max(W,.01),(Z-r*.55)/(r*.52))*.075-.075,abs(Y-.05*t*t-X*X*1.6)-.011)*.7,-(hypot(X,Z-r*1.07)-.036))};
    return turn(at(spin(pet,5),x,y,z,s),rx,0,rz,x,y,z)};
  const scatter=(n,seed,fn)=>{let s=seed;const q=()=>(s=s*16807%2147483647)/2147483647;return [...Array(n)].map((_,i)=>fn(q,i))};
  S.katana=Q=>{const k=min(1,Q/5.6),X0=-Q/2+.12,h=1.35*k+.12,tip=Q/2-.12;
    const blade=(x,y,z)=>{const t=clamp01((x-X0-h)/(tip-X0-h)),c=.05*sin(t*PI)*k,zz=z+c-.0,w=.062-.012*t,e=max(0,x-(tip-.17))*.62;return max(abs(y-.33)*.95+abs(zz)*.24-.0215,zz-w,-zz-w+e*1.0,X0+h-x,x-tip)*.8};
    const grip=bump((x,y,z)=>max(hypot((y-.33)/.062,z/.078)*.062-.062,abs(x-X0-h/2+.02)-h/2+.05)*.85,.009,(x,y,z)=>{const u=(x-X0)*13,v=atan2(z,y-.33)*1.9;return max(cos(u+v),cos(u-v))});
    return [wideBed(Q),P(blade,(x,y,z)=>{const t=clamp01((x-X0-h)/(tip-X0-h)),c=.05*sin(t*PI)*k,e=z+c-(.02+.009*sin(x*26)+.005*sin(x*61));return e>0?"#f7f9fb":"#aeb6bf"},"metal",.2),
      P(grip,(x,y,z)=>{const u=(x-X0)*13,v=atan2(z,y-.33)*1.9;return max(cos(u+v),cos(u-v))>.1?"#17171c":"#a3283c"},"paint",.9),P(turn(drum(X0+h-.0,.33,0,.135,.017,.008),0,0,90,X0+h,.33,0),"#c79a3d","metal",.6),
      P(join(0,box(X0+.035,.33,0,.035,.066,.082,.02),box(X0+h+.05,.33,0,.035,.05,.07,.01)),"#c79a3d","metal",.4),flake(Math.round(30*Q),11,.17,.45,.34,.006,"#ffffff","metal",Q/2-.1)]};
  S.sakuratree=Q=>{const pts=[...Array(9)].map((_,i)=>{const t=i/8;return[-Q/2+.05+(Q-.1)*t,.25+.05*sin(t*9),.13*sin(t*5.2+.6),.062-.032*t]}),at1=t=>{const i=min(7,floor(t*8)),u=t*8-i;return pts[i].map((v,j)=>v+(pts[i+1][j]-v)*u)};
    const n=Math.round(Q*3.4),tw=scatter(Math.round(Q*1.5),91,(q)=>{const p=at1(q()),s=q()<.5?-1:1;return[p[0]+.14,.17,cord([[p[0],p[1],p[2],p[3]*.7],[p[0]+.13,p[1]+.06,p[2]+s*.12,.018],[p[0]+.27,p[1]+.09,p[2]+s*.2,.01]],.01)]});
    const fl=scatter(n,37,(q)=>{const p=at1(q()),a=q()*6.3,r=.06+q()*.17;return[p[0]+cos(a)*r,p[1]+.07+q()*.09,max(-.3,min(.3,p[2]+sin(a)*r)),.40+q()*.26,8+q()*34,q()*40-20]});
    return [wideBed(Q,.14),P(bump(join(.02,cord(pts,.03),strip(tw)),.007,(x,y,z)=>noise3(x*14,y*38,z*38)),(x,y,z)=>mixed("#6b4636","#33201a",.4+noise3(x*16,y*30,z*30)*.6),"paint",1),
      P(strip(fl.map(([x,y,z,s,a,b])=>[x,.25*s,blossom(s,x,y,z,a,b)])),(x,y,z)=>{let d=9;for(const f of fl)if(abs(x-f[0])<.2)d=min(d,hypot(x-f[0],y-f[1],z-f[2])/f[3]);return mixed("#ee6f9b","#ffe6ee",d*5.4)},"paint",.45,8),
      P(strip(fl.map(([x,y,z,s])=>[x,.03,ball(x,y+.012,z+.006,.034*s)])),"#f3b83a","gloss",0),flake(Math.round(9*Q),19,.17,.42,.34,.012,"#ffc6d8","paint",Q/2-.1)]};
  // Ola en diente de sierra que se inclina hacia delante al subir; las vetas siguen la pendiente, como en el grabado.
  S.wave=Q=>{const run=Q/max(1,Math.round(Q/1.35));
    const at1=(x,y,z)=>{const u=(x-max(0,y-.2)*1.0+z*.3+.07*noise3(x*1.6,1,z*3))/run+.37,t=u-floor(u);return t<.74?Math.pow(t/.74,2.1):Math.pow(1-(t-.74)/.26,1.5)};
    const top=(x,y,z)=>.13+.31*at1(x,y,z)*(.86+.2*noise3(x*.8,z*2.6,5))+.012*sin(x*17+z*9);
    const foam=(x,y,z)=>at1(x,y,z)-.80+fbm3(x*8,y*8,z*8)*.42+(y-.36)*.5;
    return [P(bump((x,y,z)=>max((y-top(x,y,z))*.46,abs(x)-Q/2+.03,abs(z)-.39,-y),.013,(x,y,z)=>-clamp01(foam(x,y,z)*9)*(.75+.7*noise3(x*26,y*26,z*26))),
        (x,y,z)=>{if(foam(x,y,z)>.03)return "#fdfefe";const h=at1(x,y,z),v=sin(h*13+fbm3(x*3,y*3,z*3)*2.6);return mixed(mixed("#123f70","#3b83bb",h*.8+v*.1),"#a9d2e6",(v-.55)*3)},"paint",.6),
      P(ball(Q/2-.42,.40,-.22,.115),"#d8382f","gloss",.1),flake(Math.round(13*Q),23,.36,.56,.33,.0095,"#ffffff","gloss",Q/2-.1)]};
  S.moonmount=Q=>{const top=scatter(Math.max(3,Math.round(Q*1.5)),71,(q,i)=>[-Q/2+Q*(i+.5)/Math.max(3,Math.round(Q*1.5))+(q()-.5)*.2,i%2?-.17:.05+q()*.06,(i%2?.30:.17)+q()*.07,.42+q()*.12,q()*6]);
    const near=(x,z)=>{let h=0,w=0;for(const [a,b,H,R,o] of top){const X=x-a,Z=z-b;if(abs(X)>R*1.3)continue;const t=atan2(X,Z),r=hypot(X,Z)/R*(1+.13*cos(t*4+o)+.07*cos(t*9+o*2)),v=H*(1-r)*(1+.25*max(0,.5-r));if(v>h){h=v;w=1-r}}return[h,w]};
    return [P((x,y,z)=>max((y-.10-near(x,z)[0]-.03*fbm3(x*7,2,z*7))*.55,abs(x)-Q/2+.03,abs(z)-.39,-y),(x,y,z)=>near(x,z)[1]>.52+.16*noise3(x*15,3,z*15)&&y>.26?"#f4f6fc":mixed("#1f1a40","#6f60b4",(y-.08)*2.6+fbm3(x*8,y*8,z*8)*.35),"paint",.8),
      P(ball(Q*.27,.44,-.16,.115),(x,y,z)=>mixed("#fff0b8","#d8b45e",.3+fbm3(x*12,y*12,z*12)*1.4),"glow",0),flake(Math.round(20*Q),29,.40,.58,.36,.006,"#ffffff","glow",Q/2-.1)]};
  S.neon=Q=>{const b=scatter(Math.round(Q*15),53,(q)=>[(q()-.5)*(Q-.3),(q()<.6?-.25:.23)+(q()-.5)*.2,.05+q()*.05,.045+q()*.03,.09+q()*(q()<.4?.33:.2)]);
    const lit=(x,y,z)=>floor(NOISE[(floor(x*46)*7+floor(y*38)*131+floor(z*46)*977)&4095]*3);
    return [P(box(0,.05,0,Q/2-.03,.055,.40,.02),(x,y,z)=>abs(z-.02)<.07?(abs(z-.02)<.006&&sin(x*44)>0?"#ffd45c":"#1b1b22"):"#2b2a36","paint",.6),P(strip(b.map(([x,z,w,d,h])=>[x,w,box(x,.1+h/2,z,w,h/2,d,.006)])),(x,y,z,nx,ny)=>ny>.6?"#2a2540":"#1a1630","paint",.7),
      P(strip(b.flatMap(([x,z,w,d,h],i)=>[...Array(Math.max(1,floor(h/.055)))].map((_,j)=>[x,w,i*3+j*5&3?box(x,.135+j*.052,z,w*.72,.011,d+.004,.002):box(x,.135+j*.052,z,w+.004,.011,d*.7,.002)]))),(x,y,z)=>lit(x,0,z)>0?"#ffcf6a":lit(z,1,x)<0?"#54e6ff":"#ff58c8","glow",0),
      P(strip(b.filter((_,i)=>i%4===0).map(([x,z,w,d,h])=>[x,w,box(x,.115+h,z,w*.9,.007,.007,.002)])),"#ff3fb4","glow",0)]};
  S.angelwings=Q=>{const len=min(Q/2-.12,2.5);
    // Pluma plana: raíz, ángulo, largo, ancho y altura
    const quill=(x,z,a,l,w,h)=>{const c=cos(a),q=sin(a);return(X,Y,Z)=>{const u=(X-x)*c+(Z-z)*q,v=(Z-z)*c-(X-x)*q,t=clamp01(u/l);return max(abs(v)-w*sqrt(max(.02,sin(PI*min(1,.16+t*.82)))),abs(Y-h-.02*t+v*v*2)-.011,-u,u-l)*.8}};
    const row=(n,k,w,h)=>join(0,...[...Array(n)].map((_,i)=>{const t=i/(n-1),a=1.38*Math.pow(1-t,.8)+.06,l=min((.34+len*.42*t*t)*k,(.36+.2)/max(.05,sin(a))),x=.13+len*.56*t;return quill(x,-.21+.03*sin(t*3),a,min(l,(len-x)/max(.1,cos(a))),w,h+(i%2)*.007)}));
    const n=Math.round(6+len*4),mirror=f=>(x,y,z)=>f(abs(x),y,z),barb=(x,y,z)=>sin((z*1.3+abs(x)*.6)*120)*(y>0?1:0);
    return [wideBed(Q,.15),P(bump(mirror(row(n,1,.042,.265)),.002,barb),(x,y,z)=>mixed("#ffffff","#a9bfe8",abs(x)/len*.75),"paint",1),P(bump(mirror(row(n,.62,.038,.30)),.002,barb),(x,y,z)=>mixed("#ffffff","#cfdcf4",abs(x)/len*.7),"paint",1),
      P(mirror(join(.02,row(n,.32,.036,.335),cord([[.1,.335,-.18,.045],[.13+len*.3,.345,-.225,.042],[.13+len*.58,.335,-.2,.02]],.03))),"#ffffff","paint",1),
      P(tilt(at(heart(0,0,0,.18,.62),0,.39,.04),50,.39,.04),"#ff6d9a","gloss",.3),P(turn(ring(0,.47,-.22,.13,.016),24,0,0,0,.47,-.22),"#f0c044","metal",.1),flake(Math.round(14*Q),7,.17,.5,.34,.007,"#fff3c8","metal",Q/2-.1)]};
  S.dragonwings=Q=>{const len=min(Q/2-.12,2.4),wx=min(.5,len*.36),wz=-.27,tips=[[len,-.24],[len*.90,.12],[len*.62,.35],[wx+.02,.38],[.10,.22]];
    const fan=tips.map(([x,z])=>[atan2(z-wz,x-wx),hypot(x-wx,z-wz)]),lift=r=>.31+.055*sin(min(1.5,r*1.5));
    // Membrana en abanico desde la muñeca del ala, con el borde comido entre dedo y dedo.
    const skin=(x,y,z)=>{x=abs(x);const X=x-wx,Z=z-wz,a=atan2(Z,X),r=hypot(X,Z);let R=0;
      for(let i=0;i<4;i++){const [p,m]=fan[i],[q,n]=fan[i+1];if(a>=p&&a<=q){const t=(a-p)/(q-p);R=1/((1-t)/m+t/n)*(1-.24*sin(PI*t))}}
      return max((r-R)*.55,abs(y-lift(r))-.012,fan[0][0]-a,.07-x)*.75};
    const bone=twin(join(.015,rod([.08,.31,-.05],[wx,.35,wz],.05,.036),...tips.slice(0,4).map(([x,z],i)=>{const m=fan[i][1];return cord([[wx,.345,wz,.03],[(wx+x)/2,lift(m/2)+.008,(wz+z)/2,.02],[x,lift(m),z,.009]],.01)}),rod([wx,.36,wz],[wx+.05,.44,wz-.08],.024,.004)));
    return [wideBed(Q,.14),P(skin,(x,y,z)=>mixed("#2f9a5d","#0f4a2c",.35+fbm3(x*5,y*5,z*7)*1.1),"paint",.8),P(bone,(x,y,z)=>mixed("#1c5a37","#0c3320",.4+noise3(x*20,y*20,z*20)*.5),"paint",.9),
      P(bump(join(.05,egg(0,.32,.0,.13,.11,.26),egg(0,.37,.25,.085,.07,.11)),.007,(x,y,z)=>-hypot((x*22)%1,(z*22)%1)),"#1f7043","paint",1),P(twin(ball(.055,.41,.295,.02)),"#ffcf2e","glow",0),P(twin(rod([.045,.42,.2],[.09,.49,.08],.022,.004)),"#e9d9ae","paint",.4),flake(Math.round(12*Q),3,.16,.5,.34,.007,"#b8ffd6","metal",Q/2-.1)]};
  S.bamboo=Q=>{const st=[[-.12,.30,.052],[.13,.24,.042]],kn=[...Array(Math.max(3,Math.round(Q*2.1)))].map((_,i,a)=>-Q/2+Q*(i+.5)/a.length);
    const leaf=scatter(Math.round(Q*5),67,(q)=>{const x=(q()-.5)*(Q-.4),z=-.15+q()*.35,a=q()*360;return[x,.15,turn(egg(x,.40+q()*.06,z,.14,.008,.032),q()*20-10,a,q()*24-12,x,.42,z)]});
    return [wideBed(Q,.14),P(join(0,...st.map(([z,y,r],j)=>join(.012,rod([-Q/2+.06,y,z],[Q/2-.06,y,z],r),strip(kn.map(k=>[k+j*.12,.02,turn(ring(k+j*.12,y,z,r*.92,.013),0,0,90,k+j*.12,y,z)]))))),(x,y,z)=>{let d=9;for(const k of kn)d=min(d,abs(x-k),abs(x-k-.12));return d<.02?"#c9d58a":mixed("#6fae45","#3f7a2f",.35+noise3(x*7,y*30,z*30)*.6)},"gloss",.6),
      P(strip(leaf),(x,y,z)=>mixed("#5fae4b","#24602c",.4+noise3(x*9,y*9,z*9)*.7),"paint",.5)]};
  S.koi=Q=>{const n=max(1,Math.round(Q/1.15)),fish=(cx,cz,a,s)=>{const b=join(.03,(x,y,z)=>{const t=clamp01((x+.36)/.72),w=.115*sqrt(max(0,sin(PI*min(1,.06+t*.86))))*(1-.25*t);const zz=z-.05*sin(x*7);return (hypot(y*1.05,zz)-w)*.7+max(0,abs(x)-.37)*.7});
        const fin=join(.01,egg(.44,.0,.0,.13,.10,.012),turn(egg(.42,.0,.05,.12,.014,.05),0,-24,0,.36,0,0),turn(egg(.42,.0,-.05,.12,.014,.05),0,24,0,.36,0,0),turn(egg(-.12,-.02,.14,.055,.01,.085),0,-28,0),turn(egg(-.12,-.02,-.14,.055,.01,.085),0,28,0),egg(-.0,.10,.0,.11,.055,.01));
        const T=f=>turn(at(f,cx,.33,cz,s),0,a,0,cx,.33,cz);return[T(b),T(fin),T(join(0,ball(-.29,.045,.062,.017),ball(-.29,.045,-.055,.017)))]};
    const mid=i=>-Q/2+Q*(i+.5)/n,all=[...Array(n)].map((_,i)=>fish(-Q/2+Q*(i+.5)/n,(i%2?-.06:.06),i%2?160:-14,min(1,.92))),patch=(x,y,z)=>{const v=fbm3(x*4.6+2,y*4.6,z*4.6+7);return v>.10?"#f0571c":v<-.33?"#1d1d22":"#fbf6ea"};
    return [P(bump(box(0,.083,0,Q/2+.018,.08,.448,.035),.03,(x,y,z)=>-abs(noise3(x*8,y*8,z*8))*clamp01((y-.11)/.05)),(x,y,z)=>mixed("#ffffff","#9aa6ae",.5+noise3(x*9,y*9,z*9)),"base",.9),P(strip(all.map((f,i)=>[mid(i),.6,f[0]])),patch,"gloss",.3),P(strip(all.map((f,i)=>[mid(i),.6,f[1]])),(x,y,z)=>mixed("#fff3e2","#f58a4e",.3+noise3(x*24,y*24,z*24)*.4),"gloss",.1),P(strip(all.map((f,i)=>[mid(i),.6,f[2]])),"#0c0c10","gloss",0),
      P(strip(scatter(Math.round(Q*1.4),15,(q)=>{const x=(q()-.5)*(Q-.4),z=(q()<.5?-1:1)*(.22+q()*.08);return[x,.09,cut(.003,drum(x,.47,z,.085,.006,.003),(X,Y,Z)=>max(abs(Z-z)-.012-(X-x)*.3,x-X))]})),"#4c9a50","paint",.3)]};
  return S
})();
