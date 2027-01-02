// Luminkey: Magger68, Magger60 Ultra, Luminkey60 Pro, Luminkey65 y Luminkey75 V2.
// Medidas y switches: fichas de luminkey.com, divinikey.com, apos.audio y maxgaming.com enlazadas en src. Distribución, acabados y keycaps
// leídos sobre las fotos cenitales de la marca (docs/luminkey.md). Los colores son aproximados; los precios, orientativos.

/* ---------- distribuciones ---------- */
const mag68Keys=t=>plain65(t,["grave","del","pgup","pgdn"]);
for(const [key,make] of Object.entries({
  "65 Luminkey Magger68 Ultra":mag68Keys,"65 Luminkey Magger68 Plus":mag68Keys,
  "65 Luminkey Magger68 Professional":mag68Keys,"65 Luminkey Magger68 Performance":mag68Keys,
  "60 Luminkey Magger60 Ultra":COMMUNITY_LAYOUTS.get("60 Luminkey Magger60 HE"),
  "60 Luminkey Luminkey60 Pro":t=>{
    alpha4(t.k,0,0,t.iso,1.75);escRow(t.k);R(t.k,3,14,[["fn"]]);
    R(t.k,4,0,[["lctrl",1.5],["lwin"],["lalt",1.5],["space",7],["ralt",1.5],["rwin"],["rctrl",1.5]]);
    return t.done(15,5)
  },
  "65 Luminkey Luminkey65":t=>plain65({...t,short:[...BOT_65.slice(0,4),["ralt",1.25],["rctrl",1.25]]},["del","pgup","pgdn","fn"],true),
  "75k Luminkey Luminkey75 V2":t=>{
    // El brazo que sujeta el rodillo es una pieza aparte, del color de acento de cada acabado.
    t.fRow(["del"]);t.block75(["pgup","pgdn","menu"],{x:15.6,ax:13.2,dy:.2});
    t.k.push(dev("plate",15.2,0,1.4,1,{col:"trim"}),dev("knob",15.4,0,1,1,{on:1}),...lid([15,1.25,.6,3],[13.75,0,.25,1],[0,1,16.6,.25],[15.2,4.25,1.4,1.1]));return t.done(16.6,6.5)
  }
}))COMMUNITY_LAYOUTS.set(key,make);

/* ---------- piezas de acento de la carcasa ---------- */
// [color de la pieza, color de la base]. Cambian con el acabado, así que se leen del modelo y del color de la carcasa.
const LUMINKEY_TRIM={
  "Luminkey Magger68 Professional":{"#c6bab5":["#c4693f"],"#242327":["#3d3b40"],"#e2d9cb":["#c4693f"]},
  "Luminkey Luminkey75 V2":{"#b3b1b6":["#8d8a8f","#a9a7ac"],"#dedad6":["#c8602a","#d6d2cd"],"#4c4a4e":["#57273f","#3a383c"],"#1d1d1f":["#5f5148","#151517"],"#465040":["#2f362c","#2b2c2b"],"#dcd8cf":["#c8602a","#d6d2c9"]}
};
function luminkeyTrim(i=0,s=st){
  const own=LUMINKEY_TRIM[s.caseModel];
  return own?.[s.caseColor.toLowerCase()]?.[i]||(own?shade(s.caseColor,lum(s.caseColor)>.4?-.25:.22):"#c4693f")
}
const isMagger68=s=>/^Luminkey Magger68 /.test(s.caseModel)&&s.size==="65";

