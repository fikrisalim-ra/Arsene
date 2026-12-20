/* ==========================================================
   ARSENE APPRECIATION SITE V2 — PURE VANILLA JAVASCRIPT
   Fitur: Filter Kategori (Persona / CS2 / DKV), Discord Mention,
   Web Audio SFX, Baton Pass Combo, All-Out Praise, 3D Tilt & Guestbook.
   ========================================================== */

const ARSENE_DISCORD_ID = "603224620874858518";
const ARSENE_MENTION = `<@${ARSENE_DISCORD_ID}>`;

const STORAGE_KEYS = {
  COUNT: "arsene_praise_count_v2",
  NOTES: "arsene_praise_notes_v2",
  SFX: "arsene_sfx_enabled_v2",
};

// Bank kalimat pujian lengkap (Persona, CS2, DKV / Design Graphic & Editing)
const PRAISE_LIST = [
  // --- PERSONA ---
  {
    category: "persona",
    text: "RNG di Velvet Room aja sungkem kalau Arsene yang lagi fusion Persona.",
    author: "— Igor (Penjaga Velvet Room)",
  },
  {
    category: "persona",
    text: "Kalo Arsene masuk voice channel, otomatis BGM tongkrongan berubah jadi Last Surprise.",
    author: "— Anak-anak Discord",
  },
  {
    category: "persona",
    text: "Orang lain buka guide biar Confidant MAX semua. Arsene? Main pake insting doang langsung 100%.",
    author: "— Pengamat Metaverse",
  },
  {
    category: "persona",
    text: "Lawan secret boss Persona di difficulty Merciless sambil santai? Cuma Arsene yang bisa senyum-senyum doang.",
    author: "— Saksi Mata Stream Discord",
  },
  {
    category: "persona",
    text: "Shadow paling serem di Mementos langsung minta ampun begitu denger langkah kaki Arsene.",
    author: "— Laporan Patroli Morgana",
  },
  {
    category: "persona",
    text: "Baton Pass ke Arsene tuh jaminan 100% musuh langsung rata dalam satu giliran.",
    author: "— Rekan Satu Party",
  },
  {
    category: "persona",
    text: "Nama Discord Arsene, PFP Joker—selera RPG dan musiknya emang udah top tier sejak awal.",
    author: "— Warga Tongkrongan",
  },

  // --- CS2 ---
  {
    category: "cs2",
    text: "Aim one-tap Arsene di CS2 lebih presisi daripada anchor point Pen Tool di Illustrator!",
    author: "— Korban Headshot Mirage",
  },
  {
    category: "cs2",
    text: "Baru musuh nongol sepersekian detik dari mid, crosshair Arsene udah duluan ngucapin selamat tinggal.",
    author: "— Tim Lawan yang Kena Mental",
  },
  {
    category: "cs2",
    text: "Kalo Arsene udah hidup sendirian clutch 1v5 di CS2, anak-anak VC tinggal duduk santai sambil siapin tepuk tangan.",
    author: "— Rekan Mabar CS2",
  },
  {
    category: "cs2",
    text: "Top frag langganan! Kalau Arsene pegang AK-47 atau AWP, tim musuh mendadak rajin eco round.",
    author: "— Scoreboard CS2",
  },
  {
    category: "cs2",
    text: "Smoke lineup hafal, crosshair placement rapi, reaction time gak ngotak—Arsene beneran pro player nyamar.",
    author: "— Analis Matchmaking",
  },
  {
    category: "cs2",
    text: "Mabar CS2 bareng Arsene tuh ibarat naik taksi VIP: tinggal duduk manis, tau-tau udah carry sampai menang.",
    author: "— Temen Satu Lobby",
  },
  {
    category: "cs2",
    text: "Musuh di CS2 sampai ngecek profil Steam Arsene saking gak percaya sama aim-nya yang kelewat wangi.",
    author: "— Chat All Musuh",
  },

  // --- DKV / DESIGN GRAPHIC & EDITING ---
  {
    category: "dkv",
    text: "Mata elang anak DKV! Elemen geser 1 pixel aja langsung ketahuan sama Arsene, estetikanya gak pernah gagal.",
    author: "— Asosiasi Grid & Margin",
  },
  {
    category: "dkv",
    text: "Design graphic buatan Arsene itu anti revisi. Baru kirim draft pertama aja langsung bikin semua orang bilang 'ANJAY KEREN!'.",
    author: "— Klien yang Langsung ACC",
  },
  {
    category: "dkv",
    text: "Editing video Arsene transisinya terlalu halus—keyframe, pacing, sampai sync beat musiknya bikin merinding.",
    author: "— Penonton Montase & Konten",
  },
  {
    category: "dkv",
    text: "Kombinasi langka di muka bumi: otak kanan jago design graphic & editing ala anak DKV, refleks tangan jago one-tap di CS2.",
    author: "— Fakta Ilmiah Tongkrongan",
  },
  {
    category: "dkv",
    text: "Pemilihan warna dan tipografi Arsene selalu pas di mata. Bikin poster iseng aja udah kelihatan kayak karya agency pro!",
    author: "— Pengagum Karya DKV",
  },
  {
    category: "dkv",
    text: "Di saat orang lain bingung layer numpuk, Arsene udah kelar render video editan kelas dewa sambil santai.",
    author: "— Timeline Premiere / AE",
  },
  {
    category: "dkv",
    text: "Anak DKV panutan! Mau bikin grafis, layout, atau editan video—semua yang disentuh Arsene otomatis naik kelas.",
    author: "— Warga Server Discord",
  },
];

