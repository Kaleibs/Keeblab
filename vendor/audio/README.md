# Cherry MX ABS recordings

Source package [Clacketier 0.1.0](https://www.npmjs.com/package/clacketier/v/0.1.0), directory `sounds/`, from Mechvibes. See [LICENSE.txt](LICENSE.txt). The license travels with both HTML builds.

The bank concatenates the original PCM frames of the mono 44,100 Hz WAVs without re-encoding. Each clip starts with an unsigned little-endian 16-bit frame count followed by signed little-endian 16-bit samples. In order, the folders are mx-red, mx-brown and mx-blue. Each contains key-1 through key-8, enter, space and backspace. The demo uses processed keystrokes, including synthesized release and case sounds.
