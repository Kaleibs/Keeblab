/* 05 · Capas. La interfaz es otro teclado: cada opción cae en una tecla que puedes pulsar en el tuyo y los menús son capas,
   como en QMK. La capa base sirve para escribir y oír el resultado. El mando se viste con tu carcasa y tus keycaps. */
const {t,T,h,ctls:C,group}=KL;
let app,io,els={},layer="base",page=0,filt={},subs=[],panel="",held=new Map(),slots=new Map(),said="",sayT,mq=null,find=null,heard=false;
const mob=()=>innerWidth<760||innerWidth<1000&&innerHeight>innerWidth||innerHeight<500&&innerWidth<960;
const cut=(s,n)=>s.length>n?s.slice(0,n-1).trim()+".":s;
const ROWQ=[..."QWERTYUIOP"].map(c=>"Key"+c).concat("BracketLeft","BracketRight"),ROWA=[..."ASDFGHJKL"].map(c=>"Key"+c).concat("Semicolon","Quote"),ROWZ=[..."ZXCVBNM"].map(c=>"Key"+c).concat("Comma","Period","Slash");
const DIG=[1,2,3,4,5,6,7,8,9,0].map(n=>"Digit"+n);
let KEYMAP=null;
const LEG=c=>{const es=!KL.en(),m=KEYMAP?.get(c);if(m)return m.toUpperCase();return c.startsWith("Key")?c[3]:c.startsWith("Digit")?c[5]:({BracketLeft:es?"`":"[",BracketRight:es?"+":"]",Semicolon:es?"Ñ":";",Quote:es?"´":"'",Comma:",",Period:".",Slash:es?"-":"/",Minus:es?"'":"-",Equal:es?"¡":"=",Backslash:es?"Ç":"\\"})[c]||""};
const id3D=c=>Object.keys(TS_CODE).find(id=>TS_CODE[id]===c&&K3.keyMap?.has(id));

/* ---------- ajustes como teclas ---------- */
const SW21=()=>[...new Map([...CASE_COLORS.map(([n,c])=>[c.toLowerCase(),T(n)]),...["alpha","mod","accent","alphaLeg","modLeg","accentLeg"].map(k=>["#"+hex6(st.theme[k]),{alpha:t("Tus alfas","Your alphas"),mod:t("Tus mods","Your mods"),accent:t("Tu acento","Your accent"),alphaLeg:t("Letra alfas","Alpha legend"),modLeg:t("Letra mods","Mod legend"),accentLeg:t("Letra acento","Accent legend")}[k]])])];
function sub(name,f){subs.push({name,f});page=0;deck()}
function colourSub(name,get,set){sub(name,()=>({q:[{n:t("Otro color","Other colour"),s:get().toUpperCase(),run:()=>{const i=els.pick;i.value=get();i.oninput=()=>set(i.value,false);i.onchange=()=>set(i.value);i.click()}}],items:SW21().map(([c,n])=>({n,col:c,on:get().toLowerCase()===c,run:()=>set(c)}))}))}
function edit(c){
  if(c.type==="check")return c.set(!c.get());
  if(c.type==="action"||c.type==="file")return c.run();
  if(c.type==="color")return colourSub(c.name,()=>c.get(),(v,l)=>c.set(v,l));
  if(c.type==="text")return typeIn(c.name,c.get(),v=>c.set(v),c.placeholder());
  if(c.type==="range"||c.type==="number"){
    const r=x=>+(Math.round(x/c.stepBy)*c.stepBy).toFixed(2),clamp=x=>Math.max(c.min,Math.min(c.max,r(x))),val=()=>+c.get()||0,span=c.max-c.min,small=c.stepBy,big=Math.max(small,r(span/20));
    return sub(c.name,()=>({q:[{n:t("Mucho menos","A lot less"),run:()=>c.set(clamp(val()-big*2))},{n:t("Menos","Less"),run:()=>c.set(clamp(val()-small))},{n:t("Más","More"),run:()=>c.set(clamp(val()+small))},{n:t("Mucho más","A lot more"),run:()=>c.set(clamp(val()+big*2))},c.type==="number"&&{n:t("De serie","Stock"),run:()=>c.set(0)}].filter(Boolean),
      items:Array.from({length:11},(_,i)=>r(c.min+span*i/10)).map(v=>({n:String(v).replace(".",I18N.dec),big:1,on:Math.abs(val()-v)<=span/20&&(c.type!=="number"||+c.get()>0),run:()=>c.set(v)}))}))
  }
  const O=c.options();if(O.length===2)return c.set(O.find(o=>o.v!==String(c.get()))?.v??O[0].v);
  sub(c.name,()=>({items:c.options().map(o=>({n:o.l,on:o.v===String(c.get()),run:()=>c.set(o.v)}))}))
}
const setK=c=>({n:c.name.replace("…",""),d:c.type==="action"||c.type==="file"||c.type==="color"?"":c.type==="number"&&!+c.get()?t("De serie","Stock"):c.type==="range"||c.type==="number"?String(c.get()).replace(".",I18N.dec):c.text(),chip:c.type==="color"?c.get():null,off:c.disabled(),run:()=>edit(c)});
const sets=(...ids)=>ids.flatMap(id=>GR(id)).filter(c=>c&&!c.hidden()).map(setK);
const GR=id=>KL.GROUPS[id]?group(id):[C[id]];
const more=(n,...ids)=>({n,more:1,run:()=>sub(n,()=>({items:sets(...ids)}))});