const CATEGORY_LABELS = {
  all: "MODE: SEMUA SKILL",
  persona: "MODE: 🎭 PERSONA SEPUH",
  cs2: "MODE: 🎯 CS2 TOP FRAG",
  dkv: "MODE: 🎨 ANAK DKV (DESIGN & EDITING)",
};

const FX_WORDS_BY_CATEGORY = {
  all: ["1 MORE!", "GOAT!", "SEPUH!", "ONE-TAP!", "NO REVISI!", "RANK MAX!", "WANGI!", "GG PARAH!"],
  persona: ["1 MORE!", "BATON PASS!", "WILD CARD!", "RANK MAX!", "PERSONA!", "WEAK!"],
  cs2: ["ONE-TAP!", "HEADSHOT!", "ACE!", "CLUTCH KING!", "TOP FRAG!", "EZ CARRY!"],
  dkv: ["NO REVISI!", "CLEAN LAYOUT!", "KEYFRAME GOD!", "ESTETIK!", "100% ACC!", "SMOOTH EDIT!"],
};

const FAN_RANKS = [
  { min: 0, title: "Rank 1 — Fans Pemula" },
  { min: 5, title: "Rank 2 — Penonton Stream CS2" },
  { min: 15, title: "Rank 3 — Pengagum Karya DKV" },
  { min: 30, title: "Rank 4 — Rekan Mementos" },
  { min: 50, title: "Rank 5 — Confidant Akrab" },
  { min: 75, title: "Rank 7 — Murid Velvet & Adobe" },
  { min: 100, title: "Rank 10 — CONFIDANT MAX ★" },
];

