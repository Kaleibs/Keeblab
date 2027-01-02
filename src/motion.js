// Movimiento de la interfaz, sin dependencias. Las ideas vienen de number-flow, Motion, react-spring, Motion Primitives
// y Magic UI (licencia MIT); el código es propio. Guía: docs/movimiento.md.
// Regla común: cada efecto empieza y acaba en el mismo aspecto que tendría la página sin él. Si algo falla o el
// sistema pide menos movimiento, no se ve nada raro, solo el cambio de golpe.
const motionOff=()=>RM.matches||!document.body.animate;

/* ---------- muelles ----------
   Curva de un muelle amortiguado para CSS y WAAPI. bounce: 0 no rebota, 1 no para nunca (como en Motion). */
function springCurve(bounce=0,steps=36){
  const z=Math.max(.05,1-bounce),T=z<1?6.2/z:9.2,wd=Math.sqrt(Math.max(0,1-z*z)),out=[];
  for(let i=0;i<=steps;i++){
    const t=T*i/steps,e=Math.exp(-z*t);
    out.push(i===steps?1:+(1-e*(z<1?Math.cos(wd*t)+z/wd*Math.sin(wd*t):1+t)).toFixed(4))
  }
  return "linear("+out.join(",")+")"
}
const SPRING={};
function springInit(){
  const ok=window.CSS&&CSS.supports("transition-timing-function","linear(0,1)");
  SPRING.soft=ok?springCurve(.12):"cubic-bezier(.22,1,.36,1)";
  SPRING.firm=ok?springCurve(0):"cubic-bezier(.16,1,.3,1)";
  if(ok)document.documentElement.style.setProperty("--e-out-back",springCurve(.3)) // los rebotes de la hoja de estilos
}

/* ---------- cifras que ruedan (number-flow) ----------
   El texto real está siempre en la página; mientras dura el giro, cada cifra enseña una tira 0-9 por encima. */
function rollText(el,txt){
  const old=el._roll;el._roll=txt;
  if(old===txt)return;
  const num=s=>parseFloat(String(s).replace(/[^\d,]/g,"").replace(",","."));
  el._rollEnd?.();
  if(old==null||motionOff()||!el.isConnected||!el.offsetWidth){el.textContent=txt;return}
  const up=num(txt)>=num(old),w0=el.offsetWidth;
  // Las cifras se emparejan por su sitio, contando desde el final: unidades con unidades.
  const a=old.replace(/\D/g,"").split("").reverse(),n=txt.replace(/\D/g,"").length;
  let i=n;
  el.replaceChildren(...[...txt].map(ch=>{
    if(!/\d/.test(ch))return document.createTextNode(ch);
    const s=document.createElement("span");s.className="nf";s.textContent=ch;
    const from=a[--i],to=+ch;s._y=from==null?null:+from===to?undefined:[+from,to];return s
  }));
  const runs=[];
  for(const s of el.querySelectorAll(".nf")){
    if(s._y===undefined)continue;
    if(s._y===null){runs.push(s.animate({opacity:[0,1]},{duration:260,easing:"ease-out"}));continue}
    let [f,t]=s._y;if(up&&t<f)t+=10;if(!up&&t>f)f+=10;
    s.classList.add("on");
    runs.push(s.animate({transform:[`translateY(${-1.3*f}em)`,`translateY(${-1.3*t}em)`]},{duration:620,easing:SPRING.firm,pseudoElement:"::before",fill:"both"}))
  }
  const w1=el.offsetWidth;
  if(Math.abs(w1-w0)>1)runs.push(el.animate({width:[w0+"px",w1+"px"]},{duration:320,easing:SPRING.firm}));
  const end=el._rollEnd=()=>{if(el._rollEnd!==end)return;el._rollEnd=null;runs.forEach(r=>r.cancel());el.textContent=txt};
  Promise.all(runs.map(r=>r.finished)).then(end,()=>{})
}

/* ---------- la selección se desliza de una opción a otra (layoutId de Motion) ----------
   Solo se mueve con transform, así que no se entrecorta aunque a la vez se esté montando el 3D. */
