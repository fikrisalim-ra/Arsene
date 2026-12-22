/* ==========================================================
   ARSENE APPRECIATION SITE V3 — PURE VANILLA JAVASCRIPT
   Fitur: 36 Pujian (Persona, CS2, osu! STD, DKV, Kopi Kajenan),
   Cafe Kajenan Coffee Brew, Phantom Trophies + Toast,
   Web Audio SFX, Scroll Progress, 3D Tilt & Guestbook.
   ========================================================== */

const STORAGE_KEYS = {
  COUNT: "arsene_praise_count_v3",
  NOTES: "arsene_praise_notes_v3",
  SFX: "arsene_sfx_enabled_v3",
  BREWS: "arsene_kajenan_brews_v3",
  TROPHIES: "arsene_trophies_v3",
};

// Bank 36 kalimat pujian (Persona, CS2, osu! STD, DKV & Editing, Kopi & Cafe Kajenan)
const PRAISE_LIST = [
  // --- PERSONA (7) ---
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
    text: "Nama Arsene, PFP Joker, terus punya cafe kopi sendiri kayak Leblanc. Ini sih bukan fans Persona lagi—ini Joker versi dunia nyata!",
    author: "— Warga Tongkrongan",
  },

  // --- CS2 (7) ---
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
    text: "Mabar CS2 bareng Arsene tuh ibarat naik taksi VIP: tinggal duduk manis, tau-tau udah di-carry sampai menang.",
    author: "— Temen Satu Lobby",
  },
  {
    category: "cs2",
    text: "Musuh di CS2 sampai ngecek Steam profile ArseNe- saking gak percaya sama aim-nya yang kelewat wangi.",
    author: "— Chat All Musuh",
  },

  // --- OSU! STD (7) ---
  {
    category: "osu",
    text: "Tangan Arsene main osu! STD geraknya lebih cepet dari mata penonton yang cuma bisa melongo lihat kursornya terbang!",
    author: "— Penonton Replay osu! STD",
  },
  {
    category: "osu",
    text: "Jump map rapat, stream ngebut, sampai akurasi tinggi—semuanya dilibas bersih sama Arsene di osu! STD.",
    author: "— Komunitas Klik Lingkaran",
  },
  {
    category: "osu",
    text: "Pantesan aim CS2-nya tajem banget, lha wong pemanasannya aja klik lingkaran kecepatan cahaya di osu! STD!",
    author: "— Teori Aim Tongkrongan",
  },
  {
    category: "osu",
    text: "Stamina jari Arsene buat nge-stream beatmap osu! udah kayak keyboard mekanikal ber-turbo. Gak ada capeknya!",
    author: "— Pengamat Profile osu! #18352852",
  },
  {
    category: "osu",
    text: "Orang lain baru lihat Approach Circle muncul udah panik. Arsene? Santai klik 300 terus sampai Full Combo!",
    author: "— Fans Rhythm Game",
  },
  {
    category: "osu",
    text: "Kursor osu! Arsene geraknya kayak pakai magnet ke tengah circle. Akurasinya bikin iri satu server!",
    author: "— Spectator Mode",
  },
  {
    category: "osu",
    text: "Kalau Peppy lihat gameplay osu! STD-nya Arsene, mungkin langsung dikasih badge penghormatan khusus.",
    author: "— Warga osu! Indonesia",
  },

  // --- DKV / DESIGN GRAPHIC & EDITING (8) ---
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
    text: "Editing video di channel @ArseNe-Ch transisinya terlalu halus—keyframe, pacing, sampai sync beat musiknya bikin merinding.",
    author: "— Subscriber Setia @ArseNe-Ch",
  },
  {
    category: "dkv",
    text: "Kombinasi langka di muka bumi: otak kanan jago design graphic & editing ala anak DKV, refleks tangan jago CS2 & osu! STD.",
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
    author: "— Timeline Editing",
  },
  {
    category: "dkv",
    text: "Belom subscribe @ArseNe-Ch? Rugi besar! Itu tempat bukti nyata kalau sentuhan editing anak DKV tuh beda kelas.",
    author: "— Tim Promosi Tongkrongan",
  },
  {
    category: "dkv",
    text: "Semua yang disentuh Arsene—dari thumbnail, layout grafis, sampai motion—otomatis langsung naik kasta jadi estetik!",
    author: "— Warga Server Discord",
  },

  // --- KOPI & CAFE KAJENAN (7) ---
  {
    category: "kopi",
    text: "Di Persona 5 ada Cafe Leblanc, di dunia nyata ada Cafe Kajenan punya Arsene! Bener-bener Master Coffee real life.",
    author: "— Sojiro Sakura (Approve ★)",
  },
  {
    category: "kopi",
    text: "Sekali seruput kopi racikan barista Arsene di Cafe Kajenan, SP langsung penuh +100 dan siap lanjut push rank!",
    author: "— Pelanggan Setia Kajenan",
  },
  {
    category: "kopi",
    text: "Anak DKV yang juga jago jadi barista? Gak heran menu & estetika Cafe Kajenan pasti juara di rasa sekaligus di mata!",
    author: "— Penikmat Kopi Estetik",
  },
  {
    category: "kopi",
    text: "Bukan cuma jago klik mouse di CS2 & osu!, tangan Arsene juga luwes banget meracik kopi di balik bar Kajenan.",
    author: "— Barista Enthusiast",
  },
  {
    category: "kopi",
    text: "Kalau ngopi di Cafe Kajenan sambil dengerin OST Beneath the Mask, rasanya udah kayak nongkrong di markas Phantom Thieves.",
    author: "— Pengunjung Impian",
  },
  {
    category: "kopi",
    text: "Masih muda udah punya skill desain, jago game, PLUS punya cafe kopi sendiri bernama Kajenan. Arsene emang panutan banget!",
    author: "— Warga Tongkrongan Bangga",
  },
  {
    category: "kopi",
    text: "Takaran kopi Arsene selalu pas kayak akurasi 300 di osu!—gak pernah meleset, nikmatnya selalu nendang!",
    author: "— Reviewer Kopi #1",
  },
];

