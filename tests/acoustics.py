"""Validación acústica pulsando teclas en la vista 3D.

Cada medida es una pulsación real: Playwright baja y suelta la tecla (o hace clic en la
keycap), la tecla 3D se hunde con su animación y se graba lo que suena por la salida de
la aplicación. No basta con que dos sonidos sean distintos: cada factor debe mover el
espectro, la energía o la duración en la dirección que se espera físicamente.

Uso: python tests/acoustics.py index.html   (o importado desde qa.py con run(page, url))
"""
import math, pathlib, sys
from keyrig import Rig

BOARD = "5075B Plus"


def db(a, b):
    return 10 * math.log10(a / b)


def check(ok, msg):
    if not ok:
        raise AssertionError(msg)


def run(page, url, quick=False, log=print):
    rig = Rig.open(page, url)
    keys = ("a", "g", "grave", "space", "enter", "bksp", "lshift")

    def M(name, key="a", **fields):
        rig.set(BOARD, keys=keys, **fields)
        return rig.press(key, name)

    # Cada pulsación varía al azar (±1 dB, brillo y ±0,4 % de tono), más que algunas de estas diferencias.
    # Para comparar un factor del teclado se fijan ese azar y el color propio de cada tecla (keyTone), y se devuelven al medir la variación entre tomas.
    page.evaluate("() => { window.__random = Math.random; Math.random = () => .5; window.__tone = keyTone; keyTone = () => ({rate: 1, bands: []}) }")
    # Placa: cuanto más rígida y menos amortiguada, más agudos y menos graves medios.
    plates = [M("plate " + p, acPlate=p)["press"] for p in ["steel", "alu", "fr4", "pc", "pom"]]
    for i in range(1, len(plates)):
        a, b = plates[i - 1], plates[i]
        check(b["centroid"] < a["centroid"] and b["hf"] < a["hf"] and b["lowMid"] > a["lowMid"], f"plate order {i}")
    check(db(plates[0]["hf"], plates[3]["hf"]) > 2.5, "steel vs PC treble")
    # Espumas: menos cola y menos cavidad.
    foam = [M("foam " + f, acFoam=f)["press"] for f in "0123"]
    for i in range(1, 4):
        check(foam[i]["late"] < foam[i - 1]["late"] and foam[i]["lowMid"] < foam[i - 1]["lowMid"], f"foam {i}")
    check(foam[0]["late"] > 3 * foam[3]["late"] and foam[0]["t95"] > foam[3]["t95"] + 3, f"foam tail {foam[0]['t95']:.1f} {foam[3]['t95']:.1f}")
    # Montaje: el tray mount suena más fuerte y brillante que el gasket.
    tray, gasket = M("tray", acMount="tray")["press"], M("gasket", acMount="gasket")["press"]
    check(tray["rms"] > gasket["rms"] + 1 and tray["hf"] > gasket["hf"] * 1.2, "mount")
    # Posición: en un tray mount sin espuma, G (centro) suena más hueca que ` (borde).
    # Las dos teclas usan la misma toma, solo cambia el sitio.
    centre = M("centre", "g", acMount="tray", acFoam="0")["press"]
    edge = M("edge", "grave", acMount="tray", acFoam="0")["press"]
    check(centre["lowMid"] > edge["lowMid"] * 1.1 and centre["centroid"] < edge["centroid"] and centre["late"] > edge["late"], "position")
    # Material de la carcasa y de las keycaps.
    if not quick:
        wood, acr = M("wood", material="wood")["press"], M("acrylic", material="acr")["press"]
        check(wood["centroid"] < acr["centroid"] and wood["hf"] < acr["hf"], "wood vs acrylic")
        abs_case, alu = M("abs case", material="abs")["press"], M("alu case", material="alu")["press"]
        check(abs_case["lowMid"] > alu["lowMid"], "ABS cavity")
        pbt, abs_cap = M("pbt", capMat="PBT")["press"], M("abs cap", capMat="ABS")["press"]
        check(abs_cap["centroid"] > pbt["centroid"] * 1.03 and abs_cap["hf"] > pbt["hf"], "cap material")
    # Lubricación del switch: el roce añade agudos y el retorno se suaviza al lubricar.
    lube = [M("lube " + l, acLube=l) for l in ["none", "factory", "hand"]]
    check(lube[0]["press"]["hf"] > lube[1]["press"]["hf"] > lube[2]["press"]["hf"], "switch lube treble " + "/".join(f"{m['press']['hf']:.4f}" for m in lube))
    check(lube[0]["release"]["rms"] > lube[2]["release"]["rms"] + 1, "switch lube release")
    # Estabilizadores: un cable en seco rebota y traquetea entre 1,8 y 4 kHz.
    rattle = {}
    for key, std in [("space", "ansi"), ("enter", "ansi"), ("bksp", "ansi"), ("lshift", "ansi")]:
        for stab in ["no", "yes"]:
            M(f"{key} {stab}", key, acStab=stab, std=std)
        rattle[key] = db(rig.rattle(f"{key} no"), rig.rattle(f"{key} yes"))
        check(rattle[key] > 1.5, f"stab lube {key} {rattle[key]:.2f}")
    check(rattle["space"] > rattle["bksp"], "longer wire rattles more")
    # Teclas grandes: el espacio es más grave y más largo que una tecla normal.
    normal, bar = M("normal")["press"], M("space", "space")["press"]
    check(bar["centroid"] < normal["centroid"] * .6 and bar["t95"] > normal["t95"], "space body")
    # Enter ISO frente a ANSI: misma toma, keycap en L con más masa: más cuerpo grave.
    for model in (["5075B Plus"] if quick else ["5075B Plus", "BlackWidow V3", "Q1 Pro", "60HE"]):
        for std in ["iso", "ansi"]:
            rig.set(model, keys=("enter",), std=std)
            rig.press("enter", f"{model} {std}")
        ratio = [rig.band(f"{model} {s}", 150, 400) / rig.band(f"{model} {s}", 150, 16000) for s in ["iso", "ansi"]]
        check(ratio[0] > 1.1 * ratio[1], f"ISO enter {model} {ratio[0]:.3f}/{ratio[1]:.3f}")
    # Volumen natural por tipo de switch en la misma carcasa: hasta 14 por tipo.
    switches = page.evaluate("""quick => {
        const by = {}; for (const s of BASE_SW) (by[s.type] = by[s.type] || []).push(s.name);
        const pick = l => l.filter((_, i) => i % Math.ceil(l.length / (quick ? 5 : 14)) === 0);
        return Object.fromEntries(Object.entries(by).map(([t, l]) => [t, pick(l)]))
    }""", quick)
    levels = {}
    for t, names in switches.items():
        for name in names:
            rig.set(BOARD, sw=name, keys=("a",))
            levels.setdefault(t, []).append(rig.press("a", "sw " + name)["press"]["rms"])
    median = lambda t: sorted(levels[t])[len(levels[t]) // 2]
    check(median("SL") < median("L") - 8 and median("ST") < median("T") - 8, "silent level")
    check(median("C") > median("L") + 1, "clicky level")
    check(abs(median("T") - median("L")) < 3, "tactile level")
    # Dos switches que comparten grabación no pueden diferir solo en el tono: se desplaza
    # el espectro de uno según su velocidad y aún deben quedar diferencias.
    pairs = page.evaluate("""n => {
        const groups = new Map(), out = [];
        for (const sw of BASE_SW) { if (recordedSwitch(sw)) continue; const v = voiceOf(sw); (groups.get(v.pack) || groups.set(v.pack, []).get(v.pack)).push([sw, v]) }
        for (const list of groups.values()) for (let i = 1; i < list.length && out.length < n; i++) {
            const [a, va] = list[0], [b, vb] = list[i];
            if (va.housing === vb.housing && Math.abs(va.tilt - vb.tilt) + Math.abs(va.shell - vb.shell) < 1) continue;
            out.push([a.name, b.name, vb.pitch / va.pitch])
        }
        return out
    }""", 4 if quick else 12)
    for a, b, r in pairs:
        for name in (a, b):
            rig.set(BOARD, sw=name, keys=("a",))
            rig.press("a", "pair " + name)
        worst, f = 0, 250
        while f < 8000:
            ea = rig.band("pair " + a, f, 2 * f) / rig.band("pair " + a, 250, 16000)
            eb = rig.band("pair " + b, f * r, 2 * f * r) / rig.band("pair " + b, 250 * r, 16000 * r)
            worst, f = max(worst, abs(db(ea, eb))), f * 2
        check(worst > 1.5, f"pitch only: {a} / {b} {worst:.2f}")
    check(len(pairs) >= (4 if quick else 8), f"pairs {len(pairs)}")
    page.evaluate("() => { Math.random = window.__random; keyTone = window.__tone }")
    # Variación sutil al repetir la misma tecla: cada pulsación usa la toma siguiente.
    rig.set(BOARD, keys=("a",))
    takes = [rig.press("a", f"take {i}")["press"] for i in range(5)]
    spread = max(t["rms"] for t in takes) - min(t["rms"] for t in takes)
    check(spread < 3, f"take spread {spread:.2f}")
    # ¿Son tomas distintas? La aplicación varía además el tono al azar (±0,4 %), y esa variación puede
    # igualar las cifras de dos tomas. Con el azar fijo, la misma toma da 0 y dos distintas, más de 0,02.
    page.evaluate("() => { window.__random = Math.random; Math.random = () => .5 }")
    try:
        for i in range(5):
            rig.press("a", f"fixed {i}")
    finally:
        page.evaluate("() => { Math.random = window.__random }")
    nearest = min(rig.diff(f"fixed {i}", f"fixed {j}") for i in range(5) for j in range(i))
    check(nearest > .01, f"identical takes {nearest:.4f}")
    # Con el ratón: un clic en la keycap también la hunde y suena como la del teclado.
    rig.set(BOARD, keys=("space", "a"))
    for key in ("a", "space"):
        # El clic suelta la tecla a los 102 ms: se comparan los primeros 70 ms (solo la pulsación)
        # y se comprueba aparte que el retorno también suena.
        clicked = rig.click(key, "click " + key, win=.07)
        check(clicked["release"] is not None and clicked["release"]["rms"] > -70, f"mouse release {key}")
        clicked, typed = clicked["press"], rig.press(key, "type " + key, win=.07)["press"]
        check(abs(clicked["centroid"] - typed["centroid"]) < .25 * typed["centroid"] and abs(clicked["rms"] - typed["rms"]) < 4,
              f"mouse {key} {clicked['centroid']:.0f}/{typed['centroid']:.0f}")
    # Datos de construcción (sin sonido): presets, kits, enlace y caché.
    assert page.evaluate("""() => {
        const preset = name => presetState(PRESETS.findIndex(p => p[1] === name), 0, DEFAULT), board = preset("5075B Plus");
        for (const [brand, model] of PRESETS) { const b = BOARD_BUILD.get(brand + " " + model); if (!(b && PLATE_AC[b[0]] && MOUNT_AC[b[1]])) throw Error("build " + model) }
        for (const k of KITS) { const b = buildOf(kitState(KITS.indexOf(k), DEFAULT)); if (!(PLATE_AC[b.plate] && MOUNT_AC[b.mount] && b.source === "kit")) throw Error("kit " + k.m) }
        const edited = sanitize({...board, acPlate: "steel", acFoam: "0", acLube: "none", acStab: "no", acMount: "tray"});
        if (!(edited.acPlate === "steel" && buildOf(edited).edited && !sanitize({...board, acPlate: "wood"}).acPlate)) throw Error("sanitize");
        if (buildOf(preset("AL71 (68%)")).edited) throw Error("stock");
        const iso = keyPlace(board, "esc", true), ret = keyPlace(board, "enter", true), space = keyPlace(board, "space", true);
        if (!(iso[0] < .15 && ret[0] > .75 && Math.abs(space[0] - .45) < .15 && keyZone(space) >= 1 && keyZone(iso) === 0)) throw Error("layout places");
        if (keyAudio.cache.size > 96) throw Error("cache");
        return true
    }""")
    log(f"acústica por pulsaciones 3D OK ({'rápida' if quick else 'completa'}): "
        f"{sum(len(v) for v in levels.values())} switches, {len(pairs)} parejas, ratón y teclado")
    return True


if __name__ == "__main__":
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b = p.chromium.launch(args=["--autoplay-policy=no-user-gesture-required", "--use-gl=angle",
                                    "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
        page = b.new_page(viewport={"width": 1400, "height": 900})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        run(page, pathlib.Path(sys.argv[1]).resolve().as_uri(), quick="--quick" in sys.argv)
        b.close()
        assert not errors, errors
