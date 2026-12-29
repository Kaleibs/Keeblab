/* 01 · Sintonía. Un receptor de banda corrida: el catálogo entero está a la vista en el dial y se busca girando.
   Cada banda es una familia y la posición en la escala significa algo (fuerza, precio, tono). */
const {t,T,h,ctls:C,group,esc}=KL;
let app,io,mode,els={},live=[],preview=null,cmpSide=1,bandNow="",query="",area=null;
const mob=()=>innerWidth<760||innerHeight<500&&innerWidth<960;

/* ---------- qué se sintoniza en cada función ---------- */
const TYPES_N=[["L","Lineal","Linear"],["T","Táctil","Tactile"],["C","Clicky","Clicky"],["S","Silencioso","Silent"],["HE","Magnético","Magnetic"],["EC","Capacitivo","Capacitive"]];
const SIZE_N=[["40","40 %"],["60","60 %"],["65","65 %"],["75","75 %"],["tkl","TKL"],["98","96 / 98 %"],["100","100 %"]];
const base=s=>s.replace(/[ks]$/,"");
const matrix=(rows,cols,extra)=>({fixed:cols.length,cols:cols.map(c=>c.l),bands:rows.map(r=>({id:r.v,n:r.l,items:cols.map((c,i)=>extra(r,c,i))}))});
const opts=id=>C[id].options();
const cut=(s,n)=>s.length>n?s.slice(0,n-1)+"…":s;
const MAT_N={alu:["Aluminio","Aluminium"],ecoat:["E-coat mate","Matte e-coat"],pc:["Policarbonato","Polycarbonate"],acr:["Acrílico","Acrylic"],abs:["Plástico ABS","ABS plastic"],wood:["Madera","Wood"],brass:["Latón pulido","Polished brass"]};
const MODES=[
{id:"board",n:["Teclado","Keyboard"],params:["board"],cam:"iso",view:"caps",ends:["",""],unit:"€",
  tune(){const L=KL.boards();return {metric:1,num:[50,100,150,200,250,300,400,500],bands:SIZE_N.map(([v,n])=>({id:v,n,items:L.filter(b=>base(b.size)===v).map(b=>({key:b.key,name:b.name,x:b.price,col:b.color,b,on:KL.currentBoard()?.key===b.key,run:()=>KL.applyBoard(b)}))}))}},
  read(i){const b=i.b;if(!b)return {h:st.name,s:t("Diseño propio","Your own design"),rows:[[t("Tamaño","Size"),T(SIZES[st.size].l)],[t("Teclas","Keys"),KL.count()],["Switch",st.sw.name]],plan:KL.planSVG(KL.planOf(st))};return {h:b.model,s:b.brand+" · "+(b.kind==="kit"?t("kit sin switches ni keycaps","kit without switches or keycaps"):t("de serie","stock")),rows:[[t("Precio","Price"),(b.exact?"":"≈ ")+KL.eur(b.price)],[t("Tamaño","Size"),T(SIZES[b.size].l)],[t("Tecnología","Technology"),b.he?t("Magnético","Magnetic"):t("Mecánico","Mechanical")],b.sw&&["Switch",T(b.sw)],b.mount&&[t("Montaje","Mount"),T(b.mount)]],plan:KL.planSVG(KL.plan(b)),vars:b.vars.length>1?b:null}},
  cur(){const b=KL.currentBoard();return b?{b,name:b.name,on:1}:{name:st.name,own:1}}},
{id:"case",n:["Carcasa","Case"],params:["shell","rgb"],cam:"reverse",view:"caps",
  tune(){const f=KL.caseFinishes(),cols=CASE_COLORS.map(([n,c])=>({l:T(n),c}));
    const m=matrix(opts("material").map((o,i)=>({v:o.v,l:t(...MAT_N[o.v]||[o.l,o.l])})),cols,(r,c)=>({key:r.v+c.c,name:c.l,mat:r.l,col:c.c,chip:1,on:st.material===r.v&&st.caseColor.toLowerCase()===c.c,run(){st.material=r.v;st.caseColor=c.c;fadeAnim();render()}}));
    if(f.length)m.bands.push({id:"fab",n:t("De fábrica","Factory"),flow:1,items:f.map((x,i)=>({key:"f"+i,name:x.name,mat:T(MATERIALS[x.mat].n),col:x.color,chip:1,tag:x.name,on:x.on,run:x.run}))});return m},
  read(i){return {h:i.name,s:i.mat,rows:[[t("Color","Colour"),i.col.toUpperCase()],[t("Kit","Kit"),st.caseModel||t("Genérica","Generic")]],chip:i.col}},cur:()=>({name:T(colorName(st.caseColor)),mat:T(MATERIALS[st.material].n),col:st.caseColor})},
{id:"base",n:["Base","Underside"],params:["detail"],cam:"bottom",view:"caps",
  tune(){return matrix(opts("w"),opts("wf"),(r,c)=>({key:r.v+c.v,name:r.l,mat:r.v==="none"?"—":c.l,word:r.v==="none"?"·":c.l,on:st.look.w===r.v&&st.look.wf===c.v,run(){st.look.w=r.v;st.look.wf=c.v;st.customBase=true;render()}}))},
  read:i=>({h:i.name,s:i.mat,rows:[["USB-C",C.u.text()],[t("Ángulo","Angle"),st.look.a?String(st.look.a).replace(".",I18N.dec)+"°":t("El del modelo","Model default")]]}),cur:()=>({name:C.w.text(),mat:C.wf.text()})},
{id:"switch",n:["Switches","Switches"],params:["switches","stabs"],cam:"macro",view:"switches",unit:"gf",hear:1,
  tune(){const L=KL.switches();return {metric:1,num:[25,30,35,40,45,50,55,60,65,70,80,100],bands:TYPES_N.map(([v,a,b])=>({id:v,n:t(a,b),items:L.filter(s=>KL.isType(s,v)).map(s=>({key:s.key,name:s.name,x:s.force||(s.bottom||60)*.82,col:s.stem,s,off:!swCompat(s),on:KL.isSw(s),run:()=>KL.setSwitch(s)}))})).filter(b=>b.items.length)}},
  read(i){const s=i.s;return {h:s.name,s:s.brand+" · "+T(TYPES[s.type]),rows:[[t("Actuación","Actuation"),s.force?nES(s.force)+" gf"+(s.pre?" · "+nES(s.pre)+" mm":""):"—"],[t("Fondo","Bottom out"),(s.bottom?nES(s.bottom)+" gf · ":"")+nES(s.travel)+" mm"],[t("Precio","Price"),s.eur?KL.eur(s.eur)+t(" / ud"," each"):t("Viene de serie","Stock")],[t("Sonido","Sound"),KL.source(s).text]],curve:s,note:KL.feel(s),bad:!swCompat(s)}},cur:()=>({name:st.sw.name,s:st.sw,key:st.sw.brand+" "+st.sw.name})},
{id:"sound",n:["Acústica","Acoustics"],params:["acoustic","record"],cam:"skim",view:"caps",hear:1,
  tune(){return matrix(opts("acMount"),opts("acPlate"),(r,c)=>({key:r.v+"/"+c.v,name:c.l,mat:r.l,dot:1,on:st.acMount===r.v&&st.acPlate===c.v,run(){st.acMount=r.v;st.acPlate=c.v;keyAudio.cache?.clear();acousticUI();render();if(KL.sound.on)KL.sound.hear()}}))},
  read:i=>({h:i.name,s:t("Placa","Plate")+" · "+i.mat,rows:[],note:KL.sound.build()}),cur:()=>({name:C.acPlate.text(),mat:C.acMount.text()})},
{id:"caps",n:["Keycaps","Keycaps"],params:["caps","packs"],cam:"desk",view:"caps",ends:["oscuro","claro","dark","light"],
  tune(){const L=KL.packs();return {metric:1,even:1,bands:KL.PACK_GROUPS.map(([g,a,b])=>({id:g,n:t(a,b),items:L.filter(p=>p.g===g).map(p=>({key:p.key,name:p.name,x:lum("#"+hex6(p.th.alpha))*100,col:"#"+hex6(p.th.alpha),c2:"#"+hex6(p.th.mod),c3:"#"+hex6(p.th.accent),p,on:KL.isPack(p),run:()=>KL.setPack(p)}))})).filter(b=>b.items.length)}},
  read(i){const p=i.p;return {h:p.name,s:p.group,rows:[[t("Material","Material"),({PUD:"Pudding",JEL:t("Gelatina","Jelly")})[p.mat]||p.mat],[t("Precio","Price"),p.price?"≈ "+KL.eur(p.price):"—"],p.clone&&[t("Clon PBT","PBT clone"),"≈ "+KL.eur(p.clone)],p.novel&&[t("Teclas extra","Extra keys"),p.novel]],pack:p,note:p.hint}},cur:()=>({name:T(st.themeName),p:{name:T(st.themeName),group:t("Colores propios","Custom colours"),th:st.theme,mat:st.capMat,price:st.kcPrice}})},
{id:"tint",n:["Color","Colour"],params:["colors","palette","print"],cam:"top",view:"caps",
  tune(){const row=[...Array(4)].map((_,i)=>["#141517","#6d7076","#b9bcc0","#f2f2f0"][i]).concat([...Array(12)].flatMap((_,i)=>[hsl(i*30,.62,.36),hsl(i*30,.58,.68)]));
    return {fixed:row.length,bands:["alpha","alphaLeg","mod","modLeg","accent","accentLeg"].map(k=>({id:k,n:C[k].name,items:row.map(c=>({key:k+c,name:C[k].name,col:c,chip:1,k,on:st.theme[k].toLowerCase()===c.toLowerCase(),run(){cpSet({[k]:c},null,1)}}))}))}},
  read:i=>({h:i.name,s:i.col.toUpperCase(),chip:i.col,rows:["alpha","mod","accent"].map(k=>[C[k].name,t("contraste ","contrast ")+KL.contrastOf(k).toFixed(1).replace(".",I18N.dec)])}),cur:()=>({name:T(st.themeName),col:st.theme.alpha})},
{id:"keys",n:["Teclas","Keys"],params:[],cam:"desk",view:"caps",
  tune(){const A=KL.artisans(),g=[...new Set(A.map(a=>a.g))];return {fixed:Math.max(...g.map(x=>A.filter(a=>a.g===x).length)),tall:1,bands:g.map(n=>({id:n,n,items:A.filter(a=>a.g===n).map(a=>({key:a.key,name:a.name,thumb:a.thumb,a,on:[...KL.sel].some(id=>st.keyOv[id]?.art===a.key),run(){if(!KL.sel.size){say(t("Primero toca una tecla del teclado.","Select a key on the keyboard first."));return}KL.paint({art:a.key})}}))}))}},
  read:i=>({h:i.name,s:i.a?i.a.g:"",art:i.a,rows:[[t("Selección","Selection"),KL.sel.size?[...KL.sel].slice(0,4).map(KL.keyName).join(", ")+(KL.sel.size>4?" +"+(KL.sel.size-4):""):t("Ninguna tecla","No keys")],[t("Personalizadas","Customised"),customCount()]],note:KL.sel.size?"":t("Toca una tecla o arrastra con Mayús para coger varias.","Select a key, or Shift-drag to select several.")}),cur:()=>{const id=[...KL.sel][0],o=id&&st.keyOv[id],a=o?.art&&KL.artisans().find(x=>x.key===o.art);return a?{name:a.name,a}:{name:KL.sel.size===1?KL.keyName(id):KL.sel.size?KL.sel.size+t(" teclas"," keys"):t("Teclas sueltas","Single keys")}}},
{id:"light",n:["Luz","Light"],params:["light","camera"],cam:"iso",
  tune(){const cams=[...$("#camSel").options].filter(o=>o.value!=="settings"&&!o.disabled);const mk=(id,n,items)=>({id,n,items});
    return {fixed:Math.max(cams.length,BGS.length),bands:[mk("look",t("Escena","Scene"),KL.lightLooks().map(l=>({key:"l"+l.i,name:l.name,word:l.name,run:l.run}))),mk("bg",t("Mesa","Desk"),opts("bg").map(o=>({key:"b"+o.v,name:o.l,word:o.l,on:String(st.bg)===o.v,run:()=>C.bg.set(o.v)}))),mk("cam",t("Cámara","Camera"),cams.map(o=>({key:"c"+o.value,name:o.textContent,word:o.textContent,on:K3.view===o.value,run(){KL.cam(o.value);setTimeout(tune,30)}})))]}},
  read:i=>({h:i.name,s:t("Luz, mesa y cámara","Light, desk and camera"),rows:[[t("Exposición","Exposure"),C.l_ev.get()/10+" EV"],[t("Focal","Lens"),C.o_fov.get()+"°"]]}),cur:()=>({name:C.bg.text()})},
{id:"compare",n:["Comparar","Compare"],params:[],cam:"top",ab:1,unit:"€",
  tune(){const m=MODES[0].tune();for(const b of m.bands)for(const i of b.items){i.on=CMP.a===i.key||CMP.b===i.key;i.ab=CMP.a===i.key?"A":CMP.b===i.key?"B":"";i.run=()=>{CMP[cmpSide?"b":"a"]=i.key;startCmp()}}return m},
  read:i=>MODES[0].read(i),cur:()=>null},
{id:"file",n:["Archivo","File"],params:["file","tools"],
  tune(){const B=KL.builds.list(),H=KL.hist.list.slice(-14);return {fixed:14,bands:[{id:"b",n:t("Guardados","Saved"),items:B.slice(0,14).map(b=>({key:"b"+b.i,name:b.name,word:b.name,build:b,run:()=>KL.builds.load(b.i)}))},{id:"h",n:t("Cambios","Changes"),items:H.map((e,k)=>{const i=KL.hist.list.length-H.length+k;return {key:"h"+i,name:e.label[1]||e.label[0],word:e.label[1]||e.label[0],on:i===KL.hist.at,run:()=>KL.jump(i)}})}]}},
  read:i=>({h:i.name,s:i.build?t("Build guardado","Saved build"):t("Volver a este punto","Go back to this point"),rows:[],plan:i.build?KL.planSVG(KL.planOf(i.build.state)):"" }),cur:()=>({name:st.name,sheet:1})}
];
const now=()=>MODES.find(m=>m.id===mode);