const KAJENAN_MENU = [
  "Kajenan Signature Pour-Over — Aroma nikmat, SP langsung pulih +100!",
  "Leblanc × Kajenan Espresso — Fokus naik 200%, siap one-tap & FC osu!",
  "Wild Card Latte Art — Rapi banget latte art-nya, kelihatan sentuhan anak DKV!",
  "Kajenan Cold Brew — Adem, seger, cocok nemenin render video @ArseNe-Ch!",
  "Master Arsene Special Blend — Racikan rahasia bintang lima, bikin nagih!",
];

const CATEGORY_LABELS = {
  all: "MODE: SEMUA SKILL",
  persona: "MODE: 🎭 PERSONA SEPUH",
  cs2: "MODE: 🎯 CS2 TOP FRAG",
  osu: "MODE: ⭕ OSU! STD AIM DEWA",
  dkv: "MODE: 🎨 DKV & EDITING",
  kopi: "MODE: ☕ KOPI & CAFE KAJENAN",
};

const FX_WORDS_BY_CATEGORY = {
  all: ["1 MORE!", "GOAT!", "ONE-TAP!", "300! FC!", "NO REVISI!", "SP +100 ☕", "RANK MAX!", "GG PARAH!"],
  persona: ["1 MORE!", "BATON PASS!", "WILD CARD!", "RANK MAX!", "PERSONA!", "WEAK!"],
  cs2: ["ONE-TAP!", "HEADSHOT!", "ACE!", "CLUTCH KING!", "TOP FRAG!", "EZ CARRY!"],
  osu: ["300!", "FULL COMBO!", "SS RANK!", "GOD AIM!", "SPEED DEMON!", "PP RECORD!"],
  dkv: ["NO REVISI!", "CLEAN LAYOUT!", "KEYFRAME GOD!", "ESTETIK!", "100% ACC!", "SMOOTH EDIT!"],
  kopi: ["SP +100 ☕", "KAJENAN TOP!", "MASTER BARISTA!", "NIKMAT!", "AROMA WANGI!", "LEBLANC IRL!"],
};

