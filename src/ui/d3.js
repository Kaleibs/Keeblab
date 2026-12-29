/* 03 · Sesión. La rejilla de sesión de un secuenciador aplicada a teclados: cada columna es un build, cada fila una capa
   y cada celda un clip que se puede lanzar, copiar o arrastrar a otro build. */
const {t,T,h,ctls:C,group,esc}=KL;
let app,io,els={},layer="switches",live=[],ab=[null,null],dragged=null,mq=null;
const mob=()=>innerWidth<760||innerHeight<500&&innerWidth<960;
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+"…":s;
const pick=(o,ks)=>Object.fromEntries(ks.map(k=>[k,o[k]&&typeof o[k]==="object"?KL.clone(o[k]):o[k]]));
const BOARD=["size","std","lang","caseModel","kit","floating","media","wrist","sideLight","customBase","retail","retailKey","plat","look","screen","material","caseColor","stab","stabModel","acPlate","acMount","acFoam"],
  CAPS=["theme","themeName","profile","capMat","legStyle","legendPos","spaceColor","accEsc","accEnter","accArrows","grad","pat","kcPrice","ks","kana","kanaCol"];
const optText=(id,v)=>C[id].options().find(o=>o.v===String(v))?.l||"";

/* ---------- capas ---------- */
const LAYERS=[
 {id:"board",n:["Teclado","Keyboard"],set:["board","detail"],cam:"iso",view:"caps",keys:BOARD,
  clip:s=>({n:s.kit||s.caseModel||t("Diseño propio","Own design"),s:SIZES[s.size].c+" · "+s.std.toUpperCase(),c:"#d9d8d3"}),
  info:["El teclado de partida: carcasa, distribución y PCB. Cambiarlo conserva tus switches y keycaps si encajan.","The base keyboard: case, layout and PCB. Changing it keeps your switches and keycaps when they fit."],
  items:()=>KL.boards().map(b=>({k:b.key,n:b.model,m:b.brand,a:SIZES[b.size].c,b:b.price,pic:()=>KL.planSVG(KL.plan(b)),on:KL.currentBoard()?.key===b.key,q:b.name,f:b.size.replace(/[ks]$/,""),run:()=>KL.applyBoard(b),state:()=>KL.boardState(b)})),
  filters:()=>[["40","40 %"],["60","60 %"],["65","65 %"],["75","75 %"],["tkl","TKL"],["98","96–98 %"],["100","100 %"]]},
 {id:"case",n:["Carcasa","Case"],set:["shell"],cam:"reverse",view:"caps",keys:["material","caseColor"],
  clip:s=>({n:T(colorName(s.caseColor)),s:T(MATERIALS[s.material].n),c:s.caseColor}),
  info:["Material y color de la carcasa. El material también cambia el sonido.","Case material and colour. The material also changes the sound."],
  items:()=>KL.caseFinishes().map((f,i)=>({k:"f"+i,n:f.name,m:t("De fábrica","Factory"),a:T(MATERIALS[f.mat].n),col:f.color,f:"fab",on:f.on,run:f.run,patch:{caseColor:f.color,material:f.mat}})).concat(Object.keys(MATERIALS).flatMap(m=>KL.caseColors().map(c=>({k:m+c.color,n:c.name,m:T(MATERIALS[m].n),col:c.color,f:m,on:c.on&&st.material===m,run(){st.material=m;st.caseColor=c.color;fadeAnim();render()},patch:{caseColor:c.color,material:m}})))),
  filters:()=>[...(KL.caseFinishes().length?[["fab",t("De fábrica","Factory")]]:[]),...C.material.options().map(o=>[o.v,o.l])]},
 {id:"plate",n:["Placa y montaje","Plate and mount"],set:["acoustic","record"],cam:"skim",view:"caps",keys:["acPlate","acMount","acFoam"],
  clip:s=>({n:s.acPlate?optText("acPlate",s.acPlate):t("Placa de serie","Stock plate"),s:s.acMount?optText("acMount",s.acMount):t("Montaje de serie","Stock mount"),c:{steel:"#a9adb3",alu:"#c6c9cc",brass:"#c9a24a",cf:"#33353a",fr4:"#c9c39a",pc:"#dfe6ea",pp:"#ececec",pom:"#f2eee2",none:"#7d7d7a"}[s.acPlate]||"#aeb1b3"}),
  info:["La placa sujeta los switches. El acero y el aluminio suenan agudos; el PC y el PP, más graves y blandos.","The plate holds the switches. Steel and aluminium sound brighter; PC and PP sound deeper and softer."],
  items:()=>C.acPlate.options().map(o=>({k:"p"+o.v,n:o.l,m:t("Placa","Plate"),f:"p",on:st.acPlate===o.v,run:()=>C.acPlate.set(o.v),patch:{acPlate:o.v}})).concat(C.acMount.options().map(o=>({k:"m"+o.v,n:o.l,m:t("Montaje","Mount"),f:"m",on:st.acMount===o.v,run:()=>C.acMount.set(o.v),patch:{acMount:o.v}})),C.acFoam.options().map(o=>({k:"e"+o.v,n:o.l,m:t("Espumas","Foam"),f:"e",on:st.acFoam===o.v,run:()=>C.acFoam.set(o.v),patch:{acFoam:o.v}}))),
  filters:()=>[["p",t("Placa","Plate")],["m",t("Montaje","Mount")],["e",t("Espumas","Foam")]]},
 {id:"stabs",n:["Estabilizadores","Stabilizers"],set:["stabs"],cam:"macro",view:"switches",keys:["stab","stabModel","acStab"],
  clip:s=>{const p=STAB_PROD.find(p=>p.id===s.stabModel);return {n:p?p.n:STABS[s.stab].c,s:p?T(STABS[s.stab].c):t("Genéricos","Generic"),c:"#e6e1d0"}},
  info:["Las varillas que evitan que Espacio, Enter y Shift bailen al pulsar por un lado.","The wires that stop Space, Enter and Shift from wobbling when you press one side."],
  items:()=>STAB_PROD.map(p=>({k:p.id,n:p.n,m:T(STABS[p.t].c),b:p.eur,f:p.t,on:st.stabModel===p.id,run(){st.stab=p.t;st.stabModel=p.id;render()},patch:{stab:p.t,stabModel:p.id}})),
  filters:()=>C.stab.options().map(o=>[o.v,o.l])},
 {id:"switches",n:["Switches","Switches"],set:["switches","custom"],cam:"macro",view:"switches",keys:["sw","acLube"],
  clip:s=>({n:s.sw.name,s:s.sw.brand+(s.sw.force?" · "+nES(s.sw.force)+" gf":""),c:s.sw.stem}),
  info:["El mecanismo de cada tecla. Lineal: suave. Táctil: con escalón. Clicky: con clic. Los gramos indican la fuerza.","The mechanism under each key. Linear: smooth. Tactile: a bump. Clicky: a click. Grams tell you the force."],
  items:()=>KL.switches().map(s=>({k:s.key,n:s.name,m:s.brand,a:s.force?nES(s.force)+" gf":"—",ax:s.force||999,b:s.eur,pic:()=>KL.switchTop(s),on:KL.isSw(s),off:!swCompat(s),f:TYPE_FILTERS.find(f=>f[0]!=="all"&&KL.isType(s,f[0]))?.[0],q:s.key+" "+T(TYPES[s.type]),run:()=>KL.setSwitch(s),hear:()=>KL.sound.hear(s),patch:{sw:(({i,key,...r})=>r)(s)}})),
  filters:()=>TYPE_FILTERS.filter(f=>f[0]!=="all").map(([v,n])=>[v,T(n)])},
 {id:"caps",n:["Keycaps","Keycaps"],set:["caps","colors","palette","print","packs"],cam:"desk",view:"caps",keys:CAPS,
  clip:s=>({n:T(s.themeName),s:PROFILES[s.profile].n+" · "+s.capMat,c:s.theme.alpha,c2:s.theme.mod,c3:s.theme.accent}),
  info:["Las tapas de las teclas: colores, perfil (la forma) y material. PBT mate, ABS con brillo.","The keycaps: colours, profile (the shape) and material. PBT is matte, ABS is shiny."],
  items:()=>KL.packs().map(p=>({k:p.key,n:p.name,m:p.group,a:p.mat,b:p.price,pic:()=>KL.packSVG(p.th,{grad:p.grad}),on:KL.isPack(p),f:p.g,q:p.id,run:()=>KL.setPack(p),del:p.g==="m"?()=>KL.removePack(p):null})),
  filters:()=>KL.PACK_GROUPS.filter(g=>packList(g[0]).length).map(([g,a,b])=>[g,t(a,b)])},
 {id:"keys",n:["Teclas sueltas","Single keys"],set:[],cam:"desk",view:"caps",keys:["keyOv"],
  clip:s=>{const k=Object.values(s.keyOv);return {n:k.length?k.length+(k.length>1?t(" cambiadas"," changed"):t(" cambiada"," changed")):t("Ninguna","None"),s:k.filter(o=>o.art).length?k.filter(o=>o.art).length+" artisans":"",c:k[0]?.cap||"#8d8d8a",c2:k[1]?.cap,c3:k[2]?.cap}},
  info:["Artisans y colores de teclas concretas. Selecciona una tecla, o arrastra con Mayús para coger varias.","Artisans and colours for specific keys. Select one, or Shift-drag to pick several."],
  items:()=>KL.artisans().map(a=>({k:a.key,n:a.name,m:a.g,pic:a.thumb,f:a.g,on:[...KL.sel].some(id=>st.keyOv[id]?.art===a.key),run(){if(!KL.sel.size)return say(t("Selecciona antes una tecla del teclado.","Select a key on the keyboard first."));KL.paint({art:a.key})},del:a.mine?()=>KL.removeArt(a):null})),
  filters:()=>[...new Set(KL.artisans().map(a=>a.g))].map(g=>[g,g])},
 {id:"rgb",n:["Luz","Light"],set:["rgb","light","camera","view"],cam:"iso",view:"caps",keys:["rgb","rgbMode","rgbColor"],
  clip:s=>({n:s.rgb?optText("rgbMode",s.rgbMode):t("Sin RGB","RGB off"),s:t("Iluminación","Lighting"),c:s.rgb?(s.rgbMode==="solid"?s.rgbColor:"#ff2d55"):"#6d6d6a",c2:s.rgb&&s.rgbMode!=="solid"?"#30d158":"",c3:s.rgb&&s.rgbMode!=="solid"?"#0ac8ff":""}),
  info:["RGB del teclado, luz del estudio y mesa. La luz del estudio y la cámara no se guardan en el build.","Keyboard RGB, studio light and desk. Studio light and camera are not saved in the build."],
  items:()=>[{k:"off",n:t("Apagado","Off"),m:"RGB",f:"r",on:!st.rgb,run(){st.rgb=false;render()},patch:{rgb:false}}].concat(C.rgbMode.options().map(o=>({k:o.v,n:o.l,m:"RGB",f:"r",on:st.rgb&&st.rgbMode===o.v,run(){st.rgb=true;st.rgbMode=o.v;render()},patch:{rgb:true,rgbMode:o.v}})),KL.lightLooks().map(l=>({k:"l"+l.i,n:l.name,m:t("Luz de estudio","Studio light"),f:"l",run:l.run})),C.bg.options().map(o=>({k:"b"+o.v,n:o.l,m:t("Mesa","Desk"),f:"b",on:String(st.bg)===o.v,run:()=>C.bg.set(o.v)}))),
  filters:()=>[["r","RGB"],["l",t("Luz de estudio","Studio light")],["b",t("Mesa","Desk")]]}
];
const L=id=>LAYERS.find(l=>l.id===(id||layer));