const DEFAULT_NOTES = [
  {
    name: "Fikri (Creator)",
    message: "Respect buat Arsene! Awalnya cuma iseng bikin web puji-pujian buat elu, eh malah jadi keterusan bikin Pemujian wkwk. Sehat terus puh Persona, CS2 & DKV!",
    time: "Pinned ★",
  },
  {
    name: "Rekan Lobby CS2",
    message: "Tolong lain kali aim one-tap-nya dibagi-bagi dikit dong Arsene, jangan disikat semua sendiri!",
    time: "Pinned ★",
  },
  {
    name: "Fans Karya DKV",
    message: "Design graphic sama editing-nya Arsene gak pernah gagal. Beneran definisi anak DKV gacor!",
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

const praiseCategoryBadge = document.getElementById("praise-category-badge");
const praiseQuoteEl = document.getElementById("praise-quote");
const praiseTagEl = document.getElementById("praise-tag");
const comboBadgeEl = document.getElementById("combo-badge");
const hypeFillEl = document.getElementById("hype-fill");
const hypePercentEl = document.getElementById("hype-percent");

const catTabs = document.querySelectorAll(".cat-tab");
const heroPraiseBtn = document.getElementById("hero-praise-btn");
const praiseBtn = document.getElementById("praise-btn");
const allOutTriggerBtn = document.getElementById("all-out-trigger");
const copyMentionBtn = document.getElementById("copy-mention-btn");
const copyFeedbackEl = document.getElementById("copy-feedback");
const resetPraiseBtn = document.getElementById("reset-praise-btn");
const sfxToggleBtn = document.getElementById("sfx-toggle");

const copyRawMentionBtn = document.getElementById("copy-raw-mention");
const copyQuickGlazeBtn = document.getElementById("copy-quick-glaze");
const discordFeedbackEl = document.getElementById("discord-feedback");

const allOutOverlay = document.getElementById("all-out-overlay");
const allOutQuoteEl = document.getElementById("all-out-quote");
const allOutCopyDiscordBtn = document.getElementById("all-out-copy-discord");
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
let currentCategory = "all";
let lastPraiseText = "";
let comboResetTimer = null;
let notes = loadNotes();
let sfxEnabled = loadSfxSetting();
let audioCtx = null;

// ==========================================================
// WEB AUDIO API RETRO UI SFX (TANPA FILE MP3 EKSTERNAL)
// ==========================================================
function getAudioContext() {
  if (!audioCtx) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (AudioCtx) audioCtx = new AudioCtx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume();
  }
  return audioCtx;
}

function playClickSfx(combo = 1) {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  // Nada naik tipis tiap combo biar kerasa snappy ala UI game!
  const baseFreq = 340 + Math.min(combo, 12) * 32;
  osc.type = "triangle";
  osc.frequency.setValueAtTime(baseFreq, now);
  osc.frequency.exponentialRampToValueAtTime(baseFreq * 1.45, now + 0.08);

  gain.gain.setValueAtTime(0.11, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.11);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.12);
}

function playAllOutSfx() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const chord = [440, 554.37, 659.25, 880]; // A major punchy chord
  const now = ctx.currentTime;

  chord.forEach((freq, idx) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(freq, now + idx * 0.045);

    gain.gain.setValueAtTime(0.07, now + idx * 0.045);
    gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.045 + 0.42);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + idx * 0.045);
    osc.stop(now + idx * 0.045 + 0.44);
  });
}

// ==========================================================
// STORAGE (localStorage)
// ==========================================================
function loadCount() {
  try {
    // Migrasikan counter lama v1 jika ada biar pujian user gak hilang
    const v2 = localStorage.getItem(STORAGE_KEYS.COUNT);
    const v1 = localStorage.getItem("arsene_praise_count_v1");
    const saved = Number(v2 !== null ? v2 : v1 || 0);
    return Number.isFinite(saved) && saved >= 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function saveCount(value) {
  try {
    localStorage.setItem(STORAGE_KEYS.COUNT, String(value));
  } catch {
    // Abaikan jika browser memblokir storage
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
    // Abaikan jika storage diblokir
  }
}

function loadSfxSetting() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.SFX);
    return raw === null ? true : raw === "true";
  } catch {
    return true;
  }
}

function updateSfxUI() {
  sfxToggleBtn.textContent = sfxEnabled ? "🔊 SFX" : "🔇 SFX";
  sfxToggleBtn.setAttribute("aria-pressed", String(sfxEnabled));
  sfxToggleBtn.classList.toggle("muted", !sfxEnabled);
}

// ==========================================================
// LOGIKA PUJIAN, KATEGORI, COMBO & ALL-OUT PRAISE
// ==========================================================
function getPoolByCategory(category = currentCategory) {
  if (category === "all") return PRAISE_LIST;
  return PRAISE_LIST.filter((item) => item.category === category);
}

function getRandomPraise(category = currentCategory) {
  const pool = getPoolByCategory(category);
  let chosen = pool[Math.floor(Math.random() * pool.length)];
  if (pool.length > 1 && chosen.text === lastPraiseText) {
    const nextIdx = (pool.indexOf(chosen) + 1) % pool.length;
    chosen = pool[nextIdx];
  }
  lastPraiseText = chosen.text;
  return chosen;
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
    allOutTriggerBtn.classList.add("pulse-glow");
  } else {
    allOutTriggerBtn.classList.add("hidden");
    allOutTriggerBtn.classList.remove("pulse-glow");
  }
}

