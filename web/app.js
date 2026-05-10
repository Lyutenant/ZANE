'use strict';

/* ═══════════════════════════════════════════════════════════
   SVG icon strings
═══════════════════════════════════════════════════════════ */
const IC = {
  shuffle:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16,3 21,3 21,8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21,16 21,21 16,21"/><line x1="15" y1="15" x2="21" y2="21"/></svg>`,
  play:      `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 3l15 9-15 9V3z"/></svg>`,
  pause:     `<svg viewBox="0 0 24 24" fill="currentColor"><rect x="5" y="3" width="4" height="18" rx="1.5"/><rect x="15" y="3" width="4" height="18" rx="1.5"/></svg>`,
  next:      `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16" rx="1.2"/></svg>`,
  back:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15,18 9,12 15,6"/></svg>`,
  more:      `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>`,
  sortLines: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="14" y2="12"/><line x1="4" y1="18" x2="8" y2="18"/></svg>`,
  search:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  plus:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  check:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20,6 9,17 4,12"/></svg>`,
  trash:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3,6 5,6 21,6"/><path d="M19,6l-1,14a2,2,0,0,1-2,2H8a2,2,0,0,1-2-2L5,6"/><path d="M10,11v6"/><path d="M14,11v6"/><path d="M9,6V4a1,1,0,0,1,1-1h4a1,1,0,0,1,1,1v2"/></svg>`,
  edit:      `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  drag:      `<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="7" r="1.5"/><circle cx="15" cy="7" r="1.5"/><circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/><circle cx="9" cy="17" r="1.5"/><circle cx="15" cy="17" r="1.5"/></svg>`,
  x:         `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  music:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  playNext:  `<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="5,4 15,12 5,20"/><rect x="16.5" y="4" width="2.5" height="16" rx="1.2"/></svg>`,
  rescan:    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23,4 23,10 17,10"/><polyline points="1,20 1,14 7,14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
};

const SORT_LABEL = { az: 'A → Z', za: 'Z → A', folder: 'By Folder', custom: 'Custom Order' };

const ALBUM_ART = [
  'assets/albums/album-real-folk-blues.png',
  'assets/albums/album-tank.png',
  'assets/albums/album-rain.png',
  'assets/albums/album-night-drive.png',
  'assets/albums/album-mo-better-blues.png',
  'assets/albums/album-the-egg-and-i.png',
  'assets/albums/album-blue.png',
  'assets/albums/album-space-dandy.png',
];

function djb2(s) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return Math.abs(h);
}

function artForKey(key) { return ALBUM_ART[djb2(key) % ALBUM_ART.length]; }
function artForTrack(track) { return artForKey(folderOf(track.path) || track.title); }
function artForPlaylist(name) { return artForKey(name); }

/* ═══════════════════════════════════════════════════════════
   DOM refs (static elements in HTML)
═══════════════════════════════════════════════════════════ */
const topbar    = document.getElementById('topbar');
const content   = document.getElementById('content');
const overlay   = document.getElementById('overlay');
const sheet     = document.getElementById('sheet');
const audio     = document.getElementById('audio');
const btnPlay   = document.getElementById('btn-play');
const iconPlay  = document.getElementById('icon-play');
const iconPause = document.getElementById('icon-pause');
const btnPrev   = document.getElementById('btn-prev');
const btnNext   = document.getElementById('btn-next');
const btnShuffle= document.getElementById('btn-shuffle');
const btnRepeat = document.getElementById('btn-repeat');
const seekTrack = document.getElementById('seek-track');
const seekFill  = document.getElementById('seek-fill');
const seekThumb = document.getElementById('seek-thumb');
const timeCur   = document.getElementById('time-cur');
const timeDur   = document.getElementById('time-dur');
const nowTitle  = document.getElementById('now-title');
const nowSub    = document.getElementById('now-sub');
const nowArt    = document.getElementById('now-art');
const nowArtImg = document.getElementById('now-art-img');

/* ═══════════════════════════════════════════════════════════
   Application state
═══════════════════════════════════════════════════════════ */
const S = {
  view:          'library',  // 'library' | 'playlists' | 'playlist'
  activePlaylist: null,
  searchQuery:   '',
  sortLib:       'az',       // 'az' | 'za' | 'folder'
  sortPl:        'custom',   // 'custom' | 'az' | 'za'
  allTracks:     [],
  playlists:     {},
  displayed:     [],         // tracks currently shown (used for queue building)
  queue:         [],
  qi:            -1,
  shuffleOn:     false,
  repeat:        'off',      // 'off' | 'all' | 'one'
};

