/* 04 · Papel. Un muestrario impreso: cada capítulo es una hoja de otro papel, el teclado es la figura que lo recorre y los
   ajustes se leen como frases. Las palabras subrayadas se cambian. */
const {t,T,h,ctls:C}=KL;
let app,io,els={},ch="cover",live=[],items=[],sig="",mq=null,wide="table",sayT,pics,q="";
const mob=()=>innerWidth<760||innerHeight<500&&innerWidth<960;
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+"…":s;
const PROPER=new Set(["profile","stabModel","plat","size","std","sh","capMat","patId"]);
const low=(id,s)=>!PROPER.has(id)&&/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ ]/.test(s)?s[0].toLowerCase()+s.slice(1):s;

const colour=v=>{const c=KL.caseFinishes().filter(f=>f.color.toLowerCase()===v.toLowerCase()).map(f=>f.name)[0],k=CASE_COLORS.find(c=>c[1].toLowerCase()===v.toLowerCase());return c||k?c||low("",T(k[0])):{"#ffffff":t("blanco","white"),"#000000":t("negro","black")}[v.toLowerCase()]||v.toUpperCase()};
/* ---------- capítulos ---------- */
const CH={
 cover:{n:["Portada","Cover"],cam:"tall",view:"caps"},
 board:{n:["Teclado","Keyboard"],cam:"iso",view:"caps",text:[
  ["Un {size} en formato {std}, con las leyendas en {lang}.","A {size} in {std} format, with legends in {lang}."],
  ["{floating:Teclas flotantes|Teclas dentro del marco}, {media:con multimedia y rueda|sin multimedia ni rueda}, {sideLight:con luz lateral|sin luz lateral} y {wrist:con reposamuñecas|sin reposamuñecas}.","{floating:Floating keys|Keys inside the frame}, {media:media keys and wheel|no media keys}, {sideLight:side lights|no side lights} and {wrist:a wrist rest|no wrist rest}."],
  ["En la pantalla, {screen}.","The screen shows {screen}."],["{scrFile}","{scrFile}"],["PCB {plat}.","{plat} PCB."],["Animación de montaje: {motion}. {replay}.","Assembly animation: {motion}. {replay}."]]},
 shell:{n:["Carcasa","Case"],cam:"skim",view:"caps",text:[
  ["Es de {material}, color {caseColor}.","Made of {material}, in {caseColor}."],["Construcción {sh}, con bordes {e}.","{sh} build with {e} edges."],["Pieza trasera {c2}.","Rear piece {c2}."],
  ["Altura delantera {f: mm}","Front height {f: mm}"],["Inclinación {a:°}","Angle {a:°}"],["Logo: {b}.","Badge: {b}."],["Acabado {bs}, con el texto {bt}.","{bs} finish, reading {bt}."],
  ["USB-C: {u}. Base: {base}.","USB-C: {u}. Underside: {base}."],["USB-C: {u}.","USB-C: {u}.",()=>C.base.hidden()],["Peso: {w}.","Weight: {w}."],["Peso en {wf}.","Weight in {wf}."],["Interruptores traseros: {t}. LED de estado: {ind}.","Rear toggles: {t}. Status LEDs: {ind}."],["Pantalla: {scr}.","Screen: {scr}."]]},
 sw:{n:["Switches","Switches"],cam:"macro",view:"switches",text:[]},
 caps:{n:["Keycaps","Keycaps"],cam:"desk",view:"caps",text:[
  ["Perfil {profile} en {capMat}, con leyendas {legStyle} y colocadas en {legendPos}.","{profile} profile in {capMat}, with {legStyle} legends placed {legendPos}."],
  ["Alfas {alpha} con letra {alphaLeg}, modificadores {mod} con letra {modLeg} y acentos {accent} con letra {accentLeg}.","Alphas {alpha} with {alphaLeg} legends, modifiers {mod} with {modLeg} and accents {accent} with {accentLeg}."],
  ["Espacio en {spaceColor}. En acento: {accEsc:Esc sí|Esc no}, {accEnter:Enter sí|Enter no}, {accArrows:flechas sí|flechas no}.","Space bar in {spaceColor}. Accented: {accEsc:Esc yes|Esc no}, {accEnter:Enter yes|Enter no}, {accArrows:arrows yes|arrows no}."],
  ["Kana: {kana}.","Kana: {kana}."],["Color del kana {kanaCol}.","Kana colour {kanaCol}."],["{kanaColX}.","{kanaColX}."],
  ["{gradOn:Con degradado|Sin degradado}.","{gradOn:With a gradient|No gradient}."],["De {gradC1} a {gradC2}, {gradDir}, {gradLeg}, {gradC3on:con tercer color|con dos colores}.","From {gradC1} to {gradC2}, {gradDir}, {gradLeg}, {gradC3on:three colours|two colours}."],["Termina en {gradC3}.","Ends in {gradC3}."],
  ["Estampado: {patId}.","Pattern: {patId}."],["Estampado en {patCol}, intensidad {patOp}.","Pattern in {patCol}, strength {patOp}."],
  ["Paleta a partir de {cpBase}: {cpScheme*}.","Palette from {cpBase}: {cpScheme*}."],["{cpRand}. {cpSwap}. {cpInvert}. {cpFix}.","{cpRand}. {cpSwap}. {cpInvert}. {cpFix}."],["{packSave}. {packPhoto}","{packSave}. {packPhoto}"]]},
 keys:{n:["Piezas","Single keys"],cam:"desk",view:"caps",text:[]},
 sound:{n:["Sonido","Sound"],cam:"front",view:"caps",text:[
  ["Placa: {acPlate}. Montaje: {acMount}. Espumas: {acFoam}.","Plate: {acPlate}. Mount: {acMount}. Foam: {acFoam}."],["Switches lubricados: {acLube}. Estabilizadores {stab}, {acStab}.","Switch lube: {acLube}. {stab} stabilizers, {acStab}."],["Modelo: {stabModel}.","Model: {stabModel}."],["Se escucha {acListen}.","Heard {acListen}."],
  ["Con tu grabación, {strikeKind}: {strikeChoose} {strikeClear} {releaseChoose} {releaseClear} {strikeListen}","With your own recording, {strikeKind}: {strikeChoose} {strikeClear} {releaseChoose} {releaseClear} {strikeListen}"]]},
 light:{n:["Luz","Light"],cam:"iso",view:"caps",text:[
  ["RGB {rgb:encendido|apagado}.","RGB {rgb:on|off}."],["Efecto {rgbMode}, luz {rgbColor}.","{rgbMode} effect, {rgbColor} light."],
  ["Dirección de la luz {l_az:°}","Light direction {l_az:°}"],["Altura {l_height:°}","Elevation {l_height:°}"],["Intensidad {l_power}","Intensity {l_power}"],["Relleno {l_fill}","Fill {l_fill}"],["Difusión {l_softness}","Softness {l_softness}"],["Reflejos {l_gloss}","Reflections {l_gloss}"],["De frío a cálido {l_tone}","Cool to warm {l_tone}"],["Exposición {l_ev}","Exposure {l_ev}"],["Contraluz {l_rim}","Rim light {l_rim}"],["Ángulo del contraluz {l_edge:°}","Rim angle {l_edge:°}"],["Luz {l_color}, contraluz {l_rimColor}.","Light {l_color}, rim light {l_rimColor}."],
  ["{resetLight}.","{resetLight}."],
  ["Campo de visión {o_fov:°}","Field of view {o_fov:°}"],["Desenfoque {o_blur}","Blur {o_blur}"],["Velocidad de giro {o_speed}","Orbit speed {o_speed}"],["{saveView}. {recallView}.","{saveView}. {recallView}."],["Superficie {bg}. Calidad del visor: {quality}.","Surface {bg}. Viewer quality: {quality}."]]},
 cmp:{n:["Comparar","Compare"],text:[]},
 spec:{n:["Ficha","Specs"],cam:"front",view:"caps",text:[]}
};
const ORDER=Object.keys(CH);

