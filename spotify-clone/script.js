/* ============================================
   SPOTIFY CLONE - SCRIPT.JS
   ============================================ */

/* ----------------------------------------------
   1. SAMPLE DATA
   ---------------------------------------------- */

// 10+ sample songs. Place matching audio files in /songs and covers in /images
const songs = [
  { id: 1,  title: "Midnight Drive",      artist: "Neon Echoes",     album: "City Lights",     cover: "images/album1.jpg",  src: "songs/song1.mp3",  duration: 0 },
  { id: 2,  title: "Golden Hour",         artist: "Lyra Sky",        album: "Sunset Dreams",    cover: "images/album2.jpg",  src: "songs/song2.mp3",  duration: 0 },
  { id: 3,  title: "Electric Feels",      artist: "Pulse Wave",      album: "Voltage",          cover: "images/album3.jpg",  src: "songs/song3.mp3",  duration: 0 },
  { id: 4,  title: "Ocean Breeze",        artist: "Coastal Mind",    album: "Tidewater",        cover: "images/album4.jpg",  src: "songs/song4.mp3",  duration: 0 },
  { id: 5,  title: "City Lights",         artist: "Neon Echoes",     album: "City Lights",      cover: "images/album1.jpg",  src: "songs/song5.mp3",  duration: 0 },
  { id: 6,  title: "Starlight Funk",      artist: "Groove Theory",   album: "Disco Nights",     cover: "images/album5.jpg",  src: "songs/song6.mp3",  duration: 0 },
  { id: 7,  title: "Lonely Roads",        artist: "Echo Valley",     album: "Wanderer",         cover: "images/album6.jpg",  src: "songs/song7.mp3",  duration: 0 },
  { id: 8,  title: "Crystal Rain",        artist: "Lyra Sky",        album: "Sunset Dreams",    cover: "images/album2.jpg",  src: "songs/song8.mp3",  duration: 0 },
  { id: 9,  title: "Night Vibes",         artist: "Pulse Wave",      album: "Voltage",          cover: "images/album3.jpg",  src: "songs/song9.mp3",  duration: 0 },
  { id: 10, title: "Sunrise Anthem",      artist: "Coastal Mind",    album: "Tidewater",        cover: "images/album4.jpg",  src: "songs/song10.mp3", duration: 0 },
  { id: 11, title: "Velvet Sky",          artist: "Groove Theory",   album: "Disco Nights",     cover: "images/album5.jpg",  src: "songs/song11.mp3", duration: 0 },
  { id: 12, title: "Wandering Hearts",    artist: "Echo Valley",     album: "Wanderer",         cover: "images/album6.jpg",  src: "songs/song12.mp3", duration: 0 },
];

// 12+ playlist cards for the home screen
const featuredPlaylists = [
  { id: "f1",  title: "Today's Top Hits",     subtitle: "The most played tracks right now.",        cover: "images/playlist1.jpg" },
  { id: "f2",  title: "Chill Vibes",          subtitle: "Relax and unwind with smooth beats.",       cover: "images/playlist2.jpg" },
  { id: "f3",  title: "Workout Energy",       subtitle: "High energy tracks to power your workout.", cover: "images/playlist3.jpg" },
  { id: "f4",  title: "Road Trip Mix",        subtitle: "Perfect songs for your next adventure.",    cover: "images/playlist4.jpg" },
  { id: "f5",  title: "Late Night Jazz",      subtitle: "Smooth jazz for late evenings.",            cover: "images/playlist5.jpg" },
  { id: "f6",  title: "Focus Flow",           subtitle: "Instrumental tracks to boost focus.",       cover: "images/playlist6.jpg" },
  { id: "f7",  title: "Indie Discoveries",    subtitle: "Fresh indie tracks you'll love.",           cover: "images/playlist7.jpg" },
  { id: "f8",  title: "Throwback Classics",   subtitle: "Hits from decades past.",                   cover: "images/playlist8.jpg" },
  { id: "f9",  title: "Acoustic Mornings",    subtitle: "Gentle acoustic sounds to start your day.", cover: "images/playlist9.jpg" },
  { id: "f10", title: "Party Starters",       subtitle: "Get the party going with these anthems.",  cover: "images/playlist10.jpg" },
  { id: "f11", title: "Deep Focus",           subtitle: "Keep calm and focus with ambient music.",   cover: "images/playlist11.jpg" },
  { id: "f12", title: "Sad Songs",            subtitle: "Reflective tracks for rainy days.",         cover: "images/playlist12.jpg" },
];

