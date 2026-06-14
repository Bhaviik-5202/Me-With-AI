# Spotify Clone (HTML / CSS / Vanilla JS)

A fully front-end Spotify Web Player clone — no frameworks, no backend.

## 📁 Folder Structure

```
spotify-clone/
├── index.html
├── style.css
├── script.js
├── songs/
│   ├── song1.mp3 ... song12.mp3      ← add your audio files here
│   └── PLACE_YOUR_SONGS_HERE.txt
└── images/
    ├── placeholder.jpg                ← fallback cover (included)
    ├── album1.jpg ... album6.jpg      ← album covers (placeholders included)
    └── playlist1.jpg ... playlist12.jpg  ← playlist covers (placeholders included)
```

## 🚀 Setup Instructions

1. Download/copy all files keeping the folder structure above.
2. **Add audio**: drop your own `.mp3` files into `/songs`, named `song1.mp3`
   through `song12.mp3` (or edit the `src` paths in the `songs` array at the
   top of `script.js` to match your filenames).
3. **Add images**: replace the placeholder `.jpg` files in `/images` with real
   album/playlist art (same filenames), or keep the generated placeholders.
4. Open `index.html` in a browser — OR (recommended, avoids audio CORS issues
   in some browsers) serve the folder locally:
   ```bash
   # Python 3
   python3 -m http.server 8000
   # then visit http://localhost:8000
   ```
5. No build step, no npm install, no backend required.

## ✅ Features Implemented

- Spotify-style dark UI (#121212), sidebar, topbar, content grid, bottom player
- Home view: quick-access row, Featured Playlists (12 cards), Recently Played,
  Popular Albums
- Search view with real-time filtering across title/artist/album
- Your Library view (Liked Songs + user playlists)
- Liked Songs view with full song table
- Create / delete custom playlists (persisted via localStorage)
- Like/unlike songs (heart icon, persisted)
- Full player: play/pause, next/prev, shuffle, repeat (off/all/one),
  draggable progress bar with live time, draggable volume slider with mute
- Recently played tracking (persisted)
- Toast notifications for all major actions
- Responsive layout: desktop / tablet / mobile with collapsible sidebar
- Hover/scale animations on cards, buttons, and progress bars
- Keyboard shortcuts: Space = play/pause, Ctrl+→ / Ctrl+← = next/prev

## 🎵 Data

`script.js` defines:
- `songs` — 12 sample tracks (id, title, artist, album, cover, src)
- `featuredPlaylists` — 12 playlist cards
- `popularAlbums` — 6 albums

Edit these arrays to use your own catalog — everything else updates
automatically.

## 🔧 Notes

- All state (liked songs, custom playlists, recently played) persists in
  `localStorage` — no server needed.
- If an audio file is missing, the UI still functions; a toast warns you
  and playback simply won't produce sound.
- Font Awesome is loaded via CDN for icons.
