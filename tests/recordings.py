"""Import isolated press and return WAVs through the editor, without a microphone."""
from io import BytesIO
import math
import os
from pathlib import Path
import struct
import wave
from playwright.sync_api import sync_playwright

def fixture(right):
    out = BytesIO()
    with wave.open(out, "wb") as w:
        w.setparams((2, 2, 24000, 0, "NONE", ""))
        for i in range(1200):
            x = round(12000 * math.sin(i * (.22 if right else .14)))
            w.writeframesraw(struct.pack("<hh", 0 if right else x, x if right else 0))
    return dict(name="test.wav", mimeType="audio/wav", buffer=out.getvalue())

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_EXECUTABLE") or None)
    for lang, width in [("es", 390), ("en", 1360)]:
        page = browser.new_page(viewport=dict(width=width, height=800))
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(Path("index.html").resolve().as_uri() + "?lang=" + lang)
        page.evaluate("wzClose();loadStrikes()")
        ev = page.evaluate
        assert ev("document.documentElement.lang") == lang
        assert ev("$('#strikeKind').options[1].text") == ("Espacio" if lang=="es" else "Space")
        for group in ("", "space", "enterAnsi", "enterIso", "bksp"):
            ev("k=>{$('#strikeKind').value=k;$('#strikeKind').onchange()}", group)
            for up in (False, True):
                with page.expect_file_chooser() as picker:
                    ev("up=>$(up?'#releaseChoose':'#strikeChoose').click()", up)
                picker.value.set_files(fixture(not up))
                page.wait_for_function("up=>!!localRecording(st,up,recordingKind())", arg=up)
            assert ev("""()=>{
              const k=recordingKind(),ctx=new OfflineAudioContext(1,1,24000);
              for(const up of [false,true]){
                const x=keyBuffer(ctx,st,k,up).getChannelData(0),expected=localRecording(st,up,k);
                if(!expected.every((v,i)=>Math.abs(x[i]-v*.87)<.00001))return false;
                if(localRecording({...st,caseModel:'other model'},up,k))return false
              }
              return localRecording(st,true,k)[80]!==localRecording(st,false,k)[80]
            }""")
            if group=="":
                assert ev("""()=>{
                  const ctx=new OfflineAudioContext(1,1,24000),a=keyBuffer(ctx,st,0,false).getChannelData(0);
                  return ['space','enterAnsi','enterIso','bksp'].every(k=>
                    !localRecording(st,false,k)&&keyBuffer(ctx,st,k,false).getChannelData(0).some((v,i)=>Math.abs(a[i]-v)>.001))
                }""")
        page.reload()
        assert ev("""()=>{
          wzClose();loadStrikes();
          if(![0,'space','enterAnsi','enterIso','bksp'].every(k=>localRecording(st,true,k)&&localRecording(st,false,k)))return false;
          $('#strikeKind').value='enterIso';$('#strikeKind').onchange();$('#releaseClear').click();
          return !localRecording(st,true,'enterIso')&&!!localRecording(st,false,'enterIso')&&
            !!localRecording(st,true,'enterAnsi')&&$('#releaseClear').hidden&&!$('#strikeClear').hidden
        }""")
        # Decode order must not override the order in which the user chose files.
        assert ev("""async ([older,newer])=>{
          const pcm=x=>Uint8Array.from(x).buffer;
          const file=x=>({size:x.length,arrayBuffer:async()=>pcm(x)});
          const kind="enterAnsi",up=true;
          let finish;
          const delayed=()=>({size:older.length,arrayBuffer:()=>new Promise(r=>{finish=()=>r(pcm(older))})});
          const pending=importStrike(delayed(),up,kind);
          await importStrike(file(newer),up,kind);
          const chosen=localRecording(st,up,kind);
          finish();await pending;
          if(localRecording(st,up,kind)!==chosen)return false;
          const interrupted=importStrike(delayed(),up,kind);
          $('#strikeKind').value=kind;$('#strikeKind').onchange();$('#releaseClear').click();
          finish();await interrupted;
          return !localRecording(st,up,kind)&&!localStorage.getItem(recordingId(st,up,kind))
              &&!!localRecording(st,false,kind)
        }""", [list(fixture(True)["buffer"]), list(fixture(False)["buffer"])])
        assert not errors,errors
        print(lang, width, "10 event slots, channel selection, persistence and removal OK",flush=True)
        page.close()
    browser.close()