function glide(box,from,to){
  if(motionOff()||!from||!to||from===to)return;
  const a=from.getBoundingClientRect(),b=to.getBoundingClientRect(),c=box.getBoundingClientRect();
  if(!a.width||!b.width||Math.abs(a.top-b.top)>4)return; // en otra fila cruzaría por encima del resto
  box._glide?.();
  const pill=document.createElement("i");pill.className="glide";pill.setAttribute("aria-hidden","true");
  Object.assign(pill.style,{left:b.left-c.left-box.clientLeft+box.scrollLeft+"px",top:b.top-c.top-box.clientTop+"px",width:b.width+"px",height:b.height+"px",borderRadius:getComputedStyle(to).borderRadius});
  box.append(pill);box.classList.add("gliding");
  const run=pill.animate({transform:[`translateX(${a.left-b.left}px) scaleX(${a.width/b.width})`,"none"]},{duration:420,easing:SPRING.soft});
  const end=box._glide=()=>{
    if(box._glide!==end)return;
    box._glide=null;run.cancel();pill.remove();
    box.classList.add("glided");box.classList.remove("gliding"); // el botón recupera su fondo sin repetir la transición
    requestAnimationFrame(()=>requestAnimationFrame(()=>box.classList.remove("glided")))
  };
  run.finished.then(end,()=>{})
}
function glideInit(){
  const seen=new MutationObserver(list=>{
    const first=new Map();for(const r of list)if(!first.has(r.target))first.set(r.target,r.oldValue);
    const box=new Map();
    for(const [b,was] of first){
      const is=b.getAttribute("aria-pressed");if(was===is)continue;
      const p=b.parentElement,q=box.get(p)||box.set(p,{}).get(p);
      if(is==="true")q.to=b;else if(was==="true")q.from=b
    }
    for(const [p,q] of box)glide(p,q.from,q.to)
  });
  const watch=el=>seen.observe(el,{subtree:true,attributes:true,attributeOldValue:true,attributeFilter:["aria-pressed"]});
  document.querySelectorAll(".seg,.langsw,#mnav").forEach(watch);
  glideInit.watch=watch
}

/* ---------- ficha: al cambiar una pieza solo se mueve el dato que ha cambiado ---------- */
function specDiff(box,all){
  const now=new Map([...box.querySelectorAll(".it")].map(it=>[it.firstChild.textContent,it.lastChild]));
  const old=specDiff.old;specDiff.old=new Map([...now].map(([k,e])=>[k,e.textContent]));
  if(!old||all||motionOff())return;
  for(const [k,e] of now)if(old.get(k)!==e.textContent)
    e.animate({opacity:[0,1],transform:["translateY(7px)","none"],filter:["blur(3px)","none"]},{duration:420,easing:SPRING.firm})
}
// Un destello recorre una vez el borde de la ficha al cargar otro teclado (Border Beam, sin repetirse).
function specBeam(box){
  if(motionOff())return;
  box.querySelector(".beam")?.remove();
  const b=document.createElement("i");b.className="beam";b.setAttribute("aria-hidden","true");b.append(document.createElement("i"));box.append(b);
  const go=b.firstChild.animate({offsetDistance:["0%","100%"],opacity:[0,1,1,0]},{duration:1500,easing:"cubic-bezier(.45,.05,.35,1)"});
  go.finished.then(()=>b.remove(),()=>b.remove())
}

/* ---------- icono que confirma: enlace copiado, PNG listo, build guardado ---------- */
function confirmIcon(btn){
  const use=btn?.querySelector(".ico use");if(!use||btn._ok)return;
  const was=use.getAttribute("href"),svg=use.parentNode;
  const swap=(id,cb)=>{
    use.setAttribute("href",id);
    if(!motionOff())svg.animate({transform:["scale(.4)","none"],opacity:[0,1]},{duration:380,easing:SPRING.soft});
  };
  swap("#i-check");btn.classList.add("okd");
  btn._ok=setTimeout(()=>{btn._ok=0;btn.classList.remove("okd");swap(was)},1500)
}

/* ---------- nombres de los botones de icono ----------
   El aviso del navegador tarda más de un segundo; este sale enseguida y, de un botón al siguiente, al momento. */
function tipInit(){
  if(!matchMedia("(hover:hover) and (pointer:fine)").matches)return;
  const tip=document.createElement("div");tip.className="tip";tip.setAttribute("role","presentation");tip.hidden=true;document.body.append(tip);
  let el=null,timer=0,last=0,used=null; // used: recién pulsado, no volver a enseñarlo hasta salir de él
  const hide=()=>{
    clearTimeout(timer);if(!el)return;
    if(!tip.hidden)last=performance.now();
    if(!el.title&&el._tip)el.title=el._tip;el=null;tip.hidden=true
  };
  const show=b=>{
    if(el===b)return;hide();if(!b.title||b.getAttribute("aria-expanded")==="true")return;
    el=b;b._tip=b.title;b.removeAttribute("title");if(!b.hasAttribute("aria-label")&&!b.textContent.trim())b.setAttribute("aria-label",b._tip);
    timer=setTimeout(()=>{
      if(!b.isConnected)return hide();
      tip.textContent=b._tip;tip.hidden=false;
      const r=b.getBoundingClientRect(),w=tip.offsetWidth;
      tip.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left+r.width/2-w/2))+"px";tip.style.top=r.bottom+9+"px"
    },performance.now()-last<350?0:320)
  };
  document.addEventListener("pointerover",e=>{const b=e.target.closest?.(".toolbar .btn");if(b!==used)used=null;b&&!used?show(b):hide()});
  document.addEventListener("pointerdown",e=>{used=e.target.closest?.(".toolbar .btn");hide()},true);document.addEventListener("keydown",hide,true);
  document.addEventListener("pointerleave",hide);addEventListener("blur",hide)
}

