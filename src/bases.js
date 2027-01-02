// Base de serie, apoyos y detalles visibles. Las claves son independientes del orden del catálogo.
// Referencias y límites de reconstrucción en docs/undersides.md.
const BASE_PROFILES=new Map([
  ["Yunzii AL80","mirror strip hex approx"],
  ["Yunzii B75 Pro","label flip approx"],
  ["Glorious GMMK Pro","glorious six hex"],
  ["Glorious GMMK 2 65%","label flip"],
  ["Akko 5075B Plus","label flip toggle"],
  ["Akko 3068B Plus","label double toggle"],
  ["Corsair K70 RGB PRO","label flip cable"],
  ["Corsair K65 RGB MINI","label strip"],
  ["Corsair K65 PLUS","label flip"],
  ["Razer BlackWidow V4 75%","razer double"],
  ["Razer BlackWidow V3","label flip cable"],
  ["Razer Huntsman Mini","razer double"],
  ["Logitech G PRO X TKL","label flip radio"],
  ["Logitech G512","label flip"],
  ["Mars Gaming MK80","maze flip approx"],
  ["Mars Gaming MK80 Blanco","maze flip approx"],
  ["Newskill Serike V2 TKL","label sideways approx"],
  ["Newskill Serike V2 Ivory","label sideways approx"],
  ["Redragon K552 Kumara","label flip"],
  ["Redragon K617 Fizz","label flip"],
  ["Redragon K556 Devarajas","label flip"],
  ["Keychron Q1 Pro","plain round brass approx"],
  ["Ajazz AK820 Pro","label double radio"],
  ["Keychron K2","label flip"],
  ["Keychron K8","label flip approx"],
  ["Keychron K6","label flip"],
  ["Keychron V1 (con rueda)","label double brass"],
  ["Keychron Q2","plain round brass"],
  ["Ducky One 3 Mini","ducky double dip"],
  ["Ducky One 3 SF","ducky double dip"],
  ["Ducky One 3 TKL","ducky double dip approx"],
  ["Ducky One 3","ducky double dip"],
  ["HyperX Alloy Origins 60","label double"],
  ["HyperX Alloy Origins Core","label double"],
  ["SteelSeries Apex Pro TKL","label flip cable"],
  ["Wooting 60HE","wooting yellow"],
  ["Wooting 80HE","wooting five"],
  ["ASUS ROG Azoth","azoth double"],
  ["Epomaker TH80 Pro","label double"],
  ["Epomaker RT100","label flip"],
  ["AULA F75","alloy double"],
  ["MonsGeek FUN60 Pro","plain strip approx"],
  ["MonsGeek FUN60 Ultra","plain strip hex"],
  ["Gamakay TK75 Pro","plain strip approx"],
  ["Gamakay LK75","alloy flip"],
  ["Royal Kludge R75","label flip"],
  ["AULA F75 Max","alloy double"],
  ["Royal Kludge RK61","label strip toggle"],
  ["Royal Kludge RK84","label strip magnet approx"],
  ["Logitech G PRO X 60","label flip radio"],
  ["Corsair K100 RGB","label flip cable"],
  ["Razer Huntsman V3 Pro TKL","razer double"],
  ["Glorious GMMK 3 Pro 75%","glorious strip hex"],
  ["Leopold FC900R","label flip cable"],
  ["Leopold FC750R","label flip cable"],
  ["Varmilo VA87M","label flip"],
  ["Krom Kasic","plain flip approx"],
  ["Tempest K20 Beast","plain strip approx"],
  ["Trust GXT 865 Asta","label flip cable"],
  ["Keychron Q1 HE","plain round brass"],
  ["MonsGeek M1W V3","serial strip hex approx"],
  ["Corsair K70 MAX","label flip cable"],
  ["Ajazz AK680 MAX","label double"],
  ["NuPhy Halo75 V2","halo double"],
  ["Razer Huntsman V3 Pro Mini","razer double"],
  ["Yunzii AL71 (68%)","gloss round"],
  ["Newskill Gungnyr TKL Pro","plain flip approx"],
  ["GravaStar Mercury K1 Pro","mercury strip"],
  ["GravaStar Mercury K1","vents strip"],
  ["ATK 68 V2","plain strip approx"],
  ["ATK RS6 Ultra","atk strip"],
  ["ATK Edge 75 HE","plain strip approx"],
  ["8BitDo Retro Mechanical Keyboard","retro retro"],
  ["8BitDo Retro 108","retro retro"],
  ["Qwertykeys Evo80","evo strip"],
  ["Evoworks Evo75","evo75 strip"],
  ["IQUNIX EZ80","plain strip approx"],
  ["IQUNIX ZX75","iqunix round approx"],
  ["Zuoya GMK67 (V2 VIA)","label double"],
  ["Zuoya GMK81","label flip"],
  ["Zuoya GMK87","label double"],
  ["Weikav Nut65","acorn strip"],
  ["Weikav Lucky65 V3","lucky strip"],
  ["Weikav Nut75","wave strip approx"],
  ["MonsGeek M1 V5 VIA","label strip hex"],
  ["MonsGeek M3W","plain strip hex approx"],
  ["MonsGeek M5W","plain strip hex approx"],
  ["MonsGeek M7W","plain strip hex"],
  ["Akko MOD007 V3","silver strip approx"],
  ["Leobog Hi75","label white"],
  ["KiiBOOM Phantom 81 V2","kiiboom round approx"],
  ["KiiBOOM Loop65","loop round approx"],
  ["Feker IK75 Pro","label flip"],
  ["CIDOO V65 V2","cidoo round"],
  ["KBDfans Tofu65 2.0","tofu round hex"],
  ["KBDfans KBD67 Lite R4","kbdfans strip"],
  ["KBDfans KBD75 V3.1","vents strip hex"],
  ["KBDfans Tiger Lite","plain strip"],
  ["Keychron Q1 Max (Barebone)","plain round brass"],
  ["Keychron Q2 Pro (Barebone)","plain round brass approx"],
  ["Keychron V1 Max (Barebone)","label double brass"],
  ["Keychron Q3 Pro (Barebone)","plain round brass approx"],
  ["Glorious GMMK Pro (Barebone 75%)","glorious six hex"],
  ["Glorious GMMK 3 Pro (Barebones 75%)","glorious strip hex"],
  ["Wuque Studio Zoom65 V3","zoom round"],
  ["Wuque Studio Zoom75 TIGA","lattice strip"],
  ["Qwertykeys QK65 v2","coffee round"],
  ["Qwertykeys QK75N","qk strip approx"],
  ["Qwertykeys Neo65 Core Plus","orbit round"],
  ["Qwertykeys Neo80","neo strip"],
  ["Mode Designs Sonnet","mode rails four"],
  ["Mode Designs Envoy","envoy strip"],
  ["CannonKeys Bakeneko65 CNC","cat strip"],
  ["KBDfans Tofu60 2.0","tofu round hex approx"],
  ["Qwertykeys QK65 MK3","plain round approx"],
  ["Aiglatson Studio Vella 60 PE","plain strip approx"],
  ["Yunzii AL66","plain round approx"],
  ["MelGeek Viva63 HE","label flip approx"],
  ["ATK RS6+","atk strip approx"],
  ["Qwertykeys QK60 HE","qk60 strip approx"],
  ["Womier SK75 TMR","plain round approx"],
  ["PMO Wave 75 Pro","plain round approx"],
  ["Luminkey Luminkey80 MK II","plain round approx"],
  ["Yunzii Wood68","plain strip approx"],
  ["IQUNIX EC75","iqunix round approx"],
  ["MelGeek Real81","label flip approx"],
  ["Weikav EG75","plain round approx"],
  ["Yunzii AL68","plain round approx"],
  ["Akko MOD68 HE","plain round approx"],
  ["Akko 5075 V5 TMR","label flip approx"],
  ["ATK RS7 V3","atk strip approx"],
  ["ATK RS7 Turbo","atk strip approx"],
  ["MonsGeek M1 V5 HE","plain round approx"],
  ["MonsGeek M3 V5 HE","plain round approx"],
  ["Glorious GMMK 3 HE 75%","label flip approx"],
  ["Glorious GMMK 3 Pro HE 75%","glorious six hex approx"],
  ["Qwertykeys QK100 Mk2","plain round approx"],
  ["Qwertykeys Neo75","plain round approx"],
  ["Wobkey Rainy 75 Standard","rainy round approx"],
  ["Wobkey Rainy 75 Pro","rainy round approx"],
  ["Yunzii B75 Pro Max","label flip approx"],
  ["Yunzii QL75","plain round approx"],
  ["ATK RS8 Air","atk strip approx"],
  ["ATK RS8 Neo","atk strip approx"],
  ["ATK Hex 80 V2","atk strip approx"],
  ["ATK RS6 V2","atk strip approx"],
  ["Attack Shark X85","label flip approx"],
  ["Attack Shark X68 HE","label flip approx"],
  ["KBDfans Tofu60 Redux (solo carcasa)","plain strip approx"],
  ["KBDfans Tofu60 Redux V2 (solo carcasa)","plain strip approx"],
  ["KBDfans Tofu60 3.0","plain round hex approx"],
  ["Wuque Studio Zoom98","zoom98 strip"],
  ["Keychron Q5 Max (Barebone, knob)","plain round brass approx"],
  ["Keychron Q6 Max (Barebone, knob)","plain round brass approx"],
  ["KPrepublic BM40 RGB Hotswap (PCB ortolineal)","pcb none approx"],
  ["Leobog Hi8","plain strip approx"],
  ["MonsGeek M2 (QMK)","plain strip hex"],
  ["Qwertykeys Neo60 Core","orbit60 round"],
  ["Chilkey ND75","chilkey strip"],
  ["Wuque Studio Zoom TKL Dyna","lattice strip approx"],
  ["Qwertykeys QK80 MK2","pod strip"]
]);