// Popular albums (re-uses song album art)
const popularAlbums = [
  { id: "a1", title: "City Lights",   subtitle: "Neon Echoes",   cover: "images/album1.jpg" },
  { id: "a2", title: "Sunset Dreams", subtitle: "Lyra Sky",      cover: "images/album2.jpg" },
  { id: "a3", title: "Voltage",       subtitle: "Pulse Wave",    cover: "images/album3.jpg" },
  { id: "a4", title: "Tidewater",     subtitle: "Coastal Mind",  cover: "images/album4.jpg" },
  { id: "a5", title: "Disco Nights",  subtitle: "Groove Theory", cover: "images/album5.jpg" },
  { id: "a6", title: "Wanderer",      subtitle: "Echo Valley",   cover: "images/album6.jpg" },
];

/* ----------------------------------------------
   2. STATE
   ---------------------------------------------- */

const state = {
  queue: [...songs],          // current playable queue
  currentIndex: -1,           // index in queue of current song
  isPlaying: false,
  isShuffle: false,
  repeatMode: 0,               // 0 = off, 1 = repeat all, 2 = repeat one
  likedSongs: new Set(JSON.parse(localStorage.getItem("likedSongs") || "[]")),
  userPlaylists: JSON.parse(localStorage.getItem("userPlaylists") || "[]"),
  recentlyPlayed: JSON.parse(localStorage.getItem("recentlyPlayed") || "[]"),
  volume: 0.8,
};

/* ----------------------------------------------
   3. DOM REFERENCES
   ---------------------------------------------- */

const audio = document.getElementById("audioPlayer");

const els = {
  quickGrid: document.getElementById("quickGrid"),
  featuredGrid: document.getElementById("featuredGrid"),
  recentGrid: document.getElementById("recentGrid"),
  albumsGrid: document.getElementById("albumsGrid"),
  searchInput: document.getElementById("searchInput"),
  searchResults: document.getElementById("searchResults"),
  searchBarWrap: document.getElementById("searchBarWrap"),
  clearSearch: document.getElementById("clearSearch"),
  likedSongsTable: document.getElementById("likedSongsTable"),
  likedCount: document.getElementById("likedCount"),
  libraryList: document.getElementById("libraryList"),
  userPlaylistList: document.getElementById("userPlaylistList"),

  // player
  playerCover: document.getElementById("playerCover"),
  playerTitle: document.getElementById("playerTitle"),
  playerArtist: document.getElementById("playerArtist"),
  playerLikeBtn: document.getElementById("playerLikeBtn"),
  playBtn: document.getElementById("playBtn"),
  prevBtn: document.getElementById("prevBtn"),
  nextBtn: document.getElementById("nextBtn"),
  shuffleBtn: document.getElementById("shuffleBtn"),
  repeatBtn: document.getElementById("repeatBtn"),
  progressBar: document.getElementById("progressBar"),
  progressFill: document.getElementById("progressFill"),
  progressHandle: document.getElementById("progressHandle"),
  currentTime: document.getElementById("currentTime"),
  totalTime: document.getElementById("totalTime"),
  volumeBar: document.getElementById("volumeBar"),
  volumeFill: document.getElementById("volumeFill"),
  volumeHandle: document.getElementById("volumeHandle"),
  volumeIcon: document.getElementById("volumeIcon"),

  // nav / sidebar
  sidebar: document.getElementById("sidebar"),
  sidebarToggle: document.getElementById("sidebarToggle"),
  sidebarClose: document.getElementById("sidebarClose"),
  navItems: document.querySelectorAll(".nav-item"),
  views: document.querySelectorAll(".view"),
  likedSongsBtn: document.getElementById("likedSongsBtn"),
  createPlaylistBtn: document.getElementById("createPlaylistBtn"),

  // modal
  modalOverlay: document.getElementById("modalOverlay"),
  playlistNameInput: document.getElementById("playlistNameInput"),
  confirmPlaylistBtn: document.getElementById("confirmPlaylistBtn"),
  cancelPlaylistBtn: document.getElementById("cancelPlaylistBtn"),

  toastContainer: document.getElementById("toast-container"),
};

/* ----------------------------------------------
   4. UTILITIES
   ---------------------------------------------- */