function spawnFloatingFx(x, y, customText) {
  const pool = FX_WORDS_BY_CATEGORY[currentCategory] || FX_WORDS_BY_CATEGORY.all;
  const word = customText || pool[Math.floor(Math.random() * pool.length)];

  const el = document.createElement("div");
  el.className = "fx-pop";
  el.textContent = word;

  const offsetX = (Math.random() - 0.5) * 80;
  el.style.left = `${x + offsetX}px`;
  el.style.top = `${y - 12}px`;

  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 920);
}

function triggerPraise(event) {
  praiseCount += 1;
  saveCount(praiseCount);
  updateRankUI();

  comboCount += 1;
  comboBadgeEl.textContent = `COMBO x${comboCount}`;
  comboBadgeEl.classList.remove("pop");
  void comboBadgeEl.offsetWidth;
  comboBadgeEl.classList.add("pop");

  playClickSfx(comboCount);

  clearTimeout(comboResetTimer);
  comboResetTimer = setTimeout(() => {
    comboCount = 0;
    comboBadgeEl.textContent = "COMBO x0";
  }, 4200);

  if (hypePercent < 100) {
    hypePercent = Math.min(100, hypePercent + 20);
    updateHypeUI();
  }

  const item = getRandomPraise();
  praiseQuoteEl.textContent = `"${item.text}"`;
  praiseTagEl.textContent = item.author;
  praiseQuoteEl.classList.remove("bump");
  void praiseQuoteEl.offsetWidth;
  praiseQuoteEl.classList.add("bump");

  const clickX = event && event.clientX ? event.clientX : window.innerWidth / 2;
  const clickY = event && event.clientY ? event.clientY : window.innerHeight / 2;
  spawnFloatingFx(clickX, clickY);
}

function openAllOutPraise() {
  const chosen = getRandomPraise("all");
  allOutQuoteEl.textContent = `"${chosen.text}"`;
  allOutOverlay.classList.remove("hidden");

  playAllOutSfx();

  // Bonus +5 pujian karena berhasil trigger All-Out Praise!
  praiseCount += 5;
  saveCount(praiseCount);
  updateRankUI();

  hypePercent = 0;
  updateHypeUI();
}

function closeAllOutPraise() {
  allOutOverlay.classList.add("hidden");
}

// ==========================================================
// CLIPBOARD HELPER & DISCORD MENTION
// ==========================================================
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const temp = document.createElement("textarea");
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand("copy");
    temp.remove();
    return true;
  }
}

function showTemporaryFeedback(element, message) {
  element.textContent = message;
  clearTimeout(element._timer);
  element._timer = setTimeout(() => {
    element.textContent = "";
  }, 3400);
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

  notes.unshift({
    name,
    message,
    time: `Baru saja (${formattedTime})`,
  });

  if (notes.length > 30) {
    notes = notes.slice(0, 30);
  }

  saveNotes(notes);
  renderNotes();

  praiseCount += 1;
  saveCount(praiseCount);
  updateRankUI();
  playClickSfx(5);

  praiseForm.reset();
  spawnFloatingFx(window.innerWidth / 2, window.innerHeight / 2, "PUJIAN DITERIMA! ★");
}

// ==========================================================
// EFEK 3D TILT RINGAN UNTUK PORTRAIT & CALLING CARD
// ==========================================================
function attachTiltEffect(elementId, maxTilt = 9) {
  const el = document.getElementById(elementId);
  if (!el) return;

  el.addEventListener("mousemove", (e) => {
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    const rotateY = x * maxTilt * 2;
    const rotateX = -y * maxTilt * 2;
    el.style.transform = `rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`;
  });

  el.addEventListener("mouseleave", () => {
    el.style.transform = "";
  });
}

