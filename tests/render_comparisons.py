"""Graba las comparativas de audio tecleando en la vista 3D de KeebLab.

Uso:
    python tests/render_comparisons.py index.html [--before ANTES.html] [--out vendor/audio/comparativas]

Playwright pulsa y suelta teclas como un teclado físico; las teclas 3D se hunden y la
aplicación las hace sonar. Se graba lo que sale por su salida de audio (compresor y
panorama incluidos), se mezcla a mono y se guarda a 32 kHz. Es la simulación de KeebLab,
no una grabación de los teclados citados. --before acepta otra compilación (por ejemplo
`git show main:index.html > antes.html`) para comparar las teclas grandes.
"""
import argparse, base64, pathlib, sys, wave

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from playwright.sync_api import sync_playwright
from keyrig import Rig

ROOT = pathlib.Path(__file__).resolve().parents[1]
CYP = "V3 Cream Yellow Pro"
RATE = 32000
NAMES = {"a": "letra", "s": "letra", "d": "letra", "f": "letra", "space": "Espacio", "enter": "Enter",
         "bksp": "Retroceso", "lshift": "Shift"}


def launch(p):
    return p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required", "--use-gl=angle",
                                   "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])


def block(rig, keys, gap=.43, hold=.166):
    """Teclea una serie y devuelve el PCM16 mono grabado."""
    rig.play([(.1 + i * gap, k, hold) for i, k in enumerate(keys)])
    res = rig.page.evaluate("r=>__rig.export(r)", RATE)
    if res["peak"] >= 1:
        raise SystemExit("recorte en la grabación")
    return base64.b64decode(res["b64"])