/* ---------- capas ---------- */
const SIZE_F=[["40","40 %"],["60","60 %"],["65","65 %"],["75","75 %"],["tkl","TKL"],["98","98 %"],["100","100 %"]];
const F=(id,def)=>filt[id]??def;
const fk=(id,v,n,def)=>({n,on:F(id,def)===v,run:()=>{filt[id]=v;page=0;deck()}});
const money=x=>x?KL.eur(x):"";
const fits=n=>n.length<=(mob()?11:9);
const boardK=b=>({n:b.model,s:fits(b.model)?b.brand:"",pic:()=>KL.planSVG(KL.plan(b),{r:.4}),info:b.name+". "+SIZES[b.size].c+(b.price?". "+money(b.price):"")});
const packK=p=>({n:p.name.replace(/ · .*$/,"").replace(/ \(.*$/,""),s:fits(p.name)?money(p.price):"",col:"#"+hex6(p.grad?p.grad.c1:p.th.alpha),leg:p.grad?null:"#"+hex6(p.th.alphaLeg),bar:p.grad?[p.grad.c2,p.grad.c3||p.grad.c2]:[p.th.mod,p.th.accent],on:KL.isPack(p),info:p.name+". "+[p.mat,money(p.price)].filter(Boolean).join(", ")+(p.hint?". "+p.hint:""),run:()=>KL.setPack(p)});
const swK=s=>({n:s.name,d:s.force?nES(s.force)+(mob()?"":" gf"):"",s:fits(s.name)?s.brand:"",col:s.stem,dim:!swCompat(s),on:KL.isSw(s),info:s.brand+" "+s.name+". "+T(TYPES[s.type])+". "+KL.feel(s)+(s.eur?" "+money(s.eur):""),run:()=>{if(KL.setSwitch(s)&&!heard&&!KL.sound.on){heard=true;KL.sound.hear()}}});
const LAY={
 board:{n:["Teclado","Keyboard"],val:()=>st.kit||st.caseModel||SIZES[st.size].c,cam:"iso",view:"caps",f(){const d=(KL.currentBoard()?.size||st.size).replace(/[ks]$/,""),v=KL.currentBoard()?.vars||[];
   return {q:[...SIZE_F.map(([v,n])=>fk("board",v,n,d)),v.length>1&&{n:t("Versiones","Versions"),d:String(v.length),more:1,run:()=>sub(t("Versiones","Versions"),()=>({items:v.map((x,i)=>({n:T(x.n),run:()=>KL.applyBoard(KL.currentBoard(),i)}))}))},more(t("Distribución","Layout"),"size","std","lang","kana","kanaCol","kanaColX","plat"),more(t("Formas","Extras"),"floating","media","sideLight","wrist","screen","scrFile"),more(t("Montaje 3D","3D assembly"),"motion","replay")].filter(Boolean),
     items:KL.boards().filter(b=>b.size.replace(/[ks]$/,"")===F("board",d)).map(b=>({...boardK(b),on:KL.currentBoard()?.key===b.key,run:()=>KL.applyBoard(b)})),say:st.name+". "+SIZES[st.size].c+", "+st.std.toUpperCase()}}},
 shell:{n:["Carcasa","Case"],val:()=>T(MATERIALS[st.material].n),cam:"reverse",view:"caps",f:()=>({q:[...C.material.options().map(o=>({n:o.l.replace(/ [(/].*$/,""),on:st.material===o.v,run:()=>C.material.set(o.v)})),more(t("Forma","Shape"),"sh","e","c2","f","a"),more(t("Logo y peso","Badge, weight"),"b","bs","bt","w","wf"),more(t("Trasera y base","Rear, base"),"u","base","t","ind","scr"),{n:t("Otro color","Other colour"),chip:st.caseColor,run:()=>edit(C.caseColor)}],
     items:[...KL.caseFinishes().map(f=>({n:f.name,s:t("De fábrica","Factory"),col:f.color,on:f.on,run:f.run})),...KL.caseColors().map(c=>({n:c.name,col:c.color,on:c.on&&!KL.caseFinishes().some(f=>f.on),run:c.run}))],say:T(MATERIALS[st.material].n)+", "+T(colorName(st.caseColor))})},
 sw:{n:["Switches","Switches"],val:()=>st.sw.name,cam:"macro",view:"switches",f(){const d=TYPE_FILTERS.find(f=>f[0]!=="all"&&KL.isType(st.sw,f[0]))?.[0]||"L",v=F("sw",d);
   return {q:[...TYPE_FILTERS.filter(f=>f[0]!=="all").map(([v,n])=>fk("sw",v,T(n).split(" / ")[0],d)),setK(C.plat),setK(C.acLube),{n:t("Mecanismo","Mechanism"),s:t("ver dentro","look inside"),run:C.macro.run},more(t("Añadir otro","Add another"),"custom")],
     items:KL.switches().filter(s=>KL.isType(s,v)).sort((a,b)=>!swCompat(a)-!swCompat(b)||(a.force||999)-(b.force||999)).map(swK),say:st.sw.brand+" "+st.sw.name+". "+KL.feel(st.sw)+" "+(st.sw.force?nES(st.sw.force)+" gf. ":"")+money(st.sw.eur)}}},
 caps:{n:["Keycaps","Keycaps"],val:()=>T(st.themeName),cam:"desk",view:"caps",f(){const P=KL.packs(),d=P.find(KL.isPack)?.g||"a",g=F("caps",d),n=KL.novelties();
   return {q:[...KL.PACK_GROUPS.filter(x=>P.some(p=>p.g===x[0])).map(([v,a,b])=>fk("caps",v,t(a,b),d)),more(t("Colores","Colours"),"colors"),more(t("Perfil y letra","Profile, legend"),"caps"),more(t("Estampado","Pattern"),"print"),{n:t("Paleta","Palette"),more:1,run:()=>sub(t("Paleta","Palette"),()=>({q:sets("cpBase","cpSwap","cpInvert","cpFix","cpRand","packs"),items:C.cpScheme.options().map(o=>({n:o.l,run:()=>C.cpScheme.set(o.v)}))}))},
      n?.slots.length&&{n:t("Alternativas","Alternates"),d:String(n.slots.length),more:1,run:()=>sub(t("Alternativas","Alternates"),()=>{const N=KL.novelties();return N?{q:[...N.slots.slice(0,10).map(o=>({n:o.l,on:o.v===N.slot,run:()=>{KL.novelties(o.v);deck()}})),N.canReset&&{n:t("La del pack","Pack key"),run:N.reset}].filter(Boolean),items:N.items.filter(i=>i.fits).map(i=>({n:i.name,on:i.on,html:i.html,run:i.run}))}:{items:[]}})}].filter(Boolean),
     items:P.filter(p=>p.g===g).map(packK),say:T(st.themeName)+". "+PROFILES[st.profile].n+", "+st.capMat}}},
 keys:{n:["Piezas","Single keys"],val:()=>customCount()?customCount()+t(" cambiadas"," changed"):t("Ninguna","None"),cam:"desk",view:"caps",f(){const A=KL.artisans(),G=[...new Set(A.map(a=>a.g))],g=F("keys",G[0]),ids=[...KL.sel],k=ids.length&&KL.keys().find(k=>k.id===ids[0]),c=k?capColors(k):null,need=f=>()=>KL.sel.size?f():say(t("Toca antes una tecla del 3D.","Tap a key on the 3D board first."));
   return {q:[...G.map(x=>fk("keys",x,x,G[0])),{n:t("Elegir varias","Pick several"),more:1,run:()=>sub(t("Elegir varias","Pick several"),()=>({items:KL.keysets().map(([n,ids])=>({n,run:()=>KL.select(ids)})).concat(customCount()?{n:t("Quitar todas","Clear all"),run:()=>{st.keyOv={};render()}}:[])}))},
      {n:"Color",chip:c?.cap,off:!c,run:need(()=>colourSub(t("Color de la tecla","Key colour"),()=>{const k=KL.keys().find(k=>k.id===[...KL.sel][0]);return k?"#"+hex6(capColors(k).cap):"#888888"},(v,l)=>l!==false&&KL.paint({cap:v})))},{n:t("Leyenda","Legend"),chip:c?.leg,off:!c,run:need(()=>colourSub(t("Color de la leyenda","Legend colour"),()=>{const k=KL.keys().find(k=>k.id===[...KL.sel][0]);return k?"#"+hex6(capColors(k).leg):"#ffffff"},(v,l)=>l!==false&&KL.paint({leg:v})))},
      {n:t("Texto","Text"),off:!c,run:need(()=>typeIn(t("Texto de la tecla","Key text"),st.keyOv[ids[0]]?.txt||"",0,"",v=>KL.paint({txt:v})))},{n:t("Restaurar","Restore"),off:!c,run:need(()=>KL.paint({erase:1}))},{n:t("Desde foto","From a photo"),run:C.artFile.run}].slice(0,12),
     items:A.filter(a=>a.g===g).map(a=>({n:a.name,html:a.thumb(),on:ids.some(id=>st.keyOv[id]?.art===a.key),run:need(()=>KL.paint({art:a.key}))})),say:ids.length?(ids.length>1?ids.length+t(" teclas elegidas"," keys selected"):t("Tecla ","Key ")+KL.keyName(ids[0])):t("Toca una tecla del 3D y elige qué ponerle.","Tap a key on the 3D board, then choose what goes on it.")}}},
 sound:{n:["Sonido","Sound"],val:()=>C.acPlate.text(),cam:"front",view:"caps",f:()=>({q:[{n:t("Una tecla","One key"),s:t("escuchar","listen"),run:()=>KL.sound.hear()},...sets("acMount","acFoam","acLube","acStab","stab","stabModel","acListen"),{n:t("Tu grabación","Your recording"),more:1,run:()=>sub(t("Tu grabación","Your recording"),()=>({items:sets("record")}))}],
     items:C.acPlate.options().map(o=>({n:o.l,s:t("Placa","Plate"),on:(st.acPlate||"")===o.v,run:()=>C.acPlate.set(o.v)})),say:KL.sound.build()})},
 light:{n:["Luz","Light"],val:()=>st.rgb?C.rgbMode.text():t("Sin RGB","RGB off"),cam:"iso",view:"caps",f:()=>({q:[{n:"RGB",d:st.rgb?t("Sí","On"):t("No","Off"),on:st.rgb,run:()=>C.rgb.set(!st.rgb)},...(st.rgb?[...C.rgbMode.options().map(o=>({n:o.l,on:st.rgbMode===o.v,run:()=>C.rgbMode.set(o.v)})),setK(C.rgbColor)]:[]),{n:t("Restablecer","Reset light"),run:C.resetLight.run}],
     items:[...KL.lightLooks().map(l=>({n:l.name,s:t("Luz","Light"),run:l.run})),...sets("light").filter(k=>k.run&&k.n!==C.resetLight.name)],say:t("Luz del estudio y del teclado.","Studio and keyboard light.")})},
 view:{n:["Vista","View"],val:()=>[...$("#camSel").options].find(o=>o.value===K3.view)?.textContent||t("Libre","Free"),f:()=>({q:[{n:t("Vista","View"),d:st.mode==="3d"?"3D":t("Plano","Flat"),run:()=>C.mode.set(st.mode==="3d"?"2d":"3d")},{n:t("Girar solo","Auto rotate"),on:K3.auto,run:()=>{C.spin.run();deck()}},...sets("saveView","recallView","o_fov","o_blur","o_speed","quality","bg")],
     items:[...[...$("#camSel").options].filter(o=>o.value!=="settings").map(o=>({n:o.textContent,on:K3.view===o.value,run:()=>{KL.cam(o.value);setTimeout(deck,30)}})),...KL.focusSpots().map(f=>({n:f.name,s:t("Acercar","Zoom in"),run:f.run}))],say:t("Arrastra para girar y usa la rueda para acercarte.","Drag to orbit, scroll to zoom.")})},
 cmp:{n:["Comparar","Compare"],val:()=>t("Dos teclados","Two boards"),f(){const g=F("cmp",KL.builds.list().length?"sv":"75");
   return {q:[...[["table",t("Ficha","Specs")],["shape",t("Siluetas","Outlines")],["audio",t("Sonido","Sound")]].map(([k,n])=>({n,on:panel===k,run:()=>show(panel===k?"":k)})),{n:t("Quedármelo","Keep it"),s:cut(cmpInfo(CMP.b)?.name||"",14),off:CMP.b==="cur",run:()=>{const id=CMP.b;show("");layer="base";KL.cmp.load(id);go("base")}},KL.builds.list().length&&fk("cmp","sv",t("Guardados","Saved"),g),...SIZE_F.map(([v,n])=>fk("cmp",v,n,g))].filter(Boolean),
     items:g==="sv"?KL.builds.list().map(b=>({n:b.name,pic:()=>KL.planSVG(KL.planOf(b.state),{r:.4}),on:CMP.b==="sv:"+b.i,run:()=>rival("sv:"+b.i)})):KL.boards().filter(b=>b.size.replace(/[ks]$/,"")===g).map(b=>({...boardK(b),on:CMP.b===b.key,run:()=>rival(b.key)})),say:(cmpInfo("cur")?.name||"")+t(" frente a "," against ")+(cmpInfo(CMP.b)?.name||"")}}},
 builds:{n:["Builds","Builds"],val:()=>KL.builds.list().length+t(" guardados"," saved"),cam:"iso",view:"caps",f:()=>({q:[{n:t("Guardar","Save"),run:KL.builds.save},{n:t("Nombre","Name"),s:cut(st.name,14),run:()=>typeIn(t("Nombre del build","Build name"),st.name,v=>C.name.set(v),"")},...sets("share","png","fileSave","fileOpen"),{n:t("Historial","History"),d:String(KL.hist.list.length),more:1,run:()=>sub(t("Historial","History"),()=>({items:KL.hist.list.map((e,i)=>({n:e.label[1]||e.label[0],s:e.label[0],on:i===KL.hist.at,run:()=>KL.jump(i)})).reverse()}))},{n:t("Borrar uno","Delete one"),off:!KL.builds.list().length,run:()=>sub(t("Borrar uno","Delete one"),()=>({items:KL.builds.list().map(b=>({n:b.name,s:t("Borrar","Delete"),run:()=>KL.builds.remove(b.i)}))}))},...sets("wizard","tester","random"),{n:KL.en()?"Español":"English",run:lang}],
     items:KL.builds.list().map(b=>({n:b.name,pic:()=>KL.planSVG(KL.planOf(b.state),{r:.4}),run:()=>KL.builds.load(b.i)})),say:KL.builds.list().length?t("Pulsa un build para abrirlo.","Press a build to open it."):t("Guarda este build y aparecerá en una tecla.","Save this build and it gets its own key.")})}
};
const IDS=Object.keys(LAY),lang=()=>document.querySelector(`[data-setlang=${KL.en()?"es":"en"}]`).click();
function rival(id){CMP.b=id;KL.cmp.start("cur",id);if(panel)show(panel);deck()}

/* ---------- teclas del mando ---------- */
const w0=()=>mob()?10:9;
function key(o,code,w,cls=""){
  o=o||{};const c=o.col,leg=c?(o.leg&&contrast(c,o.leg)>=4.2?o.leg:contrast(c,"#ffffff")>contrast(c,"#000000")?"#ffffff":"#000000"):null;
  const e=h("button.k"+cls+(o.on?".on":"")+(o.dim?".dim":"")+(o.run||o.hold?"":".blank")+(o.big?".big":"")+(o.pic||o.html?".has":""),{disabled:!!o.off||!(o.run||o.hold),style:{"--w":w*4,...(c?{"--c":c,"--l":leg}:{})},title:o.info||null,"aria-pressed":"on" in o?String(!!o.on):null,"aria-label":o.n?o.n+(o.s?", "+o.s:""):null,onclick:o.run?()=>{if(o.run)o.run()}:null},
    h("span.top",{},code&&!mob()?h("span.lg",{},o.lg||LEG(code)):null,o.pic||o.html?h("span.pic",{html:o.html||o.pic()}):null,o.d?h("span.d",{},o.d):null,o.n?h("span.n"+(!o.big&&o.n.split(/[ -]/).some(w=>w.length>(w0(w)))?".sm":""),{},o.n):null,o.s?h("span.s",{},o.s):null,o.chip?h("i",{style:{background:o.chip}}):null,o.more?h("span.mo"):null,o.bar?h("span.bar",{},o.bar.map(c=>h("i",{style:{background:c}}))):null));
  if(o.hold){const up=()=>{e.classList.remove("down");o.hold(false)};e.onpointerdown=ev=>{ev.preventDefault();e.classList.add("down");o.hold(true);e.setPointerCapture(ev.pointerId)};e.onpointerup=e.onpointercancel=up}
  if(code)slots.set(code,{e,o});
  if(o.info)e.onpointerenter=()=>hint(o.info);if(o.info)e.onpointerleave=()=>hint("");
  return e
}
const typeKey=c=>{const id=id3D(c),k=id&&KL.keys().find(k=>k.id===id);return {hold:d=>id&&press3D(id,d),...(k?{col:"#"+hex6(capColors(k).cap),leg:"#"+hex6(capColors(k).leg)}:{})}};
let cur=null;
function results(){
  const q=find.q.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/\s+/).filter(Boolean);if(!q.length)return [];
  const N=s=>s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,""),ok=s=>{const n=N(s);return q.every(w=>n.includes(w))},R=[];
  for(const s of KL.switches())if(ok(s.key+" "+T(TYPES[s.type])+" switch"))R.push(swK(s));
  for(const b of KL.boards())if(ok(b.name+" "+SIZES[b.size].c))R.push({...boardK(b),on:KL.currentBoard()?.key===b.key,run:()=>KL.applyBoard(b)});
  for(const p of KL.packs())if(ok(p.name+" "+p.id+" keycaps"))R.push(packK(p));
  for(const c of Object.values(C))if(c.name&&c.id!=="_cam"&&!c.hidden()&&ok(c.name))R.unshift(setK(c));
  return R.slice(0,210)
}
function deck(){
  const m=mob(),base=layer==="base"&&!subs.length&&!find,L=base?null:find?{q:[],items:results(),say:""}:subs.length?subs[subs.length-1].f():LAY[layer].f();cur=L;slots.clear();
  const per=m?(innerHeight<500?8:12):21,items=L?.items||[],pages=Math.max(1,Math.ceil(items.length/per));page=Math.min(page,pages-1);
  if(deck.jump&&L){deck.jump=0;const i=items.findIndex(i=>i.on);if(i>=0)page=Math.floor(i/per)}
  const I=items.slice(page*per,page*per+per),turn=d=>()=>{page=(page+d+pages)%pages;deck()};
  const sl0=els.deck.querySelector(".nums")?.scrollLeft||0,ql=els.deck.querySelector(".qs")?.scrollLeft||0,nums=IDS.map((id,i)=>key({n:t(...LAY[id].n),s:layer==="base"&&!find?cut(LAY[id].val(),20):"",on:layer===id&&!find,run:()=>go(layer===id&&!subs.length&&!find?"base":id)},DIG[i],1,".num"));
  const esc={n:find||subs.length?t("Atrás","Back"):base?t("Escribir","Type"):t("Escribir","Type"),lg:"Esc",on:base,run:back};
  const pg=pages>1,nx={n:t("Siguiente","Next"),s:(page+1)+" / "+pages,lg:"→",run:pg?turn(1):null},pv={n:t("Anterior","Previous"),lg:"←",run:pg?turn(-1):null};
  const snd={n:t("Sonido","Sound"),s:KL.sound.on?t("Sí","On"):t("No","Off"),on:KL.sound.on,run:()=>{KL.sound.toggle();deck()}};
  const undo={n:t("Deshacer","Undo"),off:KL.hist.at<1,run:KL.undo},p=KL.price(),price={n:t("Ficha y compra","Specs and shops"),s:(p.partial?t("subtotal ","subtotal "):"≈ ")+KL.eur(p.total),on:panel==="spec",run:()=>show(panel==="spec"?"":"spec")};
  const S=find?find.el:h("div.k.space",{style:{"--w":25}},h("span.top",{role:"status"},els.txt));
  const sr=find||{};const focus=app.getRootNode().activeElement,fk0=focus&&[...els.deck.querySelectorAll(".k")].indexOf(focus);
  if(m){
    const row=(c,k)=>h("div.r."+c,{},k);
    els.deck.replaceChildren(row("nums",nums),...[
      base?h("div.r.typing",{},["QWERTYUIOP","ASDFGHJKL","ZXCVBNM"].map(r=>h("div",{},[...r].map(c=>key({...typeKey("Key"+c),n:c},"Key"+c,1)))))
        :[(L.q||[]).length?row("qs",L.q.map(o=>key(o,null,1))):null,h("div.r.items",{},I.length?Array.from({length:per},(_,i)=>key(I[i],null,1)):h("p.none",{},find?t("Escribe para buscar.","Type to search."):t("Aquí no hay nada todavía.","Nothing here yet.")))].filter(Boolean),
      h("div.r.foot",{},key(esc,null,1,".mod"),find||base?null:key({...pv,n:t("Anterior","Previous")},null,1,".mod"),find?S:base?key({n:t("Teclear una frase","Type a phrase"),run:()=>KL.sound.phrase()},null,2,".wide"):h("div.k.space",{},h("span.top",{role:"status"},els.txt)),base?key({n:t("Buscar","Search"),run:search},null,1,".mod"):key(nx,null,1,".mod"))].flat());
    els.mtop.replaceChildren(h("button",{onclick:()=>show(panel==="spec"?"":"spec")},price.s),h("span.sp"),h("button",{disabled:undo.off,onclick:KL.undo},undo.n),h("button",{"aria-pressed":String(KL.sound.on),onclick:snd.run},snd.n+" "+snd.s.toLowerCase()));
    {const n=els.deck.querySelector(".nums"),q=els.deck.querySelector(".qs");n.scrollLeft=sl0;if(q&&deck.nums)q.scrollLeft=ql}
    if(!deck.nums){deck.nums=1;requestAnimationFrame(()=>{const n=els.deck.querySelector(".nums"),o=n?.querySelector(".on");if(o)n.scrollLeft=o.offsetLeft-n.clientWidth/2+o.offsetWidth/2})}
  }else{
    const q=ROWQ.map((c,i)=>key(base?typeKey(c):L.q?.[i],c,1,L?.q?.[i]?".fil":"")),sl=[...ROWA,...ROWZ].map((c,i)=>key(base?typeKey(c):I[i],c,1));
    els.deck.replaceChildren(
      ...[key(esc,"Escape",1,".mod"),...nums,key({n:t("Rehacer","Redo"),off:KL.hist.at>=KL.hist.list.length-1,run:KL.redo},"Minus",1,".mod"),key({n:t("Girar","Rotate"),on:K3.auto,run:()=>{C.spin.run();deck()}},"Equal",1,".mod"),key({...undo,lg:t("Retroceso","Backspace")},"Backspace",2,".mod")],
      ...[key(nx,"ArrowRight",1.5,".mod"),...q,key(snd,"Backslash",1.5,".mod")],
      ...[key({n:st.view==="caps"?t("Quitar keycaps","Lift keycaps"):t("Poner keycaps","Fit keycaps"),lg:t("Bloq mayús","Caps lock"),on:st.view!=="caps",run:()=>C.view.set(st.view==="caps"?"switches":"caps")},"CapsLock",1.75,".mod"),...sl.slice(0,11),key({n:t("Teclear una frase","Type a phrase"),lg:t("Intro","Enter"),run:()=>KL.sound.phrase()},"Enter",2.25,".acc")],
      ...[key(pv,"ArrowLeft",2.25,".mod"),...sl.slice(11),key(price,null,2.75,".mod")],
      ...[key({n:t("Guardar","Save"),lg:"Ctrl S",run:KL.builds.save},"_S",1.25,".mod"),key({n:t("Enlace","Link"),lg:"",run:C.share.run},"_L",1.25,".mod"),key({n:KL.en()?"Español":"English",lg:"",run:lang},"_E",1.25,".mod"),S,key({n:t("Buscar","Search"),lg:"Ctrl K",on:!!find,run:search},"_K",1.25,".mod"),key({n:t("Asistente","Assistant"),lg:"",run:C.wizard.run},"_W",1.25,".mod"),key({n:t("Al azar","Random"),lg:"",run:C.random.run},"_R",1.25,".mod"),key({n:t("Probador","Tester"),lg:"",run:C.tester.run},"_T",1.25,".mod")])
  }
  if(find)find.input.focus({preventScroll:true});else if(fk0>=0&&focus!==document.activeElement){const n=[...els.deck.querySelectorAll(".k")][fk0];if(n&&!n.disabled)n.focus({preventScroll:true})}
  hint("");size()
}
function hint(m){if(said)return;els.txt.textContent=m||(layer==="base"&&!subs.length?(mob()?"":t("Escribe con tu teclado para oírlo. Con 1 a 0 eliges qué cambiar.","Type on your keyboard to hear it. Press 1 to 0 to choose what to change.")):(subs.length?subs[subs.length-1].name+". ":"")+(subs.length?mob()?"":t("Esc para volver.","Esc to go back."):cur?.say||""))}
function say(m){said=m;els.txt.textContent=m;els.txt.dataset.on=1;els.pop.textContent=m;els.pop.dataset.on=!!find||mob()?1:0;clearTimeout(sayT);sayT=setTimeout(()=>{said="";els.txt.dataset.on=0;els.pop.dataset.on=0;hint("")},3000)}

