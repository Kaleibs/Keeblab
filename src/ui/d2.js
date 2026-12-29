/* 02 · Plató. El teclado llena la pantalla y no hay menú: las etiquetas cuelgan de las piezas.
   Tocar una pieza lleva la cámara hasta ella y saca su bandeja de muestras; al volver, todo desaparece. */
const {t,T,h,ctls:C,group}=KL;
let app,io,els={},part=null,tab="s",filter="",query="",live=[],idleT,keyPop=null;
const mob=()=>innerWidth<760||innerHeight<500&&innerWidth<960,tall=()=>innerHeight>innerWidth*1.15;
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+"…":s;

/* ---------- piezas ---------- */
const swatch=c=>h("span.sq",{style:{background:c}});
const SIZE=[["40","40 %"],["60","60 %"],["65","65 %"],["75","75 %"],["tkl","TKL"],["98","98 %"],["100","100 %"]];
const PARTS={
  board:{n:["Teclado","Keyboard"],cam:"iso",view:"caps",set:["board"],value:()=>st.name,wide:1,search:1,
    filters:()=>SIZE.map(([v,n])=>[v,n]),start:()=>st.size.replace(/[ks]$/,""),
    items:()=>KL.boards().filter(b=>query||b.size.replace(/[ks]$/,"")===filter).map(b=>({k:b.key,n:b.model,s:b.brand+" · "+KL.eur(b.price),pic:()=>KL.planSVG(KL.plan(b)),on:KL.currentBoard()?.key===b.key,run:()=>KL.applyBoard(b),q:b.name}))},
  caps:{n:["Keycaps","Keycaps"],cam:"desk",view:"caps",set:["caps","packs","colors","palette","print"],value:()=>T(st.themeName),search:1,
    filters:()=>KL.PACK_GROUPS.filter(g=>packList(g[0]).length).map(([g,a,b])=>[g,t(a,b)]),start:()=>KL.packs().find(KL.isPack)?.g||"a",
    items:()=>KL.packs().filter(p=>query||p.g===filter).map(p=>({k:p.key,n:p.name,s:p.price?"≈ "+KL.eur(p.price):p.mat,pic:()=>KL.packSVG(p.th,{grad:p.grad,rows:2}),on:KL.isPack(p),run:()=>KL.setPack(p),q:p.id,del:p.g==="m"?()=>KL.removePack(p):null}))},
  switches:{n:["Switches","Switches"],cam:"macro",view:"switches",set:["switches","stabs","acoustic","record","custom"],value:()=>st.sw.name,search:1,
    filters:()=>TYPE_FILTERS.filter(f=>f[0]!=="all").map(([v,n])=>[v,T(n)]),start:()=>TYPE_FILTERS.find(f=>f[0]!=="all"&&KL.isType(st.sw,f[0]))?.[0]||"L",
    items:()=>KL.switches().filter(s=>query||KL.isType(s,filter)).sort((a,b)=>swCompat(b)-swCompat(a)).map(s=>({k:s.key,n:s.name,s:s.brand+(s.force?" · "+nES(s.force)+" gf":""),pic:()=>KL.switchSVG(s,{ink:"currentColor",sw:.4}),on:KL.isSw(s),off:!swCompat(s),run:()=>KL.setSwitch(s),q:s.key+" "+T(TYPES[s.type]),hear:s}))},
  case:{n:["Carcasa","Case"],cam:"skim",view:"caps",set:["shell","rgb"],value:()=>T(MATERIALS[st.material].n)+" · "+T(colorName(st.caseColor)),
    filters:()=>[...(KL.caseFinishes().length?[["fab",t("De fábrica","Factory")]]:[]),...C.material.options().map(o=>[o.v,o.l])],start:()=>st.material,
    items(){if(filter==="fab")return KL.caseFinishes().map((f,i)=>({k:"f"+i,n:f.name,s:T(MATERIALS[f.mat].n),mat:[f.color,f.mat],on:f.on,run:f.run}));
      return KL.caseColors().map(c=>({k:filter+c.color,n:c.name,s:C.material.options().find(o=>o.v===filter)?.l,mat:[c.color,filter],on:c.on&&st.material===filter,run(){st.material=filter;st.caseColor=c.color;fadeAnim();render()}}))}},
  base:{n:["Base y peso","Underside"],cam:"bottom",view:"caps",set:["detail"],value:()=>C.w.text(),
    filters:()=>C.w.options().map(o=>[o.v,o.l]),start:()=>st.look.w,
    items:()=>(filter==="none"?[{v:"mirror",l:t("Sin peso","No weight")}]:C.wf.options()).map(o=>({k:filter+o.v,n:o.l,s:C.w.options().find(x=>x.v===filter).l,mat:[{mirror:"#d9dde0",brushed:"#aeb3b7",pvd:"#2c2e33",colored:st.caseColor}[o.v],o.v==="brushed"?"alu":"brass"],on:st.look.w===filter&&(filter==="none"||st.look.wf===o.v),run(){st.look.w=filter;st.look.wf=o.v;st.customBase=true;render()}}))},
  usb:{n:["USB-C","USB-C"],cam:"port",view:"caps",set:[],value:()=>C.u.text(),items:()=>C.u.options().map(o=>({k:o.v,n:o.l,word:1,on:st.look.u===o.v,run(){C.u.set(o.v);setTimeout(()=>KL.cam("port"),350)}}))},
  screen:{n:["Pantalla","Screen"],at:"screen",view:"caps",set:[],value:()=>C.screen.text(),items:()=>C.screen.options().map(o=>({k:o.v,n:o.l,word:1,on:st.screen===o.v,run:()=>C.screen.set(o.v)})).concat([{k:"up",n:t("Subir una imagen…","Upload an image…"),word:1,run:()=>C.scrFile.run()}])},
  light:{n:["Luz y escenario","Light and set"],cam:"iso",set:["light","camera"],value:()=>C.bg.text(),
    filters:()=>[["bg",t("Escenario","Set")],["look",t("Luz","Light")],["cam",t("Cámara","Camera")]],start:()=>"bg",
    items(){if(filter==="look")return KL.lightLooks().map(l=>({k:"l"+l.i,n:l.name,word:1,run:l.run}));
      if(filter==="cam")return [...$("#camSel").options].filter(o=>o.value!=="settings").map(o=>({k:o.value,n:o.textContent,word:1,on:K3.view===o.value,run(){KL.cam(o.value);setTimeout(tray,20)}})).concat(KL.focusSpots().map(f=>({k:"f"+f.name,n:f.name,word:1,run:f.run})));
      return BGS.map((b,i)=>({k:"b"+i,n:i?T(b[0]):t("Plató neutro","Neutral set"),scene:i?[b[1],b[2]]:null,on:st.bg===i,run(){C.bg.set(i)}}))}},
  more:{n:["Guardar y compartir","Save and share"],cam:"iso",set:["file","tools","view"],value:()=>"",
    filters:()=>[["b",t("Builds guardados","Saved builds")],["h",t("Cambios","Changes")]],start:()=>"b",
    items(){if(filter==="h")return KL.hist.list.map((e,i)=>({k:"h"+i,n:e.label[1]||e.label[0],s:e.label[0],pic:()=>KL.planSVG(KL.planOf(e.state)),on:i===KL.hist.at,run:()=>KL.jump(i)})).reverse();
      return [{k:"new",n:t("Guardar este","Save this one"),s:st.name,pic:()=>KL.planSVG(KL.planOf(st)),run:KL.builds.save}].concat(KL.builds.list().map(b=>({k:"b"+b.i,n:b.name,s:SIZES[b.state.size].c,pic:()=>KL.planSVG(KL.planOf(b.state)),on:b.name===st.name,run:()=>KL.builds.load(b.i),del:()=>KL.builds.remove(b.i)})))}},
  compare:{n:["Comparar","Compare"],cam:"top",set:[],value:()=>"",search:1,
    filters:()=>[["a","A · "+cut(cmpInfo(CMP.a)?.name||"",18)],["b","B · "+cut(cmpInfo(CMP.b)?.name||"",18)]],start:()=>"b",
    items:()=>[{k:"cur",n:t("Tu build actual","Your current build"),s:st.name,pic:()=>KL.planSVG(KL.planOf(st)),q:st.name},...KL.builds.list().map(b=>({k:"sv:"+b.i,n:b.name,s:t("Guardado","Saved"),pic:()=>KL.planSVG(KL.planOf(b.state)),q:b.name})),...KL.boards().map(b=>({k:b.key,n:b.model,s:b.brand+" · "+KL.eur(b.price),pic:()=>KL.planSVG(KL.plan(b)),q:b.name}))].map(i=>({...i,on:CMP[filter]===i.k,run(){CMP[filter]=i.k;KL.cmp.start(CMP.a,CMP.b);tray()}}))}
};
/* Etiquetas en reposo: ancla en el modelo y sitio en el margen. */
const TAGS=[["caps","q","l",.2],["switches","caps","l",.46],["case","case","l",.74],["screen","screen","r",.12],["knob","knob","r",.12],["usb","usb","r",.3],["base","base","r",.72]];