// Detalles de la tapa en unidades de tecla, medidos desde la esquina superior izquierda del bloque de teclas: [x, y, ancho, alto].
// Los leen la vista 2D (abajo) y la 3D (chassis.js).
function luminkeyDeck(s){
  if(shellSpec(s)?.line!=="lumin")return null;
  const m=s.caseModel;
  if(m==="Luminkey Magger68 Ultra")return{badge:[-.275,1.42,.17,1.16]};
  if(m==="Luminkey Magger68 Professional")return{strip:[.45,-.345,15.1,.1]};
  if(isMagger68(s))return{name:[15.2,-.2]};
  if(m==="Luminkey Luminkey60 Pro")return{pill:[6.62,-.335,1.76,.27]};
  return{wedge:[12.75,-.37,2.2,.3]}
}
const LUMINKEY_COPPER="#d2853f",LUMINKEY_LED=["#ffffff","#d9f4ff","#63d6ef"];
function luminkeyDetails(group,U,pad,padT,cc){
  const d=luminkeyDeck(st);if(!d)return;
  const box=([x,y,w,h],fill,rx=1.5,more={})=>el("rect",{x:pad+x*U,y:padT+y*U,width:w*U,height:h*U,rx,fill,...more},group);
  if(d.strip)box(d.strip,luminkeyTrim(),2,{stroke:shade(luminkeyTrim(),.3),"stroke-width":.6});
  if(d.name)txt(group,pad+(d.name[0]+.72)*U,padT+(d.name[1]+.06)*U,"Magger",8,lum(cc)>.4?"#00000066":"#ffffff66","end",600);
  if(d.badge){
    box(d.badge,"#b9b8bc",1.5,{stroke:"#77767c","stroke-width":.7});
    const [x,y,w,h]=d.badge,cx=pad+(x+w/2)*U,cy=padT+(y+h/2)*U;
    txt(group,cx,cy+2.3,"MAGGER ultra",6.6,"#2a2a2e","middle",700).setAttribute("transform",`rotate(-90 ${cx} ${cy})`)
  }
  if(d.pill){
    box(d.pill,"#0b0b0d",d.pill[3]*U/2);
    LUMINKEY_LED.forEach((c,i)=>el("circle",{cx:pad+(d.pill[0]+d.pill[2]/2+(i-1)*.48)*U,cy:padT+(d.pill[1]+d.pill[3]/2)*U,r:3,fill:c},group))
  }
  if(d.wedge){
    const [x,y,w,h]=d.wedge.map(v=>v*U),X=pad+x,Y=padT+y;
    el("path",{d:`M${X} ${Y+h}L${X+.34*U} ${Y}H${X+w-4}q4 0 4 4V${Y+h}Z`,fill:LUMINKEY_COPPER,stroke:shade(LUMINKEY_COPPER,-.3),"stroke-width":.8},group);
    el("rect",{x:X+w*.7,y:Y+h*.3,width:w*.2,height:h*.42,rx:1,fill:"#5fe3d0"},group)
  }
}

/* ---------- gráficos de serie simplificados ---------- */
// [id, ancho, trazos]; artisans.js los registra como impresiones de fábrica.
const ART_LUMINKEY=[];
for(const [tone,ink] of [["k","#242426"],["w","#eceaec"],["b","#f1ece9"]]){
  const add=(id,w,L)=>ART_LUMINKEY.push(["lk_"+id+"_"+tone,w,L.map(d=>[d,ink])]);
  add("tri",100,["M18 24H82L50 84ZM34 33L50 62L66 33L58 33L50 48L42 33Z"]);
  add("x",230,[0,1,2].map(i=>{const x=52+46*i;return`M${x} 34H${x+12}L${x+18} 43L${x+24} 34H${x+36}L${x+24} 50L${x+36} 66H${x+24}L${x+18} 57L${x+12} 66H${x}L${x+12} 50Z`}));
  add("loop",260,[0,1,2].map(i=>{const x=92+38*i;return`M${x-26} 50A26 20 0 1 0 ${x+26} 50A26 20 0 1 0 ${x-26} 50ZM${x-14} 50A14 9 0 1 1 ${x+14} 50A14 9 0 1 1 ${x-14} 50Z`}))
}
ART_LUMINKEY.push(
  ["lk_fox",100,[["M18 20L40 34H60L82 20V56L50 84L18 56Z","#d2602f"],["M30 50L50 62L70 50L50 80ZM34 42H42V48H34ZM58 42H66V48H58Z","#f4ebdf"]]],
  ["lk_redfox",260,[["M28 22H232V78H28ZM35 29H225V71H35Z","#f4ebdf"],["M46 62V38H62V52H55L64 62H57L51 53V62ZM51 43V48H57V43ZM72 38H90V43H77V47.500H88V52.500H77V57H90V62H72ZM98 38H110L117 45V55L110 62H98ZM103 43V57H108L112 53V47L108 43ZM126 38H144V43H131V48H142V53H131V62H126ZM152 38H171V62H152ZM157 43V57H166V43ZM178 38H184L190 46L196 38H202L193 50L202 62H196L190 54L184 62H178L187 50Z","#f4ebdf"]]]
);

