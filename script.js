/* ==========================================================
   ARSENE APPRECIATION SITE — PURE VANILLA JAVASCRIPT
   Semua data disimpan lokal di browser pakai localStorage.
   ========================================================== */

const STORAGE_KEYS = {
  COUNT: "arsene_praise_count_v1",
  NOTES: "arsene_praise_notes_v1",
};

// Bank kalimat pujian random (kasual ala tongkrongan Discord + referensi Persona)
const PRAISE_LIST = [
  {
    text: "RNG di Velvet Room aja sungkem kalau Arsene yang lagi fusion Persona.",
    author: "— Igor (Penjaga Velvet Room)",
  },
  {
    text: "Kalo Arsene masuk voice channel, otomatis BGM tongkrongan berubah jadi Last Surprise.",
    author: "— Anak-anak Discord",
  },
  {
    text: "Orang lain buka guide biar Confidant MAX semua. Arsene? Main pake insting doang langsung 100%.",
    author: "— Pengamat Metaverse",
  },
  {
    text: "Shadow paling serem di Mementos langsung minta ampun begitu denger langkah kaki Arsene.",
    author: "— Laporan Patroli Morgana",
  },
  {
    text: "Build Persona-nya Arsene terlalu rapi, kalkulator aja kalah presisi.",
    author: "— Divisi Teori Turn-Based",
  },
  {
    text: "Bukan cuma jago main Persona, Arsene tuh emang definisi sepuh paling asik di server.",
    author: "— Warga Tongkrongan",
  },
  {
    text: "Di dunia nyata maupun di Palace, aura Wild Card-nya Arsene gak pernah redup.",
    author: "— Fans Garis Keras",
  },
  {
    text: "Lawan boss di difficulty Merciless sambil santai? Cuma Arsene yang bisa senyum-senyum doang.",
    author: "— Saksi Mata Stream Discord",
  },
  {
    text: "Social Stats Arsene dari lahir udah mentok bintang lima semua. Gak ada obat!",
    author: "— Statistik Resmi Metaverse",
  },
  {
    text: "Kalau Arsene ngasih saran game atau build, gak usah mikir dua kali—langsung ikutin aja, pasti bener.",
    author: "— Murid Velvet Room",
  },
  {
    text: "Baton Pass ke Arsene tuh jaminan 100% musuh langsung rata dalam satu giliran.",
    author: "— Rekan Satu Party",
  },
  {
    text: "Terima kasih Arsene sudah hadir dan bikin standar selera game di tongkrongan naik drastis!",
    author: "— Komunitas Gaming",
  },
];

// Kata-kata pop-up singkat saat tombol puji diklik
const FX_WORDS = [
  "1 MORE!",
  "GOAT!",
  "SEPUH!",
  "WANGI!",
  "RANK MAX!",
  "CRITICAL PRAISE!",
  "BATON PASS!",
  "GG PARAH!",
];

// Tingkatan Rank Pengagum berdasarkan jumlah pujian
const FAN_RANKS = [
  { min: 0, title: "Rank 1 — Fans Pemula" },
  { min: 5, title: "Rank 2 — Penonton Stream Setia" },
  { min: 15, title: "Rank 3 — Anggota Klub Pemuja" },
  { min: 30, title: "Rank 4 — Rekan Mementos" },
  { min: 50, title: "Rank 5 — Confidant Akrab" },
  { min: 75, title: "Rank 7 — Murid Velvet Room" },
  { min: 100, title: "Rank 10 — CONFIDANT MAX ★" },
];

// Catatan bawaan di papan pujian biar gak kosong pas pertama dibuka
const DEFAULT_NOTES = [
  {
    name: "Warga VC #1",
    message: "Respect setinggi-tingginya buat Arsene! Player Persona paling gacor se-tongkrongan.",
    time: "Pinned ★",
  },
  {
    name: "Penghuni Mementos",
    message: "Tolong ajari kami cara punya selera musik & game sebagus Arsene, puh!",
    time: "Pinned ★",
  },
];

// ==========================================================
// AMBIL ELEMEN DOM
// ==========================================================
const navPraiseCount = document.getElementById("nav-praise-count");
const totalPraiseCount = document.getElementById("total-praise-count");
const fanRankEl = document.getElementById("fan-rank");
const rankNextEl = document.getElementById("rank-next");

const praiseQuoteEl = document.getElementById("praise-quote");
const praiseTagEl = document.getElementById("praise-tag");
const comboBadgeEl = document.getElementById("combo-badge");
const hypeFillEl = document.getElementById("hype-fill");
const hypePercentEl = document.getElementById("hype-percent");

const heroPraiseBtn = document.getElementById("hero-praise-btn");
const praiseBtn = document.getElementById("praise-btn");
const allOutTriggerBtn = document.getElementById("all-out-trigger");
const copyPraiseBtn = document.getElementById("copy-praise-btn");
const copyFeedbackEl = document.getElementById("copy-feedback");
const resetPraiseBtn = document.getElementById("reset-praise-btn");