/* ---------- escena ---------- */
function scene(){
  const b=BGS[st.bg],own=!st.bg,dark=own?lum(st.caseColor)>.34:lum(b[1])<.42;
  app.style.setProperty("--set",own?(dark?"linear-gradient(#232324,#333334 46%,#4b4a4a)":"linear-gradient(#a3a29e,#c4c3be 46%,#dddbd5)"):`linear-gradient(${b[1]},${b[2]})`);
  app.dataset.dark=dark;
}

/* ---------- etiquetas colgadas ---------- */
const smooth={};
function tags(){
  const svg=els.lines,A=app.getBoundingClientRect();let s="";
  if(!part&&!K3.cmp&&!els.boxOpen){
    for(const e of els.tags){
      const [id,at,side,y]=e.tag,p=KL.anchor(at);
      if(!p){e.hidden=true;continue}e.hidden=false;
      const x=p.x-A.left,yy=p.y-A.top;
      if(mob()){e.style.transform=`translate(${x}px,${yy}px)`;continue}
      const w=e.offsetWidth,hh=A.height,ty=Math.round(hh*(.1+y*.8)),lx=side==="l"?w+els.edge+12:A.width-w-els.edge-12;
      e.style.transform=`translate(${side==="l"?els.edge:A.width-w-els.edge}px,${ty}px)`;
      s+=`<path d="M${lx} ${ty+12}H${side==="l"?Math.min(lx+36,x):Math.max(lx-36,x)}L${x.toFixed(1)} ${yy.toFixed(1)}"/><circle cx="${x.toFixed(1)}" cy="${yy.toFixed(1)}" r="3.500"/>`
    }
  }
  for(const id of KL.sel){const p=KL.keyShape(id);if(p)s+=`<polygon points="${p.map(([x,y])=>(x-A.left)+","+(y-A.top)).join(" ")}"/>`}
  if(els.area){const a=els.area;s+=`<rect x="${Math.min(a.x0,a.x1)-A.left}" y="${Math.min(a.y0,a.y1)-A.top}" width="${Math.abs(a.x1-a.x0)}" height="${Math.abs(a.y1-a.y0)}"/>`}
  if(K3.cmp&&K3.pair)els.ab.forEach((e,i)=>{const b=K3.pair[i].worldBox;if(!b)return;const p=KL.toScreen(new THREE.Vector3(b.min.x,b.min.y,b.max.z));e.style.transform=`translate(${p.x-A.left}px,${p.y-A.top+10}px)`});
  if(svg.k!==s){svg.k=s;svg.innerHTML=s}
}
function syncTags(){
  for(const e of els.tags){const P=PARTS[e.tag[0]];const v=e.tag[0]==="knob"?t("Rueda","Knob"):P.value();e.lastChild.textContent=cut(String(v||""),26);if(e.tag[0]==="screen"&&!hasScreen())e.hidden=true}
}