function formatTime(seconds) {
  if (!isFinite(seconds) || seconds < 0) return "0:00";
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

function showToast(message, icon = "fa-circle-check") {
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid ${icon}"></i><span>${message}</span>`;
  els.toastContainer.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

function saveState() {
  localStorage.setItem("likedSongs", JSON.stringify([...state.likedSongs]));
  localStorage.setItem("userPlaylists", JSON.stringify(state.userPlaylists));
  localStorage.setItem("recentlyPlayed", JSON.stringify(state.recentlyPlayed));
}

/* ----------------------------------------------
   5. RENDER FUNCTIONS
   ---------------------------------------------- */

// Render the "quick access" row (first 6 songs, Spotify-style)
function renderQuickGrid() {
  els.quickGrid.innerHTML = songs.slice(0, 6).map((song, i) => `
    <div class="quick-item" data-song-id="${song.id}">
      <img src="${song.cover}" alt="${song.title}" onerror="this.src='images/placeholder.jpg'">
      <span>${song.title}</span>
    </div>
  `).join("");

  els.quickGrid.querySelectorAll(".quick-item").forEach(item => {
    item.addEventListener("click", () => {
      const id = Number(item.dataset.songId);
      playSongById(id);
    });
  });
}

// Render featured playlist cards
function renderFeaturedGrid() {
  els.featuredGrid.innerHTML = featuredPlaylists.map(pl => cardTemplate(pl.cover, pl.title, pl.subtitle, pl.id)).join("");
  attachCardEvents(els.featuredGrid);
}

// Render recently played
function renderRecentGrid() {
  if (state.recentlyPlayed.length === 0) {
    els.recentGrid.innerHTML = `<p class="empty-msg">Songs you play will appear here.</p>`;
    return;
  }
  const recentSongs = state.recentlyPlayed
    .map(id => songs.find(s => s.id === id))
    .filter(Boolean)
    .slice(0, 6);

  els.recentGrid.innerHTML = recentSongs.map(song =>
    cardTemplate(song.cover, song.title, song.artist, `song-${song.id}`)
  ).join("");
  attachCardEvents(els.recentGrid);
}

// Render popular albums
function renderAlbumsGrid() {
  els.albumsGrid.innerHTML = popularAlbums.map(al => cardTemplate(al.cover, al.title, al.subtitle, al.id)).join("");
  attachCardEvents(els.albumsGrid);
}

// Generic card HTML
function cardTemplate(cover, title, subtitle, dataId) {
  return `
    <div class="card" data-id="${dataId}">
      <div class="card-img-wrap">
        <img src="${cover}" alt="${title}" onerror="this.src='images/placeholder.jpg'">
        <button class="card-play-btn" aria-label="Play"><i class="fa-solid fa-play"></i></button>
      </div>
      <p class="card-title">${title}</p>
      <p class="card-subtitle">${subtitle}</p>
    </div>
  `;
}

// Attach click handlers to cards: clicking play button or card plays a song/queue
function attachCardEvents(container) {
  container.querySelectorAll(".card").forEach(card => {
    const playBtn = card.querySelector(".card-play-btn");
    const handler = (e) => {
      e.stopPropagation();
      const id = card.dataset.id;
      if (id.startsWith("song-")) {
        playSongById(Number(id.replace("song-", "")));
      } else {
        // For playlists/albums: shuffle-play the whole song catalog as a stand-in
        playQueue(songs, 0);
        showToast(`Playing "${card.querySelector(".card-title").textContent}"`, "fa-play");
      }
    };
    playBtn.addEventListener("click", handler);
    card.addEventListener("click", handler);
  });
}

// Render Liked Songs view
function renderLikedSongs() {
  const liked = songs.filter(s => state.likedSongs.has(s.id));
  els.likedCount.textContent = `${liked.length} song${liked.length !== 1 ? "s" : ""}`;

  if (liked.length === 0) {
    els.likedSongsTable.innerHTML = `<p class="empty-msg">Songs you like will appear here. Click the heart icon on any song.</p>`;
    return;
  }
  els.likedSongsTable.innerHTML = renderSongRows(liked);
  attachSongRowEvents(els.likedSongsTable, liked);
}

// Render Your Library view
function renderLibrary() {
  let html = `
    <div class="library-item" data-action="liked">
      <div class="library-item-icon liked-icon"><i class="fa-solid fa-heart"></i></div>
      <div class="library-item-text">
        <p class="lib-title">Liked Songs</p>
        <p class="lib-sub">${state.likedSongs.size} songs</p>
      </div>
    </div>
  `;

  html += state.userPlaylists.map((pl, idx) => `
    <div class="library-item" data-action="playlist" data-idx="${idx}">
      <div class="library-item-icon"><i class="fa-solid fa-music"></i></div>
      <div class="library-item-text">
        <p class="lib-title">${pl.name}</p>
        <p class="lib-sub">Playlist • 0 songs</p>
      </div>
    </div>
  `).join("");

  els.libraryList.innerHTML = html;

  els.libraryList.querySelectorAll(".library-item").forEach(item => {
    item.addEventListener("click", () => {
      if (item.dataset.action === "liked") {
        switchView("liked");
        setActiveNav(null);
      } else {
        showToast(`Opened playlist "${state.userPlaylists[item.dataset.idx].name}"`, "fa-music");
      }
    });
  });
}

// Render the user-created playlists in the sidebar
function renderUserPlaylists() {
  els.userPlaylistList.innerHTML = state.userPlaylists.map((pl, idx) => `
    <div class="playlist-item" data-idx="${idx}">
      <span class="pl-name">${pl.name}</span>
      <i class="fa-solid fa-trash pl-delete" data-idx="${idx}" title="Delete playlist"></i>
    </div>
  `).join("");

  els.userPlaylistList.querySelectorAll(".pl-delete").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.idx);
      const removed = state.userPlaylists.splice(idx, 1);
      saveState();
      renderUserPlaylists();
      renderLibrary();
      showToast(`Deleted "${removed[0].name}"`, "fa-trash");
    });
  });

  els.userPlaylistList.querySelectorAll(".playlist-item").forEach(item => {
    item.addEventListener("click", () => {
      const pl = state.userPlaylists[item.dataset.idx];
      showToast(`Opened "${pl.name}"`, "fa-music");
    });
  });
}

