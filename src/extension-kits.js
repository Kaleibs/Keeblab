// Physical rows, not manufacturer numbers. Optional kits stay separate from
// the base. Shared paths keep the picker, SVG and 3D textures in sync.
(function registerExtensionKits(){
  const ink={
    esc:["Esc","Esc","M9 29V11H21M9 20H19M9 29H21M35 17H28Q24 19 28 22L33 23Q38 27 33 28H25M48 17H43Q36 22 43 28H48"],
    tab:["Tabulador","Tab","M9 16H43M34 10L43 16L34 22M47 10V22M11 40H45M19 34L11 40L19 46M7 34V46"],
    caps:["Bloq Mayús","Caps Lock","M20 10H33V24H41L26 39L11 24H20V10"],
    shift:["Mayús","Shift","M20 39H33V25H41L26 10L11 25H20V39"],
    back:["Retroceso","Backspace","M47 18H10M21 11L10 18L21 25"],
    enter:["Intro","Return","M65 11V23H10M21 16L10 23L21 30"],
    tall:["Intro","Return","M60 54V111H24M39 96L24 111L39 126"],
    refresh:["Retorno circular","Circular return","M23 13A15 15 0 1 1 10 29M9 8L29 28M9 21V8H22"],
    fwd:["Tabulador","Tab","M9 20H39M27 12L39 20L27 28M44 10V30"],
    chevron:["Control","Control","M10 31L26 12L42 31"],
    lock:["Bloq Mayús","Caps Lock","M10 28L26 11L42 28H34V34H18V28H10M18 40H34V46H18V40"],
    diamond:["Rombo","Diamond","M22 10L32 24L22 38L12 24L22 10"],
    option:["Opción","Option","M8 32H17L32 14H43M33 32H45"],
    menu:["Menú","Menu","M9 13H40M9 23H40M9 33H40"],
    up:["Arriba","Up","M27 11V46M15 25L27 11L39 25"],
    down:["Abajo","Down","M27 11V46M15 32L27 46L39 32"],
    left:["Izquierda","Left","M10 24H45M23 11L10 24L23 37"],
    right:["Derecha","Right","M10 24H45M32 11L45 24L32 37"],
    x:["RAMA X","RAMA X",""]
  };
  function add(group,id,symbol,bg,fg,w,row,tag="",height=1,iso=false,custom=null){
    const art="nv_"+id+"_"+symbol+"_"+String(w).replace(".","_")+(iso?"iso":height===2?"pad":"");
    let [es,en,path]=ink[symbol];
    NOVELTY_ART[art]=[bg,[height===2?100:Math.round(100*w),100*height],custom||[[path,fg]],height===2];
    if(iso){es+=" ISO";en+=" ISO"}else if(height===2){es+=" numérico";en+=" (numpad)"}
    group.keys.push([art,es+tag,en+tag,w,row,height,iso])
  }
  const combined={es:"Icon Extension · WoB + BoW · aparte",en:"Icon Extension · WoB + BoW · separate",
    source:"https://cannonkeys.com/products/gmk-wob-bow-icon-extension-kit",
    image:"https://cdn.shopify.com/s/files/1/0238/7342/1376/products/Kit.jpg?v=1567324515",keys:[]};
  for(const light of [false,true]){
    const bg=light?"#f0efed":"#19191b",fg=light?"#171719":"#f5f4f1",name=light?"BoW":"WoB";
    const icon=(s,w,row,h,iso)=>add(combined,name.toLowerCase(),s,bg,fg,w,row," · "+name,h,iso);
    icon("esc",1,"top");icon("tab",1.5,"q");
    icon("caps",1.75,"a");icon("back",2,"top");icon("back",1.5,"q");
    icon("enter",2.25,"a");icon("tall",1.5,"a",2,true);icon("tall",1,"a",2);
    for(const w of [1.25,1.75,2.25,2.75])icon("shift",w,"lower")
  }
  NOVELTY_KITS["GMK WoB"]=[combined];NOVELTY_KITS["GMK BoW"]=[combined];
  const modern={es:"9009 R3 · Modern · aparte",en:"9009 R3 · Modern · separate",source:"https://www.qoda.studio/products/gmk-9009-r3",image:"https://enjoykeycap.github.io/assets/images/gmk-keycaps/9009r3/kits_pics/modern.jpg",keys:[]};
  const beige="#c8bfa9",black="#1d1b19";
  for(const [bg,id] of [[beige,"Sand"],["#d38981","Coral"],["#8baf91","Mint"]])
    add(modern,"9009_"+id,"refresh",bg,black,1,"top"," · "+id);
  const mod=(sym,w,row)=>add(modern,"9009",sym,beige,black,w,row);
  mod("fwd",1.5,"q");mod("chevron",1.75,"a");mod("lock",1.75,"a");
  for(const w of [1,1.25,1.5])for(const s of ["chevron","diamond","option","menu"])
    if(!(w===1.5&&s==="menu"))mod(s,w,"lower");
  for(const [s,path] of Object.entries({up:"M12 37L24 12L36 37Z",down:"M12 12L24 37L36 12Z",left:"M12 24L37 12V36Z",right:"M37 24L12 12V36Z"}))
    add(modern,"9009",s,beige,black,1,"lower","",1,false,[[path,black]]);
  const rama={es:"RAMA 9009 · artisan aparte · veteado aproximado",en:"RAMA 9009 · separate artisan · simulated swirl",source:"https://enjoykeycap.github.io/docs/gmk-keycaps/9009-R3/",keys:[]};
  for(const [id,tint] of [["Red","#cc8384"],["Green","#84aa8e"],["Beige","#b1a38b"]]){
    add(rama,"rama9009_"+id,"x","#d4cbb9","#938779",1,"top"," · "+id,1,false,[
      ["M0 10Q33 40 56 26T100 14V0H80Q49 28 0 0ZM0 44Q31 54 62 100H94Q53 46 0 35ZM0 71Q18 76 33 100H0Z",tint,.71],
      ["M18 22H37L50 40L63 22H82L61 49L83 79H64L50 59L36 79H17L39 49Z","#685f56",.34],
      ["M19 24H36L50 42L64 24H81L59 51L81 80H65L50 61L35 80H19L41 51Z","#f4eade",.35]
    ])
  }
  NOVELTY_KITS["GMK 9009"]=[modern,rama];
  const shoko={es:"Shoko R2 · acentos del Base",en:"Shoko R2 · Base accents",source:"https://prototypist.net/products/in-stock-gmk-shoko-r2",image:"https://cdn.shopify.com/s/files/1/0252/3958/4834/products/base.427_a52bf54b-4b50-44ee-afc2-a22d4c3aaace.png?v=1644241823",keys:[]};
  const blue=(s,w,row,h,iso)=>add(shoko,"shoko",s,"#8acbe8","#f4f7ff",w,row,"",h,iso);
  blue("esc",1,"top");blue("enter",2.25,"a");blue("tall",1.5,"a",2,true);blue("tall",1,"a",2);
  for(const s of ["up","down","left","right"])blue(s,1,"lower");
  NOVELTY_KITS["GMK Shoko"]=[shoko];
})();

