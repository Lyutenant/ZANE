# Zane

A lightweight self-hosted audio player for personal use. Serves audio files from a local directory through a mobile-first browser UI.

**Stack:** Python / Flask / Waitress — no database, no build step.

## Requirements

- Python 3.10+
- A directory of audio files (`.mp3`, `.m4a`, `.aac`, `.wav`, `.ogg`, `.flac`)

## Local development

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt

ZANE_MUSIC_DIR=/path/to/your/music ZANE_DEBUG=1 python app.py
```

Visit `http://127.0.0.1:5001/`.

`ZANE_DEBUG=1` uses Flask's dev server with auto-reload. Omit it to use Waitress (production mode).

## Configuration

| Variable | Default | Description |
|---|---|---|
| `ZANE_MUSIC_DIR` | `./music` | Absolute path to music root |
| `ZANE_HOST` | `127.0.0.1` | Bind address |
| `ZANE_PORT` | `5001` | Bind port |
| `ZANE_DEBUG` | off | Set to `1` for dev server — never in production |

## API

| Method | Path | Description |
|---|---|---|
| `GET` | `/api/tracks` | List all tracks (cached) |
| `POST` | `/api/rescan` | Rebuild track cache, return `{"count": N}` |
| `GET` | `/media/<path>` | Stream audio file (Range requests supported) |
| `GET` | `/api/playlists` | Return saved playlists |
| `POST` | `/api/playlists` | Replace all playlists (atomic write) |

Track objects:
```json
{ "title": "song.mp3", "path": "Albums/A/song.mp3", "url": "media/Albums/A/song.mp3", "extension": ".mp3" }
```

All URLs in responses are relative (no leading slash) so the app works under any subpath.

## Production

Zane binds to `127.0.0.1` only. Expose it via Nginx reverse-proxy gated by Tailscale. Point `ZANE_MUSIC_DIR` at your music library and run under systemd.

```ini
# /etc/systemd/system/zane.service (example)
[Unit]
Description=Zane audio player
After=network.target

[Service]
User=briant
WorkingDirectory=/opt/zane
Environment=ZANE_MUSIC_DIR=/home/briant/Music
ExecStart=/opt/zane/.venv/bin/python /opt/zane/app.py
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

See `CLAUDE.md` for full architecture notes and conventions.
