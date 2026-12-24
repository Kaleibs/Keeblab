// Las figuras. Cada una devuelve piezas {d: volumen, c: color o función de color, m: acabado}.
// "resin": escena dentro de resina transparente (y=0 es el fondo de la tecla). El resto va encima de la keycap.
const SCULPTS=(()=>{
  const {ball,egg,rod,box,drum,ring,cord,join,cut,both,twin,at,turn,spin,bump,shell,strip}=SDF;
  const P=(d,c,m="paint",wash,n)=>({d,c,m,wash,n}),L=(d,c,n)=>P(d,c,"pla",undefined,n),K=(d,c,n)=>P(d,c,"silk",undefined,n);
  const soft=(d,w=.007)=>clamp01(.5-d/(2*w)); // 1 dentro, 0 fuera: borde de pintura sin dientes
  const mixed=(a,b,t)=>t<=0?a:t>=1?b:mixHex(a,b,Math.round(t*12)/12);
  // ojos brillantes con su reflejo
  const eyes=(x,y,z,r,c="#121014")=>[P(twin(ball(x,y,z,r)),c,"gloss",.2),P(join(0,ball(x-r*.35,y+r*.42,z+r*.72,r*.34),ball(-x-r*.35,y+r*.42,z+r*.72,r*.34)),"#ffffff","gloss",0)];
  const smile=(y,z,w,r=.008,drop=.03)=>cord([[-w,y,z-.006,r],[-w*.55,y-drop*.8,z,r],[0,y-drop,z+.003,r],[w*.55,y-drop*.8,z,r],[w,y,z-.006,r]],.004);
  // lecho de resina teñida: ocupa el fondo de la tecla y toma el color elegido
  let HALF=.43,DEEP=.43; // medio ancho y medio fondo del lecho: crecen con la tecla
  // Llega casi a las paredes y solo tiene relieve por arriba, como una capa ya curada.
  const pour=(a,b,h,amp,f)=>bump(box(0,h/2+.004,0,a,h/2,b,.035),amp,(x,y,z)=>-fbm3(x*f+3,y*f,z*f)*1.3*clamp01((y-h+.05)/.05));
  const bed=(h=.17,amp=.02,f=5)=>P(pour(HALF+.018,DEEP+.018,h+.02,amp,f),
    (x,y,z)=>mixed("#ffffff","#8b8b96",.5+fbm3(x*4+9,y*4,z*4)*1.5),"base",.5);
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
    const fur=(x,y,z,nx,ny,nz)=>{const s=sin(abs(x)*52+y*8)>.35&&y>.33&&abs(x)<.17&&z>-.1;const side=abs(x)>.2&&sin(y*62)>.3;
      return nz>.1&&y<.25&&abs(x)<.17?"#fff3e2":s||side?"#c96a1e":"#f0a04c"};
    const ear=turn(both(.02,rod([.17,.36,-.02],[.225,.60,-.03],.125,.012),box(.2,.45,-.045,.2,.3,.075,.03)),0,0,0);
    const head=join(.05,egg(0,.255,0,.325,.25,.285),twin(ear),twin(egg(.07,.17,.235,.095,.07,.07)));
    return [P(head,fur,"paint",.8),P(twin(both(.01,rod([.175,.38,.035],[.215,.53,.02],.075,.01),box(.2,.45,.05,.2,.3,.05,.02))),"#f6a9a0"),
      ...eyes(.128,.275,.247,.05,"#1b2a12"),P(twin(ring(0,0,0,0,0)),"#fff"),P(egg(0,.205,.302,.026,.018,.018),"#d9606c","gloss",.2),
      P(join(.004,cord([[0,.195,.305,.006],[0,.168,.305,.006]]),twin(cord([[0,.168,.305,.006],[.03,.15,.303,.006],[.06,.16,.292,.006]]))),"#5b2f1e"),
      P(twin(join(0,rod([.13,.185,.265],[.33,.21,.21],.0055,.003),rod([.13,.165,.265],[.33,.155,.22],.0055,.003))),"#ffffff")].filter((_,i)=>i!==4)};
  S.ghost=()=>{
    const body=cut(.03,join(.06,egg(0,.33,0,.27,.27,.25),(x,y,z)=>{const a=atan2(x,z),r=.265+.03*sin(a*7)*clamp01((.3-y)*4)+.05*clamp01((.22-y)*3);
      return max(hypot(x,z)-r,abs(y-.16)-.19)*.7}),(x,y,z)=>y+.015+.0*x);
    return [P(join(.03,body,twin(rod([.24,.26,.1],[.33,.31,.17],.055,.035))),(x,y)=>mixed("#ffffff","#cfc4ea",(.28-y)*2.4),"paint",.7),
      P(twin(egg(.095,.37,.225,.04,.055,.03)),"#1c1730","gloss",.1),P(egg(0,.275,.258,.032,.04,.022),"#1c1730","gloss",.1),
      P(join(0,ball(.108,.392,.25,.013),ball(-.082,.392,.25,.013)),"#ffffff","gloss",0),P(twin(egg(.165,.30,.215,.034,.02,.02)),"#ffb2cd","paint",.1)]};
  S.slime=()=>{
    const drop=join(.10,egg(0,.17,0,.345,.33,.335),cord([[0,.42,0,.075],[.015,.53,0,.04],[.05,.59,0,.016]],.03));
    const c=cut(.01,drop,(x,y)=>y+.01);
    return [P(c,(x,y)=>mixed("#23b894","#8bf3d8",y*1.7),"gloss",.35),P(at(c,0,0,0,1.0),"#5de8c4","jelly",0),
      ...eyes(.115,.235,.312,.04),P(smile(.195,.337,.045,.0085,.028),"#0e3b30","gloss",.1),
      P(turn(egg(-.13,.40,.17,.055,.03,.02),20,0,25,-.13,.40,.17),"#ffffff","gloss",0),P(twin(egg(.2,.18,.275,.035,.02,.02)),"#ff9ab5","paint",.1)].filter((_,i)=>i!==1)};
  S.shroom=()=>{
    const cap=cut(.02,join(.02,egg(0,.355,0,.325,.27,.325),ring(0,.345,0,.285,.045)),egg(0,.26,0,.26,.075,.26),(x,y)=>y-.292);
    const spots=[[0,.60,.02,.085],[.2,.50,.13,.065],[-.21,.49,.14,.07],[.02,.42,.29,.055],[.25,.44,-.12,.06],[-.24,.45,-.13,.06],[0,.5,-.24,.065],[-.31,.35,.06,.045],[.29,.34,.14,.04]];
    const near=(x,y,z)=>min(...spots.map(([a,b,c,r])=>hypot(x-a,y-b-.025,z-c)-r));
    return [P(cap,(x,y,z,nx,ny)=>ny<-.35?"#f3dfc4":mixed(mixed("#d8241f","#9c1016",(.42-y)*3),"#fff7ea",soft(near(x,y,z))),"gloss",.7),
      P(join(.05,rod([0,-.02,0],[0,.26,0],.15,.115),ring(0,.0,0,.12,.05)),(x,y)=>mixed("#f7ead1","#d3b88e",(.12-y)*4),"paint",.8),
      P(shell(both(.01,(x,y,z)=>hypot(x,(y-.22)*1.6,z)-.17,(x,y)=>abs(y-.2)-.02),.008),"#f7ead1","paint",.9),
      ...eyes(.052,.165,.127,.022),P(smile(.128,.142,.022,.005,.012),"#5a2b22")]};
  S.rose=()=>{
    // capullo en espiral y tres coronas de pétalos abiertos
    const bud=(x,y,z)=>{const r=hypot(x,z),a=atan2(x,z),t=(r-.012-a*.0088)/.055,w=abs(t-floor(t+.5))*.055,top=.44-.9*r*r-.03*sin(a*3+r*30);
      return max(w-.0145,max(r-.17,y-top,.1-y))*.6};
    const crown=(n,R,w,l,y,o)=>at(spin(petal(R,w,.016,l),n,o),0,y,0);
    const red=(x,y,z)=>mixed("#c81f3f","#5e0618",clamp01(.75-hypot(x,z)*1.3-(y-.2)*.9)+fbm3(x*9,y*9,z*9)*.3);
    return [P(bud,red,"paint",1,7),P(crown(5,.30,.17,.24,.16,.3),red,"paint",1,7),P(crown(5,.345,.19,.15,.105,.93),red,"paint",1,7),P(crown(6,.375,.17,.05,.06,.1),red,"paint",1,7),
      P(at(spin(petal(.42,.10,.012,-.01),5,.5),0,.02,0),(x,y,z)=>mixed("#2f6b34","#17401d",.3+fbm3(x*12,y*9,z*12)),"paint",1)]};
  S.paw=()=>{
    const fur=join(.06,egg(0,.17,-.02,.30,.21,.29),twin(egg(.225,.20,.10,.10,.115,.115)),twin(egg(.085,.27,.18,.095,.105,.115)));
    const hair=bump(fur,.007,(x,y,z)=>noise3(x*36,y*14,z*36));
    const pad="#f08aa0";
    // almohadillas mirando hacia quien escribe
    return [P(cut(.02,hair,(x,y)=>y+.01),(x,y,z)=>mixed("#fff8ef","#e6cdb1",.25+(.12-y)*2+fbm3(x*8,y*8,z*8)*.6),"paint",.75),
      P(join(.05,egg(0,.135,.272,.10,.072,.05),twin(egg(.075,.10,.258,.06,.05,.05))),pad,"gloss",.35),
      P(join(0,twin(egg(.238,.225,.205,.047,.056,.034)),twin(egg(.088,.31,.283,.047,.057,.036))),pad,"gloss",.35)]};
  S.bat=()=>{
    const w=(x,y,z)=>{x=abs(x);const u=clamp01((x-.08)/.30),top=.36+.13*sin(u*PI*.9),low=.17+.07*abs(sin(u*PI*3))+.12*u,zz=-.05+.10*u;
      return max(abs(z-zz)-.016,x-.40+.25*max(0,.3-y),y-top,low-y)*.6};
    const body=join(.05,egg(0,.20,0,.155,.18,.14),egg(0,.36,.035,.165,.145,.14),twin(rod([.095,.45,.02],[.135,.61,.01],.065,.008)));
    return [P(bump(body,.005,(x,y,z)=>noise3(x*40,y*16,z*40)),(x,y,z)=>z>.09&&y<.27?"#6b5488":"#33254a","paint",.9),P(join(0,w,twin(join(0,...[[.38,.50],[.36,.32],[.26,.22]].map(([a,b])=>rod([.1,.36,-.02],[a,b,.04],.016,.009))))),(x,y)=>mixed("#2a1d3f","#5c3f86",(y-.2)*2),"paint",.9),
      P(twin(rod([.1,.47,.05],[.128,.56,.035],.034,.008)),"#d98ab0"),...eyes(.068,.375,.158,.035,"#30060f"),
      P(twin(rod([.032,.302,.172],[.032,.268,.178],.013,.002)),"#ffffff","gloss",0),P(egg(0,.335,.178,.016,.011,.012),"#d98ab0","gloss",.1)]};
  S.demon=()=>{
    const head=join(.05,egg(0,.27,0,.29,.25,.26),twin(rod([.28,.29,0],[.41,.37,-.03],.055,.012)),twin(egg(.12,.345,.2,.09,.04,.06)));
    const horn=twin(bump(cord([[.15,.44,.03,.07],[.23,.55,.05,.053],[.25,.66,.10,.03],[.225,.73,.15,.008]],.03),.006,(x,y)=>sin(y*95)));
    return [P(cut(.02,head,twin(egg(.115,.285,.24,.066,.05,.06))),(x,y,z)=>mixed("#c4162e","#5b0713",.2+(.2-y)*1.6+fbm3(x*8,y*8,z*8)*.5),"paint",1),
      P(horn,(x,y)=>mixed("#2a2022","#d9c5a4",(y-.45)*3.6),"paint",1),P(twin(ball(.115,.283,.218,.041)),"#ffb51e","gloss",0),P(twin(egg(.112,.283,.252,.009,.03,.012)),"#1a0505","gloss",0),
      P(both(.01,box(0,.145,.23,.12,.03,.05,.02),egg(0,.2,0,.26,.2,.27)),"#1c0508"),P(twin(join(0,rod([.085,.17,.255],[.085,.115,.27],.018,.003),rod([.03,.12,.262],[.03,.155,.268],.013,.003))),"#fff3da","gloss",.1),
      P(egg(0,.225,.262,.03,.02,.02),"#7d0c1c")]};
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
      P(twin(join(0,rod([.05,.32,-.045],[.3,.52,-.045],.007,.003),rod([.05,.3,-.045],[.33,.42,-.045],.007,.003),rod([.05,.27,-.045],[.26,.15,-.045],.007,.003))),"#e9c9ff","metal",0),
      P(join(.02,(x,y,z)=>(hypot(x,z)-.05-.13*clamp01((.27-y)*4)-.012*sin(atan2(x,z)*8)*clamp01((.24-y)*6))*.6+max(0,y-.32)+max(0,-y)),(x,y)=>mixed("#b06be6","#f3b3ea",(.2-y)*5),"paint",.8),
      P(join(.02,ball(0,.43,.0,.098),rod([0,.27,0],[0,.35,0],.045,.03),twin(rod([.045,.30,.01],[.13,.2,.1],.024,.018))),"#ffd9c0","paint",.5),
      P(join(.03,cut(.02,ball(0,.45,-.015,.115),box(0,.40,.11,.075,.07,.07,.03)),ball(0,.575,-.02,.05),twin(egg(.09,.40,-.02,.035,.085,.05))),(x,y,z)=>mixed("#ffd772","#c98a2b",.3+noise3(x*30,y*12,z*30)*.5),"paint",.8),
      ...eyes(.036,.425,.092,.0165),P(at(star5(.05,.022,.02),.135,.27,.13),"#ffd447","metal",0),P(rod([.13,.2,.1],[.135,.25,.128],.007,.007),"#d5a83c","metal",0)]};
  S.angel=()=>{
    const feather=(x,y,z)=>{x=abs(x);const d=join(.02,...[[.36,.56,.05],[.385,.44,.05],[.355,.33,.045],[.29,.24,.04],[.21,.18,.035]].map(([a,b,r],i)=>
      rod([.1,.36-.02*i,-.05],[a,b,-.02],.03,r*.72)))(x,y,z);return max(d,abs(z+.03)-.03)};
    return [P(bump(feather,.004,(x,y)=>sin((abs(x)*.5-y)*110)),(x,y)=>mixed("#ffffff","#c9d6ef",.4-(y-.15)*1.2),"paint",.9),
      P(tilt(at(heart(0,0,0,.23,.62),0,.27,.09),12,.27,.09),"#ff6d9a","gloss",.35),
      P(tilt(ring(0,.62,.02,.115,.018),-14,.62,.02),"#f0c044","metal",.2),P(rod([0,.05,0],[0,-.03,0],.07,.12),"#ffffff","paint",.6)]};

  /* ---------- dentro de resina transparente ---------- */
  S.heart=()=>[bed(),P(tilt(at(heart(0,0,0,.27,.66),0,.335,.02),38,.335,.02),(x,y,z)=>mixed("#f2305c","#a90c33",.4-(y-.3)*1.5),"gloss",.3),flake(26,5,.18,.5,.32,.0085,"#ffe2ea")];
  S.hearts=()=>[bed(),P(tilt(at(heart(0,0,0,.15,.66),-.145,.36,-.02),38,.36,-.02),"#ff5c9b","gloss",.3),P(tilt(at(heart(0,0,0,.175,.66),.13,.29,.10),38,.29,.1),"#a673ff","gloss",.3),
    P(tilt(at(heart(0,0,0,.10,.66),-.12,.235,.2),38,.235,.2),"#ffc4da","gloss",.3),flake(30,8,.18,.52,.33,.0085,"#ffd9f2")];
  S.moon=()=>[bed(.19,.045,4),P(tilt(cut(.02,egg(-.02,.36,0,.205,.205,.075),egg(.085,.405,.0,.17,.17,.16)),32,.36),(x,y,z)=>mixed("#ffe9a6","#d9ae52",.45+fbm3(x*11,y*11,z*11)*1.3),"paint",.6),
    P(tilt(join(0,at(star5(.055,.024,.02),.14,.42,.0),at(star5(.034,.015,.014),.21,.29,.03),at(star5(.03,.013,.012),.06,.33,.02)),32,.36),"#fff3c4","metal",0),flake(46,21,.2,.55,.34,.0065,"#ffffff","gloss")];
  S.star=()=>[bed(.17,.03),P(tilt(at(star5(.25,.115,.085),0,.33,0),36,.33),(x,y,z,nx,ny)=>nx>0?"#ffc21f":"#ffe07a","gloss",.2),flake(40,31,.18,.54,.34,.008,"#ffe9a8")];
  S.bolt=()=>{const pt=[[.07,.26],[-.13,-.04],[-.015,-.04],[-.075,-.27],[.135,.06],[.02,.06]];
    const poly=(x,y,z)=>{let d=1e9,s=1;for(let i=0,j=5;i<6;j=i++){const [ax,ay]=pt[i],[bx,by]=pt[j],ex=bx-ax,ey=by-ay,wx=x-ax,wy=y-ay,t=clamp01((wx*ex+wy*ey)/(ex*ex+ey*ey));
      d=min(d,hypot(wx-ex*t,wy-ey*t));const a=y>=ay,b=y<by,c=ex*wy>ey*wx;if(a&&b&&c||!a&&!b&&!c)s=-s}
      d*=s;return hypot(max(d,0),max(abs(z)-.032,0))+min(max(d,abs(z)-.032),0)-.014};
    return [bed(.17,.035,5),P(tilt(at(poly,0,.345,0),34,.345),(x,y)=>mixed("#ffd21c","#ff9d00",(.34-y)*3),"gloss",.25),flake(26,13,.18,.5,.33,.007,"#aee9ff","glow")]};
  S.cross=()=>{const arm=(x,y,z)=>{const a=abs(y+.04),b=abs(x);const v=max(b-.036-.03*clamp01((a-.13)*9),a-.235,abs(z)-.028),h=max(abs(y-.05)-.034-.03*clamp01((b-.09)*9),b-.155,abs(z)-.028);return min(v,h)*.75-.006};
    return [bed(.17,.03),P(tilt(at(arm,0,.35,0),34,.35),(x,y,z)=>mixed("#f2eef8","#a79ec0",.35+fbm3(x*16,y*16,z*16)*1.2),"metal",.9),P(tilt(ball(0,.40,.036,.034),34,.35),"#8a3cf0","gloss",0),
      P(tilt(at(turn(ring(0,0,0,.078,.012),90,0,0),0,.40,0),34,.35),"#c9a45a","metal",.6),flake(22,17,.18,.5,.33,.007,"#cdb8ff")]};
  S.sakura=()=>{const pet=(x,y,z)=>{const r=.235,t=clamp01(z/r),notch=hypot(x,z-r*1.07)-.036,W=.105*sqrt(max(0,sin(PI*min(1,.1+t*.86))));
      return max(max(hypot(x/max(W,.01),(z-r*.55)/(r*.52))*.075-.075,abs(y-.05*t*t-x*x*1.6)-.009)*.7,-notch)};
    const one=(s,dx,dy,dz,rx,rz)=>turn(at(spin(pet,5),dx,dy,dz,s),rx,0,rz,dx,dy,dz);
    const pink=(cx,cy,cz)=>(x,y,z)=>mixed("#f0709c","#ffe3ec",hypot(x-cx,y-cy,z-cz)*5.4);
    return [bed(.16,.03),P(one(1.06,0,.33,.02,34,0),pink(0,.33,.02),"paint",.5),P(one(.5,.23,.24,.21,30,-12),pink(.23,.24,.21),"paint",.4),P(one(.42,-.25,.26,.19,28,14),pink(-.25,.26,.19),"paint",.4),
      P(turn(at(spin(rod([0,.01,0],[0,.045,.055],.005,.0045),9),0,.335,.02),34,0,0,0,.33,.02),"#fff0b8"),P(turn(at(spin(ball(0,.05,.06,.0125),9),0,.335,.02),34,0,0,0,.33,.02),"#f5b62d","gloss",0),flake(20,41,.18,.5,.33,.007,"#ffd4e2")]};

  /* ---------- figuritas impresas en 3D ---------- */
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
