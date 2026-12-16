# KeebLab — custom keyboard configurator

[Español](README.es.md) · **English**

A web app for designing custom keyboards in 2D and 3D: brand keyboards and barebone kits with their real specs, switches, stabilizers, keycap sets, artisans, approximate prices in euros, a budget wizard and a keyboard tester.

The build produces two versions of the same site:
- **`dist/`** for a server: a light `index.html` with the resources split into `assets/` (app, styles and three.js). The Spanish editor loads about 209 KB compressed, plus the monospace font if used. The wizard adds 32 KB of previews when opened. Three.js and geometry (185 KB) load when opening the 3D view. Audio samples (160 KB compressed) and Japanese glyphs (13 KB) load on demand. On later visits the browser only revalidates `index.html` and takes everything else from its cache.
- **`index.html`** at the repo root: everything in a single file (three.js included), so you can open it with a double click on your PC without a server.

It doesn't need the internet at all: fonts and icons are bundled into the site.

The site is available in **English and Spanish**. Use the **ES / EN** switch at the top left (top right on mobile). On the first visit it follows your browser language, and after that it remembers your choice. You can also force a language with `?lang=en` or `?lang=es` in the URL.

> Prices are approximate, in euros, taken from Spanish/EU stores (VAT included), and the "where to buy" buttons search Amazon.es and AliExpress.

<p align="center"><img src="docs/screenshots/app-3d.png" alt="KeebLab in 3D: white AULA F75 Max with Night Sakura style keycaps" width="900"></p>

## 3D finishes

Enable **Sound** in the 3D toolbar or keyboard tester. Select **Listen** on a switch card to hear a preview. The preference stays on the device.

Cherry MX Red, Brown and Blue downstrokes use 33 Mechvibes samples recorded with ABS caps, distributed by Clacketier 0.1.0 under the [MIT license](vendor/audio/LICENSE.txt). Other switches are approximations based on these samples. All releases are modeled. If the samples fail to load, both strokes are synthesized locally.

[keeblab-switches.mp3](docs/keeblab-switches.mp3) plays MX Red, MX Brown, MX Blue, Oil King, Box Jade and MX Silent Red in order. Each group consists of four letters and a space.

Changing a set in 3D seats the keycaps in a diagonal wave. In the switches view, only the parts being changed drop into place. Reduced motion disables these animations.

In the 3D comparison, choose **A** or **B** to route your physical keyboard to either model. Tapping a key selects that model. Switch between keycaps and switches, zoom into a detail or export both boards together as a PNG.

Choose **Studio** in the viewer for fine surface grain, LED spill between keys and sharper shadows. Try **Lite** if rotation stutters. **Auto quality** picks Lite on devices with a coarse primary pointer or up to 4 GB of reported memory. The browser remembers your choice separately from shared builds.

![Night Sakura with the Neon lighting preset](docs/screenshots/studio-lighting.png)

Choose **3D → Switches → Detail** and press a switch or stabilizer to see it move. The frame button brings the whole keyboard back into view. On mobile, use the magnifier for a close-up and the three dots for more tools. Parts are visual approximations and may differ from manufacturer specifications.

Point at a key and scroll or pinch to zoom around it. Double-click or double-tap to centre a detail. Drag to orbit below the case, or select **Underside** for the feet and weight. **USB-C** frames the configured connector. The selected case controls the port position, switches and weight finish.

Open **Light** to adjust direction, elevation, intensity, fill, colour, warmth and exposure. Studio, Sunset and Neon provide starting points. Reset restores the default light. Lighting stays on the device and does not change the shared keyboard.

Choose **3D → Underside** on a preset or kit to see its base. Changing the weight or finish activates the custom base. Switch back in **Case → Realistic details**. The [reference list](docs/undersides.md) covers the 128 catalogue entries and identifies the 38 that lack a clear reference for the exact revision. Hardware positions, labels and finishes are visual estimates.

## Screenshots

> The screenshots show the Spanish interface.