/* ═══════════════════════════════════════════════════════════
   Utilities
═══════════════════════════════════════════════════════════ */
function esc(s) {
  return String(s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;')
    .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function fmt(s) {
  if (!isFinite(s) || s < 0) return '0:00';
  return `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
}

function stem(title) { return title.replace(/\.[^.]+$/, ''); }

function folderOf(path) {
  const parts = path.split('/');
  return parts.length > 1 ? parts.slice(0, -1).join(' › ') : '';
}

function trackByPath(path) { return S.allTracks.find(t => t.path === path); }

/* ═══════════════════════════════════════════════════════════
   Playlist CRUD
═══════════════════════════════════════════════════════════ */
async function savePlaylists() {
  await fetch('api/playlists', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(S.playlists),
  });
}

function createPlaylist(name) {
  if (!name || S.playlists[name] !== undefined) return false;
  S.playlists[name] = [];
  savePlaylists();
  return true;
}

function deletePlaylist(name) {
  delete S.playlists[name];
  savePlaylists();
}

function renamePlaylist(oldName, newName) {
  if (!newName || newName === oldName || S.playlists[newName] !== undefined) return false;
  // Preserve insertion order
  S.playlists = Object.fromEntries(
    Object.entries(S.playlists).map(([k, v]) => [k === oldName ? newName : k, v])
  );
  if (S.activePlaylist === oldName) S.activePlaylist = newName;
  savePlaylists();
  return true;
}

function addToPlaylist(name, path) {
  if (!S.playlists[name]) S.playlists[name] = [];
  if (S.playlists[name].includes(path)) return false;
  S.playlists[name].push(path);
  savePlaylists();
  return true;
}

function removeFromPlaylist(name, path) {
  S.playlists[name] = (S.playlists[name] || []).filter(p => p !== path);
  savePlaylists();
}

function reorderPlaylist(name, fromIdx, toIdx) {
  const arr = [...S.playlists[name]];
  const [item] = arr.splice(fromIdx, 1);
  // toIdx is the target position in the original array; adjust after removal
  arr.splice(toIdx > fromIdx ? toIdx - 1 : toIdx, 0, item);
  S.playlists[name] = arr;
  savePlaylists();
}

/* ═══════════════════════════════════════════════════════════
   Queue & Playback
═══════════════════════════════════════════════════════════ */
function buildQueue(tracks, startTrack) {
  let source = [...tracks];
  if (S.shuffleOn) {
    for (let i = source.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [source[i], source[j]] = [source[j], source[i]];
    }
    const si = source.findIndex(t => t.path === startTrack.path);
    if (si > 0) { const [t] = source.splice(si, 1); source.unshift(t); }
    S.qi = 0;
  } else {
    S.qi = Math.max(0, source.findIndex(t => t.path === startTrack.path));
  }
  S.queue = source;
}

function playAt(index) {
  if (index < 0 || index >= S.queue.length) return;
  S.qi = index;
  playTrack(S.queue[S.qi]);
}

function playTrack(track) {
  audio.src = track.url;
  audio.play().catch(() => {});
  nowTitle.textContent = stem(track.title);
  nowSub.textContent   = folderOf(track.path) || 'Library';
  nowArtImg.src = artForTrack(track);
  nowArt.classList.add('visible');
  markActive(track.path);
}

function insertPlayNext(track) {
  if (!S.queue.length) {
    S.queue = [track]; S.qi = 0; playTrack(track);
  } else {
    S.queue.splice(S.qi + 1, 0, track);
    // toast-like feedback could go here
  }
}

function markActive(path) {
  document.querySelectorAll('.track-row').forEach(el => {
    const match = el.dataset.path === path;
    el.classList.toggle('active', match);
    if (!match) el.classList.remove('paused');
  });
}

/* ═══════════════════════════════════════════════════════════
   Sort helpers
═══════════════════════════════════════════════════════════ */
function sortedTracks(tracks, key) {
  const a = [...tracks];
  if (key === 'az')     return a.sort((x, y) => stem(x.title).localeCompare(stem(y.title)));
  if (key === 'za')     return a.sort((x, y) => stem(y.title).localeCompare(stem(x.title)));
  if (key === 'folder') return a.sort((x, y) => x.path.localeCompare(y.path));
  return a; // 'custom' — preserve
}

function getDisplayed() {
  if (S.view === 'library') {
    let tracks = sortedTracks(S.allTracks, S.sortLib);
    if (S.searchQuery) {
      const q = S.searchQuery.toLowerCase();
      tracks = tracks.filter(t =>
        stem(t.title).toLowerCase().includes(q) || t.path.toLowerCase().includes(q));
    }
    return tracks;
  }
  if (S.view === 'playlist' && S.activePlaylist) {
    const raw = (S.playlists[S.activePlaylist] || []).map(p => trackByPath(p)).filter(Boolean);
    return S.sortPl === 'custom' ? raw : sortedTracks(raw, S.sortPl);
  }
  return [];
}

/* ═══════════════════════════════════════════════════════════
   Navigation
═══════════════════════════════════════════════════════════ */
function navigate(view, playlist) {
  S.view = view;
  if (playlist !== undefined) S.activePlaylist = playlist;
  render();
}

/* ═══════════════════════════════════════════════════════════
   Render: header
═══════════════════════════════════════════════════════════ */
function renderHeader() {
  if (S.view === 'playlist') {
    topbar.innerHTML = `
      <div class="topbar-row1">
        <button class="back-btn" id="h-back">${IC.back}</button>
        <div class="topbar-title">${esc(S.activePlaylist)}</div>
        <button class="icon-btn" id="h-pl-more">${IC.more}</button>
      </div>
      <div class="topbar-row2">
        <span class="meta-count" id="h-count"></span>
        <button class="sort-btn" id="h-sort">${IC.sortLines}<span>${SORT_LABEL[S.sortPl]}</span></button>
      </div>`;
    document.getElementById('h-back').onclick    = () => navigate('playlists');
    document.getElementById('h-pl-more').onclick = showPlaylistDetailMenu;
    document.getElementById('h-sort').onclick     = showSortMenu;
  } else {
    const isLib = S.view === 'library';
    topbar.innerHTML = `
      <div class="topbar-row1">
        <div class="brand">
          <img src="icon.png" class="brand-icon" alt="Zane">
          <div class="brand-text">
            <span class="brand-name">ZANE</span>
            <span class="brand-jp">音楽</span>
          </div>
        </div>
        <div class="tabs">
          <button class="tab ${isLib ? 'active' : ''}" data-v="library">Library</button>
          <button class="tab ${!isLib ? 'active' : ''}" data-v="playlists">Playlists</button>
        </div>
        <button class="icon-btn" id="h-rescan" title="Rescan library">${IC.rescan}</button>
      </div>
      <div class="topbar-row2">
        ${isLib
          ? `<div class="search-wrap">
               <span class="search-icon">${IC.search}</span>
               <input id="search" type="search" placeholder="Search" value="${esc(S.searchQuery)}"
                 autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false">
             </div>
             <button class="sort-btn" id="h-sort">${IC.sortLines}<span>${SORT_LABEL[S.sortLib]}</span></button>`
          : `<button class="new-pl-btn" id="h-new-pl">${IC.plus} New Playlist</button>`}
      </div>`;

    topbar.querySelectorAll('.tab').forEach(t =>
      t.addEventListener('click', () => navigate(t.dataset.v)));

    document.getElementById('h-rescan').onclick = doRescan;

    if (isLib) {
      document.getElementById('h-sort').onclick = showSortMenu;
      const inp = document.getElementById('search');
      // Restore focus+caret if previously searching
      if (S.searchQuery) { inp.focus(); inp.setSelectionRange(9999, 9999); }
      inp.addEventListener('input', () => { S.searchQuery = inp.value; renderContent(); });
    } else {
      document.getElementById('h-new-pl').onclick = promptNewPlaylist;
    }
  }
}

/* ═══════════════════════════════════════════════════════════
   Render: content
═══════════════════════════════════════════════════════════ */
function renderContent() {
  const tracks = getDisplayed();
  S.displayed  = tracks;
  const curPath = S.queue[S.qi]?.path;

  if (S.view === 'library') {
    // Update count
    const hc = document.getElementById('h-count');
    // count is in sort-btn row, no dedicated element — skip for now

    if (!tracks.length) {
      content.innerHTML = `<div class="empty">${IC.music}${S.searchQuery ? '<p>No results.</p>' : '<p>No tracks found.<br>Check ZANE_MUSIC_DIR.</p>'}</div>`;
      return;
    }

    content.innerHTML = tracks.map((t, i) => {
      const active = t.path === curPath;
      const folder = folderOf(t.path);
      return `<div class="track-row${active ? ' active' : ''}" tabindex="0" data-i="${i}" data-path="${esc(t.path)}">
        <div class="eq"><span></span><span></span><span></span></div>
        <div class="track-text">
          <div class="track-name">${esc(stem(t.title))}</div>
          ${folder ? `<div class="track-sub">${esc(folder)}</div>` : ''}
        </div>
        <button class="row-menu-btn" data-path="${esc(t.path)}" aria-label="Options">${IC.more}</button>
      </div>`;
    }).join('');

    content.querySelectorAll('.track-row').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('.row-menu-btn')) return;
        const t = S.displayed[+el.dataset.i];
        if (!t) return;
        buildQueue(S.displayed, t);
        playTrack(t);
      });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
      });
    });
    content.querySelectorAll('.row-menu-btn').forEach(btn =>
      btn.addEventListener('click', e => { e.stopPropagation(); showTrackMenu(btn.dataset.path); }));

  } else if (S.view === 'playlists') {
    const names = Object.keys(S.playlists);
    if (!names.length) {
      content.innerHTML = `<div class="empty">${IC.music}<p>No playlists yet.<br>Tap "New Playlist" to create one.</p></div>`;
      return;
    }
    content.innerHTML = names.map(name => {
      const count = (S.playlists[name] || []).length;
      return `<div class="pl-item" tabindex="0" data-name="${esc(name)}">
        <div class="pl-thumb"><img src="${esc(artForPlaylist(name))}" alt=""></div>
        <div class="pl-info">
          <div class="pl-name">${esc(name)}</div>
          <div class="pl-count">${count} track${count !== 1 ? 's' : ''}</div>
        </div>
        <button class="row-menu-btn" data-name="${esc(name)}" aria-label="Options">${IC.more}</button>
      </div>`;
    }).join('');

    content.querySelectorAll('.pl-item').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('.row-menu-btn')) return;
        navigate('playlist', el.dataset.name);
      });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter') el.click();
      });
    });
    content.querySelectorAll('.row-menu-btn').forEach(btn =>
      btn.addEventListener('click', e => { e.stopPropagation(); showPlaylistListMenu(btn.dataset.name); }));

  } else if (S.view === 'playlist') {
    // Update count in header
    const hc = document.getElementById('h-count');
    if (hc) hc.textContent = `${tracks.length} track${tracks.length !== 1 ? 's' : ''}`;

    if (!tracks.length) {
      content.innerHTML = `<div class="empty">${IC.music}<p>This playlist is empty.<br>Add tracks from the Library.</p></div>`;
      return;
    }

    const isDraggable = S.sortPl === 'custom';
    content.innerHTML =
      `<div class="pl-action-row">
         <button class="pl-action-btn filled" id="c-play-all">${IC.play} Play All</button>
         <button class="pl-action-btn outline" id="c-shuffle">${IC.shuffle} Shuffle</button>
       </div>` +
      tracks.map((t, i) => {
        const active = t.path === curPath;
        const folder = folderOf(t.path);
        return `<div class="track-row${active ? ' active' : ''}${isDraggable ? ' pl-row' : ''}"
                     tabindex="0" data-i="${i}" data-path="${esc(t.path)}">
          ${isDraggable
            ? `<div class="drag-handle" aria-hidden="true">${IC.drag}</div>`
            : `<div class="eq"><span></span><span></span><span></span></div>`}
          <div class="track-text">
            <div class="track-name">${esc(stem(t.title))}</div>
            ${folder ? `<div class="track-sub">${esc(folder)}</div>` : ''}
          </div>
          <button class="remove-btn" data-path="${esc(t.path)}" aria-label="Remove">${IC.x}</button>
        </div>`;
      }).join('');

    document.getElementById('c-play-all').onclick = () => {
      if (!tracks.length) return;
      S.shuffleOn = false;
      btnShuffle.classList.remove('on');
      buildQueue(tracks, tracks[0]);
      playTrack(tracks[0]);
    };
    document.getElementById('c-shuffle').onclick = () => {
      if (!tracks.length) return;
      S.shuffleOn = true;
      btnShuffle.classList.add('on');
      const start = tracks[Math.floor(Math.random() * tracks.length)];
      buildQueue(tracks, start);
      playTrack(S.queue[0]);
    };

    content.querySelectorAll('.track-row').forEach(el => {
      el.addEventListener('click', e => {
        if (e.target.closest('.drag-handle') || e.target.closest('.remove-btn')) return;
        const t = tracks[+el.dataset.i];
        if (!t) return;
        buildQueue(tracks, t);
        playTrack(t);
      });
      el.addEventListener('keydown', e => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); el.click(); }
      });
    });

    content.querySelectorAll('.remove-btn').forEach(btn =>
      btn.addEventListener('click', e => {
        e.stopPropagation();
        removeFromPlaylist(S.activePlaylist, btn.dataset.path);
        renderContent();
      }));

    if (isDraggable) initDragReorder(tracks);
  }
}

function render() {
  content.style.opacity = '0';
  renderHeader();
  requestAnimationFrame(() => {
    renderContent();
    content.style.opacity = '1';
  });
}

/* ═══════════════════════════════════════════════════════════
   Drag-to-reorder (playlist custom sort)
═══════════════════════════════════════════════════════════ */
const dragState = { active: false, row: null, ghost: null, fromIdx: -1, toIdx: -1, startY: 0, baseTop: 0 };

function findDropIdx(clientY) {
  const rows = [...content.querySelectorAll('.pl-row:not(.drag-source)')];
  for (const row of rows) {
    const r = row.getBoundingClientRect();
    if (clientY < r.top + r.height / 2) return +row.dataset.i;
  }
  return rows.length ? +rows[rows.length - 1].dataset.i + 1 : 0;
}

function initDragReorder() {
  content.querySelectorAll('.drag-handle').forEach(handle => {
    const row = handle.closest('.pl-row');

    handle.addEventListener('pointerdown', e => {
      e.preventDefault();
      handle.setPointerCapture(e.pointerId);
      const rect = row.getBoundingClientRect();

      // Ghost follows the pointer
      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      ghost.innerHTML = row.innerHTML;
      ghost.style.cssText = `left:${rect.left}px;top:${rect.top}px;width:${rect.width}px;height:${rect.height}px;`;
      document.body.appendChild(ghost);

      row.classList.add('drag-source');
      Object.assign(dragState, { active: true, row, ghost, fromIdx: +row.dataset.i, toIdx: +row.dataset.i, startY: e.clientY, baseTop: rect.top });
    }, { passive: false });

    handle.addEventListener('pointermove', e => {
      if (!dragState.active) return;
      const dy = e.clientY - dragState.startY;
      dragState.ghost.style.top = (dragState.baseTop + dy) + 'px';

      const ghostRect = dragState.ghost.getBoundingClientRect();
      const newToIdx  = findDropIdx(ghostRect.top + ghostRect.height / 2);

      if (newToIdx !== dragState.toIdx) {
        dragState.toIdx = newToIdx;
        content.querySelectorAll('.drag-drop-before,.drag-drop-after').forEach(r => {
          r.classList.remove('drag-drop-before', 'drag-drop-after');
        });
        const rows = [...content.querySelectorAll('.pl-row:not(.drag-source)')];
        const target = rows.find(r => +r.dataset.i === newToIdx);
        if (target) {
          target.classList.add('drag-drop-before');
        } else if (rows.length) {
          rows[rows.length - 1].classList.add('drag-drop-after');
        }
      }
    });

    const endDrag = () => {
      if (!dragState.active) return;
      dragState.ghost.remove();
      dragState.row.classList.remove('drag-source');
      content.querySelectorAll('.drag-drop-before,.drag-drop-after').forEach(r => {
        r.classList.remove('drag-drop-before', 'drag-drop-after');
      });
      if (dragState.fromIdx !== dragState.toIdx) {
        reorderPlaylist(S.activePlaylist, dragState.fromIdx, dragState.toIdx);
        renderContent();
      }
      dragState.active = false;
    };

    handle.addEventListener('pointerup', endDrag);
    handle.addEventListener('pointercancel', endDrag);
  });
}

/* ═══════════════════════════════════════════════════════════
   Bottom sheet
═══════════════════════════════════════════════════════════ */
let sheetClose = null;

function openSheet(html) {
  sheet.innerHTML = `<div class="sheet-drag-bar"></div>${html}`;
  overlay.classList.add('open');
  requestAnimationFrame(() => sheet.classList.add('open'));

  const close = () => {
    overlay.classList.remove('open');
    sheet.classList.remove('open');
    sheetClose = null;
  };
  overlay.onclick = close;
  sheet.querySelectorAll('[data-close]').forEach(el => el.addEventListener('click', close));
  sheetClose = close;
  return close;
}

function showTrackMenu(path) {
  const track = trackByPath(path);
  if (!track) return;
  const plNames = Object.keys(S.playlists);

  const close = openSheet(`
    <div class="sheet-title">${esc(stem(track.title))}</div>
    <button class="sheet-item" id="sm-next">${IC.playNext} Play Next</button>
    ${plNames.length ? `<div class="sheet-sep">Add to Playlist</div>` : ''}
    ${plNames.map(name => {
      const has = (S.playlists[name] || []).includes(path);
      return `<button class="sheet-item${has ? ' muted' : ''}" data-pl="${esc(name)}">${IC.music} ${esc(name)}${has ? ' ✓' : ''}</button>`;
    }).join('')}
    <button class="sheet-item" id="sm-newpl">${IC.plus} New Playlist…</button>
    <button class="sheet-item" data-close>${IC.x} Cancel</button>
  `);

  sheet.querySelector('#sm-next').onclick = () => { insertPlayNext(track); close(); };
  sheet.querySelectorAll('[data-pl]').forEach(btn =>
    btn.addEventListener('click', () => { addToPlaylist(btn.dataset.pl, path); close(); }));
  sheet.querySelector('#sm-newpl').onclick = () => {
    close();
    setTimeout(() => {
      const name = prompt('Playlist name:');
      if (name?.trim()) { createPlaylist(name.trim()); addToPlaylist(name.trim(), path); renderContent(); }
    }, 300);
  };
}

function showPlaylistListMenu(name) {
  const close = openSheet(`
    <div class="sheet-title">${esc(name)}</div>
    <button class="sheet-item" id="sm-rename">${IC.edit} Rename</button>
    <button class="sheet-item danger" id="sm-del">${IC.trash} Delete Playlist</button>
    <button class="sheet-item" data-close>${IC.x} Cancel</button>
  `);

  sheet.querySelector('#sm-rename').onclick = () => {
    close();
    setTimeout(() => {
      const n = prompt('New name:', name);
      if (n?.trim() && n.trim() !== name) { renamePlaylist(name, n.trim()); renderContent(); }
    }, 300);
  };
  sheet.querySelector('#sm-del').onclick = () => { deletePlaylist(name); close(); renderContent(); };
}

function showPlaylistDetailMenu() {
  const name = S.activePlaylist;
  const close = openSheet(`
    <div class="sheet-title">${esc(name)}</div>
    <button class="sheet-item" id="sm-rename">${IC.edit} Rename</button>
    <button class="sheet-item danger" id="sm-del">${IC.trash} Delete Playlist</button>
    <button class="sheet-item" data-close>${IC.x} Cancel</button>
  `);

  sheet.querySelector('#sm-rename').onclick = () => {
    close();
    setTimeout(() => {
      const n = prompt('New name:', name);
      if (n?.trim() && n.trim() !== name) { renamePlaylist(name, n.trim()); renderHeader(); renderContent(); }
    }, 300);
  };
  sheet.querySelector('#sm-del').onclick = () => { deletePlaylist(name); close(); navigate('playlists'); };
}

/* ═══════════════════════════════════════════════════════════
   Sort dropdown
═══════════════════════════════════════════════════════════ */
let sortDropdown = null;

function showSortMenu() {
  if (!sortDropdown) {
    sortDropdown = document.createElement('div');
    sortDropdown.className = 'sort-dropdown';
    document.body.appendChild(sortDropdown);
  }

  const isLib  = S.view === 'library';
  const cur    = isLib ? S.sortLib : S.sortPl;
  const opts   = isLib ? ['az', 'za', 'folder'] : ['custom', 'az', 'za'];
  const btn    = document.getElementById('h-sort');
  const rect   = btn.getBoundingClientRect();

  sortDropdown.innerHTML = opts.map(k =>
    `<button class="sort-option${k === cur ? ' active' : ''}" data-k="${k}">
      ${k === cur ? IC.check : '<span style="width:15px;display:inline-block"></span>'}
      ${SORT_LABEL[k]}
    </button>`).join('');

  sortDropdown.style.top   = (rect.bottom + 6) + 'px';
  sortDropdown.style.right = (document.body.clientWidth - rect.right) + 'px';
  sortDropdown.classList.add('open');

  sortDropdown.querySelectorAll('.sort-option').forEach(opt =>
    opt.addEventListener('click', () => {
      if (isLib) S.sortLib = opt.dataset.k;
      else        S.sortPl  = opt.dataset.k;
      sortDropdown.classList.remove('open');
      document.removeEventListener('pointerdown', outsideClose);
      render();
    }));

  const outsideClose = e => {
    if (!sortDropdown.contains(e.target) && e.target !== btn) {
      sortDropdown.classList.remove('open');
      document.removeEventListener('pointerdown', outsideClose);
    }
  };
  setTimeout(() => document.addEventListener('pointerdown', outsideClose), 50);
}

/* ═══════════════════════════════════════════════════════════
   Rescan
═══════════════════════════════════════════════════════════ */
function doRescan() {
  const btn = document.getElementById('h-rescan');
  if (!btn) return;
  btn.style.pointerEvents = 'none';
  btn.style.opacity = '.5';
  fetch('api/rescan', { method: 'POST' })
    .then(r => r.json())
    .then(d => { return fetch('api/tracks').then(r => r.json()); })
    .then(data => { S.allTracks = data; renderContent(); })
    .catch(() => {})
    .finally(() => {
      if (btn) { btn.style.pointerEvents = ''; btn.style.opacity = ''; }
    });
}

function promptNewPlaylist() {
  const name = prompt('Playlist name:');
  if (name?.trim()) { createPlaylist(name.trim()); renderContent(); }
}

/* ═══════════════════════════════════════════════════════════
   Seek bar
═══════════════════════════════════════════════════════════ */
let isSeeking = false;

function seekTo(clientX) {
  const rect = seekTrack.getBoundingClientRect();
  const pct  = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
  if (!audio.duration) return;
  audio.currentTime    = pct * audio.duration;
  seekFill.style.width = (pct * 100) + '%';
  seekThumb.style.left = (pct * 100) + '%';
  timeCur.textContent  = fmt(audio.currentTime);
}

seekTrack.addEventListener('pointerdown', e => {
  isSeeking = true;
  seekTrack.setPointerCapture(e.pointerId);
  seekTo(e.clientX);
});
seekTrack.addEventListener('pointermove', e => { if (isSeeking) seekTo(e.clientX); });
seekTrack.addEventListener('pointerup', () => { isSeeking = false; });

/* ═══════════════════════════════════════════════════════════
   Audio events
═══════════════════════════════════════════════════════════ */
audio.addEventListener('timeupdate', () => {
  if (isSeeking || !audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  seekFill.style.width = pct + '%';
  seekThumb.style.left = pct + '%';
  timeCur.textContent  = fmt(audio.currentTime);
});

audio.addEventListener('loadedmetadata', () => {
  timeDur.textContent  = fmt(audio.duration);
  seekFill.style.width = '0%';
  seekThumb.style.left = '0%';
});

audio.addEventListener('play', () => {
  iconPlay.style.display  = 'none';
  iconPause.style.display = '';
  document.querySelectorAll('.track-row.active').forEach(el => el.classList.remove('paused'));
});

audio.addEventListener('pause', () => {
  iconPlay.style.display  = '';
  iconPause.style.display = 'none';
  document.querySelectorAll('.track-row.active').forEach(el => el.classList.add('paused'));
});

audio.addEventListener('ended', () => {
  if (S.repeat === 'one') {
    audio.currentTime = 0; audio.play().catch(() => {});
  } else if (S.qi < S.queue.length - 1) {
    playAt(S.qi + 1);
  } else if (S.repeat === 'all') {
    playAt(0);
  } else {
    iconPlay.style.display = ''; iconPause.style.display = 'none';
  }
});

/* ═══════════════════════════════════════════════════════════
   Player controls
═══════════════════════════════════════════════════════════ */
btnPlay.addEventListener('click', () => {
  if (!audio.src) return;
  audio.paused ? audio.play().catch(() => {}) : audio.pause();
});
btnPrev.addEventListener('click', () => {
  audio.currentTime > 3 ? (audio.currentTime = 0) : playAt(S.qi - 1);
});
btnNext.addEventListener('click', () => playAt(S.qi + 1));

btnShuffle.addEventListener('click', () => {
  S.shuffleOn = !S.shuffleOn;
  btnShuffle.classList.toggle('on', S.shuffleOn);
  if (S.queue.length) buildQueue(S.displayed.length ? S.displayed : S.queue, S.queue[S.qi] || S.queue[0]);
});
btnRepeat.addEventListener('click', () => {
  const modes = ['off', 'all', 'one'];
  S.repeat = modes[(modes.indexOf(S.repeat) + 1) % modes.length];
  btnRepeat.dataset.mode = S.repeat;
  btnRepeat.classList.toggle('on', S.repeat !== 'off');
});

/* ═══════════════════════════════════════════════════════════
   Keyboard shortcuts
═══════════════════════════════════════════════════════════ */
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT') return;
  switch (e.key) {
    case ' ':         e.preventDefault(); btnPlay.click(); break;
    case 'ArrowRight':
      e.preventDefault();
      e.shiftKey ? btnNext.click()
                 : audio.duration && (audio.currentTime = Math.min(audio.duration, audio.currentTime + 10));
      break;
    case 'ArrowLeft':
      e.preventDefault();
      e.shiftKey ? btnPrev.click()
                 : (audio.currentTime = Math.max(0, audio.currentTime - 10));
      break;
    case 'm': case 'M': audio.muted = !audio.muted; break;
    case 'Escape': if (sheetClose) sheetClose(); break;
  }
});

/* ═══════════════════════════════════════════════════════════
   Background parallax
═══════════════════════════════════════════════════════════ */
const bgArt = document.getElementById('bg-art');

// px/py = pointer contribution  sx/sy = scroll contribution
// cx/cy = current rendered position (lerped toward target)
const bg = { px: 0, py: 0, sx: 0, sy: 0, cx: 0, cy: 0, raf: null };

function tickBg() {
  const tx = bg.px + bg.sx;
  const ty = bg.py + bg.sy;
  bg.cx += (tx - bg.cx) * 0.065;
  bg.cy += (ty - bg.cy) * 0.065;
  bgArt.style.backgroundPosition =
    `calc(50% + ${bg.cx.toFixed(2)}px) calc(50% + ${bg.cy.toFixed(2)}px)`;
  if (Math.abs(tx - bg.cx) > 0.08 || Math.abs(ty - bg.cy) > 0.08) {
    bg.raf = requestAnimationFrame(tickBg);
  } else {
    bg.cx = tx; bg.cy = ty;
    bgArt.style.backgroundPosition = `calc(50% + ${tx}px) calc(50% + ${ty}px)`;
    bg.raf = null;
  }
}

function kickBg() {
  if (!bg.raf) bg.raf = requestAnimationFrame(tickBg);
}

// Pointer parallax — desktop mouse only
document.addEventListener('pointermove', e => {
  if (e.pointerType !== 'mouse') return;
  bg.px = (e.clientX / window.innerWidth  - 0.5) * -32;
  bg.py = (e.clientY / window.innerHeight - 0.5) * -20;
  kickBg();
});

// Scroll parallax — fires on mobile touch-scroll too
content.addEventListener('scroll', () => {
  const max = content.scrollHeight - content.clientHeight;
  bg.sy = max > 0 ? (content.scrollTop / max) * -35 : 0;
  kickBg();
});

/* ═══════════════════════════════════════════════════════════
   Init
═══════════════════════════════════════════════════════════ */
async function init() {
  const [tracks, playlists] = await Promise.all([
    fetch('api/tracks').then(r => r.json()).catch(() => []),
    fetch('api/playlists').then(r => r.json()).catch(() => ({})),
  ]);
  S.allTracks  = tracks;
  S.playlists  = playlists;
  render();
}

init();
