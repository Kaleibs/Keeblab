// Teclados de marcas conocidas (Newskill, Mars Gaming, Krom, Logitech, Corsair, Ducky, HyperX, SteelSeries, Razer, ASUS ROG).
// Fuentes, precios y dudas: docs/marcas-conocidas.md. La distribución está medida sobre las fotos de cada ficha.

/* ---------- distribuciones ---------- */
// Teclado completo. x: columna donde empieza el bloque principal · macros: teclas a la izquierda (5 o 6) · extras: cuatro teclas sobre el numérico.
function fullSize(t,{x=0,y=1.25,macros=0,extras=0,devs=[]}={}){
  t.wide(x);R(t.k,0,x+15.25,[["prtsc"],["scrlk"],["pause"]]);t.tklBlock(y,x);pad4(t.k,x+18.5,y);
  for(let i=1;i<=macros;i++)R(t.k,macros===6?(i===1?0:y+i-2):y+i-1,0,[["macro"+i]]);
  if(extras)R(t.k,0,x+18.5,[["extra1"],["extra2"],["extra3"],["extra4"]]);
  t.k.push(...devs.map(d=>({...d,x:d.x+x})));return t.done(x+22.5,y+5)
}
// Tecla Fn en la fila inferior: ocupa el sitio del Win derecho, o del menú en las marcas que lo conservan.
const withFn=(make,slot="rwin")=>t=>{const out=make(t),k=out.keys.find(q=>q.id===slot);if(k&&!out.keys.some(q=>q.id==="fn"))k.id="fn";return out};
// TKL con controles en el sitio de Impr Pant, Bloq Despl y Pausa.
function tklControls(t,...devs){t.wide(0);t.tklBlock(1.25);t.k.push(...devs);return t.done(18.25,6.25)}
const classicTkl=t=>{t.wide(0);R(t.k,0,15.25,[["prtsc"],["scrlk"],["pause"]]);t.tklBlock(1.25);return t.done(18.25,6.25)};
// 60% con la fila inferior del modelo: teclas tras el espacio.
function sixty(t,tail){alpha4(t.k,0,0,t.iso,2.75);escRow(t.k);R(t.k,4,0,[...BOT_65.slice(0,4),...tail]);return t.done(15,5)}
const q5=(...ids)=>ids.map(id=>[id,1.25]);
// 75% con la navegación separada, testigos en medio y las flechas un poco más bajas.
function split75(t,nav,{tail=["del"],x=15.5,leds=3}={}){
  t.fRow(...(tail.length?[tail]:[]));t.block75(nav,{x,ax:x-2.25,dy:.15});
  if(leds)t.k.push(dev("leds",15,1.25,x-15,2.9,{n:leds}));
  t.k.push(...lid([13.75,0,.25,1],[0,1,x+1,.25]))
}
// 96% con las flechas pegadas al numérico. x: inicio del bloque · pad: columna del numérico · y: segunda fila.
function dense96(t,{x=0,pad=15.4,y=1.2,row,dy=0}){
  const k=t.k,p=x+pad;R(k,0,x,row);alpha4(k,x,y,t.iso,1.75);
  R(k,y,p,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);R(k,y+1,p,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);R(k,y+2,p,[["kp4"],["kp5"],["kp6"]]);
  R(k,y+3,p,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);R(k,y+4,p+1,[["kp0"],["kpdot"]]);
  R(k,y+4,x,BOT_65);R(k,y+3+dy,p-1-(dy?.3:0),[["up"]]);R(k,y+4+dy,p-2-(dy?.3:0),t.arrows)
}
const ESC_F=t=>[["esc"],...t.f(1),...t.f(5),...t.f(9)];
const roundBtn=(x,icon,y=0,s=1)=>dev("btn",x,y,s,1,{round:1,icon});
const okPad=t=>{t.fRow(["del"]);R(t.k,0,15.4,[["ins"],["end"]]);numpad99(t,1.25);t.k.push(dev("knob",18.4,0,1,1),dev("leds",15,1.25,.4,2.9,{n:3}));return t.done(19.4,6.4)};
const ok75=t=>{split75(t,["ins","end","pgup","pgdn"]);t.k.push(dev("knob",15.5,0,1,1));return t.done(16.5,6.4)};
const ok65=nav=>t=>{
  alpha4(t.k,0,0,t.iso,1.75);escRow(t.k);t.column(15.5,1,...nav);R(t.k,3.15,14.25,[["up"]]);R(t.k,4,0,BOT_65);R(t.k,4.15,13.25,t.arrows);
  t.k.push(dev("knob",15.5,0,1,1),dev("leds",15,0,.5,2.9,{n:3}));return t.done(16.5,5.15)
};
// Logitech G512 X: canto trasero de color y barra de luz delante.
const G512X=(t,W,H)=>{for(const k of t.k)k.y+=.6;t.k.push(dev("plate",0,0,W,.5,{col:"trim"}),dev("plate",.1,H+.68,W-.2,.3,{glow:1}));return t.done(W,H+1)};
const hyperTwo=t=>({...t,short:[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25]]});
const duckyFull=t=>fullSize(t,{extras:1});
for(const [key,make] of Object.entries({
  /* Newskill */
  "60 Newskill Pyros V2":t=>sixty(t,q5("ralt","rctrl","menu","fn")),
  "75k Newskill Pyros Pro":t=>{split75(t,["pgup","pgdn","home","end"]);t.k.push(dev("knob",15.5,0,1,1));return t.done(16.5,6.4)},
  "100 Newskill Serike V2":t=>fullSize(t,{devs:[dev("leds",18.9,.15,2.9,.7,{n:3})]}),
  "100 Newskill Gungnyr Pro":t=>fullSize(t,{devs:[dev("leds",18.7,.15,3.6,.7,{n:4})]}),
  /* Mars Gaming */
  "60 Mars Gaming MK61":t=>sixty(t,q5("ralt","fn","extra1","rctrl")),
  "60 Mars Gaming MK60":t=>sixty(t,q5("ralt","fn","menu","rctrl")),
  "60 Mars Gaming MKMINIPRO":t=>sixty(t,["ralt","left","down","right","fn"].map(id=>[id])),
  "98k Mars Gaming MKPRO":t=>{
    t.fRow();R(t.k,0,15.4,[["extra1"],["extra2"]]);numpad99(t,1.25);
    t.k.push(dev("knob",18.15,0,1.25,1.15),dev("leds",15,1.25,.4,2.4,{n:3}));return t.done(19.4,6.4)
  },
  "100 Mars Gaming MK422":t=>fullSize(t,{y:1.1,devs:[dev("leds",18.9,.15,3.2,.7,{n:3})]}),
  "98s Mars Gaming MKULTRA":t=>{dense96(t,{pad:15,y:1,row:[...ESC_F(t),["prtsc"],["scrlk"],["pause"],["ins"],["del"],["home"]]});return t.done(19,6)},
  "tklk Mars Gaming MK-MASTER":t=>{
    // Panel derecho: tres ruedas, seis teclas con pantalla y flechas transparentes.
    t.wide(0);alpha4(t.k,0,1.25,t.iso,2.75);R(t.k,5.25,0,BOT_FULL);R(t.k,4.25,16.4,[["up"]]);R(t.k,5.25,15.4,t.arrows);
    for(let i=0;i<3;i++)t.k.push(dev("knob",15.4+i,0,1,1));
    ["mute","play","sun","game","prof","lock"].forEach((icon,i)=>t.k.push(dev("btn",15.4+i%3,1.45+(i>2?1.05:0),1,1,{icon:icon==="prof"?"profile":icon,col:"#121317"})));
    t.k.push(dev("leds",15.45,4.2,.8,.9,{n:3}),dev("plate",17.45,4.3,.95,.8,{col:"case"}));return t.done(18.4,6.25)
  },
  /* Krom */
  "100 Krom Kernel":t=>fullSize(t,{devs:[dev("leds",18.9,.15,2.2,.7,{n:3})]}),
  "tkl Krom Kernel TKL":classicTkl,
  "tkl Krom Kernel PRO":classicTkl,
  "tkl Krom Kasic TKL":t=>slimTkl(t,{y:1.1}),
  "60 Krom Kluster":t=>sixty(t,q5("ralt","fn","menu","rctrl")),
  "60 Krom Kyara":t=>sixty(t,["ralt","left","down","right","fn"].map(id=>[id])),
  "60 Krom Kreator":t=>{
    alpha4(t.k,0,0,t.iso,2.75);escRow(t.k);const s=t.k.find(k=>k.id==="rshift");s.x+=1;s.w-=1;R(t.k,3,s.x-1,[["up"]]);
    R(t.k,4,0,[...BOT_65.slice(0,4),["ralt"],...t.arrows,["fn"]]);return t.done(15,5)
  },
  /* Logitech */
  "98k Logitech G512 X 98":t=>{
    t.fRow(["del"]);R(t.k,0,15.4,[["prtsc"]]);numpad99(t,1.25);t.k.push(dev("knob",16.95,0,1,1),dev("knob",18.4,0,1,1),...lid([0,1,19.4,.25]));return G512X(t,19.4,6.4)
  },
  "75k Logitech G512 X 75":t=>{
    t.fRow();t.block75(["del","prtsc","pgup","pgdn"],{x:15.4,ax:13.15,dy:.15});t.k.push(dev("knob",13.95,0,1,1),dev("knob",15.4,0,1,1),...lid([0,1,16.4,.25]));return G512X(t,16.4,6.4)
  },
  "98s Logitech G316 X 98":t=>{
    t.fRow(["del"]);numpad99(t,1.35);t.k.push(dev("screen",16.2,0,2.1,1),dev("knob",18.4,0,1,1),dev("plate",0,1.08,19.4,.2,{glow:1}));return t.done(19.4,6.5)
  },
  "75s Logitech G316 X 75":t=>{
    t.fRow();alpha4(t.k,0,1.35,t.iso,1.75);t.column(15.4,1.35,"del","prtsc","pgup","pgdn");R(t.k,4.5,14.15,[["up"]]);R(t.k,5.35,0,BOT_65);R(t.k,5.5,13.15,t.arrows);
    t.k.push(dev("screen",13.8,0,1.55,1),dev("knob",15.4,0,1,1),dev("plate",0,1.08,16.4,.2,{glow:1}));return t.done(16.4,6.5)
  },
  "100 Logitech G915 X LIGHTSPEED":t=>fullSize(t,{x:1.3,macros:5,devs:["prev","play","next","mute"].map((icon,i)=>roundBtn(18.5+i,icon))}),
  "tkl Logitech PRO X TKL RAPID":classicTkl,
  "tkl Logitech G915 X TKL":classicTkl,
  "tkl Logitech G515 LIGHTSPEED TKL":classicTkl,
  "tkl Logitech PRO":classicTkl,
  "100 Logitech G413 SE":t=>fullSize(t,{devs:[dev("leds",18.7,.15,1.5,.7,{n:3})]}),
  "tkl Logitech G413 TKL SE":t=>tklControls(t,dev("leds",15.35,.15,1.2,.7,{n:2})),
  /* Corsair */
  "98s Corsair VANGUARD AIR 99 WIRELESS":t=>{
    const x=1.25,y=1;for(let i=1;i<7;i++)R(t.k,i-1,0,[["macro"+i]]);
    R(t.k,0,x,[...ESC_F(t),["prtsc"],["extra1"],["del"]]);alpha4(t.k,x,y,t.iso,1.75);t.column(x+15,y,"ins","pgup","pgdn","end");
    R(t.k,y+3,x+14,[["up"]]);R(t.k,y+4,x,[...BOT_65,...t.arrows]);pad4(t.k,x+16.25,y);
    t.k.push(dev("screen",x+16.25,0,2.5,1),dev("knob",x+19,0,1.25,1));return t.done(x+20.25,6)
  },
  ...Object.fromEntries(["VANGUARD 96","VANGUARD PRO 96"].map(n=>["98s Corsair "+n,t=>{
    dense96(t,{x:.5,row:[...ESC_F(t),["prtsc"],["del"]]});
    for(let i=0;i<6;i++)t.k.push({id:"macro"+(i+1),x:0,y:i?.2+i:0,w:.36,h:1});
    t.k.push(dev("screen",15.9,0,2.6,1.05),dev("knob",18.75,0,1.1,1.05));return t.done(19.9,6.2)
  }])),
  "tklk Corsair K70 PRO TKL":t=>tklControls(t,roundBtn(15.25,"game"),roundBtn(16.25,"lock"),dev("knob",17.25,0,1,1)),
  "tklk Corsair K70 CORE TKL":t=>tklControls(t,roundBtn(15.5,"play"),dev("knob",17.25,0,1,1)),
  "100 Corsair K70 CORE":t=>fullSize(t,{devs:[roundBtn(18.5,"play"),dev("leds",19.5,.15,1.7,.7,{n:3}),dev("knob",21.5,0,1,1)]}),
  "100 Corsair GALLEON 100 SD":t=>{
    // Franja de luz detrás y un Stream Deck en el sitio del numérico.
    const y=.5;t.wide(0,y);R(t.k,y,15.25,[["prtsc"],["scrlk"],["pause"]]);t.tklBlock(y+1.25);
    t.k.push(dev("plate",0,.05,18.25,.28,{glow:1}),dev("knob",18.75,.1,1.1,1.1),dev("knob",21.05,.1,1.1,1.1),dev("screen",18.75,1.35,3.4,1.35));
    ["profile","game","mute","play","sun","bolt","prev","next","stop","bt","lock","dot"].forEach((icon,i)=>t.k.push(dev("btn",18.7+(i%3)*1.15,2.75+Math.floor(i/3),1.15,1,{icon,col:["#3d6fd8","#7b4fd0","#2c7f8f","#22252b"][i%4]})));
    return t.done(22.2,6.8)
  },
  "60 Corsair CLIPPER PRO MINI 60":t=>sixty(t,q5("fn","ralt","menu","rctrl")),
  /* Ducky */
  "100 Ducky Zero 6108":duckyFull,"100 Ducky Origin":duckyFull,"100 Ducky One X Wireless":duckyFull,"100 Ducky One 3 Pro Nazca":duckyFull,
  "60 Ducky One 2 Pro Mini RGB":t=>sixty(t,q5("ralt","rwin","fn","rctrl")),
  "60 Ducky One 3 Pro Nazca 60":t=>sixty(t,q5("ralt","rwin","fn","rctrl")),
  "98s Ducky Cushion 98":t=>{t.fRow(["del"]);R(t.k,0,15.4,[["home"],["end"],["pgup"],["pgdn"]]);numpad99(t,1.25);return t.done(19.4,6.4)},
  "65k Ducky OK-M 65":ok65(["pgup","pgdn","end"]),"65k Ducky OK-HE 65":ok65(["del","pgup","pgdn"]),
  "75k Ducky OK-M 75":ok75,"75k Ducky OK-HE 75":ok75,"98k Ducky OK-M 98":okPad,"98k Ducky OK-HE 98":okPad,
  /* HyperX */
  "75k HyperX Alloy Rise 75":t=>{
    t.fRow(["f13"]);hyperTwo(t).block75(["home","pgup","pgdn"],{two:1});const a=t.k.find(k=>k.id==="fn"),b=t.k.find(k=>k.id==="rctrl");a.id="ralt";b.id="fn";
    t.k.push(dev("knob",15,0,1,1),...lid([13.75,0,.25,1],[0,1,16,.25],[15,4.25,1,1],[12.5,5.25,.5,1]));return t.done(16,6.25)
  },
  "100 HyperX Alloy Rise":t=>fullSize(t,{devs:[dev("btn",18.5,.05,1,.9,{icon:"prev"}),dev("btn",19.5,.05,1,.9,{icon:"play"}),dev("btn",20.5,.05,1,.9,{icon:"next"}),dev("knob",21.5,0,1,1)]}),
  "100 HyperX Alloy Origins":t=>fullSize(t,{devs:[dev("leds",20.9,.2,1.5,.6,{n:3})]}),
  "65 HyperX Alloy Origins 65":t=>plain65(hyperTwo(t),["home","del","pgup","pgdn"],1),
  "65 HyperX Origins 2 65":t=>plain65(hyperTwo(t),["del","home","pgup","pgdn"],1),
  "65 HyperX Origins 2 Pro 65":t=>plain65(hyperTwo(t),["del","home","pgup","pgdn"],1),
  "98s HyperX Origins 2 1800":t=>{
    const p=15.25,y=1.25;t.wide(0);R(t.k,0,p,[["del"],["prtsc"],["pgup"],["pgdn"]]);alpha4(t.k,0,y,t.iso,1.75);
    R(t.k,y,p,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);R(t.k,y+1,p,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);R(t.k,y+2,p,[["kp4"],["kp5"],["kp6"]]);
    R(t.k,y+3,p,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);R(t.k,y+4,p+1,[["kp0"],["kpdot"]]);
    R(t.k,y+3,14,[["up"]]);R(t.k,y+4,0,[...hyperTwo(t).short,.5,...t.arrows]);t.k.push(...lid([1,0,1,1],[6,0,.5,1],[10.5,0,.5,1],[12.5,y+4,.5,1]));return t.done(19.25,6.25)
  },
  /* SteelSeries */
  "100 SteelSeries Apex Pro Gen 3":t=>fullSize(t,{devs:[dev("screen",18.5,0,2.6,1),dev("knob",21.3,0,1.1,.56),dev("btn",21.35,.56,1,.42,{icon:"play"})]}),
  "tklk SteelSeries Apex Pro TKL Gen 3":t=>tklControls(t,dev("screen",15.25,0,1.95,1),dev("knob",17.25,0,1,.56),dev("btn",17.38,.56,.74,.42,{icon:"play"})),
  "60 SteelSeries Apex Pro Mini Gen 3":t=>sixty(t,q5("ralt","rwin","fn","rctrl")),
  /* Razer */
  "100 Razer BlackWidow V4 Pro":t=>fullSize(t,{x:1.25,macros:5,devs:[dev("knob",-1.25,0,1,1,{style:{r:.46,h:.4,col:"#8d9097"}}),...["mute","prev","play","next"].map((icon,i)=>roundBtn(18.5+i*.8,icon,0,.78)),dev("knob",21.7,0,.8,1,{style:{r:.4}})]}),
  "100 Razer BlackWidow V4 X":t=>fullSize(t,{x:1.25,macros:6,devs:[dev("leds",18.9,.2,3.2,.6,{n:5})]}),
  "75s Razer BlackWidow V4 Pro 75%":t=>{
    t.fRow();t.block75(["del","pgup","pgdn","end"],{x:15,ax:13});t.k.push(dev("screen",13.9,0,1.25,1),dev("knob",15.15,0,.85,1),...lid([0,1,16,.25]));return t.done(16,6.25)
  },
  "100 Razer Huntsman V3 Pro 8KHz":t=>fullSize(t,{devs:[...["mute","prev","play"].map((icon,i)=>roundBtn(18.5+i*.88,icon,0,.88)),dev("knob",21.25,0,1.25,1.1),dev("plate",15.28,3.5,2.94,.66),dev("leds",15.5,3.5,2.5,.66,{on:1,n:10})]}),
  "tkl Razer Huntsman V3 HE Magnetic Tenkeyless 8KHz":classicTkl,
  "tklk Razer BlackWidow V4 Low-Profile TKL HyperSpeed":t=>{
    const y=1;t.wide(0,y);t.tklBlock(y+1.25);t.k.push(dev("plate",15.25,0,3,.8),dev("knob",15.55,.05,2.4,.7,{on:1}),...["prev","play","next"].map((icon,i)=>roundBtn(15.25+i,icon,y)),...lid([0,0,15.1,.9]));return t.done(18.25,7.25)
  },
  "tklk Razer DeathStalker V2 Pro TKL":t=>tklControls(t,roundBtn(15.25,"play"),dev("knob",16.3,.1,1.95,.8),dev("leds",15.4,3.5,2.7,.5,{n:4})),
  /* ASUS ROG */
  "65 ASUS ROG Falchion Ace HFX":t=>{
    const y=.5;alpha4(t.k,0,y,t.iso,1.75);escRow(t.k);t.column(15,y,"ins","del","pgup","pgdn");R(t.k,y+3,14,[["up"]]);R(t.k,y+4,0,[...BOT_65,...t.arrows]);
    t.k.push(dev("plate",1.2,.08,13,.26,{glow:1}),...lid([0,0,1.1,.45],[14.4,0,1.6,.45]));return t.done(16,y+5)
  },
  "98k ASUS ROG Strix Scope II 96 Wireless":t=>{
    dense96(t,{y:1.1,dy:.12,row:[...ESC_F(t),["del"],["ins"],.4,["pgup"],["pgdn"]]});
    t.k.push(dev("plate",17.45,.12,1.1,.76,{col:"#b8462c"}),dev("knob",18.6,0,.8,1),dev("leds",15,1.1,.4,2.4,{n:3}));return t.done(19.4,6.22)
  },
  "75k ASUS ROG Falchion Ace 75 HE":t=>{
    const y=1;R(t.k,y,0,[["esc"],...t.f(1),...t.f(5),...t.f(9),["prtsc"],["ins"],["del"]]);alpha4(t.k,0,y+1.1,t.iso,1.75);t.column(15,y+1.1,"home","end","pgup","pgdn");
    R(t.k,y+4.1,14,[["up"]]);R(t.k,y+5.1,0,[...BOT_65,...t.arrows]);
    t.k.push(dev("plate",0,0,16,.86),dev("plate",1.9,.28,10.2,.3,{on:1,glow:1}),dev("knob",13,.02,1.1,.8,{on:1}));return t.done(16,y+6.1)
  }
}))COMMUNITY_LAYOUTS.set(key,withFn(make,/SteelSeries|Ducky|MK-MASTER/.test(key)?"menu":"rwin"));
COMMUNITY_LAYOUTS.set("tklk Corsair K70 CORE TKL RGB",COMMUNITY_LAYOUTS.get("tklk Corsair K70 CORE TKL"));
COMMUNITY_LAYOUTS.set("100 Corsair K70 CORE RGB",COMMUNITY_LAYOUTS.get("100 Corsair K70 CORE"));