/* ---------- frases editables ---------- */
function word(c,opt){
  if(opt==="*"){const b=h("span.opts");const sync=()=>b.replaceChildren(...c.options().map(o=>h("button.w",{"aria-pressed":String(o.v===String(c.get())),onclick:()=>c.set(o.v)},low(c.id,o.l))));return {el:b,sync}}
  if(c.type==="select"||c.type==="seg"){
    const s=h("select",{"aria-label":c.name,onchange:e=>c.set(e.target.value)}),v=h("span"),e=h("span.w.s",{title:c.name},v,s);
    return {el:e,sync(){const O=c.options();s.replaceChildren(...O.map(o=>new Option(o.l,o.v)));s.value=c.get();v.textContent=cut(low(c.id,c.text()).split(" · ")[0].replace(/\s*[≈(].*$/,"")||c.text(),46)}}}
  if(c.type==="check"){const [a,b]=(opt||t("sí|no","yes|no")).split("|"),e=h("button.w",{role:"switch",title:c.name,onclick:()=>c.set(!c.get())});return {el:e,sync(){e.textContent=c.get()?a:b;e.setAttribute("aria-checked",String(c.get()))}}}
  if(c.type==="color"){const i=h("input",{type:"color","aria-label":c.name,oninput:e=>{c.set(e.target.value,false);d.style.background=e.target.value},onchange:e=>c.set(e.target.value)}),d=h("i"),n=h("span"),e=h("label.w.c",{title:c.name},d,n,i);return {el:e,sync(){const v=c.get();i.value=v;d.style.background=v;n.textContent=colour(v)}}}
  if(c.type==="range"||c.type==="number"){const i=h("input",{type:"range",min:c.min,max:c.max,step:c.stepBy,"aria-label":c.name,oninput:e=>{c.set(e.target.value);sync()}}),o=h("output"),e=h("span.r",{title:c.name},o,i),sync=()=>{const g=+c.get();i.value=g||(c.id==="f"?21:c.id==="a"?6:0);o.textContent=c.type==="number"&&!g?t("de serie","stock"):String(c.get()).replace(".",I18N.dec)+(opt||"")};return {el:e,sync}}
  if(c.type==="text"){const i=h("input.w.t",{type:"text",size:12,"aria-label":c.name,oninput:e=>c.set(e.target.value)});return {el:i,sync(){if(app.getRootNode().activeElement!==i)i.value=c.get();i.placeholder=c.placeholder()||"…"}}}
  const b=h("button.w.a",{onclick:()=>c.run()});return {el:b,sync(){b.textContent=c.name.replace("…","");b.disabled=c.disabled()}}
}
function phrase(list){
  live=[];
  return h("div.say1",{},list.map(([es,eng,when])=>{
    const src=t(es,eng),e=h("span.cl"+(/\{(l_(?!color|rimC)|o_|f:|a:)/.test(src)?".rl":"")),W=[];let at=0;
    src.replace(/\{(\w+)(\*)?(?::([^}]*))?\}/g,(m,id,star,o,i)=>{e.append(src.slice(at,i));at=i+m.length;const c=C[id],w=word(c,star||o);w.c=c;W.push(w);e.append(w.el);return m});
    e.append(src.slice(at)+" ");live.push({e,W,when});return e}))
}
function sync(){for(const l of live){const off=l.when?!l.when():l.W[0]?.c.hidden();l.e.hidden=!!off;if(!off)l.W.forEach(w=>{w.el.hidden=w.c.hidden();if(!w.el.hidden)w.sync()})}}

/* ---------- muestrarios ---------- */
const SIZE_G=[["40","40 %"],["60","60 %"],["65","65 %"],["75","75 %"],["tkl","TKL"],["98","96–98 %"],["100","100 %"]];
const eur=x=>x?KL.eur(x):"";
function catalogue(){
  if(ch==="board"){const c0=()=>KL.currentBoard()?.key;return SIZE_G.map(([v,n])=>({n,cls:"plans",I:KL.boards().filter(b=>b.size.replace(/[ks]$/,"")===v).map(b=>({k:b.key,q:b.name,on:()=>c0()===b.key,run:()=>KL.applyBoard(b),el:e=>{const p=KL.plan(b);e.style.setProperty("--w",(p.W+.7).toFixed(1));e.style.setProperty("--h",(p.H+.7).toFixed(1));e.append(lazy(()=>KL.planSVG(p,{r:.4})),h("b",{},b.model),h("small",{},b.brand+(b.price?", "+eur(b.price):"")))}}))}))}
  if(ch==="sw")return TYPE_FILTERS.filter(f=>!["all","S"].includes(f[0])).map(([v,n])=>({n:T(n),cls:"rows",I:KL.switches().filter(s=>KL.isType(s,v)).sort((a,b)=>(a.force||999)-(b.force||999)).map(s=>row(s))})).concat({n:t("Silencioso","Silent"),cls:"rows",I:KL.switches().filter(s=>KL.isType(s,"S")).map(s=>row(s))});
  if(ch==="caps")return KL.PACK_GROUPS.map(([g,a,b])=>({n:t(a,b),cls:"packs",I:KL.packs().filter(p=>p.g===g).map(p=>({k:p.key,q:p.name+" "+p.id,on:()=>KL.isPack(p),run:()=>KL.setPack(p),del:p.g==="m"?()=>KL.removePack(p):0,el:e=>e.append(lazy(()=>KL.packSVG(p.th,{grad:p.grad,rows:2})),h("b",{},p.name),h("small",{},[p.mat,eur(p.price)].filter(Boolean).join(", ")))}))}));
  if(ch==="keys"){const G=[...new Set(KL.artisans().map(a=>a.g))];return G.map(g=>({n:g,cls:"arts",I:KL.artisans().filter(a=>a.g===g).map(a=>({k:a.key,q:a.name,on:()=>[...KL.sel].some(id=>st.keyOv[id]?.art===a.key),run(){if(!KL.sel.size)KL.select("esc");KL.paint({art:a.key})},del:a.mine?()=>KL.removeArt(a):0,el:e=>{e.title=a.name;e.append(lazy(a.thumb),h("b",{},a.name))}}))}))}
  if(ch==="shell"){const F=KL.caseFinishes().map((f,i)=>({k:"f"+i,q:f.name,on:()=>KL.caseFinishes()[i]?.on,run:()=>KL.caseFinishes()[i].run(),el:e=>strip(e,f.name,f.color,t("de fábrica","factory"))}));
    return [{n:"",cls:"strips",I:F.concat(KL.caseColors().map((c,i)=>({k:c.color,q:c.name,on:()=>KL.caseColors()[i].on&&!KL.caseFinishes().some(f=>f.on),run:()=>KL.caseColors()[i].run(),el:e=>strip(e,c.name,c.color)})))}]}
  return []
}
const row=s=>({k:s.key,q:s.key+" "+T(TYPES[s.type]),off:!swCompat(s),on:()=>KL.isSw(s),run:()=>KL.setSwitch(s),el:e=>e.append(h("i",{style:{background:s.stem,borderColor:housingLook(s.housing).hc}}),h("b",{},T(s.name)),h("small",{},s.brand),h("span",{},s.force?nES(s.force)+" gf":""),h("span",{},eur(s.eur)))});
const strip=(e,n,c,s)=>{e.style.setProperty("--c",c);e.style.color=contrast(c,"#ffffff")>contrast(c,"#12281f")?"#fff":"#12281f";e.append(h("span",{},n,s&&h("small",{}," "+s)))};
function lazy(f){const e=h("span.pic");e.pic=f;return e}
function cat(){
  const s=ch+"|"+q+"|"+KL.en()+(ch==="shell"?st.caseModel+st.kit:"")+(ch==="caps"?KL.packs().length:"")+(ch==="keys"?myArt.length+!!artSheet.img:"")+(ch==="sw"?st.plat+KL.switches().length:"");
  if(s===sig)return mark();
  const same=sig.split("|")[0]===ch;sig=s;items=[];
  const G=catalogue(),nq=q.trim().toLowerCase();pics?.disconnect();
  pics=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.innerHTML=e.target.pic();pics.unobserve(e.target)}}),{rootMargin:"500px"});
  const out=[],anch=[];
  for(const g of G){
    const I=nq?g.I.filter(i=>i.q.toLowerCase().includes(nq)):g.I;if(!I.length)continue;
    const sec=h("section."+g.cls,{"aria-label":g.n||t(...CH[ch].n)},g.n&&h("h3",{},g.n));if(g.n)anch.push(h("button.w",{onclick:()=>{const s=scroller();s.scrollTo({top:s.scrollTop+sec.getBoundingClientRect().top-s.getBoundingClientRect().top-(mob()?0:els.catH.offsetHeight),behavior:RM.matches?"auto":"smooth"})}},g.n));
    const box=h("div",{role:"listbox","aria-label":g.n||t(...CH[ch].n)});
    for(const i of I){const e=h("button.m"+(i.off?".off":""),{role:"option",data:{k:i.k},onclick:()=>i.run()});i.el(e);i.e=e;items.push(i);e.querySelectorAll(".pic").forEach(p=>pics.observe(p));box.append(i.del?h("span.wrap",{},e,h("button.rm",{"aria-label":t("Borrar","Delete"),onclick:i.del},"×")):e)}
    sec.append(box);out.push(sec)
  }
  if(!out.length)out.push(h("p.none",{},t(`Nada coincide con «${q}».`,`Nothing matches “${q}”.`)));
  els.anch.replaceChildren(...anch);els.catL.replaceChildren(...out);mark();
  if(!same&&!q)requestAnimationFrame(()=>{const on=items.find(i=>i.on());if(on&&!mob())on.e.scrollIntoView({block:"center",inline:"center"})})
}
const scroller=()=>mob()?els.body:els.cat;
function mark(){let any;for(const i of items){const v=!!i.on();if(v)any=1;i.e.setAttribute("aria-selected",String(v));i.e.tabIndex=v?0:-1}if(!any&&items[0])items[0].e.tabIndex=0}