/* ---------- controles de ajuste ---------- */
function ctl(c){
  let sync,el;
  if(c.type==="seg"||c.type==="select"&&c.options().length<=5){
    const box=h("div.words",{role:"radiogroup","aria-label":c.name});
    sync=()=>{const v=String(c.get());box.replaceChildren(...c.options().map(o=>h("button",{role:"radio","aria-checked":String(o.v===v),onclick:()=>c.set(o.v)},o.l)))};el=h("div.f",{},h("h4",{},c.name),box)
  }else if(c.type==="select"){const s=h("select",{"aria-label":c.name,onchange:e=>c.set(e.target.value)});sync=()=>{s.replaceChildren(...c.options().map(o=>new Option(o.l,o.v)));s.value=c.get()};el=h("div.f",{},h("h4",{},c.name),s)}
  else if(c.type==="check"){const b=h("button.tog",{role:"switch",onclick:()=>c.set(!c.get())},h("span",{},c.name),h("i"));sync=()=>b.setAttribute("aria-checked",c.get());el=h("div.f",{},b)}
  else if(c.type==="color"){const i=h("input",{type:"color","aria-label":c.name,oninput:e=>c.set(e.target.value,false),onchange:e=>c.set(e.target.value)}),b=h("span.dot"),v=h("small");sync=()=>{i.value=c.get();b.style.background=c.get();v.textContent=c.get().toUpperCase()};el=h("label.f.col",{},b,h("span",{},c.name,v),i)}
  else if(c.type==="range"||c.type==="number"){const i=h("input",{type:"range",min:c.min,max:c.max,step:c.stepBy,"aria-label":c.name,oninput:e=>{c.set(e.target.value);sync()}}),v=h("small");sync=()=>{const g=+c.get();i.value=g||(c.id==="f"?21:c.id==="a"?6:0);v.textContent=c.type==="number"&&!g?t("De serie","Stock"):String(c.get()).replace(".",I18N.dec);i.style.setProperty("--p",(i.value-c.min)/(c.max-c.min)*100+"%")};el=h("label.f",{},h("h4",{},c.name,v),i)}
  else if(c.type==="text"){const i=h("input.tx",{type:"text",oninput:e=>c.set(e.target.value)});sync=()=>{if(app.getRootNode().activeElement!==i)i.value=c.get();i.placeholder=c.placeholder()};el=h("label.f",{},h("h4",{},c.name),i)}
  else{const b=h("button.act",{onclick:()=>c.run()},c.name);sync=()=>{b.textContent=c.name;b.disabled=c.disabled()};el=h("div.f.a",{},b)}
  return {c,el,sync}
}
const TITLES={board:["Distribución","Layout"],shell:["Forma","Shape"],detail:["Detalles","Details"],rgb:["RGB","RGB"],switches:["PCB","PCB"],stabs:["Estabilizadores","Stabilizers"],acoustic:["Acústica","Acoustics"],record:["Tu grabación","Your recording"],custom:["Añadir un switch","Add a switch"],
  colors:["Colores","Colours"],palette:["Paletas","Palettes"],print:["Degradado y estampado","Gradient and pattern"],caps:["Perfil y leyendas","Profile and legends"],packs:["Tus packs","Your packs"],light:["Luz","Light"],camera:["Cámara","Camera"],file:["Compartir","Share"],tools:["Herramientas","Tools"],view:["Visor","Viewer"]};
