/* ==========================================================
   ARSENE APPRECIATION SITE V4 — PURE VANILLA JAVASCRIPT
   Fitur: 52 Pujian (5 Kategori), Persona 5 Calendar HUD,
   3D Flip Tarot Arcana, Canvas Star Burst, Cafe Kajenan Brew,
   6 Phantom Trophies + Toast, Mobile Drawer, Back-to-Top & SFX.
   ========================================================== */

const STORAGE_KEYS = {
  COUNT: "arsene_praise_count_v4",
  NOTES: "arsene_praise_notes_v4",
  SFX: "arsene_sfx_enabled_v4",
  BREWS: "arsene_kajenan_brews_v4",
  TROPHIES: "arsene_trophies_v4",
};

// Bank 52 kalimat pujian (Persona: 10, CS2: 10, osu! STD: 10, DKV & Editing: 11, Kopi & Kajenan: 11)
const PRAISE_LIST = [
  // --- PERSONA (10) ---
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
  {
    category: "persona",
    text: "Kalau Arsene ngirim Calling Card, targetnya gak usah nunggu boss fight—langsung tobat saat itu juga.",
    author: "— Phantom Thieves Division",
  },
  {
    category: "persona",
    text: "Manajemen SP dan jadwal harian Arsene di Persona terlalu efisien, rasanya kayak dia punya 36 jam dalam sehari.",
    author: "— Kalender Metaverse",
  },
  {
    category: "persona",
    text: "Begitu denger soundtrack Persona diputar, semua orang di server langsung otomatis keinget satu nama: Arsene!",
    author: "— Penghuni Voice Channel",
  },

  // --- CS2 (10) ---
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
  {
    category: "cs2",
    text: "Entry fragger idaman: Arsene buka site duluan, dua musuh langsung tumbang sebelum tim sempat lempar flashbang.",
    author: "— Squad Inferno & Dust2",
  },
  {
    category: "cs2",
    text: "Recoil control AK-47 Arsene udah kayak garis lurus pakai penggaris di software desain—stabil parah!",
    author: "— Penonton POV Arsene",
  },
  {
    category: "cs2",
    text: "Kalau Arsene udah bilang 'tenang, gue pegang A', seluruh tim bisa tidur nyenyak karena site dijamin aman 100%.",
    author: "— Defender Site B",
  },

  // --- OSU! STD (10) ---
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
  {
    category: "osu",
    text: "Slider berliku-liku di map bintang tinggi aja diikuti mulus banget sama Arsene, gak pernah sliderbreak!",
    author: "— Ranking Board osu!",
  },
  {
    category: "osu",
    text: "Main osu! STD sambil dengerin lagu anime/Persona terus langsung dapet skor tinggi? Cuma Arsene yang sekeren itu.",
    author: "— Penikmat Live Share Screen",
  },
  {
    category: "osu",
    text: "Refleks mata dan tangan Arsene di osu! STD udah di level beda—kalau ada lalat lewat monitor mungkin ikut ke-FC.",
    author: "— Ilmuwan Refleks Discord",
  },

  // --- DKV / DESIGN GRAPHIC & EDITING (11) ---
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
  {
    category: "dkv",
    text: "Kerning huruf yang berantakan langsung merapikan diri sendiri begitu Arsene buka software desain.",
    author: "— Dewan Tipografi Nusantara",
  },
  {
    category: "dkv",
    text: "Sound design, color grading, sampai cut-to-beat di editan Arsene tuh bikin video 1 menit berasa kayak trailer film layar lebar!",
    author: "— Penonton @ArseNe-Ch",
  },
  {
    category: "dkv",
    text: "Kalau suatu hari ada lomba desain & editing sambil push rank, Arsene udah pasti bawa pulang piala juara 1 tanpa keringat.",
    author: "— Panitia Lomba Kreatif",
  },

  // --- KOPI & CAFE KAJENAN (11) ---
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
  {
    category: "kopi",
    text: "Pagi-pagi ngeracik espresso di Cafe Kajenan, malamnya one-tap di CS2 & ngedit video. Produktivitas Arsene gak ada lawan!",
    author: "— Pengagum Work-Life Balance",
  },
  {
    category: "kopi",
    text: "Latte art buatan Arsene tuh udah kayak tugas akhir DKV dalam bentuk cangkir kopi—sayang diminum tapi rasanya terlalu enak!",
    author: "— Tim Foto Sebelum Minum",
  },
  {
    category: "kopi",
    text: "Vibes Cafe Kajenan tuh definisi tempat healing terbaik: kopi mantap, owner-nya ramah, dan estetikanya terjamin anak DKV!",
    author: "— Rekomendasi Tongkrongan",
  },
  {
    category: "kopi",
    text: "Biji kopi pilihan + tangan terampil Arsene = ramuan anti ngantuk terbaik buat nemenin maraton Persona 100 jam!",
    author: "— Departemen Kafein Metaverse",
  },
];