<p align="center"><img src="docs/screenshots/comparador.jpg" alt="Comparator: to-scale silhouettes in the style of EloShapes and a spec sheet with price, comfort and features" width="900"><br><sub>Keyboard comparator</sub></p>

<p align="center"><img src="docs/screenshots/disenos.jpg" alt="3D cases: Evo80 with convex fillet and front LED, Halo75 V2 with translucent base and light bar, ATK Edge 75 with diamond-cut chamfer and 8BitDo Retro with dials" width="900"><br><sub>Evo80 · NuPhy Halo75 V2 · ATK Edge 75 HE · 8BitDo Retro</sub></p>

| Animated 3D assembly | Switches and stabs up close |
|---|---|
| <img src="docs/screenshots/montaje.gif" alt="Assembly: empty case, switches row by row and keycaps dropping in" width="440"> | <img src="docs/screenshots/studio-switches.png" alt="MX switches and Backspace stabilizer in 3D" width="440"> |
| **Recessed USB-C socket** | **Neo60 Core weight** |
| <img src="docs/screenshots/studio-usb-c.png" alt="USB-C contact detail and selector" width="440"> | <img src="docs/screenshots/studio-base.png" alt="Orbit cover and metal weight" width="440"> |
| **2D view** | **Color customizer** |
| <img src="docs/screenshots/app-2d.png" alt="2D editor" width="440"> | <img src="docs/screenshots/colores.png" alt="Manual colors with WCAG contrast and palettes" width="440"> |
| **Budget wizard** | **Keyboard tester** |
| <img src="docs/screenshots/asistente.png" alt="Wizard recommendations with reasons" width="440"> | <img src="docs/screenshots/probador.png" alt="Key-by-key tester" width="440"> |
| **Where to buy** | **Mobile** |
| <img src="docs/screenshots/comprar.png" alt="Amazon.es and AliExpress searches for each part" width="440"> | <img src="docs/screenshots/movil.png" alt="Mobile interface" width="220"> |

## Using it on your PC
Download `index.html` (the single-file one at the repo root) and open it with a double click. That's it.

## Hosting it on ZimaOS
1. With the ZimaOS **Files** app, create the folder `/DATA/AppData/keeblab` and upload **the contents** of `dist/` there: `index.html`, `index.html.gz` and the whole `assets` folder. You should end up with `/DATA/AppData/keeblab/index.html` and `/DATA/AppData/keeblab/assets/…`, not `/DATA/AppData/keeblab/dist/…`.
2. In the dashboard: **App Store → "+" (top right) → Install a customized app → Import**, and paste the contents of `docker-compose.yml`.
3. Install. It will be at `http://ZIMA-IP:1707`.

If port 1707 is taken, change the number on the left in `ports`.

**If you already had the single-file version installed**: delete the old `index.html`, upload the contents of `dist/` and replace the compose file with the new one. If your ZimaOS lets you edit the app's YAML, paste the new `docker-compose.yml` there; if not, uninstall the KeebLab app and import it again as in step 2. Nothing is lost, because the site lives in your folder, not inside the container. The old compose file also works, but without the long cache for `assets/` or the precompressed `.gz` files.

**To update the site**: delete the old `assets` folder and `index.html`, upload the new ones and reload. There's no need to restart the container. If you forget to delete `assets`, nothing breaks: the old files just sit there unused.