/* ---------- mandos ---------- */
function drag(el,step,opt={}){
  let y0,x0,acc=0;
  el.addEventListener("pointerdown",e=>{if(e.button)return;el.setPointerCapture(e.pointerId);y0=e.clientY;x0=e.clientX;acc=0;el.moved=0;e.preventDefault();el.focus({preventScroll:true})});
  el.addEventListener("pointermove",e=>{if(y0==null)return;acc+=(e.clientX-x0)-(e.clientY-y0);x0=e.clientX;y0=e.clientY;const px=opt.px||14;while(Math.abs(acc)>=px){const d=Math.sign(acc);acc-=d*px;el.moved=1;step(d,e)}});
  const end=()=>{y0=null};el.addEventListener("pointerup",end);el.addEventListener("pointercancel",end);
  el.addEventListener("wheel",e=>{e.preventDefault();const n=performance.now();if(n-(el.w||0)<(opt.wheel||45))return;el.w=n;step(Math.sign(e.deltaY||e.deltaX),e)},{passive:false});
  el.addEventListener("keydown",e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,PageUp:5,PageDown:-5}[e.key];if(d){e.preventDefault();step(d,e)}})
}
const dialFace=(n,big)=>{let s="";for(let i=0;i<n;i++){const a=(-135+270*i/(n-1||1))*Math.PI/180,r=big?46:44;s+=`<line x1="${50+Math.sin(a)*r}" y1="${50-Math.cos(a)*r}" x2="${50+Math.sin(a)*(r-5)}" y2="${50-Math.cos(a)*(r-5)}"/>`}return `<svg class="ring" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`};
function knob(c){
  const num=c.type==="range"||c.type==="number",cap=h("span.cap"),val=h("span.val"),k=h("div.knob",{role:"slider",tabindex:0,"aria-label":c.name});
  const lo=num?c.min:0,hi=()=>num?c.max:c.options().length-1,cur=()=>num?(+c.get()||(c.id==="f"?21:c.id==="a"?6:0)):Math.max(0,c.options().findIndex(o=>o.v===String(c.get())));
  let ringN=0;
  const put=v=>{v=Math.max(lo,Math.min(hi(),v));if(num)c.set(+v.toFixed(2));else c.set(c.options()[v].v);sync()};
  drag(k,d=>put(cur()+d*(num?Math.max(c.stepBy,(c.max-c.min)/60>c.stepBy?Math.round((c.max-c.min)/60):c.stepBy):1)),{px:num?5:16,wheel:num?16:90});
  k.addEventListener("click",()=>{if(!k.moved&&!num)put((cur()+1)%(hi()+1))});
  const pick=num?null:h("select",{"aria-label":c.name,onchange:e=>{c.set(e.target.value);sync()}});
  function sync(){
    const n=num?11:hi()+1,p=(cur()-lo)/((hi()-lo)||1);if(ringN!==n){ringN=n;k.innerHTML=dialFace(Math.min(n,25));k.append(cap)}
    cap.style.transform=`rotate(${-135+270*p}deg)`;
    const tx=num?(+c.get()||c.type==="range"?String(c.get()).replace(".",I18N.dec):t("Auto","Auto")):c.text();val.textContent=tx;k.setAttribute("aria-valuenow",cur());k.setAttribute("aria-valuemin",lo);k.setAttribute("aria-valuemax",hi());k.setAttribute("aria-valuetext",tx);
    if(pick){pick.replaceChildren(...c.options().map(o=>new Option(o.l,o.v)));pick.value=c.get()}
  }
  return {el:h("div.cell.k",{},h("span.lab",{},c.name),k,h("span.pick",{},val,pick)),sync}
}
function rocker(c){
  const b=h("button.rock",{role:"switch","aria-label":c.name,onclick:()=>{c.set(!c.get());sync()}},h("i"));const v=h("span.val");
  const sync=()=>{b.setAttribute("aria-checked",c.get());v.textContent=c.text()};return {el:h("div.cell",{},h("span.lab",{},c.name),b,v),sync}
}
function chip(c){
  const i=h("input",{type:"color","aria-label":c.name,oninput:e=>c.set(e.target.value,false),onchange:e=>c.set(e.target.value)}),b=h("span.chip"),v=h("span.val");
  const sync=()=>{i.value=c.get();b.style.background=c.get();v.textContent=c.get().toUpperCase()};return {el:h("label.cell",{},h("span.lab",{},c.name),h("span.chipw",{},b,i),v),sync}
}
function push(c){const b=h("button.push",{onclick:()=>{c.run();sync()}});const sync=()=>{b.textContent=c.name;b.disabled=c.disabled();b.setAttribute("aria-pressed",c.id==="spin"?String(K3.auto):"false")};return {el:b,sync}}
function field(c){const i=h("input.txt",{type:"text","aria-label":c.name,oninput:e=>c.set(e.target.value)});const sync=()=>{if(app.getRootNode().activeElement!==i)i.value=c.get();i.placeholder=c.placeholder()};return {el:h("label.cell.wide",{},h("span.lab",{},c.name),i),sync}}
const make=c=>{const w=c.type==="check"?rocker(c):c.type==="color"?chip(c):c.type==="action"||c.type==="file"?push(c):c.type==="text"?field(c):knob(c);w.c=c;return w};
const act=(label,run,on)=>({el:h("button.push",{onclick:run,"aria-pressed":on?String(on()):null},label),sync(){if(on)this.el.setAttribute("aria-pressed",String(on()))}});

