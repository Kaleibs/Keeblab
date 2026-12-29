"""Propuestas de interfaz (?ui=1…5): python3 tests/ui.py [index.html|dist/index.html]
Abre cada una en escritorio y móvil, recorre su navegación y comprueba que no hay errores ni desbordes, que cambiar de
propuesta conserva el teclado y que la web original queda como estaba."""
import functools, http.server, json, os, pathlib, sys, threading
from playwright.sync_api import sync_playwright

path = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else pathlib.Path(__file__).parent.parent / "index.html").resolve()
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *_): pass
srv = http.server.ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Quiet, directory=str(path.parent)))
threading.Thread(target=srv.serve_forever, daemon=True).start()
URL = f"http://127.0.0.1:{srv.server_port}/{path.name}"
NAV = {1: "nav button", 2: ".wordsnav button", 3: ".heads button", 4: ".thumb button", 5: ".num"}
READY = "window.THREE&&K3.ok&&K3.group&&!K3.asm&&!K3.anim&&!K3.pending"
STATE = "JSON.stringify((({view,mode,...x})=>x)(st))"
fails = []
def check(name, ok, info=""):
    print(("ok   " if ok else "FALLO ") + name + (f"  {info}" if info and not ok else ""))
    if not ok: fails.append(name)

with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"], executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None)
    def open_page(n, **ctx):
        c = b.new_context(locale="es-ES", **ctx); pg = c.new_page(); errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.on("console", lambda m: m.type == "error" and "ERR_" not in m.text and errs.append(m.text))
        pg.add_init_script("localStorage.setItem('keeblab-wz-seen','1');localStorage.setItem('keeblab-quality','\"lite\"')")
        pg.goto(f"{URL}?bar=0" + (f"&ui={n}" if n else "")); return c, pg, errs
    for size, ctx in {"escritorio": {"viewport": {"width": 1366, "height": 768}}, "móvil": {"viewport": {"width": 390, "height": 844}, "is_mobile": True, "has_touch": True}}.items():
        for n in NAV:
            c, pg, errs = open_page(n, **ctx); pg.wait_for_function(READY, timeout=90000)
            count = pg.evaluate("s=>document.querySelector('#kl').shadowRoot.querySelectorAll(s).length", NAV[n])
            for i in range(count):
                pg.evaluate("([s,i])=>document.querySelector('#kl').shadowRoot.querySelectorAll(s)[i]?.click()", [NAV[n], i]); pg.wait_for_timeout(260)
            check(f"{n} {size}: {count} secciones sin errores", count >= 8 and not errs, errs[:3])
            check(f"{n} {size}: sin desborde", pg.evaluate("document.documentElement.scrollWidth<=innerWidth"))
            check(f"{n} {size}: controles con nombre", not pg.evaluate("[...document.querySelector('#kl').shadowRoot.querySelectorAll('button:not(:disabled),select,input')].filter(e=>e.checkVisibility()&&!(e.getAttribute('aria-label')||e.textContent||e.title||e.closest('label')?.textContent||'').trim()).map(e=>e.className)"))
            c.close()
    c, pg, errs = open_page(0, viewport={"width": 1280, "height": 800})
    base = pg.evaluate("applyPreset(PRESETS.findIndex(p=>p[1]==='Q1 Pro'));document.querySelectorAll('#side button,#side input,#side select').length"); s = pg.evaluate(STATE)
    for n in (1, 4, 2, 5, 3, 0):
        pg.evaluate("n=>UI.show(n)", n); pg.wait_for_timeout(500)
        if n: pg.wait_for_function(READY, timeout=90000)
        check(f"cambio a {n}: mismo teclado y un solo visor", pg.evaluate(STATE) == s and pg.evaluate("document.querySelectorAll('canvas').length") <= 1)
    check("original intacta", pg.evaluate("document.querySelectorAll('#side button,#side input,#side select').length") == base and not pg.evaluate("!!document.querySelector('#kl')||!!document.documentElement.dataset.ui") and not errs, errs[:3])
    pg.keyboard.press("Alt+3"); pg.wait_for_timeout(600); check("Alt+3 abre la propuesta 3", pg.evaluate("UI.current") == 3)
    b.close()
print(json.dumps({"fallos": fails}, ensure_ascii=False)); sys.exit(bool(fails))
