# KeebLab

[Español](README.es.md) · **English** · [Download the offline app](https://github.com/Kaleibs/Keeblab/raw/refs/heads/main/index.html) · [Watch the sound demo](docs/media/keeblab-switches.mp4)

See the [novelty keycap audit](docs/novelties.md) for source kits, editions, and original vs. reproduction differences.

Design a mechanical keyboard in 2D, inspect it in 3D and compare two builds before buying parts. Start with a budget, pick a prebuilt keyboard or put together a custom build.

**239 prebuilt keyboards · 729 factory configurations · 75 kits and cases · 515 switches**

## Compact Hall effect keyboards

Search **Build** for QK60 HE, BH65, Kafka HE or Hummingbird68. Choose a factory configuration, then open **3D → Switches → Detail**. The [case inventory](docs/catalogo-carcasas.md) links to the references for each board.

## What changed on 21 December 2026

97 cases use reference dimensions. Another 10 retain earlier model adjustments and 11 use generic dimensions. The [variant inventory](docs/stock.md) lists colors, materials, legends and sculpted profiles. See [model references](docs/referencias2.md) and [test results](docs/segunda-pasada.md).

[Per-event recordings, thin bezels and new shapes](docs/tercera-pasada.md)

| Yunzii QL75 | Akko 5075 V5 TMR |
|---|---|
| ![QL75](docs/ql75.jpg) | ![5075 TMR](docs/tmr.jpg) |

| Yunzii AL71 Silver | Weikav EG75 White / Orange |
|---|---|
| ![AL71](docs/al71-pass2.jpg) | ![EG75](docs/eg75-pass2.jpg) |
| Pudding with RGB · [lights off](docs/off-pass2.jpg) | Sculpted artisans: resin, hand painted and 3D printed |
| ![Pudding](docs/pudding-pass2.jpg) | ![Artisans](docs/artisans.jpg) |

Listen to [six switches in the same build](vendor/audio/Studio-ASA.wav) or [compare the Cherry PBT samples with the simulation](vendor/audio/Cherry-PBT-AB.wav). Each group plays the recorded press and release followed by their simulated counterparts. Levels are matched for timbre comparisons.

## Hear and see each keystroke

[![Cherry MX Red switches and Backspace stabilizers in Detail view. Click to open the video with sound.](docs/screenshots/studio-sound.png)](docs/media/keeblab-switches.mp4)

**[Watch with sound · 12 seconds · MP4](docs/media/keeblab-switches.mp4)**

The demo repeats the same keystrokes with the keycaps on and off. Listen to the **MX Red** at the start, the **MX Brown** at 4 seconds and the **MX Blue** at 8 seconds.

Open **3D → Switches → Detail** and turn on **Sound**. Type on a physical keyboard or tap a switch to see it travel down and spring back up. You can also select **Listen** on a switch card or enable sound in the keyboard tester.

The engine combines 33 Cherry key presses with 19 switch banks and 8 material-specific banks for presses and releases. The switch card labels recordings and simulations. For example, the Razer Green sample was recorded on a BlackWidow Elite. The Yunzii AL80 and Akko 5075B Plus use modeled sound. [Sources and licenses](vendor/audio/README.md).

**Type a phrase** makes the keyboard type by itself, with spaces, a correction and Enter, so you can compare switches with the same text. **Listening position** lets you hear it on the desk you picked (wood, stone, metal or a mat), up close, or in a room.

[Compare Cherry, XDA and SA](vendor/audio/Cherry-XDA-SA.wav) on the same simulated Akko 5075B Plus. The three sections start at 0, 3 and 6 seconds. Each plays two regular strikes, Space, ANSI Enter, ISO Enter and Backspace. [Reference videos and variants](vendor/audio/REFERENCES.md) · [Audio checks](vendor/audio/PROGRESS.md).

Open **Switches → Use my own recording**. Choose regular keys, Space, ANSI Enter, ISO Enter or Backspace. Load the press and release separately, then listen to the pair. Each clip stays on this device for that keyboard and switch. Remove either event to restore its built-in sound.

[Listen to six switches in sequence · MP3](docs/keeblab-switches.mp3) plays MX Red, MX Brown, MX Blue, Oil King, Box Jade and MX Silent Red in that order.

## Watch the parts fit together

| Switches | Keycaps |
| --- | --- |
| ![MX Red switches settling into the plate in a diagonal wave](docs/media/switches.gif) | ![Bento keycaps dropping onto the switches and settling into place](docs/media/keycaps.gif) |

Pick a different set in **Keycaps** to see it drop into place. In **Switches** view, changing switches or stabilizers animates just the parts you replaced. The GIFs play at half speed. The app respects the system setting for reduced motion.

Under **Keyboard → Assembly animation**, select **On** to allow assembly even when the system requests reduced motion. **Replay** runs it again. The default follows your system preferences.

## Compare two keyboards at the same scale

![Keychron Q1 Pro and Qwertykeys Neo60 Core in the 3D comparator with keyboard A selected](docs/screenshots/studio-compare.png)

Compare dimensions, outlines, prices and specifications. In 3D, select **A** or **B** to choose which model responds to your physical keyboard. You can also tap keys directly on either board. The layout adapts to the available space and you can export both keyboards in one PNG.

## Studio mode

- **Framing.** Scroll or pinch to zoom into a specific area. Double-click or double-tap to center a detail. Use the frame button to see the whole board again.
- **Lighting.** Start with [Studio, Sunset or Neon](docs/screenshots/studio-lighting.png). Adjust direction, elevation, intensity, fill, color, warmth and exposure.
- **Case details.** Orbit underneath to see the feet and weight, or choose USB-C to inspect the port. The [reference list](docs/undersides.md) identifies 38 of the 128 catalogue entries without clear imagery of the exact revision. Hardware details are visual estimates.
- **Quality.** Studio adds fine surface grain, sharper shadows and light spill between keys. Try Lite if rotation stutters. Quality and lighting preferences stay on your device.

## Design, test and share

- Combine layouts from 40% to full size, ISO or ANSI, keycap profiles and case finishes. Paint individual keys, edit legends or create a palette from a photo.
- Open the tester with `?probar` to check your physical keyboard for missed keys and possible double presses.
- Save builds locally, share a link or export a `.keeblab` file to include your own images. Links to a local IP only work from a network that can reach the server.
- Prices in euros are estimates for Spain and the EU. Shopping searches and external videos require internet access.

The app works on phones and desktops. Select **ES / EN** or use `?lang=es` or `?lang=en` in the URL. The language of the key legends is a separate setting.

<details>
<summary>Catalog and customization options</summary>

- **Keyboard tester** (⌨ Test keyboard button, or directly at `http://IP:1707/?probar`): plug in your keyboard and press every key. It shows which ones work (green), which are missing, which **double-press** (chatter, in orange), how many keys it reads at once (rollover) and a log with each key's code and how long it was held. Choose the size, ISO/ANSI and language to match yours; Fn is shown as undetectable, and the knob is marked if it sends volume.
- **Wizard** (shown on the first visit and with the 🧭 Wizard button): "What do you want to do today?" → browse a ready-made build or make your own; then budget, colors and tactile/linear, and it sets up the keyboard (or gives you 3 options) without going over budget. For your own build it adds up kit + switches + stabs + approximate keycaps.
- Sizes: 100%, TKL, 75%, 65%, 60%, 40%, **65/75%/TKL/96% + knob**, **75% + screen** (Ajazz AK820 Pro / Yunzii AL80 style) and **98% + screen**, with a metal knob. The screen can show a clock, the build's name, your own image or be off · ISO/ANSI · Spanish or English legends (UK on ISO, US on ANSI) · **Japanese sublegends** (hiragana in JIS positions): Latin + kana or kana only, in 2D and 3D, with a bundled Japanese font (a subset of Noto Sans CJK JP, OFL licence) and its own color for the kana.
- Case: material/finish + 16 colors or a custom one.
- **515 switches** to build with, with filters by type and brand and a search box; verified ones are marked ✓. Proprietary switches from commercial brands (Razer, Logitech, Corsair, SteelSeries…) only come fitted to their keyboard. **Compatibility**: each keyboard has its own PCB (mechanical MX, magnetic Hall effect, proprietary optical or EC) and only lets you choose switches that work on it. A **🔊 Sound** button lets you hear each switch on YouTube.
- **Stabs**: screw-in, clip-in, plate-mount, Costar, top-mount and low-profile, with an explanation of each type and how many the layout needs (2u and spacebar). In the Switches view you can see the screws or the plate mounting. Stab models with an average price: Durock V2, TX AP, C³ Equalz V3, Owlab V3, WS V3.1, Gateron Ink, GMK, Zeal V2, Akko, Cherry, Everglide Panda V3, Gateron plate-mount V2, TX AP Top Clip-in and Long Pole, Consi Studio V3, Swagkeys Knight V4, Staebies V2.1, Unikeys × Maiz, Neo, FL CMMK, Kailh Choc V2, Gateron Low Profile and Costar ([sources, in Spanish](docs/switches-y-stabs-2026.md)).
- **239 brand keyboards** (Krom, Tempest, Trust, MonsGeek, NuPhy, Yunzii, Glorious, Akko, Corsair, Razer, Logitech, Mars Gaming, Newskill, Redragon, Keychron, Ajazz, Ducky, HyperX, SteelSeries, Wooting, ASUS ROG, Epomaker, AULA, Royal Kludge, Leopold, Varmilo, GravaStar, ATK, 8BitDo, IQUNIX, HHKB, Realforce, Lofree, MCHOSE, Lemokey, Wobkey, Filco, Vortex, Luminkey…) to load and modify. Those sold in several colors offer a **Stock color** choice. Each one loads its stock keycaps (colors, accent keys like Keychron's orange Esc or NuPhy's red Enter, PBT/ABS, backlit or printed legends, profile) and the defining features of its case: floating keys, media keys with a knob, side lights, wrist rest, lighting type. Colors are approximated from official spec sheets, stores and reviews.
- **70 barebone kits** with all their data (layout, material and finish, colors, mounting, plates, PCB, connectivity and battery, firmware, angle and weight, stabs, foams and approximate price, with links to the sources). "Build this kit" changes the case, layout, color and stabs and keeps your switches and keycaps.
- **Set up each keyboard**: all 239 stock keyboards and 70 kits have a "Set up" block with their web configurator, driver, or VIA with its JSON file, by version and layout (ISO/ANSI). These are links to the manufacturers' pages that only open when clicked; if a model has no software or could not be confirmed, it says so. The data lives in `src/drivers.js`.
- **Prices in euros** (Nov 2026, VAT included, Spanish/EU stores; "~" = estimated from the series): price per switch and for the total the layout needs, brand keyboards, kits and stab sets. The spec sheet works out the **approximate build price without keycaps**.
- **Screens where they belong**: vertical in the right-hand column (Yunzii AL80, Chilkey ND75), key-sized next to the arrows (Ajazz AK820 Pro), knob + screen (ROG Azoth), a separate TV on top (Epomaker RT100), TKL with a screen (Apex Pro TKL, GMK87, QK80 MK2…). Screens, knobs, rollers, buttons, dot matrices and touch strips sit recessed in the case and follow each model's shape and finish ([sources and open questions, in Spanish](docs/controles.md)).
- **Mobile interface**: switches on automatically on phones. A bottom bar with Brands, Kits, Keyboard, Case, Switches, Keycaps and Artisans; each opens a sheet that slides up from the bottom, and the keyboard stays visible at the top so you can see changes instantly and paint keys with your finger.
- **Resolution.** Studio can render at up to 2.75× for the viewer and about 24 MP for PNG exports, depending on the GPU and window size.
- **Realistic details** (Case → Realistic details): badge, USB-C port, rear switches, rear weight, status LEDs, edges, real front height and angle. Brand logos are not reproduced.
- **.keeblab files**: save the build to a file (with your artisan and screen photos) and open it or drag it onto the site to share it.
- Optional **RGB** in rainbow, per row or a single color; with an acrylic or polycarbonate case you can see the switches, plate, PCB and LED strip inside.
- **Legends**: in the corner, top-centered, centered or on the front face; printed or backlit. PBT (matte) or ABS (glossy) keycaps.
- **Keycap sets**: GMK-style sets (colors approximate), basics, 44 AliExpress-style sets (original designs, no logos or characters), **My sets** saved in the browser, and **set from a photo** (upload or paste a photo and click on its colors). Plus hand-made **gradients and patterns**, pudding and jelly materials and the MOA profile.
- **Artisans** (74): 35 **3D-printed figures** with visible layer lines (rubber duck, capybara, flexi dragon, axolotl, calibration boat, moai, D20, ramen bowl, arcade cabinet, trap chest, Christmas tree…), 19 hand-painted pieces that sit on the keycap, 7 in clear resin and 9 long resin scenes for the spacebar, shifts, Enter or Backspace, plus 4 designs printed on the cap. Every figure is a sculpted volume. In Studio quality the resin refracts what is inside it. You choose the resin or keycap color, and 2D, the picker and the PNG use photos of the same models. You can also upload a photo of your own artisan.
- **Single-keycap brush**: paint specific keys with their own color or legend, in 2D or 3D.
- **Profiles with real measurements** per row (Cherry, OEM, SA, MT3, KAT, XDA, DSA; OSA, KSA and MDA approximated), with a side view in the panel.
- **3D mode**: auto-framing, Front/Side/Top/3/4 views, auto-rotate, press keys with the mouse or your real keyboard, and "Export PNG" with the spec sheet. It only redraws when something changes.
- **Copy link**: the URL contains the full build, so whoever opens it sees exactly the same thing.
- **Export PNG** with the spec sheet underneath · **Present** mode · saved builds.

Note: links with your local IP only work inside your network, unless you expose the server (Tailscale, Cloudflare Tunnel…).
Switch forces and travel are approximate: every manufacturer measures differently (actuation vs. bottom-out).

</details>

<details>
<summary>More screenshots of the app</summary>

![Keyboard with Night Sakura keycaps](docs/screenshots/app-3d.png)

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

</details>

## Using it on your PC

Download `index.html` (the single-file one at the repo root) and open it with a double click. That's it.

## Hosting it on ZimaOS

1. With the ZimaOS **Files** app, create the folder `/DATA/AppData/keeblab` and upload **the contents** of `dist/` there: `index.html`, `index.html.gz` and the whole `assets` folder. You should end up with `/DATA/AppData/keeblab/index.html` and `/DATA/AppData/keeblab/assets/…`, not `/DATA/AppData/keeblab/dist/…`.
2. In the dashboard: **App Store → "+" (top right) → Install a customized app → Import**, and paste the contents of `docker-compose.yml`.
3. Install. It will be at `http://ZIMA-IP:1707`.

If port 1707 is taken, change the number on the left in `ports`.

**If you already had the single-file version installed**: delete the old `index.html`, upload the contents of `dist/` and replace the compose file with the new one. If your ZimaOS lets you edit the app's YAML, paste the new `docker-compose.yml` there; if not, uninstall the KeebLab app and import it again as in step 2. Nothing is lost, because the site lives in your folder, not inside the container. The old compose file also works, but without the long cache for `assets/` or the precompressed `.gz` files.

**To update the site**, upload new files from `dist/assets/` first. Then replace both `index.html` and `index.html.gz` from the same `dist/` build. Reload and verify the site before removing unused assets. The container can keep running.

What the nginx in the compose file does:
- It serves the `.gz` files the build already ships (maximum compression, without using the Zima's CPU). If they're missing, it compresses on the fly.
- Files in `assets/` carry part of their content hash in the name (`app.7794b772fd.js`), so the browser keeps them for a year without asking again: when they change, the name changes.
- `index.html` is revalidated on every visit. If it hasn't changed, the server answers right away with a 304, and if there's a new version you see it immediately.

## Repository layout

```
src/index.html     page structure (/*@...*/ markers where the rest is injected)
src/styles.css     styles
src/geometry.js    on-demand geometry and materials
src/controls.js    each model's screens, knobs and buttons, and their 2D drawing
src/controls3d.js  the same parts in 3D
src/mechanics.js   switches, stabilizers and close-up view
src/studio.js      finishes and quality settings
src/viewer.js      point zoom, camera and lighting controls
src/render3d.js    HDR pipeline, LED glow and progressive refinement
src/sculptor.js    turns distance fields into artisan meshes (runs in worker threads)
src/sculpt3d.js    artisan materials and keycaps
src/artisans3d.js  the artisan figures
src/artisans.js    artisan catalogue and 2D drawing
src/chassis.js     sockets, sliders, feet and custom underside weights
src/bases.js       catalogue base profiles and model-specific details
src/*.webp         viewer previews for the wizard
src/audio.js       sample playback and synthesis using Web Audio
src/listening.js   desk, room and test phrase for listening
src/parts-2026.js  2026 switches, housing colours and stabilizers
src/parts-2027.js  281 switches added in January 2027, with the housing colours from their photos
src/app.js         main app logic (data, 2D, 3D, wizard, tester…)
src/i18n.js        language switch and English translation of the interface
src/i18n-en.json   Spanish → English dictionary (supports {} templates)
vendor/            three.js r147 plus its OrbitControls and RoomEnvironment extras (MIT)
vendor/audio/      sample bank and MIT license
vendor/fonts/      Geist, Geist Mono and Bricolage Grotesque fonts, subset to Latin (OFL, see README.txt)
build.mjs          minifies with esbuild and generates both versions
dist/              the site for a server: index.html + assets/ (with their .gz); this is what goes on ZimaOS
index.html         the site in a single file, for use on a PC without a server
tests/smoke.py     Playwright smoke tests
tests/qa.py        Playwright regression tests
tests/*.js         model and assembly checks
docs/media/        sound demo and assembly GIFs
docker-compose.yml nginx for ZimaOS
```

## Development

Use Node.js 22 and Python 3.12 to match GitHub Actions.

```bash
npm ci
npm run build
python3 -m pip install playwright
python3 -m playwright install chromium
python3 tests/smoke.py index.html
python3 tests/smoke.py dist/index.html
python3 tests/qa.py index.html
python3 tests/qa.py dist/index.html
```

For debugging, run `npm run build:dev` and add `?debug` to the URL to check shaders. Run `npm run build` again before publishing.

## Performance

The [dist/](dist/) server build loads about **256 KB compressed** for the Spanish editor, plus the monospace font when needed. Assets use content hashes for caching. The browser revalidates `index.html` (14 KB compressed) on each visit.

| Resource | Loaded when | Approx. size |
| --- | --- | ---: |
| Wizard images | Opening the wizard | 32 KB |
| Translation | Using English | 63 KB |
| Three.js and geometry | Opening 3D | 188 KB |
| Audio samples | Enabling sound | 495 KB |
| Japanese glyphs | Used in a build | 13 KB |

The viewer stops drawing when the scene is still. If the GPU struggles, it lowers resolution during movement and restores detail once the view settles. The single-file build bundles the assets for offline use.

## Translations

Spanish is the source language: all text is written in Spanish in `src/app.js` and `src/index.html`. In English, `src/i18n.js` translates the page on the fly using the dictionary in `src/i18n-en.json`:
- Each key is the Spanish text and its value is the English text. Keys can contain `{}` for the parts that change (names, prices, numbers): `"{} teclas": "{} keys"`. The value can use `{1}`, `{2}`… to reorder them.
- If a text isn't in the dictionary as-is, it is tried sentence by sentence and in pieces split on ` · `, ` — `, ` + `, `: `… Anything without a translation stays in Spanish.
- Keyboard legends are not translated (the legend language is a separate build setting), and neither is anything inside `data-noi18n`.
- In `dist/` the dictionary is a separate file (`assets/en.*.js`, ~63 KB gzipped) that is only downloaded in English; in the single-file `index.html` it is embedded.

To add or fix a translation, edit `src/i18n-en.json` and run `npm run build` again.

<details>
<summary>Earlier releases</summary>

- **Switches, stabilizers and sound (December 2026)**: 32 new switches (22 from HMX), two-tone and tinted housings, three more stabilizer types (Costar, top-mount and low-profile) and 11 models. Two recorded Everglide switches, silent switches based on a silent recording, short-travel linears with their sharper landing, a distinct noise for each stabilizer, and the desk you picked is now audible.
- **Dec 2026 · community boards and kits**: 38 new prebuilt keyboards and 18 new kits, each with its layout, colors, switches, published size, price and driver. New brands include HHKB, Realforce, Lofree, Lemokey, Wobkey, MCHOSE, Filco, Vortex, Geon, Wind Studio and Smith + Rune. HHKB layout, F-row-less TKL, split spacebar and pointing stick are also supported.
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

</details>