/* ---------- dial ---------- */
function spread(items,W,gap,lo,hi,fixed){
  if(fixed==="even"){items.sort((a,b)=>a.x-b.x);const w=Math.min(34*KL.S(),W/items.length);items.forEach((i,k)=>i.px=w*(k+.5));return}
  if(fixed){const w=W/fixed;items.forEach((i,k)=>i.px=w*(k+.5));return}
  items.sort((a,b)=>a.x-b.x||a.name.localeCompare(b.name));
  gap=Math.min(gap,W/(items.length+1));let p=-1e9;
  for(const i of items){i.px=Math.max(gap/2+(Math.min(hi,Math.max(lo,i.x))-lo)/(hi-lo)*(W-gap),p+gap);p=i.px}
  p=W+gap/2;for(let k=items.length-1;k>=0;k--){const i=items[k];if(i.px>p-gap)i.px=p-gap;p=i.px}
}
let model=null;
function tune(){
  const m=now(),d=model=m.tune(),was=d.bands.find(b=>b.items.some(i=>i.on)),wk=was&&mode+was.items.find(i=>i.on).key;
  if(wk&&wk!==tune.sel){tune.sel=wk;if(!d.bands.some(b=>b.id===bandNow&&b.items.some(i=>i.on)))bandNow=was.id}
  if(!d.bands.some(b=>b.id===bandNow&&b.items.length))bandNow=(d.bands.find(b=>b.items.some(i=>i.on))||d.bands.find(b=>b.items.length)||d.bands[0]).id;
  if(mob())return strip(d);
  const g=els.glass,Z=KL.S(),lw=126*Z,W=g.clientWidth-lw-24*Z,rows=d.bands.length,H=Math.max(d.tall?26:19,Math.min(34*Z,(innerHeight<820?150:190*Z)/rows)),q=query.trim().toLowerCase();
  g.style.setProperty("--rh",H+"px");
  const all=d.bands.flatMap(b=>b.items),xs=all.map(i=>i.x).filter(x=>x>0).sort((a,b)=>a-b),lo=d.metric?xs[0]:0,hi=d.metric?Math.min(xs[xs.length-1],xs[Math.floor(xs.length*.97)]*1.15):1;
  const box=h("div.bands",{role:"group"});let sel=null;
  if(d.cols)box.append(h("div.cols",{},d.cols.map((c,k)=>h("span",{style:{left:(k+.5)/d.fixed*100+"%"}},cut(c,14)))));
  for(const b of d.bands){
    if(b.flow){let x=0;for(const i of b.items){i.px=x+10*Z;x+=(34+Math.min(i.tag.length,16)*6.6)*Z}}else spread(b.items,W,9*Z,lo,hi,d.even?"even":d.metric?0:d.fixed);
    const line=h("div.line",{role:"listbox","aria-label":b.n,"aria-orientation":"horizontal"});let lastN=null;
    const nums=(d.num||[]).filter(n=>n>=lo&&n<=hi);
    for(const n of nums){const near=b.items.find(i=>i.x>=n);if(!near||near.x>n*1.12)continue;if(lastN!=null&&near.px-lastN<30*Z)continue;lastN=near.px;line.append(h("span.num",{style:{left:near.px+"px"}},n))}
    for(const i of b.items){
      const hitq=!q||(i.name+" "+(i.b?.brand||i.s?.brand||"")).toLowerCase().includes(q);
      const e=h("button.tick",{role:"option",tabindex:i.on?0:-1,"aria-selected":String(!!i.on),"aria-label":i.name,class:"tick"+(i.chip?" sq":"")+(i.word?" wd":"")+(i.thumb?" th":"")+(i.dot?" dt":"")+(i.c2?" tri":"")+(i.off?" off":"")+(hitq?"":" dim")+(q&&hitq?" lit":""),style:{left:i.px+"px","--c":i.col||"#fff","--m":i.c2||"","--a":i.c3||""}});
      if(i.word)e.textContent=cut(i.word,Math.max(6,Math.floor(W/d.fixed/8/Z)));if(i.thumb)e.innerHTML=i.thumb();if(i.tag)e.append(h("span.tg",{},cut(i.tag,16)));if(i.ab)e.dataset.ab=i.ab;
      e.item=i;i.el=e;i.band=b;line.append(e);if(i.on&&(!sel||b.id===bandNow))sel=i
    }
    box.append(h("div.band",{data:{on:b.id===bandNow}},h("button.bn",{onclick:()=>{bandNow=b.id;markBand()}},b.n),line))
  }
  els.bands.replaceWith(box);els.bands=box;
  if(m.ends){const e=t(m.ends[0],m.ends[2]||m.ends[0]);box.dataset.lo=e}
  if(sel)bandNow=sel.band.id;markBand();
  const foc=els.refocus&&all.find(i=>i.key===els.refocus);els.refocus=null;if(foc)foc.el.focus({preventScroll:true});
  needle(sel);els.sel=sel;read(preview||sel)
}
const markBand=()=>els.bands.querySelectorAll?.(".band").forEach((b,k)=>b.dataset.on=model.bands[k]?.id===bandNow);
function needle(i){
  const n=els.needle;n.hidden=!i||!i.el;if(n.hidden)return;
  const x=i.px+126*KL.S();n.style.transform=`translateX(${x}px)`;
}
function stepTune(d){
  const b=model.bands.find(b=>b.id===bandNow);if(!b?.items.length)return;
  let L=b.items.filter(i=>!i.off&&!i.el?.classList.contains("dim"));if(!L.length)return;
  const k=L.findIndex(i=>i.on),n=L[Math.max(0,Math.min(L.length-1,k<0?0:k+d))];
  if(n&&!n.on){els.dialA=(els.dialA||0)+d*14;els.dialCap.style.transform=`rotate(${els.dialA}deg)`;els.refocus=null;n.run();navigator.vibrate?.(4)}
}
function stepBand(d){const L=model.bands.filter(b=>b.items.length),k=L.findIndex(b=>b.id===bandNow);bandNow=L[(k+d+L.length)%L.length].id;markBand();if(mob())strip(model)}

