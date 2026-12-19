# KeebLab audio

A sample identifies the switch or family in the recording. It is not a measurement of every keyboard equipped with it. YouTube references open externally and are never sampled or downloaded by KeebLab.

[Listening references by board and switch](REFERENCES.md) · [Test results and next steps](PROGRESS.md) · [Cherry / XDA / SA simulated comparison](Cherry-XDA-SA.wav) · [Rendered comparisons](comparativas/README.md)

The cap model uses damped modes and decay at the original switch playback speed. Level matching is relative to each individual strike. The two Enter shapes share an underlying strike with different modeled bodies. Other stabilized keys use their own slots or a regular strike. Releases use separate clips where available and synthesis otherwise.

### Acoustic engine v2 (2026-12-17)

Every factor below changes the rendered buffer on its own and is covered by [tests/acoustics.py](../../tests/acoustics.py). It presses keys in the 3D view (keyboard and mouse), records what the app actually plays and checks the direction of each change (spectral centroid, band energy, decay time, level), not just that two sounds differ. All values are listening approximations derived from published build specs and comparison videos, not measurements.

- **Switch.** Top housing, bottom housing and stem material (nylon, PA12, PC, POK, INK, POM, UHMW/PE; sourced for 27 switches) shape low mids at 520 Hz and the treble shelf from 3 kHz; box stems are tighter and brighter. Pitch is now limited to about ±6 % so switches sharing a recording differ in spectrum, not only in pitch. Silent, linear, tactile and clicky keep their natural level gaps (silent ≥ 8 dB quieter, clicky louder). Spring, lubrication (none, factory, hand-lubed) and tactile bump timing are modeled separately. A recording of the exact switch is never recolored by its housing.
- **Build.** Plate (steel, aluminium, brass, carbon fibre, FR4, PC, POM, plateless), mount (tray, integrated, top, O-ring, gasket, leaf spring), foam (0–3 layers), case material and size. Each prebuilt board has a stock build in `BOARD_BUILD` (verified or estimated by product class); kits use their own spec sheet. Users can override plate, mount, foam, switch lube and stabilizer lube in *Build acoustics*; the choice is stored in share links.
- **Key position.** Edge, middle and centre zones change cavity depth and decay (strongest on tray mounts), and live playback pans by column.
- **Wide keys.** Space, Enter ANSI/ISO, Backspace, Shift and numpad keys get mass-dependent body, a low shelf scaled by keycap area relative to the recorded key, and stabilizer wire contacts; dry stabilizers add wire bounces, lubed ones attenuate the recorded rattle.
- **Keycaps.** Profile modes plus material (PBT, ABS, pudding, jelly).
- **Takes.** Each take varies level by about ±6 % and onset by ±0.15 ms. Synthetic contacts are aligned to the measured onset of the recording, so there is no double attack.

[Comparisons](comparativas/README.md) are recorded by typing in the 3D view with `python tests/render_comparisons.py index.html --before before.html`. They are KeebLab's simulation, not recordings of the named keyboards.

## Sources and credits

- **Keyboard sounds from Mechvibes (https://mechvibes.com)** by Hai Nguyen. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see the [upstream pack license](https://github.com/hainguyents13/mechvibes/blob/main/soundpacks/LICENSE). The 33 Cherry MX Red, Brown and Blue ABS presses came via [Clacketier 0.1.0](https://www.npmjs.com/package/clacketier/v/0.1.0). [Original notice](LICENSE.txt). Cut, faded, normalized and converted to mono. Each clip in `cherry.pcm` has a little-endian 16-bit sample count followed by 44.1 kHz mono PCM16.
- [Thomas Lai, kbsim](https://github.com/tplai/kbsim/tree/ba103f3b0afa9dab80447aa2e7e2ed80b6bd80e4/src/assets/audio), [MIT](LICENSE.txt). Alpaca, Black Ink, Red Ink, Cream, MX Black, MX Brown, MX Blue, Holy Panda, Box Navy, Topre and Turquoise Tealios. Recorded returns and wide keys are used where available.
- [Razer Green on BlackWidow Elite by Akira](https://github.com/sahaj-b/wayvibes/tree/ff2042eef16c94bda6b14d6f87dc9287ab75bcf3/soundpacks/Razer%20Green%20%28Blackwidow%20Elite%29%20-%20Akira), [SteelSeries Apex Pro TKL V2 by Akira](https://github.com/nathan-fiscaletti/keyboardsounds/tree/6785c7ac17b9f4db1f3d7f3d1d87a23067944517/keyboardsounds/profiles/apex-pro-tkl-v2) and [Akko Lavenders from Monkeytype via LeanType](https://github.com/LeanBitLab/LeanType-SoundPacks/tree/755459e08b2353e98afe1863819a699df96c3f32/packs/akko-lavenders). These audio assets and their adapted samples are distributed under [GPL-3.0](GPL-3.0.txt). The Razer Green recording is a switch reference for BlackWidow V3. The Akko Lavender sample is not a recording of a Cream Yellow keyboard.
- [Josh Comeau, button-sounds](https://github.com/joshwcomeau/button-sounds/tree/0bd72bd34e58ad6a7f2c1d4f2e42102b6bc62802/package/audio), [MIT](LICENSE.txt) (the license covers the audio files, see the repository's `docs/raw-audio-files.md`). Recorded by the author with a Zoom H4 in a treated room: Leobog Hi75 with Reaper switches (`reaper`), NuPhy Halo75 V2 with Raspberry switches (`raspberry`) and UHK 60 v2 with "Silent Pink" switches (`silentpink`). Press and release are both recorded. The UHK source does not name the switch maker, so KeebLab labels the Kailh Box Silent Pink with it as a *family* recording, not an exact one. Cut, mixed to mono and stored at 48 kHz in [sources/button-sounds.json](sources/button-sounds.json) by [pack_button_sounds.py](pack_button_sounds.py).

### Recording indicator

The switch panel, the switch list and the 3D acoustics panel say where each sound comes from: **real recording** (this exact switch, or the user's own recording), **family recording** (an earlier version or a sibling of the switch) or **approximation** (synthesised from the closest recording, which is named). Mechvibes community packs were reviewed for this batch; most packs tagged CC0, MIT or CC BY there are cut from YouTube sound tests whose authors never licensed them, so they were not used. YouTube sound tests remain listening references only.

## Rebuilding the additional sample bank

The [sources](sources/) include the original encoded audio clips as base64 in JSON. Changes made on 2026-12-17 include trimming silence, short fades, level matching, resampling to mono 24 kHz and 8-bit μ-law compression. The JSON directory in `switches.bin` indexes each clip by byte offset and sample count. The regular site build reads the ready-made banks without any audio tools.

To regenerate the second bank, install Google Chrome, run `npm install --no-save playwright-core@1.55.0`, then run `node vendor/audio/pack.cjs` from the project root. Different browser decoders can give slightly different samples. Then run `python vendor/audio/pack_button_sounds.py` (no arguments) to append the button-sounds packs again from their JSON. Run `npm run build` to refresh both distributions.

Custom recordings are clipped locally to 200 ms, stored separately per keyboard, material and switch in the browser, and never included in shared builds.
