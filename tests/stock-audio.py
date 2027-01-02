"""Recreate Studio-ASA.wav and the sample alignment report from index.html."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright
import base64,wave,numpy as np
os.chdir(Path(__file__).resolve().parents[1])
pw=sync_playwright().start()
browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None)
page=browser.new_page()
page.goto(Path("index.html").resolve().as_uri())
ev=page.evaluate
ev("loadStrikes()")
print("Factory variants, sounds, min/max peak", ev("""()=>{
 const ctx=new OfflineAudioContext(1,1,48000);
 let variants=0,n=0;
 const peaks=[];
 for(let [i,entry] of PRESETS.entries())for(let v=0;v<(entry[2].vars?.length||1);v++){
  const state=presetState(i,v,DEFAULT);
  variants++;
  for(const kind of [0,"space","enterAnsi","enterIso","bksp"]){
   let prev;
   for(const up of [false,true]){
    const x=keyBuffer(ctx,state,kind,up,0,1).getChannelData(0);
    if(!x.every(t=>Number.isFinite(t)&&Math.abs(t)<.921)||!x.some(t=>Math.abs(t)>.001))throw Error(state.name+" "+kind+" "+up);
    if(up&&!x.some((t,k)=>Math.abs(t-prev[k])>.001))throw Error("identical "+state.name);
    peaks.push(Math.max(...x.map(Math.abs)));
    prev=x;n++
   }
  }
 }
 return [variants,n,Math.min(...peaks),Math.max(...peaks)]
}"""))
result=ev("""()=>{
  const sr=24000,ctx=new OfflineAudioContext(1,1,sr);
  const preset=presetState(PRESETS.findIndex(p=>p[1]==="5075B Plus"),0,DEFAULT);
  const states=['Akko V3 Cream Yellow Pro','Gateron Oil King','Gazzew Boba U4','Gazzew Boba U4T','Kailh Box Jade','Cherry MX Black'].map(name=>{
   const sw=BASE_SW.find(s=>s.brand+' '+s.name===name);
   if(!sw)throw Error(name);
   return {...preset,sw,profile:'asa',std:'ansi'}
  });
  const clips=listeningPair(ctx,states,true);
  function enc(x){
   if(x.some(v=>!Number.isFinite(v)||Math.abs(v*4.5)>=1))throw Error("clipping");
   const b=new Uint8Array(Int16Array.from(x,v=>Math.round(v*4.5*32767)).buffer);let s='';
   for(let i=0;i<b.length;i+=16000)s+=String.fromCharCode(...b.slice(i,i+16000));
   return btoa(s)
  }
  const metrics=[];
  for(const [name,bank] of [...keyAudio.packs,...keyAudio.pbt]){
    for(const [key,c] of Object.entries(bank)){
      const up=key[0]==='r',a=alignedClip(c,sr,up);
      if(a!==c)metrics.push([name,key,clipInfo(c,sr).onset*1000,clipInfo(a,sr).onset*1000,power(a)/power(c)*100])
    }
  }
  // Compare identical sample slots, attack and return separately. The
  // A level-matched excerpt is exported only for the credited PBT samples.
  const comparisons=[];
  for(const [material,names] of [["PBT",["MX Black","MX Brown","MX Blue"]],["ABS",["MX Black","MX Brown","MX Blue","MX Red"]]])for(const name of names){
    const sw=BASE_SW.find(s=>s.brand==="Cherry"&&s.name===name);
    const state={...preset,sw,profile:"asa",std:"ansi",capMat:material};
    const bank=materialPack(state);
    for(const [kind,slot] of [[0,0],["space",6],["enterAnsi",5],["bksp",7]]){
      for(const up of [false,true]){
        let original=bank[(up?"r":"p")+slot];
        // Red, Brown and Blue ABS presses are stored in the separate 44.1 kHz bank.
        if(!up&&!original&&material==="ABS"){
          const index={"MX Red":0,"MX Brown":1,"MX Blue":2}[name]*11;
          const source=keyAudio.bank[index+(kind?slot+3:0)];
          original=Float32Array.from({length:Math.floor(source.length*sr/44100)},(_,i)=>{
            const pos=i*44100/sr,j=Math.floor(pos);
            return source[j]+(source[j+1]-source[j])*(pos-j)
          });
        }
        const rendered=keyBuffer(ctx,state,kind,up,0,1).getChannelData(0);
        comparisons.push([material,name,kind||"letter",up?"release":"press",encUnit(original),encUnit(rendered)])
      }
    }
  }
  function encUnit(x){
    const bytes=new Uint8Array(x.buffer,x.byteOffset,x.byteLength);let s="";
    for(let i=0;i<bytes.length;i+=16000)s+=String.fromCharCode(...bytes.slice(i,i+16000));
    return btoa(s)
  }
  return {comparisons,clips:clips.map(c=>enc(c.buffer.getChannelData(0))),metrics,refs:states.map(s=>[s.sw.name,voiceOf(s.sw).pack])}
}""")
print(result['refs'])
with wave.open('vendor/audio/Studio-ASA.wav','wb') as w:
 w.setparams((1,2,24000,0,'NONE',''))
 for track in result['clips']:
  data=base64.b64decode(track);x=np.frombuffer(data,dtype='<i2')/32768
  print(round(10*np.log10(np.mean(x*x)),2),max(abs(x)))
  w.writeframes(data+bytes(96000-len(data)))
with open('vendor/audio/clip-alignment.csv','w',newline='\n') as f:
 print('pack,slot,original_onset_ms,aligned_onset_ms,energy_retained_pct',file=f)
 for n,k,a,z,e in result['metrics']:print(f'{n},{k},{a:.2f},{z:.2f},{e:.2f}',file=f)
print(len(result['metrics']))
def acoustic_features(raw):
    x=np.frombuffer(base64.b64decode(raw),dtype='<f4').astype(float)
    e=np.cumsum(x*x)
    assert e[-1]>0 and np.isfinite(e[-1])
    start,end=np.searchsorted(e,[.05*e[-1],.95*e[-1]])
    power=abs(np.fft.rfft(x, n=8192))**2
    hz=np.fft.rfftfreq(8192,1/24000)
    return [round((end-start)/24,2),round(np.average(hz,weights=power),1)]

for material in ['PBT','ABS']:
  suffix='' if material=='PBT' else '-abs'
  with open('vendor/audio/stock-comparison'+suffix+'.csv','w',newline='\n') as f:
    print('switch,key,stroke,bank_t5_t95_ms,bank_centroid_hz,render_t5_t95_ms,render_centroid_hz',file=f)
    for mat,sw,key,stroke,original,rendered in result['comparisons']:
        if mat!=material:continue
        print(sw,key,stroke,*acoustic_features(original),*acoustic_features(rendered),sep=',',file=f)
# Isolate timbre and duration by matching the energy of each 300 ms event.
# Sequence per switch: recorded press, recorded release, processed press, processed release.
assert len(result['comparisons'])==56
with wave.open('vendor/audio/Cherry-PBT-AB.wav','wb') as w:
    w.setparams((1,2,24000,0,'NONE',''))
    for name in ('MX Black','MX Brown','MX Blue'):
        for key in ('letter','space','enterAnsi','bksp'):
            pair=[r for r in result['comparisons'] if r[:3]==['PBT',name,key]]
            assert [r[3] for r in pair]==['press','release']
            events=[]
            for column in (4,5):
                for row in pair:
                    x=np.frombuffer(base64.b64decode(row[column]),dtype='<f4').astype(float)
                    events.append(np.pad(x,(0,7200-len(x)))/np.linalg.norm(x))
            group=np.concatenate(events)
            assert np.isfinite(group).all()
            w.writeframes(np.rint(group*(.86*32767/max(abs(group)))).astype('<i2').tobytes())
browser.close()
pw.stop()
