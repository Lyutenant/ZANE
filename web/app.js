'use strict';

/* ── DOM refs ─────────────────────────────────────────── */
const audio      = document.getElementById('audio');
const trackList  = document.getElementById('track-list');
const search     = document.getElementById('search');
const btnPlay    = document.getElementById('btn-play');
const iconPlay   = document.getElementById('icon-play');
const iconPause  = document.getElementById('icon-pause');
const btnPrev    = document.getElementById('btn-prev');
const btnNext    = document.getElementById('btn-next');
const btnShuffle = document.getElementById('btn-shuffle');
const btnRepeat  = document.getElementById('btn-repeat');
const btnRescan  = document.getElementById('btn-rescan');
const seekTrack  = document.getElementById('seek-track');
const seekFill   = document.getElementById('seek-fill');
const seekThumb  = document.getElementById('seek-thumb');
const timeCur    = document.getElementById('time-cur');
const timeDur    = document.getElementById('time-dur');
const nowTitle   = document.getElementById('now-title');
const nowFolder  = document.getElementById('now-folder');

/* ── State ────────────────────────────────────────────── */
let allTracks  = [];
let displayed  = [];
let queue      = [];
let qi         = -1;       // current position in queue
let shuffleOn  = false;
let repeatMode = 'off';    // 'off' | 'all' | 'one'
let isSeeking  = false;

/* ── Utilities ────────────────────────────────────────── */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmt(s) {
  if (!isFinite(s) || s < 0) return '0:00';
  const m  = Math.floor(s / 60);
  const ss = String(Math.floor(s % 60)).padStart(2, '0');
  return `${m}:${ss}`;
}

// Strip file extension from display title
function stem(title) {
  return title.replace(/\.[^.]+$/, '');
}

// Return the folder portion of a path (e.g. "Albums/Rock" from "Albums/Rock/foo.mp3")
function folderOf(path) {
  const parts = path.split('/');
  return parts.length > 1 ? parts.slice(0, -1).join(' › ') : '';
}

/* ── Queue management ─────────────────────────────────── */
function buildQueue(startTrack) {
  let source = [...displayed];

  if (shuffleOn) {
    // Fisher-Yates shuffle
    for (let i = source.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [source[i], source[j]] = [source[j], source[i]];
    }
    // Move the clicked track to front so it plays first
    const si = source.findIndex(t => t.path === startTrack.path);
    if (si > 0) { const [t] = source.splice(si, 1); source.unshift(t); }
    qi = 0;
  } else {
    qi = source.findIndex(t => t.path === startTrack.path);
    if (qi < 0) qi = 0;
  }

  queue = source;
}

/* ── Playback ─────────────────────────────────────────── */
function playTrack(track) {
  audio.src = track.url;
  audio.play().catch(() => {});
  nowTitle.textContent  = stem(track.title);
  nowFolder.textContent = folderOf(track.path);
  markActive(track.path);
}

function playAt(index) {
  if (index < 0 || index >= queue.length) return;
  qi = index;
  playTrack(queue[qi]);
}

function markActive(path) {
  document.querySelectorAll('.track').forEach(el => {
    const match = displayed[+el.dataset.i]?.path === path;
    el.classList.toggle('active', match);
    if (!match) el.classList.remove('paused');
  });
}

/* ── Rendering ────────────────────────────────────────── */
function render(tracks) {
  displayed = tracks;

  if (!tracks.length) {
    trackList.innerHTML = '<div class="empty">No tracks found.</div>';
    return;
  }

  const currentPath = queue[qi]?.path;

  trackList.innerHTML = tracks.map((t, i) => {
    const active = t.path === currentPath;
    const folder = folderOf(t.path);
    return `<div class="track${active ? ' active' : ''}" role="listitem" tabindex="0" data-i="${i}">
      <div class="eq" aria-hidden="true"><span></span><span></span><span></span></div>
      <div class="track-text">
        <div class="track-name">${esc(stem(t.title))}</div>
        ${folder ? `<div class="track-folder">${esc(folder)}</div>` : ''}
      </div>
    </div>`;
  }).join('');
}

