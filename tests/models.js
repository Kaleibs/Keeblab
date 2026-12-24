()=>{
 const logi=presetState(PRESETS.findIndex(p=>p[2].ks==="logi"),0,DEFAULT);
 logi.legendPos="front";
 withSt(logi,()=>{
   for(const id of ["enter","bksp","lwin","space"]){
     const key=buildLayout(st.size,false).keys.find(k=>k.id===id);
     const svg=document.createElementNS("http://www.w3.org/2000/svg","g");
     drawFront(svg,key,0,0,54,4,42,38,"#fff");
     const mesh=frontLegend(key,cachedCap(key,3),"#fff",false);
     if(!svg.querySelector("path")||svg.textContent||!mesh)throw Error("front icon "+id);
     const cv=mesh.material.map.image;
     if(!cv.getContext("2d").getImageData(0,0,cv.width,cv.height).data.some(x=>x))throw Error("blank "+id);
     dispose3D(mesh)
   }
 });
 const states=[...PRESETS.map((_,i)=>presetState(i,0)),...KITS.map((_,i)=>kitState(i))];
 const counts={entries:states.length,models:BASE_PROFILES.size,approx:0,switches:0};
 for(const s of states){
   const m=modelBase(s);
   if(!m||m.name!==s.name||s.customBase)throw new Error(s.name);
   if(m.approx)counts.approx++;
   s.name="Rename";
   const copy=decodeState(encodeState(s));
   if(modelBase(copy)?.name!==m.name)throw new Error("restore "+m.name);
   const other=cloneSt(copy);other.size=other.size==="100"?"60":"100";
   if(modelBase(other))throw new Error("size "+m.name);
   withSt(s,()=>{
     const g=new THREE.Group(),{W,H}=buildLayout(st.size,st.std==="iso");
     const cmat=caseMaterial();
     buildRear(g,{cw:W+1,cd:H+1.12,pad:.5,hF:.8,backH:1.04,bvs:.07,cmat,fmats:[cmat.clone()]});
     const base=g.getObjectByName("underside");
     if(!base||base.userData.profile!==m.name||base.children.length<2)throw new Error("missing "+m.name);
     const bounds=new THREE.Box3().setFromObject(base);
     if(![...bounds.min.toArray(),...bounds.max.toArray()].every(Number.isFinite))throw new Error("bounds "+m.name);
     dispose3D(g)
   })
 }
 counts.variants=0;
 const visited=new Set();
 for(const [i,[brand,model,cfg]] of PRESETS.entries())for(let j=0;j<(cfg.vars?.length||1);j++){
   const name=brand+" "+model,state=presetState(i,j,DEFAULT),info=keyBlocks(state);
   counts.variants++;
   const restored=decodeState(encodeState(state));
   for(const prop of ["profile","legendPos","capMat","caseColor","legStyle"])
     if(restored[prop]!==state[prop])throw Error(name+" "+prop);
   if(STOCK_SHELLS[name]){
     const g=caseGeom(state),spec=SPECS[name];
     if(g.hole.x<=0||g.hole.y<=0||g.hole.y+g.hole.h>=g.d||g.hole.x+g.hole.w>=g.w)throw Error(name+" plate bounds");
     if(Math.abs(g.w-spec.w)>.01||Math.abs(g.d-spec.d)>.01)throw Error(name+" envelope "+g.w+" "+g.d);
   }
   for(const iso of [false,true])withSt({...state,std:iso?"iso":"ansi"},()=>{
     const keys=buildLayout(st.size,iso).keys.filter(k=>!k.dev);
     if(!iso&&FACTORY_BLOCKS.has(name)&&keys.length!==info.keys)throw Error(name+" key count "+keys.length);
     if(!iso&&name==="Yunzii AL66"&&keys.length!==66)throw Error("AL66");
     if(!iso&&(FACTORY_BLOCKS.has(name)||STOCK_SHELLS[name])){
       const all=buildLayout(st.size,iso).keys.filter(k=>!k.on&&!k.margin&&k.id!=="blank"); // las piezas montadas sobre otra comparten sitio
       if(new Set(keys.map(k=>k.id)).size!==keys.length)throw Error(name+" duplicate key");
       for(const a of all)for(const b of all)if(a!==b&&a.x+a.w>b.x&&b.x+b.w>a.x&&a.y+a.h>b.y&&b.y+b.h>a.y)
         throw Error(name+" overlap "+a.id+" "+b.id)
     }
     const all=buildLayout(st.size,iso).keys,ys=capRows(all);
     const {W,H}=buildLayout(st.size,iso);
     for(const k of all)if(k.x<0||k.y<0||k.x+k.w>W+.001||k.y+k.h>H+.001)throw Error(name+" bounds "+k.id);
     for(const [index,id] of ["1","q","a","z","space"].entries()){
       const key=keys.find(k=>k.id===id);
       if(id==="1"&&st.size==="40"&&!key)continue; // un 40% no tiene fila de números
       if(!key||sculptedRow(key.y,ys,info?.layout)!==index+1)throw Error(name+" profile row "+id)
     }
     for(const k of keys){
       const row=sculptedRow(k.y,ys,info?.layout);
       if(row<0||row>5)throw Error(name+" row "+row);
       const {geo}=cachedCap(k,row);
       const colors=capColors(k);
       if(!colors.cap||!colors.leg)throw Error(name+" colours "+k.id);
       keyLegend(k);
       if(visited.has(geo.uuid))continue;
       visited.add(geo.uuid);
       if(!geo.attributes.position.array.every(Number.isFinite))throw Error(name+" key "+k.id)
     }
   })
 }
 // The Spanish stock caps must survive English UI and project export.
 for(const [name,count,w,d] of [["Serike V2 TKL",85,355,126],["Serike V2 Ivory",105,444,138]]){
   const i=PRESETS.findIndex(p=>p[1]===name),tkl=name.endsWith("TKL");
   for(const variant of tkl?[0,1]:[0]){
     const state=presetState(i,variant,{...DEFAULT,std:"ansi",lang:"en"});
     const restored=decodeState(encodeState(state)),{keys}=buildLayout(state.size,true,state),g=caseGeom(state);
     if(restored.std!=="iso"||restored.lang!=="es"||withSt(restored,()=>keyLegend({id:"semicolon"}).b)!=="Ñ")throw Error(name+" factory locale");
     if(keyCount(keys)!==count||!keys.find(k=>k.id==="enter"&&k.iso)||!keys.some(k=>k.id==="fn")||
         keys.some(k=>k.id==="rwin")||keys.some(k=>k.id==="knob"&&k.dev)!==tkl||
         ["prtsc","scrlk","pause","kp0"].some(id=>keys.some(k=>k.id===id)===tkl))throw Error(name+" factory key geometry");
     if(Math.abs(g.w-w)>.01||Math.abs(g.d-d)>.01)throw Error(name+" factory envelope");
     if(tkl&&variant===1&&state.caseColor===presetState(i,0).caseColor)throw Error(name+" Ivory variant");
   }
 }
 const x85=presetState(PRESETS.findIndex(p=>p[0]==="Attack Shark"&&p[1]==="X85"),0,{...DEFAULT,std:"iso",lang:"es"});
 const x85Keys=buildLayout(x85.size,false,x85).keys;
 if(x85.std!=="ansi"||x85.lang!=="en"||keyCount(x85Keys)!==81||!x85Keys.some(k=>k.id==="knob"&&k.dev))
   throw Error("X85 ANSI factory variant");
 const roundBoard=presetState(PRESETS.findIndex(p=>p[1]==="QL75"),0,DEFAULT);
 const sample={id:"a",x:0,y:0,w:1,h:1};
 withSt(roundBoard,()=>{
   const round=cachedCap(sample,3);
   if(!round.round||!round.front||round.topW<.8)throw Error("QL75 round cap");
   withSt({...roundBoard,caseModel:""},()=>{
     if(cachedCap(sample,3).round)throw Error("QL75 cache leak")
   });
   if(cachedCap(sample,3)!==round)throw Error("round cache miss")
 });
 const carbon=presetState(PRESETS.findIndex(p=>p[1]==="5075 V5 TMR"),0,DEFAULT);
 if(carbon.capMat!=="ABS"||carbon.legendPos!=="front"||buildOf(carbon).plate!=="alu")throw Error("TMR stock");
 counts.artisans=0;
 const spots=new Set();
 for(const art of ARTISANS.filter(a=>!a.print)){
   if(!sculptGeometry(art.id,1,1).length)throw Error("no figure "+art.id);
   if(!["resin","paint","pla"].includes(art.k))throw Error("kind "+art.id);
   for(const [x,y,w,h] of ART_SHEET.at.get(art.id)){
     if(x<0||y<0||x+w>ART_SHEET.w||y+h>ART_SHEET.h||spots.has(x+","+y))throw Error("photo "+art.id);
     spots.add(x+","+y)
   }
   const key={id:art.wide?"space":"d",w:art.wide?2.25:1,h:1},group=artisanKey(key,art,art.base,cachedCap(key,3),"#ff0000");
   const figure=group.getObjectByName("artisan-figure");
   if(!figure?.children.length||!!group.isMesh!==true)throw Error("empty "+art.id);
   if((group.name==="artisan-resin")!==(art.k==="resin"))throw Error("shell "+art.id);
   group.traverse(o=>{
     if(!o.geometry)return;
     for(const attr of ["position","normal"])if(!o.geometry.attributes[attr].array.every(Number.isFinite))
       throw Error("artisan "+art.id+" "+attr)
   });
   // La figura cabe en su tecla: no choca con las vecinas ni queda flotando.
   group.updateMatrixWorld(true);
   const box=new THREE.Box3().setFromObject(figure);
   if(box.max.x>key.w/2+.06||box.min.x<-key.w/2-.06||box.max.z>.56||box.min.z<-.56||box.max.y>1.5)throw Error("size "+art.id+" "+JSON.stringify(box));
   dispose3D(group);counts.artisans++
 }
 withSt(presetState(PRESETS.findIndex(p=>p[1]==="RS7 V3"),0,DEFAULT),()=>{
   if(capShell({id:"a"})!=="PUD"||capShell({id:"lshift"})!=="JEL")throw Error("mixed modifiers")
 });
 for(const [name,n] of [["AL71 (68%)",71],["AL68",66],["Evo75",80],["EG75",80],
     ["B75 Pro Max",81],["AK820 Pro",81],["80HE",84],["Mercury K1",79],["GMMK 2 65%",67]]){
   const state=presetState(PRESETS.findIndex(p=>p[1]===name),0,DEFAULT);
   const layout=withSt(state,()=>buildLayout(state.size,false));
   if(keyCount(layout.keys)!==n)throw Error(name+" factory count");
 }
 const save={swIdx:K3.swIdx,swInst:K3.swInst,stabG:K3.stabG};
 try{
   for(const sw of BASE_SW){
     const deck=new THREE.Group();
     K3.swInst=[];K3.stabG=[];
     withSt({...st,sw,plat:platOfSw(sw)},()=>{
       mountMechanisms({keys:[{id:"f",x:0,y:0,w:1,h:1}],sw:true,deck,cw:3,cd:3,pad:1,padT:1,zF:1.5,a:0,well:.35,trans:false,fl:false});
       const moving=K3.swInst.filter(m=>m.userData.mv===1);
       if(moving.length<2||K3.swInst.some(m=>!m.instanceMatrix.array.every(Number.isFinite)))throw new Error(sw.name);
       if(sw.type==="HE"&&K3.swInst.some(m=>m.geometry===K3.geoC.get("leaf")))throw new Error("leaf "+sw.name);
       counts.switches++;dispose3D(deck);
     })
   }
 }finally{Object.assign(K3,save)}
 return counts
}