const FAN_RANKS = [
  { min: 0, title: "Rank 1 — Fans Pemula" },
  { min: 5, title: "Rank 2 — Penonton @ArseNe-Ch" },
  { min: 15, title: "Rank 3 — Pelanggan Cafe Kajenan" },
  { min: 30, title: "Rank 4 — Saksi Aim CS2 & osu!" },
  { min: 50, title: "Rank 5 — Pengagum Karya DKV" },
  { min: 80, title: "Rank 8 — Rekan Mementos" },
  { min: 120, title: "Rank 10 — CONFIDANT MAX ★" },
];

const TROPHY_DEFS = [
  { id: "first_glaze", label: "★ First Glaze", desc: "Kasih pujian pertama buat Arsene" },
  { id: "combo_10", label: "🔥 Combo x10", desc: "Tembus Baton Pass Combo x10" },
  { id: "all_out", label: "⚡ All-Out Fan", desc: "Picu All-Out Praise 100%" },
  { id: "kajenan", label: "☕ Kajenan Regular", desc: "Seduh kopi virtual Cafe Kajenan" },
  { id: "supporter", label: "🔗 True Supporter", desc: "Kunjungi profil Arsene atau tulis note" },
];

const DEFAULT_NOTES = [
  {
    name: "Fikri (Creator)",
    message: "Respect gede buat Arsene! Sepuh Persona, jago CS2 & osu! STD, anak DKV, terus punya Cafe Kajenan pula. Sukses terus buat Kajenan & channel @ArseNe-Ch!",
    time: "Pinned ★",
  },
  {
    name: "Pelanggan Cafe Kajenan",
    message: "Beneran Joker versi dunia nyata—abis ngurus kopi nikmat di Kajenan langsung lanjut one-tap CS2 & FC osu! STD!",
    time: "Pinned ★",
  },
  {
    name: "Subscriber @ArseNe-Ch",
    message: "Editannya rapi banget, desainnya cakep, gameplay-nya wangi. Kurang apa lagi coba Arsene ini?!",
    time: "Pinned ★",
  },
];

// ==========================================================
// AMBIL ELEMEN DOM
// ==========================================================
const scrollProgressEl = document.getElementById("scroll-progress");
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
const quickBrewBtn = document.getElementById("quick-brew-btn");
const kajenanBrewBtn = document.getElementById("kajenan-brew-btn");
const coffeeCupAnim = document.getElementById("coffee-cup-anim");
const brewStatusEl = document.getElementById("brew-status");
const brewLogEl = document.getElementById("brew-log");
const brewCountEl = document.getElementById("brew-count");

const resetPraiseBtn = document.getElementById("reset-praise-btn");
const sfxToggleBtn = document.getElementById("sfx-toggle");

const trophyCountEl = document.getElementById("trophy-count");
const trophyListEl = document.getElementById("trophy-list");
const toastContainer = document.getElementById("toast-container");

const allOutOverlay = document.getElementById("all-out-overlay");
const allOutQuoteEl = document.getElementById("all-out-quote");
const closeAllOutBtn = document.getElementById("close-all-out");

const fxLayer = document.getElementById("fx-layer");

const praiseForm = document.getElementById("praise-form");
const senderNameInput = document.getElementById("sender-name");
const senderMessageInput = document.getElementById("sender-message");
const praiseWallList = document.getElementById("praise-wall-list");
const socialHubCards = document.querySelectorAll(".hub-card");

// ==========================================================
// STATE APLIKASI
// ==========================================================
let praiseCount = loadCount();
let brewCount = loadNumber(STORAGE_KEYS.BREWS, 0);
let unlockedTrophies = loadTrophies();
let comboCount = 0;
let hypePercent = 0;
let currentCategory = "all";
let lastPraiseText = "";
let comboResetTimer = null;
let notes = loadNotes();
let sfxEnabled = loadSfxSetting();
let audioCtx = null;

// ==========================================================
// WEB AUDIO API RETRO UI SFX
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

function playBrewSfx() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const notesFreq = [523.25, 659.25, 783.99]; // C5 - E5 - G5 chime hangat
  const now = ctx.currentTime;

  notesFreq.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + i * 0.07);

    gain.gain.setValueAtTime(0.09, now + i * 0.07);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.07 + 0.28);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.07);
    osc.stop(now + i * 0.07 + 0.3);
  });
}