/* ---------- copiar capas entre builds ---------- */
function mix(target,from,id){
  const s={...KL.clone(target),...pick(from,L(id).keys)};
  if(id==="board")s.name=target.name;
  withSt(s,()=>ensureCompat(true));return s
}
function launch(state,id){
  const l=L(id);if(id==="switches"&&!swCompat(state.sw)){KL.setSwitch({...state.sw});return}
  if(id==="caps")capsAnim();else fadeAnim();const name=st.name;replaceSt(mix(st,state,id));st.name=name;if(id==="board")K3.refit=true;render();
  say(t(`${l.n[0]} de «${state.name}» en tu build.`,`${l.n[1]} from “${state.name}” added to your build.`))
}
function drop(col){ // soltar un clip o un elemento de la biblioteca en una columna
  const d=dragged;dragged=null;if(!d)return;
  if(col==="new"){const s=d.state?(d.scene?d.state:mix(st,d.state,d.layer)):{...KL.clone(st),...d.patch};KL.builds.add(s,d.scene?d.state.name:st.name);return}
  if(col==="cur"){if(d.run)d.run();else if(d.scene)KL.builds.load(d.i);else launch(d.state,d.layer);return}
  const b=KL.builds.list().find(b=>b.i===col);if(!b)return;
  KL.builds.putAt(col,d.state?mix(b.state,d.state,d.layer):(()=>{const s={...KL.clone(b.state),...KL.clone(d.patch||{})};withSt(s,()=>ensureCompat(true));return s})());
  say(t(`Copiado en «${b.name}».`,`Copied to “${b.name}”.`))
}

