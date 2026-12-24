// Manufacturer data in SPECS. Colours, pricing and rear geometry are estimates.
// Mechanical response is kept separate from commercial specifications.
const NEW_BOARDS=new Map();
const bi=(es,en)=>I18N.lang==="en"?en:es;
// Registra un teclado de serie en todas las tablas: catálogo, distribución, base, construcción, ficha y vídeo.
function addStockBoard(brand,name,config,base,build,spec,video){
  const key=brand+" "+name,{keys,layout,look,colour,price,sw,...extra}=config;
  const cfg={...GAME,capMat:"PBT",std:"ansi",price,priceX:0,material:"abs",
    caseColor:colour||"#191b20",sw,theme:TH_GAME,themeName:bi("De serie","Stock"),
    look:{...DEFAULT.look,w:"none",b:"none",u:"left",e:"round",...look},...extra};
  PRESETS.push([brand,name,cfg]);
  NEW_BOARDS.set(key,{keys,size:cfg.size,layout});
  BASE_PROFILES.set(key,base+" approx");
  BOARD_BUILD.set(key,[...build,"e"]);
  SPECS[key]={conn:"cable",...spec};
  if(video)BOARD_VIDEOS.set(key,video)
}
function addBoards(){
  const t=bi,add=addStockBoard;
  const stock=(brand,name,type,travel,force=null,stem="#d5ddf3")=>
    ({...SWX(brand,name,type),stock:1,travel,force,stem});
  add("Redragon","PENUMBRA K687 HE",{
    keys:81,size:"75k",layout:"knob81",price:85,material:"alu",colour:"#444951",
    sw:stock("Redragon","K687 HE","HE",3.4,null,"#d63c48"),ks:"gaming",
    look:{e:"chamfer",a:6},theme:TH("#353943","#f5f4ed","#202125","#f2f1e7","#a82835","#ffffff"),
    info:t("PCB magnética exclusiva de Redragon. Rango de actuación de 0,1 a 3,4 mm.","Proprietary Redragon magnetic PCB. Actuation range 0.1–3.4 mm.")
  },"label flip",["alu","gasket",3,1],{w:334,d:140,h:42.9,g:1500,hs:"he",poll:8000,
    src:["https://redragonshop.com/products/penumbra-k687-he"]},["WbV0WfFcmXQ",t("Reseña","Review")]);
  add("Redragon","NOVA K709 HE",{
    keys:68,size:"65",price:50,capMat:"POM",ks:"gaming",sw:stock("Redragon","UltraMag","HE",3.4),
    theme:TH("#373940","#f0f3ff","#191b20","#dddfe3","#a52e37","#ffffff"),
    info:t("La tabla del fabricante indica POM y el texto promocional indica PBT. Verifica tu variante.","The specification table says POM, while marketing mentions PBT. Check your variant.")
  },"label flip",["alu","gasket",3,1],{w:336,d:119.1,h:39.9,g:820,hs:"he",poll:8000,
    src:["https://redragonshop.com/products/nova-k709-he-rapid-trigger-gaming-keyboard"]},["IqZVc_L7UeM","UltraMag"]);
  add("Razer","BlackWidow V4 Tenkeyless HyperSpeed",{
    keys:87,size:"tkl",price:190,capMat:"ABS",sw:swOf("Razer","Orange"),look:{e:"sharp",t:2},ks:"razer",
    info:t("Orange táctil de 3.ª generación. Placa superior de acero y dos capas de espuma.","Gen-3 Orange tactile. Top-mounted steel plate and two foam layers.")
  },"razer double radio",["steel","top",2,1],{conn:"tri",hs:"3/5",poll:1000,mount:"top",soft:"Razer Synapse",
    src:["https://www.razer.com/es-es/gaming-keyboards/razer-blackwidow-v4-tenkeyless-hyperspeed"]},["wgwHcRolQkk",t("Reseña","Review")]);
  add("Razer","Huntsman V3 Pro Low-profile TKL 8KHz",{
    size:"tklk",price:260,profile:"low",floating:true,look:{f:12,a:3,e:"sharp",t:2},ks:"razer",
    sw:stock("Razer","Analog Optical Low-profile","AO",2.8,null,"#ad86cb"),
    info:t("Switch óptico de perfil bajo. Ajuste de 0,1 a 2,8 mm.","Low-profile optical switch. Adjustable from 0.1 to 2.8 mm.")
  },"razer double",["alu","integrated",2,1],{hs:"no",poll:8000,soft:"Razer Synapse",
    src:["https://www.razer.com/newsroom/product-news/huntsman-v3-pro-low-profile-tenkeyless-8khz"]},["0bMOTvhHx-4","Low-profile",383]);
  add("Logitech","PRO X2 RAPID",{
    size:"tklk",keys:84,price:230,look:{scr:"col",e:"chamfer",t:2},sw:stock("Gateron","KS20 · PRO X2 RAPID","HE",4,30),ks:"logi",
    keyOv:{esc:{cap:"#c4c7cc",leg:"#202226",txt:"G",metal:1,stock:1}},
    info:t("Esc de aluminio con la G; pantalla OLED y rodillo en la columna derecha.","Aluminium Esc with the G; OLED display and roller in the right-hand column.")
  },"label flip",["alu","top",3,1],{w:363.2,d:143.01,h:38.29,g:1075,hs:"he",poll:8000,soft:"G HUB",
    src:["https://support.logi.com/hc/es/articles/42543842856855-Specification-PRO-X2-RAPID","https://www.logitechg.com/en-eu/shop/p/pro-x2-rapid.920-014083"]},["E0m7X0uPVgo",t("Reseña","Review")]);
  add("Logitech","G515 RAPID TKL",{
    size:"tkl",keys:87,price:150,profile:"low",floating:true,look:{f:12,a:3,e:"sharp",t:2},ks:"logi",
    sw:stock("Logitech","G515 RAPID Low-profile","HE",2.5,27),
    info:t("Analógico de perfil bajo con recorrido de 2,5 mm.","Low-profile analog design with 2.5 mm travel.")
  },"label flip",["steel","integrated",2,1],{w:354.75,d:146,h:22,g:800,hs:"he",poll:1000,soft:"G HUB",
    src:["https://support.logi.com/hc/es/articles/33771224804375-Especificaciones-de-G515-RAPID"]},["z8BL8AZEMw4","TKL"]);
  add("Yunzii","AL75 Pro",{
    size:"75",keys:80,layout:"split80",price:115,profile:"cherry",material:"alu",colour:"#b6baca",
    theme:TH("#e6e9f1","#252b36","#778395","#ffffff","#465774","#f3f5ff"),legStyle:"print",legendPos:"corner",
    look:{w:"plate",wf:"mirror",e:"chamfer",a:6},sw:{...PRESETS.find(([b,m])=>b==="Yunzii"&&m==="AL80")[2].sw}
  },"mirror strip hex",["pc","gasket",3,1],{w:314.5,d:137.7,h:38.2,g:1383.5,hs:"3/5",bat:6000,mount:"gasket",conn:"tri",
    src:["https://www.yunzii.com/products/yunzii-al75-pro-cnc-aluminum-wireless-mechanical-keyboard"]},["oB5vp3Fwh-A",t("Variante sin confirmar","Variant unconfirmed"),205]);
  add("Akko","Bun Wonderland 5075 V5",{
    size:"75k",layout:"knob82",price:100,profile:"mog",colour:"#efd7d9",
    sw:swOf("Akko","V3 Piano Pro"),theme:TH("#fff4e6","#643d4f","#f0b4c5","#53293f","#c84f76","#fff9ec"),
    legStyle:"print",legendPos:"center",look:{e:"round",a:5,t:2},
    info:t("Paleta aproximada sin ilustraciones. La referencia de audio corresponde al switch.","Approximate palette without artwork. Audio reference is for the switch.")
  },"label flip radio",["pc","gasket",3,1],{w:328.8,d:141.5,g:990,hs:"3/5",poll:1000,bat:8000,conn:"tri",mount:"gasket",
    src:["https://en.akkogear.com/product/bun-wonderland-5075-v5-mechanical-keyboard/"]})
}
