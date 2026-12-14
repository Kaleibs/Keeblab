"""Regression cases for both production HTML builds; run with Playwright/Chromium."""
import functools
import http.server
import json
import os
import pathlib
import sys
import threading
from urllib.parse import parse_qs, urlsplit

from playwright.sync_api import expect, sync_playwright


path = pathlib.Path(sys.argv[1]).resolve()
url = path.as_uri()
if path.parent.name == "dist":
    class QuietHandler(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *_):
            pass

    server = http.server.ThreadingHTTPServer(
        ("127.0.0.1", 0), functools.partial(QuietHandler, directory=path.parent)
    )
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/{path.name}"

with sync_playwright() as playwright:
    browser = playwright.chromium.launch(
        executable_path=os.environ.get("CHROMIUM_EXECUTABLE") or None,
        args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"],
    )
    errors = []

    for mobile in (False, True):
        for lang, share_title, tester_title in (
            ("es", "Copiar enlace con el build", "Probador de teclado · KeebLab"),
            ("en", "Copy a link to the build", "Keyboard tester · KeebLab"),
        ):
            context = browser.new_context(**(playwright.devices["iPhone 13"] if mobile else {}))
            page = context.new_page()
            page.on("pageerror", lambda exc: errors.append(str(exc)))
            page.goto(f"{url}?lang={lang}&probar-extra=1")
            page.evaluate("wzClose()")
            expect(page.locator("html")).to_have_attribute("lang", lang)
            expect(page.locator("#shareB")).to_have_attribute("title", share_title)
            expect(page.locator("#tester")).to_be_hidden()
            assert page.evaluate("!!document.querySelector('#kb g') && !K3.ok")
            if mobile:
                assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")

            page.evaluate("st.name='QA build'; render()")
            page.wait_for_function("location.hash.startsWith('#b=') && decodeState(location.hash.slice(3))?.name==='QA build'")
            build_hash = urlsplit(page.url).fragment
            page.evaluate("tsOpen()")
            expect(page.locator("#tester")).to_be_visible()
            expect(page).to_have_title(tester_title)
            assert parse_qs(urlsplit(page.url).query, keep_blank_values=True)["probar"] == [""]
            page.go_back()
            expect(page.locator("#tester")).to_be_hidden()
            page.go_forward()
            expect(page.locator("#tester")).to_be_visible()
            page.locator("#tsBack").click()
            page.wait_for_function("!new URLSearchParams(location.search).has('probar')")
            assert parse_qs(urlsplit(page.url).query) == {"lang": [lang], "probar-extra": ["1"]}
            assert page.evaluate("decodeState(location.hash.slice(3)).name") == "QA build"

            page.goto(f"{url}?lang={lang}&probar-extra=1&probar#{build_hash}")
            expect(page.locator("#tester")).to_be_visible()
            page.locator("#tsBack").click()
            expect(page.locator("#tester")).to_be_hidden()
            assert parse_qs(urlsplit(page.url).query) == {"lang": [lang], "probar-extra": ["1"]}
            assert page.evaluate("decodeState(location.hash.slice(3)).name") == "QA build"

            target = "es" if lang == "en" else "en"
            page.locator(f'[data-setlang="{target}"]:visible').click()
            expect(page.locator("html")).to_have_attribute("lang", target)
            expect(page.locator("#shareB")).to_have_attribute(
                "title", "Copy a link to the build" if target == "en" else "Copiar enlace con el build"
            )
            assert page.evaluate("st.name") == "QA build"
            page.evaluate("wzClose(); st.mode='3d'; render()")
            page.wait_for_function("K3.ok && K3.group && K3.r.domElement.width > 0", timeout=60000)
            expect(page.locator("#three canvas")).to_be_visible()
            page.evaluate("st.mode='2d';render()")
            expect(page.locator("#kb")).to_be_visible()
            if not mobile:
                page.locator("#fileOpen").set_input_files({
                    "name": "qa.keeblab", "mimeType": "application/json",
                    "buffer": json.dumps({"app": "KeebLab", "state": {
                        "name": "QA imported", "theme": None, "sw": None, "bg": 0.5
                    }}).encode(),
                })
                page.wait_for_function("st.name === 'QA imported' && st.bg === 0")
                expect(page.locator("#kb")).to_be_visible()
                prompts = []

                def dismiss(dialog):
                    prompts.append(dialog.message)
                    dialog.dismiss()

                page.once("dialog", dismiss)
                page.evaluate("""() => {
                    st.keyOv.q = {cap:'#ff0000', leg:'#ffffff', art:'img:qatest'};
                    share();
                }""")
                assert len(prompts) == 1 and ".keeblab" in prompts[0], prompts
                assert ("igualmente" in prompts[0]) == (target == "es"), prompts

            if not mobile and lang == "es":
                page.evaluate("""() => {
                  window.revoked = [];
                  const revoke = URL.revokeObjectURL;
                  URL.revokeObjectURL = (url) => { revoked.push(url); revoke.call(URL, url); };
                  loadPhoto(new File(['invalid'], 'invalid.png', {type: 'image/png'}));
                }""")
                page.wait_for_function("revoked.length === 1")
                page.evaluate("""() => {
                  openPhoto();
                  const c = document.createElement('canvas');
                  c.width = c.height = 1;
                  const cx = c.getContext('2d'); cx.fillStyle = '#ff0000'; cx.fillRect(0,0,1,1);
                  c.toBlob(blob => loadPhoto(new File([blob], 'pixel.png', {type: 'image/png'})));
                }""")
                canvas = page.locator("#pmImg canvas")
                expect(canvas).to_be_visible()
                canvas.click()
                assert page.evaluate("PHOTO.cols.alpha === '#ff0000'")

            print(f"{path}: {'móvil' if mobile else 'escritorio'} {lang}, 2D/3D y navegación OK", flush=True)
            context.close()
    assert not errors, errors
    browser.close()