const KAJENAN_MENU = [
  "Kajenan Signature Pour-Over — Aroma nikmat, SP langsung pulih +100!",
  "Leblanc × Kajenan Espresso — Fokus naik 200%, siap one-tap CS2 & FC osu!",
  "Wild Card Latte Art — Rapi banget latte art-nya, kelihatan sentuhan anak DKV!",
  "Kajenan Cold Brew — Adem, seger, cocok nemenin render video @ArseNe-Ch!",
  "Master Arsene Special Blend — Racikan rahasia bintang lima, bikin nagih!",
  "Beneath the Mask V60 — Cocok banget diminum sore-sore sambil santai!",
  "Kajenan Creamy Spanish Latte — Manis pas, vibes hangat kayak Confidant Rank MAX!",
  "Phantom Thief Americano — Tajam dan nendang, setajam crosshair Arsene!",
];

const ARCANA_CARDS = [
  {
    numeral: "0 — THE FOOL",
    icon: "🎭",
    name: "WILD CARD SEPUH",
    desc: "Aura Persona Arsene lagi maksimal! Apapun yang disentuh—dari RPG sampai real life—auto punya vibe karakter utama.",
    buff: "BUFF: +100% Hoki Velvet Room & Selera Musik Top Tier!",
  },
  {
    numeral: "I — THE MAGICIAN",
    icon: "🎨",
    name: "DKV & EDITING WIZARD",
    desc: "Sisi kreatif anak DKV lagi menyala! Layout rapi, warna ciamik, dan timeline editing @ArseNe-Ch dijamin mulus tanpa revisi.",
    buff: "BUFF: Mata Elang 1px & Auto ACC Klien Hari Ini!",
  },
  {
    numeral: "IV — THE EMPEROR",
    icon: "☕",
    name: "MASTER CAFE KAJENAN",
    desc: "Aura pengusaha & barista Cafe Kajenan mendominasi! Racikan kopi kelas atas yang bikin SP seluruh tongkrongan penuh lagi.",
    buff: "BUFF: SP +100 & Vibes Cafe Leblanc IRL Aktif!",
  },
  {
    numeral: "VII — THE CHARIOT",
    icon: "🎯",
    name: "CS2 TOP FRAG MACHINE",
    desc: "Insting FPS Arsene lagi tajam-tajamnya! Crosshair langsung nempel kepala musuh, siap clutch 1v5 kapan aja.",
    buff: "BUFF: +99% Headshot Rate & Auto Carry Lobby!",
  },
  {
    numeral: "XVII — THE STAR",
    icon: "⭕",
    name: "OSU! STD SPEED DEMON",
    desc: "Kecepatan jari & refleks mata lagi di puncak! Jump rapat dan stream ngebut di osu! STD langsung dilibas sampai Full Combo.",
    buff: "BUFF: Akurasi 99.9% & Zero Sliderbreak!",
  },
  {
    numeral: "XXI — THE WORLD",
    icon: "★",
    name: "ALL-ROUNDER GOAT",
    desc: "Kartu paling langka! Semua bakat Arsene—Persona, CS2, osu! STD, DKV, YouTube, dan Cafe Kajenan—menyatu sempurna.",
    buff: "BUFF: ALL SOCIAL STATS OVERFLOW (RANK MAX+)!",
  },
];