/* Móvil: una banda cada vez; la escala pasa bajo la aguja, que está fija en el centro. */
let stripT,stripLock=0;
function strip(d){
  const b=d.bands.find(x=>x.id===bandNow)||d.bands[0];
  els.waves.replaceChildren(...d.bands.filter(x=>x.items.length).map(x=>h("button",{"aria-pressed":String(x===b),onclick:()=>{bandNow=x.id;strip(d)}},x.n)));
  const L=b.items.slice();if(d.metric)L.sort((a,c)=>a.x-c.x||a.name.localeCompare(c.name));
  const box=h("div.tape",{role:"listbox","aria-label":b.n});let on=0;
  L.forEach((i,k)=>{if(i.on)on=k;const m=h("span.mk",{class:"mk"+(i.chip?" sq":"")+(i.thumb?" th":"")+(i.c2?" tri":""),style:{"--c":i.col||"#cfd2cc","--m":i.c2||"","--a":i.c3||""}});if(i.thumb)m.innerHTML=i.thumb();
    const e=h("button",{role:"option","aria-selected":String(!!i.on),"aria-label":i.name,class:i.off?"off":"",onclick:()=>{stripLock=0;center(k,true)}},m,h("small",{},i.ab||(d.metric&&now().unit?Math.round(i.x):"")));e.item=i;box.append(e)});
  els.tape.replaceWith(box);els.tape=box;els.items=L;
  const center=(k,go)=>{const e=box.children[k];if(!e)return;box.scrollTo({left:e.offsetLeft-box.clientWidth/2+e.offsetWidth/2,behavior:go&&!RM.matches?"smooth":"instant"})};
  stripLock=performance.now()+400;center(on);
  let last=on;
  box.addEventListener("scroll",()=>{const w=box.children[0]?.offsetWidth||56,k=Math.max(0,Math.min(L.length-1,Math.round(box.scrollLeft/w)));if(k!==last){last=k;navigator.vibrate?.(3);read(L[k])}
    clearTimeout(stripT);if(performance.now()<stripLock)return;stripT=setTimeout(()=>{const i=L[last];if(i&&!i.on&&!i.off&&!i.word&&!i.a)i.run();else if(i&&(i.word||i.a)&&!i.on)i.run()},220)},{passive:true});
  read(L.find(i=>i.on)||null)
}

