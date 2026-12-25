# KeebLab audio

A sample identifies the switch or family in the recording. It is not a measurement of every keyboard equipped with it. YouTube references open externally and are never sampled or downloaded by KeebLab.

[Listening references by board and switch](REFERENCES.md) · [Test results and next steps](PROGRESS.md) · [Cherry / XDA / SA simulated comparison](Cherry-XDA-SA.wav)

The cap model uses damped modes and decay at the original switch playback speed. Level matching is relative to each individual strike. The two Enter shapes share an underlying strike with different modeled bodies. Other stabilized keys use their own slots or a regular strike. Releases use separate clips where available and synthesis otherwise.

## Sources and credits

- **Keyboard sounds from Mechvibes (https://mechvibes.com)** by Hai Nguyen. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), see the [upstream pack license](https://github.com/hainguyents13/mechvibes/blob/main/soundpacks/LICENSE). The 33 Cherry MX Red, Brown and Blue ABS presses came via [Clacketier 0.1.0](https://www.npmjs.com/package/clacketier/v/0.1.0). [Original notice](LICENSE.txt). Cut, faded, normalized and converted to mono. Each clip in `cherry.pcm` has a little-endian 16-bit sample count followed by 44.1 kHz mono PCM16.
- [Thomas Lai, kbsim](https://github.com/tplai/kbsim/tree/ba103f3b0afa9dab80447aa2e7e2ed80b6bd80e4/src/assets/audio), [MIT](LICENSE.txt). Alpaca, Black Ink, Red Ink, Cream, MX Black, MX Brown, MX Blue, Holy Panda, Box Navy, Topre and Turquoise Tealios. Recorded returns and wide keys are used where available.
- [Razer Green on BlackWidow Elite by Akira](https://github.com/sahaj-b/wayvibes/tree/ff2042eef16c94bda6b14d6f87dc9287ab75bcf3/soundpacks/Razer%20Green%20%28Blackwidow%20Elite%29%20-%20Akira), [SteelSeries Apex Pro TKL V2 by Akira](https://github.com/nathan-fiscaletti/keyboardsounds/tree/6785c7ac17b9f4db1f3d7f3d1d87a23067944517/keyboardsounds/profiles/apex-pro-tkl-v2) and [Akko Lavenders from Monkeytype via LeanType](https://github.com/LeanBitLab/LeanType-SoundPacks/tree/755459e08b2353e98afe1863819a699df96c3f32/packs/akko-lavenders). These audio assets and their adapted samples are distributed under [GPL-3.0](GPL-3.0.txt). The Razer Green recording is a switch reference for BlackWidow V3. The Akko Lavender sample is not a recording of a Cream Yellow keyboard.

- **Everglide Oreo and Everglide Crystal Purple (2026-12-24)**: built-in sound packs from [Mechvibes](https://mechvibes.com) by Hai Nguyen ([MIT / CC BY 4.0](LICENSE.txt)), obtained from the [clackety](https://www.npmjs.com/package/clackety) npm package. Edited: rumble below 110 Hz removed, trimmed, level-matched, faded and converted to mono 24 kHz μ-law. The Oreo is a recording of that switch. The Crystal Purple is a family reference for the Crystal Violet. The keyboard used for the recordings is not stated.

## Rebuilding the additional sample bank

The [sources](sources/) include the original encoded audio clips as base64 in JSON. Changes made on 2026-12-17 include trimming silence, short fades, level matching, resampling to mono 24 kHz and 8-bit μ-law compression. The JSON directory in `switches.bin` indexes each clip by byte offset and sample count. The regular site build reads the ready-made banks without any audio tools.

To regenerate the second bank, install Google Chrome, run `npm install --no-save playwright-core@1.55.0`, then run `node vendor/audio/pack.cjs` from the project root. Different browser decoders can give slightly different samples. Then run `python vendor/audio/pack_everglide.py` to add the Everglide clips back. Run `npm run build` to refresh both distributions.

Custom recordings are clipped locally to 200 ms, stored separately per keyboard, material and switch in the browser, and never included in shared builds.

## Cherry MX PBT (2026-12-19)

**Keyboard sounds from Mechvibes (https://mechvibes.com)** by Hai Nguyen · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [soundpack license](https://github.com/hainguyents13/mechvibes/blob/main/soundpacks/LICENSE).

The PBT packs for MX Black, Brown and Blue provide 5 letter attacks and 1 common letter release per switch, plus separate attacks and returns for Enter, Space and Backspace. Enter ISO and ANSI share the Enter source with different modeled responses. The keyboard case, plate, layout and keycap profile remain simulated. No video audio is included.

With Playwright and Chromium installed, run `node vendor/audio/pack-pbt.cjs <directory>` on the local Clacketier-format cherrymx-{black,brown,blue}-pbt.json files. The converter splits at each supplied timing boundary, trims to the transient, normalizes, fades and encodes mono 24 kHz μ-law. The output cherry-pbt.bin has the same directory format as switches.bin. The built file appends this bank followed by its byte count as uint32 LE. Rebuilding the app only requires the checked-in bin.

## Switch guide and returns (2026-12-20)

[External links and simulation limits](SWITCHES.md). Keyboard sounds from Mechvibes (https://mechvibes.com) by Hai Nguyen, [CC BY 4.0](https://github.com/hainguyents13/mechvibes/blob/main/soundpacks/LICENSE). The source packs are the built-in cherrymx-{red,black,brown,blue}-abs and topre-purple-hybrid-pbt in Clacketier JSON format. Run the existing pack-pbt.cjs command with --extra after the directory to produce returns.bin using Chrome. Edited, trimmed, level-matched and converted to mono 24 kHz μ-law. The 36 clips include four returns per pack and eight strikes each for Black ABS and Purple Hybrid PBT. Topre Purple Hybrid is a family reference for Realforce, not a recording of that exact board. The combined material bank is assembled during the web build.

## [Six-switch demo](Switches-2026.wav)

KeebLab render, 12 seconds at 24 kHz mono. Each segment plays A, S, D, Space, Enter and Backspace on the simulated Akko 5075B Plus with Cherry-profile PBT caps. Relative levels are preserved. The first five simulate the switch using Thomas Lai's kbsim samples (MIT, see credits above). The last uses the MX Black PBT samples from Mechvibes by Hai Nguyen (https://mechvibes.com), CC BY 4.0, processed with the same virtual keyboard acoustics. No part is a microphone recording of this Akko build.

| Start (s) | Selected switch | Sample basis |
| --- | --- | --- |
| 0 | Gateron Oil King | Black Ink |
| 2 | HMX Xinhai | Turquoise Tealios |
| 4 | Gazzew Boba U4 | Holy Panda |
| 6 | Gazzew Boba U4T | Holy Panda |
| 8 | Kailh Box Jade | Box Navy |
| 10 | Cherry MX Black | MX Black PBT |

## [Studio-ASA.wav](Studio-ASA.wav) · 2026-12-21

Simulated 5075B Plus, ASA PBT, ANSI. Each two-second segment uses the same A, S, D, Space, Enter and Backspace sequence, with release 102 ms after press. RMS matched across the active 1.72 s buffers, followed by a common 5× gain. Mono PCM16 at 24 kHz. The relative level of the return is preserved within each segment. This demo is unsuitable for comparing absolute loudness.

| Start (s) | Selected switch | Recorded source used in simulation |
|---|---|---|
| 0 | Akko V3 Cream Yellow Pro | Cream |
| 2 | Gateron Oil King | Black Ink |
| 4 | Gazzew Boba U4 | Holy Panda |
| 6 | Gazzew Boba U4T | Holy Panda |
| 8 | Kailh Box Jade | Box Navy |
| 10 | Cherry MX Black | Cherry MX Black PBT |

First five excerpts derived from [Thomas Lai, kbsim](https://github.com/tplai/kbsim/tree/ba103f3b0afa9dab80447aa2e7e2ed80b6bd80e4/src/assets/audio), [MIT notice](LICENSE.txt). Final excerpt derived from **Keyboard sounds from Mechvibes (https://mechvibes.com)** by Hai Nguyen, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). See the PBT source and license above. Changes include trimming, synthesis, filtering, mixing and gain adjustments. All cases and keycap responses are simulated. No video audio is included.

With Python, NumPy, Playwright and Chromium, run `python tests/stock-audio.py` from the built checkout. Optionally set CHROMIUM_EXECUTABLE. [Clip alignment](clip-alignment.csv) lists clips with adjusted lead-in and their energy retention before synthesis. [Before parallel mixing](before-mix.csv) and [current comparison](stock-comparison.csv) compare unprocessed bank slots against the simulated keyboard, with the same switch, PBT, ASA, fixed zone and take. Metrics are the 5–95% cumulative energy interval in ms and power-weighted centroid in Hz at 24 kHz. The baseline uses the same processing with the parallel clean path disabled. This measures processing coloration, not agreement with a physical 5075B Plus.

## Controlled A/B, 2026-12-21

[Cherry-PBT-AB.wav](Cherry-PBT-AB.wav) uses **Keyboard sounds from Mechvibes (https://mechvibes.com)** by Hai Nguyen under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Source, timing edits and conversions as described in Cherry MX PBT above. The first pair in each group uses the bank clips. The second includes KeebLab's simulated plate, case, stabilisers and ASA keycaps. Events are energy-matched individually for listening to timbre, so this is not an SPL test. Mono, 24 kHz. No new third-party sounds.

Each 1.2 s group plays recorded press, recorded release, processed press, processed release, 300 ms apart. Letter, Space, ANSI Enter and Backspace in that order. MX Black begins at 0 s, Brown at 4.8 s, Blue at 9.6 s. See [PBT before](pass2-before.csv), [PBT after](stock-comparison.csv), [ABS before](pass2-before-abs.csv) and [ABS after](stock-comparison-abs.csv). The 44.1 kHz ABS attacks are linearly resampled for the 24 kHz comparison. Run tests/stock-audio.py to regenerate both WAVs and the current CSVs. The before files were made with the audio engine at 4c1ac3f.
