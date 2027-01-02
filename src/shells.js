// Cross-section estimates by product family in mm. Outer corner radius,
// top bevel, inner cut, clearance, lower step, pad length and inset.
const SECTIONS={
  kafka:[2,.32,.28,.32,.6,17,5.1],
  bird:[6.7,1.05,.41,.42,3.8,18,8],
  bh:[1.85,.56,.35,.36,.91,18,8],
  qk:[3.1,1.08,.44,.28,1.54,34,11.3],
  tofu:[2.25,.48,.42,.46,1.05,19,7.2],neo:[4.8,.74,.58,.52,1.65,20,8.5],
  gmmk:[5.6,.74,.66,.55,1.8,24,9],keyQ:[5.2,.83,.62,.65,1.28,21,10],
  nut:[5,.64,.54,.48,1.55,20,7.3],mons:[3.5,.57,.53,.45,1.3,18.5,7.4],
  yun:[4.6,.68,.59,.56,1.24,21,8.2],thin:[3.5,.32,.24,.31,.8,17,6.8],
  compact:[3.15,.42,.37,.45,1.28,18,7.2],classic:[4.4,1.04,.78,.85,1.7,23,9.3],
  soft:[8.6,1.4,.74,.75,1.9,21,8.4],zoom:[6.5,.89,.73,.68,1.9,22.4,9.1],
  lumin:[3.9,.58,.46,.42,1.25,18.5,8.6],
  contour:[6.1,.78,.62,.61,1.43,21,8.3],timber:[7.1,1.55,.97,.8,1.8,24,8.9],
  pcb:[1.6,.25,.2,.34,.3,0,0],float:[3.2,.42,.28,.4,1.15,20,8.1],
  alloy:[4.5,.72,.56,.52,1.2,21,8.5],resin:[6.1,1.18,.74,.68,1.5,20,8.5]
};
function qkTrim(){
  return ({"#c8c9ce":0xce2824,"#edebeb":0x2559b8,"#f0bbc9":0xa2e6ef})[st.caseColor.toLowerCase()]||0xf19925
}
const CATALOG_MODELS=new Map();
function prepareShells(){
  for(const [b,m,c] of PRESETS)CATALOG_MODELS.set(b+" "+m,c);
  for(const [name,u] of [["Wooting 60HE","left"],["Wobkey Rainy 75 Pro","center"],
    ["Wobkey Rainy 75 Standard","center"],["Lemokey P1 Pro","center"]]){
    const c=CATALOG_MODELS.get(name);
    if(c)c.look={...c.look,u}
  }
  const al66=CATALOG_MODELS.get("Yunzii AL66");
  if(al66){al66.look={...al66.look,u:"left",t:2};al66.sideLight=true}
  const nut=kitByName("Weikav Nut65");
  if(nut)nut.look={...nut.look,u:"center"};
  for(const [name,[w,d,f]] of CASE_SIZES){
    const c=CATALOG_MODELS.get(name),kit=kitByName(name);
    if(c&&!kit&&SPECS[name])Object.assign(SPECS[name],{w,d});
    if(kit)kit.footprint=[w,d];
    if(f){const base=kit||c;base.look={...base.look,f}}
  }
  for(const [name,a] of [["Weikav Nut65",8.5],["Weikav Nut75",7.5]]){
    const k=kitByName(name);
    // Inclination inferred from front and rear heights.
    if(k)k.look={...k.look,a}
  }
  for(const kit of KITS){
    const opts=CASE_FINISHES.get(kit.b+" "+kit.m)?.[1]||[];
    for(const [n,c] of opts){
      if(!kit.col.some(([existing])=>finishName(existing)===finishName(n)&&
        finishMaterial(n,kit.mat)===finishMaterial(existing,kit.mat)))kit.col.push([n,c])
    }
  }
}
function stockCase(s){
  if(!s.caseModel||s.customBase)return null;
  const c=s.kit===s.caseModel?kitByName(s.caseModel):CATALOG_MODELS.get(s.caseModel);
  return c?.size===s.size?c:null
}
function shellSpec(s){
  const c=stockCase(s),n=s.caseModel,line=CASE_LINES.get(n);
  if(!c||line==="mag"||!line)return null;
  const [radius,b,lip,cut,step,len,offset]=SECTIONS[line],e=s.look?.e;
  const slim=n==="Keychron K3 Max";
  const bevel=slim?.13:e==="sharp"?Math.min(.4,b):e==="diamond"?1.05:b;
  const r=e==="sharp"?Math.min(3,radius):e==="round"?Math.max(5.5,radius):radius;
  const gh=/Tofu60 Redux|Venom60|Alumaze60|^Wooting 60HE|FUN60/.test(n);
  const height=s.look?.f||0;
  return {line,r:r/19.05,b:bevel/19.05,lip:(slim?.12:lip)/19.05,cut:(slim?.1:cut)/19.05,step:step/19.05,
    len:len/19.05,offset:offset/19.05,usb:isMagger68(s)?33/19.05:line==="bh"?18/19.05:line==="qk"?24/19.05:gh?17.8/19.05:0,
    height:height?height/19.05-bevel/19.05:line==="thin"?.58:s.floating?.7:.9,
    metal:["alu","ecoat","brass"].includes(s.material)}
}
function measuredMargins(s,W,H,shape){
  const c=stockCase(s);
  if(!c||!shape||s.caseModel==="GravaStar Mercury K1 Pro")return null;
  const a=c.footprint||[],sp=SPECS[s.caseModel]||{};
  // Silhouette derived from the published 16 x 5 grid. Not a measured size.
  const [w,d]=shape.line==="bird"?[340,119.4]:[a[0]||sp.w,a[1]||sp.d];
  if(!w||!d)return null;
  const pad=(w/19.05-W)/2-shape.b,end=(d/19.05-H)/2-shape.b;
  const band=Math.max(s.media?1.05:0,bodyOf().band||0);
  const padT=isQL75(s)?2*end-.52:Math.max(end,band),padB=2*end-padT;
  if(Math.min(pad,padT,padB)<shape.cut+shape.lip+.003)return null;
  return {pad,padT,padB}
}
function shellDrawing(group,defs,shape,U,cw,ch,pad,padT,W,H,cc,M){
  const r=shape.r*U,b=shape.b*U,metal=shape.metal;
  const ramp=(id,end,stops)=>{
    const g=el("linearGradient",{id,x1:0,y1:0,x2:1,y2:end},defs);
    for(const [offset,v] of stops)el("stop",{offset,"stop-color":shade(cc,v)},g)
  };
  ramp("millFace",.48,[[0,.17],[.24,.045],[.58,-.06],[.88,-.14],[1,-.04]]);
  ramp("millLip",.23,[[0,.48],[.2,-.18],[.32,.32],[.56,-.27],[.85,.44],[1,-.24]]);
  const rect=(inset,y,fill,opacity=1)=>el("rect",{x:inset,y:y+inset,width:cw-2*inset,height:ch-2*inset,rx:Math.max(1,r-b-inset),fill,opacity},group);
  group.setAttribute("data-shell",shape.line);
  const alpha=M.translucent?.56:1,depth=Math.min(9,shape.height*7);
  rect(shape.step*U,depth+1,shade(cc,-.62),alpha);
  rect(-b,depth*.62,shade(cc,-.36),alpha);
  rect(-b,0,metal?"url(#millLip)":shade(cc,-.18),alpha);
  rect(0,0,"url(#millFace)",alpha);
  if(M.wood)rect(0,0,"url(#wood)");
  rect(0,0,"url(#caseGloss)",metal?.34:.53);
  if(!st.floating){
    const cut=(shape.cut+shape.lip)*U;
    el("rect",{x:pad-cut,y:padT-cut,width:W*U+2*cut,height:H*U+2*cut,rx:Math.min(6,r*.46),fill:metal?"url(#millLip)":shade(cc,-.45)},group)
  }
  if(shape.line==="bird"){
    for(const s of [-1,1]){
      const x=s>0?cw:0,dx=-s*pad*.76;
      el("polygon",{points:[[x,7],[x+dx,0],[x+dx,ch],[x,ch-7]].map(v=>v.join(",")).join(" "),fill:shade(cc,s*.18)},group)
    }
  }
  if(shape.line==="bh"){
    for(const x of [pad*.44,cw-pad*.44])el("rect",{x,y:1,width:1.55,height:ch-2,fill:shade(cc,-.68)},group);
    el("rect",{x:pad,y:padT*.35,width:U*.94,height:5,rx:2,fill:st.rgb&&st.sideLight?"#b296ed":"#666975"},group);
    txt(group,cw-pad-4,ch-padT*.31,"BH65",8,"#9ea2b1","end",700)
  }
  if(shape.line==="lumin")luminkeyDetails(group,U,pad,padT,cc);
  if(shape.line==="kafka"){
    const front=st.look.fc||"#79533d",y=ch-padT*.92;
    el("rect",{x:0,y,width:cw,height:ch-y+depth*.7,rx:1,fill:front},group);
    el("rect",{x:0,y,width:cw,height:ch-y+depth*.7,fill:"url(#wood)",opacity:.4},group)
  }
  if(shape.line==="qk"){
    const thick=padT*.58;
    el("rect",{x:pad,y:padT*.25,width:3.47*U,height:thick,rx:2,fill:shade(cc,.13),stroke:shade(cc,-.36)},group);
    txt(group,pad+6,padT*.68,"QK60 ᴴᴱ",thick*.56,"#161821","start",900);
    el("rect",{x:pad+U*1.52,y:padT*.46,width:U*1.69,height:thick*.28,fill:shade(cc,-.47)},group)
  }
  if(st.caseModel==="Weikav Nut65"){
    const strip=el("linearGradient",{id:"nutStrip"},defs);
    for(let i=0;i<=24;i++)el("stop",{offset:i/24,"stop-color":rgbAt(i/24,.5)},strip);
    const x=cw*.035,w=cw*.93,y=ch+depth*.28;
    el("rect",{x,y,width:w,height:3,rx:1,fill:st.rgb?"url(#nutStrip)":"#111014"},group);
    for(let i=1;i<4;i++)el("rect",{x:x+w*i/4-2,y,width:4,height:3,fill:"#101011"},group)
  }
}

