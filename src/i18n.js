/* ============ idioma de la interfaz (ES / EN) ============
   La web se escribe en español y la traducción inglesa se aplica sobre el DOM: un MutationObserver traduce cada texto
   y atributo visible (title, placeholder, aria-label, alt) con el diccionario de src/i18n-en.json. En la versión de un
   solo archivo va incrustado; en dist/ es un archivo aparte que el <head> solo descarga si se elige inglés.
   Las entradas con {} son plantillas: {} = cualquier texto (que a su vez se traduce). En la traducción, {1}, {2}…
   permiten cambiar el orden o descartar huecos.
   Lo que no pasa por el DOM (confirm, prompt, el PNG exportado…) llama a T() directamente.
   Las leyendas de las teclas (#kb, #tsKb) no se tocan: su idioma es un ajuste aparte del build. */
const I18N=(()=>{
  const KEY="keeblab-lang",SKIP=new Set(["SCRIPT","STYLE","TEXTAREA","CODE","NOSCRIPT"]),NOTXT="#kb,#tsKb,[data-noi18n]";
  const ATTRS=["title","placeholder","aria-label","alt","label"];
  let lang=document.documentElement.dataset.lang==="en"?"en":"es",dict=null,pats=null,words=null,pre=null,ready=false;
  const ES=/\b(de|del|con|sin|las|los|el|y|para|por|que|una|muy|todo|tus|se|al|es|su|sus|según|más)\b/i;   // restos de español: una traducción a trozos que los deja no vale
  const orig=new WeakMap();   // nodo de texto -> [original, traducido]
  const aorig=new WeakMap();  // elemento -> {atributo: [original, traducido]}
  const norm=s=>s.replace(/\s+/g," ").trim();
  function compile(d){
    dict=new Map();pats=[];
    words=new Map();pre=new Map();
    for(const [es,en] of Object.entries(d)){
      if(!es.includes("{}")){const k=norm(es);dict.set(k,en);if(k.length>=40){const h=k.slice(0,32);pre.set(h,(pre.get(h)||[]).concat(k))}continue}
      const parts=es.split("{}"),lit=parts.reduce((a,b)=>b.trim().length>a.length?b.trim():a,"");
      if(parts.length>5||!/[a-záéíóúñ]{2}/i.test(parts.join("")))continue;   // plantillas sin texto propio o con demasiados huecos: demasiado genéricas
      pats.push({re:new RegExp("^"+parts.map(p=>p.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")).join("([\\s\\S]*?)")+"$"),lit,en})}
    pats.sort((a,b)=>b.lit.length-a.lit.length);
    for(const [k,v] of [...dict]){
      if(k.startsWith("· ")&&v.startsWith("· ")&&!dict.has(k.slice(2)))dict.set(k.slice(2),v.slice(2));   // "· x" también suelto
      if(/^[A-ZÁÉÍÓÚÑ][^A-Z0-9]{2,28}$/.test(k)&&!/[A-Z]/.test(v.slice(1))){const lk=k[0].toLowerCase()+k.slice(1);   // "Telaraña" también "telaraña"
        if(!dict.has(lk))dict.set(lk,v[0].toLowerCase()+v.slice(1))}
      if(/^[A-Za-zÁÉÍÓÚÑáéíóúñ][a-záéíóúñ]{3,}$/.test(k))words.set(k,v)}}   // palabras sueltas (colores…) para nombres compuestos   // las más específicas primero
  function fill(en,caps,depth){
    if(/\{\d\}/.test(en))return en.replace(/\{(\d)\}/g,(_,i)=>tr(caps[i-1]||"",depth+1));
    let i=0;return en.replace(/\{\}/g,()=>tr(caps[i++]||"",depth+1))}
  function tr(s,depth=0){ // traduce un texto ya sin espacios sobrantes; si no lo conoce lo deja igual
    if(!s||depth>4||!/[A-Za-zÀ-ÿ]/.test(s))return s;
    const hit=dict.get(s);if(hit!==undefined)return hit;
    for(const p of pats){if(p.lit&&!s.includes(p.lit))continue;const m=p.re.exec(s);if(m)return fill(p.en,m.slice(1),depth)}
    if(s.length>=40){const c=pre.get(s.slice(0,32));const k=c&&c.find(k=>k.startsWith(s));if(k)return dict.get(k)}   // textos guardados recortados (p. ej. notas en el enlace del build)
    const ok=t=>!ES.test(t);
    const sen=s.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡⚠✓])/);   // varias frases seguidas
    if(sen.length>1){const out=sen.map(b=>tr(b,depth+1)).join(" ");if(out!==sen.join(" ")&&ok(out))return out}
    for(const sep of [" · "," — "," + ",": ","; ",", "," / "]){ // frases compuestas: se traduce cada trozo
      if(!s.includes(sep))continue;const bits=s.split(sep),out=bits.map(b=>tr(b.trim(),depth+1));
      const o=out.join(sep);if(out.some((b,i)=>b!==bits[i].trim())&&(sep===" · "||sep===" — "||sep===" + "||ok(o)))return o}   // listas: cada trozo va por su cuenta
    const m=/^([\s\S]*?)(\s*[.:…!?)·]+)$/.exec(s);if(m&&m[1]){const t=dict.get(m[1]);if(t!==undefined)return t+m[2]}
    const p=/^([(¿¡"«·+\-–—•✓⚠↵←→⇄ ]+)([\s\S]+)$/.exec(s);if(p){const t=tr(p[2],depth+1);if(t!==p[2])return p[1]+t}
    const q=/^([\s\S]*?[A-Za-zÀ-ÿ)])(\s+[~≈]?\s*[\d.,]+\s*(?:€|\$|£|gf|mm|mAh|kg|g|Hz)?)$/.exec(s);   // "Kit (…) 143 €"
    if(q){const t=tr(q[1],depth+1);if(t!==q[1])return t+q[2]}
    if(s.length<60&&/^[^.;:]+$/.test(s)){let hit=false;const o=s.replace(/[A-Za-zÁÉÍÓÚÑáéíóúñ][a-záéíóúñ]{3,}/g,w=>{const t=words.get(w);if(t){hit=true;return t}return w});if(hit&&ok(o))return o}   // "Mars Gaming MK80 Blanco"
    return s}
  function T(s){ // para textos que no pasan por el DOM
    if(lang!=="en"||!ready||typeof s!=="string")return s;
    const lead=s.match(/^\s*/)[0],trail=s.match(/\s*$/)[0],core=norm(s);
    const t=tr(core);return t===core?s:lead+t+trail}
  const skipText=n=>{const p=n.parentElement;return !p||SKIP.has(p.tagName)||p.isContentEditable||!!p.closest(NOTXT)};
  function doText(n){
    if(skipText(n))return;const v=n.nodeValue,rec=orig.get(n);
    if(rec&&v===rec[1])return;   // sigue siendo nuestra traducción
    const t=T(v);orig.set(n,[v,t]);if(t!==v)n.nodeValue=t}
  function doAttrs(el){if(el.closest("[data-noi18n]"))return;
    for(const a of ATTRS){if(!el.hasAttribute(a))continue;
      let m=aorig.get(el);const v=el.getAttribute(a),rec=m&&m[a];
      if(rec&&v===rec[1])continue;
      const t=T(v);if(!m)aorig.set(el,m={});m[a]=[v,t];if(t!==v)el.setAttribute(a,t)}}
  function walk(root){
    if(root.nodeType===3){doText(root);return}
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
    if(root.nodeType===1){if(SKIP.has(root.tagName))return;doAttrs(root)}
    const w=document.createTreeWalker(root,5,{acceptNode:n=>n.nodeType===1&&SKIP.has(n.tagName)?2:1});
    let n=w.nextNode();while(n){if(n.nodeType===3)doText(n);else doAttrs(n);n=w.nextNode()}}
  let busy=false;
  const mo=new MutationObserver(list=>{if(busy)return;busy=true;try{
    for(const r of list){
      if(r.type==="characterData")doText(r.target);
      else if(r.type==="attributes")doAttrs(r.target);
      else r.addedNodes.forEach(walk)}}finally{busy=false;mo.takeRecords()}});
  function load(){ // diccionario: incrustado como JSON (archivo único) o en un script aparte que el <head> solo pide en inglés (dist/)
    if(window.I18N_EN)return compile(window.I18N_EN);
    const el=document.getElementById("i18nEn");if(!el||!el.textContent.trim())throw new Error("sin diccionario");
    compile(JSON.parse(el.textContent))}
  if(lang==="en"){try{load();ready=true}catch(e){lang="es"}}
  const loc=lang==="en"?"en-GB":"es-ES",root=document.documentElement;
  // al cambiar de idioma se recarga la página (el build va en el #hash): así números, fechas, 3D y textos quedan todos coherentes
  function set(l){l=l==="en"?"en":"es";if(l===lang)return;try{localStorage.setItem(KEY,l)}catch(e){}
    const u=new URL(location.href);u.searchParams.set("lang",l);
    // El último cambio puede seguir pendiente del temporizador de render().
    u.hash="b="+encodeState(st);
    if(u.href===location.href)location.reload();else location.replace(u.href)}   // misma dirección (solo cambia el #): hay que recargar a mano
  document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-setlang]");if(b){e.preventDefault();set(b.dataset.setlang)}});
  function start(){
    if(lang==="en"){busy=true;try{walk(root)}finally{busy=false}
      mo.observe(root,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS})}
    root.lang=lang;root.classList.remove("i18n-wait");
    document.querySelectorAll("[data-setlang]").forEach(b=>b.setAttribute("aria-pressed",String(b.dataset.setlang===lang)))}
  start();
  return {T,set,get lang(){return lang},loc,dec:lang==="en"?".":",",num:(n,d)=>Number(n).toLocaleString(loc,d||{})}})();