/* ---------- alta de modelos ---------- */
// Vídeos de referencia del sonido (solo enlace): [id de YouTube, qué se oye].
const BRAND_VIDEOS={
  "Razer BlackWidow V4 Pro":["Rrh47sOkGUY","Razer Green"],"Razer BlackWidow V4 X":["Ep-xSdHFgD4","Razer Green"],"Razer BlackWidow V4 Pro 75%":["Mhdo_-yXLv4","Razer Orange"],
  "Razer Huntsman V3 Pro 8KHz":["DuTqwfGLI3Y","Tenkeyless"],"Razer Huntsman V3 HE Magnetic Tenkeyless 8KHz":["cPQieiqtW5g","Mini 65%"],
  "Razer BlackWidow V4 Low-Profile TKL HyperSpeed":["3NUHrswHRsA"],"Razer DeathStalker V2 Pro TKL":["DQQV9A8qbZ4","Optical Red"]
};
// Precio leído en tienda por modelo: [euros, tienda, "US" si viene de dólares]. Lo recoge reviewPrices (prices.js).
const BRAND_QUOTES={};
const ISO_ES={std:"iso",lang:"es"},USD_EU=1.143,usd=v=>Math.round(v*USD_EU*100)/100;
// finishes: [nombre, carcasa, tema, teclas sueltas, otros campos]. `sws` en los otros campos cambia los switches de ese acabado.
function brandBoard(brand,name,{shop,us,std=STOCK_ANSI,line,strip,knob,screen,...cfg},finishes,switches,base,build,spec){
  const key=brand+" "+name;
  const rows=finishes.flatMap(([n,c,theme,keyOv={},{sws=switches,...extra}={}])=>{
    for(const ov of Object.values(keyOv))ov.stock=1;
    return sws.map(sw=>stockChoice(sws.length>1?n+" · "+sw.name:n,c,theme,sw,{...std,keyOv,...extra}))
  });
  const {n,c,...first}=rows[0];
  if(shop)BRAND_QUOTES["p:"+key]=[cfg.price,shop,...(us?["US"]:[])];
  addStockBoard(brand,name,{...cfg,priceX:shop?0:1,colour:c,...first,themeName:n},base,build,spec,BRAND_VIDEOS[key]);
  auditedStock(key,spec.src[0],rows);
  if(line)CASE_LINES.set(key,line);
  if(strip||knob||screen)CONTROLS.set(key,{...(strip&&{strip}),...(knob&&{knob}),...(screen&&{screen})})
}
function addBrandBoards(){
  const t=bi,F=factorySwitch,S=stockSw;
  const K="#1d1e21",W="#eeeeec",Black=["Black",K,TH_GAME],White=["White",W,TH_GAME_W];
  const BW_ES=()=>[[t("Negro","Black"),K,TH_GAME],[t("Blanco","White"),W,TH_GAME_W]],BW=()=>[[...Black],[...White]];
  const own=([,,th])=>({cap:th.mod,leg:th.modLeg});
  const ou=c=>F("Outemu",c,{Red:"L",Blue:"C",Brown:"T"}[c]);

  /* ---------- Newskill ---------- */
  const nk="https://newskillgaming.com/products/";
  brandBoard("Newskill","Pyros V2",{line:"compact",size:"60",price:59.95,shop:"newskillgaming.com",std:ISO_ES,ks:"gaming",capMat:"ABS",
    info:t("62 teclas en español, trimodo y hot-swap de 3 y 5 patillas. Sin flechas propias: van con la tecla del logo.","62 keys, Spanish layout, tri-mode, 3/5-pin hot-swap. Arrows are on the logo-key layer.")},
    BW_ES(),[ou("Red")],"label flip",["steel","integrated",1,1],{conn:"tri",hs:"3/5",bat:1200,soft:"software de Newskill",src:[nk+"pyros-v2"]});
  brandBoard("Newskill","Pyros Pro",{size:"75k",price:79.95,shop:"newskillgaming.com",std:ISO_ES,ks:"gaming",capMat:"ABS",knob:{r:.5,h:.34,col:"metal",grip:"fine",face:"dish"},
    info:t("75% en español con rueda metálica del logo, trimodo y hot-swap.","Spanish 75% with a metal logo knob, tri-mode and hot-swap.")},
    BW_ES(),[ou("Red"),ou("Blue")],"label flip",["steel","gasket",2,1],{conn:"tri",hs:"3/5",bat:1200,soft:"software de Newskill",src:[nk+"pyros-pro"]});
  brandBoard("Newskill","Serike V2",{size:"100",price:99.95,shop:"newskillgaming.com",std:ISO_ES,ks:"gaming",capMat:"ABS",material:"alu",floating:true,wrist:true,look:{b:"arrows",bt:"NEWSKILL",bs:"printed",e:"sharp",u:"center"},line:"float",
    info:t("Tamaño completo con chapa de aluminio, teclas flotantes y reposamuñecas magnético.","Full size with an aluminium top, floating keys and magnetic wrist rest.")},
    [[t("Negro","Black"),"#222327",TH_GAME]],[F("Newskill","NewSwitch Red")],"label sideways",["alu","integrated",0,0],{w:444,d:138,hs:"3/5",soft:"software de Newskill",src:[nk+"serike-v2"]});
  brandBoard("Newskill","Gungnyr Pro",{size:"100",price:99.95,shop:"newskillgaming.com",std:ISO_ES,ks:"gaming",capMat:"ABS",material:"alu",floating:true,wrist:true,sideLight:true,look:{b:"arrows",bt:"NEWSKILL",bs:"printed",e:"sharp",u:"center"},
    info:t("Optomecánico con borde de luz por todo el perímetro. El reposamuñecas también se ilumina. Agotado en la web de la marca en enero de 2027.","Opto-mechanical with a light border all around; the wrist rest lights up too. Sold out on the brand's site in January 2027.")},
    [["Black",K,TH_GAME],["Ivory",W,TH_GAME_W]],[F("Gateron","Optical Red (KS-15)")],"plain flip",["alu","integrated",0,0],{hs:"si",soft:"software de Newskill",src:[nk+"newskill-gungnyr-pro-switch-red-teclado-optomecanico-gaming"]});

  /* ---------- Mars Gaming ---------- */
  const mg="https://marsgaming.eu/es/teclados/";
  const M=(n,ty,force,pre,stem)=>S("Mars Gaming",n,ty,{force,pre,travel:4,stem,housing:"k"});
  const mRed=M("Red","L",50,2,"#d8393c"),mBlue=M("Blue","C",60,2.2,"#2f6fd0"),mBrown=M("Brown","T",55,2,"#7a4f38"),mYel=M("Yellow","L",50,2,"#e6c34a");
  const mars={std:ISO_ES,ks:"gaming",capMat:"ABS",shop:"marsgaming.eu"},front={b:"front",bt:"MARS GAMING",bs:"printed"};
  brandBoard("Mars Gaming","MK61",{line:"compact",...mars,size:"60",price:18.9,look:{...front,u:"center"},
    info:t("60% con cable y luz FRGB por zonas. Switches soldados. La marca no publica sus medidas.","Wired 60% with zoned FRGB light. Soldered switches. The brand doesn't publish its dimensions.")},
    BW_ES().map(r=>[...r,{extra1:{...own(r),txt:"💡"}}]),[mRed,mBlue,mBrown],"maze flip",["steel","integrated",0,0],{hs:"no",poll:1000,src:[mg+"mk61"]});
  brandBoard("Mars Gaming","MK60",{line:"compact",...mars,size:"60",price:17.9,look:{...front,u:"center"},floating:true,
    info:t("60% con cable, chapa metálica y switches soldados.","Wired 60% with a metal top and soldered switches.")},
    [[t("Negro","Black"),"#3a3b3f",TH_GAME],[t("Blanco","White"),W,TH_GAME_W]],[mRed,mBlue,mBrown],"maze flip",["alu","integrated",0,0],{w:291,d:101,h:40,g:410,hs:"no",poll:1000,src:[mg+"teclado-gaming-mecanico-mk60"]});
  brandBoard("Mars Gaming","MKMINIPRO",{...mars,size:"60",price:23.9,sideLight:true,look:{...front,u:"center",ind:"tr"},
    info:t("60% hot-swap con luz lateral. Tras el espacio lleva flechas izquierda, abajo y derecha.","Hot-swap 60% with side light. Left, down and right arrows sit next to the spacebar.")},
    BW_ES(),[mBlue,mBrown,mYel],"maze flip",["steel","integrated",1,0],{w:300,d:114,h:42,g:480,hs:"3/5",poll:1000,src:[mg+"teclado-hot-swap-mecanico-mkminipro"]});
  brandBoard("Mars Gaming","MKPRO",{...mars,size:"98k",price:35.9,sideLight:true,look:{...front,u:"left"},knob:{r:.52,h:.4,grip:"fine"},
    info:t("98% hot-swap con rueda y dos teclas de modo (Win y Mac) sobre el numérico.","Hot-swap 98% with a knob and two mode keys (Win and Mac) above the number pad.")},
    [[t("Negro","Black"),"#2b2c33",TH_GAME],[t("Blanco","White"),W,TH_GAME_W]].map(r=>[...r,{extra1:{...own(r),txt:"Win"},extra2:{...own(r),txt:"Mac"}}]),[mBlue,mYel],"maze flip",["steel","integrated",1,0],{w:385,d:140,h:40,g:750,hs:"3/5",poll:1000,src:[mg+"mkpro"]});
  brandBoard("Mars Gaming","MK422",{...mars,size:"100",price:17.9,floating:true,look:{b:"arrows",bt:"MARS GAMING",bs:"printed",u:"center",e:"sharp"},
    info:t("Tamaño completo con cable, de los más baratos del catálogo. Switches soldados.","Wired full size, one of the cheapest in the catalogue. Soldered switches.")},
    BW_ES(),[mRed,mBlue,mBrown],"maze flip",["alu","integrated",0,0],{w:427,d:120,h:35,g:670,hs:"no",poll:1000,src:[mg+"teclado-gaming-mecanico-mk422"]});
  {
    const sq=(n,ty,c)=>S("Outemu","SQ "+n,ty,{stem:c,housing:"c",travel:4}),pud=TH("#1d1e21","#f2f2f2","#1d1e21","#f2f2f2","#1d1e21","#f2f2f2"),rosa=TH("#f0b9c8","#ffffff","#f0b9c8","#ffffff","#f0b9c8","#ffffff");
    brandBoard("Mars Gaming","MKULTRA",{...mars,size:"98s",price:26.9,capMat:"PUD",look:{u:"left",e:"sharp"},
      info:t("96% sin huecos con teclas Pudding de PBT. Agotado en la web de la marca en enero de 2027.","Gapless 96% with PBT Pudding keycaps. Sold out on the brand's site in January 2027.")},
      [[t("Negro","Black"),K,pud],[t("Blanco","White"),W,TH_GAME_W],[t("Rosa","Pink"),"#eaa9ba",rosa]],[sq("Blue","C","#2f6fd0"),sq("Brown","T","#7a4f38"),sq("Red","L","#d8393c")],"maze flip",["steel","integrated",0,0],
      {w:370,d:123,h:40,g:733,hs:"no",poll:1000,src:[mg+"teclado-gaming-premium-mkultra"]});
    const clearKeys=(c)=>Object.fromEntries("esc up left down right".split(" ").map(id=>[id,{cap:c,leg:"#ffffff",jel:1}]));
    brandBoard("Mars Gaming","MK-MASTER",{...mars,size:"tklk",price:69.9,look:{u:"right",b:"none"},knob:{r:.38,h:.42,grip:"knurl",col:"#2b2c30"},
      info:t("TKL con seis teclas LCD y tres ruedas programables. Esc y flechas son transparentes.","TKL with six programmable LCD keys and three knobs. Esc and the arrows are clear.")},
      [[t("Negro","Black"),K,TH_GAME,clearKeys("#8a7f98")],[t("Blanco","White"),W,TH_GAME_W,clearKeys("#c9c0d6")]],[S("Haimu","Red","L",{force:50,stem:"#d8393c",travel:3.6})],"maze flip",["pc","gasket",2,1],
      {w:385,d:143,h:43,g:782,hs:"3/5",mount:"gasket",poll:1000,src:[mg+"mk-master"]})
  }

  /* ---------- Krom ---------- */
  const kr="https://www.kromgaming.com/teclados/",krom={std:ISO_ES,ks:"gaming",capMat:"ABS"};
  const grey=TH("#232428","#f0f0f0","#232428","#f0f0f0","#232428","#f0f0f0");
  brandBoard("Krom","Kernel",{...krom,size:"100",price:49.9,floating:true,material:"alu",look:{e:"sharp",u:"center",b:"front",bt:"KROM"},line:"float",
    info:t("Sin precio en tienda a 2/1/2027: el que se ve es aproximado, el del Kernel TKL.","No shop price as of 2 January 2027: the one shown is approximate, taken from the Kernel TKL.")},
    [[t("Gris","Grey"),"#6c6a70",grey]],[ou("Red")],"plain flip",["alu","integrated",0,0],{w:445.4,d:133.5,h:22.5,g:1230,hs:"no",poll:1000,src:[kr+"kernel"]});
  brandBoard("Krom","Kernel TKL",{...krom,size:"tkl",price:49.9,shop:"pccomponentes.com",floating:true,material:"alu",look:{e:"sharp",u:"center",b:"front",bt:"KROM"},line:"float",
    info:t("TKL de aluminio con teclas flotantes y cable.","Wired aluminium TKL with floating keys.")},
    [[t("Gris","Grey"),"#6c6a70",grey]],[ou("Red")],"plain flip",["alu","integrated",0,0],{w:361,d:133.5,h:22.5,g:950,hs:"no",poll:1000,src:[kr+"kernel-tkl"]});
  brandBoard("Krom","Kernel PRO",{...krom,size:"tkl",price:59.9,shop:t("PVP anunciado, profesionalreview.com","announced price, profesionalreview.com"),sideLight:true,look:{e:"round",b:"arrows",bt:"KROM",bs:"printed",u:"left",ind:"esc"},
    info:t("TKL trimodo hot-swap. Trae dos cubiertas, blanca y negra, que se cambian.","Tri-mode hot-swap TKL. Ships with two swappable top covers, white and black.")},
    [[t("Cubierta blanca","White cover"),"#e9e7e6",TH_GAME],[t("Cubierta negra","Black cover"),"#26272b",TH_GAME]],[ou("Red")],"plain flip",["steel","integrated",1,0],{w:363.5,d:135.2,h:30.9,g:980,conn:"tri",hs:"3/5",bat:3000,poll:1000,src:[kr+"kernel-pro"]});
  brandBoard("Krom","Kasic TKL",{...krom,size:"tkl",price:24.9,shop:"pccomponentes.com",look:{e:"round",b:"arrows",bt:"KROM",bs:"printed",u:"center"},floating:true,
    info:t("Versión TKL del Kasic, con cable.","TKL version of the Kasic, wired.")},[[t("Negro","Black"),K,TH_GAME]],[ou("Red")],"plain flip",["steel","integrated",0,0],{w:347,d:122,h:45,g:630,hs:"no",poll:1000,src:[kr+"kasic-tkl"]});
  brandBoard("Krom","Kluster",{line:"compact",...krom,size:"60",price:49.9,shop:"pccomponentes.com",look:{u:"left",e:"sharp"},
    info:t("60% con Bluetooth 5.0 o cable.","60% over Bluetooth 5.0 or cable.")},[[t("Negro","Black"),K,TH_GAME]],[ou("Red")],"plain flip",["steel","integrated",0,0],{w:290,d:100,h:39,g:420,hs:"no",src:[kr+"kluster"]});
  brandBoard("Krom","Kreator",{...krom,size:"60",price:33.99,shop:"pccomponentes.com",sideLight:true,look:{u:"left",b:"tr",bt:"KROM",bs:"printed"},
    info:t("64 teclas con flechas, hot-swap y luz en los dos laterales. Switches y estabilizadores lubricados.","64 keys with arrows, hot-swap and light strips on both sides. Lubed switches and stabilisers.")},[[t("Negro","Black"),K,TH_GAME]],[ou("Red")],"plain flip",["steel","integrated",1,1],{w:300,d:115,h:43,g:660,hs:"3/5",poll:1000,src:[kr+"kreator"]});
  brandBoard("Krom","Kyara",{line:"compact",...krom,size:"60",price:49.9,shop:t("PVP oficial, profesionalreview.com","official price, profesionalreview.com"),look:{u:"left",b:"front",bt:"KROM",bs:"printed"},
    info:t("60% trimodo y hot-swap. Tres flechas junto al espacio.","Tri-mode hot-swap 60%. Three arrows next to the spacebar.")},[[t("Negro","Black"),K,TH_GAME]],[ou("Red")],"plain flip",["steel","integrated",0,0],{w:291,d:102,h:40,g:460,conn:"tri",hs:"3/5",src:[kr+"kyara"]});

  /* ---------- Logitech G ---------- */
  const lg="https://www.logitech.com/es-es/shop/p/",logi={std:ISO_ES,ks:"logi",shop:"logitech.com",capMat:"PBT"};
  const gEsc=(cap,leg)=>({esc:{cap,leg,txt:"G"}}),L=(n,ty,x)=>S("Logitech",n,ty,x);
  const violet=()=>({...gEsc("#5b45c9","#ffffff"),...tint("#5b45c9","#ffffff",ARROW_IDS)}),teal=()=>({...gEsc("#2cc4b4","#ffffff"),...tint("#2cc4b4","#ffffff",ARROW_IDS)});
  const X512=()=>[["Black",K,TH_GAME,violet()],["White",W,TH_GAME_W,teal()]];
  LUMINKEY_TRIM["Logitech G512 X 98"]=LUMINKEY_TRIM["Logitech G512 X 75"]={[K]:["#5b45c9"],[W]:["#2cc4b4"]};
  const dual=[L("G512 X Tactile","T",{stem:"#8f5f3a"}),L("G512 X Linear","L",{stem:"#d8393c"})];
  const g512=t("Zócalos Dual Swap: admite switches mecánicos y los analógicos TMR de Logitech, que se compran aparte. Dos ruedas y barra de luz delantera.","Dual Swap sockets take mechanical switches and Logitech's TMR analog ones, sold separately. Two dials and a front light bar.");
  brandBoard("Logitech","G512 X 98",{...logi,size:"98k",price:199,info:g512,knob:{r:.4,h:.42,grip:"fine",col:"trim"},look:{u:"left",e:"sharp"}},X512(),dual,"label flip",["steel","gasket",2,1],
    {w:387.2,d:155.2,h:46.6,g:1000,hs:"3/5",soft:"G HUB",src:[lg+"g512-x-98-gaming-keyboard"]});
  brandBoard("Logitech","G512 X 75",{...logi,size:"75k",price:169,info:g512,knob:{r:.4,h:.42,grip:"fine",col:"trim"},look:{u:"left",e:"sharp"}},X512(),dual,"label flip",["steel","gasket",2,1],
    {w:330.2,d:155.2,h:46.6,g:850,hs:"3/5",soft:"G HUB",src:[lg+"g512-x-75-gaming-keyboard"]});
  {
    const sws=[L("G316 X Tactile","T",{force:55,pre:2.2,travel:3.3,stem:"#8f5f3a"}),L("G316 X Linear","L",{force:40,pre:1.9,travel:3.5,stem:"#d8393c"})];
    const lilac=TH("#c9bfe6","#ffffff","#c9bfe6","#ffffff","#c9bfe6","#ffffff"),rows=()=>[["Black",K,TH_GAME,gEsc("#5b45c9","#ffffff")],["White",W,TH_GAME_W,gEsc("#5b45c9","#ffffff")],["Lilac","#bcb0de",lilac,gEsc("#5b45c9","#ffffff")]];
    const info=t("Hot-swap a 8 kHz con pantalla de puntos LED, rueda y una línea de luz bajo la fila F.","Hot-swap at 8 kHz with a dot LED display, a dial and a light line under the F row.");
    const ctl={knob:{r:.42,h:.36,grip:"fine",col:"#6a55d6"},screen:{px:"oled",r:.05}};
    brandBoard("Logitech","G316 X 98",{...logi,...ctl,size:"98s",price:104.99,info,look:{u:"left",e:"sharp"}},rows(),sws,"label flip",["steel","gasket",2,1],{w:384,d:140,h:40,g:880,hs:"3/5",poll:8000,soft:"G HUB",src:[lg+"g316-x-98-gaming-keyboard.920-014197"]});
    brandBoard("Logitech","G316 X 75",{...logi,...ctl,size:"75s",price:99.99,info,look:{u:"left",e:"sharp"}},rows(),sws,"label flip",["steel","gasket",2,1],{w:327,d:140,h:40,g:740,hs:"3/5",poll:8000,soft:"G HUB",src:[lg+"g316-x-75-gaming-keyboard.920-014290"]})
  }
  const mediaKeys=(x=-3.4)=>["prev","play","next","mute"].map((icon,i)=>({t:"btn",icon,x:x+i*.6,w:.38,h:.38,round:1}));
  const rounds=(x,...icons)=>icons.map((icon,i)=>({t:"btn",icon,x:x+i*.62,w:.38,h:.38,round:1}));
  const lgRoller={t:"roller",x:-1,w:1.5,col:"#2c2d31",grip:"smooth"};
  brandBoard("Logitech","PRO X TKL RAPID",{...logi,size:"tkl",price:149,media:true,strip:[...rounds(4.1,"game","sun"),...mediaKeys(-6.9),lgRoller],look:{b:"tl",bt:"G",bs:"printed",u:"left",e:"chamfer"},
    info:t("Versión magnética con cable del PRO X TKL, con Rapid Trigger. La marca no publica sus medidas.","Wired magnetic version of the PRO X TKL with Rapid Trigger. The brand doesn't publish its dimensions.")},
    BW(),[L("PRO X RAPID Magnetic","HE",{travel:4})],"label flip",["steel","top",2,1],{hs:"no",poll:1000,soft:"G HUB",src:[lg+"pro-x-tkl-rapid"]});
  {
    const gl=[L("GL Linear","L",{force:43,travel:3.2,stem:"#d8393c"}),L("GL Tactile","T",{force:45,travel:3.2,stem:"#8f5f3a"}),L("GL Clicky","C",{force:48,travel:3.2,stem:"#2f6fd0"})];
    const low={...logi,profile:"low",floating:true,material:"alu",media:true},slate="#4a565c";
    brandBoard("Logitech","G915 X LIGHTSPEED",{...low,size:"100",price:189,strip:[...rounds(3.1,"dot","dot","dot","dot"),...rounds(6.6,"game","bt","bolt","sun"),lgRoller],look:{b:"tl",bt:"G",bs:"printed",u:"center",e:"sharp",f:12,t:2},line:"thin",
      info:t("Perfil bajo inalámbrico con chapa de aluminio, cinco teclas G a la izquierda y otras cuatro arriba.","Wireless low-profile board with an aluminium top, five G keys on the left and four more on top.")},
      [["Black",slate,TH_GAME],["White","#dfe1e3",TH_GAME_W]],gl,"label flip",["alu","integrated",1,1],{w:475,d:150,h:22.6,g:1080,conn:"tri",hs:"no",poll:1000,soft:"G HUB",src:[lg+"g915-x-wireless-mechanical-gaming-keyboard.920-012677"]});
    brandBoard("Logitech","G915 X TKL",{...low,size:"tkl",price:169.99,strip:[...rounds(2.3,"game","bt","bolt","sun"),...mediaKeys(-6.9),lgRoller],look:{b:"tl",bt:"G",bs:"printed",u:"center",e:"sharp",f:12,t:2},line:"thin",
      info:t("El G915 X sin numérico ni teclas G.","The G915 X without number pad or G keys.")},
      [["Black",slate,TH_GAME],["White","#dfe1e3",TH_GAME_W]],gl,"label flip",["alu","integrated",1,1],{w:368,d:150,h:22.6,g:860,conn:"tri",hs:"no",poll:1000,soft:"G HUB",src:[lg+"g915-x-tkl-wireless"]});
    brandBoard("Logitech","G515 LIGHTSPEED TKL",{...low,material:"abs",size:"tkl",price:109.99,strip:rounds(.9,"bolt","bt","game"),look:{u:"center",e:"sharp",f:12,t:2},line:"thin",
      info:t("TKL inalámbrico de perfil bajo con teclas PBT. Hasta 36 h con la luz encendida.","Wireless low-profile TKL with PBT keycaps. Up to 36 h with the lights on.")},
      [["Black","#25282a",TH_GAME],White],gl.slice(0,2),"label flip",["steel","integrated",2,1],{w:368,d:150,h:22,g:880,conn:"tri",hs:"no",poll:1000,soft:"G HUB",src:[lg+"g515-tkl-wireless-keyboard"]})
  }
  brandBoard("Logitech","PRO",{...logi,capMat:"ABS",size:"tkl",price:99,media:true,strip:[...rounds(-2.2,"game"),...rounds(-.45,"sun")],look:{b:"tl",bt:"G",bs:"printed",u:"center",e:"round"},
    info:t("El TKL clásico con cable desmontable, para torneos.","The classic tournament TKL with a detachable cable.")},[["Black","#151618",TH_GAME]],[F("Logitech","GX Blue","C")],"label flip",["steel","tray",0,0],{w:361,d:153,h:34,hs:"no",poll:1000,soft:"G HUB",src:[lg+"pro-mechanical-gaming-keyboard.920-010593"]});
  {
    const se=[L("G413 SE Tactile","T",{force:50,pre:1.9,travel:4,stem:"#8f5f3a"})],cfg={...logi,material:"alu",floating:true,rgbMode:"solid",rgbColor:"#ffffff"};
    brandBoard("Logitech","G413 SE",{...cfg,size:"100",price:59.99,look:{b:"tr",bt:"G",bs:"printed",u:"center",e:"sharp"},line:"float",
      info:t("Aluminio cepillado negro, teclas PBT y luz blanca.","Black brushed aluminium, PBT keycaps and white backlight.")},[["Black","#202123",TH_GAME]],se,"label flip",["alu","integrated",0,0],{w:435,d:127,h:36.3,g:780,hs:"no",poll:1000,soft:t("no lleva","none"),src:[lg+"g413-se-gaming-keyboard.920-010558"]});
    brandBoard("Logitech","G413 TKL SE",{...cfg,size:"tkl",price:69.99,look:{b:"tr",bt:"G",bs:"printed",u:"center",e:"sharp"},line:"float",
      info:t("Versión sin numérico del G413 SE. Las teclas de Impr Pant van en la capa Fn.","G413 SE without the number pad. Print Screen keys are on the Fn layer.")},[["Black","#202123",TH_GAME]],se,"label flip",["alu","integrated",0,0],{w:355,d:127,h:36.3,g:650,hs:"no",poll:1000,soft:t("no lleva","none"),src:[lg+"g413-tkl-se-gaming-keyboard.920-010559"]})
  }

  /* ---------- Corsair ---------- */
  const co="https://www.corsair.com/es/es/p/keyboards/",cor={std:ISO_ES,ks:"gaming",shop:"corsair.com"};
  const C=(n,ty,x)=>S("Corsair",n,ty,x),hyper=C("MGX Hyperdrive","HE",{force:45,travel:4,stem:"#e8e8ea",note:"Actuación ajustable 0,1–4,0 mm."}),v2=C("MLX Red v2","L",{force:45,pre:1.9,travel:4,stem:"#d8393c"});
  const lcd={px:"tft",r:.07},sKeys=()=>Object.fromEntries([1,2,3,4,5,6].map(i=>["macro"+i,{cap:"#2a5fd0",leg:"#ffffff",txt:"S"+i}]));
  brandBoard("Corsair","VANGUARD AIR 99 WIRELESS",{...cor,size:"98s",price:209.99,profile:"low",capMat:"PBT",material:"alu",screen:lcd,knob:{r:.46,h:.2,grip:"knurl",col:"#33353a"},look:{u:"center",e:"chamfer",b:"none"},
    info:t("Perfil bajo óptico, inalámbrico a 8 kHz, con pantalla, rueda y seis teclas S programables.","Low-profile optical board, wireless at 8 kHz, with a display, a dial and six programmable S keys.")},
    [["Black",K,TH_GAME,sKeys()]],[{...C("OPX Low-profile","L",{travel:2.5,pre:1.5,stem:"#8ecbe8"}),optical:1}],"label flip cable",["alu","gasket",2,1],{w:425.63,d:137.63,h:26.27,g:915,conn:"tri",hs:"no",poll:8000,soft:"iCUE · Web Hub",src:[co+"ch-91ha01b-es/vanguard-air-99-wireless-optical-mechanical-gaming-keyboard-black-es-ch-91ha01b-es"]});
  {
    const cfg={...cor,size:"98s",capMat:"PBT",wrist:true,material:"alu",screen:lcd,knob:{r:.42,h:.34,grip:"knurl",col:"#2b2c30"},look:{u:"center",e:"round",b:"none"}},none=()=>Object.fromEntries([1,2,3,4,5,6].map(i=>["macro"+i,{cap:"#2a2b2f",leg:"#9da1a8",txt:"G"+i}]));
    brandBoard("Corsair","VANGUARD 96",{...cfg,price:129.99,info:t("Pantalla de 1,9 pulgadas, rueda y seis teclas G finas a la izquierda. Hay versión inalámbrica por 229,99 €.","1.9-inch display, dial and six slim G keys on the left. A wireless version costs €229.99.")},
      [["Black",K,TH_GAME,none()]],[C("MLX Plasma","L",{stem:"#c34bd0",travel:4})],"label flip cable",["steel","gasket",3,1],{w:388,d:141,h:43,g:994,hs:"3/5",poll:8000,mount:"gasket",soft:"iCUE · Web Hub",src:[co+"ch-91e921e-es/vanguard-96-mechanical-gaming-keyboard-corsair-mlx-plasma-ch-91e921e-es"]});
    brandBoard("Corsair","VANGUARD PRO 96",{...cfg,price:229.99,info:t("La versión magnética del VANGUARD 96, con Rapid Trigger y actuación de 0,1 a 4 mm.","The magnetic VANGUARD 96, with Rapid Trigger and 0.1 to 4 mm actuation.")},
      [["Black",K,TH_GAME,none()]],[hyper],"label flip cable",["steel","gasket",3,1],{w:388,d:141,h:43,g:1095,hs:"he",poll:8000,mount:"gasket",soft:"iCUE · Web Hub",src:[co+"ch-91e911g-es/vanguard-pro-96-hall-effect-gaming-keyboard-ch-91e911g-es"]})
  }
  const sails={b:"arrows",bt:"CORSAIR",bs:"printed",u:"left",e:"chamfer"};
  brandBoard("Corsair","K70 PRO TKL",{...cor,size:"tklk",price:179.99,capMat:"PBT",wrist:true,floating:true,material:"alu",knob:{r:.44,h:.34,grip:"knurl",col:"#55585f"},look:sails,
    info:t("TKL magnético a 8 kHz con rueda, modo torneo y reposamuñecas.","Magnetic TKL at 8 kHz with a dial, tournament mode and a wrist rest.")},[["Black",K,TH_GAME]],[hyper],"label flip cable",["alu","integrated",2,1],{w:366,d:135,h:39.8,g:967,hs:"he",poll:8000,soft:"iCUE · Web Hub",src:[co+"ch-911911g-es/k70-pro-tkl-hall-effect-programmable-keyboard-es-ch-911911g-es"]});
  brandBoard("Corsair","K70 CORE TKL RGB",{...cor,size:"tklk",price:79.99,capMat:"ABS",floating:true,material:"alu",knob:{r:.44,h:.34,grip:"knurl",col:"#c9ccd2"},look:sails,
    info:t("El K70 CORE sin numérico, con doble espuma. La marca no publica sus medidas.","The K70 CORE without the number pad, with two foam layers. The brand doesn't publish its dimensions.")},[["Black",K,TH_GAME]],[v2],"label flip cable",["alu","integrated",2,1],{g:743,hs:"no",poll:1000,soft:"iCUE",src:[co+"ch-911911e-es/k70-core-tkl-rgb-mechanical-gaming-keyboard-es-ch-911911e-es"]});
  brandBoard("Corsair","K70 CORE RGB",{...cor,size:"100",price:79.99,capMat:"ABS",floating:true,material:"alu",knob:{r:.44,h:.34,grip:"knurl",col:"#c9ccd2"},look:sails,
    info:t("Tamaño completo con rueda y doble espuma. La edición SE con reposamuñecas cuesta 119,99 €.","Full size with a dial and two foam layers. The SE edition with a wrist rest costs €119.99.")},
    [["Black",K,TH_GAME],["SE · Dark Cherry Blossom","#2a1d24",TH("#33232b","#f2b8c9","#2a1d24","#f2b8c9","#e394ac","#33232b"),{},{wrist:true}]],[v2],"label flip cable",["alu","integrated",2,1],{g:934,hs:"no",poll:1000,soft:"iCUE",src:[co+"ch-910971e-es/k70-core-rgb-mechanical-gaming-keyboard-black-es-ch-910971e-es"]});
  brandBoard("Corsair","GALLEON 100 SD",{...cor,size:"100",price:279.99,capMat:"PBT",wrist:true,material:"alu",screen:lcd,knob:{r:.42,h:.4,grip:"fine",col:"metal"},look:{u:"center",e:"round",b:"none"},
    info:t("Lleva un Stream Deck de Elgato en lugar del numérico: doce teclas LCD, pantalla y dos ruedas.","An Elgato Stream Deck replaces the number pad: twelve LCD keys, a display and two dials.")},
    [Black,White],[C("MLX Pulse","L",{travel:4,stem:"#e9a24a"})],"label flip cable",["alu","gasket",3,1],{w:448,d:159,h:42,g:1392,hs:"3/5",poll:8000,mount:"gasket",soft:"iCUE + Stream Deck",src:[co+"ch-912a31i-es/galleon-100-sd-stream-deck-integrated-mechanical-keyboard-es-ch-912a31i-es"]});
  {
    const light=tint("#9a979f","#ffffff","esc bksp tab caps lshift rshift lctrl lwin lalt fn ralt menu rctrl backslash"),pale=tint("#dddbe2","#55535a","space enter");
    brandBoard("Corsair","CLIPPER PRO MINI 60",{line:"compact",...cor,size:"60",price:69.99,capMat:"ABS",look:{u:"center",e:"round",b:"none"},
      info:t("60% magnético a 8 kHz con protección IP57 contra agua y polvo.","Magnetic 60% at 8 kHz with IP57 water and dust protection.")},[["Black",K,TH_GAME,{...light,...pale}]],
      [C("MGX Hyperdrive Core","HE",{travel:4,stem:"#e8e8ea"})],"label flip",["steel","integrated",1,1],{w:294,d:103,h:31,g:414,hs:"no",poll:8000,soft:"iCUE · Web Hub",src:[co+"ch-979101j-es/clipper-pro-mini-60-hall-effect-gaming-keyboard-es-ch-979101j-es"]})
  }

  /* ---------- Ducky ---------- */
  const du="https://ducky.global/products/",duck={shop:"ducky.global",us:1,profile:"oem",capMat:"PBT",line:"classic"},X=n=>F("Cherry","MX "+n);
  brandBoard("Ducky","Zero 6108",{...duck,size:"100",price:usd(99.99),look:{u:"left",e:"round",ind:"arrows",bs:"printed"},
    info:t("99,99 $. Trimodo y hot-swap, 108 teclas.","$99.99. Tri-mode and hot-swap, 108 keys.")},BW(),[X("Brown"),X("Red")],"ducky double dip",["steel","integrated",2,1],{w:435,d:135,h:40,g:1200,conn:"tri",hs:"3/5",poll:1000,src:[du+"zero-6108"]});
  brandBoard("Ducky","One 2 Pro Mini RGB",{...duck,size:"60",price:usd(79.99),look:{u:"left",e:"round",bs:"printed"},
    info:t("79,99 $. Se vende con trece switches distintos de Cherry, Kailh y Gateron; aquí van los más comunes.","$79.99. Sold with thirteen Cherry, Kailh and Gateron switches; the most common ones are listed here.")},
    [["Black",K,TH_GAME],["Blackout",K,TH("#1d1e21","#2f3035","#1d1e21","#2f3035","#1d1e21","#2f3035")],["White",W,TH_GAME_W]],[X("Brown"),X("Red"),X("Blue"),X("Silent Red"),F("Kailh","Box White","C"),F("Gateron","Yellow")],"ducky double dip",["steel","tray",1,0],
    {w:302,d:108,h:40,g:590,hs:"no",poll:1000,src:[du+"one-2-pro-mini-rgb"]});
  {
    const blue=()=>tint("#7cc8dc","#20353c","esc bksp enter "+ARROW_IDS),D=(n,ty,c)=>S("Ducky",n,ty,{stem:c,housing:"c"});
    const g="#77797a",m="#4c4d4f";
    brandBoard("Ducky","Cushion 98",{...duck,size:"98s",price:usd(159.99),material:"alu",profile:"cherry",legStyle:"print",legendPos:"corner",look:{u:"left",e:"chamfer"},line:"keyQ",
      info:t("159,99 $. Aluminio con montaje acolchado y switches silenciosos.","$159.99. Aluminium case with a cushioned mount and silent switches.")},
      [["Nickel","#77706d",TH(g,"#f0f0f0",m,"#f0f0f0","#7cc8dc","#20353c"),blue()],["Silver","#c3c4c6",TH("#f1f0ec","#3a3b3e","#b9bcc2","#3a3b3e","#7cc8dc","#20353c"),blue()]],
      [D("Silent Red","SL","#d8393c"),D("Silent Green","ST","#4a9a5c")],"ducky double dip",["pc","gasket",3,1],{w:386.16,d:147.07,h:41.74,g:1216,conn:"tri",hs:"3/5",bat:4200,poll:2000,mount:"gasket",fw:"QMK/VIA",soft:"VIA (web)",src:[du+"cushion-98"]})
  }
  {
    const beige="#e7e2d3",brown="#b5aba3";
    brandBoard("Ducky","Origin",{...duck,size:"100",price:usd(59.99),rgb:false,legStyle:"print",legendPos:"corner",profile:"cherry",look:{u:"left",e:"sharp"},
      info:t("59,99 $ (64,99 $ con algunos switches). Sin luz, con cable, 108 teclas.","$59.99 ($64.99 with some switches). No lighting, wired, 108 keys.")},
      [["Phantom Black",K,TH("#35363b","#7d8087","#2b2c30","#7d8087","#2b2c30","#7d8087")],["Vintage","#dcd8cd",TH(beige,"#4a4641",brown,"#3c3833",brown,"#3c3833"),tint(brown,"#3c3833","f5 f6 f7 f8 extra1 extra2 extra3 extra4 kpslash kpstar kpminus numlk kpplus kpenter")]],
      [X("Brown"),X("Red"),X("Blue"),X("Black"),X("Silent Red")],"ducky double dip",["steel","tray",1,0],{w:440,d:140,h:41,g:1300,hs:"no",poll:1000,src:[du+"ducky-origin-phantom-black",du+"ducky-origin-vintage"]})
  }
  {
    const mini=PRESETS.find(([b,n])=>b==="Ducky"&&n==="One X Mini Wireless")[2].sw;
    brandBoard("Ducky","One X Wireless",{size:"100",price:199,profile:"oem",capMat:"PBT",line:"classic",look:{u:"left",e:"sharp"},
      info:t("Inductivo, con actuación ajustable tecla a tecla. La marca no da precio en su web: el que se ve es aproximado.","Inductive, with per-key adjustable actuation. The brand lists no price, so the one shown is approximate.")},
      BW(),[{...mini}],"ducky double dip",["steel","gasket",3,1],{w:452,d:150,h:41,g:1605,conn:"tri",hs:"no",poll:8000,src:[du+"one-x-wireless"]})
  }
  {
    const navy="#3f6296",blueKeys=()=>tint(navy,"#f2f4f8","esc enter space kpenter "+ARROW_IDS),tB=TH("#25262a","#eceef1","#25262a","#eceef1",navy,"#f2f4f8");
    const kn={r:.46,h:.36,grip:"smooth",col:"#17181b",mat:"plastic",face:"dish"},ktt=[F("KTT","Wine Red","L",{stem:"#7d2433"}),F("KTT","Baby","L",{stem:"#9fd0ea"})],he=[S("Haimu","HE · Ducky OK","HE",{stem:"#8f7bd0"})];
    for(const [n,size,w,d,h,g,pm,phe] of [["65","65k",336,119,40.8,830,69.99,79.99],["75","75k",337,142,43.2,1015,79.99,89.99],["98","98k",394,143,41.5,1236,89.99,99.99]]){
      const dim={w,d,h,g},us=v=>String(v).replace(".",",")+" $";
      brandBoard("Ducky","OK-M "+n,{...duck,size,price:usd(pm),knob:kn,look:{u:"left",e:"round"},line:"soft",profile:"cherry",
        info:t(us(pm)+". Trimodo, montaje gasket y hot-swap.","$"+pm+". Tri-mode, gasket mount and hot-swap.")},[["Black Blue",navy,tB,blueKeys()],["Black",K,TH_GAME]],ktt,"ducky double dip",["pc","gasket",3,1],
        {...dim,conn:"tri",hs:"3/5",mount:"gasket",fw:"QMK/VIA",soft:"VIA (web)",poll:1000,src:[du+"ok-m"]});
      brandBoard("Ducky","OK-HE "+n,{...duck,size,price:usd(phe),knob:kn,look:{u:"left",e:"round"},line:"soft",
        info:t(us(phe)+". Magnético con cable a 8 kHz y Rapid Trigger.","$"+phe+". Wired magnetic board at 8 kHz with Rapid Trigger.")},[["Black","#3b3c40",TH_GAME]],he,"ducky double dip",["pc","gasket",3,1],
        {...dim,hs:"he",poll:8000,mount:"gasket",src:[du+"ok-he"]})
    }
    const gold=TH("#27303f","#d3b06a","#1f2024","#d3b06a","#1f2024","#d3b06a"),naz=[X("Brown"),X("Red"),X("Blue"),X("Speed Silver"),X("Silent Red")];
    const inf=p=>t(us2(p)+". Edición Líneas de Nazca: azul marino y negro con leyendas doradas.","$"+p+". Nazca Lines edition: navy and black with gold legends."),us2=v=>String(v).replace(".",",")+" $";
    brandBoard("Ducky","One 3 Pro Nazca",{...duck,size:"100",price:usd(159.99),profile:"cherry",legendPos:"corner",info:inf(159.99),look:{u:"left",e:"chamfer"}},[["Nazca Line","#2c2e33",gold,tint("#27303f","#d3b06a","space enter")]],naz,"ducky double dip",["steel","gasket",3,1],
      {w:450,d:140,h:40,g:1250,hs:"3/5",poll:1000,src:[du+"one-3-pro"]});
    brandBoard("Ducky","One 3 Pro Nazca 60",{...duck,size:"60",price:usd(119.99),profile:"cherry",legendPos:"corner",info:inf(119.99),look:{u:"left",e:"chamfer"}},[["Nazca Line","#2c2e33",gold,tint("#27303f","#d3b06a","space enter")]],naz,"ducky double dip",["steel","gasket",3,1],
      {w:310,d:110,h:40,g:650,hs:"3/5",poll:1000,src:[du+"one-3-pro"]})
  }

  /* ---------- HyperX ---------- */
  const hx="https://hyperx.com/products/",hy={ks:"gaming",capMat:"PBT"},hRed=F("HyperX","Red de serie"),hAqua=F("HyperX","Aqua de serie","T");
  brandBoard("HyperX","Alloy Rise 75",{...hy,size:"75k",price:169.99,shop:"pccomponentes.com",knob:{r:.4,h:.4,grip:"fine",col:"#2b2c30"},look:{u:"left",e:"round"},line:"soft",
    info:t("75% con rueda, montaje gasket, hot-swap y 8 kHz. La placa superior y el logo se cambian con imanes.","75% with a dial, gasket mount, hot-swap and 8 kHz. The top plate and badge are magnetic and swappable.")},
    [["Black",K,TH_GAME]],[hRed],"label double",["steel","gasket",3,1],{w:330.8,d:142.2,h:48.9,g:943,hs:"3/5",poll:8000,mount:"gasket",soft:"NGENUITY",src:[hx+"hyperx-alloy-rise-75-mechanical-gaming-keyboard"]});
  brandBoard("HyperX","Alloy Rise",{...hy,size:"100",price:199.99,shop:"pccomponentes.com",knob:{r:.42,h:.4,grip:"fine",col:"#2b2c30"},look:{u:"left",e:"round",b:"arrows",bt:"HX",bs:"black"},line:"soft",
    info:t("El Alloy Rise de tamaño completo, con tres botones multimedia y rueda.","Full-size Alloy Rise with three media buttons and a dial.")},
    [["Black",K,TH_GAME]],[hRed],"label double",["steel","gasket",3,1],{w:454.5,d:142.2,h:48.9,g:1311,hs:"3/5",poll:8000,mount:"gasket",soft:"NGENUITY",src:[hx+"hyperx-alloy-rise-mechanical-gaming-keyboard"]});
  const alloy={...hy,material:"alu",floating:true,line:"float",look:{u:"center",e:"sharp",b:"none"}};
  brandBoard("HyperX","Alloy Origins 65",{...alloy,size:"65",price:usd(114.99),shop:"hyperx.com",us:1,info:t("114,99 $. 65% de aluminio con cable. La marca no publica sus medidas en la ficha.","$114.99. Wired aluminium 65%. The product page lists no dimensions.")},
    [["Black",K,TH_GAME]],[hRed,hAqua],"label double",["alu","integrated",0,0],{hs:"no",poll:1000,soft:"NGENUITY",src:[hx+"hyperx-alloy-origins-65"]});
  brandBoard("HyperX","Alloy Origins",{...alloy,size:"100",price:119,shop:"maxgaming.com",info:t("El Alloy Origins de tamaño completo, en aluminio y con cable.","The full-size Alloy Origins, aluminium and wired.")},
    [["Black",K,TH_GAME]],[hRed,hAqua],"label double",["alu","integrated",0,0],{hs:"no",poll:1000,soft:"NGENUITY",src:[hx+"hyperx-alloy-origins-mechanical-gaming-keyboard"]});
  {
    const o2={...hy,look:{u:"left",e:"round"},line:"resin"};
    brandBoard("HyperX","Origins 2 65",{...o2,size:"65",price:98.99,shop:"pccomponentes.com",info:t("65% hot-swap con carcasa translúcida ahumada.","Hot-swap 65% with a smoked translucent case.")},
      [["Black","#222327",TH_GAME]],[S("HyperX","Linear Red","L",{pre:1.8,force:45,travel:3.8,stem:"#d8393c"})],"label double",["steel","gasket",2,1],{w:323.7,d:114,h:42.9,hs:"3/5",poll:8000,soft:"NGENUITY",src:[hx+"hyperx-origins-2-65-gaming-keyboard"]});
    brandBoard("HyperX","Origins 2 Pro 65",{...o2,size:"65",price:usd(149.99),shop:"hyperx.com",us:1,info:t("149,99 $. El Origins 2 65 con switches magnéticos y Rapid Trigger.","$149.99. The Origins 2 65 with magnetic switches and Rapid Trigger.")},
      [["Black","#222327",TH_GAME]],[S("HyperX","Magnetic","HE",{travel:4,stem:"#b7bcc6"})],"label double",["steel","gasket",2,1],{w:323.7,d:114,h:42.9,hs:"he",poll:8000,soft:"NGENUITY",src:[hx+"hyperx-origins-2-pro-65-gaming-keyboard"]});
    brandBoard("HyperX","Origins 2 1800",{...o2,size:"98s",price:126.32,shop:t("pccomponentes.com, versión AZERTY","pccomponentes.com, AZERTY version"),info:t("Formato 1800: numérico completo en menos ancho. 139,99 $ en la web de la marca.","1800 layout: a full number pad in less width. $139.99 on the brand's site.")},
      [["Black","#222327",TH_GAME]],[S("HyperX","Linear Red","L",{pre:1.8,force:45,travel:3.8,stem:"#d8393c"})],"label double",["steel","gasket",2,1],{w:387.9,d:139.7,h:45.9,g:953,hs:"3/5",poll:8000,soft:"NGENUITY",src:[hx+"hyperx-origins-2-1800-gaming-keyboard"]})
  }

  /* ---------- SteelSeries ---------- */
  {
    const ss="https://steelseries.com/gaming-keyboards/",omni=S("SteelSeries","OmniPoint 3.0","HE",{force:45,travel:4,stem:"#8fc7ef",housing:"c",note:"Actuación ajustable 0,1–4,0 mm."});
    const cfg={ks:"gaming",capMat:"PBT",floating:true,material:"alu",screen:{px:"oled",r:.05},knob:{t:"roller",w:.62,d:.4,col:"metal"}},smoke=TH("#4a4546","#ffffff","#4a4546","#ffffff","#4a4546","#ffffff"),jel={capMat:"JEL"};
    brandBoard("SteelSeries","Apex Pro Gen 3",{...cfg,size:"100",price:266.27,shop:"pccomponentes.com",wrist:true,look:{u:"left",e:"round"},line:"float",
      info:t("Tamaño completo con OmniPoint 3.0, pantalla OLED, rodillo y reposamuñecas.","Full size with OmniPoint 3.0, OLED display, roller and wrist rest.")},
      [["Black",K,TH_GAME]],[omni],"label flip cable",["alu","integrated",2,1],{w:437,d:139,h:41,g:1403,hs:"no",poll:1000,soft:"SteelSeries GG",src:[ss+"apex-pro-gen-3"]});
    brandBoard("SteelSeries","Apex Pro TKL Gen 3",{...cfg,size:"tklk",price:269.99,wrist:true,look:{u:"left",e:"round"},line:"float",
      info:t("Precio aproximado: no hemos podido confirmar uno estable en España. Steel y Cyber llevan teclas ahumadas translúcidas.","Approximate price: we couldn't confirm a stable one in Spain. Steel and Cyber use smoked translucent keycaps.")},
      [["Black",K,TH_GAME],["White",W,TH_GAME_W],["Steel","#5d5349",smoke,{},jel],["Cyber","#a5d01b",smoke,{},jel]],[omni],"label flip cable",["alu","integrated",2,1],{w:355,d:129,h:42,g:974,hs:"no",poll:1000,soft:"SteelSeries GG",src:[ss+"apex-pro-tkl-gen-3"]});
    const {screen,knob,...mini}=cfg;
    brandBoard("SteelSeries","Apex Pro Mini Gen 3",{...mini,size:"60",price:217,shop:"pccomponentes.com",look:{u:"left",e:"round"},line:"float",info:t("60% con OmniPoint 3.0 y cable USB-C desmontable.","60% with OmniPoint 3.0 and a detachable USB-C cable.")},
      [["Black",K,TH_GAME]],[omni],"label flip cable",["alu","integrated",2,1],{w:293,d:103,h:40.3,g:543,hs:"no",poll:1000,soft:"SteelSeries GG",src:[ss+"apex-pro-mini-gen-3"]})
  }

  /* ---------- Razer ---------- */
  {
    const rz="https://www.razer.com/es-es/gaming-keyboards/",ms=id=>"https://mysupport.razer.com/app/answers/detail/a_id/"+id,RZ=(n,ty,x)=>F("Razer",n,ty,x);
    const green=RZ("Green","C"),orange=RZ("Orange","T"),yellow=RZ("Yellow","L"),cfg={ks:"razer",shop:"razer.com"};
    brandBoard("Razer","BlackWidow V4 Pro",{...cfg,size:"100",price:269.99,capMat:"ABS",wrist:true,floating:true,sideLight:true,material:"alu",knob:{r:.46,h:.4,grip:"knurl",col:"#8d9097"},look:{u:"left",e:"sharp",ind:"arrows",bs:"printed"},line:"float",
      info:t("Cinco teclas macro a la izquierda, tres en el lateral, dos ruedas y luz por el borde.","Five macro keys on the left, three on the side, two dials and edge lighting.")},
      BW(),[green,yellow,orange],"razer double",["alu","integrated",2,0],{w:466,d:152.5,h:43.9,g:1639,hs:"no",poll:8000,soft:"Razer Synapse",src:[rz+"razer-blackwidow-v4-pro",ms(9704)]});
    brandBoard("Razer","BlackWidow V4 X",{...cfg,size:"100",price:126.99,capMat:"ABS",floating:true,material:"alu",media:true,strip:[{t:"roller",x:-1.3,w:2.2,col:"#3b3d43",grip:"smooth"}],look:{u:"center",e:"sharp",b:"none"},line:"float",
      info:t("Seis teclas macro a la izquierda y rodillo multimedia. Sin reposamuñecas.","Six macro keys on the left and a media roller. No wrist rest.")},
      [["Black",K,TH_GAME,Object.fromEntries([1,2,3,4,5,6].map(i=>["macro"+i,{...own(Black),txt:"M"+i}]))]],[yellow,green],"razer double",["alu","integrated",1,0],{w:466,d:152.5,h:43.9,g:1136.3,hs:"no",poll:1000,soft:"Razer Synapse",src:[rz+"razer-blackwidow-v4-x",ms(13223)]});
    brandBoard("Razer","BlackWidow V4 Pro 75%",{...cfg,size:"75s",price:349.99,capMat:"PBT",wrist:true,sideLight:true,material:"alu",screen:{px:"oled",r:.06},knob:{r:.38,h:.34,grip:"knurl",col:"#55585f"},look:{u:"center",e:"sharp",t:2},line:"alloy",
      info:t("75% inalámbrico hot-swap con pantalla OLED, rueda y luz por el borde. Razer da 382 × 159,6 mm contando la luz.","Wireless hot-swap 75% with OLED display, dial and edge lighting. Razer lists 382 × 159.6 mm including the glow.")},
      BW(),[orange],"razer double radio",["fr4","gasket",3,1],{h:39.6,g:1247,conn:"tri",hs:"3/5",bat:4200,poll:4000,mount:"gasket",soft:"Razer Synapse",src:[rz+"razer-blackwidow-v4-pro-75",ms(14583)]});
    brandBoard("Razer","Huntsman V3 Pro 8KHz",{...cfg,size:"100",price:279.99,capMat:"PBT",wrist:true,floating:true,material:"alu",knob:{r:.62,h:.44,grip:"knurl",col:"#3b3d43"},look:{u:"left",e:"chamfer",b:"none"},line:"float",
      info:t("Óptico analógico de tamaño completo con Rapid Trigger, rueda y reposamuñecas. Medidas del V3 Pro normal.","Full-size analog optical board with Rapid Trigger, dial and wrist rest. Dimensions are those of the standard V3 Pro.")},
      [["Black",K,TH_GAME]],[RZ("Analog Optical Gen-2","AO",{force:40,travel:4,pre:null,note:"Actuación ajustable 0,1–4,0 mm."})],"razer double",["alu","integrated",1,0],{w:445,d:139,h:39,g:880,hs:"no",poll:8000,soft:"Razer Synapse",src:[rz+"razer-huntsman-v3-pro-8khz",ms(13671)]});
    brandBoard("Razer","Huntsman V3 HE Magnetic Tenkeyless 8KHz",{...cfg,size:"tkl",price:149.99,capMat:"PBT",floating:true,material:"alu",look:{u:"left",e:"chamfer",b:"arrows",bt:"RAZER",bs:"black"},line:"float",
      info:t("TKL magnético con chapa cepillada. Medidas de TechRadar.","Magnetic TKL with a brushed top. Dimensions from TechRadar.")},
      [["Black","#2a2b2e",TH_GAME]],[S("Razer","Magnetic HE","HE",{force:40,travel:4,stem:"#5ec46a",note:"Actuación ajustable 0,1–4,0 mm."})],"razer double",["alu","integrated",2,0],{w:361,d:139,h:40,hs:"he",poll:8000,soft:"Razer Synapse",src:[rz+"razer-huntsman-v3-he-magnetic-8khz"]});
    const lp=(n,ty,c)=>S("Razer",n+" Low-profile",ty,{travel:2.8,stem:c});
    brandBoard("Razer","BlackWidow V4 Low-Profile TKL HyperSpeed",{...cfg,size:"tklk",price:189.99,profile:"low",capMat:"PBT",floating:true,material:"alu",knob:{t:"roller",w:1.7,d:.4,col:"#3b3d43",grip:"smooth"},look:{u:"center",e:"sharp",f:18.5,a:3,t:2,b:"tc",bt:"RAZER",bs:"black"},line:"thin",
      info:t("TKL inalámbrico de perfil bajo, 18,5 mm por delante y hasta 980 h de batería. Razer no publica el ancho ni el fondo.","Wireless low-profile TKL, 18.5 mm at the front and up to 980 h of battery. Razer doesn't publish its width or depth.")},
      [["Black","#222327",TH_GAME]],[lp("Green","C","#43a047"),lp("Orange","T","#fb8c00"),lp("Yellow","L","#fdd835")],"razer double radio",["alu","integrated",2,1],{conn:"tri",hs:"no",poll:1000,soft:"Razer Synapse",src:[rz+"razer-blackwidow-v4-low-profile-tenkeyless-hyperspeed"]});
    brandBoard("Razer","DeathStalker V2 Pro TKL",{...cfg,size:"tklk",price:159.99,profile:"low",capMat:"ABS",floating:true,material:"alu",knob:{t:"roller",w:1.5,d:.4,col:"#3b3d43",grip:"smooth"},look:{u:"center",e:"sharp",f:12,a:3,t:2},line:"thin",
      info:t("Óptico de perfil bajo e inalámbrico, con rodillo y hasta 50 h de batería.","Wireless low-profile optical board with a roller and up to 50 h of battery.")},
      BW(),[{...S("Razer","Low-profile Optical Linear (Red)","L",{force:45,travel:2.8,pre:1.2,stem:"#d8393c"}),optical:1},{...S("Razer","Low-profile Optical Clicky (Purple)","C",{force:50,travel:2.8,pre:1.5,stem:"#8f5bd0"}),optical:1}],"razer double",["alu","integrated",1,0],
      {w:357,d:139,h:26,g:744,conn:"tri",hs:"no",poll:1000,soft:"Razer Synapse",src:[rz+"razer-deathstalker-v2-pro-tenkeyless",ms(6116)]})
  }

  /* ---------- ASUS ROG ---------- */
  {
    const ro="https://rog.asus.com/keyboards/keyboards/",cfg={ks:"gaming",capMat:"PBT"},A=(n,ty,x)=>S("ASUS ROG",n,ty,x);
    const rogRed=["Red","#c8141c",TH("#d41a22","#ffffff","#d41a22","#ffffff","#d41a22","#ffffff")];
    brandBoard("ASUS ROG","Falchion Ace HFX",{...cfg,size:"65",price:232.99,shop:"pccomponentes.com",look:{u:"left",e:"chamfer"},line:"compact",
      info:t("65% magnético a 8 kHz con barra de luz y panel táctil en el borde trasero.","Magnetic 65% at 8 kHz with a light bar and a touch panel on the rear edge.")},
      [["Black",K,TH_GAME]],[A("HFX Magnetic","HE",{travel:3.5,stem:"#d8393c"})],"label double",["steel","gasket",3,1],{w:315,d:115,h:35,g:643,hs:"no",poll:8000,soft:"Armoury Crate",src:[ro+"compact/rog-falchion-ace-hfx/spec/"]});
    brandBoard("ASUS ROG","Strix Scope II 96 Wireless",{...cfg,size:"98k",price:220.27,shop:t("pccomponentes.com, versión francesa","pccomponentes.com, French version"),wrist:true,floating:true,material:"alu",knob:{t:"roller",w:.6,d:.5,col:"#55585f",grip:"flute"},look:{u:"left",e:"chamfer"},line:"alloy",
      info:t("96% trimodo hot-swap con reposamuñecas, rodillo multifunción y placa con el logo ROG.","Tri-mode hot-swap 96% with wrist rest, multi-function roller and ROG logo plate.")},
      [["Black",K,TH_GAME],["Moonlight White","#e6e7e9",TH_GAME_W]],[A("NX Snow","L",{force:40,pre:1.8,travel:3.6,stem:"#eef2f6"}),A("NX Storm","C",{force:45,pre:1.8,travel:3.6,stem:"#5a7fb5"})],"label double",["steel","integrated",3,1],
      {w:377,d:131,h:40,g:1012,conn:"tri",hs:"3/5",poll:1000,soft:"Armoury Crate",src:[ro+"compact/rog-strix-scope-ii-96-wireless/spec/"]});
    brandBoard("ASUS ROG","Falchion Ace 75 HE",{...cfg,size:"75k",price:311.2,shop:"pccomponentes.com",knob:{t:"roller",w:.8,d:.5,col:"metal",grip:"flute"},look:{u:"center",e:"chamfer"},line:"compact",
      info:t("75% magnético a 8 kHz con panel trasero iluminado y rodillo.","Magnetic 75% at 8 kHz with a lit rear panel and a roller.")},
      [["Black","#2b2c30",TH_GAME],["White","#e4e5e7",TH_GAME_W],rogRed],[A("HFX V2 Magnetic","HE",{travel:3.5,stem:"#d8393c"})],"label double",["steel","gasket",3,1],{w:320,d:145,h:35,hs:"he",poll:8000,soft:"Armoury Crate Gear Link",src:[ro+"compact/rog-falchion-ace-75-he/spec/"]})
  }
}
