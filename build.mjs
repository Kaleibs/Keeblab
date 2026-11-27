// KeebLab · build: junta src/ y vendor/ en un único index.html autocontenido
//   node build.mjs            -> index.html minificado (el que se sube al servidor)
//   node build.mjs --dev      -> index.html sin minificar (para depurar)
import {readFileSync,writeFileSync} from "node:fs";
import {gzipSync} from "node:zlib";
const dev=process.argv.includes("--dev");
const rd=p=>readFileSync(new URL(p,import.meta.url),"utf8");
let esbuild=null;
if(!dev){try{esbuild=await import("esbuild")}catch{console.warn("esbuild no está instalado (npm install): se genera sin minificar")}}
const min=async(code,loader)=>{
  if(!esbuild)return code;
  const r=await esbuild.transform(code,{loader,minify:true,target:loader==="css"?["chrome100","safari15","firefox100"]:"es2020",legalComments:"inline",charset:"utf8"});
  return r.code.trim()};
const parts={
  "/*@CSS*/":[rd("./src/styles.css"),"css"],
  "/*@THREE*/":[rd("./vendor/three.min.js"),null],          // ya viene minificado: no se toca
  "/*@ORBIT*/":[rd("./vendor/OrbitControls.js"),"js"],
  "/*@ROOMENV*/":[rd("./vendor/RoomEnvironment.js"),"js"],
  "/*@SVGLOADER*/":[rd("./vendor/SVGLoader.js"),"js"],
  "/*@APP*/":[rd("./src/app.js"),"js"]};
let html=rd("./src/index.html");
for(const [mark,[code,loader]] of Object.entries(parts)){
  let out=loader?await min(code,loader):code;
  out=out.replace(/<\/script/gi,"<\\/script");   // nunca cerrar la etiqueta por accidente
  if(!html.includes(mark))throw new Error("Falta la marca "+mark);
  html=html.replace(mark,()=>out);
}
if(!dev&&esbuild)html=html.replace(/>\s*\n\s*</g,">\n<");
writeFileSync(new URL("./index.html",import.meta.url),html);
const kb=n=>(n/1024).toFixed(0)+" KB";
console.log(`index.html: ${kb(Buffer.byteLength(html))} (${kb(gzipSync(html).length)} con gzip)${dev?" · dev":""}`);