// Build song table rows HTML
function renderSongRows(songList) {
  return songList.map((song, idx) => {
    const liked = state.likedSongs.has(song.id);
    return `
      <div class="song-row" data-song-id="${song.id}">
        <div class="row-index">
          <span class="num">${idx + 1}</span>
          <i class="fa-solid fa-play"></i>
        </div>
        <div class="row-title-wrap">
          <img class="row-cover" src="${song.cover}" alt="${song.title}" onerror="this.src='images/placeholder.jpg'">
          <div class="row-meta">
            <p class="row-title">${song.title}</p>
            <p class="row-artist">${song.artist}</p>
          </div>
        </div>
        <div class="row-album">${song.album}</div>
        <div class="row-duration">--:--</div>
        <div class="row-like ${liked ? "liked" : ""}" data-song-id="${song.id}">
          <i class="fa-${liked ? "solid" : "regular"} fa-heart"></i>
        </div>
      </div>
    `;
  }).join("");
}

// Attach click handlers for a rendered song-row list
function attachSongRowEvents(container, songList) {
  container.querySelectorAll(".song-row").forEach(row => {
    const id = Number(row.dataset.songId);

    row.addEventListener("click", (e) => {
      if (e.target.closest(".row-like")) return;
      playQueue(songList, songList.findIndex(s => s.id === id));
    });

    const likeBtn = row.querySelector(".row-like");
    likeBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleLike(id);
    });
  });
  highlightActiveRow();
}

// Highlight the currently playing row across views
function highlightActiveRow() {
  document.querySelectorAll(".song-row").forEach(row => {
    const id = Number(row.dataset.songId);
    const current = state.queue[state.currentIndex];
    row.classList.toggle("active", current && current.id === id);
  });
}

/* ----------------------------------------------
   6. SEARCH
   ---------------------------------------------- */

function performSearch(query) {
  query = query.trim().toLowerCase();
  els.searchBarWrap.classList.toggle("has-text", query.length > 0);

  if (!query) {
    els.searchResults.innerHTML = `<p class="empty-msg">Start typing to search songs...</p>`;
    return;
  }

  const results = songs.filter(s =>
    s.title.toLowerCase().includes(query) ||
    s.artist.toLowerCase().includes(query) ||
    s.album.toLowerCase().includes(query)
  );

  if (results.length === 0) {
    els.searchResults.innerHTML = `<p class="empty-msg">No results found for "${query}"</p>`;
    return;
  }

  els.searchResults.innerHTML = renderSongRows(results);
  attachSongRowEvents(els.searchResults, results);
}

