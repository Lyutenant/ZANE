import json
import os
import threading
from pathlib import Path

from flask import Flask, abort, jsonify, request, send_from_directory

MUSIC_DIR = Path(os.environ.get("ZANE_MUSIC_DIR", "./music")).resolve()
DATA_DIR = Path(__file__).parent / "data"
WEB_DIR = Path(__file__).parent / "web"
PLAYLISTS_FILE = DATA_DIR / "playlists.json"
AUDIO_EXTS = {".mp3", ".m4a", ".aac", ".wav", ".ogg", ".flac"}

app = Flask(__name__, static_folder=None)

_cache: list | None = None
_lock = threading.Lock()


def _build_cache() -> list:
    if not MUSIC_DIR.is_dir():
        return []
    tracks = []
    for f in sorted(MUSIC_DIR.rglob("*")):
        if f.is_file() and f.suffix.lower() in AUDIO_EXTS:
            rel = f.relative_to(MUSIC_DIR)
            path_str = rel.as_posix()
            tracks.append(
                {
                    "title": f.name,
                    "path": path_str,
                    "url": "media/" + path_str,
                    "extension": f.suffix.lower(),
                }
            )
    return tracks


@app.get("/")
def index():
    return send_from_directory(str(WEB_DIR), "index.html")


@app.get("/<path:filename>")
def static_web(filename):
    return send_from_directory(str(WEB_DIR), filename)


@app.get("/api/tracks")
def api_tracks():
    global _cache
    with _lock:
        if _cache is None:
            _cache = _build_cache()
        return jsonify(_cache)


@app.post("/api/rescan")
def api_rescan():
    global _cache
    with _lock:
        _cache = _build_cache()
        return jsonify({"count": len(_cache)})


@app.get("/media/<path:filepath>")
def media(filepath):
    requested = (MUSIC_DIR / filepath).resolve()
    try:
        requested.relative_to(MUSIC_DIR)
    except ValueError:
        abort(404)
    if not requested.is_file():
        abort(404)
    return send_from_directory(str(MUSIC_DIR), filepath)


@app.get("/api/playlists")
def get_playlists():
    try:
        with open(PLAYLISTS_FILE) as f:
            data = json.load(f)
        if not isinstance(data, dict):
            raise ValueError
        return jsonify(data)
    except Exception:
        return jsonify({})


@app.post("/api/playlists")
def set_playlists():
    body = request.get_json(silent=True)
    if not isinstance(body, dict):
        return jsonify({"error": "body must be a JSON object"}), 400
    for k, v in body.items():
        if not isinstance(k, str) or not isinstance(v, list):
            return jsonify({"error": "playlists must be {string: [string, ...]}"}, ), 400
        for item in v:
            if not isinstance(item, str):
                return jsonify({"error": "playlist items must be strings"}), 400
    DATA_DIR.mkdir(parents=True, exist_ok=True)
    tmp = DATA_DIR / "playlists.json.tmp"
    with open(tmp, "w") as f:
        json.dump(body, f)
    os.replace(tmp, PLAYLISTS_FILE)
    return jsonify({"ok": True})


if __name__ == "__main__":
    host = os.environ.get("ZANE_HOST", "127.0.0.1")
    port = int(os.environ.get("ZANE_PORT", "5001"))
    if os.environ.get("ZANE_DEBUG") == "1":
        app.run(host=host, port=port, debug=True)
    else:
        from waitress import serve
        serve(app, host=host, port=port)
