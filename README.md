# Wavehouse

A music player you install from the web onto your iPhone or Mac. It plays your own music files and free, legal music from the [Internet Archive](https://archive.org/details/audio). It works with no internet.

- **Library**: add songs from Files (iPhone) or Finder (Mac, including whole folders or drag-and-drop). Songs are saved inside the app on that device.
- **Discover → Picks for you**: 31 hand-picked house songs (classic anthems, new hits, afro & melodic house, UK garage) from the artists' and labels' official SoundCloud pages. Tap to listen, **+** to keep one, or **Add all** for a whole group.
- **Discover → Free downloads**: search free music on the Internet Archive, stream it, or save it for offline listening. A **High quality** setting picks lossless FLAC or 320 kbps MP3 when an album has them.
- **Links**: paste a SoundCloud or YouTube song link. It plays through that service's official player (needs internet) and mixes into your playlists.
- **Player**: queue, shuffle, repeat, speed, sleep timer, lock-screen controls, equalizer and visualizer.
- **Playlists**: make, rename, delete and play them.

Each device keeps its own library. Nothing is uploaded anywhere.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app (styles and code inside) |
| `sw.js` | Lets the app open with no internet |
| `manifest.json` | App name and icons for "Add to Home Screen" |
| `icon.svg`, `icon-192.png`, `icon-512.png` | App icons (`make_icons.py` redraws the PNGs) |

## Run it on your computer

```bash
python3 -m http.server 8765
```

Then open http://localhost:8765.

## Put it on your iPhone

The iPhone only installs web apps from a secure (https) address, so the folder needs free hosting such as GitHub Pages. Once it's hosted, open the link in Safari, tap **Share**, then tap **Add to Home Screen**.
