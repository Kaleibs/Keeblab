"""Añade al banco de switches las grabaciones de Josh Comeau (button-sounds, MIT).

Uso, desde la raíz del repositorio, con los WAV originales en una carpeta:
    python vendor/audio/pack_button_sounds.py RUTA_A_LOS_WAV
o, sin argumentos, a partir de los recortes ya guardados en sources/button-sounds.json
(lo que hay que hacer después de regenerar el banco con pack.cjs):
    python vendor/audio/pack_button_sounds.py

Origen: https://github.com/joshwcomeau/button-sounds (commit 0bd72bd), package/audio/*.wav,
48 kHz estéreo en coma flotante, grabados por el autor con una Zoom H4 en una sala tratada.
Cada archivo tiene 1 s de silencio y después pares pulsación/retorno: la pulsación empieza
en cada segundo entero y dura 200 ms; el retorno empieza 200 ms después y dura 800 ms.

El script recorta esos pares, los pasa a mono, guarda los recortes a 48 kHz en
sources/button-sounds.json (base64 de WAV PCM16, para poder reconstruir) y los añade a
switches.bin con el mismo tratamiento que pack.cjs: 24 kHz, inicio en el primer 5,5 % del
pico, 2880 muestras de pulsación o 2160 de retorno, nivel igualado, fundidos y μ-law.
Las demás tomas del banco no se tocan.
"""
import base64, io, json, pathlib, struct, sys, wave
import numpy as np

ROOT = pathlib.Path(__file__).resolve().parent
# toma -> {hueco: (archivo, par)}. p0-p4 pulsaciones normales (mezcla de suaves, medias y
# fuertes, como al escribir), r0 retorno normal, p5/r5 Enter, p6/r6 Espacio, p7/r7 Retroceso.
# Solo el Halo75 tiene grabada una tecla estabilizada de 2,25u (Shift): sirve para Enter y
# Retroceso, que en ANSI también miden 2,25u y llevan estabilizador.
PLAN = {
    "reaper": {"p0": ("hi75-medium", 0), "p1": ("hi75-hard", 0), "p2": ("hi75-medium", 1), "p3": ("hi75-soft", 0),
               "p4": ("hi75-hard", 1), "r0": ("hi75-medium", 0), "p6": ("hi75-space", 0), "r6": ("hi75-space", 0)},
    "raspberry": {"p0": ("halo-hard", 0), "p1": ("halo-soft", 0), "p2": ("halo-hard", 1), "p3": ("halo-soft", 1),
                  "p4": ("halo-hard", 2), "r0": ("halo-hard", 0), "p6": ("halo-space", 0), "r6": ("halo-space", 0),
                  "p5": ("halo-shift", 0), "r5": ("halo-shift", 0), "p7": ("halo-shift", 1), "r7": ("halo-shift", 1)},
    "silentpink": {"p0": ("uhk-medium", 0), "p1": ("uhk-soft", 0), "p2": ("uhk-medium", 1), "p3": ("uhk-soft", 1),
                   "p4": ("uhk-medium", 2), "r0": ("uhk-medium", 0), "p6": ("uhk-space", 0), "r6": ("uhk-space", 0)},
}


def read_wav(path):
    """WAV PCM o en coma flotante (formato 3), devuelto en mono float64."""
    data = path.read_bytes()
    assert data[:4] == b"RIFF" and data[8:12] == b"WAVE", path
    pos, fmt, raw = 12, None, None
    while pos < len(data):
        cid, size = data[pos:pos + 4], struct.unpack("<I", data[pos + 4:pos + 8])[0]
        body = data[pos + 8:pos + 8 + size]
        if cid == b"fmt ":
            fmt, fmt_body = struct.unpack("<HHIIHH", body[:16]), body
        elif cid == b"data":
            raw = body
        pos += 8 + size + (size & 1)
    tag, ch, rate, _, _, bits = fmt
    if tag == 0xFFFE:
        tag = struct.unpack("<H", fmt_body[24:26])[0]  # WAVE_FORMAT_EXTENSIBLE: subformato
    x = np.frombuffer(raw, dtype=np.float32 if tag == 3 and bits == 32 else {16: np.int16, 32: np.int32}[bits])
    x = x.astype(np.float64)
    if tag != 3:
        x /= float(2 ** (bits - 1))
    return x.reshape(-1, ch).mean(axis=1), rate