/* ---------- escribir en la barra espaciadora ---------- */
function typeIn(label,value,live,ph,done){
  const i=h("input",{type:"text",value:value||"",maxlength:60,placeholder:ph||label,"aria-label":label});
  const end=ok=>{if(!els.type)return;els.type.remove();els.type=null;if(ok&&done)done(i.value);deck()};
  i.oninput=()=>live&&live(i.value);i.onkeydown=e=>{e.stopPropagation();if(e.key==="Enter")end(1);else if(e.key==="Escape")end(0)};i.onblur=()=>end(1);
  els.type?.remove();els.type=h("div.typebar",{},h("label",{},label),i);els.wrap.append(els.type);i.focus();i.select()
}
function search(){
  if(find){find=null;deck();return}
  const input=h("input",{type:"search",placeholder:t("Busca un switch, un teclado, un pack o un ajuste","Find a switch, a board, a set or a setting"),"aria-label":t("Buscar","Search"),oninput:()=>{find.q=input.value;page=0;deck()}});
  input.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();e.stopPropagation();cur.items[0]?.run()}else if(e.key==="Escape"){e.stopPropagation();search()}else if(e.key==="ArrowDown"){e.preventDefault();e.stopPropagation();slots.get("KeyA")?.e.focus()}};
  find={q:"",input,el:h("div.k.space.find",{style:{"--w":25}},h("span.top",{},input))};page=0;deck()
}