function playAllOutSfx() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const chord = [440, 554.37, 659.25, 880];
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
// STORAGE HELPERS (localStorage)
// ==========================================================
function loadNumber(key, fallback = 0) {
  try {
    const val = Number(localStorage.getItem(key));
    return Number.isFinite(val) && val >= 0 ? val : fallback;
  } catch {
    return fallback;
  }
}

function loadCount() {
  try {
    const v3 = localStorage.getItem(STORAGE_KEYS.COUNT);
    const v2 = localStorage.getItem("arsene_praise_count_v2");
    const v1 = localStorage.getItem("arsene_praise_count_v1");
    const raw = v3 !== null ? v3 : v2 !== null ? v2 : v1 || 0;
    const saved = Number(raw);
    return Number.isFinite(saved) && saved >= 0 ? saved : 0;
  } catch {
    return 0;
  }
}

function saveValue(key, value) {
  try {
    localStorage.setItem(key, String(value));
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

function loadTrophies() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TROPHIES);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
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
// TROPHY & TOAST SYSTEM
// ==========================================================
function renderTrophies() {
  trophyListEl.innerHTML = "";
  trophyCountEl.textContent = `${unlockedTrophies.length} / ${TROPHY_DEFS.length}`;

  TROPHY_DEFS.forEach((trophy) => {
    const pill = document.createElement("span");
    const isUnlocked = unlockedTrophies.includes(trophy.id);
    pill.className = `trophy-pill ${isUnlocked ? "unlocked" : ""}`;
    pill.textContent = trophy.label;
    pill.title = `${trophy.desc} (${isUnlocked ? "Unlocked!" : "Belum terbuka"})`;
    trophyListEl.appendChild(pill);
  });
}

function showToast(kicker, title) {
  const toast = document.createElement("div");
  toast.className = "p5-toast";

  const k = document.createElement("div");
  k.className = "p5-toast-kicker";
  k.textContent = kicker;

  const t = document.createElement("div");
  t.className = "p5-toast-title";
  t.textContent = title;

  toast.appendChild(k);
  toast.appendChild(t);
  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(30px) skewX(-6deg)";
    toast.style.transition = "opacity 0.25s ease, transform 0.25s ease";
    setTimeout(() => toast.remove(), 260);
  }, 3200);
}

function unlockTrophy(trophyId) {
  if (unlockedTrophies.includes(trophyId)) return;
  const def = TROPHY_DEFS.find((t) => t.id === trophyId);
  if (!def) return;

  unlockedTrophies.push(trophyId);
  saveValue(STORAGE_KEYS.TROPHIES, JSON.stringify(unlockedTrophies));
  renderTrophies();
  showToast("★ TROPHY UNLOCKED!", `${def.label} — ${def.desc}`);
}

// ==========================================================
// LOGIKA PUJIAN, KATEGORI, COMBO, KOPI & ALL-OUT PRAISE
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
  brewCountEl.textContent = brewCount;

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

function spawnFloatingFx(x, y, customText, categoryOverride) {
  const cat = categoryOverride || currentCategory;
  const pool = FX_WORDS_BY_CATEGORY[cat] || FX_WORDS_BY_CATEGORY.all;
  const word = customText || pool[Math.floor(Math.random() * pool.length)];

  const el = document.createElement("div");
  el.className = "fx-pop";
  el.textContent = word;

  const offsetX = (Math.random() - 0.5) * 85;
  el.style.left = `${x + offsetX}px`;
  el.style.top = `${y - 12}px`;

  fxLayer.appendChild(el);
  setTimeout(() => el.remove(), 920);
}