function finishName(n){
  return n.toLowerCase().replace(/gray/g,"grey").replace(/\s*·.*$/,"").replace(/^(?:anodized |anode |ano |ee |e-coating |e-coat |spray-coated )/,"").trim()
}
function finishMaterial(n,base){
  if(/acrylic|acrílico/i.test(n))return "acr";
  if(/polycarbonate|^PC |PCR Frost|^Transparent/i.test(n))return "pc";
  if(/^(?:E-coat|E-|Electro |Spray[- ]|SE E-)/i.test(n)&&["alu","ecoat"].includes(base))return "ecoat";
  if(/^Zinc |^Ano|^Raw|^Stone[- ]?wash/i.test(n))return "alu";
  return base
}
function modelFinishes(s){
  const c=stockCase(s);
  if(!c)return [];
  const palette=new Map();
  function add(label,hex,mat){
    const key=finishName(label)+"|"+mat;
    if(!palette.has(key))palette.set(key,[label,"#"+hex6(hex),mat])
  }
  if(c.col){
    for(const [label,color] of c.col)add(label,color,finishMaterial(label,c.mat))
  }else if(c.vars?.length){
    for(const v of c.vars){
      const label=v.n.split(" · ")[0],color=v.caseColor||v.c||c.caseColor;
      if(![...palette.values()].some(x=>x[1]==="#"+hex6(color)))add(label,color,v.material||c.material)
    }
  }else add(I18N.lang==="en"?"Stock":"De serie",c.caseColor,c.material);
  for(const [label,hex] of CASE_FINISHES.get(s.caseModel)?.[1]||[])add(label,hex,finishMaterial(label,c.mat||c.material));
  return [...palette.values()]
}
function syncFinishes(){
  const panel=$("#modelFinish"),c=stockCase(st),n=st.caseModel,en=I18N.lang==="en";
  panel.hidden=!c;if(!c)return;
  const stamp=JSON.stringify([n,en,st.kit,st.std,st.size,st.look,st.floating,st.media]);
  if(panel.dataset.key!==stamp){
    panel.dataset.key=stamp;
    const g=caseGeom(st),options=modelFinishes(st);
    const fmt=v=>+v.toFixed(2);
    panel.querySelector("strong").textContent=n;
    panel.querySelector(".mf-size").textContent="≈ "+fmt(g.w)+" × "+fmt(g.d)+" mm · "+fmt(g.ang)+"°";
    const links=panel.querySelector(".mf-links");links.replaceChildren();
    const ref=(!c.col&&kitByName(n)?null:CASE_SIZES.get(n)?.[3])||c.src?.[0]||SPECS[n]?.src?.[0]||FACTORY_VARIANT_REFS.get(n);
    const shades=CASE_FINISHES.get(n)?.[0];
    for(const [url,label] of [[ref,en?"Reference":"Referencia"],[shades!==ref&&shades,en?"Finishes":"Acabados"]]){
      if(!url||!/^https:\/\//.test(url))continue;
      const link=document.createElement("a");link.href=url;link.target="_blank";link.rel="noopener noreferrer";link.textContent=label;links.append(link)
    }
    const select=panel.querySelector("select");
    select.replaceChildren(new Option(en?"Custom":"Personalizado",""));
    const row=panel.querySelector(".swatches");row.replaceChildren();
    for(const [i,[name,hex]] of options.entries()){
      select.add(new Option(name,String(i)));
      const b=document.createElement("button");b.type="button";b.className="sw";
      b.title=name;b.setAttribute("aria-label",name);b.style.background=hex;b.dataset.index=i;
      b.onclick=()=>choose(i);row.append(b)
    }
    function choose(i){
      if(!options[i])return;
      const [name,color,material]=options[i];st.caseColor=color;st.material=material;
      if(c.col)KITCOL[c.m]=c.col.findIndex(v=>v[0]===name);
      panel.dataset.last=String(i);render()
    }
    select.onchange=()=>{if(select.value!=="")choose(+select.value);else syncFinishes()};
    select.setAttribute("aria-label",en?"Case finish":"Acabado del modelo");
    panel.querySelector(".mf-note").textContent=en?"Case only. Approximate colours. Keys and switches stay in place.":"Solo cambia la carcasa. Tonos aproximados. Conservas las teclas y los switches.";
    panel.optionsList=options;delete panel.dataset.last
  }
  const opts=panel.optionsList,match=x=>x&&x[1].toLowerCase()===st.caseColor.toLowerCase()&&x[2]===st.material;
  const i=match(opts[panel.dataset.last])?+panel.dataset.last:opts.findIndex(match);
  panel.querySelector("select").value=i<0?"":String(i);
  for(const b of panel.querySelectorAll("button"))b.setAttribute("aria-pressed",String(+b.dataset.index===i))
}
