# 🎵 VibeTunes Music Player

VibeTunes is a simple, modern music player built using **HTML, CSS, and Vanilla JavaScript**. It allows users to play songs, navigate tracks, and search through a local music library — all without any external frameworks or APIs.

---

## 🚀 Features

* ▶️ **Play / Pause music**
* ⏭️ **Next / Previous track navigation**
* 📊 **Interactive progress bar (seek support)**
* ⏱️ **Real-time time display (current & duration)**
* 🔍 **Search songs by title or artist**
* 🎧 **Clickable “Top Tracks” section**
* 🔁 **Auto-play next song when current ends**
* 💾 Works **offline (no API required, no CORS issues)**

---

## 🗂️ Project Structure

```
VibeTunes/
│
├── index.html        # Main HTML structure
├── vibe.css          # Styling and layout
├── vibe.js           # Core JavaScript logic
└── README.md         # Project documentation
```

---

## 🧠 How It Works

### 1. Song Data

Songs are stored in a JavaScript array:

```js
const allSongs = [
  {
    title: "Song Title",
    artist: "Artist Name",
    cover: "image-url",
    audio: "audio-url"
  }
];
```

* `allSongs` → Full library (never modified)
* `songs` → Filtered/active list used by the player

---

### 2. Audio Engine

The app uses the built-in JavaScript Audio API:

```js
const audio = new Audio();
```

This handles:

* Playing audio
* Pausing
* Tracking time
* Detecting when a song ends

---

### 3. Core Functions

* `loadSong(index)` → Loads a song into the player
* `playSong()` → Starts playback
* `pauseSong()` → Pauses playback
* `nextSong()` / `prevSong()` → Navigates tracks
* `updateTopTracks()` → Updates UI track list

---

### 4. Search Functionality

Users can search songs by typing in the search bar and pressing **Enter**.

```js
songs = allSongs.filter(song =>
  song.title.toLowerCase().includes(query) ||
  song.artist.toLowerCase().includes(query)
);
```

* Filters songs dynamically
* Updates the UI instantly
* Restores full list when search is empty

---

### 5. Progress Bar

* Updates as the song plays
* Click to jump to any position in the track

---

## ⚠️ Why No External API?

Originally, the app attempted to use the Deezer API, but:

* ❌ Blocked by CORS (Cross-Origin restrictions)
* ❌ Unreliable preview URLs
* ❌ Requires backend proxy for production use

✅ Solution: Use **static audio URLs** for a stable, offline-friendly experience.

---

## 🛠️ How to Run

1. Download or clone the project
2. Open the folder
3. Run `index.html` in your browser

> 💡 No server required — works directly in the browser

---

## 🔮 Future Improvements

* 🔀 Shuffle & Repeat modes
* 🔊 Volume control
* 💿 Playlist creation
* 🌐 API integration (with backend proxy)
* 🎨 Animations & visualizer

---

## 📌 Notes

* Audio files are sourced from free/public demo URLs
* This project is for **learning and practice purposes**

---

## 👨‍💻 Author

Built with ❤️ using Vanilla JavaScript

---

## 📄 License

Free to use and modify for personal or educational purposes.
