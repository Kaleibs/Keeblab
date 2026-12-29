// KeebLab · build: genera las dos versiones de la web a partir de src/ y vendor/
//   index.html  -> un solo archivo autocontenido (para abrirlo con doble clic en el PC), con la traducción inglesa incrustada
//   dist/       -> versión para el servidor en varios archivos: index.html ligero + assets/ con nombre por contenido
//                  (app, estilos y three.js aparte; three.js solo se descarga al abrir el 3D;
//                   la traducción inglesa, assets/en.*.js, solo se descarga si la web está en inglés)
//   node build.mjs            -> minificado (lo que se sube al servidor)
//   node build.mjs --dev      -> sin minificar (para depurar)
import {readFileSync,writeFileSync,mkdirSync,rmSync,existsSync} from "node:fs";
import {gzipSync,constants} from "node:zlib";
import {createHash} from "node:crypto";
const dev=process.argv.includes("--dev");
const rd=p=>readFileSync(new URL(p,import.meta.url),"utf8");
const out=p=>new URL(p,import.meta.url);
let esbuild=null;
if(!dev){try{esbuild=await import("esbuild")}catch{console.warn("esbuild no está instalado (npm install): se genera sin minificar")}}
const min=async(code,loader)=>{
  if(!esbuild||!loader)return code;
  const r=await esbuild.transform(code,{loader,minify:true,target:loader==="css"?["chrome100","safari15","firefox100"]:"es2020",legalComments:"inline",charset:"utf8"});
  return r.code.trim()};
const noClose=s=>s.replace(/<\/script/gi,"<\\/script");   // nunca cerrar la etiqueta por accidente al incrustar
// Fija el byte de sistema operativo de gzip al valor de CI (Unix), también al compilar en Windows.
const gz=b=>{const data=gzipSync(b,{level:constants.Z_BEST_COMPRESSION});data[9]=3;return data};
const kb=n=>(n/1024).toFixed(0)+" KB";

// piezas (una sola vez: se usan en las dos versiones)
const css=await min(rd("./src/styles.css")+rd("./src/ui/host.css"),"css");
// la capa de idioma va delante de la app (la app ya usa T() e I18N al arrancar)
const appSource=["i18n","optics","viewer","collection","shells","bases","studio","switch-guide","audio","listening","fit","listen","parts-2026","boards-2026","boards-community","prices","drivers","controls","love-story-legends","love-story-r1-legends","novelty-art","novelties","extension-kits","love-art","artisans","app"].map(f=>rd("./src/"+f+".js")).concat(["core","host"].map(f=>rd("./src/ui/"+f+".js"))).join("\n");
// propuestas de interfaz (src/ui): el puente y el selector van con la app; cada propuesta se descarga solo al abrirla
const UI_FONTS={1:[["Panel","b612-400",400],["Panel","b612-700",700]],2:[["Plato","saira","300 600","75% 125%"]],3:[["Sesion","archivo","400 700","75% 100%"]],
  4:[["Cartel","dela",400],["Papel","shippori",400]],5:[["Leyenda","capas",400]]};
const uiFont=f=>readFileSync(new URL(`./vendor/fonts/ui/${f}.woff2`,import.meta.url));
// Monitores grandes: la misma hoja con las medidas multiplicadas, en vez de zoom (que descolocaría las marcas sobre el 3D)
const scaled=(css,k)=>css.replace(/(\d*\.?\d+)px/g,(m,n)=>+n<=1?m:Math.round(n*k*10)/10+"px");
const uiSheet=raw=>{const [big,rest=""]=raw.split("/*@FIJO*/");return big+`@media (min-width:2200px) and (min-height:1100px){${scaled(big,1.32)}}@media (min-width:3400px) and (min-height:1700px){${scaled(big,2)}}`+rest};
const uiSource={};
for(const n of [1,2,3,4,5])if(existsSync(out(`./src/ui/d${n}.js`))){
  const style=await min(uiSheet(rd(`./src/ui/d${n}.css`)),"css");
  uiSource[n]=url=>min(`(()=>{const CSS=${JSON.stringify(style)},FONTS=${JSON.stringify(UI_FONTS[n].map(([fam,f,w,wd])=>`@font-face{font-family:"${fam}";src:url(${url(f)}) format("woff2");font-weight:${w};${wd?`font-stretch:${wd};`:""}font-display:swap}`).join(""))};\n${rd(`./src/ui/d${n}.js`)}\n})();`,"js")
}
const uiTags=(f)=>Object.keys(uiSource).map(f).join("\n");
const enJson=JSON.stringify(JSON.parse(rd("./src/i18n-en.json")));   // traducción inglesa, compacta
const three=[rd("./vendor/three.min.js"),          // ya viene minificado: no se toca
  await min(rd("./vendor/OrbitControls.js"),"js"),
  // el escultor va en una sola función cerrada, para poder copiarla a otros hilos
  await min("function sculptor(){\n"+rd("./src/sculptor.js")+rd("./src/artisans3d.js")+"\nreturn{steps}}\n"+
    ["chassis","mechanics","render3d","sculpt3d","geometry","controls3d"].map(f=>rd("./src/"+f+".js")).join("\n"),"js")].join("\n;");