/* ---------- ficha del elemento sintonizado ---------- */
function read(i){
  const m=now(),x=i||m.cur?.();let r;
  if(!x)r={h:t("Compara dos teclados","Compare two keyboards"),s:t("Elige A y B en el dial","Pick A and B on the dial"),rows:[]};
  else if(x.sheet){const p=KL.price();r={h:st.name,s:(p.partial?t("Subtotal","Subtotal"):t("Estimación","Estimate"))+" ≈ "+KL.eur(p.total),rows:KL.spec().slice(0,mob()?0:7).map(r=>[r.k,cut(r.v,74)])}}
  else try{r=m.read(x)}catch{r={h:x.name,s:x.mat||"",rows:[]}}
  const box=els.read;box.replaceChildren(h("h2",{},r.h),h("p.sub",{},r.s||""));
  if(r.plan)box.append(h("div.plan",{html:r.plan}));if(r.pack)box.append(h("div.plan.pk",{html:KL.packSVG(r.pack.th,{grad:r.pack.grad})}));
  if(r.curve){const c=KL.curve(r.curve,150,64,100);box.append(h("div.curve",{html:`<svg viewBox="-4 -4 158 76" aria-hidden="true"><path class="ax" d="M0 0V64H150"/><path d="${c.d}"/><circle cx="${c.ax}" cy="${c.ay}" r="3"/></svg>`,title:t("Curva esquemática a partir de los datos del catálogo","Schematic curve from catalogue data")}))}
  if(r.rows.filter(Boolean).length)box.append(h("dl",{},r.rows.filter(Boolean).flatMap(([k,v])=>[h("dt",{},k),h("dd",{},v)])));
  if(r.note)box.append(h("p.note",{},r.note));
  if(r.bad)box.append(h("p.bad",{},t("No funciona con la PCB de este teclado.","Does not work with this keyboard's PCB.")));
  if(r.vars&&i?.on&&r.vars.vars.length>6)box.append(h("div.vars",{},h("select.txt",{"aria-label":t("Versión","Version"),onchange:e=>KL.applyBoard(r.vars,+e.target.value)},h("option",{value:""},t("Cambiar de versión…","Change version…")),r.vars.vars.map((v,k)=>h("option",{value:k},T(v.n))))));
  else if(r.vars&&i?.on)box.append(h("div.vars",{},r.vars.vars.map((v,k)=>h("button",{title:T(v.n),"aria-label":T(v.n),style:{"--c":v.c||"#888"},onclick:()=>KL.applyBoard(r.vars,k)}))));
}

