/* ============ UI: selector temporal de propuestas ============
   ?ui=1…5 abre una propuesta y ?ui=0 (o nada) la web original. Cambiar de propuesta no recarga la página: el teclado,
   la cámara, el historial y el sonido se conservan. Cada propuesta vive en un shadow DOM, sin heredar los estilos de la web. */
const UI=(()=>{
const NAMES=[["Original","Original"],["Sintonía","Tuner"],["Plató","Studio set"],["Sesión","Session"],["Papel","Paper"],["Capas","Layers"]];
const defs={},wait={},stage=$("#stage"),home={parent:stage.parentNode,next:stage.nextSibling},root=document.documentElement;
let cur=0,host=null,off=[],strip=null,def=null;
KL.tool="orbit";
const define=(n,d)=>{defs[n]=d};
function load(n){
  if(defs[n])return Promise.resolve();
  return wait[n]??=new Promise((ok,ko)=>{
    const src=document.getElementById("ui"+n),s=document.createElement("script");
    if(!src)return ko(Error("ui"+n));
    if(src.dataset.src){s.src=src.dataset.src;s.onload=ok;s.onerror=()=>{delete wait[n];ko(Error("red"))}}
    else{ // en el archivo único el código ya está en la página: se ejecuta cuando UI termina de definirse
      s.textContent=src.textContent;queueMicrotask(()=>{document.head.append(s);ok()});return
    }
    document.head.append(s)
  })
}
function unmount(){
  off.splice(0).forEach(f=>f());def?.unmount?.();def=null;
  if(K3.cmp)cmp3DExit();
  KL.sel.clear();KL.tool="orbit";KL.ground();Object.assign(KL.pad,{top:0,right:0,bottom:0,left:0,to:null});KL.applyInset();
  stage.removeAttribute("slot");home.parent.insertBefore(stage,home.next);
  host?.remove();host=null;$("#uiSkin")?.remove();delete root.dataset.ui
}
async function show(n,push=true){
  n=+n||0;if(n<0||n>5)n=0;
  if(n===cur&&(host||!n)){sync();return}
  if(n){root.classList.add("ui-load");try{await load(n)}catch{root.classList.remove("ui-load");toast(KL.t("No se pudo cargar esta propuesta. Comprueba la conexión.","This design could not be loaded. Check your connection."));return}}
  if(cur)unmount();
  cur=n;root.classList.remove("ui-load");
  if(push){const u=new URL(location.href);n?u.searchParams.set("ui",n):u.searchParams.delete("ui");try{history.replaceState(history.state,"",u)}catch{}}
  if(n){
    if(!$("#wz").hidden)$("#wz").hidden=true;
    if(TS.on)tsClose();$("#cmp").hidden=true;$("#lightPanel").hidden=true;document.body.classList.remove("present");
    if(PAINT.on)setPaint(false);
    def=defs[n];root.dataset.ui=n;
    if(def.fonts&&!def.fonted){def.fonted=1;const s=document.createElement("style");s.textContent=def.fonts;document.head.append(s)}
    if(def.skin){const s=document.createElement("style");s.id="uiSkin";s.textContent=def.skin;document.head.append(s)}
    host=document.createElement("div");host.id="kl";host.dataset.noi18n="";
    const shadow=host.attachShadow({mode:"open"}),style=document.createElement("style"),app=document.createElement("div");
    style.textContent=BASE+def.css;app.className="app";shadow.append(style,app);
    // Escribir en un campo o pulsar un botón no debe hundir las teclas del 3D.
    for(const type of ["keydown","keyup"])shadow.addEventListener(type,e=>{
      const el=e.composedPath()[0];
      if(el.matches?.("input:not([type=range]):not([type=color]):not([type=checkbox]),textarea,select")||(e.code==="Space"||e.code==="Enter"||e.key.startsWith("Arrow"))&&el.closest?.("button,a,summary,input,[role=slider],[role=listbox],[tabindex]")){
        if(e.key!=="Escape"&&!(e.ctrlKey||e.metaKey)&&!e.altKey)e.stopPropagation()}
    });
    stage.slot="stage";host.append(stage);document.body.prepend(host);
    st.mode="3d";K3.view=K3.view||"iso";
    off.push(KL.on("render",()=>def?.render?.()),KL.on("frame",()=>def?.frame?.()),KL.on("select",()=>def?.select?.()),KL.on("toast",m=>def?.toast?.(m)),
      KL.on("pick",x=>def?.pick?.(x)),KL.on("hover",x=>def?.hover?.(x)),KL.on("history",()=>def?.history?.()),KL.on("builds",()=>def?.builds?.()),KL.on("area",x=>def?.area?.(x)));
    def.mount(app,{shadow,on:f=>off.push(f),listen(target,type,f,o){target.addEventListener(type,f,o);off.push(()=>target.removeEventListener(type,f,o))}});
    KL.ground(def.floor);K3.autoFrame=true;render()
  }else{Object.assign(CMP_COL,["#a27bff","#ff9f43"]);render()}
  if(K3.ok){K3.lw=0;resize3D();K3.autoFrame=true;KL.applyInset();if(K3.dims)camTo(K3.view)}
  sync()
}
/* Estilos mínimos comunes a todas: nada visual, solo comportamiento. */
const BASE=`:host{position:fixed;inset:var(--sw,0px) 0 0 0;display:block;contain:layout style;overflow:hidden}
*,*::before,*::after{box-sizing:border-box}.app{position:absolute;inset:0;overflow:hidden;-webkit-text-size-adjust:100%}
button,input,select,textarea{font:inherit;color:inherit;letter-spacing:inherit}button{background:none;border:0;padding:0;cursor:pointer;text-align:inherit;-webkit-tap-highlight-color:transparent}
button:disabled{cursor:default}h1,h2,h3,h4,p,ul,ol,figure,dl,dd{margin:0;padding:0}ul,ol{list-style:none}[hidden]{display:none!important}
svg{display:block}a{color:inherit}.vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
::slotted(#stage){position:absolute!important;inset:0!important}
@media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:.01ms!important;animation-duration:.01ms!important}}`;

/* ---------- visor: clics, paso del ratón y selección por área ---------- */
let down=null,last=0;
stage.addEventListener("pointerdown",e=>{
  if(!cur||!e.isPrimary)return;
  down={x:e.clientX,y:e.clientY,b:e.button,area:(KL.tool==="select"||e.shiftKey)&&e.button===0&&!K3.cmp};
  if(down.area){e.stopImmediatePropagation();e.preventDefault();stage.setPointerCapture(e.pointerId)}
},true);
stage.addEventListener("pointermove",e=>{
  if(!cur)return;
  if(down?.area){KL.emit("area",{x0:down.x,y0:down.y,x1:e.clientX,y1:e.clientY});e.stopPropagation();return}
  const now=performance.now();if(down||e.pointerType!=="mouse"||now-last<70)return;last=now;
  KL.emit("hover",{hit:KL.hit(e.clientX,e.clientY,def?.deepHover),x:e.clientX,y:e.clientY})
},true);
stage.addEventListener("pointerleave",()=>{if(cur)KL.emit("hover",{hit:null})});
window.addEventListener("pointerup",e=>{
  const d=down;down=null;if(!cur||!d)return;
  const moved=Math.hypot(e.clientX-d.x,e.clientY-d.y)>6;
  if(d.area&&moved){
    const x0=Math.min(d.x,e.clientX),x1=Math.max(d.x,e.clientX),y0=Math.min(d.y,e.clientY),y1=Math.max(d.y,e.clientY);
    const ids=KL.keys().filter(k=>{const s=KL.keyShape(k.id);if(!s)return false;const x=(s[0][0]+s[2][0])/2,y=(s[0][1]+s[2][1])/2;return x>x0&&x<x1&&y>y0&&y<y1}).map(k=>k.id);
    KL.emit("area",null);KL.select(ids,e.ctrlKey||e.metaKey?"add":"set");return
  }
  KL.emit("area",null);
  if(!moved&&d.b===0)KL.emit("pick",{hit:KL.hit(e.clientX,e.clientY,true),x:e.clientX,y:e.clientY,add:e.shiftKey||e.ctrlKey||e.metaKey,touch:e.pointerType!=="mouse"})
},true);

/* ---------- tira de evaluación ---------- */
function buildStrip(){
  const box=document.createElement("div");box.id="klsw";box.dataset.noi18n="";const sh=box.attachShadow({mode:"open"});
  sh.innerHTML=`<style>:host{position:fixed;inset:0 0 auto 0;z-index:9999;height:32px;display:block}:host([off]){display:none}
nav{height:32px;display:flex;align-items:center;background:#fff;color:#111;font:12px/1 system-ui,sans-serif;border-bottom:1px solid #111;overflow-x:auto;scrollbar-width:none}
nav::-webkit-scrollbar{display:none}span{padding:0 12px;color:#555;white-space:nowrap}button,a{font:inherit;color:#111;background:none;border:0;height:31px;padding:0 12px;cursor:pointer;white-space:nowrap}
button[aria-pressed=true]{background:#111;color:#fff}button:hover{background:#e6e6e6}button[aria-pressed=true]:hover{background:#111}button:focus-visible{outline:2px solid #0050d8;outline-offset:-3px}
.x{margin-left:auto;color:#555}@media(max-width:700px){span{display:none}button{padding:0 11px}.x{position:sticky;right:0;background:#fff;border-left:1px solid #111}}</style><nav></nav>`;
  const nav=sh.querySelector("nav"),lab=document.createElement("span");lab.textContent=KL.t("Propuestas","Designs");nav.append(lab);
  NAMES.forEach((n,i)=>{const b=document.createElement("button");b.type="button";b.dataset.ui=i;b.textContent=i?`0${i} ${KL.t(...n)}`:KL.t(...n);b.title="Alt+"+i;b.onclick=()=>show(i);nav.append(b)});
  const x=document.createElement("button");x.className="x";x.textContent=KL.t("Ocultar","Hide");x.title=KL.t("Vuelve con Alt+S o tocando con tres dedos","Bring it back with Alt+S or a three-finger tap");x.onclick=()=>bar(false);nav.append(x);
  document.body.append(box);strip=box
}
function bar(open){
  store.set("keeblab-ui-bar",open);strip.toggleAttribute("off",!open);root.style.setProperty("--sw",open?"32px":"0px");
  if(!open)toast(COARSE.matches?KL.t("Selector oculto. Toca con tres dedos para recuperarlo.","Selector hidden. Tap with three fingers to bring it back."):KL.t("Selector oculto. Alt+S lo recupera.","Selector hidden. Alt+S brings it back."))
}
const sync=()=>strip?.shadowRoot.querySelectorAll("[data-ui]").forEach(b=>b.setAttribute("aria-pressed",String(+b.dataset.ui===cur)));
window.addEventListener("keydown",e=>{
  if(!e.altKey||e.ctrlKey||e.metaKey)return;
  const n=/^Digit([0-5])$/.exec(e.code);
  if(n){e.preventDefault();show(n[1])}else if(e.code==="KeyS"){e.preventDefault();bar(strip.hasAttribute("off"))}
},true);
window.addEventListener("touchstart",e=>{if(e.touches.length===3)bar(strip.hasAttribute("off"))},{passive:true});

/* ---------- enganches con la web original ---------- */
KL.mirror();
{const r=render;render=function(...a){r.apply(this,a);KL.track();KL.emit("render")}}
// drawScene llega con three.js: se engancha al arrancar el visor
{const i=init3D;init3D=function(){i();if(K3.ok&&!init3D.on){init3D.on=1;KL.ground(KL.ground.op);if(cur&&KL.cam.next)K3.view=KL.cam.next;const d=drawScene;drawScene=function(){d();if(cur)KL.emit("frame")}}}}
{const f=fitDist;fitDist=function(dir,t){return cur&&K3.box?KL.fit(dir,t):f(dir,t)}}
{const o=toast;toast=function(m){if(cur&&KL.quiet)return;cur?KL.emit("toast",KL.T(m)):o(m)}}
{const z=resize3D;resize3D=function(){const w=K3.lw,hh=K3.lh;z();if(cur&&(w!==K3.lw||hh!==K3.lh)){KL.applyInset();if(K3.autoFrame&&K3.dims){K3.cam.position.copy(camPos(K3.view));K3.ctl.target.copy(camTarget());K3.ctl.update()}}}}
{const w=wzOpen;wzOpen=function(){if(show.boot){show.boot=0;return}w()}}
K3.free=(w,h)=>cur?KL.free(w,h):w/h;
KL.track();buildStrip();
{const q=new URLSearchParams(location.search),n=+q.get("ui")||0;
  const open=q.has("bar")?q.get("bar")!=="0":store.get("keeblab-ui-bar",true);strip.toggleAttribute("off",!open);root.style.setProperty("--sw",open?"32px":"0px");
  if(n)show(n,false);else sync()}
return {show,define,bar,get current(){return cur},NAMES}
})();
