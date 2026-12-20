// Input: Clacketier-format Mechvibes packs, including Topre Purple Hybrid.
// Run with playwright and Chromium installed. No network or microphone required.
const {chromium}=require("playwright"),fs=require("node:fs"),path=require("node:path");
(async()=>{
  const browser=await chromium.launch({channel:process.env.CHROME_CHANNEL||undefined});
  const extra=process.argv.includes("--extra"),table={},chunks=[];
  let offset=0;
  try{
    const page=await browser.newPage();
    const inputs=extra?[["black","G"],["brown","G"],["red","G"],["blue","F"],["topre","G"]]:
      [["black","G"],["brown","G"],["blue","F"]];
    for(const [color,letter] of inputs){
      const file=color==="topre"?"topre-purple-hybrid-pbt.json":"cherrymx-"+color+(extra?"-abs":"-pbt")+".json";
      const json=JSON.parse(fs.readFileSync(path.join(process.argv[2],file)));
      const slots=await page.evaluate(async({json:{b,d},letter,color,extra})=>{
        const ac=new OfflineAudioContext(1,1,24000);
        const pcm=(await ac.decodeAudioData(Uint8Array.from(atob(b),c=>c.charCodeAt(0)).buffer)).getChannelData(0);
        const out={};
        const keys=["KeyA","KeyS","KeyD","KeyF","KeyG","Enter","Space","Backspace"];
        for(const up of [false,true])for(const [i,id] of keys.entries()){
          if(up&&i>0&&i<5)continue;
          if(extra&&!up&&color!=="topre"&&color!=="black")continue;
          let [a,b]=d[up&&!i?"Key"+letter:id].timing[+up];
          // The midpoint in the metadata can be after the second transient.
          if(extra&&color==="black"&&id==="Space"&&up)a-=25;
          if(color==="topre"&&id==="Enter"&&up)a-=9;
          if(color==="topre"&&!up)b=Math.min(b,a+69);
          const clip=pcm.slice(a*24,b*24),peak=Math.max(...clip.map(Math.abs));
          if(!(peak>.025&&peak<=1))throw Error("Check "+id+" "+peak);
          const onset=clip.findIndex(x=>Math.abs(x)>peak*.19);
          const cut=clip.slice(Math.max(0,onset-36),onset+(up?768:1800));
          out[(up?"r":"p")+i]=Array.from(cut,(x,j)=>{
            const s=.8*x/peak*Math.min(1,j/12,(cut.length-j-1)/96);
            return 128+Math.round(Math.sign(s)*127*Math.log1p(255*Math.abs(s))/Math.log(256))
          })
        }
        return out
      },{json,letter,color,extra});
      const pack=table[color==="topre"?"Topre Purple Hybrid":(extra?"ABS ":"")+"MX "+color[0].toUpperCase()+color.slice(1)]={};
      for(const [id,data] of Object.entries(slots)){
        pack[id]=[offset,data.length];chunks.push(Buffer.from(data));offset+=data.length
      }
    }
    fs.writeFileSync(path.join(__dirname,extra?"returns.bin":"cherry-pbt.bin"),Buffer.concat([Buffer.from(JSON.stringify(table)+"\n"),...chunks]))
  }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
