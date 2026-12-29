# The Chanwal Experience
## Run it
1. Install Node.js 18 or newer.
2. In this folder: `npm install`, then `npm run dev`, and open the address shown.
3. `npm run build` makes `dist/index.html`, a single file you can open or host.

## Edit it
Everything personal is in `src/config.js`: names, all text, letters, timeline and colours.

## Your own music
By default a Happy Birthday tune is generated in the browser. To use your own file, put it in `public/`
(for example `public/song.mp3`) and set `musicSrc: "song.mp3"`. With `npm run build`, upload that file next to index.html.
Music never autoplays.