const CATEGORY_LABELS = {
  all: "MODE: SEMUA SKILL (52)",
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
  { id: "arcana", label: "🃏 Arcana Seeker", desc: "Balik kartu Tarot Aura Arsene" },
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
const burstCanvas = document.getElementById("burst-canvas");
const backToTopBtn = document.getElementById("back-to-top");
const mobileMenuBtn = document.getElementById("mobile-menu-btn");
const mobileDrawer = document.getElementById("mobile-drawer");

const calMonthDayEl = document.getElementById("cal-month-day");
const calWeekdayEl = document.getElementById("cal-weekday");
const calPhaseEl = document.getElementById("cal-phase");
const calMoodEl = document.getElementById("cal-mood");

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

const tarotCardEl = document.getElementById("tarot-card");
const drawArcanaBtn = document.getElementById("draw-arcana-btn");
const tarotNumeralEl = document.getElementById("tarot-numeral");
const tarotIconEl = document.getElementById("tarot-icon");
const tarotNameEl = document.getElementById("tarot-name");
const tarotDescEl = document.getElementById("tarot-desc");
const arcanaBuffTextEl = document.getElementById("arcana-buff-text");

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
let brewCount = loadNumber(STORAGE_KEYS.BREWS, loadNumber("arsene_kajenan_brews_v3", 0));
let unlockedTrophies = loadTrophies();
let comboCount = 0;
let hypePercent = 0;
let currentCategory = "all";
let lastPraiseText = "";
let lastArcanaIndex = -1;
let isTarotAnimating = false;
let comboResetTimer = null;
let notes = loadNotes();
let sfxEnabled = loadSfxSetting();
let audioCtx = null;

// ==========================================================
// PERSONA 5 REAL-TIME CALENDAR HUD
// ==========================================================
function initCalendarHud() {
  const now = new Date();
  const days = ["MINGGU", "SENIN", "SELASA", "RABU", "KAMIS", "JUMAT", "SABTU"];
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const date = String(now.getDate()).padStart(2, "0");
  const hour = now.getHours();

  let phase = "AFTERNOON";
  let mood = "★ WAKTU TERBAIK BUAT MUJI ARSENE";

  if (hour >= 5 && hour < 10) {
    phase = "EARLY MORNING";
    mood = "☕ WAKTUNYA NGOPI KAJENAN & MUJI ARSENE";
  } else if (hour >= 10 && hour < 15) {
    phase = "DAYTIME";
    mood = "🎨 PRODUKTIF ALA ANAK DKV + PUSH OSU!";
  } else if (hour >= 15 && hour < 18) {
    phase = "AFTER SCHOOL";
    mood = "★ NONGKRONG DI KAJENAN SAMBIL MUJI ARSENE";
  } else if (hour >= 18 && hour < 22) {
    phase = "EVENING";
    mood = "🎯 PRIME TIME MABAR CS2 & NONTON @ARSENE-CH";
  } else {
    phase = "LATE NIGHT";
    mood = "🎭 MEMENTOS GRINDING — JANGAN LUPA ISTIRAHAT!";
  }

  calMonthDayEl.textContent = `${month}/${date}`;
  calWeekdayEl.textContent = days[now.getDay()];
  calPhaseEl.textContent = phase;
  calMoodEl.textContent = mood;
}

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

  const notesFreq = [523.25, 659.25, 783.99];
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

function playTarotSfx() {
  if (!sfxEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const mysticNotes = [392.0, 493.88, 587.33, 783.99];
  const now = ctx.currentTime;

  mysticNotes.forEach((freq, i) => {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + i * 0.055);

    gain.gain.setValueAtTime(0.08, now + i * 0.055);
    gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.055 + 0.35);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now + i * 0.055);
    osc.stop(now + i * 0.055 + 0.36);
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
// CANVAS PHANTOM STARS BURST (ALL-OUT PRAISE EFFECT)
// ==========================================================
function launchStarBurst() {
  if (!burstCanvas) return;
  const ctx = burstCanvas.getContext("2d");
  if (!ctx) return;

  burstCanvas.width = window.innerWidth;
  burstCanvas.height = window.innerHeight;

  const colors = ["#d90429", "#ffe600", "#ffffff", "#00d2ff", "#ff66aa"];
  const particles = [];
  const centerX = burstCanvas.width / 2;
  const centerY = burstCanvas.height / 2;

  for (let i = 0; i < 60; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 4 + Math.random() * 11;
    particles.push({
      x: centerX,
      y: centerY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 2.5,
      size: 6 + Math.random() * 10,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
    });
  }

  function drawStar(x, y, r, rot, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = Math.max(0, alpha);
    ctx.fillStyle = color;
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
      const a1 = (i * 2 * Math.PI) / 5 - Math.PI / 2;
      const a2 = a1 + Math.PI / 5;
      ctx.lineTo(Math.cos(a1) * r, Math.sin(a1) * r);
      ctx.lineTo(Math.cos(a2) * (r * 0.45), Math.sin(a2) * (r * 0.45));
    }
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
    let alive = false;

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravitasi lembut
      p.rotation += p.vRot;
      p.alpha -= 0.016;
      if (p.alpha > 0) {
        alive = true;
        drawStar(p.x, p.y, p.size, p.rotation, p.color, p.alpha);
      }
    });

    frame += 1;
    if (alive && frame < 95) {
      requestAnimationFrame(animate);
    } else {
      ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
    }
  }

  requestAnimationFrame(animate);
}

