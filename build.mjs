// KeebLab · build: genera las dos versiones de la web a partir de src/ y vendor/
//   index.html  -> un solo archivo autocontenido (para abrirlo con doble clic en el PC)
//   dist/       -> versión para el servidor en varios archivos: index.html ligero + assets/ con nombre por contenido
//                  (app, estilos y three.js aparte; three.js solo se descarga al abrir el 3D o con la página libre)
//   node build.mjs            -> minificado (lo que se sube al servidor)
//   node build.mjs --dev      -> sin minificar (para depurar)
import {readFileSync,writeFileSync,mkdirSync,rmSync} from "node:fs";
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
const gz=b=>gzipSync(b,{level:constants.Z_BEST_COMPRESSION});
const kb=n=>(n/1024).toFixed(0)+" KB";

// piezas (una sola vez: se usan en las dos versiones)
const css=await min(rd("./src/styles.css"),"css");
const app=await min(rd("./src/app.js"),"js");
const three=[rd("./vendor/three.min.js"),          // ya viene minificado: no se toca
  await min(rd("./vendor/OrbitControls.js"),"js"),
  await min(rd("./vendor/RoomEnvironment.js"),"js"),
  await min(rd("./vendor/SVGLoader.js"),"js")].join("\n;");
const tpl=rd("./src/index.html");
const tidy=h=>!dev&&esbuild?h.replace(/>\s*\n\s*</g,">\n<"):h;
const VENDOR=/<script type="text\/plain" id="vendor3d">[\s\S]*?<\/script>/;
for(const m of ["/*@CSS*/","/*@APP*/"])if(!tpl.includes(m))throw new Error("Falta la marca "+m);
if(!VENDOR.test(tpl))throw new Error("Falta el bloque vendor3d");

// 1) un solo archivo
const single=tidy(tpl.replace("/*@CSS*/",()=>css)
  .replace(VENDOR,()=>`<script type="text/plain" id="vendor3d">${noClose(three)}</script>`)
  .replace("/*@APP*/",()=>noClose(app)));
writeFileSync(out("./index.html"),single);
console.log(`index.html: ${kb(Buffer.byteLength(single))} (${kb(gz(single).length)} con gzip)${dev?" · dev":""}`);

// 2) varios archivos: nombre con hash del contenido -> el navegador los guarda un año y solo baja lo que cambia
rmSync(out("./dist/"),{recursive:true,force:true});mkdirSync(out("./dist/assets/"),{recursive:true});
const files=[];
const put=(rel,data)=>{writeFileSync(out("./dist/"+rel),data);const z=gz(data);writeFileSync(out("./dist/"+rel+".gz"),z);files.push([rel,Buffer.byteLength(data),z.length])};
const asset=(name,ext,data)=>{const h=createHash("sha256").update(data).digest("hex").slice(0,10);const rel=`assets/${name}.${h}.${ext}`;put(rel,data);return rel};
const aCss=asset("styles","css",css),aApp=asset("app","js",app),aThree=asset("three","js",three);
const multi=tidy(tpl.replace("<style>/*@CSS*/</style>",()=>`<link rel="stylesheet" href="${aCss}">`)
  .replace(VENDOR,()=>`<script type="text/plain" id="vendor3d" data-src="${aThree}"></script>`)
  .replace("<script>/*@APP*/</script>",()=>`<script src="${aApp}"></script>`));
if(multi.includes("/*@"))throw new Error("dist/index.html: quedó una marca sin sustituir");
put("index.html",multi);
const first=files.filter(f=>!f[0].includes("three.")).reduce((a,f)=>a+f[2],0);
console.log("dist/: "+files.map(([r,n,z])=>`${r} ${kb(n)} (${kb(z)} gzip)`).join(" · ")+` · primera carga sin 3D ≈ ${kb(first)} gzip`);
