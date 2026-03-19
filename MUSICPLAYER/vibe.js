// ======= STATE =======
const songs = [
  {
    title: "Relaxing Lofi",
    artist: "LoFi Beats",
    cover: "https://via.placeholder.com/300x300?text=Relaxing+Lofi",
    audio: "https://interactive-examples.mdn.mozilla.net/media/cc0-audio/t-rex-roar.mp3"
  },
  {
    title: "Chill Vibes",
    artist: "LoFi Chill",
    cover: "https://via.placeholder.com/300x300?text=Chill+Vibes",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Night Drive",
    artist: "Retrowave",
    cover: "https://via.placeholder.com/300x300?text=Night+Drive",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Ocean Waves",
    artist: "LoFi Ocean",
    cover: "https://via.placeholder.com/300x300?text=Ocean+Waves",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  },
  {
    title: "City Lights",
    artist: "Urban LoFi",
    cover: "https://via.placeholder.com/300x300?text=City+Lights",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3"
  }
];



let currentIndex = 0;
let isPlaying = false;
const audio = new Audio();

// ======= UI ELEMENTS =======
const titleEl = document.getElementById("song-title");
const artistEl = document.getElementById("artist-name");
const coverEl = document.getElementById("album-art");

const playBtn = document.getElementById("play-pause-btn");
const playIcon = document.getElementById("play-icon");
const pauseIcon = document.getElementById("pause-icon");

const nextBtn = document.getElementById("next-btn");
const prevBtn = document.getElementById("prev-btn");

const progressFill = document.getElementById("progress-bar-fill");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl = document.getElementById("total-time");

const searchInput = document.getElementById("search-bar");
const topTracksContainer = document.getElementById("top-tracks-scroll");

// ======= LOAD SONG =======
function loadSong(index) {
  const song = songs[index];
  if (!song) return;
  titleEl.textContent = song.title;
  artistEl.textContent = song.artist;
  coverEl.src = song.cover;
  audio.src = song.audio;
}

// ======= PLAY / PAUSE =======
function playSong() {
  audio.play()
    .then(() => {
      isPlaying = true;
      playIcon.style.display = "none";
      pauseIcon.style.display = "block";
    })
    .catch(err => console.error("Play error:", err));
}

function pauseSong() {
  audio.pause();
  isPlaying = false;
  playIcon.style.display = "block";
  pauseIcon.style.display = "none";
}

playBtn.addEventListener("click", () => isPlaying ? pauseSong() : playSong());

// ======= NEXT / PREVIOUS =======
function nextSong() {
  currentIndex = (currentIndex + 1) % songs.length;
  loadSong(currentIndex);
  playSong();
}

function prevSong() {
  currentIndex = (currentIndex - 1 + songs.length) % songs.length;
  loadSong(currentIndex);
  playSong();
}

nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);

// Auto-next when song ends
audio.addEventListener("ended", nextSong);

// ======= PROGRESS BAR =======
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const progressPercent = (audio.currentTime / audio.duration) * 100;
  progressFill.style.width = progressPercent + "%";
  currentTimeEl.textContent = formatTime(audio.currentTime);
  totalTimeEl.textContent = formatTime(audio.duration);
});

document.getElementById("progress-bar-bg").addEventListener("click", e => {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;
  audio.currentTime = (clickX / width) * audio.duration;
});

function formatTime(time) {
  const minutes = Math.floor(time / 60);
  const seconds = Math.floor(time % 60).toString().padStart(2, "0");
  return `${minutes}:${seconds}`;
}

// ======= SEARCH FUNCTIONALITY (LOCAL FILTER) =======
// searchInput.addEventListener("keypress", function(e) {
//   if (e.key === "Enter") {
//     const query = this.value.toLowerCase();
//     const filtered = songs.filter(song =>
//       song.title.toLowerCase().includes(query) ||
//       song.artist.toLowerCase().includes(query)
//     );
//     if (filtered.length > 0) {
//       songs.splice(0, songs.length, ...filtered); // replace current array
//       currentIndex = 0;
//       loadSong(currentIndex);
//       playSong();
//       updateTopTracks();
//     }
//   }
// });

searchInput.addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    const query = this.value.toLowerCase().trim();
    if (!query) {
      // If search is empty, restore full list
      songs = [...allSongs];
    } else {
      // Filter songs without modifying the original library
      songs = allSongs.filter(song =>
        song.title.toLowerCase().includes(query) ||
        song.artist.toLowerCase().includes(query)
      );
    }

    if (songs.length > 0) {
      currentIndex = 0;
      loadSong(currentIndex);
      playSong();
      updateTopTracks();
    } else {
      console.log("No songs found for this search.");
    }
  }
});

// ======= TOP TRACKS CLICK =======
function updateTopTracks() {
  topTracksContainer.innerHTML = "";
  songs.slice(0, 5).forEach((song, index) => {
    const card = document.createElement("div");
    card.className = "track-card";
    card.innerHTML = `
      <img src="${song.cover}" alt="${song.title}">
      <div class="info">
        <p class="title">${song.title}</p>
        <p class="artist">${song.artist}</p>
      </div>
    `;
    card.addEventListener("click", () => {
      currentIndex = index;
      loadSong(currentIndex);
      playSong();
    });
    topTracksContainer.appendChild(card);
  });
}

// ======= INITIAL LOAD =======
loadSong(currentIndex);
updateTopTracks();