/* ---------- catálogo ---------- */
const LUMINKEY_PRINT={legStyle:"print",legendPos:"corner",profile:"cherry"};
// finishes: [nombre, carcasa, tema, teclas sueltas, otros campos]. Un acabado puede llevar su propia lista de switches en `sws`.
function luminkeyBoard(name,cfg,finishes,switches,base,build,spec,source=spec.src[0]){
  const rows=finishes.flatMap(([n,c,theme,keyOv={},{sws=switches,...extra}={}])=>{
    for(const ov of Object.values(keyOv))ov.stock=1;
    return sws.map(sw=>stockChoice(sws.length>1?n+" · "+sw.name:n,c,theme,sw,{...STOCK_ANSI,keyOv,...extra}))
  });
  const {n,c,...first}=rows[0];
  addStockBoard("Luminkey",name,{material:"alu",...LUMINKEY_PRINT,...cfg,colour:c,...first,themeName:n},base,build,spec);
  auditedStock("Luminkey "+name,source,rows)
}
const luminkeyAstral=()=>stockSw("Luminkey","Astral","L",{force:45,travel:3.5,pre:2,housing:"c/w",stem:"#242327"});
// Tecla de PC translúcido dentro de un juego de PBT.
const jelly=(cap,leg,ids,marks={})=>Object.fromEntries(ids.split(" ").map(id=>[id,{cap,leg,jel:1,...(marks[id]&&{mk:marks[id]})}]));
const CLEAR_PC="#6f7178",ARROW_MARKS={up:"up",left:"left",down:"down",right:"right"};
// Magger60: A, S y D sin color, W y el marco del Enter del color del acabado.
const maggerClear=warm=>({...jelly(CLEAR_PC,"#f7f7f8","a s d",{s:"solo"}),...jelly(warm||CLEAR_PC,"#ffffff","w",{w:"wb"}),
  enter:{cap:warm||CLEAR_PC,leg:"#fafafa",art:"mag_enter_clear",jel:1}});