/* ---------- mandos de cada función ---------- */
function panel(){
  const m=now();live=[];const box=els.params;box.replaceChildren();
  const put=(list,cls)=>{const g=h("div.set"+(cls?"."+cls:""));for(const w of list){live.push(w);g.append(w.el)}if(list.length)box.append(g)};
  for(const g of m.params){const L=group(g);put(L.filter(c=>c.type!=="action"&&c.type!=="file").map(make));put(L.filter(c=>c.type==="action"||c.type==="file").map(make),"pushes")}
  if(m.id==="switch"){put([act(t("Teclear una frase","Type a phrase"),()=>KL.sound.phrase()),C.macro&&make(C.macro)].filter(Boolean),"pushes")}
  if(m.id==="caps"){const n=KL.novelties();if(n){const s=h("div.novs");n.items.filter(x=>x.fits).slice(0,30).forEach(x=>s.append(h("button",{title:x.name,"aria-pressed":String(x.on),html:x.html,onclick:x.run})));
    box.append(h("div.set.nv",{},h("div.cell.wide",{},h("span.lab",{},t("Teclas del pack","Pack keys")),h("select.txt",{"aria-label":t("Tecla","Key"),onchange:e=>{KL.novelties(e.target.value);panel()}},n.slots.map(o=>h("option",{value:o.v,selected:o.v===n.slot},o.l)))),s))}}
  if(m.id==="keys"){
    put([{el:h("div.cell.wide",{},h("span.lab",{},t("Coger grupo","Pick a group")),h("select.txt",{"aria-label":t("Coger grupo","Pick a group"),onchange:e=>{const g=KL.keysets()[e.target.value];if(g)KL.select(g[1])}},h("option",{value:""},"—"),KL.keysets().map((g,i)=>h("option",{value:i},g[0])))),sync(){}},
      ...[["cap",t("Keycap","Keycap"),()=>[...KL.sel].map(id=>KL.keys().find(k=>k.id===id)).filter(Boolean).map(k=>capColors(k).cap)[0]],["leg",t("Leyenda","Legend"),()=>[...KL.sel].map(id=>KL.keys().find(k=>k.id===id)).filter(Boolean).map(k=>capColors(k).leg)[0]]].map(([k,n,g])=>chip({name:n,get:()=>g()||"#888888",set:v=>KL.sel.size&&KL.paint({[k]:v})})),
      {el:h("label.cell.wide",{},h("span.lab",{},t("Texto","Text")),h("input.txt",{type:"text",maxlength:12,placeholder:"GG",onchange:e=>KL.sel.size&&KL.paint({txt:e.target.value})})),sync(){}}]);
    put([act(t("Restaurar","Restore"),()=>KL.paint({erase:1})),act(t("Soltar selección","Clear selection"),()=>KL.select([])),make(C.artFile)],"pushes")}
  if(m.id==="compare"){
    const list=KL.cmp.options(),pick=(k,n)=>{const s=h("select.txt",{"aria-label":n,onchange:e=>{CMP[k]=e.target.value;startCmp()}});let g="",p=s;for(const o of list){if((o.g||"")!==g){g=o.g||"";p=g?h("optgroup",{label:g}):s;if(g)s.append(p)}p.append(new Option(o.l,o.v))}s.value=CMP[k];return h("label.cell.xwide",{},h("span.lab",{},n),s)};
    box.append(h("div.set",{},pick("a","A"),pick("b","B")));
    put([act("A",()=>{cmpSide=0;tune();panel()},()=>!cmpSide),act("B",()=>{cmpSide=1;tune();panel()},()=>!!cmpSide),act(t("Intercambiar","Swap"),()=>{[CMP.a,CMP.b]=[CMP.b,CMP.a];startCmp()}),act(t("Ficha","Specs"),()=>sheet("table")),act(t("Siluetas","Outlines"),()=>sheet("shape")),act(t("Escuchar los dos","Hear both"),()=>sheet("audio")),act(t("Quedarme A","Keep A"),()=>keep("a")),act(t("Quedarme B","Keep B"),()=>keep("b"))],"pushes")}
  if(m.id==="file"){
    put([make(C.name),make(C.motion),make(C.quality),make(C.mode),make(C.view)]);
    put([act(t("Guardar build","Save build"),KL.builds.save),act(t("Borrar build","Delete build"),()=>{const b=KL.builds.list().find(b=>b.name===st.name);if(b)KL.builds.remove(b.i);else say(t("Este build no está guardado.","This build is not saved."))}),act(t("Ficha, compra y drivers","Specs, shops and drivers"),()=>sheet("spec")),act(KL.en()?"Español":"English",()=>document.querySelector(`[data-setlang=${KL.en()?"es":"en"}]`).click())],"pushes")}
  syncPanel()
}
function syncPanel(){for(const w of live){if(w.c)w.el.hidden=w.c.hidden();if(!w.el.hidden)w.sync()}els.params.querySelectorAll(".set").forEach(s=>s.hidden=![...s.children].some(x=>!x.hidden))}