function modelBase(s){
  const name=s.caseModel;
  const desc=BASE_PROFILES.get(name);
  if(!desc)return null;
  const original=s.kit?kitByName(name):PRESETS.find(([b,m])=>b+" "+m===name)?.[2];
  if(!original||original.size!==s.size)return null;
  const [design,feet,...flags]=desc.split(" ");
  return {name,design,feet,flags,approx:flags.includes("approx")}
}
function syncBase(){
  const m=modelBase(st),el=$("#baseStyle"),en=I18N.lang==="en";
  el.parentElement.hidden=!m;
  if(!m)return;
  el.value=st.customBase?"custom":"model";
  el.options[0].textContent=m.approx?(en?"Approximate base":"Base aproximada"):(en?"Model base":"Base del modelo");
  el.options[1].textContent=en?"Custom":"Personalizada";
  $("#baseTitle").textContent=m.name;
  el.title=en?"Visual reconstruction. Finish and hardware may vary.":"Reconstrucción visual. El acabado y la tornillería pueden variar.";
}


// El origen es el centro de la cara inferior. La cara exterior queda en z=.07.
// Las serigrafías no incluyen números de serie ni sellos de homologación.
function buildModelBase(model,{bottom,shell,cw,cd,slab,add,high,metal,rubber,black,steel,nickel,resin,screw,socket}){
  const {name,design:d,feet,flags}=model;
  const light=lum(st.caseColor)>.52;
  const label=name.replace(/ *\(.+?\)/g,"");
  const gold=metal(0xd3a55e,.29),chrome=metal(0xcfd4df,.11,.97);
  const darkSteel=metal(0x424451,.27),silver=metal(0xb7bac3,.36);
  const ink=light?"#302e36":"#ececf1",accent=light?darkSteel:silver;
  if(high){
    for(const m of [silver,gold,steel,darkSteel])finishSurface(m,.38);
    finishSurface(rubber,.75)
  }
  const pad=feet==="yellow"?metal(0xfec83f,.65,.02):
    feet==="five"||feet==="white"?metal(0xe4e4e6,.66,.03):rubber;
  const disk=(mat,x,y,z,r,h)=>add(bottom,new THREE.CylinderGeometry(r,r+.005,h,high?48:20).rotateX(Math.PI/2),mat,x,y,z+h/2);
  const piece=(mat,x,y,w,h,r=.1,z=.017,b=.009)=>slab(bottom,mat,x,y,z,w,h,r,.013,b);
  function inset(mat,x,y,w,h,r=.1){
    slab(bottom,black,x,y,.011,w+.08,h+.08,r+.04,.005,.004);
    piece(mat,x,y,w,h,r,.018,.012)
  }
  function mark(x,y,w,h,draw,z=.048,rot=0){
    const c=document.createElement("canvas");
    c.width=Math.min(high?1536:768,Math.ceil(w*(high?222:120)));
    c.height=Math.max(32,Math.round(c.width*h/w));
    const ctx=c.getContext("2d");ctx.scale(c.width/w,c.height/h);
    ctx.translate(w/2,h/2);ctx.textAlign="center";ctx.textBaseline="middle";
    ctx.lineJoin="round";ctx.lineCap="round";
    function type(str,size,color=ink,dx=0,dy=0,font="700",mw=w*.94){
      ctx.fillStyle=color;ctx.font=font+" "+size*100+"px sans-serif";
      ctx.save();ctx.scale(.01,.01);ctx.fillText(str,dx*100,dy*100,mw*100);ctx.restore()
    }
    draw(ctx,type);
    const map=new THREE.CanvasTexture(c);map.encoding=THREE.sRGBEncoding;map.anisotropy=8;
    const m=add(bottom,new THREE.PlaneGeometry(w,h),new THREE.MeshStandardMaterial({map,transparent:true,depthWrite:false,roughness:.52,metalness:.22}),x,y,z);
    m.rotation.z=rot;m.renderOrder=4
  }
  function engraving(str,w,h,x=0,y=0,col=ink,z=.045){
    mark(x,y,w,h,(c,t)=>{
      t(str,h*.84,"rgba(255,255,255,.55)",0,-.013,"900");
      t(str,h*.84,"rgba(0,0,0,.8)",0,.013,"900");
      c.globalAlpha=.7;t(str,h*.84,col,0,0,"900")
    },z)
  }
  function tag(metallic=false,rotation=0){
    const w=Math.min(cw*.34,4.22),h=d==="serial"?.48:1.04;
    const bg=metallic?silver:light?metal(0xe6e5e3,.61,.03):resin;
    const m=piece(bg,0,0,w,h,.064,.012,.003);m.rotation.z=rotation;
    mark(0,0,w-.06,h-.04,(c,t)=>{
      const col=metallic?"#30333a":ink;
      if(d==="serial"){t(label,.2,col);return}
      t(d==="retro"?"8BitDo":label,.257,col,0,-.175,"800",w-.27);
      c.fillStyle=col;c.globalAlpha=.67;c.fillRect(-w*.445,-.022,w*.89,.012);
      t(d==="retro"?label:"MECHANICAL KEYBOARD",.126,col,0,.2,"500",w-.34)
    },.031,rotation)
  }
  const modelShape=shellSpec(st);
  function foot(x,y,round=false){
    if(round){
      disk(black,x,y,.011,.246,.013);disk(pad,x,y,.024,.213,.046)
    }else{
      const width=feet==="yellow"?.94:feet==="rails"?cw*.84:modelShape?.len||1.13;
      slab(bottom,black,x,y,.01,width+.084,.307,.106,.009,.005);
      slab(bottom,pad,x,y,.022,width,.236,.09,.035,.013)
    }
  }
  function hinge(x,y,sign){
    const g=new THREE.Group();bottom.add(g);g.position.set(x,y,0);
    if(feet==="sideways")g.rotation.z=sign*Math.PI*.5;
    const plastic=d==="halo"?metal(sign<0?0x48a99d:0xf05a4d,.55,.02):shell;
    const inner=(mat,w,h,z,dy=0)=>slab(g,mat,0,dy,z,w,h,.065,.01,.006);
    const surround=metal(lum(st.caseColor)>.5?0x766f71:0x101017,.62,.03);
    inner(surround,1.12,.894,.013);
    inner(plastic,1.012,.795,.025);
    if(feet==="double"){
      inner(surround,.768,.532,.035,.062);inner(plastic,.694,.47,.045,.062)
    }
    inner(pad,.85,.132,.054,-.281);
    if(high)for(let i=-1;i<=1;i++)slab(g,surround,0,.065+.066*i,.061,.32,.012,.005,.002,.001);
    if(high){
      const pin=new THREE.CylinderGeometry(.032,.032,.87,10).rotateZ(Math.PI/2);
      add(g,pin,resin,0,.35,.038)
    }
  }
  if(d==="acorn"){
    for(const side of [-1,1])for(const end of [-1,1]){
      const x=side*cw*.432,y=end*cd*.423;
      slab(bottom,black,x,y,.011,1.57,.224,.103,.015,.005);
      slab(bottom,pad,x,y,.026,1.49,.18,.086,.036,.006).name="nut65-foot"
    }
  }else if(d==="magger"){
    for(const q of [-1,1])for(const side of [-1,1]){
      const x=q*cw*.437,y=side*cd*.408;
      slab(bottom,black,x,y,.007,1.14,.195,.093,.017,.004);
      slab(bottom,rubber,x,y,.021,1.07,.145,.07,.042,.007).name="magger-foot"
    }
  }else if(d==="maze"){
    for(const q of [-1,1]){
      disk(pad,q*(cw/2-.63),cd/2-.53,.015,.34,.055);
      slab(bottom,pad,q*(cw/2-1.08),-cd/2+.6,.016,1.52,.62,.22,.06,.012)
    }
  }else if(d==="sonic"||d==="neoClassic"){
    for(const q of [-1,1])for(const side of [-1,1]){
      disk(black,q*(cw/2-.66),side*(cd/2-.63),.025,.257,.01);
      disk(rubber,q*(cw/2-.66),side*(cd/2-.63),.036,.228,.045)
    }
  }else if(feet==="rails"){
    for(const q of [-1,1])foot(0,q*(cd/2-.35))
  }else if(feet!=="none"){
    const round=feet==="round",off=modelShape?.offset||.45;
    for(const q of [-1,1]){
      const x=q*(cw/2-(round?off+.155:modelShape?modelShape.len/2+off:1.02));
      foot(x,cd/2-off,round);
      if(["flip","double","retro","sideways"].includes(feet)){
        hinge(x,-cd/2+.83,q);
        if(feet==="double")foot(x-q*1.41,-cd/2+.423)
      }else foot(x,-cd/2+off,round)
    }
    if(feet==="six")for(const q of [-1,1])foot(0,q*(cd/2-.45));
    if(feet==="retro"||feet==="five")foot(0,cd/2-.45)
  }
  if(high&&flags.some(k=>["hex","brass","four"].includes(k))){
    const count=flags.includes("four")?2:cw>18?5:4;
    for(const q of [-1,1])for(let i=0;i<count;i++){
      const x=(i/(count-1)-.5)*(cw-1.08),y=q*(cd/2-(i===0||i===count-1?1.14:.48));
      disk(black,x,y,.011,.104,.01);
      add(bottom,screw,flags.includes("brass")?gold:nickel,x,y,.023);
      add(bottom,socket,black,x,y,.028).rotation.z=q*i*.38
    }
  }
  if(flags.includes("cable")){
    const track=(x,y,w,h)=>slab(bottom,resin,x,y,.011,w,h,.11,.007,.004);
    track(0,-cd*.36,.24,cd*.248);track(0,-cd*.255,cw-.2,.218)
  }
  if(flags.includes("toggle")){
    piece(black,-cw*.21,0,.6,.23,.053);
    piece(resin,-cw*.21-.13,0,.205,.168,.03,.035)
  }
  if(flags.includes("radio")){
    inset(black,cw*.274,-cd*.29,1.22,.55);
    piece(steel,cw*.274-.19,-cd*.29,.67,.39,.042,.034);
    piece(resin,cw*.274+.289,-cd*.29,.32,.412,.035,.04)
  }
  if(flags.includes("dip")){
    piece(black,0,-cd*.229,1.13,.53);
    for(let i=0;i<4;i++)piece(silver,(i-1.5)*.24,-cd*.24,.106,.212,.018,.034)
  }
  if(flags.includes("magnet"))for(const q of [-1,1])disk(steel,q*(cw/2-2.37),-cd/2+.5,.012,.244,.017);
  const W=cw*.72,H=cd*.53;
  function pattern(kind,x,y,w,h){
    mark(x,y,w,h,(c,t)=>{
      c.globalAlpha=.34;c.strokeStyle=ink;c.lineWidth=.016;
      for(let i=-w;i<w;i+=kind==="wave"?.118:.39){
        c.beginPath();c.moveTo(i,-h/2);c.lineTo(i+h*.57,h/2);
        if(kind==="lattice"){c.moveTo(i,h/2);c.lineTo(i+h*.57,-h/2)}
        c.stroke()
      }
    },.044)
  }
  const branded=st.look.b==="back"&&st.look.bt;
  switch(d){
    case "rainy":{
      // Reconstrucción visual, acabado de referencia y herrajes aproximados.
      const pro=name.endsWith("Pro"),w=cw*.72,h=cd*.49;
      inset(darkSteel,0,0,w+.09,h+.09,.23);
      const weight=metal(pro?0x989eb1:0xbfc4ce,pro?.105:.29,.93);
      if(high&&!pro)finishSurface(weight,.34);
      piece(weight,0,0,w,h,.195,.041,.006);
      engraving("R A I N Y   7 5",3.1,.29,0,0,"#424557",.066);
      break
    }
    case "pcb":{
      // Kit de PCB sin carcasa de serie.
      piece(metal(0x282e37,.62,.09),0,0,cw-.26,cd-.22,.19);
      const W=12,H=4;
      mark(0,0,W,H,(c,t)=>{
        c.lineWidth=.014;
        for(let i=0;i<48;i++){
          if(i===42)continue;
          const x=i%12+(i===41?1:.5)-W/2,y=Math.floor(i/12)+.5-H/2;
          c.strokeStyle="#69746d";c.beginPath();c.moveTo(x-.47,y-.24);c.lineTo(x-.17,y-.24);c.lineTo(x+.13,y+.06);c.lineTo(x+.53,y+.06);c.stroke();
          c.fillStyle="#101116";c.fillRect(x-.315,y-.18,.63,.24);
          for(const sg of [-1,1]){c.fillStyle="#e1ae6e";c.fillRect(x+sg*.233-.04,y-.14,.08,.14)}
        }
        for(let i=0;i<6;i++){
          c.fillStyle="#a5a7ad";c.fillRect(2*i-5.111,-.107,.222,.214);
          c.fillStyle="#e9dd9d";c.fillRect(2*i-5.074,-.068,.148,.136)
        }
        t("BM40",.16,"#efefed",.47,H/2-.16)
      });
      break
    }
    case "loop":{
      const line=piece(accent,0,0,cw*.867,.04,.019);
      line.rotation.z=.194;break
    }
    case "plain":break;
    case "serial":case "label":case "retro":case "halo":case "wooting":
      if(!branded)tag();break;
    case "alloy":if(!branded)tag(true);break;
    case "azoth":
      pattern("rib",cw*.316,0,cw*.18,H);
      engraving("REPUBLIC OF GAMERS",cw*.31,.33,0,1.15);
      if(!branded)tag(false,-.16);break;
    case "razer":case "maze":
      mark(0,0,cw-.37,cd-.38,(c,t)=>{
        c.rotate(-.43);c.globalAlpha=.072;
        for(let i=-9;i<10;i+=.364)t(d==="razer"?"FOR GAMERS. BY GAMERS.  ".repeat(6):"◤◢ ".repeat(37),.256,ink,0,i)
      },.012);
      if(!branded)tag();break;
    case "glorious":engraving("GLORIOUS",cw*.57,1.45,0,0,st.caseColor);break;
    case "ducky":engraving("Ducky",3,.73);break;
    case "gloss":engraving("Glossy Metallic Aluminium Design",5.2,.26);break;
    case "atk":engraving("ATK  RS6",4.1,.86);engraving("DESIGNED BY ATK",3.2,.19,0,-.62);break;
    case "iqunix":case "kbdfans":case "chilkey":case "cat":
      engraving(({iqunix:"IQUNIX",kbdfans:"KBDfans",chilkey:"Chilkey",cat:"Bakeneko"})[d],3.2,.55,0,0,st.caseColor);break;
    case "cidoo":inset(silver,0,0,3.8,.85);engraving("CIDOO   V65",3.4,.42,0,0,"#30323b",.047);break;
    case "mirror":case "silver":case "mercury":case "wave":case "lattice":
      inset(d==="mirror"?metal(0x767788,.098):d==="wave"||d==="lattice"?darkSteel:chrome,0,0,W,H,.186);
      if(d==="lattice"||d==="wave")pattern(d,0,0,W-.27,H-.21);
      if(d==="mercury")engraving("GRAVASTAR",W*.56,.76);
      break;
    case "zoom98":
      inset(gold,0,0,cw*.77,cd*.218,.084);
      disk(darkSteel,0,0,.043,cd*.093,.008);
      engraving("98",1.14,.47,0,0,"#edcb89",.053);
      break;
    case "tofu":case "envoy":
      inset(gold,0,d==="envoy"?cd*.25:0,cw*(d==="envoy"?.9:.63),cd*.174,.084);break;
    case "mode":engraving("MODE",3.05,.63);break;
    case "evo":{
      const w=cw*.77,p=w*.618;
      inset(silver,(p-w)/2,0,p-.052,cd*.355,.093);
      inset(chrome,p/2,0,w-p-.052,cd*.355,.093);break
    }
    case "evo75":
      inset(accent,0,cd*.19,W*.78,cd*.28,.154);
      engraving("Evo75",3.4,.64,0,cd*.19,light?"#eeeef1":"#363845");break;
    case "vents":for(let i=-4;i<=4;i++)piece(resin,0,i*.16,3.8,.068,.025);break;
    case "kiiboom":inset(steel,0,0,W*.6,1.64);engraving("KiiBOOM",4.8,.92);break;
    case "maze":
      mark(0,0,1.16,.83,c=>{
        c.strokeStyle=light?"#b8b8ba":"#1d2027";c.lineWidth=.055;
        c.beginPath();c.moveTo(-.5,-.29);c.lineTo(-.24,.27);c.lineTo(0,-.12);
        c.lineTo(.22,.27);c.lineTo(.49,-.29);c.stroke()
      });break;
    case "magger":{
      // Clipped corner of the brushed insert. All dimensions in key pitches.
      const w=cw*.79,h=cd*.326,y=cd*.076;
      const dark=["#948f89","#cdced0","#f6b619"].includes(st.caseColor.toLowerCase());
      const insert=metal(dark?0x47474a:0xc2c3c6,.4);
      if(high)finishSurface(insert,.42);
      const shape=new THREE.Shape();
      shape.moveTo(-w/2,-h/2);shape.lineTo(w/2-.83,-h/2);
      shape.lineTo(w/2,-h/2+.83);shape.lineTo(w/2,h/2);shape.lineTo(-w/2,h/2);shape.closePath();
      add(bottom,new THREE.ExtrudeGeometry(shape,{depth:.014,bevelThickness:.006,bevelSize:.014,bevelSegments:3}),insert,0,y,.014).name="magger-weight";
      mark(-w*.229,y,w*.47,.88,(c,t)=>{
        const stroke=dark?"#38383a":"#a2a3a6";
        t("MAGGER",.79,stroke,0,.012,"italic 800");
        t("MAGGER",.79,dark?"#555456":"#dbdcde",0,-.011,"italic 800");
        t("MAGGER",.79,dark?"#47474a":"#c2c3c6",0,0,"italic 800")
      });
      const badge=metal(dark?0x992e24:0x333438,.4,.4);
      piece(badge,w*.26,y,w*.305,.465,.079,.036);
      mark(w*.26,y,w*.3,.43,(c,t)=>{
        t(dark?"My equipment    0722":"LUMINKEY  HE  GAMING  KEYBOARD",dark?.255:.141,"#efeeeb",0,.01,"italic 700")
      },.068);
      engraving("LUMINKEY",1.3,.14,0,-cd/2+.295,ink);
      for(const q of [-1,1])for(const x of [-.478,-.16,.16,.478]){
        const py=q*(cd/2-.284);
        disk(black,x*cw,py,.012,.084,.014);
        if(high){
          add(bottom,screw,steel,x*cw,py,.026);
          add(bottom,socket,black,x*cw,py,.032).rotation.z=q*x*3
        }
      }
      break
    }
    case "mag68":{
      // Recuadro hundido con las letras HE en relieve.
      const w=cw*.87,h=cd*.38,y=cd*.11;
      piece(metal(shade(st.caseColor,-.16),.42),0,y,w+.06,h+.06,.14,.004,.004);piece(shell,0,y,w,h,.12,.009,.003);
      engraving("HE",1.1,.78,0,y,shade(st.caseColor,light?-.14:.14),.027);break
    }
    case "mag68p":{
      // Paralelogramo central y dos alas, con surcos.
      const tone=metal(luminkeyTrim(),.36),groove=shade(luminkeyTrim(),-.3),w=cw/2,h=cd*.29,y=cd*.02;
      if(high)finishSurface(tone,.4);
      const poly=(pts,name)=>{
        const s=new THREE.Shape();pts.forEach(([a,b],i)=>i?s.lineTo(a*w,b*h+y):s.moveTo(a*w,b*h+y));s.closePath();
        add(bottom,new THREE.ExtrudeGeometry(s,{depth:.012,bevelThickness:.006,bevelSize:.012,bevelSegments:2}),tone,0,0,.013).name=name
      };
      poly([[-.59,-1],[.37,-1],[.59,1],[-.37,1]],"mag68-centre");
      poly([[-.88,-.5],[-.69,-1],[-.46,1],[-.88,.45]],"mag68-wing");
      poly([[.69,-1],[.88,-.5],[.88,.45],[.46,1]].map(([a,b])=>[a,-b]).reverse(),"mag68-wing");
      mark(0,y,cw*.59,h*1.94,c=>{
        c.beginPath();c.moveTo(-.59*w,h);c.lineTo(.37*w,h);c.lineTo(.59*w,-h);c.lineTo(-.37*w,-h);c.closePath();c.clip();
        c.strokeStyle=groove;c.lineWidth=.022;c.globalAlpha=.55;c.beginPath();
        for(let i=-3;i<4;i++){c.moveTo(i*w*.17-.5,h*.8);c.lineTo(i*w*.17+.5,-h*.8)}c.stroke()
      },.034);
      engraving("LUMINKEY",1.1,.12,0,-cd/2+.24,ink);break
    }
    case "lk60":{
      // Peso de cobre en la mitad trasera; la tapa cuadrada guarda el receptor.
      const cu=metal(0xb87740,.44),y=cd*.235,h=cd*.43;
      if(high)finishSurface(cu,.5);
      inset(cu,0,y,cw*.972,h,.1);piece(shell,0,y-h*.16,.96,1.2,.1,.033,.01);
      mark(0,y,cw*.95,h*.94,(c,t)=>{
        c.strokeStyle="#e2a364";c.lineWidth=.02;c.beginPath();
        c.moveTo(-cw*.42,-h*.38);c.lineTo(-.75,-h*.38);c.quadraticCurveTo(-.3,-h*.38,0,-h*.25);c.quadraticCurveTo(.3,-h*.38,.75,-h*.38);c.lineTo(cw*.42,-h*.38);c.stroke();
        t("Everything is under control",.2,"#8c5527",cw*.35,h*.33,"500",3.4)
      },.046);
      engraving("LUMINKEY",1.5,.16,0,-cd/2+.24,ink);break
    }
    case "lk65":{
      const cu=metal(0xd2601f,.4);if(high)finishSurface(cu,.42);
      inset(cu,0,-cd*.02,cw*.93,cd*.36,.09);break
    }
    case "lk75":{
      // Chapa de acero pintada con el botón torneado de apertura.
      const sheet=metal(luminkeyTrim(1),.55,.35),y=cd*.2;
      inset(sheet,-.05,y,cw*.83,cd*.37,.06);
      disk(black,-cw*.33,y,.035,.5,.006);disk(metal(luminkeyTrim(),.3),-cw*.33,y,.041,.46,.014);
      engraving("LUMINKEY",1.1,.12,-cw*.2,y+.12,light?"#55555a":"#9a9a9f");break
    }
    case "neoClassic":
      inset(gold,0,cd*.065,cw*.974,cd*.762,.13);
      piece(metal(0xc69c60,.32),0,cd*.065,cw*.79,cd*.41,.18,.034);
      mark(0,cd*.065,1.52,1.52,c=>{
        c.strokeStyle="#916c40";c.lineWidth=.033;c.beginPath();c.arc(0,0,.54,0,2*Math.PI);
        c.moveTo(-.32,.68);c.lineTo(.32,-.68);c.stroke()
      },.061);break;
    case "sonic":
      inset(gold,0,cd*.135,cw*.956,cd*.59,.064);
      mark(0,cd*.135,1.7,1.7,c=>{
        c.strokeStyle="#916c40";c.lineWidth=.023;
        for(const s of [1,.62]){
          c.save();c.scale(s,s);c.beginPath();c.moveTo(0,-.78);
          for(let i=0;i<4;i++){c.quadraticCurveTo(.12,-.12,.78,0);c.rotate(Math.PI/2)}
          c.stroke();c.restore()
        }
      });
      engraving("NEO",.65,.14,-cw*.41,-cd*.11,"#836c41");
      engraving("SONIC HE+",1.13,.14,cw*.398,-cd*.11,"#836c41");break;
    case "bird":{
      const feetMat=metal(light?0xe4e5e9:0x242529,.83,.03);
      for(const q of [-1,1]){
        const end=new THREE.Shape(),a=cd/2-.18;
        end.moveTo(0,-a);end.lineTo(1.05,-a);end.lineTo(1.05,-a+.28);
        end.lineTo(.65,-a+.56);end.lineTo(.65,a-.56);end.lineTo(1.05,a-.28);
        end.lineTo(1.05,a);end.lineTo(0,a);end.closePath();
        const foot=add(bottom,new THREE.ExtrudeGeometry(end,{depth:.052,bevelEnabled:false}),
          feetMat,q*(cw/2-.66),0,.017);
        foot.scale.x=-q;foot.name="bird-foot"
      }
      mark(0,0,cw-2.93,cd*.608,c=>{
        c.strokeStyle=light?"#757987":"#868b97";c.lineWidth=.024;
        c.strokeRect(-cw/2+1.5,-cd*.3,cw-3,cd*.6);
        c.scale(.023,.023);c.lineWidth=1.5;
        c.stroke(new Path2D("M-49 14L-17 -2L-32 6L-5 -3L23 -19L11 -5L33 -10L19 1L7 3L-2 12L5 2L-15 6L-35 15L-19 4M4 3L18 8L11 9L25 14L13 13L20 18L4 10M29 -6L49 -13L26 -3"))
      },.017);
      break
    }
    case "kafka":{
      const brass=metal(0xcaaf71,.38,.84);
      inset(brass,0,0,cw-.42,cd-.975,.14);
      mark(0,0,.7,.74,c=>{
        c.fillStyle="#76602f";
        for(let i=0;i<6;i++){
          c.beginPath();c.ellipse(0,-.153,.063,.133,-.48,0,2*Math.PI);c.fill();
          c.rotate(Math.PI/3)
        }
      });
      piece(metal(st.look.fc||"#79533d",.59,0),0,cd/2-.085,cw-.04,.169,.025,.006);
      for(const q of [-1,1]){
        disk(steel,q*(cw/2-1.396),cd/2-.21,.018,.121,.011);
        disk(black,q*(cw/2-1.396),cd/2-.21,.03,.044,.008)
      }
      break
    }
    case "bh65":{
      // Fixed rear support and a narrow front skid.
      const rail=cw*.904;
      slab(bottom,shell,0,-cd*.309,.017,rail,1.06,.51,.126,.041);
      slab(bottom,pad,0,-cd*.309,.15,rail-.42,.157,.073,.043).name="bh-support";
      slab(bottom,pad,0,cd*.422,.015,rail,.138,.068,.041);
      mark(0,0,cw-.26,cd-.1,(c,t)=>{
        t("BH65",.4,"#9295a3",-cw*.365,0,"italic 700");
        t("N U P H Y X",.227,"#87899a",0,0);
        t("MAGNETIC SWITCH KEYBOARD",.129,"#868a9a",0,.26);
        for(let i=0;i<5;i++){
          c.fillStyle="#10111a";c.fillRect(-rail*.51,1.05+i*.156,rail*1.02,.087);
          c.fillStyle="#626674";c.fillRect(-rail*.51,1.05+i*.156,rail*1.02,.016)
        }
      },.022);
      break
    }
    case "qk60":{
      const w=cw*.682,h=cd*.287,blue=st.caseColor.toLowerCase()==="#edebeb";
      const plate=blue?metal(0x2353ae):light&&st.caseColor.toLowerCase()==="#f0bbc9"?metal(0xe5acbc):darkSteel;
      inset(plate,0,0,w,h,.172);
      mark(0,0,w,h,(c,t)=>{
        const col=blue?"#e9edf7":"#ccd0d5";
        t("Q u e r t y K e y s",.79,col,0,0,"italic 900",w*.52);
        for(const s of [-1,1]){
          c.save();c.scale(s,1);c.fillStyle=col;
          c.fill(new Path2D("M3.08 .46L3.43 -.46H4.88L4.49 .46ZM4.68 .46L5.08 -.46V.46Z"));
          c.restore()
        }
        c.fillStyle="#262733";c.fillRect(-w*.27,-.054,w*.54,.092)
      });
      // Panel lines are one decal instead of dozens of separate strips.
      mark(0,0,cw*.958,cd*.93,c=>{
        c.strokeStyle=light?"#999aaa":"#20212a";c.lineWidth=.029;
        for(const s of [-1,1]){
          c.save();c.scale(s,1);
          c.stroke(new Path2D("M4.6 -2.96V-.93H7.47M4.6 2.96V.93H7.47M4.6 2.1H7.4M4.6 -2.1H7.4"));
          c.restore()
        }
        c.fillStyle=c.strokeStyle;
        for(let i=0;i<5;i++)c.fillRect(-4.5,1.17+i*.077,9,.022)
      },.012);
      disk(black,-cw*.397,-cd*.24,.012,.51,.017);
      disk(metal(qkTrim()),-cw*.397,-cd*.24,.03,.454,.022);
      piece(black,-cw*.397-.37,-cd*.24,.163,.057,.015,.057);
      inset(shell,0,cd*.397,3.54,.34,.154);
      break
    }
    case "neo":inset(chrome,0,0,W,cd*.18);engraving("neo",2,.78,0,0,"#454350");break;
    case "acorn":{
      const w=cw*.812,h=cd*.424,x=-cw*.064,y=-cd*.124;
      const plate=metal(light?0xc2b8ae:0x575963,.31,.78);
      inset(plate,x,y,w,h,.14);
      mark(x,y,2.1,2.1,c=>{
        c.rotate(-.63);c.scale(.009,.009);
        c.fillStyle="#ece7df";c.fill(new Path2D("M-70 -12Q-65 59 0 84Q66 59 70 -12Z"));
        c.fillStyle="#494549";c.fill(new Path2D("M-79 -20C-75 -83 75 -83 79 -20ZM-9 -63L-3 -94L7 -93L3 -62Z"));
        c.fillStyle="#bbb5ad";c.fill(new Path2D("M-51 -12Q-54 42 0 84Q-22 53 -21 -12ZM21 -12Q19 50 0 84Q50 42 50 -12Z"));
      });
      const bx=cw*.41;
      inset(metal(0x9b2b32,.36,.42),bx,y+h*.32,1.62,.76,.087);
      engraving("NUT",1.33,.49,bx,y+h*.32,"#fff4e8",.053);
      inset(plate,bx,y-h*.167,1.62,1.46,.103);
      engraving("65",1.14,.91,bx,y-h*.167,"#625852",.053);
      break
    }
    case "lucky":case "orbit":case "orbit60":case "coffee":case "zoom":case "pod":case "qk":{
      const orbit=d==="orbit"||d==="orbit60";
      const r=d==="zoom"?cd*.242:cd*.142;
      if(d==="lucky"||d==="orbit60"||d==="pod"||d==="qk"||d==="zoom")
        inset(d==="zoom"?darkSteel:d==="pod"?chrome:gold,0,0,W,H,.18);
      if(d==="orbit"||d==="coffee")inset(orbit?gold:darkSteel,0,cd*.156,cw*.91,cd*.342);
      if(orbit||d==="zoom"||d==="pod"){
        disk(black,0,0,.043,r+.041,.004);
        disk(d==="zoom"?chrome:darkSteel,0,0,.047,r,.009)
      }
      mark(0,0,r*(d==="lucky"?6:2),r*2,(c,t)=>{
        c.scale(r,r);c.strokeStyle=orbit||d==="coffee"||d==="zoom"?"#f6da9a":"#332c34";c.fillStyle=c.strokeStyle;c.lineWidth=.044;
        function oval(x,y,a,b,angle=0){c.beginPath();c.ellipse(x,y,a,b,angle,0,2*Math.PI);c.stroke()}
        if(orbit){
          oval(0,0,.41,.41);oval(0,0,.78,.197,-.52);oval(.52,-.43,.055,.055);c.fill()
        }else if(d==="lucky"){
          for(let i=0;i<4;i++){oval(-1.88+Math.cos(i*Math.PI/2)*.28,Math.sin(i*Math.PI/2)*.28,.215,.215);c.fill()}
          t("Lucky",.97,"#4a3831",.43,0,"italic 700",3.3)
        }else if(d==="coffee"){
          c.strokeRect(-.34,-.24,.65,.47);oval(.38,-.01,.108,.13);
          for(let i=-1;i<=1;i++){c.beginPath();c.moveTo(.155*i,-.37);c.lineTo(.155*i+.054,-.61);c.stroke()}
          t("wake up!",.243,"#fae2ad",0,.52)
        }else if(d==="zoom"){
          oval(-.18,-.34,.455,.45);oval(-.08,-.42,.421,.382);
          for(let i=0;i<3;i++){c.beginPath();c.moveTo(-.73+i*.16,.07+.176*i);c.quadraticCurveTo(-.12,-.12+.176*i,.7-i*.085,.126+.176*i);c.stroke()}
        }else t(d==="pod"?"QK80":"QK75N",.31,d==="pod"?"#eeeef5":"#564435")
      },.058);break
    }
  }
  if(branded){
    const mark=badgeMesh(3,.58);
    if(mark){mark.position.set(0,cd*.338,.034);bottom.add(mark)}
  }
}
