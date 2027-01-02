// Teclados montados y bases que la comunidad compra y recomienda. Medidas y switches: ficha del fabricante o de la tienda
// enlazada en src. La distribución está medida sobre las fotos cenitales o el archivo de VIA (docs/controles.md);
// los colores son aproximados y los precios, orientativos.

/* ---------- distribuciones propias ---------- */
// Clave: "<tamaño> <marca modelo>". Cada función recibe las herramientas de measuredLayout (app.js).
const COMMUNITY_LAYOUTS=new Map(Object.entries({
  // TKL con F13 y fila F muy junta. El testigo va en la tapa, bajo la navegación.
  "tkl Wobkey Crush 80":t=>slimTkl(t,{f13:1,mark:dev("leds",17.35,3.5,.8,.5,{n:1})}),
  "tkl MCHOSE GX87":t=>slimTkl(t,{f13:1,mark:dev("leds",17.2,3.5,1,.5,{n:1})}),
  "tkl Wind Studio Wind X80":t=>slimTkl(t,{f13:1,mark:dev("plate",17.35,3.45,.8,.3,{col:"#b9bcc2"})}),
  "tkl AULA F87 Pro":t=>slimTkl(t,{mark:dev("leds",15.35,3.5,2.8,.5,{n:1})}),
  "tkl Keychron C3 Pro 8K":t=>slimTkl(t,{y:1.125}),
  "tkl KBDfans Tofu TKL R2":t=>slimTkl(t,{f13:0}),
  "tkl Geon F1-8X V2":t=>slimTkl(t,{f13:0}),
  "tklk Keychron Q3 HE":t=>{
    // La rueda ocupa el sitio de F13, como en el Q3 Pro.
    t.fRow();t.tklBlock(1.25);R(t.k,0,15.25,[["prtsc"],["scrlk"],["pause"]]);
    t.k.push(dev("knob",14,0,1,1),...lid([0,1,18.25,.25]));return t.done(18.25,6.25)
  },
  "tklk Lemokey L3":t=>{
    // Columna izquierda atornillada con la rueda y cuatro teclas de macro; barra con testigos sobre las flechas.
    const x=1.75;t.wide(x);t.tklBlock(1.25,x);R(t.k,0,x+15.25,[["prtsc"],["scrlk"],["pause"]]);
    for(let i=0;i<4;i++)t.k.push({id:"extra"+(i+1),x:0,y:2+i*1.07,w:1,h:1});
    t.k.push(dev("knob",0,.1,1.1,1.1),dev("plate",x+15.25,3.42,3,.66),dev("leds",x+15.4,3.6,2.7,.3,{on:1,n:3}),...lid([1.1,0,.65,6.25]));
    return t.done(x+18.25,6.25)
  },
  "60 Luminkey Magger60 HE":t=>{
    alpha4(t.k,0,0,t.iso,2.75);escRow(t.k);
    R(t.k,4,0,[...BOT_FULL.slice(0,5),["fn",1.25],["menu",1.25],["rctrl",1.25]]);
    return t.done(15,5)
  },
  "65 Razer Reclusa X Mini 65%":t=>plain65(t,["del","pgup","pgdn","ins"]),
  "65 Typface Kafka HE":t=>plain65({...t,short:[...BOT_65.slice(0,4),["ralt",1.25],["rctrl",1.25]]},["del","pgup","pgdn","fn"],true),
  "65 Click Clack × Kochi Hummingbird68":t=>plain65(t,["ins","del","pgup","pgdn"]),
  "65 NuPhyX BH65":t=>plain65(t,["del","end","pgup","pgdn"]),
  "60 Qwertykeys QK60 HE":t=>{
    alpha4(t.k,0,0,t.iso,2.75);escRow(t.k);
    R(t.k,4,0,[...BOT_FULL.slice(0,5),["menu",1.25],["rctrl",1.25],["fn",1.25]]);
    return t.done(15,5)
  },
  "65 Qwertykeys Neo65":t=>plain65({...t,short:[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25]]},["del","pgup","pgdn","end"],true),
  "65 Qwertykeys Neo65 Sonic HE+":t=>plain65({...t,short:[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25]]},["del","pgup","pgdn","end"],true),
  "65 Wobkey Zen 65":t=>badge65(t,"#c9a35a"),
  "65 Smith + Rune Iron165 R2":t=>badge65(t,"#c3c6cc"),
  "65 NuPhy Halo65 V2":t=>plain65(t,["home","del","pgup","pgdn"],1),
  "65 MCHOSE Ace 68 Turbo":t=>plain65(t,["ins","del","pgup","pgdn"]),
  "65 Swagkeys Eave65 Plus":t=>plain65(t,["home","del","pgup","pgdn"],1),
  "65 CannonKeys Savage65":t=>plain65(t,["home","del","pgup","pgdn"],1),
  "65 MM Studio Class65 V3":t=>{
    // F1-F5 en una columna aparte a la izquierda.
    const x=1.6;alpha4(t.k,x,0,t.iso,1.75);escRow(t.k);t.column(0,0,"f1","f2","f3","f4","f5");
    t.column(x+15.6,0,"del","pgup","pgdn");R(t.k,3,x+14,[["up"]]);R(t.k,4,x,[...t.short,.5,...t.arrows]);
    t.k.push(...lid([1,0,.6,5],[x+12.5,4,.5,1]));return t.done(x+16.6,5)
  },
  "65 Wuque Studio Ikki68 Aurora R2":t=>{
    alpha4(t.k,0,0,t.iso,1.75);escRow(t.k);
    R(t.k,0,15.4,[["home"],["pgup"]]);R(t.k,1,15.4,[["end"],["pgdn"]]);R(t.k,3,14,[["fn"]]);R(t.k,3,15.4,[["up"]]);
    R(t.k,4,0,[...BOT_65.slice(0,4),["ralt",1.25],["rwin",1.25],["rctrl",1.5]]);R(t.k,4,14.4,t.arrows);
    t.k.push(dev("plate",15.4,2,2,1,{col:"case"}));return t.done(17.4,5)
  },
  "65 Qwertykeys Neo70":t=>{
    // TKL sin fila F.
    alpha4(t.k,0,0,t.iso,2.75);escRow(t.k);R(t.k,0,15.25,[["ins"],["home"],["pgup"]]);R(t.k,1,15.25,[["del"],["end"],["pgdn"]]);
    R(t.k,3,16.25,[["up"]]);R(t.k,4,0,BOT_FULL);R(t.k,4,15.25,t.arrows);return t.done(18.25,5)
  },
  "65k Meletrix Zoom65 V2.5":t=>knob65(t),
  "65k Royal Kludge R65":t=>knob65(t,dev("leds",12.5,4,.5,1,{n:3})),
  "65k Keychron Q65 Max":t=>{
    // Columna izquierda con la rueda y cuatro teclas M; flechas y navegación separadas del bloque principal.
    const x=1.5;alpha4(t.k,x,0,t.iso,1.75);escRow(t.k);t.column(0,1,"macro1","macro2","macro3","macro4");
    t.column(x+15.75,0,"del","home","pgup","pgdn");R(t.k,3.25,x+14.4,[["up"]]);R(t.k,4,x,BOT_65);R(t.k,4.25,x+13.4,t.arrows);
    t.k.push(dev("knob",0,0,1,1));return t.done(18.25,5.25)
  },
  "75 Shortcut Studio Bridge75":t=>even75(t,["home","pgup","pgdn","end"]),
  "75 Varmilo Minilo VXT81":t=>{
    // Fn está en la columna derecha; junto al espacio van Alt y Control.
    const out=even75(t,["ins","pgup","pgdn","fn"]);out.keys.find(k=>k.id==="fn"&&k.y>5).id="ralt";return out
  },
  "75 Realforce RC1":t=>{
    t.fRow(["del"]);alpha4(t.k,0,1.25,t.iso,1);tightShift(t.k,4.25);
    R(t.k,4.25,13,[["up"],["fn"]]);R(t.k,5.25,0,[...BOT_65.slice(0,4),["ralt"],["rctrl"],...t.arrows]);
    t.k.push(...lid([13.75,0,.25,1],[0,1,15,.25]));return t.done(15,6.25)
  },
  "75 Lofree Flow 2 84":t=>{
    // Franja lisa de la carcasa a la derecha de las teclas.
    full75(t,["ins","del"],["home","end","pgup","pgdn"]);t.k.push(...lid([16,0,1.35,6]));return t.done(17.35,6)
  },
  "75 Keychron K3 Max":t=>{full75(t,["del","ins"],["home","end","pgup","pgdn"]);return t.done(16,6)},
  "75k NuPhy Air75 V3":t=>{full75(t,["del"],["pgup","pgdn","home","end"]);t.k.push(dev("knob",15,0,1,1));return t.done(16,6)},
  "75k NuPhy Kick75":t=>{
    t.fRow(["del"]);t.block75(["home","pgup","pgdn"],{two:1});
    t.k.push(dev("knob",15,0,1,1),...lid([13.75,0,.25,1],[0,1,16,.25],[15,4.25,1,1],[12.5,5.25,.5,1]));return t.done(16,6.25)
  },
  "75k Epomaker Galaxy70":t=>{
    // Navegación en dos columnas, como un TKL recortado.
    const y=1.25;t.wide(0);R(t.k,0,15.4,[["prtsc"]]);alpha4(t.k,0,y,t.iso,2.75);
    R(t.k,y,15.4,[["home"],["pgup"]]);R(t.k,y+1,15.4,[["del"],["pgdn"]]);
    R(t.k,4.2,15.3,[["up"]]);R(t.k,5.25,0,[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25],["rctrl",1.25]]);R(t.k,5.25,14.3,t.arrows);
    t.k.push(dev("knob",16.4,0,1,1),dev("leds",15.4,3.35,2,.3,{n:1}));return t.done(17.4,6.25)
  },
  "75k Epomaker HE75 V2 TMR":t=>{
    t.fRow();t.block75(["del","pgup","pgdn"],{two:1,x:15.2,ax:13.2});
    t.k.push(dev("plate",14.1,0,2.1,1),dev("knob",14.95,0,1,1,{on:1}),dev("leds",15.2,4.25,1,1,{n:1}),...lid([0,1,16.2,.25]));return t.done(16.2,6.25)
  },
  "75k Luminkey Luminkey75 V2":t=>{
    t.fRow(["del"]);t.block75(["pgup","pgdn","menu"],{x:15.6,ax:13.2,dy:.2});
    t.k.push(dev("knob",15.45,0,1.15,1),...lid([13.75,0,.25,1],[0,1,16.6,.25],[15.2,4.25,1.4,1.1]));return t.done(16.6,6.5)
  },
  "75s Epomaker RT82":t=>{
    t.fRow();t.block75(["home","del","pgup","pgdn"],{two:1});
    t.k.push(dev("screen",14.05,0,1.95,1),...lid([0,1,16,.25],[12.5,5.25,.5,1]));return t.done(16,6.25)
  },
  "75s Royal Kludge M75":t=>{
    t.fRow(["del"]);t.block75(["home","pgup","pgdn"],{x:15.5,ax:13.2,dy:.15});
    t.k.push(dev("knob",15.5,0,1,1),dev("leds",15,1.25,.5,2.9,{n:3}),dev("screen",15.5,4.35,1,.95),...lid([0,1,16.5,.25]));return t.done(16.5,6.4)
  },
  "75s Womier SK80":t=>{
    t.fRow();t.block75(["ins","del","pgup","pgdn"],{x:15.5,ax:13.2,dy:.15});
    t.k.push(dev("screen",14.3,0,2.2,1),dev("leds",15,1.25,.5,2.9,{n:3}),...lid([0,1,16.5,.25]));return t.done(16.5,6.4)
  },
  "75s KBDfans Athena75":t=>{
    // Pantalla cuadrada con marco metálico, tecla en la esquina y pulsador sobre las flechas.
    t.fRow();R(t.k,0,15,[["prtsc"]]);t.block75(["del","pgup","pgdn"],{two:1});
    t.k.push(dev("screen",13.88,0,1.1,1),dev("btn",15.1,4.4,.8,.7,{col:"#c9a35a",mat:"metal"}),...lid([0,1,16,.25],[12.5,5.25,.5,1]));return t.done(16,6.25)
  },
  "75s Meletrix Zoom75":t=>{
    t.fRow();t.block75(["del","pgup","pgdn"],{two:1});
    t.k.push(dev("screen",14,0,1.95,1),...lid([13.75,0,.25,1],[0,1,16,.25],[15,4.25,1,1],[12.5,5.25,.5,1]));return t.done(16,6.25)
  },
  "75s CannonKeys Satisfaction75 R2":t=>{
    // OLED en la esquina y rueda de latón justo debajo, sobre la columna de navegación.
    t.fRow(["f13"]);alpha4(t.k,0,1.25,t.iso,1.75);t.column(15.6,2.25,"del","pgup","pgdn");
    R(t.k,4.4,14.5,[["up"]]);R(t.k,5.25,0,BOT_65);R(t.k,5.5,13.5,t.arrows);
    t.k.push(dev("screen",15.1,.1,1.5,.8),dev("knob",15.6,1.2,1,1),...lid([13.75,0,.25,1]));return t.done(16.6,6.5)
  },
  "75 Wind Studio Z75":t=>{
    t.fRow(["f13"]);R(t.k,0,15.5,[["prtsc"]]);t.block75(["del","pgup","pgdn"],{two:1,x:15.5});
    t.k.push(dev("plate",15.55,4.35,.9,.5),dev("leds",15.65,4.35,.7,.5,{on:1,n:1}),...lid([13.75,0,.25,1],[0,1,16.5,.25],[12.5,5.25,.5,1]));return t.done(16.5,6.25)
  },
  "98k AULA F99":t=>{
    t.fRow(["del"]);R(t.k,0,15.4,[["home"],["end"],["pgup"],["pgdn"]]);numpad99(t,1.25);return t.done(19.4,6.4)
  },
  "98k Lofree Block 98":t=>{
    // Banda trasera lisa con dos ruedas naranjas. Entre Esc y F1 hay un pulsador.
    const y=1.45;t.wide(0,y);R(t.k,y,15.4,[["del"],["ins"],["pgup"],["pgdn"]]);numpad99(t,y+1.25);
    t.k.push(dev("btn",1.15,y+.15,.7,.7,{round:1,col:"#8d8f84"}),dev("knob",16.05,.15,1.15,1.15),dev("knob",17.95,.15,1.15,1.15),...lid([0,0,16,1.45]));return t.done(19.4,y+6.4)
  },
  "98s Royal Kludge S98":t=>{
    R(t.k,0,0,[["esc"],.95,...t.f(1),.45,...t.f(5),.4,...t.f(9),.2,["del"]]);alpha4(t.k,0,1.25,t.iso,1.75);t.column(15,1.25,"home","pgup","pgdn");
    R(t.k,4.45,14.05,[["up"]]);R(t.k,5.25,0,BOT_65);R(t.k,5.45,13.05,t.arrows);pad4(t.k,16.4,1.25);
    t.k.push(dev("leds",1,0,.95,1,{n:3}),dev("screen",16.4,0,2.75,1),dev("knob",19.3,0,1.1,1),...lid([0,1,20.4,.25],[16.05,1.25,.34,5.2]));return t.done(20.4,6.45)
  },
  "98k Qwertykeys Neo98":neo98,
  "60 NuPhy Air60 V2":t=>{
    alpha4(t.k,0,0,t.iso,1);escRow(t.k);tightShift(t.k,3);
    R(t.k,3,13,[["up"],["del"]]);R(t.k,4,0,[...BOT_65.slice(0,4),["ralt"],["fn"],...t.arrows]);return t.done(15,5)
  },
  "60 HHKB Professional HYBRID Type-S":t=>hhkb(t,5),
  "60 KBDfans Agar":t=>hhkb(t,5),
  "60 HHKB Studio":t=>{
    // Palanca de puntero entre G, H y B, y tres botones de ratón bajo el espacio.
    hhkb(t,5);t.k.push(dev("btn",4.35,5.05,1.6,.68,{col:"case"}),dev("btn",5.95,5.05,2.1,.68,{col:"case"}),dev("btn",8.05,5.05,1.6,.68,{col:"case"}),dev("stick",6.57,2.82,.36,.36,{on:1}));
    return t.done(15,5.75)
  },
  "40 Epomaker TH40":t=>{
    // Espacio partido en dos barras con Fn en medio. No lleva Esc: la primera tecla es Tab.
    R(t.k,0,0,[["tab",1.25],...QR.slice(0,10),["bksp",1.5]]);R(t.k,1,0,[["caps",1.5],...AR.slice(0,9),["enter",2.25]]);
    R(t.k,2,0,[["lshift"],["slash"],...ZR.slice(0,9),["rshift",1.75]]);
    R(t.k,3,0,[["lctrl",1.25],["lwin"],["lalt",1.25],["space",2.25],["fn"],["space2",2.75],["ralt"],["menu"],["rctrl",1.25]]);return t.done(12.75,4)
  }
}));
// Con Shift izquierdo de 2u la fila entera se corre un cuarto de tecla.
function tightShift(k,y){for(const q of k)if(q.y===y)q.id==="lshift"?q.w-=.25:q.x-=.25}
function slimTkl(t,{y=1.25,f13=0,mark}={}){
  f13?t.fRow(["f13"]):t.wide(0);R(t.k,0,15.25,[["prtsc"],["scrlk"],["pause"]]);t.tklBlock(y);
  if(f13)t.k.push(...lid([13.75,0,.25,1],[0,1,18.25,.25]));
  if(mark)t.k.push(mark);
  return t.done(18.25,y+5)
}
function plain65(t,nav,two){
  alpha4(t.k,0,0,t.iso,1.75);escRow(t.k);t.column(15,0,...nav);R(t.k,3,14,[["up"]]);
  R(t.k,4,0,two?[...t.short,.5,...t.arrows]:[...BOT_65,...t.arrows]);
  if(two)t.k.push(...lid([12.5,4,.5,1]));
  return t.done(16,5)
}
// La chapa con el logo ocupa el sitio de la primera tecla de la columna derecha.
function badge65(t,col){
  alpha4(t.k,0,0,t.iso,1.75);escRow(t.k);t.column(15,1,"del","pgup","pgdn");R(t.k,3,14,[["up"]]);R(t.k,4,0,[...BOT_65,...t.arrows]);
  t.k.push(dev("plate",15,0,1,1,{col}));return t.done(16,5)
}
function knob65(t,mark=dev("blank",12.5,4,.5,1)){
  alpha4(t.k,0,0,t.iso,1.75);escRow(t.k);t.column(15,1,"del","pgup","pgdn");R(t.k,3,14,[["up"]]);R(t.k,4,0,[...t.short,.5,...t.arrows]);
  t.k.push(dev("knob",15,0,1,1),mark);return t.done(16,5)
}
// 75% con la fila F repartida en bloques separados media tecla.
function even75(t,nav){
  R(t.k,0,0,[["esc"],.5,...t.f(1),.5,...t.f(5),.5,...t.f(9),.5,["del"]]);t.block75(nav,{two:1});
  t.k.push(...lid([1,0,.5,1],[5.5,0,.5,1],[10,0,.5,1],[14.5,0,.5,1],[0,1,16,.25],[12.5,5.25,.5,1]));return t.done(16,6.25)
}
// 75% compacto: fila F pegada y sin huecos.
function full75(t,tail,nav){
  R(t.k,0,0,[["esc"],...t.f(1),...t.f(5),...t.f(9),["prtsc"],...tail.map(id=>[id])]);alpha4(t.k,0,1,t.iso,1.75);t.column(15,1,...nav);
  R(t.k,4,14,[["up"]]);R(t.k,5,0,[...BOT_65,...t.arrows])
}
// Bloque numérico de cuatro columnas con el 0 de 2u.
function pad4(k,x,y){
  R(k,y,x,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);R(k,y+1,x,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);R(k,y+2,x,[["kp4"],["kp5"],["kp6"]]);
  R(k,y+3,x,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);R(k,y+4,x,[["kp0",2],["kpdot"]])
}
// 98% compacto: las flechas ocupan el hueco del 0, que pasa a 1u.
function numpad99(t,y){
  const k=t.k,x=15.4;alpha4(k,0,y,t.iso,1.75);
  R(k,y,x,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);R(k,y+1,x,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);R(k,y+2,x,[["kp4"],["kp5"],["kp6"]]);
  R(k,y+3,x,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);R(k,y+4,x+1,[["kp0"],["kpdot"]]);
  R(k,y+3.1,14.1,[["up"]]);R(k,y+4,0,BOT_65);R(k,y+4.15,13.1,t.arrows)
}
// Del archivo de VIA del fabricante: columna de navegación suelta y cuatro teclas sobre el numérico.
function neo98(t){
  R(t.k,0,0,[["esc"],1,...t.f(1),.5,...t.f(5),.5,...t.f(9)]);R(t.k,0,15.25,[["f13"]]);R(t.k,0,16.5,[["prtsc"],["scrlk"],["pause"],["ins"]]);
  alpha4(t.k,0,1.25,t.iso,1.75);t.column(15.25,1.25,"del","pgup","pgdn");R(t.k,4.25,14,[["up"]]);R(t.k,5.25,0,[...t.short,.5,...t.arrows]);pad4(t.k,16.5,1.25);
  return t.done(20.5,6.25)
}
// Distribución HHKB: Control en Bloq Mayús, Retroceso sobre Enter y fila inferior de cinco teclas.
function hhkb(t,H){
  R(t.k,0,0,[["esc"],...NUM.slice(1),["backslash"],["grave"]]);R(t.k,1,0,[["tab",1.5],...QR,["bksp",1.5]]);
  R(t.k,2,0,[["lctrl",1.75],...AR,["enter",2.25]]);R(t.k,3,0,[["lshift",2.25],...ZR,["rshift",1.75],["fn"]]);
  R(t.k,4,1.5,[["lalt"],["lwin",1.5],["space",6],["rwin",1.5],["ralt"]]);t.k.push(...lid([0,4,1.5,1],[12.5,4,2.5,1]));return t.done(15,H)
}
// Amplía las herramientas de measuredLayout con los bloques que repiten estos modelos.
function communityLayout(key,t){
  const make=COMMUNITY_LAYOUTS.get(key);if(!make)return null;
  const {k,iso,f}=t;
  t.wide=(x=0,y=0)=>R(k,y,x,[["esc"],1,...f(1),.5,...f(5),.5,...f(9)]);
  t.tklBlock=(y,x=0)=>{
    alpha4(k,x,y,iso,2.75);R(k,y,x+15.25,[["ins"],["home"],["pgup"]]);R(k,y+1,x+15.25,[["del"],["end"],["pgdn"]]);
    R(k,y+3,x+16.25,[["up"]]);R(k,y+4,x,BOT_FULL);R(k,y+4,x+15.25,t.arrows)
  };
  // two: dos modificadores a la derecha del espacio · x: columna de navegación · ax: primera flecha · dy: flechas más bajas
  t.block75=(nav,{two=0,x=15,ax=13,dy=0}={})=>{
    alpha4(k,0,1.25,iso,1.75);t.column(x,1.25,...nav);R(k,4.25+dy,ax+1,[["up"]]);R(k,5.25,0,two?t.short:BOT_65);R(k,5.25+dy,ax,t.arrows)
  };
  return make(t)
}