/* ---------- comparar y ficha completa ---------- */
function startCmp(){if(!CMP.b)CMP.b=KL.boards().find(b=>b.model==="Q1 Pro").key;const same=()=>{const A=cmpInfo(CMP.a),B=cmpInfo(CMP.b);return A&&B&&A.name===B.name};if(same()&&!startCmp.on)CMP.b=KL.boards().find(b=>b.model==="80HE").key;startCmp.on=1;KL.cmp.start(CMP.a,CMP.b);tune();panel();if(!els.sheet.hidden)sheet(els.sheet.dataset.k)}
function keep(k){const id=CMP[k];KL.cmp.load(id);go("board")}
function sheet(k){
  const s=els.sheet,b=els.sheetB;s.dataset.k=k;b.replaceChildren();s.hidden=false;
  const A=cmpInfo(CMP.a),B=CMP.b&&cmpInfo(CMP.b);
  els.sheetT.textContent=k==="spec"?st.name:A.name+" / "+B.name;
  if(k==="spec"){b.append(h("dl.full",{},KL.spec().flatMap(r=>[h("dt",{},r.k),h("dd",{},r.v)])));KL.extras(b)}
  else if(k==="audio")KL.cmp.listen(b,A.s,B.s);
  else{b.innerHTML=k==="table"?KL.cmp.table(A,B):KL.cmp.shapes(A,B);b.querySelectorAll("[data-al]").forEach(x=>x.onclick=()=>{CMP.align=x.dataset.al;sheet(k)})}
  if(KL.en())b.querySelectorAll("th,td,small,h4,summary b,summary small,span,p").forEach(e=>{if(e.childNodes.length===1&&e.firstChild.nodeType===3)e.textContent=T(e.textContent)});
  layout();els.sheetX.focus()
}
function closeSheet(){els.sheet.hidden=true;stopListening();layout()}

function go(id){
  const was=mode;mode=id;const m=now();query="";if(els.find)els.find.value="";preview=null;if(id!=="file")closeSheet();
  if(was==="compare"&&id!=="compare"){KL.cmp.exit();startCmp.on=0}
  if(m.view&&st.view!==m.view){st.view=m.view;if(m.view==="caps")capsAnim();render()}
  els.keys.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.m===id)));
  app.dataset.mode=id;if(id==="keys"&&!artSheet.img)KL.artReady(()=>{if(app.isConnected&&mode==="keys")tune()});layout();
  if(id==="compare")startCmp();else{if(m.cam&&!K3.cmp)KL.cam(m.cam);tune();panel()}
}
function layout(){
  if(!els.view)return;const a=app.getBoundingClientRect(),v=els.view.getBoundingClientRect(),r=mob()?0:12;
  KL.inset({top:v.top-a.top+6,left:v.left-a.left+r,right:a.right-v.right+(els.sheet.hidden||mob()?16:els.sheet.offsetWidth+16),bottom:a.bottom-v.bottom+6})
}
let sayT;const say=m=>{els.say.textContent=m;els.say.dataset.on=1;clearTimeout(sayT);sayT=setTimeout(()=>els.say.dataset.on=0,3200)};

/* ---------- marcas sobre el teclado ---------- */
function marks(){
  const svg=els.over;let s="";
  for(const id of KL.sel){const p=KL.keyShape(id);if(p)s+=`<polygon points="${p.map(([x,y])=>x+","+(y-off)).join(" ")}"/>`}
  if(area){const {x0,y0,x1,y1}=area;s+=`<rect x="${Math.min(x0,x1)}" y="${Math.min(y0,y1)-off}" width="${Math.abs(x1-x0)}" height="${Math.abs(y1-y0)}"/>`}
  if(svg.k!==s){svg.k=s;svg.innerHTML=s}
}
let off=0;

