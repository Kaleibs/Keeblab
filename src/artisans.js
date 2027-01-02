// Catálogo de artisans. La forma en 3D está en artisans3d.js y las fotos del 2D en artisans.webp
// (se regeneran con tools/artisan-photos.cjs). k: "resin" figura dentro de resina transparente, "paint" pintada
// a mano sobre la keycap, "pla" impresa en 3D, "flat" dibujo impreso en la propia keycap.
const AP={
  c:(x,y,r)=>`M${x-r} ${y}a${r} ${r} 0 1 0 ${2*r} 0a${r} ${r} 0 1 0 ${-2*r} 0Z`,
  e:(x,y,rx,ry,rot=0)=>{let d="";for(let i=0;i<36;i++){const t=i/36*Math.PI*2,a=rot*Math.PI/180,px=Math.cos(t)*rx,py=Math.sin(t)*ry;d+=(i?"L":"M")+(x+px*Math.cos(a)-py*Math.sin(a)).toFixed(1)+" "+(y+px*Math.sin(a)+py*Math.cos(a)).toFixed(1)}return d+"Z"}
};
const flower=(cx,cy,r)=>[0,72,144,216,288].map(a=>AP.e(cx+Math.cos((a-90)*Math.PI/180)*r*.95,cy+Math.sin((a-90)*Math.PI/180)*r*.95,r*.62,r*.9,a)).join("");
const ARTISANS=[
  {id:"heart",n:"Corazón",base:"#f0a9bf",k:"resin"},
  {id:"hearts",n:"Corazones",base:"#4a2a66",k:"resin"},
  {id:"moon",n:"Luna gótica",base:"#2a2166",k:"resin"},
  {id:"star",n:"Estrella",base:"#24357e",k:"resin"},
  {id:"bolt",n:"Rayo",base:"#27304d",k:"resin"},
  {id:"cross",n:"Cruz",base:"#2a1436",k:"resin"},
  {id:"sakura",n:"Sakura",base:"#a9d8de",k:"resin"},
  {id:"skull",n:"Calavera gótica",base:"#1b191d",k:"paint"},
  {id:"cat",n:"Gatito",base:"#fff0dc",k:"paint"},
  {id:"ghost",n:"Fantasmita",base:"#2b2242",k:"paint"},
  {id:"slime",n:"Slime",base:"#dff7f1",k:"paint"},
  {id:"shroom",n:"Seta",base:"#4f7a4a",k:"paint"},
  {id:"rose",n:"Rosa roja",base:"#151013",k:"paint"},
  {id:"paw",n:"Patita",base:"#ffd9e6",k:"paint"},
  {id:"bat",n:"Murciélago",base:"#3b1f4d",k:"paint"},
  {id:"demon",n:"Demonio",base:"#170a0e",k:"paint"},
  {id:"dragon",n:"Dragón",base:"#11221a",k:"paint"},
  {id:"fairy",n:"Hada",base:"#e6d6f7",k:"paint"},
  {id:"angel",n:"Ángel",base:"#d3e1fb",k:"paint"},
  {id:"sheep",n:"Nimba, ovejita nube",base:"#cfd8ff",k:"paint"},
  {id:"moth",n:"Vesper, polilla gótica",base:"#1c121c",k:"paint"},
  {id:"raven",n:"Don Grajo, cuervo con chistera",base:"#5b1f34",k:"paint"},
  {id:"teddy",n:"Retal, osito remendado",base:"#d9c3cf",k:"paint"},
  {id:"golem",n:"Musgo, gólem de las ruinas",base:"#4b5d43",k:"paint"},
  {id:"potion",n:"Poción",base:"#2b2140",k:"paint"},
  {id:"chest",n:"Cofre del tesoro",base:"#3a2a22",k:"paint"},
  {id:"pr_duck",n:"Patito de goma",base:"#3f8fd6",k:"pla"},
  {id:"pr_frog",n:"Rana",base:"#e9f2d8",k:"pla"},
  {id:"pr_capy",n:"Capibara con mandarina",base:"#8fbf9a",k:"pla"},
  {id:"pr_axo",n:"Ajolote",base:"#2f4b66",k:"pla"},
  {id:"pr_octo",n:"Pulpito articulado",base:"#f3e9d8",k:"pla"},
  {id:"pr_dino",n:"Dinosaurio",base:"#f0c95a",k:"pla"},
  {id:"pr_dragon",n:"Dragón articulado",base:"#1e1c26",k:"pla"},
  {id:"pr_boat",n:"Barquito de calibración",base:"#24272e",k:"pla"},
  {id:"pr_cactus",n:"Cactus en maceta",base:"#efe2cf",k:"pla"},
  {id:"pr_moai",n:"Moái",base:"#c9b083",k:"pla"},
  {id:"pr_rocket",n:"Cohete",base:"#1c2340",k:"pla"},
  {id:"pr_snail",n:"Caracol",base:"#7fae5e",k:"pla"},
  {id:"pr_corgi",n:"Culete de corgi",base:"#f4e4cd",k:"pla"},
  {id:"pr_fox",n:"Zorro low poly",base:"#27403a",k:"pla"},
  {id:"pr_penguin",n:"Pingüino",base:"#bfe0f2",k:"pla"},
  {id:"pr_bee",n:"Abeja",base:"#fbe9a8",k:"pla"},
  {id:"pr_poop",n:"Caquita sonriente",base:"#f6d3dc",k:"pla"},
  {id:"pr_d20",n:"Dado D20",base:"#17141f",k:"pla"},
  {id:"pr_pumpkin",n:"Calabaza",base:"#241a2e",k:"pla"},
  {id:"pr_ramen",n:"Bol de ramen",base:"#e8dcc4",k:"pla"},
  {id:"pr_saturn",n:"Saturno",base:"#171a30",k:"pla"},
  {id:"pr_ufo",n:"OVNI con vaca",base:"#20352a",k:"pla"},
  {id:"pr_robot",n:"Robot",base:"#2b3038",k:"pla"},
  {id:"pr_house",n:"Casita seta",base:"#7da65a",k:"pla"},
  {id:"pr_castle",n:"Castillo",base:"#6f9c58",k:"pla"},
  {id:"pr_pad",n:"Mando de consola",base:"#5a4a8a",k:"pla"},
  {id:"pr_vase",n:"Jarrón en espiral",base:"#ece8e0",k:"pla"},
  {id:"pr_tree",n:"Árbol de Navidad",base:"#a3242c",k:"pla"},
  {id:"pr_snowman",n:"Muñeco de nieve",base:"#8fb8dc",k:"pla"},
  {id:"pr_arcade",n:"Máquina recreativa",base:"#3b2a5c",k:"pla"},
  {id:"pr_stick",n:"Joystick de salón",base:"#d9dde6",k:"pla"},
  {id:"pr_sword",n:"Espada en la roca",base:"#3f5a46",k:"pla"},
  {id:"pr_voxel",n:"Corazón de píxeles",base:"#e9dff0",k:"pla"},
  {id:"pr_mimic",n:"Cofre trampa",base:"#2c2233",k:"pla"},
  {id:"pr_redpanda",n:"Panda rojo dormido",base:"#7f9d6a",k:"pla"},
  // piezas largas: barra espaciadora, shifts, Enter…
  {id:"katana",n:"Katana",base:"#2a2530",k:"resin",wide:1},
  {id:"sakuratree",n:"Rama de sakura",base:"#cfe6e8",k:"resin",wide:1},
  {id:"wave",n:"Ola japonesa",base:"#d9e4ea",k:"resin",wide:1},
  {id:"moonmount",n:"Luna y montañas",base:"#2a2350",k:"resin",wide:1},
  {id:"neon",n:"Ciudad neón",base:"#120e22",k:"resin",wide:1},
  {id:"angelwings",n:"Alas de ángel",base:"#9db8e6",k:"resin",wide:1},
  {id:"dragonwings",n:"Alas de dragón",base:"#2c5a44",k:"resin",wide:1},
  {id:"bamboo",n:"Bambú",base:"#cfe0b8",k:"resin",wide:1},
  {id:"koi",n:"Koi",base:"#1f5f7a",k:"resin",wide:1},
];
const PK="#e9a3b2";
const PRINT_ARTS=[
  {id:"p_boba",n:"Vaso de boba (impreso)",base:"#61c6d2",k:"flat",print:1,L:[
    ["M25 29H75L68 83H32L25 29M22 30H78M31 46H70M48 62L59 13","#21364c"],
    [[[43,73,3],[53,67,3],[61,75,3],[49,79,2.5]].map(([x,y,r])=>AP.c(x,y,r)).join(""),"#21364c"]]},
  {id:"p_tako",n:"Tentáculo (impreso)",base:"#e9aa4a",k:"flat",print:1,wide:1,vb:[200,100],L:[
    ["M10 61C34 87 61 48 94 48C124 48 149 76 189 38C173 77 143 84 108 68C66 49 30 88 10 61Z","#31263d"],
    [[[55,64,3],[69,58,4],[84,55,4],[101,57,4],[118,64,4],[134,69,4],[150,67,3],[165,60,3]].map(([x,y,r])=>AP.c(x,y,r)).join(""),"#e9aa4a"]]},
  {id:"p_fuji",n:"Monte Fuji (impreso)",base:"#3a3b41",k:"flat",print:1,wide:1,vb:[200,100],L:[
    ["M14 80L74 30Q100 14 126 30L186 80",PK],
    ["M64 39L76 47L86 39L94 48L104 39L114 48L124 39L136 47",PK],
    ["M8 84H192",PK],["M150 22a9 9 0 1 0 0.1 0Z",PK]]},
  {id:"p_branch",n:"Rama de sakura (impresa)",base:"#3a3b41",k:"flat",print:1,wide:1,vb:[200,100],L:[
    ["M8 74C50 66 92 48 132 42C156 38 176 30 194 22",PK],["M92 50C102 36 112 28 124 22",PK],
    [[[46,60,9],[86,42,10],[122,24,8],[150,40,9],[184,22,7]].map(([x,y,r])=>flower(x,y,r)).join(""),PK],
    [[[46,60,9],[86,42,10],[122,24,8],[150,40,9],[184,22,7]].map(([x,y,r])=>AP.c(x,y,r*.3)).join(""),"#3a3b41"]]},
  {id:"p_sakura",n:"Flor de sakura (impresa)",base:"#3a3b41",k:"flat",print:1,L:[[flower(50,50,26),PK],[AP.c(50,50,7),"#3a3b41"]]},
  {id:"p_torii",n:"Torii (impreso)",base:"#3a3b41",k:"flat",print:1,L:[["M14 26Q50 18 86 26L84 34Q50 27 16 34Z",PK],["M22 40H78V46H22Z",PK],["M30 30H38V84H30ZM62 30H70V84H62Z",PK]]}
];
const ART_SHOTS=ARTISANS.slice();
const loveStoryPrints=(name,artwork)=>Object.entries(artwork).map(([id,[base,vb,L]])=>
  ({id:name+id,n:"Love Story · "+id,base,k:"pack",print:1,portrait:id==="isoenter"||id==="kpenter",vb,L}));