/* ---------- teclados montados ---------- */
// Colores sueltos de teclas: tint("#capuchón","#leyenda","esc enter …") devuelve la parte de keyOv.
const tint=(cap,leg,ids)=>Object.fromEntries(ids.split(" ").map(id=>[id,{cap,leg}]));
const F_OUTER="f1 f2 f3 f4 f9 f10 f11 f12",ARROW_IDS="up left down right",NAV_IDS="ins home pgup del end pgdn";
const PRINT={legStyle:"print",legendPos:"corner",profile:"cherry"};      // PBT de doble inyección o sublimado, sin luz en las letras
const PRINT_C={...PRINT,legendPos:"center"};
// QK60 stays in its original preset slot. JEL is the renderer's translucent
// material. Colour and switch combinations are visual simulations.
function qk60Stock(){
  const colours=[
    ["Meteorite Grey","#47474d","#29292d","#f0f0f2","#ef9924"],
    ["Aurora Silver","#c8c9ce","#c4c6cc","#303239","#ce2628"],
    ["Pearl White","#edebeb","#efeff0","#37384a","#4679ca"],
    ["Bubble Gum","#f0bbc9","#f6d5de","#623746","#90ddea"]
  ];
  const vars=colours.flatMap(([n,c,cap,leg,accent])=>
    [["Pumpkin","#ff912b"],["Grey Crystal","#787a86"]].map(([name,stem])=>{
      const keyOv={bksp:{cap:accent,leg:"#ffffff",metal:1,stock:1}};
      if(n==="Pearl White")Object.assign(keyOv,tint("#466ac6","#ffffff","esc s"),tint("#d04135","#ffffff","a enter"),tint("#e1b540","#ffffff","w"),tint("#39b6d5","#ffffff","d"),tint(cap,leg,"bksp"));
      if(n==="Bubble Gum")Object.assign(keyOv,tint(accent,"#3d4c61","esc enter"));
      for(const ov of Object.values(keyOv))ov.stock=1;
      return {n:n+" · "+name,c,caseColor:c,themeName:n,theme:TH(cap,leg,cap,leg,accent,leg),keyOv,
        sw:{...SWX("Qwertykeys",name,"HE"),stock:1,travel:3.4,bottom:45,housing:"c/m",stem},rgbColor:accent}
    }));
  const {n,c,...initial}=vars[0];
  return {...initial,vars,price:159,priceX:0,size:"60",std:"ansi",lang:"en",material:"alu",profile:"cherry",
    look:{e:"chamfer",u:"left",w:"none",f:17.8,a:5.5},ks:"gaming",capMat:"JEL",rgb:true,rgbMode:"solid",legStyle:"shine",legendPos:"top",
    info:bi("ANSI · 8 kHz · placa de aluminio y montaje de láminas elásticas. PC translúcido, Retroceso metálico. Ambos switches tienen 3,4 mm de recorrido y 45 gf al fondo.",
      "ANSI · 8 kHz · aluminium plate and leaf-spring gasket mount. Translucent PC and metallic Backspace. Both switches have 3.4 mm travel and 45 gf bottom-out.")}
}
function addCommunityBoards(){
  const add=addStockBoard,t=bi;
  const sw=(brand,name,type,force,travel,pre=null,stem,housing="c",note="")=>stockSw(brand,name,type,{force,travel,pre,housing,note,...(stem?{stem}:{})});
  // [nombre, carcasa, tema, teclas sueltas, otros campos]. La primera es la que se carga por defecto.
  const colours=(model,source,switches,list)=>auditedStock(model,source,list.flatMap(([n,c,theme,keyOv={},extra={}])=>
    switches.map(s=>stockChoice(switches.length>1?n+" · "+s.name:n,c,theme,s,{...STOCK_ANSI,keyOv,...extra}))));
  const first=(list)=>({colour:list[0][1],theme:list[0][2],themeName:list[0][0],keyOv:list[0][3]||{},...list[0][4]});
  function board(brand,name,cfg,palette,switches,base,build,spec,video){
    if(["Reclusa X Mini 65%","Magger60 HE","BH65","Kafka HE","Hummingbird68"].includes(name))
      for(const row of palette)for(const ov of Object.values(row[3]))ov.stock=1;
    add(brand,name,{...cfg,...first(palette),sw:switches[0]},base,build,spec,video);
    colours(brand+" "+name,spec.src[0],switches,palette)
  }

  /* Wobkey, MCHOSE, Lemokey y Bridge75: aluminio a precio contenido */
  board("Wobkey","Crush 80",{keys:88,size:"tkl",price:170,material:"alu",...PRINT,look:{e:"round",a:7,w:"plate",wf:"mirror"},sideLight:true,
    info:t("Se abre sin tornillos. Franjas de luz en los laterales.","Screwless ball-catch case. Light strips on both sides.")},[
    ["White","#eff0f0",TH("#f3f3f2","#2a2b2e","#f3f3f2","#2a2b2e","#1f2023","#f1f1f1"),tint("#1f2023","#f1f1f1","esc enter space")],
    ["Black","#232427",TH("#2a2b2e","#ededed","#2a2b2e","#ededed","#ececea","#26272a"),tint("#ececea","#26272a","esc enter space")],
    ["Navy","#2c3c58",TH("#eef0f3","#2c3c58","#40557a","#f3f5f9","#40557a","#f3f5f9")],
    ["Silver","#c9cbcf",TH("#f1f1f0","#33353a","#8d9197","#ffffff","#8d9197","#ffffff")]
  ],[sw("Kailh","Cocoa Linear","L",null,null,null,"#6b4a3a")],"plain strip",["fr4","gasket",3,1],
    {w:355,d:138,h:34,g:2380,ang:7,hs:"3/5",bat:7500,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"VIA (web)",
     src:["https://wiki.wobkey.com/en/Products/Crush-80","https://www.tomsguide.com/computing/peripherals/wobkey-crush-80-review"]});
  board("Wobkey","Zen 65",{keys:67,size:"65",price:126,material:"alu",...PRINT,look:{e:"chamfer",a:7,w:"plate",wf:"pvd"},accEsc:true,
    info:t("Chapa dorada intercambiable en la esquina. Versión Lite con placa de PC; la Ultra lleva FR4 y 6000 mAh.","Swappable gold nameplate in the corner. The Lite has a PC plate; the Ultra uses FR4 and 6000 mAh.")},[
    ["Lite Black","#1e1f22",TH("#26272a","#ececec","#26272a","#ececec","#c23a34","#ffffff")],
    ["Lite White","#eeeeec",TH("#f2f2f0","#2b2c30","#f2f2f0","#2b2c30","#c23a34","#ffffff")]
  ],[sw("HMX","Violet","L",null,null,null,"#8f6bc4")],"plain strip",["pc","gasket",3,1],
    {w:315,d:112,g:1550,ang:7,hs:"3/5",bat:3000,poll:1000,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"VIA (web)",
     src:["https://wiki.wobkey.com/en/Products/ZEN-65/Overview","https://www.techradar.com/computing/keyboards/wobkey-zen-65-ultra"]});
  {
    const slate=tint("#565b66","#f3f4f6","f5 f6 f7 f8 lshift tab caps bksp rshift lctrl lwin lalt ralt rwin menu rctrl prtsc scrlk pause "+NAV_IDS);
    board("MCHOSE","GX87",{keys:88,size:"tkl",price:80,material:"alu",...PRINT,look:{e:"round",w:"plate",wf:"brushed"},
      info:t("Lite y Max con HUANO Matcha Latte V2; Ultra con KTT Vintage White.","Lite and Max use HUANO Matcha Latte V2; the Ultra uses KTT Vintage White.")},[
      ["Lite White","#eeeeee",TH("#f4f4f3","#2a2b2e","#f4f4f3","#2a2b2e","#2a2b2e","#f3f3f3"),tint("#2a2b2e","#f3f3f3","esc enter")],
      ["Lite Blue","#8fb0de",TH("#f1f4f8","#3f5f92","#a9c9e8","#2c4a78","#7fa3d8","#ffffff"),tint("#86a8d9","#14284a","space esc "+ARROW_IDS)],
      ["Max Silver","#e3e4e5",TH("#f4f4f3","#2f3237","#f4f4f3","#2f3237","#2f8f57","#ffffff"),{...slate,...tint("#2c8651","#ffffff","esc enter space "+ARROW_IDS)}],
      ["Max Black","#1d1d21",TH("#4c4a58","#dcd8ea","#2a2930","#dcd8ea","#a493dc","#241d3d"),tint("#a493dc","#241d3d","esc enter space "+ARROW_IDS)]
    ],[sw("HUANO","Matcha Latte V2","L",null,null,null,"#a9c48e")],"plain strip",["pc","gasket",3,1],
      {w:358,d:139,h:36,g:2041,hs:"3/5",bat:8000,mount:"gasket",conn:"tri",soft:"MCHOSE M HUB",
       src:["https://www.mchose.store/products/mchose-gx87-aluminum-custom-mechanical-keyboard"]})
  }
  board("MCHOSE","Ace 68 Turbo",{keys:68,size:"65",price:125,material:"alu",capMat:"PBT",ks:"gaming",look:{e:"chamfer",t:2},
    info:t("Magnético de 16K Hz con placa de aluminio. También con Gateron Magnetic Jade Pro.","16K Hz Hall-effect board with aluminium plate. Also sold with Gateron Magnetic Jade Pro.")},[
    ["Cyber Black","#1d1e21",TH("#232427","#eef1f6","#4a4c52","#ffffff","#2f6fe0","#ffffff"),tint("#2f6fe0","#ffffff","esc enter space")],
    ["Galaxy Orange","#e0713a",TH("#232326","#f2c14b","#232326","#f2c14b","#f2b233","#2a2005"),{...tint("#f2b233","#2a2005","esc enter"),...tint("#55575c","#f2f2f2","space")}],
    ["Nova White","#efeff0",TH_GAME_W],
    ["Peachy Pink","#e9a9b8",TH("#f0bccb","#6d3145","#f0bccb","#6d3145","#f0bccb","#6d3145")],
    ["Berry Red","#a32936",TH("#b93746","#ffffff","#8d2330","#ffffff","#8d2330","#ffffff")]
  ],[sw("MCHOSE","Mount Tai GT","HE",null,3.4)],"plain strip",["alu","gasket",2,1],
    {w:324,d:119,h:38,g:1361,hs:"he",poll:16000,conn:"cable",soft:"MCHOSE M HUB",
     src:["https://www.mchose.store/products/mchose-ace-68-turbo-full-aluminum-esports-hall-effect-keyboard","https://support.mchose.store/hc/en-us/articles/49818714737172-Ace-68-Turbo-M-HUB-User-Manual"]});
  {
    const S=(n,ty,c)=>sw("Keychron","Super "+n,ty,null,null,null,c),J=(n,ty,c)=>sw("Gateron","Jupiter "+n,ty,null,null,null,c);
    const supers=[S("Red","L","#d8393c"),S("Brown","T","#7a4f38"),S("Banana","T","#e6c34a")];
    const jupiter=[J("Red","L","#d8393c"),J("Brown","T","#7a4f38"),J("Banana","T","#e6c34a")];
    const greyF=tint("#8d9299","#ffffff","f5 f6 f7 f8");
    board("Lemokey","P1 Pro",{keys:81,size:"75k",layout:"dial81",price:108,material:"alu",...PRINT,look:{e:"chamfer",w:"none"},accEsc:true,accEnter:true},[
      ["White","#e9e9e8",TH("#f1f1f0","#33363b","#8d9299","#ffffff","#2fa58f","#ffffff"),tint("#f1f1f0","#33363b",F_OUTER+" "+ARROW_IDS)],
      ["Carbon Black","#232427",TH("#55585e","#f3f3f3","#2b2d31","#f3f3f3","#c8403d","#ffffff"),tint("#55585e","#f3f3f3",F_OUTER)],
      ["Navy Blue","#2f4160",TH("#6d87ae","#f5f7fb","#314a70","#f5f7fb","#e6b445","#27324a"),tint("#6d87ae","#f5f7fb",F_OUTER)],
      ["Space Silver","#c4c6ca",TH("#e8e8e7","#33363b","#8d9299","#ffffff","#3f5a86","#ffffff"),tint("#e8e8e7","#33363b",F_OUTER)]
    ],supers,"plain round",["pc","gasket",3,1],{w:322,d:140,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"Keychron Launcher o VIA",
      src:["https://www.keychron.com/products/lemokey-p1-qmk-via-custom-gaming-keyboard"]});
    board("Lemokey","L3",{keys:91,size:"tklk",price:150,material:"alu",...PRINT,look:{e:"sharp",w:"none"},accEsc:true,accEnter:true,
      info:t("Rueda y cuatro teclas de macro en una columna atornillada a la izquierda.","Knob and four macro keys on a screwed-on left column.")},[
      ["Carbon Black","#38393d",TH("#6b6e74","#f5f5f5","#3b3c3b","#f5f5f5","#d5323a","#ffffff"),tint("#6b6e74","#f5f5f5",F_OUTER+" space "+ARROW_IDS)],
      ["Navy Blue","#2f4160",TH("#6d87ae","#f5f7fb","#314a70","#f5f7fb","#e6b445","#27324a"),tint("#6d87ae","#f5f7fb",F_OUTER+" space "+ARROW_IDS)],
      ["Space Silver","#c4c6ca",TH("#e8e8e7","#33363b","#8d9299","#ffffff","#3f5a86","#ffffff"),tint("#e8e8e7","#33363b",F_OUTER+" space "+ARROW_IDS)]
    ],jupiter,"plain round",["pc","gasket",3,1],{w:401,d:137,g:1976,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"Keychron Launcher o VIA",
      src:["https://www.keychron.com/products/lemokey-l3-qmk-via-wireless-custom-mechanical-keyboard"]});

    /* Keychron: los modelos que faltaban por formato */
    const low=[sw("Gateron","Low Profile Red","L",null,null,null,"#d8393c"),sw("Gateron","Low Profile Brown","T",null,null,null,"#7a4f38"),sw("Gateron","Low Profile Banana","T",null,null,null,"#e6c34a")];
    const dark=TH("#6a6d73","#f5f5f5","#46484d","#f5f5f5","#e0662f","#ffffff"),pale=TH("#f0f0ef","#33363b","#a9adb3","#26282c","#e0662f","#ffffff"),grey=tint("#6a6d73","#f5f5f5","space "+F_OUTER);
    board("Keychron","K3 Max",{keys:84,size:"75",price:110,material:"alu",...PRINT,profile:"low",floating:true,look:{e:"sharp",t:1},accEsc:true,
      info:t("Perfil bajo. Hay versión con RGB y versión con luz blanca.","Low profile. Sold with RGB or white backlight.")},[
      ["Black","#2a2b2e",dark,grey],["White","#e4e4e3",pale,tint("#f0f0ef","#33363b","space "+F_OUTER)]
    ],low,"label flip",["steel","integrated",2,1],{w:306,d:116,g:525,hs:"3/5",bat:1550,poll:1000,conn:"tri",fw:"QMK/VIA",soft:"Keychron Launcher o VIA",
      src:["https://www.keychron.com/products/keychron-k3-max-qmk-via-wireless-custom-mechanical-keyboard"]});
    board("Keychron","K10 Max",{keys:104,size:"100",price:90,...PRINT,look:{e:"round",t:2},accEsc:true},[
      ["Black","#232427",dark,tint("#6a6d73","#f5f5f5","space")],["White","#ececea",pale,tint("#f0f0ef","#33363b","space")]
    ],supers,"label flip",["steel","tray",2,1],{w:447.37,d:139.82,g:1530,hs:"3/5",bat:4000,poll:1000,conn:"tri",fw:"QMK/VIA",soft:"Keychron Launcher o VIA",
      src:["https://www.keychron.com/products/keychron-k10-max-qmk-wireless-mechanical-keyboard"]});
    board("Keychron","C3 Pro 8K",{keys:87,size:"tkl",price:44,look:{e:"round",a:4,f:20.6,t:2},
      info:t("El TKL de entrada: cable, 8000 Hz y montaje gasket.","The entry-level TKL: wired, 8000 Hz and gasket mount.")},[
      ["Black","#1f2023",TH("#26272b","#ededed","#26272b","#ededed","#c5302f","#ffffff"),{},{accEsc:true}]
    ],supers,"label flip",["steel","gasket",2,1],{w:364.5,d:129.3,h:29.9,hf:20.6,g:830,ang:4,hs:"3/5",poll:8000,mount:"gasket",fw:"QMK/VIA",soft:"Keychron Launcher o VIA",
      src:["https://www.keychron.com/products/keychron-c3-pro-8k-qmk-wired-custom-mechanical-keyboard"]});
    const macros=(cap,leg)=>Object.fromEntries([1,2,3,4].map(i=>["macro"+i,{cap,leg,txt:"M"+(i+1)}]));
    board("Keychron","Q65 Max",{keys:72,size:"65k",price:204,material:"alu",...PRINT,profile:"ksa",legendPos:"center",look:{e:"chamfer",w:"none"},accEsc:true,accEnter:true,
      info:t("65% con rueda y cuatro teclas M a la izquierda.","65% with a knob and four M keys on the left.")},[
      ["Carbon Black","#2a2a2b",TH("#eceef0","#33363b","#33394a","#f3f5f9","#2f9ea3","#ffffff"),{...macros("#33394a","#f3f5f9"),...tint("#eceef0","#33363b","space "+ARROW_IDS)}],
      ["Shell White","#e6e3dc",TH("#f0efec","#3a3b3e","#c6c8c9","#2b2d31","#d9683f","#ffffff"),{...macros("#c6c8c9","#2b2d31"),...tint("#f0efec","#3a3b3e","space "+ARROW_IDS)}]
    ],jupiter,"plain round brass",["steel","gasket",3,1],{w:360.7,d:119.4,h:33,g:2420,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"Keychron Launcher o VIA",
      src:["https://www.keychron.com/products/keychron-q65-max-qmk-via-wireless-custom-mechanical-keyboard"]});
    board("Keychron","Q3 HE",{keys:87,size:"tklk",price:212,material:"alu",...PRINT,profile:"ksa",legendPos:"center",look:{sh:"split",e:"auto",w:"none"},accEsc:true,accEnter:true},[
      ["Carbon Black","#202126",TH("#eceef0","#33363b","#3b3d43","#f3f3f3","#c8474f","#ffffff"),tint("#eceef0","#33363b",F_OUTER+" space "+ARROW_IDS)],
      ["Shell White","#eae9e6",TH("#eeeef0","#353637","#d0d1d1","#303237","#d35c4a","#ffffff"),tint("#eeeef0","#353637",F_OUTER+" space "+ARROW_IDS)]
    ],[factorySwitch("Gateron","Double-Rail Magnetic Nebula","HE",{travel:3.8})],"plain round brass",["alu","gasket",3,1],{g:1775,hs:"he",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"QMK",soft:"Keychron Launcher",
      src:["https://www.keychron.com/products/keychron-q3-he-qmk-wireless-custom-keyboard"]})
  }
  board("Shortcut Studio","Bridge75",{keys:81,size:"75",price:85,material:"alu",...PRINT,rgb:false,look:{e:"chamfer",a:6.5,w:"plate",wf:"colored"},
    info:t("Sin luces. La edición Plus añade más colores.","No lighting. The Plus edition adds more colours.")},[
    ["Black","#222326",TH("#2b2c30","#e8e3d6","#2b2c30","#e8e3d6","#d9cbb0","#33302a"),tint("#d9cbb0","#33302a","esc enter")],
    ["Silver","#c8cacd",TH("#f0efec","#35373b","#a7abb1","#26282c","#d9cbb0","#33302a"),tint("#f0efec","#35373b","space "+F_OUTER)]
  ],[sw("Shortcut Studio","Princess","L",42,3.6,null,"#e8c7d6")],"plain strip",["pc","gasket",3,1],
    {w:315,d:135,g:1678,ang:6.5,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"VIA",soft:"VIA (web)",
     src:["https://divinikey.com/products/shortcut-studio-bridge75-keyboard","https://keebsforall.com/products/bridge75"]});

  /* NuPhy y Lofree */
  {
    const mint=["#5fc9b0","#0f3a31"],orange=["#e8542c","#ffffff"],yellow=["#f2b919","#3a2c00"];
    const trio=(esc=mint)=>({...tint(...esc,"esc"),...tint(...orange,"enter"),...tint(...yellow,"space")});
    const pale=TH("#f4f4f3","#3a3d42","#b9bec4","#2b2e33","#e8542c","#ffffff"),ink=TH("#2a2b2e","#e9e9e9","#36383c","#e9e9e9","#e8542c","#ffffff");
    const src=u=>["https://nuphy.com/products/"+u];
    board("NuPhy","Air60 V2",{keys:64,size:"60",price:109,material:"alu",...PRINT_C,profile:"low",floating:true,look:{e:"round",t:1}},[
      ["Lunar Gray","#d5d8db",pale,trio()],["Basalt Black","#2b2d31",ink,trio()]
    ],[sw("Gateron","Low-profile Red 2.0","L",null,null,null,"#d8393c"),sw("Gateron","Low-profile Brown 2.0","T",null,null,null,"#7a4f38")],"label flip",["alu","integrated",2,1],
      {w:297.3,d:107.2,h:13.5,g:463,hs:"3/5",bat:2500,poll:1000,conn:"tri",fw:"QMK/VIA",soft:"VIA (web)",src:src("air60-v2")});
    board("NuPhy","Air75 V3",{keys:83,size:"75k",price:140,material:"alu",...PRINT_C,profile:"low",floating:true,look:{e:"round",t:1}},[
      ["Nebula Dark","#232427",TH("#303134","#ececec","#303134","#ececec","#ef6a3a","#ffffff"),{...tint("#4fd0b4","#0f3a31","esc"),...tint("#f0cf1c","#3a2c00","del")}],
      ["Nova White","#e6e7e8",TH("#f4f4f3","#3a3d42","#d5d8dc","#2b2e33","#ef6a3a","#ffffff"),{...tint("#4fd0b4","#0f3a31","esc"),...tint("#f0cf1c","#3a2c00","del")}]
    ],[sw("NuPhy","Nano (low profile)","L",null,null,null,"#e8542c")],"label flip",["pc","gasket",3,1],
      {w:318.9,d:128.9,h:13.2,g:724,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",soft:"NuPhyIO (web)",src:["https://pay.nuphy.com/products/nuphy-air75-v3-page","https://www.rtings.com/keyboard/reviews/nuphy/air75-v3"]});
    board("NuPhy","Halo65 V2",{keys:67,size:"65",price:119,material:"alu",...PRINT_C,profile:"mog",look:{e:"round",a:5,f:18.5,t:1}},[
      ["White","#eceded",pale,trio()],["Black","#2b2d31",ink,trio()]
    ],[sw("NuPhy","Lemon","L",null,null,null,"#f0d34a"),sw("NuPhy","Raspberry","L",null,null,null,"#d23a5e")],"halo double",["pom","gasket",3,1],
      {w:318,d:114.5,h:28.3,hf:18.5,g:798,ang:5,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"VIA (web)",
       src:["https://pay.nuphy.com/products/nuphy-halo65-v2","https://www.techpowerup.com/340390/nuphy-halo65-v2-wireless-mechanical-keyboard-launches-with-more-colors-and-less-switches"]});
    board("NuPhy","Kick75",{keys:80,size:"75k",price:120,material:"pc",...PRINT_C,profile:"cherry",look:{e:"round",t:1},
      info:t("Carcasa transparente que admite switches normales o de perfil bajo según el kit.","Clear case that takes normal or low-profile switches depending on the kit.")},[
      ["Clear White","#e9ecec",TH("#f6f6f5","#3a3d42","#ccd3d2","#2b2e33","#1f55cf","#ffffff"),{...tint("#2f9b47","#ffffff","esc"),...tint("#1f55cf","#ffffff","enter"),...tint("#f0ad0c","#3a2c00","space")}]
    ],[sw("NuPhy","Lemon","L",null,null,null,"#f0d34a")],"label flip",["pc","gasket",3,1],
      {w:332.7,d:143.3,h:33.5,g:1016,hs:"3/5",poll:1000,mount:"gasket",conn:"tri",soft:"NuPhyIO (web)",src:src("kick75")})
  }
  board("Lofree","Flow 2 84",{keys:84,size:"75",price:159,material:"alu",...PRINT_C,profile:"low",look:{e:"round",t:1},
    info:t("Perfil bajo en aluminio de una pieza. La franja táctil va en el canto derecho.","Low-profile unibody aluminium. The touch strip sits on the right edge.")},[
    ["Space Gray","#6b6c74",TH("#26262a","#d9d9dc","#26262a","#d9d9dc","#26262a","#d9d9dc")],
    ["Silver","#cfd1d4",TH("#f1f1f0","#55585e","#f1f1f0","#55585e","#f1f1f0","#55585e")]
  ],[sw("Kailh","Surfer","L",40,2.8,1.3,"#4fa3d8"),sw("Kailh","Void","SL",40,2.8,1.3,"#8a8d94"),sw("Kailh","Pulse","T",40,2.8,1.3,"#d98a4a")],"plain strip",["pc","gasket",3,1],
    {w:341.2,d:126,h:21.5,g:745,hs:"3/5",bat:3000,poll:1000,mount:"gasket",conn:"tri",fw:"VIA",soft:"VIA (web)",
     src:["https://www.lofree.co/products/flow-2-84-low-profile-mechanical-keyboard","https://www.rtings.com/keyboard/reviews/lofree/flow-2"]});
  board("Lofree","Block 98",{keys:98,size:"98k",price:169,...PRINT,rgb:false,look:{e:"sharp",a:6},
    info:t("Retro beis con dos ruedas naranjas en la banda trasera. Sin luces.","Retro beige with two orange knobs on the rear band. No lighting.")},[
    ["Beige","#c9c4b8",TH("#d8d2c6","#3b3a35","#a5a698","#33332e","#e2801f","#ffffff"),tint("#d8d2c6","#3b3a35","space "+F_OUTER)]
  ],[sw("Lofree","POM Linear","L",null,null,null,"#e9e2d2")],"label flip",["pc","gasket",3,1],
    {w:387,d:165,h:41,g:1090,hs:"3/5",bat:2000,mount:"gasket",conn:"tri",
     src:["https://www.lofree.co/products/lofree-block-wireless-mechanical-keyboard-1","https://www.trustedreviews.com/reviews/lofree-block-98"]});

  /* Topre y clásicos japoneses */
  {
    const quiet=sw("Topre","Silent 45g","EC",45,3.8,null,"#7b5fa8","k"),T45=sw("Topre","45g","EC",45,4,null,"#7b5fa8","k"),T30=sw("Topre","30g","EC",30,4,null,"#7b5fa8","k");
    const charcoal=TH("#4a4b4f","#1b1b1d","#36373b","#17171a","#36373b","#17171a"),snow=TH("#f3f3f2","#6b6e73","#f3f3f2","#6b6e73","#f3f3f2","#6b6e73"),ivory=TH("#e6e2da","#4a4a48","#b3b4b2","#2c2c2b","#b3b4b2","#2c2c2b");
    const EC={...PRINT,rgb:false,profile:"oem"};
    board("HHKB","Professional HYBRID Type-S",{keys:60,size:"60",price:310,...EC,look:{e:"round",t:2},
      info:t("Distribución HHKB: Control en Bloq Mayús y Retroceso sobre Enter. Topre silencioso, dos pilas AA.","HHKB layout: Control on Caps Lock and Delete above Return. Silent Topre, two AA batteries.")},[
      ["Charcoal","#333438",charcoal],["White","#dcd8cf",ivory,tint("#e6e2da","#4a4a48","space")],["Snow","#f0f0ef",snow]
    ],[quiet],"label flip",["none","integrated",0,1],{w:294,d:120,h:40,g:540,hs:"no",conn:"cable + Bluetooth",soft:"HHKB Keymap Tool",
      src:["https://hhkeyboard.us/hhkb/pro-hybrid-type-s","https://www.techradar.com/computing/hhkb-professional-hybrid-type-s-review"]});
    board("HHKB","Studio",{keys:60,size:"60",price:330,...EC,look:{e:"round",t:2},
      info:t("Mecánico con palanca de puntero, tres botones de ratón y franjas táctiles en los cantos.","Mechanical switches, a pointing stick, three mouse buttons and touch strips on the edges.")},[
      ["Charcoal","#3b3c41",TH("#37383c","#a5a6ab","#37383c","#a5a6ab","#37383c","#a5a6ab")],["Snow","#ededec",snow]
    ],[sw("Kailh","HHKB Studio Silent Linear","SL",45,3.6,null,"#55565c","k")],"label flip",["pc","gasket",2,1],{w:308,d:132,h:41,g:840,hs:"3/5",conn:"cable + Bluetooth",soft:"HHKB Studio Keymap Tool",
      src:["https://happyhackingkb.com/manual/studio/ug-us/en/ug/topic/specification.html","https://www.tomshardware.com/reviews/hhkb-studio"]});
    board("Realforce","R4 TKL",{keys:87,size:"tkl",price:290,...EC,look:{e:"round",t:2}},[
      ["Black","#26272a",TH("#46474b","#17171a","#3a3b3f","#161618","#3a3b3f","#161618")],["Super White","#f0f0ef",snow]
    ],[T45,T30],"label flip",["steel","integrated",1,1],{w:366,d:146.5,h:39,g:1100,hs:"no",conn:"cable + Bluetooth",soft:"REALFORCE CONNECT",
      src:["https://mechanicalkeyboards.com/products/topre-realforce-r4-tkl-wireless-keyboard"]});
    board("Realforce","GX1 TKL",{keys:87,size:"tkl",price:275,capMat:"ABS",ks:"gaming",floating:true,look:{e:"sharp",t:2},
      info:t("Capacitivo para jugar, con punto de actuación ajustable.","Capacitive gaming board with adjustable actuation.")},[
      ["Black","#1e1f22",TH_GAME]
    ],[T45,T30],"label flip",["steel","integrated",1,1],{w:365,d:143.1,h:38.2,g:1300,hs:"no",conn:"cable",soft:"REALFORCE CONNECT",
      src:["https://www.realforce.co.jp/en/products/series_gaming_gx1.html"]});
    board("Realforce","RC1",{keys:78,size:"75",price:240,...EC,look:{e:"round"},
      info:t("El Topre portátil: 600 g y actuación ajustable entre 0,8 y 3 mm. El fondo no está publicado y se ha estimado.","The portable Topre: 600 g with actuation from 0.8 to 3 mm. Depth isn't published, so it is estimated.")},[
      ["Black","#2a2b30",TH("#5d6068","#f0f0f0","#34363c","#e8e8e8","#34363c","#e8e8e8"),tint("#5d6068","#f0f0f0","space")],["White","#ececea",TH("#f3f3f2","#4a4d52","#c9ccd0","#33363b","#c9ccd0","#33363b"),tint("#f3f3f2","#4a4d52","space")]
    ],[T45,T30],"label strip",["steel","integrated",1,1],{g:600,hs:"no",conn:"cable + Bluetooth",soft:"REALFORCE CONNECT",
      src:["https://www.realforce.co.jp/products/series_rc1.html","https://mechanicalkeyboards.com/products/topre-realforce-rc1-75-bluetooth-keyboard"]});
    board("Filco","Majestouch 3 TKL",{keys:87,size:"tkl",price:125,...PRINT,rgb:false,profile:"oem",look:{e:"sharp",t:2},
      info:t("Cable fijo y placa de acero. Medidas exteriores aproximadas.","Fixed cable and steel plate. Outer size is approximate.")},[
      ["HAKUA","#f1f1f1",TH("#f5f5f4","#6b6e73","#ececeb","#6b6e73","#ececeb","#6b6e73")],["Matte Black","#232427",TH("#2b2c30","#e4e4e4","#2b2c30","#e4e4e4","#2b2c30","#e4e4e4")]
    ],[swOf("Cherry","MX Brown"),swOf("Cherry","MX Silent Red")],"label flip cable",["steel","integrated",0,0],{hs:"no",conn:"cable",
      src:["https://mechanicalkeyboards.com/products/filco-majestouch-3-hakua-tkl-keyboard","https://diatec.co.jp/en/m3"]})
  }
  board("Vortex","Model M SSK",{keys:87,size:"tkl",price:150,...PRINT,rgb:false,profile:"oem",look:{e:"round",a:5,t:2},
    info:t("Homenaje al IBM Model M compacto.","A tribute to the compact IBM Model M.")},[
    ["Beige","#cfc6b2",TH("#e9e2d0","#33322d","#a79c88","#2b2a25","#a79c88","#2b2a25"),tint("#e9e2d0","#33322d","space f1 f2 f3 f4 f9 f10 f11 f12 "+ARROW_IDS)]
  ],[sw("Vortex","Lineal de serie","L",null,null)],"label flip",["fr4","gasket",2,1],
    {w:385,d:162,h:20,g:898,ang:5,hs:"3/5",mount:"gasket",conn:"tri",
     src:["https://keeb-finder.com/keyboards/vortex-model-m-ssk-wk-tkl-hotswap-bluetooth-and-wireless-2-4-ghz"]});
  board("Ducky","One X Mini Wireless",{keys:61,size:"60",price:115,look:{e:"sharp",t:2},
    info:t("Switches inductivos con punto de actuación ajustable.","Inductive switches with adjustable actuation.")},[
    ["Black","#1e1f22",TH_GAME],["White","#efefee",TH_GAME_W]
  ],[sw("Ducky","Inductivo de serie","HE",40,3.5)],"ducky double",["steel","gasket",2,1],
    {w:308,d:124,h:39,g:895,ang:8,hs:"no",bat:2500,poll:1000,mount:"gasket",conn:"tri",soft:"Ducky Hub (web)",
     src:["https://ducky.global/products/one-x-mini-wireless"]});
  board("Varmilo","Minilo VXT81",{keys:81,size:"75",price:150,...PRINT,look:{e:"round",t:2},
    info:t("Medidas exteriores aproximadas: la marca no las publica.","Outer size is approximate: the brand doesn't publish it.")},[
    ["Latte","#b98e62",TH("#f5f3ef","#5b4634","#f5f3ef","#5b4634","#b08362","#ffffff"),{...tint("#b88d6c","#2a1a0d","esc enter space")}],
    ["Retro","#e6e0d0",TH("#efe9da","#3d3a33","#b7ae9b","#2b2924","#b7ae9b","#2b2924"),tint("#efe9da","#3d3a33","space "+F_OUTER)]
  ],[sw("Cherry","MX Nixie","L",null,null,null,"#e9a13b"),sw("Cherry","MX Ergo Clear","T",null,null,null,"#e8e8e8")],"label flip",["pc","gasket",2,1],
    {hs:"3/5",mount:"gasket",conn:"tri",src:["https://mechanicalkeyboards.com/products/varmilo-minilo-vxt81-retro","https://keeb-finder.com/keyboards/varmilo-minilo-vxt81-retro"]});
  board("Luminkey","Luminkey75 V2",{keys:81,size:"75k",price:215,material:"alu",...PRINT,rgb:false,look:{e:"chamfer",a:7,w:"plate",wf:"pvd"},
    info:t("Rodillo horizontal en la esquina y cierre sin tornillos.","Horizontal roller in the corner and a screwless ball-catch case.")},[
    ["Warm Orange-White","#dedad6",TH("#f3f2f1","#d8601a","#cfcfd1","#c4500f","#e0641b","#ffffff"),{...tint("#e0641b","#ffffff","esc enter space"),...tint("#f3f2f1","#b9480b",F_OUTER+" "+ARROW_IDS)}],
    ["Carbon Black","#232427",TH("#2c2d31","#ececec","#3b3d42","#ececec","#e0641b","#ffffff"),tint("#e0641b","#ffffff","esc enter")],
    ["Aurora Silver","#c9cbce",TH("#f1f1f0","#35373b","#a7abb1","#26282c","#35373b","#f3f3f3"),tint("#35373b","#f3f3f3","esc enter")],
    ["Deep Space Gray","#55585e",TH("#e6e6e5","#35373b","#6b6e74","#ffffff","#2c2d31","#ececec"),tint("#2c2d31","#ececec","esc enter")]
  ],[sw("Luminkey","Astral","L",null,null,null,"#e0905a")],"plain round",["pc","gasket",3,1],
    {w:332.4,d:142,h:19.85,g:1950,ang:7,hs:"3/5",bat:4400,mount:"gasket",conn:"tri",fw:"VIAL (PCB de cable)",soft:"VIAL o app de Luminkey",
     src:["https://divinikey.com/products/luminkey75-v2-keyboard","https://keeb-finder.com/keyboards/luminkey75-v2-keyboard"]});

  /* AULA, Epomaker, Royal Kludge y Womier */
  {
    const nav="prtsc scrlk pause "+NAV_IDS,steel=tint("#8ba0c0","#16243b","enter space esc "+ARROW_IDS);
    board("AULA","F99",{keys:99,size:"98k",price:72,...PRINT,look:{e:"round",t:2}},[
      ["Black Gradient","#26272b",TH("#3a3b40","#f0f0f0","#1f2023","#f0f0f0","#1f2023","#f0f0f0"),tint("#3a3b40","#f0f0f0","space")],
      ["Blue White","#eceded",TH("#f4f4f3","#33527e","#7f9cc4","#ffffff","#3f5f92","#ffffff"),{...tint("#f4f4f3","#33527e",F_OUTER),...tint("#3f5f92","#ffffff","esc enter kpenter space")}]
    ],[sw("Leobog","Graywood V3","L",null,null,null,"#9aa3ad"),sw("Leobog","Reaper","L",null,null,null,"#c23a34")],"alloy double",["pc","gasket",3,1],
      {w:390.63,d:146.78,h:42.57,g:1023,hs:"3/5",bat:8000,poll:1000,mount:"gasket",conn:"tri",soft:t("app de AULA (Windows)","AULA app (Windows)"),src:["https://epomaker.com/products/epomaker-aula-f99"]});
    board("AULA","F87 Pro",{keys:87,size:"tkl",price:65,...PRINT,look:{e:"round",t:2}},[
      ["White Blue","#eff0f1",TH("#f5f5f4","#4d5f7d","#30343c","#f3f4f6","#8ba0c0","#16243b"),{...tint("#f5f5f4","#4d5f7d",F_OUTER),...steel}],
      ["Black","#232427",TH("#33343a","#efefef","#232428","#efefef","#232428","#efefef"),tint("#33343a","#efefef","space "+F_OUTER)]
    ],[sw("Leobog","Nimbus V3","L",34,3.7,1.3,"#dfe6ee"),sw("Leobog","Graywood V3","L",null,null,null,"#9aa3ad")],"alloy double",["pc","gasket",3,1],
      {w:365,d:139,h:41,g:1023,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",soft:t("app de AULA (Windows)","AULA app (Windows)"),src:["https://epomaker.com/products/epomaker-aula-f87-pro"]});
    const E=u=>["https://epomaker.com/products/"+u];
    board("Epomaker","RT82",{keys:80,size:"75s",price:90,...PRINT,look:{scr:"fr",e:"round",t:2},
      info:t("La pantalla es un módulo que se quita.","The display is a removable module.")},[
      ["Retro Beige","#d9dccb",TH("#dcd9cc","#3a3a35","#cdc9ba","#33332f","#3f4a5c","#f3f3f3"),{...tint("#dcd9cc","#3a3a35",F_OUTER),...tint("#c9635e","#1f0c0b","esc"),...tint("#3f4a5c","#f3f3f3","enter"),...tint("#6fae92","#12301f","space")}]
    ],[sw("Epomaker","Creamy Jade","L",null,null,null,"#a9d3b8"),sw("Epomaker","Sea Salt Silent","SL",null,null,null,"#dfe6ee")],"label double",["pc","gasket",3,1],
      {w:326.7,d:143.2,h:39.8,g:1000,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",fw:"VIA",soft:"VIA (web)",src:["https://epomaker.com/blogs/via-json/epomaker-rt82-json"]});
    board("Epomaker","Galaxy70",{keys:82,size:"75k",price:120,material:"alu",...PRINT,look:{e:"round",a:7}},[
      ["Beige","#e6dfcd",TH("#ece8dc","#33353c","#a3a9b4","#22252c","#b59a80","#241a10"),{...tint("#ece8dc","#33353c",F_OUTER),...tint("#b59a80","#241a10","enter space")}],
      ["Black Pink","#26262a",TH("#34343a","#f0c6d4","#34343a","#f0c6d4","#e39ab4","#3a1424"),tint("#e39ab4","#3a1424","esc enter space")]
    ],[sw("Epomaker","Zebra","L",null,null,null,"#2c2c2e")],"plain strip",["pp","gasket",3,1],
      {w:350.6,d:140.9,h:32.5,g:1790,ang:7,hs:"3/5",bat:4000,poll:1000,mount:"gasket",conn:"tri",soft:t("driver de Epomaker (Windows)","Epomaker driver (Windows)"),src:["https://epomaker.com/blogs/software/epomaker-galaxy70-driver"]});
    board("Epomaker","HE75 V2 TMR",{keys:79,size:"75k",price:110,capMat:"ABS",legendPos:"top",profile:"cherry",look:{e:"round",t:2},
      info:t("Magnético TMR de 8000 Hz y tres modos.","Tri-mode TMR magnetic board at 8000 Hz.")},[["Black","#17181a",TH_GAME]],
      [sw("Epomaker","Creamy Jade Magnetic","HE",30,3.5,null,"#a9d3b8")],"label flip",["fr4","gasket",3,1],
      {w:324,d:138,h:43,g:980,hs:"he",bat:8000,poll:8000,mount:"gasket",conn:"tri",soft:"Epomaker Hub (web)",src:E("epomaker-he75-v2-tmr")});
    const split=(c,l)=>tint(c,l,"space space2"),plum=["#6b2743","#ffffff"];
    board("Epomaker","TH40",{keys:44,size:"40",price:70,capMat:"ABS",...PRINT_C,look:{e:"round",t:1},
      info:t("Espacio partido y correa de transporte. La primera tecla es Tab.","Split spacebar and carry strap. The first key is Tab.")},[
      ["Black Orange","#1f2022",TH("#26272a","#ededed","#26272a","#ededed","#e39a3c","#2a1a05"),{...split("#e39a3c","#2a1a05"),...tint("#e39a3c","#2a1a05","tab enter")}],
      ["White Purple","#d8d7e2",TH("#e4e4ea","#33323a",...plum,...plum),{...split(...plum),...tint("#e4e4ea","#33323a","fn")}]
    ],[sw("Epomaker","Flamingo","L",null,null,null,"#e98aa0"),sw("Epomaker","Wisteria","L",null,null,null,"#a58ad0")],"label strip",["pc","gasket",3,1],
      {w:258,d:97,h:35,g:500,hs:"3/5",poll:1000,mount:"gasket",conn:"tri",fw:"QMK/VIA",soft:"VIA (web)",src:["https://epomaker.com/blogs/via-json/epomaker-th40-json"]});
    const RK=u=>["https://rkgamingstore.com/products/"+u];
    const sand=["#d9cdc0","#2f2a25"],ends=c=>tint(...c,"esc enter space kpenter "+ARROW_IDS);
    board("Royal Kludge","S98",{keys:98,size:"98s",price:110,legStyle:"shine",legendPos:"corner",look:{scr:"fr",e:"round",t:2},
      info:t("Pantalla y rueda sobre el numérico. Placa atornillada a la carcasa.","Display and knob above the numpad. Top-mounted plate.")},[
      ["Phantom Black","#26272a",TH("#2a2b2e","#d9b48a","#45474d","#efefef",...sand),ends(sand)],
      ["Lavender Purple","#b9acd8",TH("#f1eff5","#5b4b86","#a897d0","#231a3d","#a897d0","#231a3d"),tint("#8f7bc4","#ffffff","esc enter space kpenter")],
      ["Sky Blue","#a9cbe6",TH("#f1f4f7","#2f5b85","#8fb9dc","#12304c","#8fb9dc","#12304c")],
      ["Clay Green","#a9b79c",TH("#f1f1ea","#46563a","#93a583","#1f2a17","#93a583","#1f2a17")]
    ],[sw("Royal Kludge","Violet","L",null,null,null,"#8f6bc4"),sw("Royal Kludge","Beige","T",null,null,null,"#d9c7a8"),sw("Royal Kludge","Cream","L",null,null,null,"#efe2c0")],"label flip",["pc","top",3,1],
      {w:409,d:139.7,h:40.6,g:1879,hs:"3/5",bat:3750,mount:"top",conn:"tri",soft:t("app de RK (Windows)","RK app (Windows)"),src:RK("s98-wireless-mechanical-keyboard")});
    board("Royal Kludge","M75",{keys:81,size:"75s",price:114,legStyle:"shine",legendPos:"corner",look:{scr:"end",e:"round",t:2}},[
      ["Black","#50525c",TH("#232427","#e8bfae","#6d707b","#ffffff",...sand),{...tint("#232427","#e8bfae",F_OUTER),...ends(sand)}],
      ["Blue","#3f5c86",TH("#f1f3f6","#3f5c86","#5f7fae","#ffffff","#5f7fae","#ffffff"),tint("#f1f3f6","#3f5c86","space "+F_OUTER)]
    ],[sw("Royal Kludge","Viridian","L",null,null,null,"#3f8f7a"),sw("Royal Kludge","Pale Green","L",null,null,null,"#b5d6a8"),sw("Royal Kludge","Fast Silver","L",null,null,null,"#c3c6cc")],"label flip",["pc","gasket",3,1],
      {w:328,d:139,h:42,g:658,hs:"3/5",bat:3750,poll:1000,mount:"gasket",conn:"tri",soft:t("app de RK (Windows)","RK app (Windows)"),src:RK("m75-wireless-gaming-keyboard")});
    board("Royal Kludge","R65",{keys:66,size:"65k",price:65,legStyle:"shine",legendPos:"corner",profile:"mda",look:{e:"round",t:2}},[
      ["Black","#4a4b52",TH("#2a2b2f","#eadbd0","#5d5f68","#ffffff","#d9cdc0","#2f2a25"),ends(["#e0d0c8","#33291f"])],
      ["Cyan","#8ccfd0",TH("#f1f4f4","#2b6f72","#7cc3c5","#0f3a3c","#7cc3c5","#0f3a3c")]
    ],[sw("Royal Kludge","Cream","L",null,null,null,"#efe2c0")],"label flip",["pc","gasket",3,1],
      {w:332,d:117,h:41,g:580,hs:"3/5",bat:3750,poll:1000,mount:"gasket",conn:"cable",fw:"QMK/VIA",soft:"VIA (web)",src:RK("r65-wired-gaming-mechanical-keyboard")});
    board("Womier","SK80",{keys:81,size:"75s",price:85,...PRINT,look:{scr:"fr",e:"round",t:2},
      info:t("Kanagawa aproximado con colores lisos, sin la ilustración. Medidas exteriores aproximadas.","Kanagawa shown with flat colours, without the artwork. Outer size is approximate.")},[
      ["White Kanagawa","#eceef0",TH("#f3f3ef","#23355c","#27406f","#ffffff","#27406f","#ffffff"),tint("#f3f3ef","#23355c",F_OUTER+" space")],
      ["Black Kanagawa","#1d1f26",TH("#26335a","#f0ede2","#1f2a4c","#f0ede2","#f0ede2","#23355c"),tint("#f0ede2","#23355c","f5 f6 f7 f8 "+ARROW_IDS)],
      ["Foundation","#e9c3ae",TH("#e8a98f","#4a2517","#f4e6cd","#4a2f1c","#f4e6cd","#4a2f1c"),tint("#e8a98f","#4a2517",F_OUTER+" "+ARROW_IDS)]
    ],[sw("Womier","Lineal de serie","L",null,null)],"label flip",["pc","gasket",3,1],
      {g:680,hs:"3/5",mount:"gasket",conn:"cable",soft:t("app de Womier (Windows)","Womier app (Windows)"),src:["https://womierkeyboard.com/products/womier-s-k80"]})
  }
  FACTORY_VARIANT_REFS.set("Qwertykeys QK60 HE",SPECS["Qwertykeys QK60 HE"].src[0]);
  const sonicColours=[["Silver","#c6c7ca"],["Black","#222327"],["Grey","#575960"],["Purple","#7951b1"],["Green","#295b44"],["Sand Gold","#c3ab8d"]];
  const sonicCaps=TH("#27292f","#e3e5e9","#202228","#e3e5e9","#22242a","#fcfcff");
  const nova={...stockSw("Owlab","Nova","HE"),travel:3.5,bottom:50,housing:"c/b",stem:"#4398b4"};
  const palette=sonicColours.flatMap(([finish,c])=>["ansi","iso"].map(std=>[
    finish+" · "+(std==="ansi"?"ANSI":"ISO (ES)"),c,sonicCaps,
    {esc:{cap:"#23252a",leg:"#fafafa",txt:"✧",stock:1}},
    {std,lang:std==="ansi"?"en":"es"}
  ]));
  board("Qwertykeys","Neo65 Sonic HE+",{
    keys:67,size:"65",price:151.5,material:"alu",capMat:"JEL",profile:"cherry",legendPos:"top",
    look:{e:"sharp",u:"center",f:17,a:8,w:"none"},rgb:true,rgbMode:"solid",rgbColor:"#28bcb6",hwRGB:true,legStyle:"print",
    info:t("NeoFlux · 8 kHz · placa de carbono, juntas de silicona y luz inferior. Nova de 3,5 mm y 50 gf al fondo. La vista ISO adapta las leyendas al español. Acabados simulados.",
      "NeoFlux · 8 kHz · carbon fibre plate, silicone gaskets and underglow. Nova switches with 3.5 mm travel and 50 gf bottom-out. ISO preview uses Spanish legends. Simulated finishes.")
  },palette,[nova],"sonic round",["cf","gasket",3,1],
    {w:310.35,d:107.8,g:1500,hs:"he",poll:8000,mount:"gasket",soft:"NeoFlux",
      src:["https://www.qwertykeys.com/products/neo65-sonic-he-hall-effect-custom-keyboard","https://monacokeys.de/en/products/neo65-sonic-he-65-aluminium-hall-effect-keyboard"]});
  // Factory legends follow the physical columns, including staggered rows.
  const graphite=TH("#343336","#f8f6f1","#201f22","#f3f0e9","#a13622","#fffafa");
  const fade={};
  for(const [ids,cap,leg] of [
    ["esc tab caps lshift lctrl lwin lalt q a z 1","#1d1c1e","#fafafa"],
    ["2 s x 3 e d c","#272629","#f6f5f4"],["4 r f v 5 t g b","#333235","#ffffff"],
    ["6 y h n 7 u j m","#444246","#ffffff"],["8 i k comma 9 o l period ralt","#666466","#ffffff"],
    ["0 p semicolon slash fn","#959293","#fefefe"],["minus menu","#d3d1d1","#262527"],["lbracket quote","#b6b4b6","#ffffff"],
    ["equal bksp rbracket backslash rctrl","#eeeceb","#272427"],["w","#a43e27","#ffffff"]])
      Object.assign(fade,tint(cap,leg,ids));
  const signature={
    esc:{cap:"#1d1c1e",leg:"#fafafa",art:"mag_escape",stock:1},
    space:{cap:"#1e1d20",leg:"#fafafa",art:"mag_bar",stock:1},
    enter:{cap:"#211f22",leg:"#fafafa",art:"mag_enter",stock:1},
    rshift:{cap:"#1e1d20",leg:"#fafafa"},bksp:{cap:"#ebe9e8",leg:"#272427",txt:"← Backspace",stock:1}
  };
  // Same ANSI kit as the reference photo. Finish names match the six
  // choices in the manufacturer's picker, including the two coated cases.
  const maggerPalette=[
    ["Dead Space Grey","#948f89"],["Moonlight Silver","#cdced0"],
    ["Ano-Black","#242528"],["Ano-Gold","#d3c4a8"],
    ["E-Cold White","#f0f0ef","ecoat"],["E-Yellow","#f6b619","ecoat"]
  ].map(([finish,c,material="alu"])=>{
    const caps={...fade,...signature};
    if(material==="ecoat"){
      caps.w={cap:finish==="E-Yellow"?"#ad4e18":"#b46627",leg:"#ffffff"};
      caps.enter={...caps.enter,art:"mag_enter_amber"}
    }
    if(finish==="Ano-Black"){
      caps.w={cap:"#373339",leg:"#ffffff"};
      caps.enter={...caps.enter,art:"mag_enter_black"}
    }
    return [finish,c,graphite,caps,{material}]
  });
  board("Luminkey","Magger60 HE",{keys:61,size:"60",price:80.95,material:"alu",...PRINT,
    look:{e:"chamfer",u:"left",a:7,f:17.5},stab:"plate",rgb:true,rgbMode:"solid",rgbColor:"#ffffff",
    info:t("Oferta Dead Space Grey, sin envío ni impuestos de importación. Aluminio 6063, FR4 de 1,5 mm, RGB, Rapid Trigger y 8 kHz. Gráficos aproximados.",
      "Dead Space Grey offer, excluding shipping and import charges. 6063 aluminium, 1.5 mm FR4, RGB, Rapid Trigger and 8 kHz. Approximate artwork.")},
    maggerPalette,
    [sw("Luminkey","Magger","HE",36,3.5,null,"#dedcdb")],"magger strip",["fr4","gasket",3,1],
    {w:291,d:110,g:1000,hs:"he",poll:8000,mount:"gasket",soft:"Luminkey Web Drive",src:["https://www.luminkey.com/products/magger60-he-magnetic-gaming-keyboard","https://www.luminkey.com/cdn/shop/files/magger60_3_fa532d69-85ca-4964-8e66-9d2fb4353c4a.jpg?v=1766393018"]});
  const green="#58d9ad",white="#f4f3ef",ink="#1b1b20";
  board("Razer","Reclusa X Mini 65%",{keys:69,size:"65",price:69.99,capMat:"ABS",ks:"razer",
    look:{e:"sharp",u:"left"},info:t("ISO español · ABS de doble inyección, dos capas de silicona. Base aproximada.",
      "Spanish ISO · double-shot ABS, two silicone layers. Estimated underside.")},
    [["ISO ES",ink,TH(ink,white,white,ink,green,ink),{
      ...tint(green,ink,"esc enter space up down left right"),
      ...tint(ink,white,"del pgup pgdn ins"),
      ...tint(white,ink,"backslash nonus_hash nonus_bslash tab caps bksp lshift rshift lctrl lwin lalt ralt fn rctrl")
    },{std:"iso",lang:"es"}]],[factorySwitch("Razer","Orange","T")],"label flip",["alu","tray",2,1],
    {hs:"3/5",soft:"Razer Synapse",src:["https://www.razer.com/es-es/gaming-keyboards/razer-reclusa-x-mini-65"]});
  // HE compacts, appended to preserve saved preset indices.
  const bhInk="#22242c",mint="#a9e3d1",purple="#7664be";
  board("NuPhyX","BH65",{keys:68,size:"65",material:"alu",price:Math.round(139*USD_EUR),...PRINT,
    look:{e:"sharp",u:"left",f:20,a:6},sideLight:true,stab:"plate",
    info:t("ANSI · RGB lateral · montaje tray. Desconecta el cable antes de cambiar switches.",
      "ANSI · side lighting · tray mount. Disconnect power before replacing switches.")},
    [["Black Hole","#252733",TH(bhInk,mint,bhInk,mint,purple,mint),
      {...tint(purple,mint,"esc enter up left down right"),bksp:{txt:"Back",cap:bhInk,leg:mint}}]],
    [factorySwitch("Gateron","Magnetic Jade Pro","HE",{housing:"c/g"}),
     sw("Gateron","Magnetic Jade Gaming","HE",36,3.5,null,"#dbe6f5","c/b")],
    "bh65 none",["alu","tray",2,1],{w:321.5,d:114.8,h:29.9,ang:6,g:1103,hs:"he",poll:8000,mount:"tray",soft:"NuPhyIO",
      src:["https://nuphy.com/products/bh65","https://www.rtings.com/keyboard/reviews/nuphyx/bh65"]});
  const kafka=[];
  for(const [finish,c] of [["Silver","#c4c0bb"],["Warm Gray","#726e68"],["Black","#232324"]])
    for(const [wood,fc] of [["Maple","#d4b292"],["Walnut","#79533d"]])
      for(const [caps,bg,fg] of [["Classic Beige","#d8cebb","#262325"],["WoB","#1c1c1e","#f4f3ef"]])
        kafka.push([finish+" · "+wood+" · "+caps,c,TH(bg,fg,bg,fg,bg,fg),{},
          {look:{e:"sharp",u:"center",a:6,f:22.4,w:"none",fc}}]);
  board("Typface","Kafka HE",{keys:67,size:"65",material:"alu",price:Math.round(279*USD_EUR),...PRINT,
    capMat:"ABS",ks:"kafka",rgb:false,
    info:t("Venom65 HE · sin RGB. Frontal de arce o nogal, peso de latón y ABS de doble inyección. Montaje gasket u O-ring.",
      "Venom65 HE · no RGB. Maple or walnut front, brass weight and doubleshot ABS. Gasket or O-ring mount.")},
    kafka,[factorySwitch("Geon","Raw HE 40","HE")],"kafka strip",["alu","gasket",0,1],
    {w:313.9,d:111.9,h:29.5,g:1600,ang:6,hs:"he",poll:8000,mount:"gasket",soft:"Venom",
      src:["https://typface.com/pages/kafka","https://divinikey.com/products/typface-kafka-he-switches-reference-only"]});
  const hbPaper="#eaeaf0",hbDark="#222435",hbSun="#f5dc3d",hbRed="#f12825";
  function bird(n,c,mod,special,fg=hbDark){
    return [n,c,TH(hbPaper,hbDark,mod,"#f4f4f8",special,fg),{
      ...tint(special,fg,"esc enter space left right up down"),
      ...tint(mod,"#f4f4f8","bksp ins del pgup pgdn")}]
  }
  board("Click Clack × Kochi","Hummingbird68",{keys:68,size:"65",material:"alu",price:Math.round(99*USD_EUR),
    ...PRINT,ks:"bird",look:{e:"diamond",u:"center",a:7,f:19},rgb:true,
    info:t("Dimensiones estimadas a partir de la vista cenital. Click Clack desaconseja desmontar el teclado o extraer los switches calibrados.",
      "Dimensions estimated from the top view. Click Clack advises against disassembly and removal of the calibrated switches.")},[
      bird("Argent","#c0c1c8","#172242","#92949c","#fafafa"),
      ["Onyx","#29282b",TH("#19191d","#f0f0f4","#202025","#fb6d59",hbRed,"#262229"),
        {...tint(hbRed,"#282224","esc enter space left right up down"),...tint("#1c1c20","#f48a73","bksp ins del pgup pgdn")}],
      bird("Glacial","#b9dbe3","#097b9c","#78ced6"),
      bird("Gold","#c2ac94","#153b3e",hbSun),
      bird("Verdant","#193d39","#183637",hbSun),
      ["Inferno","#962b26",TH("#d84436","#fff9f0","#d6672b","#fff3df","#e4e6e1","#44484a"),
        {...tint("#e4e6e1","#44484a","esc enter space left right up down"),...tint("#cd592b","#fff8ee","bksp ins del pgup pgdn")}]
    ],[stockSw("Kochi","Elven Blink","HE",{force:37,bottom:50,travel:3.85,housing:"c/w",stem:"#bcdcd8"})],
    "bird none",["alu","tray",1,1],{g:1757,poll:8000,soft:"Hummingbird68 Driver",
      src:["https://clickclack.io/products/click-clack-x-kochi-hummingbird68-magnetic-switch-mechanical-keyboard-kit","https://clickclack.io/pages/hummingbird68-documents"]});
  addCommunityKits()
}

/* ---------- bases sin switches ni teclas ---------- */
function addCommunityKits(){
  const t=bi,TRI="tri-modo (cable, Bluetooth y 2,4 GHz)",EITHER="cable o tri-modo (cable, Bluetooth y 2,4 GHz)";
  const HOT="hotswap (tipo de pin no especificado)",HOT_OR_SOLDER="hotswap (tipo de pin no especificado) o no (solder)",SOLDER="solo para soldar (solder)";
  const divi=u=>"https://divinikey.com/products/"+u,cannon=u=>"https://cannonkeys.com/products/"+u;
  // dim: ancho y fondo exteriores en mm, solo cuando los publica la marca.
  function kit(b,m,lay,keys,size,x){
    const {look,dim,base="plain round",...rest}=x,name=b+" "+m;
    BASE_PROFILES.set(name,base+" approx");
    KITS.push({b,m,lay,keys,size,mat:"alu",matN:"aluminium",fin:"anodized",leds:null,flex:null,conn:"cable",bat:null,knob:false,screen:false,rgb:"none",fw:"VIA",
      ang:null,kg:null,front:null,cur:"€",v:1,px:0,foam:[],stab:{inc:null,brand:null,type:null,lube:null},pb:t("precio en dólares pasado a euros con impuestos","US price converted to euros with tax"),...rest,
      look:{b:"none",bs:"silver",bt:"",u:"left",w:"none",wf:"mirror",t:2,ind:"none",e:"auto",f:rest.front||0,a:rest.ang||0,k:"aftuw",...look}});
    if(dim){NEW_BOARDS.set(name,{keys,size});SPECS[name]={w:dim[0],d:dim[1],src:rest.src}}
  }
  kit("Qwertykeys","Neo65","65% · MX",67,"65",{
    col:[["Black","#222328"],["Silver","#c7c7cd"],["Green","#295850"],["Purple","#755891"]],
    mount:"gasket / O-ring",plates:["PC","FR4","aluminio","fibra de carbono"],hs:"hot-swap 5-pin",price:105,conn:TRI,
    ang:8,front:17,dim:[310.35,107.8],look:{u:"center",e:"sharp",t:0},base:"neoClassic round",
    note:t("Neo65 original con PCB tri-modo y peso de latón. Precio orientativo según configuración.",
      "Original Neo65 with tri-mode PCB and brass weight. Estimated price varies by configuration."),
    src:["https://www.qwertykeys.com/products/neo65-1","https://techjioblog.com/2023/08/25/review-neo65-custom-mechanical-keyboard/"]});
  // Separate builds keep plate, stabilizer, firmware and budget associated
  // with the chosen PCB when a build is saved or sent to the comparator.
  function heBuild(caseName,m,parts,base,plates,fw,src,note){
    const donor=KITS.find(k=>k.m===caseName);
    kit("KBDfans",m,"60% ANSI · HE",61,"60",{...donor,m,parts,base,plates,fw,src:[...donor.src,...src],
      hs:"hot-swap magnético",defaultPlatform:"he",ansiOnly:true,bat:null,conn:"USB-C",note,det:"",
      stab:{inc:false,type:"screw",brand:null,lube:null},price:Math.round(parts.reduce((p,x)=>p+x[1],0)*100)/100,
      pb:t("Montaje orientativo por piezas","Estimated component cost")})
  }
  heBuild("Tofu60 Redux V2 (solo carcasa)","Venom60 HE · Tofu60 Redux V2",
    [["Redux V2",72.59],["GEON Venom60 HE",89.9],["FR4 6.25u",23.9]],"plain strip",["FR4"],"GEON",
    ["https://geon.works/products/venom-60-he","https://www.maxgaming.com/en/plates-pcb-plates/venom60he-plate-625u-fr4"],
    t("Simulación GH60. Placa GEON FR4 de 1,5 mm, ocho tornillos y estabilizadores de PCB. Verifica puerto y postes.",
      "GH60 simulation. GEON 1.5 mm FR4 plate, eight screws and PCB stabilizers. Verify port and mounting points."));
  heBuild("Tofu60 3.0","HE · Tofu60 3.0",
    [["Tofu60 3.0",150],["HE ANSI PCB",74.9],["USB-C + FPC",12.9],["HE plate",15]],"plain round hex",["aluminio"],"Tofix",
    ["https://kbdfans.com/products/tofu60-3-0"],t("Configuración HE con placa específica y módulo USB-C separado. Confirma los estabilizadores antes de comprar.",
      "HE build with a dedicated plate and separate USB-C board. Verify stabilizer compatibility before purchase."));
  kit("Wooting","Alumaze60","60% ANSI · 60HE+ Module",61,"60",{
    ansiOnly:true,caseOnly:true,parts:[["Alumaze60",129.90],["60HE+ Module",149.90]],price:279.80,
    col:[["Just Black","#222326"],["Just White","#f1efea"],["Concrete Gray","#888889"],["Lavender Purple","#aca0c6"],["Ocean Blue","#42689d"],["Blossom Pink","#eeb6c5"]],
    mount:"tray mount",plates:["PC"],hs:"magnético · 60HE+",defaultPlatform:"he",ang:4,kg:.575,fw:"Wootility",rgb:"per-key",
    dim:[305,107],footprint:[305,107],look:{e:"chamfer",u:"left",a:4,t:0},base:"maze white",
    pb:t("MaxGaming · módulo incluido en el cálculo","MaxGaming · module included in estimate"),
    note:t("Carcasa GH60 de 575 g. Gomas traseras intercambiables de 4° o 7,5°. Vista de 4° con módulo 60HE+ ANSI.",
      "575 g GH60 case. Interchangeable 4° or 7.5° rear feet. Shown at 4° with the ANSI 60HE+ module."),
    src:["https://wooting.io/product/alumaze60","https://www.maxgaming.com/en/wooting","https://www.maxgaming.com/en/plates-pcb-plates/wooting-60he-module-ansi"]});
  kit("Geon","F1-8X V2","TKL",87,"tkl",{caseOnly:true,parts:[["Kit de carcasa (con placa y pesos)",476],["PCB hot-swap",90]],price:566,
    col:[["Black","#202124"],["Silver","#c9cbce"],["Silver / Grey","#a9adb3"],["Burgundy","#6b2230"],["Navy","#27375a"],["Green / Brown","#4c5f4a"]],
    mount:"o-ring",plates:["aluminio"],hs:HOT_OR_SOLDER,ang:9,kg:3.3,front:16.5,fw:"QMK/VIA",look:{w:"plate",wf:"colored",a:9},src:[divi("geon-f1-8x-v2-barebone-keyboard-kit"),divi("geon-f1-8x-v2-add-ons")],
    note:t("TKL coreano de referencia. Junta tórica alrededor de la placa, seis pesos de cobre y una placa con láminas flexibles. La PCB va aparte.","The Korean reference TKL. An O-ring around the plate, six copper weights and a leaf-spring plate. The PCB is sold separately."),
    det:t("Seis pesos de cobre sin tratar y chapa trasera de acero; existe en versión WK y WKL.","Six raw copper weights and a steel rear tag; sold as WK or WKL.")});
  kit("KBDfans","Tofu TKL R2","TKL",87,"tkl",{base:"tofu round hex",caseOnly:true,parts:[["Carcasa superior",82],["Carcasa inferior",66],["PCB hot-swap con cable",50],["Placa",19]],price:217,fin:"anodized / e-coat",
    col:[["Black","#1f1f21"],["Silver","#c6c8cb"],["Gray","#6f7379"],["Red","#a12b2f"],["E-White","#f0f0ed"],["Celadon","#a9c4b2"],["Muted Teal","#4f7c80"],["Warm Silver","#c9c0b2"]],
    mount:"top mount / PCB gasket (sin placa opcional)",plates:["aluminio","fibra de carbono","PC","FR4"],hs:"PCB a elegir: solder, hot-swap con cable, hot-swap dual-mode o HE",conn:"cable o dual-mode (según la PCB)",ang:9,kg:null,
    look:{w:"bar",wf:"brushed",a:9},src:[divi("kbdfans-tofu-tkl-keyboard"),divi("kbdfans-tofu-tkl-bottom-case"),divi("kbdfans-tofu-tkl-accessories")],
    note:t("La Tofu en formato TKL. Se eligen por separado las dos mitades de la carcasa, la PCB, la placa y las barras de peso.","The Tofu in TKL form. Both case halves, the PCB, the plate and the weight bars are picked separately."),
    det:t("Dos barras de peso de aluminio, acero o cobre. Montada pesa hasta 4,9 kg.","Two weight bars in aluminium, steel or copper. Up to 4.9 kg built.")});
  kit("KBDfans","Athena75","75+screen",80,"75s",{price:209,screen:true,col:[["E-White","#f1f1ee"],["Black","#1f1f21"],["Red","#a12b2f"],["Dark Blue","#25365c"],["Light Blue","#8fb3d6"],["Pine Green","#2f4f43"],["Silver","#c6c8cb"],["Light Purple","#b0a3cf"],["Tiffany","#7fc9c0"]],
    fin:"anodized / e-coat",mount:"top mount / PCB gasket (sin placa opcional)",plates:["aluminio","FR4","PC","fibra de carbono"],hs:HOT_OR_SOLDER,ang:9,kg:2.2,look:{scr:"fr",w:"bar",a:9},
    foam:["Poron en placa","IXPE bajo switches","lámina PET","Poron en carcasa"],src:[divi("kbdfans-athena75-keyboard"),divi("kbdfans-athena75-accessories")],
    note:t("75% con pantalla cuadrada enmarcada en metal y un búho grabado en la base.","75% with a metal-framed square display and an owl engraved on the underside."),
    det:t("Pantalla para hasta cinco GIF, tecla en la esquina y pulsador sobre las flechas. Peso interior de acero.","Display for up to five GIFs, a corner key and a button above the arrows. Stainless steel internal weight.")});
  kit("KBDfans","Agar","60 (HHKB)",60,"60",{base:"plain strip",price:187,dim:[297,123],col:[["Black","#1f1f21"],["Camo Green","#5d6650"],["Burgundy","#6b2230"],["E-White","#f0f0ed"],["Silver","#c6c8cb"],["E-Beige","#ddd3bf"],["Light Pink","#e6bcc4"],["Light Blue","#a9c6df"],["Lavender","#b7aed0"]],
    fin:"anodized / e-coat",mount:"gasket",plates:["PC"],hs:HOT,rgb:"underglow",ang:9,front:15.2,look:{w:"bar",wf:"colored",e:"round",a:9,f:15.2},src:[divi("kbdfans-agar-keyboard")],
    note:t("60% con distribución HHKB y curvas suaves en las esquinas tapadas. También en policarbonato.","60% HHKB board with soft curves around the blockers. Also sold in polycarbonate."),
    det:t("Barra de peso de cobre. La placa descansa sobre bloques de silicona moldeados.","Copper weight bar. The plate rests on moulded silicone blocks.")});
  kit("MM Studio","Class65 V3","65 + F1-F5",71,"65",{base:"plain round brass",price:305,fin:"anodized / spray",col:[["Retro White","#e6e1d4"],["Retro Green","#8fa392"],["Retro Red","#a5483f"],["Silver","#c6c8cb"]],
    mount:"top mount / gasket",plates:["cobre","latón","PP","aluminio"],hs:HOT_OR_SOLDER,ang:7,kg:2.7,fw:"QMK/VIA",look:{w:"plate",wf:"pvd",a:7},src:[divi("mm-studio-class65-v3-keyboard")],
    note:t("65% de aire retro con F1-F5 en columna a la izquierda.","Retro 65% with F1-F5 in a left column."),
    det:t("Peso de latón con tratamiento contra la oxidación. Trae solenoide y zumbador.","Brass weight with an anti-tarnish finish. A solenoid and a buzzer are included.")});
  kit("Wind Studio","Wind X80","TKL",88,"tkl",{caseOnly:true,parts:[["Kit de carcasa (con peso)",364],["PCB tri-modo hot-swap",48],["Placa",19]],price:431,fin:"anodized / e-coat / spray",
    col:[["Black","#1f1f21"],["Retro White","#e4dfd2"],["E-White","#f0f0ed"],["Dark Gold","#8a734c"],["Violet","#8a7fb0"],["Silver","#c6c8cb"],["Dark Gray","#53565c"],["Orange","#d9713a"]],
    mount:"gasket",plates:["PP","FR4","PC","aluminio"],hs:HOT_OR_SOLDER,conn:EITHER,bat:4400,ang:7,look:{w:"plate",wf:"mirror",a:7},src:[divi("wind-studio-wind-x80-keyboard-kit-anodized-black"),divi("wind-studio-wind-x80-pcb"),divi("wind-studio-wind-x80-plates")],
    note:t("TKL minimalista con un bloque de peso enorme y un marco central de otro color. Admite montaje sándwich.","Minimal TKL with a huge weight block and a contrasting mid frame. Sandwich mount is optional."),
    det:t("Acento frontal, bloque de peso y marco central a juego: aluminio, acero PVD o latón.","Front accent, weight block and mid frame come in aluminium, PVD steel or brass.")});
  kit("Wind Studio","Z75","75",81,"75",{price:524,col:[["Black / Silver","#1f1f21"],["Red / Black","#9c2b30"],["Blue / Black","#24406e"],["Silver / Blue","#c6c8cb"],["Grey / Black","#9ea2a8"],["Green / Silver","#3f6b55"]],
    mount:"gasket",plates:["POM","aluminio"],hs:HOT_OR_SOLDER,conn:"cable + BT",bat:5000,ang:7,foam:["Poron en placa","espuma de PCB","espuma de carcasa","IXPE bajo switches"],look:{w:"plate",wf:"pvd",e:"round",a:7},src:[divi("wind-studio-z75-keyboard-kit"),divi("wind-studio-z75-accessories")],
    note:t("75% redondeado con paneles laterales en acero PVD. El número de teclas se ha contado sobre la foto.","Rounded 75% with PVD side panels. The key count was read from the photo."),
    det:t("Indicador luminoso sobre las flechas y peso trasero en PVD negro o plata.","Light indicator above the arrows and a rear weight in black or silver PVD.")});
  kit("Chaosera","Heracles 80","TKL",87,"tkl",{price:481,fin:"anodized / spray",col:[["Starry Night","#1f1f21"],["White Light","#efefec"],["Black Knight","#141416"]],
    mount:"gasket",plates:["PC"],hs:HOT,flex:true,ang:6,kg:3.7,foam:["espuma de PCB","IXPE bajo switches","Poron en carcasa"],look:{w:"large",wf:"pvd",a:6},src:[divi("chaosera-heracles-80-tkl-keyboard")],
    note:t("TKL de casi cuatro kilos con carcasa doble y bisel dorado.","A TKL of almost four kilos with a two-piece case and a gold chamfer."),
    det:t("Peso de acero con relieve en PVD. Incluye una tecla artesanal con cabeza de león.","Steel weight with a PVD relief. A lion-head artisan keycap is included.")});
  kit("Swagkeys","Eave65 Plus","65",67,"65",{base:"plain strip",price:76,dim:[320,115],mat:"pc",matN:"polycarbonate",fin:"transparent",col:[["Clear","#e6ebee"],["Blue","#9cc0de"],["Pink","#ecb9c8"]],
    mount:"gasket",plates:["PC"],hs:HOT,ang:7,front:17.3,foam:["espuma de carcasa","espuma de placa","lámina PE"],look:{a:7,f:17.3},src:[divi("swagkeys-eave65-plus-keyboard")],
    note:t("La base barata de Swagkeys: carcasa transparente, montaje sobre silicona y PCB con VIA.","Swagkeys' budget base: clear case, silicone gaskets and a VIA PCB."),
    det:t("Lleva un peso de silicona dentro. Hay carcasa superior de aluminio aparte.","It has a silicone weight inside. An aluminium top case is sold separately.")});
  kit("Qwertykeys","Neo98","98",101,"98k",{base:"neo strip",price:107,dim:[398.4,133.8],col:[["Black","#1f1f21"],["Teal","#4b8a8c"],["Slate Blue","#5a6f8f"],["Taupe Grey","#8d847a"],["Orange","#d9713a"],["Dusty Rose","#c08d92"],["Silver","#c6c8cb"],["Sage","#9db09a"]],
    mount:"gasket",plates:["aluminio","PP"],hs:HOT,conn:EITHER,bat:4400,ang:7,front:17.6,foam:["espuma de PCB","lámina PE","espuma de carcasa"],stab:{inc:null,brand:"Qwertykeys NeoStab",type:"plate",lube:null},look:{w:"plate",wf:"pvd",a:7,f:17.6},src:[divi("qwertykeys-neo98-keyboard"),divi("qwertykeys-neo98-accessories")],
    note:t("El Neo grande: 98% de aluminio por unos 100 $. Distribución sacada del archivo de VIA de la marca.","The big Neo: an aluminium 98% for about $100. Layout taken from the brand's VIA file."),
    det:t("Peso de acero en espejo, dorado o plata. Admite gaskets de Poron, de silicona o montaje superior.","Steel weight in mirror, gold or silver. Takes Poron or silicone gaskets, or top mount.")});
  kit("Qwertykeys","Neo70","TKL sin fila F",71,"65",{base:"neo strip",caseOnly:true,parts:[["Carcasa",12],["PCB hot-swap con cable",63],["Placa",29],["Barra de peso",43],["Chapa",22]],price:169,dim:[356.5,107.8],fin:"anodized / spray",
    col:[["Black","#1f1f21"],["Navy","#27375a"],["Silver","#c6c8cb"],["White","#f0f0ed"],["Retro White","#e4dfd2"],["Red","#b23434"],["Pink","#e6b7c2"],["Lilac","#bcb0d8"],["Avocado","#9fae7a"]],
    mount:"o-ring / gasket",plates:["PC","POM","FR4","aluminio","fibra de carbono"],hs:HOT_OR_SOLDER,conn:EITHER,ang:8,kg:1.26,front:17.5,foam:["lámina PE","espuma de PCB","Poron en carcasa"],stab:{inc:true,brand:"Qwertykeys NeoStab",type:"plate",lube:null},
    look:{w:"bar",wf:"colored",a:8,f:17.5},src:[divi("qwertykeys-neo70-case"),divi("qwertykeys-neo70-pcb"),divi("qwertykeys-neo70-plate"),divi("qwertykeys-neo70-weight-bar")],
    note:t("Un TKL sin la fila de funciones. Carcasa, PCB, placa, peso y chapa se compran por separado, pero en un mismo pedido.","A TKL without the function row. Case, PCB, plate, weight and badge are separate items in one order."),
    det:t("Peso en barra de aluminio, cobre o acero. La primera tecla es Esc y º se saca con Fn.","Weight bar in aluminium, copper or steel. The first key is Esc; the grave key sits on Fn.")});
  kit("Wuque Studio","Ikki68 Aurora R2","65",69,"65",{price:264,mat:"pc",matN:"polycarbonate",fin:"transparent",col:[["Aurora Clear","#e6ebee"],["Aurora Fog","#c9ced4"],["Aurora Blue","#9cbfe0"],["Aurora Pink","#eeb9c9"],["Aurora Snow","#f1f1ef"]],
    mount:"gasket",plates:["PC"],hs:HOT,conn:EITHER,ang:6.5,kg:.72,foam:["silicona"],stab:{inc:false,brand:null,type:null,lube:null},look:{a:6.5},src:[cannon("ikki68-aurora-r2-keyboard")],
    note:t("Policarbonato inyectado, muy ligero y con gaskets que se quitan o ponen para ajustar el rebote.","Injection-moulded polycarbonate, very light, with gaskets you add or remove to tune the bounce."),
    det:t("Chapa con logo intercambiable a la derecha. La versión Snow lleva tapa de aluminio.","Swappable logo badge on the right. The Snow version has an aluminium top.")});
  kit("Meletrix","Zoom75","75+screen",79,"75s",{base:"lattice strip",price:281,screen:true,fin:null,col:[["EE Black","#1f1f21"],["EE White","#f0f0ed"],["EE Milk Tea","#d9c7ad"],["EE Navy","#27375a"],["EE Plum","#5b3150"],["EE Red","#b23434"],["EE Sky Blue","#a9c9e4"],["EE Wild Green","#5c7a52"],["SE Lavender","#b7aed0"],["SE Orange","#dd7436"]],
    mount:"gasket",plates:[],hs:HOT,conn:TRI,rgb:"per-key",fw:"QMK/VIA",look:{scr:"fr",w:"plate",wf:"pvd"},src:[cannon("zoom75")],
    note:t("El 75% que puso de moda el módulo intercambiable de pantalla o rueda.","The 75% that popularised the swappable display or knob module."),
    det:t("La esquina se elige: pantalla, tecla y rueda, dos teclas o chapa. PCB con cortes flexibles o sin ellos.","Pick the corner: display, key and knob, two keys or a badge. PCB with or without flex cuts.")});
  kit("Meletrix","Zoom65 V2.5","65+knob",66,"65k",{base:"lattice strip",price:245,knob:true,fin:null,col:[["SE Black","#1f1f21"],["SE E-White","#f0f0ed"],["SE Lavender","#b7aed0"],["SE Orange","#dd7436"],["EE Blush Pink","#ecc3c6"],["EE Cool Grey","#a3a8ae"],["EE Milk Tea","#d9c7ad"],["EE Navy","#27375a"],["EE Scarlet Red","#b8302f"],["EE Sky Blue","#a9c9e4"]],
    mount:"gasket",plates:[],hs:HOT,conn:TRI,rgb:"per-key",fw:"QMK/VIA",look:{w:"plate",wf:"pvd"},src:[cannon("zoom65-v25")],
    note:t("El 65% con rueda que consolidó a la familia Zoom, anterior al V3.","The 65% with a knob that established the Zoom family, before the V3."),
    det:t("Rueda en la esquina superior derecha. PCB tri-modo con cortes flexibles o sin ellos.","Knob in the top right corner. Tri-mode PCB with or without flex cuts.")});
  kit("CannonKeys","Satisfaction75 R2","75+knob+screen",81,"75s",{base:"plain round brass",price:713,knob:true,screen:true,fin:"anodized / e-coat",col:[["Black","#1f1f21"],["E-White","#f0f0ed"],["Navy","#27375a"],["Mermaid Purple","#6a5a94"],["Seaweed Green","#4f6b52"]],
    mount:"o-ring",plates:["latón","FR4","fibra de carbono"],hs:SOLDER,ang:6,kg:1.7,fw:"QMK/VIA",look:{scr:"fr",w:"plate",wf:"brushed",u:"right",a:6},src:[cannon("reference-satisfaction-75-keyboard-round-2-extras"),"https://docs.cannonkeys.com/satisfaction75/user_guide/"],
    note:t("Un clásico de compra en grupo: rueda de latón y pantalla OLED. Hay que soldar los switches.","A group-buy classic: brass knob and OLED display. The switches have to be soldered."),
    det:t("OLED en la esquina, rueda de latón debajo y USB a la derecha.","OLED in the corner, brass knob below it and USB on the right.")});
  kit("CannonKeys","Savage65","65",67,"65",{price:221,col:[["Dark Green","#2f4a3e"],["Green","#5f8a6b"],["Silver","#c6c8cb"],["Grey","#6f7379"],["Dark Blue","#25365c"],["Aquamarine","#7fc3bd"],["Lilac","#b7aed0"],["Black","#1f1f21"],["Rose Gold","#d1a493"]],
    mount:"o-ring",plates:["FR4"],hs:SOLDER,ang:7.5,kg:1.1,front:20,fw:"QMK/VIA",look:{e:"sharp",a:7.5,f:20},src:[cannon("savage65")],
    note:t("65% de la serie brutalista de CannonKeys, de líneas rectas y con PCB para soldar.","65% from CannonKeys' Brutalist series, all straight lines, with a solder PCB."),
    det:t("Montaje burger: tornillos superiores con juntas tóricas. Hay PCB hot-swap aparte.","Burger mount: top screws with O-rings. A hot-swap PCB is sold separately.")});
  kit("Smith + Rune","Iron165 R2","65",67,"65",{price:521,col:[["Teal","#1f4f55"],["Black","#1f1f21"]],
    mount:"gasket",plates:["aluminio"],hs:SOLDER,ang:7,look:{w:"large",wf:"mirror",a:7},src:[cannon("iron165-r2-keyboard")],
    note:t("65% de culto con chapa metálica en la esquina. Ya solo quedan restos de tienda. Colores aproximados: la tienda no los lista.","A cult 65% with a metal badge in the corner. Only leftover stock remains. Colours are approximate: the shop does not list them."),
    det:t("Aislado por completo sobre gaskets. La chapa y el peso van a juego.","Fully gasket isolated. The badge and the weight match.")});
  kit("Sensy","Seal80","TKL",87,"tkl",{price:423,dim:[356.2,137.2],fin:"anodized / e-coat",col:[["Silver","#c6c8cb"],["Ching","#7fa3a8"],["Red","#a12b2f"],["Blue","#2f558f"],["Green","#4b6f57"],["Orange","#d9713a"],["Purple","#6a5a94"],["Brown","#5f4838"],["Vintage Grey","#b9b5aa"],["Sparkle Black","#232326"]],
    mount:"top mount",plates:["aluminio","PEI","PC"],hs:HOT_OR_SOLDER,ang:9,kg:2.5,front:16.5,look:{w:"plate",wf:"brushed",a:9,f:16.5},src:[divi("sensy-seal-tkl-keyboard")],
    note:t("TKL que admite MX, Alps, SMK y Topre según la PCB. Compra en grupo con envío previsto a finales de 2026.","A TKL that takes MX, Alps, SMK or Topre depending on the PCB. Group buy due to ship in late 2026."),
    det:t("Barra amortiguadora entre la placa y la carcasa. Peso de latón, cobre o acero.","Buffer bar between the plate and the case. Weight in brass, copper or steel.")})
}