function settings(){
  live=[];const box=h("div.set");
  for(const g of PARTS[part].set){const L=group(g).map(ctl);live.push(...L);box.append(h("section",{},h("h3",{},t(...TITLES[g])),L.map(w=>w.el)))}
  if(part==="caps"){const n=KL.novelties();if(n&&n.slots.length)box.prepend(h("section.nov",{},h("h3",{},t("Teclas alternativas del pack","Pack alternates")),h("select",{"aria-label":t("Tecla","Key"),onchange:e=>{KL.novelties(e.target.value);tray()}},n.slots.map(o=>h("option",{value:o.v,selected:o.v===n.slot},o.l))),h("div.thumbs",{},n.items.filter(i=>i.fits).map(i=>h("button",{title:i.name,"aria-label":i.name,"aria-pressed":String(i.on),html:i.html,onclick:i.run}))),n.canReset&&h("button.act",{onclick:n.reset},t("Volver a la del pack","Restore pack key"))))}
  if(part==="more")box.append(h("section",{},h("h3",{},t("Idioma","Language")),h("button.act",{onclick:()=>document.querySelector(`[data-setlang=${KL.en()?"es":"en"}]`).click()},KL.en()?"Español":"English")),h("section",{},h("h3",{},t("Ficha","Spec sheet")),h("button.act",{onclick:()=>box2("spec")},t("Ficha, compra y drivers","Specs, shops and drivers"))));
  if(part==="switches")box.prepend(h("section",{},h("h3",{},t("Escuchar","Listen")),h("button.act",{onclick:()=>KL.sound.hear()},t("Una pulsación","One keystroke")),h("button.act",{onclick:()=>KL.sound.phrase()},t("Teclear una frase","Type a phrase")),h("button.act",{onclick:()=>C.macro.run()},t("Ver el mecanismo","See the mechanism")),h("p",{},KL.sound.build())));
  syncSet();return box
}
function syncSet(){for(const w of live){w.el.hidden=w.c.hidden();if(!w.el.hidden)w.sync()}}

