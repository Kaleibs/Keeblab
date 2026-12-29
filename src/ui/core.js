/* ============ KL: puente común de las propuestas de interfaz ============
   Las cinco propuestas usan el mismo estado (st), el mismo motor 3D, el mismo sonido y los mismos catálogos que la web
   original. Aquí no hay diseño: solo operaciones y datos. Los ajustes se hacen sobre los controles originales, que siguen
   vivos aunque estén ocultos; así cada opción conserva sus validaciones, sus animaciones y su traducción. */
const KL=(()=>{
const en=()=>I18N.lang==="en",t=(es,eng)=>en()?eng:es,T=s=>I18N.T(String(s??""));
const bus={};
const on=(ev,f)=>{(bus[ev]??=new Set()).add(f);return()=>bus[ev].delete(f)};
const emit=(ev,x)=>{for(const f of [...bus[ev]||[]])f(x)};
const clone=o=>JSON.parse(JSON.stringify(o));
const esc=s=>String(s??"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;");

/* ---------- DOM ---------- */
function h(tag,props,...kids){
  const [name,...cls]=tag.split("."),e=/^(svg|path|g|circle|line|rect|text|polygon|polyline|use)$/.test(name)?document.createElementNS(NS,name):document.createElement(name);
  if(cls.length)e.setAttribute("class",cls.join(" "));
  for(const [k,v] of Object.entries(props||{})){
    if(v==null||v===false)continue;
    if(k.startsWith("on"))e.addEventListener(k.slice(2),v);
    else if(k==="html")e.innerHTML=v;
    else if(k==="style"&&typeof v==="object"){for(const p in v)p.startsWith("--")?e.style.setProperty(p,v[p]):e.style[p]=v[p]}
    else if(k==="data")Object.assign(e.dataset,v);
    else if(k in e&&typeof v!=="string"&&!(e instanceof SVGElement))e[k]=v;
    else e.setAttribute(k,v===true?"":v)
  }
  e.append(...kids.flat(3).filter(x=>x!=null&&x!==false));return e
}

/* ---------- ajustes: espejo de los controles originales ---------- */
const ctls={};
const fire=(e,type)=>e.dispatchEvent(new Event(type,{bubbles:true}));
function ctl(id,sel,label,hidden,more){
  const el=()=>document.querySelector(sel),c={id,label,hidden:()=>{const e=el();return !e||!!(hidden&&hidden())},...more};
  Object.defineProperty(c,"name",{get:()=>t(...label)});
  const e0=el();if(!e0)return;
  const kind=c.type||(e0.tagName==="SELECT"?"select":e0.tagName==="BUTTON"?"action":e0.tagName==="INPUT"?({checkbox:"check",color:"color",range:"range",number:"number",file:"file"}[e0.type]||"text"):"seg");
  c.type=kind;c.el=el;
  c.disabled=()=>!!el()?.disabled;
  if(kind==="select"||kind==="seg"){
    c.options=()=>kind==="select"?[...el().options].filter(o=>!o.disabled).map(o=>({v:o.value,l:o.textContent,group:o.parentNode.tagName==="OPTGROUP"?o.parentNode.label:""})):[...el().querySelectorAll("button[data-v]")].map(b=>({v:b.dataset.v,l:b.textContent}));
    c.get=()=>kind==="select"?el().value:el().querySelector("button[aria-pressed=true]")?.dataset.v??"";
    c.set=v=>{const e=el();if(kind==="select"){e.value=v;fire(e,"change")}else e.querySelector(`button[data-v="${CSS.escape(v)}"]`)?.click()};
    c.text=()=>c.options().find(o=>o.v===String(c.get()))?.l||"—";
    c.step=d=>{const o=c.options(),i=o.findIndex(x=>x.v===String(c.get()));c.set(o[(i+d+o.length)%o.length].v)}
  }else if(kind==="check"){c.get=()=>el().checked;c.set=v=>{el().checked=!!v;fire(el(),"change")};c.text=()=>el().checked?t("Sí","On"):t("No","Off")}
  else if(kind==="action"){c.run=()=>el().click();c.pressed=()=>el().getAttribute("aria-pressed")==="true"}
  else if(kind==="file"){c.run=()=>el().click()}
  else{c.get=()=>el().value;c.set=(v,last)=>{const e=el();e.value=v;fire(e,"input");if(last!==false)fire(e,"change")};
    c.text=()=>el().value;c.min=+e0.min||0;c.max=+e0.max||0;c.stepBy=+e0.step||1;c.placeholder=()=>el().placeholder}
  ctls[id]=c
}
const L=k=>`[data-l="${k}"]`,not3=()=>st.mode!=="3d";
function mirror(){
  const C=ctl;
  C("name","#name",["Nombre","Name"]);
  C("size","#size",["Tamaño","Size"]);C("std","#std",["Formato","Format"]);C("lang","#lang",["Idioma de las leyendas","Legend language"]);
  C("kana","#kana",["Subleyenda japonesa","Japanese sublegends"]);C("kanaCol","#kanaCol",["Color del kana","Kana colour"],()=>st.kana==="off");
  C("kanaColX","#kanaColX",["Kana como la leyenda","Match kana to legend"],()=>st.kana==="off"||!st.kanaCol);
  C("screen","#screen",["Pantalla","Screen"],()=>!hasScreen());C("scrFile","#scrFile",["Imagen para la pantalla","Screen image"],()=>!hasScreen());
  C("motion","#assemblyMotion",["Animación de montaje","Assembly animation"]);C("replay","#replayAssembly",["Repetir montaje","Replay assembly"]);
  C("material","#material",["Material","Material"]);C("caseColor","#caseColor",["Color de la carcasa","Case colour"]);
  C("rgb","#rgb",["Iluminación RGB","RGB lighting"]);C("rgbMode","#rgbMode",["Efecto","Effect"],()=>!st.rgb);C("rgbColor","#rgbColor",["Color de la luz","Light colour"],()=>!st.rgb);
  C("floating","#floating",["Teclas flotantes","Floating keys"]);C("media","#media",["Multimedia y rueda","Media keys and wheel"]);
  C("sideLight","#sideLight",["Luz lateral","Side lights"]);C("wrist","#wrist",["Reposamuñecas","Wrist rest"]);
  C("sh",L("sh"),["Construcción","Case design"]);C("e",L("e"),["Bordes","Edges"]);C("c2",L("c2"),["Pieza trasera","Rear piece"]);
  C("f",L("f"),["Altura frontal","Front height"]);C("a",L("a"),["Ángulo","Angle"]);
  C("b",L("b"),["Placa o logo","Badge"]);C("bs",L("bs"),["Acabado de la placa","Badge finish"],()=>st.look.b==="none");C("bt",L("bt"),["Texto de la placa","Badge text"],()=>st.look.b==="none");
  C("u",L("u"),["Puerto USB-C","USB-C port"]);C("base","#baseStyle",["Base","Underside"],()=>$("#baseChoice").hidden);
  C("w",L("w"),["Peso inferior","Weight"]);C("wf",L("wf"),["Acabado del peso","Weight finish"],()=>st.look.w==="none");
  C("t",L("t"),["Interruptores traseros","Rear toggles"]);C("ind",L("ind"),["LED de estado","Status LEDs"]);C("scr",L("scr"),["Posición de la pantalla","Screen position"]);
  C("plat","#plat",["PCB","PCB"]);C("stab","#stab",["Estabilizadores","Stabilizers"]);C("stabModel","#stabModel",["Modelo de stabs","Stabilizer model"]);
  C("acPlate","#acPlate",["Placa","Plate"]);C("acMount","#acMount",["Montaje","Mount"]);C("acFoam","#acFoam",["Espumas","Foam"]);
  C("acLube","#acLube",["Lubricado","Switch lube"]);C("acStab","#acStab",["Stabs lubricados","Stabilizer lube"]);C("acListen","#acListen",["Dónde se escucha","Listening position"]);
  C("strikeKind","#strikeKind",["Grupo de teclas","Key group"]);
  for(const [id,a,b] of [["strikeChoose","Mi pulsación…","My press…"],["strikeClear","Quitar pulsación","Remove press"],["releaseChoose","Mi liberación…","My release…"],["releaseClear","Quitar liberación","Remove release"],["strikeListen","Escuchar ambas","Play both"]])
    C(id,"#"+id,[a,b],()=>$("#"+id).hidden);
  C("cBrand","#cBrand",["Marca","Brand"]);C("cName","#cName",["Modelo","Model"]);C("cType","#cType",["Tipo","Type"]);C("cForce","#cForce",["Fuerza (gf)","Force (gf)"]);C("cTravel","#cTravel",["Recorrido (mm)","Travel (mm)"]);
  C("cStem","#cStem",["Vástago","Stem"]);C("cHousing","#cHousing",["Carcasa","Housing"]);C("cAdd","#cAdd",["Añadir y usar","Add and use"]);C("cClear","#cClear",["Borrar mis switches","Delete my switches"]);
  C("packSave","#packSave",["Guardar como pack","Save as pack"]);C("packPhoto","#packPhoto",["Pack desde una foto…","Pack from a photo…"]);
  C("profile","#profile",["Perfil","Profile"]);
  for(const [k,a,b] of [["alpha","Alfas","Alphas"],["mod","Modificadores","Modifiers"],["accent","Acento","Accent"]]){
    C(k,`input[data-c="${k}"]`,[a,b]);C(k+"Leg",`input[data-c="${k}Leg"]`,[a+": leyenda",b+": legend"])
  }
  C("cpSwap","#cpSwap",["Alfas ↔ mods","Alphas ↔ mods"]);C("cpInvert","#cpInvert",["Invertir","Invert"]);C("cpFix","#cpFix",["Arreglar contraste","Fix contrast"]);
  C("cpRand","#cpRand",["Combinación al azar","Random palette"]);C("cpBase","#cpBase",["Color base","Base colour"]);C("cpScheme","#cpScheme",["Generar paleta","Generate palette"]);
  C("gradOn","#gradOn",["Degradado","Gradient"]);const g=()=>!st.grad.on;
  C("gradC1","#gradC1",["Primer color","First colour"],g);C("gradC2","#gradC2",["Segundo color","Second colour"],g);C("gradC3on","#gradC3on",["Tercer color","Third colour"],g);C("gradC3","#gradC3",["Color final","End colour"],()=>g()||!st.grad.c3);
  C("gradDir","#gradDir",["Dirección","Direction"],g);C("gradLeg","#gradLeg",["Leyendas","Legends"],g);
  C("patId","#patId",["Estampado","Pattern"]);const p=()=>st.pat.id==="none";C("patCol","#patCol",["Color del estampado","Pattern colour"],p);C("patOp","#patOp",["Intensidad","Strength"],p);
  C("legendPos","#legendPos",["Posición de la leyenda","Legend position"]);C("legStyle","#legStyle",["Tipo de leyenda","Legend type"]);C("capMat","#capMat",["Material de las keycaps","Keycap material"]);
  C("spaceColor","#spaceColor",["Barra espaciadora","Space bar"]);C("accEsc","#accEsc",["Esc en acento","Accent Esc"]);C("accEnter","#accEnter",["Enter en acento","Accent Enter"]);C("accArrows","#accArrows",["Flechas en acento","Accent arrows"]);
  C("view","#view",["Capa visible","Visible layer"]);C("mode","#mode",["Vista","View"]);C("bg","#bg",["Superficie","Surface"]);C("quality","#quality3d",["Calidad 3D","3D quality"],not3);
  C("spin","#autoRot",["Girar solo","Auto rotate"],not3);C("macro","#macro",["Ver el detalle","Close-up"],()=>not3()||st.view!=="switches"||!!K3.cmp);
  for(const [k,a,b] of [["az","Dirección","Direction"],["height","Altura","Elevation"],["power","Intensidad","Intensity"],["fill","Relleno","Fill"],["rim","Contraluz","Rim light"],["edge","Ángulo del contraluz","Rim angle"],["gloss","Reflejos","Reflections"],["softness","Difusión","Softness"],["tone","Frío o cálido","Cool or warm"],["ev","Exposición","Exposure"],["rimColor","Color del contraluz","Rim colour"],["color","Color de la luz","Light colour"]])
    C("l_"+k,"#light-"+k,[a,b],not3);
  for(const [k,a,b] of [["fov","Campo de visión","Field of view"],["speed","Velocidad de giro","Orbit speed"],["blur","Desenfoque","Background blur"]])C("o_"+k,"#lens-"+k,[a,b],not3);
  C("saveView","#saveView",["Guardar vista","Save view"],not3);C("recallView","#recallView",["Recuperar vista","Recall view"],not3);
  C("resetLight","#lightPanel footer button",["Restablecer luz","Reset light"],not3);
  C("wizard","#wzB",["Asistente por presupuesto","Budget assistant"]);C("tester","#testB",["Probar mi teclado","Test my keyboard"]);C("random","#randB",["Sorpréndeme","Surprise me"]);
  C("share","#shareB",["Copiar enlace","Copy link"]);C("png","#pngB",["Exportar PNG","Export PNG"]);C("fileSave","#fileSave",["Guardar archivo .keeblab","Save .keeblab file"]);C("fileOpen","#fileOpen",["Abrir archivo","Open file"]);
  C("artFile","#artFile",["Artisan desde una foto…","Artisan from a photo…"])
}
/* Grupos: qué ajustes van juntos. Cada propuesta decide cómo y dónde enseñarlos. */
const GROUPS={
  board:["size","std","lang","kana","kanaCol","kanaColX","screen","scrFile","motion","replay"],
  shell:["material","caseColor","sh","e","c2","f","a","floating","media","sideLight","wrist"],
  detail:["b","bs","bt","u","base","w","wf","t","ind","scr"],
  rgb:["rgb","rgbMode","rgbColor"],
  switches:["plat"],stabs:["stab","stabModel"],
  acoustic:["acPlate","acMount","acFoam","acLube","acStab","acListen"],
  record:["strikeKind","strikeChoose","strikeClear","releaseChoose","releaseClear","strikeListen"],
  custom:["cBrand","cName","cType","cForce","cTravel","cStem","cHousing","cAdd","cClear"],
  colors:["alpha","alphaLeg","mod","modLeg","accent","accentLeg"],
  palette:["cpSwap","cpInvert","cpFix","cpRand","cpBase","cpScheme"],
  print:["gradOn","gradC1","gradC2","gradC3on","gradC3","gradDir","gradLeg","patId","patCol","patOp"],
  caps:["profile","capMat","legStyle","legendPos","spaceColor","accEsc","accEnter","accArrows"],
  packs:["packSave","packPhoto"],
  light:["l_az","l_height","l_power","l_fill","l_rim","l_edge","l_gloss","l_softness","l_tone","l_ev","l_color","l_rimColor","resetLight"],
  camera:["o_fov","o_speed","o_blur","spin","saveView","recallView"],
  view:["mode","view","bg","quality"],
  file:["share","png","fileSave","fileOpen"],tools:["wizard","tester","random"]
};
const group=id=>GROUPS[id].map(k=>ctls[k]).filter(Boolean);
const lightLooks=()=>[...document.querySelectorAll("#lightPanel .looks button")].map((b,i)=>({name:b.textContent,run:()=>b.click(),i}));
const focusSpots=()=>[...document.querySelectorAll("#opticsControls [data-focus]")].map(b=>({name:b.textContent,run:()=>b.click()}));

/* ---------- catálogos ---------- */
const memo=(f,c=new Map())=>k=>{const key=typeof k==="object"?k.key:k;if(!c.has(key))c.set(key,f(k));return c.get(key)};
let boardsC;
function boards(){return boardsC??=[
  ...PRESETS.map(([brand,model,c],i)=>({key:"p:"+i,i,kind:"preset",brand,get model(){return T(model)},name:brand+" "+model,size:c.size||"65",price:c.price||0,exact:!!c.priceX,
    he:!!c.sw&&(c.sw.type==="HE"||c.sw.type==="AO"),vars:c.vars||[],color:c.caseColor||c.vars?.[0]?.caseColor||c.vars?.[0]?.c||"#2a2b2e",sw:c.sw?c.sw.brand+" "+c.sw.name:"",mat:c.material||"abs"})),
  ...KITS.map((k,i)=>({key:"k:"+i,i,kind:"kit",brand:k.b,get model(){return T(k.m)},name:k.b+" "+k.m,size:k.size,price:k.price||0,exact:!!k.px,he:k.defaultPlatform==="he"||/magn/i.test(k.hs||""),
    vars:k.col.map(([n,c])=>({n,c})),color:"#"+hex6(k.col[0][1]),mount:k.mount,kit:k,mat:k.mat}))]}
const boardState=memo(b=>b.kind==="preset"?presetState(b.i,0,DEFAULT):kitState(b.i,DEFAULT));
const currentBoard=()=>st.kit?boards().find(b=>b.kind==="kit"&&b.name===st.kit):boards().find(b=>b.kind==="preset"&&b.name===st.caseModel);
function applyBoard(b,v=0){if(b.kind==="preset"){KL.quiet=1;applyPreset(b.i,v);KL.quiet=0}else{KITCOL[b.model]=v;applyKit(b.i)}}
function boardInfo(b){return b.kind==="preset"?presetInfo(PRESETS[b.i]):[b.mount,(b.kit.plates||[]).join(" / "),b.kit.fw,b.kit.conn].filter(Boolean).map(T).join(" · ")}
/* Planta de un teclado en tres trazos (alfas, mods y acentos): 230 miniaturas sin 20.000 nodos. */
const plan=memo(b=>planOf(boardState(b)));
function planOf(s){return withSt(s,()=>{
  const {keys,W,H}=buildLayout(s.size,s.std==="iso"),d={alpha:"",mod:"",accent:"",dev:""};
  for(const k of keys){
    let c=k.dev?"dev":isSpace(k.id)?s.spaceColor:keyClass(k.id);
    if(s.accEsc&&k.id==="esc"||s.accEnter&&k.id==="enter"||s.accArrows&&ARROWS[k.id])c="accent";
    const x=(k.x+.06).toFixed(2),y=(k.y+.06).toFixed(2),w=(k.w-.12).toFixed(2),hh=((k.h||1)-.12).toFixed(2);
    d[c]+=`M${x} ${y}h${w}v${hh}h-${w}z`
  }
  return {W,H,d,theme:s.theme,color:s.caseColor}
})}
function planSVG(p,o={}){const m=o.pad??.35,th=p.theme,cs=o.case||p.color,edge=lum(cs)<.4?"#fff":"#000";
  return `<svg viewBox="${-m} ${-m} ${p.W+2*m} ${p.H+2*m}" aria-hidden="true"><rect x="${-m}" y="${-m}" width="${p.W+2*m}" height="${p.H+2*m}" rx="${o.r??.3}" fill="${o.case||p.color}"/>`+
    ["alpha","mod","accent","dev"].map(k=>p.d[k]?`<path d="${p.d[k]}" fill="${k==="dev"?o.dev||"#8886":o[k]||th[k]}"${k!=="dev"&&contrast(cs,o[k]||th[k])<1.35?` stroke="${edge}" stroke-opacity=".3" stroke-width=".05"`:""}/>`:"").join("")+"</svg>"}

const switches=()=>allSw().map((s,i)=>({...s,i,key:s.brand+" "+s.name}));
const isType=(s,f)=>!f||f==="all"||(f==="S"?["SL","ST"].includes(s.type):f==="HE"?["HE","AO"].includes(s.type):s.type===f);
const isSw=s=>s.brand===st.sw.brand&&s.name===st.sw.name;
function setSwitch(s,quiet){
  if(!swCompat(s)){
    const need=platOfSw(s);
    toast(t(`${s.name} necesita una PCB ${PLAT[need].toLowerCase()} y este teclado es ${PLAT[st.plat].toLowerCase()}.`,`${s.name} needs a ${T(PLAT[need])} PCB. This keyboard is ${T(PLAT[st.plat])}.`));
    return false
  }
  const {i,key,...raw}=s;st.sw=raw;render();if(keyAudio.on&&!quiet)previewSwitch(st);return true
}
const source=s=>audioSource({...st,sw:s,caseModel:""},false);

const PACK_GROUPS=[["m","Tus packs","Your packs"],["a","PBT y clones","PBT and clones"],["g","Estilo GMK","GMK style"],["k","KAP","KAP"],["b","Básicos","Basics"]];
function packs(){return PACK_GROUPS.flatMap(([g,es,eng])=>packList(g).map((p,i)=>{
  const x=p[2]||{},gp=g==="g"?gmkInfo(p[0]):null;
  return {key:g+":"+i,g,i,group:t(es,eng),raw:p,id:p[0],name:T(String(x.label||p[0]).replace(/^GMK /,"")),th:p[1],grad:x.grad&&x.grad.on!==false?x.grad:null,mat:x.capMat||"PBT",
    price:x.price||gp?.r||0,clone:gp?.c||0,novel:(NOVELTY_KITS[p[0]]||[]).reduce((n,k)=>n+k.keys.length,0),hint:x.hint?T(x.hint):""}
}))}
const isPack=p=>p.id===st.themeName;
const setPack=p=>applyPack(packList(p.g)[p.i]);
function removePack(p){if(p.g!=="m"||!confirm(I18N.T(`¿Borrar el pack "${p.id}"?`)))return;myPacks.splice(p.i,1);store.set("keeblab-packs",myPacks);renderThemes();render()}
const packFill=p=>p.grad?`linear-gradient(90deg,${p.grad.c1},${p.grad.c3?p.grad.c2+","+p.grad.c3:p.grad.c2})`:"";
/* Relieve de un juego de teclas: tres teclas con su leyenda. */
function packSVG(th,o={}){const c=k=>"#"+hex6(th[k]);const key=(x,w,k,s,g)=>`<g transform="translate(${x} 0)"><rect width="${w}" height="20" rx="2.6" fill="${g||shade(c(k),-.2)}"/><rect x="2.2" y="1.2" width="${w-4.4}" height="14.6" rx="2.2" fill="${g||c(k)}"/><text x="4.2" y="8.8" font-size="6.4" font-weight="600" fill="${g?legOn(x):c(k+"Leg")}" font-family="${o.font||"inherit"}">${s}</text></g>`;
  const G=o.grad,legOn=x=>{const b=x<30?G.c1:x<60?(G.c3?G.c2:mixHex(G.c1,G.c2,.5)):G.c3||G.c2;return contrast(b,"#ffffff")>3?"#fff":"#26262a"},id="g"+(packSVG.n=(packSVG.n||0)+1),f=G?`url(#${id})`:"";
  const two=o.rows===2,r2=two?`<g transform="translate(0 21)">${key(0,28,"mod","Shift",f)}${key(29,20,"alpha","A",f)}${key(50,36,"accent",KL.t("Intro","Enter"),f)}</g>`:"";
  return `<svg viewBox="0 0 86 ${two?41:20}" aria-hidden="true">${G?`<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" x2="86"><stop stop-color="${G.c1}"/><stop offset=".5" stop-color="${G.c3?G.c2:mixHex(G.c1,G.c2,.5)}"/><stop offset="1" stop-color="${G.c3||G.c2}"/></linearGradient></defs>`:""}${key(0,20,"accent","Esc",f)}${key(21,20,"alpha","Q",f)}${key(42,20,"alpha","W",f)}${key(63,23,"mod","Tab",f)}${r2}</svg>`}

const caseFinishes=()=>modelFinishes(st).map(([n,c,m])=>({name:T(n),color:c,mat:m,on:c.toLowerCase()===st.caseColor.toLowerCase()&&m===st.material,run(){st.caseColor=c;st.material=m;fadeAnim();render()}}));
const caseColors=()=>CASE_COLORS.map(([n,c])=>({name:T(n),color:c,on:c.toLowerCase()===st.caseColor.toLowerCase(),run(){st.caseColor=c;fadeAnim();render()}}));

const ART_GROUPS=[["pla","Impresos en 3D","3D printed"],["paint","Pintados a mano","Hand painted"],["resin","En resina","Resin"],["wide","Teclas largas","Long keys"],["flat","Dibujo impreso","Printed artwork"]];
function artisans(){
  const mine=myArt.map(m=>artById("img:"+m.id)).filter(Boolean).map(a=>({a,g:t("Tuyos","Yours"),mine:1}));
  return mine.concat(ART_GROUPS.flatMap(([k,es,eng])=>ARTISANS.filter(a=>k==="wide"?a.wide:!a.wide&&a.k===k).map(a=>({a,g:t(es,eng)})))).map(o=>({...o,key:o.a.id,name:T(o.a.n),wide:!!o.a.wide,thumb:()=>artThumb(o.a)}))
}
function removeArt(o){const id=o.a.id.slice(4);if(!o.mine||!confirm(I18N.T("¿Borrar este artisan de tu biblioteca?")))return;
  myArt=myArt.filter(a=>a.id!==id);store.set("keeblab-artimgs",myArt);for(const k in st.keyOv)if(st.keyOv[k].art==="img:"+id)delete st.keyOv[k];render()}
/* Novelties del pack puesto: se reutiliza el panel original, que ya sabe qué tecla encaja en cada hueco. */
function novelties(slot){
  const kits=NOVELTY_KITS[st.themeName]||[];if(!kits.length)return null;
  if(slot){noveltyState.slot=slot;noveltyState.stamp=""}
  renderNovelties();
  const sel=$("#novSlot");
  return {slot:sel.value,slots:[...sel.options].map(o=>({v:o.value,l:o.textContent})),canReset:!$("#novReset").disabled,reset:()=>$("#novReset").click(),
    items:[...document.querySelectorAll("#novOptions button[data-nov]")].map(b=>({id:b.dataset.nov,name:b.title,fits:!b.disabled,on:b.getAttribute("aria-pressed")==="true",html:b.querySelector("svg,span.shot,img")?.outerHTML||"",run:()=>b.click()}))}
}

/* ---------- teclas sueltas ---------- */
const keys=()=>buildLayout(st.size,st.std==="iso").keys.filter(k=>!k.dev);
const sel=new Set();
function select(ids,mode="set"){
  const list=typeof ids==="string"?[ids]:[...ids];
  if(mode==="set")sel.clear();
  for(const id of list)mode==="toggle"&&sel.has(id)?sel.delete(id):sel.add(id);
  emit("select",sel);if(K3.ok)K3.dirty=true
}
const KEYSETS_SEL=()=>{const a=keys(),cls=c=>a.filter(k=>keyClass(k.id)===c&&!isSpace(k.id)).map(k=>k.id);
  return [[t("Todas","All"),a.map(k=>k.id)],[t("Alfas","Alphas"),cls("alpha")],[t("Mods","Modifiers"),cls("mod")],["WASD",["w","a","s","d"]],[t("Flechas","Arrows"),["up","left","down","right"].filter(i=>a.some(k=>k.id===i))],
    [t("Fila F","F row"),a.filter(k=>/^f\d+$/.test(k.id)).map(k=>k.id)],["Esc",["esc"]],["Enter",["enter"]],[t("Espacio","Space"),a.filter(k=>isSpace(k.id)).map(k=>k.id)]].filter(x=>x[1].length)};
const keyName=id=>{const k=keys().find(k=>k.id===id);if(!k)return id;if(isSpace(id))return t("Espacio","Space");const l=legendFor(id,st.lang,st.std==="iso");return l?.m||l?.b||id.toUpperCase()};
function paint(o,ids=sel){
  let miss=0;
  for(const id of ids){
    if(o.erase){delete st.keyOv[id];continue}
    if(o.art){const a=artById(o.art);if(!a)return;
      const k=keys().find(q=>q.id===id);if(a.wide&&k&&!(k.w>=1.75||k.h>=2||k.iso)){miss++;continue}
      st.keyOv[id]={cap:o.bg||PAINT.bg[a.id]||a.base,leg:"#ffffff",art:a.id};continue}
    const k=keys().find(q=>q.id===id);if(!k)continue;
    const c=capColors(k),prev=st.keyOv[id]&&!st.keyOv[id].art?st.keyOv[id]:{};
    st.keyOv[id]={cap:o.cap||prev.cap||c.cap,leg:o.leg||prev.leg||c.leg};
    const tx=o.txt!==undefined?o.txt.trim().slice(0,12):prev.txt;if(tx)st.keyOv[id].txt=tx
  }
  render();
  if(miss)toast(t("Ese artisan solo encaja en teclas largas: espacio, Shift, Enter o Retroceso.","That artisan only fits long keys: Space, Shift, Enter or Backspace."))
}

/* ---------- historial ---------- */
const hist={list:[],at:-1};
const core=s=>{const {view,mode,...x}=s;return JSON.stringify(x)};
function label(a,b){
  const d=Object.keys(b).filter(k=>JSON.stringify(a[k])!==JSON.stringify(b[k])),has=(...k)=>k.some(x=>d.includes(x));
  if(has("caseModel","kit"))return [t("Teclado","Keyboard"),b.name];
  if(has("sw"))return ["Switch",b.sw.brand+" "+b.sw.name];
  if(has("theme","themeName"))return ["Keycaps",b.themeName===a.themeName?t("Color retocado","Colour edited"):b.themeName];
  if(has("keyOv")){const n=Object.keys({...a.keyOv,...b.keyOv}).filter(k=>JSON.stringify(a.keyOv[k])!==JSON.stringify(b.keyOv[k]));return [t("Teclas","Keys"),n.length===1?n[0].toUpperCase():n.length+t(" teclas"," keys")]}
  if(has("caseColor","material"))return [t("Carcasa","Case"),T(MATERIALS[b.material].n)+" · "+T(colorName(b.caseColor))];
  if(has("size","std"))return [t("Tamaño","Size"),SIZES[b.size].c+" "+b.std.toUpperCase()];
  const k=d[0]==="look"?Object.keys(b.look).find(x=>a.look[x]!==b.look[x]):d[0]==="grad"?"gradOn":d[0]==="pat"?"patId":d[0];
  return [ctls[k]?ctls[k].name:t("Ajuste","Setting"),ctls[k]&&ctls[k].text?ctls[k].text():""]
}
function track(){
  if(hist.lock)return;
  const now=core(st),cur=hist.list[hist.at];
  if(cur&&cur.json===now)return;
  const time=Date.now();
  if(cur&&hist.at>0&&time-cur.time<700&&hist.at===hist.list.length-1&&!hist.cut){cur.json=now;cur.state=clone(st);cur.time=time;cur.label=label(hist.list[hist.at-1].state,st)}
  else{hist.list.splice(hist.at+1);hist.list.push({json:now,state:clone(st),time,label:cur?label(cur.state,st):[t("Inicio","Start"),st.name]});if(hist.list.length>80)hist.list.shift();hist.at=hist.list.length-1}
  emit("history",hist)
}
function jump(i){
  const e=hist.list[i];if(!e)return;hist.at=i;hist.lock=true;
  const {view,mode}=st;fadeAnim();replaceSt({...clone(e.state),view,mode});render();hist.lock=false;emit("history",hist)
}
const undo=()=>hist.at>0?jump(hist.at-1):0,redo=()=>hist.at<hist.list.length-1?jump(hist.at+1):0;

/* ---------- builds guardados ---------- */
const builds={
  list:()=>store.get("keeblab-builds",[]).map((b,i)=>({i,name:b.name,state:sanitize(b.state)})).filter(b=>b.state),
  save(){saveBuild();emit("builds")},
  load(i){const b=builds.list().find(x=>x.i===i);if(b){fadeAnim();replaceSt(b.state);st.mode="3d";K3.refit=true;render()}},
  remove(i){const b=store.get("keeblab-builds",[]);b.splice(i,1);store.set("keeblab-builds",b);fillSaved();emit("builds")},
  putAt(i,state){const b=store.get("keeblab-builds",[]);if(!b[i])return;b[i]={name:b[i].name,state:{...state,name:b[i].name}};store.set("keeblab-builds",b);fillSaved();emit("builds")},
  add(state,name){const b=store.get("keeblab-builds",[]);let n=name,j=2;while(b.some(x=>x.name===n))n=name+" "+j++;b.push({name:n,state:{...clone(state),name:n}});store.set("keeblab-builds",b);fillSaved();emit("builds");return b.length-1}
};

/* ---------- ficha ---------- */
const count=(s=st)=>keyCount(buildLayout(s.size,s.std==="iso",s).keys);
const spec=()=>specItems(count()).map(([k,v,c])=>({k:T(k),v:T(v),c}));
function price(s=st){return withSt(s,()=>{const p=priceInfo();return {total:p.total+st.kcPrice,txt:p.txt,partial:!st.retail&&(!st.kit||!st.kcPrice)}})}
const eur=x=>fmtE(x);
function extras(box){renderFit(box);renderBuy(box);renderDrivers(box);return box}
const conflicts=()=>physicalFit(st,renderFit.available||{}).rows.filter(r=>r.level==="error").map(r=>r.text);
const contrastOf=k=>contrast(st.theme[k],st.theme[k+"Leg"]);
const caps=()=>({name:T(st.themeName),profile:PROFILES[st.profile].n});

/* ---------- dibujos de switch ---------- */
/* Alzado: la carcasa, el vástago y las patillas con los colores del catálogo. */
function switchSVG(s,o={}){
  const {hc,clear,tint,base}=housingLook(s.housing),body=clear?tint||"#dfe7ea":hc,low=base||(clear?"#eef2f3":shade(body,-.18)),op=clear?.5:1,ink=o.ink||"#0008",box=/box/i.test(s.name),he=s.type==="HE"||s.type==="AO";
  const line=`stroke="${ink}" stroke-width="${o.sw||.5}" stroke-linejoin="round"`;
  return `<svg viewBox="0 0 60 66" aria-hidden="true">
<path d="M23.5 16h13V4.5h-3.2V1h-6.6v3.500h-3.200z" fill="${s.stem}" ${line}/>${box?`<path d="M20.500 16V3h3v13zM36.500 16V3h3v13z" fill="${s.stem}" ${line}/>`:""}
${clear?`<path d="M22 22l16 3-16 3 16 3-16 3 16 3" fill="none" stroke="#b98a4a" stroke-width="1.300"/><rect x="25" y="16" width="10" height="17" fill="${s.stem}"/>`:""}
<path d="M12 32L17.500 13.500h25L48 32z" fill="${body}" fill-opacity="${op}" ${line}/>
<path d="M8 32h44v3.400H49L47.500 50h-35L11 35.400H8z" fill="${low}" fill-opacity="${clear?.62:1}" ${line}/>
<path d="M15 32v-6h4v6M41 32v-6h4v6" fill="none" ${line}/>
<path d="M27 50v8.500q3 2 6 0V50z" fill="${low}" ${line}/>${he?"":`<path d="M19 50v9.500M40 50v6.500" stroke="#b7853b" stroke-width="2" fill="none"/>`}</svg>`
}
/* Vista superior con los moldes del motor. */
const switchTop=memo(s=>{const d=document.createElementNS(NS,"svg");withSt({...st,sw:s},()=>switchDrawing(d));const g=d.firstChild;g.querySelector('[fill="url(#capGloss)"]')?.remove();
  const ledc=s.stem;return `<svg viewBox="-21 -21 42 42" aria-hidden="true" color="#d8d4c4">${g.innerHTML}</svg>`});
/* Curva de fuerza esquemática a partir de los datos del catálogo. */
function curve(s,W,H,max=100){
  const act=s.force||(s.bottom?s.bottom*.8:50),bot=s.bottom||act*1.25,tr=s.travel||4,pre=s.pre||tr*.5,X=x=>(x/tr*W).toFixed(1),Y=f=>(H-Math.min(f,max)/max*H).toFixed(1),bump=/^(T|ST|C|EC)$/.test(s.type);
  const f0=act*.55;
  if(!bump)return {d:`M0 ${Y(f0)}L${X(pre)} ${Y(act)}L${X(tr)} ${Y(bot)}V0`,ax:+X(pre),ay:+Y(act)};
  const pk=act*(s.type==="C"?1.16:1.12);
  return {d:`M0 ${Y(f0)}C${X(pre*.2)} ${Y(pk)} ${X(pre*.45)} ${Y(pk*1.04)} ${X(pre*.62)} ${Y(pk)}S${X(pre*.95)} ${Y(act*.72)} ${X(pre*1.15)} ${Y(act*.74)}L${X(tr)} ${Y(bot)}V0`,ax:+X(pre),ay:+Y(act*.8)}
}
const feel=s=>({L:t("Suave de arriba abajo.","Smooth all the way down."),SL:t("Suave y silencioso.","Smooth and quiet."),T:t("Se nota un escalón al pulsar.","You feel a bump when it actuates."),ST:t("Se nota el escalón, casi sin ruido.","A bump you feel, with little noise."),
  C:t("Escalón y clic audible.","A bump and an audible click."),HE:t("Magnético: el punto de actuación se ajusta.","Magnetic: adjustable actuation point."),AO:t("Óptico analógico.","Analog optical."),EC:t("Capacitivo, con cúpula de goma.","Capacitive, with a rubber dome.")})[s.type];

/* ---------- escena 3D ---------- */
Object.assign(VIEWS,{tall:[1,.92,.0],macro:[-.3,.5,.62],lowfront:[-.22,.2,1],flat:[0,1,.18]});
const cam=v=>{if(!K3.ok){cam.next=v;return}if(v==="port")inspectPort();else camTo(v)};
/* Acercarse a una pieza concreta del modelo. */
function close(name,dir=[-.28,.62,1],span=5){
  const o=K3.ok&&K3.group?.getObjectByName(name);if(!o)return cam("iso");
  if(K3.auto)$("#autoRot").click();
  const p=o.getWorldPosition(new THREE.Vector3()),free=Math.max(.3,1-(pad.left+pad.right)/(K3.lw||1)),d=span/free/Math.tan(K3.cam.fov*Math.PI/360)/Math.max(1,K3.cam.aspect)*1.1;
  K3.autoFrame=false;K3.anim={s:performance.now(),p0:K3.cam.position.clone(),t0:K3.ctl.target.clone(),p1:p.clone().addScaledVector(new THREE.Vector3(...dir).normalize(),d),t1:p,dur:760};K3.dirty=true
}
/* Hueco útil del visor: el lienzo ocupa toda la pantalla y la imagen se centra en la zona libre de menús. */
const pad={top:0,right:0,bottom:0,left:0,to:null,at:0};
/* Encaje dentro de la zona libre (fitDist original supone el lienzo entero). */
const S=()=>innerWidth>=3400&&innerHeight>=1700?2:innerWidth>=2200&&innerHeight>=1100?1.32:1;
function fit(dir,t){
  const w=K3.lw||1,hh=K3.lh||1,rw=Math.max(.12,(w-pad.left-pad.right)/w),rh=Math.max(.12,(hh-pad.top-pad.bottom)/hh);
  const cx=(pad.left-pad.right)/w,cy=(pad.bottom-pad.top)/hh,c=K3.cam.clone(),b=K3.box,pts=[];
  for(const x of [b.min.x,b.max.x])for(const y of [b.min.y,b.max.y])for(const z of [b.min.z,b.max.z])pts.push(new THREE.Vector3(x,y,z));
  let d=b.getSize(new THREE.Vector3()).length()*1.2;
  for(let i=0;i<14;i++){
    c.position.copy(t).addScaledVector(dir,d);c.up.set(0,1,0);c.lookAt(t);c.updateMatrixWorld(true);
    let mx=0;for(const q of pts){const v=q.clone().project(c);mx=Math.max(mx,Math.abs(v.x-cx)/rw,Math.abs(v.y-cy)/rh)}
    const r=mx/(K3.cmp?.88:.95);if(Math.abs(r-1)<.004)break;d*=1+(r-1)*.85
  }
  return d
}
const free=(w,hh)=>{const p=pad.to||pad;return Math.max(80,w-p.left-p.right)/Math.max(80,hh-p.top-p.bottom)};
function applyInset(){
  if(!K3.ok||!K3.lw)return;const w=K3.lw,hh=K3.lh,c=K3.cam;
  const ox=(pad.right-pad.left)/2,oy=(pad.bottom-pad.top)/2;
  if(!ox&&!oy){if(c.view)c.view.enabled=false}
  else c.view={enabled:true,fullWidth:w,fullHeight:hh,offsetX:ox,offsetY:oy,width:w,height:hh};
  c.updateProjectionMatrix()
}
function inset(p,anim=true){
  const to={top:0,right:0,bottom:0,left:0,...p};
  const stage=$("#stage");for(const k in to)stage.style.setProperty("--i"+k[0],to[k]+"px");
  if(["top","right","bottom","left"].every(k=>Math.abs((pad.to||pad)[k]-to[k])<1))return;
  if(!anim||RM.matches||!K3.ok||!K3.group){Object.assign(pad,to);pad.to=null;refit();return}
  pad.from={top:pad.top,right:pad.right,bottom:pad.bottom,left:pad.left};pad.to=to;pad.at=performance.now();requestAnimationFrame(tween)
}
function tween(){
  if(!pad.to)return;
  const u=EASE.outCubic(Math.min(1,(performance.now()-pad.at)/420));
  for(const k of ["top","right","bottom","left"])pad[k]=pad.from[k]+(pad.to[k]-pad.from[k])*u;
  if(u>=1){pad.to=null;if(K3.pair&&K3.cmp&&K3.cmp.stack!==(free(K3.lw,K3.lh)<1.84)){applyInset();K3.autoFrame=true;positionPair()}}refit();if(pad.to)requestAnimationFrame(tween)
}
function refit(){
  if(!K3.ok)return;applyInset();
  if(K3.autoFrame&&K3.dims&&K3.anim){K3.anim.p1=camPos(K3.view);K3.anim.t1=camTarget()}
  else if(K3.autoFrame&&K3.dims){K3.cam.position.copy(camPos(K3.view));K3.ctl.target.copy(camTarget());K3.ctl.update()}
  K3.dirty=true
}
const V=(x,y,z)=>new THREE.Vector3(x,y,z);
function toScreen(p){const v=p.clone().project(K3.cam),r=K3.r.domElement.getBoundingClientRect();return {x:r.left+(v.x+1)/2*r.width,y:r.top+(1-v.y)/2*r.height,ok:v.z<1}}
/* Sobre papel claro el suelo transparente del motor deja ver el grano de su mapa de sombras: basta con la sombra de contacto. */
const ground=op=>{ground.op=op;if(K3.floor){K3.floor.material.opacity=op??.045;K3.floor.material.depthWrite=op!==0;K3.dirty=true}};
/* Puntos del teclado a los que se enganchan las etiquetas. */
function anchor(name){
  if(!K3.ok||!K3.group||!K3.box)return null;const b=K3.box,find=n=>K3.group.getObjectByName(n),at=o=>o&&o.getWorldPosition(new THREE.Vector3());
  let p;
  if(name==="usb")p=at(find("usb-c"));
  else if(name==="knob")p=at(find("control-knob"));
  else if(name==="screen")p=at(find("control-screen"))||at(find("tv"));
  else if(name==="case")p=V(b.min.x+(b.max.x-b.min.x)*.04,b.max.y*.4,b.max.z-.05);
  else if(name==="base")p=V(b.max.x*.7,b.min.y+.1,b.max.z-.02);
  else if(name==="right")p=V(b.max.x,b.max.y*.5,0);
  else p=keyPoint(name);
  return p?toScreen(p):null
}
function keyBox(id){
  const k=K3.keyMap?.get(id);if(!k||K3.asm||K3.pending)return null;
  if(k.klStamp!==K3.group){k.klStamp=K3.group;const bx=new THREE.Box3();for(const o of k.L)bx.expandByObject(o);k.klBox=bx.isEmpty()?null:bx}
  return k.klBox
}
const keyPoint=id=>{const b=keyBox(id);return b?V((b.min.x+b.max.x)/2,b.max.y,(b.min.z+b.max.z)/2):null};
/* Silueta de una tecla en pantalla, para dibujar la selección encima del 3D o del plano 2D. */
function keyShape(id){
  if(st.mode!=="3d"){const g=$("#kb").querySelector(`[data-id="${id}"]`);if(!g)return null;const r=g.getBoundingClientRect();return [[r.left,r.top],[r.right,r.top],[r.right,r.bottom],[r.left,r.bottom]]}
  const b=K3.ok&&keyBox(id);if(!b)return null;const i=.1,y=b.max.y;
  return [[b.min.x+i,b.min.z+i],[b.max.x-i,b.min.z+i],[b.max.x-i,b.max.z-i],[b.min.x+i,b.max.z-i]].map(([x,z])=>{const s=toScreen(V(x,y,z));return [s.x,s.y]})
}
let ray;
function hit(x,y,deep){
  if(st.mode!=="3d"){const g=$("#stage").getRootNode().elementsFromPoint(x,y).map(e=>e.closest?.("#kb [data-id]")).find(Boolean);return g?{key:g.getAttribute("data-id"),part:"key"}:null}
  if(!K3.ok||!K3.group||K3.asm||K3.pending)return null;
  const r=K3.r.domElement.getBoundingClientRect();ray??=new THREE.Raycaster();
  ray.setFromCamera({x:(x-r.left)/r.width*2-1,y:1-(y-r.top)/r.height*2},K3.cam);
  const m=mechanismHit(ray);if(m)return {key:m.id,side:m.side,part:st.view==="switches"?"switch":"key"};
  if(!deep)return null;
  for(const q of ray.intersectObject(K3.group,true)){
    let o=q.object;if(o.renderOrder<0||!o.isMesh)continue;
    for(;o&&o!==K3.group;o=o.parent){const n=o.name||"";if(n==="underside")return {part:"base"};if(n==="usb-c")return {part:"usb"};if(/^control-knob|media-roller/.test(n))return {part:"knob"};if(/screen|^tv$/.test(n))return {part:"screen"}}
    return {part:"case"}
  }
  return null
}

/* ---------- comparar ---------- */
const cmp={
  options:()=>{const o=[{v:"cur",l:t("Tu build actual","Your current build")+" · "+st.name}];builds.list().forEach(b=>o.push({v:"sv:"+b.i,l:b.name,g:t("Guardados","Saved")}));boards().forEach(b=>o.push({v:b.key,l:b.name,g:b.kind==="kit"?"Kits":t("De serie","Stock")}));return o.filter(x=>x.v==="cur"||cmpState(x.v))},
  // Rival inicial: que no sea el mismo teclado, aunque el tuyo tenga otro nombre
  rival(){const same=!CMP.b||CMP.b==='cur'||CMP.b===currentBoard()?.key||cmpInfo(CMP.b)?.name===cmpInfo(CMP.a)?.name;if(same)CMP.b=boards().find(b=>b.name===(currentBoard()?.name==='Wooting 80HE'?'Keychron Q1 Pro':'Wooting 80HE')).key},
  info:cmpInfo,table:cmpTable,shapes:cmpShapes,
  start(a,b){CMP.a=a;CMP.b=b;const A=cmpInfo(a),B=cmpInfo(b);if(A&&B)cmp3DStart(A.s,B.s,A.name,B.name)},
  exit:()=>cmp3DExit(),active:()=>!!K3.cmp,side:cmpSelect,listen:acousticPanel,
  load(id){const s=cmpState(id);cmp3DExit();if(id!=="cur"&&s){replaceSt(s);st.mode="3d";K3.refit=true;render()}}
};

/* ---------- sonido ---------- */
const sound={get on(){return keyAudio.on},set:setSound,toggle(){setSound(!keyAudio.on);if(keyAudio.on)previewSwitch(K3.cmp?(K3.cmp.side?K3.cmp.b:K3.cmp.a):st)},
  hear(s){if(!keyAudio.on)setSound(true);previewSwitch(s?{...st,sw:s}:st)},phrase:()=>typePhrase(),typing:()=>typing.timers.size>0,caption:()=>soundCaption(st),build:()=>$("#acHint").textContent};

/* Las fotos de los artisans llegan en una sola hoja: avisa cuando se pueden dibujar. */
const artReady=f=>{if(artSheet.img)f();else loadArtSheet().then(ok=>ok&&f())};

return {artReady,en,t,T,on,emit,h,esc,clone,ctls,mirror,GROUPS,group,lightLooks,focusSpots,boards,boardState,currentBoard,applyBoard,boardInfo,plan,planOf,planSVG,switches,isType,isSw,setSwitch,source,packs,isPack,setPack,removePack,packFill,packSVG,PACK_GROUPS,
  caseFinishes,caseColors,artisans,removeArt,novelties,keys,sel,select,keysets:KEYSETS_SEL,keyName,paint,hist,track,jump,undo,redo,builds,spec,price,eur,count,extras,conflicts,contrastOf,caps,
  switchSVG,switchTop,curve,feel,cam,close,inset,applyInset,pad,ground,fit,free,S,anchor,keyShape,toScreen,hit,cmp,sound}
})();
