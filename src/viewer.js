// Preferencias del visor: independientes de la configuración que se comparte.
const lightDefaults={az:-48,height:52,power:106,fill:92,rim:100,edge:115,gloss:100,softness:100,rimColor:"#d2e4ff",tone:0,color:"#fffaf5",ev:0};
let rig={...lightDefaults};
function initLighting(){
  const en=I18N.lang==="en",text=(es,eng)=>en?eng:es;
  const panel=$("#lightPanel"),button=$("#lightButton"),saved=store.get("keeblab-light",null);
  const fields=[
    ["az",text("Dirección","Direction"),-180,180,"°"],
    ["height",text("Altura","Elevation"),8,88,"°"],
    ["power",text("Intensidad","Intensity"),0,250,"%"],
    ["fill",text("Relleno","Fill"),0,170,"%"],
    ["rim",text("Contraluz","Rim light"),0,250,"%"],
    ["edge",text("Ángulo del borde","Rim angle"),-180,180,"°"],
    ["gloss",text("Reflejos","Reflections"),0,185,"%"],
    ["softness",text("Difusión","Softness"),15,200,"%"],
    ["tone",text("Frío / cálido","Cool / warm"),-100,100,""],
    ["ev",text("Exposición","Exposure"),-15,15," EV"]
  ];
  const looks=[
    [text("Estudio","Studio"),{}],
    [text("Catálogo","Product"),{az:-64,height:33,power:128,fill:74,rim:196,color:"#fffefe",ev:1}],
    [text("Luz lateral","Side light"),{az:95,height:19,rim:154,edge:-35,fill:58,gloss:122,softness:58,ev:1}],
    [text("Retrato","Portrait"),{az:-35,height:58,rim:132,edge:143,fill:118,gloss:85,softness:182,rimColor:"#ffcbaf"}],
    [text("Atardecer","Sunset"),{az:80,height:22,tone:74,power:164,fill:62,ev:1}],
    [text("Neón","Neon"),{az:-110,height:31,color:"#ad79ff",rimColor:"#42f8ff",rim:235,edge:65,tone:-38,power:248,fill:38,ev:2}]
  ];
  const title=text("Luz y cámara","Light & camera");
  button.title=title;button.setAttribute("aria-label",title);
  button.querySelector("span").textContent=text("Luz","Light");
  panel.setAttribute("aria-label",title);
  panel.innerHTML='<header><strong>'+title+'</strong><button class="btn" type="button" aria-label="'+text("Cerrar","Close")+'">×</button></header>'+
    '<div class="looks">'+looks.map(([n])=>'<button class="btn">'+n+'</button>').join("")+'</div>'+
    fields.map(([k,n,min,max])=>'<label>'+n+'<output for="light-'+k+'"></output><input type="range" min="'+min+'" max="'+max+'" id="light-'+k+'"></label>').join("")+
    '<label>'+text("Contraluz","Rim colour")+'<input id="light-rimColor" type="color"></label><footer><label>'+text("Color","Colour")+'<input type="color" id="light-color"></label><button class="btn">'+text("Restablecer","Reset")+'</button></footer>';
  const swatch=$("#light-color");
  if(/^#[0-9a-f]{6}$/i.test(saved?.color))rig.color=saved.color;
  if(/^#[0-9a-f]{6}$/i.test(saved?.rimColor))rig.rimColor=saved.rimColor;
  for(const [k,,lo,hi] of fields)if(Number.isInteger(saved?.[k])&&saved[k]>=lo&&saved[k]<=hi)rig[k]=saved[k];
  function sync(){
    for(const [k,,,,unit] of fields){
      const el=$("#light-"+k);el.value=rig[k];
      el.previousElementSibling.value=(k==="ev"?(rig[k]/10).toFixed(1):rig[k])+unit;
    }
    swatch.value=rig.color;$("#light-rimColor").value=rig.rimColor;
  }
  function change(){
    sync();applyLighting();store.set("keeblab-light",rig);
  }
  panel.oninput=e=>{
    const el=e.target;if(el.tagName!=="INPUT")return;
    rig[el.id.slice(6)]=el.type==="color"?el.value:el.valueAsNumber;change()
  };
  panel.querySelectorAll(".looks button").forEach((b,i)=>b.onclick=()=>{
    rig={...lightDefaults,...looks[i][1]};change()
  });
  panel.querySelector("footer button").onclick=()=>{rig={...lightDefaults};change()};
  const toggle=open=>{
    panel.hidden=!open;if(open)panel.scrollTop=0;button.setAttribute("aria-expanded",String(open))
  };
  button.onclick=()=>toggle(panel.hidden);
  panel.querySelector("header button").onclick=()=>{toggle(false);button.focus()};
  document.addEventListener("pointerdown",e=>{
    if(!panel.hidden&&!panel.contains(e.target)&&!button.contains(e.target))toggle(false)
  });
  document.addEventListener("keydown",e=>{
    if(e.key==="Escape"&&!panel.hidden){toggle(false);button.focus()}
  });
  panel.onfocusout=e=>{if(e.relatedTarget&&!panel.contains(e.relatedTarget)&&e.relatedTarget!==button)toggle(false)};
  const select=$("#camSel");
  select.add(new Option(text("Base","Underside"),"bottom"));
  select.lastElementChild.setAttribute("data-noi18n","");
  select.add(new Option("USB-C","port"));
  for(const [id,title] of [["desk",text("Al escribir","Typing")],["reverse",text("3/4 derecha","Right 3/4")],["skim",text("A ras de tecla","Key level")]]){
    const o=new Option(title,id);o.dataset.noi18n="";select.add(o)
  }
  initOptics(panel,toggle,text);
  sync();
}
function applyLighting(){
  if(!K3.ok)return;
  const {sun,fill,rim,strip,hemi,r}=K3;
  const az=rig.az*Math.PI/180,h=rig.height*Math.PI/180;
  const x=Math.sin(az),z=-Math.cos(az),c=Math.cos(h);
  K3.penumbra??=new THREE.Vector2();
  K3.penumbra.set(-x,z).multiplyScalar(Math.min(.96,.35/Math.tan(h))*Math.min(1,rig.power*.01));
  sun.position.set(x*c,Math.sin(h),z*c).multiplyScalar(27);
  sun.color.set(rig.color).lerp(new THREE.Color(rig.tone<0?0x88bdff:0xff9f58),Math.abs(rig.tone)*.01);
  sun.intensity=rig.power*.009;
  fill.position.set(-x*13,10,-z*13);fill.intensity=rig.fill*.003;
  strip.intensity=rig.fill*.0022;hemi.intensity=rig.fill*.0018;
  const edge=rig.edge*Math.PI/180;
  rim.position.set(16*Math.sin(edge),6,16*Math.cos(edge));rim.color.set(rig.rimColor);
  rim.intensity=rig.rim*.0035;
  sun.shadow.radius=studioDetail()?4.65*rig.softness*.01:1;
  K3.studioLight??=new THREE.Vector3();
  const turn=az-lightDefaults.az*Math.PI/180;
  K3.studioLight.set(Math.cos(turn),Math.sin(turn),rig.gloss*.01);
  K3.contactLight??=new THREE.Vector2();
  K3.contactLight.set(.66+rig.softness*.0034,Math.min(1.25,rig.power/106));
  K3.under.color.copy(sun.color);K3.under.position.set(x*16*c,-19*Math.sin(h),z*16*c);
  K3.underPower=rig.power*.01;underLight();
  r.toneMappingExposure=.81*2**(rig.ev/10);
  r.shadowMap.needsUpdate=true;K3.dirty=true
}

// La luz de abajo solo existe al mirar la base: desde arriba la taparía el propio teclado.
function underLight(){
  const {cam,ctl,under}=K3,d=cam.position.distanceTo(ctl.target)||1;
  under.intensity=K3.underPower*Math.max(0,Math.min(1,.5-6*(cam.position.y-ctl.target.y)/d))
}

// Arco orbital: evita que la cámara atraviese la carcasa al ir de la tapa a la base.
function cameraArc(a,t){
  const A=new THREE.Spherical().setFromVector3(a.p0.clone().sub(a.t0));
  const B=new THREE.Spherical().setFromVector3(a.p1.clone().sub(a.t1));
  const turn=B.theta-A.theta;
  A.theta+=Math.atan2(Math.sin(turn),Math.cos(turn))*t;
  A.phi+=(B.phi-A.phi)*t;A.radius+=(B.radius-A.radius)*t;
  K3.ctl.target.lerpVectors(a.t0,a.t1,t);
  K3.cam.position.setFromSpherical(A).add(K3.ctl.target)
}
function inspectPort(onlyIfMoved=false){
  const g=K3.group?.getObjectByName("usb-c");
  if(!g||K3.cmp){camTo("back");return}
  const t=g.getWorldPosition(new THREE.Vector3());
  if(onlyIfMoved&&K3.portPoint?.equals(t))return;
  if(K3.auto)$("#autoRot").click();
  K3.view="iso";K3.autoFrame=false;
  K3.portPoint=t.clone();
  const v=new THREE.Vector3(.24,st.look.u==="front"&&st.wrist?.53:.34,1).applyQuaternion(g.getWorldQuaternion(new THREE.Quaternion()));
  const p=t.clone().addScaledVector(v,Math.max(1.69,1.75/K3.cam.aspect));
  K3.anim={s:performance.now(),p0:K3.cam.position.clone(),t0:K3.ctl.target.clone(),p1:p,t1:t,dur:820};
  $("#hint3d").style.opacity="0";K3.dirty=true
}

// Zoom sobre el plano perpendicular a la cámara que pasa por el punto señalado.
// Mantener la proyección de ese punto evita la deriva con gestos consecutivos.
function initPointZoom(canvas,ctl,cam){
  ctl.touches.TWO=null;
  const touches=new Map(),ray=new THREE.Raycaster();
  let anchor=null,lastWheel=0,lastTap=null;
  function cast(x,y){
    const r=canvas.getBoundingClientRect();
    cam.updateMatrixWorld();
    ray.setFromCamera({x:2*(x-r.left)/r.width-1,y:1-2*(y-r.top)/r.height},cam);
    return ray.ray
  }
  function focus(x,y){
    if(!K3.group)return null;
    K3.anim=null;K3.autoFrame=false;
    if(K3.auto)$("#autoRot").click();
    $("#hint3d").style.opacity="0";
    const line=cast(x,y);
    const surfaces=[];
    K3.group.traverseVisible(o=>{
      if(!o.isMesh||o.renderOrder<0)return;
      if(o.isInstancedMesh&&o.userData.items&&!["cross","roof","boxCover","foot","stem","boxStem"].some(n=>K3.geoC.get(n)===o.geometry))return;
      surfaces.push(o)
    });
    const hit=ray.intersectObjects(surfaces,false)[0];
    const normal=cam.getWorldDirection(new THREE.Vector3());
    return hit?.point||line.intersectPlane(new THREE.Plane().setFromNormalAndCoplanarPoint(normal,ctl.target),new THREE.Vector3())
  }
  function zoom(x,y,scale,point){
    if(!point)return;
    const dir=cam.getWorldDirection(new THREE.Vector3()),line=cast(x,y);
    const depth=point.clone().sub(cam.position).dot(dir);
    const d=THREE.MathUtils.clamp(depth*scale,ctl.minDistance,ctl.maxDistance);
    cam.position.copy(point).addScaledVector(line.direction,-d/line.direction.dot(dir));
    ctl.target.copy(cam.position).addScaledVector(dir,d);
    K3.dirty=true;ctl.update()
  }
  canvas.addEventListener("wheel",e=>{
    e.preventDefault();e.stopImmediatePropagation();
    const x=e.clientX,y=e.clientY,now=performance.now();
    if(!anchor||now-lastWheel>160||Math.hypot(anchor.x-x,anchor.y-y)>2)
      anchor={x,y,p:focus(x,y)};
    lastWheel=now;
    const dy=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?400:1);
    zoom(x,y,Math.exp(THREE.MathUtils.clamp(dy*(e.ctrlKey?.009:.00165),-.56,.56)),anchor.p)
  },{capture:true,passive:false});
  function center(){
    const [a,b]=touches.values();
    return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.max(2,Math.hypot(a.x-b.x,a.y-b.y))}
  }
  let pinch=null;
  canvas.addEventListener("pointerdown",e=>{
    anchor=null;
    if(e.pointerType!=="touch")return;
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(touches.size===2){
      const m=center();pinch={d:m.d,p:focus(m.x,m.y)};lastTap=null
    }
  },true);
  canvas.addEventListener("pointermove",e=>{
    if(!touches.has(e.pointerId)||!pinch||touches.size!==2)return;
    touches.set(e.pointerId,{x:e.clientX,y:e.clientY});
    const m=center();zoom(m.x,m.y,pinch.d/m.d,pinch.p);pinch.d=m.d;
    PAINT.down=null
  },true);
  function closeup(x,y){
    if(PAINT.on)return;
    const p=focus(x,y);if(!p)return;
    const v=cam.position.clone().sub(ctl.target).normalize().multiplyScalar(2.6);
    K3.anim={s:performance.now(),p0:cam.position.clone(),t0:ctl.target.clone(),p1:v.add(p),t1:p,dur:410}
  }
  canvas.addEventListener("dblclick",e=>closeup(e.clientX,e.clientY));
  const release=e=>{
    const start=touches.get(e.pointerId);if(!start)return;
    if(pinch)PAINT.down=null;
    else if(e.type==="pointerup"&&Math.hypot(start.x-e.clientX,start.y-e.clientY)<6){
      const now=performance.now();
      if(lastTap&&now-lastTap.time<330&&Math.hypot(start.x-lastTap.x,start.y-lastTap.y)<26){
        closeup(e.clientX,e.clientY);lastTap=null
      }else lastTap={...start,time:now}
    }
    touches.delete(e.pointerId);if(!touches.size)pinch=null
  };
  for(const type of ["pointerup","pointercancel","lostpointercapture"])canvas.addEventListener(type,release,true)
}