function triggerPraise(event) {
  praiseCount += 1;
  saveValue(STORAGE_KEYS.COUNT, praiseCount);
  updateRankUI();
  unlockTrophy("first_glaze");

  comboCount += 1;
  comboBadgeEl.textContent = `COMBO x${comboCount}`;
  comboBadgeEl.classList.remove("pop");
  void comboBadgeEl.offsetWidth;
  comboBadgeEl.classList.add("pop");

  if (comboCount >= 10) {
    unlockTrophy("combo_10");
  }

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

function triggerKajenanBrew(event) {
  brewCount += 1;
  praiseCount += 3;
  saveValue(STORAGE_KEYS.BREWS, brewCount);
  saveValue(STORAGE_KEYS.COUNT, praiseCount);
  updateRankUI();
  unlockTrophy("kajenan");

  hypePercent = Math.min(100, hypePercent + 50);
  updateHypeUI();

  // Tampilkan kalimat kopi spesial di Mesin Pujian & Widget Kajenan
  const coffeePraise = getRandomPraise("kopi");
  praiseQuoteEl.textContent = `"${coffeePraise.text}"`;
  praiseTagEl.textContent = coffeePraise.author;

  const menuText = KAJENAN_MENU[Math.floor(Math.random() * KAJENAN_MENU.length)];
  brewStatusEl.textContent = "SP PULIH +100! ★";
  brewLogEl.textContent = menuText;

  coffeeCupAnim.classList.remove("brew-bounce");
  void coffeeCupAnim.offsetWidth;
  coffeeCupAnim.classList.add("brew-bounce");

  playBrewSfx();

  const clickX = event && event.clientX ? event.clientX : window.innerWidth / 2;
  const clickY = event && event.clientY ? event.clientY : window.innerHeight / 2;
  spawnFloatingFx(clickX, clickY, "☕ SP +100! KAJENAN!", "kopi");
}

function openAllOutPraise() {
  const chosen = getRandomPraise("all");
  allOutQuoteEl.textContent = `"${chosen.text}"`;
  allOutOverlay.classList.remove("hidden");

  playAllOutSfx();
  unlockTrophy("all_out");

  praiseCount += 5;
  saveValue(STORAGE_KEYS.COUNT, praiseCount);
  updateRankUI();

  hypePercent = 0;
  updateHypeUI();
}

function closeAllOutPraise() {
  allOutOverlay.classList.add("hidden");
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

  saveValue(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  renderNotes();

  praiseCount += 1;
  saveValue(STORAGE_KEYS.COUNT, praiseCount);
  updateRankUI();
  unlockTrophy("supporter");
  playClickSfx(5);

  praiseForm.reset();
  spawnFloatingFx(window.innerWidth / 2, window.innerHeight / 2, "PUJIAN DITERIMA! ★");
}

// ==========================================================
// EFEK 3D TILT, SCROLL PROGRESS & SCROLL REVEAL
// ==========================================================
function attachTiltEffect(elementId, maxTilt = 8) {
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

function updateScrollProgress() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgressEl.style.width = `${Math.min(100, Math.max(0, percent))}%`;
}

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
    { threshold: 0.1 }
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

quickBrewBtn.addEventListener("click", triggerKajenanBrew);
kajenanBrewBtn.addEventListener("click", triggerKajenanBrew);

allOutTriggerBtn.addEventListener("click", openAllOutPraise);
closeAllOutBtn.addEventListener("click", closeAllOutPraise);

allOutOverlay.addEventListener("click", (event) => {
  if (event.target.classList.contains("all-out-backdrop")) {
    closeAllOutPraise();
  }
});

// Buka trophy True Supporter saat klik kartu sosial Arsene
socialHubCards.forEach((card) => {
  card.addEventListener("click", () => {
    unlockTrophy("supporter");
    playClickSfx(4);
  });
});

// Toggle SFX
sfxToggleBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  saveValue(STORAGE_KEYS.SFX, sfxEnabled);
  updateSfxUI();
  if (sfxEnabled) playClickSfx(3);
});

// Reset Progress Lokal
resetPraiseBtn.addEventListener("click", () => {
  if (confirm("Yakin mau reset counter, cangkir kopi, & trophy di browser ini?")) {
    praiseCount = 0;
    brewCount = 0;
    comboCount = 0;
    hypePercent = 0;
    unlockedTrophies = [];

    saveValue(STORAGE_KEYS.COUNT, 0);
    saveValue(STORAGE_KEYS.BREWS, 0);
    saveValue(STORAGE_KEYS.TROPHIES, "[]");

    comboBadgeEl.textContent = "COMBO x0";
    updateRankUI();
    updateHypeUI();
    renderTrophies();
  }
});

praiseForm.addEventListener("submit", handleNoteSubmit);
window.addEventListener("scroll", updateScrollProgress, { passive: true });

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
renderTrophies();
renderNotes();
updateScrollProgress();
attachTiltEffect("hero-tilt-card", 8);
attachTiltEffect("calling-card-tilt", 6);
initScrollReveal();