def write(path, parts, pause=.35):
    silence = bytes(int(RATE * pause) * 2)
    with wave.open(str(path), "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(RATE)
        w.writeframes(silence.join(parts))


def row(label, m):
    return (f"| {label} | {m['rms']:.1f} | {m['rmsA']:.1f} | {m['peak']:.3f} | {m['attack']:.2f} | {m['t95']:.2f} | "
            f"{m['centroid']:.0f} | {100 * m['low']:.1f} % | {100 * m['hf']:.1f} % |")


def table(title, note, rows):
    head = ["### " + title, "", note, "",
            "| Pulsación | RMS (dBFS) | RMS A (dB) | Pico | Ataque (ms) | T95 (ms) | Centroide (Hz) | 150–400 Hz | > 4 kHz |",
            "|---|---:|---:|---:|---:|---:|---:|---:|---:|"]
    return "\n".join(head + rows) + "\n"


def measure(rig, label, keys):
    """Una pulsación aislada por tecla (bajar, mantener 300 ms, soltar) para la tabla."""
    return [row(f"{label} · {NAMES.get(k, k)}", rig.press(k, f"{label} {k}")["press"]) for k in keys]


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("html")
    ap.add_argument("--before")
    ap.add_argument("--out", default=str(ROOT / "vendor/audio/comparativas"))
    a = ap.parse_args()
    out = pathlib.Path(a.out); out.mkdir(parents=True, exist_ok=True)
    md = ["# Comparativas del motor de audio", "",
          "Grabadas con `python tests/render_comparisons.py index.html --before antes.html`: Playwright teclea en la "
          "vista 3D, cada tecla se hunde con su animación y se graba la salida de audio de la aplicación (compresor y "
          "panorama incluidos), mezclada a mono, 32 kHz y 16 bits. **Son la simulación de KeebLab, no grabaciones** de "
          "los teclados citados; las tomas de base son las del banco descrito en [README.md](../README.md).", "",
          "Las tablas miden una pulsación aislada de cada tecla (mantenida 300 ms): RMS, RMS con ponderación A (la RMS "
          "plana infravalora el clic de un clicky, entre 2 y 5 kHz), pico del canal más alto (1 = fondo de escala), ataque del 10 % al pico, T95 hasta el 95 % "
          "de la energía, centroide espectral y fracción de energía en 150–400 Hz y por encima de 4 kHz.", ""]
    errors = []
    with sync_playwright() as p:
        b = launch(p)
        page = b.new_page(viewport={"width": 1400, "height": 900})
        page.on("pageerror", lambda e: errors.append(str(e)))
        rig = Rig.open(page, pathlib.Path(a.html).resolve().as_uri())
        keys = ("a", "s", "d", "f", "space", "enter", "bksp", "lshift")
        # 1 · Perfiles de keycap.
        parts, rows = [], []
        for name, prof in [("Cherry", "cherry"), ("XDA", "xda"), ("SA", "sa")]:
            for std in ["ansi", "iso"]:
                rig.set("5075B Plus", sw=CYP, keys=keys, profile=prof, std=std)
                seq = ["a", "s", "space", "enter", "bksp"] if std == "ansi" else ["enter"]
                parts.append(block(rig, seq))
                rows += measure(rig, f"{name} {std.upper()}", seq)
        write(ROOT / "vendor/audio/Cherry-XDA-SA.wav", parts)
        md.append(table("Perfiles: Cherry, XDA y SA", f"[Cherry-XDA-SA.wav](../Cherry-XDA-SA.wav) · Akko 5075B Plus con {CYP} "
                        "y PBT. Por perfil: dos letras, Espacio, Enter y Retroceso en ANSI cada 430 ms; después Enter ISO.", rows))
        # 2 · Mismo switch en distintas carcasas.
        parts, rows = [], []
        for board in ["3068B Plus", "5075B Plus", "AL71 (68%)", "Q1 Pro", "GMMK Pro", "F75"]:
            rig.set(board, sw=CYP, keys=keys)
            parts.append(block(rig, ["a", "s", "d", "f", "space", "enter"], gap=.38))
            rows += measure(rig, board, ["a", "space", "enter"])
        write(out / "carcasas.wav", parts)
        md.append(table("Mismo switch en distintas carcasas", f"[carcasas.wav](carcasas.wav) · {CYP} en la construcción de serie "
                        "de cada modelo (placa, montaje, espumas, estabilizadores) y su distribución de serie: cuatro letras, Espacio y Enter.", rows))
        # 3 · Distintos switches en la misma carcasa.
        parts, rows = [], []
        for sw in [CYP, "Oil King", "MX Red", "MX Brown", "Holy Panda X", "MX Blue", "Box Jade", "Fairy"]:
            rig.set("5075B Plus", sw=sw, keys=keys)
            parts.append(block(rig, ["a", "s", "d", "f"], gap=.38))
            rows += measure(rig, sw, ["a"])
        write(out / "switches.wav", parts)
        md.append(table("Distintos switches en el mismo teclado", "[switches.wav](switches.wav) · Akko 5075B Plus de serie, cuatro "
                        "letras por switch. MX Red, MX Brown y MX Blue usan grabaciones reales de esos switches (banco "
                        "Mechvibes); el resto parte de la toma más próxima del banco. Fairy es un lineal silencioso.", rows))
        # 4 · Teclas grandes: ahora, con estabilizadores secos y (si se da) el motor anterior.
        wide = ["space", "enter", "bksp", "lshift", "a"]
        parts, rows = [], []
        for label, fields in [("ahora", {}), ("ahora, estabs secos", {"acStab": "no"})]:
            rig.set("5075B Plus", sw=CYP, keys=keys, std="ansi", **fields)
            parts.append(block(rig, wide))
            rows += measure(rig, label, wide)
        write(out / "teclas-grandes.wav", parts)
        if a.before:
            old_page = b.new_page(viewport={"width": 1400, "height": 900})
            old_page.on("pageerror", lambda e: errors.append(str(e)))
            old = Rig.open(old_page, pathlib.Path(a.before).resolve().as_uri())
            old.set("5075B Plus", sw=CYP, keys=keys, std="ansi")
            write(out / "teclas-grandes-antes.wav", [block(old, wide)])
            rows = measure(old, "antes", wide) + rows
        md.append(table("Teclas grandes antes y después", "[teclas-grandes.wav](teclas-grandes.wav) (motor nuevo, de serie y "
                        "con estabilizadores sin lubricar) y [teclas-grandes-antes.wav](teclas-grandes-antes.wav) (motor de "
                        "main) · Akko 5075B Plus en ANSI (Shift izquierdo de 2,25u con estabilizador): Espacio, Enter, Retroceso, Shift y una letra.", rows))
        # 5 · Escritura continua: una frase tecleada a ritmo humano, con una corrección.
        rig.set("5075B Plus", sw=CYP, keys=keys)
        text = list("hola esto es keeblab y suena como un teclado de verda") + ["bksp", "bksp"] + list("ad") + ["enter"]
        events, t = [], .1
        for i, ch in enumerate(text):
            key = "space" if ch == " " else ch
            events.append((t, key, .07 + (i * 37 % 50) / 1000))
            t += .13 + (i * 53 % 110) / 1000 + (.08 if key == "space" else 0)
        rig.play(events)
        res = page.evaluate("r=>__rig.export(r)", RATE)
        write(out / "escritura.wav", [base64.b64decode(res["b64"])])
        md.append(f"### Escritura continua\n\n[escritura.wav](escritura.wav) · Akko 5075B Plus de serie, {len(events)} pulsaciones "
                  f"a ritmo variable (130–290 ms), dos correcciones con Retroceso y Enter final. Pico {res['peak']:.3f}.\n")
        b.close()
    if errors:
        raise SystemExit("errores de página: " + "; ".join(errors))
    (out / "README.md").write_text("\n".join(md), encoding="utf-8", newline="\n")
    print("\n".join(md))


if __name__ == "__main__":
    main()
