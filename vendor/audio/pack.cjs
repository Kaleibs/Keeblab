// Optional bank rebuild with locally installed Google Chrome. Run from the repository root.
const fs=require("node:fs");
const bank=require('./sources/kbdata.json'),extra=require('./sources/extra2.json');
const data={};
for(const [name,files] of Object.entries(bank)){
  data[name]={};
  for(const [id,b64] of Object.entries(files)){
    const [action,k]=id.split('/');
    const key=k.startsWith('GENERIC')?(k.slice(-1)==="C"?"0":k.slice(-1)):({ENTER:5,SPACE:6,BACKSPACE:7})[k];
    data[name][action[0]+key]=b64
  }
}
for(const [name,src] of Object.entries(extra)){
  data[name]={};let i=0;
  for(const [file,b64] of Object.entries(src.sounds)){
    const k=file.split('/').pop();
    const index=k.startsWith("space")?6:k.startsWith('ent')?5:k.startsWith("back")?7:i++;
    data[name]['p'+index]=b64
  }
}
async function encode(data){
 const ctx=new OfflineAudioContext(1,1,24000);
 const meta={},result=[];
 for(const [name,pack] of Object.entries(data)){
  meta[name]={}
  for(const [k,b64] of Object.entries(pack)){
   const buf=await ctx.decodeAudioData(Uint8Array.from(atob(b64),a=>a.charCodeAt(0)).buffer);
   const x=buf.getChannelData(0),abs=x.map(Math.abs),max=abs.reduce((m,v)=>Math.max(m,v),0);
   if(!max)throw Error(name+k);
   const start=Math.max(0,abs.findIndex(v=>v>max*.055)-32);
   let end=Math.min(x.length,start+(k[0]==='p'?2880:2160));
   while(end>start+600&&abs[end-1]<max*.008)end--;
   let mean=0,power=0;
   for(let i=start;i<end;i++){mean+=x[i];power+=x[i]*x[i]}
   mean/=end-start;
   const gain=Math.min(.91/max,.119/Math.sqrt(power/2400));
   meta[name][k]=[result.length,end-start];
   for(let i=start;i<end;i++){
     const v=Math.max(-1,Math.min(1,(x[i]-mean)*gain*Math.min(1,(i-start)/16,(end-i-1)/180)));
     result.push(128+Math.round(Math.sign(v)*127*Math.log1p(255*Math.abs(v))/Math.log(256)))
   }
  }
 }
 return {meta,result}
}
async function run(){
 const browser=await require("playwright-core").chromium.launch({channel:"chrome"});
 try{
   const page=await browser.newPage();
   const encoded=await page.evaluate(encode,data);
   const header=Buffer.from(JSON.stringify(encoded.meta)+'\n');
   fs.writeFileSync('vendor/audio/switches.bin',Buffer.concat([header,Buffer.from(encoded.result)]))
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e.message);process.exitCode=1});