// Sourced metal caps. These use the existing metal renderer, including on
// round trip, without changing the material of the surrounding keycaps.
(function registerArtisans(){
  const url="https://oblotzky.industries/products/gmk-cyl-olivia-no3?variant=";
  const rose="#c48e76",dark="#302021";
  const rings=[];
  for(let i=0;i<15;i++){
    const r=6+i*3;
    rings.push(["M"+(50-r)+" 50a"+r+" "+r+" 0 1 0 "+2*r+" 0a"+r+" "+r+" 0 1 0 "+(-2*r)+" 0",i%2?"#f7d8b8":"#805543",.85])
  }
  rings.push(["M46 46C46 39 54 39 54 46C61 46 61 54 54 54C54 61 46 61 46 54C39 54 39 46 46 46Z",rose]);
  NOVELTY_ART.nv_olivia_hibi_esc=[rose,[100,100],rings];
  const hi=[];
  for(let i=0;i<3;i++){
    const x=31+i*54;
    hi.push("M"+x+" 60q3 -22 18 -26q-1 6 -12 20q20 -14 15 0q-4 11 15 -3q12 -10 8 -2q-14 21 9 2L"+(x+54)+" 54");
    hi.push("M"+(x+41)+" 40l3 -2")
  }
  NOVELTY_ART.nv_olivia_hibi_enter=[rose,[225,100],[[hi.join(""),dark]]];
  for(const name of ["GMK Olivia Dark","GMK Olivia Light"]){
    for(const [suffix,ref,w,row] of [["esc","44100871323916",1,"top"],["enter","44100871356684",2.25,"a"]]){
      const key=suffix==="esc"?"Esc":"Enter";
      NOVELTY_KITS[name].push({es:"HIBI × Olivia · "+key+" aparte",en:"HIBI × Olivia · separate "+key,source:url+ref,metal:true,
        keys:[["nv_olivia_hibi_"+suffix,"Oro rosa · "+key,"Rose gold · "+key,w,row]]})
    }
  }
  const bot={es:"RAMA × Botanical 2 · aparte",en:"RAMA × Botanical 2 · separate",metal:true,
    source:"https://ilumkb.com/products/in-stock-botanical-2-x-rama-artisan-keycap",keys:[]};
  for(const [sym,es,en] of [["leaf","Hoja","Leaf"],["round","Suculenta","Succulent"]]){
    const id="nv_rama_bot2_"+sym,[,vb,lines]=NOVELTY_ART["gmk_bot_"+sym];
    NOVELTY_ART[id]=["#285653",vb,lines.map(([d,c,o])=>[d,"#90b8a5",o])];
    bot.keys.push([id,es,en,1,"top"])
  }
  NOVELTY_KITS["GMK Botanical"].push(bot);
})();
