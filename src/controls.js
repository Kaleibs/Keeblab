// Pantallas, ruedas, rodillos y botones: qué lleva cada modelo y cómo se dibuja en 2D.
// La geometría 3D está en controls3d.js y usa los mismos datos. Fuentes y dudas en docs/controles.md.
//
// knob    t: dial (rueda vertical) · roller (rodillo ancho) · wheel (ruedecita tipo ratón) · lever (mando de tres posiciones)
//         r, h: radio y altura en unidades de tecla · grip: fine, flute, knurl, ripple, smooth · col: "case", "metal" o un color · mat: metal, plastic
//         face: spun (torneada), dish (cóncava), screen (pantalla redonda) · gap: separación vista entre la rueda y la carcasa
// screen  mount: flush (cristal a ras de la tapa), bezel (módulo con marco), key (módulo a la altura de las teclas)
//         px: tft u oled · r: radio de las esquinas · ar: proporción de la zona activa dentro del cristal · frame, bezel: color y grosor del marco
// plate con glow:1 es una barra de luz RGB. Las piezas auxiliares (plate, btn, matrix, leds, touch, blank, stick) se colocan en measuredLayout.
const KNOB_BASE={t:"dial",r:.46,h:.46,grip:"fine",col:"",mat:"metal",face:"spun",gap:0};
const SCREEN_BASE={mount:"flush",px:"tft",r:.09,ar:0,edge:.055,bezel:.075};
const K70=[...["profile","sun","lock"].map((icon,i)=>({t:"btn",icon,x:.35+i*.62,w:.46,h:.3})),...["stop","prev","play","next"].map((icon,i)=>({t:"btn",icon,x:-3.95+i*.6,w:.46,h:.3})),{t:"btn",icon:"mute",x:-1.38,w:.4,h:.3},{t:"roller",x:-.52,w:.86}];
const HUNTSMAN={knob:{r:.68,h:.5,grip:"knurl",col:"#3b3d43"}},MERCURY={knob:{t:"roller",w:1.05,col:"metal",grip:"flute"}},KEYCHRON={knob:{r:.44,grip:"ripple"}};
const CONTROLS=new Map([
  ["Corsair K70 RGB PRO",{strip:K70}],
  ["Corsair K70 MAX",{strip:K70.map(i=>i.t==="roller"?{...i,grip:"smooth"}:i)}],
  ["Corsair K100 RGB",{strip:[{t:"btn",icon:"profile",x:.4,w:.4,h:.3},{t:"ring",x:1.15,r:.4,h:.16,grip:"knurl",col:"#8f939b",face:"dish"},{t:"btn",icon:"lock",x:1.9,w:.4,h:.3},...K70.slice(3)]}],
  ["Razer BlackWidow V3",{strip:[{t:"btn",icon:"play",x:-1.5,w:.4,h:.4,round:1},{t:"roller",x:-.55,w:.86,col:"#3b3d43"}]}],
  ["Logitech G PRO X TKL",{strip:[...["game","bolt","bt"].map((icon,i)=>({t:"btn",icon,x:1.75+i*.62,w:.36,h:.36,round:1})),...["prev","play","next","mute"].map((icon,i)=>({t:"btn",icon,x:-3.4+i*.6,w:.36,h:.36,round:1})),{t:"roller",x:-.55,w:.86,col:"#2c2d31",mat:"plastic",grip:"flute"}]}],
  ["Logitech G PRO X 60",{side:{roller:.3,slide:.28}}],
  ["Razer BlackWidow V4 75%",{knob:{col:"#5a5c62",grip:"knurl"}}],
  ["Razer Huntsman V3 Pro TKL",HUNTSMAN],["Razer Huntsman V3 Pro Low-profile TKL 8KHz",HUNTSMAN],
  ["GravaStar Mercury K1",MERCURY],["GravaStar Mercury K1 Pro",MERCURY],
  ["Logitech PRO X2 RAPID",{knob:{t:"roller",w:.62,d:.62,col:"#5b6070",grip:"flute"},screen:{px:"oled",r:.06}}],
  ["Wuque Studio Zoom75 TIGA",{knob:{t:"roller",w:.9,d:.62,col:"#2a2b2f",grip:"ripple"},screen:{r:.07}}],
  ["Wuque Studio Zoom98",{screen:{r:.07}}],["Wuque Studio Zoom65 V3",{screen:{r:.1}}],
  ["Wuque Studio Zoom TKL Dyna",{knob:{r:.45,grip:"ripple",face:"dish"}}],
  ["Weikav Nut75",{knob:{t:"wheel",w:.36,d:.66,col:"case",grip:"fine"}}],
  ["Gamakay LK75",{knob:{face:"screen",r:.92,h:.3,col:"#2a2c31"}}],
  ["Zuoya GMK87",{knob:{col:"#2b2d32"}}],
  ["Epomaker TH80 Pro",{knob:{col:"#a8324a"}}],
  ["Corsair K65 PLUS",{knob:{col:"#7d8189",grip:"knurl"}}],
  ["MonsGeek M1W V3",{knob:{gap:.06}}],
  ["ASUS ROG Azoth",{knob:{t:"lever",col:"#8b8f97"},screen:{px:"oled",r:.05}}],
  ["SteelSeries Apex Pro TKL",{knob:{t:"roller",w:.62,d:.4,col:"metal"},screen:{px:"oled",r:.05}}],
  ["MelGeek Viva63 HE",{knob:{r:.58,h:.5,col:"#34363c",grip:"knurl"},screen:{px:"oled",r:.08}}],
  ["IQUNIX EZ80",{screen:{r:.12}}],
  ...["Q1 Pro","Q1 HE","Q2","V1 (con rueda)","Q1 Max (Barebone)","Q2 Pro (Barebone)","V1 Max (Barebone)","Q3 Pro (Barebone)","Q5 Max (Barebone, knob)","Q6 Max (Barebone, knob)","Q65 Max","Q3 HE"].map(m=>["Keychron "+m,KEYCHRON]),
  ["Lemokey P1 Pro",KEYCHRON],["Lemokey L3",KEYCHRON],
  ["NuPhy Air75 V3",{knob:{r:.42,h:.3,col:"#e5532d",grip:"knurl"}}],
  ["NuPhy Kick75",{knob:{r:.42,h:.4,col:"#d8352c",mat:"plastic",grip:"flute"}}],
  ["Lofree Block 98",{knob:{r:.5,h:.42,col:"#e2801f",mat:"plastic",grip:"flute"}}],
  ["Luminkey Luminkey75 V2",{knob:{t:"roller",w:.74,d:.48,col:"#3a393b",grip:"flute"}}],
  ["Epomaker RT82",{screen:{mount:"bezel",r:.1}}],["Royal Kludge M75",{screen:{px:"oled",r:.07}}],["Royal Kludge S98",{screen:{r:.08}}],["Womier SK80",{screen:{r:.08}}],
  ["KBDfans Athena75",{screen:{mount:"bezel",frame:"#c9a35a",r:.08}}],["Meletrix Zoom75",{screen:{r:.07}}],
  ["CannonKeys Satisfaction75 R2",{knob:{r:.42,h:.5,col:"#c9a35a",grip:"smooth"},screen:{px:"oled",r:.05}}]
]);
function controlsOf(s=st){
  const own=CONTROLS.get(s.caseModel);
  if(!own)return {};
  const original=s.kit?kitByName(s.caseModel):PRESETS.find(([b,m])=>b+" "+m===s.caseModel)?.[2];
  return original&&original.size===s.size?own:{}
}
function knobStyle(k,s=st){return {...KNOB_BASE,...controlsOf(s).knob,...k.style}}
function screenStyle(k,s=st){return {...SCREEN_BASE,...controlsOf(s).screen,...k.style}}
// En las carcasas metálicas la rueda sale del mismo anodizado. En las de plástico es una pieza metálica aparte.
function controlColor(col,s=st){
  const dark=lum(s.caseColor)<.25;
  if(/^#/.test(col))return col;
  if(col==="trim")return luminkeyTrim(0,s);
  if(col==="metal")return "#c3c6cc";
  if(col==="case"||["alu","ecoat","brass"].includes(s.material))return dark?mixHex(s.caseColor,"#8d929b",.34):mixHex(s.caseColor,"#ffffff",.08);
  return dark?"#5b5e65":"#c9ccd2"
}
/* Franja superior de los teclados de gaming. x en unidades: positiva desde la izquierda del bloque de teclas, negativa desde la derecha. */
const strip=(names,x,step,o={})=>names.map((icon,i)=>({t:"btn",icon,x:x+i*step,w:.46,h:.3,...o}));
const STRIP_BASE=[...strip(["stop","prev","play","next"],-3.45,.6),{t:"roller",x:-.55,w:.78}];
function stripItems(W,s=st){return (controlsOf(s).strip||STRIP_BASE).map(i=>({...i,x:i.x<0?W+i.x:i.x}))}
/* La tapa de la carcasa rodea cada control y llega hasta las teclas vecinas. Los controles contiguos comparten pieza.
   Devuelve rectángulos en unidades de tecla; out marca los lados que se funden con el marco. */
function controlTiles(keys,W,H){
  const rects=[];
  for(const k of keys)if(!k.dev)rects.push(...(k.iso?[[k.x,k.y,1.5,1],[k.x+.25,k.y+1,1.25,1]]:[[k.x,k.y,k.w,k.h]]));
  const e=.03,hits=b=>rects.some(([x,y,w,h])=>x<b.x1-e&&x+w>b.x0+e&&y<b.y1-e&&y+h>b.y0+e);
  const tiles=keys.filter(k=>k.dev&&!k.margin&&k.id!=="stick").map(k=>({x0:k.x,x1:k.x+k.w,y0:k.y,y1:k.y+k.h,items:[k]}));
  for(let i=0;i<tiles.length;i++)for(let j=i+1;j<tiles.length;j++){
    const a=tiles[i],b=tiles[j],u={x0:Math.min(a.x0,b.x0),x1:Math.max(a.x1,b.x1),y0:Math.min(a.y0,b.y0),y1:Math.max(a.y1,b.y1)};
    if(hits(u))continue;
    tiles[i]={...u,items:[...a.items,...b.items]};tiles.splice(j,1);i=-1;break
  }
  const taken=tiles.map(t=>t.items.some(k=>k.id!=="blank")?[t.x0,t.y0,t.x1-t.x0,t.y1-t.y0]:null); // una tapa no invade el control de al lado
  tiles.forEach((t,n)=>{
    const near=rects.concat(taken.filter((r,i)=>r&&i!==n)),row=near.filter(([,y,,h])=>y<t.y1-e&&y+h>t.y0+e);
    const L=Math.max(-1,...row.filter(r=>r[0]+r[2]<=t.x0+e).map(r=>r[0]+r[2])),R=Math.min(99,...row.filter(r=>r[0]>=t.x1-e).map(r=>r[0]));
    t.x0=L<0?0:L;t.x1=R>98?W:R;
    const col=near.filter(([x,,w])=>x<t.x1-e&&x+w>t.x0+e);
    const T=Math.max(-1,...col.filter(r=>r[1]+r[3]<=t.y0+e).map(r=>r[1]+r[3])),B=Math.min(99,...col.filter(r=>r[1]>=t.y1-e).map(r=>r[1]));
    t.y0=T<0?0:T;t.y1=B>98?H:B;
    t.out={L:L<0,R:R>98,T:T<0,B:B>98}
  });
  // Las tapas contiguas forman una sola superficie: sin junta entre ellas.
  for(const t of tiles){
    const near=(a,b,lo,hi)=>tiles.some(q=>q!==t&&Math.abs(q[a]-t[b])<e&&Math.min(q[hi],t[hi])-Math.max(q[lo],t[lo])>.05);
    t.join={L:near("x1","x0","y0","y1"),R:near("x0","x1","y0","y1"),T:near("y1","y0","x0","x1"),B:near("y0","y1","x0","x1")}
  }
  return tiles
}

/* ---------- contenido de la pantalla ---------- */
// cv.panel describe el cristal: zona activa en píxeles y tipo de panel. El borde negro forma parte del mismo cristal.
function screenCanvas(w,h,style,px){
  const cv=document.createElement("canvas");cv.width=Math.max(8,Math.round(w*px));cv.height=Math.max(8,Math.round(h*px));
  const e=Math.min(style.edge*px,cv.height*.16);
  let aw=cv.width-2*e,ah=cv.height-2*e;
  if(style.ar){if(aw/ah>style.ar)aw=ah*style.ar;else ah=aw/style.ar}
  cv.panel={x:(cv.width-aw)/2,y:(cv.height-ah)/2,w:aw,h:ah,oled:style.px==="oled",r:style.round?Math.min(aw,ah)/2:Math.min(aw,ah)*.07};
  return cv
}
function panelPath(c,x,y,w,h,r){
  c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()
}
function drawScreen(cv){
  const c=cv.getContext("2d"),p=cv.panel||{x:0,y:0,w:cv.width,h:cv.height,r:0};
  c.save();c.setTransform(1,0,0,1,0,0);
  c.fillStyle="#050506";c.fillRect(0,0,cv.width,cv.height);
  if(st.screen==="off"){c.restore();return}
  panelPath(c,p.x,p.y,p.w,p.h,p.r);c.clip();c.translate(p.x,p.y);
  drawPanel(c,p.w,p.h,p.oled);c.restore()
}
function drawPanel(c,w,h,oled){
  const A=st.theme.accent,s=Math.min(w,h),ar=w/h,main=oled?"#eef3f6":"#ffffff",soft=oled?"#9aa3a9":lum(A)>.6?A:shade(A,.45);
  const im=st.screen==="img"?screenImgEl():null;
  if(im){
    const m=Math.max(w/im.width,h/im.height);if(oled)c.filter="grayscale(1)";
    c.drawImage(im,(w-im.width*m)/2,(h-im.height*m)/2,im.width*m,im.height*m);c.filter="none";return
  }
  c.fillStyle=oled?"#020203":"#08090d";c.fillRect(0,0,w,h);
  if(!oled){
    const g=c.createRadialGradient(w*.15,h*1.1,0,w*.15,h*1.1,Math.max(w,h));
    g.addColorStop(0,mixHex(A,"#101018",.35));g.addColorStop(.75,"#0b0c12");c.fillStyle=g;c.fillRect(0,0,w,h)
  }
  const text=(t,x,y,size,weight,color,align,max)=>{
    c.textAlign=align;c.textBaseline="middle";c.fillStyle=color;c.font=weight+" "+size+"px "+FONT;
    const m=c.measureText(t).width;if(max&&m>max)c.font=weight+" "+size*max/m+"px "+FONT;
    c.fillText(t,x,y)
  };
  const battery=(x,y,b)=>{ // x, y: esquina superior izquierda
    const a=b*.5;c.strokeStyle=soft;c.lineWidth=Math.max(1,b*.055);panelPath(c,x,y,b,a,a*.25);c.stroke();
    c.fillStyle=soft;c.fillRect(x+b*1.05,y+a*.3,b*.08,a*.4);c.fillStyle=oled?main:"#74e39a";c.fillRect(x+b*.1,y+a*.2,b*.62,a*.6)
  };
  if(st.screen!=="clock"){
    text(st.screen==="img"?"Sube una imagen":st.name||"KeebLab",w/2,h/2,s*(ar>1.4?.42:.24),650,main,"center",w*.84);return
  }
  const d=new Date(),hh=String(d.getHours()).padStart(2,"0"),mm=String(d.getMinutes()).padStart(2,"0"),time=hh+":"+mm;
  const day=d.toLocaleDateString(I18N.loc,{weekday:"short",day:"numeric",month:"short"});
  if(ar>3.1){
    text(time,w*.045,h*.53,h*.62,650,main,"left",w*.36);text(day,w*.44,h*.53,h*.3,500,soft,"left",Math.max(h*.6,w*.5-h*.72));battery(w*.96-h*.62,h*.36,h*.54)
  }else if(ar>1.45){
    text(time,w*.07,h*.43,h*.56,650,main,"left",w*.62);text(day,w*.07,h*.81,h*.17,500,soft,"left",w*.6);
    battery(w*.93-h*.31,h*.17,h*.28);text("80%",w*.93,h*.81,h*.15,500,soft,"right")
  }else if(ar<.8){
    battery(w/2-s*.15,h*.08,s*.28);text(hh,w/2,h*.36,s*.56,650,main,"center",w*.8);text(mm,w/2,h*.64,s*.56,650,soft,"center",w*.8);
    text(day,w/2,h*.89,s*.17,500,main,"center",w*.84)
  }else{
    text(day,w/2,h*.2,s*.13,500,soft,"center",w*.76);text(time,w/2,h*.5,s*.36,650,main,"center",w*.84);battery(w/2-s*.13,h*.74,s*.23)
  }
}
function screenDataURL(w,h,style=SCREEN_BASE){const cv=screenCanvas(w,h,style,110);drawScreen(cv);return cv.toDataURL("image/png")}

/* ---------- símbolos de los botones: trazos en una caja de -1 a 1 ---------- */
const CONTROL_ICONS={
  play:"M-.55 -.62V.62L.05 0Z M.2 -.6H.4V.6H.2Z M.6 -.6H.8V.6H.6Z",next:"M-.7 -.6V.6L.0 0Z M0 -.6V.6L.62 0Z M.64 -.6H.82V.6H.64Z",
  prev:"M.7 -.6V.6L0 0Z M0 -.6V.6L-.62 0Z M-.64 -.6H-.82V.6H-.64Z",stop:"M-.55 -.55H.55V.55H-.55Z",
  mute:"M-.8 -.25H-.45L0 -.65V.65L-.45 .25H-.8Z M.25 -.42L.37 -.54L.9 .42L.78 .54Z M.78 -.54L.9 -.42L.37 .54L.25 .42Z",
  sun:"M-.32 -.32H.32V.32H-.32Z M-.09 -.85H.09V-.5H-.09Z M-.09 .5H.09V.85H-.09Z M-.85 -.09H-.5V.09H-.85Z M.5 -.09H.85V.09H.5Z",
  lock:"M-.55 -.1H.55V.75H-.55Z M-.4 -.1V-.45L-.2 -.75H.2L.4 -.45V-.1H.22V-.4L.1 -.55H-.1L-.22 -.4V-.1Z",
  profile:"M-.7 -.55H.7V-.3H-.7Z M-.7 -.12H.7V.13H-.7Z M-.7 .31H.7V.56H-.7Z",
  dot:"M-.3 0L-.21 -.21L0 -.3L.21 -.21L.3 0L.21 .21L0 .3L-.21 .21Z",
  game:"M-.8 -.4H.8V.4H-.8Z",bolt:"M.15 -.85L-.5 .1H-.05L-.2 .85L.5 -.15H.05Z",
  bt:"M-.08 -.85L.45 -.4L.1 0L.45 .4L-.08 .85V.2L-.4 .5L-.52 .36L-.1 0L-.52 -.36L-.4 -.5L-.08 -.2Z"
};

/* ---------- 2D ---------- */
function controlDefs(defs,ch){
  const gloss=lg(defs,"tileGloss",[[0,"#ffffff",.25],[.1,"#ffffff",.06],[.8,"#000000",0],[1,"#000000",.28]]); // el mismo brillo del marco, para que la pieza no se note
  for(const [k,v] of Object.entries({gradientUnits:"userSpaceOnUse",x1:0,y1:0,x2:0,y2:ch}))gloss.setAttribute(k,v);
  const spin=el("linearGradient",{id:"spun",x1:.08,y1:0,x2:.92,y2:1},defs); // reflejos en aspa del torneado
  for(const [o,c,a] of [[0,"#fff",.34],[.22,"#000",.16],[.42,"#fff",.3],[.55,"#fff",.12],[.72,"#000",.24],[1,"#fff",.18]])el("stop",{offset:o,"stop-color":c,"stop-opacity":a},spin);
  lg(defs,"drum",[[0,"#000000",.72],[.2,"#000000",.2],[.4,"#ffffff",.42],[.56,"#ffffff",.05],[.82,"#000000",.4],[1,"#000000",.8]]);
  const gl=el("linearGradient",{id:"glass",x1:0,y1:0,x2:1,y2:1},defs);
  for(const [o,a] of [[0,.2],[.34,.05],[.345,0],[1,0]])el("stop",{offset:o,"stop-color":"#fff","stop-opacity":a},gl)
}
function drawControlTiles(p,keys,W,H,pad,padT,U){
  const M=MATERIALS[st.material],cc=st.caseColor,o=8.4,edges=el("g",{},p),lids=el("g",{},p); // las piezas contiguas tapan el canto de la vecina
  for(const t of controlTiles(keys,W,H)){
    const g=.03*U,x0=pad+t.x0*U-(t.out.L?o:-g),x1=pad+t.x1*U+(t.out.R?o:-g),y0=padT+t.y0*U-(t.out.T?o:-g),y1=padT+t.y1*U+(t.out.B?o:-g);
    const flat=Object.fromEntries([..."LRTB"].map(s=>[s,t.out[s]||t.join[s]]));
    const r=(a,b)=>a||b?0:4,TL=r(flat.T,flat.L),TR=r(flat.T,flat.R),BR=r(flat.B,flat.R),BL=r(flat.B,flat.L);
    const d=`M${x0+TL} ${y0}H${x1-TR}q${TR} 0 ${TR} ${TR}V${y1-BR}q0 ${BR} ${-BR} ${BR}H${x0+BL}q${-BL} 0 ${-BL} ${-BL}V${y0+TL}q0 ${-TL} ${TL} ${-TL}Z`;
    el("path",{d,fill:cc,"fill-opacity":M.translucent?.72:1},lids);
    if(M.wood)el("path",{d,fill:"url(#wood)"},lids);
    el("path",{d,fill:"url(#tileGloss)",opacity:Math.min(1,M.gloss)},lids);
    // canto visible solo donde la tapa se asoma al hueco de las teclas
    let edge="";
    if(!flat.L)edge+=`M${x0} ${y0+(flat.T?0:4)}V${y1-(flat.B?0:4)}`;if(!flat.R)edge+=`M${x1} ${y0+(flat.T?0:4)}V${y1-(flat.B?0:4)}`;
    if(!flat.B)edge+=`M${x0+(flat.L?0:4)} ${y1}H${x1-(flat.R?0:4)}`;if(!flat.T)edge+=`M${x0+(flat.L?0:4)} ${y0}H${x1-(flat.R?0:4)}`;
    el("path",{d:edge,fill:"none",stroke:shade(cc,-.5),"stroke-width":3,"stroke-linecap":"round",opacity:.75},edges)
  }
}
function drawIcon(p,name,cx,cy,size,color){
  if(name==="ring")el("circle",{cx,cy,r:size*.9,fill:"none",stroke:color,"stroke-width":size*.32},p);
  else if(CONTROL_ICONS[name])el("path",{d:CONTROL_ICONS[name],transform:`translate(${cx} ${cy}) scale(${size})`,fill:color},p)
}
const buttonColor=k=>k.col==="case"?plateColor(k):k.col||(lum(st.caseColor)>.55?"#33353a":"#1b1c20");
function drawButton(p,cx,cy,w,h,k){
  const col=buttonColor(k),r=k.round?Math.min(w,h)/2:Math.min(w,h)*.24;
  el("rect",{x:cx-w/2-1.6,y:cy-h/2-1.2,width:w+3.2,height:h+3.2,rx:r+1.4,fill:"#000",opacity:.5},p);
  el("rect",{x:cx-w/2,y:cy-h/2,width:w,height:h,rx:r,fill:col,stroke:shade(col,.28),"stroke-width":.8},p);
  el("rect",{x:cx-w/2,y:cy-h/2,width:w,height:h,rx:r,fill:"url(#capGloss)"},p);
  drawIcon(p,k.icon,cx,cy,Math.min(w,h)*.27,lum(col)>.5?"#26282d":"#c9ccd2")
}
function drawRoller(p,cx,cy,w,h,col,grip){
  el("rect",{x:cx-w/2-2.6,y:cy-h/2-2.4,width:w+5.2,height:h+4.8,rx:4,fill:"#060607"},p);
  el("rect",{x:cx-w/2,y:cy-h/2,width:w,height:h,rx:1.6,fill:col},p);
  if(grip!=="smooth")for(let x=cx-w/2+2.4;x<cx+w/2-1.6;x+=2.6)el("line",{x1:x,y1:cy-h/2+.8,x2:x,y2:cy+h/2-.8,stroke:shade(col,-.55),"stroke-width":1.05,opacity:.75},p);
  el("rect",{x:cx-w/2,y:cy-h/2,width:w,height:h,rx:1.6,fill:"url(#drum)"},p)
}
function drawDial(p,cx,cy,U,s){
  const r=U*s.r,mc=controlColor(s.col),teeth={fine:92,knurl:70,flute:36,ripple:14}[s.grip]||0;
  el("circle",{cx,cy,r:r+U*(.045+s.gap*.5),fill:"#0a0a0c"},p);                              // asiento avellanado
  el("circle",{cx:cx+1.5,cy:cy+4,r:r+1,fill:"#000",opacity:.32},p);
  el("circle",{cx,cy,r,fill:shade(mc,-.34)},p);
  if(teeth){const n=2*Math.PI*(r-.9)/teeth;el("circle",{cx,cy,r:r-.9,fill:"none",stroke:shade(mc,.18),"stroke-width":1.8,"stroke-dasharray":`${n*.5} ${n*.5}`},p)}
  el("circle",{cx,cy,r:r*.915,fill:shade(mc,.32)},p);                                            // chaflán pulido
  if(s.face==="screen"){
    el("circle",{cx,cy,r:r*.86,fill:"#050506"},p);
    const q=r*.8,cv=screenCanvas(1,1,{...SCREEN_BASE,edge:.02,round:1},120);drawScreen(cv);
    const id="dial"+Math.round(cx)+"-"+Math.round(cy);el("circle",{cx,cy,r:q},el("clipPath",{id},p));
    el("image",{x:cx-q,y:cy-q,width:2*q,height:2*q,href:cv.toDataURL("image/png"),"clip-path":`url(#${id})`},p);
    el("circle",{cx,cy,r:r*.86,fill:"url(#glass)"},p);return
  }
  el("circle",{cx,cy,r:r*.86,fill:mc},p);
  if(s.mat==="metal")el("circle",{cx,cy,r:r*.86,fill:"url(#spun)"},p);
  if(s.face==="dish"){el("circle",{cx,cy:cy-.8,r:r*.66,fill:"#000",opacity:.13},p);el("circle",{cx,cy:cy+.8,r:r*.66,fill:"none",stroke:"#fff","stroke-width":.8,opacity:.3},p)}
}
function drawDevice(p,k,x,y,U){
  const w=k.w*U,h=k.h*U,cy=y+h/2;let cx=x+w/2;
  if(k.id==="btn"){drawButton(p,cx,cy,w*.8,h*.8,k);return}
  if(k.id==="blank")return;
  if(k.id==="stick"){ // palanca de puntero: asoma entre los capuchones
    el("circle",{cx,cy:cy+1.5,r:w/2+1.6,fill:"#000",opacity:.45},p);el("circle",{cx,cy,r:w/2,fill:"#17181b",stroke:"#4a4d54","stroke-width":1},p);
    el("circle",{cx,cy,r:w*.24,fill:"none",stroke:"#6b6f78","stroke-width":.9,opacity:.7},p);return
  }
  if(k.id==="matrix"){
    el("rect",{x:x+w*.04,y:y+h*.04,width:w*.92,height:h*.92,rx:4,fill:"#08090b",stroke:shade(st.caseColor,-.4),"stroke-width":1},p);
    dotMatrix(k,(u,v,on)=>el("circle",{cx:x+w*(.12+.76*u),cy:y+h*(.12+.76*v),r:1.15,fill:on&&st.screen!=="off"?k.col||"#f4f6ff":"#25272c"},p));return
  }
  if(k.id==="plate"&&k.glow){glowBar(p,x,y,w,h);return}
  if(k.id==="plate"){
    const c=plateColor(k);el("rect",{x:x+1.4,y:y+1.4,width:w-2.8,height:h-2.8,rx:5,fill:c||"#08080a",stroke:c?shade(c,.3):shade(st.caseColor,-.55),"stroke-width":1.2},p);
    if(!c)el("rect",{x:x+1.4,y:y+1.4,width:w-2.8,height:h-2.8,rx:5,fill:"url(#glass)",opacity:.7},p);return
  }
  if(k.id==="leds"){
    for(const [u,v,a,b] of ledBars(k))el("rect",{x:x+(u-a/2)*U,y:y+(v-b/2)*U,width:a*U,height:b*U,rx:Math.min(a,b)*U/2,fill:LED_COLOR},p);return
  }
  if(k.id==="touch"){
    el("rect",{x:x+1,y:y+1,width:w-2,height:h-2,rx:4,fill:"#0c0d0f",stroke:"#3a3c42","stroke-width":1},p);
    for(let u=.07;u<k.w-.04;u+=.085)for(let v=.08;v<k.h-.03;v+=.085)el("circle",{cx:x+u*U,cy:y+v*U,r:.9,fill:"#2c2e34"},p);return
  }
  if(k.id==="screen"){
    const s=screenStyle(k);
    if(k.on){screenGlass(p,x,y,w,h,s.r*U,s,U);return}
    const m=s.mount==="bezel"?.05:.035,bx=x+m*U,by=y+m*U,bw=w-2*m*U,bh=h-2*m*U,r=s.r*U;
    if(s.mount==="bezel"){
      const mc=s.frame?controlColor(s.frame):mixHex(st.caseColor,"#ffffff",lum(st.caseColor)<.25?.2:.1);
      el("rect",{x:bx-1.2,y:by-1,width:bw+2.4,height:bh+3,rx:r+1,fill:"#000",opacity:.4},p);
      el("rect",{x:bx,y:by,width:bw,height:bh,rx:r,fill:mc,stroke:shade(mc,.35),"stroke-width":.9},p);
      const e=s.bezel*U;screenGlass(p,bx+e,by+e,bw-2*e,bh-2*e,Math.max(2,r-e*.7),s,U)
    }else{
      el("rect",{x:bx-1.1,y:by-1.1,width:bw+2.2,height:bh+2.2,rx:r+1,fill:shade(st.caseColor,-.55)},p);                 // junta entre el cristal y la tapa
      el("path",{d:`M${bx+r} ${by+bh+1.5}H${bx+bw-r}`,stroke:"#fff","stroke-width":.9,opacity:.22},p);
      screenGlass(p,bx,by,bw,bh,r,s,U)
    }
    return
  }
  const s=knobStyle(k),mc=controlColor(s.col);if(k.dx)cx+=k.dx*U;
  if(k.margin){drawRoller(p,cx,cy-h/2-.24*U,w*.76,.36*U,mc,s.grip);return}
  if(s.t==="roller")drawRoller(p,cx,cy,(s.w||Math.min(k.w*.8,1.3))*U,(s.d||.5)*U,mc,s.grip);
  else if(s.t==="wheel")drawRoller(p,cx,cy,(s.w||.42)*U,(s.d||.62)*U,mc,s.grip);
  else if(s.t==="lever"){
    el("rect",{x:cx-.2*U,y:cy-.36*U,width:.4*U,height:.72*U,rx:.2*U,fill:"#08080a"},p);
    el("rect",{x:cx-.15*U,y:cy-.2*U,width:.3*U,height:.4*U,rx:5,fill:mc,stroke:shade(mc,.3),"stroke-width":.8},p);
    for(let i=-2;i<3;i++)el("line",{x1:cx-.11*U,x2:cx+.11*U,y1:cy+i*3.4,y2:cy+i*3.4,stroke:shade(mc,-.5),"stroke-width":1.2},p)
  }else drawDial(p,cx,cy,U,s)
}
function screenGlass(p,x,y,w,h,r,s,U){
  const id="scr"+Math.round(x)+"-"+Math.round(y),cp=el("clipPath",{id},p);el("rect",{x,y,width:w,height:h,rx:r},cp);
  el("rect",{x,y,width:w,height:h,rx:r,fill:"#050506"},p);
  const im=el("image",{x,y,width:w,height:h,preserveAspectRatio:"none","clip-path":`url(#${id})`},p);im.setAttribute("href",screenDataURL(w/U,h/U,s));
  el("rect",{x,y,width:w,height:h,rx:r,fill:"url(#glass)",stroke:"#fff","stroke-opacity":.09,"stroke-width":.8},p)
}
// Placa común de varios controles: cristal negro (sin color), del tono de la carcasa o de un metal concreto.
function plateColor(k){return !k.col?"":k.col==="case"?mixHex(st.caseColor,lum(st.caseColor)<.25?"#ffffff":"#000000",.09):k.col==="trim"?luminkeyTrim():k.col}
const LED_COLOR="#cfe8ff";
// Testigos: n puntos o rayas repartidos a lo largo del lado mayor; con n=1, una sola barra.
function ledBars(k){
  const tall=k.h>k.w,L=Math.max(k.w,k.h),mid=Math.min(k.w,k.h)/2,len=k.n===1?L*.6:Math.min(.16,L/k.n*.55),t=k.n===1?.09:.06;
  return Array.from({length:k.n},(_,i)=>{const q=L*(i+.5)/k.n;return tall?[mid,q,t,len]:[q,mid,len,t]})
}
// Barra de luz RGB de la carcasa: dev("plate",…,{glow:1}). Sigue el modo y el color de la iluminación.
const GLOW=["#ff3d3d","#ffb02e","#52e04a","#2fd6e8","#5b6cff","#d24bff"];
function glowBar(p,x,y,w,h){
  const id="glow"+(++CLIPN),solid=st.rgbMode==="solid",r=Math.min(h/2,3);
  el("rect",{x:x+1,y:y+1,width:w-2,height:h-2,rx:r,fill:"#0b0b0d"},p);
  const g=el("linearGradient",{id,x1:0,y1:0,x2:1,y2:0},p);
  GLOW.forEach((c,i)=>el("stop",{offset:i/5,"stop-color":solid?st.rgbColor:c},g));
  el("rect",{x:x+2,y:y+1.6,width:w-4,height:Math.max(1.5,h-3.2),rx:r,fill:`url(#${id})`,opacity:st.rgb?.95:.16},p)
}
// Panel auxiliar de puntos: un corazón de ejemplo centrado en la rejilla.
const DOT_ART=["0110110","1111111","1111111","0111110","0011100","0001000"];
function dotMatrix(k,plot){
  const cols=Math.max(9,Math.round(k.w*13)|1),rows=Math.max(8,Math.round(k.h*13)&~1),x0=(cols-7)/2,y0=(rows-6)/2;
  for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)plot(i/(cols-1),j/(rows-1),DOT_ART[j-y0]?.[i-x0]==="1")
}
function drawStrip(p,W,pad,padT,U){
  const cy=padT*.47,h=Math.min(.42,padT/U-.24);
  for(const i of stripItems(W)){
    const cx=pad+i.x*U;
    if(i.t==="btn")drawButton(p,cx,cy,i.w*U,Math.min(i.h,h)*U,i);
    else if(i.t==="ring")drawDial(p,cx,cy,U,{...KNOB_BASE,...i,r:Math.min(i.r,padT/U*.44)});
    else drawRoller(p,cx,cy,i.w*U,h*U,controlColor(i.col||"metal"),i.grip||"fine")
  }
}
// Rodillo y pulsador empotrados en los cantos (G PRO X 60).
function drawSideControls(p,cw,ch,U){
  const s=controlsOf().side;if(!s)return;
  if(s.roller!=null){const y=ch*s.roller;el("rect",{x:-3.4,y:y-.36*U,width:5,height:.72*U,rx:2.2,fill:"#26272b",stroke:"#000","stroke-width":.8},p);
    for(let i=1;i<9;i++)el("line",{x1:-3,x2:1,y1:y-.36*U+i*.08*U,y2:y-.36*U+i*.08*U,stroke:"#6d7078","stroke-width":1},p)}
  if(s.slide!=null)el("rect",{x:cw-1.4,y:ch*s.slide-.2*U,width:3.2,height:.4*U,rx:1.5,fill:"#26272b",stroke:"#000","stroke-width":.8},p)
}
