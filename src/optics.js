// Viewer state never enters a shared keyboard link. Keep a single reversible
// viewpoint for inspecting the same part across colour and material changes.
const optics={fov:26,speed:14,blur:0,bookmark:null};
function stopOrbit(){
  if(K3.auto)$("#autoRot").click();
  K3.autoFrame=false;K3.anim=null;$("#hint3d").style.opacity="0"
}
function setLens(fov){
  optics.fov=fov;
  if(!K3.ok)return;
  // Preserve the target's size on screen while the perspective changes.
  const {cam,ctl}=K3,auto=K3.autoFrame;
  const scale=Math.tan(cam.fov*Math.PI/360)/Math.tan(fov*Math.PI/360);
  K3.anim=null;cam.fov=fov;cam.updateProjectionMatrix();
  const off=cam.position.clone().sub(ctl.target);
  off.setLength(auto?fitDist(off.clone().normalize(),ctl.target):
    THREE.MathUtils.clamp(off.length()*scale,ctl.minDistance,ctl.maxDistance));
  cam.position.copy(ctl.target).add(off);ctl.update();K3.dirty=true
}
function framePart(ids){
  if(!K3.group||K3.pending||K3.asm)return;
  const box=new THREE.Box3(),wanted=new Set(ids.split(" "));
  const group=K3.cmp&&K3.pair?K3.pair[K3.cmp.side]?.group||K3.group:K3.group;
  group.updateWorldMatrix(true,true);
  group.traverseVisible(o=>{if(wanted.has(o.userData.kid))box.expandByObject(o)});
  if(box.isEmpty()){
    toast(I18N.lang==="en"?"Show the keycaps or select another area":"Muestra las keycaps o elige otra zona");return
  }
  stopOrbit();
  const target=box.getCenter(new THREE.Vector3()),extent=box.getSize(new THREE.Vector3());
  const span=Math.max(2.2,extent.x/K3.cam.aspect,extent.z+extent.y);
  const dist=span*.68/Math.tan(K3.cam.fov*Math.PI/360)+extent.z*.45;
  const point=target.clone().addScaledVector(new THREE.Vector3(-.25,.84,1).normalize(),dist);
  K3.anim={s:performance.now(),p0:K3.cam.position.clone(),t0:K3.ctl.target.clone(),p1:point,t1:target,dur:490};
  K3.dirty=true
}
function initOptics(panel,toggle,t){
  const button=(name,fn)=>{const b=document.createElement("button");b.className="btn";b.type="button";b.textContent=name;b.onclick=fn;return b};
  const tabs=document.createElement("div");tabs.className="seg opticsTabs";
  const controls=document.createElement("div");controls.id="opticsControls";
  const tab=active=>{
    panel.classList.toggle("showOptics",active);
    light.setAttribute("aria-pressed",String(!active));camera.setAttribute("aria-pressed",String(active));
    panel.scrollTop=0
  };
  const light=button(t("Iluminación","Lighting"),()=>tab(false)),camera=button(t("Cámara","Camera"),()=>tab(true));
  tabs.append(light,camera);panel.querySelector("header").after(tabs);
  const sliders=[];
  function slider(id,labelText,min,max,unit,update){
    const label=document.createElement("label"),out=document.createElement("output"),input=document.createElement("input");
    input.id="lens-"+id;input.type="range";input.min=min;input.max=max;
    const sync=()=>{input.value=optics[id];out.value=optics[id]+unit};
    input.oninput=e=>{e.stopPropagation();optics[id]=input.valueAsNumber;sync();update(optics[id])};
    label.append(labelText,out,input);controls.append(label);sliders.push(sync);sync()
  }
  slider("fov",t("Campo de visión","Field of view"),15,56,"°",setLens);
  slider("speed",t("Velocidad de giro","Orbit speed"),2,40,"",v=>{if(K3.ctl)K3.ctl.autoRotateSpeed=v/10});
  slider("blur",t("Desenfoque del fondo","Background blur"),0,100,"%",()=>{K3.dirty=true});
  const focusLabel=document.createElement("strong");focusLabel.textContent=t("Enfocar","Focus");controls.append(focusLabel);
  for(const [name,ids] of [["WASD","w a s d"],[t("Flechas","Arrows"),"left up down right"],
    [t("Espacio","Space"),"space"],["Enter","enter"],[t("Retroceso","Backspace"),"bksp"],["Esc","esc"]]){
    const b=button(name,()=>{framePart(ids);toggle(false)});b.dataset.focus=ids;controls.append(b)
  }
  const save=button(t("Guardar vista","Save view"),()=>{
    if(!K3.ok||!K3.box)return;
    const pose=camKeep();
    optics.bookmark={...pose,offset:pose.t.clone().sub(camTarget()),fov:optics.fov};
    recall.disabled=false;toast(t("Vista guardada para esta sesión","View saved for this session"))
  });
  const recall=button(t("Recuperar vista","Recall view"),()=>{
    const p=optics.bookmark;if(!p||!K3.ok)return;
    stopOrbit();setLens(p.fov);sliders.forEach(s=>s());
    camRestore({...p,t:camTarget().add(p.offset)},true);toggle(false)
  });
  save.id="saveView";recall.id="recallView";recall.disabled=true;
  const reset=button(t("Restablecer cámara","Reset camera"),()=>{
    if(!K3.ok)return;
    stopOrbit();setLens(26);optics.speed=14;optics.blur=0;K3.ctl.autoRotateSpeed=1.4;
    sliders.forEach(s=>s());camTo("iso");toggle(false)
  });
  reset.classList.add("resetLens");controls.append(save,recall,reset);
  panel.append(controls);tab(false);
  const select=$("#camSel"),option=new Option(t("Ajustar cámara…","Camera settings…"),"settings");
  option.dataset.noi18n="";select.add(option);
  select.addEventListener("change",e=>{
    if(select.value!=="settings")return;
    e.stopImmediatePropagation();select.value=K3.view||"iso";toggle(true);tab(true);camera.focus()
  },true);
  $("#lightButton").addEventListener("click",()=>tab(false),true)
}