const tpl=rd("./src/index.html").replace("/*@CREDITS*/",()=>rd("./vendor/audio/LICENSE.txt"));
// Combine the per-material recordings without changing the PCM prefix or the generic bank.
const slots={},chunks=[];
let offset=0;
for(const file of ["cherry-pbt.bin","returns.bin"]){
  const packed=readFileSync(out("./vendor/audio/"+file)),start=packed.indexOf(10)+1;
  const pcm=packed.subarray(start),index=JSON.parse(packed.subarray(0,start-1));
  for(const [name,map] of Object.entries(index)){
    if(slots[name])throw Error("Duplicate pack "+name);
    for(const entry of Object.values(map)){
      const [at,n]=entry;
      if(at<0||!n||at+n>pcm.length)throw Error("Invalid sample "+name);
      entry[0]+=offset
    }
    slots[name]=map
  }
  chunks.push(pcm);offset+=pcm.length
}
const pbt=Buffer.concat([Buffer.from(JSON.stringify(slots)+"\n"),...chunks]);
const lengthPBT=Buffer.alloc(4);
lengthPBT.writeUInt32LE(pbt.length);
const strikes=Buffer.concat([readFileSync(out("./vendor/audio/cherry.pcm")),
  readFileSync(out("./vendor/audio/switches.bin")),pbt,lengthPBT]);
const card=name=>readFileSync(out("./src/"+name+".webp"));
const withCards=url=>tpl.replace("/*@PRE*/",()=>url("sakura")).replace("/*@PARTS*/",()=>url("parts")).replace("/*@ARTS*/",()=>url("artisans"));
// tipografías incluidas (OFL): en el archivo único van en base64; en dist/ como woff2 con hash y precarga
// (subset latín + español con pyftsubset y pesos recortados con fonttools varLib.instancer: ver vendor/fonts/README.txt)
const FONTS=[["Geist","geist","400 700",1],["Bricolage Grotesque","bricolage-grotesque","500 700",1],["Geist Mono","geist-mono","400 600",0]];
const fontBin=f=>readFileSync(new URL(`./vendor/fonts/${f}.woff2`,import.meta.url));
const fontCss=url=>FONTS.map(([fam,f,w])=>`@font-face{font-family:"${fam}";src:url(${url(f)}) format("woff2");font-weight:${w};font-style:normal;font-display:swap}`).join("");
const tidy=h=>!dev&&esbuild?h.replace(/>\s*\n\s*</g,">\n<"):h;
const VENDOR=/<script type="text\/plain" id="vendor3d">[\s\S]*?<\/script>/;
for(const m of ["/*@CSS*/","/*@APP*/","/*@FONTS*/","/*@I18N*/"])if(!tpl.includes(m))throw new Error("Falta la marca "+m);
if(!VENDOR.test(tpl))throw new Error("Falta el bloque vendor3d");

