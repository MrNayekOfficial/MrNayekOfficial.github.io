# Optional soundtrack slot

`src/lib/audio.js` checks for `the-grid-instrumental.mp3` in this folder.

- If present and served as an audio MIME type, it becomes the primary looping BGM and routes through the site's Web Audio graph (master volume, section filter, interaction pings).
- If absent, the site uses its original procedural ambient score. Nothing needs to be added for the site to work.

Do **not** add a copyrighted commercial soundtrack here unless you own the rights or have a license that permits public web hosting. Downloading a track for personal use does not grant distribution rights.

If you have a licensed file, place it here as:

`public/audio/the-grid-instrumental.mp3`

Then rebuild with `npm run build`.
