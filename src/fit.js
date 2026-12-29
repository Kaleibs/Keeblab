// Mechanical constraints relative to the stock board. A matching switch family
// alone says nothing about polarity, sockets, stabilizer holes or keycap coverage.
function physicalFit(s,available={}){
  const en=I18N.lang==="en",t=(a,b)=>en?b:a,rows=[];
  const add=(level,id,text)=>rows.push({level,id,text});
  const kit=kitByName(s.kit||s.caseModel);
  const preset=!kit&&PRESETS.find(([brand,m])=>brand+" "+m===s.caseModel)?.[2];
  const base=kit||preset,hs=kit?.hs||SPECS[s.caseModel]?.hs||"";
  const family=preset?platOfSw(preset.sw):!kit||kit.caseOnly||/opción HE|o HE/i.test(hs)?null:/magn/i.test(hs)?"he":"mx";
  const platform=s.plat||"mx";
  if(!swCompat(s.sw,platform))
    add("error","switch",t("El switch no funciona en la PCB seleccionada.","Switch incompatible with selected PCB."));
  else if(family&&family!==platform)
    add("error","pcb",t("La PCB de serie es ","Stock PCB is ")+family.toUpperCase()+" · "+t("has elegido ","selected ")+platform.toUpperCase());
  else if(!family)
    add("warn","pcb",t("Confirma el modelo de PCB y sus anclajes en la carcasa.","Check the PCB model and case mounting points."));
  else add("info","family",t("Familia de switch y PCB de serie coinciden","Stock PCB matches the switch family")+" · "+family.toUpperCase());
  if(s.caseModel==="Redragon PENUMBRA K687 HE"&&platform==="he"&&
      (s.sw.brand!=="Redragon"||s.sw.name!=="K687 HE"))
    add("error","exclusive",t("Redragon indica que la PCB K687 HE requiere su switch exclusivo.","Redragon specifies its proprietary switch for the K687 HE PCB."));
  if(preset?.profile==="low"){
    if(s.profile!=="low")add("warn","low",t("Verifica altura, recorrido y vástago antes de usar teclas de perfil normal.","Check clearance, travel and stem before fitting full-height keycaps."));
    if(s.sw.name!==preset.sw.name)add("warn","low-switch",t("Comprueba la altura del switch y el zócalo de perfil bajo.","Check switch height and the low-profile socket."))
  }
  if(s.caseModel==="Click Clack × Kochi Hummingbird68")
    add("warn","calibration",t("Simulación visual. Click Clack desaconseja extraer los Elven Blink calibrados de fábrica.",
      "Visual simulation. Click Clack advises against removing the factory-calibrated Elven Blink switches."));
  else if(platform==="he")add("warn","polarity",t("Comprueba polaridad, recorrido y soporte del firmware HE.","Check polarity, travel and HE firmware support."));
  if(platform==="optical"||platform==="ec")add("warn","sensor",t("Verifica el sensor y el vástago específicos de esta serie.","Check the sensor and stem for this series."));
  if(hs==="no")add("warn","solder",t("Sin hot-swap. Comprueba el montaje antes de cambiar switches.","No hot-swap. Check the mounting method before replacing switches."));
  else if(platform==="mx"&&family==="mx"){
    const known=["3/5","5","5-pin","3-pin y 5-pin"].includes(hs);
    add(known?"info":"warn","pins",known?t("PCB de 5 pines. Admite MX de 3 y 5 pines.","5-pin PCB accepts 3- and 5-pin MX switches."):
      t("Verifica los 3 o 5 pines y si tu variante requiere soldadura.","Check 3 vs 5 pins and whether your PCB variant needs soldering."));
  }
  if(base&&s.size!==base.size)add("error","format",t("El formato difiere del chasis elegido.","Layout size differs from the selected chassis."));
  if(s.std==="iso")add("warn","iso",rainy75(s)?
    t("Adaptación ISO del Rainy ANSI. Confirma los recortes de placa y PCB.","ISO adaptation of the ANSI Rainy. Check plate and PCB cutouts."):
    t("Comprueba Enter ISO y Shift izquierdo corto en PCB, placa y set.","Check ISO Enter and short left Shift on PCB, plate and keycap set."));
  const product=STAB_PROD.find(p=>p.id===s.stabModel),mount=kit?.stab?.type||preset?.stab;
  if(product&&product.t!==s.stab)add("error","stab",t("El estabilizador elegido usa otro anclaje.","Selected stabilizer uses a different mount."));
  else if(!mount||mount!==s.stab)add("warn","stab",mount?
    t("Montaje distinto al de serie. Comprueba taladros y recortes.","Mount differs from stock. Check holes and cutouts."):
    t("Confirma el anclaje de estabilizadores a placa o PCB.","Confirm plate or PCB stabilizer mounting."));
  if(s.stab==="low"&&s.profile!=="low")add("warn","stab-low",t("Los stabs de perfil bajo solo encajan con switches y teclas de perfil bajo.","Low-profile stabilizers only fit low-profile switches and keycaps."));
  if(s.stab==="costar")add("warn","stab-costar",t("Costar necesita una placa compatible y keycaps que admitan sus insertos.","Costar stabilizers need a compatible plate and keycaps that take their inserts."));
  const keys=caseGeom(s).keys,widths=[];
  for(const [id,title] of [["space",t("Espacio","Space")],["rshift",t("Shift derecho","Right Shift")],["bksp",t("Retroceso","Backspace")]]){
    const key=keys.find(k=>k.id===id);
    if(!key)continue;
    widths.push({id,title,width:key.w});
    if(available[id]&&Number(available[id])!==key.w)
      add("error",id,title+" · "+t("necesitas ","requires ")+key.w+"u");
  }
  return {rows,widths}
}
function renderFit(box){
  const en=I18N.lang==="en",t=(a,b)=>en?b:a;
  const panel=document.createElement("details"),summary=document.createElement("summary");
  panel.id="fitPanel";panel.dataset.noi18n="";
  panel.open=!!renderFit.open;panel.ontoggle=()=>{if(panel.isConnected)renderFit.open=panel.open};
  const context=JSON.stringify([st.caseModel,st.size,st.std,st.themeName]);
  if(renderFit.context!==context){renderFit.context=context;renderFit.available={}}
  const values=renderFit.available,list=document.createElement("ul"),inputs=document.createElement("div");
  function update(){
    const {rows}=physicalFit(st,values);
    const errors=rows.filter(r=>r.level==="error").length;
    panel.classList.toggle("conflict",!!errors);
    summary.textContent=t("Compatibilidad física","Physical compatibility")+" · "+(errors?
      errors+(errors===1?t(" conflicto"," conflict"):t(" conflictos"," conflicts")):t("Comprobar medidas","Check dimensions"));
    list.replaceChildren();
    for(const {text,level} of rows){
      const li=document.createElement("li");li.className=level;
      li.textContent=({error:"× ",warn:"△ ",info:"✓ "})[level]+text;list.append(li)
    }
  }
  const note=document.createElement("p");
  note.textContent=t("Anchos del diseño en unidades de tecla. Elige las medidas de tu set para compararlas.",
    "Layout widths in key units. Select the widths in your keycap set to check them.");
  for(const {id,title,width} of physicalFit(st).widths){
    const label=document.createElement("label"),select=document.createElement("select");
    label.append(title+" · "+width+"u");
    select.dataset.key=id;select.append(new Option(t("Sin medir","Unknown"),""));
    for(const n of (id==="space"?[2.25,2.75,6,6.25,6.5,7]:[1,1.25,1.5,1.75,2,2.25,2.75]))
      select.append(new Option(n+"u",String(n)));
    select.value=values[id]||"";select.onchange=()=>{values[id]=select.value;update()};
    label.append(select);inputs.append(label)
  }
  update();panel.append(summary,list,note,inputs);box.append(panel)
}