// ==========================================================
// STORAGE HELPERS (localStorage)
// ==========================================================
function loadNumber(key, fallback = 0) {
  try {
    const raw = localStorage.getItem(key);
    if (raw === null) return fallback;
    const val = Number(raw);
    return Number.isFinite(val) && val >= 0 ? val : fallback;
  } catch {
    return fallback;
  }
}

function loadCount() {
  try {
    const keys = [
      STORAGE_KEYS.COUNT,
      "arsene_praise_count_v3",
      "arsene_praise_count_v2",
      "arsene_praise_count_v1",
    ];
    for (const k of keys) {
      const raw = localStorage.getItem(k);
      if (raw !== null) {
        const num = Number(raw);
        if (Number.isFinite(num) && num >= 0) return num;
      }
    }
    return 0;
  } catch {
    return 0;
  }
}

function saveValue(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {
    // Abaikan jika storage diblokir browser
  }
}

function loadNotes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.NOTES) || localStorage.getItem("arsene_praise_notes_v3");
    if (!raw) return [...DEFAULT_NOTES];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : [...DEFAULT_NOTES];
  } catch {
    return [...DEFAULT_NOTES];
  }
}

function loadTrophies() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.TROPHIES) || localStorage.getItem("arsene_trophies_v3");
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
// LOGIKA PUJIAN, KATEGORI, COMBO, KOPI, TAROT & ALL-OUT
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

