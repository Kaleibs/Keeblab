"""Pulsa las teclas del teclado 3D de KeebLab y mide lo que suena.

Playwright envía keydown/keyup como un teclado físico, o hace clic con el ratón sobre la
keycap; la tecla se hunde con su animación y la aplicación reproduce su sonido. keyrig.js
escucha la salida final (compresor y panorama incluidos). Ninguna prueba llama al
generador de sonido directamente.
"""
import base64, pathlib, time, wave

RIG_JS = pathlib.Path(__file__).with_name("keyrig.js").read_text(encoding="utf-8")
CODES = {"a": "KeyA", "g": "KeyG", "grave": "Backquote", "space": "Space", "enter": "Enter",
         "bksp": "Backspace", "lshift": "ShiftLeft", "comma": "Comma", "period": "Period"}


def code_of(key):
    if key in CODES:
        return CODES[key]
    if len(key) == 1 and key.isalpha():
        return "Key" + key.upper()
    if len(key) == 1 and key.isdigit():
        return "Digit" + key
    raise KeyError(key)


class Rig:
    def __init__(self, page):
        self.page = page

    @classmethod
    def open(cls, page, url):
        """Abre la aplicación, pasa a la vista 3D y activa el sonido con su botón."""
        page.goto(url)
        page.wait_for_function("typeof render==='function'")
        page.locator('[data-wz="editor"]').click()
        page.locator('#mode button[data-v="3d"]').click()
        page.wait_for_function("K3.ok && K3.group && K3.r.domElement.width > 0", timeout=90000)
        page.locator("#keySound").click()
        page.wait_for_function("keyAudio.ctx?.state==='running' && keyAudio.bank?.length===33 && keyAudio.packs?.size===17", timeout=60000)
        assert page.evaluate(RIG_JS) and page.evaluate("__rig.install()")
        return cls(page)

    def set(self, board, sw=None, keys=("a",), **fields):
        """Carga un modelo (y switch o ajustes) y espera a que el 3D tenga esas teclas."""
        self.page.evaluate("s=>__rig.set(s)", {"board": board, "sw": sw, "set": fields})
        self.page.wait_for_function("ids=>__rig.ready(ids)", arg=list(keys), timeout=90000)
        self.settle()

    def settle(self, limit=15):
        """Espera a que el reloj de audio avance al ritmo real. Tras reconstruir la escena, el 3D
        por software (CI) puede dejar sin CPU al hilo de audio y pegar pulsación y retorno."""
        end = time.time() + limit
        while time.time() < end:
            a = self.page.evaluate("[keyAudio.ctx.currentTime, performance.now()]")
            self.page.wait_for_timeout(250)
            b = self.page.evaluate("[keyAudio.ctx.currentTime, performance.now()]")
            if b[0] - a[0] > .9 * (b[1] - a[1]) / 1000:
                return
        raise AssertionError("el reloj de audio no avanza al ritmo real")

    def press(self, key, name, hold=.3, tail=.32, win=.215):
        """Pulsación con el teclado físico: baja la tecla, la mantiene y la suelta."""
        p, code = self.page, code_of(key)
        p.evaluate("__rig.arm()")
        p.keyboard.down(code)
        p.wait_for_timeout(60)
        assert p.evaluate("id=>__rig.down(id)", key), "la tecla 3D no bajó: " + key
        p.wait_for_timeout(hold * 1000 - 60)
        # Bajo carga, el reloj del dispositivo puede atrasarse respecto al del navegador.
        # Espera también los bloques de audio antes de soltar y de cerrar la toma.
        p.wait_for_function("seconds=>__rig.chunks.length * 128 >= __rig.sr * seconds", arg=hold, polling=20)
        p.keyboard.up(code)
        until = p.evaluate("seconds=>keyAudio.ctx.currentTime + seconds", tail)
        p.wait_for_function("t=>keyAudio.ctx.currentTime >= t", arg=until, polling=20)
        hit = p.evaluate("([n,w])=>__rig.cut(n,w)", [name, win])
        assert hit["release"] is not None, "toma sin retorno separado: " + name
        return hit

    def click(self, key, name, tail=.5, win=.215):
        """Pulsación con el ratón sobre la keycap 3D (la aplicación la suelta a los 102 ms)."""
        p = self.page
        x, y = p.evaluate("id=>__rig.screenOf(id)", key)
        p.evaluate("__rig.arm()")
        p.mouse.click(x, y)
        # La aplicación suelta la tecla con un temporizador; justo después de reconstruir la
        # escena puede llegar tarde: se espera a que suba antes de dejar sonar la cola.
        p.wait_for_function("k=>__rig.released(k)", arg=key, timeout=10000)
        p.wait_for_timeout(tail * 1000)
        hit = p.evaluate("keyAudio.lastId")
        assert hit == key, f"el clic pulsó {hit}, no {key}"
        return p.evaluate("([n,w])=>__rig.cut(n,w)", [name, win])

    def band(self, name, lo, hi, which="press"):
        return self.page.evaluate("([n,l,h,w])=>__rig.band(n,l,h,w)", [name, lo, hi, which])

    def diff(self, a, b):
        return self.page.evaluate("([a,b])=>__rig.diff(a,b)", [a, b])

    def rattle(self, name):
        return self.page.evaluate("n=>__rig.rattle(n)", name)

    def play(self, events):
        """Teclea una secuencia [(segundo, tecla, mantener)] respetando los tiempos."""
        p = self.page
        p.evaluate("__rig.arm()")
        actions = sorted([(t, "down", k) for t, k, h in events] + [(t + h, "up", k) for t, k, h in events])
        start = time.perf_counter()
        for t, kind, key in actions:
            wait = t - (time.perf_counter() - start)
            if wait > 0:
                time.sleep(wait)
            (p.keyboard.down if kind == "down" else p.keyboard.up)(code_of(key))
        p.wait_for_timeout(450)

    def save(self, path, rate):
        res = self.page.evaluate("r=>__rig.export(r)", rate)
        with wave.open(str(path), "wb") as w:
            w.setnchannels(1); w.setsampwidth(2); w.setframerate(rate)
            w.writeframes(base64.b64decode(res["b64"]))
        return res["peak"]