/* ----------------------------------------------
   7. PLAYER LOGIC
   ---------------------------------------------- */

function playQueue(list, startIndex) {
  state.queue = [...list];
  state.currentIndex = startIndex;
  loadAndPlay();
}

function playSongById(id) {
  const idx = songs.findIndex(s => s.id === id);
  if (idx === -1) return;
  playQueue(songs, idx);
}

function loadAndPlay() {
  const song = state.queue[state.currentIndex];
  if (!song) return;

  audio.src = song.src;
  audio.load();
  audio.play().catch(() => {
    // Autoplay or missing file may block playback; UI still updates
    showToast("Couldn't play audio. Add the file to /songs.", "fa-triangle-exclamation");
  });

  state.isPlaying = true;
  updatePlayerUI(song);
  updatePlayButton();
  addToRecentlyPlayed(song.id);
  highlightActiveRow();
  highlightPlayingCard();
}

function updatePlayerUI(song) {
  els.playerCover.src = song.cover;
  els.playerCover.onerror = () => els.playerCover.src = "images/placeholder.jpg";
  els.playerTitle.textContent = song.title;
  els.playerArtist.textContent = song.artist;
  updateLikeButton(song.id);
}

function updatePlayButton() {
  els.playBtn.innerHTML = state.isPlaying
    ? `<i class="fa-solid fa-pause"></i>`
    : `<i class="fa-solid fa-play"></i>`;
}

function togglePlay() {
  if (state.currentIndex === -1) {
    // Nothing loaded yet — start with the first song
    playQueue(songs, 0);
    return;
  }
  if (state.isPlaying) {
    audio.pause();
    state.isPlaying = false;
  } else {
    audio.play().catch(() => showToast("Couldn't play audio. Add the file to /songs.", "fa-triangle-exclamation"));
    state.isPlaying = true;
  }
  updatePlayButton();
  highlightPlayingCard();
}

function playNext() {
  if (state.queue.length === 0) return;

  if (state.isShuffle) {
    let next;
    do {
      next = Math.floor(Math.random() * state.queue.length);
    } while (next === state.currentIndex && state.queue.length > 1);
    state.currentIndex = next;
  } else {
    state.currentIndex++;
    if (state.currentIndex >= state.queue.length) {
      if (state.repeatMode === 1) {
        state.currentIndex = 0;
      } else {
        state.currentIndex = state.queue.length - 1;
        state.isPlaying = false;
        audio.pause();
        updatePlayButton();
        return;
      }
    }
  }
  loadAndPlay();
}

function playPrev() {
  if (state.queue.length === 0) return;
  // If more than 3s into the song, restart it; otherwise go to previous track
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  state.currentIndex--;
  if (state.currentIndex < 0) state.currentIndex = 0;
  loadAndPlay();
}

function toggleShuffle() {
  state.isShuffle = !state.isShuffle;
  els.shuffleBtn.classList.toggle("toggled", state.isShuffle);
  showToast(state.isShuffle ? "Shuffle on" : "Shuffle off", "fa-shuffle");
}

function toggleRepeat() {
  state.repeatMode = (state.repeatMode + 1) % 3;
  els.repeatBtn.classList.remove("toggled");
  const icon = els.repeatBtn.querySelector("i");

  if (state.repeatMode === 0) {
    icon.className = "fa-solid fa-repeat";
    showToast("Repeat off", "fa-repeat");
  } else if (state.repeatMode === 1) {
    icon.className = "fa-solid fa-repeat";
    els.repeatBtn.classList.add("toggled");
    showToast("Repeat all", "fa-repeat");
  } else {
    icon.className = "fa-solid fa-1";
    els.repeatBtn.classList.add("toggled");
    showToast("Repeat one", "fa-repeat");
  }
}

function toggleLike(songId) {
  const song = songs.find(s => s.id === songId);
  if (state.likedSongs.has(songId)) {
    state.likedSongs.delete(songId);
    showToast(`Removed "${song.title}" from Liked Songs`, "fa-heart-crack");
  } else {
    state.likedSongs.add(songId);
    showToast(`Added "${song.title}" to Liked Songs`, "fa-heart");
  }
  saveState();
  renderLikedSongs();
  renderLibrary();

  // Re-render currently visible rows to reflect like state
  document.querySelectorAll(`.row-like[data-song-id="${songId}"]`).forEach(el => {
    const liked = state.likedSongs.has(songId);
    el.classList.toggle("liked", liked);
    el.innerHTML = `<i class="fa-${liked ? "solid" : "regular"} fa-heart"></i>`;
  });

  updateLikeButton(songId);
}