/* ---------- bandeja ---------- */
let pics;
function tray(keep){
  const P=PARTS[part],box=els.tray;if(!P)return;
  const old=box.querySelector(".reel"),x=old?.scrollLeft||0;
  const fs=P.filters?.()||[];if(fs.length&&!fs.some(f=>f[0]===filter))filter=fs[0][0];
  els.title.replaceChildren(h("h2",{},t(...P.n)),h("p",{},part==="switches"?h("span",{},st.sw.brand+" "+st.sw.name," · ",T(TYPES[st.sw.type]),st.sw.force?" · "+nES(st.sw.force)+" gf":""," · ",KL.feel(st.sw)):part==="compare"?t("Los dos, a la misma escala.","Both at the same scale."):P.value()));
  const head=h("header",{},h("div.fs",{role:"tablist"},tab==="s"?fs.map(([v,n])=>h("button",{role:"tab","aria-selected":String(v===filter&&!query),onclick:()=>{filter=v;query="";tray()}},n)):null),
    P.search&&tab==="s"&&h("input",{type:"search",value:query,placeholder:t("Buscar","Search"),"aria-label":t("Buscar","Search"),oninput:e=>{query=e.target.value;reel(true)}}),
    P.set.length>0&&h("button.ad",{"aria-pressed":String(tab==="a"),onclick:()=>{tab=tab==="a"?"s":"a";tray();layout()}},tab==="a"?t("Ver muestras","See samples"):t("Ajustes finos","Fine settings")),
    part==="compare"&&["table","shape","audio"].map((k,i)=>h("button.ad",{onclick:()=>box2(k)},[t("Ficha","Specs"),t("Siluetas","Outlines"),t("Sonido","Sound")][i])),
    h("button.done",{onclick:home},t("Hecho","Done")));
  box.replaceChildren(head,tab==="a"?settings():h("div.reel",{role:"listbox",tabindex:-1}));
  if(tab==="s")reel(false,keep?x:null)
}
function reel(typed,x){
  const box=els.tray.querySelector(".reel");if(!box)return;const P=PARTS[part],q=query.trim().toLowerCase();
  let L=P.items();if(q)L=L.filter(i=>(i.q||i.n).toLowerCase().includes(q));
  pics?.disconnect();pics=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const p=e.target;p.innerHTML=p.pic();pics.unobserve(p)}}),{root:box,rootMargin:"0px 400px"});
  if(!L.length){box.replaceChildren(h("p.none",{},q?t(`Nada coincide con «${query}».`,`Nothing matches “${query}”.`):t("Todavía no hay nada aquí.","Nothing here yet.")));return}
  let sel;
  box.replaceChildren(...L.map(i=>{
    const pic=i.word?null:h("span.pic");if(pic){if(i.mat){pic.className="pic mat "+i.mat[1];pic.style.setProperty("--c",i.mat[0])}else if("scene" in i)pic.style.background=i.scene?`linear-gradient(${i.scene[0]},${i.scene[1]})`:"linear-gradient(#a3a29e,#dddbd5)";else{pic.pic=i.pic;pics.observe(pic)}}
    const e=h("button.it"+(i.word?".w":"")+(i.off?".off":""),{role:"option","aria-selected":String(!!i.on),onclick:()=>{els.lastK=i.k;i.run()}},pic,h("b",{},cut(i.n,30)),i.s&&h("small",{},cut(i.s,34)));
    e.dataset.k=i.k;if(i.on)sel=e;
    return i.del?h("span.wrap",{},e,h("button.rm",{"aria-label":t("Borrar ","Delete ")+i.n,onclick:()=>{i.del();tray(1)}},"×")):e}));
  if(x!=null)box.scrollLeft=x;else if(sel&&!typed)box.scrollLeft=(sel.parentNode.classList.contains("wrap")?sel.parentNode:sel).offsetLeft-box.clientWidth/2+sel.offsetWidth/2;
  if(els.lastK&&x!=null&&els.kbd){box.querySelector(`[data-k="${CSS.escape(els.lastK)}"]`)?.focus({preventScroll:true})}
}

