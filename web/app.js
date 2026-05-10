const player = document.getElementById('player');
const currentTrack = document.getElementById('current-track');
const trackList = document.getElementById('track-list');
const search = document.getElementById('search');

let allTracks = [];
let displayed = [];

function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function render(tracks) {
  displayed = tracks;
  if (!tracks.length) {
    trackList.innerHTML = '<div class="empty">No tracks found.</div>';
    return;
  }
  trackList.innerHTML = tracks
    .map((t, i) => `<div class="track" role="listitem" tabindex="0" data-i="${i}">${esc(t.title)}</div>`)
    .join('');
}

function play(track, el) {
  document.querySelectorAll('.track.active').forEach(n => n.classList.remove('active'));
  if (el) el.classList.add('active');
  player.src = track.url;
  player.play().catch(() => {});
  currentTrack.textContent = track.title;
}

trackList.addEventListener('click', e => {
  const el = e.target.closest('[data-i]');
  if (el) play(displayed[+el.dataset.i], el);
});

trackList.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target.closest('[data-i]');
  if (el) { e.preventDefault(); play(displayed[+el.dataset.i], el); }
});

search.addEventListener('input', () => {
  const q = search.value.trim().toLowerCase();
  render(q
    ? allTracks.filter(t =>
        t.title.toLowerCase().includes(q) || t.path.toLowerCase().includes(q))
    : allTracks);
});

fetch('api/tracks')
  .then(r => r.json())
  .then(data => { allTracks = data; render(allTracks); })
  .catch(() => {
    trackList.innerHTML = '<div class="empty">Failed to load tracks.</div>';
  });