function updateLikeButton(currentSongId) {
  const liked = state.likedSongs.has(currentSongId);
  els.playerLikeBtn.classList.toggle("liked", liked);
  els.playerLikeBtn.innerHTML = `<i class="fa-${liked ? "solid" : "regular"} fa-heart"></i>`;
}

function addToRecentlyPlayed(songId) {
  state.recentlyPlayed = state.recentlyPlayed.filter(id => id !== songId);
  state.recentlyPlayed.unshift(songId);
  state.recentlyPlayed = state.recentlyPlayed.slice(0, 6);
  saveState();
  renderRecentGrid();
}

// Highlight a "playing" card if the active song matches a recent card
function highlightPlayingCard() {
  document.querySelectorAll(".card").forEach(card => card.classList.remove("playing"));
  const current = state.queue[state.currentIndex];
  if (!current) return;
  document.querySelectorAll(`.card[data-id="song-${current.id}"]`).forEach(card => {
    if (state.isPlaying) card.classList.add("playing");
  });
}

/* ----------------------------------------------
   8. AUDIO EVENT LISTENERS (progress, time, ended)
   ---------------------------------------------- */

audio.addEventListener("loadedmetadata", () => {
  els.totalTime.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  els.progressFill.style.width = `${pct}%`;
  els.progressHandle.style.left = `${pct}%`;
  els.currentTime.textContent = formatTime(audio.currentTime);
});

audio.addEventListener("ended", () => {
  if (state.repeatMode === 2) {
    audio.currentTime = 0;
    audio.play();
    return;
  }
  playNext();
});

audio.addEventListener("play", () => {
  state.isPlaying = true;
  updatePlayButton();
  highlightPlayingCard();
});

audio.addEventListener("pause", () => {
  state.isPlaying = false;
  updatePlayButton();
  highlightPlayingCard();
});

/* ----------------------------------------------
   9. PROGRESS BAR & VOLUME SEEK (drag support)
   ---------------------------------------------- */

function setupSeekBar(bar, fill, handle, onSeek) {
  let dragging = false;

  function seekFromEvent(e) {
    const rect = bar.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    let pct = (clientX - rect.left) / rect.width;
    pct = Math.max(0, Math.min(1, pct));
    fill.style.width = `${pct * 100}%`;
    handle.style.left = `${pct * 100}%`;
    onSeek(pct);
  }

  bar.addEventListener("mousedown", (e) => { dragging = true; seekFromEvent(e); });
  bar.addEventListener("touchstart", (e) => { dragging = true; seekFromEvent(e); });

  document.addEventListener("mousemove", (e) => { if (dragging) seekFromEvent(e); });
  document.addEventListener("touchmove", (e) => { if (dragging) seekFromEvent(e); });

  document.addEventListener("mouseup", () => dragging = false);
  document.addEventListener("touchend", () => dragging = false);
}

setupSeekBar(els.progressBar, els.progressFill, els.progressHandle, (pct) => {
  if (audio.duration) audio.currentTime = pct * audio.duration;
});

setupSeekBar(els.volumeBar, els.volumeFill, els.volumeHandle, (pct) => {
  audio.volume = pct;
  state.volume = pct;
  updateVolumeIcon(pct);
});

function updateVolumeIcon(vol) {
  let icon = "fa-volume-high";
  if (vol === 0) icon = "fa-volume-xmark";
  else if (vol < 0.5) icon = "fa-volume-low";
  els.volumeIcon.innerHTML = `<i class="fa-solid ${icon}"></i>`;
}

// Initialize volume
audio.volume = state.volume;
els.volumeFill.style.width = `${state.volume * 100}%`;
els.volumeHandle.style.left = `${state.volume * 100}%`;
updateVolumeIcon(state.volume);

// Click volume icon to mute/unmute
let lastVolume = state.volume;
els.volumeIcon.addEventListener("click", () => {
  if (audio.volume > 0) {
    lastVolume = audio.volume;
    audio.volume = 0;
  } else {
    audio.volume = lastVolume || 0.8;
  }
  const pct = audio.volume;
  els.volumeFill.style.width = `${pct * 100}%`;
  els.volumeHandle.style.left = `${pct * 100}%`;
  updateVolumeIcon(pct);
});