/* ---------- rejilla de sesión ---------- */
function clipEl(l,state,col){
  const c=l.clip(state),dark=contrast(c.c,"#111111")<4.6,cur=col==="cur";
  const e=h("button.clip",{draggable:!mob(),class:"clip"+(cur&&l.id===layer?" sel":""),data:{l:l.id},style:{"--c":c.c,"--c2":c.c2||c.c,"--c3":c.c3||c.c2||c.c,"--i":dark?"#fff":"#111"},onclick:()=>cur?go(l.id):launch(state,l.id),
    title:cur?t("Editar esta capa","Edit this layer"):t("Poner esta capa en tu build","Put this layer in your build"),ondragstart:ev=>{dragged={state,layer:l.id};ev.dataTransfer.setData("text/plain",c.n);ev.dataTransfer.effectAllowed="copy";app.dataset.drag=1},ondragend:()=>{delete app.dataset.drag}},
    h("i"),h("b",{},c.n),h("small",{},c.s));
  if(ab[0]!=null&&ab[1]!=null&&stateOf(ab[0])&&stateOf(ab[1])&&(col===ab[0]||col===ab[1])){const o=stateOf(col===ab[0]?ab[1]:ab[0]);if(JSON.stringify(pick(state,l.keys))!==JSON.stringify(pick(o,l.keys)))e.classList.add("diff")}
  return e
}
const stateOf=c=>c==="cur"?st:KL.builds.list().find(b=>b.i===c)?.state;
const colId=c=>c==="cur"?"cur":"sv:"+c;
function grid(){
  const B=KL.builds.list(),box=els.grid,x=box.scrollLeft;
  const cols=[{c:"cur",name:st.name,state:st},...B.map(b=>({c:b.i,name:b.name,state:b.state}))];
  const over={ondragover:e=>{if(dragged){e.preventDefault();e.currentTarget.dataset.over=1}},ondragleave:e=>{delete e.currentTarget.dataset.over}};
  box.replaceChildren(h("div.heads",{},h("div.corner",{},t("Capas","Layers")),LAYERS.map(l=>h("button.row",{"aria-pressed":String(l.id===layer),data:{info:l.id},onclick:()=>go(l.id)},t(...l.n))),h("div.row.tot",{},t("Precio","Price"))),
    ...cols.map(({c,name,state})=>{const p=KL.price(state),cur=c==="cur";
      return h("section.col"+(cur?".now":""),{"aria-label":name,...over,ondrop:e=>{e.preventDefault();delete e.currentTarget.dataset.over;drop(c)}},
        h("header.scene",{draggable:!cur&&!mob(),ondragstart:ev=>{if(cur)return;dragged={state,scene:1,i:c};ev.dataTransfer.setData("text/plain",name);app.dataset.drag=1},ondragend:()=>{delete app.dataset.drag}},
          cur?h("input",{type:"text",maxlength:60,value:name,"aria-label":t("Nombre del build","Build name"),oninput:e=>C.name.set(e.target.value)}):h("button.load",{title:t("Abrir este build","Open this build"),onclick:()=>KL.builds.load(c)},h("span.play"),cut(name,24)),
          h("span.abs",{},["A","B"].map((k,i)=>h("button",{"aria-pressed":String(ab[i]===c),title:t("Comparar como ","Compare as ")+k,onclick:()=>mark(i,c)},k))),
          !cur&&h("button.x",{"aria-label":t("Borrar ","Delete ")+name,onclick:()=>{ab=ab.map(a=>a===c?null:a>c?a-1:a);KL.builds.remove(c)}},"×")),
        LAYERS.map(l=>clipEl(l,state,c)),h("div.tot",{},(p.partial?"":"≈ ")+KL.eur(p.total),p.partial&&h("small",{},t("sin kit o keycaps","without kit or keycaps"))))}),
    h("section.col.add",{...over,ondrop:e=>{e.preventDefault();drop("new")}},h("button",{onclick:()=>KL.builds.add(st,st.name)},t("Guardar el build actual en una columna","Save the current build as a column"))));
  box.scrollLeft=x
}
function mark(i,c){
  ab[i]=ab[i]===c?null:c;if(ab[0]!=null&&ab[0]===ab[1])ab[1-i]=null;
  if(ab[0]!=null&&ab[1]!=null){KL.cmp.start(colId(ab[0]),colId(ab[1]));inspect()}else if(K3.cmp){KL.cmp.exit();inspect()}
  grid();if(ab[0]==null!==(ab[1]==null))say(t("Marca otra columna para comparar.","Mark another column to compare."))
}
function stopCmp(){ab=[null,null];if(K3.cmp)KL.cmp.exit();grid();inspect();layout()}

/* ---------- biblioteca ---------- */
const lib={q:"",f:"",sort:"n"};
let pics;
function library(keep){
  const l=L(),F=l.filters(),y=els.list?.scrollTop||0;
  if(lib.for!==l.id){lib.for=l.id;lib.q="";const on=l.items().find(i=>i.on);lib.f=on?.f&&F.some(f=>f[0]===on.f)?on.f:F[0]?.[0]||"";lib.sort="n"}
  const q=lib.q.trim().toLowerCase();let I=l.items();
  I=q?I.filter(i=>(i.q||i.n+" "+i.m).toLowerCase().includes(q)):I.filter(i=>!lib.f||i.f===lib.f);
  if(lib.sort==="b")I.sort((a,b)=>(a.b||1e9)-(b.b||1e9));else if(lib.sort==="a")I.sort((a,b)=>(a.ax??0)-(b.ax??0)||String(a.a).localeCompare(String(b.a),undefined,{numeric:true}));
  if(l.id==="switches")I.sort((a,b)=>!!a.off-!!b.off);
  els.libT.textContent=t(...l.n);
  els.filters.replaceChildren(...F.map(([v,n])=>h("button",{"aria-pressed":String(v===lib.f&&!q),onclick:()=>{lib.f=v;lib.q="";els.q.value="";library()}},n)));
  const hasA=I.some(i=>i.a),hasB=I.some(i=>i.b);
  els.sorts.replaceChildren(h("button",{"aria-pressed":String(lib.sort==="n"),onclick:()=>{lib.sort="n";library()}},t("Nombre","Name")),hasA&&h("button",{"aria-pressed":String(lib.sort==="a"),onclick:()=>{lib.sort="a";library()}},l.id==="switches"?t("Fuerza","Force"):l.id==="board"?t("Tamaño","Size"):t("Material","Material"))||"",hasB&&h("button",{"aria-pressed":String(lib.sort==="b"),onclick:()=>{lib.sort="b";library()}},t("Precio","Price"))||"");
  pics?.disconnect();pics=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.innerHTML=e.target.pic();pics.unobserve(e.target)}}),{root:els.list,rootMargin:"300px"});
  let sel;
  els.list.replaceChildren(...(I.length?I.map(i=>{
    const pic=h("span.p");if(i.col)pic.style.background=i.col;else if(i.pic){pic.pic=i.pic;pics.observe(pic)}
    const e=h("button.it"+(i.off?".off":""),{role:"option",tabindex:i.on?0:-1,"aria-selected":String(!!i.on),draggable:!mob()&&!!(i.patch||i.state),onclick:()=>{i.run();setTimeout(()=>els.list.querySelector("[aria-selected=true]")?.focus({preventScroll:true}),0)},
      ondragstart:ev=>{dragged={run:i.run,patch:i.patch,state:i.state?.(),layer};ev.dataTransfer.setData("text/plain",i.n);app.dataset.drag=1},ondragend:()=>{delete app.dataset.drag}},
      i.col||i.pic?pic:null,h("span.n",{},h("b",{},i.n),h("small",{},i.m)),i.a&&h("span.a",{},i.a),i.b?h("span.b",{},KL.eur(i.b)):null);
    if(i.on)sel=e;return i.del?h("div.wrap",{},e,h("button.x",{"aria-label":t("Borrar ","Delete ")+i.n,onclick:()=>{i.del();library()}},"×")):e}):[h("p.none",{},q?t(`Nada coincide con «${lib.q}».`,`Nothing matches “${lib.q}”.`):t("Nada en este grupo.","Nothing in this group."))]));
  if(!sel&&els.list.firstChild?.tabIndex===-1)els.list.firstChild.tabIndex=0;
  if(keep)els.list.scrollTop=y;else if(sel)els.list.scrollTop=(sel.closest(".wrap")||sel).offsetTop-els.list.clientHeight/2
}