// ==========================================================
// SCROLL REVEAL (IntersectionObserver)
// ==========================================================
function initScrollReveal() {
  const sections = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    sections.forEach((sec) => sec.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  sections.forEach((sec) => observer.observe(sec));
}

// ==========================================================
// EVENT LISTENERS
// ==========================================================
catTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    currentCategory = tab.dataset.category || "all";

    catTabs.forEach((t) => {
      const isActive = t === tab;
      t.classList.toggle("active", isActive);
      t.setAttribute("aria-selected", String(isActive));
    });

    praiseCategoryBadge.textContent = CATEGORY_LABELS[currentCategory] || CATEGORY_LABELS.all;

    // Langsung tampilkan contoh pujian dari kategori yang baru dipilih
    const item = getRandomPraise(currentCategory);
    praiseQuoteEl.textContent = `"${item.text}"`;
    praiseTagEl.textContent = item.author;
    playClickSfx(2);
  });
});

praiseBtn.addEventListener("click", triggerPraise);

heroPraiseBtn.addEventListener("click", (event) => {
  triggerPraise(event);
  document.getElementById("mesin-pujian").scrollIntoView({ behavior: "smooth" });
});

allOutTriggerBtn.addEventListener("click", openAllOutPraise);
closeAllOutBtn.addEventListener("click", closeAllOutPraise);

allOutOverlay.addEventListener("click", (event) => {
  if (event.target.classList.contains("all-out-backdrop")) {
    closeAllOutPraise();
  }
});

// Copy pujian + mention Discord Arsene dari Mesin Pujian
copyMentionBtn.addEventListener("click", async () => {
  const text = `${ARSENE_MENTION} ${praiseQuoteEl.textContent} ★`;
  await copyText(text);
  playClickSfx(4);
  showTemporaryFeedback(
    copyFeedbackEl,
    "Berhasil di-copy dengan tag Discord Arsene! Tinggal Ctrl+V di server."
  );
});

// Copy dari overlay All-Out Praise
allOutCopyDiscordBtn.addEventListener("click", async () => {
  const text = `${ARSENE_MENTION} ★ ALL-OUT PRAISE ★ ${allOutQuoteEl.textContent}`;
  await copyText(text);
  playClickSfx(6);
  allOutCopyDiscordBtn.querySelector("span").textContent = "✅ COPIED! PASTE KE DISCORD";
  setTimeout(() => {
    allOutCopyDiscordBtn.querySelector("span").textContent = "📋 COPY + TAG ARSENE DI DISCORD";
  }, 2400);
});

// Section Discord Direct Praise buttons
copyRawMentionBtn.addEventListener("click", async () => {
  await copyText(ARSENE_MENTION);
  playClickSfx(3);
  showTemporaryFeedback(
    discordFeedbackEl,
    `Tag ${ARSENE_MENTION} berhasil di-copy! Paste di Discord biar Arsene langsung ke-mention.`
  );
});

copyQuickGlazeBtn.addEventListener("click", async () => {
  const randomItem = getRandomPraise("all");
  const text = `${ARSENE_MENTION} "${randomItem.text}" ★`;
  await copyText(text);
  playClickSfx(5);
  showTemporaryFeedback(
    discordFeedbackEl,
    `Pujian random + tag Arsene berhasil di-copy! Langsung paste di Discord sekarang.`
  );
});

// Toggle SFX
sfxToggleBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  try {
    localStorage.setItem(STORAGE_KEYS.SFX, String(sfxEnabled));
  } catch {
    // Abaikan
  }
  updateSfxUI();
  if (sfxEnabled) playClickSfx(3);
});

// Reset Counter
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

// Keyboard shortcuts: Escape untuk tutup modal, Space untuk spam puji!
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !allOutOverlay.classList.contains("hidden")) {
    closeAllOutPraise();
    return;
  }

  const activeTag = document.activeElement ? document.activeElement.tagName : "";
  const isTyping = activeTag === "INPUT" || activeTag === "TEXTAREA" || activeTag === "BUTTON";

  if (event.code === "Space" && !isTyping && allOutOverlay.classList.contains("hidden")) {
    event.preventDefault();
    triggerPraise(null);
  }
});

// ==========================================================
// INISIALISASI HALAMAN
// ==========================================================
updateRankUI();
updateHypeUI();
updateSfxUI();
renderNotes();
attachTiltEffect("hero-tilt-card", 8);
attachTiltEffect("calling-card-tilt", 6);
initScrollReveal();