// Ocupa el sitio que ya tenía en el catálogo.
function addLuminkey75(){
  const t=bi,row=(c,l,ids)=>tint(c,l,ids),ids=a=>a.map(k=>k[0]).join(" ");
  const num=ids(NUM)+" bksp",q=ids(QR)+" tab backslash",a=ids(AR)+" caps",z=ids(ZR)+" lshift rshift up",b="lctrl lwin lalt ralt fn rctrl left down right",mid="f5 f6 f7 f8";
  const third=(c,l)=>({menu:{cap:c,leg:l,txt:"Home"}});
  const orange=g=>({...row(g,"#e0722f",num+" "+mid+" pgup pgdn up left down right"),...row("#e26a28","#fdf4ee","esc enter space"),...third(g,"#e0722f")});
  const qmk={info:t("Versión con cable y firmware QMK/VIA, 166 $.","Wired version with QMK/VIA firmware, $166."),price:177.62};
  luminkeyBoard("Luminkey75 V2",{keys:81,size:"75k",price:169.06,ks:"lk75",rgb:false,look:{e:"chamfer",a:7,f:19.85,w:"none",u:"left"},
    info:t("Trimodo, 158 $; solo cable, 144 $. El brazo del rodillo cambia de color con cada acabado. Cierre sin tornillos.",
      "Tri-mode, $158; wired only, $144. The roller arm changes colour with each finish. Screwless case.")},[
    ["Warm Orange-White","#dedad6",TH("#e3e2e6","#e0722f","#e3e2e6","#e0722f","#e26a28","#fdf4ee"),orange("#c6c2c7")],
    ["Carbon Black","#1d1d1f",TH("#333237","#e9e9eb","#333237","#e9e9eb","#333237","#e9e9eb"),{pgup:{cap:"#333237",leg:"#e9e9eb",txt:"Home"},pgdn:{cap:"#333237",leg:"#e9e9eb",txt:"PgUp"},menu:{cap:"#333237",leg:"#e9e9eb",txt:"PgDn"},lctrl:{cap:"#333237",leg:"#e9e9eb",txt:"Control"},lwin:{cap:"#333237",leg:"#e9e9eb",txt:"Code"}}],
    ["Aurora Silver","#b3b1b6",TH("#d8d7dc","#242326","#d8d7dc","#242326","#232225","#eeeeef"),{
      ...row("#b5b2b9","#242326",q),...row("#787579","#242326",a),...row("#626169","#232227",z),...row("#464449","#1c1b1e",b),
      ...row("#88858a","#242326","pgup pgdn"),...third("#77747a","#242326"),...row("#5d5a60","#242326","del"),...row("#232225","#eeeeef","esc enter space")}],
    ["Dead Space Grey","#4c4a4e",TH("#54525a","#eeeef0","#54525a","#eeeef0","#d9d7da","#262529"),{
      ...row("#333237","#eeeef0",num+" "+mid+" up left down right pgup pgdn"),...third("#333237","#eeeef0"),...row("#d9d7da","#262529","esc enter space")}],
    ["Ink Green · QMK/VIA","#465040",TH("#393834","#d8d7cf","#6b6e60","#2e3029","#aeaead","#2b2b2c"),{
      ...row("#aeaead","#2b2b2c",num+" space up left down right"),...row("#393834","#d8d7cf","esc del pgup pgdn "+mid),...third("#393834","#d8d7cf"),space:{cap:"#aeaead",leg:"#2b2b2c",txt:"SPACE"}},qmk],
    ["Warm Orange-White · QMK/VIA","#dcd8cf",TH("#d9dad3","#e0722f","#d9dad3","#e0722f","#e26a28","#fdf4ee"),orange("#b6b8b5"),qmk]
  ],[luminkeyAstral()],"lk75 strip",["pc","gasket",3,1],
    {w:332.4,d:142,h:19.85,g:1950,ang:7,hs:"3/5",bat:4400,poll:1000,mount:"gasket",conn:"tri",fw:t("QMK/VIA o VIAL en las PCB de cable","QMK/VIA or VIAL on wired PCBs"),soft:t("VIAL, VIA o app de Luminkey, según la PCB","VIAL, VIA or the Luminkey app, depending on the PCB"),
     src:["https://divinikey.com/products/luminkey75-v2-keyboard","https://www.luminkey.com/pages/user-guide"]},
    "https://divinikey.com/products/luminkey75-v2-keyboard")
}