/* ---------- inspector ---------- */
function prop(c){
  let sync,el,wide=false;const row=(...k)=>h("label.pr",{data:{c:c.id}},h("span",{},c.name),...k);
  if(c.type==="seg"&&c.options().length<4&&c.options().every(o=>o.l.length<12)){const b=h("div.sg",{role:"radiogroup","aria-label":c.name});sync=()=>{const v=String(c.get());b.replaceChildren(...c.options().map(o=>h("button",{role:"radio","aria-checked":String(o.v===v),onclick:()=>c.set(o.v)},o.l)))};el=h("div.pr",{data:{c:c.id}},h("span",{},c.name),b)}
  else if(c.type==="seg"||c.type==="select"){const s=h("select",{"aria-label":c.name,onchange:e=>c.set(e.target.value)});sync=()=>{s.replaceChildren(...c.options().map(o=>new Option(o.l,o.v)));s.value=c.get()};el=row(s)}
  else if(c.type==="check"){const i=h("input",{type:"checkbox",onchange:e=>c.set(e.target.checked)});sync=()=>{i.checked=c.get()};el=row(i)}
  else if(c.type==="color"){const i=h("input",{type:"color","aria-label":c.name,oninput:e=>c.set(e.target.value,false),onchange:e=>c.set(e.target.value)}),x=h("input.hex",{type:"text",maxlength:7,"aria-label":c.name+" hex",onchange:e=>{const v="#"+e.target.value.replace("#","");if(/^#[0-9a-f]{6}$/i.test(v))c.set(v);else sync()}});sync=()=>{i.value=c.get();if(app.getRootNode().activeElement!==x)x.value=c.get().toUpperCase()};el=row(h("span.cw",{},i,x))}
  else if(c.type==="range"||c.type==="number"){const r=h("input",{type:"range",min:c.min,max:c.max,step:c.stepBy,"aria-label":c.name,oninput:e=>{c.set(e.target.value);sync()}}),n=h("output");sync=()=>{const g=+c.get();r.value=g||(c.id==="f"?21:c.id==="a"?6:0);n.textContent=c.type==="number"&&!g?t("Serie","Stock"):String(c.get()).replace(".",I18N.dec)};el=row(h("span.rg",{},r,n))}
  else if(c.type==="text"){const i=h("input.tx",{type:"text",oninput:e=>c.set(e.target.value)});sync=()=>{if(app.getRootNode().activeElement!==i)i.value=c.get();i.placeholder=c.placeholder()};el=row(i)}
  else{const b=h("button.bt",{onclick:()=>c.run()},c.name);sync=()=>{b.textContent=c.name;b.disabled=c.disabled()};el=b}
  return {c,el,sync}
}
const SEC={board:["Distribución","Layout"],shell:["Forma","Shape"],detail:["Detalles","Details"],rgb:["RGB","RGB"],switches:["Compatibilidad","Compatibility"],stabs:["Tipo y modelo","Type and model"],acoustic:["Acústica","Acoustics"],record:["Tu grabación","Your recording"],custom:["Añadir un switch","Add a switch"],colors:["Colores","Colours"],palette:["Paletas","Palettes"],print:["Degradado y estampado","Gradient and pattern"],caps:["Perfil y leyendas","Profile and legends"],packs:["Tus packs","Your packs"],light:["Luz de estudio","Studio light"],camera:["Cámara","Camera"],view:["Visor","Viewer"]};
const closed=new Set(["record","custom","camera","detail"]);
function sec(id,title,kids,open){return h("details.sec",{open:open??!closed.has(id),ontoggle:e=>{e.target.open?closed.delete(id):closed.add(id)}},h("summary",{},title),h("div",{},kids))}
function inspect(){
  live=[];const box=els.insp,l=L(),out=[];
  if(K3.cmp&&ab[0]!=null&&ab[1]!=null){
    const A=cmpInfo(colId(ab[0])),B=cmpInfo(colId(ab[1]));els.inspT.textContent=t("Comparación","Comparison");
    const w=h("div.cmpv"),tabs=h("div.sg",{},[["table",t("Ficha","Specs")],["shape",t("Siluetas","Outlines")],["audio",t("Sonido","Sound")]].map(([k,n])=>h("button",{role:"radio","aria-checked":String((inspect.tab||"table")===k),onclick:()=>{inspect.tab=k;inspect()}},n)));
    const k=inspect.tab||"table";if(k==="audio")KL.cmp.listen(w,A.s,B.s);else{w.innerHTML=k==="table"?KL.cmp.table(A,B):KL.cmp.shapes(A,B);w.querySelectorAll("[data-al]").forEach(x=>x.onclick=()=>{CMP.align=x.dataset.al;inspect()});if(KL.en())w.querySelectorAll("th,td,small,h4,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)})}
    box.replaceChildren(h("div.bar",{},tabs,h("button.bt",{onclick:stopCmp},t("Salir","Exit"))),w);return
  }
  if(KL.sel.size){
    const ids=[...KL.sel],k=KL.keys().find(k=>k.id===ids[0]),c=k?capColors(k):{cap:"#888888",leg:"#ffffff"},o=st.keyOv[ids[0]];
    els.inspT.textContent=ids.length>1?ids.length+t(" teclas"," keys"):t("Tecla ","Key ")+KL.keyName(ids[0]);
    const col=(n,key,v)=>{const i={id:key,type:"color",name:n,get:()=>"#"+hex6(v),set:(x,last)=>{if(last!==false)KL.paint({[key]:x})},hidden:()=>false};const p=prop(i);p.sync();return p.el};
    out.push(h("div.bar",{},h("button.bt",{onclick:()=>KL.paint({erase:1})},t("Restaurar","Restore")),h("button.bt",{onclick:()=>KL.select([])},t("Soltar","Deselect"))),
      sec("k1",t("Color y texto","Colour and text"),[col(t("Keycap","Keycap"),"cap",c.cap),col(t("Leyenda","Legend"),"leg",c.leg),h("label.pr",{},h("span",{},t("Texto","Text")),h("input.tx",{type:"text",maxlength:12,value:o?.txt||"",onchange:e=>KL.paint({txt:e.target.value})}))]),
      sec("k2","Artisans",[h("div.arts",{},KL.artisans().filter(a=>!a.wide||ids.some(id=>(KL.keys().find(k=>k.id===id)?.w||1)>=1.75)).map(a=>h("button",{title:a.name,"aria-label":a.name,"aria-pressed":String(o?.art===a.key),html:a.thumb(),onclick:()=>KL.paint({art:a.key})}))),h("button.bt",{onclick:()=>C.artFile.run()},C.artFile.name)]));
    if(!artSheet.img)KL.artReady(()=>{if(app.isConnected&&KL.sel.size)inspect()})
  }else{
    els.inspT.textContent=t(...l.n);
    if(l.id==="switches"){const s=st.sw,c=KL.curve(s,220,70);out.push(h("div.card",{},h("span.sws",{html:KL.switchSVG(s,{ink:"#111"})}),h("div",{},h("b",{},s.name),h("small",{},s.brand+" · "+T(TYPES[s.type])),h("p",{},KL.feel(s))),h("div.curve",{html:`<svg viewBox="-2 -4 226 78"><path class="ax" d="M0 0V70H222"/><path d="${c.d}"/><circle cx="${c.ax}" cy="${c.ay}" r="3.500"/></svg>`,title:t("Curva esquemática","Schematic curve")}),h("p.src",{},KL.source(s).text)),
      h("div.bar",{},h("button.bt",{onclick:()=>KL.sound.hear()},t("Escuchar","Listen")),h("button.bt",{onclick:()=>KL.sound.phrase()},t("Teclear una frase","Type a phrase")),h("button.bt",{onclick:()=>C.macro.run()},t("Detalle","Close-up"))))}
    if(l.id==="plate")out.push(h("p.src",{},KL.sound.build()));
    if(l.id==="board"){const b=KL.currentBoard();if(b?.vars.length>1)out.push(h("div.bar",{},h("select",{"aria-label":t("Versión","Version"),onchange:e=>KL.applyBoard(b,+e.target.value)},h("option",{},t("Versiones de fábrica…","Factory versions…")),b.vars.map((v,i)=>h("option",{value:i},T(v.n))))))}
    if(l.id==="keys")out.push(h("p.src",{},t(...l.info)),h("div.bar.wrapb",{},KL.keysets().map(([n,ids])=>h("button.bt",{onclick:()=>KL.select(ids)},n))),customCount()?h("div.bar",{},h("button.bt",{onclick:()=>{st.keyOv={};render()}},t("Quitar todas","Clear all"))):"");
    if(l.id==="caps"){const n=KL.novelties();if(n?.slots.length)out.push(sec("nov",t("Teclas alternativas","Pack alternates"),[h("label.pr",{},h("span",{},t("Tecla","Key")),h("select",{onchange:e=>{KL.novelties(e.target.value);inspect()}},n.slots.map(o=>h("option",{value:o.v,selected:o.v===n.slot},o.l)))),h("div.arts",{},n.items.filter(i=>i.fits).map(i=>h("button",{title:i.name,"aria-label":i.name,"aria-pressed":String(i.on),html:i.html,onclick:i.run}))),n.canReset?h("button.bt",{onclick:n.reset},t("Volver a la del pack","Restore pack key")):""]))}
    for(const g of l.set){const W=group(g).map(prop);live.push(...W);out.push(sec(g,t(...SEC[g]),W.map(w=>w.el)))}
  }
  inspect.key=KL.sel.size+layer+(K3.cmp?1:0)+(layer==="caps"?st.themeName:layer==="switches"?st.sw.name:layer==="board"?st.name:"")+(KL.sel.size?JSON.stringify(st.keyOv[[...KL.sel][0]]):"");
  box.replaceChildren(...out.filter(Boolean));syncInsp()
}
function syncInsp(){for(const w of live){w.el.hidden=w.c.hidden();if(!w.el.hidden)w.sync()}}

/* ---------- historial ---------- */
function history(){
  if(!els.hist)return;const H=KL.hist;els.undo.disabled=H.at<1;els.redo.disabled=H.at>=H.list.length-1;
  els.hist.replaceChildren(...H.list.map((e,i)=>h("button",{"aria-current":i===H.at?"true":null,class:i>H.at?"fut":"",onclick:()=>KL.jump(i)},h("span",{},e.label[0]),h("b",{},cut(e.label[1]||"",30)))).reverse())
}

/* ---------- paleta de comandos ---------- */
function commands(){
  const A=[],add=(n,g,run,k)=>A.push({n,g,run,k});
  for(const l of LAYERS)add(t("Editar ","Edit ")+t(...l.n).toLowerCase(),t("Ir a","Go to"),()=>go(l.id));
  for(const id of ["share","png","fileSave","fileOpen","wizard","tester","random","macro","replay","saveView","recallView","cpFix","cpRand","cpInvert","cpSwap","packPhoto"])add(C[id].name,t("Acción","Action"),C[id].run);
  add(t("Guardar build","Save build"),t("Acción","Action"),KL.builds.save,"Ctrl S");add(t("Deshacer","Undo"),t("Acción","Action"),KL.undo,"Ctrl Z");add(t("Rehacer","Redo"),t("Acción","Action"),KL.redo,"Ctrl Mayús Z");
  add(t("Activar o quitar el sonido","Toggle sound"),t("Acción","Action"),KL.sound.toggle);add(t("Ficha, compra y drivers","Specs, shops and drivers"),t("Acción","Action"),spec);add(KL.en()?"Cambiar a español":"Switch to English",t("Acción","Action"),()=>document.querySelector(`[data-setlang=${KL.en()?"es":"en"}]`).click());
  for(const [n,ids] of KL.keysets())add(t("Seleccionar ","Select ")+n,t("Selección","Selection"),()=>{go("keys");KL.select(ids)});
  for(const o of $("#camSel").options)if(o.value!=="settings")add(o.textContent,t("Cámara","Camera"),()=>KL.cam(o.value));
  for(const c of Object.values(C))if((c.type==="select"||c.type==="seg")&&!["cType","cHousing","strikeKind","cpScheme"].includes(c.id)&&!c.hidden())for(const o of c.options())add(c.name+": "+o.l,t("Ajuste","Setting"),()=>c.set(o.v));
  for(const c of Object.values(C))if(c.type==="check"&&!c.hidden())add(c.name,t("Interruptor","Toggle"),()=>c.set(!c.get()));
  KL.builds.list().forEach(b=>add(b.name,t("Build guardado","Saved build"),()=>KL.builds.load(b.i)));
  for(const id of ["board","switches","caps"])for(const i of L(id).items())add(i.n+(id==="caps"?"":" · "+i.m),t(...L(id).n),()=>{go(id);i.run()});
  return A
}
function palette(){
  const C0=commands(),inp=h("input",{type:"text",placeholder:t("Busca un switch, un ajuste o una acción","Find a switch, a setting or an action"),"aria-label":t("Paleta de comandos","Command palette"),role:"combobox","aria-expanded":"true"}),list=h("ul",{role:"listbox"});let at=0,res=[];
  const norm=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");C0.forEach(c=>c.x=norm(c.n+" "+c.g));
  const close=()=>{els.pal.hidden=true;els.palB.focus()};
  const run=c=>{els.pal.hidden=true;c.run()};
  function draw(){const q=norm(inp.value).split(/\s+/).filter(Boolean);res=C0.filter(c=>q.every(w=>c.x.includes(w))).sort((a,b)=>q.length?(b.x.startsWith(q[0])-a.x.startsWith(q[0]))||a.n.length-b.n.length:0).slice(0,60);at=Math.min(at,res.length-1);
    list.replaceChildren(...(res.length?res.map((c,i)=>h("li",{role:"option","aria-selected":String(i===at),onclick:()=>run(c),onpointermove:()=>{if(at!==i){at=i;hl()}}},h("b",{},c.n),h("span",{},c.k||c.g))):[h("li.none",{},t("Sin resultados.","No results."))]))}
  const hl=()=>[...list.children].forEach((e,i)=>e.setAttribute("aria-selected",String(i===at)));
  inp.oninput=()=>{at=0;draw()};inp.onkeydown=e=>{const d={ArrowDown:1,ArrowUp:-1}[e.key];if(d){e.preventDefault();at=(at+d+res.length)%res.length;hl();list.children[at]?.scrollIntoView({block:"nearest"})}else if(e.key==="Enter"&&res[at]){e.preventDefault();run(res[at])}else if(e.key==="Escape"){e.stopPropagation();close()}};
  els.pal.replaceChildren(h("div",{role:"dialog","aria-modal":"true","aria-label":t("Paleta de comandos","Command palette")},inp,list));els.pal.hidden=false;els.pal.onclick=e=>{if(e.target===els.pal)close()};draw();inp.focus()
}
function spec(){
  const b=h("div.body",{},h("dl",{},KL.spec().flatMap(r=>[h("dt",{},r.k),h("dd",{},r.v)])));KL.extras(b);
  if(KL.en())b.querySelectorAll("small,h4,summary b,summary small,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)});
  els.pal.replaceChildren(h("div.spec",{role:"dialog","aria-modal":"true","aria-label":st.name},h("header",{},h("h2",{},st.name),h("button.bt",{onclick:()=>{els.pal.hidden=true}},t("Cerrar","Close"))),b));els.pal.hidden=false;els.pal.onclick=e=>{if(e.target===els.pal)els.pal.hidden=true};els.pal.querySelector("button").focus()
}

/* ---------- disposición de paneles ---------- */
const DEF={left:["lib"],right:["insp","hist"],wl:286,wr:300,hb:304,hide:[]};
let ui;
const saveUI=()=>store.set("keeblab-ui3",ui);
function dock(){
  const P={lib:els.lib,insp:els.inspP,hist:els.histP};
  for(const s of ["left","right"]){els[s].replaceChildren(...ui[s].filter(p=>!ui.hide.includes(p)).map(p=>P[p]));els[s].hidden=!els[s].childElementCount}
  els.bottom.hidden=ui.hide.includes("grid");
  app.style.setProperty("--wl",ui.wl+"px");app.style.setProperty("--wr",ui.wr+"px");app.style.setProperty("--hb",ui.hb+"px");
  els.tog.forEach(b=>b.setAttribute("aria-pressed",String(!ui.hide.includes(b.dataset.p))));layout()
}
function split(side){
  const e=h("div.split."+side,{role:"separator",tabindex:0,"aria-label":t("Cambiar el tamaño del panel","Resize panel"),"aria-orientation":side==="b"?"horizontal":"vertical"});let p;
  const set=v=>{if(side==="b")ui.hb=Math.max(120,Math.min(app.clientHeight*.6,v));else ui["w"+side]=Math.max(210,Math.min(560,v));dock()};
  e.onpointerdown=ev=>{e.setPointerCapture(ev.pointerId);p={x:ev.clientX,y:ev.clientY,v:side==="b"?ui.hb:ui["w"+side]}};
  e.onpointermove=ev=>{if(p)set(p.v+(side==="l"?ev.clientX-p.x:side==="r"?p.x-ev.clientX:p.y-ev.clientY))};e.onpointerup=()=>{p=null;saveUI()};
  e.onkeydown=ev=>{const d={ArrowLeft:-1,ArrowUp:-1,ArrowRight:1,ArrowDown:1}[ev.key];if(d){ev.preventDefault();set((side==="b"?ui.hb:ui["w"+side])+d*20*(side==="l"?1:-1));saveUI()}};return e
}
function panel(id,title,extra,...body){
  const T0=h("h3",{},title),p=h("section.pan",{data:{p:id}},h("header",{draggable:!mob(),title:t("Arrastra para mover el panel de lado","Drag to move the panel to the other side"),ondragstart:e=>{dragged={panel:id};e.dataTransfer.setData("text/plain",id);app.dataset.dragp=1},ondragend:()=>{delete app.dataset.dragp}},T0,extra,h("button.x",{"aria-label":t("Ocultar panel","Hide panel"),onclick:()=>toggle(id)},"×")),...body);return [p,T0]
}
const toggle=id=>{const i=ui.hide.indexOf(id);i<0?ui.hide.push(id):ui.hide.splice(i,1);saveUI();dock()};
function layout(){if(!els.view)return;const a=app.getBoundingClientRect(),v=els.view.getBoundingClientRect();if(v.width)KL.inset({top:v.top-a.top+38,left:v.left-a.left+10,right:a.right-v.right+10,bottom:a.bottom-v.bottom+30})}

let sayT;const say=m=>{els.say.textContent=m;els.say.dataset.on=1;clearTimeout(sayT);sayT=setTimeout(()=>{els.say.dataset.on=0},3600)};
function go(id,quiet){
  const l=L(id);if(layer!==id||KL.sel.size&&id!=="keys")KL.select([]);layer=id;if(id==="keys"&&!artSheet.img)KL.artReady(()=>{if(app.isConnected&&layer==="keys")library(1)});
  if(l.view&&st.view!==l.view){st.view=l.view;if(l.view==="caps")capsAnim();render()}
  if(!K3.cmp&&!quiet)KL.cam(l.cam);app.dataset.layer=id;grid();library();inspect();if(mob())els.app2.dataset.open=quiet?"":"1";tool(id==="keys"&&!mob()?"select":"orbit")
}
function tool(v){KL.tool=v;els.tools.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.t===v)));app.dataset.tool=v}
function top(){
  const p=KL.price();els.price.textContent="≈ "+KL.eur(p.total);els.snd.setAttribute("aria-pressed",String(KL.sound.on));els.vw.forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.v===(b.dataset.k==="view"?st.view:st.mode))));
  const bad=KL.conflicts();els.stat.textContent=KL.count()+t(" teclas · "," keys · ")+st.sw.name+" · "+(bad.length?bad[0]:swCompat(st.sw)?t("Todo encaja","Everything fits"):t("El switch no es compatible con la PCB","The switch does not fit the PCB"));
  if(els.cam.options.length!==$("#camSel").options.length)els.cam.replaceChildren(new Option(t("Cámara","Camera"),""),...[...$("#camSel").options].filter(o=>o.value!=="settings").map(o=>new Option(o.textContent,o.value)));els.cam.value=K3.view||"";if(els.cam.selectedIndex<0)els.cam.selectedIndex=0
}
function marks(){
  const A=app.getBoundingClientRect();let s="";
  for(const id of KL.sel){const p=KL.keyShape(id);if(p)s+=`<polygon points="${p.map(([x,y])=>(x-A.left)+","+(y-A.top)).join(" ")}"/>`}
  if(mq)s+=`<rect x="${Math.min(mq.x0,mq.x1)-A.left}" y="${Math.min(mq.y0,mq.y1)-A.top}" width="${Math.abs(mq.x1-mq.x0)}" height="${Math.abs(mq.y1-mq.y0)}"/>`;
  if(els.over.k!==s){els.over.k=s;els.over.innerHTML=s}
}
/* Ayuda en una línea: explica lo que hay bajo el ratón, para quien empieza. */
const HELP={plat:["La placa electrónica. Hot-swap: los switches se cambian sin soldar.","The circuit board. Hot-swap means you change switches without soldering."],profile:["La forma de la tecla vista de lado. Cherry es baja; SA es alta y redondeada.","The key shape from the side. Cherry is low; SA is tall and rounded."],capMat:["PBT es mate y áspero. ABS es liso y coge brillo con el uso.","PBT is matte and textured. ABS is smooth and gets shiny over time."],
  std:["ISO tiene el Enter en L invertida, como los teclados españoles. ANSI lo tiene alargado.","ISO has an L-shaped Enter. ANSI has a wide one."],acMount:["Cómo se sujeta la placa dentro de la carcasa. Gasket: sobre juntas blandas.","How the plate sits in the case. Gasket: on soft strips."],acFoam:["Las espumas quitan eco y agudos.","Foam removes echo and high frequencies."],acLube:["Un switch lubricado roza menos y suena más limpio.","A lubed switch has less friction and sounds cleaner."],legStyle:["Retroiluminadas: la letra deja pasar la luz del LED.","Shine-through legends let the LED light pass."],stab:["Atornillados a la PCB suelen sonar mejor; los clip-in se montan sin herramientas.","Screw-in ones usually sound better; clip-in ones need no tools."]};

UI.define(3,{css:CSS,fonts:FONTS,floor:0,
skin:`:root{color-scheme:light;--bg:#a6a6a3;--panel:#bdbdba;--panel2:#d0d0cd;--line:#8b8b88;--txt:#121212;--mut:#3e3e3c;--acc:#121212;--accTxt:#fff;--sel:#cfcfcc}html[data-ui="3"] body{font-family:Sesion,sans-serif;font-stretch:85%}`,
mount(a,x){
  app=a;io=x;Object.assign(CMP_COL,["#111111","#b3261e"]);els={};ui={...KL.clone(DEF),...store.get("keeblab-ui3",{})};if(innerWidth<1300&&!store.get("keeblab-ui3",0))ui.hide=["hist"];if(innerHeight<840&&ui.hb>260)ui.hb=252;if(innerWidth<1200){ui.wl=230;ui.wr=250}
  const S=KL.S();if(S>1&&!store.get("keeblab-ui3",0)){ui.wl=Math.round(320*S);ui.wr=Math.round(330*S);ui.hb=Math.round(320*S)}
  els.over=h("svg.over",{"aria-hidden":"true"});els.view=h("div.view");
  els.q=h("input",{type:"search",placeholder:t("Buscar en esta capa","Search this layer"),"aria-label":t("Buscar en esta capa","Search this layer"),oninput:e=>{lib.q=e.target.value;library()}});
  els.filters=h("div.filters");els.sorts=h("div.sorts");els.list=h("div.list",{role:"listbox","aria-label":t("Biblioteca","Library")});
  [els.lib,els.libT]=panel("lib",t("Biblioteca","Library"),null,els.q,els.filters,els.sorts,els.list);
  els.insp=h("div.insp");[els.inspP,els.inspT]=panel("insp","",null,els.insp);
  els.hist=h("div.hist");[els.histP]=panel("hist",t("Historial","History"),null,els.hist);
  els.left=h("aside.dock.l",{"aria-label":t("Panel izquierdo","Left panel")});els.right=h("aside.dock.r",{"aria-label":t("Panel derecho","Right panel")});
  for(const s of ["left","right"]){els[s].ondragover=e=>{if(dragged?.panel)e.preventDefault()}}
  els.grid=h("div.grid");els.bottom=h("section.bottom",{"aria-label":t("Sesión: builds por columnas","Session: builds as columns")},els.grid);
  els.undo=h("button",{onclick:KL.undo,title:"Ctrl+Z"},t("Deshacer","Undo"));els.redo=h("button",{onclick:KL.redo,title:t("Ctrl+Mayús+Z","Ctrl+Shift+Z")},t("Rehacer","Redo"));
  els.tools=[["orbit",t("Girar","Orbit")],["select",t("Seleccionar","Select")]].map(([v,n])=>h("button",{data:{t:v},onclick:()=>tool(v)},n));
  els.vw=[["view","caps","Keycaps"],["view","switches","Switches"],["mode","3d","3D"],["mode","2d",t("Plano","Flat")]].map(([k,v,n])=>h("button",{data:{k,v},onclick:()=>C[k].set(v)},n));
  els.cam=h("select",{"aria-label":t("Cámara","Camera"),onchange:e=>e.target.value&&KL.cam(e.target.value)});
  els.snd=h("button",{onclick:()=>{KL.sound.toggle();top()}},t("Sonido","Sound"));els.price=h("button.price",{onclick:spec,title:t("Ver ficha y compra","Specs and shops")});
  els.palB=h("button.palb",{onclick:palette},t("Buscar cualquier cosa","Search anything"),h("kbd",{},"Ctrl K"));
  els.tog=[["lib",t("Biblioteca","Library")],["insp","Inspector"],["hist",t("Historial","History")],["grid",t("Sesión","Session")]].map(([p,n])=>h("button",{data:{p},onclick:()=>toggle(p)},n));
  els.stat=h("span");els.say=h("span.say",{role:"status"});els.help=h("span.help");els.pal=h("div.pal",{hidden:true});
  els.tabs=h("div.mtabs",{},[["lib",t("Elegir","Choose")],["insp",t("Ajustar","Adjust")]].map(([k,n])=>h("button",{data:{k},onclick:()=>{els.app2.dataset.tab=k}},n)),h("button.close",{onclick:()=>{els.app2.dataset.open=""}},t("Cerrar","Close")));
  els.app2=h("div.work",{data:{tab:"lib"}},h("header.top",{},h("b.mark",{},"KeebLab"),h("div.gr",{},els.undo,els.redo),h("div.gr.tools",{},els.tools),h("div.gr.vw",{},els.vw),els.cam,h("div.gr",{},els.snd),h("span.sp"),els.palB,h("div.gr.pn",{},els.tog),els.price),
    els.left,split("l"),els.view,split("r"),els.right,split("b"),els.bottom,els.tabs,h("footer.status",{},els.help,els.say,h("span.sp"),els.stat));
  app.append(h("slot",{name:"stage"}),els.over,els.app2,els.pal);
  io.listen(app,"dragover",e=>{if(dragged?.panel)e.preventDefault()});io.listen(app,"drop",e=>{const p=dragged?.panel;if(!p)return;e.preventDefault();dragged=null;const s=e.clientX<innerWidth/2?"left":"right";ui.left=ui.left.filter(x=>x!==p);ui.right=ui.right.filter(x=>x!==p);ui[s].push(p);saveUI();dock()});
  io.listen(app,"pointerover",e=>{const c=e.target.closest?.("[data-c],[data-info],[data-l]");if(!c)return;const id=c.dataset.info||c.dataset.l,m=id?L(id)?.info:HELP[c.dataset.c];els.help.textContent=m?t(...m):""});
  io.listen(app,"keydown",e=>{const i=e.target.closest?.(".it");if(i){const A=[...els.list.querySelectorAll(".it")],n=A[A.indexOf(i)+({ArrowDown:1,ArrowUp:-1}[e.key]||0)];if(n&&n!==i){e.preventDefault();n.focus()}else if(e.key===" "&&layer==="switches"){}}
    const c=e.target.closest?.(".clip");if(c){const col=c.parentNode,cols=[...els.grid.querySelectorAll(".col")],r=[...col.querySelectorAll(".clip")].indexOf(c),d={ArrowRight:[1,0],ArrowLeft:[-1,0],ArrowDown:[0,1],ArrowUp:[0,-1]}[e.key];if(d){const n=cols[cols.indexOf(col)+d[0]]?.querySelectorAll(".clip")[r+d[1]];if(n){e.preventDefault();n.focus()}}}});
  io.listen(window,"keydown",e=>{const typing=e.composedPath()[0].matches?.("input:not([type=range]):not([type=checkbox]),select,textarea"),m=e.ctrlKey||e.metaKey;
    if(m&&e.code==="KeyK"){e.preventDefault();palette()}else if(m&&e.code==="KeyS"){e.preventDefault();KL.builds.save()}
    else if(m&&!typing&&e.code==="KeyZ"){e.preventDefault();e.shiftKey?KL.redo():KL.undo()}else if(m&&!typing&&e.code==="KeyA"){e.preventDefault();go("keys");KL.select(KL.keys().map(k=>k.id))}
    else if(e.key==="Escape"){if(!els.pal.hidden)els.pal.hidden=true;else if(KL.sel.size)KL.select([]);else if(K3.cmp)stopCmp();else els.app2.dataset.open=""}
    else if((e.key==="Delete"||e.key==="Backspace")&&KL.sel.size&&!typing){e.preventDefault();KL.paint({erase:1})}},true);
  const ro=new ResizeObserver(()=>{app.dataset.mob=mob();layout()});ro.observe(app);ro.observe(els.view);io.on(()=>ro.disconnect());
  app.dataset.mob=mob();dock();top();history();requestAnimationFrame(()=>go(layer,mob()))
},
render(){top();grid();library(1);const k=KL.sel.size+layer+(K3.cmp?1:0)+(layer==="caps"?st.themeName:layer==="switches"?st.sw.name:layer==="board"?st.name:"")+(KL.sel.size?JSON.stringify(st.keyOv[[...KL.sel][0]]):"");if(k!==inspect.key)inspect();else syncInsp()},
frame(){marks()},select(){inspect();marks();if(layer==="keys")library(1)},area(r){mq=r;marks()},
pick({hit,add}){if(K3.cmp){if(hit?.side!=null)KL.cmp.side(hit.side);return}
  if(!hit){if(!add)KL.select([]);return}
  if(hit.key&&hit.part==="key"){if(!["keys","caps"].includes(layer)&&KL.tool!=="select"){go("caps",1);return}if(layer!=="keys")go("keys",mob());KL.select(hit.key,add?"toggle":"set")}
  else go(hit.part==="switch"?"switches":hit.part==="case"||hit.part==="base"?"case":"board",1)},
history(){history()},builds(){grid()},toast(m){say(m)}
});