function drawArcanaCard(event) {
  if (isTarotAnimating) return;

  const pickNextArcana = () => {
    let idx = Math.floor(Math.random() * ARCANA_CARDS.length);
    if (idx === lastArcanaIndex) {
      idx = (idx + 1) % ARCANA_CARDS.length;
    }
    lastArcanaIndex = idx;
    return ARCANA_CARDS[idx];
  };

  const applyArcana = () => {
    const card = pickNextArcana();
    tarotNumeralEl.textContent = card.numeral;
    tarotIconEl.textContent = card.icon;
    tarotNameEl.textContent = card.name;
    tarotDescEl.textContent = card.desc;
    arcanaBuffTextEl.textContent = `${card.numeral} — ${card.buff}`;

    tarotCardEl.classList.add("is-flipped");
    playTarotSfx();
    unlockTrophy("arcana");

    praiseCount += 2;
    hypePercent = Math.min(100, hypePercent + 20);
    saveValue(STORAGE_KEYS.COUNT, praiseCount);
    updateRankUI();
    updateHypeUI();

    const clickX = event && event.clientX ? event.clientX : window.innerWidth / 2;
    const clickY = event && event.clientY ? event.clientY : window.innerHeight / 2;
    spawnFloatingFx(clickX, clickY, `🃏 ${card.numeral}!`, "persona");
  };

  // Kalau kartu sedang terbuka, tutup sebentar lalu buka kartu baru biar animasi flip-nya terasa
  if (tarotCardEl.classList.contains("is-flipped")) {
    isTarotAnimating = true;
    tarotCardEl.classList.remove("is-flipped");
    setTimeout(() => {
      applyArcana();
      isTarotAnimating = false;
    }, 340);
  } else {
    applyArcana();
  }
}

function openAllOutPraise() {
  const chosen = getRandomPraise("all");
  allOutQuoteEl.textContent = `"${chosen.text}"`;
  allOutOverlay.classList.remove("hidden");

  playAllOutSfx();
  launchStarBurst();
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
// EFEK 3D TILT, SCROLL PROGRESS, BACK-TO-TOP & SCROLL REVEAL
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

function handleScrollUI() {
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  scrollProgressEl.style.width = `${Math.min(100, Math.max(0, percent))}%`;

  if (scrollTop > 420) {
    backToTopBtn.classList.remove("hidden");
  } else {
    backToTopBtn.classList.add("hidden");
  }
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

drawArcanaBtn.addEventListener("click", drawArcanaCard);
tarotCardEl.addEventListener("click", drawArcanaCard);
tarotCardEl.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.code === "Space") {
    event.preventDefault();
    drawArcanaCard(null);
  }
});

allOutTriggerBtn.addEventListener("click", openAllOutPraise);
closeAllOutBtn.addEventListener("click", closeAllOutPraise);

allOutOverlay.addEventListener("click", (event) => {
  if (event.target.classList.contains("all-out-backdrop")) {
    closeAllOutPraise();
  }
});

// Mobile Drawer Menu
mobileMenuBtn.addEventListener("click", () => {
  const isHidden = mobileDrawer.classList.toggle("hidden");
  mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
  mobileMenuBtn.textContent = isHidden ? "☰" : "✕";
  playClickSfx(2);
});

mobileDrawer.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mobileDrawer.classList.add("hidden");
    mobileMenuBtn.setAttribute("aria-expanded", "false");
    mobileMenuBtn.textContent = "☰";
  });
});

backToTopBtn.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
  playClickSfx(3);
});

socialHubCards.forEach((card) => {
  card.addEventListener("click", () => {
    unlockTrophy("supporter");
    playClickSfx(4);
  });
});

sfxToggleBtn.addEventListener("click", () => {
  sfxEnabled = !sfxEnabled;
  saveValue(STORAGE_KEYS.SFX, sfxEnabled);
  updateSfxUI();
  if (sfxEnabled) playClickSfx(3);
});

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
window.addEventListener("scroll", handleScrollUI, { passive: true });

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
initCalendarHud();
updateRankUI();
updateHypeUI();
updateSfxUI();
renderTrophies();
renderNotes();
handleScrollUI();
attachTiltEffect("hero-tilt-card", 8);
attachTiltEffect("calling-card-tilt", 6);
initScrollReveal();