const allOutOverlay = document.getElementById("all-out-overlay");
const allOutQuoteEl = document.getElementById("all-out-quote");
const closeAllOutBtn = document.getElementById("close-all-out");

const fxLayer = document.getElementById("fx-layer");

const praiseForm = document.getElementById("praise-form");
const senderNameInput = document.getElementById("sender-name");
const senderMessageInput = document.getElementById("sender-message");
const praiseWallList = document.getElementById("praise-wall-list");

// ==========================================================
// STATE APLIKASI
// ==========================================================
let praiseCount = loadCount();
let comboCount = 0;
let hypePercent = 0;
let lastPraiseIndex = -1;
let comboResetTimer = null;
let notes = loadNotes();

// ==========================================================
// FUNGSI STORAGE (localStorage)
// ==========================================================
function loadCount() {
  try {
    const saved = Number(localStorage.getItem(STORAGE_KEYS.COUNT));
    return Number.isFinite(saved) && saved >= 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function saveCount(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.COUNT, String(value));
  } catch {
    // Abaikan jika browser memblokir localStorage
  }
}

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (!raw) return [...DEFAULT_NOTES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_NOTES];
  } catch {
    return [...DEFAULT_NOTES];
  }
}

function saveNotes(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(list));
  } catch {
    // Abaikan jika browser memblokir localStorage
  }
}

// ==========================================================
// LOGIKA PUJIAN, COMBO & ALL-OUT PRAISE
// ==========================================================
function getRandomPraise() {
  let index = Math.floor(Math.random() * PRAISE_LIST.length);
  // Pastikan gak keluar kalimat yang persis sama dua kali berturut-turut
  if (index === lastPraiseIndex) {
    index = (index + 1) % PRAISE_LIST.length;
  }
  lastPraiseIndex = index;
  return PRAISE_LIST[index];
}

function updateRankUI() {
  navPraiseCount.textContent = praiseCount;
  totalPraiseCount.textContent = praiseCount;

  let currentRank = FAN_RANKS[0];
  let nextRank = null;

  for (let i = 0; i < FAN_RANKS.length; i++) {
    if (praiseCount >= FAN_RANKS[i].min) {
      currentRank = FAN_RANKS[i];
      nextRank = FAN_RANKS[i + 1] || null;
    }
  }

  fanRankEl.textContent = currentRank.title;

  if (nextRank) {
    const remaining = nextRank.min - praiseCount;
    rankNextEl.textContent = `Butuh ${remaining} pujian lagi buat naik ke ${nextRank.title.split(" — ")[0]}!`;
  } else {
    rankNextEl.textContent = "Kamu sudah jadi Confidant sejati Arsene! ★";
  }
}

function updateHypeUI() {
  hypeFillEl.style.width = `${hypePercent}%`;
  hypePercentEl.textContent = `${hypePercent}%`;

  if (hypePercent >= 100) {
    allOutTriggerBtn.classList.remove("hidden");
  } else {
    allOutTriggerBtn.classList.add("hidden");
  }
}

function spawnFloatingFx(x, y, customText) {
  const word = customText || FX_WORDS[Math.floor(Math.random() * FX_WORDS.length)];
  const el = document.createElement("div");
  el.className = "fx-pop";
  el.textContent = word;

  // Beri sedikit variasi posisi agar tidak menumpuk di satu titik
  const offsetX = (Math.random() - 0.5) * 70;
  el.style.left = `${x + offsetX}px`;
  el.style.top = `${y - 10}px`;

  fxLayer.appendChild(el);

  setTimeout(() => {
    el.remove();
  }, 920);
}

function triggerPraise(event) {
  // 1. Tambah counter & simpan
  praiseCount += 1;
  saveCount(praiseCount);
  updateRankUI();

  // 2. Naikkan Baton Pass Combo (reset otomatis kalau 4 detik tidak klik)
  comboCount += 1;
  comboBadgeEl.textContent = `COMBO x${comboCount}`;
  comboBadgeEl.classList.remove("pop");
  void comboBadgeEl.offsetWidth; // trik reflow biar animasi ngulang
  comboBadgeEl.classList.add("pop");

  clearTimeout(comboResetTimer);
  comboResetTimer = setTimeout(() => {
    comboCount = 0;
    comboBadgeEl.textContent = "COMBO x0";
  }, 4000);

  // 3. Naikkan Hype Meter (+20% per klik)
  if (hypePercent < 100) {
    hypePercent = Math.min(100, hypePercent + 20);
    updateHypeUI();
  }

  // 4. Tampilkan kalimat pujian baru
  const item = getRandomPraise();
  praiseQuoteEl.textContent = `"${item.text}"`;
  praiseTagEl.textContent = item.author;
  praiseQuoteEl.classList.remove("bump");
  void praiseQuoteEl.offsetWidth;
  praiseQuoteEl.classList.add("bump");

  // 5. Munculkan efek pop-up di posisi klik (atau tengah layar kalau via keyboard)
  const clickX = event && event.clientX ? event.clientX : window.innerWidth / 2;
  const clickY = event && event.clientY ? event.clientY : window.innerHeight / 2;
  spawnFloatingFx(clickX, clickY);
}