// Retained IDs keep saved builds compatible; use sourced paths for these motifs.
for(const a of PRINT_ARTS){
  const traced=NOVELTY_ART[a.id];
  if(traced){a.vb=traced[1];a.L=traced[2];}
}
const PRINT_IDS=new Set(PRINT_ARTS.map(a=>a.id));
ARTISANS.push(...PRINT_ARTS,...loveStoryPrints("love_",LOVE_STORY_LEGENDS),
  ...loveStoryPrints("love_r1_",LOVE_STORY_R1_LEGENDS),
  ...Object.entries(NOVELTY_ART).filter(([id])=>!PRINT_IDS.has(id)).map(([id,[base,vb,L,portrait]])=>({id,n:id,base,k:"pack",print:1,vb,L,portrait})));
for(const a of ARTISANS)if(/^(nv_)?love_/.test(a.id))reinkLove(a);
const ART_BY_ID=new Map(ARTISANS.map(a=>[a.id,a]));

// Hoja de fotos: casillas de 160 px de ocho en ocho; las largas llevan dos fotos (barra y tecla de 2,25u).
const ART_SHEET=(()=>{
  const at=new Map(),small=ART_SHOTS.filter(a=>!a.wide),rows=Math.ceil(small.length/8);
  small.forEach((a,i)=>at.set(a.id,[[i%8*160,Math.floor(i/8)*160,160,160]]));
  ART_SHOTS.filter(a=>a.wide).forEach((a,i)=>at.set(a.id,[[0,rows*160+i*128,800,128],[800,rows*160+i*128,288,128]]));
  return{at,w:1280,h:rows*160+ART_SHOTS.filter(a=>a.wide).length*128}
})();
const ART_VIEW={resin:72,paint:50,pla:50}; // altura de la cámara de cada foto, en grados
const artSheet={img:null,wait:null,cuts:new Map()};
// Carga la hoja una sola vez, cuando hace falta. Al llegar se vuelve a dibujar lo que la esperaba.
function loadArtSheet(){
  return artSheet.wait??=new Promise(done=>{
    const img=new Image();
    img.onload=()=>{artSheet.img=img;done(true);if($("#arts").childElementCount)renderArts();if(st.mode==="2d")render()};
    img.onerror=()=>{artSheet.wait=null;done(false)};
    img.src=$("#wzBody").dataset.arts
  })
}
// Foto recortada como data URL (sirve igual en pantalla y en el PNG exportado); null mientras se carga.
function artPhoto(id,long=true){
  const spots=ART_SHEET.at.get(id);if(!spots)return null;
  const spot=spots[long?0:spots.length-1],key=id+(long?"":"|s");
  if(artSheet.cuts.has(key))return artSheet.cuts.get(key);
  if(!artSheet.img){loadArtSheet();return null}
  const [x,y,w,h]=spot,cv=document.createElement("canvas");cv.width=w;cv.height=h;
  cv.getContext("2d").drawImage(artSheet.img,x,y,w,h,0,0,w,h);
  const cut={url:cv.toDataURL("image/webp",.92),w,h};artSheet.cuts.set(key,cut);return cut
}
function artThumb(a){
  if(a.img)return `<img src="${a.img}" alt="">`;
  if(!a.print){
    const cut=artPhoto(a.id);
    return `<span class="shot ${a.k}" style="--b:${a.base}">${cut?`<img src="${cut.url}" alt="">`:""}</span>`
  }
  const [vw,vh]=a.vb||[100,100];
  return `<svg viewBox="${a.vb?`-10 -10 ${vw+20} ${vh+20}`:"0 0 100 100"}" preserveAspectRatio="xMidYMid meet" aria-hidden="true" style="background:${a.base}">`+
    a.L.map(([d,c,o])=>/Z/i.test(d)?`<path d="${d}" fill="${c}" fill-rule="evenodd"${o?` opacity="${o}"`:""}/>`:`<path d="${d}" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`).join("")+"</svg>"
}