/* ---------- textos de cada capítulo ---------- */
const act=(n,f,o={})=>h("button.w.a",{onclick:f,...o},n);
function text(){
  const x=els.text,c=CH[ch],k=[];live=[];
  if(ch==="cover"){
    const p=KL.price(),val={board:SIZES[st.size].n?T(SIZES[st.size].n):SIZES[st.size].c,shell:T(MATERIALS[st.material].n)+", "+colour(st.caseColor),sw:st.sw.brand+" "+st.sw.name,caps:T(st.themeName),keys:customCount()?customCount()+(customCount()>1?t(" cambiadas"," changed"):t(" cambiada"," changed")):t("ninguna","none"),sound:C.acPlate.text()==="De serie"||!st.acPlate?t("como viene de fábrica","as it ships"):C.acPlate.text()+", "+C.acMount.text(),light:st.rgb?C.rgbMode.text():t("sin RGB","no RGB"),cmp:KL.builds.list().length+t(" builds guardados"," saved builds"),spec:(p.partial?t("subtotal ","subtotal "):"≈ ")+KL.eur(p.total)};
    k.push(h("ol.toc",{},ORDER.slice(1).map(id=>h("li",{},h("button",{onclick:()=>go(id)},h("b",{},t(...CH[id].n)),h("span",{},val[id]))))))
    k.push(h("p.do",{},act(C.random.name,C.random.run),act(C.wizard.name,C.wizard.run),act(C.tester.name,C.tester.run)))
  }else if(ch==="sw"){
    const s=st.sw,c=KL.curve(s,260,86);
    k.push(h("div.spec1",{},h("span.big",{html:KL.switchSVG(s,{ink:"#12281f",sw:.45})}),h("div",{},h("h2",{},s.name),h("p",{},s.brand+". "+T(TYPES[s.type])+". "+KL.feel(s)),h("div.cv",{html:`<svg viewBox="-3 -4 268 96"><path class="ax" d="M0 0V86H262"/><path d="${c.d}"/><circle cx="${c.ax}" cy="${c.ay}" r="4"/></svg>`,title:t("Curva esquemática","Schematic curve")}),h("p.do",{},act(t("Escuchar","Listen"),()=>KL.sound.hear()),act(t("Teclear una frase","Type a phrase"),()=>KL.sound.phrase()),act(t("Ver el mecanismo","See the mechanism"),()=>C.macro.run())))),h("p.note",{},KL.source(s).text));
    k.push(phrase([["PCB {plat}. Lubricado: {acLube}.","{plat} PCB. Lube: {acLube}."]]));
    k.push(more(t("Añadir un switch que no está","Add a missing switch"),[["{cBrand} {cName}, de tipo {cType}, {cForce} gf y {cTravel} mm.","{cBrand} {cName}, {cType}, {cForce} gf and {cTravel} mm."],["Vástago {cStem}, carcasa {cHousing}. {cAdd}. {cClear}.","Stem {cStem}, housing {cHousing}. {cAdd}. {cClear}."]]))
  }else if(ch==="keys"){
    k.push(h("p.pickset",{},t("Toca una tecla, o elige ","Tap a key, or pick "),KL.keysets().map(([n,ids])=>act(low("",n),()=>KL.select(ids)))));
    const ids=[...KL.sel];
    if(ids.length){const kk=KL.keys().find(k=>k.id===ids[0]);if(kk){const c=capColors(kk),o=st.keyOv[ids[0]];
      const col=(key,v)=>{const w=word({id:key,type:"color",name:key==="cap"?t("Color de la tecla","Key colour"):t("Color de la leyenda","Legend colour"),get:()=>"#"+hex6(v),set:(x,l)=>{if(l!==false)KL.paint({[key]:x})}});w.sync();return w.el};
      k.push(h("div.say1",{},ids.length>1?t(`${ids.length} teclas `,`${ids.length} keys `):t("La tecla ","The ")+KL.keyName(ids[0])+t(" "," key "),t("en ","in "),col("cap",c.cap),t(" con letra "," with "),col("leg",c.leg),t(" y el texto "," legend, reading "),h("input.w.t",{type:"text",size:8,maxlength:12,value:o?.txt||"",placeholder:t("de serie","stock"),"aria-label":t("Texto de la tecla","Key text"),onchange:e=>KL.paint({txt:e.target.value})}),". ",act(t("Restaurar","Restore"),()=>KL.paint({erase:1}))," ",act(t("Soltar","Deselect"),()=>KL.select([]))))}}
    k.push(h("p.do",{},act(C.artFile.name.replace("…",""),C.artFile.run),customCount()?act(t("Quitar todas","Clear all"),()=>{st.keyOv={};render()}):null))
  }else if(ch==="cmp")k.push(...compare());
  else if(ch==="spec"){
    k.push(h("p.do.lg",{},act(t("Guardar build","Save build"),KL.builds.save),...["share","png","fileSave","fileOpen"].map(i=>act(C[i].name,C[i].run))));
    const B=KL.builds.list();k.push(h("h3",{},t("Tus builds","Your builds")),B.length?h("ul.issues",{},B.map(b=>h("li",{},h("button",{onclick:()=>KL.builds.load(b.i)},h("span.pic",{html:KL.planSVG(KL.planOf(b.state),{r:.4})}),h("b",{},b.name)),h("button.rm",{"aria-label":t("Borrar ","Delete ")+b.name,onclick:()=>KL.builds.remove(b.i)},"×")))):h("p",{},t("Aún no has guardado ninguno.","None saved yet.")));
    k.push(h("h3",{},t("Últimos cambios","Latest changes")),h("ol.hist",{},KL.hist.list.map((e,i)=>h("li",{},h("button",{"aria-current":i===KL.hist.at?"true":null,onclick:()=>KL.jump(i)},e.label[0]+": "+cut(e.label[1]||"",34)))).slice(-8).reverse()))
  }
  if(ch==="sound")k.push(h("p.do.lg",{},act(t("Escuchar una tecla","Hear one key"),()=>KL.sound.hear()),act(t("Teclear una frase","Type a phrase"),()=>KL.sound.phrase())));
  if(ch==="board"){const b=KL.currentBoard();if(b)k.push(h("p.lead",{},KL.boardInfo(b)));if(b?.vars.length>1)k.push(h("p.do.vars",{},b.vars.map((v,i)=>act(T(v.n),()=>KL.applyBoard(b,i)))))}
  if(ch==="light")k.push(h("p.do",{},KL.lightLooks().map(l=>act(l.name,l.run))));
  if(ch==="caps"){const n=KL.novelties();k.push(h("h2",{},T(st.themeName)));if(n?.slots.length)k.push(h("div.nov",{},h("span.w.s",{},h("span",{},t("Alternativas: ","Alternates: ")+n.slots.find(o=>o.v===n.slot)?.l),h("select",{"aria-label":t("Tecla","Key"),onchange:e=>{KL.novelties(e.target.value);text()}},n.slots.map(o=>h("option",{value:o.v,selected:o.v===n.slot},o.l)))),n.items.filter(i=>i.fits).map(i=>h("button.no",{title:i.name,"aria-label":i.name,"aria-pressed":String(i.on),html:i.html,onclick:i.run})),n.canReset&&act(t("La del pack","Pack key"),n.reset)))}
  if(c.text?.length){const keep=live;k.push(phrase(c.text));live=live.concat(keep)}
  if(ch==="sound")k.push(h("p.note",{},KL.sound.build()));
  x.replaceChildren(...k.filter(Boolean));text.key=stamp();sync()
}
function more(n,list){const keep=live,p=phrase(list);live=live.concat(keep);return h("details",{},h("summary",{},n),p)}
const stamp=()=>ch+KL.en()+({cover:JSON.stringify([st.size,st.material,st.caseColor,st.sw.name,st.themeName,customCount(),st.acPlate,st.acMount,st.rgb,st.rgbMode,st.kcPrice]),sw:st.sw.name+st.sw.brand,caps:st.themeName+JSON.stringify(st.keyOv),keys:[...KL.sel].join()+JSON.stringify(st.keyOv),board:st.name,cmp:"",spec:st.name+KL.hist.at+KL.price().total}[ch]??"");
function compare(){
  const O=KL.cmp.options(),A=cmpInfo(CMP.a),B=cmpInfo(CMP.b);
  const pick=(k,o)=>{const s=h("select",{"aria-label":t("Teclado ","Keyboard ")+k.toUpperCase(),onchange:e=>{CMP[k]=e.target.value;KL.cmp.start(CMP.a,CMP.b);text()}});let g,gn;for(const x of O){if(x.g!==gn){gn=x.g;g=gn?h("optgroup",{label:gn}):null;if(g)s.append(g)}(g||s).append(new Option(x.l,x.v))}s.value=CMP[k];return h("span.w.s."+k,{},h("span",{},o.name),s)};
  const w=h("div.cmpv");
  if(wide==="audio")KL.cmp.listen(w,A.s,B.s);else{w.innerHTML=wide==="table"?KL.cmp.table(A,B):KL.cmp.shapes(A,B);w.querySelectorAll("[data-al]").forEach(x=>x.onclick=()=>{CMP.align=x.dataset.al;text()});if(KL.en())w.querySelectorAll("th,td,small,h4,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)})}
  return [h("div.say1",{},pick("a",A),t(" frente a "," against "),pick("b",B),". "),h("p.do",{},[["table",t("Ficha","Specs")],["shape",t("Siluetas","Outlines")],["audio",t("Sonido","Sound")]].map(([k,n])=>act(n,()=>{wide=k;text()},{"aria-pressed":String(wide===k)})),CMP.b!=="cur"&&act(t("Quedarme con el segundo","Keep the second one"),()=>{const id=CMP.b;ch="cover";KL.cmp.load(id);go("cover")})),w]
}
function extra(){ // ficha: datos y compra ocupan la columna del muestrario
  els.anch.replaceChildren();sig="";items=[];
  if(ch!=="spec"){els.catL.replaceChildren();return}
  const b=h("div.body1",{},h("dl",{},KL.spec().flatMap(r=>[h("dt",{},r.k),h("dd",{},r.v)])));KL.extras(b);
  if(KL.en())b.querySelectorAll("small,h4,summary b,summary small,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)});
  els.catL.replaceChildren(b)
}

/* ---------- pie de figura: el visor también se lee ---------- */
function caption(){
  if(caption.on!==KL.en()){caption.on=KL.en();
    const keep=live,cam={id:"cam",type:"select",name:t("Cámara","Camera"),hidden:()=>false,options:()=>[...$("#camSel").options].filter(o=>o.value!=="settings").map(o=>({v:o.value,l:o.textContent})),get:()=>K3.view,set:v=>KL.cam(v),text(){return this.options().find(o=>o.v===K3.view)?.l||{tall:t("de pie","upright"),macro:t("de cerca","close up")}[K3.view]||t("vista libre","free view")}};
    C._cam=cam;els.cap.replaceChildren(h("span",{},t("Fig. ","Fig. "),els.fn=h("span"),". "),phrase([["{_cam}, en {mode}, con {view} a la vista, {spin}.","{_cam}, in {mode}, showing {view}, {spin}."]]));caption.live=live;live=keep;
    const s=caption.live[0].W[3];s.sync=()=>{s.el.textContent=K3.auto?t("girando","rotating"):t("quieto","still")}}
  els.fn.textContent=ORDER.indexOf(ch)+1;caption.live[0].W.forEach(w=>{if(!w.c.hidden())w.sync()})
}

/* ---------- pasar página ---------- */
function title(){
  const s=ch==="cover"?st.name:t(...CH[ch].n),b=els.back;b.textContent="";
  const W=ch==="cover"?s.split(" "):[s];
  if(ch==="cover"){
    const m=mob(),L=[];let l="";for(const w of W){if((l+" "+w).trim().length>Math.max(m?13:9,...W.map(x=>x.length))){L.push(l);l=w}else l=(l+" "+w).trim()}L.push(l);
    const R=L.filter(Boolean).slice(0,3);b.append(...R.map(x=>h("span",{},x)));
    // El nombre ocupa lo que deja libre el índice; en móvil, la figura empieza donde acaba el nombre
    const n=Math.max(...R.map(x=>x.length)),H=app.clientHeight,free=m?H*.13:H-els.text.offsetHeight-132*KL.S(),f=Math.round(Math.max(30,Math.min((m?app.clientWidth-70:app.clientWidth*.49)/n/.66,free/(R.length*.95+(m?0:.3)),m?60:H*.2)));
    b.style.fontSize=f+"px";app.style.setProperty("--tt",Math.max(44,R.length*f*.95+4)+"px")
  }
  else{b.append(s);b.style.fontSize=""}
}
function go(id,first){
  if(id===ch&&!first)return;
  const was=ch;ch=id;q="";els.q.value="";
  if(K3.cmp&&id!=="cmp")KL.cmp.exit();
  if(id!=="keys")KL.sel.size&&KL.select([]);
  const c=CH[id];if(c.view&&st.view!==c.view){st.view=c.view;if(c.view==="caps")capsAnim();render()}
  app.dataset.ch=id;els.search.hidden=!["board","sw","caps","keys"].includes(id);
  const s=h("div.sheet",{data:{ch:id}}),old=[...els.sheets.children],back=ORDER.indexOf(id)<ORDER.indexOf(was);els.sheets.append(s);
  const done=()=>old.forEach(e=>e.remove());
  if(first||RM.matches)done();else{const a=s.animate([{clipPath:back?"inset(0 100% 0 0)":"inset(0 0 0 100%)"},{clipPath:"inset(0)"}],{duration:460,easing:"cubic-bezier(.65,0,.2,1)"});a.onfinish=done;els.page.animate([{opacity:0,transform:`translateX(${back?-28:28}px)`},{opacity:1,transform:"none"}],{duration:380,delay:120,fill:"backwards",easing:"cubic-bezier(.2,.7,.2,1)"});els.back.animate([{opacity:0},{opacity:1}],{duration:300,delay:220,fill:"backwards"})}
  if(id==="cmp"){KL.cmp.rival();KL.cmp.start(CMP.a,CMP.b)}
  els.tabs.forEach(b=>b.setAttribute("aria-current",b.dataset.ch===id?"page":"false"));
  if(id==="keys"&&!artSheet.img)KL.artReady(()=>{if(app.isConnected&&ch==="keys")cat()}); // la hoja de artisans solo se baja al entrar aquí
  text();title();["cmp","spec","cover","sound","light"].includes(id)?extra():cat();caption();layout();els.body.scrollTop=0;
  if(!first||id!=="cover")!K3.cmp&&KL.cam(c.cam);
  if(!first)els.tabs.find(b=>b.dataset.ch===id).scrollIntoView({block:"nearest"})
}
function layout(){
  const A={width:app.clientWidth,height:app.clientHeight},f=els.fig,x=els.page.offsetLeft+f.offsetLeft,y=els.page.offsetTop+f.offsetTop;if(!f.offsetWidth)return; // offset*: ignora la animación de página
  KL.inset({top:y,left:x,right:A.width-x-f.offsetWidth,bottom:A.height-y-f.offsetHeight+(mob()?0:els.cap.offsetHeight)})
}
function outline(){
  const A=app.getBoundingClientRect(),out=[];
  if(!K3.cmp&&ch==="keys")for(const id of KL.sel){const s=KL.keyShape(id);if(s){const p=`points="${s.map(p=>(p[0]-A.left).toFixed(1)+","+(p[1]-A.top).toFixed(1)).join(" ")}"/>`;out.push("<polygon class=\"o\" "+p,"<polygon "+p)}}
  if(mq)out.push(`<rect x="${Math.min(mq.x0,mq.x1)-A.left}" y="${Math.min(mq.y0,mq.y1)-A.top}" width="${Math.abs(mq.x1-mq.x0)}" height="${Math.abs(mq.y1-mq.y0)}"/>`);
  const s=out.join("");if(s!==outline.s){outline.s=s;els.over.innerHTML=s}
}
function foot(){
  const p=KL.price();if(app.getRootNode().activeElement!==els.name)els.name.value=st.name;
  els.price.textContent=(p.partial?t("subtotal ","subtotal "):"≈ ")+KL.eur(p.total);els.snd.textContent=KL.sound.on?t("Sonido sí","Sound on"):t("Sonido no","Sound off");els.snd.setAttribute("aria-pressed",String(KL.sound.on));
  els.undo.disabled=KL.hist.at<1;els.redo.disabled=KL.hist.at>=KL.hist.list.length-1
}
const say=m=>{els.say.textContent=m;els.say.dataset.on=1;clearTimeout(sayT);sayT=setTimeout(()=>els.say.dataset.on=0,3000)};

UI.define(4,{css:CSS,fonts:FONTS,floor:0,
skin:`:root{color-scheme:light;--bg:#f1efe6;--panel:#e4e6d8;--panel2:#f6f5ee;--line:#12281f55;--txt:#12281f;--mut:#3d5248;--acc:#12281f;--accTxt:#f6f5ee;--sel:#cdd6bd}html[data-ui="4"] body{font-family:Papel,sans-serif}`,
mount(a,x){
  app=a;io=x;Object.assign(CMP_COL,["#12281f","#b3301c"]);els={};sig="";caption.on=null;outline.s="";
  els.sheets=h("div.sheets",{"aria-hidden":"true"});els.back=h("h1.back");els.over=h("svg.over",{"aria-hidden":"true"});
  els.fig=h("div.fig");els.cap=h("div.cap");els.text=h("div.text");els.anch=h("div.anch");els.catL=h("div.catl");
  els.q=h("input",{type:"search",placeholder:t("Buscar","Search"),"aria-label":t("Buscar en el muestrario","Search the samples"),oninput:e=>{q=e.target.value;cat()}});els.search=h("div.search",{},els.q);
  els.catH=h("div.cath",{},els.search,els.anch);els.cat=h("div.cat",{},els.catH,els.catL);els.body=h("div.body",{},els.text,els.cat);
  els.page=h("main.page",{},els.fig,els.cap,els.body);
  els.tabs=ORDER.map(id=>h("button",{data:{ch:id},onclick:()=>go(id)},h("span",{},t(...CH[id].n))));
  els.name=h("input",{type:"text",maxlength:60,"aria-label":t("Nombre del build","Build name"),oninput:e=>{C.name.set(e.target.value);if(ch==="cover")title()}});
  els.price=h("button",{onclick:()=>go("spec")});els.snd=h("button",{onclick:()=>{KL.sound.toggle();foot()}});els.undo=h("button",{onclick:KL.undo},t("Deshacer","Undo"));els.redo=h("button",{onclick:KL.redo},t("Rehacer","Redo"));
  els.say=h("div.toast",{role:"status"});
  app.append(els.sheets,els.back,h("slot",{name:"stage"}),els.over,els.page,h("nav.thumb",{"aria-label":t("Capítulos","Chapters")},els.tabs),
    h("footer.folio",{},h("button.mark",{onclick:()=>go("cover")},"KeebLab"),els.name,els.price,h("span.sp"),els.undo,els.redo,els.snd,h("button.sv",{onclick:KL.builds.save},t("Guardar","Save")),h("button.lg",{onclick:()=>document.querySelector(`[data-setlang=${KL.en()?"es":"en"}]`).click()},KL.en()?"Español":"English")),els.say);
  io.listen(app,"keydown",e=>{const m=e.target.closest?.(".m");if(!m)return;const d={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!d)return;const n=items[items.findIndex(i=>i.e===m)+d];if(n){e.preventDefault();n.e.focus()}});
  io.listen(window,"keydown",e=>{const typing=e.composedPath()[0].matches?.("input:not([type=range]):not([type=color]),select,textarea"),i=ORDER.indexOf(ch);if(typing)return;
    if(e.key==="PageDown"||e.key==="PageUp"){const n=ORDER[i+(e.key==="PageDown"?1:-1)];if(n){e.preventDefault();go(n)}}
    else if(e.key==="Escape"){if(KL.sel.size)KL.select([]);else go("cover")}
    else if((e.ctrlKey||e.metaKey)&&e.code==="KeyZ"){e.preventDefault();e.shiftKey?KL.redo():KL.undo()}else if((e.ctrlKey||e.metaKey)&&e.code==="KeyS"){e.preventDefault();KL.builds.save()}});
  // En móvil se pasa de hoja deslizando el texto hacia los lados.
  let tx=null;io.listen(els.body,"touchstart",e=>{tx=e.touches.length===1&&!e.target.closest(".strips,input,.cmpv,.anch")?[e.touches[0].clientX,e.touches[0].clientY]:null},{passive:true});
  io.listen(els.body,"touchend",e=>{if(!tx)return;const p=e.changedTouches[0],dx=p.clientX-tx[0],dy=p.clientY-tx[1];tx=null;if(Math.abs(dx)>70&&Math.abs(dy)<40){const n=ORDER[ORDER.indexOf(ch)+(dx<0?1:-1)];if(n)go(n)}},{passive:true});
  const ro=new ResizeObserver(()=>{app.dataset.mob=mob();title();layout()});ro.observe(app);ro.observe(els.fig);io.on(()=>{ro.disconnect();pics?.disconnect();clearTimeout(sayT)});
  app.dataset.mob=mob();foot();go(ch,1);document.fonts?.ready.then(()=>{if(app.isConnected&&ch==="cover"){title();layout()}});KL.cam(CH[ch].cam||"iso");
},
render(){foot();if(text.key!==stamp())text();else sync();if(ch==="cover"){title();layout()}if(ch==="spec")extra();else if(els.anch.childElementCount||ch==="shell")cat();caption()},
frame(){outline();if(K3.view!==caption.v){caption.v=K3.view;caption()}},select(){if(ch==="keys")text(),mark();outline()},area(r){mq=r;if(r&&ch!=="keys"&&!K3.cmp){const s=r;go("keys");mq=s}outline()},
pick({hit,add}){if(K3.cmp){if(hit?.side!=null)KL.cmp.side(hit.side);return}if(!hit){if(KL.sel.size)KL.select([]);return}
  if(hit.part==="switch"){KL.sound.hear();return}
  if(hit.key){if(ch!=="keys"){if(ch!=="cover"&&ch!=="caps")return;go("keys")}KL.select(hit.key,add?"toggle":"set")}else if(ch==="cover")go({case:"shell",base:"shell",usb:"shell",knob:"board",screen:"board"}[hit.part])},
history(){if(els.undo){foot();if(ch==="spec")text()}},builds(){if(ch==="spec"||ch==="cover")text()},toast(m){say(m)}
});