function addLuminkeyBoards(){
  const t=bi,shop="https://www.luminkey.com/products/";

  /* Magger68: misma carcasa y placa; cambian el switch, la base y los adornos */
  const jade=factorySwitch("Gateron","Magnetic Jade Pro","HE");
  const whiteMax=stockSw("Gateron","Magnetic White Max","HE",{force:30,travel:4.1,housing:"c/w",stem:"#f2f2ef",note:"magnético lineal prelubricado, actuación ajustable"});
  const whitePro=stockSw("Gateron","Magnetic White Pro","HE",{force:30,travel:4.1,housing:"c/w",stem:"#f2f2ef",note:"magnético lineal, actuación ajustable"});
  const numbers="1 2 3 4 5 6 7 8 9 0 minus equal";
  const bars={};for(const id of "tab caps lshift rshift enter lctrl lwin lalt ralt fn rctrl del pgup pgdn".split(" "))bars[id]={cap:"#5f6063",leg:"#f1f1f2",mk:"bat"};
  const caps={
    gold:[TH("#5f6063","#f1f1f2","#5f6063","#f1f1f2","#a32722","#ffe9e6"),()=>({
      ...JSON.parse(JSON.stringify(bars)),...tint("#39373a","#f1f1f2",numbers+" grave"),bksp:{cap:"#39373a",leg:"#f1f1f2",mk:"bat"},...jelly("#b3201f","#fff0ee","esc up left down right",{esc:"bat",...ARROW_MARKS})}),{ks:"mag68g"}],
    black:[TH("#48484b","#efeff0","#48484b","#efeff0","#dbd8d8","#2a2a2d"),()=>({
      ...tint("#2b2a2e","#efeff0",numbers+" grave bksp"),...tint("#dbd8d8","#2a2a2d","lctrl lwin lalt space ralt fn rctrl"),...jelly(CLEAR_PC,"#f7f7f8","esc up left down right",{esc:"box",...ARROW_MARKS})}),{ks:"mag68k"}],
    white:[TH("#dfdee4","#1d1d20","#dfdee4","#1d1d20","#2b2a30","#f3f3f5"),()=>tint("#2b2a30","#f3f3f5","esc enter space"),{ks:"mag68"}],
    milky:[TH("#e0d9d2","#27305a","#e0d9d2","#27305a","#dd6a2c","#3a1706"),()=>jelly("#d2591b","#fff4ea","esc up left down right"),{ks:"mag68",kana:"sub",kanaCol:"#dd7a35"}]
  };
  const fin=(name,c,set,material="alu")=>{const [theme,ov,extra]=caps[set];return[name,c,theme,ov(),{material,...extra}]};
  const gold=fin("Ano-Champagne Gold","#c6bab5","gold"),black=fin("Ano-Black","#242327","black"),cold=fin("E-Cold White","#dcdbe0","white","ecoat"),milky=fin("E-Milky White","#e2d9cb","milky","ecoat");
  const copy=f=>JSON.parse(JSON.stringify(f));
  const mag=(name,price,sw,base,finishes,src,info)=>luminkeyBoard("Magger68 "+name,{keys:68,size:"65",price,rgb:true,rgbMode:"solid",rgbColor:"#ffffff",stab:"plate",
    look:{e:"chamfer",u:"left",a:7,f:16.5,w:"none"},info},finishes.map(copy),[sw],base,["alu","top",3,1],
    {w:319,d:110,g:1200,ang:7,hs:"he",poll:8000,mount:t("sándwich con silicona","silicone sandwich"),conn:"cable",soft:"Luminkey Web Drive",src});
  mag("Ultra",179,jade,"magger strip",[black,gold,cold],[shop+"magger68-ultra-he-magnetic-gaming-keyboard","https://www.maxgaming.com/en/gaming-keyboard/magger68-ultra-e-milky"],
    t("152 $ en la web de la marca. Aluminio 6063, placa de aluminio, silicona de montaje, Rapid Trigger y 8 kHz. Plaquita metálica en el borde izquierdo.",
      "$152 on the brand's site. 6063 aluminium, aluminium plate, silicone mount, Rapid Trigger and 8 kHz. Metal badge on the left edge."));
  mag("Plus",121,whiteMax,"mag68 strip",[gold,black,cold],[shop+"magger68-plus-he-magnetic-keyboard",shop+"luminkey-magger-68-he-gaming-keyboard-ultra-plus"],
    t("Precio de coffeekeys.eu; en la web de la marca, 160 $ y a veces 80 $ de oferta. Switch lineal prelubricado de 30 gf.",
      "Price from coffeekeys.eu; $160 on the brand's site, sometimes $80 on offer. Pre-lubed 30 gf linear switch."));
  mag("Professional",112.35,jade,"mag68p strip",[gold,black,milky],[shop+"magger68-professional-he-magnetic-keyboard","https://divinikey.com/products/luminkey-magger68-he-keyboard"],
    t("Magger68 Pro: 105 $, o 80 $ de oferta. Tira metálica en el borde trasero y tres piezas en la base. Agotado en la web de la marca en enero de 2027.",
      "Magger68 Pro: $105, or $80 on offer. Metal strip along the rear edge and three inserts underneath. Sold out on the brand's site in January 2027."));
  mag("Performance",101.65,whitePro,"mag68 strip",[black,milky,gold],[shop+"magger68-performance-he-magnetic-keyboard"],
    t("95 $, con ofertas de hasta 47,50 $. Agotado en la web de la marca en enero de 2027.","$95, with offers down to $47.50. Sold out on the brand's site in January 2027."));

  /* Magger60 Ultra: el mismo teclado que el Magger60 HE, tal y como lo venden las tiendas europeas */
  {
    const he=PRESETS.find(p=>p[1]==="Magger60 HE")[2],pick=n=>JSON.parse(JSON.stringify(he.vars.find(v=>v.n===n)));
    const rows=["Ano-Black","Ano-Gold","E-Cold White"].map(n=>{
      const v=pick(n);
      for(const ov of Object.values(v.keyOv))ov.stock=1;
      return[n,v.caseColor,v.theme,v.keyOv,{material:v.material||"alu"}]
    });
    luminkeyBoard("Magger60 Ultra",{keys:61,size:"60",price:159.9,look:{e:"chamfer",u:"left",a:7,f:17.5},stab:"plate",rgb:true,rgbMode:"solid",rgbColor:"#ffffff",
      info:t("Es el mismo teclado que el Magger60 HE: las tiendas lo venden con este nombre y en estos tres acabados. FR4 de 1,5 mm, IPX4, Rapid Trigger y 8 kHz.",
        "Same keyboard as the Magger60 HE: shops sell it under this name in these three finishes. 1.5 mm FR4, IPX4, Rapid Trigger and 8 kHz.")},
      rows,[he.sw],"magger strip",["fr4","gasket",3,1],{...SPECS["Luminkey Magger60 HE"],conn:"cable",
        src:["https://www.maxgaming.com/en/gaming-keyboard/luminkey-magger60-ultra-anodized-black","https://mechanicalkeyboards.com/products/luminkey-magger60-he-ultra-keyboard"]})
  }

  /* Luminkey60 Pro */
  {
    // Fila numérica, Enter y espacio en el color contrario al del resto.
    const set=(base,ink,alt,altInk,tone)=>[TH(base,ink,base,ink,alt,altInk),{...tint(alt,altInk,numbers+" space"),
      ...Object.fromEntries([["esc","tri"],["bksp","x"],["enter","loop"]].map(([id,art])=>[id,{cap:alt,leg:altInk,art:"lk_"+art+"_"+tone}]))}];
    const white="#dddbde",ink="#29282b",dark="#28282b";
    luminkeyBoard("Luminkey60 Pro",{keys:61,size:"60",price:143.38,ks:"lk60",rgb:false,look:{e:"chamfer",u:"left",a:8,f:19,w:"none"},
      info:t("134 $ en Divinikey; 167 $ en la marca, con ofertas de 83,50 $. Placa de PC de 1,5 mm, peso de cobre y receptor guardado en la base. También se vende sin teclas ni switches.",
        "$134 at Divinikey; $167 from the brand, with offers at $83.50. 1.5 mm PC plate, copper weight and dongle stored in the base. Also sold barebone.")},[
      ["Coffee Brown","#4b3228",...set(white,"#4f3327","#4f3327","#f1ece9","b")],
      ["Retro Gray-White","#d8d8d2",...set(white,ink,dark,"#eceaec","w")],
      ["Meteor Gray","#676766",...set(dark,"#ecebee",white,ink,"k")],
      ["Dark Flash Black","#1b1b1d",...set(dark,"#ecebee",white,ink,"k")]
    ],[luminkeyAstral()],"lk60 strip",["pc","gasket",3,1],
      {w:292.7,d:110.2,h:19,g:1300,ang:8,hs:"3/5",bat:4400,poll:1000,mount:"gasket",conn:"tri",soft:t("app de Luminkey (Windows y macOS)","Luminkey app (Windows and macOS)"),
       src:[shop+"luminkey60-pro-60-hot-swappable-custom-mechanical-keyboard","https://divinikey.com/products/luminkey60-pro-keyboard"]})
  }

  /* Luminkey65 */
  {
    const nav="esc del pgup pgdn fn",mods="tab caps lshift rshift lctrl lwin lalt ralt rctrl bksp up left down right";
    const sylva={sws:[stockSw("Luminkey","Sylva","L",{force:null,travel:null,stem:"#8b9a7a"})]};
    const grey=[TH("#c8c5c1","#3b393a","#a9bac1","#f4f6f7","#cb7344","#fff3ea"),{...tint("#c8c5c1","#3b393a",nav+" backslash"),...tint("#cb7344","#fff3ea","enter space")}];
    const greyCopy=()=>JSON.parse(JSON.stringify(grey));
    luminkeyBoard("Luminkey65",{keys:67,size:"65",price:191.53,ks:"lk65",rgb:false,look:{e:"chamfer",u:"left",a:8,f:17.28,w:"none"},
      info:t("179 $ en Divinikey; desde 143 $ en la marca. Placa de PC de 1,5 mm y chapa de cobre con luz sobre Retroceso. Batería y peso sin publicar. Keycaps del Ano-Black sin foto confirmada.",
        "$179 at Divinikey; from $143 from the brand. 1.5 mm PC plate and lit copper badge above Backspace. Battery and weight not published. Ano-Black keycaps not confirmed by a photo.")},[
      ["Moonlight Silver","#c6c3be",...greyCopy()],
      ["E-Creamy White","#e3dac6",...greyCopy(),{material:"ecoat"}],
      ["Ano-Red","#98292a",TH("#dec9ba","#4b3b34","#ad4b49","#7a2022","#ad4b49","#7a2022"),tint("#dec9ba","#4b3b34",nav+" backslash enter space")],
      ["E-Creamy White & Red Fox","#e8e4d9",TH("#ee8133","#fff1e2","#3f2622","#f2dccb","#c9552c","#fff1e2"),{
        ...tint("#e5d6c6","#4b2a20",numbers+" bksp"),...tint("#ee8133","#fff1e2","fn del pgup"),...tint("#c9552c","#fff1e2","space up left down right pgdn"),
        esc:{cap:"#e5d6c6",leg:"#4b2a20",art:"lk_fox"},enter:{cap:"#c9552c",leg:"#fff1e2",art:"lk_redfox"}},{material:"ecoat"}],
      ["Ano-Black","#232326",...greyCopy()],
      ["Anodized Violet","#451a33",TH("#e6e1dd","#33262f","#5f4769","#d9c9df","#3a1c44","#dccbe2"),{...tint("#e6e1dd","#33262f","backslash space"),...tint("#3a1c44","#dccbe2","esc enter")},sylva],
      ["E-Cool White","#ededee",TH("#e9e9ea","#29292c","#e9e9ea","#29292c","#e36c2a","#fff4ec"),{
        ...tint("#e36c2a","#fff1e6","tab"),...tint("#df9630","#fff6e6","caps"),...tint("#2d3a72","#f1f3fa","lshift rshift"),...tint("#8b8b8d","#2b2b2e","del pgup pgdn space"),
        bksp:{cap:"#e9e9ea",leg:"#2d3a72",txt:"TRAILBLAZER"},enter:{cap:"#e9e9ea",leg:"#e36c2a",txt:"SPACE STN"}},{material:"ecoat",...sylva}]
    ],[luminkeyAstral()],"lk65 strip",["pc","gasket",3,1],
      {w:311.25,d:107.2,h:17.28,ang:8,hs:"3/5",poll:1000,mount:"gasket",conn:"tri",fw:"VIA",soft:"VIA (web)",
       src:["https://divinikey.com/collections/fully-built-keyboards/products/luminkey65-65-keyboard","https://apos.audio/products/luminkey65"]})
  }
}