// Artisan esculpido en la vista 2D. La foto lleva el centro de la tecla en su sitio: 1u = U píxeles.
function drawSculpt2D(p,a,k,x,y,U){
  const w=k.iso?1.25:k.w,h=k.iso?2:k.h,cx=x+(k.iso?.875:w/2)*U,cy=y+h/2*U;
  const tall=a.wide&&h>w,len=tall?h:w,cut=artPhoto(a.id,len>=4);if(!cut)return;
  const span=cut.w/cut.h,size=(a.wide?Math.min(1.15,len/span):1)*U,resin=a.k==="resin";
  const lift=resin?0:.3*Math.cos(ART_VIEW[a.k]*Math.PI/180)*U;
  if(!resin)el("ellipse",{cx:cx+U*.03,cy:cy+U*.05,rx:U*.36,ry:U*.27,fill:"url(#artShade)"},p);
  const im=el("image",{x:cx-span*size/2,y:cy-size/2-lift,width:span*size,height:size,preserveAspectRatio:"none"},p);
  if(tall)im.setAttribute("transform",`rotate(-90 ${cx} ${cy})`);
  im.setAttribute("href",cut.url)
}

// Factory prints use the same path renderer as the packs, but do not appear
// as loose artisan options. The spacebar's offset is part of the design.
function maggerGraphic(id,base,width,L){
  ART_BY_ID.set(id,{id,n:"Magger60 HE",k:"pack",print:1,base,vb:[width,100],L})
}
for(const [id,width,L] of ART_LUMINKEY)ART_BY_ID.set(id,{id,n:"Luminkey",k:"pack",print:1,base:"#1d1c1e",vb:[width,100],L});
maggerGraphic("mag_escape","#1d1c1e",100,[
  ["M15 12H85V88H15ZM25 26L50 49L75 26V43L50 67L25 43ZM25 53L40 68L25 78ZM75 53L60 68L75 78Z","#fcfbf7"]
]);
maggerGraphic("mag_bar","#1e1d20",830,Array.from({length:7},(_,i)=>
  ["M"+(625+25*i)+" 68l24 -40h15l-24 40Z","#fafaf8"]));