// 1) un solo archivo
const app=await min(appSource.replace("/*@KANA*/",()=>"data:font/woff2;base64,"+fontBin("kana").toString("base64")),"js");
const uiInline={};for(const n in uiSource)uiInline[n]=await uiSource[n](f=>"data:font/woff2;base64,"+uiFont(f).toString("base64"));
const single=tidy(withCards(n=>"data:image/webp;base64,"+card(n).toString("base64")).replace("/*@FONTS*/",()=>fontCss(f=>"data:font/woff2;base64,"+fontBin(f).toString("base64"))).replace("/*@CSS*/",()=>css)
  .replace("/*@SOUND*/","").replace("/*@PCM*/",()=>strikes.toString("base64"))
  .replace(VENDOR,()=>`<script type="text/plain" id="vendor3d">${noClose(three)}</script>`)
  .replace("<!--@UI-->",()=>uiTags(n=>`<script type="text/plain" id="ui${n}">${noClose(uiInline[n])}</script>`))
  .replace("/*@I18N*/",()=>noClose(enJson))
  .replace("/*@APP*/",()=>noClose(app)));
writeFileSync(out("./index.html"),single);
console.log(`index.html: ${kb(Buffer.byteLength(single))} (${kb(gz(single).length)} con gzip)${dev?" · dev":""}`);

// 2) varios archivos: nombre con hash del contenido -> el navegador los guarda un año y solo baja lo que cambia
rmSync(out("./dist/"),{recursive:true,force:true});mkdirSync(out("./dist/assets/"),{recursive:true});
const files=[];
const put=(rel,data)=>{writeFileSync(out("./dist/"+rel),data);if(/\.(woff2|webp)$/.test(rel)){files.push([rel,data.length,data.length]);return} // woff2 ya va comprimido
  const z=gz(data);writeFileSync(out("./dist/"+rel+".gz"),z);files.push([rel,Buffer.byteLength(data),z.length])};
const asset=(name,ext,data)=>{const h=createHash("sha256").update(data).digest("hex").slice(0,10);const rel=`assets/${name}.${h}.${ext}`;put(rel,data);return rel};
const aFont={};for(const [,f] of FONTS)aFont[f]=asset(f,"woff2",fontBin(f));
const preload=FONTS.filter(x=>x[3]).map(([,f])=>`<link rel="preload" href="${aFont[f]}" as="font" type="font/woff2" crossorigin>`).join("\n");
const audio=asset("cherry","bin",strikes);
const webApp=await min(appSource.replace("/*@KANA*/",asset("kana","woff2",fontBin("kana"))),"js");
const aCss=asset("styles","css",css),aApp=asset("app","js",webApp),aThree=asset("three","js",three),aEn=asset("en","js","window.I18N_EN="+enJson+";");
const aUi={};for(const n in uiSource)aUi[n]=asset("ui"+n,"js",await uiSource[n](f=>{uiFont.seen??={};return "./"+(uiFont.seen[f]??=asset(f,"woff2",uiFont(f)))}));
const multi=tidy(withCards(n=>asset(n,"webp",card(n))).replace(`<style id="fontcss">/*@FONTS*/</style>`,()=>preload+`\n<link rel="preload" href="${aApp}" as="script">\n<style id="fontcss">${fontCss(f=>aFont[f])}</style>`).replace("<style>/*@CSS*/</style>",()=>`<link rel="stylesheet" href="${aCss}">`)
  .replace("/*@SOUND*/",audio).replace("/*@PCM*/","")
  .replace(VENDOR,()=>`<script type="text/plain" id="vendor3d" data-src="${aThree}"></script>`)
  .replace("<!--@UI-->",()=>uiTags(n=>`<script type="text/plain" id="ui${n}" data-src="${aUi[n]}"></script>`))
  .replace(`<script type="application/json" id="i18nEn">/*@I18N*/</script>`,()=>`<script>if(document.documentElement.dataset.lang==="en")document.write('<script src="${aEn}"><\\/script>')</script>`)
  .replace("<script>/*@APP*/</script>",()=>`<script src="${aApp}"></script>`));
if(multi.includes("/*@"))throw new Error("dist/index.html: quedó una marca sin sustituir");
put("index.html",multi);
const first=files.filter(f=>!f[0].endsWith(".webp")&&!f[0].includes("three.")&&!f[0].includes("cherry.")&&!f[0].includes("kana.")&&!f[0].includes("geist-mono")&&!/ui\d\.|b612|saira|archivo|dela|shippori|capas/.test(f[0])&&!f[0].includes("/en.")).reduce((a,f)=>a+f[2],0);
console.log("dist/: "+files.map(([r,n,z])=>`${r} ${kb(n)} (${kb(z)} gzip)`).join(" · ")+` · editor sin asistente ni 3D ≈ ${kb(first)} gzip`);