What the nginx in the compose file does:
- It serves the `.gz` files the build already ships (maximum compression, without using the Zima's CPU). If they're missing, it compresses on the fly.
- Files in `assets/` carry part of their content hash in the name (`app.7794b772fd.js`), so the browser keeps them for a year without asking again: when they change, the name changes.
- `index.html` is revalidated on every visit. If it hasn't changed, the server answers right away with a 304, and if there's a new version you see it immediately.

The loaded version is shown at the top left, under "KeebLab". The single-file `index.html` also works on the server, if you prefer it.

## Repository layout
```
src/index.html     page structure (/*@...*/ markers where the rest is injected)
src/styles.css     styles
src/geometry.js    on-demand geometry and materials
src/mechanics.js   switches, stabilizers and close-up view
src/studio.js      finishes and quality settings
src/viewer.js      point zoom, camera and lighting controls
src/chassis.js     sockets, sliders, feet and custom underside weights
src/bases.js       catalogue base profiles and model-specific details
src/*.webp         viewer previews for the wizard
src/audio.js       local switch synthesis with Web Audio
src/app.js         main app logic (data, 2D, 3D, wizard, tester…)
src/i18n.js        language switch and English translation of the interface
src/i18n-en.json   Spanish → English dictionary (supports {} templates)
vendor/            three.js r147 plus its OrbitControls, RoomEnvironment and SVGLoader extras (MIT)
vendor/fonts/      Geist, Geist Mono and Bricolage Grotesque fonts, subset to Latin (OFL, see README.txt)
build.mjs          minifies with esbuild and generates both versions
dist/              the site for a server: index.html + assets/ (with their .gz); this is what goes on ZimaOS
index.html         the site in a single file, for use on a PC without a server
tests/smoke.py     Playwright smoke tests
docker-compose.yml nginx for ZimaOS
```

## Development
```bash
npm install          # only installs esbuild
npm run build        # builds minified dist/ and index.html
npm run build:dev    # unminified, for debugging
python3 tests/smoke.py                    # tests the single-file version
python3 tests/smoke.py dist/index.html    # and the multi-file one (needs: pip install playwright && playwright install chromium)
```
Adding `?debug` to the URL turns on three.js shader checking (slower).

## Translations
Spanish is the source language: all text is written in Spanish in `src/app.js` and `src/index.html`. In English, `src/i18n.js` translates the page on the fly using the dictionary in `src/i18n-en.json`:
- Each key is the Spanish text and its value is the English text. Keys can contain `{}` for the parts that change (names, prices, numbers): `"{} teclas": "{} keys"`. The value can use `{1}`, `{2}`… to reorder them.
- If a text isn't in the dictionary as-is, it is tried sentence by sentence and in pieces split on ` · `, ` — `, ` + `, `: `… Anything without a translation stays in Spanish.
- Keyboard legends are not translated (the legend language is a separate build setting), and neither is anything inside `data-noi18n`.
- In `dist/` the dictionary is a separate file (`assets/en.*.js`, ~49 KB gzipped) that is only downloaded in English; in the single-file `index.html` it is embedded.

To add or fix a translation, edit `src/i18n-en.json` and run `npm run build` again.

## Performance
- three.js and its extras are only compiled when you open the 3D view. In `dist/` they also live in a separate file that isn't even downloaded until then. While it arrives, the 3D view shows "Loading 3D…", and if the connection fails it warns you and stays in 2D. In the single-file `index.html` they are embedded as text.
- In `dist/` resources are named by content and cached for a year: on return visits only `index.html` (8 KB gzipped) is revalidated.
- In 3D the hidden 2D keyboard isn't redrawn, and dragging colors or sliders batches the changes into one render per frame.
- The previous 3D scene is released after the new one is drawn, so shaders are reused instead of recompiled on every change. The plate shadow and the contact shadow are cached.
- Adaptive resolution: if the GPU can't keep up while you rotate the camera, the resolution drops and recovers when you let go.
- Fonts are bundled (subset to Latin and to the weights in use, ~62 KB in total) and load without blocking the first paint; in `dist/` they're preloaded and cached for a year.
- The gradient-and-grain background is a fixed layer behind everything. It used to be a blended layer on top of the page, which forced the whole screen to repaint on every 3D frame.

## Features
- **v42 · English**: the site and the README are now also in English, with an ES / EN switch (remembered in the browser; your build is kept when you switch). In English, dates and decimals use English formatting and a new keyboard starts as ANSI with US legends.
- **v41 · visual polish, fully offline**: new fonts bundled into the site (Geist for the interface and legends, Bricolage Grotesque for headings and Geist Mono for labels), so it looks the same with or without a connection and no external server is ever contacted. The emojis in the top bar, the mobile navigation and the buttons are now SVG icons (Lucide) that look the same on Windows, Mac, Android and iPhone. Tabular figures in prices, the open accordion is marked with a colored bar, and the auto-rotate icon spins. Exported PNGs use the same typeface as the site, and long spec lines (price, feel…) wrap instead of overlapping.
- **v40.1**: in the comparator, the A/B selectors and tabs always stay visible at the top (only the content scrolls). "Size" has a color legend, and each dimension is labeled with its keyboard's name.
- **v40 · keyboard comparator** (⚖ Compare button in the top bar):
  - **What you can compare**: your current build, your saved builds, any of the 78 stock keyboards or the 50 kits, mixed however you like.
  - **True-scale size, EloShapes style**:
    - Overlaid silhouettes in top, side and front view on a 10 mm grid, with each keyboard's measurements.
    - They can be aligned by the center or by the front corner.
    - Spec-sheet measurements are used where available; otherwise they're estimated from the 3D model, and it says which is which.
  - **Side-by-side spec sheet**:
    - Price, layout, dimensions, weight, height and typing angle, mounting, switches and technology (mechanical, magnetic or optical).
    - Hot-swap (3 or 5 pin, magnetic or soldered), firmware and software (QMK/VIA or the brand's own app), whether it can be configured from the browser, connectivity, polling rate, battery and RGB.
    - A ✓/✕ feature summary with linked sources. The best value in each row is shown in green.
  - **Estimated comfort** (out of 10): it takes into account the height you type at (front lip + bottom-row keycap), the real typing angle, the mounting style, the switch force and the wrist rest. Every point added or taken away is explained.
  - **Both in 3D**: side by side at the same scale, with their fronts aligned and a stripe in each one's color in front.
  - **Spec sheets for all 78 stock keyboards**, taken from official spec sheets and reviews or from each brand's general data. Anything that couldn't be confirmed is shown as "no data".
  - Fixed the ATK Edge 75 HE price text, which still said 270 €.
- **v39**:
  - **Studio lighting for reflections**: the generic environment is replaced by a photo studio with a large window overhead, side strips (one warm, one cool), a back light and a front fill. Chamfers, the knob and the keycaps get long highlights like in product photos.
  - **Anodized aluminum** with a sealed oxide layer (a soft sheen over the metal): dark cases no longer look flat.
  - **Baked ambient occlusion** on the case: it darkens where it touches the desk and at the bottom of the key well.
  - **GravaStar Mercury rebuilt**: raised ribs blended into the sides and front (they used to look like loose cables) and sturdier claw feet, with a polished joint and the tip resting on the desk.
  - **NuPhy Halo75 V2** with its real dimensions: 21.1 mm high at the front, 32.8 mm at the back and 134.9 mm deep (about 5° of tilt).
  - **Performance**: the translucent base of the Halo design no longer uses transmission (saving an extra render pass), and on phones the pixel ratio is capped at 2×.
  - All 78 keyboards and 50 kits checked in 3D and 2D, with no errors.
- **v38**:
  - **Cases modeled from their profile**: the outline is swept along the real side profile, with a chamfered bottom edge, the wall, the seam between top and bottom case, a chamfer or fillet on top and a bevel around the key well. Edges stay crisp where a machined case has them.
  - **Case designs** ("Case design" selector, also available for your own keyboard):
    - Two pieces with a seam (Keychron Q, GMMK Pro, ATK Edge 75).
    - Evo80: convex fillet, concave fillet between the two pieces, front LED strip, mirror accent with LEDs between the navigation cluster and the arrows, and a battery back in another color.
    - Evo75: raised top frame.
    - Halo: aluminum top and translucent base with the light bar (NuPhy Halo75 V2).
    - Exoskeleton with polished ribs and articulated rear feet (GravaStar Mercury K1 Pro and K1). It's an approximation based on review descriptions.
    - Retro console with mode and volume dials, buttons and a red power LED (8BitDo).
    - Side rails with machined windows and a separate cover for the F row (IQUNIX EZ80).
  - **Polished (diamond-cut) chamfer** in the edge selector, and a **color for the base or back piece**.
  - **3D loading**: legend textures are reused between rebuilds. Changing a color or the case went from ~100 ms to ~15–30 ms. Off-screen legends free their GPU memory, and a leak in backlit legend textures is fixed.
  - **On phones or devices with ≤ 4 GB of memory**, lighter-resolution shadows and legends.
  - Tighter **framing** of the keyboard, and the ATK Edge 75 HE price fixed (161.95 € at ATK's European store).
- **v37**: the site is published as several files (`dist/`) for servers, with long caching, precompressed `.gz` files and three.js on demand; the single-file version is kept for PCs. See "Hosting it on ZimaOS".
- **v36**:
  - **11 new assembled keyboards** (78 in total): GravaStar Mercury K1 Pro and Mercury K1, ATK 68 V2, ATK RS6 Ultra and ATK Edge 75 HE, 8BitDo Retro Mechanical Keyboard and Retro 108, Qwertykeys Evo80, Evoworks Evo75, IQUNIX EZ80 and ZX75.
  - **Tofu-style standalone cases** (50 kits): Tofu60 Redux V2 and Tofu60 3.0, plus a breakdown for the Tofu60/65 2.0. These show a **case only** notice: the PCB and plate are bought separately, and the total price already includes them (case + PCB + plate), also in the shopping list.
  - **19 new switches** (194 in total): Gateron Optical Red, Yellow, Silver, White, Black, Brown and Blue (KS-15; only for optical PCBs, and the wizard and random mode never put them on MX PCBs); Akko Creamy Yellow, Creamy Purple, Piano and Crystal Silver U1; Gateron Baby Raccoon 2.0, Plus, Snowy Yellow, Snowy Pink and Snowy Silver, Magnetic Jade Silent, Magnetic Jade Attraction and Black Lotus HE. Prices for 25 switches rechecked in EU stores.
  - **Real GMK prices**: each GMK set shows its original price (in store if it's still on sale or, if it was a group buy, the approximate resale price according to Milktooth) and, in brackets, what a PBT clone costs on AliExpress. The spec sheet and the total show both options.
  - **3D desk**: the "Wooden desk", "Dark walnut desk", "White marble", "Black desk mat", "Table green" and "Bright studio" backgrounds put a real surface under the keyboard (procedural texture that receives the shadow and fades into the background).
  - **100% keyboards**: the gap above the numpad is no longer empty; it has the LED panel (Num Lock, Caps Lock, Scroll Lock) in 2D and 3D.
- **v35**:
  - **36 new switches** (175 in total) from Akko, HMX, Durock, Keygeek, Huano, Cherry, Gateron and Outemu, including the best sellers of 2026. Specs from kbd.news spec sheets and official stores.
  - **Where to buy**: the spec sheet lists every part of the build (keyboard or kit, switches, keycaps, stabs) with search buttons for Amazon.es and AliExpress; also on each kit card and on the chosen switch. These are searches, not affiliate links.
  - **New color customizer**: a preview with sample keys, editable hex codes, the WCAG contrast of each legend with a one-click fix (keeping the hue), swap alphas/mods, invert, undo, eyedropper (Chrome/Edge), recent colors and a palette generator from one color (monochrome, complementary, analogous, triad, split complementary, pastel, dark and retro) or at random.
  - **Remodeled switches and stabs**: MX housing with a straight skirt and chamfered roof, side latch windows, a frosted LED window, a stem with rounded edges and an MX cross at real size (4 mm, 1.17/1.31 mm arms) and a 7-coil spring in clear housings. Stabs with a real-size housing, a slider on the key's axis with its cross, and a U-shaped wire with smooth bends that runs behind and, for screw-in ones, under the plate.
  - **Animations**: each switch drops in as one piece and "clicks" into place; keycaps come down slightly tilted and settle with a wobble; the assembly no longer stops if the scene is rebuilt halfway. In 3D you can **press keys** with a click or by typing on your real keyboard: the chosen switch travels down and springs back (with the stem, the spring and the stab sliders).
  - **Recommendations**: the wizard scores color (case and keycaps), use of the budget, feel, best-selling and verified switches and kit quality (gasket, aluminum). It also looks at each keyboard's stock colors, avoids repeating brands and explains why it recommends each option. For your own build it picks a specific keycap set with a price that matches the case. **Random mode** now builds sensible setups: keycap set → a matching case (or a real kit from the catalog in its best color) → a popular switch with a matching stem → profile, accents and material with realistic weights.
- **Animated 3D assembly (v33)**: when you change keyboard (brand, kit, size, random build or wizard) you first see the empty case, then the switches and stabs placed row by row (1–3 s depending on size), then the keycaps the same way. When only the keycaps change, you see the new keycaps going onto the switches. The first time you open the 3D view it is assembled too.
- **Seamless transitions (v32)**: any change in 3D crossfades from the previous frame instead of switching abruptly; in 2D the previous drawing fades out over the new one. **More realism on every keyboard**: switches are visible between keycaps, the plate has soft contact shadows and the keyboard casts a tight shadow on the desk.
- **Motion (v31)**: staggered page entrance, smoothly opening accordions, keys dropping into place when you change keyboard or keycap set, an eased 3D camera, and the wizard and notices with a springy entrance. They're turned off if the system has "reduce motion" enabled.
- **Keyboard tester** (⌨ Test keyboard button, or directly at `http://IP:1707/?probar`): plug in your keyboard and press every key. It shows which ones work (green), which are missing, which **double-press** (chatter, in orange), how many keys it reads at once (rollover) and a log with each key's code and how long it was held. Choose the size, ISO/ANSI and language to match yours; Fn is shown as undetectable, and the knob is marked if it sends volume.
- **Wizard** (shown on the first visit and with the 🧭 Wizard button): "What do you want to do today?" → browse a ready-made build or make your own; then budget, colors and tactile/linear, and it sets up the keyboard (or gives you 3 options) without going over budget. For your own build it adds up kit + switches + stabs + approximate keycaps.
- Sizes: 100%, TKL, 75%, 65%, 60%, 40%, **65/75%/TKL/96% + knob**, **75% + screen** (Ajazz AK820 Pro / Yunzii AL80 style) and **98% + screen**, with a metal knob. The screen can show a clock, the build's name, your own image or be off · ISO/ANSI · Spanish or English legends (UK on ISO, US on ANSI) · **Japanese sublegends** (hiragana in JIS positions): Latin + kana or kana only, in 2D and 3D, with a bundled Japanese font (a subset of Noto Sans CJK JP, OFL licence) and its own color for the kana.
- Case: material/finish + 16 colors or a custom one.
- **194 switches** to build with, with filters by type and brand and a search box; verified ones are marked ✓. Proprietary switches from commercial brands (Razer, Logitech, Corsair, SteelSeries…) only come fitted to their keyboard. **Compatibility**: each keyboard has its own PCB (mechanical MX, magnetic Hall effect, proprietary optical or EC) and only lets you choose switches that work on it. A **🔊 Sound** button lets you hear each switch on YouTube.
- **Stabs**: screw-in, clip-in or plate-mount, with an explanation of each type and how many the layout needs (2u and spacebar). In the Switches view you can see the screws or the plate mounting. Stab models with an average price: Durock V2, TX AP, C³ Equalz V3, Owlab V3, WS V3.1, Gateron Ink, GMK, Zeal V2, Akko, Cherry, Everglide Panda V3 and Gateron plate-mount V2.
- **78 brand keyboards** (Krom, Tempest, Trust, MonsGeek, NuPhy, Yunzii, Glorious, Akko, Corsair, Razer, Logitech, Mars Gaming, Newskill, Redragon, Keychron, Ajazz, Ducky, HyperX, SteelSeries, Wooting, ASUS ROG, Epomaker, AULA, Royal Kludge, Leopold, Varmilo, GravaStar, ATK, 8BitDo, IQUNIX…) to load and modify. Those sold in several colors offer a **Stock color** choice. Each one loads its stock keycaps (colors, accent keys like Keychron's orange Esc or NuPhy's red Enter, PBT/ABS, backlit or printed legends, profile) and the defining features of its case: floating keys, media keys with a knob, side lights, wrist rest, lighting type. Colors are approximated from official spec sheets, stores and reviews.
- **50 barebone kits** with all their data (layout, material and finish, colors, mounting, plates, PCB, connectivity and battery, firmware, angle and weight, stabs, foams and approximate price, with links to the sources). "Build this kit" changes the case, layout, color and stabs and keeps your switches and keycaps.
- **Prices in euros** (Nov 2026, VAT included, Spanish/EU stores; "~" = estimated from the series): price per switch and for the total the layout needs, brand keyboards, kits and stab sets. The spec sheet works out the **approximate build price without keycaps**.
- **Screens where they belong**: under the knob (Yunzii AL80), key-sized next to the arrows (Ajazz AK820 Pro), knob + screen (ROG Azoth), a separate TV on top (Epomaker RT100), TKL with a screen (Apex Pro TKL, GMK87, QK80 MK2…).
- **Mobile interface**: switches on automatically on phones. A bottom bar with Brands, Kits, Keyboard, Case, Switches, Keycaps and Artisans; each opens a sheet that slides up from the bottom, and the keyboard stays visible at the top so you can see changes instantly and paint keys with your finger.
- **Fits any screen**, from phones to 4K; the 3D view renders at up to 2.5× resolution and the 3D PNG is exported at up to ~36 MP.
- **Realistic details** (Case → Realistic details): badge, USB-C port, rear switches, rear weight, status LEDs, edges, real front height and angle. Brand logos are not reproduced.
- **.keeblab files**: save the build to a file (with your artisan and screen photos) and open it or drag it onto the site to share it.
- Optional **RGB** in rainbow, per row or a single color; with an acrylic or polycarbonate case you can see the switches, plate, PCB and LED strip inside.
- **Legends**: in the corner, top-centered, centered or on the front face; printed or backlit. PBT (matte) or ABS (glossy) keycaps.
- **Keycap sets**: GMK-style sets (colors approximate), basics, 44 AliExpress-style sets (original designs, no logos or characters), **My sets** saved in the browser, and **set from a photo** (upload or paste a photo and click on its colors). Plus hand-made **gradients and patterns**, pudding and jelly materials and the MOA profile.
- **Artisans**: 19 1u designs and 9 long ones for the spacebar, shifts, Enter or Backspace, placed with the brush and sculpted in resin in 3D, plus **resin artisans** with the design encapsulated inside and a selectable resin color. You can also upload a photo of your own artisan.
- **Single-keycap brush**: paint specific keys with their own color or legend, in 2D or 3D.
- **Profiles with real measurements** per row (Cherry, OEM, SA, MT3, KAT, XDA, DSA; OSA, KSA and MDA approximated), with a side view in the panel.
- **3D mode**: auto-framing, Front/Side/Top/3/4 views, auto-rotate, press keys with the mouse or your real keyboard, and "Export PNG" with the spec sheet. It only redraws when something changes.
- **Copy link**: the URL contains the full build, so whoever opens it sees exactly the same thing.
- **Export PNG** with the spec sheet underneath · **Present** mode · saved builds.

Note: links with your local IP only work inside your network, unless you expose the server (Tailscale, Cloudflare Tunnel…).
Switch forces and travel are approximate: every manufacturer measures differently (actuation vs. bottom-out).