/* ---------- primera entrada en 3D ----------
   Antes la zona se quedaba vacía mientras la gráfica preparaba los materiales. Ahora sigue el dibujo 2D, atenuado,
   hasta que hay un teclado 3D que enseñar. Lo que se mueve va con transform: no se para aunque la página esté ocupada. */
function stagePrep(from){
  const box=$("#three");if(stagePrep.el||K3.seen)return;
  const w=stagePrep.el=document.createElement("div");w.className="prep3d";
  const note=document.createElement("span");note.textContent=I18N.lang==="en"?"Preparing 3D":"Preparando el 3D";note.dataset.noi18n="";
  const bar=document.createElement("i");bar.append(document.createElement("i"));
  if(from?.width){
    const svg=$("#kb").cloneNode(true);svg.removeAttribute("id");svg.removeAttribute("style");svg.setAttribute("aria-hidden","true");
    svg.querySelectorAll(".kin").forEach(g=>g.classList.remove("kin"));w.append(svg)
  }
  w.append(note,bar);box.append(w);
  if(from?.width){
    const svg=w.firstChild,r=svg.getBoundingClientRect();
    if(r.width&&!motionOff())svg.animate({transform:[`translate(${from.left+from.width/2-r.left-r.width/2}px,${from.top+from.height/2-r.top-r.height/2}px) scale(${from.width/r.width})`,"none"],opacity:[1,.42]},{duration:520,easing:SPRING.firm})
  }
}
function stageReady(){
  const w=stagePrep.el;if(!w)return;stagePrep.el=null;
  if(motionOff())return w.remove();
  w.classList.add("out");w.animate({opacity:[1,0]},{duration:420,easing:"ease-out",fill:"forwards"}).finished.then(()=>w.remove(),()=>w.remove())
}

/* ---------- cámara con muelle (react-spring) ----------
   Muelle crítico en coordenadas de órbita. Si se cambia de vista a medio viaje conserva la velocidad: gira hacia el
   nuevo sitio en vez de frenar en seco y volver a arrancar. */
const CAM={v:null,at:0};
function cameraSpring(a,now){
  if(!a.orbit){
    const orbit=(p,t)=>{const s=new THREE.Spherical().setFromVector3(p.clone().sub(t));return [s.theta,s.phi,s.radius,t.x,t.y,t.z]};
    const from=orbit(a.p0,a.t0),to=orbit(a.p1,a.t1),turn=to[0]-from[0];
    from[0]=to[0]-Math.atan2(Math.sin(turn),Math.cos(turn)); // por el lado corto
    a.orbit={from,to,w:9.2/((a.dur||620)/1000),v:[0,0,0,0,0,0]};
    if(CAM.v&&now-CAM.at<60){a.orbit.v=CAM.v;a.s=CAM.at} // sigue desde el fotograma anterior, sin uno parado
  }
  const {from,to,w,v}=a.orbit,t=Math.max(0,now-a.s)/1000,end=a.t>=1,e=Math.exp(-w*t);
  const q=from.map((x,i)=>{const c=x-to[i];return end?to[i]:to[i]+(c+(v[i]+w*c)*t)*e});
  CAM.v=end?null:from.map((x,i)=>{const c=x-to[i],k=v[i]+w*c;return (k-w*(c+k*t))*e});CAM.at=now;
  q[1]=Math.max(.0005,Math.min(Math.PI-.0005,q[1]));
  q[2]=Math.max(.05,q[2]);
  K3.ctl.target.set(q[3],q[4],q[5]);
  K3.cam.position.setFromSphericalCoords(q[2],q[1],q[0]).add(K3.ctl.target)
}

/* ---------- el lienzo 3D se vacía al cambiar de tamaño o de definición ----------
   Se redibuja en el mismo fotograma; si no, parpadeaba el fondo al estirar la ventana, abrir la hoja del móvil o soltar el giro. */
function repaint3D(){
  if(!K3.group||!K3.seen)return;
  if(K3.seen!==K3.group){warm.eye=null;holdView()}
  else if(!warm.list)drawScene();
  K3.dirty=true
}