function openAllOutPraise() {
  const chosen = getRandomPraise();
  allOutQuoteEl.textContent = `"${chosen.text}"`;
  allOutOverlay.classList.remove("hidden");

  // Bonus +5 pujian langsung karena berhasil memicu All-Out Praise!
  praiseCount += 5;
  saveCount(praiseCount);
  updateRankUI();

  // Reset hype meter biar bisa diisi lagi
  hypePercent = 0;
  updateHypeUI();
}

function closeAllOutPraise() {
  allOutOverlay.classList.add("hidden");
}

// ==========================================================
// COPY PUJIAN KE CLIPBOARD (SIAP PASTE DI DISCORD)
// ==========================================================
async function copyCurrentPraise() {
  const textToCopy = `${praiseQuoteEl.textContent} — (Khusus buat Arsene ★)`;

  try {
    await navigator.clipboard.writeText(textToCopy);
    showCopyFeedback("Berhasil di-copy! Langsung paste aja ke chat Discord buat Arsene.");
  } catch {
    // Fallback untuk browser lama atau saat dibuka lokal tanpa HTTPS
    const temp = document.createElement("textarea");
    temp.value = textToCopy;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    showCopyFeedback("Berhasil di-copy! Tinggal Ctrl+V di Discord.");
  }
}

let copyFeedbackTimer = null;
function showCopyFeedback(msg) {
  copyFeedbackEl.textContent = msg;
  clearTimeout(copyFeedbackTimer);
  copyFeedbackTimer = setTimeout(() => {
    copyFeedbackEl.textContent = "";
  }, 3000);
}

// ==========================================================
// PAPAN PUJIAN (GUESTBOOK LOKAL)
// ==========================================================
function renderNotes() {
  praiseWallList.innerHTML = "";

  notes.forEach((note) => {
    const card = document.createElement("article");
    card.className = "wall-note";

    const head = document.createElement("div");
    head.className = "wall-note-head";

    const nameEl = document.createElement("span");
    nameEl.className = "wall-note-name";
    nameEl.textContent = note.name;

    const timeEl = document.createElement("span");
    timeEl.className = "wall-note-time";
    timeEl.textContent = note.time;

    const msgEl = document.createElement("p");
    msgEl.className = "wall-note-msg";
    msgEl.textContent = note.message;

    head.appendChild(nameEl);
    head.appendChild(timeEl);
    card.appendChild(head);
    card.appendChild(msgEl);

    praiseWallList.appendChild(card);
  });
}

function handleNoteSubmit(event) {
  event.preventDefault();

  const name = senderNameInput.value.trim();
  const message = senderMessageInput.value.trim();
  if (!name || !message) return;

  const now = new Date();
  const formattedTime = now.toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
  });

  const newNote = {
    name,
    message,
    time: `Baru saja (${formattedTime})`,
  };

  // Tambah di paling atas, maksimal simpan 30 catatan biar ringan
  notes.unshift(newNote);
  if (notes.length > 30) {
    notes = notes.slice(0, 30);
  }

  saveNotes(notes);
  renderNotes();

  // Sekalian hitung sebagai +1 pujian buat Arsene!
  praiseCount += 1;
  saveCount(praiseCount);
  updateRankUI();

  praiseForm.reset();
  spawnFloatingFx(window.innerWidth / 2, window.innerHeight / 2, "PUJIAN DITERIMA! ★");
}

// ==========================================================
// EVENT LISTENERS
// ==========================================================
praiseBtn.addEventListener("click", triggerPraise);

heroPraiseBtn.addEventListener("click", (event) => {
  triggerPraise(event);
  document.getElementById("mesin-pujian").scrollIntoView({ behavior: "smooth" });
});

allOutTriggerBtn.addEventListener("click", openAllOutPraise);
closeAllOutBtn.addEventListener("click", closeAllOutPraise);

// Tutup modal All-Out kalau klik area backdrop atau tekan tombol Escape
allOutOverlay.addEventListener("click", (event) => {
  if (event.target.classList.contains("all-out-backdrop")) {
    closeAllOutPraise();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !allOutOverlay.classList.contains("hidden")) {
    closeAllOutPraise();
  }
});

copyPraiseBtn.addEventListener("click", copyCurrentPraise);

resetPraiseBtn.addEventListener("click", () => {
  if (confirm("Yakin mau reset counter pujian di browser ini ke 0?")) {
    praiseCount = 0;
    comboCount = 0;
    hypePercent = 0;
    saveCount(0);
    comboBadgeEl.textContent = "COMBO x0";
    updateRankUI();
    updateHypeUI();
  }
});

praiseForm.addEventListener("submit", handleNoteSubmit);

// ==========================================================
// INISIALISASI HALAMAN
// ==========================================================
updateRankUI();
updateHypeUI();
renderNotes();
