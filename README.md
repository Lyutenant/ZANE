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

Zane runs as a systemd service — it starts automatically on boot and restarts itself if it crashes. You never need to SSH in and run Python manually.

**1. Copy and edit the config file:**
```bash
cp zane.env.example zane.env
nano zane.env   # set ZANE_MUSIC_DIR, ZANE_HOST, ZANE_PORT
```

**2. Create the systemd unit** at `/etc/systemd/system/zane.service`:
```ini
[Unit]
Description=Zane audio player
After=network.target

[Service]
User=briant
WorkingDirectory=/opt/zane
EnvironmentFile=/opt/zane/zane.env
ExecStart=/opt/zane/.venv/bin/python /opt/zane/app.py
Restart=on-failure

[Install]
WantedBy=multi-user.target
```

**3. Enable and start:**
```bash
sudo systemctl daemon-reload
sudo systemctl enable zane   # start on every boot
sudo systemctl start zane
sudo systemctl status zane   # check it's running
```

**Useful commands:**
```bash
sudo systemctl restart zane        # after config changes
sudo journalctl -u zane -f         # live logs
```

Nginx is optional — if you set `ZANE_HOST=0.0.0.0`, Zane is reachable directly at `http://<tailscale-ip>:5001` from your iPhone with no proxy needed. Tailscale handles the encrypted tunnel.

See `zane.env.example` for all configuration options.
