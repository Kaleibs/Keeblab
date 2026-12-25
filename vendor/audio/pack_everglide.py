"""Añade al banco las tomas de Everglide (Oreo y Crystal Purple) de Mechvibes.

Uso, desde la raíz del repositorio, con los MP3 del paquete npm clackety ya extraídos
(una carpeta con everglide-oreo.wav/.json y everglide-crystal-purple.wav/.json):
    python vendor/audio/pack_everglide.py CARPETA
o, sin argumentos, a partir de los recortes guardados en sources/everglide.json
(lo que hay que hacer después de regenerar el banco con pack.cjs):
    python vendor/audio/pack_everglide.py

Origen: https://www.npmjs.com/package/clackety (NOTICE.md), que reparte los paquetes propios de
Mechvibes, de Hải Nguyễn (https://github.com/hainguyents13/mechvibes). El .wav es el MP3 de cada
paquete decodificado a 44,1 kHz mono y el .json, su tabla de teclas {"KeyK":{"down":[[inicio,n]],...}}.

Se quita el retumbe de la mesa por debajo de 110 Hz y se aplica el mismo tratamiento que al resto
del banco (24 kHz, nivel igualado, fundidos y μ-law). Se eligen teclas con poco ruido y un timbre
parecido entre sí. Las que no tienen una toma limpia (Retroceso del Oreo, Enter y Retroceso al
volver en el Crystal Purple) no se incluyen: el motor usa la tecla normal y añade el cuerpo.
"""
import base64, json, pathlib, sys
import numpy as np
from pack_button_sounds import ROOT, read_wav_bytes, wav_b64

RATE, DELAY = 44100, 1105  # 576 + 529 muestras de retardo del codificador y decodificador MP3
PLAN = {
    "oreo": ("everglide-oreo", {"p0": "KeyK", "p1": "KeyZ", "p2": "F4", "p3": "Digit4", "p4": "Home",
                                "r0": "Home", "p5": "Enter", "r5": "Enter", "p6": "Space", "r6": "Space"}),
    "crystal": ("everglide-crystal-purple", {"p0": "Slash", "p1": "KeyF", "p2": "Digit8", "p3": "AltLeft", "p4": "ArrowUp",
                                             "r0": "KeyY", "p5": "NumpadAdd", "p6": "Space", "r6": "Space", "p7": "Backspace"}),
}


def spectrum_gain(x, gain):
    f = np.fft.rfftfreq(len(x), 1 / RATE)
    return np.fft.rfft(x) * gain(f)


def cut(folder, name, slots):
    x, rate = read_wav_bytes((folder / (name + ".wav")).read_bytes())
    assert rate == RATE
    keys = json.loads((folder / (name + ".json")).read_text())
    x = np.fft.irfft(spectrum_gain(x, lambda f: 1 / np.sqrt(1 + (110 / np.maximum(f, 1)) ** 8)), len(x))
    out = {}
    for slot, key in slots.items():
        at, n = keys[key]["down" if slot[0] == "p" else "up"][0]
        clip = x[at + DELAY:at + DELAY + n]
        out[slot] = {"file": f"{name}#{key}", "wav": wav_b64(clip * .9 / np.abs(clip).max(), RATE)}
    return out


def encode(clip, press):
    n = round(len(clip) * 24000 / RATE)
    X = np.fft.rfft(np.pad(clip, (0, RATE - len(clip))))      # un segundo exacto: 24 000 muestras
    x = np.fft.irfft(X[:12001] * np.minimum(1, (12000 - np.arange(12001)) / 600), 24000)[:n] * 24000 / RATE
    a = np.abs(x)
    mx = a.max()
    start = max(0, int(np.argmax(a > mx * .055)) - 32)
    end = min(len(x), start + (2880 if press else 2160))
    while end > start + 600 and a[end - 1] < mx * .008:
        end -= 1
    seg = x[start:end] - x[start:end].mean()
    gain = min(.91 / mx, .119 / np.sqrt(float((seg ** 2).sum()) / 2400))
    i = np.arange(len(seg))
    v = np.clip(seg * gain * np.minimum(1, np.minimum(i / 16, (len(seg) - i - 1) / 180)), -1, 1)
    return (128 + np.round(np.sign(v) * 127 * np.log1p(255 * np.abs(v)) / np.log(256))).astype(np.uint8)


def main(folder=None):
    path = ROOT / "sources/everglide.json"
    if folder:
        sources = {pack: {"src": "https://www.npmjs.com/package/clackety", "license": "Mechvibes, Hải Nguyễn (MIT / CC BY 4.0)",
                          "ids": cut(pathlib.Path(folder), *plan)} for pack, plan in PLAN.items()}
        path.write_text(json.dumps(sources, separators=(",", ":"), ensure_ascii=False), encoding="utf-8")
    sources = json.loads(path.read_text(encoding="utf-8"))
    data = (ROOT / "switches.bin").read_bytes()
    end = data.index(b"\n")
    meta, pcm, keep, body = json.loads(data[:end]), data[end + 1:], {}, bytearray()
    for name, slots in meta.items():
        if name in PLAN:
            continue
        keep[name] = {}
        for slot, (off, n) in slots.items():
            keep[name][slot] = [len(body), n]
            body += pcm[off:off + n]
    for pack, item in sources.items():
        keep[pack] = {}
        for slot, rec in item["ids"].items():
            enc = encode(read_wav_bytes(base64.b64decode(rec["wav"]))[0], slot[0] == "p")
            keep[pack][slot] = [len(body), len(enc)]
            body += enc.tobytes()
    header = json.dumps(keep, separators=(",", ":")).encode()
    assert len(header) < 10000
    (ROOT / "switches.bin").write_bytes(header + b"\n" + bytes(body))
    print({k: {s: v[1] for s, v in keep[k].items()} for k in PLAN}, "bytes", len(body))


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