/* ---------- hoja de datos ---------- */
function show(k){
  panel=k;const p=els.panel;stopListening();p.hidden=!k;app.dataset.panel=k?"1":"";
  if(k){const b=h("div.body"),A=k==="spec"?null:cmpInfo(CMP.a),B=k==="spec"?null:cmpInfo(CMP.b);
    if(k==="spec"){b.append(h("dl",{},KL.spec().flatMap(r=>[h("dt",{},r.k),h("dd",{},r.v)])));KL.extras(b)}else if(k==="audio")KL.cmp.listen(b,A.s,B.s);
    else{b.innerHTML=k==="table"?KL.cmp.table(A,B):KL.cmp.shapes(A,B);b.querySelectorAll("[data-al]").forEach(x=>x.onclick=()=>{CMP.align=x.dataset.al;show(k)})}
    if(KL.en())b.querySelectorAll("th,td,small,h4,summary b,summary small,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)});
    p.replaceChildren(h("header",{},h("h2",{},k==="spec"?st.name:A.name+" / "+B.name),h("button",{onclick:()=>{show("");deck()}},t("Cerrar","Close"))),b)}
  size();deck()
}

/* ---------- capas, cámara y encaje ---------- */
function go(id){
  const was=layer;layer=id;subs=[];find=null;page=0;deck.jump=1;deck.nums=0;filt={};
  if(was==="cmp"&&id!=="cmp"){if(K3.cmp)KL.cmp.exit();if(panel&&panel!=="spec")show("")}
  if(id!=="keys"&&KL.sel.size)KL.select([]);
  const L=LAY[id]||{cam:"iso",view:"caps"};
  if(L.view&&st.view!==L.view){st.view=L.view;if(L.view==="caps")capsAnim();render()}
  if(id==="cmp"){CMP.a="cur";if(!CMP.b||CMP.b==="cur"||cmpInfo(CMP.b)?.name===cmpInfo("cur")?.name)CMP.b=KL.boards().find(b=>b.model===(st.name.includes("80HE")?"Q1 Pro":"80HE")).key;KL.cmp.start("cur",CMP.b)}
  else if(L.cam)KL.cam(L.cam);
  app.dataset.layer=id;deck();
  if(was!==id&&!RM.matches)els.deck.querySelectorAll(".k:not(.mod):not(.num)").forEach((e,i)=>e.animate([{transform:"translateY(5px)"},{transform:"none"}],{duration:170,delay:(i%13)*9,easing:"cubic-bezier(.2,1.6,.4,1)",fill:"backwards"}))
}
function back(){if(els.type)return;if(find)return search();if(panel){show("");return}if(subs.length){subs.pop();page=0;deck.jump=1;deck();return}if(KL.sel.size){KL.select([]);return}if(layer!=="base")go("base")}
function wear(){
  const th=st.theme,c=k=>"#"+hex6(th[k]),cs=st.caseColor,s=app.style,L=(b,l)=>contrast(b,l)>=4.5?l:fixLeg(b,l);
  let hue=null;for(const k of ["accent","mod","alpha"]){const [a,b,l]=toHsl(c(k));if(b>.14&&l>.12&&l<.94){hue=[a,b];break}}
  const mat=hue?hsl(hue[0]+168,Math.min(.24,hue[1]*.32),.63):hsl(196,.12,.63);
  let ac=c("accent"),al=c("accentLeg");if(contrast(ac,c("alpha"))<1.3&&contrast(ac,c("mod"))<1.3){ac=contrast(c("alpha"),"#f5c842")>1.6?"#f5c842":"#1b4fd8";al=contrast(ac,"#111111")>4.5?"#111111":"#ffffff"}
  for(const [k,v] of Object.entries({"--a":c("alpha"),"--al":L(c("alpha"),c("alphaLeg")),"--m":c("mod"),"--ml":L(c("mod"),c("modLeg")),"--x":ac,"--xl":L(ac,al),"--case":cs,"--ed":shade(cs,-.35),"--mat":mat}))s.setProperty(k,v);
  els.name.value!==st.name&&app.getRootNode().activeElement!==els.name&&(els.name.value=st.name)
}
function size(){
  const H=els.wrap.offsetHeight,m=mob(),P=panel&&!m?els.panel.offsetWidth+20:0,land=innerHeight<500&&innerWidth<960;
  KL.inset(land?{top:36,bottom:6,left:4,right:els.wrap.offsetWidth+6}:{top:m?96:layer==="base"?64:52,bottom:H+(m?4:14),left:m?6:30,right:P||(m?6:30)})
}
function outline(){
  const A=app.getBoundingClientRect(),o=[];if(!K3.cmp&&layer==="keys")for(const id of KL.sel){const s=KL.keyShape(id);if(s){const p=`points="${s.map(p=>(p[0]-A.left).toFixed(1)+","+(p[1]-A.top).toFixed(1)).join(" ")}"/>`;o.push('<polygon class="o" '+p,"<polygon "+p)}}
  if(mq)o.push(`<rect x="${Math.min(mq.x0,mq.x1)-A.left}" y="${Math.min(mq.y0,mq.y1)-A.top}" width="${Math.abs(mq.x1-mq.x0)}" height="${Math.abs(mq.y1-mq.y0)}"/>`);
  const s=o.join("");if(s!==outline.s){outline.s=s;els.over.innerHTML=s}
}

UI.define(5,{css:CSS,fonts:FONTS,floor:0,
skin:`:root{color-scheme:light;--bg:#c9cdcb;--panel:#dfe2e0;--panel2:#eff1f0;--line:#8f9693;--txt:#141615;--mut:#434a47;--acc:#141615;--accTxt:#fff;--sel:#cfd4d1}html[data-ui="5"] body{font-family:Leyenda,sans-serif}`,
mount(a,x){
  app=a;io=x;els={};layer="base";subs=[];find=null;panel="";said="";outline.s="";Object.assign(CMP_COL,["#141615","#b3261e"]);
  if(!KEYMAP&&navigator.keyboard?.getLayoutMap)navigator.keyboard.getLayoutMap().then(m=>{KEYMAP=m;if(app.isConnected)deck()}).catch(()=>{});
  els.over=h("svg.over",{"aria-hidden":"true"});els.txt=h("span.txt");els.deck=h("div.deck",{role:"group","aria-label":t("Mando","Deck")});els.wrap=h("section.wrap",{},els.deck);els.mtop=h("div.mtop");els.pop=h("div.pop",{role:"status"});
  els.name=h("input.name",{type:"text",maxlength:60,"aria-label":t("Nombre del build","Build name"),oninput:e=>C.name.set(e.target.value)});els.pick=h("input.pick",{type:"color",tabindex:-1,"aria-hidden":"true","aria-label":t("Color","Colour")});els.panel=h("section.panel",{hidden:true,"aria-label":t("Datos","Details")});
  app.append(h("slot",{name:"stage"}),els.over,h("header.head",{},els.name,h("span.brand",{},"KeebLab")),els.mtop,els.panel,els.wrap,els.pick,els.pop);
  const vis=(c,d)=>slots.get(c)?.e.classList.toggle("down",d);
  io.listen(window,"keydown",e=>{
    const el=e.composedPath()[0],typing=el.matches?.("input:not([type=range]):not([type=color]),select,textarea");
    if(TS.on||document.querySelector('[role="dialog"]:not([hidden])'))return;
    if((e.ctrlKey||e.metaKey)&&!e.altKey){const f={KeyS:KL.builds.save,KeyK:search,KeyZ:e.shiftKey?KL.redo:KL.undo}[e.code];if(f&&!(typing&&e.code==="KeyZ")){e.preventDefault();e.stopImmediatePropagation();f()}return}
    if(typing||e.altKey||e.isComposing)return;
    if(e.key==="Escape"){e.preventDefault();e.stopImmediatePropagation();back();return}
    if((e.code==="Enter"||e.code==="Space")&&el.closest?.("button,summary,a"))return;
    const base=layer==="base"&&!subs.length;vis(e.code,true);held.set(e.code,1);
    if(e.code==="Space"&&!base){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)KL.sound.hear();return}
    const s=slots.get(e.code);if(!s)return;if(base&&s.o.hold)return; // capa base: la pulsación sigue hasta el teclado 3D
    e.preventDefault();e.stopImmediatePropagation();if(!e.repeat&&!s.e.disabled&&s.o.run)s.o.run();vis(e.code,true)
  },true);
  io.listen(window,"keyup",e=>{held.delete(e.code);vis(e.code,false)},true);io.listen(window,"blur",()=>{for(const c of held.keys())vis(c,false);held.clear()});
  io.listen(els.deck,"wheel",e=>{if(mob()||!cur||Math.abs(e.deltaY)<8)return;e.preventDefault();const n=performance.now();if(n-(deck.w||0)<160)return;deck.w=n;slots.get(e.deltaY>0?"ArrowRight":"ArrowLeft")?.o.run?.()},{passive:false});
  let tx=null;io.listen(els.deck,"touchstart",e=>{tx=e.target.closest(".items")?e.touches[0].clientX:null},{passive:true});io.listen(els.deck,"touchend",e=>{if(tx==null||!cur)return;const d=e.changedTouches[0].clientX-tx,n=Math.ceil(cur.items.length/(innerHeight<500?8:12));tx=null;if(Math.abs(d)>50&&n>1){page=(page+(d<0?1:-1)+n)%n;deck()}},{passive:true});
  const ro=new ResizeObserver(()=>{const m=String(mob());if(app.dataset.mob!==m){app.dataset.mob=m;deck()}size()});ro.observe(app);ro.observe(els.wrap);io.on(()=>{ro.disconnect();clearTimeout(sayT);stopListening()});
  app.dataset.mob=mob();wear();go("base");KL.artReady(()=>{if(app.isConnected&&layer==="keys")deck()})
},
render(){wear();deck();if(panel==="spec")show("spec")},frame(){outline();if(K3.view!==deck.v){deck.v=K3.view;if(layer==="view"||layer==="base")deck()}
  if(layer==="base"&&!deck.typed&&K3.keyMap?.size&&!mob()){deck.typed=1;deck()}},
select(){if(layer==="keys")deck();outline()},area(r){mq=r;if(r&&layer!=="keys"&&!K3.cmp){go("keys");mq=r}outline()},
pick({hit,add}){if(K3.cmp){if(hit?.side!=null)KL.cmp.side(hit.side);return}if(!hit){if(KL.sel.size)KL.select([]);return}
  if(hit.part==="switch"){if(layer!=="sw")go("sw");return}
  if(hit.key){if(layer!=="keys"){if(layer!=="caps")return;go("keys")}KL.select(hit.key,add?"toggle":"set")}},
history(){if(els.deck)deck()},builds(){deck()},toast(m){say(m)}
});