def pairs(x, rate):
    """Pares (pulsación, retorno) según la estructura documentada del archivo."""
    out, k = [], 1
    while (k + 1) * rate <= len(x) + rate // 5:
        down = x[k * rate:k * rate + rate // 5]
        up = x[k * rate + rate // 5:(k + 1) * rate]
        if np.abs(down).max() < 1e-3:
            break
        out.append((down, up))
        k += 1
    return out


def lowpass_half(x):
    """Filtro de media banda (sinc con ventana de Blackman, 127 coeficientes) y diezmado ×2."""
    n = np.arange(-63, 64)
    h = np.sinc(n / 2) / 2 * np.blackman(127)
    h /= h.sum()
    return np.convolve(x, h, mode="same")[::2]


def encode(clip, press):
    """El mismo tratamiento que pack.cjs, para que suene igual que el resto del banco."""
    x = lowpass_half(clip)
    a = np.abs(x)
    mx = a.max()
    start = max(0, int(np.argmax(a > mx * .055)) - 32)
    end = min(len(x), start + (2880 if press else 2160))
    while end > start + 600 and a[end - 1] < mx * .008:
        end -= 1
    seg = x[start:end]
    seg = seg - seg.mean()
    power = float((seg ** 2).sum())
    gain = min(.91 / mx, .119 / np.sqrt(power / 2400))
    i = np.arange(len(seg))
    fade = np.minimum(1, np.minimum(i / 16, (len(seg) - i - 1) / 180))
    v = np.clip(seg * gain * fade, -1, 1)
    return (128 + np.round(np.sign(v) * 127 * np.log1p(255 * np.abs(v)) / np.log(256))).astype(np.uint8)


def wav_b64(x, rate):
    buf = io.BytesIO()
    with wave.open(buf, "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
        w.writeframes((np.clip(x, -1, 1) * 32767).round().astype("<i2").tobytes())
    return base64.b64encode(buf.getvalue()).decode()


def main(folder=None):
    if folder is None:
        sources = json.loads((ROOT / "sources/button-sounds.json").read_text(encoding="utf-8"))
    else:
        sources = cut_sources(pathlib.Path(folder))
        (ROOT / "sources/button-sounds.json").write_text(json.dumps(sources, separators=(",", ":")), encoding="utf-8")
    rebuild(sources)


def cut_sources(folder):
    cache, sources = {}, {}
    for pack, slots in PLAN.items():
        sources[pack] = {"src": "https://github.com/joshwcomeau/button-sounds/tree/0bd72bd34e58ad6a7f2c1d4f2e42102b6bc62802/package/audio",
                         "license": "MIT, Copyright (c) 2026-present Josh Comeau", "ids": {}}
        for slot, (name, k) in slots.items():
            if name not in cache:
                x, rate = read_wav(folder / (name + ".wav"))
                assert rate == 48000, (name, rate)
                cache[name] = pairs(x, rate)
            down, up = cache[name][k]
            clip = down if slot[0] == "p" else up
            sources[pack]["ids"][slot] = {"file": f"{name}.wav#{k}", "wav": wav_b64(clip, 48000)}
    return sources


def rebuild(sources):
    # Rehace el banco: copia las tomas que no son de este script y añade las nuevas al final.
    data = (ROOT / "switches.bin").read_bytes()
    end = data.index(b"\n")
    meta, pcm = json.loads(data[:end]), data[end + 1:]
    keep, body = {}, bytearray()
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
            x, _ = read_wav_bytes(base64.b64decode(rec["wav"]))
            enc = encode(x, slot[0] == "p")
            keep[pack][slot] = [len(body), len(enc)]
            body += enc.tobytes()
    header = json.dumps(keep, separators=(",", ":")).encode()
    assert len(header) < 10000
    (ROOT / "switches.bin").write_bytes(header + b"\n" + bytes(body))
    print({k: sorted(v) for k, v in keep.items() if k in PLAN}, "bytes", len(body))


def read_wav_bytes(b):
    with wave.open(io.BytesIO(b)) as w:
        return np.frombuffer(w.readframes(w.getnframes()), "<i2") / 32768, w.getframerate()


if __name__ == "__main__":
    main(sys.argv[1] if len(sys.argv) > 1 else None)