maggerGraphic("mag_enter","#211f22",280,[
  ["M1 1H279V99H1ZM6 7H273V93H6Z","#b6422c"],
  ["M24 72L41 27H55L61 49L82 27H94L77 72H62L73 46L55 65L49 46L38 72ZM90 72L108 27H121L103 72Z","#fffaf8"],
  ["M138 36V55M150 36V55M138 45H150M171 36H159V55H171M159 45H168M181 36V55H191M201 36V55H211M140 66H246","#fafaf8"]
]);
maggerGraphic("mag_enter_amber","#211f22",280,ART_BY_ID.get("mag_enter").L.map(([d,c])=>[d,c==="#b6422c"?"#cf7829":c]));
maggerGraphic("mag_enter_clear","#1f1e21",280,[["M14 2H266Q276 2 276 12V88Q276 98 266 98H14Q4 98 4 88V12Q4 2 14 2Z","#1f1e21"],
  ["M16 20H28V54L42 20H54L28 80H16ZM36 80L62 20H74L48 80ZM58 80L84 20H96L70 80ZM80 80L106 20H130V80H118V34H114L92 80Z","#fffaf8"],
  // ON LINE
  ["M152 40A11 11 0 1 0 152 62A11 11 0 1 0 152 40ZM152 45A6 6 0 1 1 152 57A6 6 0 1 1 152 45ZM167 40H172L182 53V40H187V62H182L172 49V62H167Z","#fafaf8"],
  ["M198 40H203V57H213V62H198ZM217 40H222V62H217ZM227 40H232L241 53V40H246V62H241L232 49V62H227ZM251 40H267V45H256V48.500H265V53.300H256V57H267V62H251Z","#fafaf8"]
]);
maggerGraphic("mag_enter_black","#211f22",280,ART_BY_ID.get("mag_enter").L.slice(1));