UI.define(1,{css:CSS,fonts:FONTS,floor:0,
skin:`:root{color-scheme:light;--bg:#dcddd8;--panel:#e7e8e4;--panel2:#f1f2ee;--line:#a9aca6;--txt:#1b1d1c;--mut:#565a56;--acc:#1b1d1c;--accTxt:#f4f5f1;--sel:#c9ccc4}
html[data-ui="1"] body{font-family:Panel,sans-serif}`,
mount(a,x){
  app=a;io=x;Object.assign(CMP_COL,["#1b1d1c","#d1281c"]);
  const F=(tag,p,...k)=>h(tag,p,...k);
  els={};live=[];
  els.over=h("svg",{class:"over","aria-hidden":"true"});
  els.bands=h("div.bands");els.needle=h("div.needle",{hidden:true});els.tape=h("div.tape");els.waves=h("div.waves");
  els.find=h("input",{type:"search",placeholder:t("Buscar en el dial","Search the dial"),"aria-label":t("Buscar en el dial","Search the dial"),oninput:e=>{query=e.target.value;tune()},onkeydown:e=>{if(e.key==="Enter"){const i=model.bands.flatMap(b=>b.items).find(i=>i.el?.classList.contains("lit")&&!i.off);i?.run()}}});
  els.glass=h("section.glass",{"aria-label":t("Dial","Dial")},els.bands,els.needle);
  els.mglass=h("section.mglass",{},els.waves,h("div.tapew",{},els.tape));
  els.read=h("section.read",{"aria-live":"polite"});els.view=h("div.view");
  els.params=h("div.params");els.dialCap=h("span.cap");
  els.dial=h("div.dial",{role:"slider",tabindex:0,"aria-label":t("Sintonizar: gira para recorrer la banda","Tune: turn to move along the band"),html:dialFace(41,1)},els.dialCap);
  drag(els.dial,(d,e)=>e.type==="keydown"&&/ArrowUp|ArrowDown/.test(e.key)?stepBand(-d):stepTune(d),{px:18,wheel:70});
  els.dial.addEventListener("click",()=>{if(!els.dial.moved)KL.sound.hear()});
  els.snd=h("button.push.snd",{onclick:()=>{KL.sound.toggle();top()}});
  els.keys=h("nav.keys",{"aria-label":t("Funciones","Functions")},MODES.map(m=>h("button",{data:{m:m.id},onclick:()=>go(m.id)},t(...m.n))));
  els.name=h("input.nm",{type:"text","aria-label":t("Nombre del build","Build name"),maxlength:60,oninput:e=>C.name.set(e.target.value)});
  els.price=h("button.price",{onclick:()=>{go("file");sheet("spec")}});
  els.undo=h("button",{onclick:KL.undo,"aria-label":t("Deshacer","Undo")},t("Deshacer","Undo"));els.redo=h("button",{onclick:KL.redo},t("Rehacer","Redo"));
  els.sheetT=h("h2");els.sheetB=h("div.body");els.sheetX=h("button.push",{onclick:closeSheet},t("Cerrar","Close"));
  els.sheet=h("section.sheet",{hidden:true},h("header",{},els.sheetT,els.sheetX),els.sheetB);
  els.say=h("div.say",{role:"status"});
  app.append(h("slot",{name:"stage"}),els.over,
    h("div.plate",{},
      h("header.top",{},h("b.mark",{},"KeebLab"),els.name,h("span.sp"),els.find,els.undo,els.redo,h("button.sh",{onclick:()=>C.share.run()},t("Copiar enlace","Copy link")),h("button",{onclick:KL.builds.save},t("Guardar","Save")),els.price),
      els.glass,h("div.mid",{},els.read,els.view,els.say),els.mglass,
      h("div.deck",{},els.params,h("div.tuner",{},els.dial,els.snd)),els.keys),els.sheet);
  io.listen(app,"pointerover",e=>{const i=e.target.closest?.(".tick")?.item;if(i&&e.pointerType==="mouse"){preview=i;read(i);i.el.classList.add("hov")}});
  io.listen(app,"pointerout",e=>{const i=e.target.closest?.(".tick")?.item;if(i){preview=null;i.el.classList.remove("hov");read(els.sel)}});
  io.listen(app,"click",e=>{const i=e.target.closest?.(".tick")?.item;if(i){bandNow=i.band.id;els.refocus=e.detail?null:i.key;i.run();if(!now().ab)setTimeout(()=>{markBand()},0)}});
  io.listen(app,"keydown",e=>{const k=e.target.closest?.(".tick");if(!k)return;const L=k.item.band.items,i=L.indexOf(k.item),d={ArrowRight:1,ArrowLeft:-1}[e.key];
    if(d&&L[i+d]){e.preventDefault();L[i+d].el.focus();read(L[i+d])}else if(e.key==="ArrowDown"||e.key==="ArrowUp"){e.preventDefault();const B=model.bands.filter(b=>b.items.length),j=B.indexOf(k.item.band)+(e.key==="ArrowDown"?1:-1);if(B[j]){const near=B[j].items.reduce((a,b)=>Math.abs(b.px-k.item.px)<Math.abs(a.px-k.item.px)?b:a);near.el.focus();read(near)}}});
  io.listen(window,"keydown",e=>{if(e.key==="Escape"){if(!els.sheet.hidden)closeSheet();else KL.select([])}else if((e.ctrlKey||e.metaKey)&&e.code==="KeyZ"&&!e.composedPath()[0].matches?.("input[type=text],input[type=search]")){e.preventDefault();e.shiftKey?KL.redo():KL.undo()}});
  const ro=new ResizeObserver(()=>{app.dataset.mob=mob();if(mode){tune();layout()}});ro.observe(app);io.on(()=>ro.disconnect());
  app.dataset.mob=mob();top();requestAnimationFrame(()=>go(mode&&mode!=="compare"?mode:"board"))
},
render(){if(!mode)return;top();if(!mob()||performance.now()>stripLock)tune();else read(model?.bands.flatMap(b=>b.items).find(i=>i.on));if(mode==="caps"&&panel.th!==st.themeName){panel.th=st.themeName;panel()}syncPanel()},
frame(){off=app.getBoundingClientRect().top;marks()},
select(){if(mode==="keys"){syncPanel();tune()}marks()},
area(x){area=x;marks()},
pick({hit,add}){if(!hit||K3.cmp){if(!hit)KL.select([]);return}
  if(hit.key&&st.view==="caps"&&mode==="keys")KL.select(hit.key,add?"toggle":"set");
  else if(hit.part==="base"||hit.part==="usb")go("base");else if(hit.part==="case"&&!["case","light","sound"].includes(mode))go("case")},
builds(){if(mode==="file")tune()},history(){if(els.undo)top();if(mode==="file")tune()},toast(m){say(m)}
});
function top(){
  if(app.getRootNode().activeElement!==els.name)els.name.value=st.name;const p=KL.price();
  els.price.replaceChildren((p.partial?t("Subtotal ","Subtotal "):"")+"≈ "+KL.eur(p.total));
  els.undo.disabled=KL.hist.at<1;els.redo.disabled=KL.hist.at>=KL.hist.list.length-1;
  els.snd.textContent=KL.sound.on?t("Sonido activado","Sound on"):t("Sonido apagado","Sound off");els.snd.setAttribute("aria-pressed",String(KL.sound.on))
}