/* ── Seek bar ─────────────────────────────────────────── */
function updateSeek() {
  if (isSeeking || !audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  seekFill.style.width   = pct + '%';
  seekThumb.style.left   = pct + '%';
  timeCur.textContent    = fmt(audio.currentTime);
}

function seekTo(clientX) {
  const rect = seekTrack.getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  if (!audio.duration) return;
  audio.currentTime    = pct * audio.duration;
  seekFill.style.width = (pct * 100) + '%';
  seekThumb.style.left = (pct * 100) + '%';
  timeCur.textContent  = fmt(audio.currentTime);
}

seekTrack.addEventListener('mousedown', e => {
  isSeeking = true;
  document.body.classList.add('seeking');
  seekTo(e.clientX);
});
document.addEventListener('mousemove', e => { if (isSeeking) seekTo(e.clientX); });
document.addEventListener('mouseup', () => {
  isSeeking = false;
  document.body.classList.remove('seeking');
});

seekTrack.addEventListener('touchstart', e => {
  isSeeking = true;
  seekTo(e.touches[0].clientX);
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (isSeeking) seekTo(e.touches[0].clientX);
}, { passive: true });
document.addEventListener('touchend', () => { isSeeking = false; });

/* ── Audio events ─────────────────────────────────────── */
audio.addEventListener('timeupdate', updateSeek);

audio.addEventListener('loadedmetadata', () => {
  timeDur.textContent = fmt(audio.duration);
  seekFill.style.width = '0%';
  seekThumb.style.left = '0%';
});

audio.addEventListener('play', () => {
  iconPlay.style.display  = 'none';
  iconPause.style.display = '';
  document.querySelectorAll('.track.active').forEach(el => el.classList.remove('paused'));
});

audio.addEventListener('pause', () => {
  iconPlay.style.display  = '';
  iconPause.style.display = 'none';
  document.querySelectorAll('.track.active').forEach(el => el.classList.add('paused'));
});

audio.addEventListener('ended', () => {
  if (repeatMode === 'one') {
    audio.currentTime = 0;
    audio.play().catch(() => {});
  } else if (qi < queue.length - 1) {
    playAt(qi + 1);
  } else if (repeatMode === 'all') {
    playAt(0);
  } else {
    // End of queue — reset play icon
    iconPlay.style.display  = '';
    iconPause.style.display = 'none';
  }
});

/* ── Control buttons ──────────────────────────────────── */
btnPlay.addEventListener('click', () => {
  if (!audio.src) return;
  audio.paused ? audio.play().catch(() => {}) : audio.pause();
});

btnPrev.addEventListener('click', () => {
  // First 3 seconds → restart; after that → previous track
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
  } else {
    playAt(qi - 1);
  }
});

btnNext.addEventListener('click', () => playAt(qi + 1));

btnShuffle.addEventListener('click', () => {
  shuffleOn = !shuffleOn;
  btnShuffle.classList.toggle('on', shuffleOn);
  if (queue[qi]) buildQueue(queue[qi]);
});

btnRepeat.addEventListener('click', () => {
  const modes = ['off', 'all', 'one'];
  repeatMode = modes[(modes.indexOf(repeatMode) + 1) % modes.length];
  btnRepeat.dataset.mode = repeatMode;
  btnRepeat.classList.toggle('on', repeatMode !== 'off');
});

btnRescan.addEventListener('click', () => {
  btnRescan.classList.add('spinning');
  btnRescan.disabled = true;
  fetch('api/rescan', { method: 'POST' })
    .then(r => r.json())
    .then(() => loadTracks())
    .catch(() => {})
    .finally(() => {
      btnRescan.disabled = false;
      // let the CSS transition finish before removing class
      setTimeout(() => btnRescan.classList.remove('spinning'), 320);
    });
});

/* ── Track list events ────────────────────────────────── */
trackList.addEventListener('click', e => {
  const el = e.target.closest('[data-i]');
  if (!el) return;
  const track = displayed[+el.dataset.i];
  if (!track) return;
  buildQueue(track);
  playTrack(track);
});

trackList.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest('[data-i]');
  if (!el) return;
  e.preventDefault();
  const track = displayed[+el.dataset.i];
  if (!track) return;
  buildQueue(track);
  playTrack(track);
});

/* ── Search ───────────────────────────────────────────── */
search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  render(q
    ? allTracks.filter(t =>
        stem(t.title).toLowerCase().includes(q) ||
        t.path.toLowerCase().includes(q))
    : allTracks);
});

/* ── Keyboard shortcuts ───────────────────────────────── */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  switch (e.key) {
    case ' ':
      e.preventDefault();
      btnPlay.click();
      break;
    case 'ArrowRight':
      e.preventDefault();
      if (e.shiftKey) btnNext.click();
      else if (audio.duration) audio.currentTime = Math.min(audio.duration, audio.currentTime + 10);
      break;
    case 'ArrowLeft':
      e.preventDefault();
      if (e.shiftKey) btnPrev.click();
      else audio.currentTime = Math.max(0, audio.currentTime - 10);
      break;
    case 'm': case 'M':
      audio.muted = !audio.muted;
      break;
  }
});

/* ── Init ─────────────────────────────────────────────── */
function loadTracks() {
  return fetch('api/tracks')
    .then(r => r.json())
    .then(data => {
      allTracks = data;
      const q = search.value.trim().toLowerCase();
      render(q
        ? allTracks.filter(t => stem(t.title).toLowerCase().includes(q))
        : allTracks);
    })
    .catch(() => {
      trackList.innerHTML = '<div class="empty">Failed to load library.<br>Check that the server is running.</div>';
    });
}

loadTracks();