/* ---------- entrar y salir de una pieza ---------- */
function enter(id){
  if(id==="knob")id="board";
  const P=PARTS[id],was=part;part=id;tab="s";query="";filter=P.start?.()||"";
  if(id==="compare"){if(!CMP.b||cmpInfo(CMP.b)?.name===cmpInfo(CMP.a)?.name)CMP.b=KL.boards().find(b=>b.model===(st.name.includes("80HE")?"Q1 Pro":"80HE")).key;KL.cmp.start(CMP.a,CMP.b)}
  else if(K3.cmp)KL.cmp.exit();
  if(P.view&&st.view!==P.view){st.view=P.view;if(P.view==="caps")capsAnim();render()}
  if(id!=="caps")KL.select([]);
  app.dataset.part=id;tray();layout();shot();
  if(was!==id)els.tray.querySelector(".done").focus({preventScroll:true})
}
function shot(){
  const P=PARTS[part];if(K3.cmp)return;
  if(!P)return KL.cam(tall()?"tall":"iso");
  if(P.at)return KL.close(P.at==="screen"&&!K3.group?.getObjectByName("control-screen")?"tv":"control-"+P.at,[-.2,.8,1],6);
  KL.cam(P.cam)
}
function home(){
  if(K3.cmp)KL.cmp.exit();part=null;delete app.dataset.part;KL.select([]);
  if(st.view!=="caps"){st.view="caps";capsAnim();render()}
  layout();shot();syncTags();K3.dirty=true
}
function layout(){
  const m=mob();els.edge=m?0:Math.round(innerWidth>1700?64:36);
  const open=!!part,H=open?(m&&!els.pop.hidden?els.pop:els.tray).offsetHeight:0;
  KL.inset(open?{top:m?74:96,bottom:H+(m?6:18),left:m?0:40,right:m?0:40}:m?{top:58,bottom:112,left:14,right:14}:tall()?{top:40,bottom:120,left:178,right:166}:{top:64,bottom:104,left:Math.min(260,innerWidth*.17),right:Math.min(230,innerWidth*.15)})
}

/* ---------- edición sobre la propia tecla ---------- */
function popKey(){
  const p=els.pop,ids=[...KL.sel];if(!ids.length||part!=="caps"&&part){p.hidden=true;return}
  const k=KL.keys().find(k=>k.id===ids[0]);if(!k){p.hidden=true;return}
  const c=capColors(k),A=KL.artisans().filter(a=>!a.wide||k.w>=1.75);
  const col=(n,key,v)=>h("label.col",{},h("span.dot",{style:{background:v}}),h("span",{},n),h("input",{type:"color",value:"#"+hex6(v),"aria-label":n,oninput:e=>{e.target.parentNode.firstChild.style.background=e.target.value},onchange:e=>KL.paint({[key]:e.target.value})}));
  p.replaceChildren(h("header",{},h("b",{},ids.length>1?ids.length+t(" teclas"," keys"):KL.keyName(ids[0])),h("button",{"aria-label":t("Cerrar","Close"),onclick:()=>KL.select([])},"×")),
    h("div.two",{},col(t("Keycap","Keycap"),"cap",c.cap),col(t("Leyenda","Legend"),"leg",c.leg)),
    h("input.tx",{type:"text",maxlength:12,placeholder:t("Texto propio","Custom text"),"aria-label":t("Texto propio","Custom text"),value:st.keyOv[ids[0]]?.txt||"",onchange:e=>KL.paint({txt:e.target.value})}),
    h("div.arts",{},A.map(a=>h("button",{title:a.name,"aria-label":a.name,"aria-pressed":String(st.keyOv[ids[0]]?.art===a.key),html:a.thumb(),onclick:()=>KL.paint({art:a.key})}))),
    h("div.two",{},h("button.act",{onclick:()=>C.artFile.run()},t("Desde una foto…","From a photo…")),h("button.act",{onclick:()=>KL.paint({erase:1})},t("Restaurar","Restore"))));
  p.hidden=false;placePop();if(!artSheet.img)KL.artReady(()=>popKey())
}
function placePop(){
  const p=els.pop;if(p.hidden)return;if(mob()){p.style.transform="";return}
  const s=KL.keyShape([...KL.sel][0]);if(!s)return;const A=app.getBoundingClientRect(),x=s[1][0]-A.left+16,y=(s[0][1]+s[2][1])/2-A.top,w=p.offsetWidth,hh=p.offsetHeight,H=A.height-(part?els.tray.offsetHeight:90);
  p.style.transform=`translate(${Math.round(x+w>A.width-16?s[0][0]-A.left-w-16:x)}px,${Math.round(Math.max(16,Math.min(H-hh-10,y-hh/2)))}px)`
}

