# Wavehouse

A music player you install from the web onto your iPhone or Mac. It plays your own music files and free, legal music from the [Internet Archive](https://archive.org/details/audio). It works with no internet.

- **Library**: add songs from Files (iPhone) or Finder (Mac, including whole folders or drag-and-drop). Songs are saved inside the app on that device.
- **Discover → Picks for you**: 31 hand-picked house songs (classic anthems, new hits, afro & melodic house, UK garage) from the artists' and labels' official SoundCloud pages. Tap to listen, **+** to keep one, or **Add all** for a whole group.
- **Discover → Free downloads**: search free music on the Internet Archive, stream it, or save it for offline listening. A **High quality** setting picks lossless FLAC or 320 kbps MP3 when an album has them.
- **Links**: paste a SoundCloud or YouTube song link. It plays through that service's official player (needs internet) and mixes into your playlists. If SoundCloud only allows a 30-second preview of a song, the app says so.
- **Player**: mini-player with seek and volume (a full player bar on Mac), full-screen Now Playing with large artwork and a visualizer, background tinted from the cover, queue with Play next / Add to queue and drag-to-reorder, shuffle, repeat, speed, sleep timer, lock-screen controls and equalizer.
- **Playlists file**: Settings → Playlists file imports a `.json` file with one or many playlists, and saves yours to a file (SoundCloud/YouTube songs) for backup or moving devices.
- **Search**: instant results for songs, artists and playlists. Press `/` on a Mac to jump to it.
- **Playlists**: make, rename, delete, play, and drag ☰ to reorder playlists and the songs inside them.
- **Recently played** row and **Favorites** in Library.
- **Now Playing** shows a spinning vinyl record with the cover on its label and a tone arm that drops on when music plays.
- **Swipe (iPhone)**: swipe the mini-player or record left/right to skip; swipe a song left for Play next, right for Add to queue.
- **Books**: add a PDF and it's read out loud like an audiobook: natural pauses between sentences and paragraphs, questions read as questions, page numbers and running headers skipped. Choose a ✨ **Studio voice** (Kokoro, a natural AI voice that runs on your device after a one-time ~110 MB download, English only) or any voice on your device. Tap any sentence to jump; it remembers your place. Uses Mozilla's PDF.js in `vendor/pdfjs` (Apache 2.0).
- **Keyboard (Mac)**: Space play/pause, ← → seek, Shift + ← → skip, ↑ ↓ volume.

Each device keeps its own library. Nothing is uploaded anywhere.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app (styles and code inside) |
| `sw.js` | Lets the app open with no internet |
| `manifest.json` | App name and icons for "Add to Home Screen" |
| `icon.svg`, `icon-192.png`, `icon-512.png` | App icons (`make_icons.py` redraws the PNGs) |
| `lists/*.json` | Ready-made playlists for one-tap import (`#list=country`, `#list=house`, `#list=cartel`) |
| `wavehouse-playlists.json`, `lists/all.json` | All the ready-made playlists in one file. Import it in Settings → Playlists file (or open `#list=all`) |
| `lists/fixes.json` | SoundCloud links that only play a 30-second preview (full song is for SoundCloud Go+), mapped to the official YouTube upload. Songs already in the library switch over automatically on start-up |
| `vendor/pdfjs/` | Mozilla PDF.js, used to read text from PDFs for Books |
| `vendor/kokoro/` | kokoro-js 1.2.1 and its ONNX speech engine (Apache 2.0 / MIT), for the Studio voice. The voice model itself (onnx-community/Kokoro-82M-v1.0-ONNX, Apache 2.0) downloads from Hugging Face the first time and stays on the device |

## Run it on your computer

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Put it on your iPhone

The iPhone only installs web apps from a secure (https) address, so the folder needs free hosting such as GitHub Pages. Once it's hosted, open the link in Safari, tap **Share**, then tap **Add to Home Screen**.