/* ----------------------------------------------
   10. NAVIGATION / VIEW SWITCHING
   ---------------------------------------------- */

function switchView(viewName) {
  els.views.forEach(view => view.classList.remove("active-view"));
  document.getElementById(`${viewName}View`).classList.add("active-view");

  if (viewName === "liked") renderLikedSongs();
  if (viewName === "library") renderLibrary();
}

function setActiveNav(target) {
  els.navItems.forEach(item => item.classList.remove("active"));
  if (target) target.classList.add("active");
}

els.navItems.forEach(item => {
  item.addEventListener("click", () => {
    setActiveNav(item);
    switchView(item.dataset.view);
    closeSidebarOnMobile();
  });
});

els.likedSongsBtn.addEventListener("click", () => {
  setActiveNav(null);
  switchView("liked");
  closeSidebarOnMobile();
});

/* ----------------------------------------------
   11. CREATE / DELETE PLAYLIST MODAL
   ---------------------------------------------- */

els.createPlaylistBtn.addEventListener("click", () => {
  els.modalOverlay.classList.add("show");
  els.playlistNameInput.value = "";
  els.playlistNameInput.focus();
});

els.cancelPlaylistBtn.addEventListener("click", closeModal);
els.modalOverlay.addEventListener("click", (e) => {
  if (e.target === els.modalOverlay) closeModal();
});

function closeModal() {
  els.modalOverlay.classList.remove("show");
}

els.confirmPlaylistBtn.addEventListener("click", () => {
  const name = els.playlistNameInput.value.trim();
  if (!name) {
    showToast("Please enter a playlist name", "fa-triangle-exclamation");
    return;
  }
  state.userPlaylists.push({ name, songs: [] });
  saveState();
  renderUserPlaylists();
  renderLibrary();
  closeModal();
  showToast(`Created playlist "${name}"`, "fa-circle-plus");
});

els.playlistNameInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") els.confirmPlaylistBtn.click();
});

/* ----------------------------------------------
   12. SEARCH HANDLERS
   ---------------------------------------------- */

els.searchInput.addEventListener("input", (e) => {
  performSearch(e.target.value);
  if (e.target.value.trim()) {
    setActiveNav(document.querySelector('[data-view="search"]'));
    switchView("search");
  }
});

els.clearSearch.addEventListener("click", () => {
  els.searchInput.value = "";
  performSearch("");
});

/* ----------------------------------------------
   13. SIDEBAR TOGGLE (MOBILE)
   ---------------------------------------------- */

els.sidebarToggle.addEventListener("click", () => {
  els.sidebar.classList.add("open");
});

els.sidebarClose.addEventListener("click", () => {
  els.sidebar.classList.remove("open");
});

function closeSidebarOnMobile() {
  if (window.innerWidth <= 768) {
    els.sidebar.classList.remove("open");
  }
}

/* ----------------------------------------------
   14. PLAYER CONTROL BUTTON EVENTS
   ---------------------------------------------- */

els.playBtn.addEventListener("click", togglePlay);
els.nextBtn.addEventListener("click", playNext);
els.prevBtn.addEventListener("click", playPrev);
els.shuffleBtn.addEventListener("click", toggleShuffle);
els.repeatBtn.addEventListener("click", toggleRepeat);

els.playerLikeBtn.addEventListener("click", () => {
  const current = state.queue[state.currentIndex];
  if (!current) {
    showToast("No song is currently playing", "fa-triangle-exclamation");
    return;
  }
  toggleLike(current.id);
});

/* ----------------------------------------------
   15. KEYBOARD SHORTCUTS
   ---------------------------------------------- */

document.addEventListener("keydown", (e) => {
  // Ignore shortcuts while typing in inputs
  if (e.target.tagName === "INPUT") return;

  if (e.code === "Space") {
    e.preventDefault();
    togglePlay();
  } else if (e.code === "ArrowRight" && e.ctrlKey) {
    playNext();
  } else if (e.code === "ArrowLeft" && e.ctrlKey) {
    playPrev();
  }
});

/* ----------------------------------------------
   16. INITIALIZATION
   ---------------------------------------------- */

function init() {
  renderQuickGrid();
  renderFeaturedGrid();
  renderRecentGrid();
  renderAlbumsGrid();
  renderUserPlaylists();
  renderLikedSongs();
  renderLibrary();
}

init();