/* ---------- fichas a pantalla completa ---------- */
function box2(k){
  const b=els.box,B=h("div.body"),A=cmpInfo(CMP.a),Q=CMP.b&&cmpInfo(CMP.b);els.boxOpen=1;
  b.replaceChildren(h("header",{},h("h2",{},k==="spec"?st.name:A.name+" / "+Q.name),h("button.done",{onclick:closeBox},t("Cerrar","Close"))),B);b.hidden=false;
  if(k==="spec"){B.append(h("dl",{},KL.spec().map(r=>h("div",{},h("dt",{},r.k),h("dd",{},r.v)))));KL.extras(B)}
  else if(k==="audio")KL.cmp.listen(B,A.s,Q.s);
  else{B.innerHTML=k==="table"?KL.cmp.table(A,Q):KL.cmp.shapes(A,Q);B.querySelectorAll("[data-al]").forEach(x=>x.onclick=()=>{CMP.align=x.dataset.al;box2(k)})}
  if(KL.en())B.querySelectorAll("th,td,small,h4,summary b,summary small,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)});
  b.querySelector(".done").focus()
}
function closeBox(){els.box.hidden=true;els.boxOpen=0;stopListening();K3.dirty=true}
let sayT;const say=m=>{els.say.textContent=m;els.say.dataset.on=1;clearTimeout(sayT);sayT=setTimeout(()=>els.say.dataset.on=0,2800)};
function wake(){app.dataset.idle=0;clearTimeout(idleT);if(!mob()&&!RM.matches)idleT=setTimeout(()=>{if(!part&&!els.boxOpen&&!app.getRootNode().activeElement?.matches(":focus-visible"))app.dataset.idle=1},25000)}
function foot(){
  const p=KL.price();if(app.getRootNode().activeElement!==els.name)els.name.value=st.name;
  els.price.textContent=(p.partial?t("Subtotal","Subtotal"):t("Estimación","Estimate"))+" ≈ "+KL.eur(p.total);
  els.snd.setAttribute("aria-pressed",String(KL.sound.on));els.snd.textContent=KL.sound.on?t("Sonido: sí","Sound: on"):t("Sonido: no","Sound: off");
  els.spin.setAttribute("aria-pressed",String(K3.auto));els.undo.disabled=KL.hist.at<1
}

UI.define(2,{css:CSS,fonts:FONTS,floor:0,
skin:`:root{--bg:#1c1c1d;--panel:#242425;--panel2:#303032;--line:#4a4a4d;--txt:#f3f2ef;--mut:#b4b3b0;--acc:#f3f2ef;--accTxt:#1a1a1a;--sel:#3a3a3c}html[data-ui="2"] body{font-family:Plato,sans-serif}`,
mount(a,x){
  app=a;io=x;part=null;Object.assign(CMP_COL,["#d7d4cc","#e8553a"]);els={edge:36};
  els.lines=h("svg.lines",{"aria-hidden":"true"});
  els.tags=TAGS.map(g=>{const e=h("button.tag",{onclick:()=>enter(g[0]),data:{side:g[2]}},h("span",{},g[0]==="knob"?t("Teclado con","Keyboard with"):t(...PARTS[g[0]].n)),h("b"));e.tag=g;return e});
  els.name=h("input",{type:"text",maxlength:60,"aria-label":t("Nombre del build","Build name"),oninput:e=>C.name.set(e.target.value)});
  els.price=h("button.price",{onclick:()=>box2("spec"),title:t("Ver la ficha","See the spec sheet")});
  els.snd=h("button",{onclick:()=>{KL.sound.toggle();foot()}});els.spin=h("button",{onclick:()=>{C.spin.run();foot()}},t("Girar","Rotate"));els.undo=h("button",{onclick:KL.undo},t("Deshacer","Undo"));
  els.title=h("div.title",{"aria-live":"polite"});els.tray=h("section.tray",{"aria-label":t("Bandeja","Tray")});els.pop=h("section.pop",{hidden:true});els.box=h("section.box",{hidden:true,role:"dialog","aria-modal":"true"});els.say=h("div.say",{role:"status"});
  els.ab=["A","B"].map((l,i)=>h("button.ab",{onclick:()=>KL.cmp.side(i)},h("b",{},l),h("span")));
  els.words=h("nav.wordsnav",{"aria-label":t("Piezas","Parts")},["board","caps","switches","case","base","usb","light","compare","more"].map(id=>h("button",{data:{p:id},onclick:()=>enter(id)},t(...PARTS[id].n))));
  app.append(h("div.set0"),h("slot",{name:"stage"}),els.lines,h("div.tags",{},els.tags),...els.ab,els.title,
    h("footer.foot",{},h("div.who",{},h("button.pick",{onclick:()=>enter("board")},t("Cambiar de teclado","Change keyboard")),els.name,els.price),els.words,
      h("div.tools",{},els.undo,els.spin,els.snd,h("button",{onclick:()=>enter("light")},t("Luz y escenario","Light and set")),h("button",{onclick:()=>enter("compare")},t("Comparar","Compare")),h("button",{onclick:()=>enter("more")},t("Guardar y compartir","Save and share")))),
    els.tray,els.pop,els.box,els.say);
  io.listen(app,"wheel",e=>{const r=e.target.closest?.(".reel,.fs,.set");if(r&&!e.shiftKey&&Math.abs(e.deltaY)>Math.abs(e.deltaX)&&r.scrollWidth>r.clientWidth){e.preventDefault();r.scrollLeft+=e.deltaY}},{passive:false});
  io.listen(app,"keydown",e=>{els.kbd=1;const i=e.target.closest?.(".it");if(!i)return;const L=[...els.tray.querySelectorAll(".it")],k=L.indexOf(i)+({ArrowRight:1,ArrowLeft:-1}[e.key]||0);if(L[k]&&L[k]!==i){e.preventDefault();L[k].focus();L[k].scrollIntoView({block:"nearest",inline:"nearest"})}});
  io.listen(window,"pointermove",wake);io.listen(window,"pointerdown",()=>{els.kbd=0;wake()});io.listen(window,"keydown",e=>{wake();
    if(e.key==="Escape"){if(!els.box.hidden)closeBox();else if(KL.sel.size)KL.select([]);else if(part)home()}
    else if((e.ctrlKey||e.metaKey)&&e.code==="KeyZ"&&!e.composedPath()[0].matches?.("input")){e.preventDefault();e.shiftKey?KL.redo():KL.undo()}});
  const ro=new ResizeObserver(()=>{app.dataset.mob=mob();app.dataset.tall=tall();layout();if(!part&&!K3.cmp)shot();if(K3.ok)K3.dirty=true});ro.observe(app);ro.observe(els.tray);io.on(()=>{ro.disconnect();clearTimeout(idleT)});
  app.dataset.mob=mob();scene();foot();syncTags();requestAnimationFrame(()=>{home();wake()})
},
render(){scene();foot();syncTags();if(part){if(tab==="a"){if(PARTS[part].stamp!==st.themeName&&part==="caps"){PARTS[part].stamp=st.themeName;tray()}else syncSet()}else tray(1)}
  if(K3.cmp)els.ab.forEach((e,i)=>{const I=i?K3.cmp.nb:K3.cmp.na;e.lastChild.textContent=I});if(!els.pop.hidden)popKey();app.dataset.cmp=!!K3.cmp},
frame(){tags();placePop()},select(){popKey();tags();if(mob()&&part)layout()},area(x){els.area=x;tags()},
pick({hit,add}){
  if(els.boxOpen)return;if(!hit){if(KL.sel.size)KL.select([]);return}
  if(K3.cmp){if(hit.side!=null)KL.cmp.side(hit.side);return}
  if(!part){if(hit.key&&hit.part==="key")enter("caps");else enter(hit.part==="knob"?"board":hit.part==="switch"?"switches":hit.part);return}
  if(part==="caps"&&hit.key)KL.select(hit.key,add?"toggle":"set")
},
hover({hit}){const id=hit?.key?st.view==="switches"?"switches":"caps":null;if(id!==els.hov){els.hov=id;els.tags.forEach(e=>e.classList.toggle("on",e.tag[0]===id))}},
history(){if(els.undo)foot();if(part==="more")tray(1)},builds(){if(part==="more")tray(1)},toast(m){say(m)}
});
