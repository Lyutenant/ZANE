# CLAUDE.md

## Project: Zane

Zane is a lightweight self-hosted audio player web app for personal single-user use. It runs on a DigitalOcean VPS, is accessed from an iPhone via Tailscale, and serves audio files from a directory on the VPS through a browser-based player.

**What Zane is:** a private, single-user, file-system-driven audio player.

**What Zane is not:** Spotify, Plex, Jellyfin, or Navidrome. Do not add features that move it in those directions without explicit instruction. No transcoding, no library database, no multi-user accounts, no public exposure.

## Architecture

```
iPhone Safari → Tailscale → VPS Nginx (shared with other apps) → Zane (127.0.0.1:5001) → Music files on disk
```

Zane is a Flask app served by Waitress on `127.0.0.1:5001`. Nginx on the VPS reverse-proxies to it. **Other webapps share the same Nginx**, so Zane may be mounted under a subpath (e.g. `/zane/`) or its own subdomain — the app must work in either case without code changes.

**This means: all frontend URLs must be relative.** Never use absolute paths like `/api/tracks` or `/style.css`. Always use `./api/tracks`, `./style.css`, `media/...`, etc. In JSON responses, return URLs without leading slashes. This is the single most important convention in the codebase.

## Tech stack

- **Backend:** Python 3.10+, Flask, Waitress
- **Frontend:** plain HTML, CSS, JavaScript. No build step, no framework.
- **Storage:** JSON file for playlists. No database.
- **Process supervision:** systemd (production only)

## Directory structure

```
/opt/zane/                     (production root)
├── app.py                     Flask app
├── requirements.txt
├── .venv/                     not in repo
├── web/
│   ├── index.html
│   ├── app.js
│   └── style.css
├── data/
│   └── playlists.json         created on first run
└── music                      symlink → /home/briant/Music (production)
```

For local development, set `ZANE_MUSIC_DIR` to a folder of test audio files.

## Configuration (environment variables)

- `ZANE_MUSIC_DIR` — absolute path to music root (default: `./music`)
- `ZANE_HOST` — bind address (default: `127.0.0.1`)
- `ZANE_PORT` — bind port (default: `5001`)
- `ZANE_DEBUG` — `1` to enable Flask debug mode and use the dev server (default: off; **never set in production**)

## API contract

All endpoints return JSON unless serving a file. URLs in responses are relative (no leading slash).

- `GET /api/tracks` — list of tracks. Served from in-memory cache; cache is built on first call and on demand.
  ```json
  [{ "title": "song1.mp3", "path": "Albums/A/song1.mp3", "url": "media/Albums/A/song1.mp3", "extension": ".mp3" }]
  ```

- `POST /api/rescan` — invalidate the cache and rebuild. Returns `{"count": N}`.

- `GET /media/<path>` — stream an audio file. Must support HTTP Range requests for seeking. Must reject paths that resolve outside `MUSIC_DIR`.

- `GET /api/playlists` — return playlists object. Returns `{}` if the file is missing or corrupt.

- `POST /api/playlists` — replace all playlists. Body is the full playlists object. Validates that the body is a dict of `{string: [string, ...]}`. Writes are atomic (write to `playlists.json.tmp`, then `os.replace()`).

## Supported audio formats

Scanned: `.mp3 .m4a .aac .wav .ogg .flac`

Reliable on iOS Safari: `.mp3 .m4a .aac`. Other formats are listed but playback isn't guaranteed.

## Security constraints

- App binds to `127.0.0.1` only. Never publicly exposed.
- Public access is gated by Nginx + Tailscale (`allow 100.64.0.0/10; deny all;`).
- `/media/<path>` must compare `Path.resolve()` of the requested file against `MUSIC_DIR.resolve()` and reject anything outside.
- No secrets, tokens, or keys in frontend code.
- `debug=True` must never run under systemd. Code paths that enable it must be gated by an explicit env var.
- HTML-escape any filename-derived strings rendered in the DOM.

## Coding conventions

- Use `pathlib.Path`, not `os.path`.
- All paths in API responses use forward slashes (POSIX style).
- Keep dependencies minimal — justify any addition to `requirements.txt`.
- The frontend has no build step. Don't introduce one.

## Gotchas

- `MUSIC_DIR.rglob("*")` on a large library is slow — always go through the cache.
- `send_from_directory` supports Range requests in Flask 2.0+, but verify on long files (audiobooks). If seeking re-downloads from byte 0, something is wrong.
- The production music directory is a symlink. `Path.resolve()` follows it; path-traversal checks must compare resolved paths on both sides.
- iOS Safari requires a user gesture before audio can play. The track-row click handler is that gesture; don't try to autoplay on page load.
- Playlist writes must be atomic — direct `open("w") + json.dump` will lose data on crash or concurrent writes.

## Run locally

```bash
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
ZANE_MUSIC_DIR=/path/to/test/audio python app.py
```

Visit `http://127.0.0.1:5001/`.

## Deploy to VPS

Manual for now. Nginx config and systemd unit are out of scope for the app itself.
