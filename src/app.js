"use strict";
/* ============ utilidades ============ */
const $=s=>document.querySelector(s);
const NS="http://www.w3.org/2000/svg";
const FONT="'Geist','Inter','Segoe UI',system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif";
/* subleyendas japonesas: hiragana de la distribución JIS (la de los kits "Gaijin"/"Hiragana" de sets como GMK Red Samurai).
   Fuente: subset de solo hiragana de Noto Sans CJK JP Medium (licencia SIL OFL 1.1, ~13 KB) para que se vea igual en todos los equipos */
const KFONT="'KeebKana','Hiragino Sans','Yu Gothic','Meiryo','Noto Sans JP',"+FONT;
const KANA={"1":"ぬ","2":"ふ","3":"あ","4":"う","5":"え","6":"お","7":"や","8":"ゆ","9":"よ","0":"わ",minus:"ほ",equal:"へ",
  q:"た",w:"て",e:"い",r:"す",t:"か",y:"ん",u:"な",i:"に",o:"ら",p:"せ",lbracket:"゛",rbracket:"゜",backslash:"む",nonus_hash:"む",
  a:"ち",s:"と",d:"し",f:"は",g:"き",h:"く",j:"ま",k:"の",l:"り",semicolon:"れ",quote:"け",
  z:"つ",x:"さ",c:"そ",v:"ひ",b:"こ",n:"み",m:"も",comma:"ね",period:"る",slash:"め"};
const KANA_SETS=/samurai|night sakura|^gmk tako$/i; // sets con kit de hiragana conocido
// El lienzo de las leyendas 3D no pide la fuente por sí solo.
document.fonts?.load("600 20px 'National Park'").then(()=>{if(typeof K3!=="undefined"&&K3.ok){render.last3d=null;render()}}).catch(()=>{});
function loadKana(){try{if(loadKana.pending)return;loadKana.pending=true;if(!window.FontFace||!document.fonts)return;
  const ff=new FontFace("KeebKana","url(/*@KANA*/)",{weight:"100 900"});document.fonts.add(ff);
  ff.load().then(()=>{if(typeof st!=="undefined"&&st.kana&&st.kana!=="off"){K3.dirty=true;render.lastKana=null;render()}}).catch(()=>{loadKana.pending=false})}catch(e){loadKana.pending=false}}
const ico=(n,c)=>`<svg class="ico${c?" "+c:""}" aria-hidden="true"><use href="#i-${n}"/></svg>`; // iconos del sprite (Lucide) de index.html
function el(t,a,p){const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);if(p)p.appendChild(e);return e}
function hex6(h){let c=String(h||"#000").replace("#","");if(c.length===3)c=c.split("").map(x=>x+x).join("");return /^[0-9a-f]{6}$/i.test(c)?c:"000000"}
function shade(h,p){const c=hex6(h);const v=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16));
  return "#"+v.map(x=>Math.round(p<0?x*(1+p):x+(255-x)*p)).map(x=>Math.max(0,Math.min(255,x)).toString(16).padStart(2,"0")).join("")}
function lum(h){const c=hex6(h);const [r,g,b]=[0,2,4].map(i=>parseInt(c.slice(i,i+2),16)/255);return .2126*r+.7152*g+.0722*b}
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v));return true}catch(e){return false}}};
function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),1900)}

/* ============ datos ============ */
const SIZES={"100":{l:"100% (Full size)",c:"100%"},"tkl":{l:"TKL (80%)",c:"TKL"},"75":{l:"75%",c:"75%"},"65":{l:"65%",c:"65%"},"60":{l:"60%",c:"60%"},"40":{l:"40%",c:"40%"},"65k":{l:"65% con rueda",c:"65% + rueda"},"75k":{l:"75% con rueda",c:"75% + rueda"},"tklk":{l:"TKL con rueda",c:"TKL + rueda"},"75s":{l:"75% con pantalla y rueda",c:"75% + pantalla"},"98s":{l:"98% con pantalla y rueda",c:"98% + pantalla"},"98k":{l:"96/98% con rueda",c:"96% + rueda"}};
const keyCount=keys=>keys.filter(k=>!k.dev).length;
const MATERIALS={
  alu:{n:"Aluminio anodizado",gloss:.9},
  ecoat:{n:"Aluminio E-coat (mate)",gloss:.35},
  pc:{n:"Policarbonato translúcido",gloss:.7,translucent:true},
  acr:{n:"Acrílico transparente",gloss:.9,translucent:true},
  abs:{n:"Plástico ABS",gloss:.45},
  wood:{n:"Madera",gloss:.4,wood:true},
  brass:{n:"Latón / acero pulido",gloss:1.2}
};
const CASE_COLORS=[["Negro","#1e1f22"],["Gris espacial","#4a4d52"],["Plata","#c5c8cc"],["Blanco","#ececec"],["Beige retro","#e4dcc8"],["Azul marino","#1f2f4f"],["Azul","#2f6fd6"],["Celeste","#8fc1e3"],["Menta","#a5dcc6"],["Verde bosque","#2f4a3a"],["Rojo","#b8282f"],["Naranja","#e86a1f"],["Amarillo","#f2c230"],["Rosa","#e9a9bd"],["Morado","#5b3d8a"],["Nogal","#6b4a32"]];
const THEMES=[
  ["Carbón",{alpha:"#2b2d31",alphaLeg:"#e8e8e8",mod:"#1c1d20",modLeg:"#e8e8e8",accent:"#ff6b2c",accentLeg:"#1c1d20"}],
  ["Retro beige",{alpha:"#ebe4d2",alphaLeg:"#3a3530",mod:"#b9b3a6",modLeg:"#3a3530",accent:"#c0392b",accentLeg:"#f4efe3"}],
  ["Blanco y negro",{alpha:"#f2f2f2",alphaLeg:"#111111",mod:"#222222",modLeg:"#f2f2f2",accent:"#222222",accentLeg:"#f2f2f2"}],
  ["Menta",{alpha:"#e6f2ec",alphaLeg:"#2f4f45",mod:"#9dd4bf",modLeg:"#2f4f45",accent:"#2f4f45",accentLeg:"#e6f2ec"}],
  ["Sakura",{alpha:"#fbe9ef",alphaLeg:"#7a3b52",mod:"#f3b7c9",modLeg:"#7a3b52",accent:"#d94f7c",accentLeg:"#ffffff"}],
  ["Océano",{alpha:"#1d3557",alphaLeg:"#f1faee",mod:"#457b9d",modLeg:"#f1faee",accent:"#e63946",accentLeg:"#f1faee"}],
  ["Lava",{alpha:"#1a1a1a",alphaLeg:"#ff5a1f",mod:"#2a2a2a",modLeg:"#ff5a1f",accent:"#ff5a1f",accentLeg:"#1a1a1a"}],
  ["Matcha",{alpha:"#e4e6c9",alphaLeg:"#4b5320",mod:"#8a9a5b",modLeg:"#f3f2e6",accent:"#4b5320",accentLeg:"#e4e6c9"}],
  ["Lavanda",{alpha:"#ece6f7",alphaLeg:"#4b3f72",mod:"#b9a8e0",modLeg:"#4b3f72",accent:"#6a4fb3",accentLeg:"#ffffff"}],
  ["Miami",{alpha:"#f7f7f7",alphaLeg:"#2bb5c7",mod:"#2bb5c7",modLeg:"#ffffff",accent:"#ff5fa2",accentLeg:"#ffffff"}],
  ["Atardecer",{alpha:"#f4d9b8",alphaLeg:"#5b2c1f",mod:"#e07a3f",modLeg:"#ffffff",accent:"#5b2c1f",accentLeg:"#f4d9b8"}],
  ["Granito",{alpha:"#d9d9d9",alphaLeg:"#222222",mod:"#8c8c8c",modLeg:"#ffffff",accent:"#3b3b3b",accentLeg:"#ffffff"}]
];
const GMK=[
  ["Olivia Light",{alpha:"#efe8e5",alphaLeg:"#1d1d1d",mod:"#e7b9bd",modLeg:"#1d1d1d",accent:"#e7b9bd",accentLeg:"#1d1d1d"}],
  ["Olivia Dark",{alpha:"#1f1f1f",alphaLeg:"#e7b9bd",mod:"#2a2a2a",modLeg:"#e7b9bd",accent:"#e7b9bd",accentLeg:"#1f1f1f"}],
  ["Botanical",{alpha:"#e9e4d4",alphaLeg:"#4f6b5a",mod:"#6f8f7a",modLeg:"#e9e4d4",accent:"#3e5a49",accentLeg:"#e9e4d4"}],
  ["Laser",{alpha:"#2b1d4a",alphaLeg:"#ff4fa3",mod:"#3a2766",modLeg:"#3fd4e6",accent:"#ff4fa3",accentLeg:"#2b1d4a"}],
  ["8008",{alpha:"#4a5160",alphaLeg:"#e7b6c0",mod:"#2f3440",modLeg:"#e7b6c0",accent:"#e7b6c0",accentLeg:"#2f3440"}],
  ["9009",{alpha:"#e8e2d2",alphaLeg:"#333333",mod:"#bdb5a3",modLeg:"#333333",accent:"#9fc9b3",accentLeg:"#333333"}],
  ["Bento",{alpha:"#f2efe9",alphaLeg:"#24314d",mod:"#24314d",modLeg:"#f2efe9",accent:"#e05a62",accentLeg:"#f2efe9"}],
  ["Red Samurai",{alpha:"#b32b2b",alphaLeg:"#d9b55a",mod:"#2b2b2b",modLeg:"#d9b55a",accent:"#d9b55a",accentLeg:"#2b2b2b"}],
  ["Night Sakura",{alpha:"#3a3b41",alphaLeg:"#ece8e8",mod:"#3a3b41",modLeg:"#ece8e8",accent:"#e2a3ae",accentLeg:"#3a3b41"},
    {accEsc:false,accEnter:false,accArrows:true,spaceColor:"accent",profile:"cherry",keyOv:{bksp:{cap:"#3a3b41",leg:"#ece8e8",art:"p_fuji"},enter:{cap:"#3a3b41",leg:"#ece8e8",art:"p_branch"},kpenter:{cap:"#e2a3ae",leg:"#3a3b41"}}}],
  ["Blue Samurai",{alpha:"#2c4a73",alphaLeg:"#e9e3d5",mod:"#1f2d42",modLeg:"#e9e3d5",accent:"#b8352b",accentLeg:"#e9e3d5"}],
  ["Dracula",{alpha:"#282a36",alphaLeg:"#f8f8f2",mod:"#44475a",modLeg:"#bd93f9",accent:"#ff79c6",accentLeg:"#282a36"}],
  ["WoB",{alpha:"#1e1e1e",alphaLeg:"#f0f0f0",mod:"#1e1e1e",modLeg:"#f0f0f0",accent:"#1e1e1e",accentLeg:"#f0f0f0"}],
  ["BoW",{alpha:"#f2f2f2",alphaLeg:"#111111",mod:"#f2f2f2",modLeg:"#111111",accent:"#f2f2f2",accentLeg:"#111111"}],
  ["Godspeed",{alpha:"#f2ead8",alphaLeg:"#4a6fa5",mod:"#b6c9e2",modLeg:"#2e3f5c",accent:"#f0c45a",accentLeg:"#2e3f5c"}],
  ["Mizu",{alpha:"#eef3f6",alphaLeg:"#2e5e85",mod:"#a9c7dd",modLeg:"#2e5e85",accent:"#2e5e85",accentLeg:"#eef3f6"}],
  // Taro: montaje de referencia (base + acentos + novelty de boba).
  ["Taro",{alpha:"#a9add2",alphaLeg:"#24304f",mod:"#171c2e",modLeg:"#b5bdd4",accent:"#e6c63c",accentLeg:"#362b16"},
    {profile:"cherry",capMat:"ABS",legStyle:"print",accEsc:false,accEnter:false,accArrows:false,spaceColor:"alpha",
     keyOv:{esc:{cap:"#61c6d2",leg:"#21364c",art:"p_boba"},enter:{cap:"#e6c63c",leg:"#362b16"},
       ...Object.fromEntries(["up","down","left","right"].map(id=>[id,{cap:"#61c6d2",leg:"#21364c"}]))}}],
  ["Tako",{alpha:"#e9e5db",alphaLeg:"#37264e",mod:"#31263d",modLeg:"#e9aa4a",accent:"#e9aa4a",accentLeg:"#31263d"},
    {profile:"cherry",capMat:"ABS",legStyle:"print",kana:"sub",accEsc:true,accEnter:false,accArrows:false,spaceColor:"alpha",
     keyOv:{enter:{cap:"#e9aa4a",leg:"#31263d",art:"p_tako",iso:{cap:"#31263d",leg:"#e9aa4a"}},...Object.fromEntries([1,2,3,4,9,10,11,12].map(i=>["f"+i,{cap:"#e9e5db",leg:"#37264e"}]))}}],
  ["Nautilus",{alpha:"#1f2b46",alphaLeg:"#f6b33d",mod:"#2c3e63",modLeg:"#6fc6d9",accent:"#f6b33d",accentLeg:"#1f2b46"}],
  ["Hennessey",{alpha:"#eeede8",alphaLeg:"#202126",mod:"#eeede8",modLeg:"#202126",accent:"#eeede8",accentLeg:"#202126"}],
  ["Striker",{alpha:"#203d72",alphaLeg:"#edf2fd",mod:"#203d72",modLeg:"#edf2fd",accent:"#d3d9e3",accentLeg:"#1d3971"}],
  ["Metropolis",{alpha:"#15212c",alphaLeg:"#67cdb9",mod:"#15212c",modLeg:"#ec8e50",accent:"#e76c4c",accentLeg:"#10232d"}],
  ["Shoko",{alpha:"#e7eef1",alphaLeg:"#3c5a67",mod:"#657e89",modLeg:"#f2f5f3",accent:"#9fbfcb",accentLeg:"#355564"}],
  ["Café",{alpha:"#e8dcc8",alphaLeg:"#5a3e2b",mod:"#8c6a4f",modLeg:"#f2eadb",accent:"#5a3e2b",accentLeg:"#e8dcc8"}],
  ["Pulse",{alpha:"#171a1c",alphaLeg:"#24b8c5",mod:"#171a1c",modLeg:"#24b8c5",accent:"#28b5c3",accentLeg:"#171a1c"}],
  ["Arctic",{alpha:"#f4f7f9",alphaLeg:"#6f8aa0",mod:"#d5e1ea",modLeg:"#4c6a82",accent:"#8fb3cf",accentLeg:"#ffffff"}],
  ["Jamon",{alpha:"#f3ead9",alphaLeg:"#7a2e2e",mod:"#7a2e2e",modLeg:"#f3ead9",accent:"#d9a441",accentLeg:"#3a1a1a"}],
  // 2026 (group buys CYL). Colores aproximados a partir de las fichas de Divinikey y KBDfans.
  ["CYL Ramune",{alpha:"#f2efe8",alphaLeg:"#1f3f8f",mod:"#9fd3ec",modLeg:"#1f3f8f",accent:"#f2a7c3",accentLeg:"#1f3f8f"}],
  ["CYL Orange Alert",{alpha:"#e6dccb",alphaLeg:"#3b3b3d",mod:"#8a8c90",modLeg:"#f2efe8",accent:"#f07c1e",accentLeg:"#2b2b2d"}],
  ["CYL Chocolatier 2",{alpha:"#4a2e22",alphaLeg:"#e8c66a",mod:"#3a241b",modLeg:"#e8c66a",accent:"#e7b85b",accentLeg:"#392419"}]
].map(([n,t,x])=>["GMK "+n,t,{profile:"cherry",capMat:"ABS",legStyle:"print",...x}]);
const KAP=[
  ["KAP Ghost",{alpha:"#63309b",alphaLeg:"#f22969",mod:"#26252b",modLeg:"#f22969",accent:"#ed255e",accentLeg:"#291a33"},
    {profile:"cherry",capMat:"PBT",legStyle:"print",accEsc:true,accEnter:true,accArrows:false,spaceColor:"alpha",
     hint:"KAP Ghost · kit Base ANSI de Keyreative. Las novelties se venden aparte.",
     keyOv:{esc:{cap:"#ed255e",leg:"#291a33",txt:"↻"},
       ...Object.fromEntries([1,2,3,4,9,10,11,12].map(i=>["f"+i,{cap:"#63309b",leg:"#f22969"}]))}}]
];
let myPacks=store.get("keeblab-packs",[]);
const PROF3={ // medidas reales aproximadas (mm) por fila: [F, R1, R2, R3, R4, inferior]; ix/ib/fr en u
  msa:{n:"mSA",d:"NuPhy esférico de altura media (aprox.)",ix:.14,ib:.135,fr:.17,rb:.09,rt:.17,dish:.95,cyl:false,h:[11.8,11.8,10.6,9.7,10.4,10.4],tl:[9,9,5,0,-5,-5]},
  asa:{n:"ASA",d:"Akko esférico y esculpido (aprox.)",ix:.145,ib:.125,fr:.17,rb:.075,rt:.155,dish:1.04,cyl:false,h:[12,12,10.7,9.7,10.7,10.7],tl:[10,10,6,0,-6,-6]},
  low:{n:"Low profile",d:"Perfil bajo aproximado",ix:0.075,ib:0.08,fr:0.11,rb:0.055,rt:0.12,dish:0.45,cyl:true,h:[5.5,5.5,5.4,5.3,5.4,5.4],tl:[3,3,2,0,-2,-2]},
  mog:{n:"MOG",d:"Perfil uniforme redondeado aproximado",ix:.14,ib:.14,fr:.14,rb:.095,rt:.23,dish:1,cyl:false,h:[10,10,10,10,10,10],tl:[0,0,0,0,0,0]},
  cherry:{n:"Cherry",d:"Bajo y esculpido, dish cilíndrico",ix:0.155,ib:0.055,fr:0.165,rb:0.045,rt:0.1,dish:0.85,cyl:true,h:[9.4,9.4,7.9,7.6,8.6,8.6],tl:[9,9,5,0,-6,-6]},
  oem:{n:"OEM",d:"El típico de teclado de serie, algo más alto que Cherry",ix:0.145,ib:0.05,fr:0.2,rb:0.045,rt:0.095,dish:0.8,cyl:true,h:[11.9,11.9,10.1,9.6,10.6,10.6],tl:[10,10,6,1,-6,-6]},
  sa:{n:"SA",d:"Muy alto y esculpido, dish esférico, look retro",ix:0.17,ib:0.17,fr:0.17,rb:0.06,rt:0.16,dish:1.3,cyl:false,h:[16.5,16.5,13.4,12.9,13.4,13.4],tl:[13,13,7,0,-7,-7]},
  mt3:{n:"MT3",d:"Alto con dish esférico muy profundo",ix:0.17,ib:0.12,fr:0.22,rb:0.05,rt:0.15,dish:1.8,cyl:false,h:[14,14,12,11,12,12],tl:[12,12,6,0,-7,-7]},
  kat:{n:"KAT",d:"Altura media, esculpido suave y dish esférico",ix:0.15,ib:0.11,fr:0.2,rb:0.05,rt:0.14,dish:0.9,cyl:false,h:[12.4,12.4,10.4,9.9,10.8,10.8],tl:[11,10,5,0,-6,-6]},
  xda:{n:"XDA",d:"Plano (todas las filas iguales), superficie grande",ix:0.08,ib:0.08,fr:0.08,rb:0.05,rt:0.14,dish:0.8,cyl:false,h:[9.1,9.1,9.1,9.1,9.1,9.1],tl:[0,0,0,0,0,0]},
  osa:{n:"OSA",d:"El de Keychron: altura media entre OEM y SA, dish esférico (aprox.)",ix:0.15,ib:0.12,fr:0.2,rb:0.05,rt:0.16,dish:1,cyl:false,h:[12.4,12.4,10.9,10.4,11.2,11.2],tl:[11,10,5,0,-6,-6]},
  ksa:{n:"KSA",d:"Keychron esférico inclinado: alto tipo SA pero algo más bajo (aprox.)",ix:0.16,ib:0.15,fr:0.17,rb:0.055,rt:0.16,dish:1.2,cyl:false,h:[14.2,14.2,12.2,11.6,12.4,12.4],tl:[12,11,6,0,-6,-6]},
  mda:{n:"MDA",d:"Medio-alto con dish esférico, típico de Epomaker (aprox.)",ix:0.17,ib:0.13,fr:0.2,rb:0.06,rt:0.18,dish:1.1,cyl:false,h:[12.6,12.6,10.9,10.2,11.2,11.2],tl:[11,10,5,0,-6,-6]},
  moa:{n:"MOA",d:"Redondeado tipo champiñón, altura media y casi igual en todas las filas (muy de AliExpress)",ix:.16,ib:.15,fr:.15,rb:.1,rt:.2,dish:1,cyl:false,h:[10.6,10.6,10.4,10.2,10.4,10.4],tl:[3,2,1,0,-1,-1]},
  dsa:{n:"DSA",d:"Plano y bajito, superficie pequeña",ix:0.17,ib:0.17,fr:0.17,rb:0.05,rt:0.13,dish:1.1,cyl:false,h:[7.6,7.6,7.6,7.6,7.6,7.6],tl:[0,0,0,0,0,0]}
};
let myArt=store.get("keeblab-artimgs",[]);
function artById(id){if(!id)return null;if(id.startsWith("img:")){const m=myArt.find(a=>"img:"+a.id===id);return m?{id,n:m.name||"Tu artisan",base:"#1a1a1d",img:m.data}:null}return ART_BY_ID.get(id)||null}
const PROFILES={};for(const k in PROF3){const q=PROF3[k];PROFILES[k]={n:q.n,l:q.ix*54,r:q.ix*54,t:q.ib*54,b:q.fr*54,ro:q.rb*54,ri:q.rt*54,cyl:q.cyl}}
const BGS=[["Morado noche","#1f1633","#0b0910"],["Grafito","#202226","#121315"],["Estudio claro","#f1f0ec","#d9d7d1","studio"],["Escritorio madera","#7a5538","#4a3220","wood"],["Noche neón","#2a1b4a","#0f1a3a"],["Arena","#e8dcc6","#c9b896"],["Verde mesa","#2f4a3a","#1b2b22","felt"],["Alfombrilla negra","#26272a","#0d0d0f","mat"],["Mármol blanco","#ecebe8","#c8c5bf","marble"],["Escritorio nogal oscuro","#3a2518","#1c120b","walnut"]];
const TYPES={L:"Lineal",T:"Táctil",C:"Clicky",SL:"Silencioso lineal",ST:"Silencioso táctil",HE:"Magnético (HE)",AO:"Óptico analógico",EC:"Capacitivo (EC)"};
const TYPE_FILTERS=[["all","Todos"],["L","Lineal"],["T","Táctil"],["C","Clicky"],["S","Silencioso"],["HE","Magnético / analógico"],["EC","Capacitivo"]];
const HOUSING={k:"#1d1d1f",c:"clear",m:"#ebe8e1",s:"#3b3d42",w:"#f4f4f4",p:"#a596d4",y:"#f0e3b5",pk:"#f5c6d6",g:"#a7d8c5",b:"#9ec5ea",br:"#7a5a46",...HOUSING_2026,...HOUSING_2027};
const HOUSING_N={k:"Negra",c:"Transparente",m:"Lechosa",s:"Ahumada",w:"Blanca",p:"Morada",y:"Crema",pk:"Rosa",g:"Verde",b:"Azul",br:"Marrón",...HOUSING_N_2026};
// "tapa/base" o un solo color. Una carcasa "clear:#color" es transparente y teñida.
const housingOk=code=>typeof code==="string"&&code.length<8&&code.split("/").length<3&&code.split("/").every(k=>Object.hasOwn(HOUSING,k));
function housingLook(code){
  const [top,bottom]=(housingOk(code)?code:"k").split("/").map(k=>HOUSING[k]),clear=top.startsWith("clear"),tint=clear?top.slice(6):"";
  return {hc:clear?"clear":top,clear,tint,base:bottom?bottom.replace(/^clear:?/,"")||"#d4e3ef":""}
}

/* [marca, modelo, tipo, actuación gf, recorrido mm, pre-recorrido mm, color stem, carcasa, fondo gf, verificado(1/0), nota]
   verificado=1: datos comprobados con ficha del fabricante o tienda especializada (oct 2026); 0: valores orientativos */
const SW_RAW=[
["Cherry","MX Red","L",45,4,2,"#d32f2f","k",null,1],
["Cherry","MX Black","L",60,4,2,"#222222","k",null,1],
["Cherry","MX Brown","T",45,4,2,"#6d4c41","k",null,1,"punto táctil ~55 cN"],
["Cherry","MX Blue","C",50,4,2.2,"#1e88e5","k",null,1,"clic a ~60 cN"],
["Cherry","MX Clear","T",55,4,2,"#e8e8e8","k",88,1,"táctil ~65 cN"],
["Cherry","MX Grey (táctil)","T",70,4,2,"#8a8a8a","k",null,1,"táctil ~80 cN"],
["Cherry","MX Green","C",70,4,2.2,"#43a047","k",null,1,"clic a ~80 cN"],
["Cherry","MX Silent Red","SL",45,3.7,1.9,"#f06292","k",null,1],
["Cherry","MX Silent Black","SL",60,3.7,1.9,"#444444","k",null,1],
["Cherry","MX Speed Silver","L",45,3.4,1.2,"#bdbdbd","k",null,1],
["Cherry","MX2A Red","L",45,4,2,"#d32f2f","k",null,1],
["Cherry","MX2A Brown","T",45,4,2,"#6d4c41","k",null,1,"punto táctil 55 cN"],
["Cherry","MX2A Blue","C",50,4,2.2,"#1e88e5","k",null,1,"clic a 60 cN"],
["Cherry","MX2A Black","L",60,4,2,"#222222","k",null,1],
["Cherry","MX2A Silent Red","SL",45,3.7,1.9,"#f06292","k",null,1],
["Gateron","Red","L",45,4,2,"#e53935","c",null,1],
["Gateron","Black","L",60,4,2,"#222222","c",null,1],
["Gateron","Yellow","L",50,4,2,"#fbc02d","c",null,1],
["Gateron","Clear","L",35,4,2,"#f5f5f5","c",null,1],
["Gateron","Brown","T",55,4,2,"#795548","c",null,1],
["Gateron","Blue","C",60,4,2.3,"#1e88e5","c",null,1],
["Gateron","Green","C",80,4,2.3,"#43a047","c",null,1],
["Gateron","Silver (speed)","L",45,3.4,1.2,"#bdbdbd","c",null,1],
["Gateron","Red Pro","L",45,4,2,"#e53935","c",50,1],
["Gateron","Yellow Pro","L",50,4,2,"#fbc02d","c",67,1],
["Gateron","Black Pro","L",60,4,2,"#222222","c",70,1],
["Gateron","Brown Pro","T",55,4,2,"#795548","c",null,1],
["Gateron","Milky Yellow","L",50,4,2,"#fbc02d","m",null,1],
["Gateron","Milky Yellow Pro","L",50,4,2,"#fbc02d","m",63,1],
["Gateron","Oil King","L",55,4,2,"#151515","k",80,1,"Milktooth indica 65 gf de fondo"],
["Gateron","Ink Black V2","L",60,4,2,"#151515","cs",70,1],
["Gateron","Ink Red V2","L",45,4,2,"#c62828","cs",60,1],
["Gateron","G Pro 3.0 Red","L",45,4,2,"#e53935","c",50,1],
["Gateron","G Pro 3.0 Yellow","L",50,4,2,"#fbc02d","c",67,1],
["Gateron","G Pro 3.0 Brown","T",55,4,2,"#795548","c",63,1],
["Gateron","G Pro 3.0 White","L",38,4,2,"#f5f5f5","c",45,1],
["Gateron","Silent Red","SL",45,4,2,"#e53935","c",null,1],
["Gateron","Silent Black","SL",60,4,2,"#222222","c",null,1],
["Gateron","Magnetic Jade","HE",30,3.5,null,"#2e9e77","c",55,1,"fuerza inicial 30 gf; actuación ajustable"],
["Kailh","Box White","C",45,3.6,1.8,"#fafafa","c",55,1,"clic ~55 gf"],
["Kailh","Box Jade","C",50,3.6,1.8,"#26a69a","c",65,1,"clic ~70–75 gf"],
["Kailh","Box Navy","C",75,3.6,1.8,"#1a237e","c",90,0,"act. 60–75 gf según fuente; clic ~90 gf"],
["Kailh","Box Pink","C",55,3.6,1.8,"#f8bbd0","c",55,1,"clic ~65 gf"],
["Kailh","Box Red","L",45,3.6,1.8,"#e53935","c",60,1],
["Kailh","Box Black","L",60,3.6,1.8,"#222222","c",75,1],
["Kailh","Box Brown","T",45,3.6,2,"#6d4c41","c",55,1,"táctil ~50–55 gf"],
["Kailh","Box Royal","T",45,3.6,1.8,"#c79a2a","c",70,1,"bump agresivo ~75 gf"],
["Kailh","Box Cream","L",45,4,2,"#efe2c0","y",55,1],
["Kailh","Box Silent Pink","SL",35,3.6,1.8,"#f8bbd0","c",45,1],
["Kailh","Speed Silver","L",40,3.5,1.1,"#bdbdbd","c",null,1],
["Kailh","Speed Copper","T",40,3.5,1.1,"#b87333","c",null,1],
["Kailh","Speed Gold","C",50,3.5,1.4,"#d4af37","c",null,1],
["Kailh","Pro Purple","T",50,3.6,1.7,"#7b1fa2","c",null,1,"táctil 60 gf"],
["Kailh","Pro Burgundy","L",50,3.6,1.7,"#7b1e3a","c",null,1],
["Kailh","Pro Green","C",50,3.6,1.7,"#2e7d32","c",null,1,"pico clic 60 gf"],
["NovelKeys","Cream","L",55,4,2,"#efe2c0","y",70,1],
["Akko","CS Jelly Black","L",50,4,1.9,"#222222","c",null,1],
["Akko","CS Jelly Pink","L",45,4,1.9,"#f48fb1","c",null,1],
["Akko","CS Jelly Purple","T",40,4,2,"#8e24aa","c",null,1,"táctil 56 gf"],
["Akko","CS Lavender Purple","T",36,4,1.9,"#b39ddb","p",null,1,"táctil 50 gf"],
["Akko","CS Ocean Blue","T",36,4,1.9,"#1e88e5","b",null,1,"táctil 45 gf (bump a 0,5 mm)"],
["Akko","CS Rose Red","L",43,3.5,1.9,"#e57373","pk",null,1],
["Akko","CS Silver","L",43,3,1,"#bdbdbd","c",null,1],
["Akko","V3 Cream Yellow Pro","L",50,3.3,2,"#fbc02d","y",60,1],
["Akko","V3 Cream Blue Pro","T",45,3.3,2.2,"#42a5f5","y",null,1,"punto táctil 55 gf"],
["Outemu","Red","L",45,4,2,"#e53935","k",65,1],
["Outemu","Brown","T",50,4,2,"#795548","k",65,1],
["Outemu","Blue","C",60,4,2.2,"#1e88e5","k",65,1],
["JWK","Alpaca V2","L",41,3.9,1.8,"#f8bbd0","w",62,1],
["JWK","Lilac","L",null,4,2,"#b39ddb","w",63.5,0],
["JWK","Ultimate Black","L",null,4,2,"#222222","k",58.5,1],
["JWK","C³ Tangerine","L",null,4,2,"#ff9800","c",62,1],
["JWK","C³ Kiwi","T",43,4,2,"#8d9094","g",67,1,"táctil, carcasa de UHMWPE, lubricado de fábrica"],
["Durock","T1","T",55,4,2,"#e8e8e8","c",67,1,"actuación ~55 gf según una sola tienda"],
["Durock","Koala","T",42,4,2,"#f5f5f5","g",67,1,"táctil 65 gf a 0,5 mm, lubricado de fábrica"],
["Durock","Dolphin","SL",null,3.8,2,"#0f4c81","c",62,1],
["Durock","Shrimp Silent","ST",null,4,2,"#ff8a80","c",67,1,"Silent T1 (táctil silencioso)"],
["ZealPC","Zealios V2","T",null,4,2,"#7b1fa2","c",67,1],
["ZealPC","Tealios V2","L",null,4,2,"#26a69a","c",67,0],
["ZealPC","Zilents V2","ST",null,3.6,2,"#7b1fa2","c",67,0],
["ZealPC","Roselios","SL",null,4,2,"#f48fb1","c",67,1],
["Drop","Holy Panda X","T",null,4,2,"#e8b84a","k",67,0],
["Drop","Invyr Holy Panda","T",null,4,2,"#e3a583","m",67,1],
["Drop","Halo True","T",54,4,1.9,"#f2937f","c",100,1,"táctil 60 gf"],
["Drop","Halo Clear","T",52,4,1.9,"#f5f5f5","c",78,1,"táctil 65 gf"],
["Glorious","Panda","T",67,4,2,"#f9a825","c",null,1,"fuerza táctil"],
["TTC","Gold Pink","L",37,4,2,"#f48fb1","w",45,1,"fondo 42–45 gf según fuente"],
["TTC","Bluish White","T",42,3.5,2,"#90caf9","w",50,1,"táctil 60 gf"],
["HMX","Cloud","L",42,3.9,2,"#f5f5f5","w",50,1],
["HMX","Xinhai","L",37,3.4,2,"#80deea","w",45,1],
["HMX","Hyacinth V2","L",45,3.5,1.9,"#b39ddb","p",52,1],
["HMX","Swift","L",42,3.9,2,"#9fd3f0","w",50,1],
["KTT","Rose","L",50,4,2,"#f48fb1","pk",63.5,0,"las tiendas no coinciden (43–50 gf)"],
["KTT","Strawberry","L",43,4,1.9,"#e57373","c",62,1],
["KTT","Kang White V3","L",44,4,2,"#f5f5f5","w",55,1],
["Everglide","Aqua King V3","L",46,4,2,"#4fc3f7","c",62,1],
["Everglide","Oreo","T",45,4,2,"#222222","w",55,0],
["Gazzew","Boba U4","ST",45,3.6,null,"#f5f5f5","k",62,1],
["Gazzew","Boba U4T","T",null,4,2,"#f5f5f5","k",62,1],
["Wooting","Lekker L60","HE",40,4,null,"#56bec1","c/g",60,1,"40 gf inicio – 60 gf final"],
["Wooting","Lekker L45","HE",30,4,null,"#eabc39","c/y",45,1,"30 gf inicio – 45 gf final"],
["Keychron","K Pro Red","L",45,4,2,"#e53935","c",null,0],
["Keychron","K Pro Brown","T",50,4,2,"#795548","c",null,1],
["Keychron","K Pro Banana","T",57,3.3,2.2,"#fdd835","c",null,1],
["Keychron","K Pro Mint","T",67,3.3,2.2,"#7fd6b0","c",null,1],
["Topre","Realforce 45g","EC",45,4,2.2,"#e0e0e0","k",null,1],
["Geon","Raptor MX","L",42,3,1,"#161517","o/k",48,1],
["Geon","Raptor HE","HE",42,4,null,"#ff7a1a","k",52,1],
["Glorious","Raptor (clicky)","C",55,3.9,1.8,"#ff7a1a","k",70,1],
["Glorious","Fox","L",45,4,2,"#f28c28","c",60,1],
["Glorious","Fox Ultralight","L",30,4,2,"#f6b26b","c",40,1],
["Glorious","Fox Heavy","L",55,4,2,"#c45f12","c",65,1],
["Glorious","Lynx","L",40,4,2,"#e8e2d0","c",50,1,"versión original: 43 gf / fondo 60 gf"],
["Glorious","Mako","T",45,4,2,"#7fc1d9","c",null,1,"también versión Ultralight de 40 gf"],
["HMX","Retro C","L",45,3.5,2,"#c8a27a","y",50,1],
["HMX","Retro R","L",45,3.5,2,"#c0533a","y",50,1],
["HMX","Retro T","L",45,3.5,2,"#3f7a6b","y",50,1],
["HMX","Retro J","T",36,3,2.5,"#d9b44a","y",55,1],
["HMX","Retro Sakura","SL",42,3.7,2.2,"#f2a7bf","y",48,1],
["Gateron","North Pole 2.0 Yellow","L",50,4,2,"#fbc02d","c",67,1],
["Leobog","Graywood V4","L",40,3.6,1.5,"#9aa3ad","c",53,1,"fondo 50–53 gf según tienda"],
["Akko","V3 Piano Pro","L",45,3.5,1.9,"#d8d0f5","c",55,1,"las tiendas no coinciden (43–45 gf, 3,1–4 mm)"],
["Akko","Fairy","SL",50,3.3,2,"#f6c8e0","c",null,1,"silencioso; una ficha oficial pone 55 gf"],
["Kailh","Deep Sea Silent Pro Islet","SL",45,3.6,1.8,"#2f6fb0","c",null,1],
["Kailh","Deep Sea Silent Pro Whale","ST",40,3.6,2,"#1f4e79","c",null,1,"táctil 60 gf"],
["HMX","Sunset Gleam V2","L",42,3.5,2,"#ffb26b","w",48,1,"pre-recorrido según una sola fuente"],
["Gateron","Double-Rail Magnetic Nebula","HE",null,3.5,null,"#7a5cff","c",null,1],
["NuPhy","Mint (Gateron)","L",37,3.6,2,"#9fe3c6","c",42,1],
["NuPhy","Raspberry (Gateron)","L",46,3.4,1.2,"#e94b7a","c",50,1],
["NuPhy","Lemon (Gateron)","T",null,3.6,2,"#f3e04b","c",50,1,"pico táctil 55 gf"],
["MMD","Vivian V2","L",43,3.6,2,"#b39ddb","w",48,1,"lineal 43 gf, thocky y grave, tallo UPE, top PA12; también 28/35/53 gf"],
["Wuque Studio","WS Morandi","L",50,3.5,2,"#e6e1d8","b",60,1,"lineal 50 gf, carcasa POM, tallo UPE, muelle doble etapa 18 mm"],
["Keygeek","Y2","L",40,3.6,2,"#f3ead0","y",45,1,"lineal 40 gf, nylon amarillo lechoso, sonido grave; nº1 en ventas dic-2025; también 32/48/53 gf"],
["Gateron","Baby Kangaroo 2.0","T",59,3.4,2,"#7ed957","c",null,1,"táctil 59 gf, bump grande arriba del todo, muelle 22 mm doble etapa"],
["Gateron x Sillyworks","Type R","T",55,3,2.2,"#d62828","pk",60,1,"táctil 55 gf, recorrido corto 3 mm, todo rojo"],
["TTC","Silent Frozen V2 (Silent Glacier)","SL",39,3.5,2,"#a8d8f0","c",43,1,"silencioso lineal 39 gf, muy ligero, 3 pines, carcasa PC (color tallo sin confirmar)"],
["Akko","Penguin Silent","ST",50,3.3,2,"#f2c230","w",65,1,"silencioso táctil 50 gf, bump en P marcado; top blanco, base negra, tallo amarillo"],
["Gateron","Magnetic Jade Pro","HE",36,3.5,null,"#7fd1b0","c/g",null,1,"magnético lineal 36 gf, actuación ajustable, 2 pines"],
["TTC","KOM POM","HE",40,3.4,null,"#2ec4b6","w",55,1,"magnético lineal 40→55 gf, todo POM, casi sin bamboleo; exclusivo Wooting (2025)"],
["Akko","V3 Creamy Purple Pro","T",30,3,2,"#9b7fd4","p",50,1,"táctil con bump de 55 gf arriba del todo; recorrido corto 3 mm"],
["Akko","V3 Lavender Purple Pro","T",40,3.8,1.9,"#b39ddb","p",55,1,"táctil, bump de 55 gf a 0,5 mm; tallo POM"],
["Akko","V3 Matcha Green Pro","L",50,3.8,2,"#8bc34a","g",65,1,"lineal 50→65 gf, 3 pines, tallo POM antipolvo"],
["Akko","V3 Cream Black Pro","L",55,3.3,2,"#2b2b2b","s",65,1,"lineal 55→65 gf, el Jelly Black pasado a 5 pines"],
["Akko","V3 Silver Pro","L",40,3.3,1,"#c0c0c0","c",45,1,"speed: pre-recorrido 1,0 mm, 40→45 gf"],
["Akko","Cream Yellow Pro V5","L",50,3.5,2,"#fbc02d","y",55,1,"lineal 50→55 gf, tallo PA12, difusor de luz"],
["Akko","Cream Blue Pro V5","T",45,3.3,2,"#64b5f6","b",55,1,"táctil, bump de 55 gf a 0,5 mm, tallo PA12"],
["Akko","Rosewood","L",40,4,2,"#b5485d","pk",50,1,"lineal 40→50 gf, tallo de nylon; de los más vendidos de 2026"],
["Akko","Mirror","L",37,3.5,2,"#e8e8e8","w",42,1,"lineal muy ligero 37→42 gf, tallo POK; lo fabrica HMX"],
["Akko","Botany","L",38,3.6,2,"#7cb342","g",45,1,"lineal 38→45 gf; el Rosewood en tono medio"],
["HMX","YG Macchiato","L",42,4,2,"#c8a27a","m",50,1,"lineal 42→50 gf, tallo POK, diseño de YG Studio"],
["HMX","Macchiato V2","L",50,3.8,2,"#c8a27a","m",57,1,"lineal 50→57 gf, tallo POK"],
["HMX","Ash","L",40,3.6,2,"#9e9e9e","s",48,1,"lineal 40→48 gf, tallo POK, diseño de Key of Life"],
["HMX","Blossom","L",42,3.7,2,"#f5b5c8","pk",48,1,"lineal 42→48 gf, tallo H3, diseño de JKDK"],
["HMX","Toast","L",45,3.6,1.8,"#d9a066","y",53,1,"lineal 45→53 gf, tallo H2 (POM+PTFE), diseño de Rena Lab"],
["HMX","Dirty Pink","L",50,3.6,2,"#d48a9a","pk",57,1,"lineal 50→57 gf, tallo H2"],
["HMX","Sogurt V2","L",37,3.8,2,"#f4f1e8","w",45,1,"lineal ligero 37→45 gf, tallo LY"],
["HMX","Blue Star","ST",35,3.65,2.5,"#5c8fd6","c",48,1,"silencioso táctil 35→48 gf; top PC, base con TPE"],
["HMX","Butter Silent Tactile","ST",42,3.7,2.5,"#f3dd8a","y",50,1,"silencioso táctil 42→50 gf, carcasa de nylon"],
["HMX","Lulu Silent","SL",45,3.8,2,"#f7c6d9","c",52,1,"silencioso 45→52 gf, top PC"],
["Durock","Ice King Linear","L",52,3.5,2,"#dff3fb","c",62,1,"lineal 52→62 gf, todo nylon, muelle progresivo dorado"],
["Durock","Ice King Tactile","T",58,3.5,2,"#dff3fb","c",68,1,"táctil 58→68 gf, todo nylon"],
["Durock","Mocha Silk","L",48,3.8,2,"#8d6e63","br",56,1,"lineal 48→56 gf, carcasa de POK"],
["Durock","Mocha Chocolate","T",55,3.8,2,"#5d4037","br",62,1,"táctil estilo T1, 55→62 gf, carcasa de POK"],
["Durock","POM Piano","L",48,4,2,"#f5f5f5","w",63.5,1,"lineal 48→63,5 gf, carcasa de POM"],
["Durock","Sea Glass","L",45,3.8,2,"#9fd8cf","g",62,1,"lineal 45→62 gf, nylon + UHMWPE"],
["Durock","Daybreak","SL",67,4,null,"#9ec5ea","s",67,1,"silencioso, 67 gf constantes; recolor del Silent Alpaca"],
["Durock","Sunflower (POM T1)","T",null,4,2,"#f2c230","y",67,1,"táctil estilo T1 con carcasa de POM; 67 gf a fondo"],
["Keygeek","Y2X","L",40,3.6,2,"#f3ead0","y",45,1,"lineal 40→45 gf, tallo U8; también 32/48/53 gf"],
["Keygeek","Blue Cheese V2","L",null,3.8,2,"#6fa8dc","b",52,1,"lineal, 52 gf a fondo, tallo L4 (POM modificado)"],
["Huano","Sakura V2","L",35,3.6,2,"#f8bbd0","pk",45,1,"lineal ligero 35→45 gf, top de POK"],
["Cherry","Nixie","L",63.5,4,2,"#1d1d1f","c",80,1,"MX Black con top transparente, 63,5→80 gf"],
["Gateron","Smoothie","L",40,3.6,2,"#f5f5f5","w",null,1,"lineal 40 gf, todo POM"],
["Gateron","Mint Smoothie","SL",45,4,2,"#a7d8c5","g",null,1,"silencioso lineal 45 gf, todo POM"],
["Gateron","Grape Smoothie","ST",60,3.8,1.5,"#9575cd","p",63,1,"silencioso táctil 60→63 gf, todo POM"],
["Outemu","Cream Yellow Pro","ST",50,3.3,2,"#fbc02d","y",60,1,"silencioso táctil 50→60 gf, muy barato"],
["Gateron","Optical Red (KS-15)","L",45,4,2,"#e53935","c",null,1,"óptico: solo vale en PCB óptica Gateron; 45 gf"],
["Gateron","Optical Yellow (KS-15)","L",35,3.2,1,"#fbc02d","c",null,1,"óptico rápido: 35 gf, pre-recorrido 1,0 mm"],
["Gateron","Optical Silver (KS-15)","L",45,3.2,1,"#b0b4ba","c",null,1,"óptico speed: 45 gf, pre-recorrido 1,0 mm, recorrido 3,2 mm"],
["Gateron","Optical White (KS-15)","L",35,4,2,"#f4f4f4","c",null,1,"óptico ligero 35 gf"],
["Gateron","Optical Black (KS-15)","L",60,4,2,"#212121","c",null,1,"óptico pesado 60 gf"],
["Gateron","Optical Brown (KS-15)","T",55,4,2,"#795548","c",null,1,"óptico táctil 55 gf"],
["Gateron","Optical Blue (KS-15)","C",55,4,2,"#1e88e5","c",null,1,"óptico clicky 55 gf"],
["Akko","Creamy Yellow U1","L",45,3.6,2,"#f3d36b","m",55,1,"serie U1 (2026): top de POM, 35→55 gf, sonido más grave que el V3"],
["Akko","Creamy Purple U1","T",45,3.2,2,"#9b7fd4","m",50,1,"serie U1: bump de 57 gf, recorrido corto 3,2 mm"],
["Akko","Piano U1","L",45,3.5,2,"#d8d8d8","c",50,1,"serie U1: top PC, tallo LY, 38→50 gf"],
["Akko","Crystal Silver U1","L",35,3.6,1,"#c9ccd1","c",50,1,"serie U1 speed: 35 gf con 1,0 mm de pre-recorrido, todo PC/PA12"],
["Gateron","Baby Raccoon 2.0","L",55,3.6,2,"#8d8f94","c",63.5,1,"lineal 55→63,5 gf, muelle dorado, difusor de luz"],
["Gateron","Plus","L",46,4,2,"#f4f1e8","m",55,1,"lineal de PA66 lechoso con tope en los raíles, diseño de Sensy"],
["Gateron","Snowy Yellow","T",60,3.4,2,"#fbe7a1","w",68,1,"táctil pesado con tope adelantado (early bottom-out) y muelle de doble etapa"],
["Gateron","Snowy Pink","L",40,3.6,2,"#f8c8d6","w",null,1,"lineal 40 gf con tope adelantado, todo POM"],
["Gateron","Snowy Silver","L",35,3.4,1.2,"#d6d9de","w",null,1,"lineal speed 35 gf con tope adelantado"],
["Gateron","Magnetic Jade Silent","HE",33,3.2,null,"#7fd1b0","c",45,1,"magnético silencioso (silicona arriba y abajo), 33→45 gf"],
["Gateron","Black Lotus HE","HE",35,4,null,"#1d1d1f","w",45,1,"magnético lineal de recorrido completo (4,0 mm), 35→45 gf"],
["Gateron","Magnetic Jade Attraction","HE",30,3.2,null,"#8fd6b9","c",null,1,"magnético ligero 30 gf (2026)"],
["Yunzii","Milk","L",45,4,2,"#f3efe6","c",null,1,"lineal lubricado de fábrica; el de serie de los Yunzii AL66 y AL68"],
["Hejin","Xue Ren (magnético)","HE",35,3.3,null,"#e8f1f7","c",null,1,"magnético de Hejin, 35 ± 5 gf; uno de los de serie del Weikav EG75"],
["Leobog","Reaper","L",45,3.6,1.8,"#2b2b2e","c",55,1,"lineal 36→55 gf, tapa de PC, base de nylon, tallo de POM, lubricado de fábrica; el de serie del AULA F75"]
];
const toSw=r=>({brand:r[0],name:r[1],type:r[2],force:r[3],travel:r[4],pre:r[5],stem:r[6],housing:r[7],bottom:r[8]??null,v:r[9]?1:0,note:r[10]||""});
const SW_PRICE=[[0.42,0],[0.42,0],[0.42,0],[0.42,0],[0.6,0],[0.6,0],[0.6,0],[0.55,0],[0.55,0],[0.5,0],[0.41,1],[0.41,1],[0.41,1],[0.41,1],[0.41,1],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.25,0],[0.27,0],[0.3,0],[0.3,0],[0.3,0],[0.3,0],[0.27,0],[0.36,1],[0.62,1],[0.68,0],[0.68,0],[0.28,0],[0.36,1],[0.36,1],[0.28,0],[0.35,0],[0.35,0],[0.75,0],[0.4,1],[0.47,1],[0.31,0],[0.31,0],[0.3,0],[0.3,0],[0.3,0],[0.33,0],[0.4,0],[0.35,0],[0.28,0],[0.28,0],[0.28,0],[0.28,0],[0.28,0],[0.28,0],[0.6,0],[0.32,1],[0.32,0],[0.32,0],[0.32,0],[0.32,0],[0.32,0],[0.32,0],[0.24,1],[0.28,0],[0.15,0],[0.15,0],[0.15,0],[0.55,0],[0.37,1],[0.3,1],[0.6,0],[0.6,0],[0.45,1],[0.55,0],[0.55,0],[0.6,0],[1,0],[1,0],[1.2,0],[1.2,0],[0.8,0],[1.25,0],[0.75,0],[0.75,0],[0.5,1],[0.4,0],[0.4,0],[0.4,0],[0.33,1],[0.45,1],[0.4,0],[0.27,1],[0.63,1],[0.45,1],[0.55,0],[0.55,0],[0.67,1],[0.67,0],[0.85,0],[0.85,0],[0.38,1],[0.38,1],[0.38,1],[0.38,1],[1.5,0],[0.5,0],[0.5,0],[0.5,0],[0.36,1],[0.41,1],[0.33,1],[0.5,1],[0.36,1],[0.4,0],[0.4,0],[0.4,0],[0.4,0],[0.4,0],[0.4,0],[0.35,0],[0.37,1],[0.37,1],[0.45,0],[0.45,0],[0.52,0],[0.75,0],[0.38,0],[0.38,0],[0.38,0],[0.32,1],[0.37,1],[0.39,1],[0.39,1],[0.6,1],[0.5,1],[0.37,1],[0.66,1],[0.95,0],[0.26,1],[0.26,1],[0.26,0],[0.24,0],[0.26,0],[0.29,1],[0.29,1],[0.37,1],[0.3,0],[0.35,0],[0.33,0],[0.35,1],[0.35,0],[0.33,0],[0.44,0],[0.38,1],[0.35,0],[0.38,1],[0.38,0],[0.4,0],[0.48,0],[0.48,0],[0.3,0],[0.28,0],[0.46,0],[0.42,0],[0.6,0],[0.52,0],[0.31,0],[0.39,1],[0.45,1],[0.36,0],[0.3,0],[0.35,0],[0.35,0],[0.31,1],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.15,0],[0.2,1],[0.26,1],[0.24,0],[0.24,0],[0.45,0],[0.26,0],[0.35,0],[0.35,0],[0.35,0],[0.6,0],[0.6,0],[0.7,0],[0.25,0],[0.5,0],[0.3,0]]; // [€/ud, 1=precio real de tienda · 0=estimado por serie] (oct 2026)
const BASE_SW=SW_RAW.map((r,i)=>Object.assign(toSw(r),{eur:SW_PRICE[i][0],ex:SW_PRICE[i][1]})).concat([...SW_2026,...SW_2027].map(r=>Object.assign(toSw(r),{eur:r[11],ex:0}))).map(switchPrice);
const STAB_EUR={screw:17.95,clip:9.9,plate:11.0,...STAB_EUR_2026}; // juego completo 4×2u + 1×6,25u (screw: Durock V2 real; clip/plate estimados)
const USD_EUR=0.889;
const NF2=new Intl.NumberFormat(I18N.loc,{minimumFractionDigits:2,maximumFractionDigits:2}),NF0=new Intl.NumberFormat(I18N.loc,{maximumFractionDigits:0});
const fmtE=x=>x==null?"—":(x<10||!Number.isInteger(x)?NF2.format(Math.round(x*100)/100):NF0.format(Math.round(x)))+" €";
let customSw=store.get("keeblab-custom-sw",[]);
const allSw=()=>BASE_SW.concat(customSw);

/* ============ leyendas ============ */
const US={grave:["`","~"],"1":["1","!"],"2":["2","@"],"3":["3","#"],"4":["4","$"],"5":["5","%"],"6":["6","^"],"7":["7","&"],"8":["8","*"],"9":["9","("],"0":["0",")"],minus:["-","_"],equal:["=","+"],lbracket:["[","{"],rbracket:["]","}"],backslash:["\\","|"],semicolon:[";",":"],quote:["'","\""],comma:[",","<"],period:[".",">"],slash:["/","?"]};
const UK=Object.assign({},US,{grave:["`","¬","¦"],"2":["2","\""],"3":["3","£"],"4":["4","$","€"],quote:["'","@"],nonus_hash:["#","~"],nonus_bslash:["\\","|"]});
const ES={grave:["º","ª","\\"],"1":["1","!","|"],"2":["2","\"","@"],"3":["3","·","#"],"4":["4","$","~"],"5":["5","%"],"6":["6","&","¬"],"7":["7","/"],"8":["8","("],"9":["9",")"],"0":["0","="],minus:["'","?"],equal:["¡","¿"],lbracket:["`","^","["],rbracket:["+","*","]"],semicolon:["Ñ"],quote:["´","¨","{"],nonus_hash:["Ç","","}"],backslash:["Ç","","}"],nonus_bslash:["<",">"],comma:[",",";"],period:[".",":"],slash:["-","_"]};
const MODS={
 en:{esc:"Esc",tab:"Tab",caps:"Caps Lock",lshift:"Shift",rshift:"Shift",lctrl:"Ctrl",rctrl:"Ctrl",lwin:"Win",rwin:"Win",lalt:"Alt",ralt:"Alt",menu:"Menu",fn:"Fn",bksp:"Backspace",enter:"Enter",del:"Del",ins:"Ins",home:"Home",end:"End",pgup:"PgUp",pgdn:"PgDn",prtsc:"PrtSc",scrlk:"ScrLk",pause:"Pause",numlk:"Num Lock",kpenter:"Enter"},
 es:{esc:"Esc",tab:"Tab",caps:"Bloq Mayús",lshift:"⇧",rshift:"⇧",lctrl:"Ctrl",rctrl:"Ctrl",lwin:"Win",rwin:"Win",lalt:"Alt",ralt:"Alt Gr",menu:"Menú",fn:"Fn",bksp:"←",enter:"Intro ↵",del:"Supr",ins:"Insert",home:"Inicio",end:"Fin",pgup:"Re Pág",pgdn:"Av Pág",prtsc:"Impr Pant",scrlk:"Bloq Despl",pause:"Pausa",numlk:"Bloq Num",kpenter:"Intro"}
};
const ARROWS={up:"↑",down:"↓",left:"←",right:"→"};
const KP={kp0:"0",kp1:"1",kp2:"2",kp3:"3",kp4:"4",kp5:"5",kp6:"6",kp7:"7",kp8:"8",kp9:"9",kpdot:".",kpslash:"/",kpstar:"*",kpminus:"-",kpplus:"+"};
const ALPHA_IDS=new Set(["grave","minus","equal","lbracket","rbracket","backslash","semicolon","quote","comma","period","slash","nonus_hash","nonus_bslash","kpdot"]);

// La barra partida de algunos 40% lleva una segunda tecla de espacio.
const isSpace=id=>id==="space"||id==="space2";
function legendFor(id,lang,iso){
  if(ARROWS[id])return{t:"arrow",m:ARROWS[id]};
  if(isSpace(id))return null;
  if(/^[a-z]$/.test(id))return{t:"letter",b:id.toUpperCase(),a:(lang==="es"&&id==="e")?"€":""};
  if(/^f\d{1,2}$/.test(id)||/^macro[1-6]$/.test(id))return{t:"mod",m:id.startsWith("macro")?"G"+id.slice(5):id.toUpperCase()};
  if(KP[id]!==undefined)return /\d/.test(KP[id])?{t:"letter",b:KP[id],a:""}:{t:"sym",b:KP[id],s:"",a:""};
  const tbl=lang==="es"?ES:(iso?UK:US);
  if(tbl[id]){const [b,s="",a=""]=tbl[id];if(!s&&/^[A-ZÑÇ]$/.test(b))return{t:"letter",b,a};return{t:"sym",b,s,a}}
  let m=MODS[lang==="es"?"es":"en"][id];
  if(id==="ralt"&&iso&&lang==="en")m="Alt Gr";
  return m?{t:"mod",m}:null;
}
/* keycaps de fábrica de los teclados de marca: tipografía, mayúsculas, iconos y rótulos propios de cada fabricante.
   Las fuentes de marca no se distribuyen: se aproximan con Geist Mono (rótulos cuadrados de teclado gaming) o Geist. */
const MONO="'Geist Mono',ui-monospace,'SF Mono',Menlo,Consolas,monospace";
const LEG_ICONS={ // trazos en una caja de 100×100 (rellenos con la regla evenodd)
  upCap:"M50 10L95 55H73V91H27V55H5ZM50 23L26 47H36V82H64V47H74Z",
  downCap:"M50 90L95 45H73V9H27V45H5ZM50 77L26 53H36V18H64V53H74Z",
  tabPair:"M6 9H13V43H6ZM16 26L37 9V22H89V30H37V43ZM94 57V91H87V57ZM84 74L63 57V70H11V78H63V91Z",
  win:"M22 22h26v26H22ZM52 22h26v26H52ZM22 52h26v26H22ZM52 52h26v26H52Z",
  menu:"M26 18h48v64H26ZM33 25v50h34V25ZM38 33h24v5H38ZM38 45h24v5H38ZM38 57h24v5H38Z",
  bksp:"M10 50 30 34v12h60v8H30v12Z",
  enter:"M82 22h8v36H32v12L12 54 32 38v12h50Z",
  bulb:"M50 14a26 26 0 0 0-15 47c4 3 5 6 5 11h20c0-5 1-8 5-11a26 26 0 0 0-15-47ZM41 76h18v5H41ZM44 84h12v5H44Z",
  dash:"M30 47h40v6H30Z"};
const KEYSETS={
  bird:{n:"Kochi",font:"sans",en:{lshift:"⇧ Shift",rshift:"⇧ Shift",pgup:"Pg Up",pgdn:"Pg Dn",bksp:"← Backspace",enter:"↵ Enter",ins:"Insert",del:"Delete"}},
  kafka:{n:"Typface Kafka",font:"sans",icons:{tab:"tabPair",caps:"downCap",lshift:"upCap",rshift:"upCap",bksp:"bksp",enter:"enter"},en:{lwin:"Code",pgup:"Pg Up",pgdn:"Pg Dn"}},
  al71:{n:"Yunzii AL71",font:"sans",icons:{menu:"menu"},en:{lwin:"Super",enter:"↵ Enter",bksp:"← Backspace"}},
  mag68:{n:"Luminkey Magger68",font:"sans",en:{caps:"Caps Lock",pgup:"Pgup",pgdn:"Pgdn"}},
  mag68k:{n:"Luminkey Magger68 Black",font:"sans",en:{caps:"Caps Lock",pgup:"Pgup",pgdn:"Pgdn",up:"Up",left:"Left",down:"Down",right:"Right"}},
  mag68g:{n:"Luminkey Magger68 Gold",font:"sans",upper:1,en:{caps:"Caps",pgup:"Pgup",pgdn:"Pgdn"}},
  lk60:{n:"Luminkey60 Pro",font:"sans",icons:{tab:"tabPair"},en:{caps:"Caps Lock",lshift:"⇧ Shift",rshift:"⇧ Shift",lwin:"Win",rwin:"Win"}},
  lk65:{n:"Luminkey65",font:"sans",icons:{tab:"tabPair"},en:{caps:"⇩ Caps",lshift:"⇧ Shift",rshift:"⇧ Shift",bksp:"← Backspace",enter:"← Enter",del:"Delete",pgup:"Page up",pgdn:"Page down"}},
  lk75:{n:"Luminkey75 V2",font:"sans",icons:{tab:"tabPair"},en:{caps:"Caps Lock",lshift:"⇧ Shift",rshift:"⇧ Shift",bksp:"← Backspace",enter:"↵ Enter",del:"Delete",pgup:"PgUp",pgdn:"PgDn"}},
  logi:{n:"Logitech G",font:"mono",upper:1,icons:{lwin:"win",rwin:"win",menu:"menu",bksp:"bksp",enter:"enter",space:"dash"},
    en:{caps:"Caps",prtsc:"Prnt",scrlk:"Lock",pause:"P/B",pgup:"Pg▲",pgdn:"Pg▼"}},
  razer:{n:"Razer",font:"mono",upper:1,icons:{lwin:"win",rwin:"win",menu:"menu"},en:{caps:"Caps Lock",prtsc:"PrtSc",scrlk:"ScrLk",pgup:"PgUp",pgdn:"PgDn"}},
  gaming:{n:"Gaming",font:"mono",upper:1,icons:{lwin:"win",rwin:"win",menu:"menu"}},
  iqunix:{n:"IQUNIX EZ",font:"sans",upper:1,en:{caps:"Capslock",bksp:"Backspace",scrlk:"Scr Lk",pause:"Pau se",prtsc:"Prt Sc",rwin:"Super",lwin:"Win",pgup:"PgUp",pgdn:"PgDn"}}};
// Leyenda moldeada: trazo de punta redonda como el de las keycaps de doble inyección. Las gaming, con la
// leyenda arriba y retroiluminada, llevan una letra geométrica.
const CAPFONT="'National Park',"+FONT;
const legFont=()=>KEYSETS[st.ks]?.font==="mono"?MONO:KEYSETS[st.ks]?.font==="gaming"||st.ks==="gaming"||st.legendPos==="top"?FONT:CAPFONT;
function stockLegend(k,L){ // aplica los rótulos del set de serie (null: sin cambios)
  const K=KEYSETS[st.ks];if(!K)return L;
  const ic=K.icons&&K.icons[k.id];if(ic)return{t:"icon",m:ic};
  const own=st.lang!=="es"&&K.en&&K.en[k.id];if(own)return{t:"mod",m:K.upper?own.toUpperCase():own};
  if(L&&L.t==="mod"&&K.upper)return Object.assign({},L,{m:L.m.toUpperCase()});
  return L}
const symbolLegend=s=>/^[⇧←↵⏎⇥]$/.test(s); // un símbolo suelto se dibuja más grande que una palabra
function keyClass(id){if(/^[a-z0-9]$/.test(id)||ALPHA_IDS.has(id)||/^kp\d$/.test(id))return"alpha";return"mod"}

/* ============ layouts (unidades de 1u) ============ */
function R(k,y,x,list){for(const it of list){if(typeof it==="number"){x+=it;continue}const [id,w=1,h=1]=it;k.push({id,x,y,w,h});x+=w}return x}
const F=n=>["f"+n];
const NUM=["grave","1","2","3","4","5","6","7","8","9","0","minus","equal"].map(k=>[k]);
const QR=[..."qwertyuiop"].map(k=>[k]).concat([["lbracket"],["rbracket"]]);
const AR=[..."asdfghjkl"].map(k=>[k]).concat([["semicolon"],["quote"]]);
const ZR=[..."zxcvbnm"].map(k=>[k]).concat([["comma"],["period"],["slash"]]);
const BOT_FULL=[["lctrl",1.25],["lwin",1.25],["lalt",1.25],["space",6.25],["ralt",1.25],["rwin",1.25],["menu",1.25],["rctrl",1.25]];
const BOT_65=[["lctrl",1.25],["lwin",1.25],["lalt",1.25],["space",6.25],["ralt",1],["fn",1],["rctrl",1]];
function alpha4(k,x,y,iso,rs){
  R(k,y,x,[...NUM,["bksp",2]]);
  if(!iso){
    R(k,y+1,x,[["tab",1.5],...QR,["backslash",1.5]]);
    R(k,y+2,x,[["caps",1.75],...AR,["enter",2.25]]);
    R(k,y+3,x,[["lshift",2.25],...ZR,["rshift",rs]]);
  }else{
    R(k,y+1,x,[["tab",1.5],...QR]);
    k.push({id:"enter",x:x+13.5,y:y+1,w:1.5,h:2,iso:true});
    R(k,y+2,x,[["caps",1.75],...AR,["nonus_hash"]]);
    R(k,y+3,x,[["lshift",1.25],["nonus_bslash"],...ZR,["rshift",rs]]);
  }
}
// 60% y 65% no tienen fila F: su primera tecla es Esc, no º/`.
function escRow(k){k.find(key=>key.id==="grave").id="esc"}
const scrMode=(board=st)=>board?.look?.scr||"";
// Medidas exteriores en mm. La distribución ISO conserva la tecla extra de la fila Z.
function rainy75(s){
  return s?.size==="75"&&["Wobkey Rainy 75 Standard","Wobkey Rainy 75 Pro"].includes(s.caseModel)
}
function isQL75(s){return s.caseModel==="Yunzii QL75"&&s.size==="75"&&!s.customBase}
function roundStockKey(k){
  return isQL75(st)&&st.profile==="cherry"&&st.capMat==="ABS"&&!k.iso&&!st.keyOv?.[k.id]?.art
}
// These slim frames use a narrower plate opening. Maintain a wall on
// every side even at 15u on a 290 mm case. Units are switch pitches.
// Shared by the 2D plan, dimensions panel and 3D assembly. On the Magger
// the measured 291 mm leaves only 2.625 mm outside each end of 15 pitches.
const maggerCase=s=>["Luminkey Magger60 HE","Luminkey Magger60 Ultra"].includes(s.caseModel)&&s.size==="60"&&!s.customBase&&!s.floating&&!s.media;
const MAGGER={w:291,d:110,r:4.7,bevel:.65,lip:.56,cut:.32,front:17.5,usbX:17.5};
function openingGap(s){
  if(maggerCase(s))return MAGGER.cut/19.05;
  const shape=shellSpec(s);if(shape)return shape.cut;
  return !s.customBase&&s.size===STOCK_SHELLS[s.caseModel]&&s.look?.e==="sharp"&&
    ["Mars Gaming MK80","Mars Gaming MK80 Blanco","Tempest K20 Beast","Logitech G PRO X 60"].includes(s.caseModel)?.035:.1
}
function boardMargins(s,W,H){
  if(maggerCase(s)){
    const pad=(MAGGER.w/19.05-W)/2-MAGGER.bevel/19.05;
    const end=(MAGGER.d/19.05-H)/2-MAGGER.bevel/19.05;
    return {pad,padT:end-.025,padB:end+.025}
  }
  const shape=shellSpec(s),measured=measuredMargins(s,W,H,shape);
  if(measured)return measured;
  const kit=s.kit&&!s.customBase&&s.caseModel===s.kit?kitByName(s.kit):null;
  if(kit?.footprint&&kit.size===s.size){
    const bevel=s.look?.e==="sharp"?.025:s.look?.e==="round"?.09:.07;
    const [w,d]=kit.footprint,pad=(w/19.05-W)/2-bevel,end=(d/19.05-H)/2-bevel;
    if(pad>.08&&end>.08)return {pad,padT:end,padB:end};
  }
  const fresh=NEW_BOARDS.get(s.caseModel);
  // Use measured envelopes only on the matching layout. Keep space for the
  // switch opening and avoid resizing custom builds or the media strip.
  const stockSize=fresh?.size||STOCK_SHELLS[s.caseModel];
  if(stockSize&&stockSize===s.size&&!s.customBase){
    const spec=SPECS[s.caseModel],edge=s.look?.e;
    if(spec.w&&spec.d){
      const bevel=edge==="sharp"?.025:edge==="round"?.09:edge==="chamfer"?.07:
        ["alu","brass","ecoat"].includes(s.material)?.07:.09;
      const pad=(spec.w/19.05-W)/2-bevel,end=(spec.d/19.05-H)/2-bevel;
      const band=Math.max(s.media?1.05:0,bodyBand());
      // On the typewriter the paper rest occupies the entire rear apron.
      const padB=isQL75(s)?.52:2*end-Math.max(end,band),padT=2*end-padB;
      if(openingGap(s)<.1&&Math.min(pad,padT,padB)>.08)return {pad,padT,padB};
      if(pad>.108&&padB>.12)return {pad,padT,padB}
    }
  }
  if(rainy75(s)&&!s.floating){
    const edge=s.look?.e;
    const bevel=edge==="sharp"?.025:edge==="round"?.09:edge==="chamfer"?.07:
      ["alu","brass","ecoat"].includes(s.material)?.07:.09;
    const pad=(317.5/19.05-W)/2-bevel,end=(139.7/19.05-H)/2-bevel;
    return {pad,padT:end,padB:end}
  }
  const pad=s.floating?.22:.5;
  return {pad,padB:s.floating?.26:.62,padT:Math.max(s.media?(s.floating?1.05:1.2):pad,bodyBand())}
}
// Key counts exclude the dial and display. ISO adds the key beside Shift.
const FACTORY_BLOCKS=new Map([
  ["Akko 5075 V5 TMR",{size:"75",layout:"column82",keys:82}],
  ["MonsGeek M1 V5 HE",{size:"75",layout:"column82",keys:82}],
  ["Corsair K65 PLUS",{size:"75k",layout:"dial81",keys:81}],
  ["Keychron V1 (con rueda)",{size:"75k",layout:"dial81",keys:81}],
  ["Gamakay TK75 Pro",{size:"75k",layout:"dial81",keys:81}],
  ["Glorious GMMK 3 Pro 75%",{size:"75k",layout:"dial80",keys:80}],
  ["Glorious GMMK 3 HE 75%",{size:"75k",layout:"dial80",keys:80}],
  ["Glorious GMMK 3 Pro HE 75%",{size:"75k",layout:"dial80",keys:80}],
  ["IQUNIX ZX75",{size:"75k",layout:"dial81",keys:81}],
  ["Evoworks Evo75",{size:"75",layout:"short80",keys:80}],
  ["Weikav EG75",{size:"75",layout:"short80",keys:80}],
  ["Qwertykeys Neo75",{size:"75",layout:"plain81",keys:81}],
  ["PMO Wave 75 Pro",{size:"75",layout:"plain81",keys:81}],
  ["Attack Shark X85",{size:"75k",layout:"dial81",keys:81}],
  ["Glorious GMMK Pro",{size:"75k",layout:"knob82",keys:82}],
  ["Epomaker TH80 Pro",{size:"75k",layout:"dial80",keys:80}],
  ["MonsGeek M1W V3",{size:"75k",layout:"knob82",keys:82}],
  ["Womier SK75 TMR",{size:"75",layout:"plain81",keys:81}],
  ["MelGeek Real81",{size:"75",layout:"plain81",keys:81}],
  ["Royal Kludge R75",{size:"75k",layout:"dial81",keys:81}],
  ["AULA F75",{size:"75k",layout:"dial80",keys:80}],
  ["Yunzii B75 Pro",{size:"75k",layout:"knob82",keys:82}],
  ["Akko 5075B Plus",{size:"75k",layout:"knob82",keys:82}],
  ["Keychron Q1 Pro",{size:"75k",layout:"dial81",keys:81}],
  ["Keychron Q1 HE",{size:"75k",layout:"dial81",keys:81}],
  ["Keychron Q1 Max (Barebone)",{size:"75k",layout:"dial81",keys:81}],
  ["Keychron V1 Max (Barebone)",{size:"75k",layout:"dial81",keys:81}],
  ["Glorious GMMK Pro (Barebone 75%)",{size:"75k",layout:"knob82",keys:82}],
  ["Glorious GMMK 3 Pro (Barebones 75%)",{size:"75k",layout:"dial80",keys:80}],
  ["MonsGeek M1 V5 VIA",{size:"75k",layout:"column82",keys:82}],
  ["Leobog Hi75",{size:"75k",layout:"dial81",keys:81}],
  ["Leobog Hi8",{size:"75k",layout:"dial80",keys:80}]
]);
function keyBlocks(board){
  const block=FACTORY_BLOCKS.get(board.caseModel);
  return block||NEW_BOARDS.get(board.caseModel)
}
// Distribuciones medidas sobre las fotos del fabricante (enlaces en docs/controles.md).
// Además de knob y screen hay piezas auxiliares: blank (tapa de la carcasa entre bloques), plate (placa que comparten
// varios controles), btn, matrix, leds y touch. on:1 indica que la pieza va apoyada encima de otra, sin hueco propio.
const dev=(id,x,y,w,h,o={})=>({id,x,y,w,h,dev:1,...o});
const lid=(...boxes)=>boxes.map(([x,y,w,h])=>dev("blank",x,y,w,h));
function measuredLayout(size,iso,model){
  const k=[],f=n=>Array.from({length:4},(_,i)=>F(n+i));
  const fRow=(...tail)=>{R(k,0,0,[["esc"],.25,...f(1),.25,...f(5),.25,...f(9),...(tail.length?[.25,...tail]:[])]);k.push(...lid([1,0,.25,1],[5.25,0,.25,1],[9.5,0,.25,1]))};
  const column=(x,y,...ids)=>ids.forEach((id,i)=>id&&R(k,y+i,x,[[id]]));
  const short=[...BOT_65.slice(0,4),["fn",1.25],["rctrl",1.25]],arrows=[["left"],["down"],["right"]];
  const done=(W,H)=>({keys:k,W,H});
  const key=size+" "+model,community=communityLayout(key,{k,iso,f,fRow,column,short,arrows,done});
  if(community)return community;
  if(key==="75s Yunzii AL80"||key==="75s Chilkey ND75"){
    // Pantalla vertical en la columna derecha, a la altura de Enter y Shift.
    const al=model==="Yunzii AL80";
    fRow(["del"],...(al?[]:[["ins"]]));alpha4(k,0,1.25,iso,1.75);column(15,1.25,"pgup","pgdn");
    k.push(...lid([13.75,0,.25,1],[0,1,16,.25]),dev("screen",15,3.4,1,1.7,{style:al?{mount:"bezel",frame:"case",bezel:.1}:{r:.06}}));
    if(al)k.push(dev("knob",15,0,1,1),dev("leds",12.5,5.25,.5,1,{n:1}));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...short,.5,...arrows]);return done(16,6.25)
  }
  if(key==="75s Yunzii B75 Pro Max"){
    // Pantalla y rueda comparten un cristal negro. Los testigos separan Retroceso de la columna de navegación.
    fRow();alpha4(k,0,1.25,iso,1.75);column(15.4,1.25,"del","end","pgup","pgdn");
    k.push(dev("plate",13.9,0,2.5,1),dev("screen",13.98,.06,1.4,.88,{on:1}),dev("knob",15.4,0,1,1,{on:1}),dev("leds",15,1.25,.4,3,{n:4}),...lid([0,1,16.4,.25]));
    R(k,4.4,14.25,[["up"]]);R(k,5.25,0,BOT_65);R(k,5.4,13.25,arrows);return done(16.4,6.4)
  }
  if(key==="75s AULA F75 Max"){
    fRow();alpha4(k,0,1.25,iso,1.75);column(15,1.25,"home","pgup","pgdn","end");
    k.push(dev("plate",13.95,0,2.05,1),dev("screen",14,.06,1,.88,{on:1}),dev("knob",15,0,1,1,{on:1}),...lid([0,1,16,.25]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25],.5,...arrows]);return done(16,6.25)
  }
  if(key==="75s Zuoya GMK81"){
    // Sin rueda. Sobre la flecha derecha hay una tapa ciega de la propia carcasa.
    fRow();alpha4(k,0,1.25,iso,1.75);column(15,1.25,"del","pgup","pgdn");
    k.push(dev("screen",14.05,0,1.95,1,{style:{mount:"bezel",frame:"#0b0c0e",bezel:.13}}),...lid([13.75,0,.3,1],[0,1,16,.25],[15,4.25,1,1],[12.5,5.25,.5,1]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...short,.5,...arrows]);return done(16,6.25)
  }
  if(key==="75s Wuque Studio Zoom75 TIGA"){
    // Pantalla en la esquina y rodillo en la columna derecha, asomado al canto.
    fRow();alpha4(k,0,1.25,iso,1.75);column(15,1.25,"del","pgup","pgdn");
    k.push(dev("screen",14,0,1.95,1),dev("knob",15,4.25,1,1),...lid([13.75,0,.25,1],[0,1,16,.25]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...BOT_65,...arrows]);return done(16,6.25)
  }
  if(key==="75s Qwertykeys QK75N"){
    fRow();alpha4(k,0,1.25,iso,1.75);column(15,1.25,"del","pgup","pgdn","end");
    k.push(dev("plate",13.95,0,2.05,1),dev("screen",14,.06,1.05,.88,{on:1}),dev("knob",15,0,1,1,{on:1}),...lid([0,1,16,.25]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...BOT_65,...arrows]);return done(16,6.25)
  }
  if(key==="75k Weikav Nut75"){
    // Rueda vertical junto a la flecha superior.
    fRow(["del"],["home"]);alpha4(k,0,1.25,iso,1.75);column(15,1.25,"pgup","pgdn","end");
    k.push(dev("leds",15,4.25,.34,1,{n:1}),dev("knob",15.34,4.25,.66,1),...lid([13.75,0,.25,1],[0,1,16,.25]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...BOT_65,...arrows]);return done(16,6.25)
  }
  if(key==="75k Gamakay LK75"){
    // La rueda con pantalla ocupa dos filas; debajo quedan dos columnas de navegación.
    fRow(["del"]);alpha4(k,0,1.25,iso,2.75);
    R(k,2.25,15.3,[["home"],["pgup"]]);R(k,3.25,15.3,[["end"],["pgdn"]]);
    k.push(dev("knob",15.3,0,2,2),...lid([13.75,0,.25,1],[0,1,15,.25],[15,2.25,.3,2],[14.05,5.25,.2,1.25]));
    R(k,5.25,0,[...BOT_65.slice(0,4),["ralt"],["fn"],["menu"],["rctrl"]]);R(k,4.5,15.3,[["up"]]);R(k,5.5,14.3,arrows);return done(17.3,6.5)
  }
  if(key==="65 Qwertykeys QK65 MK3"){
    // La columna derecha es un módulo: pantalla vertical, tres botones y panel de puntos.
    alpha4(k,0,0,iso,1.75);escRow(k);R(k,3,14,[["up"]]);R(k,4,0,[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25],.5,...arrows]);
    k.push(dev("screen",15.06,.32,.88,1.62));
    ["#b3262e","#3a5aa8","#3a5aa8"].forEach((col,i)=>k.push(dev("btn",15.14+i*.26,2.1,.22,.22,{round:1,col})));
    k.push(dev("plate",15.04,2.72,.92,1.08,{col:"case"}),dev("matrix",15.38,2.98,.54,.56,{on:1,col:"#ff3b30"}),...lid([12.5,4,.5,1]));
    return done(16,5)
  }
  if(key==="65 Wuque Studio Zoom65 V3"){
    alpha4(k,0,0,iso,1.75);escRow(k);k.push(dev("screen",15,0,1,1));column(15,1,"del","pgup","pgdn");
    R(k,3,14,[["up"]]);R(k,4,0,[...BOT_65,...arrows]);return done(16,5)
  }
  if(key==="65 MelGeek Viva63 HE"){
    // Bloque de 60% con flechas y una columna aparte: rueda, dos pulsadores y OLED vertical.
    alpha4(k,0,0,iso,1);escRow(k);
    for(const q of k)if(q.y===3)q.id==="lshift"?q.w-=.25:q.x-=.25;
    R(k,3,13,[["up"],["menu"]]);R(k,4,0,[...BOT_65.slice(0,4),["ralt"],["fn"],...arrows]);
    k.push(dev("knob",15.35,.02,1.3,1.3),dev("btn",15.4,1.48,.6,.5),dev("btn",16,1.48,.6,.5),dev("screen",15.42,2.72,1.16,2.16));
    return done(16.8,5)
  }
  if(key==="98s Qwertykeys QK100 Mk2"){
    // Módulo central con pantalla y panel de puntos, y barra táctil sobre el numérico. No lleva rueda.
    fRow(["home"],["end"]);for(const q of k)if(q.id!=="esc"&&!(q.dev&&q.x===1))q.x+=1; // tapa decorativa entre Esc y F1
    k.push(...lid([14.75,0,.25,1]));
    alpha4(k,0,1.25,iso,2.75);column(15,1.25,"del","pgup","pgdn","up");
    R(k,5.25,0,[...BOT_65.slice(0,4),["ralt",1.25],["rwin",1.25],["fn"],.5,...arrows]);
    const x=17.25,y=1.25;
    R(k,0,20.25,[["prtsc"]]);R(k,y,x,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);R(k,y+1,x,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);
    R(k,y+2,x,[["kp4"],["kp5"],["kp6"]]);R(k,y+3,x,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);R(k,y+4,x,[["kp0",2],["kpdot"]]);
    k.push(dev("screen",16.13,1.27,1,1.74),dev("plate",16.13,3.12,1,2.02,{col:"case"}),dev("matrix",16.2,3.98,.86,.62,{on:1}),
      dev("plate",17.28,.04,2.85,.92,{col:"case"}),dev("leds",17.34,.32,2.3,.16,{on:1,n:9}),dev("touch",17.34,.52,2.45,.38,{on:1}),
      ...lid([0,1,21.25,.25],[17,5.25,.25,1]));
    return done(21.25,6.25)
  }
  if(key==="98s Wuque Studio Zoom98"){
    // Bloque de navegación de dos columnas; la pantalla de serie va encima. La rueda es un módulo opcional.
    fRow(["f13"]);alpha4(k,0,1.25,iso,2.75);R(k,1.25,15.25,[["ins"],["pgup"]]);R(k,2.25,15.25,[["del"],["pgdn"]]);
    R(k,4.25,15.25,[["up"]]);R(k,5.25,0,[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25],["rctrl",1.25],.5,...arrows]);
    const x=17.5,y=1.25;
    R(k,0,x,[["prtsc"],["scrlk"],["pause"],["extra1"]]);R(k,y,x,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);R(k,y+1,x,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);
    R(k,y+2,x,[["kp4"],["kp5"],["kp6"]]);R(k,y+3,x,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);R(k,y+4,x,[["kp0",2],["kpdot"]]);
    k.push(dev("screen",15.2,0,2.1,1),...lid([13.75,0,.25,1],[0,1,21.5,.25],[15,1.25,.25,3],[17.25,1.25,.25,5],[15.25,3.25,2,1],[16.25,4.25,1,1],[13.75,5.25,.5,1]));
    return done(21.5,6.25)
  }
  if(size!=="tkl"&&size!=="tklk")return null;
  const y=1.5,nav=()=>{R(k,y,15.25,[["ins"],["home"],["pgup"]]);R(k,y+1,15.25,[["del"],["end"],["pgdn"]]);
    R(k,y+3,16.25,[["up"]]);R(k,y+4,0,BOT_FULL);R(k,y+4,15.25,arrows)};
  const wideRow=[["esc"],1,...f(1),.5,...f(5),.5,...f(9)];
  if(["tklk Zuoya GMK87","tklk Wuque Studio Zoom TKL Dyna"].includes(key)){
    // Una sola pieza sobre el bloque de navegación reúne la pantalla y la rueda.
    fRow(["f13"]);alpha4(k,0,y,iso,2.75);nav();
    const metal=model==="Zuoya GMK87";
    k.push(...lid([13.75,0,.25,1],[0,1,18.25,.5]),dev("plate",15.25,0,3,1,metal?{col:"#c3c6cb"}:{}),
      ...(metal?[dev("screen",15.42,.1,1.56,.8,{on:1,style:{r:.05}})]:[dev("screen",15.3,.06,1.95,.88,{on:1})]),dev("knob",17.25,0,1,1,{on:1}));
    return done(18.25,y+5)
  }
  if(key==="tkl Qwertykeys QK80 MK2"){
    // La navegación sube a la fila F y a la numérica; debajo van la pantalla, el panel de puntos y un testigo.
    R(k,0,0,[...wideRow,.25,["ins"],["home"],["pgup"]]);alpha4(k,0,y,iso,2.75);R(k,y,15.25,[["del"],["end"],["pgdn"]]);
    R(k,y+3,16.25,[["up"]]);R(k,y+4,0,BOT_FULL);R(k,y+4,15.25,arrows);
    k.push(dev("screen",15.3,2.6,1.84,1,{style:{r:.13}}),dev("matrix",17.24,2.6,.96,.84,{square:1}),dev("leds",17.3,3.46,.84,.18,{n:1}),...lid([15.25,4.5,1,1],[17.25,4.5,1,1]));
    return done(18.25,y+5)
  }
  if(key==="tklk Razer Huntsman V3 Pro TKL"||key==="tklk Razer Huntsman V3 Pro Low-profile TKL 8KHz"){
    // Dos botones redondos en el sitio de Impr Pant y Bloq Despl, dial asomado al canto y testigos bajo la navegación.
    R(k,0,0,wideRow);alpha4(k,0,y,iso,2.75);nav();
    k.push(dev("btn",15.33,.08,.84,.84,{round:1,icon:"ring",dish:1}),dev("btn",16.33,.08,.84,.84,{round:1,icon:"ring",dish:1}),
      dev("knob",17.25,0,1,1,{on:1,dx:.24}),dev("plate",15.28,3.62,2.94,.74),dev("leds",15.4,3.62,2.6,.74,{on:1,n:5}));
    return done(18.25,y+5)
  }
  return null
}
function buildLayout(size,iso,board=st){
  const measured=measuredLayout(size,iso,board.caseModel);if(measured)return measured;
  const k=[];let W=15,H=5;
  const FROW=[1,2,3,4,5,6,7,8,9,10,11,12].map(F);
  const shape=keyBlocks(board),model=board.caseModel,screenMode=scrMode(board);
  const twoMods=[...BOT_65.slice(0,4),["ralt",1.25],["fn",1.25]];
  if(size==="75k"&&["Attack Shark X85","Yunzii B75 Pro"].includes(model)){
    const x85=model==="Attack Shark X85",right=15.125;
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),.25,["del"]]);
    k.push({id:"knob",x:right,y:0,w:1,h:1,dev:1});
    alpha4(k,0,1.25,iso,1.75);
    [x85?"home":"ins","end","pgup","pgdn"].forEach((id,j)=>R(k,1.25+j,right,[[id]]));
    R(k,4.375,14.125,[["up"]]);R(k,5.375,0,x85?[...BOT_65.slice(0,4),["fn",1.25],["rctrl",1.25]]:BOT_65);
    R(k,5.375,13.125,[["left"],["down"],["right"]]);
    return {keys:k,W:16.125,H:6.375}
  }
  if(size==="75"&&model==="ATK Edge 75 HE"){
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),.25,["prtsc"],["del"]]);
    alpha4(k,0,1.25,iso,1.75);
    ["home","end","pgup","pgdn"].forEach((id,j)=>R(k,1.25+j,15,[[id]]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...BOT_FULL.slice(0,4),["fn",1.25],["rctrl",1.25],.5,["left"],["down"],["right"]]);
    return {keys:k,W:16,H:6.25}
  }
  if(size==="75k"&&["GravaStar Mercury K1","GravaStar Mercury K1 Pro"].includes(model)){
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8)]);
    k.push({id:"knob",x:14.25,y:0,w:1.75,h:1,dev:1});
    alpha4(k,0,1.25,iso,1.75);
    ["del","pgup","pgdn"].forEach((id,j)=>R(k,1.25+j,15,[[id]]));
    R(k,4.25,14,[["up"]]);R(k,5.25,0,[...twoMods,.5,["left"],["down"],["right"]]);
    return {keys:k,W:16,H:6.25}
  }
  // A wider 65% with two navigation columns and dropped arrows.
  if(size==="65"&&model==="Yunzii AL71 (68%)"){
    alpha4(k,0,0,iso,2.75);escRow(k);
    R(k,4,0,[...BOT_65.slice(0,6),["menu"],["rctrl"]]);
    R(k,0,15.25,[["ins"],["home"]]);R(k,1,15.25,[["end"],["pgup"]]);
    R(k,2,15.25,[["del"],["pgdn"]]);R(k,3.2,15.25,[["up"]]);
    R(k,4.2,14.25,[["left"],["down"],["right"]]);
    return {keys:k,W:17.25,H:5.2}
  }
  if(size==="75"&&model==="Wooting 80HE"){
    R(k,0,0,[["esc"],.5,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),["prtsc"],.25,["scrlk"],["pause"]]);
    alpha4(k,0,1.25,iso,2.75);
    R(k,1.25,15.25,[["ins"],["home"]]);R(k,2.25,15.25,[["del"],["end"]]);
    R(k,5.25,0,[...BOT_FULL.slice(0,5),["fn",1.25],["rctrl",1.25]]);
    R(k,4.25,15.25,[["up"]]);R(k,5.25,14.25,[["left"],["down"],["right"]]);
    return {keys:k,W:17.25,H:6.25}
  }
  if(shape?.layout==="column82"&&size===shape.size){
    // Full right column with End beside the raised arrow, rotary encoder above.
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),.25,["del"]]);
    k.push({id:"knob",x:15.375,y:0,w:1,h:1,dev:1});
    alpha4(k,0,1.25,iso,1.75);
    ["home","pgup","pgdn","end"].forEach((id,j)=>R(k,1.25+j,15.375,[[id]]));
    R(k,5.25,0,BOT_65);R(k,4.375,14.125,[["up"]]);R(k,5.375,13.125,[["left"],["down"],["right"]]);
    return {keys:k,W:16.375,H:6.375}
  }
  if(shape?.layout&&size===shape.size){
    const y=1.25,split=shape.layout==="split80",extra=shape.layout==="knob82";
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8)]);
    const compact=["dial80","dial81"].includes(shape.layout);
    const short=shape.layout==="short80";
    if(short||shape.layout==="plain81")R(k,0,15.125,[[short?(model==="Evoworks Evo75"?"f13":"prtsc"):"del"]]);
    else if(compact){
      if(shape.layout!=="dial80")R(k,0,14,[["del"]]);
      k.push({id:"knob",x:15.125,y:0,w:1,h:1,dev:1})
    }else if(!split){
      if(extra)R(k,0,13.75,[["prtsc"]]);
      R(k,0,14.75,[["del"]]);
      k.push({id:"knob",x:15.8,y:0,w:1,h:1,dev:1})
    }
    alpha4(k,0,y,iso,1.75);
    const nav=short?["del","pgup","pgdn"]:split||shape.layout==="dial80"?["del","pgup","pgdn"]:["home","pgup","pgdn"];
    nav.forEach((id,i)=>R(k,y+i,15.125,[[id]]));
    R(k,y+4,0,short?twoMods:BOT_65);R(k,y+3.1,14.125,[["up"]]);R(k,y+4.1,13.125,[["left"],["down"],["right"]]);
    W=short||split||compact||shape.layout==="plain81"?16.125:16.8;H=6.35;
  }
  else if(size==="75"&&rainy75(board)){
    R(k,0,0,[["esc"],.5,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),1.125,["del"]]);
    const y=1.25;
    alpha4(k,0,y,iso,1.75);
    ["home","pgup","pgdn"].forEach((id,i)=>R(k,y+i,15.125,[[id]]));
    R(k,y+4,0,BOT_65);
    R(k,y+3.125,14.125,[["up"]]);
    R(k,y+4.125,13.125,[["left"],["down"],["right"]]);
    W=16.125;H=6.375;
  }
  else if(size==="60"||size==="60k"){alpha4(k,0,0,iso,2.75);escRow(k);R(k,4,0,BOT_FULL);W=15;H=5;
    if(size==="60k"){k.push({id:"knob",x:15.25,y:0,w:1,h:1,dev:1});W=16.25}}
  else if(size==="98s"||size==="98k"){ // estilo 98% compacto con pantalla y rueda (o solo rueda) arriba a la derecha
    R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8)]);
    const knobless=model==="MonsGeek M2 (QMK)";
    if(size==="98s"&&screenMode!=="top")k.push({id:"screen",x:14.5,y:0,w:3.1,h:1,dev:1});else R(k,0,knobless?16:15,[["prtsc"],["ins"],["home"]]);
    if(!knobless)k.push({id:"knob",x:18,y:0,w:1,h:1,dev:1});
    const y=1.25;alpha4(k,0,y,iso,1.75);
    R(k,y,15,[["del"],["numlk"],["kpslash"],["kpstar"]]);
    R(k,y+1,15,[["kp7"],["kp8"],["kp9"],["kpminus"]]);
    R(k,y+2,15,[["kp4"],["kp5"],["kp6"],["kpplus"]]);
    k.push({id:"up",x:14,y:y+3,w:1,h:1});R(k,y+3,15,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);
    R(k,y+4,0,[...BOT_65,["left"],["down"],["right"],["kp0"],["kpdot"]]);
    W=19;H=y+5;
  }
  else if(size==="65k"){
    alpha4(k,0,0,iso,1.75);escRow(k);k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1});
    const paired=model==="Yunzii AL66"||model==="Yunzii AL68";
    (["Keychron Q2","Keychron Q2 Pro (Barebone)"].includes(model)?["pgup","pgdn"]:["del","pgup","pgdn"]).forEach((id,i)=>k.push({id,x:15,y:i+1,w:1,h:1}));k.push({id:"up",x:14,y:3,w:1,h:1});
    R(k,4,0,[...(paired?[...twoMods,.5]:BOT_65),["left"],["down"],["right"]]);W=16;H=5;
  }
  else if(size==="65"||size==="75"||size==="75s"||size==="75k"){
    let y=0;
    if(size==="75"){
      if(board.caseModel==="NuPhy Halo75 V2")
        R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),.25,["ins"],["del"]]);
      else R(k,0,0,[["esc"],...FROW,["prtsc"],["ins"],["del"]]);
      y=isQL75(board)||model==="Keychron K2"||model==="Royal Kludge RK84"?1:1.25
    }
    if(size==="75k"){
      if(board.caseModel==="Razer BlackWidow V4 75%"){
        R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8)]);
        k.push({id:"knob",x:14,y:0,w:2,h:1,dev:1,margin:1},{id:"btn",x:14.16,y:.12,w:.78,h:.78,dev:1,round:1,icon:"dot",mat:"metal"},{id:"btn",x:15.06,y:.12,w:.78,h:.78,dev:1,round:1,icon:"mute",mat:"metal"})
      }else{
        R(k,0,0,[["esc"],...FROW,["prtsc"],["del"]]);
        k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1})
      }
      y=1.25
    }
    if(size==="75s"){const sc=screenMode; // dónde va la pantalla según el modelo
      if(sc==="end"&&model==="Ajazz AK820 Pro"){
        R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8),.25,["del"]]);
        k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1})
      }else if(sc==="under"||sc==="end"){R(k,0,0,[["esc"],...FROW,["prtsc"],["del"]]);k.push({id:"knob",x:15,y:0,w:1,h:1,dev:1})} // fila F completa: sin hueco junto a la rueda
      else if(sc==="frk"){R(k,0,0,[["esc"],...FROW]);k.push({id:"knob",x:13.2,y:0,w:1,h:1,dev:1},{id:"screen",x:14.3,y:0,w:1.7,h:1,dev:1})}
      else if(sc==="key"){
        R(k,0,0,[["esc"],...FROW,["del"]]);
        k.push({id:"screen",x:14,y:0,w:1,h:1,dev:1},{id:"knob",x:15,y:0,w:1,h:1,dev:1})}
      else{R(k,0,0,[["esc"],...FROW]);k.push({id:"screen",x:13.25,y:0,w:1.55,h:1,dev:1},{id:"knob",x:15,y:0,w:1,h:1,dev:1})}
      y=1.25}
    alpha4(k,0,y,iso,1.75);if(size==="65")escRow(k);
    (size==="75"||size==="75k"?["home","pgup","pgdn"]:size==="75s"&&screenMode==="under"?["screen","pgup","pgdn"]:size==="75s"&&(screenMode==="end"||screenMode==="key")?["home","pgup","pgdn"]:["del","pgup","pgdn"]).forEach((id,i)=>k.push(id==="screen"?{id,x:15,y:y+i,w:1,h:1,dev:1}:{id,x:15,y:y+i,w:1,h:1}));
    k.push({id:"up",x:14,y:y+3,w:1,h:1},size==="75s"&&screenMode==="end"?{id:"screen",x:15,y:y+3,w:1,h:1,dev:1}:{id:"end",x:15,y:y+3,w:1,h:1});
    const narrow=size==="65"&&(model==="Glorious GMMK 2 65%"||model==="Weikav Nut65"&&!board.customBase);
    R(k,y+4,0,[...(narrow?[...twoMods,.5]:BOT_65),["left"],["down"],["right"]]);
    W=16;H=y+5;
  }
  else if(size==="tkl"||size==="100"||size==="tklk"){
    const sm=size!=="100"?screenMode:"",scrT=sm==="fr",col=sm==="col"; // fr: pantalla arriba a la derecha (QK80, Apex Pro TKL, GMK87…); col: columna con OLED y rodillo (PRO X2 RAPID)
    const serike=size==="tklk"&&model==="Newskill Serike V2 TKL",serikeFull=size==="100"&&model==="Newskill Serike V2 Ivory";
    // Keychron places the knob in the F13 position, before Print Screen.
    const f13=(size==="tklk"&&model==="Keychron Q3 Pro (Barebone)")||(size==="100"&&model==="Keychron Q6 Max (Barebone, knob)");
    if(f13){
      R(k,0,0,[["esc"],.25,...FROW.slice(0,4),.25,...FROW.slice(4,8),.25,...FROW.slice(8)]);
      k.push({id:"knob",x:14,y:0,w:1,h:1,dev:1});R(k,0,15.25,[["prtsc"],["scrlk"],["pause"]])
    }
    // The photographed Serike TKL has an empty strip between F12 and its dial.
    else R(k,0,0,[["esc"],1,...FROW.slice(0,4),.5,...FROW.slice(4,8),.5,...FROW.slice(8),.25,...(scrT||serike?[]:[["prtsc"],["scrlk"],...(size==="tklk"||col?[]:[["pause"]])])]);
    if(scrT)k.push({id:"screen",x:15.25,y:0,w:size==="tklk"?1.85:3,h:1,dev:1});
    if(col)k.push({id:"screen",x:17.3,y:0,w:.9,h:1.5,dev:1},{id:"btn",x:17.45,y:1.6,w:.6,h:.42,dev:1},{id:"knob",x:17.25,y:2.12,w:1,h:.85,dev:1});
    else if(model==="SteelSeries Apex Pro TKL"&&scrT)k.push({id:"knob",x:17.25,y:0,w:1,h:.56,dev:1},{id:"btn",x:17.38,y:.56,w:.74,h:.4,dev:1,icon:"play"});
    else if(size==="tklk"&&!f13)k.push({id:"knob",x:17.25,y:0,w:1,h:1,dev:1});
    const compactRow=(size==="tkl"&&["Keychron K8","Redragon K552 Kumara","Newskill Gungnyr TKL Pro"].includes(model))||
      (size==="100"&&model==="Redragon K556 Devarajas");
    const mk80=size==="tkl"&&["Mars Gaming MK80","Mars Gaming MK80 Blanco"].includes(model);
    const k100=size==="100"&&model==="Corsair K100 RGB"&&!board.customBase;
    const y=mk80?1:compactRow||serike||k100?1.125:1.5;
    alpha4(k,0,y,iso,2.75);
    R(k,y+4,0,serike||serikeFull?BOT_FULL.map(key=>key[0]==="rwin"?["fn",key[1]]:key):BOT_FULL);
    if(col){R(k,y,15.25,[["ins"],["home"]]);R(k,y+1,15.25,[["del"],["end"]])}
    else{R(k,y,15.25,[["ins"],["home"],["pgup"]]);R(k,y+1,15.25,[["del"],["end"],["pgdn"]])}
    if(sm==="arrows")k.push({id:"screen",x:15.45,y:y+2.18,w:2.6,h:.64,dev:1}); // pantallita empotrada sobre las flechas (IQUNIX EZ80)
    k.push({id:"up",x:16.25,y:y+3,w:1,h:1});R(k,y+4,15.25,[["left"],["down"],["right"]]);
    W=18.25;H=y+5;
    if(mk80||serike){
      const offset=mk80?.22:.1;
      for(const key of k)if(key.x>=15.25)key.x-=offset;
      W-=offset
    }
    if((model==="Logitech G PRO X TKL"||model==="Redragon K552 Kumara")&&size==="tkl"){
      // Tighter gap between the typing and navigation blocks.
      for(const key of k)if(key.x>=15.25)key.x-=.1;
      W-=.1
    }
    if(size==="100"){const x=model==="Redragon K556 Devarajas"?18.4:18.5;
      R(k,y,x,[["numlk"],["kpslash"],["kpstar"],["kpminus"]]);
      R(k,y+1,x,[["kp7"],["kp8"],["kp9"],["kpplus",1,2]]);
      R(k,y+2,x,[["kp4"],["kp5"],["kp6"]]);
      R(k,y+3,x,[["kp1"],["kp2"],["kp3"],["kpenter",1,2]]);
      R(k,y+4,x,[["kp0",2],["kpdot"]]);W=x+4;
      // 108 keys: four extra keys above the numpad, left blank because their labels vary.
      if(["Keychron Q6 Max (Barebone, knob)","MonsGeek M5W","8BitDo Retro 108"].includes(model))
        R(k,0,x,[["extra1"],["extra2"],["extra3"],["extra4"]])}
    if(k100){
      // Six G-keys align with the physical rows in Corsair's ANSI manual.
      const rail=1.35;
      for(const key of k)key.x+=rail;
      [0,y,y+1,y+2,y+3,y+4].forEach((row,i)=>R(k,row,0,[["macro"+(i+1)]]));
      W+=rail;
    }
  }
  else if(size==="40"&&model.startsWith("KPrepublic BM40")){ // rejilla de 12 × 4 con espacio de 2u
    R(k,0,0,[["tab"],...[..."qwertyuiop"].map(c=>[c]),["bksp"]]);
    R(k,1,0,[["esc"],...[..."asdfghjkl"].map(c=>[c]),["semicolon"],["quote"]]);
    R(k,2,0,[["lshift"],...ZR,["enter"]]);
    R(k,3,0,[["lctrl"],["lwin"],["lalt"],["menu"],["fn"],["space",2],["ralt"],["left"],["down"],["up"],["right"]]);
    W=12;H=4;
  }
  else if(size==="40"){
    R(k,0,0,[["esc"],...[..."qwertyuiop"].map(c=>[c]),["bksp",1.75]]);
    R(k,1,0,[["tab",1.25],...[..."asdfghjkl"].map(c=>[c]),["semicolon"],["enter",1.5]]);
    if(!iso)R(k,2,0,[["lshift",1.75],...ZR,["rshift",1]]);
    else R(k,2,0,[["lshift",1.25],["nonus_bslash"],...ZR.slice(0,9),["rshift",1.5]]);
    R(k,3,0,[["lctrl",1.25],["lwin",1.25],["lalt",1.25],["space",6.25],["ralt",1.25],["fn",1.5]]);
    W=12.75;H=4;
  }
  return{keys:k,W,H};
}

/* ============ teclados de marca (configuración de serie aproximada) ============ */
const TH=(a,al,m,ml,ac,acl)=>({alpha:a,alphaLeg:al,mod:m,modLeg:ml,accent:ac,accentLeg:acl});
const TH_BLACK=TH("#1d1e21","#ededed","#1d1e21","#ededed","#1d1e21","#ededed"),TH_WHITE=TH("#f1f1f1","#2a2a2a","#f1f1f1","#2a2a2a","#f1f1f1","#2a2a2a");
const SWX=(brand,name,type="L")=>({brand,name,type,force:null,travel:4,pre:null,stem:type==="T"?"#795548":type==="C"?"#1e88e5":"#e53935",housing:"c",bottom:null,v:0,note:""});
const PLAT={mx:"Hot-swap MX (mecánico)",he:"Magnético (Hall effect)",optical:"Óptico propietario",ec:"Capacitivo (EC/Topre)"};
const isOptical=s=>s.type==="AO"||/óptic|optical|\bOPX\b/i.test(s.name||"");
function swCompat(s,plat){plat=plat||st.plat||"mx";
  if(plat==="he")return s.type==="HE";if(plat==="optical")return isOptical(s);if(plat==="ec")return s.type==="EC";
  return["L","T","C","SL","ST"].includes(s.type)&&!isOptical(s)}
function platOfSw(s){return s.type==="HE"?"he":isOptical(s)?"optical":s.type==="EC"?"ec":"mx"}
function ensureCompat(silent){ // si el switch actual no vale para este teclado, pone uno que sí
  if(swCompat(st.sw))return;const pick=BASE_SW.find(x=>x.v&&swCompat(x))||BASE_SW.find(x=>swCompat(x));
  if(pick){const old=`${st.sw.brand} ${st.sw.name}`;st.sw=Object.assign({},pick);if(!silent)toast(`${old} no es compatible con este teclado: cambiado a ${pick.brand} ${pick.name}`)}}
const STOCK_SW=[["Razer","Green","C",50,4,1.9,"#43a047","k",null,1],["Razer","Orange","T",50,3.5,2,"#fb8c00","c",null,1,"Gen-3; reinicio a 1,8 mm"],["Razer","Yellow","L",45,3.5,1.2,"#fdd835","k",null,1],["Logitech","GX Blue","C",50,3.7,2,"#1e88e5","k",null,1],["Logitech","GX Brown","T",50,4,1.9,"#795548","k",null,1],["Logitech","GX Red","L",50,4,1.9,"#e53935","k",null,1],["SteelSeries","OmniPoint 2.0","HE",45,4,null,"#e0e0e0","k",null,0,"actuación ajustable 0,1–4,0 mm (antes 0,2–3,8)"],["Razer","Linear Optical (Red)","L",45,3.5,1.2,"#e53935","k",null,1,"1ª gen: 40 gf y 1,0 mm"],["Razer","Clicky Optical (Purple)","C",45,3.5,1.5,"#8e24aa","k",null,1],["Corsair","MLX Red","L",45,4,1.9,"#e53935","c",null,1],["Newskill","NewSwitch Red","L",null,4,null,"#e53935","c",null,1],["Newskill","NewSwitch Purple","T",null,4,null,"#8e24aa","c",null,1],["Newskill","NewSwitch Green","C",null,4,null,"#43a047","c",null,1],["Corsair","MGX (magnético)","HE",null,4,null,"#e0e0e0","k",55,1,"fuerza 30–55 gf según punto de actuación (0,1–4,0 mm)"],["Ajazz","Magnético AK680 MAX","HE",null,3.5,null,"#e8e8e8","c",40,1,"40 gf es la fuerza a recorrido completo"],["Razer","Analog Optical","AO",null,3.5,null,"#7b1fa2","k",null,1,"54 gf en el punto mínimo (1,5 mm); actuación 1,5–3,6 mm"],["Trust","GXT-RED","L",null,4,null,"#e53935","k",null,0,"Trust no publica fuerza ni recorrido"]].map(r=>toSw(r)); // switches propietarios: solo vienen montados en su teclado
const swOf=(b,n)=>{const st0=STOCK_SW.find(x=>x.brand===b&&x.name===n);if(st0)return Object.assign({},st0,{stock:1});const f=BASE_SW.find(x=>x.brand===b&&x.name===n);return f?Object.assign({},f):SWX(b,n)};
const TH_GAME=TH("#1d1e21","#e4e4e4","#1d1e21","#e4e4e4","#1d1e21","#e4e4e4"),TH_GAME_W=TH("#eeeeec","#9da1a8","#eeeeec","#9da1a8","#eeeeec","#9da1a8");
const GAME={legStyle:"shine",legendPos:"top",profile:"oem",rgb:true}; // keycaps gaming típicas: leyenda arriba y translúcida
const PRESETS=[
  ["Yunzii","AL80",{look:{"scr":"under","b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},lookInfo:"Carcasa de aluminio con tornillos Allen; pantalla LCD vertical en la columna derecha, entre Av Pág y la flecha, que muestra conexión/batería/hora; rueda en la esquina; LED de estado grande junto a la flecha izquierda; peso trasero con acabado",price:115,priceX:0,size:"75s",material:"alu",caseColor:"#c9cbce",sw:SWX("Yunzii","Cocoa Cream V2"),theme:TH("#f1f1f1","#2b2b2b","#b9bcc0","#2b2b2b","#b9bcc0","#2b2b2b"),themeName:"Silver de serie",capMat:"PBT",rgb:true,info:"Pantalla LCD y rueda metálica arriba a la derecha."}],
  ["Yunzii","B75 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"itw"},lookInfo:"USB-C, selector de 3 posiciones (BT/cable/2.4G) y hueco para el receptor en el canto trasero; rueda multifunción pulsable arriba a la derecha; carcasa de plástico, colores gris, negro-verde o rosa-morado; 45 mm de alto a",price:55,priceX:0,size:"75k",material:"abs",caseColor:"#c4c5c3",sw:SWX("Yunzii","Milk"),theme:TH("#e3e3e0","#2b2b2b","#9a9c9f","#1d1e21","#9a9c9f","#1d1e21"),themeName:"Gris de serie",capMat:"PBT",rgb:true,info:"Trae keycaps marrones de recambio para Esc, Enter, flechas y espacio (no montadas)."}],
  ["Glorious","GMMK Pro",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":6,"k":"abituw"},lookInfo:"Carcasa CNC de aluminio (negro o White Ice) sin patas; rueda de aluminio arriba a la derecha (plata o dorada); tiras RGB laterales a ambos lados (side glow); 32 mm de grosor",price:120,priceX:0,stab:"screw",size:"75k",material:"alu",caseColor:"#2b2c2f",sw:swOf("Glorious","Fox"),theme:TH("#f1f1f1","#1d1e21","#f1f1f1","#1d1e21","#f1f1f1","#1d1e21"),themeName:"Black Slate prebuilt (keycaps blancas)",capMat:"PBT",rgb:true,sideLight:true,info:"Tiras RGB en los laterales y rueda."}],
  ["Glorious","GMMK 2 65%",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},lookInfo:"Puerto USB-C empotrado en la carcasa; pequeños elementos de luz integrados en los laterales izquierdo y derecho; marco superior de aluminio y base de polímero; patas traseras plegables; 900 g",price:75,priceX:0,size:"65",material:"alu",caseColor:"#1f2023",sw:swOf("Glorious","Fox"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",sideLight:true,info:"Marco de aluminio, luces laterales difusas."})],
  ["Akko","5075B Plus",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},lookInfo:"Rueda arriba a la derecha (pulsar alterna volumen/luz); carcasa ABS, gasket mount, RGB south-facing; 335x146x42 mm; luz verde de carga en el teclado",price:100,priceX:1,size:"75k",material:"abs",caseColor:"#1f2023",sw:swOf("Akko","V3 Cream Yellow Pro"),theme:TH("#2a2b2e","#c9cbce","#8a8d91","#1d1e21","#8a8d91","#1d1e21"),themeName:"Black & Silver de serie",profile:"asa",legendPos:"center",capMat:"PBT",rgb:true}],
  ["Akko","3068B Plus",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"beiw"},lookInfo:"Único USB-C en el canto trasero; esquinas redondeadas sin bisel superior; teclado bastante alto; patas con dos inclinaciones; teclas bicolor o tricolor según edición; chasis blanco, negro o rosa",price:85,priceX:1,size:"65",material:"abs",caseColor:"#1f2023",sw:swOf("Akko","V3 Cream Yellow Pro"),theme:TH("#1d1e21","#d4a838","#4a4c50","#d4a838","#d9a521","#1d1e21"),themeName:"Black & Gold de serie",profile:"cherry",vars:[{n:"ISO · Cherry",c:"#d4a838",std:"iso"},{n:"ANSI · ASA",c:"#d4a838",std:"ansi",profile:"asa",legendPos:"center"}],capMat:"PBT",accEsc:true,accEnter:true,rgb:true}],
  ["Corsair","K70 RGB PRO",Object.assign({},GAME,{ks:"gaming",look:{"b":"tc","bs":"light","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":0,"k":"biw"},lookInfo:"Marco de aluminio con teclas flotantes; teclas multimedia y rueda de volumen de aluminio arriba a la derecha; cable USB-C extraíble; reposamuñecas magnético de tacto suave; interruptor de modo torneo",price:140,priceX:0,size:"100",material:"alu",caseColor:"#1f2023",sw:swOf("Cherry","MX Red"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,media:true,wrist:true,info:"Placa de aluminio cepillado, rueda de volumen metálica."})],
  ["Corsair","K65 RGB MINI",Object.assign({},GAME,{ks:"gaming",look:{"b":"back","bs":"printed","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":"betuw"},lookInfo:"Logo de las velas de Corsair en negro brillo en el canto trasero, a la izquierda; 'K65' impreso en los laterales; marcos finos de plástico con cantos algo afilados; inclinación fija bastante pronunciada sin patas; versio",price:55,priceX:1,size:"60",material:"abs",caseColor:"#1f2023",sw:swOf("Cherry","MX Speed Silver"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,info:"Placa blanca que refleja el RGB; en España se vende mucho con MX Red."})],
  ["Corsair","K65 PLUS",{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"round","f":0,"a":10,"k":"aetw"},lookInfo:"En el canto trasero: USB-C, hueco para el dongle, selector Win/Mac y selector off/USB/2.4G/BT; rueda metálica moleteada sin luz junto a Supr; LED de batería en el borde izquierdo junto al botón de retroiluminación; tapa ",price:145,priceX:0,size:"75k",material:"abs",caseColor:"#3a3f4b",sw:swOf("Corsair","MLX Red"),theme:TH("#8a8f99","#f1f1f1","#262b3a","#f1f1f1","#c0c3c8","#2a2d33"),themeName:"Midnight Grey de serie",capMat:"PBT",accEsc:true,spaceColor:"accent",rgb:true,info:"Esc plateada con logo y barra espaciadora decorada."}],
  ["Razer","BlackWidow V4 75%",Object.assign({},GAME,{ks:"razer",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},lookInfo:"Rueda de volumen y botones multifunción y mute arriba a la derecha; iluminación RGB inferior (underglow); reposamuñecas magnético de polipiel; USB-C",price:157,priceX:1,size:"75k",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Orange"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",sideLight:true,wrist:true,info:"Rueda y botones multimedia arriba a la derecha, luz inferior en los laterales."})],
  ["Razer","BlackWidow V3",Object.assign({},GAME,{ks:"razer",look:{"b":"front","bs":"lightg","bt":"RAZER","u":"center","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":6,"k":"abitw"},lookInfo:"Tapa de aluminio negro mate y resto de plástico; logo Razer centrado en el frontal (retroiluminado); rueda multifunción y tecla multimedia arriba a la derecha; cable USB-A fijo con canales de salida inferiores; reposamuñ",price:105,priceX:0,size:"100",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Green"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,media:true,wrist:true})],
  ["Razer","Huntsman Mini",Object.assign({},GAME,{ks:"razer",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"itw"},lookInfo:"60% con cable USB-C extraíble; acabados negro o blanco",price:94,priceX:1,size:"60",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Linear Optical (Red)"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,info:"Funciones de la capa Fn impresas en el frontal de las teclas."})],
  ["Logitech","G PRO X TKL",Object.assign({},GAME,{ks:"logi",look:{"b":"tl","bs":"printed","bt":"G","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"sharp","f":0,"a":0,"k":"betuw"},lookInfo:"Logo G sin luz arriba a la izquierda (plata en blanco/rosa, blanco en negro); bisel superior con teclas multimedia, mute y rueda de volumen con goma arriba a la derecha; interruptor de encendido detrás junto a la rueda; ",price:178,priceX:1,size:"tkl",material:"abs",caseColor:"#1f2023",sw:swOf("Logitech","GX Brown"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",media:true})],
  ["Logitech","G512",Object.assign({},GAME,{ks:"logi",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":0,"k":"itw"},lookInfo:"Tapa de aleación de aluminio cepillado; logo G de metal pulido sin luz; cable fijo con passthrough USB; canales para cables en la base",price:90,priceX:1,size:"100",material:"alu",caseColor:"#2b2d30",sw:swOf("Logitech","GX Brown"),theme:TH_GAME,themeName:"Carbon de serie",capMat:"ABS",floating:true})],
  ["Mars Gaming","MK80",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":"tw"},lookInfo:"TKL de ABS negro, cable fijo de goma de 1,5 m; RGB arcoíris (FRGB); 348x119x35 mm",price:25,priceX:1,size:"tkl",material:"abs",caseColor:"#1d1e21",sw:SWX("Mars Gaming","Switch rojo de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,info:"Luz arcoíris de colores fijos (FRGB), no RGB por tecla."})],
  ["Mars Gaming","MK80 Blanco",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":"tw"},lookInfo:"Versión blanca del MK80: TKL de ABS blanco, cable fijo; 348x119x35 mm",price:30,priceX:0,size:"tkl",material:"abs",caseColor:"#f1f1f1",sw:SWX("Mars Gaming","Switch rojo de serie"),theme:TH_GAME_W,themeName:"Blanco de serie",capMat:"ABS",floating:true,info:"Luz arcoíris de colores fijos (FRGB), no RGB por tecla."})],
  ["Newskill","Serike V2 TKL",Object.assign({},GAME,{std:"iso",lang:"es",ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"etuw"},lookInfo:"Placa superior de aluminio con cantos redondeados (el modelo completo los tiene biselados); rueda de volumen arriba a la derecha; USB-C extraíble en la esquina trasera izquierda; patas que abren hacia los lados con una i",price:87,priceX:1,size:"tklk",material:"alu",caseColor:"#1d1e21",sw:swOf("Newskill","NewSwitch Red"),theme:TH_GAME,themeName:"Negro de serie",vars:[{n:"Negro",c:"#1d1e21"},{n:"Blanco",c:"#ececea",caseColor:"#ececea",theme:TH_GAME_W,themeName:"Blanco de serie"}],capMat:"ABS",profile:"cherry",info:"Trae 8 keycaps azules de recambio y switches Violet y Green de prueba."})],
  ["Newskill","Serike V2 Ivory",Object.assign({},GAME,{std:"iso",lang:"es",ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"etuw"},lookInfo:"Serike V2 Ivory de tamaño completo en blanco y plata, con teclado numérico.",price:81,priceX:1,size:"100",material:"alu",caseColor:"#ececea",sw:swOf("Newskill","NewSwitch Red"),theme:TH_GAME_W,themeName:"Ivory de serie",capMat:"ABS",profile:"cherry",wrist:true})],
  ["Redragon","K552 Kumara",Object.assign({},GAME,{ks:"gaming",look:{"b":"arrows","bs":"printed","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"arrows","e":"auto","f":30,"a":0,"k":"bfituw"},lookInfo:"Caja sobresaliente encima de las flechas con la marca Redragon y los LEDs de Bloq Mayús/Bloq Despl; cable fijo saliendo por el centro de atrás; base metálica cubierta de ABS negro; alto 30 mm delante y 35 mm detrás (con ",price:40,priceX:0,size:"tkl",material:"alu",caseColor:"#1d1e21",sw:swOf("Outemu","Red"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",legendPos:"corner",floating:true,info:"También existe con luz roja o rainbow y switch Outemu Blue."})],
  ["Redragon","K617 Fizz",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":3,"k":"atw"},lookInfo:"60% con cable USB-C extraíble; edición blanco/gris en dos tonos; patas para 3°/8°",price:35,priceX:0,size:"60",material:"abs",caseColor:"#9a9ca0",sw:swOf("Outemu","Red"),theme:TH("#f1f1f1","#3a3b3f","#9a9ca0","#f1f1f1","#9a9ca0","#f1f1f1"),themeName:"Blanco y gris de serie",capMat:"ABS",legendPos:"corner"})],
  ["Redragon","K556 Devarajas",Object.assign({},GAME,{ks:"gaming",look:{"b":"arrows","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":"betw"},lookInfo:"Placas superior y laterales metálicas con cantos biselados pulidos y base de plástico; placa metálica con el logo Redragon encima de las flechas",price:60,priceX:0,size:"100",material:"alu",caseColor:"#2a2b2e",sw:swOf("Outemu","Brown"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",legendPos:"corner",floating:true})],
  ["Keychron","Q1 Pro",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":22.6,"a":5.2,"k":"aftuw"},lookInfo:"Carcasa CNC de aluminio pulido, anodizado y arenado; rueda de aluminio arriba a la derecha; selector de modo y selector Mac/Win junto al USB-C; 35,8 mm detrás (sin teclas); 1736 g",price:207,priceX:1,stab:"screw",size:"75k",material:"alu",caseColor:"#1f2023",sw:swOf("Keychron","K Pro Red"),theme:TH("#4b514f","#e8e8e8","#1d1e21","#e8e8e8","#7f9db5","#f1f1f1"),themeName:"Carbon Black de serie",profile:"ksa",capMat:"PBT",accEsc:true,accEnter:true,rgb:true}],
  ["Ajazz","AK820 Pro",{look:{"scr":"end","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"iw"},lookInfo:"Pantalla TFT pequeña (fecha, hora, batería, SO, conexión) y rueda metálica de volumen; carcasa de ABS; selectores Win/Mac y BT/2.4G en la base",price:60,priceX:0,size:"75s",material:"abs",caseColor:"#1f2023",sw:SWX("Ajazz","Gift (lineal)"),theme:TH("#d6d7d9","#1d1e21","#7d8086","#1d1e21","#e8b923","#1d1e21"),themeName:"Negro y gris de serie",vars:[
      {n:"Black / Grey",c:"#1f2023"},
      {n:"Purple / Blue",c:"#ecebf1",caseColor:"#ecebf1",theme:TH("#ececf2","#43434c","#b2aad6","#47425a","#caddf1","#3b4d60"),spaceColor:"accent",accArrows:true,
       keyOv:Object.fromEntries(["f5","f6","f7","f8"].map(id=>[id,{cap:"#a89dce",leg:"#423e50"}]))}
    ],profile:"oem",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,info:"Pantalla TFT de 0,85\" y rueda metálica."}],
  ["Keychron","K2",{look:{"b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":2,"ind":"none","e":"sharp","f":0,"a":0,"k":"btuw"},lookInfo:"USB-C y dos selectores (cable/off/BT y Win/Mac) en el lateral izquierdo; carcasa de plástico muy alta; marco lateral de aluminio opcional; patas de unos 9°",price:90,priceX:0,size:"75",material:"abs",caseColor:"#2b2b2d",sw:swOf("Keychron","K Pro Brown"),theme:TH("#3b3d40","#e6e6e6","#6b6e72","#e6e6e6","#e8642c","#f1f1f1"),themeName:"De serie (Esc y tecla de luz naranjas)",profile:"oem",capMat:"ABS",legStyle:"shine",accEsc:true,rgb:true,keyOv:{del:{cap:"#e8642c",leg:"#f1f1f1",txt:"💡"}}}],
  ["Keychron","K8",{look:{"b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":2,"ind":"none","e":"sharp","f":35,"a":0,"k":"bftuw"},lookInfo:"TKL inalámbrico; 35 mm delante y 42 mm detrás con teclas; marco de plástico o aluminio",price:95,priceX:0,size:"tkl",material:"abs",caseColor:"#2b2b2d",sw:swOf("Keychron","K Pro Red"),theme:TH("#3b3d40","#e6e6e6","#6b6e72","#e6e6e6","#e8642c","#f1f1f1"),themeName:"De serie (Esc y tecla de luz naranjas)",profile:"oem",capMat:"ABS",legStyle:"shine",accEsc:true,rgb:true,keyOv:{pause:{cap:"#e8642c",leg:"#f1f1f1",txt:"💡"}}}],
  ["Keychron","K6",{look:{"b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":30,"a":0,"k":"bftuw"},lookInfo:"65% inalámbrico con marco inferior inclinado; 30 mm delante y 37 mm detrás con teclas",price:85,priceX:0,size:"65",material:"abs",caseColor:"#2b2b2d",sw:swOf("Keychron","K Pro Red"),theme:TH("#3b3d40","#e6e6e6","#6b6e72","#e6e6e6","#e8642c","#f1f1f1"),themeName:"De serie (Esc y tecla de luz naranjas)",profile:"oem",capMat:"ABS",legStyle:"shine",accEsc:true,rgb:true,keyOv:{del:{cap:"#e8642c",leg:"#f1f1f1",txt:"💡"}}}],
  ["Keychron","V1 (con rueda)",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":17.9,"a":3.5,"k":"abftuw"},lookInfo:"Carcasa de ABS, versión Frosted Black translúcida o Carbon Black opaca; rueda de aluminio arriba a la derecha; selector Mac/Win; 25,8 mm detrás (sin teclas); patas para 7,08° y 9,52°",price:100,priceX:0,stab:"screw",size:"75k",material:"abs",caseColor:"#1e1f22",sw:swOf("Keychron","K Pro Red"),theme:TH("#8c8f93","#f1f1f1","#1d1e21","#e8e8e8","#e5602a","#f1f1f1"),themeName:"Carbon Black de serie",profile:"osa",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,info:"Existe también en Frosted Black (carcasa translúcida ahumada)."}],
  ["Keychron","Q2",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":20,"a":6.5,"k":"abftuw"},lookInfo:"65% de aluminio CNC con rueda arriba a la derecha; selector Mac/Win; 33,8 mm detrás (sin teclas)",price:180,priceX:0,stab:"screw",size:"65k",material:"alu",caseColor:"#1f2023",sw:swOf("Keychron","K Pro Red"),theme:TH("#5d6064","#f1f1f1","#2a2b2e","#e8e8e8","#e5602a","#f1f1f1"),themeName:"Carbon Black (gris y negro)",profile:"osa",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,info:"Reparto exacto de colores sin confirmar."}],
  ["Ducky","One 3 Mini",{look:{"b":"space","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"biw"},lookInfo:"60% de plástico; logo Ducky en el frontal de la barra espaciadora; interruptores DIP para configurar; patas de varias alturas",price:125,priceX:0,size:"60",material:"abs",caseColor:"#1d1d1f",sw:swOf("Cherry","MX2A Red"),theme:TH_GAME,themeName:"Classic Black de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true,info:"Logo de Ducky en el frontal de la barra; suele traer keycaps de colores sueltas."}],
  ["Ducky","One 3 SF",{look:{"b":"space","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"biuw"},lookInfo:"USB-C enrasado en la esquina trasera izquierda; logo Ducky en el frontal de la barra y 'Ducky One 3 SF' en el canto trasero; 4 interruptores DIP a la derecha; parte superior iridiscente con aspecto metálico; laterales de",price:139,priceX:1,size:"65",material:"abs",caseColor:"#1d1d1f",sw:swOf("Cherry","MX2A Brown"),theme:TH_GAME,themeName:"Classic Black de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true}],
  ["Ducky","One 3 TKL",{look:{"b":"arrows","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"arrows","e":"auto","f":0,"a":0,"k":"biw"},lookInfo:"LEDs Num/Caps/Scroll entre los dos bloques de teclas con el logo 'Ducky One3' al lado; Esc con logo Ducky en relieve; teclas PBT de la edición Classic Pure White, no Aura; carcasa más baja que en modelos anteriores; dos juegos de pa",price:150,priceX:0,size:"tkl",material:"abs",caseColor:"#ececec",sw:swOf("Cherry","MX2A Red"),theme:TH_GAME_W,themeName:"Classic Pure White",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true}],
  ["Ducky","One 3",{look:{"b":"space","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"bu"},lookInfo:"Datos de la One 3 SF (mismo diseño de chasis): carcasa de plástico de 4 piezas con acabado superior iridiscente y biseles pequeños; logo Ducky + 'One 3' en el borde trasero; 4 DIP switches en la base; dos pares de patas ",price:155,priceX:0,size:"100",material:"abs",caseColor:"#1d1d1f",sw:swOf("Cherry","MX2A Blue"),theme:TH_GAME,themeName:"Classic Black de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",rgb:true}],
  ["HyperX","Alloy Origins 60",Object.assign({},GAME,{ks:"gaming",look:{"b":"space","bs":"printed","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"b"},lookInfo:"Carcasa de aluminio negro mate; barra espaciadora ABS con aspecto 'mármol' de serie (se incluye otra con logo HyperX) y ESC alternativa con logo; patas plegables con 3 ángulos; ~296x105x37 mm.",price:90,priceX:1,size:"60",material:"alu",caseColor:"#1f2023",sw:SWX("HyperX","Red de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,info:"Funciones secundarias impresas en el frontal; trae barra espaciadora extra."})],
  ["HyperX","Alloy Origins Core",Object.assign({},GAME,{ks:"gaming",look:{"b":"arrows","bs":"black","bt":"","u":"right","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":3,"k":"abeu"},lookInfo:"Logo HyperX completo en negro brillante encima de las flechas y 'HX' en la barra espaciadora; placa superior y base negro mate; patas con 3 ángulos (3°, 7°, 11°).",price:80,priceX:0,size:"tkl",material:"alu",caseColor:"#1f2023",sw:SWX("HyperX","Red de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true})],
  ["SteelSeries","Apex Pro TKL",Object.assign({},GAME,{ks:"gaming",look:{"scr":"fr","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"bu"},lookInfo:"Casi sin marca en la carcasa: el logo sale en la pantalla OLED arriba a la derecha, con una rueda metálica pequeña de volumen y un botón play/pausa al lado; placa superior de aluminio anodizado negro rodeada de un aro de",price:235,priceX:1,size:"tklk",material:"alu",caseColor:"#26272a",sw:swOf("SteelSeries","OmniPoint 2.0"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,wrist:true,info:"Pantalla OLED y rueda arriba a la derecha."})],
  ["Wooting","60HE",Object.assign({},GAME,{ks:"gaming",look:{"b":"front","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":18,"a":0,"k":"bf"},lookInfo:"Logo W de Wooting estampado en el borde inferior frontal; carcasa de plástico negro texturizado con biseles finos y voladizo en laterales/trasera; borde trasero con ranuras; cinta amarilla a la izquierda; 4 pies amarillo",price:180,priceX:1,size:"60",material:"abs",caseColor:"#1b1b1d",sw:swOf("Wooting","Lekker L60"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",info:"Correa amarilla en el lateral izquierdo."})],
  ["Wooting","80HE",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Barra de 10 LEDs indicadores como elemento estrella; carcasa de plástico PCR (Black, Ghost y Frost translúcidas) o de aleación de zinc (Black, White, Raw plata); laterales con curvas, salientes y ángulos; placa blanca; r",price:190,priceX:1,size:"75",material:"abs",caseColor:"#1c1c1f",sw:swOf("Wooting","Lekker L60"),theme:TH_GAME,themeName:"PCR Black de serie",capMat:"PBT",info:"Placa blanca bajo las teclas y barra de luz."})],
  ["ASUS ROG","Azoth",Object.assign({},GAME,{ks:"gaming",look:{"scr":"frk","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Bicolor gris y negro, tapa superior metálica y base de plástico con nervaduras; pantalla OLED multifunción y pequeño control de 3 vías en la esquina superior derecha; USB-C, selector BT/2.4 GHz y hueco del receptor en el",price:230,priceX:1,size:"75s",material:"alu",caseColor:"#2a2b2e",sw:SWX("ASUS ROG","NX Red de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",profile:"cherry",screen:"name",info:"OLED monocromo de 2\" y mando de tres posiciones."})],
  ["Epomaker","TH80 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":"ei"},lookInfo:"Knob metálico rojo perlado; carcasa curvada y fina, estética limpia sin logos llamativos; interruptor de encendido y hueco del dongle en la base; patas de dos alturas; keycaps MDA de 3 colores; 328x142x40 mm.",price:85,priceX:0,size:"75k",material:"abs",caseColor:"#e9e6df",sw:SWX("Epomaker","Budgerigar","T"),theme:TH("#ece8df","#2b2b2b","#9fa1a3","#2b2b2b","#e9b949","#2b2b2b"),themeName:"Theory de serie",profile:"mda",capMat:"PBT",accEsc:true,accEnter:true,spaceColor:"accent",rgb:true,info:"Rueda metálica roja nacarada."}],
  ["Epomaker","RT100",{look:{"scr":"top","b":"none","bs":"silver","bt":"","u":"sl","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"tu"},lookInfo:"Pantalla extraíble tipo 'mini TV' que se conecta a un USB-C en el lado izquierdo (ese hueco también guarda el dongle); knob de volumen de plástico con icono multicolor; selector de sistema arriba a la derecha; estilo ret",price:105,priceX:0,size:"98s",material:"abs",caseColor:"#d9d4c7",sw:SWX("Epomaker","Wisteria Linear"),theme:TH("#ebe6d8","#3a3a3a","#9c9890","#2b2b2b","#9c9890","#2b2b2b"),themeName:"Retro White de serie",profile:"mda",capMat:"PBT",rgb:true,info:"Mini pantalla tipo tele desmontable."}],
  ["AULA","F75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":5,"k":""},lookInfo:"Colores Glacier Blue, Cedar Green, Thunder Black y Sea Salt Blue; knob/dial con modos Gaming/Office; patas traseras de 2 alturas; 322.7x143.2x43.1 mm.",price:65,priceX:0,size:"75k",material:"abs",caseColor:"#f0f0ee",sw:SWX("AULA","Reaper de serie"),theme:TH("#f1f1f1","#1d1e21","#8fb6d9","#1d1e21","#1d1e21","#f1f1f1"),themeName:"Glacier Blue de serie",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,rgb:true}],
  ["MonsGeek","FUN60 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":""},lookInfo:"60% magnético (Hall effect) de MonsGeek/Akko: carcasa de ABS con placa de aluminio, tray mount, rapid trigger de 0,01 mm y 8K por cable; compatible con switches magnéticos Akko Glare/Windy, Gateron Jade y TTC.",price:47.59,priceX:0,size:"60",material:"abs",caseColor:"#1c1d20",
    sw:Object.assign(SWX("Akko","Glare (magnético) de serie","HE"),{force:40,travel:3.4,stem:"#f4f4f4",note:"Actuación 40±5 gf a 2,0 mm; 48 gf al fondo; carcasa PC/POM/PC."}),theme:TH("#232427","#e9e9ea","#232427","#e9e9ea","#232427","#e9e9ea"),themeName:"Negro side-printed de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,stab:"plate",
    info:"Keycaps PBT doble inyección con la leyenda en el frontal y retroiluminada. Desde 47,59 € (la versión ISO, 71,39 €).",
    vars:[{n:"Negro",c:"#1c1d20"},{n:"Blanco",c:"#ecebe8",caseColor:"#ecebe8",theme:TH("#f1f1ef","#3a3b3f","#f1f1ef","#3a3b3f","#f1f1ef","#3a3b3f"),themeName:"Blanco side-printed de serie"}]}],
  ["MonsGeek","FUN60 Ultra",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":""},lookInfo:"Versión de aluminio CNC anodizado negro del FUN60: TMR o HE, 8K también inalámbrico; la TMR admite además switches mecánicos de 5 pines.",price:76.15,priceX:0,size:"60",material:"alu",caseColor:"#232427",
    sw:Object.assign(SWX("Akko","Glare (magnético) de serie","HE"),{force:40,travel:3.4,stem:"#f4f4f4",note:"Actuación 40±5 gf a 2,0 mm."}),theme:TH("#232427","#e9e9ea","#232427","#e9e9ea","#232427","#e9e9ea"),themeName:"Negro side-printed de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,stab:"plate",info:"Precio en oferta 76,15 € (normal 95,19 €)."}],
  ["Gamakay","TK75 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa CNC de aluminio con 5 capas de espuma, gasket mount, rueda metálica arriba a la derecha; hot-swap de 3 y 5 pines; 4.000 mAh.",price:99,priceX:0,size:"75k",material:"alu",caseColor:"#ecebe8",
    sw:Object.assign(SWX("KTT","Hyacinth (prelubricado) de serie","L"),{stem:"#b39ddb"}),theme:TH("#f3f3f1","#4a4f60","#c9b8e8","#3d3a55","#8fb3e3","#24324d"),themeName:"Blanco, lila y azul de serie",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,stab:"plate",
    info:"Precio orientativo convertido de 86 £.",
    vars:[{n:"Blanco",c:"#ecebe8"},{n:"Negro",c:"#1f2023",caseColor:"#1f2023",theme:TH("#2b2c30","#d9dade","#1c1d20","#d9dade","#8a8d93","#1c1d20"),themeName:"Negro de serie"},{n:"Rosa",c:"#f2c4cf",caseColor:"#f2c4cf",theme:TH("#fbf4f5","#8c4a5c","#f2c4cf","#8c4a5c","#e58aa4","#ffffff"),themeName:"Rosa de serie"}]}],
  ["Gamakay","LK75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Tema espacial; rueda con pantalla OLED (hora, batería, imágenes/GIF), teclas rápidas a la derecha y hueco magnético para el dongle; top mount con placa de PC; 5.000 mAh; 847 g.",price:119,priceX:0,size:"75k",material:"abs",caseColor:"#1f2023",
    sw:Object.assign(SWX("Gamakay","Phoenix de serie","L"),{force:40,travel:3.3,stem:"#e8743b"}),theme:TH("#2a2d3a","#d9dce6","#454b62","#e9ebf2","#e8743b","#1f2023"),themeName:"Espacial de serie (aprox.)",profile:"mda",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,stab:"plate",
    info:"Colores aproximados del tema espacial. Precio orientativo convertido de 104 £."}],
  ["Royal Kludge","R75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% gasket con 5 capas de espuma, rueda metálica CNC desmontable y programable (QMK/VIA); hot-swap de 3 y 5 pines; trae 4 switches de repuesto.",price:60,priceX:0,size:"75k",material:"abs",caseColor:"#5c7aa6",
    sw:Object.assign(SWX("RK","Linear Cream de serie","L"),{stem:"#f3e7c8",housing:"m"}),theme:TH("#f1f0ec","#3d4f6e","#5c7aa6","#ffffff","#3d4f6e","#ffffff"),themeName:"Blue de serie (aprox.)",profile:"mda",capMat:"PBT",accEsc:true,accEnter:true,rgb:true,stab:"plate",
    info:"Colores aproximados. Precio orientativo convertido de 64,99 $.",
    vars:[{n:"Blue",c:"#5c7aa6"},{n:"Clay Green",c:"#9fae96",caseColor:"#9fae96",theme:TH("#f1f0ec","#4d5c46","#9fae96","#2f3a2b","#4d5c46","#ffffff"),themeName:"Clay Green de serie (aprox.)"}]}],
  ["AULA","F75 Max",{look:{"scr":"key","b":"back","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":20,"a":5,"k":"abfiu"},lookInfo:"Insignia metálica centrada en la trasera con nombre y logo; pantalla arriba a la derecha junto al knob brillante (ocupa el sitio de F13); ranura magnética para el dongle junto al USB izquierdo; LED pequeño junto a Bloq M",price:85,priceX:0,size:"75s",material:"abs",caseColor:"#1f2023",sw:SWX("AULA","Reaper de serie"),theme:TH("#8a8c90","#d0d2d5","#3a3b3f","#d0d2d5","#3a3b3f","#d0d2d5"),themeName:"Negro degradado de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,info:"Keycaps con la leyenda en el frontal (arriba lisas).",
    vars:[{n:"Negro side-printed",c:"#1f2023"},
      {n:"Blanco side-printed",c:"#ecebe8",caseColor:"#ecebe8",theme:TH("#f3f2ef","#55575c","#dddcd8","#55575c","#c9c8c4","#3d3e42"),themeName:"Blanco side-printed de serie"},
      {n:"Glacier Blue",c:"#a9c6e2",caseColor:"#ecebe8",theme:TH("#f1f1f1","#1d1e21","#8fb6d9","#1d1e21","#1d1e21","#f1f1f1"),themeName:"Glacier Blue de serie",legendPos:"corner"},
      {n:"Blanco y azul",c:"#3d6fcf",caseColor:"#ecebe8",theme:TH("#f3f3f1","#2a3550","#3d6fcf","#ffffff","#3d6fcf","#ffffff"),themeName:"Blanco y azul de serie",legendPos:"corner"}]}],
  ["Royal Kludge","RK61",{look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":"u"},lookInfo:"Colores negro y blanco con cable a juego; sin patas plegables, ángulo fijo ligero.",price:45,priceX:0,size:"60",material:"abs",caseColor:"#eeeeee",sw:SWX("Royal Kludge","Brown de serie","T"),theme:TH_GAME_W,themeName:"Blanco de serie",profile:"oem",capMat:"ABS",legStyle:"shine",floating:true,rgb:true,rgbMode:"solid",rgbColor:"#3d7bff",info:"La versión blanca trae luz azul de un color; la RGB es otra referencia."}],
  ["Royal Kludge","RK84",{look:{"b":"none","bs":"black","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa de plástico blanco con logo Royal Kludge negro; en la trasera USB-C + 2 USB-A; interruptor de encendido, selector BT/2.4 GHz y hueco del dongle en la base; patas magnéticas añadibles (+9.5 mm); ~44 mm de grosor; ",price:65,priceX:0,size:"75",material:"abs",caseColor:"#eeeeee",sw:SWX("Royal Kludge","Brown de serie","T"),theme:TH_GAME_W,themeName:"Blanco de serie",profile:"oem",capMat:"ABS",legStyle:"shine",rgb:true,info:"Marco superior desmontable."}],
  ["Logitech","G PRO X 60",Object.assign({},GAME,{ks:"logi",look:{"b":"front","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"sharp","f":0,"a":0,"k":"bit"},lookInfo:"Logo 'PRO' moldeado en el borde frontal; sin bisel alrededor; ESC blanca con logo G plateado; rueda de volumen en el lateral izquierdo; interruptor de modo juego en el lateral derecho; en el borde superior botones con LE",price:145,priceX:1,size:"60",material:"abs",caseColor:"#1f2023",sw:SWX("Logitech","GX Optical Tactile","T"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,keyOv:{esc:{cap:"#f1f1f1",leg:"#a8acb2",txt:"G"}},info:"Esc blanca con logo G; rueda de volumen en el lateral izquierdo."})],
  ["Corsair","K100 RGB",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"light","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"LightEdge de 44 zonas (barra de luz), logo de 'velas' iluminado, rueda de control iCUE de 8 zonas, 6 teclas G a la izquierda, teclas multimedia dedicadas, reposamuñecas y passthrough USB 2.0.",price:230,priceX:0,size:"100",material:"alu",caseColor:"#1f2023",sw:SWX("Corsair","OPX óptico de serie"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,media:true,wrist:true,sideLight:true,info:"Seis teclas G a la izquierda; los controles iCUE no se simulan."})],
  ["Razer","Huntsman V3 Pro TKL",Object.assign({},GAME,{ks:"razer",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":"e"},lookInfo:"Placa superior de aluminio cepillado con bordes biselados; dial multifunción y dos botones negros arriba a la derecha; carcasa de plástico; reposamuñecas magnético de polipiel; 2 juegos de patas (3 ángulos).",price:211,priceX:1,size:"tklk",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Analog Optical"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",floating:true,wrist:true})],
  ["Glorious","GMMK 3 Pro 75%",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Datos de la versión HE (mismo chasis): knob de volumen arriba a la derecha con un acento brillante muy reflectante al lado; en la trasera USB-C, selector macOS/Windows de 2 posiciones y selector de perfil de 3 posiciones",price:250,priceX:0,size:"75k",material:"alu",caseColor:"#1e1f22",sw:swOf("Glorious","Fox"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT",sideLight:true})],
  ["Leopold","FC900R",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa negra de plástico grueso mate; canales de cable a ambos lados; 6 pies de goma (4 en la base y 2 en las patas); DIP switches hundidos en la base; la versión probada lleva keycaps amarillo/azul.",price:140,priceX:0,size:"100",material:"abs",caseColor:"#1f1f21",sw:swOf("Cherry","MX Brown"),theme:TH("#1d1e21","#e6e6e6","#1d1e21","#e6e6e6","#1d1e21","#e6e6e6"),themeName:"Negro de serie",profile:"cherry",capMat:"PBT",info:"Sin retroiluminación. Switch Cherry a elegir al comprar."}],
  ["Leopold","FC750R",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"No he encontrado reseñas que describan su exterior.",price:130,priceX:0,size:"tkl",material:"abs",caseColor:"#1f1f21",sw:swOf("Cherry","MX Brown"),theme:TH("#1d1e21","#e6e6e6","#1d1e21","#e6e6e6","#1d1e21","#e6e6e6"),themeName:"Negro de serie",profile:"cherry",capMat:"PBT",info:"Sin retroiluminación. Switch Cherry a elegir al comprar."}],
  ["Varmilo","VA87M",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"bi"},lookInfo:"Sin marca visible en la carcasa (solo pegatina en la base); carcasa de plástico con placa metálica y teclas muy empotradas; perfil bajo; puerto Mini-USB con canales para sacar el cable a izquierda, derecha o recto; leyen",price:140,priceX:0,size:"tkl",material:"abs",caseColor:"#2b2e36",sw:swOf("Cherry","MX Brown"),theme:TH("#c9cdd3","#2c3038","#4a4f59","#e3e6ea","#4f8f9a","#f1f1f1"),themeName:"Moonlight",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,spaceColor:"accent",rgb:true,rgbMode:"solid",rgbColor:"#ffffff",info:"Luz blanca. Hay muchos temas (Panda, Sakura…)."}],
  ["Krom","Kasic",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":30,"a":0,"k":"fu"},lookInfo:"Base y teclas negro brillante; márgenes de la base mínimos; flechas impresas en WASD; sin reposamuñecas; 425x135 mm, 770 g; con patas llega a 45 mm de altura.",price:30,priceX:1,size:"100",material:"abs",caseColor:"#1d1e21",sw:SWX("Krom","Rojo de serie (clon MX Red)"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,info:"Luz arcoíris fija por zonas (no RGB por tecla)."})],
  ["Tempest","K20 Beast",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"sharp","f":0,"a":0,"k":""},lookInfo:"Negro o blanco, 68 teclas, 310x101x36 mm; según usuarios la barra espaciadora parpadea con batería baja.",price:35,priceX:1,size:"65",material:"abs",caseColor:"#1d1e21",sw:SWX("Tempest","Azul de serie","C"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true})],
  ["Trust","GXT 865 Asta",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Negro sobrio, casi todo de plástico; canal para el cable en la trasera; extractor de teclas integrado en la trasera; iluminación de color fijo por filas; 444x133x41 mm.",price:40,priceX:0,size:"100",material:"alu",caseColor:"#1d1e21",sw:swOf("Trust","GXT-RED"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",floating:true,rgbMode:"rows",info:"Luz fija por filas: blanco, rojo, naranja, verde, azul y morado."})],
  ["Keychron","Q1 HE",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":22.6,"a":5.2,"k":"t"},lookInfo:"Carcasa de aluminio 6063 sin patas plegables; knob metálico texturizado arriba a la derecha; en la trasera selector Windows/macOS y selector BT/cable/2.4 GHz; colores Carbon Black y Shell White.",price:200,priceX:1,stab:"screw",size:"75k",material:"alu",caseColor:"#1f2023",sw:swOf("Gateron","Double-Rail Magnetic Nebula"),theme:TH("#f1f1f1","#1d1e21","#1d1e21","#f1f1f1","#c8322f","#f1f1f1"),themeName:"Carbon Black de serie",profile:"osa",capMat:"PBT",accEsc:true,rgb:true,info:"Esc roja (trae una negra de recambio)."}],
  ["MonsGeek","M1W V3",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Carcasa de aluminio; knob 'flotante' separado de la carcasa para no rayarla; selector de sistema escondido bajo la tecla Bloq Mayús; 333x146x32.6 mm, ~1.9 kg; colores Dark Night, Lilac Purple y Moonlight White.",price:120,priceX:0,size:"75k",material:"alu",caseColor:"#2b2c2f",sw:swOf("Akko","V3 Piano Pro"),theme:TH("#2a2b2e","#f1f1f1","#1d1e21","#f1f1f1","#1d1e21","#f1f1f1"),themeName:"Dark Night de serie",profile:"oem",capMat:"PBT",rgb:true}],
  ["Corsair","K70 MAX",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Chasis de aluminio gris espacial chorreado con tapa superior grabada; rodillo multifunción con botón de silencio; teclas multimedia y botones dedicados de perfil, brillo y bloqueo de Windows; 442x166x39.2 mm.",price:200,priceX:0,size:"100",material:"alu",caseColor:"#55595f",sw:swOf("Corsair","MGX (magnético)"),theme:TH("#3a3d42","#d9d9d9","#3a3d42","#d9d9d9","#3a3d42","#d9d9d9"),themeName:"Steel Grey de serie",capMat:"PBT",floating:true,media:true,wrist:true})],
  ["Ajazz","AK680 MAX",{look:{"b":"br","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"esc","e":"round","f":20,"a":0,"k":"befiu"},lookInfo:"Placa con acabado cepillado brillante; marco de tres capas; USB-C empotrado; patas de dos etapas; 6 colores; 324x115x42.5 mm.",price:60,priceX:0,size:"65",material:"abs",caseColor:"#1f2023",sw:swOf("Ajazz","Magnético AK680 MAX"),theme:TH("#1d1e21","#cfd1d4","#1d1e21","#cfd1d4","#1d1e21","#cfd1d4"),themeName:"Negro de serie",profile:"oem",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,info:"Leyendas en el frontal que se iluminan con el RGB."}],
  ["NuPhy","Halo75 V2",{look:{"sh":"halo","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":21.1,"a":5,"k":""},lookInfo:"Barra de luz lateral por todo el borde; placa superior de aluminio con base ABS translúcida; insignia magnética intercambiable; selectores y hueco del dongle (con tapón de goma) en el borde superior; patas de 2 ángulos.",price:140,priceX:0,size:"75",material:"abs",caseColor:"#2a2b2e",sw:swOf("NuPhy","Raspberry (Gateron)"),theme:TH("#1d1e21","#e8e8e8","#3a3b3f","#e8e8e8","#3fb6b0","#1d1e21"),themeName:"Obsidian Black de serie",profile:"msa",legendPos:"center",capMat:"PBT",accEsc:true,rgb:true,sideLight:true,keyOv:{enter:{cap:"#d9412f",leg:"#f1f1f1"},space:{cap:"#f0c43a",leg:"#1d1e21"}},info:"Esc turquesa, Enter rojo y espacio amarillo; halo de luz por el borde. Perfil mSA aproximado."}],
  ["Razer","Huntsman V3 Pro Mini",Object.assign({},GAME,{ks:"razer",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":"e"},lookInfo:"Cubierta superior de aluminio 5052 cepillado negro (hace de plate) con bordes biselados; base de plástico con bordes metidos hacia dentro; USB-C en el borde trasero, muy hundido en un túnel; logo serigrafiado solo en la ",price:165,priceX:0,size:"60",material:"alu",caseColor:"#1f2023",sw:swOf("Razer","Analog Optical"),theme:TH_GAME,themeName:"Negro de serie",capMat:"PBT"})],
  ["Yunzii","AL71 (68%)",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},lookInfo:"Carcasa CNC de aluminio pesada; dos ventanas laterales por las que sale la luz RGB; hueco del dongle junto a 2 selectores (conexión y Mac/PC) y el USB-C; colores plata, negro, rojo, rosa, morado, verde y azul; 310x100x38",price:90,priceX:0,size:"65",material:"alu",caseColor:"#2a2b2d",sw:SWX("Yunzii","Crystal White de serie"),theme:TH("#1d1e21","#f1f1f1","#1d1e21","#f1f1f1","#1d1e21","#f1f1f1"),themeName:"Negro de serie",ks:"al71",vars:[
      {n:"Black",c:"#222325"},
      {n:"Silver",c:"#d8d6d3",caseColor:"#d8d6d3",theme:TH("#e8e5df","#26252a","#d8d5d1","#292831","#555366","#fafafa"),accEsc:true,accEnter:true,accArrows:true,spaceColor:"accent"}
    ],profile:"cherry",capMat:"PBT",rgb:true,sideLight:true,info:"Barras de luz translúcidas en los laterales."}],
  ["Newskill","Gungnyr TKL Pro",Object.assign({},GAME,{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"arrows","e":"sharp","f":0,"a":0,"k":"ei"},lookInfo:"Chasis de ABS con bordes finos; iluminación RGB perimetral en todo el contorno salvo el frente; LEDs de Bloq Mayús, Bloq Despl y bloqueo de Windows bajo el bloque de navegación; reposamuñecas magnético acolchado de polip",price:112,priceX:1,size:"tkl",material:"abs",caseColor:"#1d1e21",sw:SWX("Newskill","Gateron Red óptico"),theme:TH_GAME,themeName:"Negro de serie",capMat:"ABS",sideLight:true,wrist:true,info:"Tira RGB por el contorno y reposamuñecas con luz."})],
  ["GravaStar","Mercury K1 Pro",{look:{"sh":"skel","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":6,"k":""},lookInfo:"Exoesqueleto de aleación de aluminio con el marco 'esqueleto' y las patas 'alien' traseras que lo distinguen; 75% de 79 teclas + rueda; doble sistema RGB independiente; pieza decorativa con el logo GravaStar encima de la flecha derecha (también iluminada); tri-modo (cable, BT y 2,4 GHz). 415 × 178,6 × 57,6 mm, 1,18 kg.",price:150,priceX:0,size:"75k",material:"alu",caseColor:"#232326",
    sw:Object.assign(SWX("GravaStar x Kailh","Speedy Mint de serie","L"),{force:45,pre:1.2,travel:3.5,stem:"#7fe0c0",note:"Lineal 45 gf, pre-recorrido 1,2 mm; diseñado con Kailh para la serie Mercury."}),theme:TH("#2a2b2f","#e8e8e8","#3a3b40","#ff7a2f","#ff7a2f","#1d1d1f"),themeName:"Galaxy Black de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Precio de lanzamiento 149 $ (≈ 150 €; en Europa varía según tienda y acabado).",
    vars:[{n:"Galaxy Black",c:"#232326"},{n:"Cement Gray",c:"#8b8c8e",caseColor:"#7c7d80",theme:TH("#a7a8aa","#2a2b2e","#8b8c8e","#2a2b2e","#3a3b3f","#e9e9ea"),themeName:"Cement Gray de serie"},{n:"Battle-Worn Yellow",c:"#d8b23a",caseColor:"#c9a53a",theme:TH("#2a2b2f","#e9c64a","#d8b23a","#1d1d1f","#d8b23a","#1d1d1f"),themeName:"Battle-Worn Yellow de serie"},{n:"Interstellar Silver",c:"#c9cacc",caseColor:"#c9cacc",theme:TH("#e9e9ea","#2a2b2e","#bfc1c4","#2a2b2e","#5a5c61","#e9e9ea"),themeName:"Interstellar Silver de serie"}]}],
  ["GravaStar","Mercury K1",{look:{"sh":"skel2","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":6,"k":""},lookInfo:"Exoesqueleto de aluminio con curvas (sin las patas del K1 Pro), 75% de 79 teclas + rueda, gasket y hot-swap; doble RGB independiente; batería de 8000 mAh; tri-modo.",price:130,priceX:0,size:"75k",material:"alu",caseColor:"#26272b",
    sw:Object.assign(SWX("GravaStar x Kailh","Cherry Pink de serie","L"),{force:40,pre:1.5,travel:3.5,stem:"#f2a7c1",note:"Lineal 40 gf de actuación con 1,5 mm de pre-recorrido."}),theme:TH("#2c2d31","#e9e9ea","#47484d","#e9e9ea","#8a8c92","#1d1e21"),themeName:"Gradient Black de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Keycaps PBT de doble inyección. Precio de lanzamiento 129 $ / 129 £ (≈ 130 €).",
    vars:[{n:"Gradient Black",c:"#26272b"},{n:"Pink",c:"#f2b8c9",caseColor:"#f2c9d6",theme:TH("#fbe3ea","#b9566f","#f2b8c9","#7a2f45","#e58aa5","#ffffff"),themeName:"Pink de serie"}]}],
  ["ATK","68 V2",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":""},lookInfo:"65% magnético (Hall effect) de 68 teclas con carcasa CNC de aluminio, tray mount con placa de aluminio, silicona y espuma Poron; 8000 Hz y rapid trigger de 0,01 mm.",price:100,priceX:0,size:"65",material:"alu",caseColor:"#202125",
    sw:Object.assign(SWX("ATK","Gateron Jade (personalizado) de serie","HE"),{force:null,travel:3.5,stem:"#7fd1b0",note:"Magnético lineal con actuación ajustable; versión personalizada del Gateron Jade."}),theme:TH("#24252a","#e9e9ea","#24252a","#ff8a3d","#ff8a3d","#24252a"),themeName:"Negro y naranja de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Precio en la tienda oficial 89,98–109,98 $ (≈ 90–100 €).",
    vars:[{n:"Negro y naranja",c:"#202125"},{n:"Blanco y azul",c:"#e9ecf0",caseColor:"#eceef1",theme:TH("#f2f3f5","#2c4a8a","#5b8ad8","#ffffff","#5b8ad8","#ffffff"),themeName:"Blanco y azul de serie"}]}],
  ["ATK","RS6 Ultra",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":""},lookInfo:"65% magnético de 68 teclas con carcasa de aluminio; rapid trigger ajustable en pasos de 0,001 mm, 8K de polling; hot-swap para switches magnéticos.",price:210,priceX:0,size:"65",material:"alu",caseColor:"#1e1f23",
    sw:Object.assign(SWX("TTC","RGB Magneto de serie","HE"),{force:null,travel:3.5,stem:"#e8e8e8",note:"Magnético lineal TTC con difusor para RGB."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"229,99 $ en Newegg (≈ 210 €)."}],
  ["ATK","Edge 75 HE",{look:{"sh":"split","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"diamond","f":0,"a":6,"k":""},lookInfo:"75% de 82 teclas con carcasa CNC de aluminio, chaflanes pulidos de alto brillo y acabado por electroforesis; estructura gasket con montaje rápido por 'ball-catch'; 8K de polling y 32 kHz de escaneo; rapid trigger 0,005–3,3 mm.",price:161.95,priceX:1,size:"75",material:"ecoat",caseColor:"#1c1d21",
    sw:Object.assign(SWX("TTC","RGB Magneto de serie","HE"),{force:null,travel:3.5,stem:"#e8e8e8",note:"Magnético lineal TTC."}),theme:TH("#ecebe7","#202125","#202125","#ecebe7","#d22a2a","#f6f6f6"),themeName:"Obsidian Black de serie (alfas blancas, Esc y Enter rojos)",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,spaceColor:"alpha",rgb:true,stab:"plate",
    info:"161,95 € en la tienda europea de ATK (112,95 € en oferta).",
    vars:[{n:"Obsidian Black",c:"#1c1d21"},{n:"Skyline White",c:"#eeeff1",caseColor:"#eeeff1",theme:TH_GAME_W,themeName:"Skyline White de serie"}]}],
  ["8BitDo","Retro Mechanical Keyboard",{look:{"sh":"retro","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":""},lookInfo:"Inspirado en la NES/Famicom: carcasa de plástico con placa de aluminio, LED de encendido clásico, patas plegables magnéticas y dos 'Super Buttons' gigantes programables aparte. PCB hot-swap; Bluetooth, 2,4 GHz y cable.",price:99.99,priceX:1,size:"tkl",material:"abs",caseColor:"#c9c6be",
    sw:Object.assign({},swOf("Kailh","Box White"),{name:"Box White V2 de serie",stock:1}),theme:TH("#e3e0d8","#3b3a3c","#3b3a3c","#e3e0d8","#c8242c","#ffffff"),themeName:"N Edition de serie",profile:"mda",capMat:"PBT",rgb:false,
    info:"Keycaps PBT sublimadas de altura tipo MDA. 99,99 € en Amazon (Alemania).",
    vars:[{n:"N Edition",c:"#c9c6be"},{n:"Fami Edition",c:"#efe6d2",caseColor:"#efe6d2",theme:TH("#f4ecdb","#7a1f24","#9c2a2f","#f4ecdb","#d4a43a","#3a2a1a"),themeName:"Fami Edition de serie"}]}],
  ["8BitDo","Retro 108",{look:{"sh":"retro","b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":""},lookInfo:"Versión completa (108 teclas con numérico) del teclado retro de 8BitDo: placa de aluminio, PCB hot-swap, LED de encendido clásico, patas plegables magnéticas, atajos de Windows, calculadora y bloqueo de Fn; compatible con los Super Buttons.",price:124.90,priceX:1,size:"100",material:"abs",caseColor:"#c9c6be",
    sw:Object.assign({},swOf("Kailh","Box White"),{name:"Box White V2 de serie",stock:1}),theme:TH("#e3e0d8","#3b3a3c","#3b3a3c","#e3e0d8","#c8242c","#ffffff"),themeName:"N Edition de serie",profile:"mda",capMat:"PBT",rgb:false,
    info:"Unos 200 h de batería. Desde 124,90 € (comparador Geizhals).",
    vars:[{n:"N Edition",c:"#c9c6be"},{n:"Fami Edition",c:"#efe6d2",caseColor:"#efe6d2",theme:TH("#f4ecdb","#7a1f24","#9c2a2f","#f4ecdb","#d4a43a","#3a2a1a"),themeName:"Fami Edition de serie"}]}],
  ["Qwertykeys","Evo80",{look:{"sh":"evo","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":7,"k":"w"},lookInfo:"TKL con fila F13, montaje leaf-spring gasket, carcasa de aluminio 6063 con acento de acero SUS304 en la trasera, 7° de inclinación, 357 × 136,4 mm y 1,9 kg; PCB hot-swap flex-cut de 1,2 mm, tri-modo y VIA.",price:185,priceX:0,size:"tkl",material:"alu",caseColor:"#2a2b2f",
    sw:SWX("Qwertykeys","Azure lineal de serie","L"),theme:TH("#2f3034","#e8e8e8","#4a4b50","#e8e8e8","#7aa7d9","#1d1e21"),themeName:"Ink de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"screw",
    info:"Desde 169 $ (≈ 185 € en Europa con IVA).",
    vars:[{n:"Ink",c:"#2a2b2f"},{n:"Tyrian",c:"#5b2a5e",caseColor:"#5b2a5e",theme:TH("#ece6ee","#4a2550","#5b2a5e","#ece6ee","#c9a0d6","#2a1630"),themeName:"Tyrian de serie"},{n:"Sandgold",c:"#cbb58c",caseColor:"#cbb58c",theme:TH("#f1ebdd","#5a4a2e","#cbb58c","#3a2f1c","#3a2f1c","#f1ebdd"),themeName:"Sandgold de serie"}]}],
  ["Evoworks","Evo75",{look:{"sh":"evo75","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":8,"k":"w"},lookInfo:"75% de 80 teclas, montaje 'butterfly' leaf-spring sin tornillos (ball-catch y conectores magnéticos), carcasa CNC de aluminio 6063 con peso de acero inoxidable, 8° de inclinación, ~2 kg, dos baterías de 4000 mAh.",price:179.99,priceX:1,size:"75",material:"alu",caseColor:"#3a3c47",
    sw:SWX("Qwertykeys","Neo Amber de serie","L"),theme:TH("#e9e6ef","#3a3c47","#3a3c47","#e9e6ef","#8c7bd9","#ffffff"),themeName:"Nebula de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"screw",
    info:"Keycaps PBT sublimadas por 5 caras de 1,7 mm. 179,99 € (precio europeo del análisis de Igor's Lab)."}],
  ["IQUNIX","EZ80",{ks:"iqunix",look:{"sh":"rails","scr":"arrows","fc":"#c8cbd0","b":"tr","bs":"printed","bt":"EZ80","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":6,"k":""},lookInfo:"TKL magnético (Hall effect) con carcasa CNC de aluminio, gasket y placa de aluminio; tapa de la fila F plateada con el nombre del modelo y una pantallita empotrada sobre las flechas; 8 kHz de polling y rapid trigger desde 0,005 mm; solo por cable. Versión Dark Side RS con otro acabado.",price:250,priceX:0,size:"tkl",material:"alu",caseColor:"#1f2024",
    sw:Object.assign({},swOf("Gateron","Magnetic Jade Pro"),{name:"Magnetic Jade Pro de serie",stock:1}),theme:TH("#202125","#e6e7e9","#56595f","#eceef0","#1f6fd6","#eef4ff"),themeName:"Negro, gris y azul de serie",profile:"cherry",capMat:"PBT",accEsc:true,accEnter:true,spaceColor:"accent",rgb:true,stab:"plate",
    info:"269 $ con Gateron Jade Pro, 289 $ con los X Magnetic (≈ 250–270 €).",
    vars:[{n:"Negro y azul",c:"#1f2024"},{n:"Dark Side RS",c:"#2b2b30",caseColor:"#2b2b30",theme:TH("#2b2b30","#e05a3a","#2b2b30","#e8e8e8","#e05a3a","#1b1b1e"),themeName:"Dark Side RS de serie"}]}],
  ["IQUNIX","ZX75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":6,"k":""},lookInfo:"75% de 81 teclas con rueda de volumen, carcasa de aluminio, hot-swap, tri-modo (BT 5.1, 2,4 GHz y cable) y RGB; diseños como Gravity Wave o Dark Side RS.",price:235,priceX:0,size:"75k",material:"alu",caseColor:"#2b3a4f",
    sw:Object.assign({},swOf("TTC","Gold Pink")||{},{name:"Speed Silver de serie",brand:"TTC",type:"L",force:null,pre:null,travel:3.5,stem:"#c0c0c0",stock:1,note:"Lineal rápido de TTC (también con Jasper)."}),theme:TH("#eef1f5","#2b3a4f","#5c7ea8","#ffffff","#d96a4a","#ffffff"),themeName:"Gravity Wave de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"259,99 $ en Newegg (≈ 235 €)."}],
  ["Yunzii","AL66",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"65% de 66 teclas con rueda y carcasa CNC de aluminio; montaje gasket con placa de PC ranurada; tri-modo con batería de 4600 mAh; hot-swap. 322 × 113 × 42 mm, 1,15 kg.",price:92,priceX:0,size:"65k",material:"alu",caseColor:"#2a2b2d",
    sw:Object.assign(SWX("Yunzii","Milk de serie"),{force:45,travel:4,pre:2,stem:"#f3efe6",note:"Lineal lubricado de fábrica, 45 gf."}),theme:TH("#ecebe6","#2b2c30","#2b2c30","#ecebe6","#2b2c30","#ecebe6"),themeName:"Blanco y negro de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"99,99 $ en MechanicalKeyboards.com (≈ 92 €). Fuentes: parkablogs.com y la ficha de Drop."}],
  ["MelGeek","Viva63 HE",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Magnético compacto (64 teclas según MelGeek) con columna de control a la derecha: pantalla OLED táctil de 1,58\" y rueda; carcasa transparente (la ficha dice ABS + PC + metal); placa de FR4 con gaskets de silicona y espumas de Poron; solo cable, rapid trigger 0,01–2,5 mm. 330 × 115 × 43 mm, 890 g. La rueda va arriba, con dos botones debajo y la pantalla vertical al final.",price:184,priceX:0,size:"65",material:"pc",caseColor:"#d9dde2",
    sw:Object.assign(SWX("TTC","KOM HE de serie","HE"),{travel:3.5,stem:"#e8e8e8",note:"Magnético TTC Pro KOM (MelGeek × TTC), 3,5 mm de recorrido."}),theme:TH("#f2f2f0","#2b2c30","#c9ccd2","#2b2c30","#7aa7d9","#ffffff"),themeName:"Transparente de serie",profile:"oem",capMat:"PBT",rgb:true,
    info:"199,99 $ PVP (≈ 184 €). Fuentes: digitaltrends.com y prosettings.net."}],
  ["ATK","RS6+",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"65% ANSI magnético con carcasa de aluminio; montaje tray; placa de aluminio y espuma de silicona en la versión estándar (la Ultra lleva placa de FR4 dorada, switches Ice Blade PRO y espuma Poron); solo cable.",price:110,priceX:0,size:"65",material:"alu",caseColor:"#1e1f23",
    sw:Object.assign(SWX("ATK","Snowblade PRO de serie","HE"),{travel:3.5,stem:"#eef2f6",note:"Magnético lineal de ATK (versión estándar)."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,stab:"plate",
    info:"Desde 119,98 $ en la tienda de ATK (≈ 110 €). Fuente: atk.store, ficha del RS6+."}],
  ["Qwertykeys","QK60 HE",qk60Stock()],
  ["Womier","SK75 TMR",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% de 81 teclas con carcasa de aluminio y sensores TMR (magnetorresistencia túnel); actuación 0,1–3,5 mm; tri-modo con 8K. 321 × 140 × 38 mm, 2 kg. Womier no publica el tipo de montaje: se estima gasket.",price:138,priceX:0,size:"75",material:"alu",caseColor:"#1f2024",
    sw:Object.assign(SWX("Womier","Void magnético de serie","HE"),{travel:3.5,stem:"#2b2b2e",note:"Magnético de Womier; sustituyó al Outemu Tea magnético en los pedidos desde el 3-11-2025."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"149,99 $ en la tienda de Womier (PVP 179,99 $; ≈ 138 €)."}],
  ["PMO","Wave 75 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% de 81 teclas con carcasa CNC de aluminio de cierre rápido; montaje gasket doble (funda y bolitas de silicona); placa de FR4 en la Pro (PP en la estándar); tri-modo con 8000 mAh. 1,88 kg según reseña.",price:119,priceX:0,size:"75",material:"alu",caseColor:"#d9d5cf",
    sw:Object.assign(SWX("PMO","Lilac lineal de serie"),{stem:"#b9a6d9",note:"Lineal de serie; las tiendas citan Lilac, Bamboo (HMX) o Kailh según la versión."}),theme:TH("#f1efe9","#3b3a40","#b9a6d9","#3b3a40","#b9a6d9","#3b3a40"),themeName:"Lila de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"129 $ la Pro (≈ 119 €) según keeb-finder y thephrasemaker.com."}],
  ["Luminkey","Luminkey80 MK II",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"TKL de aluminio 6063 CNC con montaje gasket y tri-modo, edición de Createkeebs. Una ficha da placa de POM (el Luminkey80 original llevaba PC de 1,5 mm).",price:256,priceX:0,size:"tkl",material:"alu",caseColor:"#e6e2d8",
    sw:Object.assign(SWX("Createkeebs","× Gateron lineal de serie"),{stem:"#e8e3d6",note:"Lineal Createkeebs × Gateron, fuerza media-ligera."}),theme:TH("#ece6d6","#3a3a3c","#9da1a8","#3a3a3c","#c8433d","#ffffff"),themeName:"Retro de serie",profile:"cherry",capMat:"PBT",
    info:"278 $ en MechanicalKeyboards.com (≈ 256 €)."}],
  ["Yunzii","Wood68",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"65% de 68 teclas con carcasa de nogal macizo pulido; montaje tray con 5 capas de amortiguación; tri-modo con 4000 mAh; hot-swap 3/5 pines. Yunzii no publica la placa: se estima PC.",price:82,priceX:0,size:"65",material:"wood",caseColor:"#6b4a32",
    sw:Object.assign(SWX("Yunzii","Candy de serie"),{stem:"#f4a6c0",note:"Lineal lubricado de fábrica."}),theme:TH("#efe7d8","#5a3f2b","#c9b08f","#5a3f2b","#8a5a3b","#efe7d8"),themeName:"Crema y nogal de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"89 $ (≈ 82 €) según keeb-finder; anuncio en kitguru.net."}],
  ["IQUNIX","EC75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% magnético con la parte superior de aluminio CNC anodizado; rapid trigger de 0,01 mm, actuación 0,01–3,1 mm y 8K; hot-swap; tres capas de amortiguación; solo cable. IQUNIX no publica la placa ni el montaje: se estiman.",price:147,priceX:0,size:"75",material:"alu",caseColor:"#2a2b2f",
    sw:Object.assign(SWX("IQUNIX","Diamond Pro magnético de serie","HE"),{travel:3.1,stem:"#dfe7ef",note:"Magnético Diamond Pro (variante Shadowblade)."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"159,99 $ en iqunix.com (PVP 179,99 $; ≈ 147 €)."}],
  ["MelGeek","Real81",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% de 81 teclas con carcasa de ABS y PC, placa de aluminio anodizado sin flex-cut, montaje gasket y 5 capas de espuma; solo cable con 8K; teclas transparentes. Unos 1,1 kg.",price:128,priceX:0,size:"75",material:"abs",caseColor:"#1d1e21",
    sw:Object.assign(SWX("MelGeek","Honey magnético de serie","HE"),{stem:"#f2b234",note:"Magnético Honey fabricado por TTC (también con Jellyfish)."}),theme:TH("#d8dbe0","#1d1e21","#d8dbe0","#1d1e21","#f2b234","#1d1e21"),themeName:"Transparente de serie",profile:"oem",capMat:"JEL",rgb:true,stab:"plate",
    info:"139 $ en melgeek.com (≈ 128 €). Fuentes: pcgamer.com y hlplanet.com."}],
  ["Weikav","EG75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% magnético con carcasa CNC de aluminio, montaje gasket y 5 capas de relleno; rapid trigger 0,001–3,4 mm y 8K. 316,4 × 136,3 mm, 18 mm delante y 33,8 mm detrás, unos 1,68 kg. El manual indica placa de FR4 y tri-modo; algunas tiendas lo venden solo con cable y KeyLab DB da placa de PC.",price:123,priceX:0,size:"75",material:"alu",caseColor:"#9fb3c8",
    sw:Object.assign({},swOf("Hejin","Xue Ren (magnético)")||SWX("Hejin","Xue Ren (magnético)","HE"),{name:"Xue Ren magnético de serie",stock:1}),theme:TH("#eef1f4","#3a4a5c","#9fb3c8","#1f2a36","#3a4a5c","#eef1f4"),themeName:"Plata y azul de serie",vars:[
      {n:"Silver / Blue",c:"#9fb3c8"},
      {n:"White / Orange",c:"#f4f3ef",caseColor:"#f4f3ef",theme:TH("#f4f1eb","#d67226","#f1eee8","#cd6222","#ed6815","#fffcf6"),capMat:"JEL",accEsc:true,accEnter:true,spaceColor:"accent"}
    ],profile:"cherry",capMat:"PBT",rgb:true,
    info:"134 $ en Ozo Keyboards, versión Anode Silver Blue (≈ 123 €). También se vende con los switches Ying Xue y Yue Hu."}],
  ["Yunzii","AL68",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"65% de 66 teclas con carcasa de aluminio; tri-modo (cable, Bluetooth y 2,4 GHz). Yunzii no publica placa ni montaje: se estiman PC y gasket, como en el AL66.",price:101,priceX:0,size:"65k",material:"alu",caseColor:"#2a2b2d",
    sw:Object.assign({},swOf("Yunzii","Milk")||SWX("Yunzii","Milk"),{name:"Milk de serie",stock:1}),theme:TH("#858487","#fcfaf4","#232426","#f2f1e9","#e05a35","#fffaf5"),accEnter:true,keyOv:Object.fromEntries(["left","up","down","right"].map(id=>[id,{cap:"#e7e5df",leg:"#292828"}])),themeName:"Black / Grey",profile:"cherry",capMat:"PBT",rgb:true,
    info:"109,99 $ en la web de Yunzii (≈ 101 €). Fuentes: root-nation.com y nikktech.com."}],
  ["Akko","MOD68 HE",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"65% magnético de 68 teclas con carcasa CNC de aluminio; actuación 0,1–3,3 mm, rapid trigger y 8K por cable; tri-modo con batería de 10000 mAh; solo admite switches magnéticos. Placa y montaje no publicados: se estiman.",price:95,priceX:0,size:"65",material:"alu",caseColor:"#3a3b3f",
    sw:Object.assign(SWX("Akko","AstroAim magnético de serie","HE"),{stem:"#9fc8ee",note:"Magnético de Akko (también con AstroLink)."}),theme:TH("#e9e9ea","#2b2c30","#5a5c62","#e9e9ea","#2b2c30","#e9e9ea"),themeName:"Gris de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"95,19 € en akkogear.de (ISO UK); en ofertas baja a unos 76 €."}],
  ["Akko","5075 V5 TMR",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% con sensores TMR, carcasa de ABS, placa de aluminio y montaje gasket. Las teclas laterales de PC y ABS se aproximan con ABS.",price:156,priceX:1,size:"75",material:"abs",caseColor:"#1c1d20",
    sw:Object.assign(SWX("Akko","Prism HE de serie","HE"),{stem:"#d8d2f0",note:"Magnético de Akko para TMR."}),theme:TH("#26272c","#eceff4","#26272c","#eceff4","#26272c","#eceff4"),themeName:"Negro fibra de carbono de serie",profile:"cherry",capMat:"ABS",legStyle:"shine",legendPos:"front",rgb:true,
    info:"155,99 € en akkogear.eu (Glassy Carbon Fiber Black, Akko Prism HE). Keycaps de doble inyección con textura de fibra de carbono, perfil Cherry y leyendas laterales retroiluminadas; la textura se aproxima en calidad de estudio."}],
  ["ATK","RS7 V3",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% ANSI magnético de aluminio con placa de aluminio (la Ultra lleva fibra de carbono) y 6 capas de relleno: Poron en la placa, IXPE bajo los switches, PET acústico, Poron en los zócalos, EPDM en la carcasa y aislante de PET. ATK no publica el montaje: se estima gasket.",price:165,priceX:0,size:"75",material:"alu",caseColor:"#1e1f23",
    sw:Object.assign(SWX("ATK","magnético de serie","HE"),{stem:"#eef2f6",note:"Magnético lineal de ATK (según versión)."}),theme:TH("#1c1d20","#f2f2f2","#34332f","#f6f6f6","#34332f","#f6f6f6"),themeName:"Negro de serie (tapas PBT con laterales de PC y modificadores de PC transparente)",profile:"cherry",capMat:"PUD",ks:"gaming",rgb:true,
    info:"179,98 $ PVP en atk.store, rebajado a 159,98 $ (≈ 165 €)."}],
  ["ATK","RS7 Turbo",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% magnético para esports con marco semialuminio (parte superior de aluminio), placa de aluminio y 5 capas de relleno; retroiluminación naranja.",price:120,priceX:0,size:"75",material:"alu",caseColor:"#1e1f23",
    sw:Object.assign(SWX("ATK","Primordial de serie","HE"),{stem:"#f08a24",note:"Magnético de ATK (opción de serie)."}),theme:TH_GAME,themeName:"Negro de serie (tapas opacas con laterales translúcidos)",profile:"cherry",capMat:"PUD",ks:"gaming",rgb:true,rgbMode:"solid",rgbColor:"#ff7519",
    info:"129,98 $ PVP en atk.store, rebajado a 104,98 $ (≈ 120 €)."}],
  ["MonsGeek","M1 V5 HE",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% magnético con carcasa CNC de aluminio y montaje gasket; tri-modo. MonsGeek no publica la placa: se estima aluminio.",price:179,priceX:0,size:"75",material:"alu",caseColor:"#2a2b2f",
    sw:Object.assign(SWX("MonsGeek","Astrolink magnético de serie","HE"),{stem:"#e8eef6",note:"Magnético (variante White Transparent Astrolink)."}),theme:TH("#2b2c30","#f2f2f2","#2b2c30","#f2f2f2","#2b2c30","#f2f2f2"),themeName:"Black Transparent de serie",profile:"cherry",capMat:"JEL",legStyle:"print",legendPos:"top",rgb:true,
    info:"194,99 $ en Newegg (≈ 179 €); 190,39 € PVP en akkogear.eu."}],
  ["MonsGeek","M3 V5 HE",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"TKL magnético con carcasa CNC de aluminio, montaje gasket y Poron bajo la placa; tri-modo, 8K y rapid trigger de 0,005 mm. 366 × 146 × 34 mm, 1,8–2 kg según la tienda.",price:106,priceX:0,size:"tkl",material:"alu",caseColor:"#1f2024",
    sw:Object.assign(SWX("Akko","AstroAim magnético de serie","HE"),{stem:"#9fc8ee",note:"Magnético de Akko."}),theme:TH("#2b2c30","#f2f2f2","#2b2c30","#f2f2f2","#2b2c30","#f2f2f2"),themeName:"Black Transparent de serie",profile:"cherry",capMat:"JEL",legStyle:"print",legendPos:"top",rgb:true,
    info:"114,99 $ en monsgeek.com, rebajado a 99,99 $ (≈ 106 €); 124,95 $ en ThockKing."}],
  ["Glorious","GMMK 3 HE 75%",{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% magnético con carcasa de polímero y sistema de gaskets modular (se cambian para variar el tacto); 8K con el cable recto; admite switches Glorious HE y MX de 3/5 pines. También existe en 65% (179 $) y 100% (199 $).",price:174,priceX:0,size:"75k",material:"abs",caseColor:"#1d1e21",
    sw:Object.assign(SWX("Glorious","Fox HE de serie","HE"),{stem:"#f08a24",note:"Magnético lineal de Glorious."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"top",rgb:true,
    info:"189 $ PVP (≈ 174 €) según Tom's Guide y PC Gamer."}],
  ["Glorious","GMMK 3 Pro HE 75%",{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% magnético inalámbrico con carcasa superior e inferior de aluminio CNC anodizado y gaskets modulares; admite MX de 3 o 5 pines además de Glorious HE. El editor simula el montaje HE de serie.",price:368,priceX:0,size:"75k",material:"alu",caseColor:"#c4c6c9",
    sw:Object.assign(SWX("Glorious","Fox HE de serie","HE"),{stem:"#f08a24",note:"Magnético lineal de Glorious."}),theme:TH("#e9e9ea","#2b2c30","#9da1a8","#1d1e21","#2b2c30","#e9e9ea"),themeName:"Plata de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"top",rgb:true,
    info:"399,99 $ PVP en Best Buy (≈ 368 €), en oferta a 319,49 $."}],
  ["Qwertykeys","QK100 Mk2",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"98% montado de aluminio con módulo central (pantalla LCD vertical y matriz de puntos) y franja táctil de volumen sobre el numérico, sin rueda; tri-modo con 8000 mAh; montaje gasket. La placa no consta.",price:201,priceX:0,size:"98s",material:"alu",caseColor:"#e6e2d8",
    sw:Object.assign(SWX("Qwertykeys","lineal de serie"),{stem:"#e8e3d6",note:"Lineal de serie."}),theme:TH("#ece6d6","#3a3a3c","#9da1a8","#3a3a3c","#c8433d","#ffffff"),themeName:"Retro de serie",profile:"cherry",capMat:"PBT",
    info:"219 $ PVP (≈ 201 €), lanzado el 24-7-2026. Fuentes: techpowerup.com y Divinikey."}],
  ["Qwertykeys","Neo75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"75% de aluminio con gaskets de Poron encajados en ranuras (sin adhesivo); PCB de 1,6 mm y placa de PP en la versión montada. También admite gaskets de silicona o montaje top.",price:155,priceX:0,size:"75",material:"alu",caseColor:"#2a2b2f",
    sw:Object.assign(SWX("Qwertykeys","lineal de serie"),{stem:"#e8e3d6",note:"Lineal de serie."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"ABS",
    info:"169 $ el montado en Divinikey (≈ 155 €). Keycaps de ABS de doble inyección con algo de PBT en la mezcla."}],
  ["Wobkey","Rainy 75 Standard",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":7,"k":""},lookInfo:"75% de 81 teclas con carcasa CNC de aluminio 6063, montaje gasket y placa de PP; tri-modo con 3500 mAh; 7° de inclinación. 317,5 × 139,7 × 37,6 mm, 1,8–2 kg. La versión Lite es igual pero sin RGB.",price:128,priceX:0,size:"75",material:"alu",caseColor:"#c9ccd1",
    sw:Object.assign(SWX("HMX","Violet de serie"),{stem:"#8e6bd8",note:"Lineal de HMX (el de serie del Rainy 75 Lite y Standard)."}),theme:TH("#ecebe6","#2b2c30","#9da1a8","#1d1e21","#2b2c30","#ecebe6"),themeName:"Blanco y gris de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"139 $ el Standard con RGB en MechanicalKeyboards (≈ 128 €); el Lite parte de 99 $."}],
  ["Wobkey","Rainy 75 Pro",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":7,"k":""},lookInfo:"Como el Rainy 75 Standard pero con placa de FR4, batería de 7000 mAh y switches JWK WOB o Kailh Cocoa. 317,5 × 139,7 × 37,6 mm, hasta 2 kg.",price:146,priceX:0,size:"75",material:"alu",caseColor:"#2a2b2f",
    sw:Object.assign(SWX("Kailh","Cocoa de serie"),{stem:"#8a5a3c",note:"Lineal (el Rainy 75 Pro también se vende con JWK WOB)."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"159 $ el Pro con RGB en MechanicalKeyboards (≈ 146 €)."}],
  ["Yunzii","B75 Pro Max",{look:{"scr":"key","b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},lookInfo:"75% de plástico con rueda multimedia y pantalla TFT (Supr pasa debajo de la rueda); montaje gasket con 5 capas de amortiguación; tri-modo con 8000 mAh; QMK/VIA; hot-swap de 3 y 5 pines. La placa no consta: se estima PC.",price:78,priceX:0,size:"75s",material:"abs",caseColor:"#e9e4d8",
    sw:Object.assign(SWX("Yunzii","Candy de serie"),{stem:"#f2a7c3",note:"Lineal lubricado de fábrica."}),theme:TH("#ece6d6","#3a3a3c","#c9b99a","#3a3a3c","#3a3a3c","#ece6d6"),themeName:"Beige de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"84,99 $ de lanzamiento en la tienda de Yunzii (≈ 78 €)."}],
  ["Yunzii","QL75",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"round","f":0,"a":0,"k":""},lookInfo:"75% de 84 teclas con estética de máquina de escribir: palanca metálica, dos ruedas y soporte para tableta donde iría el papel; montaje top; tri-modo con 4000 mAh; QMK/VIA. 328,1 × 214,5 × 64,1 mm, 1461,5 g. Las teclas de ABS son redondas con altura y curvatura aproximadas.",price:101,priceX:0,size:"75",material:"abs",caseColor:"#afbc99",
    sw:Object.assign(SWX("Yunzii","Cocoa Cream V2 de serie"),{stem:"#6b4a3a",note:"Lineal de toque temprano (también se vende con el táctil Onyx)."}),theme:TH("#222326","#edece7","#222326","#edece7","#222326","#edece7"),themeName:"Verde retro de serie",profile:"cherry",legendPos:"center",capMat:"ABS",rgb:false,
    info:"109,99 $ en la tienda de Yunzii (≈ 101 €); 95,99 $ en preventa."}],
  ["ATK","RS8 Air",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"TKL magnético con carcasa CNC de aluminio, montaje gasket, placa de aluminio y 5 capas de amortiguación; 8K; keycaps de policarbonato translúcido esmerilado; ATK Hub 3.0.",price:92,priceX:0,size:"tkl",material:"alu",caseColor:"#1e1f23",
    sw:Object.assign(SWX("ATK","Lucid Blade de serie","HE"),{stem:"#e8eef6",note:"Magnético de ATK (también con Ice Blade)."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"JEL",rgb:true,
    info:"99,98 $ PVP (≈ 92 €), con lanzamiento a 74,89 $."}],
  ["ATK","RS8 Neo",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"La versión mecánica del RS8: TKL de aluminio CNC con gaskets más blandos y placa de policarbonato; cable, 2,4 GHz y Bluetooth con 12000 mAh; 8K.",price:78,priceX:0,size:"tkl",material:"alu",caseColor:"#e9e9ea",
    sw:Object.assign(SWX("ATK","Ice Steed de serie"),{stem:"#cfe6f5",note:"Mecánico de ATK; el anuncio no dice el tipo y se trata como lineal."}),theme:TH("#eef1f4","#2b2c30","#c4c6c9","#1d1e21","#2b2c30","#eef1f4"),themeName:"Blanco de serie",profile:"cherry",capMat:"JEL",rgb:true,
    info:"84,98 $ PVP (≈ 78 €), con lanzamiento a 59,98 $."}],
  ["ATK","Hex 80 V2",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":0,"k":""},lookInfo:"TKL magnético hecho con Qwertykeys: aluminio CNC anodizado, montaje gasket y placa de fibra de carbono; solo cable, 8K y escaneo a 600 kHz; ATK Hub (web). Trae funda de transporte.",price:230,priceX:0,size:"tkl",material:"alu",caseColor:"#2a2b2f",
    sw:Object.assign(SWX("OwLab","Ti magnético de serie","HE"),{stem:"#c9ccd1",note:"Magnético de OwLab (también con Silver Regent semitransparente)."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"JEL",rgb:true,
    info:"249,98 $ PVP (≈ 230 €), con lanzamiento a 199,98 $ el 26-11-2026."}],
  ["ATK","RS6 V2",{look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"65% magnético de aluminio que pasa de tray a gasket; RGB por tecla en dos posiciones (arriba y lateral); 8K. La placa no consta: se estima aluminio.",price:129,priceX:0,size:"65",material:"alu",caseColor:"#8a8c90",
    sw:Object.assign(SWX("ATK","Halo de serie","HE"),{force:33,travel:3.55,stem:"#f2f4f6",note:"Magnético translúcido de ATK con guía de luz de una pieza, 33 gf."}),theme:TH("#e9e9ea","#2b2c30","#8a8c90","#e9e9ea","#2b2c30","#e9e9ea"),themeName:"Meteorite Gray de serie",profile:"cherry",capMat:"PBT",rgb:true,
    info:"139,98 $ PVP (≈ 129 €), con oferta de lanzamiento a 109,98 $."}],
  ["Attack Shark","X85",{std:"ansi",lang:"en",look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},lookInfo:"75% con rueda de aluminio, montaje gasket y 5 capas de amortiguación (Poron, IXPE y PET); tri-modo; hot-swap. Carcasa de plástico con partes de aluminio; la placa no consta.",price:59,priceX:0,size:"75k",material:"abs",caseColor:"#1c1d20",
    sw:Object.assign(SWX("Attack Shark","White Jade de serie"),{stem:"#eef2ef",note:"Lineal de serie."}),theme:TH_GAME,themeName:"Negro degradado de serie",grad:{on:true,c1:"#f2f2f2",c2:"#1c1d20",c3:"",dir:"v",leg:"auto"},profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"front",rgb:true,
    info:"63,99 $ en attackshark.com (≈ 59 €), rebajado a unos 56 $. Keycaps PBT de perfil Cherry con leyendas laterales y degradado de blanco a negro por filas."}],
  ["Attack Shark","X68 HE",{ks:"gaming",look:{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},lookInfo:"Magnético con cable, placa de aluminio y Poron; 8K y rapid trigger de 0,01 mm. La tienda lo llama 65% pero alguna imagen dice 60%: se dibuja como 65%.",price:55,priceX:0,size:"65",material:"abs",caseColor:"#1c1d20",
    sw:Object.assign(SWX("Attack Shark","magnético de serie","HE"),{force:40,travel:3.4,stem:"#e8eef6",note:"Magnético lineal, 40 gf."}),theme:TH_GAME,themeName:"Negro de serie",profile:"cherry",capMat:"PBT",legStyle:"shine",legendPos:"top",rgb:true,
    info:"59,99 $ en attackshark.com (≈ 55 €), rebajado a 52,79 $."}],
];
/* Configuraciones que se han vendido juntas. No se combinan opciones de
   distintas revisiones ni switches aftermarket. Los tonos son aproximados. */
const FACTORY_VARIANT_REFS=new Map();
const STOCK_ANSI={std:"ansi",lang:"en"};
const stockSw=(b,n,type="L",extra={})=>({...SWX(b,n,type),stock:1,...extra});
const stockChoice=(n,c,theme,sw,extra={})=>({n,c,caseColor:c,theme,themeName:n,sw,...extra});
function auditedStock(model,source,variants){
  const cfg=PRESETS.find(([brand,name])=>brand+" "+name===model)?.[2];
  if(!cfg||!variants.length)throw Error("Missing factory variants: "+model);
  cfg.vars=variants;FACTORY_VARIANT_REFS.set(model,source)
}
const factorySwitch=(b,n,t="L",x={})=>{
  const known=[...STOCK_SW,...BASE_SW].find(s=>s.brand===b&&s.name===n);
  return known?{...known,stock:1,...x}:stockSw(b,n,t,x)
};
const factoryPalette={
  carbon:["#202125",TH_GAME],
  white:["#eeeff0",TH_GAME_W],
  pink:["#e5aabc",TH("#edb6c6","#422b33","#dfa1b6","#422b33","#eeb6c5","#422b33")]
};
function factoryRow(color,[c,theme],sw,extra={},onlyColor=false){
  return stockChoice(onlyColor?color:color+" · "+sw.name,c,theme,sw,extra)
}
const kbVariants=(options,switches,extra={})=>options.flatMap(([label,palette])=>switches.map(sw=>factoryRow(label,palette,sw,extra)));
{
  const P=factoryPalette,R=(n,t,x)=>factorySwitch("Razer",n,t,x),L=(n,t)=>factorySwitch("Logitech",n,t);
  const alts=[["Black",P.carbon],["Mercury White",P.white]];
  auditedStock("Razer Huntsman Mini","https://www.razer.com/gaming-keyboards/razer-huntsman-mini",
    kbVariants(alts,[R("Linear Optical (Red)"),R("Clicky Optical (Purple)","C")],STOCK_ANSI));
  auditedStock("Razer BlackWidow V3","https://mysupport.razer.com/app/answers/detail/a_id/3827/kw/macros%20not%20working",
    [...kbVariants([["Black",P.carbon]],[R("Green","C"),R("Yellow")]),
     factoryRow("Quartz",P.pink,R("Green","C"),STOCK_ANSI)]);
  auditedStock("Razer BlackWidow V4 75%","https://www.razer.com/newsroom/product-news/introducing-the-razer-blackwidow-v4-75-the-pinnacle-of-customizable-keyboards",
    kbVariants([["Black",P.carbon],["White",P.white]],[R("Orange","T")]));
  const gen2=R("Analog Optical Gen-2","AO",{force:40,travel:4,pre:null,note:"Actuación ajustable 0,1–4,0 mm."});
  for(const [suffix,ref] of [["TKL","https://www.razer.com/gaming-keyboards/razer-huntsman-v3-pro-tenkeyless"],["Mini","https://www.razer.com/gaming-keyboards/razer-huntsman-v3-pro-mini/RZ03-04991800-R3U1"]])
    auditedStock("Razer Huntsman V3 Pro "+suffix,ref,kbVariants([["Black",P.carbon],["White Edition",P.white]],[gen2]));
  const magenta=["#d63c79",TH("#e24882","#ffffff","#c93670","#ffffff","#e24882","#ffffff")];
  auditedStock("Logitech G512","https://www.logitechg.com/en-eu/shop/p/g512-mechanical-gaming-keyboard",
    kbVariants([["Carbon",P.carbon]],[L("GX Brown","T"),L("GX Red"),L("GX Blue","C")]));
  auditedStock("Logitech G PRO X TKL","https://ir.logitech.com/news/news-details/2023/Logitech-G-Takes-Esports-Performance-to-New-Levels-With-New-PRO-Series-Gear/default.aspx",
    [...kbVariants([["Black",P.carbon]],[L("GX Brown","T"),L("GX Red"),L("GX Blue","C")]),
     ...kbVariants([["White",P.white],["Magenta",magenta]],[L("GX Brown","T")],STOCK_ANSI)]);
  auditedStock("Logitech G PRO X 60","https://news.logitech.com/press-releases/news-details/2024/LOGITECH-G-Unveils-the-PRO-X-60-Gaming-Keyboard-Featuring-KEYCONTROL-Technology---Designed-with-Esports-Athletes-and-Engineered-to-Win/default.aspx",
    kbVariants([["Black",P.carbon],["White",P.white],["Magenta",magenta]],
      [L("GX Optical Tactile","T"),L("GX Optical Linear")],STOCK_ANSI));
  const H=(n,t)=>factorySwitch("HyperX",n,t);
  auditedStock("HyperX Alloy Origins 60","https://hyperx.com/blogs/press/hyperx-alloy-origins-65-mechanical-gaming-keyboard-now-shipping-with-colorway-customizations",
    [...kbVariants([["Black",P.carbon]],[H("Red de serie"),H("Aqua de serie","T")],STOCK_ANSI),
     factoryRow("Pink",P.pink,H("Red de serie"),STOCK_ANSI)]);
}
{
  const Q=(n,t)=>factorySwitch("Keychron",n,t),G=(n,t)=>factorySwitch("Gateron","G Pro "+n,t),P=factoryPalette;
  const carbon=["#202126",TH("#686b70","#f5f5f5","#303237","#f5f5f5","#e75d38","#ffffff")];
  const silver=["#c7c9cd",TH("#dedfe2","#303235","#92979d","#ffffff","#40536e","#ffffff")];
  const white=["#eae9e6",TH("#eeeef0","#353637","#d0d1d1","#303237","#d35c4a","#ffffff")];
  const navy=["#273b59",TH("#748eb5","#f3f5f9","#344f73","#f3f5f9","#e9ac48","#212934")];
  auditedStock("Keychron Q1 Pro","https://www.keychron.com/products/keychron-q1-pro-qmk-via-wireless-custom-mechanical-keyboard",
    kbVariants([["Carbon Black",carbon],["Silver Grey",silver],["Shell White",white]],
      [Q("K Pro Red"),Q("K Pro Brown","T"),Q("K Pro Banana","T")],STOCK_ANSI));
  auditedStock("Keychron Q2","https://www.keychron.com/products/keychron-q2-qmk-custom-mechanical-keyboard",
    kbVariants([["Carbon Black",carbon],["Silver Grey",silver],["Navy Blue",navy],["Shell White",white]],
      [G("Red"),G("Brown","T"),G("Blue","C")],STOCK_ANSI));
  auditedStock("Keychron Q1 HE","https://www.keychron.com/products/keychron-q1-he-qmk-wireless-custom-keyboard",
    kbVariants([["Carbon Black",carbon],["Shell White",white]],
      [factorySwitch("Gateron","Double-Rail Magnetic Nebula","HE")],STOCK_ANSI));
  for(const [model,source] of [["K8","https://www.keychron.com/products/keychron-k8-tenkeyless-wireless-mechanical-keyboard"],
     ["K6","https://www.keychron.com/products/keychron-k6-wireless-mechanical-keyboard"]]){
    const cfg=PRESETS.find(p=>p[0]==="Keychron"&&p[1]===model)[2];
    auditedStock("Keychron "+model,source,kbVariants([["RGB ABS",[cfg.caseColor,cfg.theme]]],
      [G("Brown","T"),G("Red"),G("Blue","C")],STOCK_ANSI))
  }
  const k2=PRESETS.find(p=>p[0]==="Keychron"&&p[1]==="K2")[2];
  auditedStock("Keychron K2","https://www.keychron.com/products/keychron-k2-hot-swappable-wireless-mechanical-keyboard",
    kbVariants([["K2 V2 hot-swap · RGB ABS",[k2.caseColor,k2.theme]]],[G("Brown","T"),G("Red"),G("Blue","C")],STOCK_ANSI));
  const woot=PRESETS.find(p=>p[0]==="Wooting"&&p[1]==="80HE")[2];
  auditedStock("Wooting 80HE","https://wooting.io/wooting-80he",
    [stockChoice("PCR Black · Lekker L60 V2",woot.caseColor,woot.theme,stockSw("Wooting","Lekker L60 V2","HE",{force:40,bottom:60,stem:"#56bec1",housing:"c/g",travel:4}),STOCK_ANSI)]);
}

{
  const P=factoryPalette,Y=(n,t)=>factorySwitch("Yunzii",n,t);
  const group=(labels,col)=>{
    const rgb=col.slice(1).match(/../g).map(x=>parseInt(x,16));
    const leg=rgb[0]*.299+rgb[1]*.587+rgb[2]*.114>140?"#242229":"#f5f2f5";
    return Object.fromEntries(labels.map(id=>[id,{cap:col,leg}]))
  };
  const controls=["esc","enter","space","left","up","down","right"];
  const withOverrides=(colors,switches)=>colors.flatMap(([n,p,keyOv])=>
    switches.map(sw=>factoryRow(n,p,sw,{...STOCK_ANSI,keyOv})));
  const cocoa=Y("Cocoa Cream V2"),zero=factorySwitch("Gateron","Zero"),milk2=Y("Milk V2"),milk=Y("Milk"),
    blue=Y("Blue Grey Tactile","T"),candy=Y("Candy");
  auditedStock("Yunzii AL80","https://www.yunzii.com/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard",
    withOverrides([
      ["Silver",["#c9cbce",TH("#f1f1f1","#2b2b2b","#b9bcc0","#2b2b2b","#32343a","#ffffff")],group(controls,"#32343a")],
      ["Black",["#202127",TH("#282a2d","#f0f0f0","#e8e8e7","#292931","#282a2d","#f0f0f0")],group(["enter","space"],"#282a2d")],
      ["Beige",["#ded4b6",TH("#eae5d1","#363228","#d3c7a8","#363228","#f1e9d2","#363228")],group(["space"],"#f1e9d2")]
    ],[cocoa,zero]));
  const al68=PRESETS.find(p=>p[0]==="Yunzii"&&p[1]==="AL68")[2];
  al68.lookInfo="65% de 66 teclas y rueda, con montaje gasket confirmado. Tri-modo (cable, Bluetooth y 2,4 GHz). La placa sigue sin confirmación.";
  auditedStock("Yunzii AL68","https://www.yunzii.com/products/yunzii-al68-qmk-via-custom-mechanical-keyboard",
    withOverrides([
      ["Black",["#2a2b2d",TH("#858487","#fcfaf4","#232426","#f2f1e9","#858487","#fcfaf4")],group(["enter","space"],"#858487")],
      ["Silver",["#d1d2d3",TH("#f2f1e7","#303237","#42444b","#ededed","#f2f1e7","#303237")],group(["space"],"#f2f1e7")]
    ],[milk2,cocoa,zero]).map(v=>({...v,accEnter:false})));
  auditedStock("Yunzii B75 Pro","https://www.yunzii.com/products/yunzii-b75-pro-mechanical-keyboard",
    withOverrides([
       ["Grey",["#b6b0a7",TH("#e3e0d7","#2b2b2b","#777981","#f2f1eb","#777981","#f2f1eb")],{}],
       ["Black",["#d0d1cf",TH("#292a2d","#eeeeee","#e8e8e7","#282a30","#6c835a","#f2f4eb")],group(controls,"#6c835a")],
       ["Purple",["#bcb2d3",TH("#f5f2f6","#373041","#aba0c7","#2c2634","#c7b9e2","#31263b")],group(controls,"#c7b9e2")],
       ["Dark Gray",["#383b44",TH("#a5a9ae","#202226","#30343c","#f4f4f4","#30343c","#f4f4f4")],{}]
    ],[milk,cocoa,blue]));
  const heart=[..."yuiophjklnm"];
  auditedStock("Yunzii B75 Pro Max","https://www.yunzii.com/products/yunzii-b75-pro-max-qmk-via-knob-tft-screen-wireless-mechanical-keyboard",
    withOverrides([
       ["Beige",["#e9e4d8",TH("#ece6d6","#3a3a3c","#b3becc","#282b30","#b3cde4","#282b30")],group(["space"],"#b3cde4")],
       ["Black",P.carbon,{}],
       ["White Heart",["#f2eeec",TH("#fbf5f3","#624443","#edc0c6","#624443","#e4909a","#3e272e")],group([...heart,"space","left","up","down","right"],"#e4909a")],
       ["Pink Heart",["#e5aabc",TH("#f6dedf","#544248","#edb8c5","#564247","#d77890","#55353d")],{...group(heart,"#d77890"),space:{cap:"#f5eadc",leg:"#55353d"}}]
    ],[candy,milk2,cocoa]));
  const ql=PRESETS.find(p=>p[0]==="Yunzii"&&p[1]==="QL75")[2];
  auditedStock("Yunzii QL75","https://www.yunzii.com/products/yunzii-ql75-retro-typewriter-qmk-via-mechanical-keyboard",
    kbVariants([["Green",[ql.caseColor,ql.theme]],["Pink",["#dda9b6",ql.theme]]],[cocoa,Y("Onyx Tactile","T")],STOCK_ANSI));
  const x85=PRESETS.find(p=>p[0]==="Attack Shark"&&p[1]==="X85")[2],x=x85.sw;
  const gradient=(n,lo,hi)=>factoryRow(n,P.carbon,x,{...STOCK_ANSI,grad:{...x85.grad,c1:lo,c2:hi}},true);
  auditedStock("Attack Shark X85","https://attackshark.com/products/attack-shark-x85",[
    gradient("Gradient Black","#f2f2f2","#1c1d20"),gradient("BlackBerry","#292830","#d880a1"),
    gradient("Gradient Purple","#dec9ec","#5b397a"),
    factoryRow("White Purple",["#eeeff1",TH("#f0eef2","#2b2740","#a3aecb","#292b3d","#b8a4d5","#30263f")],
      x,{...STOCK_ANSI,grad:{...x85.grad,on:false},legendPos:"top",keyOv:{
        ...group(controls,"#b8a4d5"),...group(["f1","f2","f3","f4","f9","f10","f11","f12"],"#f0eef2")
      }},true)
  ]);
}
{
  const P=factoryPalette,source="https://marsgaming.eu/es/teclados/teclado-gaming-mecanico-mk80";
  for(const [suffix,chip,sku] of [["",P.carbon,"MK80"],[" Blanco",P.white,"MK80W"]]){
    const variants=[];
    for(const [market,locale] of [["ES",{std:"iso",lang:"es"}],["US",STOCK_ANSI]])
      for(const [sw,code,type] of [["Rojo","R","L"],["Azul","B","C"],["Marrón","BR","T"]])
        variants.push(stockChoice(sku+code+market,chip[0],chip[1],stockSw("Mars Gaming","Switch "+sw.toLowerCase()+" de serie",type),locale));
    auditedStock("Mars Gaming MK80"+suffix,source,variants)
  }
  auditedStock("Krom Kasic","https://kromgaming.com/teclados/kasic",[
    factoryRow("Negro ES",P.carbon,stockSw("Krom","Rojo de serie"),{std:"iso",lang:"es"})
  ]);
  const edge=PRESETS.find(p=>p[0]==="ATK"&&p[1]==="Edge 75 HE")[2],
    edgeSw=stockSw("ATK","Magnético de serie (modelo no confirmado)","HE");
  const edgePalette=(colors)=>TH(...colors);
  const edgeWhite=edgePalette(["#eeeef0","#31343b","#c9ccd1","#252b33","#83cbd2","#1e3541"]);
  const fkeys=(v,l)=>Object.fromEntries([1,2,3,4,9,10,11,12].map(i=>["f"+i,{cap:v,leg:l}]));
  auditedStock("ATK Edge 75 HE","https://www.atk.store/products/atk-edge-75-he-esports-magnetic-keyboard",[
    factoryRow("Obsidian Black",[edge.caseColor,edge.theme],edgeSw,{...STOCK_ANSI,keyOv:fkeys(edge.theme.alpha,edge.theme.alphaLeg)},true),
    factoryRow("Skyline White",["#eeeff1",edgeWhite],edgeSw,{...STOCK_ANSI,keyOv:fkeys(edgeWhite.alpha,edgeWhite.alphaLeg)},true)
  ]);
  const ak=PRESETS.find(p=>p[0]==="Akko"&&p[1]==="5075B Plus")[2];
  auditedStock("Akko 5075B Plus","https://akkogear.eu/products/black-silver-5075b-plus-mechanical-keyboard",
    kbVariants([["Black & Silver",[ak.caseColor,ak.theme]]],[
      factorySwitch("Akko","V3 Cream Yellow Pro"),factorySwitch("Akko","V3 Cream Blue Pro","T"),
      factorySwitch("Akko","V3 Silver Pro"),factorySwitch("Akko","Dracula"),factorySwitch("Akko","Fairy","SL")
    ],STOCK_ANSI));
}

{
  const P=factoryPalette,Q=(n,t)=>factorySwitch("Keychron",n,t);
  const kk=["#27282a",TH("#77787c","#ffffff","#25262a","#f4f4f4","#ce5c45","#ffffff")];
  const cw=["#eae9e6",TH("#eeeef0","#353637","#ced1d2","#303237","#d35c4a","#ffffff")];
  auditedStock("Keychron V1 (con rueda)","https://www.keychron.com/products/keychron-v1-qmk-via-custom-mechanical-keyboard",[
    ...kbVariants([["Carbon Black",kk],["Frosted Black",["#303138",kk[1]]]],
      [Q("K Pro Red"),Q("K Pro Brown","T"),Q("K Pro Blue","C")],STOCK_ANSI),
    ...kbVariants([["Shell White",cw]],[Q("K Pro Red"),Q("K Pro Brown","T"),Q("K Pro Banana","T")],STOCK_ANSI)
  ]);
  const v1=PRESETS.find(p=>p[0]==="Keychron"&&p[1]==="V1 (con rueda)")[2];
  v1.vars.forEach(v=>{if(v.n.startsWith("Frosted"))v.material="pc"});
  for(const name of ["One 3 Mini","One 3 SF","One 3 TKL","One 3"]){
    const row=(color,pal)=>[
      factorySwitch("Cherry","MX Red"),factorySwitch("Cherry","MX Brown","T"),factorySwitch("Cherry","MX Blue","C"),
      factorySwitch("Cherry","MX Silent Red","SL"),
      ...(color==="Pure White"&&name==="One 3 TKL"?[]:[factorySwitch("Cherry","MX Speed Silver")]),
      ...((color==="Classic Black"&&["One 3 Mini","One 3 TKL"].includes(name))||(color==="Pure White"&&name==="One 3 SF")?
        [factorySwitch("Cherry","MX Black")]:[])
    ].map(sw=>factoryRow(color,pal,sw,STOCK_ANSI));
    auditedStock("Ducky "+name,"https://ducky.global/products/one-3-rgb",
      name==="One 3 TKL"?[...row("Pure White",P.white),...row("Classic Black",P.carbon)]:
        [...row("Classic Black",P.carbon),...row("Pure White",P.white)])
  }
  const mg=PRESETS.find(p=>p[0]==="MonsGeek"&&p[1]==="M1 V5 HE")?.[2];
  if(mg){
    const black=stockSw("Akko","AstroAim","HE"),white=stockSw("Akko","AstroLink","HE");
    const look=mg.lookInfo.replace(/335\s*[x×]\s*146/g,"333 × 146");
    mg.lookInfo=look.replace("La placa no consta: se estima aluminio.","Placa de aluminio.");
    auditedStock("MonsGeek M1 V5 HE","https://www.monsgeek.com/keyboard/m1-v5-he-magnetic-switch-keyboard/",[
      factoryRow("Black Transparent",[mg.caseColor,mg.theme],black,STOCK_ANSI),
      factoryRow("White Transparent",["#e9ebed",TH_GAME_W],white,STOCK_ANSI)
    ])
  }
}
{
  const P=factoryPalette;
  auditedStock("Glorious GMMK 2 65%","https://www.gloriousgaming.com/products/gmmk2",
    kbVariants([["Black",P.carbon],["White",P.white],["Pink",P.pink]],[factorySwitch("Glorious","Fox")],STOCK_ANSI));
  const spec=PRESETS.find(p=>p[0]==="SteelSeries"&&p[1]==="Apex Pro TKL")[2];
  spec.info="Apex Pro TKL (2023): 64 teclas con OmniPoint 2.0 y resto con interruptores rojos fijos. El audio del editor no distingue ambas zonas.";
  const k65=PRESETS.find(p=>p[0]==="Corsair"&&p[1]==="K65 RGB MINI")[2];
  const mxred=factorySwitch("Cherry","MX Red"),speed=factorySwitch("Cherry","MX Speed Silver"),
    silent=factorySwitch("Cherry","MX Silent Red","SL");
  const k100=PRESETS.find(p=>p[0]==="Corsair"&&p[1]==="K100 RGB")[2];
  const opx=stockSw("Corsair","OPX óptico de serie","L",{force:45,pre:1,travel:3.2,stem:"#dedee4"});
  auditedStock("Corsair K100 RGB","https://help.corsair.com/hc/en-us/articles/360050111132-Product-information-K100-RGB-Gaming-Keyboard",
    kbVariants([["Black US",[k100.caseColor,k100.theme]]],[opx,speed],STOCK_ANSI));
  auditedStock("Corsair K65 RGB MINI","https://www.corsair.com/ww/en/p/keyboards/ch-9194010-es/k65-rgb-mini-60-mechanical-gaming-keyboard-cherry-mx-red-black-es-ch-9194010-es",[
    ...kbVariants([["Black US",[k65.caseColor,k65.theme]]],[speed,mxred,silent],STOCK_ANSI),
    factoryRow("Black ES",[k65.caseColor,k65.theme],mxred,{std:"iso",lang:"es"}),
    factoryRow("White US",P.white,speed,STOCK_ANSI)
  ]);
}

const KITS=[{"b":"Zuoya","m":"GMK67 (V2 VIA)","lay":"65+knob","keys":67,"size":"65k","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1c1c1e"],["White","#f2f2f0"],["Sky Blue","#9cc9e6"],["Purple","#9b8ac4"],["Green","#9cc59a"],["Red","#c8433d"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (V2); V1 = software propio","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":true},"foam":["gaskets de Poron","espuma de carcasa"],"price":55.0,"cur":"€","note":"El barebone más barato y popular de AliExpress: 65% con rueda, tri-modo y VIA en la V2 por unos 40-65 €.","src":["https://www.thockking.com/products/gmk67-v2-65-wireless-qmk-mechanical-keyboard","https://www.whatgeek.com/collections/keyboards-for-pc-mac/products/zuoya-gmk67-gasket-triple-mode-gaming-keyboard-diy-kit"],"v":1,"px":0,"pb":"Zuoya GMK67 barebone ~59 $ en tiendas; AliExpress oficial UE ~50-60 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"tw"},"det":"Carcasa de ABS sin tornillos, encajada a presión; knob rotatorio con muesca en la zona superior derecha; switch Win/Mac en la parte trasera del borde superior; patas de goma ajustables; 38x14x4 cm."},
{"b":"Zuoya","m":"GMK81","lay":"75+screen","keys":79,"size":"75s","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1c1c1e"],["White","#f2f2f0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3000,"knob":false,"screen":true,"rgb":"per-key","fw":"VIA","ang":null,"kg":0.87,"front":null,"stab":{"inc":true,"brand":"propios","type":"screw","lube":true},"foam":["Poron en placa","IXPE bajo switches","silicona inferior","espuma de carcasa"],"price":70.0,"cur":"€","note":"75% de 79 teclas con pantalla LCD personalizable en la esquina, sin rueda, y VIA. No existe un 'GMK80': el más parecido es este.","src":["https://www.thockking.com/products/gmk81-75-tri-mode-wireless-mechanical-keyboard-lcd","https://www.whatgeek.com/en-gb/products/zuoya-gmk81-via-supported-gasket-wireless-diy-kit","https://keeb-finder.com/keyboards/compare/zuoya-gmk81-via-supported-gasket-wireless-diy-kit-vs-zuoya-gmk87-gasket-wireless-diy-kit"],"v":1,"px":0,"pb":"WhatGeek 75,99 $ (PVP 99,99 $, agotado); en UE ~65-75 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"","scr":"fr"},"det":"Kit gasket con pantalla LED personalizable (según review de cliente); carcasa de plástico; ubicación de pantalla/puerto no descrita."},
{"b":"Zuoya","m":"GMK87","lay":"TKL+knob","keys":85,"size":"tklk","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1c1c1e"],["White","#f2f2f0"],["Toffee","#a47551"],["Pastel Green","#b5d8b0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3000,"knob":true,"screen":true,"rgb":"per-key","fw":"VIA (wired/2.4G only)","ang":null,"kg":0.96,"front":null,"stab":{"inc":true,"brand":"propios","type":"screw","lube":true},"foam":["espuma sándwich","IXPE bajo switches","espuma de carcasa","tiras gasket"],"price":72.0,"cur":"€","note":"TKL económico con pantalla TFT (GIFs, hora, batería) y rueda metálica; el clásico 'TKL con pantalla' de AliExpress.","src":["https://www.thockking.com/products/gmk87-tkl-80-tri-mode-wireless-mechanical-keyboard","https://auth.kineticlabs.com/products/gmk87-keyboard","https://manuals.plus/asin/B0DY1MY83R","https://keeb-finder.com/keyboards/compare/zuoya-gmk81-via-supported-gasket-wireless-diy-kit-vs-zuoya-gmk87-gasket-wireless-diy-kit"],"v":1,"px":0,"pb":"estimado por serie Zuoya GMK81 (~75 $)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"iw","scr":"fr"},"det":"Carcasa de ABS; pantalla TFT-LCD (muestra modo, batería e imágenes) junto a un knob arriba a la derecha; el manual habla de interruptores de 3 posiciones para modo (USB/BT y 2.4G), posición física no clara. 'indicators' = estado en la pantalla."},
{"b":"Weikav","m":"Nut65","lay":"65","keys":67,"size":"65","mat":"alu","matN":"aluminium","fin":"bead-blasted (220 grit) anodized","col":[["Silver","#c9c9c9"],["Black","#232323"],["Cream","#efe6d2"],["Red","#b5322e"],["Teal","#2f8f8a"],["Pink","#f0bfc8"]],"mount":"gasket","plates":["FR4"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["Poron en placa","IXPE bajo switches","lámina PET","espuma de alta densidad","tiras de silicona"],"price":88.0,"cur":"€","note":"Aluminio CNC 6063 con barra de luz RGB reactiva y apertura sin tornillos; PCB de 1,2 mm con flex cuts o de 1,6 mm rígida a elegir.","src":["https://lumekeebs.com/products/weikav-nut65-wireless-mechanical-keyboard-barebone","https://www.ozokeyboards.com/products/weikav-nut65-mechanical-keyboard-barebone-kit"],"v":1,"px":0,"pb":"Lumekeebs UK 76 £ IVA incl. (~88 €)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"colored","t":0,"ind":"none","e":"auto","f":0,"a":3,"k":"atw"},"det":"Barra de luz RGB de 4 segmentos en el frontal; aluminio CNC 6063 esmerilado; trasera con placa anodizada, piezas decorativas, parches metálicos y compartimento para el receptor; siliconas anti-golpe en las 4 esquinas; 314x113x19.5 mm; modos por Fn (sin switche"},
{"b":"Weikav","m":"Lucky65 V3","lay":"65","keys":67,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["Black","#1f1f1f"],["Silver","#c8c8c8"],["Red","#b3312c"],["Milky White","#f4f1ea"],["Cool White","#eef1f4"],["Milk Powder","#f3d9d6"],["Transparent Black","#3a3a3a"]],"mount":"gasket","plates":["FR4"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":7,"kg":1.2,"front":20.5,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["Poron","IXPE bajo switches","EPDM en carcasa","lámina PET"],"price":85.0,"cur":"€","note":"La V3 es la versión actual del Lucky65 (la V2 añadió apertura sin tornillos y compartimento magnético para el receptor); de los 65% de aluminio con mejor relación calidad-precio.","src":["https://web.archive.org/web/20260701135739/https://www.ozokeyboards.com/products/weikav-lucky65-v3-65-wireless-mechanical-keyboard","https://keebtalk.com/t/in-stock-lucky65-v2-via-qmk-support-screwless-structure-magnetic-receiver-compartment/21398"],"v":1,"px":0,"pb":"kit ~85 $ (Velocifire vía keeb-finder); 105 € parece alto","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"large","wf":"mirror","t":1,"ind":"none","e":"auto","f":20.5,"a":7,"k":"afw"},"det":"Aluminio CNC 6063 con peso trasero tipo 'cristal' grande con logo; ball-catch; colores rojo, plata, crema, rosa, negro y blanco."},
{"b":"Weikav","m":"Nut75","lay":"75+knob","keys":null,"size":"75k","mat":"alu","matN":"aluminium","fin":"bead-blasted (220 grit) anodized","col":[["Black","#232323"],["Silver","#c9c9c9"],["Ice Blue","#bcd9ea"],["Orange","#e07a2e"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":10000,"knob":true,"screen":false,"rgb":"side light","fw":"driver web propio (sin VIA; solo cable y 2,4 GHz)","ang":null,"kg":1.575,"front":19,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["5 capas de espuma (Poron/IXPE)"],"price":120.0,"cur":"€","note":"75% de aluminio con rodillo de volumen, barras de luz RGB reactivas a la música, trasera de cristal templado o 'chiseled wave' y polling de 8 kHz. Batería de 10000 mAh (5000 mAh en la versión Black Glass); peso 1,575 kg según tienda (no aclara si montado).","src":["https://milktooth.com/products/weikav-nut75-black-glass","https://lumekeebs.com/products/weikav-nut75-mechanical-keyboard","https://www.ozokeyboards.com/products/nut75-75-custom-mechanical-keyboard","https://keeb-finder.com/keyboards/weikave-nut-75-barebones-keyboard-kit"],"v":1,"px":0,"pb":"129 $ escalado con la relación precio UE/USD del Nut65","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"glass","wf":"mirror","t":1,"ind":"none","e":"auto","f":19,"a":0,"k":"w"},"det":"Aluminio CNC 6063 anodizado/chorreado; trasera de cristal templado (variantes silver/ice blue/black glass); rueda metálica de volumen (roller) en lugar de knob; ball-catch + pogo pins."},
{"b":"MonsGeek","m":"M1 V5 VIA","lay":"75+knob","keys":82,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Dark Night","#2a2b2e"],["Moonlight White","#d9dade"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.75,"front":null,"stab":{"inc":true,"brand":"Akko/MonsGeek (TPU double-shot)","type":"plate","lube":true},"foam":["Poron en placa","IXPE bajo switches","espuma de carcasa"],"price":142.79,"cur":"€","note":"El 75% de aluminio de referencia en presupuesto, ahora tri-modo con 8000 mAh y VIA; trae stabs de placa montados y además un juego screw-in.","src":["https://akkogear.eu/products/monsgeek-m1-v5-via-diy-kit","https://monsgeek.eu/de/products/monsgeek-m1-v5-via-custom-mechanical-keyboard","https://mkbguide.com/blog/best-chinese-custom-keyboard-kits"],"v":1,"px":1,"pb":"monsgeek.eu/akkogear.eu DIY Kit, IVA incl. (versión US Series en oferta 71,39 €)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":6,"k":"abt"},"det":"Aluminio con pintura mate en spray; knob grande arriba a la derecha; biseles finos; sin patas; switch Mac/Win oculto bajo la tecla Caps Lock; sin branding visible."},
{"b":"MonsGeek","m":"M1W V3","lay":"75+knob","keys":82,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Dark Night","#2a2b2e"],["Moonlight White","#d9dade"],["Lilac Purple","#b9a6d6"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio (MonsGeek Cloud Driver); VIA en versión 'M1W V3 VIA'","ang":null,"kg":1.85,"front":null,"stab":{"inc":true,"brand":"MonsGeek (purple) + TPU double-shot extra","type":"plate","lube":true},"foam":["Poron en placa","IXPE bajo switches","Poron en carcasa"],"price":118.99,"cur":"€","note":"Versión inalámbrica del M1 con 6000 mAh; incluye cinta y almohadillas de teflón para el Force Break mod.","src":["https://monsgeek.eu/products/monsgeek-m1w-v3-diy-kit","https://monsgeek.eu/products/monsgeek-m1w-v3-via"],"v":1,"px":1,"pb":"monsgeek.eu M1W V3 DIY Kit desde 118,99 € IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},"det":"Aluminio; knob 'flotante' (no toca la carcasa) arriba a la derecha; switch de sistema de 3 posiciones bajo la tecla Caps; 335x146 mm."},
{"b":"MonsGeek","m":"M3W","lay":"TKL","keys":87,"size":"tkl","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232323"],["Silver","#cfcfcf"],["Purple","#a58fcf"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":false,"screen":false,"rgb":"per-key","fw":"software propio (MonsGeek Driver)","ang":null,"kg":2,"front":null,"stab":{"inc":true,"brand":"Akko","type":"screw","lube":true},"foam":["espuma de placa","espuma de carcasa","IXPE bajo switches"],"price":154.69,"cur":"€","note":"TKL de aluminio de 2 kg con stabs screw-in Akko (vienen sin montar) y PCB de 1,2 mm; ojo, sin VIA.","src":["https://monsgeek.eu/products/monsgeek-m3w-diy-kit","https://pccasegear.com/products/65611/monsgeek-m3w-hot-swappable-barebone-keyboard-silver"],"v":1,"px":1,"pb":"monsgeek.eu M3W DIY Kit, IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},"det":"TKL de aluminio CNC (negro, plata, morado) con acento dorado; switch Mac/Win bajo la tecla Caps; 366x146x34 mm."},
{"b":"MonsGeek","m":"M5W","lay":"100","keys":108,"size":"100","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232323"],["Silver","#cfcfcf"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":6000,"knob":false,"screen":false,"rgb":"per-key","fw":"software propio (MonsGeek Driver)","ang":null,"kg":2.4,"front":null,"stab":{"inc":true,"brand":"MonsGeek + extra screw-in set","type":"plate","lube":true},"foam":["Poron en placa","Poron en carcasa","IXPE bajo switches"],"price":161.83,"cur":"€","note":"Uno de los pocos barebones 100% de aluminio asequibles (2,4 kg); figura como descatalogado en la tienda EU.","src":["https://monsgeek.eu/products/monsgeek-m5w-keyboard-diy-kit","https://www.monsgeek.com/blog/monsgeek-m5ampm5w-series-a-heavyweight-full-sized-barebones-keyboard-for-customization/"],"v":1,"px":1,"pb":"monsgeek.eu M5W DIY Kit desde 161,83 € IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"tr","e":"auto","f":0,"a":0,"k":"it"},"det":"100% de aluminio; 3 LEDs laterales (Num, Caps, batería baja) sobre el bloque numérico; modos por Fn."},
{"b":"MonsGeek","m":"M7W","lay":"65","keys":68,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232323"],["Silver","#cfcfcf"],["Purple","#a58fcf"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":5000,"knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.65,"front":null,"stab":{"inc":true,"brand":"MonsGeek Purple V2 + TPU double-shot extra","type":"plate","lube":true},"foam":["Poron en placa","IXPE bajo switches","espuma de carcasa","lámina PET"],"price":142.79,"cur":"€","note":"65% de aluminio con VIA y 5000 mAh; la tienda lo etiqueta como '65% Alice' pero es un 65% normal de 68 teclas.","src":["https://monsgeek.eu/products/monsgeek-m7w-diy-kit","https://www.whatgeek.com/en-gb/products/monsgeek-m7w-aluminum-cnc-wireless-diy-kit"],"v":1,"px":1,"pb":"monsgeek.eu M7W DIY Kit, IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"t"},"det":"65% de aluminio (morado, negro, plata) con acento dorado; switch de sistema de 3 posiciones bajo la tecla Caps."},
{"b":"Akko","m":"MOD007 V3","lay":"65+knob","keys":67,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["White","#f2f2f0"],["Space Gray","#5a5b63"]],"mount":"gasket","plates":["PC","FR4"],"hs":"5-pin","leds":"sin LEDs","flex":true,"conn":"cable","bat":"n/a","knob":true,"screen":false,"rgb":"none","fw":"VIA","ang":null,"kg":1.9,"front":null,"stab":{"inc":true,"brand":"Akko (POM housing, POM+TPU stems)","type":"plate","lube":true},"foam":["Poron en placa","Poron en carcasa","silicona"],"price":184.44,"cur":"€","note":"MOD007 V3: 65% de aluminio solo por cable, sin RGB, PCB ENIG con flex cuts por tecla, encoder ya soldado y placas PC + FR4 incluidas; admite también stabs screw-in.","src":["https://pccasegear.com/products/65610/akko-mod007-v3-via-hot-swappable-barebone-keyboard-white","https://akkogear.eu/collections/metal-diy-barebone-kit","https://akkogear.eu/es/products/mod-007-v3-via-diy-kit"],"v":1,"px":1,"pb":"akkogear.de MOD007 V3 VIA DIY Kit 178,49–184,44 € IVA incl. (agotado)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":5,"k":"aw"},"det":"Aluminio CNC, anodizado tricolor; knob clicable arriba a la derecha; peso de aluminio personalizado con grabado; 333x141x33 mm; sin patas."},
{"b":"Leobog","m":"Hi75","lay":"75+knob","keys":81,"size":"75k","mat":"alu","matN":"aluminium","fin":"powder coat","col":[["Black","#232323"],["Milk Tea","#d8c3a5"],["White","#f2f2f0"],["Silver","#c9c9c9"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"cable","bat":"n/a","knob":true,"screen":false,"rgb":"per-key","fw":"software propio (driver LEOBOG, sin VIA)","ang":null,"kg":1.23,"front":21,"stab":{"inc":true,"brand":"propios","type":"plate","lube":true},"foam":[],"price":59.0,"cur":"€","note":"El 75% de aluminio (fundido, no CNC) más barato del mercado, solo cable; peso 1,23 kg montado según reseña. Si se quiere inalámbrico existe el Hi75C Pro.","src":["https://web.archive.org/web/20260613050500/https://www.thockking.com/products/leobog-hi75-wireless-75-mechanical-keyboard","https://www.ozokeyboards.com/products/leobog-hi75c-aluminum-gasket-mount-keyboard-barebone-kit","https://aphnetworks.com/reviews/leobog-hi75","https://aphnetworks.com/reviews/leobog-hi75/2"],"v":1,"px":0,"pb":"Hi75 barebone PVP 54 $ en Amazon US (oferta 46 $); ~55-60 € en UE","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":21,"a":0,"k":""},"det":"Aluminio pintado; incluye pegatinas metálicas para la marca LEOBOG, el puerto USB-C y los indicadores de luz (las pega el usuario); 330x135x45 mm."},
{"b":"KiiBOOM","m":"Phantom 81 V2","lay":"75+knob","keys":82,"size":"75k","mat":"acr","matN":"acrylic","fin":"transparent","col":[["Clear-Purple","#c9b8e8"],["Clear-Pink","#f2c4d6"],["Clear-Blue","#b9d6f0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":1.5,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":null},"foam":[],"price":115.0,"cur":"€","note":"Carcasa de acrílico totalmente transparente con PCB de color y detalles dorados; la estrella de los teclados 'cristal'.","src":["https://web.archive.org/web/20250911162055/https://epomaker.com/products/kiiboom-phantom-81-v2","https://www.techwalls.com/kiiboom-phantom-81-v2-mechanical-keyboard-review","https://thinkcomputers.org/kiiboom-phantom-81-v2-review/"],"v":1,"px":0,"pb":"montado 159 $ en Epomaker; barebone estimado ~40 $ menos","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},"det":"Carcasa totalmente transparente (se ve la PCB desde abajo); RGB muy brillante; keycaps transparentes brillantes."},
{"b":"KiiBOOM","m":"Loop65","lay":"65+knob","keys":66,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black/Grey","#3a3b3e"],["Purple/Pink","#c9a3d4"]],"mount":"gasket","plates":["FR4"],"hs":"5-pin","leds":"LEDs sur","flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.5,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":null},"foam":["Poron sándwich","IXPE bajo switches","lámina PET","espuma de placa","espuma de PCB","Poron inferior"],"price":95.0,"cur":"€","note":"Carcasa de aluminio modular de seis piezas con laterales bicolor intercambiables y una pila de espumas muy completa.","src":["https://kbd.news/KiiBOOM-LOOP65-review-2653.html"],"v":1,"px":0,"pb":"estimado por serie KiiBOOM (barebone 65% aluminio ~99 $)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Carcasa de aluminio CNC en 6 piezas (top, bottom y paneles laterales a cada lado), bicolor (negro/gris o morado/rosa); encoder arriba a la derecha; 322x114x45 mm."},
{"b":"Epomaker","m":"TH80 Pro","lay":"75+knob","keys":80,"size":"75k","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#232323"]],"mount":"gasket","plates":["acero"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":null,"front":23,"stab":{"inc":true,"brand":"propios","type":"plate","lube":true},"foam":["espuma de carcasa","espuma de PCB"],"price":69.0,"cur":"€","note":"Barebone plástico tri-modo muy barato y famoso; sólo ANSI y sin VIA (software propio).","src":["https://web.archive.org/web/20250501000737/https://epomaker.com/products/epomaker-th80-kit","https://www.parkablogs.com/content/epomaker-th80-v2-pro-keyboard-review"],"v":1,"px":0,"pb":"Epomaker TH80 Pro Kit 65,99 $ (sin IVA) → ~69 € con IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":23,"a":0,"k":"tw"},"det":"Carcasa de plástico; knob redondo de volumen arriba; botón de encendido y compartimento para el dongle en la parte inferior; patas de dos niveles."},
{"b":"Feker","m":"IK75 Pro","lay":"75+knob","keys":null,"size":"75k","mat":"abs","matN":"plastic","fin":null,"col":[["White","#f2f2f0"],["Black","#232323"]],"mount":"gasket","plates":["PC","acero"],"hs":"5-pin","leds":null,"flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":10000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":0.85,"front":null,"stab":{"inc":true,"brand":"propios","type":null,"lube":true},"foam":["espuma EVA","Poron"],"price":57.0,"cur":"€","note":"Barebone de plástico tri-modo muy barato que se vende de verdad como kit; trae placa PC y de acero, 3 capas de espuma y dos baterías que suman 10000 mAh.","src":["https://www.whatgeek.com/en-gb/products/feker-ik75-pro-3-mode-diy-kit","https://keeb-finder.com/keyboards/compare/feker-ik75-pro-3-mode-diy-kit-vs-keychron-k6-pro-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"barebone ~59 $; estimado AliExpress/Amazon UE","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"w"},"det":"Carcasa de PC (policarbonato) con knob de volumen/play; 82 teclas; 0.85 kg."},
{"b":"CIDOO","m":"V65 V2","lay":"65+knob","keys":66,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Green","#a9c9a4"],["Blue","#a9c6e3"],["Pink","#f2c4d6"],["White","#f2f2f0"]],"mount":"gasket","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable + BT","bat":3000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":1.32,"front":null,"stab":{"inc":true,"brand":"propios","type":"plate","lube":null},"foam":["Poron en placa","Poron en carcasa","PE PCB foam"],"price":75.0,"cur":"€","note":"65% de aluminio CNC con rueda y VIA en colores pastel; es solo cable + Bluetooth (no tiene 2,4 GHz).","src":["https://jlitebn.com/products/cidoo-v65-v2-barebones-blue","https://ctrlshiftstore.com/products/cidoo-v65-pro-barebone-kit","https://landingpad.shop/products/v65-keyboard-diy-kit"],"v":1,"px":0,"pb":"estimado por serie CIDOO (V65 Pro barebone ~120 $, V65 V2 bastante más barato)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Marco de aluminio CNC con acabado en pintura en polvo; 35x14x4 cm."},
{"b":"KBDfans","m":"Tofu65 2.0","lay":"65","keys":68,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["Black","#1c1c1e"],["White","#f2f2f0"],["Gray","#8a8d91"],["Silver","#c9cacc"],["Burgundy Red","#6d1f2b"],["Pine Green","#2f4a3a"],["Lavender","#b9a7d6"],["Klein Blue","#002fa7"]],"mount":"top mount / gasket (silicone bowl o silicone socks) — 3 estilos","plates":["PC","aluminio","FR4","fibra de carbono"],"hs":"hotswap (tipo de pin no especificado) o no (solder); PCB hotswap 1,2 mm flex-cut con RGB per-key","leds":null,"flex":true,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":7,"kg":1.7,"front":18.5,"stab":{"inc":true,"brand":"Cherry-style (KBDfans)","type":"screw","lube":null},"foam":["espuma de carcasa","espuma de PCB","EVA bajo switches"],"price":202.0,"cur":"€","note":"El clásico 65% de aluminio, ahora con 3 estilos de montaje (top/gasket bowl/socks) y barra de peso de latón; precio = kit 133 USD + PCB hotswap flex-cut 55 USD. La PCB se compra aparte (KBDfans: +55 $ hot-swap o +50 $ solder).","src":["https://kbdfans.com/products/tofu65-2-0","https://divinikey.com/products/kbdfans-tofu65-2-0-keyboard-kit","https://web.archive.org/web/20240910213919/https://keebsforall.com/products/kbdfans-tofu65-2-0-keyboard-kit","https://kbdfans.com/products/tofu65-2-0-pcb"],"v":1,"px":0,"pb":"188 $ (Divinikey 175–205 $) sin IVA → +21% IVA importación","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"brushed","t":0,"ind":"none","e":"auto","f":18.5,"a":7,"k":"afw"},"det":"Aluminio anodizado o con E-coating; barra de peso de latón chorreado con E-coating transparente (no está claro si queda a la vista); patas de silicona que tapan los tornillos; trasera 32.5 mm; 313.7x115.7 mm.","caseOnly":1,"parts":[["Kit (carcasa, placa, stabs y espumas)",143],["PCB hot-swap flex-cut",59]]},
{"b":"KBDfans","m":"KBD67 Lite R4","lay":"65","keys":68,"size":"65","mat":"abs","matN":"plastic","fin":null,"col":[["Black","#1e1e1e"],["White","#f4f4f2"],["Transparent","#dfe6ea"],["Flamingo Pink","#f4a6b8"],["Bonnie Cream","#efe3c8"],["Steel Gray","#6e747a"],["Vivid Violet","#8a5cc7"],["Powder Blue","#a9c6e3"]],"mount":"gasket","plates":["PC"],"hs":"hotswap Kailh (tipo de pin no especificado)","leds":null,"flex":false,"conn":"cable (también versión Bluetooth 4.0, batería no incluida)","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA (wired); TMK con soporte VIA (BT)","ang":6,"kg":null,"front":null,"stab":{"inc":true,"brand":"Cherry","type":"screw","lube":null},"foam":["espuma inferior","silicona","pegatinas de espuma para stabs"],"price":117.0,"cur":"€","note":"El kit económico de referencia: carcasa ABS con placa PC inyectada y sonido 'thocky' por poco dinero; ojo, KBDfans lo marca como descontinuado.","src":["https://kbdfans.com/products/kbd67lite","https://divinikey.com/products/kbdfans-kbd67-lite-mechanical-keyboard-diy-kit","https://cultists.network/?p=7934"],"v":1,"px":0,"pb":"KBDfans 109 $ (Divinikey 118,95 $) sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":6,"k":"aw"},"det":"Carcasa de ABS (superior e inferior) en muchos colores, incluido transparente."},
{"b":"KBDfans","m":"KBD75 V3.1","lay":"75","keys":84,"size":"75","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Grey","#7d8085"],["Light Blue","#a9c8e6"],["Pine Green","#2f4a3a"],["Burgundy","#6d1f2b"],["Deep Blue","#1f2f5a"],["Purple","#6c4f93"]],"mount":"top mount","plates":["aluminio","PC (aparte)","latón (aparte)"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":null,"flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"side light","fw":"","ang":7,"kg":null,"front":null,"stab":{"inc":true,"brand":"Cherry-style","type":"screw","lube":null},"foam":["espuma de PCB","espuma de carcasa"],"price":212.0,"cur":"€","note":"75% de aluminio con capa intermedia de acrílico iluminada en RGB, un clásico de KBDfans.","src":["https://mechanicalkeyboards.com/products/kbdfans-kbd75-v31-grey-barebones-75-diy-keyboard-kit","https://keeb-finder.com/keyboards/kbdfans-kbd75-v31-grey-barebones-75-diy-keyboard-kit","https://keebsforall.com/products/kbdfans-kbd75-mechanical-keyboard-kit"],"v":1,"px":0,"pb":"KBDfans 197 $ sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":7,"k":"a"},"det":"Carcasa de aluminio top-mount con capa intermedia de acrílico iluminada con RGB (franja de luz lateral)."},
{"b":"KBDfans","m":"Tiger Lite","lay":"TKL","keys":87,"size":"tkl","mat":"abs","matN":"plastic","fin":"plástico ABS inyectado (sin acabado especial)","col":[["Black","#1e1e1e"],["White","#f4f4f2"],["Pink","#f2b6c6"],["Steel Gray","#6e747a"],["Transparent White","#e6eaec"],["Transparent Ink","#3a3f4a"],["Transparent Green","#9fd8b5"],["Transparent Purple","#b7a3dc"]],"mount":"leaf spring + gasket (silicone socks)","plates":["PC"],"hs":"hotswap (tipo de pin no especificado)","leds":"solo underglow","flex":true,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"underglow","fw":"QMK","ang":7,"kg":null,"front":17.5,"stab":{"inc":true,"brand":"Cherry-style (con shims)","type":"screw","lube":null},"foam":["espuma de carcasa","espuma de PCB","pads bajo switches","tape mod"],"price":139.0,"cur":"€","note":"TKL de ABS barato con montaje leaf spring y PCB flex-cut 1.2 mm; trae hasta tape mod y funda.","src":["https://web.archive.org/web/20240809210527/https://kbdfans.com/products/kbdfans-tiger-lite-keyboard-kit","https://divinikey.com/products/kbdfans-tiger-lite-tkl-keyboard-kit","https://web.archive.org/web/20260402020715/https://drop.com/buy/kbdfans-tiger-lite-80-mechanical-keyboard-kit/","https://kineticlabs.com/keyboards/kbdfans/kbdfans-tiger-lite-mechanical-keyboard"],"v":1,"px":0,"pb":"KBDfans 129 $ sin IVA → +21% IVA (en lista de espera)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":17.5,"a":7,"k":"fw"},"det":"TKL con carcasa de ABS inyectado en varios colores; 358x134x31.9 mm."},
{"b":"Keychron","m":"Q1 Max (Barebone)","lay":"75+knob","keys":null,"size":"75k","mat":"alu","matN":"aluminium","fin":"sandblasted + polished (CNC 6063)","col":[["Carbon Black","#2b2b2d"],["Shell White","#e9e7e2"],["Purple","#6c5a8e"]],"mount":"gasket (double-gasket)","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":1.724,"front":20.7,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":["espuma absorbente","IXPE bajo switches","lámina PET","látex","almohadilla inferior","espuma de carcasa"],"price":204.0,"cur":"€","note":"75% de aluminio CNC tri-mode con doble gasket y 4000 mAh; peso 1724 g es del montado completo.","src":["https://www.keychron.com/collections/custom-keyboards/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard","https://www.keychron.com.es/products/keychron-q1-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"keychron.com desde 189,99 $ (barebone) sin IVA → ~204 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":2,"ind":"none","e":"auto","f":20.7,"a":5.2,"k":"abft"},"det":"Aluminio CNC 6063 pulido y chorreado; knob en la esquina superior derecha; dos switches traseros (2.4G/BT/cable y Win/Mac); sin patas ajustables; trasera 31.8 mm; 327.5x145 mm."},
{"b":"Keychron","m":"Q2 Pro (Barebone)","lay":"65+knob","keys":null,"size":"65k","mat":"alu","matN":"aluminium","fin":"anodized + sandblasted","col":[["Carbon Black","#2b2b2d"],["Silver Grey","#b8babd"],["Shell White","#e9e7e2"]],"mount":"gasket (double-gasket)","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"cable + Bluetooth 5.1 (sin 2.4G)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":6.5,"kg":1.489,"front":21,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":["espuma absorbente","espuma de carcasa"],"price":193.0,"cur":"€","note":"65% de aluminio con knob y Bluetooth (no tiene 2.4G); peso 1489 g del montado completo.","src":["https://keychron.com/products/keychron-q2-pro-qmk-via-wireless-custom-mechanical-keyboard","https://divinikey.com/products/keychron-q2-pro-wireless-65-keyboard","https://www.pbtech.com/pacific/product/KEYKCH1341/Keychron-Q2P-B1-65-Barebone-RGB-Carbon-Black-QMKVI"],"v":1,"px":0,"pb":"179 $ → ~193 € IVA ES; MaxGaming (IVA 25%) lo vende a 219 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":21,"a":6.5,"k":"abf"},"det":"Aluminio CNC pulido, anodizado y chorreado; knob de aluminio; sin branding llamativo; trasera 34.8 mm; patas de 2.7 mm; solo BT + cable."},
{"b":"Keychron","m":"V1 Max (Barebone)","lay":"75+knob","keys":null,"size":"75k","mat":"abs","matN":"plastic","fin":"n/a","col":[["Carbon Black","#2b2b2d"]],"mount":"gasket","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":3.5,"kg":0.77,"front":21.5,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":["espuma absorbente"],"price":102.0,"cur":"€","note":"El tri-mode más barato de Keychron: ABS, gasket, QMK y 4000 mAh; patas con 3 ángulos (3.5/7.1/9.5°). Barebone desde 94,99 USD (a veces rebajado a 75,99); 770 g es el peso montado.","src":["https://pccasegear.com/products/64796/keychron-v1-max-wireless-mech-keyboard-carbon-black-red-switch","https://www.pbtech.com/pacific/product/KEYKCH1349/Keychron-V1M-Z4-75-Barebone-RGB-Carbon-Black-QMKVI","https://web.archive.org/web/20260516172423/https://keychron.fr/fr/products/keychron-v1-max-qmk-via-clavier-mecanique-personnalise-sans-fil","https://www.keychron.com/products/keychron-v1-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"94,99 $ sin IVA → ~102 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":21.5,"a":3.5,"k":"afw"},"det":"Carcasa de ABS; knob; patas ajustables (3.5°, 7.1° o 9.5°); trasera 29.4 mm."},
{"b":"Keychron","m":"Q3 Pro (Barebone)","lay":"TKL+knob","keys":null,"size":"tklk","mat":"alu","matN":"aluminium","fin":"anodized + sandblasted","col":[["Carbon Black","#2b2b2d"],["Silver Grey","#b8babd"],["Shell White","#e9e7e2"],["Olive Green","#5f6b4a"]],"mount":"gasket (double-gasket)","plates":["PC"],"hs":"3-pin y 5-pin","leds":"LEDs sur","flex":null,"conn":"cable + Bluetooth 5.1 (sin 2.4G)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":1.762,"front":19.7,"stab":{"inc":true,"brand":"Keychron","type":"screw","lube":null},"foam":[],"price":198.0,"cur":"€","note":"TKL de aluminio con knob y Bluetooth; existe versión con y sin knob.","src":["https://www.keychron.com/products/keychron-q3-pro-qmk-via-wireless-custom-mechanical-keyboard","https://pccasegear.com/products/63591/keychron-q3-pro-wireless-rgb-barebone-keyboard-barebone-black"],"v":1,"px":0,"pb":"estimado por serie Q Pro (~184 $ barebone) → IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":19.7,"a":5.2,"k":"af"},"det":"TKL de aluminio CNC 6063 anodizado y chorreado; la versión SE tiene knob algo descentrado; trasera 32.6 mm."},
{"b":"Glorious","m":"GMMK Pro (Barebone 75%)","lay":"75+knob","keys":82,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black Slate","#2a2c30"],["White Ice","#e8e9eb"]],"mount":"gasket","plates":["aluminio","PC","latón"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable","bat":"n/a","knob":true,"screen":false,"rgb":"per-key","fw":"Glorious CORE + compatible QMK/VIA","ang":6,"kg":1.5,"front":null,"stab":{"inc":true,"brand":"Glorious GOAT","type":"screw","lube":true},"foam":["espuma de carcasa"],"price":129.0,"cur":"€","note":"El 75% que popularizó los kits gasket de aluminio con knob y RGB lateral; placa de aluminio de serie.","src":["https://gloriousgaming.com/en-de/products/glorious-gmmk-pro-75-barebone-black","https://www.pccasegear.com/products/52451/glorious-gmmk-pro-75-barebone-keyboard-black-slate","https://switchandclick.com/gmmk-pro/"],"v":1,"px":0,"pb":"modelo antiguo, PVP UE 169,99 € pero hoy rebajado; el sucesor GMMK 3 Pro está a 58 €","look":{"b":"none","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":6,"k":"au"},"det":"Aluminio CNC (negro o White Ice); knob metálico intercambiable (plata/dorado); difusores de luz laterales; 75% con bloques separados; sin patas; 332x135x32 mm; logo grande mecanizado en la base."},
{"b":"Glorious","m":"GMMK 3 Pro (Barebones 75%)","lay":"75+knob","keys":null,"size":"75k","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#232427"],["Silver","#c4c6c9"]],"mount":"gasket (sistema modular)","plates":[],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable + inalámbrico (Glorious no detalla si 2.4G y/o Bluetooth)","bat":null,"knob":true,"screen":false,"rgb":"per-key","fw":"Glorious CORE","ang":null,"kg":null,"front":null,"stab":{"inc":null,"brand":null,"type":null,"lube":null},"foam":["espuma absorbente"],"price":57.9,"cur":"€","note":"Sucesor modular del GMMK Pro (65/75/100%) con inalámbrico y placa personalizable desde la web de Glorious.","src":["https://gloriousgaming.com/products/gmmk-3-pro-barebones-keyboard","https://www.gloriousgaming.com/en-uk/products/gmmk-3-pro-barebones-keyboard","https://gstylemag.com/2025/12/16/glorious-gmmk-3-pro-review/","https://gloriousgaming.com/en-fr/products/gmmk-3-pro-barebones-keyboard","https://gloriousgaming.com/products/gmmk-3-pro-prebuilt-wireless-keyboard"],"v":1,"px":1,"pb":"Caseking 57,90 € IVA incl. (antes 68,90 €, liquidación)","look":{"b":"tr","bs":"silver","bt":"","u":"center","w":"none","wf":"mirror","t":2,"ind":"none","e":"round","f":19,"a":0,"k":"beftu"},"det":"Aluminio CNC anodizado de formas curvas; knob y badge intercambiable arriba a la derecha; difusores RGB en los laterales; parte baja de la carcasa sobresale hacia atrás; logo grande mecanizado en la base."},
{"b":"Wuque Studio","m":"Zoom65 V3","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"electrostatic spray / e-coat (Klein Blue, Scarlet Red, E-White) / anodized (SE)","col":[["E-White","#eeeeea"],["Klein Blue","#002fa7"],["Scarlet Red","#b3202a"]],"mount":"multi-mount (7 sistemas incluidos)","plates":["PC","fibra de carbono","POM"],"hs":"hotswap (tipo de pin no especificado)","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":null,"knob":false,"screen":true,"rgb":"per-key","fw":"QMK/VIA","ang":6.5,"kg":null,"front":null,"stab":{"inc":true,"brand":null,"type":"screw","lube":null},"foam":["kit de Poron"],"price":191.0,"cur":"€","note":"65% de aluminio con pantalla LCD, tri-mode, PCB hotswap RGB, 7 sistemas de montaje y PCB a elegir (1.2 mm flex-cut o 1.6 mm sin flex-cut); 2 baterías y stabs 5+1 incluidos.","src":["https://keebsforall.com/products/zoom65-v3-by-meletrix","https://cannonkeys.com/products/zoom65-v3-keyboard"],"v":1,"px":0,"pb":"Computer Orbit EU: base kit 164,95–176,95 € (sin plate) + plate ~26 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"pvd","t":1,"ind":"none","e":"auto","f":0,"a":6.5,"k":"aw"},"det":"Aluminio; peso trasero externo (PVD negro en carcasas negras, E-White en blancas, anodizado dorado en el resto); módulo LCD por defecto; luz trasera opcional (tail light esmerilada o roja); altura de 'frente/frente superior' 22.33 mm; 324.4x117.9x34 mm."},
{"b":"Wuque Studio","m":"Zoom75 TIGA","lay":"75+screen","keys":null,"size":"75s","mat":"alu","matN":"aluminium","fin":"electrostatic spray (Acustatic) / anodized","col":[["Black","#1f1f21"],["White","#f2f2ef"],["E-White","#eeeeea"],["Milk Tea","#d9c3a5"],["Forest Green","#2f4f3a"],["Grape Purple","#5b3a73"],["Gunmetal Gray","#4a4d52"],["Sky Blue","#8fc1e6"]],"mount":"top mount / O-ring partido / barra de silicona / partículas de gel de sílice","plates":[],"hs":"hotswap (tipo de pin no especificado)","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":true,"rgb":"none","fw":"QMK/VIA","ang":6.5,"kg":null,"front":17.57,"stab":{"inc":null,"brand":null,"type":null,"lube":null},"foam":["Poron (soft)","cork sandwich (crisp)","classic foam (standard)"],"price":231.0,"cur":"€","note":"75% con rueda de scroll, pantalla 60 FPS intercambiable por badge, batería de 8000 mAh y 4 montajes; PCB 1.2 mm flex-cut o 1.6 mm sin flex-cut; 200-215 USD según color.","src":["https://cannonkeys.com/products/zoom75-tiga-keyboard","https://keebsforall.com/products/pre-order-zoom75-tiga"],"v":1,"px":0,"pb":"215 $ → +IVA; Zoom75 EE en Computer Orbit EU 244,95 €","look":{"b":"back","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":17.57,"a":6.5,"k":"abf","scr":"fr"},"det":"Aluminio CNC; módulo con pantalla grande + knob tipo rueda (intercambiable por badge o teclas); zona de badge sobre el puerto USB; diseño trasero 'Dual-Wing' con aletas personalizables; peso externo opcional; ancho 323.77 mm."},
{"b":"Qwertykeys","m":"QK65 v2","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / spray / PVD (peso)","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Navy","#24314f"],["Champagne","#d8c3a0"],["Ice Blue","#a8cde3"],["Lilac","#c3b1db"],["Pink","#f2b9c8"],["Retro White","#ece6d6"]],"mount":"gasket (silicone gaskets)","plates":[],"hs":"hotswap (tipo de pin no especificado) / opción HE","leds":null,"flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":false,"screen":true,"rgb":"side light","fw":"software propio (el PCB tri-mode NO es QMK/VIA)","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["espuma de carcasa","lámina PE","espuma de PCB"],"price":188.0,"cur":"€","note":"65% de aluminio con pantalla y tira LED frontal; 2 baterías de 2200 mAh. Su PCB tri-mode no es QMK.","src":["https://web.archive.org/web/20251121133718/https://www.qwertykeys.com/products/qk65-v2","https://web.archive.org/web/20251121133809/https://www.qwertykeys.com/products/qk65v2-classic","https://milktooth.com/catalog/item/qwertykeys-qk65v2-0393-first-light-anodised-case"],"v":1,"px":0,"pb":"QK65 V2 Classic 175 $ (Dangkeebs) sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Carcasa de 3 piezas (top, bottom y peso); acabados anodizados o en spray con purpurina; incluye set de badges; patas de goma grises y blancas."},
{"b":"Qwertykeys","m":"QK75N","lay":"75+screen","keys":null,"size":"75s","mat":"alu","matN":"aluminium","fin":"anodized / e-coat (electroforesis) / PVD","col":[["Circuit - Anodized Silver","#c4c6c9"],["Circuit - Anodized Black","#1f1f21"],["Retro (Cream/Red)","#ece2c8"],["Meow (Blue/Pink)","#8fb6e0"],["Smile (Green/Yellow)","#8cc49a"],["Mystery (Navy/Purple)","#26305a"]],"mount":null,"plates":[],"hs":"hotswap (no verificado)","leds":null,"flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":true,"screen":true,"rgb":"none","fw":"software propio (QK software; tri-mode NO es QMK/VIA)","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":[],"price":210.0,"cur":"€","note":"75% con pantalla, knob rotatorio y badge en todas las versiones, 2 baterías de 2200 mAh; muchos colorways temáticos bicolor.","src":["https://web.archive.org/web/20251124193317/https://www.qwertykeys.com/products/qk75n","https://milktooth.com/catalog/item/qwertykeys-qk-qk75n-0699-circuit-anodized-silver"],"v":1,"px":0,"pb":"195 $ sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"k":"","scr":"fr"},"det":"75% de aluminio anodizado (p. ej. Circuit - Anodized Silver); no se encontró descripción del exterior."},
{"b":"Qwertykeys","m":"Neo65 Core Plus","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / spray","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Burgundy","#6d1f2b"],["Heather Purple","#8a77a6"],["Titanium Grey","#6f7377"],["Teal","#2f7a7a"],["Jade","#5f9f84"],["Slate Blue","#4f6688"]],"mount":"O-ring / PCB gasket (doble sistema)","plates":["fibra de carbono","aluminio","PP"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":false,"conn":"cable o tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":false,"screen":false,"rgb":"none","fw":"VIA","ang":7,"kg":1.34,"front":18.1,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["lámina PE","espuma de PCB","Poron en carcasa"],"price":113.0,"cur":"€","note":"El 65% de aluminio unibody más barato de los buenos: 75 USD con PCB y placa, montaje O-ring o gasket; batería 2x2200 mAh solo en tri-mode.","src":["https://divinikey.com/products/qwertykeys-neo65-core-plus-keyboard","https://unikeyboards.com/products/neo65-core-plus-keyboard-kit","https://divinikey.com/products/qwertykeys-neo65-cu-keyboard"],"v":1,"px":0,"pb":"qwertykeys.com ahora 105 $ (antes 75 $) sin IVA → +21% IVA","look":{"b":"none","bs":"printed","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":18.1,"a":7,"k":"af"},"det":"Carcasa unibody de aluminio anodizado (o Spark White con purpurina); logo 'Orbit' grabado; peso 3D de cobre o latón integrado; 312.7x110.7 mm."},
{"b":"Qwertykeys","m":"Neo80","lay":"TKL","keys":87,"size":"tkl","mat":"alu","matN":"aluminium","fin":"anodized / spray","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Navy","#24314f"],["Champagne","#d8c3a0"],["Green","#3f6b4f"],["Purple","#6a4f8f"],["Red","#a82a2f"],["Baby Blue","#a9cbe8"]],"mount":"gasket / O-ring / sandwich","plates":["fibra de carbono","aluminio","FR4","POM","PC"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":false,"conn":"cable o tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4400,"knob":false,"screen":false,"rgb":"none","fw":"","ang":6.5,"kg":2.22,"front":18,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["lámina PE","espuma de PCB","Poron en carcasa"],"price":128.0,"cur":"€","note":"TKL WK de aluminio muy configurable (3 montajes, 5 placas o plateless); la carcasa sola cuesta 38 USD y PCB, placa y peso se compran aparte.","src":["https://divinikey.com/products/qwertykeys-neo80-case","https://divinikey.com/products/qwertykeys-neo80-cu-keyboard","https://web.archive.org/web/20240530061710/https://keebsforall.com/products/neo80-by-qwertkeys"],"v":1,"px":0,"pb":"estimado por serie Neo (Neo80 aluminio ~119 $) → +IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"mirror","t":1,"ind":"none","e":"auto","f":18,"a":6.5,"k":"afw"},"det":"TKL de aluminio anodizado o en spray; barra de peso en spray (blanco/negro/dorado), PVD espejo (plata, Dusk, Chroma), stone-washed o cobre; biseles finos; bottom puede ser de otro color; 359.5x141.7 mm."},
{"b":"Mode Designs","m":"Sonnet","lay":"75","keys":null,"size":"75","mat":"alu","matN":"mixed","fin":"media-blasted; e-coat (top) + anodizado (bottom) en la edición base","col":[["Studio Light","#e7e4dc"],["Golden Beige","#cdb68f"],["Black Sesame","#2a2a2a"],["Forest Mocha","#4a4a38"],["Steel Mushroom","#9a948a"]],"mount":"block mount (Lattice / Black Lattice / Top Mount blocks)","plates":["POM","aluminio","fibra de carbono","cobre"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA","ang":5.5,"kg":1.8,"front":19,"stab":{"inc":false,"brand":"Mode Stabilizers (add-on de 15 USD, no incluidos)","type":null,"lube":null},"foam":["Poron de placa (opcional, aparte)","Poron de carcasa (opcional, aparte)","lámina PE (opcional, aparte)"],"price":311.0,"cur":"€","note":"75% premium de aluminio con pieza de acento y montaje por bloques Lattice; pesa 1,8-3,4 kg (4-7,5 lb) montado según configuración (kg = mínimo montado). El kit de espumas y los stabs se compran aparte.","src":["https://modedesigns.com/pages/sonnet","https://compendium.modedesigns.com/keyboards/sonnet-2026/","https://modedesigns.com/products/sonnet","https://modedesigns.com/products/sonnet-foam-kit"],"v":1,"px":0,"pb":"289 $ sin IVA → +21% IVA importación","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"brushed","t":0,"ind":"none","e":"auto","f":19,"a":5.5,"k":"w"},"det":"Top y bottom configurables (bottom en aluminio, PC, espejo, latón, cobre...); pieza de acento (latón/cobre cepillado, espejo, etc.) además de un peso interno; stacked-mount."},
{"b":"Mode Designs","m":"Envoy","lay":"65","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":null,"col":[["Black","#1f1f21"],["White","#f2f2ef"],["Green","#3f5e4a"],["Mirage","#8b8f97"],["Polycarbonate (clear)","#dfe6ea"]],"mount":"block mount (Lattice / Solid blocks)","plates":["FR4","POM","aluminio","fibra de carbono","cobre"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"solo underglow","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"underglow","fw":"QMK/VIA","ang":5.8,"kg":null,"front":19.5,"stab":{"inc":false,"brand":"Durock V2 (solo en Full Kits)","type":"screw","lube":null},"foam":["Poron de placa (opcional)","Poron de carcasa (opcional)","lámina PE (opcional)"],"price":203.0,"cur":"€","note":"65% de Mode con chasis de aluminio o policarbonato y montaje por bloques; 0,6-1,5 kg sin montar según peso/acento.","src":["https://green-keys.info/en/keyboard/mode-design-envoy","https://green-keys.info/en/mode-designs-keyboard-envoy-review-a-mechanical-keyboard-with-a-unique-keystroke-feel/","https://web.archive.org/web/20250714184847/https://modedesigns.com/products/anthracite-envoy-prebuilt","https://web.archive.org/web/20260618021857/https://modedesigns.com/products/envoy","https://modedesigns.com/products/envoy-foam-kit"],"v":1,"px":0,"pb":"189 $ sin IVA → +21% IVA (Envoy en stock final)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"bar","wf":"mirror","t":0,"ind":"none","e":"round","f":19.5,"a":5.8,"k":"abefw"},"det":"Carcasa de una pieza con bordes suaves; acento a lo largo del borde trasero (gris, oro, nogal, cobre, multicolor, espejo plata); peso de cobre en la base; base discreta con patas empotradas; underglow RGB; 317x112 mm."},
{"b":"CannonKeys","m":"Bakeneko65 CNC","lay":"65","keys":67,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#1f1f21"],["Silver","#c4c6c9"],["Navy","#24314f"],["Lilac","#c3b1db"],["Rose Gold","#d9a99a"]],"mount":"o-ring","plates":["FR4"],"hs":"hotswap (tipo de pin no especificado) o no (solder, add-on)","leds":"LEDs sur","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA","ang":6,"kg":0.942,"front":null,"stab":{"inc":true,"brand":"Cherry","type":"clip","lube":null},"foam":[],"price":210.0,"cur":"€","note":"65% open-source con montaje O-ring (sin tornillos de montaje) y peso de zinc; LEDs blancos por tecla, no RGB; no admite stabs screw-in en espacio/backspace.","src":["https://cannonkeys.com/products/bakeneko65-cnc","https://www.tomshardware.com/reviews/cannonkeys-bakeneko65","https://nextrift.com/?p=18387"],"v":1,"px":0,"pb":"195 $ sin IVA → +21% IVA importación","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"chamfer","f":0,"a":6,"k":"ae"},"det":"Aluminio CNC anodizado (navy, lila, negro, plata, oro rosa) con peso de zinc; base sin agujeros; chaflanes en esquinas."},
{"b":"KBDfans","m":"Tofu60 2.0","lay":"60 (WK / WKL / HHKB)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized / e-coat","col":[["Black","#1c1c1e"],["Snow","#f2f2ef"],["Anodized Gray","#7d7f82"],["Azure (E-coat)","#3a7bd5"],["Lavender (E-coat)","#b9a6d9"],["Red (E-coat)","#b3202a"],["Silver","#c7c9cc"]],"mount":"top mount / silicone socks / silicone bowl (3 opciones)","plates":["PC","aluminio","FR4","fibra de carbono"],"hs":"hotswap (tipo de pin no especificado) o no (solder)","leds":"sin LEDs","flex":true,"conn":"cable (USB-C por daughterboard)","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA (mismo firmware que OG60)","ang":7,"kg":1.4,"front":18.5,"stab":{"inc":true,"brand":"Cherry","type":"screw","lube":null},"foam":["Poron de placa","Poron inferior","pad EVA bajo switches"],"price":191.0,"cur":"€","note":"Rediseño 2.0 del clásico 60% de KBDfans: aluminio con peso de latón, montaje top/socks/bowl y PCB 1.2 mm flex-cut sin RGB; 109 USD carcasa + 50 PCB hotswap + 19 placa. 1,4 kg sin montar. Descatalogado en KBDfans (quedan existencias en tiendas).","src":["https://kbdfans.com/products/tofu60-2-0","https://divinikey.com/collections/frontpage/products/kbdfans-tofu60-2-0-keyboard-kit","https://green-keys.info/en/keyboard/kbdfan-tofu-60-2-0/"],"v":1,"px":0,"pb":"KBDfans 178 $ sin IVA → +21% IVA","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":18.5,"a":7,"k":"af"},"det":"Aluminio anodizado o con recubrimiento electrostático; incluye peso de latón; daughterboard USB-C; trasera 32.5 mm; 294.7x115.7 mm.","caseOnly":1,"parts":[["Carcasa (con stabs y peso)",117],["PCB hot-swap flex-cut",54],["Placa",20]]},
{"b":"KBDfans","m":"Tofu60 Redux (solo carcasa)","lay":"60 (GH60)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized","col":[["Black","#1c1c1e"],["Anodized Purple","#755a91"]],"mount":"tray mount","plates":["PC","aluminio","FR4"],"hs":"según la PCB GH60 que elijas (DZ60RGB V2: hot-swap 5 pines)","leds":"según la PCB","flex":null,"conn":"cable (según la PCB)","bat":"n/a","knob":false,"screen":false,"rgb":"según la PCB","fw":"según la PCB (DZ60RGB V2: QMK/VIA)","ang":7,"kg":null,"front":18.6,"stab":{"inc":false,"brand":null,"type":"screw","lube":null},"foam":[],"price":142.9,"cur":"€","note":"Redux original: montaje tray, apertura USB ajustable, dos postes de latón desmontables y peso interno opcional. PCB, placa y estabilizadores aparte.","src":["https://kbdfans.com/products/tofu60-redux-case"],"v":1,"px":0,"pb":"MaxGaming: carcasa 64,90 € · PCB y placa aproximadas","caseOnly":1,"parts":[["Carcasa",64.9],["PCB DZ60RGB V2 hot-swap",63],["Placa GH60 (PC/alu)",15]],"look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":18.6,"a":7,"k":"af"},"det":"294,8 × 109,3 mm; frontal 18,6 mm; trasera 34,9 mm; 7°. Peso interno opcional, no es una placa exterior.","defaultPlatform":"mx","footprint":[294.8,109.3]},
{"b":"KBDfans","m":"Tofu60 Redux V2 (solo carcasa)","lay":"60 (GH60)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized / e-coat / raw (y versión de acrílico)","col":[["E-coat White","#f1f1ee"],["Pink","#f2b9c8"],["Grey","#8a8d91"],["Black","#1c1c1e"],["Purple","#8a77a6"],["Raw","#b9bbbe"],["Acrílico","#dfe6ea"],["Anodized Mocha","#a58777"],["Anodized Pine Green","#285e59"],["Anodized Dark Purple","#5b557b"]],"mount":"tray / OG / O-ring (anillo de silicona CSR)","plates":["PC","aluminio","FR4"],"hs":"según la PCB GH60 que elijas (DZ60RGB V2: hot-swap 5 pines)","leds":"según la PCB","flex":null,"conn":"cable (según la PCB)","bat":"n/a","knob":false,"screen":false,"rgb":"según la PCB","fw":"según la PCB (DZ60RGB V2: QMK/VIA)","ang":7,"kg":0.74,"front":19.7,"stab":{"inc":false,"brand":null,"type":"screw","lube":null},"foam":["Poron de carcasa 1,5 mm","PET 0,05 mm","relleno de silicona"],"price":150.59,"cur":"€","note":"La carcasa 60% más versátil de KBDfans: compatible con PCB GH60 normales y con módulos magnéticos (Wooting 60HE V1/V2, Rakka…). USB ajustable y 3 montajes. Se vende SOLO la carcasa: la PCB, la placa y los stabs van aparte.","src":["https://kbdfans.com/products/tofu60-redux-v2-keyboard-case","https://divinikey.com/products/kbdfans-tofu60-redux-v2-keyboard-case","https://divinikey.com/products/kbdfans-dz60-rgb-v2-hot-swap-pcb"],"v":1,"px":0,"pb":"MaxGaming: carcasa 72,59 € · PCB DZ60RGB V2 y placa aproximadas","caseOnly":1,"parts":[["Carcasa",72.59],["PCB DZ60RGB V2 hot-swap",63],["Placa GH60 (PC/alu)",15]],"look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":19.7,"a":7,"k":"af"},"det":"294,8 × 112,26 × 32,82 mm; peso de latón opcional (+25 $, 243 g); bisel fino típico de Tofu.","defaultPlatform":"mx","footprint":[294.8,112.26]},
{"b":"KBDfans","m":"Tofu60 3.0","lay":"60 (WK / WKL / HHKB)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodized / e-coat / raw (trasera de aluminio, cobre o acero)","col":[["E-Coating U9","#e9e3d3"],["Anodized Lavender","#b9a6d9"],["Black","#1c1c1e"],["Grey","#8a8d91"],["Pink","#f2b9c8"]],"mount":"top mount / PCB gasket (sin placa opcional)","plates":["PC","FR4","aluminio","PEI","fibra de carbono"],"hs":"PCB a elegir: solder, hot-swap con cable, hot-swap dual-mode o HE","leds":null,"flex":null,"conn":"cable o dual-mode (según la PCB)","bat":1000,"knob":false,"screen":false,"rgb":"según la PCB","fw":"Tofix (web)","ang":9,"kg":null,"front":null,"stab":{"inc":false,"brand":null,"type":"screw","lube":null},"foam":["pads de silicona 'force break'","kit de espumas opcional"],"price":200.0,"cur":"€","note":"Kit de aluminio con acento trasero, montaje superior o PCB gasket, placa opcional y elección de PCB. Las barras de peso internas son opcionales; el configurador muestra una combinación orientativa.","src":["https://kbdfans.com/products/tofu60-3-0","https://monacokeys.de/en/products/kbdfans-tofu60-3-0-60-mechanical-aluminium-keyboard-kit","https://divinikey.com/products/kbdfans-tofu60-3-0-keyboard","https://kbdfans.com/blogs/news/tofu60-3-0-vs-tofu65-3-0"],"v":1,"px":1,"pb":"MonacoKeys: kit 150 € + PCB hot-swap 35 € + placa 15 €","caseOnly":1,"parts":[["Kit de carcasa (con peso)",150],["PCB hot-swap con cable",35],["Placa PC/FR4/alu",15]],"look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":9,"k":"afw","sh":"tofu3"},"det":"Trasera con acento expuesto; incluye funda de transporte; compatible con el módulo Wooting 60HE usando la placa HE y el cable FPC de KBDfans.","defaultPlatform":"mx"},
{"b":"Wuque Studio","m":"Zoom98","lay":"98","keys":103,"size":"98s","mat":"alu","matN":"aluminium","fin":"electrostatic spray (EE) / e-coat o anodizado (SE)","col":[["Black","#1b1b1d"],["White","#eeeeea"],["Milk Tea","#d9c3a5"],["Sky Blue","#8fc1e6"],["Milky Green","#bcd9b8"],["Plum","#6b3a5a"],["Red","#b3202a"],["Cool Gray","#8a8c8f"]],"mount":"gasket (sleeve)","plates":["PC"],"hs":"hotswap multi-layout (tipo de pin no especificado)","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz) o versión solo cable","bat":4500,"knob":false,"screen":true,"rgb":"per-key","fw":"VIA (tri-mode) / QMK+VIA (cable)","ang":7.7,"kg":2.9,"front":22,"stab":{"inc":true,"brand":"WS 3.1","type":"screw","lube":null},"foam":["kit de Poron"],"price":276.95,"cur":"€","note":"98% de aluminio gasket con módulo intercambiable (LCD de serie, knob, 2 teclas o badge), tri-mode con 2 baterías de 2250 mAh y RGB por tecla; PCB 1.2 mm con o sin flex-cut. 2,9 kg (EE/SE con peso de aluminio, sin switches ni keycaps).","src":["https://cannonkeys.com/products/zoom98-keyboard","https://www.maxgaming.com/en/barebone/zoom98-essential-edition-barebone-hotswap-white"],"v":1,"px":1,"pb":"Computer Orbit EU Zoom98 EE 276,95 € (agotado); SE 300,95–325,95 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"plate","wf":"pvd","t":1,"ind":"none","e":"auto","f":22,"a":7.7,"k":"afw","scr":"fr"},"det":"Zona modular con opciones LCD, knob, badge magnético o 2 teclas; peso externo de aluminio anodizado o acero PVD (negro, dorado, prisma...); 2.9-3.4 kg."},
{"b":"Keychron","m":"Q5 Max (Barebone, knob)","lay":"96","keys":100,"size":"98k","mat":"alu","matN":"aluminium","fin":"anodized (CNC 6063, polished + sandblasted)","col":[["Carbon Black","#2b2c2e"],["Shell White","#e9e7e1"]],"mount":"gasket (double gasket)","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":2.215,"front":22.6,"stab":{"inc":true,"brand":"Keychron (propios)","type":"screw","lube":true},"foam":["espuma absorbente","IXPE bajo switches","lámina PET","látex","espuma acústica inferior","almohadilla inferior"],"price":189.0,"cur":"€","note":"96% de aluminio con doble gasket, knob y tri-modo con 4000 mAh y 1000 Hz en 2.4G; el peso de 2,215 kg es el de la versión montada.","src":["https://www.keychron.com/products/keychron-q5-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"175,99 $ sin IVA → ~189 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":22.6,"a":5.2,"k":"af"},"det":"Aluminio CNC 6063 pulido y chorreado (Carbon Black / Shell White); knob; trasera 35.8 mm."},
{"b":"Keychron","m":"Q6 Max (Barebone, knob)","lay":"100","keys":108,"size":"100","mat":"alu","matN":"aluminium","fin":"anodized (CNC 6063, polished + sandblasted)","col":[["Carbon Black","#2b2c2e"],["Shell White","#e9e7e1"]],"mount":"gasket (double gasket)","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":4000,"knob":true,"screen":false,"rgb":"per-key","fw":"QMK/VIA (Keychron Launcher)","ang":5.2,"kg":2.184,"front":20.1,"stab":{"inc":true,"brand":"Keychron (propios)","type":"screw","lube":true},"foam":["espuma absorbente","IXPE bajo switches","lámina PET","látex","espuma acústica inferior","almohadilla inferior"],"price":189.0,"cur":"€","note":"Full size 100% de aluminio con gasket, knob y tri-modo; uno de los pocos 100% premium inalámbricos con QMK/VIA. El peso de 2,184 kg es el de la versión montada.","src":["https://www.keychron.com/products/keychron-q6-max-qmk-via-wireless-custom-mechanical-keyboard"],"v":1,"px":0,"pb":"175,99 $ sin IVA → ~189 € IVA incl.","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":20.1,"a":5.2,"k":"af"},"det":"100% de aluminio CNC pulido y chorreado; knob; trasera 32.6 mm."},
{"b":"KPrepublic","m":"BM40 RGB Hotswap (PCB ortolineal)","lay":"40","keys":47,"size":"40","mat":"abs","matN":"sin carcasa (solo PCB; carcasa Planck aparte)","fin":"n/a","col":[["PCB negro","#1d1e21"]],"mount":"tray mount (en carcasas tipo Planck)","plates":["latón","fibra de carbono"],"hs":"hotswap (tipo de pin no especificado)","leds":null,"flex":false,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":null,"front":null,"stab":{"inc":true,"brand":"BM40 2U (KPrepublic)","type":null,"lube":null},"foam":[],"price":48.0,"cur":"€","note":"OJO: KPrepublic vende el BM40 como PCB (44,90 USD; 46,90 con stab 2U), sin carcasa: RGB por tecla + 6 LEDs underglow, placa de latón o fibra de carbono aparte. Ortolineal 4x12 (47 teclas MIT), con barra espaciadora de 2u.","src":["https://kprepublic.com/collections/bm40/products/bm40-rgb-40-hot-swap-custom-mechanical-keyboard-pcb-qmk-underglow-type-c-planck","https://kprepublic.com/collections/bm40","https://github.com/qmk/qmk_firmware/blob/master/keyboards/kprepublic/bm40hsrgb/readme.md"],"v":0,"px":0,"pb":"46,9 $ (KPrepublic/AliExpress, IVA incl. en UE)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":"b"},"det":"Es solo PCB ortolineal 40% (12x4) RGB hotswap; el aspecto depende de la carcasa que se elija."},
{"b":"Leobog","m":"Hi8","lay":"75+knob","keys":80,"size":"75k","mat":"alu","matN":"aluminium","fin":"aluminio anodizado","col":[["Negro","#1c1c1e"],["Morado","#6b4fa0"]],"mount":"gasket (juntas PORON)","plates":[],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":false,"rgb":"per-key","fw":"software propio","ang":null,"kg":1.38,"front":null,"stab":{"inc":null,"brand":null,"type":null,"lube":null},"foam":["juntas PORON"],"price":86,"cur":"€","note":"Kit de aluminio barato con rueda y batería enorme, aunque Leobog da muy pocos datos técnicos (placa, estabilizadores y firmware sin confirmar).","src":["https://www.whatgeek.com/es/collections/keyboards-for-pc-mac/products/leobog-hi8-wireless-rgb-aluminum-diy-kit","https://keeb-finder.com/keyboards/compare/leobog-hi8-wireless-rgb-aluminum-diy-kit-vs-monka-a75-tri-mode-wireless-mechanical-keyboard-gaming-keyboard"],"v":1,"px":0,"pb":"79,99 $ en WhatGeek (sin IVA) ×0,889 +21% IVA; agotado en WhatGeek a fecha de consulta","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"none","e":"auto","f":0,"a":0,"scr":""},"det":"Carcasa de aluminio de 322×130×33 mm con rueda arriba a la derecha y receptor 2,4 GHz guardado en la parte trasera; sin datos fiables de badge ni peso trasero."},
{"b":"MonsGeek","m":"M2 (QMK)","lay":"96","keys":98,"size":"98k","mat":"alu","matN":"aluminium","fin":"aluminio CNC anodizado","col":[["Negro","#1d1d1f"],["Plata","#c9cbcf"],["Morado","#7a5ca8"]],"mount":"gasket","plates":["PC","POM","FR4"],"hs":"5-pin","leds":"LEDs sur","flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"per-key","fw":"QMK/VIA","ang":null,"kg":2.1,"front":null,"stab":{"inc":true,"brand":"Akko","type":"screw","lube":false},"foam":["espuma de placa","espuma de carcasa 3 mm","IXPE bajo switches","lámina aislante PET"],"price":155,"cur":"€","note":"El 1800 de aluminio más asequible con QMK/VIA, pesado y con estabilizadores de tornillo incluidos, pero solo con cable y pide Alt/Fn de 1,5u en la fila inferior.","src":["https://www.monsgeek.com/product/m2/","https://akkogear.de/en/products/monsgeek-m2-diy-kit"],"v":1,"px":1,"pb":"154,69 € IVA incl. en akkogear.de (Akko Alemania)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"scr":""},"det":"Bloque de aluminio de 391×146×32,7 mm y unos 2,1 kg en barebone; sin peso trasero visible; PC de serie y POM/FR4 opcionales; trae teflón y cinta para mods."},
{"b":"Qwertykeys","m":"Neo60 Core","lay":"60","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":"anodizado o pintura en spray","col":[["Negro","#1c1c1e"],["Plata","#c8cacd"],["Teal","#2f7f7f"],["Gris dorado","#9a8f74"],["Gris","#8a8d91"],["Rojo","#b32630"],["Blanco retro","#e9e4d6"],["Nebula","#3b3f6b"]],"mount":"gasket de PCB u O-ring (sin placa solo gasket)","plates":["fibra de carbono","aluminio","FR4","POM","PP"],"hs":"5-pin","leds":"sin LEDs","flex":false,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"QMK/VIA","ang":8,"kg":1.5,"front":18.2,"stab":{"inc":true,"brand":"Qwertykeys NeoStab","type":"clip","lube":null},"foam":["lámina PE","espuma de PCB","Poron de carcasa"],"price":53,"cur":"€","note":"El 60% de aluminio unibody más barato con peso de acero, gasket y VIA; ideal como opción económica, aunque se fabrica bajo pedido (~12 semanas).","src":["https://divinikey.com/collections/keyboards/products/qwertykeys-neo60-core-keyboard","https://keeb-finder.com/keyboards/qwertykeys-neo60-core-keyboard"],"v":1,"px":0,"pb":"desde 49,50 $ en Divinikey (sin IVA) ×0,889 +21% IVA; configuraciones hasta ~70 $ (PCB tri-modo con 2×2200 mAh)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"large","wf":"colored","t":0,"ind":"none","e":"auto","f":18.2,"a":8,"scr":""},"det":"Carcasa unibody de 292,9×108,8 mm con peso trasero de acero (pintado en negro/plata/dorado, PVD espejo o cobre); sin badge ni RGB; ANSI e ISO."},
{"b":"Chilkey","m":"ND75","lay":"75+screen","keys":null,"size":"75s","mat":"alu","matN":"aluminium","fin":"anodizado (blanco por electroforesis)","col":[["Jet Black","#1b1b1d"],["Pure White","#f2f2f0"],["Mountain Blue","#6e8fb0"],["Elegant Purple","#8e7cb8"]],"mount":"O-ring, gel de sílice o top mount (montaje sin tornillos)","plates":["PC"],"hs":"5-pin","leds":"LEDs sur","flex":false,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":3600,"knob":false,"screen":true,"rgb":"per-key","fw":"software propio","ang":6.5,"kg":1.68,"front":19.2,"stab":{"inc":null,"brand":null,"type":"plate","lube":null},"foam":[],"price":98,"cur":"€","note":"75% de aluminio con pantalla y montaje sin tornillos a precio contenido, disponible en ISO desde tienda europea; el software es solo para Windows.","src":["https://chilkey.com/products/nd75","https://eu.computerorbit.com/products/chilkey-nd75-aluminium-75-keyboard-barebones-kit"],"v":1,"px":1,"pb":"97,95 € IVA incl. en ComputerOrbit EU (ISO, PCB 1,6 mm); blanco 104,95 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"tr","e":"auto","f":19.2,"a":6.5,"scr":"fr"},"det":"Pantalla LCD de estado arriba a la derecha; carcasa de aluminio de 1,68 kg con desmontaje rápido sin tornillos; batería 2×1800 mAh; versiones PCB 1,2 mm flex-cut o 1,6 mm sin flex-cut."},
{"b":"Wuque Studio","m":"Zoom TKL Dyna","lay":"TKL+knob","keys":87,"size":"tklk","mat":"alu","matN":"aluminium","fin":"aluminio 6063 anodizado o electroforesis","col":[["Anodized Black","#1c1c1e"],["GT Silver","#c7c9cc"],["Gunmetal Gray","#55585c"],["Eggplant Purple","#4b2e4f"],["Aquamarine","#6fc7c0"],["Ink Green","#2d4a3e"],["Scarlet Red","#a8232d"],["E-White","#f1f1ef"]],"mount":"top mount partido, O-ring, barra de silicona o gel de sílice (cierre sin tornillos por bolas)","plates":["PC","POM","FR4","aluminio"],"hs":"5-pin","leds":null,"flex":false,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":true,"screen":true,"rgb":"per-key","fw":"QMK/VIA","ang":6.7,"kg":null,"front":18,"stab":{"inc":true,"brand":null,"type":null,"lube":null},"foam":["kit amortiguador estándar (opcional corcho o Poron)"],"price":250,"cur":"€","note":"TKL premium con pantalla intercambiable por pogo pins, rueda, 8K por cable y doble batería; el más caro del grupo pero con stock en Europa.","src":["https://divinikey.com/products/meletrix-zoom-dyna-tkl-keyboard-eggplant-purple","https://www.maxgaming.com/en/barebone/zoom-tkl-dyna-anodized-black"],"v":1,"px":1,"pb":"249,90 € IVA incl. en MaxGaming (Suecia, envío UE), en stock","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":1,"ind":"tr","e":"auto","f":18,"a":6.7,"scr":"fr"},"det":"Módulo de pantalla con pogo pins y rueda texturizada arriba a la derecha; 356,5×139×34,2 mm; peso interno (no trasero visible); PCB flex-cut 1,2 mm o sin flex-cut 1,6 mm según versión (la de MaxGaming es sin flex-cut)."},
{"b":"Qwertykeys","m":"QK80 MK2","lay":"TKL+screen","keys":84,"size":"tkl","mat":"alu","matN":"aluminium","fin":"aluminio CNC anodizado o pintado (los pintados con micro-purpurina)","col":[["Anodized Silver","#C9CCD1"],["Anodized Grey","#5E6166"],["Anodized Ice Blue","#BFD8E8"],["Spray-coated White","#F2F1EE"],["Spray-coated Pink","#F3C6D3"]],"mount":"leaf spring (6 láminas preinstaladas) con juntas de silicona y desmontaje por ball-catch","plates":["aluminio","FR4","PC","fibra de carbono","POM"],"hs":"5-pin","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":8000,"knob":false,"screen":true,"rgb":"per-key","fw":"QMK/VIA","ang":7,"kg":1.8,"front":19,"stab":{"inc":true,"brand":null,"type":"screw","lube":false},"foam":["PCB foam","case foam","IXPE","PET (solo PCB RGB)","film antiestático"],"price":144,"cur":"€","note":"TKL de aluminio con pantalla LCD y panel de matriz de puntos, leaf spring y doble batería; RGB per-key solo con la PCB flex-cut de 1,2 mm y VIA modificado de QK para la pantalla.","src":["https://www.qwertykeys.com/products/qk80-mk2","https://www.qwertykeys.com/en-es/products/qk80-mk2","https://divinikey.com/collections/keyboard-kits/products/qwertykeys-qk80-mk2-keyboard"],"v":1,"px":0,"pb":"134 $ en qwertykeys.com (tienda Spain en USD, envío gratis) → ×0,889 +21% IVA ≈ 144 €; Divinikey 155 $","look":{"b":"back","bs":"silver","bt":"","u":"center","w":"plate","wf":"mirror","t":1,"ind":"tr","e":"chamfer","f":19,"a":7,"scr":"fr"},"det":"Pantalla TFT arriba a la derecha sobre el bloque de navegación y matriz de puntos LED en la fila de funciones; peso trasero de acero inoxidable; badge magnético trasero que hace de tapa del dongle 2,4 GHz; ~1,8 kg sin montar y ~2,2 kg montado."},
{"b":"Qwertykeys","m":"QK65 MK3","lay":"65+screen","keys":null,"size":"65","mat":"alu","matN":"aluminium","fin":"anodized / spray","col":[["Retro Console","#d9d4c7"],["Imp","#2a2b30"]],"mount":"PCB gasket (silicone gaskets)","plates":["FR4 (flex-cut)","PP"],"hs":"hotswap","leds":null,"flex":true,"conn":"tri-modo (cable, Bluetooth y 2,4 GHz)","bat":null,"knob":false,"screen":true,"rgb":null,"fw":"software propio","ang":7,"kg":1.47,"front":20.6,"stab":{"inc":true,"brand":"Qwertykeys","type":"plate","lube":null},"foam":[],"price":221.0,"cur":"€","note":"Tercera versión del QK65 con estética de consola retro y pantalla integrada en el PCB. El barebone incluye carcasa, PCB con pantalla, placa y estabilizadores; 1471 g (1615 g montado).","src":["https://web.archive.org/web/20260417081535/https://www.qwertykeys.com/products/qk-65mk3","https://www.notebookcheck.net/Qwertykeys-launches-QK65-Mk3-with-retro-gaming-design-and-built-in-smart-display-from-199.1173621.0.html","https://unikeyboards.com/products/qwertykeys-qk65-mk3-custom-mechanical-keyboard","https://divinikey.com/collections/keyboards/products/qwertykeys-qk65mk3-keyboard"],"v":1,"px":0,"pb":"Barebone 199 $ sin IVA → +21% IVA (montado 245 $ en Divinikey)","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":0,"a":0,"k":""},"det":"Ángulo de 7°, altura frontal 20,6 mm; placas con stabs de placa solo para PCB de 6,25U."},
{"b":"Aiglatson Studio","m":"Vella 60 PE","lay":"60 (WK / WKL / HHKB)","keys":61,"size":"60","mat":"alu","matN":"aluminium","fin":null,"col":[["Aluminio (color no documentado)","#c4c6c9"]],"mount":"gummy o-ring","plates":["aluminio (barra espaciadora de 7U)"],"hs":"PCB magnético Venom HE (Geonworks), incluido","leds":null,"flex":null,"conn":"cable","bat":"n/a","knob":false,"screen":false,"rgb":"none","fw":"firmware del Venom HE","ang":6.5,"kg":null,"front":17.5,"stab":{"inc":false,"brand":null,"type":null,"lube":null},"foam":[],"price":197.0,"cur":"€","note":"Kit 60% magnético de aluminio con montaje gummy O-ring. El kit de Prototypist incluye carcasa, bloqueadores superior e inferior (WK, WKL o HHKB), placa de aluminio de 7U y PCB Venom HE.","src":["https://prototypist.net/products/in-stock-vella-he-60-custom-keyboard-kit","https://pantheonkeys.com/products/vella-60-he-keyboard","https://web.archive.org/web/20260529041616/https://www.keebzncables.com/products/vella-he-60-custom-keyboard-1","https://geon.works/products/venom-60-he"],"v":1,"px":0,"pb":"Prototypist 165,83 £ en stock (125 £ en preventa) ≈ 197 €","look":{"b":"none","bs":"silver","bt":"","u":"left","w":"none","wf":"mirror","t":0,"ind":"none","e":"auto","f":17.5,"a":6.5,"k":""},"det":"Ángulo de 6,5°, altura frontal 17,5 mm; los colores no constan en las fichas consultadas."}];
const STABS={
  screw:{n:"Atornillados al PCB (screw-in)",c:"Atornillados",d:"Se fijan al PCB con un tornillo por lado desde abajo. Son los más firmes y los que menos traquetean; para cambiarlos hay que abrir el teclado y sacar el PCB. Ej.: Durock V2, Everglide, TX o Cherry screw-in."},
  clip:{n:"Clip-in al PCB (snap-in)",c:"Clip-in",d:"Entran a presión en los mismos agujeros del PCB, sin tornillos. Se montan en un momento pero pueden moverse algo más que los atornillados. Ej.: Cherry clip-in o NeoStabs."},
  plate:{n:"De placa (plate-mounted)",c:"De placa",d:"Se enganchan a la placa, no al PCB. Muy típicos en kits económicos y gasket: se cambian sin sacar el PCB, pero suelen tener más juego y ruido si no van bien lubricados. No sirven en montajes sin placa."},
  ...STABS_2026};
const STAB_PROD=[{"id":"durock_v2","n":"Durock V2 Screw-in (Clear/White/Smokey)","t":"screw","eur":18.95,"ex":1,"lube":false,"note":"El clásico de referencia: sonido limpio y poco ruido de cable una vez lubricado; set 4x2u + 1x6.25u."},{"id":"tx_ap_screw","n":"TX AP Screw-in (Rev.4)","t":"screw","eur":19.4,"ex":0,"lube":false,"note":"AP = 'Almost Perfect': tolerancias muy ajustadas, casi sin wobble ni rattle; base kit 4x2u + 6.25u + 7u."},{"id":"c3_equalz_v3","n":"C³ Equalz V3 Screw-in","t":"screw","eur":16.1,"ex":0,"lube":false,"note":"Muy buena relación calidad-precio, incluye kit de tuning 'Soulmate' con almohadillas para el holee mod; 4x2u + 6.25u + 7u ($15)."},{"id":"owlab_v3","n":"Owlab Owlstab V3 Screw-in","t":"screw","eur":22.6,"ex":0,"lube":false,"note":"Todo POM con cables 'Liquidmetal' que recuperan la forma; muy suaves y estables; 4x2u + 6.25u o 7u (Ozo, 19,50 GBP)."},{"id":"ws_v31","n":"Wuque Studio WS Stabs V3.1 Screw-in","t":"screw","eur":12.95,"ex":1,"lube":false,"note":"Llevan silicona integrada en el stem y carcasa de TPE, por eso suenan apagados y 'thocky'; set regular 4x2u."},{"id":"gateron_ink","n":"Gateron Ink Screw-in","t":"screw","eur":34.95,"ex":1,"lube":false,"note":"Carcasa del mismo material que los switches Box Ink Black V2 y cables bañados en oro; gama premium; 4x2u + 6.25u + 7u."},{"id":"gmk_screw","n":"GMK Screw-in (PCB)","t":"screw","eur":20.4,"ex":0,"lube":false,"note":"Estabilizadores tipo Cherry de calidad sólida y sobrios, vienen desmontados; 4x2u + 6.25u ($19)."},{"id":"zeal_v2","n":"Zeal Transparent Gold-Plated Screw-in V2","t":"screw","eur":24.2,"ex":0,"lube":false,"note":"Un clásico 'endgame' de toda la vida: carcasa transparente y cables bañados en oro; 4x2u + 6.25u ($22,50)."},{"id":"akko_screw","n":"Akko Screw-in","t":"screw","eur":17.84,"ex":1,"lube":false,"note":"Opción económica con cables bañados en oro y almohadilla de teflón; trae de sobra para teclado completo (9x2u + 6.25u + 7u), sin arandelas."},{"id":"cherry_clip","n":"Cherry Clip-in (PCB)","t":"clip","eur":10.8,"ex":0,"lube":false,"note":"El estándar original de encaje a presión en PCB: barato y fiable pero hay que lubricarlo para quitar el traqueteo; 4x2u + 6.25u + cable 7u ($10)."},{"id":"tx_ap_clip","n":"TX AP Clip-in (Rev.4)","t":"clip","eur":17.5,"ex":0,"lube":false,"note":"La versión clip-in de los 'Almost Perfect' para PCBs sin agujero de tornillo; kit TKL 4x2u + 6.25u + 7u (15 GBP)."},{"id":"everglide_panda_v3","n":"Everglide Panda V3 Plate-mount","t":"plate","eur":11.95,"ex":1,"lube":false,"note":"Los plate-mount baratos más populares, buen sonido tras lubricarlos; set 4x2u + 6.25u."},{"id":"gateron_plate_v2","n":"Gateron Plate-mount V2","t":"plate","eur":12.95,"ex":1,"lube":true,"note":"Vienen lubricados de fábrica (según color), listos para montar en placa; versión Silver para switches de recorrido corto."},{"id":"durock_v3","n":"Durock V3 Screw-in","t":"screw","eur":50.6,"ex":0,"lube":false,"note":"Tercera generación de Durock con diseño patentado."},{"id":"typeplus_yikb","n":"Arctic-Fox TYPEPLUS × YIKB Screw-in","t":"screw","eur":53.4,"ex":0,"lube":false,"note":"Kit atornillado de gama alta."},{"id":"gateron_silver_screw","n":"Gateron Silver Screw-in","t":"screw","eur":33.3,"ex":0,"lube":false,"note":"Estabilizadores atornillados de Gateron, versión Silver (36,19 $ en Newegg)."},{"id":"cherry_plate_gold","n":"Cherry Plate-mount Gold-Plated","t":"plate","eur":20.2,"ex":0,"lube":false,"note":"Cherry auténticos con cables bañados en oro para montar en placa; 4x2u + 6.25u o 7u ($18,75 en Zeal)."},...STAB_PROD_2026]; // precios medios en € (oct. 2026), juego para 60–75%
const stabProd=()=>STAB_PROD.find(p=>p.id===st.stabModel&&p.t===st.stab)||null;
function hasStab(k){return !k.dev&&(k.w>=2||k.h>=2)}
function stabOffset(k){return k.w>=7?3:k.w>=6?2.625:.625}
function stabCount(){const {keys}=buildLayout(st.size,st.std==="iso");let s2=0,sp=0;for(const k of keys){if(hasStab(k)){if(k.w>=6)sp++;else s2++}}return{s2,sp}}
function stabLine(){const {s2,sp}=stabCount(),p=[],en=I18N.lang==="en";if(s2)p.push(en?`${s2}× 2u`:`${s2} de 2u`);if(sp)p.push(en?`${sp}× spacebar`:`${sp} de barra espaciadora`);return p.length?p.join(" + "):en?"none":"ninguno"}
// La clave histórica guarda tamaño, formato, material, color, marca y modelo del switch.
function originalSwitch(){return !!st.retail&&st.retailKey.split("|").slice(4).join("|")===st.sw.brand+"|"+st.sw.name}
// A purchased base can keep its retail price without claiming its edited caps
// or case are a configuration sold by the manufacturer.
function stockBuild(){return !!st.retail&&st.retailKey===retailKey()&&!st.kcPrice&&!stabProd()}
function stockAppearance(board){
  const idx=PRESETS.findIndex(p=>p[0]+" "+p[1]===board.caseModel);
  if(idx<0||board.customBase)return false;
  const keys=["size","std","lang","material","caseColor","sw","profile","capMat","ks","legStyle","legendPos",
    "theme","keyOv","grad","pat","accEsc","accEnter","accArrows","spaceColor","look","floating","media","wrist","sideLight","kana",
    "acPlate","acMount","acFoam","acLube","acStab","stab","stabModel"];
  const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==="object"?
    Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
  const signature=s=>{const n=sanitize(s);return JSON.stringify(keys.map(k=>canonical(n[k])))};
  const sig=signature(board),cfg=PRESETS[idx][2];
  return Array.from({length:cfg.vars?.length||1},(_,i)=>signature(presetState(idx,i,{...DEFAULT,std:board.std,lang:board.lang}))).includes(sig)
}
function priceInfo(){ // devuelve {total, detalle} sin contar keycaps
  const n=keyCount(buildLayout(st.size,st.std==="iso").keys),s=st.sw,kit=st.kit&&kitByName(st.kit);
  if(st.retail&&!kit){
    const included=originalSwitch(),sw=included?0:n*(s.eur||0),pm=stabProd();
    let txt=`teclado de serie ≈ ${fmtE(st.retail)}`;
    if(sw)txt+=` + ${n} switches nuevos × ${fmtE(s.eur)} = ${fmtE(sw)}`;
    else if(!included)txt+=" + switches sin precio";
    if(pm)txt+=` + stabs ${pm.n} ${fmtE(pm.eur)}`;
    return{total:st.retail+sw+(pm?pm.eur:0),txt}}
  const parts=[];let t=0;
  if(kit){t+=kit.price||0;parts.push(kit.caseOnly?kit.parts.map(([n,e])=>`${I18N.T(n)} ${fmtE(e)}`).join(" + "):`kit ${fmtE(kit.price)}`)}
  if(s.eur){const sw=n*s.eur;t+=sw;parts.push(`${n} switches × ${fmtE(s.eur)} = ${fmtE(sw)}`)}else parts.push("switches sin precio");
  {const pm=stabProd();if(pm){t+=pm.eur;parts.push(`stabs ${pm.n} ${fmtE(pm.eur)}`)}
   else if(!kit||kit.stab.inc===false||kit.stab.inc==null){t+=STAB_EUR[st.stab];parts.push(`stabs ${fmtE(STAB_EUR[st.stab])}`)}else parts.push("stabs incluidos")}
  return{total:t,txt:(kit?"":"sin carcasa/PCB (elige un kit) · ")+parts.join(" + ")}}
function kitByName(n){return KITS.find(k=>`${k.b} ${k.m}`===n)}
function kitRows(k){const t=I18N.T,na=x=>x==="n/a",num=(x,u)=>x==null?"—":na(x)?"no aplica":String(x).replace(".",I18N.dec)+u;
  return[["Layout",`${k.lay}${k.keys?` · ${k.keys} teclas`:""}`],["Carcasa",`${{aluminium:"Aluminio",plastic:"Plástico",acrylic:"Acrílico",polycarbonate:"Policarbonato",mixed:"Mixta"}[k.matN]||k.matN}${k.fin&&k.fin!=="n/a"?` · ${k.fin}`:""}`],
    ["Montaje",t(k.mount)||"—"],["Placas",k.plates.length?k.plates.map(t).join(", "):"—"],
    ["PCB",[k.hs&&(/hot-?swap|solder|magn/i.test(k.hs)?t(k.hs):`hot-swap ${t(k.hs)}`),t(k.leds),k.flex===true?"flex cuts":k.flex===false?"sin flex cuts":null].filter(Boolean).join(" · ")||"—"],
    ["Conexión",`${t(k.conn)||"—"}${k.bat&&!na(k.bat)?` · ${k.bat} mAh`:""}`],["Extras",[k.knob&&"rueda",k.screen&&"pantalla",k.rgb!=="none"&&("RGB "+({"per-key":"por tecla",underglow:"underglow","side light":"lateral"}[k.rgb]||k.rgb))].filter(Boolean).join(" · ")||"—"],
    ["Firmware",t(k.fw)||"—"],["Ángulo / peso",`${num(k.ang,"°")} · ${num(k.kg," kg")}${k.front?` · frontal ${num(k.front," mm")}`:""}`],
    ["Stabs",k.stab.inc===false?"No incluidos":`${k.stab.type?STABS[k.stab.type].c:"tipo sin confirmar"}${k.stab.brand?` · ${t(k.stab.brand)}`:""}${k.stab.lube?" · prelubricados":""}`],
    ["Espumas",k.foam.length?k.foam.map(t).join(", "):"—"],
    ...(k.det?[["Detalles",t(k.det)]]:[]),["Precio",k.price==null?"—":`${k.px?"":"≈ "}${fmtE(k.price)} (${t(k.caseOnly?"carcasa + PCB + placa":"barebone")}) · ${t(k.pb)}`]]}
function renderKitCard(){const k=KITS[+$("#kitSel").value];const box=$("#kitCard");box.textContent="";if(!k)return;
  const h=document.createElement("b");h.textContent=`${k.b} ${k.m}`;box.appendChild(h);
  if(!k.v){const w=document.createElement("span");w.className="tag";w.textContent="datos sin contrastar";box.appendChild(w)}
  const p=document.createElement("p");p.className="hint";p.textContent=I18N.T(k.note);box.appendChild(p);
  if(k.caseOnly){const w=document.createElement("p");w.className="kitwarn";const ps=k.parts.map(([n,e])=>`${I18N.T(n)} ${fmtE(e)}`).join(" + ");
    w.innerHTML=I18N.lang==="en"?"<b>Case only:</b> the PCB"+(k.parts.length>2?" and the plate":"")+" are bought separately. The price already includes them: "+ps+".":"<b>Solo carcasa:</b> la PCB"+(k.parts.length>2?" y la placa":"")+" se compran aparte. El precio ya las suma: "+ps+".";box.appendChild(w)}
  const cs=document.createElement("div");cs.className="kitcols";k.col.forEach(([n,hx],i)=>{const b=document.createElement("button");b.className="sw";b.style.background=hx;b.title=n;b.setAttribute("aria-label",n);b.setAttribute("aria-pressed",String(i===(KITCOL[k.m]||0)));b.addEventListener("click",()=>{KITCOL[k.m]=i;renderKitCard()});cs.appendChild(b)});
  const cn=document.createElement("small");cn.textContent=k.col[KITCOL[k.m]||0][0];cs.appendChild(cn);box.appendChild(cs);
  const dl=document.createElement("dl");for(const [a,b] of kitRows(k)){const dt=document.createElement("dt");dt.textContent=a;const dd=document.createElement("dd");dd.textContent=b;dl.append(dt,dd)}box.appendChild(dl);
  {const bl=document.createElement("div");bl.className="buyk";bl.append("Buscar: ");bl.appendChild(buyLinks(`${k.b} ${k.m} barebone`,"sm"));box.appendChild(bl)}
  if(k.m==="Tofu60 Redux V2 (solo carcasa)"){
    const examples=document.createElement("div");examples.className="presets";
    const title=document.createElement("p");title.className="hint";title.textContent=I18N.T("Montajes de ejemplo · colores aproximados");examples.appendChild(title);
    for(const [finish,label,pack] of [
      ["Anodized Mocha","Mocha + Love Story R3","Love Story"],
      ["Anodized Pine Green","Pine Green + Love Story R1","Love Story R1"],
      ["Anodized Dark Purple","Dark Purple + GMK Tako","GMK Tako"]]){
      const button=document.createElement("button");button.type="button";button.className="btn";button.textContent=label;
      button.dataset.tofuCombo=pack;
      button.addEventListener("click",()=>{
        const color=k.col.findIndex(([n])=>n===finish),p=[...ALI,...GMK].find(([n])=>n===pack);
        if(color<0||!p)return;
        KITCOL[k.m]=color;
        applyKit(KITS.indexOf(k));applyPack(p);renderKitCard();
      });examples.appendChild(button)
    }
    box.appendChild(examples)
  }
  box.appendChild(driverBlock(`${k.b} ${k.m}`,st.std));
  if(k.src.length){const sr=document.createElement("div");sr.className="hint";sr.append("Fuentes: ");k.src.forEach((u,i)=>{const a=document.createElement("a");a.href=u;a.target="_blank";a.rel="noopener";a.textContent=urlHost(u);sr.append(a);if(i<k.src.length-1)sr.append(" · ")});box.appendChild(sr)}}
const KITCOL={};
function kitState(i,base){const k=KITS[i];if(!k)return null;const [finish,col]=k.col[KITCOL[k.m]||0],s=cloneSt(base||DEFAULT);
  Object.assign(s,{size:k.size,material:finishMaterial(finish,k.mat),caseColor:"#"+hex6(col),floating:false,media:false,wrist:false,sideLight:k.rgb==="side light",rgb:k.rgb!=="none",caseModel:`${k.b} ${k.m}`,customBase:false,kit:`${k.b} ${k.m}`,name:`${k.b} ${k.m}`,retail:0,retailKey:"",acPlate:"",acMount:"",acFoam:"",acLube:"",acStab:""});
  s.look=Object.assign({},DEFAULT.look,{w:"none"},k.look||{});delete s.look.k;
  if(k.ansiOnly||s.caseModel==="Weikav Nut65"){s.std="ansi";s.lang="en"}
  if(k.stab.type)s.stab=k.stab.type;s.stabModel="";
  s.plat=k.defaultPlatform||(/magn/i.test(k.hs||"")?"he":"mx");withSt(s,()=>ensureCompat(true));return s}
function applyKit(i){const k=KITS[i];if(!k)return;const old=`${st.sw.brand} ${st.sw.name}`;replaceSt(kitState(i,st));const nw=`${st.sw.brand} ${st.sw.name}`;
  K3.refit=true;render();const back=st.look.w!=="none"||st.look.b==="back";
  toast(I18N.lang==="en"?`${k.b} ${I18N.T(k.m)} built: ${old!==nw?`${old} doesn't work on this keyboard, changed to ${nw}; `:"your switches and "}keycaps are kept${back?" · choose Underside or USB-C in 3D for details":""}`
    :`${k.b} ${k.m} montado: ${old!==nw?`${old} no vale en este teclado, cambiado a ${nw}; `:"tus switches y "}keycaps se mantienen${back?" · vistas 3D Base y USB-C para ver los detalles":""}`)}
function presetState(i,vi,base){
  const pr=PRESETS[i];if(!pr)return null;const [brand,model,cfg0]=pr;
  const vv=cfg0.vars&&cfg0.vars[vi|0],cfg=Object.assign({},cfg0,vv?Object.fromEntries(Object.entries(vv).filter(([k])=>k!=="n"&&k!=="c")):{});delete cfg.vars;
  const s=cloneSt(base||DEFAULT);
  Object.assign(s,{profile:"cherry",ks:"",rgb:false,keyOv:{},accEsc:false,accEnter:false,accArrows:false,spaceColor:"alpha",view:"caps",legendPos:"corner",
    legStyle:"print",capMat:"PBT",floating:false,media:false,wrist:false,sideLight:false,rgbMode:"wave",rgbColor:"#ffffff",screen:"clock",stab:"plate",stabModel:"",kana:"off",kanaCol:"",kit:"",acPlate:"",acMount:"",acFoam:"",acLube:"",acStab:""},JSON.parse(JSON.stringify(cfg)),{caseModel:`${brand} ${model}`,customBase:false,name:`${brand} ${model}`});
  s.look=Object.assign({},DEFAULT.look,{w:"none"},cfg.look||{});delete s.look.k;s.grad=Object.assign({},DEFAULT.grad,cfg.grad||{});s.pat=Object.assign({},DEFAULT.pat);s.kcPrice=0;
  if(rainy75(s)||s.caseModel==="Evoworks Evo75")s.std="ansi";
  s.plat=platOfSw(s.sw);
  delete s.info;delete s.lookInfo;s.retail=cfg.price||0;delete s.price;delete s.priceX;s.retailKey=withSt(s,retailKey);return s}
function applyPreset(i,vi){
  const pr=PRESETS[i];if(!pr)return;const [brand,model,cfg0]=pr,vv=cfg0.vars&&cfg0.vars[vi|0];
  replaceSt(presetState(i,vi,st));K3.refit=true;
  $("#presetHint").textContent=presetInfo(vv?[brand,model,{...cfg0,...vv}]:pr);
  const source=FACTORY_VARIANT_REFS.get(brand+" "+model);
  if(source){
    const link=document.createElement("a");link.href=source;link.target="_blank";link.rel="noopener noreferrer";
    link.textContent=I18N.lang==="en"?"Manufacturer reference":"Referencia del fabricante";
    $("#presetHint").append(" · ",link)
  }
  render();toast(`${brand} ${model}${vv&&vi?" ("+vv.n+")":""} cargado con su configuración de serie`);
}
function presetInfo(pr){const c=pr[2],f=[],t=I18N.T,en=I18N.lang==="en",prof=PROFILES[c.profile||"cherry"].n;
  f.push(en?`${c.capMat||"PBT"} keycaps${c.legStyle==="shine"?" with backlit legends":""}, ${prof} profile`:`Keycaps ${c.capMat||"PBT"}${c.legStyle==="shine"?" con leyendas retroiluminadas":""}, perfil ${prof}`);
  if(c.floating)f.push("teclas flotantes");if(c.media)f.push("multimedia con rueda");if(c.sideLight)f.push("luces laterales");if(c.wrist)f.push("reposamuñecas");
  if(!c.rgb&&c.hwRGB!==true)f.push("sin RGB");else if(c.rgbMode==="rows")f.push("luz fija por filas");else if(c.rgbMode==="solid")f.push("luz de un color");
  if(en)return`Stock: ${f.map(t).join(", ")}.${c.info?" "+t(c.info):""}${c.lookInfo?" "+t(c.lookInfo):""} Reference price ${c.priceX?"":"approx. "}${fmtE(c.price)}. Colors approximated from photos and official spec sheets.`;
  return`De serie: ${f.join(", ")}.${c.info?" "+c.info:""}${c.lookInfo?" "+c.lookInfo:""} Precio de referencia ${c.priceX?"":"aprox. "}${fmtE(c.price)}. Colores aproximados a partir de fotos y fichas oficiales.`}
function retailKey(){return [st.size,st.std,st.material,st.caseColor,st.sw.brand,st.sw.name].join("|")}

/* ============ estado ============ */
const DEFAULT={caseModel:"",customBase:false,name:I18N.T("Mi teclado"),size:"65",std:I18N.lang==="en"?"ansi":"iso",lang:I18N.lang,material:"alu",caseColor:"#4a4d52",
  sw:Object.assign({},BASE_SW.find(x=>x.name==="Oil King")),themeName:"Carbón",theme:Object.assign({},THEMES[0][1]),
  profile:"cherry",legendPos:"corner",ks:"",spaceColor:"alpha",accEsc:true,accEnter:true,accArrows:false,view:"caps",mode:"2d",bg:0,keyOv:{},screen:"clock",rgb:false,
  legStyle:"print",capMat:"PBT",floating:false,media:false,wrist:false,sideLight:false,rgbMode:"wave",rgbColor:"#ffffff",stab:"screw",stabModel:"",kit:"",retail:0,retailKey:"",plat:"mx",kana:"off",kanaCol:"",
  acPlate:"",acMount:"",acFoam:"",acLube:"",acStab:"",
  grad:{on:false,c1:"#ff7a59",c2:"#8a5cff",c3:"",dir:"h",leg:"auto"},pat:{id:"none",col:"#ffffff",op:.7},kcPrice:0,
  look:{b:"none",bs:"silver",bt:"",u:"left",w:"plate",wf:"mirror",t:0,ind:"none",e:"auto",f:0,a:0,scr:"",sh:"",c2:""}};
const LOOK_OPT={b:["none","tr","tc","tl","br","arrows","front","back","space"],bs:["silver","gold","black","printed","light","lightg"],u:["left","center","right","sl","sr","front"],w:["none","bar","plate","large","glass"],wf:["mirror","brushed","pvd","colored"],ind:["none","tr","arrows","esc"],e:["auto","chamfer","diamond","round","sharp"],sh:["","split","evo","evo75","halo","skel","skel2","retro","rails"],scr:["","fr","frk","under","key","top","end","arrows","col"]};
let st=JSON.parse(JSON.stringify(DEFAULT));
const swF={q:"",type:"all",brand:""};

function encodeState(o){return btoa(unescape(encodeURIComponent(JSON.stringify(o))))}
function decodeState(s){try{const o=JSON.parse(decodeURIComponent(escape(atob(s))));return sanitize(o)}catch(e){return null}}
function sanitize(o){
  if(!o||Array.isArray(o)||typeof o!=="object"||!Object.keys(DEFAULT).some(k=>Object.prototype.hasOwnProperty.call(o,k)))return null;
  const n=JSON.parse(JSON.stringify(DEFAULT));
  for(const k in n){if(Object.prototype.hasOwnProperty.call(o,k)&&o[k]!==null&&typeof o[k]===typeof n[k]&&(typeof n[k]!=="object"||!Array.isArray(o[k])))n[k]=o[k]}
  if(!Object.prototype.hasOwnProperty.call(SIZES,n.size))n.size=DEFAULT.size;
  if(!["iso","ansi"].includes(n.std))n.std="iso";
  if(!["es","en"].includes(n.lang))n.lang="es";
  if(!Object.prototype.hasOwnProperty.call(MATERIALS,n.material))n.material="alu";
  if(!Object.prototype.hasOwnProperty.call(PROFILES,n.profile))n.profile="cherry";
  if(!["alpha","mod","accent"].includes(n.spaceColor))n.spaceColor="alpha";
  if(!["corner","center","top","front"].includes(n.legendPos))n.legendPos="corner";
  if(!["off","sub","mono"].includes(n.kana))n.kana="off";
  n.kanaCol=/^#[0-9a-f]{6}$/i.test(n.kanaCol||"")?n.kanaCol:"";
  if(!["print","shine"].includes(n.legStyle))n.legStyle="print";
  if(!["PBT","ABS","POM","PUD","JEL"].includes(n.capMat))n.capMat="PBT";
  {const g=o.grad&&typeof o.grad==="object"?o.grad:{};n.grad={on:!!g.on,c1:"#"+hex6(g.c1||DEFAULT.grad.c1),c2:"#"+hex6(g.c2||DEFAULT.grad.c2),c3:g.c3?"#"+hex6(g.c3):"",dir:["h","v","d","c"].includes(g.dir)?g.dir:"h",leg:g.leg==="theme"?"theme":"auto"};
   const p=o.pat&&typeof o.pat==="object"?o.pat:{};n.pat={id:Object.prototype.hasOwnProperty.call(PATTERNS,p.id)?p.id:"none",col:"#"+hex6(p.col||"#ffffff"),op:Math.max(.1,Math.min(1,Number(p.op)||.7))};
   n.kcPrice=Number(n.kcPrice)>0&&Number(n.kcPrice)<300?Number(n.kcPrice):0}
  if(!["wave","rows","solid"].includes(n.rgbMode))n.rgbMode="wave";
  n.rgbColor="#"+hex6(n.rgbColor);
  if(!Object.hasOwn(STABS,n.stab))n.stab="screw";
  n.stabModel=STAB_PROD.some(p=>p.id===n.stabModel&&p.t===n.stab)?n.stabModel:"";
  // Construcción acústica: vacío = de serie.
  if(!["","steel","alu","brass","cf","fr4","pc","pp","pom","none"].includes(n.acPlate))n.acPlate="";
  if(!["","tray","integrated","top","oring","gasket","leaf"].includes(n.acMount))n.acMount="";
  if(!["","0","1","2","3"].includes(n.acFoam))n.acFoam="";
  if(!["","none","factory","hand"].includes(n.acLube))n.acLube="";
  if(!["","yes","no"].includes(n.acStab))n.acStab="";
  if(n.size==="60k")n.size="60";
  n.kit=String(n.kit).slice(0,80);
  if(!Object.prototype.hasOwnProperty.call(PLAT,n.plat))n.plat=platOfSw(n.sw);
  {const l=o.look&&typeof o.look==="object"?o.look:{},d=DEFAULT.look;n.look={};
   for(const k in LOOK_OPT)n.look[k]=LOOK_OPT[k].includes(l[k])?l[k]:d[k];
   n.look.bt=String(l.bt||"").slice(0,16);n.look.t=Math.max(0,Math.min(3,Math.round(Number(l.t)||0)));
   n.look.f=Number(l.f)>=12&&Number(l.f)<=40?Number(l.f):0;n.look.c2=/^#[0-9a-f]{6}$/i.test(l.c2||"")?l.c2:"";n.look.fc=/^#[0-9a-f]{6}$/i.test(l.fc||"")?l.fc:"";n.look.a=Number(l.a)>0&&Number(l.a)<=15?Number(l.a):0}
  if(!Object.prototype.hasOwnProperty.call(KEYSETS,n.ks))n.ks="";
  if(!["caps","switches"].includes(n.view))n.view="caps";
  if(!["2d","3d"].includes(n.mode))n.mode="2d";
  if(!["clock","name","img","off"].includes(n.screen))n.screen="clock";
  if(!(Number.isInteger(n.bg)&&n.bg>=0&&n.bg<BGS.length))n.bg=0;
  n.caseColor="#"+hex6(n.caseColor);
  n.theme=Object.fromEntries(Object.keys(DEFAULT.theme).map(c=>[c,"#"+hex6(n.theme[c]||DEFAULT.theme[c])]));
  const s=n.sw||{};n.sw={brand:String(s.brand||"?").slice(0,40),name:String(s.name||"?").slice(0,60),type:Object.prototype.hasOwnProperty.call(TYPES,s.type)?s.type:"L",force:s.force==null?null:(Number(s.force)||null),travel:Number(s.travel)||0,pre:s.pre==null?null:Number(s.pre),stem:"#"+hex6(s.stem),housing:housingOk(s.housing)?s.housing:"k",bottom:s.bottom==null?null:(Number(s.bottom)||null),v:s.v?1:0,note:String(s.note||"").slice(0,60),eur:Number(s.eur)>0&&Number(s.eur)<20?Number(s.eur):null,ex:s.ex?1:0};
  if(s.stock===1)n.sw.stock=1;
  n.retail=Number(n.retail)>0&&Number(n.retail)<2000?Number(n.retail):0;n.retailKey=String(n.retailKey).slice(0,80);
  n.name=String(n.name).slice(0,60);
  if(!("caseModel" in o)){
    const old=n.kit||(n.retailKey?n.name:"");
    if(BASE_PROFILES.has(old)){
      n.caseModel=old;
      const orig=(n.kit?kitByName(old):PRESETS.find(([b,m])=>b+" "+m===old)?.[2])?.look;
      n.customBase=n.look.w!==(orig?.w||"none")||n.look.wf!==(orig?.wf||DEFAULT.look.wf)
    }
  }
  if(!BASE_PROFILES.has(n.caseModel))n.caseModel="";
  n.themeName=String(n.themeName).slice(0,50);
  n.keyOv=cleanOv(o.keyOv);
  // Builds guardados cuando los 60/65% dibujaban º en el sitio de Esc.
  if(/^6[05]/.test(n.size)&&n.keyOv.grave&&!isMagger68(n)){n.keyOv.esc=n.keyOv.esc||n.keyOv.grave;delete n.keyOv.grave}
  return n;
}
function cleanKeyOverride(v){
  const o={cap:"#"+hex6(v.cap),leg:"#"+hex6(v.leg)};
  if(v.txt)o.txt=String(v.txt).slice(0,12);
  if(typeof v.art==="string"&&(ART_BY_ID.has(v.art)||/^img:[a-z0-9]{1,14}$/.test(v.art)))o.art=v.art;
  if(v.metal)o.metal=1;if(v.stock)o.stock=1;
  if(v.jel)o.jel=1;if(KEY_MARKS.has(v.mk))o.mk=v.mk; // tecla suelta de PC transparente · grabado pequeño (keyMark)
  if(o.art&&v.nov===o.art)o.nov=o.art;
  if(v.novIso===true)o.novIso=true;
  return o
}
function cleanOv(src){
  const out={};if(!src||typeof src!=="object")return out;let c=0;
  for(const id in src){if(c>=250)break;const v=src[id];if(!v||typeof v!=="object"||!/^[a-z0-9_]{1,16}$/.test(id))continue;
    const o=out[id]=cleanKeyOverride(v);
    if(id==="enter"&&v.iso&&typeof v.iso==="object")o.iso=cleanKeyOverride(v.iso);
    c++
  }
  return out;
}
function selectedCatalogPack(){
  return [GMK,ALI,KAP].flat().find(p=>p[0]===st.themeName);
}
function keyOverride(k){
  const ov=st.keyOv?.[k.id],active=k.iso&&ov?.iso?ov.iso:ov?.novIso?null:ov;
  if(!active?.nov)return active;
  const kits=NOVELTY_KITS[st.themeName]||[];
  if(kits.some(kit=>kit.keys.some(key=>key[0]===active.nov&&noveltyFits(key,k))))return active;
  const fallback=selectedCatalogPack()?.[2]?.keyOv?.[k.id];
  return k.iso&&fallback?.iso?fallback.iso:fallback
}

/* ============ dibujo ============ */
function lg(defs,id,stops){const g=el("linearGradient",{id,x1:0,y1:0,x2:0,y2:1},defs);for(const [o,c,a] of stops)el("stop",{offset:o,"stop-color":c,"stop-opacity":a},g);return g}
function txt(p,x,y,s,size,fill,anchor,weight){const t=el("text",{x,y,"font-size":size,fill,"text-anchor":anchor||"start","font-weight":weight||500,"font-family":FONT},p);t.textContent=s;return t}
function isoPts(x,y,U,L,T,Rr,B){return [[L,T],[1.5*U-Rr,T],[1.5*U-Rr,2*U-B],[.25*U+L,2*U-B],[.25*U+L,U-B],[L,U-B]].map(([a,b])=>(x+a).toFixed(2)+","+(y+b).toFixed(2)).join(" ")}

const RGB_PAL=["#ff2d55","#ff9f0a","#ffd60a","#30d158","#0ac8ff","#5e5ce6","#bf5af2","#ff2d55"],ROW_PAL=["#ffffff","#ff3b30","#ffa51f","#30d158","#0a84ff","#bf5af2"];
function mixHex(a,b,t){const A=[0,2,4].map(i=>parseInt(hex6(a).slice(i,i+2),16)),B=[0,2,4].map(i=>parseInt(hex6(b).slice(i,i+2),16));return"#"+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,"0")).join("")}
function setBoard(keys,W,H){ // tamaño y filas reales (la columna izquierda marca la altura de cada fila)
  KB_WH=[W,H];KB_ROWS=[...new Set(keys.filter(k=>!k.dev&&k.x<.01).map(k=>k.y))].sort((a,b)=>a-b).slice(0,ROW_PAL.length)}
function rowAt(y){let best=0;KB_ROWS.forEach((r,i)=>{if(Math.abs(r-y)<Math.abs(KB_ROWS[best]-y)-.001)best=i});return best}
function rgbAt(fx,fy){ // color de la luz en un punto del teclado (0..1)
  if(st.rgbMode==="solid")return"#"+hex6(st.rgbColor);
  if(st.rgbMode==="rows")return ROW_PAL[rowAt(fy*KB_WH[1]-.5)];
  const p=RGB_PAL,t=Math.max(0,Math.min(1,fx))*(p.length-1),i=Math.min(p.length-2,Math.floor(t));return mixHex(p[i],p[i+1],t-i);
}
function rgbCanvas(w,h){ // mapa de la luz (sirve para 2D y 3D)
  const cv=document.createElement("canvas");cv.width=w;cv.height=h;const c=cv.getContext("2d");
  if(st.rgbMode==="solid"){c.fillStyle=rgbAt(0,0);c.fillRect(0,0,w,h)}
  else if(st.rgbMode==="rows")KB_ROWS.forEach((y,i)=>{const top=i?(KB_ROWS[i-1]+1+y)/2:0;c.fillStyle=ROW_PAL[i];c.fillRect(0,Math.floor(top/KB_WH[1]*h),w,h)})
  else{const g=c.createLinearGradient(0,0,w,0);RGB_PAL.forEach((col,i,a)=>g.addColorStop(i/(a.length-1),col));c.fillStyle=g;c.fillRect(0,0,w,h)}
  return cv;
}
function rgbKeyCanvas(keys,W,H,ppu){ // luz solo alrededor de cada tecla (como los LED reales), no una placa entera iluminada
  const cw=Math.round(W*ppu),ch=Math.round(H*ppu),cv=rgbCanvas(cw,ch),c=cv.getContext("2d");
  if(st.rgbMode==="rows")for(const k of keys){if(k.dev)continue;c.fillStyle=rgbAt(0,(k.y+k.h/2)/H);c.fillRect(k.x*ppu,k.y*ppu,(k.iso?1.5:k.w)*ppu,k.h*ppu)}
  const q=5,m=document.createElement("canvas");m.width=Math.ceil(W*q);m.height=Math.ceil(H*q);const mc=m.getContext("2d");mc.fillStyle="#fff";
  for(const k of keys){if(k.dev)continue;const r=k.iso?[[k.x,k.y,1.5,1],[k.x+.25,k.y+1,1.25,1]]:[[k.x,k.y,k.w,k.h]];
    for(const [x,y,w,h] of r)mc.fillRect((x+.08)*q,(y+.08)*q,(w-.16)*q,(h-.16)*q)}
  c.globalCompositeOperation="destination-in";c.imageSmoothingEnabled=true;c.drawImage(m,0,0,cw,ch);return cv} // el escalado suaviza el borde
let KB_WH=[15,5],KB_ROWS=[0,1,2,3,4];
const PATTERNS={none:"Sin estampado",web:"Telaraña",marble:"Mármol / perla",glitch:"Glitch cyberpunk",circuit:"Circuito",stars:"Estrellas / galaxia",waves:"Olas",sakura:"Pétalos de sakura",camo:"Camuflaje",grid:"Rejilla retro",stripes:"Rayas diagonales"};
function patCanvas(W,H,ppu){const P=st.pat;if(!P||P.id==="none")return null;const key=[P.id,P.col,W,H,ppu].join("|");if(patCanvas.k===key)return patCanvas.cv;
  const cw=Math.round(W*ppu),ch=Math.round(H*ppu),cv=document.createElement("canvas");cv.width=cw;cv.height=ch;const c=cv.getContext("2d");
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;const col=P.col;c.strokeStyle=col;c.fillStyle=col;c.lineCap="round";
  if(P.id==="web"){const cx=cw*.12,cy=ch*.18,R2=Math.hypot(cw,ch),n=22,ang=[];for(let i=0;i<n;i++)ang.push(i/n*Math.PI*2+rnd()*.15);
    c.lineWidth=Math.max(1,ppu*.035);ang.forEach(a=>{c.beginPath();c.moveTo(cx,cy);c.lineTo(cx+Math.cos(a)*R2,cy+Math.sin(a)*R2);c.stroke()});
    for(let r=ppu*.5;r<R2;r*=1.32){c.beginPath();ang.forEach((a,i)=>{const a2=ang[(i+1)%n],rr=r*(.92+rnd()*.12),mx=cx+Math.cos((a+a2)/2)*rr*.9,my=cy+Math.sin((a+a2)/2)*rr*.9;
      if(!i)c.moveTo(cx+Math.cos(a)*rr,cy+Math.sin(a)*rr);c.quadraticCurveTo(mx,my,cx+Math.cos(a2)*rr,cy+Math.sin(a2)*rr)});c.stroke()}}
  else if(P.id==="marble"){const im=c.createImageData(cw,ch),[r,g,b]=[0,2,4].map(i=>parseInt(hex6(col).slice(i,i+2),16));
    for(let y=0;y<ch;y++)for(let x=0;x<cw;x++){const u=x/ppu,v=y/ppu,s2=Math.sin(u*1.3+3*Math.sin(v*.9+Math.sin(u*.45)*1.6)+1.7*Math.sin((u+v)*.35));const a=Math.max(0,1-Math.abs(s2)*4.5);const i=(y*cw+x)*4;im.data[i]=r;im.data[i+1]=g;im.data[i+2]=b;im.data[i+3]=a*255}
    c.putImageData(im,0,0)}
  else if(P.id==="glitch"){for(let i=0;i<70;i++){const y=rnd()*ch,h=ppu*(.03+rnd()*.12),x=rnd()*cw,w=ppu*(.5+rnd()*4);c.fillStyle=rnd()<.5?col:"#ff2a6d";c.globalAlpha=.5+rnd()*.5;c.fillRect(x,y,w,h)}c.globalAlpha=1}
  else if(P.id==="circuit"){c.lineWidth=Math.max(1,ppu*.04);for(let i=0;i<60;i++){let x=Math.round(rnd()*W*2)/2*ppu,y=Math.round(rnd()*H*2)/2*ppu;c.beginPath();c.moveTo(x,y);
      for(let j=0;j<4;j++){if(j%2){x+=(rnd()-.5)*ppu*3}else{y+=(rnd()-.5)*ppu*2}c.lineTo(x,y)}c.stroke();c.beginPath();c.arc(x,y,ppu*.07,0,Math.PI*2);c.fill()}}
  else if(P.id==="stars"){for(let i=0;i<5;i++){const x=rnd()*cw,y=rnd()*ch,rr=ppu*(1.5+rnd()*2.5),gr=c.createRadialGradient(x,y,0,x,y,rr);gr.addColorStop(0,col);gr.addColorStop(1,"rgba(0,0,0,0)");c.globalAlpha=.25;c.fillStyle=gr;c.fillRect(x-rr,y-rr,rr*2,rr*2)}
    c.globalAlpha=1;c.fillStyle=col;for(let i=0;i<W*H*9;i++){c.globalAlpha=.4+rnd()*.6;c.beginPath();c.arc(rnd()*cw,rnd()*ch,ppu*(.012+rnd()*.03),0,Math.PI*2);c.fill()}c.globalAlpha=1}
  else if(P.id==="waves"){c.lineWidth=Math.max(1,ppu*.05);for(let y0=-ppu;y0<ch+ppu;y0+=ppu*.42){c.beginPath();for(let x=0;x<=cw;x+=4){const y=y0+Math.sin(x/ppu*1.6+y0/ppu)*ppu*.16;x?c.lineTo(x,y):c.moveTo(x,y)}c.stroke()}}
  else if(P.id==="sakura"){for(let i=0;i<W*H*1.1;i++){const x=rnd()*cw,y=rnd()*ch,rr=ppu*(.08+rnd()*.12),rot=rnd()*6;c.globalAlpha=.55+rnd()*.45;
      for(let p=0;p<5;p++){const a=rot+p/5*Math.PI*2;c.beginPath();c.ellipse(x+Math.cos(a)*rr,y+Math.sin(a)*rr,rr*.9,rr*.55,a,0,Math.PI*2);c.fill()}}c.globalAlpha=1}
  else if(P.id==="camo"){const cols=[col,shade(col,.25),shade(col,-.25)];for(let i=0;i<W*H*2.2;i++){c.fillStyle=cols[i%3];c.beginPath();const x=rnd()*cw,y=rnd()*ch;
      for(let a=0;a<=12;a++){const an=a/12*Math.PI*2,rr=ppu*(.35+rnd()*.35);a?c.lineTo(x+Math.cos(an)*rr*1.4,y+Math.sin(an)*rr):c.moveTo(x+Math.cos(an)*rr*1.4,y+Math.sin(an)*rr)}c.fill()}}
  else if(P.id==="grid"){c.lineWidth=Math.max(1,ppu*.03);for(let x=0;x<=cw;x+=ppu*.5){c.beginPath();c.moveTo(x,0);c.lineTo(x,ch);c.stroke()}for(let y=0;y<=ch;y+=ppu*.5){c.beginPath();c.moveTo(0,y);c.lineTo(cw,y);c.stroke()}}
  else if(P.id==="stripes"){c.lineWidth=ppu*.18;for(let x=-ch;x<cw+ch;x+=ppu*.55){c.beginPath();c.moveTo(x,ch);c.lineTo(x+ch,0);c.stroke()}}
  patCanvas.k=key;patCanvas.cv=cv;return cv}
function readable(c,cap){ // aclara u oscurece el color del LED lo justo para que se lea sobre la tecla
  if(contrast(c,cap)>=3)return c;
  const to=contrast("#ffffff",cap)>=3?"#ffffff":"#101014";
  for(let t=.1;t<1;t+=.1){const m=mixHex(c,to,t);if(contrast(m,cap)>=3)return m}
  return to}
function legColor(k,leg){ // leyendas retroiluminadas: con la luz encendida toman el color del LED
  if(st.legStyle!=="shine"||!st.rgb||st.view==="switches"||st.keyOv[k.id]?.metal)return leg; // la tecla metálica lleva la leyenda grabada, sin luz
  const fx=(k.x+(k.w||1)/2)/KB_WH[0],fy=(k.y+(k.h||1)/2)/KB_WH[1],c=rgbAt(fx,fy);
  const cap=capColors(k).cap;
  return readable(lum(cap)>.6?shade(c,-.32):mixHex(c,"#ffffff",.3),cap); // sobre keycaps claras la luz se ve como color saturado, no blanco
}
function gradAt(k){const g=st.grad,W=KB_WH[0],H=KB_WH[1],fx=(k.x+(k.w||1)/2)/W,fy=(k.y+(k.h||1)/2)/H;
  let t=g.dir==="v"?fy:g.dir==="d"?(fx*.7+fy*.3):g.dir==="c"?Math.min(1,Math.hypot(fx-.5,(fy-.5)*.6)*2.2):fx;t=Math.max(0,Math.min(1,t));
  return g.c3?(t<.5?mixHex(g.c1,g.c2,t*2):mixHex(g.c2,g.c3,(t-.5)*2)):mixHex(g.c1,g.c2,t)}
function capColors(k){
  const ov=keyOverride(k);if(ov)return{cap:ov.cap,leg:ov.leg};
  if(st.grad&&st.grad.on){const cap=gradAt(k),T0=st.theme;let c0=keyClass(k.id);
    const leg=st.grad.leg==="theme"?(c0==="mod"?T0.modLeg:T0.alphaLeg):(lum(cap)>.55?"#2a2a2e":"#f6f6f6");return{cap,leg}}
  const T=st.theme;let c=keyClass(k.id);
  if(isSpace(k.id))c=st.spaceColor;
  if(st.accEsc&&k.id==="esc")c="accent";
  if(st.accEnter&&(k.id==="enter"||k.id==="kpenter"))c="accent";
  if(st.accArrows&&ARROWS[k.id])c="accent";
  return c==="accent"?{cap:T.accent,leg:T.accentLeg}:c==="mod"?{cap:T.mod,leg:T.modLeg}:{cap:T.alpha,leg:T.alphaLeg};
}
function capShell(k){
  if(keyOverride(k)?.jel)return "JEL";
  // RS7 V3 mixes translucent PC modifiers with dual-layer alphas.
  return st.caseModel==="ATK RS7 V3"&&st.capMat==="PUD"&&st.ks==="gaming"&&
    keyClass(k.id)==="mod"&&!isSpace(k.id)&&!st.keyOv[k.id]?"JEL":st.capMat
}
function drawKey(p,k,x,y,U){
  const P=roundStockKey(k)?{...PROFILES[st.profile],l:4,r:4,t:4,b:4,ri:24,ro:26,cyl:false}:PROFILES[st.profile],g=1.5,{cap:cap0,leg}=capColors(k),ov0=keyOverride(k),ra=ov0&&ov0.art&&artById(ov0.art),resin2=ra?.k==="resin";
  const cap=resin2?mixHex(cap0,"#e6edf2",.42):cap0; // artisan de resina: el color queda en el fondo
  const shell=resin2||ov0?.metal?"":capShell(k);
  const grp=el("g",{"data-id":k.id,opacity:shell==="JEL"&&!ov0?.jel?.82:1},p),top=shade(cap,.06);
  if(ov0?.jel&&!k.iso&&!resin2){drawClearKey(grp,k,x,y,U,P,cap,leg,ov0);return}
  let side=shade(cap,shell==="JEL"?-.08:-.2);
  if(shell==="PUD"){
    const id="pud"+(++CLIPN),glow=st.rgb?rgbAt((k.x+k.w/2)/KB_WH[0],(k.y+k.h/2)/KB_WH[1]):"#dce1e6";
    const gradient=el("linearGradient",{id,x1:"0%",x2:"0%",y1:"0%",y2:"100%"},el("defs",{},grp));
    for(const [offset,c] of [[0,mixHex(glow,"#ffffff",.48)],[.74,cap],[.848,cap],[.87,mixHex(glow,"#ffffff",.55)],[.945,mixHex(glow,"#fffafa",.3)],[1,shade(glow,-.24)]])
      el("stop",{offset,"stop-color":c},gradient);
    side="url(#"+id+")"
  }
  let ix,iy,iw,ih;
  if(k.iso){
    const d=g+P.ro;
    el("polygon",{points:isoPts(x,y,U,d,d,d,d),fill:side,stroke:side,"stroke-width":P.ro*2,"stroke-linejoin":"round"},grp);
    const ri=P.ri,pts=isoPts(x,y,U,g+P.l+ri,g+P.t+ri,g+P.r+ri,g+P.b+ri);
    const wall="iw"+(++CLIPN),mask=el("mask",{id:wall},grp);
    el("polygon",{points:isoPts(x,y,U,d,d,d,d),fill:"#fff",stroke:"#fff","stroke-width":P.ro*2,"stroke-linejoin":"round"},mask);
    el("rect",{x:x+g,y:y+g,width:1.5*U-2*g,height:2*U-2*g,fill:"url(#capWall)",mask:`url(#${wall})`},grp);
    el("polygon",{points:pts,fill:top,stroke:"url(#capLip)","stroke-width":ri*2+1.8,"stroke-linejoin":"round"},grp);
    el("polygon",{points:pts,fill:top,stroke:top,"stroke-width":ri*2,"stroke-linejoin":"round"},grp);
    el("polygon",{points:pts,fill:"url(#capGloss)"},grp);
    el("polygon",{points:pts,fill:"url(#dishSph)"},grp);
    if(st.pat.id!=="none")el("polygon",{points:pts,fill:"url(#kbPat)",opacity:st.pat.op},grp);
    ix=x+g+P.l;iy=y+g+P.t;iw=1.5*U-2*g-P.l-P.r;ih=U-2*g-P.t-P.b;
  }else{
    const w=k.w*U,h=k.h*U;
    el("rect",{x:x+g-.6,y:y+g+1.6,width:w-2*g+1.2,height:h-2*g+.6,rx:P.ro+.6,fill:"#000",opacity:.34},grp);
    el("rect",{x:x+g,y:y+g,width:w-2*g,height:h-2*g,rx:P.ro,fill:side},grp);
    el("rect",{x:x+g,y:y+g,width:w-2*g,height:h-2*g,rx:P.ro,fill:"url(#capWall)"},grp);
    ix=x+g+P.l;iy=y+g+P.t;iw=w-2*g-P.l-P.r;ih=h-2*g-P.t-P.b;
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:top,stroke:"url(#capLip)","stroke-width":.9},grp);
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:"url(#capGloss)"},grp);
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:isSpace(k.id)?"url(#capGloss)":P.cyl&&k.h<2?"url(#dishCyl)":"url(#dishSph)"},grp);
    if(!ra&&["f","j","kp5"].includes(k.id))el("rect",{x:ix+iw/2-5,y:iy+ih-6,width:10,height:1.55,rx:.7,fill:shade(cap,.22),stroke:shade(cap,-.16),"stroke-width":.6},grp);
    if(st.pat.id!=="none"&&!(st.keyOv[k.id]&&st.keyOv[k.id].art))el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:"url(#kbPat)",opacity:st.pat.op},grp);
  }
  const ov=ov0,art=ov&&artById(ov.art);
  if(resin2){const cvv=resinCloud(cap0,(k.id.length*131)%997+1,k.iso?1.25:k.w,k.iso?1:k.h);cvv._u=cvv._u||cvv.toDataURL();
    const id="rc"+(++CLIPN),cp=el("clipPath",{id},grp);if(k.iso)el("polygon",{points:isoPts(x,y,U,g,g,g,g)},cp);else el("rect",{x:x+g,y:y+g,width:k.w*U-2*g,height:k.h*U-2*g,rx:P.ro},cp);
    const im=el("image",{x:x+g,y:y+g,width:(k.iso?1.5:k.w)*U-2*g,height:(k.iso?2:k.h)*U-2*g,preserveAspectRatio:"none","clip-path":`url(#${id})`},grp);im.setAttribute("href",cvv._u)}
  if(art&&!art.img&&!art.print){
    drawSculpt2D(grp,art,k,x,y,U);
    if(resin2&&!k.iso){ // canto y brillo de la resina pulida
      el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri+2,fill:"url(#resinShine)",stroke:"#ffffff","stroke-opacity":.42,"stroke-width":.9},grp)
    }
    return
  }
  if(art){
    if(k.iso&&art.portrait)drawArt2D(grp,art,ix+.25*U,iy,iw-.25*U,ih+U);
    else drawArt2D(grp,art,ix,iy,iw,ih);
    return
  }
  const lc=legColor(k,leg);
  if(st.legendPos==="front"){drawFront(grp,k,x,y,U,ix,iw,iy+ih,lc);return}
  drawLegend(grp,k,ix,iy,iw,ih,lc);
}
function drawFront(p,k,x,y,U,ix,iw,yTop,c){ // leyenda impresa en la cara frontal de la tecla
  const L=keyLegend(k);if(!L)return;
  const yb=k.iso?yTop+(y+2*U-1.5-yTop)/2+2.5:yTop+(y+(k.h||1)*U-1.5-yTop)/2+2.6;
  if(L.t==="icon"){
    const d=LEG_ICONS[L.m],size=Math.min(8,iw*.55);
    if(d)el("path",{d,fill:c,"fill-rule":"evenodd",transform:`translate(${ix+(iw-size)/2} ${yb-2.6-size/2}) scale(${size/100})`},p);
    return
  }
  let s=L.t==="mod"?L.m:L.t==="sym"?(L.s?L.s+" "+L.b:L.b):L.t==="letter"?L.b:L.m;if(L.k)s+=" "+L.k;
  let fs=symbolLegend(s)?11:7.2;const w=s.length*fs*.58;if(w>iw-2)fs=Math.max(5,fs*(iw-2)/w);
  const t=txt(p,ix+iw/2,yb,s,fs,c,"middle",600);if(L.k||L.t==="kana")t.setAttribute("font-family",KFONT);
}
let CLIPN=0;
function drawArt2D(p,a,ix,iy,iw,ih){
  if(a.img){const id="ac"+(++CLIPN),cp=el("clipPath",{id},p);el("rect",{x:ix,y:iy,width:iw,height:ih,rx:5},cp);
    const im=el("image",{x:ix,y:iy,width:iw,height:ih,preserveAspectRatio:"xMidYMid slice","clip-path":`url(#${id})`},p);im.setAttribute("href",a.img);
    el("rect",{x:ix,y:iy,width:iw,height:ih,rx:5,fill:"url(#capGloss)"},p);return}
  const [vw,vh]=a.vb||[100,100],rot=!!a.vb&&!a.portrait&&ih>iw*1.2,sc=(rot?Math.min(ih/vw,iw/vh):Math.min(iw/vw,ih/vh))*.96;
  const g=el("g",{transform:`translate(${(ix+iw/2).toFixed(2)} ${(iy+ih/2).toFixed(2)})${rot?" rotate(-90)":""} scale(${sc.toFixed(4)}) translate(${-vw/2} ${-vh/2})`},p);
  a.L.forEach(([d,c,o])=>{
    const e=/Z/i.test(d)?el("path",{d,fill:c,"fill-rule":"evenodd"},g):el("path",{d,fill:"none",stroke:c,"stroke-width":4,"stroke-linecap":"round","stroke-linejoin":"round"},g);
    if(o)e.setAttribute("opacity",o)
  })
}
function keyLegend(k){
  const ov=keyOverride(k);
  if(ov&&ov.txt==="💡")return{t:"icon",m:"bulb"};
  if(ov&&ov.txt){const t=ov.txt;return [...t].length<=3&&!/^(macro|extra)\d$/.test(k.id)?{t:"art",m:t}:{t:"mod",m:t}}
  const L=stockLegend(k,legendFor(k.id,st.lang,st.std==="iso")),kn=st.kana!=="off"&&KANA[k.id];
  if(!L||!kn||L.t==="icon")return L;
  if(st.kana==="mono")return{t:"kana",m:kn};       // kit Hiragana: solo el kana, grande
  return Object.assign({},L,{k:kn});                 // kit Gaijin: letra latina + kana pequeño
}
// Tecla de PC transparente: hueco oscuro, switch y vástago vistos a través, paredes pulidas y rótulo encima.
function drawClearKey(p,k,x,y,U,P,cap,leg,ov){
  const g=1.5,w=k.w*U-2*g,h=k.h*U-2*g,x0=x+g,y0=y+g,x1=x0+w,y1=y0+h,ix=x0+P.l,iy=y0+P.t,iw=w-P.l-P.r,ih=h-P.t-P.b,ex=ix+iw,ey=iy+ih;
  const hi=mixHex(cap,"#ffffff",.5),id="ck"+(++CLIPN),clip=el("clipPath",{id},p);
  el("rect",{x:x0,y:y0,width:w,height:h,rx:P.ro},clip);
  el("rect",{x:x0-.6,y:y0+1.6,width:w+1.2,height:h+.6,rx:P.ro+.6,fill:"#000",opacity:.34},p);
  const body=el("g",{"clip-path":`url(#${id})`},p),poly=(pts,fill,opacity)=>el("polygon",{points:pts,fill,opacity},body);
  el("rect",{x:x0,y:y0,width:w,height:h,fill:mixHex(cap,"#0b0b0d",.8)},body);
  // Switch y vástago, al fondo.
  const cx=ix+iw/2,cy=iy+ih/2+U*.03,s=U*.27,r=U*.125,a=U*.075,t=U*.024;
  el("rect",{x:cx-s,y:cy-s,width:2*s,height:2*s,rx:2,fill:mixHex(cap,"#000000",.72),stroke:cap,"stroke-opacity":.45,"stroke-width":.8},body);
  el("circle",{cx,cy,r,fill:cap,"fill-opacity":.45,stroke:hi,"stroke-opacity":.35,"stroke-width":.7},body);
  el("path",{d:`M${cx-a} ${cy-t}H${cx-t}V${cy-a}H${cx+t}V${cy-t}H${cx+a}V${cy+t}H${cx+t}V${cy+a}H${cx-t}V${cy+t}H${cx-a}Z`,fill:hi,"fill-opacity":.5},body);
  // Cuatro paredes con su propia luz y las aristas claras que las separan.
  poly(`${x0},${y0} ${x1},${y0} ${ex},${iy} ${ix},${iy}`,hi,.34);
  poly(`${x0},${y0} ${ix},${iy} ${ix},${ey} ${x0},${y1}`,cap,.62);
  poly(`${x1},${y0} ${x1},${y1} ${ex},${ey} ${ex},${iy}`,cap,.5);
  poly(`${x0},${y1} ${ix},${ey} ${ex},${ey} ${x1},${y1}`,cap,.74);
  el("path",{d:`M${x0+1} ${y0+1}L${ix+1} ${iy+1}M${x1-1} ${y0+1}L${ex-1} ${iy+1}M${x0+1} ${y1-1}L${ix+1} ${ey-1}M${x1-1} ${y1-1}L${ex-1} ${ey-1}`,stroke:hi,"stroke-opacity":.6,"stroke-width":1,fill:"none"},body);
  el("path",{d:`M${x0+P.l*.5} ${y0+P.t+2}V${ey-1}M${x1-P.r*.5} ${y0+P.t+2}V${ey-1}M${ix+2} ${y1-P.b*.42}H${ex-2}`,stroke:hi,"stroke-opacity":.28,"stroke-width":1.1,"stroke-linecap":"round",fill:"none"},body);
  el("rect",{x:x0+.5,y:y0+.5,width:w-1,height:h-1,rx:P.ro,fill:"none",stroke:hi,"stroke-opacity":.5,"stroke-width":1},p);
  el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:cap,"fill-opacity":.3,stroke:hi,"stroke-opacity":.8,"stroke-width":1},p);
  el("rect",{x:ix,y:iy,width:iw,height:ih,rx:P.ri,fill:"url(#capGloss)"},p);
  const art=artById(ov.art);
  if(art)drawArt2D(p,art,ix,iy,iw,ih);
  else if(st.legendPos==="front")drawFront(p,k,x,y,U,ix,iw,ey,legColor(k,leg));
  else drawLegend(p,k,ix,iy,iw,ih,legColor(k,leg))
}
// Grabados pequeños de las keycaps de Luminkey. Caja de 100 de alto y 100·ar de ancho.
const KEY_MARKS=new Set(["bat","up","down","left","right","box","wb","solo"]);
// Tecla que se dibuja transparente, con el switch a la vista.
function clearKey(k){const ov=keyOverride(k),art=ov&&artById(ov.art);return !!ov?.jel&&!k.iso&&(!art||!!art.print)}
function keyMark(mk,ar,L){
  if(mk==="bat")return legendBar(ar);
  const W=100*ar,ctr=L?.t==="arrow",s=ctr?1:.62,cx=ctr?W/2:W-17,cy=ctr?50:77;
  const at=(pts,c=1)=>"M"+pts.map(([a,b])=>{
    const [u,v]=mk==="down"?[-a,-b]:mk==="left"?[b,-a]:mk==="right"?[-b,a]:[a,b];
    return (cx+u*s).toFixed(1)+" "+(cy+v*s).toFixed(1)}).join("L")+"Z";
  // Chevrón y, enfrente, un triángulo pequeño.
  if(/^(up|down|left|right)$/.test(mk))return at([[0,-20],[17,-3],[12,2],[0,-10],[-12,2],[-17,-3]])+at([[-7,8],[7,8],[0,16]]);
  const box=(x,y,w,h)=>`M${x} ${y}h${w}v${h}h${-w}Z`;
  if(mk==="box")return box(W-36,60,22,22)+box(W-30,66,10,10);
  const o=x=>box(x,71,8,13)+box(x+2.6,73.6,2.8,7.8);
  if(mk==="wb")return`M${W-40} 70h4l2.5 9l2.5 -9h3l2.5 9l2.5 -9h4l-5 15h-3l-2.500 -8l-2.500 8h-3Z`+`M${W-17} 70h7.500q4 0 4 3.800q0 2.700 -2 3.400q2.800 .8 2.800 3.800q0 4 -4.300 4h-8ZM${W-13.8} 72.800v3h3.200q1.400 0 1.400 -1.500t-1.400 -1.500ZM${W-13.8} 78.700v3.500h3.700q1.500 0 1.500 -1.750t-1.500 -1.750Z`;
  // «SOLO» calado en una etiqueta.
  const x=W-54;
  return box(x,65,48,25)+`M${x+5} 71h8v2.600h-5.400v2.600h5.400v7.800h-8v-2.600h5.400v-2.600h-5.400Z`+o(x+16)+`M${x+27} 71h2.600v10.400h4.400v2.600h-7Z`+o(x+36)
}
// Barra de batería de las keycaps del Magger68 dorado.
function legendBar(ar){
  const x=10,w=Math.min(100*ar-20,ar>1.5?104:58),y=58,h=20,b=3;
  return`M${x} ${y}H${x+w}V${y+h}H${x}ZM${x+b} ${y+b}V${y+h-b}H${x+w-b}V${y+b}ZM${x+6} ${y+6}H${x+11}V${y+14}H${x+6}ZM${x+14} ${y+6}H${x+w*.62}L${x+w*.62-7} ${y+14}H${x+14}Z`
}
function drawLegend(p,k,ix,iy,iw,ih,c){
  const mk=keyOverride(k)?.mk;
  let L=keyLegend(k);
  if(mk){el("path",{d:keyMark(mk,iw/ih,L),fill:c,"fill-rule":"evenodd",transform:`translate(${ix} ${iy}) scale(${ih/100})`},p);if(L?.t==="arrow")L=null}
  if(!L)return;
  const ltxt=(...a)=>{const t=txt(...a);if(legFont()!==FONT)t.setAttribute("font-family",legFont());return t};
  const ctr=st.legendPos==="center",top=st.legendPos==="top",pad=4,cx=ix+iw/2,cy=iy+ih/2;
  const alt=s=>{if(!s)return;if(L.k)ltxt(p,ix+iw-pad,iy+11,s,7.5,c,"end").setAttribute("opacity",".72");else ltxt(p,ix+iw-pad,iy+ih-pad,s,8.5,c,"end").setAttribute("opacity",".72")};
  const kc=st.kanaCol||c;
  if(L.t==="kana"){ltxt(p,cx,cy+6.5,L.m,17,kc,"middle",500).setAttribute("font-family",KFONT);return}
  if(L.k){const t=top?ltxt(p,ix+pad,iy+ih-pad,L.k,10,kc,"start",500):ltxt(p,ix+iw-pad,iy+ih-pad+.5,L.k,10.5,kc,"end",500);t.setAttribute("font-family",KFONT);t.setAttribute("opacity",".92")}
  if(L.t==="icon"){const d=LEG_ICONS[L.m];if(!d)return;const sz=Math.min(ih*.42,13),x0=top||L.m==="dash"?cx-sz/2:ix+pad,y0=top?iy+3:L.m==="dash"?cy-sz/2:iy+3;
    el("path",{d,fill:c,"fill-rule":"evenodd",transform:`translate(${x0},${y0}) scale(${sz/100})`},p);return}
  if(top&&(L.t==="letter"||L.t==="sym"||L.t==="mod")){ // arriba y centradas (típico de teclados gaming con LED norte)
    if(L.t==="letter")ltxt(p,cx,iy+14,L.b,13,c,"middle",600);
    else if(L.t==="sym"){if(L.s){ltxt(p,cx,iy+11,L.s,10,c,"middle");ltxt(p,cx,iy+22,L.b,10,c,"middle")}else ltxt(p,cx,iy+14,L.b,12,c,"middle")}
    else if(symbolLegend(L.m))ltxt(p,cx,iy+14,L.m,14,c,"middle",600);
    else{let fs=8.5;const maxW=iw-pad*2,wd=L.m.length*fs*.58;if(wd>maxW)fs=Math.max(6,fs*maxW/wd);ltxt(p,cx,iy+11,L.m,fs,c,"middle")}
    alt(L.a);return}
  if(L.t==="arrow"){ltxt(p,cx,cy+5,L.m,14,c,"middle",600);return}
  if(L.t==="art"){ltxt(p,cx,cy+7,L.m,Math.min(20,ih*.62,iw*1.45/[...L.m].length),c,"middle",700);return}
  if(L.t==="letter"){
    if(ctr)ltxt(p,cx,cy+5,L.b,14,c,"middle",600);else ltxt(p,ix+pad,iy+14,L.b,13,c,"start",600);
    alt(L.a);return}
  if(L.t==="sym"){
    if(ctr){if(L.s){ltxt(p,cx,cy-1,L.s,11,c,"middle");ltxt(p,cx,cy+12,L.b,11,c,"middle")}else ltxt(p,cx,cy+5,L.b,13,c,"middle")}
    else{if(L.s)ltxt(p,ix+pad,iy+12,L.s,11,c);ltxt(p,ix+pad,L.s?iy+ih-pad:iy+14,L.b,L.s?11:13,c)}
    alt(L.a);return}
  // modificador
  if(symbolLegend(L.m)){ctr?ltxt(p,cx,cy+5,L.m,15,c,"middle",600):ltxt(p,ix+pad,iy+14,L.m,15,c,"start",600);return}
  let fs=9;const maxW=iw-pad*2,words=L.m.split(" ");let lines=[L.m];
  const wid=(s,f)=>s.length*f*.58;
  if(wid(L.m,fs)>maxW&&words.length>1)lines=[words[0],words.slice(1).join(" ")];
  const longest=Math.max(...lines.map(s=>wid(s,fs)));if(longest>maxW)fs=Math.max(6.5,fs*maxW/longest);
  lines.forEach((s,i)=>{if(ctr)ltxt(p,cx,cy+fs*.35+(i-(lines.length-1)/2)*(fs+2),s,fs,c,"middle");else ltxt(p,ix+pad,iy+11+i*(fs+2),s,fs,c)});
}
// Shared by the SVG and instanced WebGL views. Only use a product-specific
// mould when the switch name identifies it. Custom housing colours still win.
function southFacing(s){
  if(s.customBase)return false;
  return ["Yunzii AL66","Glorious GMMK Pro","Glorious GMMK Pro (Barebone 75%)",
    "MonsGeek FUN60 Pro","MonsGeek FUN60 Ultra"].includes(s.caseModel)
}
function switchMould(s){
  const box=/\bbox\b/i.test(s.name);
  return {box,raw:s.brand==="Geon"&&/^Raw HE/.test(s.name),
    split:/oil king/i.test(s.name),optical:platOfSw(s)==="optical",mag:platOfSw(s)==="he"}
}
function stabFinish(){
  const p=stabProd(),id=p?.id,plate=st.stab==="plate";
  const [body,slider,alpha]=({
    durock_v2:["#cdd4da","#f4f3ec",.62],durock_v3:["#bac0c7","#eeeeea",.65],
    zeal_v2:["#e1e9ee","#e9eeee",.59],gateron_ink:["#433e4d","#61545f",.78],
    tx_ap_clip:["#25252a","#323238",1],tx_ap_screw:["#25252a","#323238",1],
    everglide_panda_v3:["#21232a","#f6f4f1",1],cherry_clip:["#28272a","#333237",1]
  })[id]||[plate?"#3e4148":"#2d2e35","#e9e5d8",1];
  return {body,slider,alpha,wire:/gold|oro/i.test((p?.n||"")+" "+(p?.note||""))?"#eabc63":"#d9dce1"}
}
function plateFinish(){
  const plate=buildOf(st).plate;
  if(st.caseModel==="Wooting 80HE"&&!st.acPlate)return "#d9dbe1";
  if(maggerCase(st)&&!st.acPlate)return "#d5d3cf";
  return ({alu:"#777d85",steel:"#93979d",brass:"#b39965",fr4:"#3a3f45",pc:"#acb6bd",
    pom:"#d6d5cb",cf:"#35383d",carbon:"#35383d"})[plate]||"#7d838b"
}
function drawSwitch(p,k,x,y,U){
  p=el("g",{"data-id":k.id},p);
  const s=st.sw;let cx=x+k.w*U/2,cy=y+k.h*U/2;
  if(k.iso){cx=x+.875*U;cy=y+U}
  const co=.735*U;el("rect",{x:cx-co/2,y:cy-co/2,width:co,height:co,rx:1.2,fill:"#26282c"},p); // hueco de la placa
  if(hasStab(k)){ // stabs con su alambre
    const finish=stabFinish();
    p=el("g",{"data-part":"stabs"},p);
    const off=stabOffset(k)*U,v=k.h>=2;
    for(const sg of[-1,1]){const sx=v?cx:cx+sg*off,sy=v?cy+sg*off:cy;
      // Cotas reales a 54 px por tecla; el alambre queda hacia el usuario, como en 3D.
      const g=el("g",{transform:`translate(${sx} ${sy})${v?" rotate(90)":""}`},p);
      const r=(x,y,width,height,rx,fill,more)=>el("rect",{x,y,width,height,rx,fill,...more},g);
      const cross=()=>el("path",{d:"M-5.7 -1.7H-1.8V-5.7H1.8V-1.7H5.7V1.7H1.8V5.7H-1.8V1.7H-5.7Z",fill:finish.slider,stroke:shade(finish.slider,-.3),"stroke-width":.6},g);
      if(st.stab==="costar"){ // sin caja: inserto de la keycap y clip de placa que sujeta el alambre
        r(-5.4,-13,10.8,26,1,"#17181b");r(-3.3,-5.4,6.6,10.8,1.2,shade(finish.slider,-.12));cross();
        r(-sg*7.5-4,19.8,8,7,1,"#3e4148",{stroke:"#7d828a","stroke-width":.7});
        continue}
      r(-10,-18,20,38,1.6,"#1b1c20");
      const line={stroke:shade(finish.body,lum(finish.body)>.4?-.35:.22),"stroke-width":.7},glass={opacity:finish.alpha,...line};
      r(-9.4,-16.7,18.8,25.7,1.8,finish.body,glass);
      for(const q of [-1,1])r(q<0?-9.4:2.9,8.6,6.5,10.4,1,shade(finish.body,-.12),glass);
      r(-6.6,-14,13.2,3.5,.8,"#101115",{opacity:.8});
      r(-6.5,-7.7,13,15.6,1,shade(finish.slider,-.1),{stroke:"#121317","stroke-width":.6});cross();
      if(st.stab==="screw"){
        el("circle",{cx:0,cy:-21.4,r:5,fill:"#d9a94e",stroke:"#7b5a1f","stroke-width":.7,"stroke-dasharray":"1.1 .6"},g);
        el("circle",{cx:0,cy:-21.4,r:3.6,fill:"#e3bd6c"},g);el("path",{d:"M-2 -21.4H2M0 -23.4V-19.4",stroke:"#5d4418","stroke-width":1},g)}
      else if(st.stab==="plate"||st.stab==="low")r(-8.5,-21,17,4,1,shade(finish.body,.1),line);
      else if(st.stab==="top"){ // cuña de bloqueo a la vista, por encima de la placa
        r(-8.8,-24.6,17.6,7.4,1,finish.body,line);r(-3.8,-23,7.6,4,.7,"#e0b24a",{stroke:"#6d5521","stroke-width":.6})}
      else for(const q of [-1,1])r(q*4.2-1.4,-21,2.8,4.6,.6,finish.body,line)
    }
    const under=!["plate","low","costar"].includes(st.stab);
    // En los de PCB el travesaño va por debajo de la placa: solo se ven los brazos en la ranura.
    const wire=d=>{el("path",{d,fill:"none",stroke:"#3c3f45","stroke-width":4,"stroke-linecap":"round"},p);el("path",{d,fill:"none",stroke:finish.wire,"stroke-width":2.6,"stroke-linecap":"round"},p)};
    for(const sg of[-1,1])if(under)wire(v?`M${cx-9.5} ${cy+sg*off}H${cx-18}`:`M${cx+sg*off} ${cy+9.5}V${cy+18}`);
    if(!under)wire(v?`M${cx-8} ${cy-off}H${cx-19.3}Q${cx-23.3} ${cy-off} ${cx-23.3} ${cy-off+4}V${cy+off-4}Q${cx-23.3} ${cy+off} ${cx-19.3} ${cy+off}H${cx-8}`:
      `M${cx-off} ${cy+8}V${cy+19.3}Q${cx-off} ${cy+23.3} ${cx-off+4} ${cy+23.3}H${cx+off-4}Q${cx+off} ${cy+23.3} ${cx+off} ${cy+19.3}V${cy+8}`);
    p=p.parentNode;
  }
  const part=el("g",{"data-part":"switches"},p);
  const led=st.rgb?rgbAt((k.x+k.w/2)/KB_WH[0],(k.y+k.h/2)/KB_WH[1]):"#46505c";
  el("use",{href:"#switchMould",x:cx,y:cy,color:led},part)
}
// Draw the mould once per keyboard. Each use retains its LED and hit target.
function switchDrawing(defs){
  const s=st.sw,m=switchMould(s),p=el("g",{id:"switchMould",transform:southFacing(st)?"rotate(180)":"rotate(0)"},defs);
  const {hc,clear,tint,base}=housingLook(s.housing),body=clear?tint||"#d1dee4":hc;
  const edge=clear?"#edf6ff":shade(body,.24),sole=base||shade(body,-.45);
  const rect=(x,y,width,height,rx,fill,opacity=1)=>el("rect",{x,y,width,height,rx,fill,opacity},p);
  const path=(d,stroke,w=1,opacity=1)=>el("path",{d,fill:"none",stroke,"stroke-width":w,"stroke-linejoin":"round",opacity},p);
  const name=s.brand+" "+s.name,diffused=DIFFUSER_SW.has(name),alpha=clear?tint?.62:.34:1;
  // Labios de la base, marco, cuerpo, paneles laterales y ventana del LED: las mismas cotas que el molde 3D.
  for(const x of [-1,1])for(const y of [-1,1])rect(x<0?-22.1:8.2,y<0?-22.1:16.7,13.9,5.4,1.6,sole);
  for(const y of [-22,18.6])rect(-3,y,6,3.4,.6,shade(sole,.08));
  rect(-20.7,-20.7,41.4,41.4,3.1,clear?"#8d979c":shade(sole,-.45),clear?.5:1);
  if(clear){
    for(const r of [8.4,10])el("circle",{cx:0,cy:0,r,fill:"none",stroke:"#dae1e2","stroke-width":.9},p);
    if(!m.optical&&!m.mag)path("M-7 13H7M-4.5 11.3V8M4.5 11.3V8","#e2a35a",1.7)
  }
  el("path",{d:"M-17.6 -20.7H17.6Q20.7 -20.7 20.7 -17.6V17.6Q20.7 20.7 17.6 20.7H-17.6Q-20.7 20.7 -20.7 17.6V-17.6Q-20.7 -20.7 -17.6 -20.7ZM-16.7 -16.7V16.7H16.7V-16.7Z",fill:body,"fill-rule":"evenodd",opacity:alpha},p);
  path("M-18.7 -18.7H18.7V18.7H-18.7Z",edge,.7,.55);
  for(const q of [-1,1]){
    for(const y of [-15.8,10.4])rect(q<0?-17.6:15.4,y,2.2,5.6,.4,sole);
    el("path",{d:`M${14.4*q} -9L${19.2*q} -9.3V9.3L${14.4*q} 9Z`,fill:shade(body,q<0?.1:-.2),opacity:alpha},p);
    el("path",{d:`M${11.7*q} -11.3L${11.7*q} -18.4H${14.5*q}V-11.3Z`,fill:shade(body,.12),opacity:alpha},p)
  }
  el("path",{d:"M-14.5 -11.3H14.5V14.4Q14.5 17.6 11.3 17.6H-11.3Q-14.5 17.6 -14.5 14.4Z",fill:shade(body,.05),opacity:alpha},p);
  path("M-14.2 14.4V-11H14.2",edge,.8,.7);path("M14.2 -10.6V14.4Q14 17.2 11.3 17.3H-11.3","#121622",.9,.35);
  if(diffused){
    rect(-11.5,-18,23,6.7,.6,st.rgb?"currentColor":shade(body,.38),st.rgb?.95:.9);
    for(let y=-17;y<-11.6;y+=1.5)path(`M-10.8 ${y}H10.8`,"#fff",.5,.28)
  }else{
    rect(-11.5,-17.5,23,6.2,.6,"#14161c",clear?.4:.86);
    rect(-3.8,-15.6,7.6,3.9,.7,m.split?"#494747":"currentColor");
    for(const q of [-1,1])rect(4.4*q-.4,-17,.8,5.6,.2,edge,.35)
  }
  if(m.split)rect(-1.3,-17,2.6,5.4,.3,body);
  if(m.optical)rect(-7,12.2,14,2,.75,"#16141e");
  rect(-20.7,-20.7,41.4,41.4,3.1,"url(#capGloss)");
  rect(-11.3,-8.9,22.6,17.8,1.1,"#15171a");
  rect(-10.1,-7.8,20.2,15.6,.9,shade(s.stem,-.14));
  path("M-9.6 7.3V-7.3H9.6",shade(s.stem,.3),.8,.8);
  if(m.box||m.raw)path("M-7.9 -7.5H7.9V7.5H-7.9Z",s.stem,1.3);
  else if(/Pumpkin/.test(name))for(const q of [-1,1])path(`M${4.6*q} -6H${8.4*q}V6H${4.6*q}`,s.stem,1.8);
  const cross="M-5.8 -1.6H-1.85V-5.8H1.85V-1.6H5.8V1.6H1.85V5.8H-1.85V1.6H-5.8Z";
  el("path",{d:cross,fill:s.stem,stroke:shade(s.stem,.35),"stroke-width":.48},p);
  path("M-5.5 -1.3H-1.55V-5.5H1.62","#fff",.48,.55);
  txt(p,0,14.4,s.brand.toUpperCase(),2.85,shade(body,lum(body)>.4?-.5:.44),"middle",800).setAttribute("opacity",".78");
}
/* pantallita y rueda */
const SCREEN={img:store.get("keeblab-screenimg",null),el:null};
const hasDevice=id=>buildLayout(st.size,st.std==="iso").keys.some(k=>k.id===id);
function hasScreen(){return hasDevice("screen")||(st.size==="98s"&&scrMode()==="top")}
function hasKnob(){return hasDevice("knob")}
function screenImgEl(){if(!SCREEN.img)return null;if(!SCREEN.el){SCREEN.el=new Image();SCREEN.el.onload=()=>{render(true);if(K3.screenTex){drawScreen(K3.screenTex.cv);K3.screenTex.tx.needsUpdate=true;K3.dirty=true}};SCREEN.el.src=SCREEN.img}return SCREEN.el.complete&&SCREEN.el.naturalWidth?SCREEN.el:null}
function renderKeyboard(){
  const svg=$("#kb");while(svg.firstChild)svg.removeChild(svg.firstChild);
  const U=54,{keys,W,H}=buildLayout(st.size,st.std==="iso");setBoard(keys,W,H);
  const fl=st.floating,margins=boardMargins(st,W,H),pad=U*margins.pad,padB=U*margins.padB,padT=U*margins.padT,cw=W*U+pad*2,ch=H*U+padT+padB,sh=26;
  const wrH=st.wrist?U*1.75:0,wrG=U*.3,chT=ch+(st.wrist?wrG+wrH:0),tvTop=st.size==="98s"&&scrMode()==="top"?U*1.5:0;
  svg.setAttribute("viewBox",`-10 ${-6-tvTop} ${cw+20} ${chT+sh+6+tvTop}`);
  const defs=el("defs",{},svg);
  lg(defs,"capGloss",[[0,"#ffffff",.095],[.45,"#ffffff",.012],[1,"#000000",.06]]);lg(defs,"mirrorG",[[0,"#f6f7f9",1],[.45,"#9ea3ab",1],[1,"#e6e8ec",1]]);
  lg(defs,"capWall",[[0,"#ffffff",.2],[.14,"#ffffff",0],[.72,"#000000",0],[1,"#000000",.3]]);
  lg(defs,"capLip",[[0,"#ffffff",.5],[.3,"#ffffff",.16],[.75,"#ffffff",.05],[1,"#000000",.2]]);
  lg(defs,"resinShine",[[0,"#ffffff",.42],[.16,"#ffffff",.16],[.34,"#ffffff",0],[.86,"#ffffff",0],[1,"#ffffff",.16]]);
  {const r=el("radialGradient",{id:"artShade"},defs);[[0,.62],[.55,.4],[1,0]].forEach(([o,a])=>el("stop",{offset:o,"stop-color":"#000","stop-opacity":a},r))}
  {const g=el("linearGradient",{id:"dishCyl",x1:0,y1:0,x2:1,y2:0},defs);[[0,"#ffffff",.055],[.45,"#000000",.056],[1,"#ffffff",.04]].forEach(([o,c,a])=>el("stop",{offset:o,"stop-color":c,"stop-opacity":a},g));
   const r=el("radialGradient",{id:"dishSph",cx:.5,cy:.48,r:.6},defs);[[0,"#000000",.08],[.6,"#000000",.025],[1,"#ffffff",.05]].forEach(([o,c,a])=>el("stop",{offset:o,"stop-color":c,"stop-opacity":a},r));}
  controlDefs(defs,ch);
  lg(defs,"caseGloss",[[0,"#ffffff",.25],[.1,"#ffffff",.06],[.8,"#000000",0],[1,"#000000",.28]]);
  const fb=el("filter",{id:"kbBlur",x:"-10%",y:"-80%",width:"120%",height:"260%"},defs);el("feGaussianBlur",{stdDeviation:9},fb);
  const fg=el("filter",{id:"ledGlow",x:"-50%",y:"-50%",width:"200%",height:"200%"},defs);el("feGaussianBlur",{stdDeviation:2.5},fg);
  const M=MATERIALS[st.material],cc=st.caseColor;
  {const pc=patCanvas(W,H,64);if(pc){const pt=el("pattern",{id:"kbPat",patternUnits:"userSpaceOnUse",x:pad,y:padT,width:W*U,height:H*U},defs);const im=el("image",{x:0,y:0,width:W*U,height:H*U,preserveAspectRatio:"none"},pt);im.setAttribute("href",pc._url||(pc._url=pc.toDataURL()))}}
  if(M.wood){
    const pt=el("pattern",{id:"wood",width:160,height:26,patternUnits:"userSpaceOnUse"},defs);
    el("path",{d:"M0 6 C40 2 80 10 160 5 M0 15 C50 19 100 11 160 16 M0 23 C60 20 110 26 160 22",fill:"none",stroke:shade(cc,-.35),"stroke-width":1.4,opacity:.55},pt);
  }
  el("ellipse",{cx:cw/2,cy:chT+6,rx:cw*.47,ry:11,fill:"#000",opacity:.5,filter:"url(#kbBlur)"},svg);
  if(st.wrist){const wc=wristColor(),wy=ch+wrG;
    el("rect",{x:U*.25,y:wy+3,width:cw-U*.5,height:wrH,rx:22,fill:"#000",opacity:.35},svg);
    el("rect",{x:U*.25,y:wy,width:cw-U*.5,height:wrH,rx:22,fill:wc,stroke:shade(wc,-.35),"stroke-width":1.2},svg);
    el("rect",{x:U*.25,y:wy,width:cw-U*.5,height:wrH,rx:22,fill:"url(#caseGloss)",opacity:.45},svg);
    el("rect",{x:U*.25+8,y:wy+8,width:cw-U*.5-16,height:wrH-16,rx:16,fill:"none",stroke:shade(wc,lum(wc)>.5?-.12:.12),"stroke-width":1.2,"stroke-dasharray":"3 3"},svg)}
  const cg=el("g",{},svg);
  const mag=maggerCase(st),section=shellSpec(st);
  if(mag){
    const bevel=MAGGER.bevel*U/19.05,r=MAGGER.r*U/19.05;
    const ramp=(id,stops)=>{
      const g=el("linearGradient",{id,x1:0,y1:0,x2:1,y2:.32},defs);
      for(const [offset,v] of stops)el("stop",{offset,"stop-color":shade(cc,v)},g)
    };
    ramp("magFace",[[0,.26],[.24,.08],[.63,-.09],[.94,-.25],[1,-.15]]);
    ramp("magCut",[[0,.72],[.17,-.37],[.38,.21],[.61,-.47],[.84,.63],[1,-.29]]);
    const box=(n,y,fill)=>el("rect",{x:n,y:y+n,width:cw-2*n,height:ch-2*n,rx:r-n,fill},cg);
    box(1,10,shade(cc,-.67));box(0,6,shade(cc,-.39));
    box(-bevel,0,"url(#magCut)");box(.5,0,"url(#magFace)");
    const brand=el("text",{x:pad+4,y:padT*.62,"font-size":7,"font-family":"sans-serif","font-weight":600,fill:lum(cc)>.4?"#222":"#eee",opacity:.54},cg);
    brand.textContent="Magger";
    const rim=(MAGGER.cut+MAGGER.lip)*U/19.05;
    el("rect",{x:pad-rim,y:padT-rim,width:W*U+2*rim,height:H*U+2*rim,rx:5,fill:"url(#magCut)"},cg);
  }else if(section){
    shellDrawing(cg,defs,section,U,cw,ch,pad,padT,W,H,cc,M)
  }else{
  el("rect",{x:0,y:0,width:cw,height:ch,rx:16,fill:cc,"fill-opacity":M.translucent?(st.material==="acr"?.35:.6):1,stroke:shade(cc,-.32),"stroke-width":1.5},cg);
  if(M.wood)el("rect",{x:0,y:0,width:cw,height:ch,rx:16,fill:"url(#wood)"},cg);
  el("rect",{x:0,y:0,width:cw,height:ch,rx:16,fill:"url(#caseGloss)",opacity:Math.min(1,M.gloss)},cg);
  if(st.material==="brass")el("rect",{x:6,y:4,width:cw-12,height:3,rx:1.5,fill:"#fff",opacity:.35},cg);
  el("rect",{x:2.5,y:2.5,width:cw-5,height:ch-5,rx:14,fill:"none",stroke:"#ffffff","stroke-opacity":["alu","brass"].includes(st.material)?.22:.1,"stroke-width":1.2},cg);
  if(!fl)el("rect",{x:pad-7,y:padT-7,width:W*U+14,height:H*U+14,rx:8,fill:"none",stroke:shade(cc,-.6),"stroke-width":2,opacity:.8},cg);
  }
  const inset=openingGap(st)*U;
  const kw={x:pad-inset,y:padT-inset,width:W*U+2*inset,height:H*U+2*inset,rx:section?Math.min(5,section.r*U*.36):6};
  if(st.view==="switches")el("rect",Object.assign({fill:plateFinish()},kw),cg);
  else if(mag)el("rect",{...kw,fill:st.rgb?"#bdbbb9":"#454549",stroke:"#202025","stroke-width":1.1,rx:3.5},cg);
  else if(M.translucent)el("rect",Object.assign({fill:"#b4b9c0"},kw),cg);
  else el("rect",Object.assign({fill:shade(cc,fl?-.18:-.45)},kw),cg);
  if(st.rgb&&st.view!=="switches"){const url=M.translucent?rgbCanvas(128,32).toDataURL():"";
    const gg=el("g",{opacity:M.translucent?.85:mag?.42:st.capMat==="JEL"?.44:.61,filter:"url(#ledGlow)"},cg); // halo de cada LED bajo su tecla
    for(const k of keys){if(k.dev)continue;const col=rgbAt((k.x+(k.w||1)/2)/W,(k.y+(k.h||1)/2)/H),r=k.iso?[[k.x,k.y,1.5,1],[k.x+.25,k.y+1,1.25,1]]:[[k.x,k.y,k.w,k.h]];
      for(const [x,y,w,h] of r)el("rect",{x:pad+x*U+1,y:padT+y*U+1,width:w*U-2,height:h*U-2,rx:5,fill:col},gg)}
    if(M.translucent){const cp=el("clipPath",{id:"ringClip"},defs);el("path",{d:`M3 3H${cw-3}V${ch-3}H3Z M8 8V${ch-8}H${cw-8}V8Z`,"clip-rule":"evenodd"},cp);
      const im2=el("image",{x:0,y:0,width:cw,height:ch,preserveAspectRatio:"none",opacity:.6,"clip-path":"url(#ringClip)"},cg);im2.setAttribute("href",url)}}
  if(section&&st.caseModel==="Weikav Nut65"){
    el("rect",{x:pad+12.5*U,y:padT+4*U,width:.5*U,height:U+inset+section.lip*U,rx:1.6,fill:"url(#millFace)"},cg)
  }
  if(st.sideLight){for(const sg of[0,1]){const col=st.rgb?rgbAt(sg,.5):"#d9dce2",x=sg?cw-4.5:-.5;
    if(st.rgb)el("rect",{x:x-2,y:ch*.18,width:7,height:ch*.64,rx:3,fill:col,opacity:.8,filter:"url(#ledGlow)"},cg);
    el("rect",{x,y:ch*.2,width:5,height:ch*.6,rx:2.5,fill:col,opacity:st.rgb?.95:.5},cg)}}
  if(isQL75(st)){
    const z=padT*.43;
    el("rect",{x:.6*U,y:z-.6*U,width:cw-1.2*U,height:1.2*U,rx:.5*U,fill:shade(cc,-.16)},cg);
    el("rect",{x:1.25*U,y:z-.27*U,width:cw-2.5*U,height:.54*U,rx:.22*U,fill:"#1e2023"},cg);
    for(const x of [0,cw-.51*U])el("rect",{x,y:z-.55*U,width:.51*U,height:1.1*U,rx:6,fill:"#202124"},cg);
    el("path",{d:"M"+(.94*U)+" "+z+"h-"+(.64*U)+"v"+(1.65*U),fill:"none",stroke:"#616366","stroke-width":.15*U,"stroke-linecap":"round"},cg)
  }
  if(st.media)drawStrip(cg,W,pad,padT,U);
  drawSideControls(cg,cw,ch,U);
  draw2DLook(cg,keys,cw,ch,pad,padT,padB,U);
  if(st.size==="98s"&&scrMode()==="top"){const tw=U*2.7,th=U*1.5;el("rect",{x:pad,y:-th+8,width:tw,height:th,rx:8,fill:"#5a3d2b",stroke:"#2b1d14"},cg);
    const im=el("image",{x:pad+8,y:-th+16,width:tw-16,height:th-16,preserveAspectRatio:"none"},cg);im.setAttribute("href",screenDataURL(2.4,1.1))}
  const kg=el("g",{},svg);
  if(st.view==="switches")switchDrawing(defs);
  drawControlTiles(kg,keys,W,H,pad,padT,U);
  for(const k of keys){const x=pad+k.x*U,y=padT+k.y*U;if(k.dev)drawDevice(kg,k,x,y,U);else st.view==="switches"?drawSwitch(kg,k,x,y,U):drawKey(kg,k,x,y,U)}
  return keyCount(keys);
}
/* hueco sobre el numérico en los 100%: ahí los teclados reales llevan los LEDs de Bloq Num / Mayús / Despl (y a veces el logo) */
function numGap(keys){const nl=keys.find(k=>k.id==="numlk"),km=keys.find(k=>k.id==="kpminus");if(!nl||!km)return null;
  if(keys.some(k=>k.y<nl.y-.01&&k.x+k.w>nl.x+.01))return null;const top=Math.min(...keys.filter(k=>!k.dev).map(k=>k.y));if(nl.y-top<.99)return null;
  return{x:nl.x,y:top,w:km.x+km.w-nl.x,h:1}}
const GAP_ICONS=["1","A","⇣"];
function draw2DLook(p,keys,cw,ch,pad,padT,padB,U){const L=st.look,gap=numGap(keys);draw2DBody(p,keys,cw,ch,pad,padT,U);
  if(gap){const x=pad+gap.x*U+U*.08,y=padT+gap.y*U+U*.1,w=gap.w*U-U*.16,h=U*.8;
    el("rect",{x,y,width:w,height:h,rx:U*.12,fill:"#0c0d10","fill-opacity":.82,stroke:"#fff","stroke-opacity":.08},p);
    const cx0=x+w-U*1.55;for(let i=0;i<3;i++){const cx=cx0+i*U*.6,on=i===0;
      el("circle",{cx,cy:y+h*.38,r:U*.07,fill:on?"#eafff2":"#2c2f35",stroke:on?"#9dffc4":"none","stroke-opacity":.6},p);
      const t=el("text",{x:cx,y:y+h*.78,"text-anchor":"middle","font-size":U*.2,fill:"#aeb3bb","font-family":"system-ui,sans-serif"},p);t.textContent=GAP_ICONS[i]}
    if(L.bt&&L.b==="none"){const t=el("text",{x:x+U*.3,y:y+h*.6,"font-size":U*.26,"font-weight":700,fill:"#d6d9de","letter-spacing":U*.03,"font-family":"system-ui,sans-serif"},p);t.textContent=L.bt.slice(0,12)}}
  if(L.ind!=="none"&&!(gap&&L.ind==="tr")){let x,y;if(L.ind==="tr"){x=cw-pad-U*1.1;y=padT/2}else if(L.ind==="esc"){x=pad+U*.15;y=padT/2}else{const up=keys.find(k=>k.id==="up");if(!up)return;x=pad+(up.x+.2)*U;y=padT+(up.y-.5)*U}
    for(let i=0;i<3;i++)el("circle",{cx:x+i*U*.26,cy:y,r:2.4,fill:i===1?"#f2fff6":"#2a2c30",stroke:"#000","stroke-opacity":.3},p)}
  if(!["tr","tc","tl","br","arrows"].includes(L.b))return;
  let w=U*1.05,h,x,y;
  if(L.b==="br"){h=Math.min(U*.32,padB-8);x=cw-pad-w-U*.15;y=ch-padB/2-h/2}
  else if(L.b==="arrows"){const up=keys.find(k=>k.id==="up");if(!up)return;w=U*1.6;h=U*.38;x=pad+(up.x+.5)*U-w/2;y=padT+(up.y-.55)*U-h/2}
  else{h=Math.min(U*.32,padT-8);x=L.b==="tr"?cw-pad-w-U*.15:L.b==="tl"?pad+U*.15:cw/2-w/2;y=padT/2-h/2}
  if(h<4)return;
  const base={silver:"#d7d9de",gold:"#d6b25a",black:"#1b1c1f",light:"#f4f4f6"}[L.bs];
  if(base){el("rect",{x,y,width:w,height:h,rx:2.5,fill:base,stroke:shade(base,-.35),"stroke-width":.8},p);el("rect",{x,y,width:w,height:h/2,rx:2.5,fill:"#fff",opacity:.25},p)}
  if(L.bt){const t=txt(p,x+w/2,y+h/2+h*.2,L.bt,Math.min(h*.6,w/L.bt.length*1.5),L.bs==="black"?"#c9ccd2":L.bs==="printed"?(lum(st.caseColor)>.55?"#2a2b2f":"#d9dce2"):shade(base,-.55),"middle",700)}}
function wristColor(){return lum(st.caseColor)>.55?"#e6e4df":"#1e1f22"}

/* ============ ficha técnica ============ */
function colorName(h){const f=CASE_COLORS.find(c=>c[1].toLowerCase()===h.toLowerCase());if(f)return f[0];
  const rgb=x=>[0,2,4].map(i=>parseInt(hex6(x).slice(i,i+2),16)),[r,g,bl]=rgb(h);let best=null,bd=1e9;
  for(const [n,c] of CASE_COLORS){const [r2,g2,b2]=rgb(c),d=Math.hypot(r-r2,g-g2,bl-b2);if(d<bd){bd=d;best=n}}
  return bd<45?best:h.toUpperCase()}
function langName(){return st.lang==="es"?"Español":(st.std==="iso"?"Inglés (UK)":"Inglés (US)")}
const gf=f=>f?`${f} gf`:"fuerza n/d";
const nES=x=>String(x).replace(".",I18N.dec);
function swLine(s){return `${TYPES[s.type]} · ${s.force?`act. ${nES(s.force)} gf`:s.bottom?"":"fuerza n/d"}${s.bottom?`${s.force?" · ":""}fondo ${nES(s.bottom)} gf`:""}${s.note?` · ${I18N.T(s.note)}`:""} · ${s.travel?nES(s.travel)+" mm":I18N.T("recorrido n/d")}${s.pre?` (pre ${nES(s.pre)} mm)`:s.type==="HE"?" · actuación ajustable":""}`}
function customCount(){const ids=new Set(buildLayout(st.size,st.std==="iso").keys.map(k=>k.id));return Object.keys(st.keyOv).filter(id=>ids.has(id)).length}
function specItems(n){
  const s=st.sw;
  return[
    ["Layout",`${SIZES[st.size].l} · ${n} teclas`,null],
    ...(hasKnob()?[["Rueda","Rueda metálica de volumen",null]]:[]),
    ...(hasScreen()?[["Pantalla",{clock:"Reloj",name:"Nombre del build",img:"Imagen propia",off:"Apagada"}[st.screen]+(hasKnob()?" · rueda de volumen":"")+(scrMode()==="top"?" · tele aparte":""),null]]:[]),
    ["Formato",`${st.std.toUpperCase()} · ${langName()}`,null],
    ["Carcasa",`${MATERIALS[st.material].n} · ${colorName(st.caseColor)}${st.floating?" · teclas flotantes":""}${st.rgb?" · RGB "+{wave:"arcoíris",rows:"por filas",solid:"color fijo"}[st.rgbMode]:""}`,st.caseColor],
    ...(st.media||st.wrist||st.sideLight?[["Extras",[st.media&&"Multimedia + rueda",st.sideLight&&"Luces laterales",st.wrist&&"Reposamuñecas"].filter(Boolean).join(" · "),null]]:[]),
    ...(st.kit?[["Kit",(()=>{const k=kitByName(st.kit);return k?`${st.kit} · ${k.mount||"barebone"}`:st.kit})(),null]]:[]),
    ["Switches",`${s.brand} ${s.name}`,s.stem],
    ["Stabs",`${STABS[st.stab].c}${stabProd()?" · "+stabProd().n:""} · ${stabLine()}`,null],
    (()=>{const p=priceInfo(),kc=st.kcPrice,gp=gmkInfo(st.themeName);return[kc||st.retail?"Precio aprox.":"Precio aprox. (sin keycaps)",`≈ ${fmtE(p.total+kc)} · ${p.txt}${kc?` + keycaps ~${fmtE(kc)}${gp?.c&&kc!==gp.c?` (con el clon de AliExpress: ≈ ${fmtE(p.total+gp.c)})`:""}`:""}`,null]})(),
    ["Sensación",swLine(s),null],
    ["Keycaps",`${st.themeName}${gmkInfo(st.themeName)?" · "+gmkLabel(st.themeName):""} · ${{PBT:"PBT",ABS:"ABS",POM:"POM",PUD:"pudding",JEL:"gelatina translúcida"}[st.capMat]}${st.legStyle==="shine"?" retroiluminadas":""}${st.grad.on?" · degradado":""}${st.pat.id!=="none"?" · "+PATTERNS[st.pat.id].toLowerCase():""}${st.kcPrice?` · ~${fmtE(st.kcPrice)}${packKind(st.themeName)==="ali"?" en AliExpress":""}`:""} · perfil ${PROFILES[st.profile].n}${st.legendPos==="front"?" · leyendas frontales":""}${customCount()?` · ${customCount()} custom`:""}`,st.theme.alpha]
  ];
}
function renderSpec(n){
  const box=$("#spec");box.textContent="";
  const head=document.createElement("div");head.className="specHead";
  const h=document.createElement("h3");h.textContent=st.name||"Mi teclado";head.appendChild(h);
  const info=renderSpec.price??=document.createElement("span");info.className="specPrice";info.dataset.noi18n="";
  const en=I18N.lang==="en",partial=!st.retail&&(!st.kit||!st.kcPrice);
  const price=(partial?"Subtotal":(en?"Estimate":"Estimación"))+" ≈ "+fmtE(priceInfo().total+st.kcPrice);
  head.appendChild(info);box.appendChild(head);rollText(info,price);
  const g=document.createElement("div");g.className="grid";box.appendChild(g);
  for(const [k,v,c] of specItems(n)){
    const it=document.createElement("div");it.className="it";
    const sm=document.createElement("small");sm.textContent=k;it.appendChild(sm);
    const sp=document.createElement("span");
    if(c){const d=document.createElement("i");d.className="dot";d.style.background=c;sp.appendChild(d)}
    sp.appendChild(document.createTextNode(v));it.appendChild(sp);g.appendChild(it);
  }
  renderFit(box);
  renderBuy(box);
  renderDrivers(box);
}
/* ============ dónde comprar (búsquedas en Amazon.es y AliExpress, sin afiliados) ============ */
const BUY={amz:q=>"https://www.amazon.es/s?k="+encodeURIComponent(q),ali:q=>"https://es.aliexpress.com/w/wholesale-"+encodeURIComponent(q.trim().replace(/\s+/g,"-"))+".html"};
const cleanQ=n=>String(n).replace(/\([^)]*\)/g," ").replace(/[·|]/g," ").replace(/\s+/g," ").trim();
function packKind(name){const n=String(name||"");if(GMK.some(p=>p[0]===n||"GMK "+p[0]===n))return"gmk";if(ALI.some(p=>p[0]===n))return"ali";return""}
function buyItems(){
  const out=[],s=st.sw;
  if(st.retail)out.push(["Teclado",st.name,cleanQ(st.name)+" teclado mecánico"]);
  else if(st.kit){const k=kitByName(st.kit);out.push([k&&k.caseOnly?"Carcasa":"Kit",st.kit,cleanQ(st.kit.replace(/\(solo carcasa\)/,""))+(k&&k.caseOnly?" case":" barebone")]);if(k&&k.caseOnly)k.parts.slice(1).forEach(([n])=>out.push([/PCB/.test(n)?"PCB":"Placa",n,cleanQ(n)+" "+(SIZES[k.size]?SIZES[k.size].c:"")]))}
  const swStock=originalSwitch()||s.stock||/de serie/i.test(s.name);
  if(!swStock)out.push(["Switches",`${s.brand} ${s.name}`,cleanQ(`${s.brand} ${s.name}`)+" switches"]);
  if(!st.retail||st.kcPrice||packKind(st.themeName)){const k=packKind(st.themeName);
    if(k==="gmk"&&st.kcPrice===gmkInfo(st.themeName)?.c)out.push(["Keycaps",st.themeName+" · PBT",cleanQ(st.themeName)+" PBT clone keycaps"]);
    else if(k==="gmk")out.push(["Keycaps",st.themeName,(/^GMK /.test(st.themeName)?"":"GMK ")+cleanQ(st.themeName)+" keycaps"]);
    else if(k==="ali")out.push(["Keycaps",cleanQ(st.themeName),cleanQ(st.themeName)+" keycaps"]);
    else out.push(["Keycaps","Parecidas a tu diseño",`keycaps ${st.capMat==="PUD"?"pudding":st.capMat==="JEL"?"jelly translucent":"PBT"} ${PROFILES[st.profile].n} ${st.std==="iso"?"ISO":"ANSI"}`]);
  }
  const sp=stabProd();if(sp)out.push(["Stabs",sp.n,cleanQ(sp.n)+" stabilizers"]);else if(!st.kit&&!st.retail)out.push(["Stabs",STABS[st.stab].c,`stabilizers ${{screw:"screw-in PCB",clip:"clip-in PCB",costar:"costar",top:"top clip-in",low:"low profile choc"}[st.stab]||"plate mounted"} keyboard`])
  return out}
function buyLinks(q,cls){const w=document.createElement("span");w.className="buyl"+(cls?" "+cls:"");
  for(const [k,lbl] of [["amz","Amazon"],["ali","AliExpress"]]){const a=document.createElement("a");a.href=BUY[k](q);a.target="_blank";a.rel="noopener noreferrer nofollow";a.className="buyb "+k;a.textContent=lbl;a.title=`Buscar «${q}» en ${lbl}`;w.appendChild(a)}
  return w}
function renderBuy(box){const items=buyItems();if(!items.length)return;
  const d=document.createElement("details");d.className="buy";d.open=!!renderBuy.open;d.addEventListener("toggle",()=>{renderBuy.open=d.open});
  const sm=document.createElement("summary");sm.innerHTML="<b>Dónde comprar</b><small>búsquedas en Amazon.es y AliExpress · sin afiliados</small>";d.appendChild(sm);
  const ul=document.createElement("div");ul.className="buyrows";
  for(const [k,n,q] of items){const r=document.createElement("div");r.className="buyr";const t=document.createElement("small");t.textContent=k;const nm=document.createElement("span");nm.textContent=n;r.append(t,nm,buyLinks(q));ul.appendChild(r)}
  d.appendChild(ul);const h=document.createElement("p");h.className="hint";h.textContent="Abren una búsqueda, no una ficha concreta: compara vendedor, número de unidades y si es la versión correcta (ISO/ANSI, 3 o 5 pines) antes de comprar.";d.appendChild(h);box.appendChild(d)}

/* ============ configurar: driver, web o VIA + JSON ============
   Los datos están en src/drivers.js. Son enlaces normales: nada se descarga ni se consulta hasta que se pulsan. */
const DRV_KIND={web:["Configurador web","keyboard"],json:["Archivo JSON para VIA","download"],app:["Descargar driver","download"],page:["Página de descargas","link"],info:["","link"]};
const urlHost=u=>{const o=u.match(/^https:\/\/web\.archive\.org\/web\/\d+\/(.+)/);return new URL(o?o[1]:u).hostname.replace(/^www\./,"")+(o?" (archive.org)":"")};
const DRV_HOSTS={"cdn.shopify.com":"","mega.nz":"MEGA","drive.google.com":"Google Drive"};   // servidores de archivos: el dominio no dice de quién es
const drvName=d=>/^iCUE/.test(d.s)?d.s:d.s.slice(0,1).toUpperCase()+d.s.slice(1);
function driverBlock(key,std){
  const d=DRIVERS[key],box=document.createElement("div");box.className="drv";box.dataset.k=key;box.dataset.std=std;if(!d)return box;
  const add=(tag,cls,txt,to=box)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;to.appendChild(e);return e};
  const h=add("div","drvh");add("b","","Configurar",h);if(d.s)add("span","",drvName(d),h);
  if(d.q==="?")add("span","tag","sin confirmar",h);else if(d.q==="nd")add("span","tag","no encontrado",h);
  if(d.n)add("p","drvn",d.n);
  const fits=l=>!l.std||l.std===std,ls=[...d.l.filter(fits),...d.l.filter(l=>!fits(l))];   // primero lo que vale para tu distribución
  if(ls.length){const list=add("div","drvl");
    for(const l of ls){const a=add("a","drvb "+l.t+(fits(l)?"":" other"),"",list);a.href=l.u;a.target="_blank";a.rel="noopener noreferrer nofollow";
      a.innerHTML=ico(DRV_KIND[l.t][1]);const tx=add("span","",null,a),isVia=l.t==="web"&&/usevia\.app/.test(l.u);
      add("b","",isVia?"Abrir VIA":DRV_KIND[l.t][0]||l.d,tx);
      const det=[l.t!=="info"&&!(isVia&&l.d==="VIA")&&l.d.replace(isVia?/^VIA · /:/^$/,"")].filter(Boolean),sm=add("small","",null,tx);
      det.forEach((t,i)=>{if(i)sm.append(" · ");add("span","",t,sm)});
      const host=DRV_HOSTS[urlHost(l.u)]??urlHost(l.u);if(host){if(det.length)sm.append(" · ");add("span","",host,sm).dataset.noi18n=""}
      if(!sm.firstChild)sm.remove();
      if(l.std){const g=add("span","tag",l.std.toUpperCase(),a);if(fits(l)&&d.l.some(x=>x.std&&x.std!==std))g.classList.add("ok")}}}
  if(d.l.some(l=>l.t==="json")&&d.l.some(l=>/usevia\.app/.test(l.u))){
    const how=add("details","drvhow");add("summary","","Cómo cargar el archivo en VIA",how);const ol=add("ol","","",how);
    for(const t of ["Conecta el teclado por cable y descarga el archivo JSON. Si viene en .zip, descomprímelo; si se abre en una pestaña, guárdalo con Ctrl+S.","Abre VIA en Chrome o Edge: no funciona en Firefox ni en Safari.","En «Settings», activa «Show Design tab».","En la pestaña «Design», carga el archivo JSON.","Vuelve a «Configure», pulsa «Authorize device» y elige tu teclado."])add("li","",t,ol)}
  if(d.l.length)add("p","drvf",`Enlaces a webs externas, revisados en ${DRV_DATE}. Si el teclado va bien, no actualices el firmware: un archivo equivocado puede dejarlo inservible.`);
  return box}
function driverKey(s){if(s.kit){const k=kitByName(s.kit);return k&&k.size===s.size?s.kit:""}
  const p=s.caseModel&&PRESETS.find(p=>`${p[0]} ${p[1]}`===s.caseModel);return p&&p[2].size===s.size?s.caseModel:""}
function renderDrivers(box){const key=driverKey(st);
  // al cambiar ISO/ANSI, los bloques de los paneles de marcas y kits ponen delante los archivos de esa distribución
  document.querySelectorAll("#presetCfg .drv,#kitCard .drv").forEach(e=>{const pr=e.closest("#presetCfg")&&PRESETS.find(p=>`${p[0]} ${p[1]}`===e.dataset.k),std=pr&&pr[2].std||st.std;
    if(e.dataset.std!==std)e.replaceWith(driverBlock(e.dataset.k,std))});
  if(!key||!DRIVERS[key])return;
  const d=document.createElement("details");d.className="buy cfg";d.open=!!renderDrivers.open;d.addEventListener("toggle",()=>{renderDrivers.open=d.open});
  const sm=document.createElement("summary"),block=driverBlock(key,st.std),head=block.querySelector(".drvh");
  sm.append(...head.childNodes);head.remove();   // aquí el título del bloque hace de desplegable
  d.append(sm,block);box.appendChild(d)}

/* ============ personalizador de colores ============ */
const hexToRgb=h=>{const c=hex6(h);return[0,2,4].map(i=>parseInt(c.slice(i,i+2),16))};
const rgbToHex=a=>"#"+a.map(x=>Math.max(0,Math.min(255,Math.round(x))).toString(16).padStart(2,"0")).join("");
function toHsl(h){let [r,g,b]=hexToRgb(h).map(x=>x/255);const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let hh=0,ss=0;
  if(mx!==mn){const d=mx-mn;ss=l>.5?d/(2-mx-mn):d/(mx+mn);hh=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;hh*=60}return[hh,ss,l]}
function hsl(h,sat,l){h=((h%360)+360)%360;sat=Math.max(0,Math.min(1,sat));l=Math.max(0,Math.min(1,l));const k=n=>(n+h/30)%12,a=sat*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return rgbToHex([f(0),f(8),f(4)].map(x=>x*255))}
const relLum=h=>{const [r,g,b]=hexToRgb(h).map(x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const contrast=(a,b)=>{const x=relLum(a),y=relLum(b);return(Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
/* leyenda legible que conserva el tono: oscurece o aclara el color actual hasta llegar a 4,5:1 */
function fixLeg(bg,leg){if(contrast(bg,leg)>=4.5)return leg;const [h,sa]=toHsl(leg),dark=relLum(bg)>.18;
  for(let i=1;i<=20;i++){const l=dark?Math.max(0,toHsl(leg)[2]-i*.05):Math.min(1,toHsl(leg)[2]+i*.05),c=hsl(h,Math.min(sa,.7),l);if(contrast(bg,c)>=4.5)return c}
  return dark?"#141414":"#f7f7f7"}
function legFor(bg,hue,acc){const dk=hsl(hue,.3,.14),lt=hsl(hue,.18,.96);if(acc&&contrast(bg,acc)>=4.5)return acc;return contrast(bg,dk)>=contrast(bg,lt)?dk:lt}
const CP_SCHEMES={
  mono:(h,s,l)=>({alpha:hsl(h,s*.35,.9),mod:hsl(h,s*.55,.66),accent:hsl(h,Math.max(s,.5),Math.min(Math.max(l,.42),.6))}),
  comp:(h,s,l)=>({alpha:hsl(h,s*.22,.93),mod:hsl(h,Math.max(s,.35),Math.min(Math.max(l,.35),.6)),accent:hsl(h+180,Math.min(Math.max(s,.6),.78),.56)}),
  ana:(h,s)=>({alpha:hsl(h,s*.3,.91),mod:hsl(h-32,Math.max(s*.7,.3),.62),accent:hsl(h+32,Math.min(Math.max(s,.6),.8),.55)}),
  tri:(h,s)=>({alpha:hsl(h,.16,.93),mod:hsl(h+120,Math.max(s*.6,.3),.58),accent:hsl(h+240,Math.min(Math.max(s,.6),.78),.56)}),
  split:(h,s)=>({alpha:hsl(h,Math.max(s*.4,.12),.9),mod:hsl(h+150,Math.max(s*.5,.3),.6),accent:hsl(h+210,Math.min(Math.max(s,.65),.8),.56)}),
  pastel:h=>({alpha:hsl(h,.55,.89),mod:hsl(h+40,.5,.8),accent:hsl(h-40,.62,.74)}),
  dark:(h,s,l)=>({alpha:hsl(h,.12,.15),mod:hsl(h,.14,.23),accent:hsl(h,Math.max(s,.6),Math.min(Math.max(l,.5),.62))}),
  retro:h=>({alpha:hsl(42,.38,.88),mod:hsl(36,.1,.66),accent:hsl(h,.62,.48)})};
const CP_NAMES={mono:"monocromo",comp:"complementario",ana:"análogo",tri:"tríada",split:"complementario dividido",pastel:"pastel",dark:"oscuro",retro:"retro"};
function cpScheme(id,base){const [h,sa,l]=toHsl(base),c=CP_SCHEMES[id](h,sa,l);
  return{alpha:c.alpha,alphaLeg:legFor(c.alpha,h,id==="dark"?c.accent:null),mod:c.mod,modLeg:legFor(c.mod,h,id==="dark"?c.accent:null),accent:c.accent,accentLeg:legFor(c.accent,h+(id==="comp"?180:0))}}
const CP={active:"alpha",undo:[],recent:store.get("keeblab-recent",[])};
function cpPush(){const t=JSON.stringify([st.theme,st.themeName,st.kcPrice,st.grad]);if(CP.undo[CP.undo.length-1]!==t){CP.undo.push(t);if(CP.undo.length>40)CP.undo.shift()}$("#cpUndo").disabled=!CP.undo.length}
function cpRecent(c){c=c.toLowerCase();CP.recent=[c,...CP.recent.filter(x=>x!==c)].slice(0,14);store.set("keeblab-recent",CP.recent);cpRenderRecent()}
function cpRenderRecent(){const r=$("#cpRecent");if(!r)return;r.textContent="";
  if(!CP.recent.length){const h=document.createElement("small");h.className="hint";h.textContent="Aún no has usado colores a mano";r.appendChild(h);return}
  CP.recent.forEach(c=>{const b=document.createElement("button");b.type="button";b.className="sw";b.style.background=c;b.title=c;b.setAttribute("aria-label","Color reciente "+c);b.dataset.rc=c;r.appendChild(b)})}
function cpSet(obj,name,anim){cpPush();Object.assign(st.theme,obj);st.themeName=name||"Personalizado";st.kcPrice=0;if(st.grad.on)st.grad.on=false;anim&&fadeAnim();render()}
function cpSync(){const t=st.theme;document.querySelectorAll(".cpHex").forEach(i=>{if(document.activeElement!==i)i.value=t[i.dataset.h].toUpperCase()});
  for(const g of["alpha","mod","accent"]){const b=document.querySelector(`.cpCr[data-fix="${g}"]`);if(!b)continue;const r=contrast(t[g],t[g+"Leg"]);
    b.textContent=r.toFixed(1).replace(".",I18N.dec);b.className="cpCr "+(r>=4.5?"ok":r>=3?"mid":"bad");b.title=`Contraste ${r.toFixed(2)}:1 ${r>=4.5?"— se lee bien":r>=3?"— justito; pulsa para mejorarlo":"— se lee mal; pulsa para arreglarlo"}`}
  document.querySelectorAll(".cpRow").forEach(r=>r.classList.toggle("on",r.dataset.g===CP.active.replace("Leg","")));
  cpPrev()}
function cpPrev(){const p=$("#cpPrev");if(!p)return;const t=st.theme,ks=[["Esc","mod",1.1],["Q","alpha",1],["W","alpha",1],["E","alpha",1],["R","alpha",1],["↵","accent",1.5]],ks2=[["⇧","mod",1.6],["","alpha",3.3],["Fn","mod",1.1]];
  const row=a=>`<div class="cpk">${a.map(([l,g,w])=>`<i style="--w:${w};--c:${t[(g==="mod"&&l==="Esc"&&st.accEsc)?"accent":g]};--l:${t[((g==="mod"&&l==="Esc"&&st.accEsc)?"accent":g)+"Leg"]}">${l}</i>`).join("")}</div>`;
  p.innerHTML=row(ks)+row(ks2)}
function cpInit(){
  const inps=document.querySelectorAll("input[data-c]");
  inps.forEach(inp=>{inp.addEventListener("focus",()=>{CP.active=inp.dataset.c;cpPush();cpSync()});inp.addEventListener("pointerdown",()=>{CP.active=inp.dataset.c;cpPush()});
    inp.addEventListener("input",()=>{st.theme[inp.dataset.c]=inp.value;st.themeName="Personalizado";st.kcPrice=0;renderSoon(true);cpSync()});
    inp.addEventListener("change",()=>cpRecent(inp.value))});
  document.querySelectorAll(".cpHex").forEach(i=>{i.addEventListener("focus",()=>{CP.active=i.dataset.h;i.select();cpSync()});
    i.addEventListener("input",()=>{let v=i.value.trim();if(!v.startsWith("#"))v="#"+v;if(/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(v)){i.classList.remove("bad");cpPush();st.theme[i.dataset.h]="#"+hex6(v);st.themeName="Personalizado";st.kcPrice=0;
      const c=document.querySelector(`input[data-c="${i.dataset.h}"]`);if(c)c.value=st.theme[i.dataset.h];renderSoon(true);cpSync()}else i.classList.add("bad")});
    i.addEventListener("blur",()=>{i.classList.remove("bad");if(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(i.value.trim()))cpRecent(st.theme[i.dataset.h]);cpSync()});
    i.addEventListener("keydown",e=>{if(e.key==="Enter")i.blur()})});
  document.querySelectorAll(".cpCr").forEach(b=>b.addEventListener("click",()=>{const g=b.dataset.fix,t=st.theme,f=fixLeg(t[g],t[g+"Leg"]);if(f!==t[g+"Leg"])cpSet({[g+"Leg"]:f},st.themeName==="Personalizado"?"Personalizado":st.themeName+" (retocado)",1);else toast("Esa leyenda ya se lee bien")}));
  $("#cpFix").addEventListener("click",()=>{const t=st.theme,o={};let n=0;for(const g of["alpha","mod","accent"]){const f=fixLeg(t[g],t[g+"Leg"]);if(f!==t[g+"Leg"]){o[g+"Leg"]=f;n++}}
    if(n){cpSet(o,"Personalizado",1);toast(`${n} leyenda${n>1?"s":""} ajustada${n>1?"s":""} para que se lean bien`)}else toast("Todas las leyendas ya tienen buen contraste")});
  $("#cpSwap").addEventListener("click",()=>{const t=st.theme;cpSet({alpha:t.mod,alphaLeg:t.modLeg,mod:t.alpha,modLeg:t.alphaLeg},"Personalizado",1)});
  $("#cpInvert").addEventListener("click",()=>{const t=st.theme;cpSet({alpha:t.alphaLeg,alphaLeg:t.alpha,mod:t.modLeg,modLeg:t.mod,accent:t.accentLeg,accentLeg:t.accent},"Personalizado",1)});
  $("#cpUndo").addEventListener("click",()=>{const x=CP.undo.pop();if(!x)return;const [t,n,price,grad]=JSON.parse(x);st.theme=t;st.themeName=n;st.kcPrice=price;st.grad=grad;fadeAnim();render();$("#cpUndo").disabled=!CP.undo.length});
  $("#cpScheme").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;const base=$("#cpBase").value;cpSet(cpScheme(b.dataset.v,base),`Paleta ${CP_NAMES[b.dataset.v]} (${base.toUpperCase()})`,1);cpRecent(base);
    $("#cpScheme").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x===b)))});
  $("#cpBase").addEventListener("input",()=>{const on=$("#cpScheme").querySelector('[aria-pressed="true"]');if(on){Object.assign(st.theme,cpScheme(on.dataset.v,$("#cpBase").value));st.themeName=`Paleta ${CP_NAMES[on.dataset.v]} (${$("#cpBase").value.toUpperCase()})`;st.kcPrice=0;renderSoon(true);cpSync()}});
  $("#cpBase").addEventListener("pointerdown",cpPush);
  $("#cpRand").addEventListener("click",()=>{const ids=Object.keys(CP_SCHEMES),id=ids[Math.floor(Math.random()*ids.length)],base=hsl(Math.random()*360,.45+Math.random()*.4,.42+Math.random()*.2);
    $("#cpBase").value=base;cpSet(cpScheme(id,base),`Paleta ${CP_NAMES[id]} (${base.toUpperCase()})`,1);$("#cpScheme").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",String(x.dataset.v===id)))});
  $("#cpRecent").addEventListener("click",e=>{const b=e.target.closest("[data-rc]");if(!b)return;cpSet({[CP.active]:b.dataset.rc},"Personalizado",1)});
  if("EyeDropper" in window){const pk=$("#cpPick");pk.hidden=false;pk.addEventListener("click",async()=>{try{const r=await new window.EyeDropper().open();cpSet({[CP.active]:r.sRGBHex},"Personalizado",1);cpRecent(r.sRGBHex)}catch(e){}})}
  document.querySelectorAll(".cpRow").forEach(r=>r.addEventListener("click",e=>{if(e.target.closest(".cpCr"))return;if(!e.target.closest("input"))CP.active=r.dataset.g;cpSync()}));
  cpRenderRecent();
}

/* ============ UI ============ */
function setPressed(container,val){container.querySelectorAll("button[data-v]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===String(val))))}
function bindSeg(id,key){const c=$("#"+id);c.addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;
    st[key]=b.dataset.v;
    if(key==="stab"&&st.stabModel&&!STAB_PROD.some(p=>p.id===st.stabModel&&p.t===st.stab))st.stabModel="";
    render()})}

// Crea los catálogos al abrir el panel, antes de medir su altura para el acordeón.
function lazyPanel(id,draw){
  const section=document.getElementById(id);
  const once=()=>{if(section.pendingDraw){section.pendingDraw=null;draw()}};
  section.pendingDraw=once;
  if(section.open)once();
  section.addEventListener("toggle",()=>{
    if(!section.open)return;
    once();
    if(id==="secSw"){
      if(renderSwList.plat!==st.plat)renderSwList();
      else updateSwSel();
    }
    if(id==="secCaps")syncThemes();
  });
}
function buildStaticUI(){
  lazyPanel("secSw",renderSwList);
  initTools();initLighting();
  $("#baseStyle").onchange=e=>{st.customBase=e.target.value==="custom";render()};
  $("#size").innerHTML=Object.keys(SIZES).map(k=>`<button data-v="${k}">${SIZES[k].c}</button>`).join("");
  ["size","std","lang","kana","legendPos","spaceColor","view","mode","screen","legStyle","capMat","stab"].forEach(id=>bindSeg(id,id));
  $("#stabModel").addEventListener("change",e=>{st.stabModel=e.target.value;render()});
  ["floating","media","sideLight","wrist"].forEach(id=>$("#"+id).addEventListener("change",e=>{st[id]=e.target.checked;render()}));
  $("#rgbMode").addEventListener("change",e=>{st.rgbMode=e.target.value;if(st.rgbMode!=="wave")st.rgb=true;render()});
  $("#rgbColor").addEventListener("input",e=>{st.rgbColor=e.target.value;st.rgbMode="solid";st.rgb=true;render()});
  $("#camFit").addEventListener("click",()=>camTo(K3.view||"iso"));
  $("#patId").innerHTML=Object.entries(PATTERNS).map(([k,v])=>`<option value="${k}">${v}</option>`).join("");
  const gUp=()=>{K3.group&&(K3.groupN=0);render()};
  $("#gradOn").addEventListener("change",e=>{st.grad.on=e.target.checked;if(st.grad.on)st.themeName="Degradado personalizado";gUp()});
  ["gradC1","gradC2","gradC3"].forEach((id,i)=>$("#"+id).addEventListener("input",e=>{st.grad["c"+(i+1)]=e.target.value;st.grad.on=true;if(i===2)st.grad.c3=e.target.value;gUp()}));
  $("#gradC3on").addEventListener("change",e=>{st.grad.c3=e.target.checked?($("#gradC3").value||"#ffffff"):"";gUp()});
  $("#gradDir").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b){st.grad.dir=b.dataset.v;gUp()}});
  $("#gradLeg").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(b){st.grad.leg=b.dataset.v;gUp()}});
  $("#patId").addEventListener("change",e=>{st.pat.id=e.target.value;gUp()});
  $("#patCol").addEventListener("input",e=>{st.pat.col=e.target.value;gUp()});
  $("#patOp").addEventListener("input",e=>{st.pat.op=+e.target.value;gUp()});
  document.querySelectorAll("[data-l]").forEach(e=>e.addEventListener(e.tagName==="SELECT"?"change":"input",()=>{const k=e.dataset.l;let v=e.value;
    if(k==="t")v=+v;if(k==="f"||k==="a")v=Number(v)||0;st.look[k]=v;if(k==="w"||k==="wf")st.customBase=true;render(k!=="scr")}));
  {const brands=[...new Set(KITS.map(k=>k.b))];$("#kitSel").innerHTML=brands.map(b=>`<optgroup label="${b}">${KITS.map((k,i)=>k.b===b?`<option value="${i}">${k.b} ${k.m}${k.caseOnly&&!/solo carcasa/.test(k.m)?" · solo carcasa":""} · ${k.px?"":"~"}${fmtE(k.price)}</option>`:"").join("")}</optgroup>`).join("");}
  $("#kitSel").addEventListener("change",renderKitCard);renderKitCard();
  $("#kitB").addEventListener("click",()=>applyKit(+$("#kitSel").value));
  $("#scrFile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(!f||!f.type.startsWith("image/"))return;
    const url=URL.createObjectURL(f),im=new Image();im.onerror=()=>{URL.revokeObjectURL(url);toast("No se pudo abrir la imagen")};
    im.onload=()=>{const M=480,sc=Math.min(1,M/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.max(1,Math.round(im.width*sc));cv.height=Math.max(1,Math.round(im.height*sc));
      cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);URL.revokeObjectURL(url);SCREEN.img=cv.toDataURL("image/jpeg",.9);SCREEN.el=null;
      if(!store.set("keeblab-screenimg",SCREEN.img))toast("La imagen se verá ahora, pero no se pudo guardar en el navegador");st.screen="img";render()};im.src=url});
  setInterval(()=>{if(K3.pair){
    for(const {state,screenTex:t} of K3.pair)if(t&&state.screen==="clock"){
      withSt(state,()=>drawScreen(t.cv));t.tx.needsUpdate=true;K3.dirty=true
    }
    return
  }
  if(!hasScreen()||st.screen!=="clock")return;if(st.mode==="3d"&&K3.screenTex){drawScreen(K3.screenTex.cv);K3.screenTex.tx.needsUpdate=true;K3.dirty=true}else if(st.mode!=="3d")renderKeyboard()},30000);
  $("#autoRot").addEventListener("click",()=>{K3.auto=!K3.auto;if(K3.ctl){K3.ctl.autoRotate=K3.auto;if(K3.auto)orbitRoom();K3.dirty=true}$("#autoRot").setAttribute("aria-pressed",String(K3.auto))});
  document.querySelectorAll("[data-cam]").forEach(b=>b.addEventListener("click",()=>camTo(b.dataset.cam)));
  $("#material").innerHTML=Object.entries(MATERIALS).map(([k,m])=>`<option value="${k}">${m.n}</option>`).join("");
  $("#material").addEventListener("change",e=>{st.material=e.target.value;render()});
  const cs=$("#caseSw");
  CASE_COLORS.forEach(([n,c])=>{const b=document.createElement("button");b.className="sw";b.style.background=c;b.title=n;b.setAttribute("aria-label",n);b.dataset.c=c;cs.appendChild(b)});
  cs.addEventListener("click",e=>{const b=e.target.closest(".sw");if(!b)return;st.caseColor=b.dataset.c;render()});
  $("#caseColor").addEventListener("input",e=>{st.caseColor=e.target.value;renderSoon(true)});
  const th=$("#themes");
  initNovelties();lazyPanel("secCaps",()=>{renderThemes();syncThemes()});
  th.addEventListener("click",e=>{
    const x=e.target.closest(".x");
    if(x){const i=+x.dataset.i,pk=myPacks[i];if(pk&&confirm(I18N.T(`¿Borrar el pack "${pk.name}"?`))){myPacks.splice(i,1);store.set("keeblab-packs",myPacks);renderThemes();render()}return}
    const b=e.target.closest(".theme");if(!b)return;applyPack(packList(b.dataset.g)[+b.dataset.i]);});
  $("#packSave").addEventListener("click",savePack);
  $("#packPhoto").addEventListener("click",openPhoto);
  initPaint();initPhoto();
  cpInit();
  $("#profile").innerHTML=Object.entries(PROFILES).map(([k,p])=>`<option value="${k}">${p.n}</option>`).join("");
  $("#profile").addEventListener("change",e=>{st.profile=e.target.value;render()});
  ["accEsc","accEnter","accArrows"].forEach(id=>$("#"+id).addEventListener("change",e=>{st[id]=e.target.checked;render()}));
  $("#name").addEventListener("input",e=>{st.name=e.target.value;renderSoon(true);if(K3.screenTex&&st.screen==="name"){drawScreen(K3.screenTex.cv);K3.screenTex.tx.needsUpdate=true;K3.dirty=true}});
  $("#bg").innerHTML=BGS.map((b,i)=>`<option value="${i}">${b[0]}</option>`).join("");
  initQuality();initKeyAudio();initAssemblyOptions();
  $("#camSel").addEventListener("change",e=>e.target.value==="port"?inspectPort():camTo(e.target.value));
  $("#bg").addEventListener("change",e=>{st.bg=+e.target.value;render(false,true)});
  // switches
  $("#swType").innerHTML=TYPE_FILTERS.map(([v,n])=>`<button data-v="${v}">${n}</button>`).join("");
  $("#swType").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;swF.type=b.dataset.v;renderSwList()});
  $("#swSearch").addEventListener("input",e=>{swF.q=e.target.value.trim().toLowerCase();renderSwList()});
  $("#swBrand").addEventListener("change",e=>{swF.brand=e.target.value;renderSwList()});
  $("#swList").addEventListener("click",e=>{const b=e.target.closest(".swi");if(!b)return;const s=allSw()[+b.dataset.i];if(!s)return;
    if(!swCompat(s)){toast(`${s.brand} ${s.name} no es compatible: este teclado es ${PLAT[st.plat].toLowerCase()}. ${st.plat==="he"?"Solo admite switches magnéticos.":st.plat==="mx"?"Los magnéticos necesitan un PCB Hall effect.":"Cambia el tipo de PCB si vas a montar otro."}`);return}
    st.sw=Object.assign({},s);render();if(keyAudio.on)previewSwitch(st)});
  $("#plat").addEventListener("change",e=>{st.plat=e.target.value;ensureCompat();renderSwList();render()});
  $("#cType").innerHTML=Object.entries(TYPES).map(([k,n])=>`<option value="${k}">${n}</option>`).join("");
  $("#cHousing").innerHTML=Object.entries(HOUSING_N).map(([k,n])=>`<option value="${k}">${n}</option>`).join("");
  $("#cAdd").addEventListener("click",addCustom);
  $("#cClear").addEventListener("click",()=>{if(!customSw.length)return toast("No tienes switches propios");if(!confirm(I18N.T("¿Borrar todos tus switches personalizados?")))return;customSw=[];store.set("keeblab-custom-sw",customSw);fillBrands();renderSwList();toast("Switches propios borrados")});
  fillBrands();
  // toolbar
  $("#shareB").addEventListener("click",share);
  $("#pngB").addEventListener("click",exportPNG);
  $("#presB").addEventListener("click",()=>document.body.classList.add("present"));
  $("#exitP").addEventListener("click",()=>document.body.classList.remove("present"));
  document.addEventListener("keydown",e=>{if(e.key==="Escape")document.body.classList.remove("present")});
  $("#randB").addEventListener("click",()=>randomBuild());
  // builds guardados
  const brands=[...new Set(PRESETS.map(p=>p[0]))];
  $("#preset").innerHTML=brands.map(b=>`<optgroup label="${b}">${PRESETS.map((p,i)=>p[0]===b?`<option value="${i}">${p[0]} ${p[1]} · ${p[2].priceX?"":"~"}${fmtE(p[2].price)}</option>`:"").join("")}</optgroup>`).join("");
  const pvar={i:0};
  const drawVars=()=>{const pr=PRESETS[+$("#preset").value],v=pr&&pr[2].vars,box=$("#presetVar");
    if(pr)$("#presetCfg").replaceChildren(driverBlock(`${pr[0]} ${pr[1]}`,presetState(+$("#preset").value,pvar.i,st).std));$("#presetVarBox").hidden=!v;box.textContent="";if(!v)return;
    v.forEach((x,j)=>{const b=document.createElement("button");b.dataset.v=j;b.setAttribute("aria-pressed",String(j===pvar.i));
      b.innerHTML=`<span style="display:inline-block;width:10px;height:10px;border-radius:50%;background:${x.c};border:1px solid rgba(255,255,255,.35);margin-right:6px;vertical-align:-1px"></span>`;b.append(x.n);box.appendChild(b)})};
  $("#preset").addEventListener("change",()=>{pvar.i=0;drawVars()});
  const search=$("#presetSearch"),picker=$("#preset");
  if(I18N.lang==="en")search.setAttribute("aria-label","Search keyboards");
  const fold=s=>s.toLowerCase().replace(/[^a-z0-9]/g,"");
  const modelNames=PRESETS.map(([b,m])=>fold(b+m));
  search.addEventListener("input",()=>{
    const query=fold(search.value),value=picker.value;
    let first=null;
    for(const group of picker.children){
      let show=false;
      for(const opt of group.children){
        opt.hidden=opt.disabled=!modelNames[+opt.value].includes(query);
        if(!opt.hidden){show=true;first??=opt}
      }
      group.hidden=!show
    }
    const empty=!first;
    picker.disabled=$("#presetB").disabled=empty;
    if(empty){
      picker.selectedIndex=-1;$("#presetVarBox").hidden=true;
      $("#presetCfg").textContent=bi("Sin coincidencias","No matches");return
    }
    if(!value||!modelNames[+value].includes(query)){
      picker.value=first.value;pvar.i=0;drawVars()
    }
  });
  search.addEventListener("keydown",e=>{
    if(e.key==="Enter"&&!picker.disabled){e.preventDefault();$("#presetB").click()}
  });
  $("#presetVar").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;pvar.i=+b.dataset.v;drawVars();applyPreset(+$("#preset").value,pvar.i)});
  $("#presetB").addEventListener("click",()=>applyPreset(+$("#preset").value,pvar.i));drawVars();
  $("#fileSave").addEventListener("click",saveFile);
  $("#fileOpen").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(f)openFile(f)});
  document.addEventListener("dragover",e=>{if([...(e.dataTransfer||{}).types||[]].includes("Files"))e.preventDefault()});
  document.addEventListener("drop",e=>{const f=e.dataTransfer&&e.dataTransfer.files&&e.dataTransfer.files[0];if(f&&/\.(keeblab|json)$/i.test(f.name)){e.preventDefault();openFile(f)}});
  $("#rgb").addEventListener("change",e=>{st.rgb=e.target.checked;render()});
  $("#saveB").addEventListener("click",saveBuild);
  $("#loadB").addEventListener("click",loadBuild);
  $("#delB").addEventListener("click",delBuild);
  fillSaved();
}
function fillBrands(){
  const brands=[...new Set(allSw().map(s=>s.brand))].sort((a,b)=>a.localeCompare(b));
  if(swF.brand&&!brands.includes(swF.brand))swF.brand="";
  $("#swBrand").innerHTML=`<option value="">Todas las marcas</option>`+brands.map(b=>`<option>${b.replace(/</g,"&lt;")}</option>`).join("");
  $("#swBrand").value=swF.brand;
}
function renderSwList(){
  setPressed($("#swType"),swF.type);
  renderSwList.plat=st.plat;
  const list=$("#swList");list.textContent="";
  const all=allSw(),rank=[...new Set(all.map(s=>s.brand))];let n=0;
  // Cada marca va junta, aunque sus switches vengan de varias tandas; los propios, al final.
  const order=all.map((_,i)=>i).sort((a,b)=>(a>=BASE_SW.length)-(b>=BASE_SW.length)||rank.indexOf(all[a].brand)-rank.indexOf(all[b].brand)||a-b);
  order.forEach(i=>{
    const s=all[i];
    if(swF.brand&&s.brand!==swF.brand)return;
    if(swF.type!=="all"){if(swF.type==="S"){if(!["SL","ST"].includes(s.type))return}else if(swF.type==="L"){if(s.type!=="L")return}else if(swF.type==="T"){if(s.type!=="T")return}else if(swF.type==="HE"){if(!["HE","AO"].includes(s.type))return}else if(s.type!==swF.type)return}
    if(swF.q&&!(`${s.brand} ${s.name} ${TYPES[s.type]}`.toLowerCase().includes(swF.q)))return;
    n++;
    const b=document.createElement("button");b.className="swi"+(swCompat(s)?"":" nc");b.dataset.i=i;b.setAttribute("role","option");
    if(!swCompat(s)){b.title="No compatible con el PCB de este teclado";b.setAttribute("aria-disabled","true")}
    const sel=s.brand===st.sw.brand&&s.name===st.sw.name;b.setAttribute("aria-pressed",String(sel));
    const d=document.createElement("i");d.className="dot";d.style.background=s.stem;b.appendChild(d);
    const nm=document.createElement("span");nm.className="nm";
    const bb=document.createElement("b");bb.textContent=s.name;nm.appendChild(bb);
    if(i>=BASE_SW.length){const t=document.createElement("span");t.className="tag";t.textContent="propio";nm.appendChild(t)}
    {const src=audioSource({sw:s,caseModel:""},false);if(src.level!=="approx"){const t=document.createElement("span");t.className="tag rec "+src.level;
      t.textContent=src.level==="real"?"🎙 grabado":"🎙 familia";t.title=src.text;nm.appendChild(t)}}
    if(!swCompat(s)){const t=document.createElement("span");t.className="tag";t.textContent="no compatible";nm.appendChild(t)}
    const sm=document.createElement("small");sm.textContent=`${s.brand} · ${TYPES[s.type]}`;nm.appendChild(sm);b.appendChild(nm);
    const f=document.createElement("span");f.className="f";f.textContent=(s.force?`${s.force} gf`:s.bottom?`↓${s.bottom}`:"—")+(s.eur?` · ${s.ex?"":"~"}${fmtE(s.eur)}`:"");if(s.v){const t=document.createElement("span");t.className="tag ok";t.textContent="✓";t.title="Especificación comprobada con fuente";nm.firstChild.after(t)}b.appendChild(f);
    list.appendChild(b);
  });
  $("#swCount").textContent=`${n} de ${all.length} switches · ✓ = datos comprobados con ficha del fabricante o tienda; el resto son orientativos. "act." es la fuerza de actuación y "fondo" la de tope. Precio por switch en tiendas de la UE (nov 2026); "~" = estimado (convertido de tiendas de fuera de la UE o por serie).`;
}
function updateSwSel(){
  if(!$("#secSw").open)return;
  const all=allSw();
  for(const b of $("#swList").children){
    const s=all[+b.dataset.i],sel=String(!!s&&s.brand===st.sw.brand&&s.name===st.sw.name);
    if(b.getAttribute("aria-pressed")!==sel)b.setAttribute("aria-pressed",sel);
  }
}
function renderSwCur(){
  const s=st.sw,c=$("#swCur");c.textContent="";
  const d=document.createElement("i");d.className="dot";d.style.background=s.stem;c.appendChild(d);
  const w=document.createElement("div");const b=document.createElement("b");b.textContent=`${s.brand} ${s.name}`;w.appendChild(b);
  const sp=document.createElement("span");sp.textContent=swLine(s)+(s.type==="EC"?" · no compatible MX":"")+(s.type==="HE"?" · solo placas HE":"")+(s.type==="AO"?" · solo teclados Razer ópticos":"")+(swCompat(s)?"":" · ⚠ no compatible con este PCB")+(s.v?" · ✓ comprobado":" · valores orientativos")+(s.eur?` · ${s.ex?"":"≈ "}${fmtE(s.eur)}/ud (${keyCount(buildLayout(st.size,st.std==="iso").keys)} uds ≈ ${fmtE(s.eur*keyCount(buildLayout(st.size,st.std==="iso").keys))})`:/de serie/i.test(s.name)?" · viene con el teclado":"");w.appendChild(sp);if(!s.stock&&!/de serie/i.test(s.name))w.appendChild(buyLinks(`${s.brand} ${s.name} switches`,"sm"));c.appendChild(w);
  const preview=document.createElement("button");
  preview.className="btn snd";preview.id="swPreview";preview.dataset.noi18n="";
  preview.innerHTML=ico("volume-2")+(I18N.lang==="en"?"Listen":"Escuchar");
  preview.onclick=()=>{setSound(true);previewSwitch(st)};
  const hint=document.createElement("span");hint.id="swAudioLabel";hint.dataset.noi18n="";
  w.append(hint);
  const phrase=typing.button=document.createElement("button");
  phrase.className="btn snd";phrase.id="swPhrase";phrase.type="button";phrase.dataset.noi18n="";
  phrase.onclick=typePhrase;typingLabel();
  const links=document.createElement("footer");links.append(preview,phrase);c.append(links);
  const snd=document.createElement("button");snd.className="btn snd";snd.type="button";snd.textContent="YouTube";snd.title="Abre en YouTube el sound test de este switch";
  snd.addEventListener("click",()=>{const stock=/de serie/i.test(s.name),q=stock?`${st.name||s.brand} keyboard sound test`:`${s.brand} ${s.name.replace(/\(.*?\)/g,"")} switch sound test`;window.open("https://www.youtube.com/results?search_query="+encodeURIComponent(q.replace(/\s+/g," ").trim()),"_blank","noopener")});links.appendChild(snd);
}
function addCustom(){
  const brand=$("#cBrand").value.trim(),name=$("#cName").value.trim();
  if(!brand||!name)return toast("Pon al menos marca y modelo");
  const s={brand:brand.slice(0,40),name:name.slice(0,60),type:$("#cType").value,force:Number($("#cForce").value)||null,travel:Number($("#cTravel").value)||4,pre:null,stem:$("#cStem").value,housing:$("#cHousing").value};
  customSw=customSw.filter(x=>!(x.brand===s.brand&&x.name===s.name));customSw.push(s);
  if(!store.set("keeblab-custom-sw",customSw))toast("Añadido (no se pudo guardar en el navegador)");else toast("Switch añadido");
  st.sw=Object.assign({},s);fillBrands();renderSwList();render();
}
/* packs de keycaps */
const ALI=[
  ["Love Story",{alpha:"#242326",alphaLeg:"#c3ada0",mod:"#665045",modLeg:"#261d1e",accent:"#e49a5e",accentLeg:"#432b25"},
    {profile:"cherry",capMat:"PBT",legStyle:"print",accEsc:false,accEnter:false,accArrows:false,spaceColor:"alpha",
     label:"Love Story R3",hint:"Love Story R3 · PBT sublimado, perfil Cherry. Precio y stock de AliExpress sin confirmar.",
     keyOv:Object.fromEntries(Object.entries(LOVE_STORY_LEGENDS).filter(([id])=>!["isoenter","heart"].includes(id)).map(([id,[cap]])=>
       [id,{cap,leg:"#eee6da",art:"love_"+id,...(id==="enter"?{iso:{cap:LOVE_STORY_LEGENDS.isoenter[0],leg:"#2c2423",art:"love_isoenter"}}:{})}]))}],
  ["Love Story R1",{alpha:"#263b34",alphaLeg:"#eee6da",mod:"#665045",modLeg:"#261d1e",accent:"#d6a564",accentLeg:"#432b25"},
    {profile:"cherry",capMat:"PBT",legStyle:"print",accEsc:false,accEnter:false,accArrows:false,spaceColor:"mod",
     hint:"Love Story R1 · alfanuméricas verdes, barra marrón y modificadores mostaza. Vista aproximada del kit Base.",
     keyOv:Object.fromEntries(Object.entries(LOVE_STORY_R1_LEGENDS).map(([id,[cap]])=>
       [id,{cap,leg:"#eee6da",art:"love_r1_"+id,...(id==="enter"?{iso:{cap:"#665045",leg:"#eee6da"}}:{})}]))}],
  ["Taro Paste (CyberHole, degradado lavanda y rosa)",{"alpha":"#d7b9e6","alphaLeg":"#ffffff","mod":"#b497df","modLeg":"#ffffff","accent":"#b497df","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ad8fdc","c2":"#e8a9c3","c3":"#efbdb5","dir":"h","leg":"theme"},"profile":"cherry","price":39.99,"keyOv":{"esc":{"cap":"#ad8fdc","leg":"#ffffff"},"bksp":{"cap":"#ad8fdc","leg":"#ffffff"},"tab":{"cap":"#ad8fdc","leg":"#ffffff"},"caps":{"cap":"#ad8fdc","leg":"#ffffff"},"lshift":{"cap":"#ad8fdc","leg":"#ffffff"},"rshift":{"cap":"#ad8fdc","leg":"#ffffff"},"lctrl":{"cap":"#ad8fdc","leg":"#ffffff"},"lwin":{"cap":"#ad8fdc","leg":"#ffffff"},"lalt":{"cap":"#ad8fdc","leg":"#ffffff"},"ralt":{"cap":"#ad8fdc","leg":"#ffffff"},"fn":{"cap":"#ad8fdc","leg":"#ffffff"},"menu":{"cap":"#ad8fdc","leg":"#ffffff"},"rwin":{"cap":"#ad8fdc","leg":"#ffffff"},"rctrl":{"cap":"#ad8fdc","leg":"#ffffff"},"up":{"cap":"#ad8fdc","leg":"#ffffff"},"down":{"cap":"#ad8fdc","leg":"#ffffff"},"left":{"cap":"#ad8fdc","leg":"#ffffff"},"right":{"cap":"#ad8fdc","leg":"#ffffff"},"f9":{"cap":"#ad8fdc","leg":"#ffffff"},"f10":{"cap":"#ad8fdc","leg":"#ffffff"},"f11":{"cap":"#ad8fdc","leg":"#ffffff"},"f12":{"cap":"#ad8fdc","leg":"#ffffff"},"prtsc":{"cap":"#ad8fdc","leg":"#ffffff"},"scrlk":{"cap":"#ad8fdc","leg":"#ffffff"},"pause":{"cap":"#ad8fdc","leg":"#ffffff"},"ins":{"cap":"#ad8fdc","leg":"#ffffff"},"del":{"cap":"#ad8fdc","leg":"#ffffff"},"home":{"cap":"#ad8fdc","leg":"#ffffff"},"end":{"cap":"#ad8fdc","leg":"#ffffff"},"pgup":{"cap":"#ad8fdc","leg":"#ffffff"},"pgdn":{"cap":"#ad8fdc","leg":"#ffffff"},"numlk":{"cap":"#ad8fdc","leg":"#ffffff"},"kpenter":{"cap":"#ad8fdc","leg":"#ffffff"}}}],
["Carbon Purple (morado y crema)",{"alpha":"#29223f","alphaLeg":"#f2f0f5","mod":"#5a4f7e","modLeg":"#f2f0f5","accent":"#ece7dc","accentLeg":"#29223f"},{"accEsc":true,"accEnter":true,"accArrows":true,"spaceColor":"accent","profile":"cherry","keyOv":{"f1":{"cap":"#29223f","leg":"#f2f0f5"},"f2":{"cap":"#29223f","leg":"#f2f0f5"},"f3":{"cap":"#29223f","leg":"#f2f0f5"},"f4":{"cap":"#29223f","leg":"#f2f0f5"},"f9":{"cap":"#29223f","leg":"#f2f0f5"},"f10":{"cap":"#29223f","leg":"#f2f0f5"},"f11":{"cap":"#29223f","leg":"#f2f0f5"},"f12":{"cap":"#29223f","leg":"#f2f0f5"}}}],
["TAPTEMPO negro (kana rojo)",{"alpha":"#151517","alphaLeg":"#f2f2f2","mod":"#151517","modLeg":"#f2f2f2","accent":"#ecebe7","accentLeg":"#151517"},{"kana":"sub","kanaCol":"#d81f2a","price":28.39,"accEsc":true,"accEnter":true,"accArrows":true,"spaceColor":"accent","profile":"cherry"}],
["MoonLight (morado y rosa)",{"alpha":"#f1eee9","alphaLeg":"#5f5675","mod":"#5f5675","modLeg":"#f1eee9","accent":"#d9b2b1","accentLeg":"#5f5675"},{"price":31.39,"accEsc":true,"accEnter":true,"accArrows":true,"spaceColor":"accent","profile":"cherry","keyOv":{"f1":{"cap":"#f1eee9","leg":"#5f5675"},"f2":{"cap":"#f1eee9","leg":"#5f5675"},"f3":{"cap":"#f1eee9","leg":"#5f5675"},"f4":{"cap":"#f1eee9","leg":"#5f5675"},"f9":{"cap":"#f1eee9","leg":"#5f5675"},"f10":{"cap":"#f1eee9","leg":"#5f5675"},"f11":{"cap":"#f1eee9","leg":"#5f5675"},"f12":{"cap":"#f1eee9","leg":"#5f5675"}}}],
["Degradado atardecer",{"alpha":"#ff9a5a","alphaLeg":"#3a2030","mod":"#ff6f91","modLeg":"#3a2030","accent":"#8a5cff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ffb35c","c2":"#ff6f91","c3":"#8a5cff","dir":"h","leg":"auto"},"price":13.0}],["Degradado océano",{"alpha":"#5fd3e6","alphaLeg":"#0d2238","mod":"#2f7fd8","modLeg":"#ffffff","accent":"#123a6b","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#9ff0f2","c2":"#3d9be0","c3":"#13306b","dir":"v","leg":"auto"},"price":13.0}],["Degradado aurora",{"alpha":"#6ee7b7","alphaLeg":"#0f2a2a","mod":"#3bb4c9","modLeg":"#0f2a2a","accent":"#7b5cff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#7cf0b0","c2":"#38b6d8","c3":"#7b5cff","dir":"d","leg":"auto"},"price":13.0}],["Degradado sakura",{"alpha":"#ffffff","alphaLeg":"#a8546f","mod":"#f7c6d6","modLeg":"#a8546f","accent":"#e88aa8","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ffffff","c2":"#f4a7c0","c3":"","dir":"v","leg":"theme"},"price":12.0}],["Degradado fuego",{"alpha":"#ffd23f","alphaLeg":"#3a1a10","mod":"#ff7a2f","modLeg":"#3a1a10","accent":"#d7263d","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ffe14d","c2":"#ff7a2f","c3":"#c81d3a","dir":"h","leg":"auto"},"price":13.0}],["Degradado menta y lima",{"alpha":"#d8f8b8","alphaLeg":"#1f3a2a","mod":"#8fe3c0","modLeg":"#1f3a2a","accent":"#2fbf9b","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#e9ff9e","c2":"#7fe0c4","c3":"","dir":"d","leg":"auto"},"price":12.0}],["Degradado lavanda",{"alpha":"#efe6ff","alphaLeg":"#3c2a6b","mod":"#b9a0f0","modLeg":"#3c2a6b","accent":"#6b46c1","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#f5efff","c2":"#9b7be8","c3":"#4c2a9e","dir":"v","leg":"auto"},"price":13.0}],["Degradado de color (elige tú)",{"alpha":"#ff7a59","alphaLeg":"#ffffff","mod":"#8a5cff","modLeg":"#ffffff","accent":"#8a5cff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ff7a59","c2":"#8a5cff","c3":"","dir":"h","leg":"auto"},"price":12.0}],["Casita de caramelo (MOA pastel)",{"alpha":"#fff6ea","alphaLeg":"#6b5a50","mod":"#cdeedd","modLeg":"#4f6b5a","accent":"#f6b7c8","accentLeg":"#6b3a4a"},{"grad":{"on":true,"c1":"#f8d7e3","c2":"#d3eedf","c3":"#fbe8b6","dir":"v","leg":"theme"},"profile":"moa","price":33.0}],["Macarons pastel",{"alpha":"#fdf1e6","alphaLeg":"#7a6a62","mod":"#bfe3f2","modLeg":"#4a6a7a","accent":"#f7c1d9","accentLeg":"#7a3a55"},{"profile":"moa","price":25.0}],["Pudding blanco",{"alpha":"#f6f6f4","alphaLeg":"#2a2a2e","mod":"#f6f6f4","modLeg":"#2a2a2e","accent":"#f6f6f4","accentLeg":"#2a2a2e"},{"capMat":"PUD","price":11.5}],["Pudding negro",{"alpha":"#1d1e21","alphaLeg":"#e8e8e8","mod":"#1d1e21","modLeg":"#e8e8e8","accent":"#1d1e21","accentLeg":"#e8e8e8"},{"capMat":"PUD","price":11.5}],["Pudding rosa",{"alpha":"#f7c6d6","alphaLeg":"#5a2a3a","mod":"#f7c6d6","modLeg":"#5a2a3a","accent":"#f7c6d6","accentLeg":"#5a2a3a"},{"capMat":"PUD","price":11.5}],["Cristal transparente",{"alpha":"#e9eef3","alphaLeg":"#ffffff","mod":"#e9eef3","modLeg":"#ffffff","accent":"#e9eef3","accentLeg":"#ffffff"},{"capMat":"JEL","price":11.4}],["Gelatina morada",{"alpha":"#b49cff","alphaLeg":"#ffffff","mod":"#8a6ae8","modLeg":"#ffffff","accent":"#6a48d8","accentLeg":"#ffffff"},{"capMat":"JEL","price":11.4}],["Gelatina verde",{"alpha":"#8fe8a8","alphaLeg":"#ffffff","mod":"#4fc97a","modLeg":"#ffffff","accent":"#2a9e58","accentLeg":"#ffffff"},{"capMat":"JEL","price":11.4}],["Gelatina blanca",{"alpha":"#f4f6f8","alphaLeg":"#9aa3ad","mod":"#f4f6f8","modLeg":"#9aa3ad","accent":"#f4f6f8","accentLeg":"#9aa3ad"},{"capMat":"JEL","price":16.3}],["Gelatina arcoíris",{"alpha":"#ff9aa2","alphaLeg":"#ffffff","mod":"#a0c4ff","modLeg":"#ffffff","accent":"#bdb2ff","accentLeg":"#ffffff"},{"capMat":"JEL","grad":{"on":true,"c1":"#ff9aa2","c2":"#ffe08a","c3":"#9ad0ff","dir":"h","leg":"auto"},"price":14.0}],["Mecha morado y verde",{"alpha":"#5b2a86","alphaLeg":"#9cf05a","mod":"#2a1840","modLeg":"#9cf05a","accent":"#8ee04a","accentLeg":"#2a1840"},{"price":12.3}],["Mecha rojo",{"alpha":"#c4262e","alphaLeg":"#f4f4f4","mod":"#2a2a2e","modLeg":"#f08a24","accent":"#f08a24","accentLeg":"#1d1e21"},{"price":12.3}],["Neón cyberpunk",{"alpha":"#fcee0a","alphaLeg":"#111111","mod":"#141418","modLeg":"#00f0ff","accent":"#ff2a6d","accentLeg":"#111111"},{"pat":{"id":"glitch","col":"#00f0ff","op":0.5},"price":20.0}],["Noche cyberpunk",{"alpha":"#14111f","alphaLeg":"#ff2a6d","mod":"#0d0b16","modLeg":"#05d9e8","accent":"#ff2a6d","accentLeg":"#0d0b16"},{"pat":{"id":"circuit","col":"#05d9e8","op":0.45},"legStyle":"shine","price":20.0}],["Perla blanca y negra (tipo skin)",{"alpha":"#f4f3f1","alphaLeg":"#1d1e21","mod":"#1d1e21","modLeg":"#f4f3f1","accent":"#e8a0c8","accentLeg":"#1d1e21"},{"pat":{"id":"marble","col":"#1d1e21","op":0.55},"price":28.0}],["Perla negra",{"alpha":"#1d1e21","alphaLeg":"#f4f3f1","mod":"#f4f3f1","modLeg":"#1d1e21","accent":"#6fd6d0","accentLeg":"#1d1e21"},{"pat":{"id":"marble","col":"#f4f3f1","op":0.5},"price":28.0}],["Telaraña",{"alpha":"#121214","alphaLeg":"#f2f2f2","mod":"#121214","modLeg":"#f2f2f2","accent":"#121214","accentLeg":"#f2f2f2"},{"pat":{"id":"web","col":"#e9e9e9","op":0.8},"price":10.5}],["Telaraña neón",{"alpha":"#0e0e10","alphaLeg":"#ffffff","mod":"#0e0e10","modLeg":"#ffffff","accent":"#0e0e10","accentLeg":"#ffffff"},{"pat":{"id":"web","col":"#d8d8ff","op":0.65},"legStyle":"shine","price":35.4}],["Fantasma morado",{"alpha":"#6a4c9c","alphaLeg":"#f4e8ff","mod":"#3a2a5c","modLeg":"#f4e8ff","accent":"#e0457b","accentLeg":"#ffffff"},{"pat":{"id":"stars","col":"#b89cff","op":0.35},"price":22.0}],["Runas azules",{"alpha":"#ecebe6","alphaLeg":"#2a5bd7","mod":"#1f3a68","modLeg":"#e9eefc","accent":"#2a5bd7","accentLeg":"#ffffff"},{"pat":{"id":"circuit","col":"#2a5bd7","op":0.25},"price":21.0}],["Retro anime rojo",{"alpha":"#f6efe6","alphaLeg":"#c4262e","mod":"#c4262e","modLeg":"#f6efe6","accent":"#f2a0b0","accentLeg":"#c4262e"},{"price":16.5}],["Carmesí",{"alpha":"#c81d3a","alphaLeg":"#f4f4f4","mod":"#1d1e21","modLeg":"#c81d3a","accent":"#f4f4f4","accentLeg":"#c81d3a"},{"price":20.8}],["Luz de luna",{"alpha":"#f2eefb","alphaLeg":"#5b4a8a","mod":"#8a78c8","modLeg":"#ffffff","accent":"#5b4a8a","accentLeg":"#ffffff"},{"price":26.0}],["Galaxia",{"alpha":"#1a1f4a","alphaLeg":"#e9e6ff","mod":"#0f1230","modLeg":"#c9c2ff","accent":"#ff7ad9","accentLeg":"#0f1230"},{"pat":{"id":"stars","col":"#ffffff","op":0.75},"price":24.0}],["Ola japonesa",{"alpha":"#f3ecdc","alphaLeg":"#1f3a68","mod":"#1f3a68","modLeg":"#f3ecdc","accent":"#c4262e","accentLeg":"#f3ecdc"},{"pat":{"id":"waves","col":"#2d5a9c","op":0.4},"price":26.0}],["Pétalos de sakura",{"alpha":"#fff3f6","alphaLeg":"#a8546f","mod":"#f7c6d6","modLeg":"#7a3a55","accent":"#e88aa8","accentLeg":"#ffffff"},{"pat":{"id":"sakura","col":"#f08aaa","op":0.6},"price":24.0}],["Camuflaje",{"alpha":"#6b7a4a","alphaLeg":"#f1f0e6","mod":"#3e4a2c","modLeg":"#f1f0e6","accent":"#c2a46a","accentLeg":"#2a2a1e"},{"pat":{"id":"camo","col":"#2f3a22","op":0.6},"price":22.0}],["Vaporwave",{"alpha":"#ff9ad5","alphaLeg":"#2a1450","mod":"#7ae7ff","modLeg":"#2a1450","accent":"#b28dff","accentLeg":"#ffffff"},{"grad":{"on":true,"c1":"#ff9ad5","c2":"#b28dff","c3":"#7ae7ff","dir":"d","leg":"auto"},"pat":{"id":"grid","col":"#ffffff","op":0.35},"price":18.0}],["Circuito PCB",{"alpha":"#1f5a3a","alphaLeg":"#e9d58a","mod":"#123a26","modLeg":"#e9d58a","accent":"#d9a43a","accentLeg":"#123a26"},{"pat":{"id":"circuit","col":"#d9a43a","op":0.5},"price":20.0}],["Minimalista blanco",{"alpha":"#f6f6f4","alphaLeg":"#9aa0a8","mod":"#f6f6f4","modLeg":"#9aa0a8","accent":"#f6f6f4","accentLeg":"#9aa0a8"},{"price":15.2}],["Café latte",{"alpha":"#efe2cf","alphaLeg":"#5a3e2b","mod":"#8a5e3c","modLeg":"#f6ecdd","accent":"#c08552","accentLeg":"#ffffff"},{"price":19.0}],["Matcha",{"alpha":"#e9efd8","alphaLeg":"#4a5a2c","mod":"#9cb36b","modLeg":"#2f3a1c","accent":"#5a7a2c","accentLeg":"#f4f0e2"},{"price":19.0}],["Rayas diagonales",{"alpha":"#f4f4f4","alphaLeg":"#1d1e21","mod":"#1d1e21","modLeg":"#f4f4f4","accent":"#ffcc00","accentLeg":"#1d1e21"},{"pat":{"id":"stripes","col":"#ffcc00","op":0.35},"price":16.0}]]; // packs típicos de AliExpress (nombres propios; precios orientativos de AliExpress España, oct. 2026)
// These are distinct PBT reproductions with their own photographed kit, not GMK/JTK editions.
for(const [n,original,extra,palette] of [
  ["WoB PBT · Jaycomia","WoB"],["BoW PBT · Jaycomia","BoW"],
  ["Red Samurai PBT · Jaycomia","Red Samurai",{kana:"sub"}],
  ["Blue Samurai PBT · Jaycomia","Blue Samurai",{kana:"sub"}],
  ["Olivia Light PBT · Jaycomia","Olivia Light",null,{alpha:"#efe8e5",alphaLeg:"#252324",mod:"#252324",modLeg:"#eba6bb",accent:"#efb3bf",accentLeg:"#252324"}],
  ["Night Sakura PBT · Jaycomia","Night Sakura",{kana:"sub"}],
  ["Botanical PBT · Jaycomia","Botanical"],
  ["8008-1 PBT · CyberHole ES","8008"]
]){
  const originalTheme=GMK.find(p=>p[0]==="GMK "+original)[1];
  ALI.push([n,palette||originalTheme,{profile:"cherry",capMat:"PBT",legStyle:"print",accEsc:true,accEnter:true,accArrows:true,spaceColor:"accent",...extra}]);
}
/* precio real de cada set (kit base) y del clon de AliExpress. Los GMK de la lista son group buys ya cerrados:
   el "real" es la estimación de reventa del kit base en Milktooth (o el precio en tienda si hay existencias), pasado a euros (~0,87 €/$).
   El clon (PBT sublimado, ~129 teclas) es orientativo: en AliExpress varía entre ~20 y 45 € según vendedor y número de teclas. */
const GMK_PRICE={
  "Olivia Light":{u:100,r:95,k:"reventa (Olivia Nº3)",c:30},"Olivia Dark":{u:100,r:95,k:"reventa (Olivia Nº3)",c:30},
  "Botanical":{u:100,r:95,k:"reventa",c:28},"Laser":{u:115,r:110,k:"reventa (R2 Cyberdeck)",c:30},"8008":{u:85,r:80,k:"reventa",c:28},
  "9009":{u:150,r:140,k:"reventa (R3)",c:28},"Bento":{u:140,r:130,k:"reventa (R2)",c:28},"Red Samurai":{u:120,r:115,k:"reventa (R2)",c:32},
  "Night Sakura":{u:120,r:115,k:"reventa",c:30,m:"JTK"},"Blue Samurai":{u:75,r:70,k:"reventa",c:32},"Dracula":{u:110,r:105,k:"reventa",c:28},
  "WoB":{u:140,r:160,k:"nuevo en tienda (GMK CYL WoB)",c:25},"BoW":{u:80,r:75,k:"reventa (CYL BoW)",c:25},"Godspeed":{u:90,r:85,k:"reventa",c:30},
  "Mizu":{u:150,r:140,k:"reventa",c:28},"Taro":{u:null,r:null,k:"sin precio actual verificado",c:null,archive:true},"Tako":{u:null,r:null,k:"sin precio actual verificado",c:null},"Nautilus":{u:150,r:140,k:"reventa (R2)",c:28},
  "Hennessey":{u:70,r:65,k:"reventa",c:25},"Striker":{u:120,r:115,k:"reventa (R2)",c:28},"Metropolis":{u:100,r:95,k:"reventa (R2)",c:30},
  "Shoko":{u:null,r:null,k:"sin datos fiables",c:28},"Café":{u:250,r:235,k:"reventa",c:28},"Pulse":{u:80,r:75,k:"reventa",c:28},
  "Arctic":{u:100,r:95,k:"reventa",c:28},"Jamon":{u:115,r:130,k:"nuevo en tienda (GMK CYL Jamon)",c:30},
  "CYL Ramune":{u:null,r:null,k:"group buy mayo-junio 2026, envío estimado sept. 2026",c:null},
  "CYL Orange Alert":{u:null,r:null,k:"group buy ago.-sept. 2026, envío estimado feb. 2027",c:null},
  "CYL Chocolatier 2":{u:165,r:189,k:"agotado en tienda (GMK CYL Chocolatier 2)",c:null}};
const gmkKey=n=>String(n||"").replace(/^GMK /,"");
function gmkInfo(n){const p=GMK_PRICE[gmkKey(n)];return p&&GMK.some(g=>gmkKey(g[0])===gmkKey(n))?p:null}
function gmkLabel(n){const p=gmkInfo(n);if(!p)return"";return`${p.m||"GMK"} original ${p.r?"≈ "+fmtE(p.r):"sin precio fiable"} (${p.m==="JTK"?"ABS":"ABS doble inyección"}; ${p.c?"clon PBT en AliExpress ~"+fmtE(p.c):p.archive?"ficha histórica del clon; disponibilidad sin verificar":"sin clon conocido en AliExpress"})`}
function packList(g){return g==="b"?THEMES:g==="g"?GMK:g==="a"?ALI:g==="k"?KAP:myPacks.map(p=>[p.name,p.theme,p])}
const novText=(es,en)=>I18N.lang==="en"?en:es;
const noveltyState={slot:"esc",stamp:""};
function noveltyLayout(){
  const stamp=JSON.stringify([st.size,st.std,st.caseModel,st.media,st.look?.scr,st.customBase]);
  if(noveltyLayout.stamp!==stamp){
    noveltyLayout.stamp=stamp;
    noveltyLayout.keys=buildLayout(st.size,st.std==="iso").keys.filter(k=>!k.dev);
  }
  return noveltyLayout.keys
}
function noveltyRow(k,keys){
  if(k.iso)return "a";
  const q=keys.find(v=>v.id==="q"),a=keys.find(v=>v.id==="a");
  if(!q||!a)return null;
  if(k.y<q.y-.4)return "top";
  if(k.y<a.y-.4)return "q";
  if(k.y<a.y+.55)return "a";
  return "lower";
}
function noveltyFits(opt,k,keys){
  const [, , ,w,row,h=1,iso=false]=opt;
  return !!k&&k.w===w&&k.h===h&&!!k.iso===iso&&(!row||row===noveltyRow(k,keys||noveltyLayout()));
}
function renderNovelties(){
  const panel=$("#novPanel"),kits=NOVELTY_KITS[st.themeName]||[];
  panel.hidden=!kits.length;if(panel.hidden)return;
  const keys=noveltyLayout(),slot=$("#novSlot");
  const usable=keys.filter(k=>kits.some(g=>g.keys.some(n=>noveltyFits(n,k,keys))));
  if(!usable.some(k=>k.id===noveltyState.slot))noveltyState.slot=usable[0]?.id||"";
  const k=usable.find(k=>k.id===noveltyState.slot),ov=k&&keyOverride(k);
  const stamp=JSON.stringify([st.themeName,noveltyLayout.stamp,I18N.lang,noveltyState.slot,ov?.art,ov?.nov]);
  if(noveltyState.stamp===stamp)return;
  noveltyState.stamp=stamp;
  const count=kits.reduce((n,g)=>n+g.keys.length,0);
  $("#novCount").textContent=String(count);
  slot.replaceChildren();
  slot.disabled=!usable.length;
  for(const key of usable){
    const labels={esc:"Esc",enter:key.iso?"Enter ISO":"Enter ANSI",bksp:novText("Retroceso","Backspace"),
      space:novText("Espacio","Space"),lshift:novText("Mayús izq.","Left Shift"),rshift:novText("Mayús der.","Right Shift"),
      kpenter:novText("Intro numérico","Numpad Enter")};
    const name=labels[key.id]||keyLegend(key)?.m||key.id;
    slot.add(new Option(name+" · "+key.w+"u",key.id));
  }
  slot.value=noveltyState.slot;
  const box=$("#novOptions");box.replaceChildren();
  $("#novReset").disabled=!ov?.nov;
  if(!usable.length){const p=document.createElement("p");p.className="hint";p.textContent=novText("Ninguna de estas teclas encaja en esta distribución.","None of these keys fit this layout.");box.append(p)}
  for(const kit of kits){
    const head=document.createElement("div");head.className="nov-source";
    const title=document.createElement("strong");title.textContent=novText(kit.es,kit.en);head.append(title);
    const link=document.createElement("a");link.href=kit.source;link.rel="noopener noreferrer";link.target="_blank";
    link.textContent=novText("Referencia","Reference");head.append(link);box.append(head);
    if(kit.image&&kit.image!==kit.source){const imageLink=link.cloneNode();imageLink.href=kit.image;imageLink.textContent=novText("Kit completo","Full kit");head.append(imageLink)}
    const grid=document.createElement("div");grid.className="nov-grid";
    kit.keys.forEach(v=>{
      const [art,es,en,w, ,h=1,iso=false]=v,a=artById(art);if(!a)return;
      const b=document.createElement("button");b.type="button";b.className="btn";b.dataset.nov=art;
      b.disabled=!noveltyFits(v,k,keys);b.setAttribute("aria-pressed",String(ov?.art===art));
      b.title=novText(es,en)+" · "+w+"u"+(iso?" ISO":h===2?" × 2u":"");
      if(b.disabled)b.title+=" · "+novText("No encaja en la tecla elegida","Does not fit the selected key");
      b.innerHTML=artThumb(a);
      const label=document.createElement("span");label.textContent=novText(es,en)+" · "+w+"u"+(iso?" ISO":"");b.append(label);
      b.addEventListener("click",()=>{
        const key=noveltyLayout().find(x=>x.id===noveltyState.slot);
        if(!noveltyFits(v,key))return;
        const patch={cap:a.base,leg:a.L[0]?.[1]||"#ffffff",art:a.id,nov:a.id};
        if(kit.metal)patch.metal=1;
        const base=st.keyOv[key.id]||selectedCatalogPack()?.[2]?.keyOv?.[key.id];
        if(key.iso)st.keyOv[key.id]={...(base||{...capColors(key),novIso:true}),iso:patch};
        else st.keyOv[key.id]={...patch,...(base?.iso?{iso:base.iso}:{})};
        render()
      });grid.append(b);
    });box.append(grid)
  }
}
function filterAlternatives(){
  const box=$("#filterNov"),active=box.checked;
  box.nextElementSibling.textContent=novText("Solo packs con alternativas","Only packs with alternatives");
  for(const b of document.querySelectorAll("#themes .theme"))b.hidden=active&&!b.dataset.options;
  for(const title of document.querySelectorAll("#themes .tgroup")){
    let found=false;
    for(let b=title.nextElementSibling;b?.classList.contains("theme");b=b.nextElementSibling)if(!b.hidden){found=true;break}
    title.hidden=!found
  }
}
function initNovelties(){
  $("#filterNov").addEventListener("change",filterAlternatives);
  $("#novSlot").addEventListener("change",e=>{noveltyState.slot=e.target.value;renderNovelties()});
  $("#novReset").addEventListener("click",()=>{
    const k=noveltyLayout().find(q=>q.id===noveltyState.slot);
    if(!k||!keyOverride(k)?.nov)return;
    const base=cleanOv(selectedCatalogPack()?.[2]?.keyOv)[k.id],current=st.keyOv[k.id];
    if(k.iso){
      if(base?.iso)current.iso=base.iso;
      else if(current.novIso)delete st.keyOv[k.id];
      else delete current.iso;
    }else if(current.iso?.nov){
      st.keyOv[k.id]={...(base||{cap:current.cap,leg:current.leg,novIso:true}),iso:current.iso};
    }else if(base)st.keyOv[k.id]=base;
    else delete st.keyOv[k.id];
    render()
  });
}
function clearCatalogueNovelties(){
  const overrides=cleanOv(selectedCatalogPack()?.[2]?.keyOv);
  for(const [id,key] of Object.entries(st.keyOv)){
    if(key.nov||key.iso?.nov){delete st.keyOv[id];continue}
    if(overrides[id]&&JSON.stringify(key)===JSON.stringify(overrides[id]))delete st.keyOv[id];
  }
}
function syncThemes(){
  $("#themes").querySelectorAll(".theme").forEach(b=>{const pk=packList(b.dataset.g)[+b.dataset.i];b.setAttribute("aria-pressed",String(!!pk&&pk[0]===st.themeName))});
  $("#filterNov").nextElementSibling.textContent=novText("Solo packs con alternativas","Only packs with alternatives");
  renderNovelties();
}
function renderThemes(){
  const th=$("#themes");th.textContent="";
  const add=(title,g,list)=>{if(!list.length)return;const h=document.createElement("div");h.className="tgroup";h.textContent=title;th.appendChild(h);
    list.forEach(([n,t],i)=>{const b=document.createElement("div");b.className="theme";b.dataset.g=g;b.dataset.i=i;b.setAttribute("role","button");b.tabIndex=0;
      const ex=(g==="a"||g==="k")?list[i][2]:null,gr=ex&&ex.grad;
      if(ex?.hint)b.title=I18N.T(ex.hint);
      b.innerHTML=gr?`<div class="bar" style="background:linear-gradient(90deg,${gr.c1},${gr.c3?gr.c2+","+gr.c3:gr.c2})"></div>`:`<div class="bar"><i style="background:#${hex6(t.alpha)}"></i><i style="background:#${hex6(t.mod)}"></i><i style="background:#${hex6(t.accent)}"></i></div>`;
      if(ex&&ex.price)b.title=`${n} · ~${fmtE(ex.price)} en AliExpress${ex.capMat==="PUD"?" · pudding":ex.capMat==="JEL"?" · translúcidas":""}`;
      if(g==="g"){const gp=gmkInfo(n);if(gp){b.title=`${gp.m||"GMK"} ${gmkKey(n)} · kit base ${gp.r?"≈ "+fmtE(gp.r)+" ("+gp.k+")":gp.k} · ${gp.c?"estimación genérica de clon ~"+fmtE(gp.c):gp.archive?"ficha histórica del clon; disponibilidad sin verificar":"sin clon conocido"}`;const pr=document.createElement("small");pr.className="tprice";pr.textContent=`${gp.r?fmtE(gp.r):"—"}${gp.c?` (clon ${fmtE(gp.c)})`:""}`;b._pr=pr}}
      b.addEventListener("keydown",e=>{if((e.key==="Enter"||e.key===" ")&&e.target===b){e.preventDefault();b.click()}});
      const sp=document.createElement("span");sp.textContent=(ex?.label||n).replace(/^GMK /,"");b.appendChild(sp);if(b._pr)sp.appendChild(b._pr);
      if(g==="m"){const x=document.createElement("button");x.className="x";x.dataset.i=i;x.textContent="×";x.title="Borrar pack";x.setAttribute("aria-label","Borrar pack "+n);b.appendChild(x)}
      th.appendChild(b)})};
  add("Mis packs","m",packList("m"));add("PBT, clones y estilos","a",ALI);add("Estilo GMK","g",GMK);add("KAP / Keyreative","k",KAP);add("Básicos","b",THEMES);
  // Keep the original data-i so the pack picker, novelty reset and links
  // all refer to the same entry on every board.
  const cards=["Love Story R1","Love Story"].map(name=>{
    const i=ALI.findIndex(p=>p[0]===name);
    const card=th.querySelector('.theme[data-g="a"][data-i="'+i+'"]');
    card.classList.add("love-card");
    const strip=document.createElement("div");strip.className="love-print";
    const ids=name==="Love Story R1"?
      ["love_r1_w","love_r1_lwin","love_r1_enter"]:["love_w","love_bksp","love_l"];
    strip.innerHTML=ids.map(id=>artThumb(artById(id))).join("");
    card.querySelector(".bar").replaceWith(strip);
    return card
  });
  th.prepend(...cards);
  for(const card of th.querySelectorAll(".theme")){
    if(card.dataset.g==="m")continue;
    const kits=NOVELTY_KITS[packList(card.dataset.g)[+card.dataset.i]?.[0]];
    if(!kits?.length)continue;
    const count=kits.reduce((n,g)=>n+g.keys.length,0);
    card.dataset.options=count;
    const tag=document.createElement("small");tag.className="nov-total";tag.textContent="+"+count;
    tag.title=novText("Opciones de teclas","Key options");card.append(tag);
  }
  filterAlternatives();
}
function applyPack(pk){if(!pk)return;const [n,t,full]=pk;clearCatalogueNovelties();st.ks="";for(const id in st.keyOv)if(st.keyOv[id].stock)delete st.keyOv[id];st.theme={};for(const c in DEFAULT.theme)st.theme[c]="#"+hex6(t[c]||DEFAULT.theme[c]);st.themeName=String(n).slice(0,50);
  { // degradado, estampado, material y perfil del pack (o se quitan si el pack no los trae)
    const ex=full||{};st.grad=Object.assign({},DEFAULT.grad,ex.grad||{on:false});st.pat=Object.assign({},DEFAULT.pat,ex.pat||{});st.kcPrice=ex.price||(gmkInfo(n)&&gmkInfo(n).r)||0;
    if(ex.capMat)st.capMat=ex.capMat;else if(st.capMat==="PUD"||st.capMat==="JEL")st.capMat="PBT";
    if(ex.profile)st.profile=ex.profile;if(ex.legStyle)st.legStyle=ex.legStyle;
    st.kanaCol=ex.kanaCol||""; // el kana del pack (p. ej. rojo) o el mismo color que la leyenda
    if(ex.kana)st.kana=ex.kana;else if(applyPack.kana)st.kana="off";applyPack.kana=!!ex.kana}
  if(applyPack.ov){for(const k in applyPack.ov)if(st.keyOv[k]&&JSON.stringify(st.keyOv[k])===applyPack.ov[k])delete st.keyOv[k];applyPack.ov=null} // quita las teclas especiales del pack anterior (si no las has tocado)
  if(full){if(full.keyOv&&Object.keys(full.keyOv).length){st.keyOv=Object.assign({},st.keyOv,cleanOv(full.keyOv));applyPack.ov={};for(const k in full.keyOv)applyPack.ov[k]=JSON.stringify(st.keyOv[k])}["accEsc","accEnter","accArrows"].forEach(k=>{if(typeof full[k]==="boolean")st[k]=full[k]});if(["alpha","mod","accent"].includes(full.spaceColor))st.spaceColor=full.spaceColor}
  render()}
function savePack(){
  const def=st.themeName&&st.themeName!=="Personalizado"&&!/^GMK /.test(st.themeName)&&!THEMES.some(t=>t[0]===st.themeName)?st.themeName:"";
  const name=(prompt(I18N.T("Nombre del pack:"),def)||"").trim().slice(0,40);if(!name)return;
  const keyOv=cleanOv(st.keyOv);
  for(const entry of Object.values(keyOv)){delete entry.nov;if(entry.iso)delete entry.iso.nov;}
  const pk={name,theme:Object.assign({},st.theme),keyOv,profile:st.profile,capMat:st.capMat,legStyle:st.legStyle,accEsc:st.accEsc,accEnter:st.accEnter,accArrows:st.accArrows,spaceColor:st.spaceColor};
  const i=myPacks.findIndex(p=>p.name===name);if(i>=0)myPacks[i]=pk;else myPacks.unshift(pk);
  st.themeName=name;
  toast(store.set("keeblab-packs",myPacks)?"Pack guardado":"No se pudo guardar en este navegador");renderThemes();render();
}
/* pincel de keycaps sueltas */
const PAINT={on:false,down:null,mode:"art",art:"heart",bg:{}}; // bg: fondo elegido por artisan
function initPaint(){
  $("#paintB").addEventListener("click",()=>setPaint(!PAINT.on));
  $("#pClear").addEventListener("click",()=>{if(!Object.keys(st.keyOv).length)return;st.keyOv={};render();toast("Teclas custom quitadas")});
  $("#pMode").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;PAINT.mode=b.dataset.v;paintUI()});
  $("#arts").addEventListener("click",e=>{
    const x=e.target.closest(".x");
    if(x){const id=x.dataset.id;if(!confirm(I18N.T("¿Borrar este artisan de tu biblioteca?")))return;myArt=myArt.filter(a=>a.id!==id);store.set("keeblab-artimgs",myArt);
      for(const k in st.keyOv)if(st.keyOv[k].art==="img:"+id)delete st.keyOv[k];if(PAINT.art==="img:"+id)PAINT.art="heart";renderArts();render();return}
    const b=e.target.closest(".art");if(!b)return;PAINT.art=b.dataset.a;PAINT.mode="art";if(!PAINT.on)setPaint(true);paintUI()});
  $("#artBg").addEventListener("input",e=>{const a=artById(PAINT.art);if(!a)return;PAINT.bg[a.id]=e.target.value;
    let n=0;for(const k in st.keyOv)if(st.keyOv[k].art===a.id){st.keyOv[k].cap=e.target.value;n++}if(n)render()});
  $("#artBgX").addEventListener("click",()=>{const a=artById(PAINT.art);if(!a)return;delete PAINT.bg[a.id];for(const k in st.keyOv)if(st.keyOv[k].art===a.id)st.keyOv[k].cap=a.base;$("#artBg").value=a.base;render()});
  $("#artFile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];e.target.value="";if(f)addArtImage(f)});
  $("#kb").addEventListener("click",e=>{if(!PAINT.on)return;const g=e.target.closest("[data-id]");if(g)paintKey(g.getAttribute("data-id"))});
  const box=$("#three");
  box.addEventListener("pointerdown",e=>{
    PAINT.down=e.target===K3.r?.domElement&&e.button===0&&e.isPrimary?[e.clientX,e.clientY]:null;
    if(PAINT.down&&!PAINT.on)unlockSound()
  });
  box.addEventListener("pointercancel",()=>{PAINT.down=null});
  box.addEventListener("pointerup",e=>{if(!PAINT.on&&PAINT.down&&K3.ok&&K3.group){const [x0,y0]=PAINT.down;if(Math.hypot(e.clientX-x0,e.clientY-y0)<=5){ // sin pintar: el clic pulsa la tecla
      const r=K3.r.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,K3.cam);
      const hit=mechanismHit(rc);PAINT.down=null;
      if(hit){
        const {id,side}=hit;if(K3.cmp)cmpSelect(side);
        const pressed=press3D(id,true,side);
        if(pressed)setTimeout(()=>{if(K3.press.get(pressed.key)===pressed)press3D(id,false,side)},102)
      }}}
    if(!PAINT.on||!PAINT.down||!K3.ok)return;const [x0,y0]=PAINT.down;PAINT.down=null;
    if(Math.hypot(e.clientX-x0,e.clientY-y0)>5)return;
    const r=K3.r.domElement.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);
    const rc=new THREE.Raycaster();rc.setFromCamera(v,K3.cam);
    for(const h of rc.intersectObjects(K3.group?K3.group.children:[],true)){let o=h.object;while(o&&!o.userData.kid)o=o.parent;if(o){paintKey(o.userData.kid);break}}});
  lazyPanel("secPaint",renderArts);paintUI();
}
function paintUI(){
  setPressed($("#pMode"),PAINT.mode);
  $("#pArtBox").hidden=PAINT.mode!=="art";$("#pColBox").hidden=PAINT.mode!=="color";$("#pEraseHint").hidden=PAINT.mode!=="erase";
  $("#arts").querySelectorAll(".art").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.a===PAINT.art)));
  const a=artById(PAINT.art);$("#artName").textContent=a?a.n:"";
  $("#artBgRow").hidden=!a||!!a.img;$("#artBgTx").textContent=I18N.T(a?.k==="resin"?"Fondo de resina (cambia también los que ya has puesto)":"Color de la keycap (cambia también los que ya has puesto)");if(a&&!a.img)$("#artBg").value=PAINT.bg[a.id]||a.base;
}
function renderArts(){
  const box=$("#arts");box.textContent="";
  const mine=myArt.map(m=>artById("img:"+m.id)).filter(Boolean),of=(...k)=>ARTISANS.filter(a=>!a.wide&&k.includes(a.k)),wide=ARTISANS.filter(a=>a.wide);
  const head=t=>{const h=document.createElement("div");h.className="agroup";h.textContent=t;box.appendChild(h)};
  const list=[];if(mine.length)list.push("Tuyos",...mine);list.push("Impresos en 3D",...of("pla"),"Pintados a mano",...of("paint"),"En resina",...of("resin"),"Barra espaciadora, shifts y teclas largas",...wide,"Dibujo impreso en la keycap",...of("flat"));
  list.forEach(a=>{if(typeof a==="string")return head(a);const b=document.createElement("div");b.className="art"+(a.wide?" wide":"");b.dataset.a=a.id;b.title=a.n;b.setAttribute("role","button");b.tabIndex=0;b.setAttribute("aria-label",a.n);
    b.innerHTML=artThumb(a);
    if(a.img){const x=document.createElement("button");x.className="x";x.dataset.id=a.id.slice(4);x.textContent="×";x.title="Borrar";b.appendChild(x)}
    b.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();b.click()}});
    box.appendChild(b)});
  paintUI();
}
function addArtImage(file){
  if(!file.type.startsWith("image/"))return toast("Eso no parece una imagen");
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const S=192,cv=document.createElement("canvas");cv.width=cv.height=S;const c=cv.getContext("2d");
    const m=Math.min(img.width,img.height);c.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S);URL.revokeObjectURL(url);
    const id=Date.now().toString(36)+Math.random().toString(36).slice(2,6);
    myArt.unshift({id,name:(file.name||"Tu artisan").replace(/\.[a-z0-9]+$/i,"").slice(0,30),data:cv.toDataURL("image/png")});
    if(!store.set("keeblab-artimgs",myArt)){myArt.shift();return toast("No queda espacio en el navegador para más imágenes")}
    PAINT.art="img:"+id;PAINT.mode="art";renderArts();if(!PAINT.on)setPaint(true);toast("Artisan añadido: haz clic en una tecla")};
  img.onerror=()=>{URL.revokeObjectURL(url);toast("No se pudo abrir la imagen")};img.src=url;
}
function setPaint(on){if(on&&K3.cmp)cmp3DExit();PAINT.on=on;$("#paintB").setAttribute("aria-pressed",String(on));$("#paintB").innerHTML=ico("brush")+(on?"Pincel activado (clic para soltarlo)":"Activar pincel");
  $("#paintbox").classList.toggle("on",on);document.body.classList.toggle("painting",on);
  if(on&&st.view==="switches"){st.view="caps";render()}
  if(on)toast("Pincel activado: haz clic en las teclas")}
function paintKey(id){
  if(PAINT.mode==="erase")delete st.keyOv[id];
  else if(PAINT.mode==="art"){const a=artById(PAINT.art);if(!a)return;
    if(a.wide){const k=buildLayout(st.size,st.std==="iso").keys.find(q=>q.id===id);if(k&&!(k.w>=1.75||k.h>=2||k.iso))return toast("Este artisan es para teclas largas: barra espaciadora, shifts, Enter, Retroceso…")}
    st.keyOv[id]={cap:PAINT.bg[a.id]||a.base,leg:"#ffffff",art:a.id}}
  else{const o={cap:$("#pCap").value,leg:$("#pLeg").value};const t=$("#pTxt").value.trim();if(t)o.txt=t.slice(0,12);
    const old=st.keyOv[id];if(old?.jel){o.jel=1;if(old.mk&&!t)o.mk=old.mk} // repintar no cambia el plástico ni borra el grabado
    st.keyOv[id]=o}
  render();
}
/* vista lateral del perfil */
function renderProfPrev(){
  const svg=$("#profPrev");while(svg.firstChild)svg.removeChild(svg.firstChild);
  const P=PROF3[st.profile],k=3.1,base=84,mm=19.05,col=st.theme.alpha,edge=shade(col,-.45);
  ["R1","R2","R3","R4"].forEach((lb,i)=>{const row=i+1,x0=22+i*mm*k*1.18,h=P.h[row],t=Math.tan(P.tl[row]*Math.PI/180);
    const bw=18.2,tb=P.ib*mm,tf=P.fr*mm,tw=bw-tb-tf,xb=x0+tb*k,xf=x0+(bw-tf)*k,hb=h+t*tw/2,hf=h-t*tw/2,dip=P.cyl?0:P.dish;
    const d=`M${x0} ${base}L${xb.toFixed(1)} ${(base-hb*k).toFixed(1)}Q${((xb+xf)/2).toFixed(1)} ${(base-(h-dip*2)*k).toFixed(1)} ${xf.toFixed(1)} ${(base-hf*k).toFixed(1)}L${x0+bw*k} ${base}Z`;
    el("path",{d,fill:col,stroke:"#b993ff","stroke-width":1.4,"stroke-linejoin":"round"},svg);
    txt(svg,x0+bw*k/2,94,lb,8,"#9a93b5","middle",600);
  });
  el("line",{x1:10,y1:base,x2:310,y2:base,stroke:"#3a3452","stroke-width":1},svg);
  txt(svg,8,12,"← fondo",8,"#6f6890");txt(svg,312,12,"usuario →",8,"#6f6890","end");
  $("#profHint").textContent=`${P.d}. Altura en la fila de inicio (R3): ${P.h[3]} mm.`;
}
/* pack desde foto */
const PHOTO={slot:"alpha",img:null,cv:null,cols:{}};
const SLOTS=[["alpha","Alfas"],["alphaLeg","Leyenda alfas"],["mod","Mods"],["modLeg","Leyenda mods"],["accent","Acento"],["accentLeg","Leyenda acento"]];
function initPhoto(){
  $("#pmFile").addEventListener("change",e=>{const f=e.target.files&&e.target.files[0];if(f)loadPhoto(f)});
  document.addEventListener("paste",e=>{if($("#photoModal").hidden)return;const it=[...(e.clipboardData||{}).items||[]].find(i=>i.type.startsWith("image/"));if(it)loadPhoto(it.getAsFile())});
  $("#pmSlots").addEventListener("click",e=>{const b=e.target.closest(".slot");if(!b)return;PHOTO.slot=b.dataset.s;drawSlots()});
  $("#pmCancel").addEventListener("click",closePhoto);
  $("#photoModal").addEventListener("click",e=>{if(e.target.id==="photoModal")closePhoto()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#photoModal").hidden)closePhoto()});
  $("#pmOk").addEventListener("click",()=>{
    const name=$("#pmName").value.trim().slice(0,40);if(!name)return toast("Ponle un nombre al pack");
    const t=Object.assign({},PHOTO.cols);
    const pk={name,theme:t,keyOv:{},accEsc:st.accEsc,accEnter:st.accEnter,accArrows:st.accArrows,spaceColor:st.spaceColor};
    const i=myPacks.findIndex(p=>p.name===name);if(i>=0)myPacks[i]=pk;else myPacks.unshift(pk);
    store.set("keeblab-packs",myPacks);renderThemes();applyPack([name,t,pk]);closePhoto();toast("Pack creado desde la foto");
  });
}
function openPhoto(){PHOTO.cols=Object.assign({},st.theme);PHOTO.slot="alpha";$("#pmName").value="";drawSlots();$("#photoModal").hidden=false;$("#pmFile").focus()}
function closePhoto(){$("#photoModal").hidden=true}
function drawSlots(){
  const c=$("#pmSlots");c.textContent="";
  SLOTS.forEach(([k,n])=>{const b=document.createElement("button");b.className="slot";b.dataset.s=k;b.setAttribute("aria-pressed",String(PHOTO.slot===k));
    const i=document.createElement("i");i.style.background=PHOTO.cols[k];b.appendChild(i);b.appendChild(document.createTextNode(n));c.appendChild(b)});
}
function loadPhoto(file){
  if(!file||!file.type.startsWith("image/"))return toast("Eso no parece una imagen");
  const url=URL.createObjectURL(file),img=new Image();
  img.onload=()=>{const box=$("#pmImg");box.textContent="";const cv=document.createElement("canvas");
    const sc=Math.min(1,1400/img.width,1400/img.height);cv.width=Math.max(1,Math.round(img.width*sc));cv.height=Math.max(1,Math.round(img.height*sc));
    const c=cv.getContext("2d",{willReadFrequently:true});c.drawImage(img,0,0,cv.width,cv.height);URL.revokeObjectURL(url);
    cv.addEventListener("click",e=>{const r=cv.getBoundingClientRect(),x=Math.round((e.clientX-r.left)/r.width*cv.width),y=Math.round((e.clientY-r.top)/r.height*cv.height);
      const sx=Math.max(0,Math.min(cv.width-1,x-2)),sy=Math.max(0,Math.min(cv.height-1,y-2));const d=c.getImageData(sx,sy,Math.min(5,cv.width-sx),Math.min(5,cv.height-sy)).data;let R=0,G=0,B=0,n=0;for(let i=0;i<d.length;i+=4){R+=d[i];G+=d[i+1];B+=d[i+2];n++}
      PHOTO.cols[PHOTO.slot]="#"+[R,G,B].map(v=>Math.round(v/n).toString(16).padStart(2,"0")).join("");
      const idx=SLOTS.findIndex(s=>s[0]===PHOTO.slot);PHOTO.slot=SLOTS[(idx+1)%SLOTS.length][0];drawSlots()});
    box.appendChild(cv)};
  img.onerror=()=>{URL.revokeObjectURL(url);toast("No se pudo abrir la imagen")};img.src=url;
}
/* builds */
function fillSaved(){const b=store.get("keeblab-builds",[]);$("#saved").innerHTML=`<option value="">— ${b.length?"Elige uno":"Ninguno"} —</option>`+b.map((x,i)=>`<option value="${i}">${String(x.name).replace(/</g,"&lt;")}</option>`).join("")}
function saveBuild(){const b=store.get("keeblab-builds",[]);const name=(st.name||"Sin nombre").trim();const i=b.findIndex(x=>x.name===name);const e={name,state:st};if(i>=0)b[i]=e;else b.push(e);
  if(store.set("keeblab-builds",b)){fillSaved();$("#saved").value=String(i>=0?i:b.length-1);toast(i>=0?"Build actualizado":"Build guardado")}else toast("No se pudo guardar en este navegador")}
function loadBuild(){const v=$("#saved").value;if(v==="")return toast("Elige un build");const b=store.get("keeblab-builds",[])[+v];const s=b&&sanitize(b.state);if(s){st=s;render();toast("Build cargado")}}
function delBuild(){const v=$("#saved").value;if(v==="")return toast("Elige un build");const b=store.get("keeblab-builds",[]);const x=b.splice(+v,1);store.set("keeblab-builds",b);fillSaved();toast(`"${x[0].name}" borrado`)}
/* archivos .keeblab */
function saveFile(){
  const used=new Set(Object.values(st.keyOv).map(v=>v.art).filter(a=>a&&a.startsWith("img:")).map(a=>a.slice(4)));
  const data={app:"KeebLab",version:2,saved:new Date().toISOString(),state:st,artImages:myArt.filter(a=>used.has(a.id)),screenImage:hasScreen()&&st.screen==="img"?SCREEN.img:null};
  const blob=new Blob([JSON.stringify(data)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(blob);
  a.download=((st.name||"teclado").replace(/[^\w\-áéíóúñ ]+/gi,"").trim().replace(/\s+/g,"-")||"teclado")+".keeblab";
  document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("Archivo guardado");
}
function openFile(f){
  if(f.size>6e6)return toast("Ese archivo es demasiado grande para ser un build");
  const rd=new FileReader();
  rd.onload=()=>{let d;try{d=JSON.parse(rd.result)}catch(e){return toast("No es un archivo de KeebLab válido")}
    if(!d||d.app!=="KeebLab"||!d.state)return toast("No es un archivo de KeebLab válido");
    let s2;try{s2=sanitize(d.state)}catch(e){return toast("El archivo está dañado")}if(!s2)return toast("El archivo está dañado");
    const okImg=x=>typeof x==="string"&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(x)&&x.length<2e6;
    (Array.isArray(d.artImages)?d.artImages:[]).forEach(a=>{if(a&&typeof a.id==="string"&&/^[a-z0-9]{1,14}$/.test(a.id)&&okImg(a.data)&&!myArt.some(m=>m.id===a.id))myArt.unshift({id:a.id,name:String(a.name||"Artisan").slice(0,30),data:a.data})});
    store.set("keeblab-artimgs",myArt);
    if(okImg(d.screenImage)){SCREEN.img=d.screenImage;SCREEN.el=null;store.set("keeblab-screenimg",SCREEN.img)}
    st=s2;renderArts();render();toast(`Build "${st.name}" abierto`)};
  rd.onerror=()=>toast("No se pudo leer el archivo");rd.readAsText(f);
}
/* compartir */
function share(){
  if(Object.values(st.keyOv).some(v=>v.art&&v.art.startsWith("img:"))||(hasScreen()&&st.screen==="img"&&SCREEN.img)){if(!confirm(I18N.T("El enlace no incluye imágenes propias. Exporta un archivo .keeblab para compartirlas. ¿Copiar el enlace igualmente?")))return;}
  try{history.replaceState(history.state,"","#b="+encodeState(st))}catch(e){}
  const url=location.href;
  const done=()=>{toast("Enlace copiado");confirmIcon($("#shareB"))};
  if(navigator.clipboard&&window.isSecureContext)navigator.clipboard.writeText(url).then(done,()=>fallbackCopy(url));else fallbackCopy(url);
}
function fallbackCopy(t){const a=document.createElement("textarea");a.value=t;a.style.position="fixed";a.style.opacity="0";document.body.appendChild(a);a.select();let ok=false;try{ok=document.execCommand("copy")}catch(e){}a.remove();toast(ok?"Enlace copiado":"Copia el enlace de la barra de direcciones")}
/* modo aleatorio con criterio: pack → carcasa que combine → switch acorde → perfil y acentos con pesos realistas */
const POPULAR_SW=new Set(["Keygeek Y2","Keygeek Y2X","Keygeek Blue Cheese V2","Akko Rosewood","Akko V3 Cream Yellow Pro","Akko Cream Yellow Pro V5","Akko Cream Blue Pro V5","Akko V3 Lavender Purple Pro","Akko V3 Creamy Purple Pro","Akko Penguin Silent","Gateron Oil King","Gateron Milky Yellow Pro","Gateron Baby Kangaroo 2.0","Gateron x Sillyworks Type R","Gateron Smoothie","TTC Silent Frozen V2 (Silent Glacier)","TTC Bluish White","Cherry Nixie","Huano Sakura V2","HMX Blue Star","HMX Macchiato V2","Durock Ice King Linear","Durock Ice King Tactile","Outemu Cream Yellow Pro"]); // más vendidos 2026 (kbd.news, datos de tiendas)
const swKey=s=>`${s.brand} ${s.name}`;
const near=(a,b)=>1-Math.min(1,colDist(a,b)*1.6);
const isNeutral=h=>{const [,sa,l]=toHsl(h);return sa<.14||l<.13||l>.9};
function harmony(th,cc){return Math.max(near(cc,th.mod)*.95,near(cc,th.alpha)*.85,near(cc,th.accent)*.7,isNeutral(cc)?.72:0)}
function wpick(L){let t=L.reduce((s2,x)=>s2+Math.max(0,x[1]),0)*Math.random();for(const [v,w] of L){if((t-=Math.max(0,w))<=0)return v}return L[L.length-1][0]}
function randomBuild(){st.plat="mx";setTimeout(()=>{ensureCompat(true);render()},0);
  const R=Math.random,packs=THEMES.concat(GMK,ALI.filter(p=>!/elige tú/i.test(p[0])));
  let pk;for(let i=0;i<8;i++){pk=packs[Math.floor(R()*packs.length)];if(pk[0]!==randomBuild.last)break}randomBuild.last=pk[0];
  const th=pk[1],ex=pk[2]||{};
  let kitTxt="";
  if(R()<.33){ // a veces, un kit real del catálogo en el color que mejor pegue con el pack
    const opts=[];KITS.forEach((k,ki)=>{if(k.price==null||/magn/i.test(k.hs||""))return;k.col.forEach(([cn,hx],ci)=>opts.push([[ki,ci,cn],harmony(th,hx)+R()*.25]))});
    opts.sort((x,y)=>y[1]-x[1]);const [ki,ci,cn]=wpick(opts.slice(0,8)),k=KITS[ki];KITCOL[k.m]=ci;
    Object.assign(st,{size:k.size,material:k.mat,caseColor:"#"+hex6(k.col[ci][1]),floating:false,media:false,wrist:false,sideLight:k.rgb==="side light",rgb:k.rgb!=="none",caseModel:`${k.b} ${k.m}`,customBase:false,kit:`${k.b} ${k.m}`,name:`${k.b} ${k.m}`,retail:0,retailKey:""});
    st.look=Object.assign({},DEFAULT.look,{w:"none"},k.look||{});delete st.look.k;if(k.stab.type)st.stab=k.stab.type;st.stabModel="";kitTxt=` · kit ${k.b} ${k.m} (${cn})`}
  else{
    const cc=CASE_COLORS.map(c=>[c,harmony(th,c[1])+R()*.3]).sort((x,y)=>y[1]-x[1]).slice(0,4),[cn,ch]=wpick(cc);
    const light=lum(ch)>.6;
    Object.assign(st,{size:wpick([["60",3],["65",4],["75",4],["tkl",2],["100",.8],["40",.4],["65k",1.2],["75k",1.2],["98s",.8],["tklk",.6]].filter(([z])=>SIZES[z])),caseColor:ch,
      material:wpick([["alu",4],["ecoat",1],["pc",light?1.6:.6],["acr",light?.8:.3],["abs",1.4],["wood",cn==="Nogal"||cn==="Beige retro"?2:.15],["brass",.2]].filter(([m])=>MATERIALS[m])),kit:"",caseModel:"",customBase:false,stabModel:"",retail:0,retailKey:"",floating:R()<.12,media:false,wrist:R()<.15});
    st.look=Object.assign({},DEFAULT.look);st.name="Build aleatoria"}
  st.keyOv={};applyPack.ov=null;
  { // switch: los populares y comprobados salen más; si el tallo combina con el pack, todavía más
    const sws=BASE_SW.filter(x=>!["HE","AO","EC"].includes(x.type)&&!isOptical(x)&&!/de serie/i.test(x.name)&&x.eur);
    const w=sws.map(x=>[x,1+(POPULAR_SW.has(swKey(x))?2.2:0)+(x.v?.6:0)+2*Math.max(near(x.stem,th.accent),near(x.stem,th.alpha)*.6)]);
    st.sw=Object.assign({},wpick(w))}
  applyPack.kana&&(st.kana="off");
  const prof=ex.profile||wpick([["cherry",5],["oem",1.6],["sa",.9],["mt3",.6],["kat",.5],["xda",.8],["osa",.5],["ksa",.3],["mda",.3],["dsa",.3]].filter(([x])=>PROFILES[x]));
  Object.assign(st,{accEsc:R()<.35,accEnter:R()<.25,accArrows:R()<.3,spaceColor:wpick([["alpha",6],["mod",2],["accent",1]]),rgb:st.kit?st.rgb:R()<.45});
  if(!ex.capMat)st.capMat=wpick([["PBT",8],["ABS",1.2]]);
  applyPack(pk);if(!ex.profile)st.profile=prof;
  render();toast(`${SIZES[st.size].l} · ${pk[0]} · ${swKey(st.sw)}${kitTxt}`);
}
/* exportar */
// parte un texto en líneas que quepan en maxW (como mucho n líneas; la última acaba en … si sobra)
function wrapLines(c,t,maxW,n){const w=String(t).replace(/ (€|gf\b|mm\b)/g,"\u00a0$1").split(" "),L=[];let cur="";
  for(const x of w){const tr=cur?cur+" "+x:x;if(c.measureText(tr).width<=maxW||!cur)cur=tr;else{L.push(cur);cur=x}}
  if(cur)L.push(cur);if(L.length>n){L.length=n;let l=L[n-1];while(l.length>1&&c.measureText(l+"…").width>maxW)l=l.slice(0,-1);L[n-1]=l.trimEnd()+"…"}
  return L}
// el SVG que se pasa a imagen no ve las fuentes de la página: se le incrustan (en base64) para que el PNG salga con la misma letra
function exportFontCSS(){
  if(!exportFontCSS.p)exportFontCSS.p=(async()=>{const css=(document.getElementById("fontcss")||{}).textContent||"";
    const urls=[...new Set([...css.matchAll(/url\(([^)]+)\)/g)].map(m=>m[1].replace(/["']/g,"")).filter(u=>!u.startsWith("data:")))];
    let out=css;for(const u of urls){try{const b=await (await fetch(u)).blob();
      const d=await new Promise((ok,ko)=>{const r=new FileReader();r.onload=()=>ok(r.result);r.onerror=ko;r.readAsDataURL(b)});out=out.split(u).join(d)}catch(e){}}
    return out})().catch(()=>"");
  return exportFontCSS.p}
function exportPNG(){
  if(st.mode==="3d"&&K3.ok)return export3D();
  const kb=$("#kb"),vb=kb.viewBox.baseVal,n=keyCount(buildLayout(st.size,st.std==="iso").keys);
  const W=Math.max(vb.width+120,1100),header=86,lh=26,items=specItems(n).map(([k,v,c])=>[I18N.T(k),I18N.T(v),c]),cols=3,cw=(W-120)/cols;
  // valores largos (precio, sensación…) en varias líneas en vez de montarse sobre la columna de al lado
  const mc=document.createElement("canvas").getContext("2d");mc.font=`600 16px ${FONT}`;
  const wr=items.map(([,v,c])=>wrapLines(mc,v,cw-28-(c?18:0),3)),rowH=[];
  wr.forEach((l,i)=>{const r=Math.floor(i/cols);rowH[r]=Math.max(rowH[r]||0,30+l.length*21)});
  const rowY=rowH.reduce((a,h)=>(a.push(a[a.length-1]+h),a),[0]),footer=40+rowY[rowY.length-1];
  const H=vb.height+header+footer+30;
  const [,c1,c2]=BGS[st.bg],dark=lum(c1)<.5,fg=dark?"#f2f2f4":"#18181a",mut=dark?"#a3a5ad":"#5d5d63";
  const out=document.createElementNS(NS,"svg");out.setAttribute("xmlns",NS);out.setAttribute("width",W);out.setAttribute("height",H);out.setAttribute("viewBox",`0 0 ${W} ${H}`);
  const d=el("defs",{},out);lg(d,"exBg",[[0,c1,1],[1,c2,1]]);
  el("rect",{x:0,y:0,width:W,height:H,fill:"url(#exBg)"},out);
  txt(out,60,56,st.name||I18N.T("Mi teclado"),30,fg,"start",700).setAttribute("font-family","'Bricolage Grotesque',"+FONT);
  txt(out,W-60,56,"KeebLab",14,mut,"end",600);
  const g=el("g",{transform:`translate(${(W-vb.width)/2-vb.x},${header+10-vb.y})`},out);
  for(const ch of kb.childNodes)g.appendChild(ch.cloneNode(true));
  const y0=header+vb.height+40;
  items.forEach(([k,v,c],i)=>{const x=60+(i%cols)*cw,y=y0+rowY[Math.floor(i/cols)];
    txt(out,x,y,k.toUpperCase(),11,mut,"start",600).setAttribute("letter-spacing","1.2");
    let tx=x;if(c){el("circle",{cx:x+6,cy:y+lh-11,r:6,fill:c,stroke:mut,"stroke-width":.5},out);tx=x+18}
    wr[i].forEach((l,j)=>txt(out,tx,y+lh-6+j*21,l,16,fg,"start",600));});
  exportFontCSS().then(fc=>{if(fc){const stl=document.createElementNS(NS,"style");stl.textContent=fc;d.appendChild(stl)}
  const s=new XMLSerializer().serializeToString(out);
  const img=new Image();
  img.onload=()=>{const sc=2,cv=document.createElement("canvas");cv.width=W*sc;cv.height=H*sc;const cx=cv.getContext("2d");cx.scale(sc,sc);cx.drawImage(img,0,0);
    cv.toBlob(b=>{if(!b)return toast("No se pudo generar la imagen");const a=document.createElement("a");a.href=URL.createObjectURL(b);
      a.download=((st.name||"teclado").replace(/[^\w\-áéíóúñ ]+/gi,"").trim().replace(/\s+/g,"-")||"teclado")+".png";
      document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("PNG exportado");confirmIcon($("#pngB"))},"image/png")};
  img.onerror=()=>toast("No se pudo generar la imagen");
  img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(s);});
}

/* ============ modo 3D ============ */
const K3={ok:false,tried:false,auto:false,raf:0,pending:false,group:null,cam:null,ctl:null,r:null,scene:null,anim:null};
function ensureTHREE(){ // three.js y sus extras: en la versión de un solo archivo van incrustados como texto; en la de varios archivos se descargan aparte. Solo se compilan al abrir el 3D
  if(window.THREE&&THREE.OrbitControls)return true;const src=document.getElementById("vendor3d");if(!src)return !!window.THREE;
  if(src.dataset.src){
    if(!ensureTHREE.p)ensureTHREE.p=new Promise((ok,ko)=>{const sc=document.createElement("script");sc.src=src.dataset.src;sc.async=true;sc.onload=ok;sc.onerror=ko;document.head.appendChild(sc)})
      .then(()=>{src.remove();$("#three").classList.remove("loading");if(st.mode==="3d"&&!K3.ok){K3.tried=false;render()}},
        ()=>{ensureTHREE.p=null;$("#three").classList.remove("loading");document.querySelectorAll("script[src='"+src.dataset.src+"']").forEach(x=>x.remove());
          if(st.mode==="3d"){toast("No se pudo descargar el 3D (¿sin conexión?): sigo en 2D");st.mode="2d";K3.tried=false;render()}});
    return false}
  const sc=document.createElement("script");sc.textContent=src.textContent;src.remove();document.head.appendChild(sc);return !!window.THREE}
// El motor sólo se pide al entrar en 3D. Una visita en 2D no compila Three.
/* estudio de fotografía para los reflejos: sala oscura con una ventana grande encima, tiras laterales y un contraluz.
   Es lo que dibuja los brillos alargados en los chaflanes, la rueda y las keycaps, como en las fotos de producto */
function studioEnv(){const sc=new THREE.Scene(),room=new THREE.Mesh(new THREE.BoxGeometry(30,16,30),new THREE.MeshBasicMaterial({color:0x2b2b31,side:THREE.BackSide}));room.position.y=6;sc.add(room);
  const panel=(w,h,col,k,pos,look)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),softboxMaterial(col,k));m.position.set(...pos);m.lookAt(...look);sc.add(m)};
  // Bordes del difusor y tiras verticales en los flancos para iluminar los plásticos oscuros.
  panel(17,11,0xfff8ee,1.65,[-6.3,11.55,-5.25],[0,0,0]);
  panel(.6,9,0xffefd7,5.4,[11,2,6],[0,1,0]);
  panel(.48,8,0xd4eaff,4.7,[-12,2,-5],[0,1,0]);
  panel(15,9,0xfffbf4,5.8,[-6,11,-5],[0,0,0]);
  panel(2,12,0xfff0db,3.8,[-13,5,6],[0,1,0]);
  panel(3,10,0xdbeaff,5.2,[12,6,-5],[0,1,0]);
  panel(20,1.3,0xe7eeff,5.5,[1,3,-14],[0,1,0]);
  panel(17,4,0xffffff,1.65,[-5,4,14],[0,1,0]);
  panel(13,2.7,0xe5edff,3.8,[7,-1.3,12],[0,2,0]);
  panel(10,1,0xf6f7ff,2.4,[8,.1,14],[0,1,0]);
  // Difusores bajos que se reflejan en los pesos pulidos al voltear el teclado.
  panel(.4,2.1,0xe7eeff,1.45,[-1.28,-1.58,-.38],[0,0,0]);
  panel(.17,1.8,0xffeed9,1.28,[1.1,-1.53,.61],[0,0,0]);
  const fl=new THREE.Mesh(new THREE.PlaneGeometry(30,30),new THREE.MeshBasicMaterial({color:0x49484a}));fl.rotation.x=-Math.PI/2;fl.position.y=-1.9;sc.add(fl);
  return sc}
function init3D(){
  K3.tried=true;let r;
  if(!ensureTHREE()&&ensureTHREE.p){K3.tried=false;$("#three").classList.add("loading");return} // se está descargando: al llegar se vuelve a llamar
  try{
    if(typeof THREE==="undefined")throw new Error("sin three");
    THREE.ColorManagement.legacyMode=false;
    const box=$("#three");
    r=new THREE.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:"high-performance"});
    r.debug.checkShaderErrors=/[?&]debug\b/.test(location.search); // comprobar shaders obliga a compilar de forma síncrona: solo al depurar
    r.setPixelRatio(1);
    r.outputEncoding=THREE.sRGBEncoding;r.toneMappingExposure=.81;
    r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.shadowMap.autoUpdate=false;
    box.insertBefore(r.domElement,box.firstChild);
    K3.r=r;initFilm();
    const scene=new THREE.Scene();
    const pm=new THREE.PMREMGenerator(r),studio=studioEnv();
    scene.environment=pm.fromScene(studio,.024).texture;pm.dispose();dispose3D(studio);
    const cam=new THREE.PerspectiveCamera(optics.fov,1,.04,600);
    const ctl=new THREE.OrbitControls(cam,r.domElement);
    ctl.enableDamping=true;ctl.maxPolarAngle=Math.PI-.001;initPointZoom(r.domElement,ctl,cam);
    ctl.dampingFactor=.08;ctl.autoRotateSpeed=optics.speed/10;ctl.minDistance=.72;ctl.maxDistance=255;
    const hemi=new THREE.HemisphereLight(0xe4edff,0xd7c3ae,.17);
    const under=new THREE.DirectionalLight(0xffffff,.82);
    scene.add(hemi,under);
    const sun=new THREE.DirectionalLight(0xfff6ea,.84);
    sun.position.set(-11,21,-10);sun.castShadow=true;
    Object.assign(sun.shadow.camera,{near:1,far:65});
    sun.shadow.bias=-.00014;sun.shadow.normalBias=.009;
    scene.add(sun);
    const fill=new THREE.DirectionalLight(0xfafaff,.29);fill.position.set(-4,9,14);scene.add(fill);
    const strip=new THREE.DirectionalLight(0xf4f8ff,.22);strip.position.set(7,2,18);scene.add(strip);
    const rim=new THREE.DirectionalLight(0xd2e4ff,.36);
    rim.position.set(13,5,-12);scene.add(rim);
    Object.assign(K3,{sun,under,fill,rim,strip,hemi});
    const floor=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.045}));
    floor.renderOrder=-2;
    floor.rotation.x=-Math.PI/2;floor.position.y=-.002;floor.receiveShadow=true;scene.add(floor);K3.floor=floor;
    Object.assign(K3,{r,scene,cam,ctl,ok:true});applyLighting();setShadowSize();updateDesk.kind=null;updateDesk();
    // solo se desactiva el auto-encuadre si el usuario mueve de verdad la cámara (un clic suelto no cuenta)
    ctl.addEventListener("start",()=>{K3.anim=null;K3.drag=true;$("#hint3d").style.opacity="0"});
    ctl.addEventListener("end",()=>{K3.drag=false;clearTimeout(K3.hiT);K3.hiT=setTimeout(restoreRes,250)});
    ctl.addEventListener("change",()=>{K3.dirty=true;if(K3.drag)K3.autoFrame=false});
    K3.view="iso";K3.autoFrame=true;
    new ResizeObserver(resize3D).observe(box);
  }catch(e){
    if(r){r.domElement.remove();r.dispose()}
    K3.ok=false;K3.tried=false;toast("Tu navegador no soporta WebGL: sigo en 2D");st.mode="2d";setTimeout(render,0)}
}
function camKeep(){ // guarda dirección y zoom relativo del usuario para conservarlos al cambiar de tamaño
  if(!K3.box)return null;const t=K3.ctl.target.clone(),off=K3.cam.position.clone().sub(t),dir=off.clone().normalize();
  return{t,dir,k:off.length()/fitDist(dir,t)}}
function camRestore(kp,anim){const t=kp.t,p=t.clone().addScaledVector(kp.dir,kp.k*fitDist(kp.dir,t));
  if(anim){K3.anim={t:0,s:performance.now(),p0:K3.cam.position.clone(),p1:p,t0:K3.ctl.target.clone(),t1:t}}
  else{K3.anim=null;K3.cam.position.copy(p);K3.ctl.target.copy(t);K3.ctl.update()}K3.dirty=true}
function resize3D(){if(!K3.ok)return;const b=$("#three"),w=b.clientWidth,h=b.clientHeight;if(!w||!h)return;
  if(K3.lw===w&&K3.lh===h)return;K3.lw=w;K3.lh=h;
  const kp=!K3.autoFrame&&K3.dims?camKeep():null;
  K3.basePR=studioPixelRatio(w,h);K3.lowRes=false;K3.r.setPixelRatio(K3.basePR);
  K3.r.setSize(w,h,false);K3.cam.aspect=w/h;K3.cam.updateProjectionMatrix();
  if(K3.pair&&K3.cmp.stack!==(w/h<1.84)){
    K3.autoFrame=true;positionPair();repaint3D();return
  }
  if(K3.autoFrame&&K3.dims){K3.anim=null;K3.cam.position.copy(camPos(K3.view));K3.ctl.target.copy(camTarget());K3.ctl.update()}
  else if(kp)camRestore(kp,false);
  K3.dirty=true;repaint3D()}
function loop3D(){ // solo dibuja cuando algo cambia (cámara, animación, giro auto o escena nueva)
  K3.raf=requestAnimationFrame(loop3D);
  let need=K3.dirty;
  if(K3.anim){const a=K3.anim;a.t=Math.min(1,(performance.now()-a.s)/(RM.matches?1:(a.dur||620)));
    cameraSpring(a,performance.now());if(a.t>=1)K3.anim=null;need=true}
  // No consumir el montaje mientras se compilan los shaders o está oculta la pestaña.
  if(K3.asm){
    const a=K3.asm,now=performance.now();
    a.s+=Math.max(0,now-a.frame-50);
    a.frame=now;
  }
  if(K3.group&&K3.group!==warm.group)warmShaders();
  if(!shadersReady()){holdView();return}
  if(K3.seen!==K3.group)dropHeld();
  if(stepAsm())need=true;
  if(stepPress())need=true;
  if(K3.auto){ // la vuelta dura lo mismo en un monitor de 60 Hz que en uno de 165
    const now=performance.now();K3.ctl.autoRotateSpeed=optics.speed*.006*Math.min(100,now-(K3.turned||now));K3.turned=now
  }else K3.turned=0;
  if(need||K3.drag||K3.auto||K3.damping){
    K3.damping=K3.ctl.update();need=need||K3.damping
  }
  if(!K3.asm&&!K3.drag&&sculptNext())need=true;
  if(need){K3.dirty=false;adaptRes();drawScene();emptyTrash()}
  else{K3.lastF=0;settleScene()}
}
function adaptRes(){ // mide el ritmo real de fotogramas mientras hay movimiento; va justo antes de dibujar, así bajar la definición no cuesta un dibujo de más
  const now=performance.now();if(!K3.lastF){K3.lastF=now;return}const dt=now-K3.lastF;K3.lastF=now;if(dt>250&&!K3.drag&&!K3.anim&&!K3.asm)return;
  K3.ft=K3.ft?K3.ft*.8+Math.min(dt,100)*.2:Math.min(dt,100);
  if(!K3.lowRes&&K3.ft>(FILM.on?19:27)&&K3.basePR>1.05&&(K3.drag||K3.anim||K3.asm||K3.auto)){K3.lowRes=true;K3.r.setPixelRatio(Math.max(1,K3.basePR*.55))}
  clearTimeout(K3.hiT);K3.hiT=setTimeout(restoreRes,300)}
function restoreRes(){
  if(!K3.lowRes||K3.drag)return;
  // En un equipo muy lento un fotograma dura más que esta espera: hasta que no para el movimiento no se recupera la definición.
  clearTimeout(K3.hiT);
  if(K3.raf&&(K3.asm||K3.anim||K3.auto)){K3.hiT=setTimeout(restoreRes,300);return}
  K3.lowRes=false;K3.ft=0;K3.r.setPixelRatio(K3.basePR);K3.r.shadowMap.needsUpdate=true;K3.dirty=true;repaint3D()
}
function emptyTrash(){if(!K3.r)return;keepShaders();dropHeld();if(K3.trash&&K3.trash.length){const t=K3.trash;K3.trash=[];t.forEach(dispose3D);const u=K3.legUsed||new Set();LEGC.forEach((tx,k)=>{if(!u.has(k))tx.dispose()})}}
function stop3D(){clearTimeout(K3.pending);K3.pending=0;emptyTrash();if(K3.raf){cancelAnimationFrame(K3.raf);K3.raf=0}}
function schedule3D(){
  if(st.mode!=="3d")return;
  if(!K3.tried)init3D();if(!K3.ok)return;
  if(!K3.raf)K3.raf=requestAnimationFrame(loop3D);
  clearTimeout(K3.pending); // agrupa cambios seguidos (p.ej. arrastrar un selector de color)
  K3.pending=setTimeout(()=>{K3.pending=0;resize3D();K3.cmp?buildCompare():build3D()},K3.group?(render.inRaf?50:12):0);
}
// encuadre por esfera envolvente: cabe entero en cualquier proporción de pantalla y desde cualquier ángulo
const VIEWS={desk:[0,.67,1],reverse:[.58,.51,1],skim:[.82,.17,.58],front:[0,.36,1],side:[1,.32,0],top:[0,1,.002],iso:[-.49,.68,1],back:[0,.19,-1],bottom:[.045,-1,.34]};
function camTarget(){return K3.box?K3.box.getCenter(new THREE.Vector3()):new THREE.Vector3(0,.7,0)}
function camPos(view){return camTarget().addScaledVector(new THREE.Vector3(...(VIEWS[view]||VIEWS.iso)).normalize(),fitDist(new THREE.Vector3(...(VIEWS[view]||VIEWS.iso)).normalize(),camTarget()))}
function fitDist(dir,t){ // ajuste exacto con perspectiva: todas las esquinas de la caja del modelo dentro del 93% de la imagen (la caja sobresale de la silueta real)
  const box=K3.box||new THREE.Box3(new THREE.Vector3(-8,0,-3.3),new THREE.Vector3(8,1.5,3.3));
  const c=K3.cam.clone(),pts=[];
  for(const x of[box.min.x,box.max.x])for(const y of[box.min.y,box.max.y])for(const z of[box.min.z,box.max.z])pts.push(new THREE.Vector3(x,y,z));
  let d=box.getSize(new THREE.Vector3()).length()*1.2;
  for(let it=0;it<10;it++){c.position.copy(t).addScaledVector(dir,d);c.up.set(0,1,0);c.lookAt(t);c.updateMatrixWorld(true);
    let mx=0;for(const q of pts){const v=q.clone().project(c);mx=Math.max(mx,Math.abs(v.x),Math.abs(v.y))}
    const r=mx/(K3.cmp?(K3.lh<380?.69:.79):.93);if(Math.abs(r-1)<.004)break;d*=1+(r-1)*.85}
  return d;
}
// Antes de girar solo, se aleja lo justo para que ninguna esquina se salga en toda la vuelta.
function orbitRoom(){
  if(!K3.autoFrame||!K3.box)return;
  const t=K3.ctl.target.clone(),v=K3.cam.position.clone().sub(t),d=v.length(),flat=Math.hypot(v.x,v.z)/d,dir=v.clone().normalize();
  let far=0;for(let i=0;i<12;i++){const a=i*Math.PI/6;far=Math.max(far,fitDist(new THREE.Vector3(Math.sin(a)*flat,dir.y,Math.cos(a)*flat),t))}
  if(far>d*1.01)K3.anim={t:0,s:performance.now(),p0:K3.cam.position.clone(),p1:t.clone().addScaledVector(dir,far),t0:t,t1:t.clone()}
}
function camTo(view){if(!K3.ok)return;K3.view=view;const cs=$("#camSel");if(cs&&cs.value!==view&&VIEWS[view])cs.value=view;K3.autoFrame=true;K3.anim={t:0,s:performance.now(),p0:K3.cam.position.clone(),p1:camPos(view),t0:K3.ctl.target.clone(),t1:camTarget()};K3.dirty=true}
function dispose3D(o){o.traverse(m=>{if(m.isInstancedMesh)m.dispose();if(m.geometry&&!m.geometry.userData.keep)m.geometry.dispose();const ms=Array.isArray(m.material)?m.material:(m.material?[m.material]:[]);ms.forEach(x=>{for(const t of[x.map,x.emissiveMap,x.alphaMap])if(t&&!(t.userData&&t.userData.keep))t.dispose();x.dispose()})})}
/* resina de artisan: nubes de color dentro de resina transparente (como los artisans de AliExpress) */
function resinCloud(col,seed,wu,hu){
  const key=[col,seed,wu,hu].join("|");resinCloud.c=resinCloud.c||new Map();if(resinCloud.c.has(key))return resinCloud.c.get(key);
  const W=Math.round(Math.min(1024,160*wu)),H=Math.round(Math.min(512,160*hu)),cv=document.createElement("canvas");cv.width=W;cv.height=H;const c=cv.getContext("2d");
  let sd=(seed*9301+49297)%233280||7;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;
  const oct=[[5,.5],[11,.28],[23,.14],[47,.08]].map(([n,a])=>{const gw=Math.ceil(n*wu/Math.max(1,hu))+2,gh=n+2,g=[];for(let i=0;i<gw*gh;i++)g.push(rnd());return{n,a,gw,gh,g}});
  const sm=t=>t*t*(3-2*t),noise=(x,y)=>{let v=0;for(const o of oct){const fx=x*(o.gw-2),fy=y*(o.gh-2),ix=Math.floor(fx),iy=Math.floor(fy),tx=sm(fx-ix),ty=sm(fy-iy),G=(a,b)=>o.g[(b%o.gh)*o.gw+(a%o.gw)];
    v+=o.a*((G(ix,iy)*(1-tx)+G(ix+1,iy)*tx)*(1-ty)+(G(ix,iy+1)*(1-tx)+G(ix+1,iy+1)*tx)*ty)}return v};
  const im=c.createImageData(W,H),[r0,g0,b0]=[1,3,5].map(i=>parseInt(col.slice(i,i+2),16)),fill=.35+rnd()*.4,dir=rnd()<.5; // cuánto "humo" lleva y desde qué lado entra
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const u=x/W,v=y/H,n=noise(u,v),side=dir?u:1-u,mask=Math.min(1,Math.max(0,(n*1.25+(fill-side)*1.1)));
    const ed=Math.min(1,Math.min(u,1-u)*W/14,Math.min(v,1-v)*H/14),a=Math.pow(mask,1.6)*ed,sh=.75+n*.55,o=(y*W+x)*4;im.data[o]=Math.min(255,r0*sh);im.data[o+1]=Math.min(255,g0*sh);im.data[o+2]=Math.min(255,b0*sh);im.data[o+3]=Math.round(255*Math.min(.93,a))}
  c.putImageData(im,0,0);
  for(let i=0;i<W*H/700;i++){c.fillStyle=`rgba(255,255,255,${.15+rnd()*.5})`;c.beginPath();c.arc(rnd()*W,rnd()*H,.4+rnd()*1.1,0,7);c.fill()} // purpurina
  resinCloud.c.set(key,cv);return cv}
/* ============ carcasa 3D por barrido de perfil ============
   El contorno redondeado de la carcasa se "barre" siguiendo un perfil lateral: canto inferior, pared, junta entre carcasa superior e
   inferior, chaflán o filete superior, tapa y pared interior hasta la placa. Así cada diseño (dos piezas, chaflán pulido, filete
   convexo, marco elevado…) sale de los mismos datos y con aristas vivas donde las tiene una carcasa de verdad. */
const BODIES={
  "":{n:"Una pieza (bañera)"},
  split:{n:"Dos piezas con junta",seam:"groove"},
  evo:{n:"Evo80: filete convexo, LED frontal, acento espejo y trasera aparte",seam:"scoop",top:"fillet",fx:["frontLed","mirror","backpiece"]},
  tofu3:{n:"Tofu60 3.0: junta de dos piezas y acento trasero",seam:"groove",fx:["tofuRear"]},
  evo75:{n:"Evo75: marco superior elevado y trasera aparte",seam:"scoop",top:"raised",fx:["backpiece"]},
  halo:{n:"Halo: tapa de aluminio y base translúcida con barra de luz",seam:"halo",bottom:"frost",split:.52},
  skel:{n:"Exoesqueleto con patas traseras (Mercury K1 Pro)",top:"fillet",fx:["ribs","claws"]},
  skel2:{n:"Exoesqueleto (Mercury K1)",top:"fillet",fx:["ribs"]},
  retro:{n:"Consola retro: diales y LED de encendido (8BitDo)",band:1.3,fx:["dials","power"]},
  rails:{n:"Raíles laterales con ventanas y tapa de la fila F (IQUNIX EZ)",seam:"groove",fx:["sideCuts","fcover"]}};
function bodyOf(){return BODIES[(st.look&&st.look.sh)||""]||BODIES[""]}
function bodyC2(){const L=st.look||{};return /^#[0-9a-f]{6}$/i.test(L.c2||"")?L.c2:shade(st.caseColor,lum(st.caseColor)>.5?-.12:.14)}
function bodyBand(){return bodyOf().band||0}
function draw2DBody(p,keys,cw,ch,pad,padT,U){const B=bodyOf(),fx=B.fx||[];
  if(fx.includes("dials")){const cy=padT*.48;[[.75,.36],[1.85,.36]].forEach(([x,r])=>{drawDial(p,pad+x*U,cy,U,{...KNOB_BASE,r,grip:"flute",mat:"plastic",col:shade(st.caseColor,-.42)});el("line",{x1:pad+x*U,y1:cy,x2:pad+x*U+r*U*.5,y2:cy-r*U*.5,stroke:"#f2f2f2","stroke-width":2.2,"stroke-linecap":"round"},p)});
    for(let i=0;i<3;i++)drawButton(p,pad+(2.9+i*.68)*U,cy,.5*U,.3*U,{col:shade(st.caseColor,-.35)});
    el("circle",{cx:pad+(keys.reduce((m,k)=>Math.max(m,k.x+k.w),0)-.45)*U,cy,r:.08*U,fill:"#ff2a2a",stroke:"#ff9a9a","stroke-opacity":.6},p)}
  if(fx.includes("mirror")){const up=keys.find(k=>k.id==="up");if(up&&!keys.some(k=>!k.dev&&k.y<up.y-.01&&k.y+k.h>up.y-1+.01&&k.x+k.w>up.x-1+.01&&k.x<up.x+2-.01)){
    const x=pad+(up.x+.5-1.35)*U,y=padT+(up.y-.5-.31)*U;el("rect",{x,y,width:2.7*U,height:.62*U,rx:5,fill:"url(#mirrorG)",stroke:"#fff","stroke-opacity":.35},p)}}}
function build3D(){
  if(!K3.ok)return;
  if(K3.cmp){
    KANIM.m3=null;K3.asm=K3.parts=K3.built=null;
    return buildModel()
  }
  const first=!K3.group,now=performance.now(),before=K3.built,after=assemblyState();
  const mode=assemblyMode(before,after),previous=K3.asm;
  KANIM.m3=null;
  // Conservar el reloj sólo al refrescar la misma pieza (p. ej. al llegar una fuente).
  const resume=!mode&&previous&&before?.view===after.view;
  const patch=(mode==="switches"||mode==="stabs")&&K3.parts&&before.support===after.support&&!K3.press?.size;
  if(patch){
    finishAssembly();replaceMechanisms(mode);warm.group=null // piezas nuevas en el mismo teclado: también se preparan antes
  }else{
    K3.asm=null;
    if(!first&&!mode&&!resume&&now<KANIM.fade)snap3D(180);
    buildModel()
  }
  K3.built=after;
  if(mode&&K3.ov?._an){K3.ov._an.cancel();K3.ov.remove();K3.ov=null}
  assemble3D(resume?previous.mode:mode,resume?previous.s:undefined);
  if(resume&&K3.asm)K3.asm.frame=previous.frame;
  if(first&&!RM.matches){
    const p1=K3.cam.position.clone(),t1=K3.ctl.target.clone(),off=p1.clone().sub(t1);
    off.applyAxisAngle(new THREE.Vector3(0,1,0),-.4).multiplyScalar(1.22);off.y*=1.08;
    const p0=t1.clone().add(off);K3.cam.position.copy(p0);
    K3.anim={s:performance.now(),p0,p1,t0:t1.clone(),t1,dur:850}
  }
}

function export3D(){
  if(K3.pending){clearTimeout(K3.pending);K3.pending=0;resize3D();K3.cmp?buildCompare():build3D()}
  finishAssembly();
  const pr0=K3.r.getPixelRatio(),cvs=K3.r.domElement,cw0=cvs.clientWidth,ch0=cvs.clientHeight;
  {const mx=Math.min(8192,K3.r.capabilities.maxTextureSize||8192);K3.r.setPixelRatio(Math.max(pr0,Math.min(studioDetail()?3.5:2,Math.sqrt((studioDetail()?24e6:5e6)/(cw0*ch0)),mx/Math.max(cw0,ch0))))} // PNG a mayor resolución (hasta ~24 Mpx, dentro de lo que aguante la GPU)
  K3.r.shadowMap.needsUpdate=true;drawStill();
  setTimeout(()=>{K3.r.setPixelRatio(pr0);K3.dirty=true},0);
  const src=K3.r.domElement,sc=src.width/src.clientWidth||1,n=keyCount(buildLayout(st.size,st.std==="iso").keys);
  const items=K3.cmp?K3.pair.flatMap(({state:s},i)=>[
    [i?"B":"A",i?K3.cmp.nb:K3.cmp.na,CMP_COL[i]],["Switch",s.sw.brand+" "+s.sw.name],["Layout",SIZES[s.size].l+" · "+s.std.toUpperCase()]
  ]):specItems(n).map(([k,v,c])=>[I18N.T(k),I18N.T(v),c]),head=90*sc,W=src.width,colW=(W-100*sc)/3;
  const cv=document.createElement("canvas");const c=cv.getContext("2d");
  c.font=`600 ${16*sc}px ${FONT}`;const wr=items.map(([,v,col])=>wrapLines(c,v,colW-24*sc-(col?18*sc:0),3)),rowH=[];
  wr.forEach((l,i)=>{const r=Math.floor(i/3);rowH[r]=Math.max(rowH[r]||0,(31+l.length*21)*sc)});
  const rowY=rowH.reduce((a,h)=>(a.push(a[a.length-1]+h),a),[0]),foot=40*sc+rowY[rowY.length-1],H=src.height+head+foot;
  cv.width=W;cv.height=H;
  const [,c1,c2]=BGS[st.bg],dark=lum(c1)<.5,fg=dark?"#f2f2f4":"#18181a",mut=dark?"#a3a5ad":"#5d5d63";
  const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,c1);gr.addColorStop(1,c2);c.fillStyle=gr;c.fillRect(0,0,W,H);
  c.fillStyle=fg;c.font=(document.fonts&&document.fonts.check("600 30px 'Bricolage Grotesque'"))?`600 ${32*sc}px 'Bricolage Grotesque',${FONT}`:`700 ${30*sc}px ${FONT}`;c.fillText(K3.cmp?"A / B":st.name||I18N.T("Mi teclado"),50*sc,58*sc);
  c.fillStyle=mut;c.font=`600 ${14*sc}px ${FONT}`;c.textAlign="right";c.fillText("KeebLab",W-50*sc,58*sc);c.textAlign="left";
  c.drawImage(src,0,head);
  items.forEach(([k,v,col],i)=>{const x=50*sc+(i%3)*colW,y=head+src.height+30*sc+rowY[Math.floor(i/3)];
    c.fillStyle=mut;c.font=`600 ${11*sc}px ${FONT}`;c.fillText(k.toUpperCase(),x,y);
    let tx=x;if(col){c.fillStyle=col;c.beginPath();c.arc(x+6*sc,y+15*sc,6*sc,0,Math.PI*2);c.fill();tx+=18*sc}
    c.fillStyle=fg;c.font=`600 ${16*sc}px ${FONT}`;wr[i].forEach((l,j)=>c.fillText(l,tx,y+(21+j*21)*sc))});
  cv.toBlob(b=>{if(!b)return toast("No se pudo generar la imagen");const a=document.createElement("a");a.href=URL.createObjectURL(b);
    a.download=((st.name||"teclado").replace(/[^\w\-áéíóúñ ]+/gi,"").trim().replace(/\s+/g,"-")||"teclado")+"-3d.png";
    document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),2000);toast("PNG 3D exportado");confirmIcon($("#pngB"))},"image/png");
}

/* ============ render principal ============ */
let RS=0,RSskip=true;
function renderSoon(skip){RSskip=RSskip&&!!skip;if(RS)return;RS=requestAnimationFrame(()=>{RS=0;const s2=RSskip;RSskip=true;render.inRaf=true;try{render(s2)}finally{render.inRaf=false}})}
function render(skipInputs,backgroundOnly=false){
  if(st.kana&&st.kana!=="off")loadKana();
  const ev=window.event;
  if(ev&&ev.type==="input"&&!render.inRaf)return renderSoon(skipInputs); // un solo render por fotograma mientras arrastras
  if(RS){cancelAnimationFrame(RS);RS=0;skipInputs=skipInputs&&RSskip;RSskip=true}
  let n;
  if(st.mode==="3d"){const L=buildLayout(st.size,st.std==="iso");setBoard(L.keys,L.W,L.H);n=keyCount(L.keys);render.kbStale=true} // el SVG está oculto: se dibuja al volver a 2D
  else{n=renderKeyboard();render.kbStale=false}
  if(K3.cmp&&(st.mode!=="3d"||(!K3.cmp.ids?.includes("cur")&&K3.cmp.editor!==cmpEditorKey())))cmp3DExit();
  if(K3.cmp){
    if(K3.cmp.ids?.includes("cur")&&K3.cmp.editor!==cmpEditorKey())updateCurrentPair();
    compareSpec()
  }else renderSpec(n);
  ["size","std","lang","kana","legendPos","spaceColor","view","mode","screen","legStyle","capMat","stab"].forEach(id=>setPressed($("#"+id),st[id]));
  {const sel=$("#stabModel"),kit=st.kit&&kitByName(st.kit),incl=kit&&kit.stab.inc===true;
   sel.innerHTML=`<option value="">${incl?"Los que trae el kit":"Genéricos ("+STABS[st.stab].c.toLowerCase()+") ≈ "+fmtE(STAB_EUR[st.stab])}</option>`+STAB_PROD.filter(p=>p.t===st.stab).map(p=>`<option value="${p.id}">${p.n} · ${p.ex?"":"~"}${fmtE(p.eur)}</option>`).join("");
   sel.value=st.stabModel||"";const pm=stabProd();
   $("#stabHint").textContent=`${STABS[st.stab].d} Este layout lleva: ${stabLine()}.${pm?` ${pm.n}: ${pm.note}${pm.lube?" Vienen lubricados.":""}`:""}`;}
  $("#rgbRow").style.display=st.rgb?"":"none";
  $("#platHint").textContent={mx:"Admite switches mecánicos MX de 3/5 pines. Los magnéticos no funcionan aquí.",he:"Solo switches magnéticos (Hall effect): los mecánicos no se detectan en este PCB.",optical:"PCB óptico propietario: solo valen los switches de serie de la marca.",ec:"Capacitivo: solo switches EC."}[st.plat]+(swCompat(st.sw)?"":" ⚠ El switch actual no es compatible.");
  if($("#secSw").open&&renderSwList.plat!==st.plat)renderSwList()
  setPressed($("#gradDir"),st.grad.dir);setPressed($("#gradLeg"),st.grad.leg);
  $("#screenBox").hidden=!hasScreen();
  const is3=st.mode==="3d";
  if(!is3){$("#lightPanel").hidden=true;$("#lightButton").setAttribute("aria-expanded","false")}
  syncBase();syncFinishes();
  $("#macro").hidden=!is3||st.view!=="switches"||!!K3.cmp;
  syncAssemblyOptions();
  const first3=is3&&!K3.seen&&!stagePrep.el,rect2=first3&&$("#kb").firstChild&&$("#kb").getBoundingClientRect();
  $("#kb").style.display=is3?"none":"";$("#three").hidden=!is3;$("#ctl3d").hidden=!is3;$("#acoustic").hidden=!is3; // el sonido solo existe en 3D

  if(first3)stagePrep(rect2);else if(!is3&&!K3.seen)stagePrep.el=stagePrep.el?.remove();
  if(is3){
    if(first3&&!document.hidden)requestAnimationFrame(()=>setTimeout(schedule3D)); // que se pinte antes de ponerse a preparar
    else if(!backgroundOnly||!K3.group)schedule3D()
  }else stop3D();
  $("#caseSw").querySelectorAll(".sw").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.c.toLowerCase()===st.caseColor.toLowerCase())));
  if($("#secCaps").open)syncThemes();
  $("#pCount").textContent=customCount()?`${customCount()} teclas custom en este layout`:"";
  renderProfPrev();
  if(!skipInputs){
    $("#name").value=st.name;$("#material").value=st.material;$("#caseColor").value=st.caseColor;$("#profile").value=st.profile;$("#bg").value=String(st.bg);
    document.querySelectorAll("input[data-c]").forEach(i=>i.value=st.theme[i.dataset.c]);
    cpSync();
    ["accEsc","accEnter","accArrows","rgb","floating","media","sideLight","wrist"].forEach(id=>$("#"+id).checked=!!st[id]);
    $("#rgbMode").value=st.rgbMode;$("#rgbColor").value=st.rgbColor;$("#plat").value=st.plat;
    $("#gradOn").checked=st.grad.on;$("#gradC1").value=st.grad.c1;$("#gradC2").value=st.grad.c2;$("#gradC3on").checked=!!st.grad.c3;$("#gradC3").value=st.grad.c3||"#ffffff";
    $("#patId").value=st.pat.id;$("#patCol").value=st.pat.col;$("#patOp").value=st.pat.op;
    document.querySelectorAll("[data-l]").forEach(e=>{const v=st.look[e.dataset.l];e.value=e.dataset.l==="c2"?(v||bodyC2()):(e.dataset.l==="f"||e.dataset.l==="a")?(v||""):String(v)});
  }
  const hint={es:{iso:"Distribución española estándar (con Ñ, Ç y tecla < >).",ansi:"Español en ANSI: poco común, la Ç va en la tecla de la barra y no hay tecla < >."},
              en:{iso:"Inglés UK (ISO): Enter en L invertida, £ en el 3 y tecla \\ junto al Shift.",ansi:"Inglés US (ANSI): el layout más común en teclados custom."}};
  $("#kanaColRow").style.display=st.kana==="off"?"none":"";$("#kanaCol").value=st.kanaCol||st.theme.alphaLeg;$("#kanaColX").disabled=!st.kanaCol;
  $("#kanaHint").textContent=st.kana==="off"?(KANA_SETS.test(st.themeName||"")?"Este set tiene kits con hiragana (Gaijin: latín + kana · Hiragana: solo kana). Actívalo arriba.":"Hiragana en la posición JIS, como los kits japoneses de GMK. Funciona con cualquier set."):
    st.kana==="sub"?"Letra latina arriba a la izquierda y kana abajo a la derecha (los símbolos AltGr pasan arriba a la derecha).":"Las teclas alfanuméricas llevan solo el kana (monoleyenda); los modificadores no cambian.";
  $("#langHint").textContent=hint[st.lang][st.std]+(st.size==="40"?" En 40% muchos símbolos van por capas.":"")+(hasScreen()&&hasKnob()?" Lleva pantalla y rueda.":hasScreen()?" Lleva pantalla.":hasKnob()?" Lleva rueda de volumen.":"");
  const [,c1,c2]=BGS[st.bg];$("#stage").style.background=`linear-gradient(180deg,${c1},${c2})`;
  if(st.mode==="3d"&&K3.ok)updateDesk();
  renderSwCur();updateSwSel();soundUI();
  if(st.mode==="3d"&&keyAudio.on&&!keyAudio.loading)loadStrikes().then(soundUI);
  clearTimeout(render.h);render.h=setTimeout(()=>{try{history.replaceState(history.state,"","#b="+encodeState(st))}catch(e){}},250);
}
function loadFromHash(){const m=location.hash.match(/#b=([^&]+)/);if(m){const s=decodeState(m[1]);if(s){st=s;return true}}return false}


/* fichas técnicas de los teclados de serie para el comparador. Con 'src': sacadas de fichas oficiales o reseñas (enlazadas);
   con 'kn': datos generales de la marca sin medir aquí. Lo que no está, no se ha podido confirmar y sale como «sin datos». */
const SPECS={"Yunzii AL80":{"w":314.5,"d":137.7,"h":41.1,"g":1440,"conn":"tri","hs":"3/5","fw":"QMK/VIA","soft":"VIA (web) + app de la pantalla (Windows)","poll":1000,"bat":6000,"mount":"gasket","src":["https://root-nation.com/es/pc-es/pc-accessories-es/es-yunzii-al80-review/","https://lumekeebs.com/collections/yunzii-keyboards/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard"]},"Yunzii B75 Pro":{"w":330,"d":140,"h":45,"g":900,"conn":"tri","hs":"3/5","fw":"propio","soft":"app propia (Windows)","bat":4000,"mount":"gasket","src":["https://root-nation.com/en/pc-en/pc-accessories-en/en-yunzii-b75pro-review","https://keeb-finder.com/keyboards/yunzii-b75-pro"]},"Glorious GMMK Pro":{"w":332,"d":134.8,"h":32,"g":1510,"ang":6,"conn":"cable","hs":"3/5","fw":"QMK/VIA","soft":"Glorious CORE (Windows) o QMK","poll":1000,"mount":"gasket","src":["https://gloriousgaming.com/en-de/products/glorious-gmmk-pro-75-barebone-black","https://www.tomshardware.com/reviews/glorious-gmmk-pro-keyboard-barebones-kit"]},"Akko 5075B Plus":{"w":335,"d":146,"h":42,"conn":"tri","hs":"3/5","fw":"propio","soft":"Akko Cloud Driver (Windows)","poll":1000,"bat":3000,"mount":"gasket","angs":"5° / 7,5° / 11°","src":["https://akkogear.de/en/pages/spec-5075b-en"]},"Akko 3068B Plus":{"w":316,"d":107,"h":39,"g":700,"conn":"tri","hs":"3/5","hsn":"5 pines salvo las teclas 1 y 2 (3 pines)","fw":"propio","soft":"Akko Cloud Driver (Windows)","bat":1800,"src":["https://www.pccasegear.com/products/58002/akko-3068b-plus-black-gold-rgb-hot-swap-wireless-cs-jelly-purple","https://ozbargain.com.au/node/739870"]},"Corsair K70 RGB PRO":{"w":444,"d":166,"h":40,"g":1150,"conn":"cable","hs":"no","fw":"propio","soft":"iCUE (Windows/macOS)","poll":8000,"src":["https://web.archive.org/web/20250117174402/https://www.overclockers.co.uk/corsair-k70-rgb-pro-usb-mechanical-gaming-keyboard-cherry-mx-red-uk-ch-910-kb-0bj-cs.html","https://www.techspot.com/news/93360-corsair-updated-k70-rgb-pro-keyboard-features-8000.html"]},"Corsair K65 PLUS":{"conn":"tri","hs":"5","fw":"propio","soft":"iCUE","poll":1000,"bat":4200,"mount":"top mount","src":["https://www.corsair.com/explorer/gamer/keyboards/corsair-k65-plus-wireless-everything-you-need-to-know/","https://www.corsair.com/eu/et/explorer/gamer/keyboards/corsair-k65-plus-wireless-everything-you-need-to-know/"]},"Corsair K65 RGB MINI":{"w":294,"d":105,"h":44,"g":580,"conn":"cable","hs":"no","fw":"propio","soft":"iCUE","poll":8000,"src":["https://www.guru3d.com/review/corsair-k65-rgb-mini-keyboard-review/page-2/","https://www.corsair.com/us/en/p/keyboards/ch-9194010-na/k65-rgb-mini-60-mechanical-gaming-keyboard-cherry-mx-red-black-ch-9194010-na"]},"Razer BlackWidow V4 75%":{"w":321,"d":155.5,"h":24,"g":815,"conn":"cable","hs":"3/5","fw":"propio","soft":"Razer Synapse","poll":8000,"src":["https://www.tomshardware.com/reviews/razer-blackwidow-v4-75","https://razer.com/mena-en/gaming-keyboards/razer-blackwidow-v4-75"]},"Razer Huntsman Mini":{"d":103.3,"h":36.8,"g":523,"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","src":["https://mysupport.razer.com/app/answers/detail/a_id/2723","https://www.highgroundgaming.com/razer-huntsman-mini-60-keyboard-review/"]},"Glorious GMMK 2 65%":{"g":900,"conn":"cable","hs":"si","fw":"propio","soft":"Glorious CORE","kn":1},"Razer BlackWidow V3":{"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","kn":1},"Logitech G PRO X TKL":{"conn":"tri","hs":"no","fw":"propio","soft":"Logitech G HUB","kn":1,"connn":"LIGHTSPEED 2,4 GHz, Bluetooth y cable"},"Logitech G512":{"conn":"cable","hs":"no","fw":"propio","soft":"Logitech G HUB","kn":1},"Mars Gaming MK80":{"w":348,"d":119,"h":35,"conn":"cable"},"Mars Gaming MK80 Blanco":{"w":348,"d":119,"h":35,"conn":"cable"},"Newskill Serike V2 TKL":{"conn":"cable"},"Newskill Serike V2 Ivory":{"conn":"cable"},"Redragon K552 Kumara":{"conn":"cable","hf":30},"Redragon K617 Fizz":{"conn":"cable"},"Redragon K556 Devarajas":{"conn":"cable"},"Keychron Q1 Pro":{"g":1736,"conn":"bt","hs":"3/5","fw":"QMK/VIA","soft":"VIA / Keychron Launcher (web)","bat":4000,"mount":"gasket","kn":1},"Ajazz AK820 Pro":{"conn":"tri","hs":"si","fw":"propio","soft":"driver de Ajazz","kn":1},"Keychron K2":{"conn":"bt","hs":"opc","fw":"none","soft":"sin software (atajos de teclado)","kn":1},"Keychron K8":{"conn":"bt","hs":"opc","fw":"none","soft":"sin software (atajos de teclado)","kn":1},"Keychron K6":{"conn":"bt","hs":"opc","fw":"none","soft":"sin software (atajos de teclado)","kn":1},"Keychron V1 (con rueda)":{"conn":"cable","hs":"3/5","fw":"QMK/VIA","soft":"VIA / Keychron Launcher (web)","kn":1},"Keychron Q2":{"conn":"cable","hs":"3/5","fw":"QMK/VIA","soft":"VIA / Keychron Launcher (web)","mount":"gasket","kn":1},"Ducky One 3 Mini":{"conn":"cable","hs":"si","kn":1},"Ducky One 3 SF":{"conn":"cable","hs":"si","kn":1},"Ducky One 3 TKL":{"conn":"cable","hs":"si","kn":1},"Ducky One 3":{"conn":"cable","hs":"si","kn":1},"HyperX Alloy Origins 60":{"w":296,"d":105,"h":37,"conn":"cable","hs":"no","fw":"propio","soft":"HyperX NGENUITY","kn":1},"HyperX Alloy Origins Core":{"conn":"cable","hs":"no","fw":"propio","soft":"HyperX NGENUITY","kn":1,"angs":"3°, 7° y 11°"},"SteelSeries Apex Pro TKL":{"conn":"cable","hs":"no","fw":"propio","soft":"SteelSeries GG","kn":1},"Wooting 60HE":{"conn":"cable","hs":"he","fw":"propio","soft":"Wootility (web y app)","kn":1,"hf":18},"Wooting 80HE":{"conn":"cable","hs":"he","fw":"propio","soft":"Wootility (web y app)","poll":8000,"kn":1},"ASUS ROG Azoth":{"conn":"tri","hs":"si","fw":"propio","soft":"Armoury Crate","mount":"gasket","kn":1},"Epomaker TH80 Pro":{"w":328,"d":142,"h":40,"conn":"tri","hs":"si","fw":"propio","soft":"driver de Epomaker","kn":1},"Epomaker RT100":{"conn":"tri","hs":"si","fw":"propio","soft":"driver de Epomaker","kn":1},"AULA F75":{"w":322.7,"d":143.2,"h":43.1,"conn":"tri","hs":"si","fw":"propio","soft":"driver de AULA","mount":"gasket","kn":1},"MonsGeek FUN60 Pro":{"hs":"he","fw":"propio","soft":"driver web de MonsGeek","poll":8000,"mount":"tray","kn":1},"MonsGeek FUN60 Ultra":{"conn":"inal","hs":"he","hsn":"la versión TMR admite también switches mecánicos de 5 pines","fw":"propio","soft":"driver web de MonsGeek","poll":8000,"kn":1},"Gamakay TK75 Pro":{"conn":"tri","hs":"3/5","bat":4000,"mount":"gasket"},"Gamakay LK75":{"g":847,"conn":"tri","bat":5000,"mount":"top mount"},"Royal Kludge R75":{"hs":"3/5","fw":"QMK/VIA","soft":"VIA","mount":"gasket"},"AULA F75 Max":{"conn":"tri","hs":"si","fw":"propio","soft":"driver de AULA","hf":20,"kn":1},"Royal Kludge RK61":{"fw":"propio","soft":"software de Royal Kludge","kn":1},"Royal Kludge RK84":{"h":44,"conn":"tri","fw":"propio","soft":"software de Royal Kludge","kn":1},"Logitech G PRO X 60":{"conn":"tri","fw":"propio","soft":"Logitech G HUB","kn":1,"connn":"LIGHTSPEED 2,4 GHz, Bluetooth y cable"},"Corsair K100 RGB":{"conn":"cable","hs":"no","fw":"propio","soft":"iCUE","poll":8000,"kn":1},"Razer Huntsman V3 Pro TKL":{"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","kn":1},"Glorious GMMK 3 Pro 75%":{"hs":"si","fw":"propio","soft":"Glorious CORE","kn":1},"Leopold FC900R":{"conn":"cable","hs":"no","fw":"none","soft":"sin software (DIP switches)","kn":1},"Leopold FC750R":{"conn":"cable","hs":"no","fw":"none","soft":"sin software (DIP switches)","kn":1},"Varmilo VA87M":{"conn":"cable","hs":"no","fw":"none","soft":"sin software","kn":1},"Krom Kasic":{"w":425,"d":135,"g":770,"conn":"cable"},"Tempest K20 Beast":{"w":310,"d":101,"h":36},"Trust GXT 865 Asta":{"w":444,"d":133,"h":41,"conn":"cable"},"Keychron Q1 HE":{"conn":"tri","hs":"he","fw":"QMK/VIA","soft":"Keychron Launcher (web)","kn":1},"MonsGeek M1W V3":{"w":333,"d":146,"h":32.6,"g":1900,"conn":"tri","hs":"3/5","kn":1},"Corsair K70 MAX":{"w":442,"d":166,"h":39.2,"conn":"cable","fw":"propio","soft":"iCUE","poll":8000,"kn":1},"Ajazz AK680 MAX":{"w":324,"d":115,"h":42.5,"conn":"cable","fw":"propio","soft":"driver web de Ajazz","kn":1},"NuPhy Halo75 V2":{"w":320,"d":135,"hf":21.1,"h":32.8,"conn":"tri","hs":"3/5","fw":"QMK/VIA","soft":"VIA (web)","mount":"gasket","kn":1,"src":["https://www.tomshardware.com/peripherals/mechanical-keyboards/nuphy-halo75-v2-review"]},"Razer Huntsman V3 Pro Mini":{"conn":"cable","hs":"no","fw":"propio","soft":"Razer Synapse","kn":1},"Yunzii AL71 (68%)":{"w":310,"d":100,"h":38,"conn":"tri"},"Newskill Gungnyr TKL Pro":{"conn":"cable"},"GravaStar Mercury K1 Pro":{"w":415,"d":178.6,"h":57.6,"g":1180,"conn":"tri","hs":"si","fw":"propio","soft":"software de GravaStar","bat":8000,"kn":1,"dimn":"con las patas"},"GravaStar Mercury K1":{"conn":"tri","hs":"si","fw":"propio","soft":"software de GravaStar","bat":8000,"mount":"gasket","kn":1},"ATK 68 V2":{"conn":"cable","hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"mount":"tray","kn":1},"ATK RS6 Ultra":{"hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"kn":1},"ATK Edge 75 HE":{"conn":"cable","hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"mount":"gasket","src":["https://www.atk.store/en-fr/products/atk-edge-75-he-esports-magnetic-keyboard"]},"8BitDo Retro Mechanical Keyboard":{"conn":"tri","hs":"si","fw":"propio","soft":"8BitDo Ultimate Software","kn":1},"8BitDo Retro 108":{"conn":"tri","hs":"si","fw":"propio","soft":"8BitDo Ultimate Software","kn":1},"Qwertykeys Evo80":{"w":357,"d":136.4,"g":1900,"ang":7,"conn":"tri","hs":"si","fw":"QMK/VIA","soft":"VIA (web)","bat":8000,"mount":"leaf-spring gasket","src":["https://www.igorslab.de/en/qwertykeys-evo-80-premium-tkl-keyboard-mit-wireless-features-zum-top-preis/","https://keeb-finder.com/keyboards/compare/evo80-80-percent-tkl-fully-built-mechanical-keyboard-preorder-vs-keychron-q3-he-qmk-wireless-custom-keyboard"]},"Evoworks Evo75":{"w":323,"d":143,"g":2000,"ang":8,"conn":"tri","hs":"si","bat":8000,"batn":"dos baterías de 4000 mAh","mount":"butterfly leaf-spring","src":["https://keeb-finder.com/keyboards/compare/evo80-80-percent-tkl-fully-built-mechanical-keyboard-preorder-vs-evoworks-evo75-keyboard","https://kbd.news/Evoworks-Evo75-review-2725.html"]},"IQUNIX EZ80":{"ang":6.5,"conn":"cable","hs":"he","fw":"propio","soft":"software EZ de IQUNIX","poll":8000,"mount":"gasket","src":["https://www.notebookcheck.net/Iqunix-launches-EZ80-TKL-Hall-effect-gaming-keyboard-with-8-kHz-polling-0-005-mm-RT-and-an-eye-watering-price.1016622.0.html","https://www.rtings.com/keyboard/tools/compare/iqunix-ez80-ez75-qwertykeys-hex80/101121/109857"]},"IQUNIX ZX75":{"conn":"tri","hs":"si","kn":1},"Yunzii AL66":{"w":322,"d":113,"h":42,"g":1145,"conn":"tri","hs":"si","bat":4600,"mount":"gasket","src":["https://www.parkablogs.com/content/review-yunzii-al66-cnc-aluminium-wireless-mechanical-keyboard","https://web.archive.org/web/20260402010313/https://drop.com/buy/yunzii-al66-knob-cnc-aluminum-wireless-mechanical-keyboard/details"]},"MelGeek Viva63 HE":{"w":330,"d":115,"h":43,"g":890,"conn":"cable","hs":"he","mount":"gasket de silicona","src":["https://digitaltrends.com/computing/melgeek-viva63-he-keyboard-review","https://prosettings.net/reviews/melgeek-viva63/"]},"ATK RS6+":{"conn":"cable","hs":"he","mount":"tray","src":["https://www.atk.store/nl/products/atk-rs6-plus-series-aluminum-magnetic-switch-keyboard"]},"Qwertykeys QK60 HE":{"g":1123,"h":31,"conn":"cable","poll":8000,"mount":"leaf spring gasket","src":["https://www.qwertykeys.com/products/qk60he","https://eloquentclicks.com/products/qwertykeys-qk60-he-magnetic-keyboard"]},"Womier SK75 TMR":{"w":321,"d":140,"h":38,"g":2000,"conn":"tri","hs":"he","poll":8000,"src":["https://womierkeyboard.com/products/womier-sk75-tmr-magnetic-keyboard","https://wccftech.com/review/womier-sk75-tmr-review/"]},"PMO Wave 75 Pro":{"g":1880,"conn":"tri","hs":"si","bat":8000,"mount":"gasket doble (funda y bolitas de silicona)","src":["https://thephrasemaker.com/2026/06/22/pmo-wave-75-review/","https://keeb-finder.com/keyboards/pmokey-wave-75-pro-aluminum-wireless-keyboard"]},"Luminkey Luminkey80 MK II":{"conn":"tri","mount":"gasket","src":["https://mechanicalkeyboards.com/products/createkeebs-luminkey80-mk-ii-tri-mode-keyboard"]},"Yunzii Wood68":{"conn":"tri","hs":"3/5","bat":4000,"mount":"tray","src":["https://www.yunzii.com/blogs/news/yunzii-wood68-wireless-mechanical-keyboard-launch-a-new-chapter-of-the-wood-series","https://keeb-finder.com/keyboards/yunzii-wood68-wireless-mechanical-keyboard"]},"IQUNIX EC75":{"conn":"cable","hs":"he","poll":8000,"src":["https://iqunix.com/products/iqunix-ec75-hall-effect-keyboard","https://www.tweaktown.com/reviews/11641/iqunix-ec75-hall-effect-gaming-keyboard-peak-gaming-performance/index.html"]},"MelGeek Real81":{"g":1100,"conn":"cable","hs":"he","poll":8000,"mount":"gasket","src":["https://www.pcgamer.com/hardware/gaming-keyboards/melgeek-real81-review/","https://www.hlplanet.com/melgeek-real81-review/"]},"Weikav EG75":{"w":316.4,"d":136.3,"h":33.8,"hf":18,"g":1680,"conn":"tri","connn":"Tri-modo según el manual (algunas tiendas lo listan solo con cable)","hs":"he","poll":8000,"mount":"gasket","src":["https://manuals.plus/ae/3256811862926472","https://www.keylabdb.com/en/keyboard/c2bd8c21-6201-4584-8095-3febd007dd41","https://www.ozokeyboards.com/products/weikav-eg75-magnetic-switch-mechanical-keyboard"]},"Yunzii AL68":{"conn":"tri","src":["https://root-nation.com/en/pc-en/pc-accessories-en/en-yunzii-al68-review/","https://nikktech.com/main/articles/peripherals/keyboards/15452-yunzii-al68-wireless-aluminum-mechanical-keyboard-review"]},"Akko MOD68 HE":{"conn":"tri","hs":"he","poll":8000,"bat":10000,"src":["https://akkogear.de/en/products/mod68-he-iso-de","https://akkogear.eu/products/mod68-he-magnetic-keyboard-white-transparent"]},"Akko 5075 V5 TMR":{"hs":"he","src":["https://akkogear.eu/products/5075-v5-tmr-magnetic-keyboard"]},"ATK RS7 V3":{"hs":"he","src":["https://www.atk.store/products/atk-rs7-v3-aluminum-hall-effect-keyboard"]},"ATK RS7 Turbo":{"hs":"he","src":["https://www.atk.store/products/atk-rs7-turbo-semi-aluminum-esports-hall-effect-keyboard"]},"MonsGeek M1 V5 HE":{"hs":"he","mount":"gasket","src":["https://monsgeek.eu/products/monsgeek-m3-v5-he-magnetic-keyboard","https://www.newegg.com/MonsGeek/BrandStore/ID-225602"]},"MonsGeek M3 V5 HE":{"w":366,"d":146,"h":34,"g":1900,"dimn":"peso 1,8–2 kg según la tienda","conn":"tri","hs":"he","poll":8000,"mount":"gasket","src":["https://www.thockking.com/products/monsgeek-m3-v5-he-80-mechanical-keyboard","https://monsgeek.eu/products/monsgeek-m3-v5-he-magnetic-keyboard"]},"Glorious GMMK 3 HE 75%":{"conn":"cable","hs":"he","hsn":"también admite switches MX de 3 y 5 pines","poll":8000,"mount":"gasket modular","src":["https://www.gloriousgaming.com/en-fr/products/gmmk-3-he-prebuilt-keyboard","https://www.tomsguide.com/computing/peripherals/glorious-gmmk-3-he-review"]},"Glorious GMMK 3 Pro HE 75%":{"conn":"inal","connn":"Inalámbrico y cable","hs":"he","hsn":"solo switches magnéticos de Glorious","mount":"gasket modular","src":["https://www.gloriousgaming.com/products/gmmk-3-pro-he-barebones-keyboard","https://www.bestbuy.com/site/6586718.p"]},"Qwertykeys QK100 Mk2":{"conn":"tri","bat":8000,"mount":"gasket","src":["https://www.techpowerup.com/350344/qwertykeys-debuts-qk100-mk2-mechanical-keyboard-with-functional-retro-touches","https://divinikey.com/collections/qwertykey-keyboards/products/qwertykeys-qk100-mk2-keyboard"]},"Qwertykeys Neo75":{"mount":"gasket de Poron (también silicona o top mount)","src":["https://divinikey.com/collections/frontpage/products/qwertykeys-neo75-prebuilt-keyboard","https://www.qwertykeys.com/en-be/products/neo75-custom-mechanical-keyboard"]},"Wobkey Rainy 75 Standard":{"w":317.5,"d":139.7,"h":37.6,"g":1800,"ang":7,"conn":"tri","hs":"si","poll":1000,"bat":3500,"mount":"gasket","src":["https://wiki.wobkey.com/en/Products/Rainy-75/Specs","https://www.tomshardware.com/peripherals/keyboards/wobkey-rainy-75-pro-review"]},"Wobkey Rainy 75 Pro":{"w":317.5,"d":139.7,"h":37.6,"g":2000,"ang":7,"conn":"tri","hs":"si","poll":1000,"bat":7000,"mount":"gasket","src":["https://wiki.wobkey.com/en/Products/Rainy-75/Specs","https://www.tomshardware.com/peripherals/keyboards/wobkey-rainy-75-pro-review"]},"Yunzii B75 Pro Max":{"conn":"tri","hs":"3/5","fw":"QMK/VIA","soft":"VIA (web)","bat":8000,"mount":"gasket","kn":1,"src":["https://www.techpowerup.com/343666/yunzii-launches-b75-pro-max-knob-tft-screen-wireless-mechanical-keyboard","https://www.keengamer.com/articles/reviews/hardware-reviews/yunzii-b75-pro-max-keyboard-review-budget-price-pro-max-energy"]},"Yunzii QL75":{"w":328.1,"d":214.5,"h":64.1,"g":1462,"dimn":"con el soporte de tableta","conn":"tri","hs":"3/5","fw":"QMK/VIA","soft":"VIA (web)","bat":4000,"mount":"top","kn":1,"src":["https://www.tweaktown.com/news/105184/yunziis-new-ql75-mechanical-keyboard-is-designed-to-look-like-retro-typewriter/index.html","https://root-nation.com/en/pc-en/pc-accessories-en/en-yunzii-ql75-retro-typewriter-review/"]},"ATK RS8 Air":{"conn":"cable","hs":"he","fw":"propio","soft":"ATK Hub 3.0","poll":8000,"mount":"gasket","src":["https://www.techpowerup.com/354303/atk-reveals-affordable-rs8-air-he-and-neo-mechanical-aluminium-gaming-keyboards"]},"ATK RS8 Neo":{"conn":"tri","poll":8000,"bat":12000,"mount":"gasket blando","src":["https://www.techpowerup.com/354303/atk-reveals-affordable-rs8-air-he-and-neo-mechanical-aluminium-gaming-keyboards"]},"ATK Hex 80 V2":{"conn":"cable","hs":"he","fw":"propio","soft":"ATK Hub (web)","poll":8000,"mount":"gasket","src":["https://www.techpowerup.com/355229/atk-reveals-hex-80-v2-hall-effect-gaming-keyboard-in-collaboration-with-qwertykeys"]},"ATK RS6 V2":{"hs":"he","poll":8000,"mount":"gasket","src":["https://www.techpowerup.com/354541/atk-launches-rs6-v2-aluminium-65-hall-effect-gaming-keyboard-with-dual-led-positions-and-8-khz-polling","https://www.atk.store/products/atk-rs6-v2-aluminum-hall-effect-gaming-keyboard/"]},"Attack Shark X85":{"conn":"tri","hs":"si","mount":"gasket","kn":1,"src":["https://attackshark.com/products/attack-shark-x85"]},"Attack Shark X68 HE":{"conn":"cable","hs":"he","poll":8000,"src":["https://attackshark.com/products/attack-shark-x68-he-rapid-trigger-keyboard-magnetic-switch"]}};
addBoards();addCommunityBoards();addLuminkeyBoards();addBrandBoards();reviewPrices();prepareShells();
const STOCK_SHELLS={
  "Mars Gaming MK80":"tkl",
  "Mars Gaming MK80 Blanco":"tkl",
  "Newskill Serike V2 TKL":"tklk",
  "Newskill Serike V2 Ivory":"100",
  "Tempest K20 Beast":"65",
  "ATK 68 V2":"65",
  "PMO Wave 75 Pro":"75",
  "Akko 5075 V5 TMR":"75",
  "MonsGeek M1 V5 HE":"75",
  "Yunzii QL75":"75",
  "ATK RS6 V2":"65",
  "Attack Shark X68 HE":"65",
  "Razer Huntsman Mini":"60",
  "Wooting 60HE":"60",
  "Logitech G PRO X 60":"60",
  "Trust GXT 865 Asta":"100",
  "Redragon K552 Kumara":"tkl",
  "Redragon K556 Devarajas":"100",
  "Akko MOD68 HE":"65",
  "Newskill Gungnyr TKL Pro":"tkl",
  "Royal Kludge RK61":"60",
  "Corsair K70 MAX":"100",
  "Logitech G PRO X TKL":"tkl",
  "Glorious GMMK 2 65%":"65",
  "Corsair K70 RGB PRO":"100",
  "Corsair K65 PLUS":"75k",
  "Razer BlackWidow V3":"100",
  "Logitech G512":"100",
  "Redragon K617 Fizz":"60",
  "Ajazz AK820 Pro":"75s",
  "Keychron K2":"75",
  "Keychron K8":"tkl",
  "Keychron K6":"65",
  "Keychron V1 (con rueda)":"75k",
  "Keychron Q2":"65k",
  "Ducky One 3 Mini":"60",
  "Ducky One 3 SF":"65",
  "Ducky One 3 TKL":"tkl",
  "Ducky One 3":"100",
  "HyperX Alloy Origins Core":"tkl",
  "SteelSeries Apex Pro TKL":"tklk",
  "Wooting 80HE":"75",
  "ASUS ROG Azoth":"75s",
  "Epomaker RT100":"98s",
  "MonsGeek FUN60 Pro":"60",
  "MonsGeek FUN60 Ultra":"60",
  "Gamakay TK75 Pro":"75k",
  "AULA F75 Max":"75s",
  "Royal Kludge RK84":"75",
  "Corsair K100 RGB":"100",
  "Razer Huntsman V3 Pro TKL":"tklk",
  "Glorious GMMK 3 Pro 75%":"75k",
  "Leopold FC900R":"100",
  "Leopold FC750R":"tkl",
  "Varmilo VA87M":"tkl",
  "Razer Huntsman V3 Pro Mini":"60",
  "Yunzii AL71 (68%)":"65",
  "GravaStar Mercury K1":"75k",
  "ATK RS6 Ultra":"65",
  "8BitDo Retro Mechanical Keyboard":"tkl",
  "8BitDo Retro 108":"100",
  "IQUNIX EZ80":"tkl",
  "IQUNIX ZX75":"75k",
  "MelGeek Viva63 HE":"65",
  "Qwertykeys QK60 HE":"60",
  "Luminkey Luminkey80 MK II":"tkl",
  "Yunzii Wood68":"65",
  "IQUNIX EC75":"75",
  "MelGeek Real81":"75",
  "Yunzii AL68":"65k",
  "MonsGeek M3 V5 HE":"tkl",
  "Glorious GMMK 3 HE 75%":"75k",
  "Glorious GMMK 3 Pro HE 75%":"75k",
  "Qwertykeys QK100 Mk2":"98s",
  "Qwertykeys Neo75":"75",
  "Yunzii B75 Pro Max":"75s",
  "Glorious GMMK Pro":"75k",
  "Corsair K65 RGB MINI":"60",
  "Razer BlackWidow V4 75%":"75k",
  "HyperX Alloy Origins 60":"60",
  "Epomaker TH80 Pro":"75k",
  "MonsGeek M1W V3":"75k",
  "Ajazz AK680 MAX":"65",
  "NuPhy Halo75 V2":"75",
  "Qwertykeys Evo80":"tkl",
  "Evoworks Evo75":"75",
  "Womier SK75 TMR":"75",
  "Weikav EG75":"75",
  "Akko 5075B Plus":"75k","Akko 3068B Plus":"65",
  "Yunzii AL80":"75s","Yunzii B75 Pro":"75k","Yunzii AL66":"65k",
  "Keychron Q1 Pro":"75k","Keychron Q1 HE":"75k","AULA F75":"75k","Royal Kludge R75":"75k"
};
for(const [model,w,d,h,url] of [
  ["Mars Gaming MK80",348,119,null,"https://marsgaming.eu/es/teclados/teclado-gaming-mecanico-mk80"],
  ["Mars Gaming MK80 Blanco",348,119,null,"https://marsgaming.eu/es/teclados/teclado-gaming-mecanico-mk80"],
  ["Newskill Serike V2 TKL",355,126,null,"https://newskillgaming.com/products/serike-v2-tkl"],
  ["Newskill Serike V2 Ivory",444,138,null,"https://newskillgaming.com/products/serike-v2"],
  ["Tempest K20 Beast",310,101,null,"https://www.pccomponentes.com/tempest-k20-beast-teclado-mecanico-gaming-rgb-tkl-negro"],
  ["ATK 68 V2",312,104,null,"https://www.gdm.or.jp/pressrelease/2025/0410/582640"],
  ["PMO Wave 75 Pro",319,136,null,"https://phimco.net/compare/pmo-wave75-vs-pmo-wave75-pro"],
  ["Akko 5075 V5 TMR",328.8,141.5,null,"https://en.akkogear.com/product/5075-v5-tmr-magnetic-switch-keyboard/"],
  ["MonsGeek M1 V5 HE",333,146,32.6,"https://www.monsgeek.com/keyboard/m1-v5-he-magnetic-switch-keyboard/"],
  ["Yunzii QL75",328.1,214.5,null,"https://www.yunzii.com/es/collections/new-keyboards/products/yunzii-ql75-retro-typewriter-qmk-via-mechanical-keyboard"],
  ["ATK RS6 V2",318,112,null,"https://www.atk.store/en-jp/blogs/news/built-with-aspas-atk-rs6-hall-effect-keyboard-live-now-with-exclusive-gifts"],
  ["Attack Shark X68 HE",325,118,null,"https://attackshark.com/products/attack-shark-x68-he-rapid-trigger-keyboard-magnetic-switch"],
  ["Razer Huntsman Mini",293.3,103.3,null,"https://pc.watch.impress.co.jp/docs/topic/feature/1438162.html"],
  ["Wooting 60HE",302,116,null,"https://wooting.io/wooting-60he"],
  ["Logitech G PRO X 60",290,103,null,"https://support.logi.com/hc/en-ca/articles/21908428998935-Specification-Logitech-G-PRO-X-60-Lightspeed-Gaming-Keyboard-Tactile"],
  ["Trust GXT 865 Asta",444,133,null,"https://dezlwerqy1h00.cloudfront.net/Media/Datasheets/22631-Trust%20Gaming-GXT%20865%20Asta-Datasheet_en.pdf#page=2"],
  ["Redragon K552 Kumara",354,124,null,"https://manual.cr/redragon/kumara-k552-2-sp/especificaciones"],
  ["Redragon K556 Devarajas",435,124,null,"https://www.microcenter.com/product/705353/redragon-redragon-k556v2-rgb-bn-sw"],
  ["Akko MOD68 HE",315.7,105.2,null,"https://maxesport.gg/products/akko-mod68-he-ansi-us-misty-black-and-brown-astroaim"],
  ["Newskill Gungnyr TKL Pro",356,128,null,"https://www.newhomepc.net/gaming/teclados/teclado-gaming-newskill-gungnyr-tkl-pro-optomecanico-gateron-rojo-rgb-espan"],
  ["Royal Kludge RK61",292,102,null,"https://rkgamingstore.com/products/wireless-60-mechanical-gaming-keyboard-hot-swappable-red-switch"],
  ["Corsair K70 MAX",442,166,null,"https://www.corsair.com/ww/cf/explorer/gamer/keyboards/corsair-k70-max-everything-you-need-to-kno/"],
  ["Logitech G PRO X TKL",352,150,null,"https://device.report/m/cbc4063525d6cd9adcbdbbecd5c39641bfc16c35b6acfa08f78ea0fa3eb461e1.pdf#page=2"],
  ["Glorious GMMK 2 65%",313,105,null,"https://www.gloriousgaming.com/en-eu/pages/guide-gmmk2-65"],
  ["Corsair K70 RGB PRO",444,166,null,"https://d.otto.de/files/e0c4d4af-0cfa-5e0c-b405-9bb21d18091b.pdf#page=3"],
  ["Corsair K65 PLUS",320,136,null,"https://www.tomshardware.com/peripherals/gaming-keyboards/corsair-k65-plus-wireless-keyboard-review"],
  ["Razer BlackWidow V3",450.7,154.8,null,"https://dl.razerzone.com/master-guides/RazerSynapse3/BLACKWIDOWV3-00000590-en.pdf#page=6"],
  ["Logitech G512",445,132,null,"https://support.logi.com/hc/hu/articles/360023463013-G512-Carbon-Mechanical-Gaming-Keyboard-Technical-Specifications"],
  ["Redragon K617 Fizz",295.7,105.6,null,"https://itrg.pl/certyfikaty/REDRAGON/K617-RGB%20Manual%20PL.pdf#page=2"],
  ["Ajazz AK820 Pro",327,136,null,"https://ajazzstore.com/products/ajazz-ak820-pro?variant=42723205677109"],
  ["Keychron K2",313,123,null,"https://www.keychron.com/products/keychron-k2-hot-swappable-wireless-mechanical-keyboard"],
  ["Keychron K8",355,123,null,"https://www.keychron.com/products/keychron-k8-tenkeyless-wireless-mechanical-keyboard"],
  ["Keychron K6",313,104,null,"https://www.keychron.com/products/keychron-k6-wireless-mechanical-keyboard?variant=31441093361753"],
  ["Keychron V1 (con rueda)",328.45,148.72,null,"https://kopek.jp/wp-content/uploads/2026/07/V1manual-JP.pdf#page=25"],
  ["Keychron Q2",327.5,121,null,"https://keychronsupport.zendesk.com/hc/en-us/articles/8887393171351-Keychron-Q2-User-Manual"],
  ["Ducky One 3 Mini",310,110,null,"https://assets.mmsrg.com/ada/166325/c1/-/-/ASSET_MMS_189683037#page=25"],
  ["Ducky One 3 SF",335,110,null,"https://img.globaldata.pt/downloads/Ducky%20One3%20SF%20-%20ES.pdf#page=3"],
  ["Ducky One 3 TKL",370,140,null,"https://gadget418.info/wp-content/uploads/one_3_one_3_tkl_manual.pdf#page=23"],
  ["Ducky One 3",450,140,null,"https://ducky.global/products/one-3-matcha"],
  ["HyperX Alloy Origins Core",360,132.5,null,"https://media.kingston.com/support/downloads/Alloy_Origins_Core_user_manual.pdf#page=6"],
  ["SteelSeries Apex Pro TKL",355.44,139.26,null,"https://device.report/m/79a675b601e69ac4090fc2a48a69afc690d2f6dff1683debaf49e98022159456.pdf#page=1"],
  ["Wooting 80HE",346,142,null,"https://wooting.io/wooting-80he?tab=reviews"],
  ["ASUS ROG Azoth",326,136,null,"https://rog.asus.com/keyboards/keyboards/compact/rog-azoth-model/spec/"],
  ["Epomaker RT100",397,147,null,"https://www.manualslib.com/manual/3057498/Epomaker-Rt100.html"],
  ["MonsGeek FUN60 Pro",293,102.5,null,"https://device.report/m/9bd25f3550aafb655922f82c7c97ad5a1697392bb1a0a123bf17963da55ddb97.pdf#page=24"],
  ["MonsGeek FUN60 Ultra",293,102.5,null,"https://file.akkogear.com/2025_Akko_Catalog.pdf#page=16"],
  ["Gamakay TK75 Pro",318,140,null,"https://www.youtube.com/watch?v=zm90bIdtX6g"],
  ["AULA F75 Max",327.69,143.17,null,"https://www.aulastar.com/uploads/soft/20250611/1-250611111S4c8.pdf#page=3"],
  ["Royal Kludge RK84",315,125,null,"https://rkgamingstore.com/collections/rk84/products/rk84-wired-mechanical-keyboard"],
  ["Corsair K100 RGB",470,166,38,"https://www.corsair.com/us/en/p/keyboards/ch-912a01a-na/k100-rgb-optical-mechanical-gaming-keyboard-corsair-opx-switch-black-ch-912a01a-na"],
  ["Razer Huntsman V3 Pro TKL",363,139,null,"https://dl.razerzone.com/master-guides/RazerSynapse3/HUNTSMANV3PROTENKEYLESS-00000679-es.pdf#page=7"],
  ["Glorious GMMK 3 Pro 75%",338,152,null,"https://www.gloriousgaming.com/en-eu/pages/guide-gmmk-3-pro"],
  ["Leopold FC900R",440,140,null,"https://watchmono.com/blog-entry-4841.html"],
  ["Leopold FC750R",360,140,null,"https://www.harum.io/products/leopold-fc750r-tenkeyless-mechanical-keyboard-black-axis"],
  ["Varmilo VA87M",356,134,null,"https://kivxlee.blogspot.com/2016/03/varmilo-va87m.html"],
  ["Razer Huntsman V3 Pro Mini",298,114,null,"https://dl.razerzone.com/master-guides/RazerSynapse3/HUNTSMANV3PROMINI-00000688-en.pdf#page=6"],
  ["Yunzii AL71 (68%)",350,115,null,"https://web.archive.org/web/20261013105326/https://www.yunzii.com/products/yunzii-al71-mechanical-keyboard"],
  ["GravaStar Mercury K1",343,156,null,"https://www.gravastar.com/products/mercury-k1-gradient-white"],
  ["ATK RS6 Ultra",318,112,null,"https://manuals.plus/asin/B0FNW4G3PH.pdf#page=6"],
  ["8BitDo Retro Mechanical Keyboard",376.6,169.6,null,"https://www.8bitdo.com/retro-mechanical-keyboard/"],
  ["8BitDo Retro 108",458.7,169.7,null,"https://www.8bitdo.com/retro-108-mechanical-keyboard/"],
  ["IQUNIX EZ80",369,150,null,"https://iqunix.com/products/iqunix-ez80-he?variant=49968718250290"],
  ["IQUNIX ZX75",346,151,null,"https://wap.zol.com.cn/1424/1423307/param.html"],
  ["MelGeek Viva63 HE",330,115,null,"https://www.melgeek.com/en-eu/products/viva63-he-gaming-keyboard?country=LV&currency=EUR&variant=67738115277054"],
  ["Qwertykeys QK60 HE",297.9,120.9,null,"https://lethal.gg/es/collections/keyboards/products/qk60-he-keyboard"],
  ["Luminkey Luminkey80 MK II",359,136,null,"https://keybay.tech/products/preorder-luminkey80-mk-ii-trimode-keyboard-kit?variant=54512666968339"],
  ["Yunzii Wood68",325.4,116.4,null,"https://www.techpowerup.com/348502/yunzii-launches-wood-68-and-wood-84-wireless-mechanical-keyboards"],
  ["IQUNIX EC75",318.5,136,null,"https://iqunix.com/ja/products/iqunix-ec75-hall-effect-gaming-keyboard"],
  ["MelGeek Real81",330,140,null,"https://www.melgeek.com/es/products/melgeek-real81-gaming-keyboard"],
  ["Yunzii AL68",319,114,null,"https://ae01.alicdn.com/kf/Sf4d4a63d05e7483a9e6976dbcc2f80f7v.pdf#page=2"],
  ["MonsGeek M3 V5 HE",366,146,null,"https://www.thockking.com/collections/all/products/monsgeek-m3-v5-he-80-mechanical-keyboard"],
  ["Glorious GMMK 3 HE 75%",338,152,null,"https://www.gloriousgaming.com/en-eu/pages/guide-gmmk3-he"],
  ["Glorious GMMK 3 Pro HE 75%",338,152,null,"https://www.gloriousgaming.com/pages/guide-gmmk3-pro-he"],
  ["Qwertykeys QK100 Mk2",415.05,130.81,null,"https://monacokeys.de/en/products/qk100-mk2-prebuilt-fullsize-mechanical-aluminium-keyboard"],
  ["Qwertykeys Neo75",317.4,133.8,null,"https://www.qwertykeys.com/collections/70-75-keyboard/products/neo75-custom-mechanical-keyboard"],
  ["Yunzii B75 Pro Max",334.4,143.6,null,"https://m.media-amazon.com/images/I/B1xGhg0MniL.pdf#page=2"],
  ["Glorious GMMK Pro",332,134.8,null,"https://www.gloriousgaming.com/pages/guide-gmmkpro"],
  ["Corsair K65 RGB MINI",294,105,null,"https://boulanger.scene7.com/is/content/Boulanger/0840006639787_f_0#page=3"],
  ["Razer BlackWidow V4 75%",321,155.5,null,"https://dl.razerzone.com/master-guides/RazerSynapse3/BLACKWIDOWV475-00000677-en.pdf#page=7"],
  ["HyperX Alloy Origins 60",296,105.5,null,"https://hyperx.com/collections/ngenuity/products/hyperx-alloy-origins-60-mechanical-gaming-keyboard"],
  ["Epomaker TH80 Pro",328,142,null,"https://www.thephonograph.net/epomaker-th80-pro-review/"],
  ["MonsGeek M1W V3",333,146,null,"https://file.akkogear.com/2025_Akko_Catalog.pdf#page=15"],
  ["Ajazz AK680 MAX",324.19,115.44,null,"https://device.report/m/d8b27a2b324ca702fa1d0bd3eac7a048324d85de9bf964d56fae20983775b919.pdf#page=1"],
  ["NuPhy Halo75 V2",320,135,null,"https://pay.nuphy.com/products/halo75-v2-qmk-via-wireless-custom-mechanical-keyboard"],
  ["Qwertykeys Evo80",357,136.4,null,"https://www.ozokeyboards.com/es/products/evoworks-evo80-80-tkl-mechanical-keyboard-uk-de-iso"],
  ["Evoworks Evo75",323.35,143.42,null,"https://www.qwertykeys.com/en-gb/products/evo75"],
  ["Womier SK75 TMR",321,140,null,"https://womierkeyboard.com/collections/womier-keyboard/products/womier-sk75-tmr-magnetic-keyboard"],
  ["Weikav EG75",316.4,136.3,null,"https://weikav.com/product/weikav-eg75-he/"],
  ["Akko 5075B Plus",335,146,42,"https://akkogear.eu/products/black-silver-5075b-plus-mechanical-keyboard"],
  ["Akko 3068B Plus",316,107,39,"https://akkogear.eu/products/black-gold-3068b-plus-iso-mechanical-keyboard"],
  ["Yunzii AL80",314.45,137.7,41.1,"https://www.yunzii.com/products/yunzii-al80-qmk-via-aluminum-lcd-mechanical-keyboard"],
  ["Yunzii B75 Pro",334.4,143.6,42.15,"https://www.yunzii.com/products/yunzii-b75-pro-mechanical-keyboard"],
  ["Yunzii AL66",322,113,42,"https://web.archive.org/web/20260123170939/https://www.yunzii.com/products/yunzii-al66-mechanical-keyboard"],
  ["Royal Kludge R75",323.088,141.986,41.91,"https://rkgamingstore.com/collections/75-keyboards/products/r75-75-wired-gaming-keyboard"],
  ["AULA F75",322.7,143.2,43.1,"https://epomaker.com/products/epomaker-aula-f75"],
  ["Keychron Q1 Pro",327.5,145,null,"https://www.keychron.com/products/keychron-q1-pro-qmk-via-wireless-custom-mechanical-keyboard"],
  ["Keychron Q1 HE",327.5,145,null,"https://www.keychron.com/products/keychron-q1-he-qmk-wireless-custom-keyboard"]
]){
  const spec=SPECS[model]||={};
  Object.assign(spec,{w,d,src:[...new Set([url,...(spec.src||[])])]});
  if(h)spec.h=h;
  if(model.startsWith("Keychron"))Object.assign(spec,{ang:5.2,hf:22.6,hb:35.8})
}
/* ============ comparador de teclados ============
   Dos teclados cualesquiera (tu build, guardados, de serie o kits): siluetas superpuestas a escala real estilo EloShapes
   (planta, perfil y frontal con medidas), ficha con precio, comodidad y funciones, y los dos juntos en 3D. */
const CMP={a:"cur",b:"",tab:"shape",align:"c"},CMP_COL=["#a27bff","#ff9f43"],U_MM=19.05;
function cloneSt(s){return JSON.parse(JSON.stringify(s))}
function withSt(s,fn){const keep=st;st=s;try{return fn()}finally{st=keep}}
function replaceSt(s){for(const k of Object.keys(st))delete st[k];Object.assign(st,s)}
function cmpBase(){return Object.assign(cloneSt(DEFAULT),{std:st.std,lang:st.lang,kana:st.kana})}
function cmpOptions(){const esc=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;");let h=`<optgroup label="Ahora"><option value="cur">Tu build actual · ${esc(st.name||"Mi teclado")}</option></optgroup>`;
  const sv=store.get("keeblab-builds",[]);if(sv.length)h+=`<optgroup label="Tus builds guardados">${sv.map((b,i)=>`<option value="sv:${i}">${esc(b.name)}</option>`).join("")}</optgroup>`;
  const bys=(arr,f)=>{const m=new Map();arr.forEach((x,i)=>{const b=f(x);if(!m.has(b))m.set(b,[]);m.get(b).push(i)});return m};
  bys(PRESETS,p=>p[0]).forEach((ix,b)=>{h+=`<optgroup label="De serie · ${esc(b)}">${ix.map(i=>`<option value="p:${i}">${esc(PRESETS[i][0]+" "+PRESETS[i][1])}</option>`).join("")}</optgroup>`});
  bys(KITS,k=>k.b).forEach((ix,b)=>{h+=`<optgroup label="Kits · ${esc(b)}">${ix.map(i=>`<option value="k:${i}">${esc(KITS[i].b+" "+KITS[i].m)}${KITS[i].caseOnly&&!/solo carcasa/.test(KITS[i].m)?" (solo carcasa)":""}</option>`).join("")}</optgroup>`});
  return h}
function cmpState(id){if(id==="cur")return cloneSt(st);const [t,n]=String(id).split(":"),i=+n;
  if(t==="sv"){const b=store.get("keeblab-builds",[])[i];return b?sanitize(b.state):null}
  if(t==="p")return presetState(i,0,cmpBase());if(t==="k")return kitState(i,cmpBase());return null}
// geometría de la carcasa tal y como la dibuja el 3D (misma fórmula que build3D), en milímetros
function caseGeom(s){return withSt(s,()=>{const {keys,W,H}=buildLayout(s.size,s.std==="iso"),LK=s.look||DEFAULT.look,fl=s.floating;
  const {pad,padT,padB}=boardMargins(s,W,H),cw=W+2*pad,cd=H+padT+padB;
  const mag=maggerCase(s),section=shellSpec(s),hF=section?section.height:mag?((LK.f||MAGGER.front)-MAGGER.bevel)/U_MM:LK.f?Math.max(.6,Math.min(1.6,LK.f/U_MM)):(fl?.7:.9),ang=LK.a||6,tanA=Math.tan(ang*Math.PI/180);
  const edge=LK.e==="auto"?(["alu","brass","ecoat"].includes(s.material)?"chamfer":"round"):LK.e,bvt=section?section.b:mag?MAGGER.bevel/U_MM:edge==="round"?.1:edge==="sharp"?.025:.07,bvs=section?section.b:mag?bvt:edge==="round"?.09:edge==="sharp"?.025:.07;
  const B=bodyOf(),R=section?section.r:mag?MAGGER.r/U_MM:(edge==="round"||B.top?.5:edge==="sharp"?.14:.32)+bvs,well=fl?.03:.36,P=PROF3[s.profile]||PROF3.cherry,capTop=-well+.33+P.h[5]/U_MM,cap=capTop-bvt; // lo que asoma la keycap sobre la tapa
  return{keys,W,H,capTop:capTop*U_MM,bvt:bvt*U_MM,w:(cw+2*bvs)*U_MM,d:(cd+2*bvs)*U_MM,hf:(hF+bvt)*U_MM,hb:(hF+bvt+cd*tanA)*U_MM,cap:cap*U_MM,ang,r:R*U_MM,fl,
    hole:{x:(bvs+pad-openingGap(s))*U_MM,y:(bvs+padT-openingGap(s))*U_MM,w:(W+2*openingGap(s))*U_MM,h:(H+2*openingGap(s))*U_MM},knob:keys.some(k=>k.id==="knob"),screen:hasScreen()}})}
const parseDims=t=>{const m=String(t||"").match(/(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*[x×]\s*(\d+(?:[.,]\d+)?)\s*(mm|cm)/i);if(!m)return null;const f=m[4].toLowerCase()==="cm"?10:1,v=[1,2,3].map(i=>parseFloat(m[i].replace(",","."))*f).sort((a,b)=>b-a);return{w:v[0],d:v[1],h:v[2]}};
function cmpInfo(id){const s=cmpState(id);if(!s)return null;const [t,ni]=String(id).split(":"),i=+ni;
  let pr=t==="p"?PRESETS[i]:null,kit=t==="k"?KITS[i]:(s.kit?kitByName(s.kit):null);
  if(!pr&&!kit&&(s.caseModel||s.retail))pr=PRESETS.find(p=>`${p[0]} ${p[1]}`===(s.caseModel||s.name))||null;
  if(pr&&pr[2].size!==s.size)pr=null;
  if(kit&&kit.size!==s.size)kit=null; // build cargado desde un teclado de serie
  const stock=pr&&withSt(s,stockBuild),kind=t==="p"?"De serie":t==="k"?(kit&&kit.caseOnly?"Carcasa suelta":"Kit barebone"):(id==="cur"?"Tu build":"Guardado")+(stock&&stockAppearance(s)?" · tal cual viene de serie":kit?" · sobre el kit "+kit.b+" "+kit.m:"");
  const spec=pr?(SPECS[`${pr[0]} ${pr[1]}`]||{}):{},geo=caseGeom(s),n=keyCount(geo.keys);
  const real={};
  if(spec.w)Object.assign(real,{w:spec.w,d:spec.d,h:spec.h});else if(kit){const p=kit.footprint?{w:kit.footprint[0],d:kit.footprint[1]}:parseDims(kit.det);if(p)Object.assign(real,p)}
  real.g=spec.g||(kit&&kit.kg?kit.kg*1000:0);real.hf=spec.hf||(kit&&kit.front)||(s.look&&s.look.f)||0;real.ang=spec.ang||(kit&&kit.ang)||(s.look&&s.look.a)||0;
  const price=withSt(s,()=>{if(stock)return{v:s.retail,txt:pr[2].priceX?"precio en tienda":"precio aproximado"};
    const p=priceInfo(),kc=s.kcPrice||0;return{v:p.total+kc,txt:p.txt+(kc?` + keycaps ~${fmtE(kc)}`:"")}});
  return{id,s,pr,kit,kind,spec,geo,real,n,price,name:s.name||(pr?pr[0]+" "+pr[1]:kit?kit.b+" "+kit.m:"Mi teclado")}}
// lo que de verdad cambia al usarlo: altura delante, inclinación, montaje, fuerza del switch y reposamuñecas
function comfortOf(I){let sc=6;const why=[],add=(v,t)=>{sc+=v;why.push([v,t])};
  const kt=(I.real.hf||I.geo.hf)-I.geo.bvt+I.geo.capTop,hs=(I.real.hf?"":"≈ ")+Math.round(kt); // altura a la que escribes: tapa delante + lo que asoma la keycap de la fila de abajo
  if(I.s.wrist)add(1,"trae reposamuñecas");
  if(kt<=26)add(1.5,`teclas bajas delante (${hs} mm): la muñeca va casi plana`);else if(kt<=31)add(.6,`altura de escritura moderada (${hs} mm)`);else if(kt>=36&&!I.s.wrist)add(-1,`teclas altas delante (${hs} mm): pide reposamuñecas`);else add(0,`altura de escritura normal (${hs} mm)`);
  const ang=I.real.ang;if(!ang);else if(ang>=4&&ang<=7.5)add(.5,`inclinación cómoda (${String(ang).replace(".",I18N.dec)}°)`);else if(ang>9)add(-.5,`inclinación pronunciada (${String(ang).replace(".",I18N.dec)}°)`);
  const mt=String((I.kit&&I.kit.mount)||I.spec.mount||"").toLowerCase();
  if(/gasket|leaf|butterfly|o-ring|block/.test(mt))add(1,`montaje ${mt.split(/[ (]/)[0]}: pulsación más amortiguada`);else if(/tray/.test(mt))add(-.5,"montaje tray: tacto más rígido");
  const f=I.s.sw&&I.s.sw.force;if(f){if(f<=45)add(.5,`switches ligeros (${f} gf)`);else if(f>=60)add(-.5,`switches duros (${f} gf)`)}
  if(I.s.size==="40")add(-.7,"40%: muchas teclas por capas");
  return{v:Math.max(1,Math.min(10,Math.round(sc*10)/10)),why}}
function hsText(I){const h=I.kit?I.kit.hs:I.spec.hs;if(!h)return null;
  return{"3/5":"Sí · 3 y 5 pines","5":"Sí · 5 pines","3":"Sí · 3 pines",si:"Sí (MX; pines sin especificar)",opc:"Según versión (hay versión hot-swap)",no:"No (switches soldados)",he:"Sí · switches magnéticos",opt:"Sí · switches ópticos"}[h]||String(h).replace(/^5-pin$/,"Sí · 5 pines").replace(/^3-pin y 5-pin$/,"Sí · 3 y 5 pines")}
const cmpDrv=I=>DRIVERS[I.kit?`${I.kit.b} ${I.kit.m}`:I.pr?`${I.pr[0]} ${I.pr[1]}`:""]||null;
function fwText(I){const d=cmpDrv(I);return(I.kit?I.kit.fw:I.spec.soft||I.spec.fw)||(d&&d.q!=="?"&&drvName(d))||null}
function connText(I){if(I.kit)return I.kit.conn||null;const c=I.spec.conn;return I.spec.connn||{tri:"Tri-modo: cable, Bluetooth y 2,4 GHz",bt:"Cable y Bluetooth",cable:"Solo cable",inal:"Cable e inalámbrico 2,4 GHz"}[c]||null}
function platText(s){return{mx:"Mecánico MX",he:"Magnético (Hall effect)",optical:"Óptico",ec:"Electrocapacitivo (EC)"}[s.plat||platOfSw(s.sw)]||"Mecánico MX"}
function webCfg(I){const d=cmpDrv(I);if(d&&d.q!=="nd"){const w=d.l.filter(l=>l.t==="web");if(w.some(l=>!l.some))return"Sí";if(w.length)return"Según la versión";if(d.q==="no")return"No hace falta";if(d.q!=="?")return"No (programa para instalar)"}
  const t=((fwText(I)||"")+" "+(I.spec.soft||"")).toLowerCase();if(/via|web|launcher|wootility|tofix/.test(t))return"Sí";if(I.spec.fw==="none"||/sin software/.test(t))return"No hace falta";if(t.trim())return"No (programa para instalar)";return null}
function cmpFeatures(I){const fw=(fwText(I)||"").toLowerCase(),hs=hsText(I)||"",c=(connText(I)||"").toLowerCase();
  return[["QMK/VIA",/via|qmk/.test(fw)],["Hot-swap",/^sí|según/i.test(hs)],["Config. web",webCfg(I)==="Sí"],["Magnético (HE)",(I.s.plat||platOfSw(I.s.sw))==="he"],["Inalámbrico",/bluetooth|2,4|2\.4|tri|inalámb/.test(c)],["RGB",!!I.s.rgb],["Rueda",I.geo.knob||!!I.s.media],["Pantalla",I.geo.screen]]}
/* ---------- siluetas a escala (mm) ---------- */
function cmpShapes(A,B){const L=[A,B],mmW=Math.max(...L.map(I=>I.real.w||I.geo.w)),mmD=Math.max(...L.map(I=>I.real.d||I.geo.d));
  const dimsOf=I=>{const w=I.real.w||I.geo.w,d=I.real.d||I.geo.d,sx=w/I.geo.w,sy=d/I.geo.d;return{w,d,sx,sy,hf:I.real.hf||I.geo.hf,hb:I.geo.hb*(I.real.hf?I.real.hf/I.geo.hf:1),r:Math.min(I.geo.r,w/2,d/2)}};
  const D=L.map(dimsOf),M=24,al=CMP.align,escN=t=>String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;"),nm=L.map(I=>escN(I.name.length>28?I.name.slice(0,27)+"…":I.name));
  const grid=(x0,y0,w,h)=>{let g="";for(let x=0;x<=w;x+=10)g+=`<line x1="${x0+x}" y1="${y0}" x2="${x0+x}" y2="${y0+h}" class="${x%50?"g1":"g5"}"/>`;for(let y=0;y<=h;y+=10)g+=`<line x1="${x0}" y1="${y0+y}" x2="${x0+w}" y2="${y0+y}" class="${y%50?"g1":"g5"}"/>`;return g};
  const rr=(x,y,w,h,r)=>`M${x+r},${y}H${x+w-r}Q${x+w},${y} ${x+w},${y+r}V${y+h-r}Q${x+w},${y+h} ${x+w-r},${y+h}H${x+r}Q${x},${y+h} ${x},${y+h-r}V${y+r}Q${x},${y} ${x+r},${y}Z`;
  const W0=mmW+2*M,H0=mmD+2*M+18,FS=(W0/62).toFixed(1);
  // planta
  let top=`<svg viewBox="${-M} ${-M-18} ${W0} ${H0}" class="cmpsvg" style="font-size:${FS}px" role="img" aria-label="Siluetas vistas desde arriba">${grid(-M,-M-18,W0,H0)}`;
  D.forEach((d,i)=>{const x=al==="c"?(mmW-d.w)/2:0,y=al==="c"?(mmD-d.d)/2:mmD-d.d,I=L[i],h=I.geo.hole;
    top+=`<path d="${rr(x,y,d.w,d.d,d.r)}" fill="${CMP_COL[i]}" fill-opacity=".13" stroke="${CMP_COL[i]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    top+=`<rect x="${x+h.x*d.sx}" y="${y+h.y*d.sy}" width="${h.w*d.sx}" height="${h.h*d.sy}" rx="2" fill="none" stroke="${CMP_COL[i]}" stroke-opacity=".55" stroke-dasharray="4 3" vector-effect="non-scaling-stroke"/>`;
    top+=`<text x="${x+d.w/2}" y="${-M-12+(i?+FS*1.25:0)}" class="dim" fill="${CMP_COL[i]}" text-anchor="middle">${nm[i]} · ${Math.round(d.w)} × ${Math.round(d.d)} mm</text>`});
  top+=`</svg>`;
  // perfil (delante a la izquierda)
  const hMax=Math.max(...D.map((d,i)=>d.hb+L[i].geo.cap+4)),SW=mmD+2*M,SH=hMax+2*M;
  let side=`<svg viewBox="${-M} ${-hMax-M} ${SW} ${SH}" class="cmpsvg" style="font-size:${FS}px;width:${Math.max(48,SW/W0*100).toFixed(1)}%" role="img" aria-label="Perfiles laterales">${grid(-M,-hMax-M,SW,SH)}<line x1="${-M}" y1="0" x2="${SW-M}" y2="0" class="floor"/>`;
  D.forEach((d,i)=>{const x=al==="c"?(mmD-d.d)/2:0,I=L[i],cap=I.geo.cap,ins=Math.min(d.d*.06,9);
    side+=`<path d="M${x},0 L${x+d.d},0 L${x+d.d},${-d.hb} L${x+ins},${-d.hf} Q${x},${-d.hf} ${x},${-d.hf+Math.min(4,d.hf/3)} Z" fill="${CMP_COL[i]}" fill-opacity=".13" stroke="${CMP_COL[i]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    const kF=x+d.d-(I.geo.hole.y+I.geo.hole.h)*d.sy,kB=x+d.d-I.geo.hole.y*d.sy,yAt=xx=>-(d.hf+(d.hb-d.hf)*(xx-x)/d.d); // zona de teclas: el hueco se mide desde atrás
    side+=`<path d="M${kF} ${yAt(kF)-cap} L${kB} ${yAt(kB)-cap}" stroke="${CMP_COL[i]}" stroke-dasharray="5 3" stroke-opacity=".8" vector-effect="non-scaling-stroke"/>`;
    side+=`<text x="${-M+4}" y="${-hMax-M+FS*1.3*(i+1)}" class="dim" fill="${CMP_COL[i]}">${nm[i]}: ${d.hf.toFixed(0)} mm delante · ${d.hb.toFixed(0)} mm detrás</text>`});
  side+=`</svg>`;
  // frontal
  const FH=hMax+2*M;
  let front=`<svg viewBox="${-M} ${-hMax-M} ${W0} ${FH}" class="cmpsvg" style="font-size:${FS}px" role="img" aria-label="Vista frontal">${grid(-M,-hMax-M,W0,FH)}<line x1="${-M}" y1="0" x2="${W0-M}" y2="0" class="floor"/>`;
  D.forEach((d,i)=>{const x=al==="c"?(mmW-d.w)/2:0,cap=L[i].geo.cap,r=Math.min(4,d.hf/3);
    front+=`<rect x="${x}" y="${-d.hb}" width="${d.w}" height="${d.hb}" rx="${r}" fill="${CMP_COL[i]}" fill-opacity=".07" stroke="${CMP_COL[i]}" stroke-opacity=".5" stroke-dasharray="3 3" vector-effect="non-scaling-stroke"/>`;
    front+=`<rect x="${x}" y="${-d.hf}" width="${d.w}" height="${d.hf}" rx="${r}" fill="${CMP_COL[i]}" fill-opacity=".14" stroke="${CMP_COL[i]}" stroke-width="2" vector-effect="non-scaling-stroke"/>`;
    front+=`<line x1="${x+d.w*.06}" y1="${-d.hb-cap}" x2="${x+d.w*.94}" y2="${-d.hb-cap}" stroke="${CMP_COL[i]}" stroke-dasharray="5 3" vector-effect="non-scaling-stroke"/>`});
  front+=`</svg>`;
  const est=L.map((I,i)=>`<span><span style="color:${CMP_COL[i]}">●</span> ${I.real.w?`medidas de la ficha${I.real.h?` (alto total ${Math.round(I.real.h)} mm)`:""}`:"medidas estimadas con el modelo 3D"}</span>`).join(" · ");
  const legend=`<div class="cmplegend" aria-label="Colores">${L.map((I,i)=>`<span><i style="background:${CMP_COL[i]};box-shadow:0 0 0 2px ${CMP_COL[i]}55"></i><b style="color:${CMP_COL[i]}">${i?"B":"A"}</b> ${escN(I.name)}</span>`).join("")}</div>`;
  return`${legend}<div class="cmpal"><span>Alinear:</span><button data-al="c" aria-pressed="${al==="c"}">Centrados</button><button data-al="l" aria-pressed="${al==="l"}">Por la esquina delantera</button></div>
    <h4>Vista superior</h4>${top}<div class="cmprow"><div><h4>Perfil lateral <small>(delante a la izquierda)</small></h4>${side}</div></div><h4>Vista frontal</h4>${front}
    <p class="hint">Cuadrícula de 10 mm (líneas fuertes cada 5 cm). Trazo continuo: carcasa; discontinuo: zona de teclas y altura de las keycaps. ${est}.</p>`}
/* ---------- ficha ---------- */
function cmpTable(A,B){const L=[A,B],esc=t=>String(t==null||t===""?"—":t).replace(/&/g,"&amp;").replace(/</g,"&lt;");
  const C=L.map(comfortOf),rows=[];const row=(k,f,better)=>{const v=L.map(f);let cls=["",""];if(better){const n=L.map((I,i)=>better(I,i));if(n[0]!=null&&n[1]!=null&&n[0]!==n[1])cls=n[0]>n[1]?["good",""]:["","good"]}rows.push(`<tr><th>${k}</th>${v.map((x,i)=>`<td class="${cls[i]}">${x==null||x===""?'<span class="nd">sin datos</span>':x}</td>`).join("")}</tr>`)};
  row("Tipo",I=>esc(I.kind)+(I.kit&&I.kit.caseOnly?' · <span class="nd">PCB y placa aparte</span>':""));
  row("Precio",I=>`<b>≈ ${fmtE(I.price.v)}</b><br><small>${esc(I.price.txt)}</small>`,I=>-I.price.v);
  row("Layout",I=>`${esc(SIZES[I.s.size].l)} · ${I.n} teclas · ${I.s.std.toUpperCase()}`);
  row("Medidas (an × fo × al)",I=>I.real.w?`${Math.round(I.real.w)} × ${Math.round(I.real.d)}${I.real.h?" × "+Math.round(I.real.h):""} mm${I.spec.dimn?` <small>(<span>${esc(I.spec.dimn)}</span>)</small>`:""}`:`≈ ${Math.round(I.geo.w)} × ${Math.round(I.geo.d)} mm <small>(estimadas)</small>`);
  row("Peso",I=>I.real.g?`${(I.real.g/1000).toFixed(2).replace(".",I18N.dec)} kg`:null);
  row("Altura delante · inclinación",I=>`${I.real.hf?String(I.real.hf).replace(".",I18N.dec)+" mm":"≈ "+I.geo.hf.toFixed(0)+" mm"} · ${I.real.ang?String(I.real.ang).replace(".",I18N.dec)+"°":'<span class="nd">inclinación sin datos</span>'}${I.spec.angs?` <small>(patas: ${esc(I.spec.angs)})</small>`:""}`);
  row("Comodidad (estimación)",(I,i)=>`<div class="cbar"><i style="width:${C[i].v*10}%;background:${CMP_COL[i]}"></i></div><b>${String(C[i].v).replace(".",I18N.dec)}/10</b><ul class="why">${C[i].why.map(([v,t])=>`<li class="${v>0?"p":v<0?"m":"z"}"><span aria-hidden="true">${v>0?"+":v<0?"−":"·"}</span> <span>${esc(t)}</span></li>`).join("")}</ul>`,(I,i)=>C[i].v);
  row("Carcasa",I=>`${esc(MATERIALS[I.s.material].n)}${I.s.look&&I.s.look.sh?" · "+esc(BODIES[I.s.look.sh].n.split(":")[0]):""}`);
  row("Montaje",I=>{const m=(I.kit&&I.kit.mount)||I.spec.mount;return m?esc(m):null});
  row("Switches",I=>`${esc(I.s.sw.brand+" "+I.s.sw.name)}<br><small>${esc(swLine(I.s.sw))}</small>`);
  row("Tecnología",I=>esc(platText(I.s)));
  row("Hot-swap",I=>{const t=hsText(I);return t?esc(t)+(I.spec.hsn?` <small>(<span>${esc(I.spec.hsn)}</span>)</small>`:""):null});
  row("Firmware / software",I=>{const t=fwText(I);return t?esc(t):null});
  row("Configurar desde el navegador",I=>{const w=webCfg(I),d=cmpDrv(I),u=d?[...new Set(d.l.filter(l=>l.t==="web").map(l=>l.u))]:[];
    return w?`<span>${esc(w)}</span>`+(u.length?`<br><small data-noi18n>${u.map(x=>`<a href="${x}" target="_blank" rel="noopener noreferrer nofollow">${esc(urlHost(x))}</a>`).join(" · ")}</small>`:""):null});
  row("Conexión",I=>{const t=connText(I);return t?esc(t):null});
  row("Polling",I=>I.spec.poll?`${I.spec.poll.toLocaleString(I18N.loc)} Hz`:null,I=>I.spec.poll||null);
  row("Batería",I=>{const b=I.spec.bat||(I.kit&&I.kit.bat);return b?`${b.toLocaleString(I18N.loc)} mAh${I.spec.batn?` <small>(<span>${esc(I.spec.batn)}</span>)</small>`:""}`:null},I=>I.spec.bat||(I.kit&&I.kit.bat)||null);
  row("RGB",I=>I.kit?esc({"per-key":"Por tecla",none:"No","side light":"Laterales",underglow:"Inferior"}[I.kit.rgb]||I.kit.rgb):I.s.rgb?"Sí":"No");
  row("Funciones",I=>`<div class="feat">${cmpFeatures(I).map(([n,ok])=>`<span class="${ok?"on":"off"}">${ok?"✓":"✕"} ${n}</span>`).join("")}</div>`);
  const src=L.map(I=>{const u=(I.spec.src||[]).concat(I.kit?I.kit.src||[]:[]);return u.length?u.map(x=>`<a href="${x}" target="_blank" rel="noopener">${esc(urlHost(x))}</a>`).join(" · "):I.spec.kn?'<span class="nd">datos generales de la marca</span>':'<span class="nd">—</span>'});
  rows.push(`<tr><th>Fuentes</th>${src.map(x=>`<td><small>${x}</small></td>`).join("")}</tr>`);
  return`<div class="cmptbl"><table><thead><tr><th></th>${L.map((I,i)=>`<th style="color:${CMP_COL[i]}">${esc(I.name)}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></div>
    <p class="hint">La comodidad es una estimación de KeebLab: parte de 6 y suma o resta por altura delantera, inclinación, montaje, fuerza del switch y reposamuñecas. En verde, lo mejor de cada fila cuando se puede comparar. «Sin datos» = no lo hemos podido confirmar.</p>`}
function cmpOpen(){if(!CMP.b){const i=PRESETS.findIndex(p=>p[1]==="Q1 Pro");CMP.b="p:"+(i<0?0:i)}$("#cmp").hidden=false;cmpRender(true);setTimeout(()=>{const f=$("#cmpA");f&&f.focus()},30)}
function cmpClose(){stopListening();$("#cmp").hidden=true}
function cmpRender(reopen=false){
  stopListening();
  let A=cmpInfo(CMP.a),B=cmpInfo(CMP.b);
  if(!A)A=cmpInfo(CMP.a="cur");
  if(!B)B=cmpInfo(CMP.b="cur"); // un guardado borrado o un id viejo no deja el selector en blanco
  if(reopen||!$("#cmpA")){
  const opts=cmpOptions();
  const sel=(id,v,i)=>`<label class="cmpsel"><span class="dot" style="background:${CMP_COL[i]}"></span><b class="ab" style="color:${CMP_COL[i]}">${i?"B":"A"}</b><select id="${id}" aria-label="Teclado ${i?"B":"A"}">${opts}</select></label>`;
  $("#cmpBody").innerHTML=`<div class="cmphead"><h2 id="cmpT">Comparar teclados</h2><p class="cmphow">Elige aquí arriba los dos teclados que quieres comparar:</p><div class="cmpsels">${sel("cmpA",CMP.a,0)}<span class="vs">vs</span>${sel("cmpB",CMP.b,1)}</div>
    <div class="seg cmptabs" role="tablist"><button data-t="shape" aria-pressed="${CMP.tab==="shape"}">Tamaño</button><button data-t="table" aria-pressed="${CMP.tab==="table"}">Ficha y funciones</button><button data-t="audio" data-noi18n>${I18N.lang==="en"?"Sound":"Sonido"}</button><button data-t="3d">Ver los dos en 3D</button></div></div>
    <div id="cmpView"></div>
    <div class="cmpfoot"><button class="btn" data-load="a">Cargar el A en el editor</button><button class="btn" data-load="b">Cargar el B en el editor</button><button class="btn" id="cmpSwap">⇄ Intercambiar</button></div>`;
  }
  const view=$("#cmpView");if(reopen)glideInit.watch($("#cmpBody .cmptabs"));
  if(view.dataset.tab!==CMP.tab)view.scrollTop=0;
  if(view.dataset.tab&&view.dataset.tab!==CMP.tab&&!motionOff())view.animate({opacity:[0,1],transform:["translateY(8px)","none"]},{duration:320,easing:SPRING.firm});
  view.dataset.tab=CMP.tab;
  if(CMP.tab==="audio"){view.replaceChildren();acousticPanel(view,A.s,B.s)}
  else view.innerHTML=CMP.tab==="table"?cmpTable(A,B):cmpShapes(A,B);
  $("#cmpA").value=CMP.a;$("#cmpB").value=CMP.b;
  $("#cmpA").onchange=e=>{CMP.a=e.target.value;cmpRender()};$("#cmpB").onchange=e=>{CMP.b=e.target.value;cmpRender()};
  $("#cmpSwap").onclick=()=>{
    const profiles=Array.from(view.querySelectorAll(".listen select"),el=>el.value).reverse();
    [CMP.a,CMP.b]=[CMP.b,CMP.a];cmpRender();
    view.querySelectorAll(".listen select").forEach((el,i)=>{el.value=profiles[i];el.onchange()})
  };
  $("#cmpBody").querySelectorAll("[data-t]").forEach(b=>{
    if(b.dataset.t!=="3d")b.setAttribute("aria-pressed",String(CMP.tab===b.dataset.t));
    b.onclick=()=>{
      if(b.dataset.t==="3d"){cmp3DStart(A.s,B.s,A.name,B.name);return}
      if(CMP.tab!==b.dataset.t){CMP.tab=b.dataset.t;cmpRender()}
    }
  });
  $("#cmpBody").querySelectorAll("[data-al]").forEach(b=>b.onclick=()=>{CMP.align=b.dataset.al;cmpRender()});
  $("#cmpBody").querySelectorAll("[data-load]").forEach(b=>b.onclick=()=>{const I=b.dataset.load==="a"?A:B;cmp3DExit();if(I.id!=="cur"){const s=cmpState(I.id);if(s){replaceSt(s);K3.refit=true;render();toast(`${I.name} cargado en el editor`)}}cmpClose()})}
/* ---------- los dos en 3D, a la misma escala ---------- */
function cmpEditorKey(){
  const {mode,view,bg,...build}=st;
  return JSON.stringify(build)
}
function cmp3DStart(a,b,na,nb){
  cmpClose();if(PAINT.on)setPaint(false);
  if(K3.auto)$("#autoRot").click();
  K3.cmp={a:cloneSt(a),b:cloneSt(b),na,nb,side:0,ids:[CMP.a,CMP.b],
    editor:cmpEditorKey(),previous:K3.cmp?.previous||K3.view||"iso"};
  K3.pair=null;st.mode="3d";cmpBanner();render()
}
function compareSpec(){
  stopListening();
  const C=K3.cmp,box=$("#spec"),en=I18N.lang==="en";
  box.replaceChildren();
  const head=document.createElement("h3");
  head.textContent=en?"Choose A or B to type":"Elige A o B para escribir";
  const grid=document.createElement("div");grid.className="compareKeys";
  for(const [side,s] of [C.a,C.b].entries()){
    const btn=document.createElement("button"),name=document.createElement("b");
    btn.dataset.side=side;btn.style.setProperty("--side",CMP_COL[side]);
    btn.setAttribute("aria-pressed",String(side===C.side));
    btn.onclick=e=>{cmpSelect(side);if(e.detail)btn.blur()};
    name.textContent=(side?"B · ":"A · ")+(side?C.nb:C.na);
    const sw=s.sw,model=document.createElement("span"),info=document.createElement("small");
    model.textContent=sw.brand+" "+sw.name;
    info.textContent=[I18N.T(TYPES[sw.type]||""),sw.force&&sw.force+" gf",
      sw.travel&&String(sw.travel).replace(".",I18N.dec)+" mm"].filter(Boolean).join(" · ");
    btn.append(name,model,info);grid.append(btn)
  }
  const link=document.createElement("button");link.className="btn";link.textContent=en?"Change keyboards":"Cambiar teclados";
  link.onclick=cmpOpen;box.append(head,grid,link);acousticPanel(box,C.a,C.b)
}
function cmpSelect(side){
  K3.cmp.side=side;soundUI();
  document.querySelectorAll("#cmpBar [data-side],#spec [data-side]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.side===side)))
}
function cmpBanner(){
  const C=K3.cmp,el=$("#cmpBar"),en=I18N.lang==="en";
  $("#macro").hidden=!!C||st.view!=="switches"||st.mode!=="3d";
  $("#camSel option[value=port]").disabled=!!C;
  el.hidden=!C;el.replaceChildren();if(!C)return;
  for(const [i,name] of [C.na,C.nb].entries()){
    const b=document.createElement("button"),label=document.createElement("span");
    const sw=(i?C.b:C.a).sw;
    b.dataset.side=i;b.style.setProperty("--side",CMP_COL[i]);
    b.title=(en?"Play on ":"Escribir en ")+name+" · "+sw.brand+" "+sw.name;
    label.textContent=name;b.append(i?"B":"A",label);b.onclick=e=>{cmpSelect(i);if(e.detail)b.blur()};el.append(b)
  }
  const exit=document.createElement("button");exit.id="cmpExit";exit.className="btn";
  exit.textContent=en?"Exit":"Salir";exit.title=en?"Exit comparison":"Salir de la comparación";
  exit.onclick=cmp3DExit;el.append(exit);cmpSelect(C.side||0)
}
function cmp3DExit(){
  if(!K3.cmp)return;
  stopListening();
  K3.view=K3.cmp.previous||"iso";$("#camSel").value=K3.view;
  K3.pair=K3.cmp=null;K3.press?.clear();cmpBanner();soundUI();K3.refit=true;
  renderSpec(keyCount(buildLayout(st.size,st.std==="iso").keys));schedule3D()
}
function updateCurrentPair(){
  const C=K3.cmp;
  if(C.ids[0]==="cur"){C.a=cloneSt(st);C.na=st.name}
  if(C.ids[1]==="cur"){C.b=cloneSt(st);C.nb=st.name}
  C.editor=cmpEditorKey();cmpBanner()
}
function buildCompare(){
  const C=K3.cmp,keep=st,wh=KB_WH,rows=KB_ROWS,used=new Set(),pair=[];
  try{
    for(const state of [C.a,C.b]){
      st={...state,view:keep.view,bg:keep.bg};build3D();
      const {group,dims,box,keyMap,hitTargets,switchIds,swInst,screenTex}=K3;
      pair.push({state:st,group,dims,box,keyMap,hitTargets,switchIds,swInst,screenTex});
      K3.legUsed.forEach(x=>used.add(x));
      K3.scene.remove(group);K3.group=null
    }
  }finally{st=keep;KB_WH=wh;KB_ROWS=rows}
  K3.screenTex=null;K3.legUsed=used;K3.pair=pair;
  const P=K3.group=new THREE.Group();
  for(const [i,{group,dims:d,box}] of pair.entries()){
    const mark=new THREE.Mesh(new THREE.PlaneGeometry(d.w,.07).rotateX(-Math.PI/2),
      new THREE.MeshBasicMaterial({color:CMP_COL[i],transparent:true,opacity:.75,depthWrite:false}));
    mark.position.set(0,.006,box.max.z+.22);group.add(mark);P.add(group)
  }
  K3.scene.add(P);
  if(!C.ready){
    C.ready=true;K3.view=$("#camSel").value="top";K3.autoFrame=true
  }
  positionPair();
  K3.lastSize="cmp";K3.refit=false
}
function positionPair(){
  const [a,b]=K3.pair,stack=K3.cam.aspect<1.84,gap=.58;
  K3.cmp.stack=stack;
  if(stack){
    a.group.position.set(0,0,-gap-a.box.max.z);b.group.position.set(0,0,gap-b.box.min.z)
  }else{
    a.group.position.set(-gap-a.box.max.x,0,-a.box.max.z);b.group.position.set(gap-b.box.min.x,0,-b.box.max.z)
  }
  const box=K3.box=new THREE.Box3();
  for(const item of K3.pair){
    item.worldBox=item.box.clone().translate(item.group.position);box.union(item.worldBox)
  }
  const c=box.getCenter(new THREE.Vector3()).negate();c.y=0;
  K3.group.position.copy(c);K3.group.updateMatrixWorld(true);
  for(const item of K3.pair)item.worldBox.translate(c);
  box.translate(c);
  K3.dims={w:box.max.x-box.min.x,d:box.max.z-box.min.z,h:box.max.y};
  const sc=K3.sun.shadow.camera,m=Math.hypot(K3.dims.w,K3.dims.d)/2+1.5;
  Object.assign(sc,{left:-m,right:m,top:m,bottom:-m});sc.updateProjectionMatrix();
  if(K3.autoFrame||K3.refit){
    K3.anim=null;K3.cam.position.copy(camPos(K3.view));K3.ctl.target.copy(camTarget());K3.ctl.update()
  }
  K3.r.shadowMap.needsUpdate=true;K3.dirty=true
}

/* ============ asistente: ¿qué quieres hacer hoy? ============ */
const WZ={step:0,mode:null,budget:120,color:null,feel:null};
const WZ_COLORS=[["negro","Negro","#1e1f22"],["blanco","Blanco","#efefef"],["gris","Gris / plata","#9a9da3"],["beige","Beige retro","#e4dcc8"],["rosa","Rosa / pastel","#f2b8c9"],["azul","Azul","#4f86d9"],["verde","Verde","#8fcfa6"],["morado","Morado","#8a6cd6"],["rojo","Rojo","#c8333a"],["igual","Me da igual",null]];
function colDist(a,b){const A=[0,2,4].map(i=>parseInt(hex6(a).slice(i,i+2),16)),B=[0,2,4].map(i=>parseInt(hex6(b).slice(i,i+2),16));
  const rm=(A[0]+B[0])/2,dr=A[0]-B[0],dg=A[1]-B[1],db=A[2]-B[2];return Math.sqrt((2+rm/256)*dr*dr+4*dg*dg+(2+(255-rm)/256)*db*db)/765}
function colScore(hexes){const t=WZ_COLORS.find(c=>c[0]===WZ.color);if(!t||!t[2])return .6;return Math.max(...hexes.filter(Boolean).map(h=>1-Math.min(1,colDist(h,t[2])*1.6)))}
function feelOk(type,prebuilt){if(WZ.feel==="tactil")return type==="T"?1:type==="C"||type==="ST"?.75:0;
  return type==="L"||type==="SL"?1:prebuilt&&(type==="HE"||type==="AO")?.9:0}
function keycapEst(b){return b<=90?[18,"set PBT básico"]:b<=160?[30,"set PBT doble inyección"]:b<=260?[45,"clon GMK de calidad"]:[70,"set premium (tipo GMK/PBTfans)"]}
const budgetFit=r=>r>1.0001?0:Math.max(0,1-Math.abs(.88-r)*1.5); // lo ideal: aprovechar ~85–95 % del presupuesto sin pasarse
function wzTarget(){const t=WZ_COLORS.find(c=>c[0]===WZ.color);return t&&t[2]}
function colFit(pairs){const t=wzTarget();if(!t)return .6;let s2=0,w=0;for(const [h,k] of pairs){if(!h)continue;s2+=k*near(h,t);w+=k}return w?Math.max(s2/w,Math.max(...pairs.filter(p=>p[0]).map(p=>near(p[0],t)))*.85):.6}
function diverse(list,n,key){const out=[],seen=new Map();const pool=list.slice().sort((x,y)=>y.sc-x.sc);
  while(out.length<n&&pool.length){pool.forEach(x=>{x.adj=x.sc;for(const o of out){if(o.grp===x.grp)x.adj-=99;if(o.brand===x.brand)x.adj-=.55;if(o.size===x.size)x.adj-=.2}});
    pool.sort((x,y)=>y.adj-x.adj);const x=pool.shift();if(x.adj<-50)break;out.push(x)}
  return out}
function wzPrebuiltCandidates(){const out=[];
  PRESETS.forEach(([b,m,c0],i)=>{
    (c0.vars?.length?c0.vars:[null]).forEach((v,vi)=>{
      const c=Object.assign({},c0,v||{}),fo=feelOk(c.sw.type||"L",true);
      if(!c.price||c.price>WZ.budget||!fo)return;
      const th=c.theme,
      cf=colFit([[c.caseColor,.5],[th.alpha,.3],[th.mod,.2]]),bf=budgetFit(c.price/WZ.budget),pop=POPULAR_SW.has(swKey(c.sw)),metal=["alu","ecoat","brass"].includes(c.material);
      const sc=3.2*cf+1.6*bf+2*fo+(c.priceX?.25:0)+(c.sw.v?.15:0)+(metal&&WZ.budget>=110?.3:0)+(pop?.2:0);
      const why=[];if(wzTarget()&&cf>.72)why.push("muy cerca del color que pediste");else if(wzTarget()&&cf>.5)why.push("tonos parecidos a los que pediste");
      if(bf>.8)why.push(`aprovecha el ${Math.round(c.price/WZ.budget*100)} % del presupuesto`);else if(c.price<WZ.budget*.6)why.push(`te sobran ~${fmtE(WZ.budget-c.price)}`);
      if(fo===1)why.push(WZ.feel==="tactil"?"switch táctil de verdad":"switch lineal");if(metal)why.push("carcasa metálica");if(c.priceX)why.push("precio comprobado");if(pop)why.push("switch de los más vendidos");
      out.push({kind:"pre",i,vi:v?vi:undefined,sc,grp:"p"+i,brand:b,size:c.size,total:c.price,name:`${b} ${m}${v?` (${v.n})`:""}`,why,
        lines:[`Teclado de serie ${c.priceX?"":"aprox. "}${fmtE(c.price)}`,`${SIZES[c.size].l} · ${MATERIALS[c.material].n} · ${c.themeName}`,`Switches: ${c.sw.brand} ${c.sw.name} (${TYPES[c.sw.type]||"lineal"})`]})})});
  return out}
function wzPrebuilt(){return diverse(wzPrebuiltCandidates(),3)}
function wzBestTheme(caseHex){const all=THEMES.concat(GMK),t=wzTarget();
  let best=all[0],bs=-1;for(const th of all){const s2=t?1-colDist(th[1].alpha,t)*.7-colDist(th[1].mod,t)*.3:harmony(th[1],caseHex)+(th[0]==="Carbón"?.05:0);if(s2>bs){bs=s2;best=th}}return best}
// keycaps con precio: packs de AliExpress con precio real; los GMK de la lista se cuentan como clon de calidad; los temas básicos según presupuesto
function wzPacks(){const L=[];ALI.forEach(p=>{const e=p[2]||{};if(e.price&&!/elige tú/i.test(p[0]))L.push({p,cost:e.price,n:`${p[0]} (AliExpress)`,q:.55})});
  GMK.forEach(p=>{const gp=gmkInfo(p[0]);if(gp&&!gp.c)return;L.push({p,cost:gp?gp.c:35,n:`clon de ${gp&&gp.m?gp.m:"GMK"} ${gmkKey(p[0])} (el original ronda ${gp&&gp.r?fmtE(gp.r):"—"})`,q:.7})});THEMES.forEach(p=>{L.push({p,cost:18,n:`set PBT básico «${p[0]}»`,q:.2});L.push({p,cost:30,n:`set PBT doble inyección «${p[0]}»`,q:.45})});return L}
function wzOwn(){const res=[],t=wzTarget(),PK=wzPacks(),B=WZ.budget,prem=B>=220;
  const sws=BASE_SW.map((s2,i)=>[s2,i]).filter(([s2])=>s2.eur&&!["HE","AO","EC"].includes(s2.type)&&!isOptical(s2)&&!/de serie/i.test(s2.name)&&feelOk(s2.type,false)>0)
    .map(([s2,i])=>{const pop=POPULAR_SW.has(swKey(s2));return{s2,i,pop,q:feelOk(s2.type,false)+(s2.v?.3:0)+(pop?.55:0)+(prem?Math.min(.35,s2.eur*.6):s2.eur<=.4?.15:0)}})
    .sort((x,y)=>y.q-x.q).slice(0,28);
  KITS.forEach((k,ki)=>{if(!k.v||k.price==null||/magn/i.test(k.hs||""))return;
    const model=kitState(ki,st),n=withSt(model,()=>keyCount(buildLayout(model.size,model.std==="iso").keys));
    const stabT=model.stab,stab=k.stab.inc===false||k.stab.inc==null?STAB_EUR[stabT]:0;
    const kq=(/gasket|leaf|o-ring|block/i.test(k.mount||"")?.3:0)+(["alu","brass"].includes(k.mat)?.3:0)+(k.knob?.05:0);
    let best=null;
    k.col.forEach(([cn,hx],ci)=>{const ck=t?near(hx,t):(isNeutral(hx)?.7:.55);
      const packs=PK.map(x=>({...x,ps:(t?.55*near(x.p[1].alpha,t)+.3*near(x.p[1].mod,t)+.15*near(x.p[1].accent,t):.5)*1.1+.9*harmony(x.p[1],hx)+x.q})).sort((x,y)=>y.ps-x.ps);
      for(const w of sws){const base=k.price+n*w.s2.eur+stab;if(base+11>B)continue;
        const pk=packs.find(x=>base+x.cost<=B);if(!pk)continue;const tot=base+pk.cost;
        const sc=2.6*ck+1.3*pk.ps+1.1*w.q+1.5*budgetFit(tot/B)+kq;
        if(!best||sc>best.sc){const why=[];if(t&&ck>.7)why.push(`carcasa ${cn.toLowerCase()} muy cerca del color pedido`);if(harmony(pk.p[1],hx)>.75)why.push("keycaps que pegan con la carcasa");
          if(w.pop)why.push("switch de los más vendidos");if(w.s2.v)why.push("specs del switch comprobadas");if(kq>=.3)why.push(/gasket/i.test(k.mount||"")?"montaje gasket":"buena construcción");
          if(budgetFit(tot/B)>.8)why.push(`aprovecha el ${Math.round(tot/B*100)} % del presupuesto`);
          best={kind:"own",ki,ci,si:w.i,stab:stabT,pack:pk.p,packCost:pk.cost,sc,grp:"k"+ki,brand:k.b,size:k.size,total:tot,name:`${k.b} ${k.m} (${cn})`,why,
          lines:[k.caseOnly?`Carcasa + PCB y placa aparte ${k.px?"":"≈ "}${fmtE(k.price)} · ${k.lay}`:`Kit barebone ${k.px?"":"≈ "}${fmtE(k.price)} · ${k.lay}, ${k.mount||"—"}`,`${n} × ${w.s2.brand} ${w.s2.name} (${TYPES[w.s2.type]}) a ${fmtE(w.s2.eur)} = ${fmtE(n*w.s2.eur)}`,
            stab?`Stabs ${STABS[stabT].c.toLowerCase()} ≈ ${fmtE(stab)}`:"Stabs incluidos en el kit",`Keycaps: ${pk.n} ≈ ${fmtE(pk.cost)}`]}}}});
    if(best)res.push(best)});
  return diverse(res,3)}
function wzApply(r){
  if(r.kind==="pre"){applyPreset(r.i,r.vi)}
  else{const k=KITS[r.ki];KITCOL[k.m]=r.ci;applyKit(r.ki);const s2=BASE_SW[r.si];st.sw=Object.assign({},s2);st.plat="mx";
    st.stab=r.stab;
    const th=r.pack||wzBestTheme(k.col[r.ci][1]);if(!(th[2]&&th[2].profile))st.profile="cherry";
    applyPack(th);
    if(r.packCost){st.kcPrice=r.packCost;if(packKind(th[0])!=="ali")st.capMat="PBT"}
    st.name=`Mi ${k.b} ${k.m}`}
  st.mode="3d";render();wzClose();toast("Teclado preparado: ahora puedes cambiar lo que quieras")}
function wzOpen(){WZ.step=0;WZ.mode=null;$("#wz").hidden=false;wzRender();setTimeout(()=>{const f=$("#wz").querySelector("button.card,button.opt");f&&f.focus()},30)}
function wzClose(){$("#wz").hidden=true;store.set("keeblab-wz-seen",1)}
function wzRender(){const B=$("#wzBody");
  const dots=n=>`<div class="dots">${[1,2,3].map(i=>`<i class="${i<=n?"on":""}"></i>`).join("")}</div>`;
  const foot=(next)=>`<div class="foot"><button class="btn" data-wz="back">← Atrás</button>${next?`<button class="btn primary" data-wz="next">${next}</button>`:""}</div>`;
  if(WZ.step===0){
    const en=I18N.lang==="en";
    const card=(id,img,title,copy,cta)=>`<button class="card" data-mode="${id}">
      <div class="wzImage"><img width="560" height="271" src="${img}" alt=""></div>
      <div class="cb"><b>${title}</b><p>${copy}</p><span class="go">${cta} <span aria-hidden="true">→</span></span></div></button>`;
    B.innerHTML=`<h3 id="wzT">${en?"Choose your keyboard":"Elige tu teclado"}</h3>
      <p class="sub">${en?"Tell us your budget, favourite colour and switch feel.":"Dinos tu presupuesto, tu color favorito y el tacto que buscas."}</p>
      <div class="cards">
        ${card("pre",B.dataset.pre,en?"Ready to use":"Teclado de serie",en?"Find a complete keyboard you can use straight out of the box.":"Busca un modelo de marca que puedas usar nada más sacarlo de la caja.",en?"Find a keyboard":"Buscar teclado")}
        ${card("own",B.dataset.parts,en?"Build your own":"Por piezas",en?"Start with a kit and choose compatible switches, stabilizers and keycaps.":"Parte de un kit y combina switches, estabilizadores y teclas compatibles.",en?"Choose parts":"Elegir piezas")}
      </div>
      <div class="wzLinks">
        <button class="btn" data-wz="editor">${en?"Open configurator":"Ir al configurador"}</button>
        <button class="btn" data-wz="test">${ico("keyboard")}${en?"Test my keyboard":"Probar mi teclado"}</button>
      </div>`
  }
  else if(WZ.step===1){const max=WZ.mode==="pre"?300:450,min=WZ.mode==="pre"?25:60;WZ.budget=Math.max(min,Math.min(max,WZ.budget));
    B.innerHTML=`${dots(1)}<h3 id="wzT">¿Qué presupuesto tienes?</h3><p class="sub">Máximo en euros${WZ.mode==="own"?", contando también keycaps aproximadas":""}.</p>
    <div class="bud"><input type="range" id="wzR" min="${min}" max="${max}" step="5" value="${WZ.budget}" aria-label="Presupuesto"><output id="wzO">${fmtE(WZ.budget)}</output></div>
    <div class="opts">${(WZ.mode==="pre"?[[50,"Para empezar"],[100,"Calidad-precio"],[150,"Gama media"],[200,"Gama alta"]]:[[90,"Para empezar"],[150,"Calidad-precio"],[220,"Gama media-alta"],[320,"Sin escatimar"]]).map(([v,l])=>`<button class="opt" data-bud="${v}" aria-pressed="${WZ.budget===v}"><b>Hasta ${v} €</b><small>${l}</small></button>`).join("")}</div>${foot("Siguiente →")}`}
  else if(WZ.step===2){B.innerHTML=`${dots(2)}<h3 id="wzT">¿Colores?</h3><p class="sub">El tono principal que te gustaría ver en la carcasa y las teclas.</p>
    <div class="opts">${WZ_COLORS.map(([id,n,h])=>`<button class="opt" data-col="${id}" aria-pressed="${WZ.color===id}"><b>${h?`<span class="sw" style="background:${h}"></span>`:ico("dices")}${n}</b></button>`).join("")}</div>${foot()}`}
  else if(WZ.step===3){B.innerHTML=`${dots(3)}<h3 id="wzT">¿Sonido táctil o lineal?</h3><p class="sub">Cómo quieres que se sienta y suene cada pulsación.</p>
    <div class="opts" style="grid-template-columns:1fr 1fr"><button class="opt" data-feel="tactil" aria-pressed="${WZ.feel==="tactil"}"><b>Táctil</b><small>Notas un pequeño "bump" al pulsar. Suena más marcado, ideal para escribir.</small></button>
    <button class="opt" data-feel="lineal" aria-pressed="${WZ.feel==="lineal"}"><b>Lineal</b><small>Recorrido suave de arriba abajo, sin bump. Sonido más redondo, típico para jugar.</small></button></div>${foot()}`}
  else{const r=WZ.mode==="pre"?wzPrebuilt():wzOwn();
    const minTxt=()=>{if(WZ.mode==="pre"){const m=Math.min(...PRESETS.filter(p=>p[2].price&&feelOk(p[2].sw.type||"L",true)).map(p=>p[2].price));return`El teclado de serie más barato con ese tacto ronda ${fmtE(m)}.`}
      return"Prueba a subir el presupuesto: un kit económico + switches + keycaps empieza en unos 90–100 €."};
    B.innerHTML=`<h3 id="wzT">${r.length?"Tu teclado":"No llega con ese presupuesto"}</h3><p class="sub">${r.length?`Hasta ${fmtE(WZ.budget)} · ${WZ_COLORS.find(c=>c[0]===WZ.color)[1].toLowerCase()} · ${WZ.feel==="tactil"?"táctil":"lineal"}. Precios aproximados de tiendas de España/UE (nov. 2026).`:minTxt()}</p>
    <div class="res">${r.map((x,j)=>`<div class="ri${j?"":" best"}"><div class="top"><b>${j?"":ico("star","star")}${x.name}</b><span>≈ ${fmtE(x.total)}</span></div><ul>${x.lines.map(l=>`<li>${l}</li>`).join("")}</ul>${x.why&&x.why.length?`<p class="why">${x.why.slice(0,4).map(w=>`<span>${w}</span>`).join("")}</p>`:""}<button class="btn${j?"":" primary"}" data-pick="${j}">${j?"Usar esta opción":"Preparar este teclado"}</button></div>`).join("")}</div>
    <div class="foot"><button class="btn" data-wz="back">← Cambiar respuestas</button><button class="btn" data-wz="restart">Empezar de nuevo</button></div>`;
    WZ.res=r}
  const rg=$("#wzR");if(rg)rg.addEventListener("input",()=>{WZ.budget=+rg.value;$("#wzO").textContent=fmtE(WZ.budget);B.querySelectorAll("[data-bud]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.bud===WZ.budget)))});
}
function wzInit(){
  $("#wzB").addEventListener("click",wzOpen);$("#wzX").addEventListener("click",wzClose);
  $("#wz").addEventListener("click",e=>{if(e.target.id==="wz")wzClose();const t=e.target.closest("button");if(!t)return;
    if(t.dataset.mode){WZ.mode=t.dataset.mode;WZ.budget=WZ.mode==="pre"?100:150;WZ.step=1}
    else if(t.dataset.bud){WZ.budget=+t.dataset.bud;WZ.step=2}
    else if(t.dataset.col){WZ.color=t.dataset.col;WZ.step=3}
    else if(t.dataset.feel){WZ.feel=t.dataset.feel;WZ.step=4}
    else if(t.dataset.pick){wzApply(WZ.res[+t.dataset.pick]);return}
    else if(t.dataset.wz==="next")WZ.step++;
    else if(t.dataset.wz==="back")WZ.step=Math.max(0,WZ.step-1);
    else if(t.dataset.wz==="restart"){WZ.step=0}
    else if(t.dataset.wz==="editor"){wzClose();$("#mode [aria-pressed=true]").focus();return}
    else if(t.dataset.wz==="test"){wzClose();tsOpen();return}
    else return;
    wzRender()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#wz").hidden)wzClose()});
}

/* ============ probador de teclado ============ */
const TS_CODE={esc:"Escape",prtsc:"PrintScreen",scrlk:"ScrollLock",pause:"Pause",grave:"Backquote",minus:"Minus",equal:"Equal",bksp:"Backspace",tab:"Tab",
  lbracket:"BracketLeft",rbracket:"BracketRight",backslash:"Backslash",nonus_hash:"Backslash",nonus_bslash:"IntlBackslash",caps:"CapsLock",semicolon:"Semicolon",quote:"Quote",enter:"Enter",
  lshift:"ShiftLeft",rshift:"ShiftRight",comma:"Comma",period:"Period",slash:"Slash",lctrl:"ControlLeft",lwin:"MetaLeft",lalt:"AltLeft",space:"Space",ralt:"AltRight",rwin:"MetaRight",
  menu:"ContextMenu",rctrl:"ControlRight",ins:"Insert",home:"Home",pgup:"PageUp",del:"Delete",end:"End",pgdn:"PageDown",up:"ArrowUp",down:"ArrowDown",left:"ArrowLeft",right:"ArrowRight",
  numlk:"NumLock",kpslash:"NumpadDivide",kpstar:"NumpadMultiply",kpminus:"NumpadSubtract",kpplus:"NumpadAdd",kpenter:"NumpadEnter",kpdot:"NumpadDecimal"};
for(let i=0;i<10;i++){TS_CODE[String(i)]="Digit"+i;TS_CODE["kp"+i]="Numpad"+i}
for(let i=1;i<=12;i++)TS_CODE["f"+i]="F"+i;
for(const c of "abcdefghijklmnopqrstuvwxyz")TS_CODE[c]="Key"+c.toUpperCase();
const TS_KNOB=new Set(["AudioVolumeUp","AudioVolumeDown","AudioVolumeMute"]);
const TS={on:false,size:"65",iso:true,lang:"es",keys:[],byCode:new Map(),S:{},held:new Map(),max:0,log:[],extra:new Set(),CH:40};
function tsLabel(k){if(k.id==="knob")return["Rueda"];if(k.id==="screen")return["Pantalla"];if(k.id==="btn")return["Botón"];if(k.id==="touch")return["Franja táctil"];if(k.id==="stick")return["Palanca"];if(k.dev)return[""];if(isSpace(k.id))return["Espacio"];
  const L=legendFor(k.id,TS.lang,TS.iso);if(!L)return[k.id.startsWith("extra")?"·":k.id];if(L.t==="sym")return L.s?[L.s,L.b]:[L.b];return[L.t==="mod"||L.t==="arrow"?L.m:L.b]}
function tsName(k){const l=tsLabel(k);return l.length>1?l.join(" "):l[0]}
function tsBuild(){
  const {keys,W,H}=buildLayout(TS.size,TS.iso);TS.keys=keys;TS.byCode=new Map();TS.S={};TS.held.clear();TS.max=0;TS.log=[];TS.extra.clear();
  keys.forEach(k=>{TS.S[k.id]={n:0,ch:0,last:0,up:0,nd:k.id==="fn"||(k.dev&&k.id!=="knob")||k.id.startsWith("extra")};const c=TS_CODE[k.id];if(c){if(!TS.byCode.has(c))TS.byCode.set(c,[]);TS.byCode.get(c).push(k.id)}});
  const U=54,P=10,svg=$("#tsKb");svg.setAttribute("viewBox",`0 0 ${W*U+2*P} ${H*U+2*P}`);svg.textContent="";
  const NS="http://www.w3.org/2000/svg",mk=(t,a,p)=>{const e=document.createElementNS(NS,t);for(const q in a)e.setAttribute(q,a[q]);p.appendChild(e);return e};
  const df=mk("defs",{},svg),pt=mk("pattern",{id:"tsHatch",width:6,height:6,patternUnits:"userSpaceOnUse",patternTransform:"rotate(45)"},df);mk("rect",{width:6,height:6,fill:"#1d1a28"},pt);mk("rect",{width:3,height:6,fill:"#29253a"},pt);
  keys.forEach(k=>{if(k.dev&&!["knob","screen","btn","touch"].includes(k.id))return; // tapas, luces y matrices no son teclas
    const g=mk("g",{class:"tk","data-id":k.id},svg),x=P+k.x*U,y=P+k.y*U,gp=2.5;
    const body=k.iso?mk("path",{class:"c",d:`M${x+gp} ${y+gp}H${x+1.5*U-gp}V${y+2*U-gp}H${x+.25*U+gp}V${y+U-gp}H${x+gp}Z`,fill:"#1d1a28",stroke:"#3a3550","stroke-width":1.4,"stroke-linejoin":"round"},g)
      :mk("rect",{class:"c",x:x+gp,y:y+gp,width:k.w*U-2*gp,height:k.h*U-2*gp,rx:k.id==="knob"?(k.w*U-2*gp)/2:7,fill:"#1d1a28",stroke:"#3a3550","stroke-width":1.4},g);
    if(k.iso)body.setAttribute("class","c"); // misma regla de color que los rect
    const lab=tsLabel(k),iw=(k.iso?1.25:k.w)*U-14;let fs=lab[0].length>3?10.5:13;const est=Math.max(...lab.map(s=>s.length))*fs*.6;if(est>iw)fs=Math.max(7.5,fs*iw/est);
    lab.forEach((s,i)=>{const t=mk("text",{x:x+(k.iso?.25*U+1.25*U/2:k.w*U/2),y:y+(k.h*U)/2+(k.iso?-U/2:0)+fs*.36+(i-(lab.length-1)/2)*(fs+2),"text-anchor":"middle","font-size":fs,"font-weight":600,fill:"#cfc9e6","font-family":FONT},g);t.textContent=s});
    const b=mk("text",{class:"cnt",x:x+(k.iso?1.5:k.w)*U-7,y:y+13,"text-anchor":"end","font-size":9.5,fill:"#8f88aa","font-family":FONT},g);b.textContent="";
    k._g=g;k._b=b;if(TS.S[k.id].nd)g.classList.add("nd");
    g.querySelector(".c").setAttribute("class","c");});
  tsStats();tsLog();
}
function tsPaint(id){const k=TS.keys.find(q=>q.id===id);if(!k||!k._g)return;const s=TS.S[id],g=k._g;
  g.classList.toggle("ok",s.n>0);g.classList.toggle("down",[...TS.held.values()].some(v=>v.includes(id)));g.classList.toggle("chat",s.ch>0);
  k._b.textContent=s.n>1?"×"+s.n:"";k._b.setAttribute("fill",s.ch?"#ffb020":"#8f88aa")}
function tsStats(){
  const det=TS.keys.filter(k=>!TS.S[k.id].nd),ok=det.filter(k=>TS.S[k.id].n>0).length,ch=det.filter(k=>TS.S[k.id].ch>0),pct=det.length?Math.round(ok/det.length*100):0;
  const bar0=$("#tsStats .bar i")?.style.width,ok0=$("#tsStats b")?._roll;
  $("#tsStats").innerHTML=`<div class="st ${ok===det.length&&ok?"ok":""}"><b>${ok} / ${det.length}</b><span>Teclas que funcionan</span><div class="bar"><i style="width:${pct}%"></i></div></div>
    <div class="st"><b>${det.length-ok}</b><span>Sin probar</span></div>
    <div class="st"><b>${TS.held.size}</b><span>Pulsadas ahora</span></div>
    <div class="st"><b>${TS.max}</b><span>Máx. a la vez (rollover)</span></div>
    <div class="st ${ch.length?"warn":""}"><b>${ch.length}</b><span>Con doble pulsación</span></div>`;
  {const bar=$("#tsStats .bar i"),b=$("#tsStats b");b._roll=ok0;rollText(b,`${ok} / ${det.length}`);
    if(bar0&&bar0!==bar.style.width&&!motionOff())bar.animate({width:[bar0,bar.style.width]},{duration:420,easing:SPRING.firm})}
  const miss=det.filter(k=>!TS.S[k.id].n),mb=$("#tsMiss");mb.textContent="";
  ch.forEach(k=>{const e=document.createElement("span");e.className="c";e.textContent=`${tsName(k)} · chatter ×${TS.S[k.id].ch}`;mb.appendChild(e)});
  miss.slice(0,120).forEach(k=>{const e=document.createElement("span");e.textContent=tsName(k);mb.appendChild(e)});
  $("#tsDone").innerHTML=!miss.length&&det.length?`<div class="done">✓ Todas las teclas responden${ch.length?", pero hay "+ch.length+" con doble pulsación (en naranja)":""}.</div>`:"";
}
function tsLog(){const box=$("#tsLog");box.innerHTML=TS.log.length?"":`<p class="hint" style="margin:0">Pulsa cualquier tecla…</p>`;
  TS.log.slice(-60).reverse().forEach(r=>{const d=document.createElement("div");if(r.cls)d.className=r.cls;[r.ev,r.code,r.name,r.ms].forEach(s=>{const sp=document.createElement("span");sp.textContent=s;d.appendChild(sp)});box.appendChild(d)})}
function tsAddLog(ev,e,ids,ms,cls){TS.log.push({ev,code:e.code||"(sin código)",name:ids&&ids.length?ids.map(id=>tsName(TS.keys.find(k=>k.id===id))).join(" / "):(e.key&&e.key!=="Unidentified"?e.key+" · fuera de este layout":"fuera de este layout"),ms:ms||"",cls});if(TS.log.length>300)TS.log.splice(0,100)}
function tsIds(e){let ids=TS.byCode.get(e.code)||[];
  if(TS_KNOB.has(e.code)&&TS.S.knob)ids=["knob"];
  if(e.code==="Enter"&&ids.length===0&&TS.S.kpenter)ids=["kpenter"];
  return ids}
function tsDown(e){if(!TS.on)return;e.preventDefault();e.stopPropagation();
  if(e.repeat)return;
  const ids=tsIds(e),now=performance.now();let cls="";
  ids.forEach(id=>{const s=TS.S[id];if(s.up&&now-s.up<TS.CH){s.ch++;cls="x"}s.n++;s.last=now});
  testerSound(ids,false);
  TS.held.set(e.code||e.key,ids);TS.max=Math.max(TS.max,TS.held.size);
  if(!ids.length)TS.extra.add(e.code);
  tsAddLog("▼",e,ids,cls?"chatter":"",cls);ids.forEach(tsPaint);tsStats();tsLog()}
function tsUp(e){if(!TS.on)return;e.preventDefault();e.stopPropagation();
  const key=e.code||e.key,ids=TS.held.get(key)||tsIds(e),now=performance.now();
  if(!TS.held.has(key)){ // algunas teclas (Impr Pant en Windows, rueda) solo mandan "soltar"
    ids.forEach(id=>{TS.S[id].n++;TS.S[id].last=now})}
  let ms="";ids.forEach(id=>{const s=TS.S[id];if(s.last)ms=Math.round(now-s.last)+" ms";s.up=now});
  if(TS.held.has(key))testerSound(ids,true);
  TS.held.delete(key);tsAddLog("▲",e,ids,ms,"u");ids.forEach(tsPaint);tsStats();tsLog()}
function tsClearHeld(){if(!TS.held.size)return;const ids=[...TS.held.values()].flat();TS.held.clear();ids.forEach(tsPaint);tsStats()}
function tsSync(){$("#tsSize").value=TS.size;setPressed($("#tsStd"),TS.iso?"iso":"ansi");setPressed($("#tsLang"),TS.lang)}
const testerInURL=()=>new URLSearchParams(location.search).has("probar");
function tsOpen(fromLoad){
  if(!TS.on){TS.size=st.size;TS.iso=st.std==="iso";TS.lang=st.lang}
  TS.on=true;$("#tester").hidden=false;document.body.style.overflow="hidden";
  $("#tsTouch").hidden=!(matchMedia("(pointer:coarse)").matches&&!matchMedia("(pointer:fine)").matches);
  soundUI();if(keyAudio.on)loadStrikes().then(soundUI);
  tsSync();tsBuild();if(document.activeElement)document.activeElement.blur();
  if(!fromLoad&&!testerInURL()){try{const u=new URL(location.href);u.hash="b="+encodeState(st);history.replaceState(history.state,"",u.href);u.searchParams.set("probar","");history.pushState({...history.state,keeblabTester:true},"",u.href)}catch(e){}}
  document.title="Probador de teclado · KeebLab"}
function tsClose(fromPop){if(!TS.on)return;TS.on=false;$("#tester").hidden=true;document.body.style.overflow="";document.title=tsClose.title||document.title;
  if(!fromPop){if(testerInURL()&&history.state?.keeblabTester){history.back()}else{try{const u=new URL(location.href);u.searchParams.delete("probar");history.replaceState(history.state,"",u.href)}catch(e){}}}
  render()}
function tsInit(){
  tsClose.title=document.title;
  const sel=$("#tsSize");Object.keys(SIZES).forEach(k=>{const o=document.createElement("option");o.value=k;o.textContent=SIZES[k].l;sel.appendChild(o)});
  sel.addEventListener("change",()=>{TS.size=sel.value;sel.blur();tsBuild()});
  $("#tsStd").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;TS.iso=b.dataset.v==="iso";b.blur();tsSync();tsBuild()});
  $("#tsLang").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;TS.lang=b.dataset.v;b.blur();tsSync();tsBuild()});
  $("#tsReset").addEventListener("click",e=>{e.currentTarget.blur();tsBuild();toast("Contadores a cero")});
  $("#tsBack").addEventListener("click",()=>tsClose());
  $("#testB").addEventListener("click",()=>tsOpen());
  $("#cmpOpenB").addEventListener("click",cmpOpen);$("#cmpX").addEventListener("click",cmpClose);
  $("#cmp").addEventListener("click",e=>{if(e.target.id==="cmp")cmpClose()});
  document.addEventListener("keydown",e=>{if(e.key==="Escape"&&!$("#cmp").hidden)cmpClose()});
  window.addEventListener("keydown",tsDown,true);
  { // escribir con tu teclado real hace que las teclas del 3D se hundan
    const ids=new Map(),held=new Map();
    for(const [id,code] of Object.entries(TS_CODE)){
      if(!ids.has(code))ids.set(code,[]);
      ids.get(code).push(id)
    }
    const release=code=>{
      for(const p of held.get(code)||[])if(K3.press?.get(p.key)===p)press3D(p.id,false,p.side);
      held.delete(code)
    };
    window.addEventListener("keydown",e=>{
      if(TS.on||st.mode!=="3d"||e.ctrlKey||e.metaKey||e.altKey||e.isComposing||e.defaultPrevented)return;
      if(e.target.closest?.("input,textarea,select,[contenteditable]")||document.querySelector('[role="dialog"]:not([hidden])'))return;
      if((e.code==="Space"||e.code==="Enter")&&e.target.closest?.("a,button,summary"))return;
      if(e.code==="Space")e.preventDefault();
      if(e.repeat||!ids.has(e.code))return;
      held.set(e.code,ids.get(e.code).map(id=>press3D(id,true)).filter(Boolean))
    });
    window.addEventListener("keyup",e=>release(e.code));
    window.addEventListener("blur",()=>{for(const code of held.keys())release(code);silenceKeys()})}

  $("#kanaCol").addEventListener("input",e=>{st.kanaCol=e.target.value;render()});$("#kanaColX").addEventListener("click",()=>{st.kanaCol="";render()});window.addEventListener("keyup",tsUp,true);
  window.addEventListener("blur",tsClearHeld);
  window.addEventListener("popstate",()=>{if(testerInURL())tsOpen(true);else tsClose(true)});
}

/* ============ interfaz móvil ============ */
const MOBQ=matchMedia("(max-width:900px)"),COARSE=matchMedia("(pointer:coarse)");
function isMobile(){return MOBQ.matches||(COARSE.matches&&Math.min(screen.width,screen.height)<=600)} // estrecho, o móvil girado en horizontal
const MSECS=[["secBuild","tag","Marcas"],["secKits","package","Kits"],["secKb","keyboard","Teclado"],["secCase","rectangle-horizontal","Carcasa"],["secSw","circle-dot","Switches"],["secCaps","palette","Keycaps"],["secPaint","sparkles","Artisans"]];
const MOB={sec:null};
// Mientras la barra se mueve, el 3D no afina la imagen (ver settleScene) y la lista de switches no atrapa la rueda.
const UI={until:0,hold(ms){this.until=Math.max(this.until,performance.now()+ms)}};
function sideInit(){
  const side=$("#side");let still=0;
  document.addEventListener("scroll",e=>{
    UI.hold(220);if(e.target!==side)return;
    if(still)clearTimeout(still);else side.classList.add("rolling");
    still=setTimeout(()=>{still=0;side.classList.remove("rolling")},180)
  },{capture:true,passive:true});
  side.addEventListener("input",()=>UI.hold(220),true);
  side.addEventListener("click",e=>{if(e.target.closest("summary"))UI.hold(450)},true)
}
function mobSheet(id){
  UI.hold(650);
  const side=$("#side"),open=!!id&&MOB.sec!==id;MOB.sec=open?id:null;
  side.classList.toggle("open",open);document.documentElement.classList.toggle("sheet",open);
  document.querySelectorAll("#side details.ctl").forEach(d=>{const on=d.id===MOB.sec;d.classList.toggle("act",on);if(on){d.pendingDraw?.();d.open=true}});
  document.querySelectorAll("#mnav button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.s===MOB.sec)));
  if(open){const m=MSECS.find(x=>x[0]===id);$("#mTitle").textContent=m?m[2]:"";side.scrollTop=0;
    if(window.scrollY>40)window.scrollTo({top:0,behavior:"smooth"})} // que el teclado quede a la vista encima del panel
  if(K3.ok)setTimeout(()=>{resize3D();K3.dirty=true},300)}
function applyMob(){const m=isMobile(),was=document.documentElement.classList.contains("mob");
  document.documentElement.classList.toggle("mob",m);
  if(!m&&was){$("#side").classList.remove("open");document.documentElement.classList.remove("sheet");document.querySelectorAll("#side details.ctl").forEach(d=>d.classList.remove("act"));MOB.sec=null}
  if(m!==was&&K3.ok)setTimeout(()=>{resize3D();K3.dirty=true},50)}
function mobInit(){
  const nav=$("#mnav");
  MSECS.forEach(([id,ic,n])=>{if(!document.getElementById(id))return;const b=document.createElement("button");b.dataset.s=id;b.setAttribute("aria-pressed","false");
    b.innerHTML=`<span class="i" aria-hidden="true">${ico(ic)}</span>`;b.append(n);b.addEventListener("click",()=>mobSheet(id));nav.appendChild(b)});
  $("#mClose").addEventListener("click",()=>mobSheet(null));
  {
    const h=$("#mhead"),side=$("#side"),toggle=$("#mResize");
    let drag=null;
    const setHeight=px=>{
      const pct=Math.max(26,Math.min(76,100*px/innerHeight));
      side.style.setProperty("--sheet-height",pct+"dvh")
    };
    toggle.setAttribute("aria-label",I18N.lang==="en"?"Resize panel":"Cambiar altura del panel");
    toggle.onclick=()=>setHeight(innerHeight*(side.offsetHeight>innerHeight*.47?.32:.68));
    h.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0||e.target.closest("button"))return;
      h.setPointerCapture(e.pointerId);
      drag={id:e.pointerId,y:e.clientY,height:side.offsetHeight}
    };
    h.onpointermove=e=>{
      if(drag?.id===e.pointerId&&Math.abs(drag.y-e.clientY)>3)setHeight(drag.height+drag.y-e.clientY)
    };
    h.onpointerup=e=>{
      if(drag?.id!==e.pointerId)return;
      if(e.clientY-drag.y>70&&drag.height+drag.y-e.clientY<innerHeight*.22){
        side.style.removeProperty("--sheet-height");mobSheet(null)
      }
      drag=null
    };
    h.onlostpointercapture=()=>{drag=null}
  }
  const hint=()=>{$("#hint3d").textContent=COARSE.matches||isMobile()?(I18N.lang==="en"?"Pinch to zoom · Double tap for detail":"Pellizca para acercar · Doble toque para ver el detalle"):(I18N.lang==="en"?"Drag to orbit · Scroll over a part or double-click to zoom":"Arrastra para girar · Rueda o doble clic sobre una pieza para acercar")};
  hint();[MOBQ,COARSE].forEach(q=>q.addEventListener?q.addEventListener("change",()=>{hint();applyMob()}):q.addListener(applyMob));
  window.addEventListener("orientationchange",()=>setTimeout(applyMob,200));
  applyMob()}

/* ============ movimiento: curvas de easings.net ============ */
const RM=matchMedia("(prefers-reduced-motion: reduce)");
function assemblyEnabled(){
  const choice=$("#assemblyMotion").value;
  return choice==="on"||choice==="auto"&&!RM.matches
}
function syncAssemblyOptions(){
  const en=I18N.lang==="en",mode=$("#assemblyMotion").value;
  const help=$("#motionHelp"),replay=$("#replayAssembly");
  const reduced=mode==="auto"&&RM.matches;
  help.hidden=!reduced&&!K3.cmp;
  help.textContent=K3.cmp?(en?"Exit comparison to replay assembly.":"Sal del comparador para repetir el montaje."):
    reduced?(en?"Reduced motion is on. Choose On to allow assembly animations.":"El sistema reduce el movimiento. Elige Activada para ver el montaje."):"";
  replay.disabled=!assemblyEnabled()||!!K3.cmp;
  document.documentElement.classList.toggle("forceAssembly",mode==="on")
}
function initAssemblyOptions(){
  const sel=$("#assemblyMotion"),replay=$("#replayAssembly"),en=I18N.lang==="en";
  const saved=store.get("keeblab-assembly","auto");
  if(["on","off","auto"].includes(saved))sel.value=saved;
  if(en){
    $("label[for=assemblyMotion]").textContent="Assembly animation";
    [...sel.options].forEach((el,i)=>el.textContent=["System","On","Off"][i]);
    replay.textContent="Replay"
  }
  function update(){
    syncAssemblyOptions();
    if(!assemblyEnabled()){
      finishAssembly();KANIM.m3=null;KANIM.until=0;
      $("#kb").querySelectorAll(".kin").forEach(g=>g.classList.remove("kin"))
    }
  }
  sel.onchange=()=>{store.set("keeblab-assembly",sel.value);update();if(assemblyEnabled())replay.click()};
  replay.onclick=()=>{
    if(!assemblyEnabled()||K3.cmp)return;
    kickAnim();
    if(st.mode==="3d")schedule3D();else render()
  };
  RM.addEventListener("change",update);update()
}
const EASE={
  outQuint:x=>1-Math.pow(1-x,5),
  outExpo:x=>x===1?1:1-Math.pow(2,-10*x),
  outCubic:x=>1-Math.pow(1-x,3),
  inOutCubic:x=>x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2,
  outBack:(x,c1=1.70158)=>{const c3=c1+1;return 1+c3*Math.pow(x-1,3)+c1*Math.pow(x-1,2)}};
const KANIM={until:0,sig:"",m3:"full"}; // la primera vez que abres el 3D también se monta
function kickAnim(){KANIM.until=performance.now()+320;KANIM.fade=KANIM.until;KANIM.m3="full"}
function capsAnim(){if(KANIM.m3!=="full")KANIM.m3="caps"} // cambian las keycaps: se ven colocándose sobre los switches
function fadeAnim(){KANIM.fade=performance.now()+260} // cambios de color/material: fundido sin que caigan las teclas
// acordeones que se abren y cierran suaves (en vez de saltar)
const ACC="details:is(.ctl,.sub,.add,.buy,.drvhow,.nov-panel,#fitPanel,#ownStrike)>summary";
function accInit(){
  document.addEventListener("click",e=>{const sm=e.target.closest(ACC);if(!sm)return;const d=sm.parentElement;
    if(RM.matches||!d.animate||(document.documentElement.classList.contains("mob")&&d.classList.contains("ctl")))return;
    e.preventDefault();if(d._an){d._an.cancel();d._an=null}
    const start=d.offsetHeight,pad=getComputedStyle(d),closedH=sm.offsetHeight+parseFloat(pad.paddingTop)+parseFloat(pad.paddingBottom)+(d.offsetHeight-d.clientHeight),closing=d.open;d.style.overflow="hidden";
    if(!closing){d.pendingDraw?.();d.open=true;const end=d.scrollHeight+(d.offsetHeight-d.clientHeight);
      d._an=d.animate({height:[start+"px",end+"px"]},{duration:330,easing:"cubic-bezier(.16,1,.3,1)"});
      [...d.children].filter(c=>c!==sm).forEach(c=>c.animate({opacity:[0,1],transform:["translateY(-8px)","none"]},{duration:245,delay:30,easing:"cubic-bezier(.22,1,.36,1)",fill:"backwards"}))}
    else d._an=d.animate({height:[start+"px",closedH+"px"]},{duration:245,easing:"cubic-bezier(.65,0,.35,1)"});
    d._an.onfinish=()=>{if(closing)d.open=false;d.style.overflow="";d._an=null};
    d._an.oncancel=()=>{d.style.overflow=""}},true)}
// teclas que caen en su sitio al cambiar de teclado, pack o tamaño (2D)
function kbAnim(){
  const sig=[st.size,st.std,st.floating,st.view].join("|"),now=performance.now();
  const sw=st.sw.brand+"|"+st.sw.name,stab=st.stab+"|"+st.stabModel;
  const full=sig!==KANIM.sig||now<KANIM.until;
  const parts=[];
  if(st.view==="switches"&&!full){
    if(sw!==KANIM.flatSw)parts.push('[data-part="switches"]');
    if(stab!==KANIM.flatStab)parts.push('[data-part="stabs"]')
  }
  Object.assign(KANIM,{sig,flatSw:sw,flatStab:stab});
  if(!assemblyEnabled()||!full&&!parts.length)return;
  const pos={};buildLayout(st.size,st.std==="iso").keys.forEach(k=>pos[k.id]=k);
  $("#kb").querySelectorAll("g[data-id]").forEach(g=>{
    const k=pos[g.getAttribute("data-id")];if(!k)return;
    const groups=full?[g]:g.querySelectorAll(parts.join(","));
    for(const node of groups){
      node.style.setProperty("--d",Math.round(k.x*12+k.y*38)+"ms");
      node.classList.add("kin")
    }
  })
}
// Se decide por las piezas que cambian, también al usar un preset guardado.
function assemblyState(){
  const {sw,stab,stabModel,bg,...body}=st;
  return {
    layout:[st.size,st.std,st.floating,st.kit,st.caseModel].join("|"),
    switches:JSON.stringify(sw),stabs:[stab,stabModel].join("|"),
    caps:[st.themeName,st.profile,st.capMat].join("|"),view:st.view,
    support:st.view==="switches"?JSON.stringify([studioDetail(),body]):null
  }
}
function assemblyMode(before,after){
  if(!before||before.layout!==after.layout||KANIM.m3==="full")return "full";
  if(after.view==="switches"){
    const sw=before.switches!==after.switches,stab=before.stabs!==after.stabs;
    return sw&&stab?"both":sw?"switches":stab?"stabs":null
  }
  return before.view!==after.view||before.caps!==after.caps||KANIM.m3==="caps"?"caps":null
}
// Una onda diagonal ordenada. Se mantiene la separación entre piezas de la misma fila.
function assemblyDelays(points,spread){
  const xs=points.map(p=>p.x),zs=points.map(p=>p.z);
  const x0=Math.min(...xs),z0=Math.min(...zs);
  const w=Math.max(...xs)-x0||1,d=Math.max(...zs)-z0||1;
  return points.map(p=>spread*(.43*(p.x-x0)/w+.57*(p.z-z0)/d))
}
function assemble3D(mode,start){
  if(!mode||!assemblyEnabled()||!K3.group)return;
  const A={s:start??performance.now(),frame:performance.now(),mode,sw:[],st:[],caps:[],lastShadow:-100};
  const full=mode==="full",both=full||mode==="both";
  if((both||mode==="stabs")&&K3.stabG.length){
    const delay=assemblyDelays(K3.stabG.map(g=>g.position),both?275:350);
    K3.stabG.forEach((g,i)=>{
      A.st.push({g,y:g.position.y,d:delay[i]});
      g.visible=false
    })
  }
  if((both||mode==="switches")&&K3.swInst.length){
    const points=[];
    for(const {userData:{items,np,at}} of K3.swInst){
      if(at)at.forEach((i,j)=>points[j]=items[i*np]);
      else if(!points.length)for(let i=0;i<items.length;i+=np)points.push(items[i])
    }
    A.delays=assemblyDelays(points,Math.min(625,266+points.length*3.35))
      .map(t=>t+(both?185:0));
    // Las piezas de un switch viajan juntas sin cambiar de tamaño. Una sola
    // trayectoria por tecla, aunque la carcasa contenga decenas de instancias.
    for(const im of K3.swInst){
      const rest=im.instanceMatrix.array.slice();
      im.instanceMatrix.array.fill(0);im.instanceMatrix.needsUpdate=true;
      A.sw.push({im,np:im.userData.np,at:im.userData.at,rest})
    }
  }
  if((full||mode==="caps")&&st.view!=="switches"){
    const caps=Array.from(K3.keyMap.values()).flatMap(k=>k.L);
    const delay=assemblyDelays(caps.map(o=>o.position),Math.min(620,265+caps.length*3.2));
    caps.forEach((o,i)=>{
      A.caps.push({o,y:o.position.y,rx:o.rotation.x,rz:o.rotation.z,
        tx:Math.sin(o.position.x)*.085,tz:Math.cos(o.position.z)*.068,d:delay[i]+(full?680:0)});
      o.visible=false
    })
  }
  if(!A.sw.length&&!A.st.length&&!A.caps.length)return;
  K3.asm=A;K3.dirty=true;K3.r.shadowMap.needsUpdate=true
}
// Descenso acelerado, contacto y rebote amortiguado, sin atravesar la placa.
function seating(u){
  if(u>=1)return 0;
  if(u<.68){const t=u/.68;return 1-t*(.23+.77*t)}
  const t=(u-.68)/.32;
  return .073*(1-t)**2*Math.abs(Math.sin(t*Math.PI*1.78))
}
function finishAssembly(){
  if(!K3.asm)return;
  K3.asm.s-=1e5;stepAsm();K3.dirty=true
}
function stepAsm(){
  const A=K3.asm;if(!A)return false;
  const t=!assemblyEnabled()?Infinity:performance.now()-A.s;
  let done=true;
  if(A.sw.length){
    let changed=false;
    for(let j=0;j<A.delays.length;j++){
      const d=A.delays[j],u=(t-d)/380;
      if(u<1)done=false;
      if(u<0||A.last>=d+380)continue;
      const rise=1.28*seating(u);
      for(const {im,np,at,rest} of A.sw){
        const i=at?at.get(j):j;if(i==null)continue;
        const arr=im.instanceMatrix.array,first=i*np*16,end=first+np*16;
        if(A.last==null||A.last<d)arr.set(rest.subarray(first,end),first);
        for(let i=first+13;i<end;i+=16)arr[i]=rest[i]+rise
      }
      changed=true
    }
    if(changed)for(const {im} of A.sw)im.instanceMatrix.needsUpdate=true
  }
  for(const q of A.st){
    const u=(t-q.d)/440;
    if(u<1)done=false;
    if(u<0)continue;
    q.g.visible=true;q.g.position.y=q.y+1.16*seating(u)
  }
  for(const q of A.caps){
    const u=(t-q.d)/455;
    if(u<1)done=false;
    if(u<0)continue;
    const w=seating(u);
    q.o.visible=true;q.o.position.y=q.y+1.56*w;
    q.o.rotation.x=q.rx+q.tx*w;q.o.rotation.z=q.rz+q.tz*w
  }
  A.last=t;
  if(done||(!K3.lowRes&&t-A.lastShadow>105)){
    K3.r.shadowMap.needsUpdate=true;A.lastShadow=t
  }
  if(done)K3.asm=null;
  return true
}
// coloca una pieza de switch: centro del switch + desplazamiento escalado (así el switch entero se aplasta/estira como una unidad)
const SWM={M:null,Q:null,P:null,S:null,Z:null};
function swSet(im,i,dy,sx,sy,press){if(!SWM.M){SWM.M=new THREE.Matrix4();SWM.Q=new THREE.Quaternion();SWM.P=new THREE.Vector3();SWM.S=new THREE.Vector3();SWM.Z=new THREE.Vector3(0,0,1)}
  const q=im.userData.items[i],mv=im.userData.mv;let oy=q.oy*sy,scy=sy;
  if(press){if(mv===1)oy-=press;else if(mv===2){const k=Math.max(.13,1-press/.25);oy=q.oy;scy=k}} // stem baja; muelle se comprime
  SWM.P.set(q.x+q.ox*sx,q.y+dy+oy,q.z+q.oz*sx);SWM.Q.setFromAxisAngle(SWM.Z,q.rz);if(im.userData.south)SWM.Q.premultiply(im.userData.south);SWM.S.set(sx,scy,sx);SWM.M.compose(SWM.P,SWM.Q,SWM.S);im.setMatrixAt(i,SWM.M)}
/* pulsar teclas en 3D: clic en una keycap o escribir con tu teclado real; baja el recorrido del switch y vuelve con rebote */
function press3D(id,down,side=K3.cmp?.side||0){
  if(!K3.ok||!K3.group||st.mode!=="3d")return;
  if(K3.asm&&down&&K3.keyMap?.has(id))finishAssembly();
  K3.press??=new Map();
  const key=K3.cmp?side+":"+id:id,now=performance.now(),p=K3.press.get(key);
  if(down){
    if(p?.down||(!K3.cmp&&K3.lastSize==="cmp"))return;
    const board=K3.cmp?K3.pair?.[side]:K3,part=board?.keyMap?.get(id);
    if(!part)return;
    const state=K3.cmp?board.state:st;
    const q={...part,key,id,side,state,swInst:board.swInst,travel:Math.max(.1,(state.sw.travel||4)/19.05),
      down:true,t0:now,a0:p?pressAmt(p,now):0,sound:unlockSound()};
    K3.press.set(key,q);
    if(q.sound)playKey(state,id,q.mv.length,false);
    K3.dirty=true;return q
  }
  if(!p?.down)return;
  // Incluso un toque de un solo fotograma completa su carrera antes del retorno.
  p.tUp=Math.max(now,p.t0+46);p.aUp=pressAmt(p,p.tUp);p.down=false;
  if(p.sound)playKey(p.state,id,p.mv.length,true,(p.tUp-now)/1000);
  K3.dirty=true
}
function pressAmt(p,now){
  if(p.down||now<p.tUp)return p.a0+(1-p.a0)*EASE.outCubic(Math.min(1,(now-p.t0)/46));
  const r=(now-p.tUp)/1000;return p.aUp*Math.exp(-r*27)*(Math.cos(r*23)+.55*Math.sin(r*23))
}
function stepPress(){const P=K3.press;if(!P||!P.size)return false;const now=performance.now(),touched=new Set();
  let changed=false;
  for(const [id,p] of P){
    if(p.down&&p.atBottom)continue;
    // Incluso un toque más corto que un fotograma debe mostrar el fondo de la carrera.
    if(!p.down&&!p.atBottom&&now>=p.tUp){p.tUp=now;p.atBottom=true}
    const a=pressAmt(p,now),dy=a*p.travel,end=!p.down&&now-p.tUp>216;
    changed=true;
    if(p.down&&a>=1){p.atBottom=true;K3.r.shadowMap.needsUpdate=true}
    if(end)K3.r.shadowMap.needsUpdate=true;
    p.L.forEach(o=>o.position.y=o.userData.y0-(end?0:dy));p.mv.forEach(o=>o.position.y=o.userData.y0-(end?0:dy));
    if(p.rod)p.rod.rotation.x=end?0:Math.atan2(.207,.396)-Math.asin(Math.max(-1,Math.min(1,(.207-dy)/Math.hypot(.207,.396))));
    if(p.j!=null)p.swInst.forEach(im=>{const {mv,np,at}=im.userData,j=at?at.get(p.j):p.j;if(!mv||j==null)return;for(let k=0;k<np;k++)swSet(im,j*np+k,0,1,1,end?0:dy);touched.add(im)});
    if(end)P.delete(id)}
  touched.forEach(im=>im.instanceMatrix.needsUpdate=true);if(!P.size&&K3.r)K3.r.shadowMap.needsUpdate=true;return changed}
// foto del último fotograma 3D encima del lienzo, que se desvanece mientras aparece la escena nueva (adiós a los cambios bruscos)
function snap3D(dur){if(RM.matches||!K3.r||!K3.group)return;const src=K3.r.domElement;if(!src.width||!src.clientWidth)return;
  let ov=K3.ov;if(!ov){ov=document.createElement("canvas");ov.className="snap3d";$("#three").appendChild(ov);K3.ov=ov}
  if(ov._an)ov._an.cancel();if(ov.width!==src.width||ov.height!==src.height){ov.width=src.width;ov.height=src.height}
  const c=ov.getContext("2d");c.clearRect(0,0,ov.width,ov.height);c.drawImage(src,0,0);
  ov._an=ov.animate([{opacity:1},{opacity:0}],{duration:dur,easing:"cubic-bezier(.65,0,.35,1)",fill:"forwards"})}
// lo mismo en 2D: el dibujo anterior se funde con el nuevo y la altura cambia suave
function ghost2D(dur){const svg=$("#kb"),stg=$("#stage");if(RM.matches||svg.style.display==="none"||!svg.firstChild)return null;
  const r=svg.getBoundingClientRect(),q=stg.getBoundingClientRect();if(!r.width)return null;
  stg.querySelectorAll(".kbghost").forEach(g=>g.remove());
  const g=svg.cloneNode(true);g.removeAttribute("id");g.classList.add("kbghost");
  Object.assign(g.style,{left:(r.left-q.left)+"px",top:(r.top-q.top)+"px",width:r.width+"px",height:r.height+"px",maxHeight:"none",maxWidth:"none"});
  svg.after(g);g.animate([{opacity:1},{opacity:0}],{duration:dur,easing:"cubic-bezier(.65,0,.35,1)",fill:"forwards"}).onfinish=()=>g.remove();return q.height}
buildStaticUI();
wzInit();
tsInit();
mobInit();
sideInit();
accInit();
springInit();glideInit();tipInit();
document.body.classList.add("boot");setTimeout(()=>document.body.classList.remove("boot"),1700);
{ // enganches de animación (sin tocar la lógica original)
  {const o=applyPack;applyPack=function(...a){capsAnim();KANIM.until=performance.now()+240;return o.apply(this,a)}}
  // tocar algo de keycaps (perfil, material, leyendas, acentos, idioma, kana…): animación de colocar keycaps
  $("aside").addEventListener("click",e=>{const t=e.target.closest("button,.theme,input[type=checkbox]");if(!t)return;
    if(t.closest(".cpro"))return;if(t.closest("#secCaps")||t.closest("#lang,#kana"))capsAnim()},true);
  $("aside").addEventListener("change",e=>{if(e.target.closest("#secCaps")&&e.target.matches("select,input[type=checkbox]"))capsAnim()},true);
  document.querySelector(".toolbar").addEventListener("click",e=>{const b=e.target.closest("#view button[data-v]");if(b&&b.dataset.v==="caps"&&st.view==="switches")capsAnim()},true);
  // clics en muestras, chips, selectores…: fundido suave
  $("aside").addEventListener("click",e=>{if(e.target.closest(".sw,.theme,.chips button,.seg button,.swi,.kitcols .sw"))fadeAnim()},true);
  $("aside").addEventListener("change",e=>{if(e.target.matches("select,input[type=checkbox]"))fadeAnim()},true);
  document.querySelector(".toolbar").addEventListener("click",e=>{if(e.target.closest("#view button,#bg"))fadeAnim()},true);
  {const W=o=>function(...a){kickAnim();return o.apply(this,a)};applyPreset=W(applyPreset);applyKit=W(applyKit);randomBuild=W(randomBuild);wzApply=W(wzApply)}
  const rk=renderKeyboard;renderKeyboard=function(...a){
    const now=performance.now(),sig=[st.size,st.std,st.floating,st.view].join("|"),big=now<KANIM.until||now<(KANIM.fade||0)||(KANIM.sig&&sig!==KANIM.sig);
    const h0=big&&(!assemblyEnabled()||st.view!=="switches"&&now>=KANIM.until)?ghost2D(now<KANIM.until||sig!==KANIM.sig?460:300):null;
    const r=rk.apply(this,a);kbAnim();
    if(h0){const stg=$("#stage"),h1=stg.getBoundingClientRect().height;if(Math.abs(h1-h0)>4&&stg.animate){if(stg._an)stg._an.cancel();
      stg._an=stg.animate({height:[h0+"px",h1+"px"]},{duration:330,easing:"cubic-bezier(.16,1,.3,1)"});stg._an.onfinish=()=>{stg._an=null}}}
    return r};
  const rs=renderSpec;renderSpec=function(n){rs(n);const sp=$("#spec"),whole=performance.now()<KANIM.until,name=driverKey(st);
    specDiff(sp,whole);
    if(renderSpec.name0!==name){if(renderSpec.name0!=null&&name)specBeam(sp);renderSpec.name0=name}
    if(RM.matches||!whole)return;
    const ease="cubic-bezier(.16,1,.3,1)",kf=[{opacity:0,transform:"translateY(14px)"},{opacity:1,transform:"none"}];
    const h=sp.querySelector("h3");if(h&&h.animate)h.animate(kf,{duration:375,easing:ease,fill:"backwards"});
    sp.querySelectorAll(".it").forEach((it,i)=>{if(it.animate)it.animate(kf,{duration:360,delay:i*19,easing:ease,fill:"backwards"})})};
  const wr=wzRender;wzRender=function(...a){wr.apply(this,a);const B=$("#wzBody");B.classList.remove("wzin");requestAnimationFrame(()=>B.classList.add("wzin"))}; // sin forzar un reflow
  KANIM.until=performance.now()+400}
const fromLink=loadFromHash();
render();
const toTest=testerInURL();
if(toTest)tsOpen(true);
else if(!fromLink&&!store.get("keeblab-wz-seen",0))wzOpen(); // primera visita: asistente
window.addEventListener("hashchange",()=>{if(loadFromHash())render()});
