// ============================================================
// CẤU HÌNH DỄ SỬA — BẠN CHỈNH MẬT KHẨU & ẢNH KỶ NIỆM TẠI ĐÂY
// ============================================================
const CONFIG = {
  // Đổi mật khẩu bạn muốn ở đây (để không phân biệt hoa thường/khoảng trắng hai đầu)
  SECRET_PASSCODE: "2812",
  PASSCODE_HINT: "Gợi ý: Mật khẩu gồm 4 chữ số ",
  SONG_TITLE: "Nhạc Nền Piano",
  // Lyric đồng bộ theo bản nhạc music.mp3 mới (có thể chỉnh trực tiếp hoặc dùng nút 📝 trên web)
  LYRIC_CUES: [],
};

// Danh sách ảnh mặc định cho phần Hồi Niệm (bạn có thể thay src bằng "photos/anh1.jpg", v.v.)
function makeFestiveCardSvg(title, bg1, bg2, emoji) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${bg1}"/>
          <stop offset="100%" stop-color="${bg2}"/>
        </linearGradient>
      </defs>
      <rect width="400" height="400" fill="url(#g)"/>
      <circle cx="80" cy="80" r="3" fill="#fff" opacity="0.8"/>
      <circle cx="320" cy="65" r="4" fill="#fff" opacity="0.7"/>
      <circle cx="290" cy="310" r="3" fill="#fff" opacity="0.75"/>
      <circle cx="110" cy="330" r="2.5" fill="#fff" opacity="0.8"/>
      <text x="200" y="195" text-anchor="middle" font-size="96">${emoji}</text>
      <text x="200" y="285" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="bold">${title}</text>
    </svg>
  `.trim();
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const DEFAULT_MEMORY_PHOTOS = [
  { src: "photos/selfie-nhom-ban-nu.jpg", caption: "Selfie nhóm bạn nữ tươi cười" },
  { src: "photos/dai-hoi-chi-doi-8a1-phat-bieu.jpg", caption: "Đại hội Chi đội 8A1 phát biểu" },
  { src: "photos/nhom-nam-8a1-chup-cung-co.jpg", caption: "Các bạn nam 8A1 chụp cùng cô" },
  { src: "photos/mam-co-trung-thu-8a1-1.jpg", caption: "Mâm cỗ Trung thu 8A1 rực rỡ" },
  { src: "photos/mam-co-trung-thu-8a1-2.jpg", caption: "Khoảnh khắc Trung thu yêu thương" },
  { src: "photos/lop-8a1-chup-ky-niem-1.jpg", caption: "Tập thể lớp 8A1 vui đến trường" },
  { src: "photos/lop-8a1-chup-ky-niem-2.jpg", caption: "Nụ cười rạng rỡ của Team 8A1" },
  { src: "photos/tiet-hoc-tinh-ban-8a1.jpg", caption: "Giờ học xây dựng tình bạn" },
  { src: "photos/gio-an-trua-nhom-nam.jpg", caption: "Giờ ăn trưa vui nhộn cùng nhau" },
  { src: "photos/gio-an-trua-nhom-nu.jpg", caption: "Bữa trưa thân thiết của các bạn nữ" },
  { src: "photos/chuong-trinh-dai-hoi-8a1.jpg", caption: "Không khí Đại hội Chi đội 8A1" },
  { src: "photos/chao-co-nghi-le-8a1.jpg", caption: "Khoảnh khắc chào cờ trang nghiêm" },
  { src: "photos/mam-co-trung-thu-co-hanh-va-lop.jpg", caption: "Cô Hạnh & lớp 8A1 bên mâm cỗ Trung thu" },
  { src: "photos/chup-chung-co-tro-8a1.jpg", caption: "Cả lớp 8A1 chụp cùng cô Hạnh" },
];
let memoryPhotos = DEFAULT_MEMORY_PHOTOS.map((p, idx) => ({ id: `sample_${idx}`, ...p, isCustom: false }));

// ============================================================
// BẦU TRỜI SAO & SAO BĂNG
// ============================================================
function initStarSky() {
  const sky = document.getElementById("star-sky");
  const starCount = window.innerWidth < 640 ? 55 : 95;
  const frag = document.createDocumentFragment();

  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "sky-star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 78}%`;
    star.style.setProperty("--size", `${1.5 + Math.random() * 2.8}px`);
    star.style.setProperty("--dur", `${1.8 + Math.random() * 2.8}s`);
    star.style.setProperty("--delay", `${-Math.random() * 4}s`);
    frag.appendChild(star);
  }

  for (let i = 0; i < 4; i++) {
    const meteor = document.createElement("span");
    meteor.className = "sky-meteor";
    meteor.style.left = `${45 + Math.random() * 50}%`;
    meteor.style.top = `${5 + Math.random() * 32}%`;
    meteor.style.setProperty("--period", `${7 + Math.random() * 6}s`);
    meteor.style.setProperty("--delay", `${-Math.random() * 8}s`);
    frag.appendChild(meteor);
  }

  sky.appendChild(frag);
}
initStarSky();

// ============================================================
// TUYẾT RƠI NỀN TOÀN MÀN HÌNH
// ============================================================
const snowCanvas = document.getElementById("snow-canvas");
const snowCtx = snowCanvas.getContext("2d");
let snowFlakes = [];

function resizeSnowCanvas() {
  snowCanvas.width = window.innerWidth;
  snowCanvas.height = window.innerHeight;
  const target = window.innerWidth < 640 ? 60 : 115;
  snowFlakes = Array.from({ length: target }, () => ({
    x: Math.random() * snowCanvas.width,
    y: Math.random() * snowCanvas.height,
    r: 1.2 + Math.random() * 2.8,
    vy: 24 + Math.random() * 46,
    vx: (Math.random() - 0.5) * 18,
    alpha: 0.35 + Math.random() * 0.6,
    phase: Math.random() * Math.PI * 2,
  }));
}
window.addEventListener("resize", resizeSnowCanvas);
resizeSnowCanvas();

let lastSnowTime = performance.now();
function animateSnow(now) {
  const dt = Math.min((now - lastSnowTime) / 1000, 0.05);
  lastSnowTime = now;

  snowCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
  for (const f of snowFlakes) {
    f.phase += dt * 1.4;
    f.x += (f.vx + Math.sin(f.phase) * 14) * dt;
    f.y += f.vy * dt;
    if (f.y > snowCanvas.height + 8) {
      f.y = -8;
      f.x = Math.random() * snowCanvas.width;
    }
    if (f.x < -8) f.x = snowCanvas.width + 8;
    if (f.x > snowCanvas.width + 8) f.x = -8;

    snowCtx.beginPath();
    snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    snowCtx.fillStyle = `rgba(255, 255, 255, ${f.alpha})`;
    snowCtx.fill();
  }
  requestAnimationFrame(animateSnow);
}
requestAnimationFrame(animateSnow);

// ============================================================
// HIỆU ỨNG CHUYỂN CẢNH (PHÁO SAO + BÙI TUYẾT XOÁY)
// ============================================================
const transCanvas = document.getElementById("transition-canvas");
const transCtx = transCanvas.getContext("2d");
let transParticles = [];
let transRaf = null;

function resizeTransCanvas() {
  transCanvas.width = window.innerWidth;
  transCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeTransCanvas);
resizeTransCanvas();

function triggerTransitionBurst(theme = "gold") {
  const palette =
    theme === "memories"
      ? ["#ffd97d", "#ff9ccb", "#bae6fd", "#ffffff", "#fda4af"]
      : ["#7dd3fc", "#fde047", "#ff9ccb", "#ffffff", "#6ee7b7"];

  const cx = transCanvas.width / 2;
  const cy = transCanvas.height / 2;

  for (let i = 0; i < 110; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 110 + Math.random() * 420;
    transParticles.push({
      x: cx,
      y: cy,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      r: 2 + Math.random() * 4.2,
      life: 1,
      decay: 0.55 + Math.random() * 0.55,
      color: palette[i % palette.length],
    });
  }

  if (!transRaf) {
    let last = performance.now();
    function step(now) {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      transCtx.clearRect(0, 0, transCanvas.width, transCanvas.height);
      transParticles = transParticles.filter((p) => p.life > 0);
      for (const p of transParticles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vx *= 0.97;
        p.vy *= 0.97;
        p.life -= p.decay * dt;
        transCtx.globalAlpha = Math.max(0, p.life);
        transCtx.beginPath();
        transCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        transCtx.fillStyle = p.color;
        transCtx.shadowColor = p.color;
        transCtx.shadowBlur = 12;
        transCtx.fill();
      }
      transCtx.globalAlpha = 1;
      transCtx.shadowBlur = 0;
      if (transParticles.length > 0) {
        transRaf = requestAnimationFrame(step);
      } else {
        transRaf = null;
      }
    }
    transRaf = requestAnimationFrame(step);
  }
}

// ============================================================
// TRÌNH PHÁT NHẠC ("Cưới Anh Đi" + Chime Fallback)
// ============================================================
const bgMusic = document.getElementById("bg-music");
const musicBtn = document.getElementById("music-btn");
const musicLabel = document.getElementById("music-label");
const musicPickBtn = document.getElementById("music-pick-btn");
const musicFileInput = document.getElementById("music-file-input");

const MusicController = (() => {
  let isPlaying = false;
  let usingFallbackSynth = false;
  let audioCtx = null;
  let chimeTimer = null;
  let noteStep = 0;

  // Giai điệu hộp nhạc Giáng Sinh nhẹ nhàng dùng khi chưa có file mp3
  const chimeNotes = [523.25, 659.25, 783.99, 659.25, 880.0, 783.99, 659.25, 587.33];

  function playChimeNote() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      audioCtx = new Ctx();
    }
    if (audioCtx.state === "suspended") audioCtx.resume().catch(() => { });
    const freq = chimeNotes[noteStep % chimeNotes.length];
    noteStep += 1;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.52);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.55);
  }

  function updateUi() {
    musicBtn.classList.toggle("playing", isPlaying);
    if (!isPlaying) {
      musicLabel.textContent = "Play Music";
    } else if (usingFallbackSynth) {
      musicLabel.textContent = "♪ Nhạc Noel (Bấm 📂 chọn Cưới Anh Đi)";
    } else {
      musicLabel.textContent = `♪ ${CONFIG.SONG_TITLE}`;
    }
  }

  async function start() {
    if (isPlaying) return;
    bgMusic.volume = 0.78;
    try {
      await bgMusic.play();
      usingFallbackSynth = false;
      isPlaying = true;
      updateUi();
    } catch {
      // Nếu trình duyệt chưa tìm thấy cuoi-anh-di.mp3 hoặc lỗi load -> phát hộp nhạc dịu nhẹ
      usingFallbackSynth = true;
      isPlaying = true;
      playChimeNote();
      if (!chimeTimer) {
        chimeTimer = setInterval(playChimeNote, 560);
      }
      updateUi();
    }
  }

  function stop() {
    isPlaying = false;
    bgMusic.pause();
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
    updateUi();
  }

  function toggle() {
    if (isPlaying) stop();
    else start();
  }

  function loadCustomFile(file) {
    if (!file) return;
    stop();
    const url = URL.createObjectURL(file);
    bgMusic.src = url;
    CONFIG.SONG_TITLE = file.name.replace(/\.[^.]+$/, "");
    usingFallbackSynth = false;
    start();
  }

  bgMusic.addEventListener("error", () => {
    if (isPlaying && !usingFallbackSynth) {
      stop();
      usingFallbackSynth = true;
      start();
    }
  });

  const birthdayMusic = document.getElementById("birthday-music");
  let activeTrack = "main"; // "main" | "birthday"

  function switchToBirthday() {
    if (activeTrack === "birthday") return;
    activeTrack = "birthday";
    bgMusic.pause();
    if (chimeTimer) {
      clearInterval(chimeTimer);
      chimeTimer = null;
    }
    if (birthdayMusic) {
      birthdayMusic.currentTime = 0;
      birthdayMusic.volume = 0.85;
      birthdayMusic.play().then(() => {
        usingFallbackSynth = false;
        isPlaying = true;
        musicLabel.textContent = "♪ Happy Birthday (Piano)";
      }).catch(() => { });
    }
  }

  function switchToMain() {
    if (activeTrack === "main") return;
    activeTrack = "main";
    if (birthdayMusic) birthdayMusic.pause();
    if (isPlaying && !usingFallbackSynth) {
      bgMusic.play().catch(() => { });
    }
  }

  return {
    start,
    stop,
    toggle,
    loadCustomFile,
    switchToBirthday,
    switchToMain,
    isPlaying: () => isPlaying,
    isUsingFallback: () => usingFallbackSynth,
  };
})();

// ============================================================
// LYRIC ĐỒNG BỘ THEO NHẠC (LRC + DÁN TAY + CẤU HÌNH SẴN)
// ============================================================
const LyricController = (() => {
  const LYRIC_STORAGE_KEY = "xmas_custom_lyrics_v2";
  const lyricZone = document.getElementById("lyric-zone");
  const lyricSlots = [document.getElementById("lyric-top"), document.getElementById("lyric-bottom")];
  const lyricBtn = document.getElementById("lyric-btn");
  const lyricModal = document.getElementById("lyric-modal");
  const closeLyricModalBtn = document.getElementById("close-lyric-modal-btn");
  const lyricTextarea = document.getElementById("lyric-textarea");
  const pickLrcBtn = document.getElementById("pick-lrc-btn");
  const lrcFileInput = document.getElementById("lrc-file-input");
  const toggleLyricBtn = document.getElementById("toggle-lyric-btn");
  const saveLyricBtn = document.getElementById("save-lyric-btn");

  let cues = [];
  let plainLinesCache = null;
  let enabled = true;
  let activeIndex = -1;
  let slotIndex = -1;
  let syncTimer = null;
  let fallbackElapsed = 0;
  let lastTick = performance.now();

  function parseLrcOrPlain(rawText) {
    const lines = String(rawText || "").split(/\r?\n/);
    const timestampRegex = /\[(\d{1,2}):(\d{1,2})(?:[.:](\d{1,3}))?\]/g;
    const parsed = [];
    const plain = [];

    for (const raw of lines) {
      const matches = [...raw.matchAll(timestampRegex)];
      const cleanText = raw.replace(timestampRegex, "").trim();
      if (matches.length > 0) {
        if (!cleanText) continue;
        for (const m of matches) {
          const min = Number(m[1]);
          const sec = Number(m[2]);
          const msPart = m[3] ? Number(m[3].padEnd(3, "0").slice(0, 3)) / 1000 : 0;
          parsed.push({ time: min * 60 + sec + msPart, text: cleanText });
        }
      } else if (cleanText && !/^\[(?:ti|ar|al|by|offset):/i.test(cleanText)) {
        plain.push(cleanText);
      }
    }

    if (parsed.length > 0) {
      plainLinesCache = null;
      parsed.sort((a, b) => a.time - b.time);
      return parsed;
    }

    if (plain.length > 0) {
      plainLinesCache = plain;
      const dur = Number.isFinite(bgMusic.duration) && bgMusic.duration > 10 ? bgMusic.duration : plain.length * 3.5 + 4;
      const startOffset = 2;
      const step = Math.max(2.2, (dur - startOffset - 2) / plain.length);
      return plain.map((text, idx) => ({ time: startOffset + idx * step, text }));
    }

    plainLinesCache = null;
    return [];
  }

  function cueIndexAt(t) {
    let lo = 0;
    let hi = cues.length - 1;
    let res = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (cues[mid].time <= t + 0.05) {
        res = mid;
        lo = mid + 1;
      } else {
        hi = mid - 1;
      }
    }
    return res;
  }

  function clearDisplay() {
    lyricSlots.forEach((el) => el.classList.remove("show", "compact"));
    activeIndex = -1;
  }

  function updateVisibility() {
    const shouldShow =
      enabled &&
      cues.length > 0 &&
      MusicController.isPlaying() &&
      currentScene !== "password";
    lyricZone.classList.toggle("show", shouldShow);
    lyricZone.setAttribute("aria-hidden", String(!shouldShow));
    if (!shouldShow) clearDisplay();
  }

  function sync(force = false) {
    updateVisibility();
    if (!lyricZone.classList.contains("show")) return;

    const now = performance.now();
    const dt = Math.min((now - lastTick) / 1000, 0.25);
    lastTick = now;

    let currentSec = 0;
    if (!MusicController.isUsingFallback()) {
      currentSec = bgMusic.currentTime || 0;
    } else {
      fallbackElapsed += dt;
      currentSec = fallbackElapsed;
    }

    const idx = cueIndexAt(currentSec);
    if (idx === activeIndex && !force) return;
    if (idx < 0) {
      clearDisplay();
      return;
    }

    const nextSlot = slotIndex < 0 ? 0 : 1 - slotIndex;
    const text = cues[idx].text;
    lyricSlots.forEach((el) => el.classList.remove("show"));
    const slotEl = lyricSlots[nextSlot];
    slotEl.textContent = text;
    slotEl.classList.toggle("compact", text.length > 34);
    requestAnimationFrame(() => slotEl.classList.add("show"));

    activeIndex = idx;
    slotIndex = nextSlot;
  }

  function setLyricsFromText(rawText, persist = true) {
    cues = parseLrcOrPlain(rawText);
    activeIndex = -1;
    slotIndex = -1;
    if (persist) {
      localStorage.setItem(LYRIC_STORAGE_KEY, rawText);
    }
    sync(true);
  }

  function init() {
    const saved = localStorage.getItem(LYRIC_STORAGE_KEY);
    if (saved && saved.trim()) {
      lyricTextarea.value = saved;
      setLyricsFromText(saved, false);
    } else if (Array.isArray(CONFIG.LYRIC_CUES) && CONFIG.LYRIC_CUES.length > 0) {
      cues = [...CONFIG.LYRIC_CUES].sort((a, b) => a.time - b.time);
      lyricTextarea.value = cues
        .map((c) => {
          const m = String(Math.floor(c.time / 60)).padStart(2, "0");
          const s = (c.time % 60).toFixed(2).padStart(5, "0");
          return `[${m}:${s}] ${c.text}`;
        })
        .join("\n");
    } else if (location.protocol !== "file:") {
      fetch("music.lrc")
        .then((r) => (r.ok ? r.text() : ""))
        .then((txt) => {
          if (txt && txt.trim()) {
            lyricTextarea.value = txt;
            setLyricsFromText(txt, false);
          }
        })
        .catch(() => { });
    }

    if (!syncTimer) {
      syncTimer = setInterval(() => sync(), 120);
    }
  }

  bgMusic.addEventListener("loadedmetadata", () => {
    if (plainLinesCache && lyricTextarea.value.trim()) {
      setLyricsFromText(lyricTextarea.value, false);
    }
  });
  bgMusic.addEventListener("timeupdate", () => sync());
  bgMusic.addEventListener("play", () => {
    fallbackElapsed = 0;
    lastTick = performance.now();
    sync(true);
  });
  bgMusic.addEventListener("pause", () => updateVisibility());

  lyricBtn.addEventListener("click", () => {
    lyricModal.hidden = false;
  });
  closeLyricModalBtn.addEventListener("click", () => {
    lyricModal.hidden = true;
  });
  lyricModal.addEventListener("click", (e) => {
    if (e.target === lyricModal) lyricModal.hidden = true;
  });

  pickLrcBtn.addEventListener("click", () => lrcFileInput.click());
  lrcFileInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    file.text().then((txt) => {
      lyricTextarea.value = txt;
      setLyricsFromText(txt, true);
      lyricModal.hidden = true;
    });
  });

  toggleLyricBtn.addEventListener("click", () => {
    enabled = !enabled;
    toggleLyricBtn.textContent = enabled ? "👁️ Đang bật Lyric" : "🙈 Đang tắt Lyric";
    sync(true);
  });

  saveLyricBtn.addEventListener("click", () => {
    setLyricsFromText(lyricTextarea.value, true);
    lyricModal.hidden = true;
  });

  init();

  return { sync, updateVisibility };
})();

musicBtn.addEventListener("click", () => {
  MusicController.toggle();
  LyricController.sync(true);
});
musicPickBtn.addEventListener("click", () => musicFileInput.click());
musicFileInput.addEventListener("change", (e) => {
  if (e.target.files && e.target.files[0]) {
    MusicController.loadCustomFile(e.target.files[0]);
    LyricController.sync(true);
  }
});

// ============================================================
// QUẢN LÝ CHUYỂN CẢNH (CHỈ CHUYỂN KHI NGƯỜI DÙNG BẤM)
// ============================================================
const SCENE_ORDER = ["password", "intro", "tree", "letter", "memories"];
let currentScene = "password";

const sideNav = document.getElementById("side-nav");
const navPrev = document.getElementById("nav-prev");
const navNext = document.getElementById("nav-next");

function goToScene(name, withBurst = false) {
  if (currentScene === name) return;
  if (withBurst) {
    triggerTransitionBurst(name === "memories" ? "memories" : "tree");
  }

  document.getElementById(`scene-${currentScene}`).classList.remove("active");
  currentScene = name;
  document.body.dataset.scene = currentScene;
  document.getElementById(`scene-${currentScene}`).classList.add("active");
  LyricController.updateVisibility();

  const idx = SCENE_ORDER.indexOf(currentScene);
  const showArrows = idx >= 2; // Hiện nút mũi tên lên/xuống từ cảnh Cây Thông trở đi giống ảnh mẫu
  sideNav.hidden = !showArrows;
  if (showArrows) {
    navPrev.disabled = idx <= 1;
    navNext.disabled = idx >= SCENE_ORDER.length - 1;
  }

  if (currentScene === "tree") {
    TreeScene.start();
  } else {
    TreeScene.pause();
  }

  if (currentScene === "memories") {
    MusicController.switchToBirthday();
    MemoriesScene.start();
  } else {
    MemoriesScene.pause();
    if (currentScene === "tree" || currentScene === "letter") {
      MusicController.switchToMain();
    }
  }

  if (typeof SpiritGuide !== "undefined") {
    SpiritGuide.onSceneChange(currentScene);
  }
}

navPrev.addEventListener("click", () => {
  const idx = SCENE_ORDER.indexOf(currentScene);
  if (idx > 1) goToScene(SCENE_ORDER[idx - 1], false);
});

navNext.addEventListener("click", () => {
  const idx = SCENE_ORDER.indexOf(currentScene);
  if (idx < SCENE_ORDER.length - 1) {
    const next = SCENE_ORDER[idx + 1];
    goToScene(next, next === "memories" || next === "tree");
  }
});

// ============================================================
// CẢNH 0: NHẬP MẬT KHẨU
// ============================================================
const pwForm = document.getElementById("password-form");
const pwInput = document.getElementById("password-input");
const pwError = document.getElementById("password-error");
const pwHint = document.getElementById("password-hint");
const togglePwVis = document.getElementById("toggle-pw-vis");
const lockCard = document.querySelector(".lock-card");

pwHint.textContent = CONFIG.PASSCODE_HINT;

togglePwVis.addEventListener("click", () => {
  const isHidden = pwInput.type === "password";
  pwInput.type = isHidden ? "text" : "password";
  togglePwVis.textContent = isHidden ? "🙈" : "👁️";
});

pwForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const entered = pwInput.value.trim().toLowerCase();
  const expected = CONFIG.SECRET_PASSCODE.trim().toLowerCase();

  if (entered === expected) {
    pwError.textContent = "";
    MusicController.start();
    triggerTransitionBurst("tree");
    IntroScene.reset();
    goToScene("intro", false);
  } else {
    pwError.textContent = "Mật khẩu chưa đúng rồi, thử lại nha! ❄️";
    lockCard.classList.remove("shake");
    void lockCard.offsetWidth;
    lockCard.classList.add("shake");
    pwInput.select();
  }
});

// ============================================================
// CẢNH 1: MỞ ĐẦU VỚI LINH BẢO (BẤM ĐỂ CHUYỂN TỪNG CÂU)
// ============================================================
const IntroScene = (() => {
  const stage = document.getElementById("intro-stage");
  const textEl = document.getElementById("intro-text");
  const mascotWrap = document.getElementById("jelly-eyes");
  const tapPrompt = document.getElementById("intro-tap-prompt");

  let step = 0;

  function setText(msg, posClass) {
    textEl.classList.remove("show");
    setTimeout(() => {
      textEl.textContent = msg;
      textEl.className = `intro-text ${posClass} show`;
    }, 170);
  }

  function reset() {
    step = 0;
    mascotWrap.classList.remove("awake", "active-pose");
    textEl.textContent = "này cô Hạnh ơi";
    textEl.className = "intro-text pos-center show";
    tapPrompt.textContent = "Chạm vào màn hình để tiếp tục ✨";
  }

  stage.addEventListener("click", () => {
    if (currentScene !== "intro") return;
    step += 1;

    if (step === 1) {
      mascotWrap.classList.add("awake");
      setText("con là Linh Bảo nè", "pos-bottom");
    } else if (step === 2) {
      mascotWrap.classList.add("active-pose");
      setText("hôm nay con mang quà bất ngờ đến cho cô nè", "pos-top");
    } else if (step === 3) {
      mascotWrap.classList.remove("active-pose");
      setText("con làm 1 lần thôi đó", "pos-top");
      tapPrompt.textContent = "Chạm thêm 1 lần để thắp sáng cây thông ✨";
    } else {
      goToScene("tree", true);
    }
  });

  return { reset };
})();

// ============================================================
// CẢNH 2: CÂY THÔNG NEON + QUẢ CẦU + HỘP QUÀ + NGÔI SAO BUNG LẠI
// ============================================================
const TREE_WISHES = [
  { name: "", text: "Chúc cô Hạnh sinh nhật thật vui vẻ , nhiều sức khỏe , luôn tận tâm với nghề giáo của mình và luôn đưa học trò đến bên bờ kiến thức . Cảm ơn cô đã dìu dắt lớp chúng em và dạy cho chúng em nhiều điều hay và cả dạy cách làm người . Chúc cô luôn thành công trên con đường mình đã chọn" },
  { name: "", text: "Cảm ơn cô vì luôn dạy hay, kiên nhẫn và yêu thương lớp 8A1 tụi con." },
  { name: "", text: "Vậy là đã hết HK1 rồi. Trong học kì vừa qua chắc cô Hạnh cững đã có rất nhiều kỉ niệm với lớp, vui buồn đều có. Ngày 28/12 này, con xin chúc cô Hạnh có một ngày sinh nhật vui , tiền vào như nước và luôn nở nụ cười trên môi, luôn thành công và tận tâm với nghề. Yêu cô Hạnh❤️" },
  { name: "", text: "Happy brithday cô Hạnh! Chúc cô luôn vui vẻ, hạnh phúc, sức khỏe dồi dào và thành công trong công việc" },
  { name: "", text: "Chúc cô Hạnh bước sang tuổi mới với thật nhiều thành công. Sức khỏe, hạnh phúc với gia đình và người thân và càng ngày càng xinh đẹp❤️" },
  { name: "", text: "Chúc cô Hạnh tuổi mới có thêm nhiều hạnh phúc, thành công trong việc dạy bảo học trò, có thêm nhiều sức khoẻ để gắn bó với nghề nhiều năm hơn" },
  { name: "", text: "Chúc mừng sinh nhật cô Hạnh. Chúc cô tuổi mới thật nhiều niềm vui, thật hạnh phúc. Chúc cô luôn luôn rực rỡ và xinh đẹp. Chúc cô sẽ làm và thực hiện những mong ước của cô một cách trọn vẹn nhất. Chúc cô luôn thành công trong hành trình giảng dạy của mình." },
  { name: "", text: "Chúc cô luôn là một đóa hoa rực rỡ và luôn toả sáng hết mình. Chúc cô luôn bình an và may mắn. Chúc cô có nhiều học sinh đậu trường giỏi hơn nữa. -Đẹp gái nhất thế giới -" },
  { name: "", text: "Chúc mừng sinh nhật cô Hạnh. Chúc cô có một tuổi mới vui vẻ và, hạnh phúc và trẻ mãi. ♡" },
  { name: "", text: "Con chúc cô Hạnh mãi xinh đẹp và tươi trẻ. Mỗi ngày đều là sự vui tươi và ý nghĩa!" },
  { name: "", text: "Con cảm ơn cô vì đã luôn hy sinh vì tụi con. Chúc cô sinh nhật vui vẻ, tràn đầy năng lượng và sống hết mình vì công việc." },
  { name: "", text: "Happy Birthday cô Hạnh, con chúc cô luôn xinh đẹp, nhiều may mắn, luôn vui vẻ, vạn sự như ý, làm ăn phát tài, tài lộc dồi dào." },
  { name: "", text: "Chúc cô Hạnh luôn luôn xinh đẹp và khỏe mạnh. Luôn nhiệt huyết và vui vẻ trong cuộc và nghề. Cô à, sinh nhật vui vẻ ạ!" },
  { name: "", text: "Chúc cô Hạnh tuổi mới vui vẻ, hạnh phúc bên gia đình và luôn thuận lợi gặt hái nhiều thành công trong công việc." },
  { name: "", text: "HAPPY BIRTHDAY CÔ HẠNH - Ngày 28 tháng 12 năm 2026- NHÂN NGÀY SINH NHẬT CỦA CÔ HẠNH, CON CHÚC CÔ TUỔI MỚI VẠN SỰ NHƯ Ý, TỈ SỰ NHƯ MƠ, TRIỆU SỰ BẤT NGỜ, TRĂM NĂM KHỎE MẠNH VÀ CÔNG VIỆC THĂNG QUAN TIẾN CHỨC." },
  { name: "", text: "Chúc cô Hạnh tuổi mới tràn đầy sức khỏe, gặp nhiều may mắn, thuận lợi trong công việc.." },
  { name: "", text: "Chúc cô Hạnh sinh nhật vui vẻ, tràn đầy sức khoẻ, hạnh phúc bên gia đình, và càng ngày càng trẻ đẹp hơn" },
  { name: "", text: "Con chúc cô Hạnh một ngày sinh nhật vui vẻ, gặp nhiều niềm vui trong cuộc sống, tiền vô như nước, tiền ra như giọt café phin, và gặt hái được nhiều thành công trong sự nghiệp." },
  { name: "", text: "Nhân dịp sinh nhật cô, con chúc cô luôn vui vẻ, hạnh phúc, thành công trên con đường trồng người. Mong cô sẽ dẫn dắt thêm nhiều con thuyền đến bến đỗ thành công. Con rất biết ơn và trân trọng từng giây phút cô dẫn dắt con từng bước trên con đường học vấn. Thương cô ♥" },
  { name: "An Khánh", text: "Xin kính chúc cô một tuổi mới tràn ngập niềm vui, hạnh phúc và luôn tràn đầy nhiệt huyết với hành trình trồng người. Cảm ơn vì đã luôn dìu dắt, hỗ trợ chúng em trong suốt quá trình học tập!!!" },
  { name: "", text: "Happy Birthday người mẹ thứ hai của con. Chúc cô sinh nhật vui vẻ, hạnh phúc và luôn thành công trên mọi con đường. Con cảm ơn cô vì đã luôn giảng dạy những điều hay cho chúng con và mong cô luôn đồng hành cùng chúng con trên mọi hành trình." },
  { name: "", text: "Chúc cô Hạnh tuổi mới thêm phần thành công, bình an mạnh khoẻ.!" },
  { name: "", text: "Chúc cô Hạnh tuổi mới thêm vui vẻ, hạnh phúc, càng ngày càng sinh đẹp và đạt được nhiều thành công trong cuộc sống" },
  { name: "", text: "Mới đó mà con đã đồng hành cùng cô được 3 tháng rồi. Tuy đó là một khoảng thời gian không quá dài nhưng cũng ko quá ngắn, đủ để con thấy rằng cô vô cùng dễ thương, dịu dàng và hiền lành, cô như mẹ của chúng con vậy. Nên nhân dịp sinh nhật cô, con xin chúc cô thật nhiều sức khoẻ, luôn vui vẻ và hạnh phúc. Nụ cười cô rực rỡ lắm, như ánh nắng mặt trời vậy, vô cùng đẹp nên con mong cô mãi mãi giữ nụ cười ấy. Con iu cô ♡" },
  { name: "", text: "Ngày sinh nhật, con chúc cô ngày càng thêm sự xinh đẹp, sức khỏe, tiền vào như nước và ngày càng thành công trong sự nghiệp.." },
  { name: "", text: "Cảm ơn cô vì những bài học quý giá cả trong sách vở lẫn cuộc sống." },
  { name: "", text: "Con chúc mẹ sinh nhật vui vẻ, hạnh phúc, kiếm được thiệt nhiều tìn và luôn xinh đẹp trong mắt mọi người và mẹ. Cảm ơn mẹ vì đã luôn yêu thương và quan tâm tụi con. Mặc dù nhiều lúc tụi con phạm lỗi nhưng mẹ luôn tìm hiểu lí do trước khi la. Con yêu mẹ, người mẹ thứ hai của con! ♥" },
  { name: "", text: "Chúc cô nhiều sức khoẻ, tràn đầy niềm vui với gia đình và mọi người và mong cô thành công trong sự nghiệp của mình và gặt hái được nhiều thành công" },
  { name: "", text: "Chúc cô sinh nhật vui vẻ :). Mong rằng cô vẫn sẽ tiếp tục bước trên con đường nghề giáo mà mình đã chọn. KHTN cuối HKII con làm lại :)." },
  { name: "", text: "Gửi mẹ Hạnh, Nhân dịp sinh nhật mẹ, con chúc mẹ sẽ luôn hạnh phúc, đầy tình yêu thương trong quá trình dạy những cô cậu học trò như chúng con thành người, cảm ơn mẹ vì đã tận tình, dạy dỗ chúng con! ♡" },
  { name: "", text: "Con chúc cô Hạnh ngày càng xinh đẹp, tiền vô như nước và luôn hạnh phúc bên gia đình. Mong cô Hạnh vẫn luôn là chính mình!" },
  { name: "", text: "Chúc cô Hạnh sinh nhật vui vẻ. Chúc cô ngày càng thành công và luôn giữ nhiệt huyết với nghề nhà giáo này. Chúc cô luôn luôn giữa được nụ cười trên môi. Cảm ơn cô đã hay đang dìu dắt lớp 8a1 trong năm học 2026 - 2027 ạ." },
  { name: "", text: "Con cảm ơn cô đã luôn ủng hộ, đồng hành cùng lớp trong suốt chặng đường. Cô luôn tận tình giảng dạy những bài học vô cùng sâu sắc khiến mọi người nên người. Nhân dịp sinh nhật, con chúc cô thật vui vẻ, luôn hạnh phúc trên con đường giảng dạy của mình." },
  { name: "", text: "Chúc cô sinh nhật vui vẻ, hạnh phúc, luôn luôn xinh đẹp và thành công trong công việc, cũng đừng quá bận tâm những chuyện buồn nhiều và may mắn hơn ạ! ♡" },
  { name: "", text: "Chúc cô tuổi mới mạnh khỏe, bình an, hạnh phúc bên gia đình, thành công rực rỡ trong sự nghiệp trồng người, mong mọi điều may mắn và tốt đẹp sẽ đến với má Hạnh của con! Đây là một lời chúc chân thành nhất, những tâm tư sâu từ tận đáy lòng mà con muốn dành tặng cô. Iu má Hạnh ♥" },
  { name: "", text: "chúc cô Hạnh tuổi mới, càng thêm xinh đẹp, khỏe mạnh, được học sinh yêu quý, mọi người yêu mến, thành công luôn đều." },
  { name: "", text: "Con chúc cô Hạnh một ngày sinh nhật vui vẻ, gặp được nhiều niềm vui, đạt được nhiều thành công trong cuộc sống và sự nghiệp trồng người" },
  { name: "", text: "Chúc má Hạnh có một sinh nhật rực rỡ, vui vẻ và hạnh phúc. Chúc cô luôn nhiệt huyết với nghề, và sẽ luôn gặp những học trò đáng yêu, ngoan ngoãn." },
  { name: "", text: "Trong năm nay, cô đã chịu nhiều vất vả khi làm GVCN 8A1 cho dù lớp hơi quậy chút nhưng mà lớp cũng rất mong cô có thể đón được ngày sinh nhật tuyệt vời nhất cho dù khá trễ. Mong cô luôn được bên gia đình trọn vẹn và nhận thật nhiều tình thương." },
  { name: "", text: "Chúc cô Hạnh sinh nhật vui vẻ, hạnh phúc, nhiều may mắn, vạn sự như ý." },
  { name: "", text: "Cảm ơn cô đã luôn kiên nhẫn giải đáp mọi thắc mắc của tụi con." },
  { name: "", text: "Chúc gia đình cô luôn mạnh khỏe, ấm êm và thật nhiều hạnh phúc!" },
  { name: "", text: "Chúc cô tuổi mới có thật nhiều niềm vui nhỏ và những kỷ niệm đáng nhớ." },
  { name: "", text: "Tập thể 8A1 luôn yêu quý và biết ơn cô Hạnh thật nhiều ạ!" },
  { name: "", text: "Chúc cô mọi dự định sắp tới đều thuận lợi và trọn vẹn như ý muốn!" },
];

const TreeScene = (() => {
  const wrap = document.getElementById("tree-wrap");
  const cv = document.getElementById("tree-canvas");
  const ctx = cv.getContext("2d");
  const ornamentLayer = document.getElementById("ornaments");
  const giftBtn = document.getElementById("gift-button");
  const starBtn = document.getElementById("star-replay-btn");
  const wishDialog = document.getElementById("wish-dialog");
  const wishDialogTitle = document.getElementById("wish-dialog-title");
  const wishDialogMsg = document.getElementById("wish-dialog-message");
  const closeWishDialogBtn = document.getElementById("close-wish-dialog");
  const wishToast = document.getElementById("wish-toast");

  const W = 560;
  const H = 630;
  const TIERS = 9;
  const L0 = 1.05;
  const LDUR = 2.1;
  const S0 = L0 + LDUR + 0.08;
  const SDUR = 32 * 0.075;
  const STAR_AT = S0 + SDUR;
  const BULB_COLORS = ["#ffffff", "#fde047", "#ff7ad9", "#7ae8ff", "#75ffad"];
  const ORNAMENT_COLORS = ["#ef6172", "#f5cd75", "#62cbaa", "#f39a64", "#b49ce8"];
  const BASE_POSITIONS = [
    [267, 130], [237, 209], [319, 232],
    [208, 307], [292, 318], [360, 374],
    [171, 433], [263, 456], [375, 492],
  ];

  // Kết hợp tán lá xanh lá & trắng của cây đầu với ánh neon rực rỡ hồng, tím, vàng, xanh ngọc của cây sau
  const themeMap = {
    "#8fb4d9": "#19d66b",
    "#6a82a3": "#0d9f52",
    "#b7d4ff": "#75ffad",
    "#9bb2cc": "#c79bff",
    "#d8ebff": "#ff7ad9",
    "#7ae8ff": "#7ae8ff",
    "#e7ffff": "#fde047",
    "#f4fbff": "#ffffff",
  };
  const tint = (col) => themeMap[col] || col;
  const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
  const easeOut = (v) => 1 - Math.pow(1 - v, 3);
  const rnd = (min, max) => min + Math.random() * (max - min);
  const TAU = Math.PI * 2;

  const tree = { x: 280, base: 548, h: 470, tilt: 0.16 };
  tree.top = tree.base - tree.h;
  tree.trunkH = tree.h * 0.07;
  tree.fh = tree.h - tree.trunkH;
  tree.r = tree.h * 0.37;
  tree.coneR = (u) => tree.r * (0.03 + 0.97 * Math.pow(clamp(u), 0.92));

  let vw = window.innerWidth;
  let vh = window.innerHeight;
  let dpr = 1;
  let viewScale = 1;
  let viewOffsetX = 0;
  let viewOffsetY = 0;
  let zoom = 1;
  let running = false;
  let hasPlayedOnce = false;
  let raf = 0;
  let last = 0;
  let elapsed = 0;
  let angle = 0.6;
  let velY = 0.22;
  let dragging = false;
  let movedWhileDrag = false;
  let lx = 0;
  let ly = 0;
  let hoverLastX = null;
  let hoveredTree = false;
  let hoverGift = false;
  let giftHoverAmt = 0;
  let starBurstDone = false;
  let riseAcc = 0;
  let toastTimer = null;

  const sprites = {};
  const _q = { x: 0, y: 0, d: 0 };
  const leaves = [];
  const dust = [];
  const bulbs = [];
  const bokeh = [];
  const flies = [];
  const sparks = [];
  const ribPts = [];
  const streaks = Array.from({ length: 180 }, () => ({
    a: Math.random() * TAU,
    z: Math.random() * 0.95 + 0.05,
    v: 0.4 + Math.random() * 0.85,
  }));

  const Gift = (() => {
    const MAIN = {
      frontTop: "#ffb6e1", frontBot: "#ff8fd0", sideTop: "#e86eb7", sideBot: "#c74c96",
      topNear: "#ffd4ee", topFar: "#ffe8f6", lidFrontTop: "#ffc4e8", lidFrontBot: "#ffa0d7",
      lidSide: "#db5ca8", ribbon: "#fff4fa", ribbonShade: "#ffd2eb", ribbonHi: "#ffffff",
      outline: "#ffe3f5", glow: "255, 130, 210", sparkle: "#fff0fa",
    };
    const LEFT = {
      frontTop: "#d7bdff", frontBot: "#b68cff", sideTop: "#9c6de8", sideBot: "#7c4ec9",
      topNear: "#e6d6ff", topFar: "#f3ebff", lidFrontTop: "#e0ccff", lidFrontBot: "#c9a6ff",
      lidSide: "#8e5fd9", ribbon: "#ffffff", ribbonShade: "#e8dcff", ribbonHi: "#ffffff",
      outline: "#f2e6ff", glow: "201, 166, 255", sparkle: "#f7f0ff",
    };
    const RIGHT = {
      frontTop: "#fff4fa", frontBot: "#ffd6ec", sideTop: "#efb3d4", sideBot: "#d98eb8",
      topNear: "#ffffff", topFar: "#fff7fc", lidFrontTop: "#ffffff", lidFrontBot: "#ffe2f2",
      lidSide: "#e59fc6", ribbon: "#ff9ed6", ribbonShade: "#e872b8", ribbonHi: "#ffd9ef",
      outline: "#ffe3f5", glow: "255, 165, 220", sparkle: "#ffe8f6",
    };
    const easeOutBack = (u) => {
      const c1 = 1.70158;
      const x = u - 1;
      return 1 + (c1 + 1) * x * x * x + c1 * x * x;
    };
    function drawSparkle(g, sx, sy, r, color, alpha) {
      if (alpha <= 0.02 || r <= 0.3) return;
      g.save();
      g.globalAlpha = alpha;
      g.fillStyle = color;
      g.beginPath();
      g.moveTo(sx, sy - r);
      g.quadraticCurveTo(sx, sy, sx + r, sy);
      g.quadraticCurveTo(sx, sy, sx, sy + r);
      g.quadraticCurveTo(sx, sy, sx - r, sy);
      g.quadraticCurveTo(sx, sy, sx, sy - r);
      g.closePath();
      g.fill();
      g.restore();
    }
    function drawSingle(g, cx, baseY, size, t, k, pal, showSparkles) {
      if (k <= 0) return;
      const p = clamp(k);
      const alpha = clamp(p * 2.3);
      const scale = Math.max(0.01, easeOutBack(clamp(p / 0.78)));
      const lidT = clamp((p - 0.14) / 0.86);
      let lidDrop = -size * 0.42 * Math.pow(1 - lidT, 2.4);
      if (lidT > 0.72 && lidT < 1) {
        lidDrop -= size * 0.045 * Math.sin(((lidT - 0.72) / 0.28) * Math.PI);
      }
      const w = size;
      const h = size * 0.78;
      const dx = size * 0.32;
      const dy = -size * 0.22;

      g.save();
      g.translate(cx, baseY);
      g.scale(scale, scale);

      g.globalCompositeOperation = "lighter";
      g.globalAlpha = alpha;
      const glowGrad = g.createRadialGradient(0, -h * 0.56, size * 0.08, 0, -h * 0.56, size * 1.18);
      glowGrad.addColorStop(0, `rgba(${pal.glow}, 0.42)`);
      glowGrad.addColorStop(0.5, `rgba(${pal.glow}, 0.16)`);
      glowGrad.addColorStop(1, `rgba(${pal.glow}, 0)`);
      g.fillStyle = glowGrad;
      g.beginPath();
      g.arc(0, -h * 0.56, size * 1.18, 0, TAU);
      g.fill();

      g.globalCompositeOperation = "source-over";
      g.globalAlpha = alpha;
      const fx = -(w + dx) * 0.5;
      const topY = -h;
      const botY = 0;

      const frontGrad = g.createLinearGradient(fx, topY, fx, botY);
      frontGrad.addColorStop(0, pal.frontTop);
      frontGrad.addColorStop(1, pal.frontBot);
      g.fillStyle = frontGrad;
      g.fillRect(fx, topY, w, h);

      const sideGrad = g.createLinearGradient(fx + w, topY, fx + w + dx, botY + dy);
      sideGrad.addColorStop(0, pal.sideTop);
      sideGrad.addColorStop(1, pal.sideBot);
      g.fillStyle = sideGrad;
      g.beginPath();
      g.moveTo(fx + w, topY);
      g.lineTo(fx + w + dx, topY + dy);
      g.lineTo(fx + w + dx, botY + dy);
      g.lineTo(fx + w, botY);
      g.closePath();
      g.fill();

      const rw = w * 0.18;
      const rfx = fx + (w - rw) * 0.5;
      g.fillStyle = pal.ribbon;
      g.fillRect(rfx, topY, rw, h);
      g.fillStyle = pal.ribbonHi;
      g.fillRect(rfx + rw * 0.2, topY, rw * 0.22, h);

      g.fillStyle = pal.ribbonShade;
      g.beginPath();
      g.moveTo(fx + w + dx * 0.41, topY + dy * 0.41);
      g.lineTo(fx + w + dx * 0.59, topY + dy * 0.59);
      g.lineTo(fx + w + dx * 0.59, botY + dy * 0.59);
      g.lineTo(fx + w + dx * 0.41, botY + dy * 0.41);
      g.closePath();
      g.fill();

      g.strokeStyle = pal.outline;
      g.lineWidth = Math.max(0.9, size * 0.022);
      g.lineJoin = "round";
      g.beginPath();
      g.moveTo(fx, topY);
      g.lineTo(fx, botY);
      g.lineTo(fx + w, botY);
      g.lineTo(fx + w + dx, botY + dy);
      g.lineTo(fx + w + dx, topY + dy);
      g.moveTo(fx + w, topY);
      g.lineTo(fx + w, botY);
      g.stroke();

      const ov = size * 0.055;
      const lw = w + ov * 2;
      const lidH = h * 0.26;
      const ldx = dx * 1.09;
      const ldy = dy * 1.09;
      const lx = fx - ov - dx * 0.045;
      const lidBotY = topY + lidH * 0.42 - dy * 0.045 + lidDrop;
      const lidTopY = lidBotY - lidH;

      const lfGrad = g.createLinearGradient(lx, lidTopY, lx, lidBotY);
      lfGrad.addColorStop(0, pal.lidFrontTop);
      lfGrad.addColorStop(1, pal.lidFrontBot);
      g.fillStyle = lfGrad;
      g.fillRect(lx, lidTopY, lw, lidBotY - lidTopY);

      g.fillStyle = pal.lidSide;
      g.beginPath();
      g.moveTo(lx + lw, lidTopY);
      g.lineTo(lx + lw + ldx, lidTopY + ldy);
      g.lineTo(lx + lw + ldx, lidBotY + ldy);
      g.lineTo(lx + lw, lidBotY);
      g.closePath();
      g.fill();

      const topGrad = g.createLinearGradient(lx, lidTopY, lx + ldx, lidTopY + ldy);
      topGrad.addColorStop(0, pal.topNear);
      topGrad.addColorStop(1, pal.topFar);
      g.fillStyle = topGrad;
      g.beginPath();
      g.moveTo(lx, lidTopY);
      g.lineTo(lx + lw, lidTopY);
      g.lineTo(lx + lw + ldx, lidTopY + ldy);
      g.lineTo(lx + ldx, lidTopY + ldy);
      g.closePath();
      g.fill();

      const lrfx = lx + (lw - rw) * 0.5;
      g.fillStyle = pal.ribbon;
      g.fillRect(lrfx, lidTopY, rw, lidBotY - lidTopY);
      g.beginPath();
      g.moveTo(lrfx, lidTopY);
      g.lineTo(lrfx + rw, lidTopY);
      g.lineTo(lrfx + rw + ldx, lidTopY + ldy);
      g.lineTo(lrfx + ldx, lidTopY + ldy);
      g.closePath();
      g.fill();

      g.beginPath();
      g.moveTo(lx + ldx * 0.41, lidTopY + ldy * 0.41);
      g.lineTo(lx + lw + ldx * 0.41, lidTopY + ldy * 0.41);
      g.lineTo(lx + lw + ldx * 0.59, lidTopY + ldy * 0.59);
      g.lineTo(lx + ldx * 0.59, lidTopY + ldy * 0.59);
      g.closePath();
      g.fill();

      g.strokeStyle = pal.outline;
      g.beginPath();
      g.moveTo(lx, lidTopY);
      g.lineTo(lx + lw, lidTopY);
      g.lineTo(lx + lw + ldx, lidTopY + ldy);
      g.lineTo(lx + ldx, lidTopY + ldy);
      g.closePath();
      g.moveTo(lx, lidTopY);
      g.lineTo(lx, lidBotY);
      g.lineTo(lx + lw, lidBotY);
      g.lineTo(lx + lw + ldx, lidBotY + ldy);
      g.lineTo(lx + lw + ldx, lidTopY + ldy);
      g.moveTo(lx + lw, lidTopY);
      g.lineTo(lx + lw, lidBotY);
      g.stroke();

      const bowX = lx + lw * 0.5 + ldx * 0.5;
      const bowY = lidTopY + ldy * 0.5;
      const bw = size * 0.25;
      const bh = size * 0.16;
      g.fillStyle = pal.ribbon;
      g.strokeStyle = pal.outline;
      g.lineWidth = Math.max(0.8, size * 0.018);
      g.beginPath();
      g.moveTo(bowX, bowY);
      g.bezierCurveTo(bowX - bw * 0.45, bowY - bh * 1.35, bowX - bw * 1.35, bowY - bh * 0.65, bowX - bw * 0.95, bowY + bh * 0.12);
      g.bezierCurveTo(bowX - bw * 0.6, bowY + bh * 0.35, bowX - bw * 0.2, bowY + bh * 0.12, bowX, bowY);
      g.closePath();
      g.fill();
      g.stroke();
      g.beginPath();
      g.moveTo(bowX, bowY);
      g.bezierCurveTo(bowX + bw * 0.45, bowY - bh * 1.35, bowX + bw * 1.35, bowY - bh * 0.65, bowX + bw * 0.95, bowY + bh * 0.12);
      g.bezierCurveTo(bowX + bw * 0.6, bowY + bh * 0.35, bowX + bw * 0.2, bowY + bh * 0.12, bowX, bowY);
      g.closePath();
      g.fill();
      g.stroke();

      const kr = size * 0.055;
      g.fillStyle = pal.ribbonHi;
      g.beginPath();
      g.ellipse(bowX, bowY - kr * 0.15, kr * 1.15, kr * 0.85, 0, 0, TAU);
      g.fill();
      g.stroke();

      if (showSparkles && lidT > 0.4) {
        g.globalCompositeOperation = "lighter";
        const sBase = alpha * clamp((lidT - 0.4) / 0.6);
        const s1 = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 4.2 + 0.3));
        const s2 = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * 5.1 + 2.1));
        drawSparkle(g, bowX - bw * 1.15, bowY - bh * 1.05, size * 0.08 * s1, pal.sparkle, sBase * s1);
        drawSparkle(g, bowX + bw * 1.22, bowY - bh * 0.85, size * 0.07 * s2, pal.sparkle, sBase * s2);
      }
      g.restore();
    }
    return {
      draw(g, x, baseY, size, t, k) {
        if (!k || size <= 0) return;
        g.save();
        drawSingle(g, x - size * 0.84, baseY, size * 0.7, t + 0.7, clamp((k - 0.06) / 0.94), LEFT, false);
        drawSingle(g, x + size * 0.8, baseY, size * 0.55, t + 1.4, clamp((k - 0.12) / 0.88), RIGHT, false);
        drawSingle(g, x, baseY, size, t, k, MAIN, true);
        g.restore();
      },
    };
  })();

  function makeSprite(color, N) {
    const s = document.createElement("canvas");
    s.width = N;
    s.height = N;
    const g = s.getContext("2d");
    const h = N / 2;
    const gr = g.createRadialGradient(h, h, 0, h, h, h);
    gr.addColorStop(0, "#ffffff");
    gr.addColorStop(0.16, color);
    gr.addColorStop(0.42, color + "55");
    gr.addColorStop(1, color + "00");
    g.fillStyle = gr;
    g.fillRect(0, 0, N, N);
    return s;
  }

  function glow(x, y, size, color, alpha) {
    if (alpha <= 0.01) return;
    const col = tint(color);
    if (!sprites[col]) sprites[col] = [makeSprite(col, 32), makeSprite(col, 64), makeSprite(col, 128)];
    ctx.globalAlpha = clamp(alpha);
    const pxSz = size * viewScale * dpr;
    ctx.drawImage(sprites[col][pxSz <= 40 ? 0 : pxSz <= 80 ? 1 : 2], x - size / 2, y - size / 2, size, size);
  }

  function proj(rad, ang, y, o) {
    const s = Math.sin(ang);
    o = o || {};
    o.x = tree.x + Math.cos(ang) * rad;
    o.y = y + s * rad * tree.tilt;
    o.d = s * 0.5 + 0.5;
    return o;
  }

  function buildTree() {
    const density = window.innerWidth < 700 ? 0.68 : 0.92;
    for (let tier = 0; tier < TIERS; tier++) {
      const top = (tier / TIERS) * 0.86;
      const bottom = Math.min(1, top + 0.2 + tier * 0.002);
      const radius = tree.coneR(bottom);
      const branches = Math.round((12 + tier * 5) * density);
      const start = L0 + ((TIERS - 1 - tier) / (TIERS - 1)) * LDUR * 0.78;
      for (let branch = 0; branch < branches; branch++) {
        const ang = (branch / branches) * TAU + rnd(-0.1, 0.1);
        const length = radius * rnd(0.9, 1);
        const startY = tree.top + top * tree.fh;
        const drop = (bottom - top) * tree.fh * rnd(0.9, 1);
        const count = Math.round(clamp(length / 5, 5, 32));
        for (let pt = 0; pt < count; pt++) {
          const frac = Math.pow(Math.random(), 0.8);
          const noise = 4 * frac + 1;
          const y = startY + drop * Math.pow(frac, 1.25) + rnd(-noise, noise) * 0.6;
          const rad = Math.min(Math.abs(length * frac + rnd(-noise, noise) * 0.8), tree.coneR((y - tree.top) / tree.fh));
          const bright = frac > 0.45 && Math.random() < 0.038;
          const seed = Math.random();
          const color =
            frac > 0.86 && seed < 0.55
              ? seed < 0.25 ? "#ffffff" : "#d8ebff"
              : seed < 0.06 ? "#7ae8ff"
                : seed < 0.45 ? "#8fb4d9"
                  : seed < 0.72 ? "#b7d4ff"
                    : seed < 0.88 ? "#9bb2cc"
                      : "#d8ebff";
          const a = ang + rnd(-0.05, 0.05) * (1 + frac);
          leaves.push({
            rad, ang: a, y, c: color,
            s: bright ? rnd(9, 17) : rnd(1.1, 2.2), big: bright,
            g: !bright && Math.random() < 0.07,
            tA: start + frac * 0.45 + rnd(0, 0.1),
            tw: rnd(0.8, 3), ph: rnd(0, TAU),
            ca: Math.cos(a), sa: Math.sin(a),
          });
        }
      }
    }
    leaves.sort((a, b) => (a.c < b.c ? -1 : a.c > b.c ? 1 : 0));

    for (let i = 0; i < Math.round(420 * density); i++) {
      const u = Math.sqrt(Math.random());
      const ang = rnd(0, TAU);
      dust.push({
        rad: tree.coneR(u) * Math.sqrt(Math.random()) * 0.92,
        ang, ca: Math.cos(ang), sa: Math.sin(ang),
        y: tree.top + u * tree.fh,
        tA: L0 + (1 - u) * LDUR * 0.85 + rnd(0, 0.3),
        c: i % 2 ? "#b7d4ff" : "#8fb4d9",
        ph: rnd(0, TAU),
      });
    }
    for (let i = 0; i < 32; i++) bulbs.push({ s: i / 32, c: BULB_COLORS[i % BULB_COLORS.length] });
    for (let i = 0; i < 10; i++) {
      bokeh.push({
        x: tree.x + rnd(-1.05, 1.05) * tree.r,
        y: tree.top + rnd(0, 1) * tree.h,
        r: rnd(14, 36), c: BULB_COLORS[i % 4],
        ph: rnd(0, TAU), sp: rnd(0.1, 0.3),
      });
    }
    for (let i = 0; i < 14; i++) {
      const y = tree.top + rnd(0.1, 1) * tree.h;
      flies.push({
        a: rnd(0, TAU), sp: rnd(0.15, 0.4) * (Math.random() < 0.5 ? -1 : 1),
        rx: tree.coneR((y - tree.top) / tree.fh) * rnd(1, 1.18) + 5,
        y, ph: rnd(0, TAU), s: rnd(5, 9), c: BULB_COLORS[i % 4],
      });
    }
  }

  const ornamentEntries = [];
  function showToast(msg) {
    clearTimeout(toastTimer);
    wishToast.textContent = msg;
    wishToast.hidden = false;
    toastTimer = setTimeout(() => { wishToast.hidden = true; }, 4200);
  }
  function openWishDialog(wish, btn) {
    if (wishDialog.open) return;
    btn.classList.remove("spark");
    void btn.offsetWidth;
    btn.classList.add("spark");
    setTimeout(() => btn.classList.remove("spark"), 950);
    wishDialogTitle.textContent = "💌 " + wish.name;
    wishDialogMsg.textContent = wish.text;
    wishDialog.showModal();
  }
  function buildOrnaments() {
    ornamentLayer.innerHTML = "";
    ornamentEntries.length = 0;
    const total = TREE_WISHES.length;
    const goldenAngle = 2.399963229728653;
    TREE_WISHES.forEach((wish, i) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ornament";
      btn.style.setProperty("--ball", ORNAMENT_COLORS[i % ORNAMENT_COLORS.length]);
      btn.setAttribute("aria-label", "Lời chúc từ " + wish.name);

      const ball = document.createElement("span");
      ball.className = "bauble";
      ball.setAttribute("aria-hidden", "true");

      const tooltip = document.createElement("span");
      tooltip.className = "ornament-tooltip";
      tooltip.textContent = wish.name;

      btn.appendChild(ball);
      btn.appendChild(tooltip);
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openWishDialog(wish, btn);
      });
      ornamentLayer.appendChild(btn);

      // Phân bố đều 35 quả cầu quanh thân cây theo góc vàng (không chồng, không tràn màn hình)
      const u = 0.095 + (0.81 * (i + 0.5)) / total;
      const baseAngle = i * goldenAngle;
      ornamentEntries.push({ btn, u, baseAngle });
    });
  }

  closeWishDialogBtn.addEventListener("click", () => wishDialog.close());
  wishDialog.addEventListener("click", (e) => {
    const r = wishDialog.getBoundingClientRect();
    if (e.target === wishDialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) {
      wishDialog.close();
    }
  });

  function drawWarpIntro(t, dt) {
    if (t >= 1.4) return;
    const fade = t < 0.85 ? 1 : clamp((1.4 - t) / 0.55);
    const cx = tree.x;
    const cy = tree.top + tree.h * 0.48;
    const spd = 0.7 + t * 1.9;
    ctx.lineWidth = 1.4;
    for (const s of streaks) {
      const z1 = s.z;
      s.z -= s.v * dt * spd;
      if (s.z < 0.03) { s.z = 1; s.a = Math.random() * TAU; }
      const r1 = (1 / s.z - 1) * 28;
      const r0 = (1 / Math.min(1, s.z + s.v * 0.06 * spd) - 1) * 28;
      const ca = Math.cos(s.a);
      const sa = Math.sin(s.a);
      ctx.strokeStyle = `rgba(255,215,245,${(clamp((1 - z1) * 1.1) * fade * 0.75).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx + ca * r0, cy + sa * r0);
      ctx.lineTo(cx + ca * r1, cy + sa * r1);
      ctx.stroke();
    }
    const shock = clamp(t / 1.05);
    if (shock > 0 && shock < 1) {
      ctx.lineWidth = 3 * (1 - shock) + 0.5;
      ctx.strokeStyle = `rgba(255,200,245,${(0.75 * (1 - shock)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(cx, cy, shock * 320, 0, TAU);
      ctx.stroke();
    }
    glow(cx, cy, 130 + t * 70, "#ffb3ec", 0.55 * fade);
  }

  function drawTrunk(t) {
    const { x, base } = tree;
    const k = clamp(t / 1.25);
    const sx = x - W * 0.32;
    const sy = tree.top - tree.h * 0.2;
    const cp = (u, o) => {
      const v = 1 - u;
      o.x = v * v * sx + 2 * v * u * (x - W * 0.06) + u * u * x;
      o.y = v * v * sy + 2 * v * u * (sy - tree.h * 0.1) + u * u * base;
      return o;
    };
    if (k < 1) {
      const e = k * k * (3 - 2 * k);
      const q = {};
      for (let i = 0; i < 24; i++) {
        cp(Math.max(0, e - i * 0.011), q);
        glow(q.x, q.y, 34 * (1 - i / 25), "#e7ffff", 0.5 * (1 - i / 24));
      }
      cp(e, q);
      glow(q.x, q.y, 54, "#ffffff", 0.9);
      glow(q.x, q.y, 110, "#8fb4d9", 0.35);
    }
    const rk = t - 1.05;
    if (rk > 0) {
      ctx.lineWidth = 1.2;
      const grow = rk < 1.5 ? clamp(rk / 1.5) : 1;
      const rippleCols = ["#75ffad", "#fde047", "#ff9ccb"];
      for (let i = 0; i < 3; i++) {
        const ph = (rk * 0.35 + i / 3) % 1;
        const rad = tree.r * (0.25 + 1.5 * ph) * (0.4 + 0.6 * grow);
        ctx.globalAlpha = (1 - ph) * 0.58 * grow;
        ctx.strokeStyle = rippleCols[i % rippleCols.length];
        ctx.beginPath();
        ctx.ellipse(x, base, rad, rad * 0.2, 0, 0, TAU);
        ctx.stroke();
      }
      // Thân cây thông kết hợp ánh xanh ngọc & hồng neon
      const trkH = tree.trunkH * 1.35 * grow;
      const trkW = tree.r * 0.14;
      ctx.globalCompositeOperation = "source-over";
      ctx.globalAlpha = 0.85 * grow;
      const tg = ctx.createLinearGradient(x - trkW, base - trkH, x + trkW, base);
      tg.addColorStop(0, "#6d4c41");
      tg.addColorStop(0.5, "#9a6b4c");
      tg.addColorStop(1, "#4e342e");
      ctx.fillStyle = tg;
      ctx.fillRect(x - trkW / 2, base - trkH, trkW, trkH);
      ctx.globalCompositeOperation = "lighter";
      glow(x, base, tree.r * 1.45 * clamp(rk), "#19d66b", 0.2 * clamp(rk));
      glow(x, base, tree.r * 1.05 * clamp(rk), "#ff7ad9", 0.14 * clamp(rk));
    }
  }

  function drawLeaves(t, rot) {
    const gk = clamp((t - L0) / LDUR);
    if (gk > 0) {
      const cy = tree.top + tree.fh * 0.6;
      const rad = tree.r * 1.68;
      // Lõi xanh thông (cây đầu) hòa quyện hào quang hồng-tím neon (cây sau)
      const rgGreen = ctx.createRadialGradient(tree.x, cy, 0, tree.x, cy, rad * 0.85);
      rgGreen.addColorStop(0, `rgba(25, 214, 107, ${0.18 * gk})`);
      rgGreen.addColorStop(0.55, `rgba(13, 159, 82, ${0.09 * gk})`);
      rgGreen.addColorStop(1, "rgba(13, 159, 82, 0)");
      ctx.globalAlpha = 1;
      ctx.fillStyle = rgGreen;
      ctx.fillRect(tree.x - rad, cy - rad, rad * 2, rad * 2);

      const rgNeon = ctx.createRadialGradient(tree.x, cy - tree.fh * 0.12, 0, tree.x, cy, rad);
      rgNeon.addColorStop(0, `rgba(255, 122, 217, ${0.12 * gk})`);
      rgNeon.addColorStop(0.6, `rgba(199, 155, 255, ${0.07 * gk})`);
      rgNeon.addColorStop(1, "rgba(199, 155, 255, 0)");
      ctx.fillStyle = rgNeon;
      ctx.fillRect(tree.x - rad, cy - rad, rad * 2, rad * 2);
    }
    const cr = Math.cos(rot);
    const sr = Math.sin(rot);
    const tx = tree.x;
    const tl = tree.tilt;
    let lastC = null;

    for (const D of dust) {
      const k = (t - D.tA) / 0.8;
      if (k <= 0) continue;
      const cx = D.ca * cr - D.sa * sr;
      const sn = D.sa * cr + D.ca * sr;
      ctx.globalAlpha = (k >= 1 ? 1 : k) * 0.24 * (0.6 + 0.4 * Math.sin(t * 2 + D.ph));
      if (D.c !== lastC) { ctx.fillStyle = tint(D.c); lastC = D.c; }
      ctx.fillRect(tx + cx * D.rad - 0.8, D.y + sn * D.rad * tl - 0.8, 1.6, 1.6);
    }

    lastC = null;
    for (const L of leaves) {
      const k = (t - L.tA) / 0.55;
      if (k <= 0) continue;
      const ek = k >= 1 ? 1 : 1 - Math.pow(1 - k, 3);
      const rad = L.rad * (0.5 + 0.5 * ek);
      const cx = L.ca * cr - L.sa * sr;
      const sn = L.sa * cr + L.ca * sr;
      const px = tx + cx * rad;
      const py = L.y + sn * rad * tl;
      const d = sn * 0.5 + 0.5;
      const x = 0.5 + 0.5 * Math.sin(t * L.tw + L.ph);
      let tw = 0.34 + 0.66 * x * x;
      if (L.g) { const x3 = x * x * x; tw += 1.1 * x3 * x3; }
      const a = (k >= 0.5 ? 1 : k * 2) * (0.2 + 0.8 * d) * tw;
      if (L.big) {
        glow(px, py, L.s * (0.7 + 0.5 * d), L.c, a);
      } else {
        const sz = L.s * (0.75 + 0.45 * d) * (L.g ? 1 + 0.85 * Math.pow(x, 6) : 1);
        ctx.globalAlpha = a;
        if (L.c !== lastC) { ctx.fillStyle = tint(L.c); lastC = L.c; }
        ctx.fillRect(px - sz / 2, py - sz / 2, sz, sz);
      }
    }
  }

  function spiralPt(s, rot, phase, o) {
    const ang = s * 4.4 * TAU + rot + phase;
    const e = clamp(s / 0.14);
    const ramp = e * e * (3 - 2 * e);
    const wob = Math.sin(s * 34 + rot * 3 + phase) * tree.h * 0.003 * ramp;
    const y = tree.base - tree.trunkH * 0.5 - s * (tree.h - tree.trunkH * 0.5) + wob;
    const rad = tree.r * 1.07 * (1 - s) * (0.12 + 0.88 * ramp) * (1 + 0.012 * Math.sin(s * 21 + rot * 2) * ramp);
    return proj(rad, ang, y, o);
  }

  function drawRibbon(t, rot) {
    const p = clamp((t - S0) / SDUR);
    if (p <= 0) return;
    const M = window.innerWidth < 700 ? 340 : 520;
    const end = Math.floor(M * p);
    for (let i = 0; i <= end; i++) spiralPt(i / M, rot, 0, ribPts[i] || (ribPts[i] = { x: 0, y: 0, d: 0 }));

    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    const NB = 6;
    for (let b = 0; b < NB; b++) {
      ctx.beginPath();
      let any = false;
      for (let i = 1; i <= end; i++) {
        const d = (ribPts[i].d + ribPts[i - 1].d) / 2;
        if (Math.min(NB - 1, Math.floor(d * NB)) !== b) continue;
        ctx.moveTo(ribPts[i - 1].x, ribPts[i - 1].y);
        ctx.lineTo(ribPts[i].x, ribPts[i].y);
        any = true;
      }
      if (!any) continue;
      const a = 0.15 + (0.85 * (b + 0.5)) / NB;
      for (const [lw, al, col] of [[9, 0.05, "#8fb4d9"], [3.2, 0.15, "#e7ffff"], [1.25, 0.72, "#f4fbff"]]) {
        ctx.globalAlpha = a * al;
        ctx.strokeStyle = tint(col);
        ctx.lineWidth = lw;
        ctx.stroke();
      }
    }

    for (let i = 0; i < bulbs.length; i++) {
      const B = bulbs[i];
      if (B.s > p) break;
      const q = spiralPt(B.s, rot, Math.PI, _q);
      const on = p < 1 ? 1 : 0.55 + 0.45 * Math.sin(t * 3 + i * 1.7);
      glow(q.x, q.y, 11 * (0.6 + 0.6 * q.d), B.c, (0.18 + 0.62 * q.d) * on);
    }

    const head = ribPts[end];
    if (p < 1 && head) {
      glow(head.x, head.y, 44, "#ffffff", 0.8);
      glow(head.x, head.y, 90, "#8fb4d9", 0.35);
      if (sparks.length < 180) {
        sparks.push({ x: head.x, y: head.y, vx: rnd(-35, 35), vy: rnd(-15, 30), life: rnd(0.6, 1.3), max: 1.3, c: Math.random() < 0.5 ? "#ffffff" : "#8fb4d9", s: 6 });
      }
    } else {
      for (let k = 0; k < 8; k++) {
        const q = spiralPt((t * 0.1 + k / 8) % 1, rot, 0, _q);
        glow(q.x, q.y, 20, "#ffffff", (0.35 + 0.65 * q.d) * 0.55);
      }
    }
  }

  function starPath(cx, cy, R, r) {
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + (i * Math.PI) / 5;
      const rr = i % 2 ? r : R;
      ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr);
    }
    ctx.closePath();
  }

  function streak(cx, cy, len, thick, alpha, ang) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(ang);
    const lg = ctx.createLinearGradient(-len, 0, len, 0);
    lg.addColorStop(0, "rgba(255,200,240,0)");
    lg.addColorStop(0.5, "rgba(255,255,255,1)");
    lg.addColorStop(1, "rgba(255,200,240,0)");
    ctx.globalAlpha = alpha;
    ctx.fillStyle = lg;
    ctx.fillRect(-len, -thick / 2, len * 2, thick);
    ctx.restore();
  }

  function drawStar(t) {
    const k = (t - STAR_AT) / 0.7;
    if (k <= 0) return;
    const cx = tree.x;
    const cy = tree.top - tree.h * 0.02;
    if (!starBurstDone) {
      starBurstDone = true;
      for (let i = 0; i < 55; i++) {
        const a = rnd(0, TAU);
        const v = rnd(50, 220);
        sparks.push({
          x: cx, y: cy, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
          life: rnd(1, 2.2), max: 2.2,
          c: ["#ffffff", "#ffd27a", "#ff7ad9", "#c79bff"][i % 4], s: 11,
        });
      }
    }
    const sc = k < 1 ? easeOut(k) * (1 + 0.35 * Math.sin(k * Math.PI)) : 1;
    const R = tree.h * 0.062 * sc;
    const pulse = 0.88 + 0.12 * Math.sin(t * 3);
    glow(cx, cy, R * 6 * pulse, "#ff7ad9", 0.16);
    glow(cx, cy, R * 3.8 * pulse, "#ffd27a", 0.24);
    const flash = k < 1 ? 1 + 0.8 * (1 - k) : 1;
    streak(cx, cy, R * 3.2 * flash * pulse, 1.1, 0.2, 0);
    streak(cx, cy, R * 2.2 * flash, 0.9, 0.14, Math.PI / 2);

    ctx.globalCompositeOperation = "source-over";
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(Math.sin(t * 0.8) * 0.05);
    ctx.globalAlpha = 0.9 * (0.95 + 0.05 * Math.sin(t * 2.4));
    const r2 = R * 0.46;
    ctx.shadowColor = "#ffe9a8";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#ffe9a8";
    starPath(0, 0, R, r2);
    ctx.fill();
    ctx.shadowBlur = 0;
    for (let i = 0; i < 5; i++) {
      const a = -Math.PI / 2 + (i * TAU) / 5;
      const tipX = Math.cos(a) * R;
      const tipY = Math.sin(a) * R;
      ctx.fillStyle = "#fffdf0";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(tipX, tipY);
      ctx.lineTo(Math.cos(a - Math.PI / 5) * r2, Math.sin(a - Math.PI / 5) * r2);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "#ffdc94";
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(tipX, tipY);
      ctx.lineTo(Math.cos(a + Math.PI / 5) * r2, Math.sin(a + Math.PI / 5) * r2);
      ctx.closePath();
      ctx.fill();
    }
    ctx.lineJoin = "round";
    ctx.lineWidth = 1.1;
    ctx.strokeStyle = "rgba(255,246,214,.75)";
    starPath(0, 0, R, r2);
    ctx.stroke();
    ctx.restore();
    ctx.globalCompositeOperation = "lighter";

    for (let i = 0; i < 4; i++) {
      const a = t * 0.7 + i * 1.57;
      const rr = R * (1.5 + 0.25 * Math.sin(t * 2 + i));
      glow(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, 7, "#ffffff", (0.6 + 0.4 * Math.sin(t * 4 + i * 2)) * 0.5);
    }
  }

  function drawSparks(dt) {
    for (let i = sparks.length - 1; i >= 0; i--) {
      const s = sparks[i];
      s.life -= dt;
      if (s.life <= 0) { sparks.splice(i, 1); continue; }
      if (!s.rise) s.vy += 40 * dt;
      const damp = Math.pow(0.985, dt * 60);
      s.vx *= damp;
      s.vy *= damp;
      s.x += s.vx * dt;
      s.y += s.vy * dt;
      glow(s.x, s.y, s.s * (s.life / s.max + 0.3), s.c, clamp(s.life / s.max));
    }
  }

  function spawnRising(t, dt) {
    if (t < STAR_AT) return;
    riseAcc += dt * 5;
    while (riseAcc > 1 && sparks.length < 180) {
      riseAcc--;
      sparks.push({
        x: tree.x + rnd(-0.85, 0.85) * tree.r,
        y: tree.base - rnd(0, tree.h * 0.2),
        vx: rnd(-6, 6), vy: rnd(-40, -18),
        life: rnd(2, 4), max: 4, rise: true,
        c: ["#d8ebff", "#b7d4ff", "#ffffff"][Math.floor(rnd(0, 3))],
        s: rnd(5, 9),
      });
    }
  }

  function drawBokeh(t) {
    const k = clamp((t - L0 - LDUR * 0.6) / 2);
    if (k <= 0) return;
    for (const b of bokeh) {
      glow(
        b.x + Math.cos(t * b.sp * 0.7 + b.ph) * 12,
        b.y + Math.sin(t * b.sp + b.ph) * 18,
        b.r * 2, b.c, 0.06 * k * (0.6 + 0.4 * Math.sin(t * 0.8 + b.ph))
      );
    }
  }

  function drawFlies(t) {
    const k = clamp((t - (L0 + LDUR * 0.7)) / 2);
    if (k <= 0) return;
    for (const f of flies) {
      const ang = f.a + t * f.sp;
      const x = tree.x + Math.cos(ang) * f.rx;
      const y = f.y + Math.sin(t * 0.7 + f.ph) * 14 + Math.sin(ang) * f.rx * tree.tilt;
      const d = Math.sin(ang) * 0.5 + 0.5;
      glow(x, y, f.s * (0.8 + 0.4 * Math.sin(t * 3 + f.ph)), f.c, 0.48 * k * (0.35 + 0.65 * d));
    }
  }

  function drawGifts(t) {
    const k = easeOut(clamp((t - L0 - 0.3) / 1.1));
    if (k <= 0) return;
    ctx.globalCompositeOperation = "source-over";
    const gs = tree.h * 0.088;
    Gift.draw(ctx, tree.x, tree.base, gs, t, k);
    if (giftHoverAmt > 0.01) {
      ctx.globalCompositeOperation = "lighter";
      const pu = 0.85 + 0.15 * Math.sin(t * 6);
      glow(tree.x, tree.base - gs * 0.5, gs * 6 * pu, "#8fb4d9", 0.55 * giftHoverAmt);
      glow(tree.x, tree.base - gs * 0.5, gs * 3, "#ffffff", 0.3 * giftHoverAmt);
      for (let i = 0; i < 5; i++) {
        const a = t * 1.3 + i * 1.256;
        const rr = gs * (1.4 + 0.25 * Math.sin(t * 3 + i));
        glow(tree.x + Math.cos(a) * rr, tree.base - gs * 0.7 + Math.sin(a) * rr * 0.5, 12, "#ffffff", giftHoverAmt * (0.5 + 0.5 * Math.sin(t * 5 + i)));
      }
      ctx.globalCompositeOperation = "source-over";
    }
  }

  // ---- Kết hợp từ cây thông đầu: vòng tròn xoay, 5 chú bướm, sao băng & pháo hoa ----
  const comets = [];
  let nextComet = 2.6;
  const fws = [];
  let nextFw = 4.2;
  const fwCols = ["#19d66b", "#fde047", "#ff6b9d", "#38bdf8", "#c084fc", "#ffffff"];

  function drawBaseRings(t) {
    const grow = easeOut(clamp((t - 1.1) / 1.8));
    if (grow <= 0) return;
    ctx.save();
    ctx.lineWidth = 1.4;
    const rings = [
      { r: tree.r * 1.12, dash: [130, 26], spd: 28, col: "rgba(253,224,71,.78)" },
      { r: tree.r * 1.38, dash: [95, 38], spd: -20, col: "rgba(117,255,173,.65)" },
      { r: tree.r * 1.62, dash: [55, 50], spd: 14, col: "rgba(255,122,217,.58)" },
    ];
    for (const rg of rings) {
      ctx.beginPath();
      for (let i = 0; i <= 96; i++) {
        const a = (i / 96) * TAU;
        const px = tree.x + Math.cos(a) * rg.r * grow;
        const py = tree.base + 4 + Math.sin(a) * rg.r * tree.tilt * grow;
        if (i) ctx.lineTo(px, py); else ctx.moveTo(px, py);
      }
      ctx.strokeStyle = rg.col;
      ctx.setLineDash(rg.dash);
      ctx.lineDashOffset = -t * rg.spd;
      ctx.globalAlpha = 0.72 * grow;
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
  }

  function drawButterflies(t) {
    const oa = clamp((t - (L0 + LDUR * 0.5)) / 1.4);
    if (oa <= 0) return;
    const bColors = ["#9cecff", "#e9b4ff", "#ffe39a", "#ff9ccb", "#a8ffd4"];
    for (let i = 0; i < 5; i++) {
      const phase = t * 0.48 + i * 1.25;
      const side = i % 2 === 0 ? 1 : -1;
      const x = tree.x + Math.cos(phase) * (tree.r * (1.22 + 0.14 * (i % 3))) * side;
      const y = tree.top + tree.h * (0.24 + (i * 0.13)) + Math.sin(phase * 1.35 + i) * 26;
      const flap = 0.28 + Math.abs(Math.sin(t * 6.8 + i));
      const sz = 8 + (i % 3) * 2.2;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(Math.sin(phase) * 0.22);
      ctx.globalAlpha = 0.8 * oa;
      ctx.strokeStyle = bColors[i];
      ctx.lineWidth = 1.2;
      ctx.shadowBlur = 10;
      ctx.shadowColor = bColors[i];
      ctx.beginPath();
      ctx.ellipse(-sz * 0.48, 0, sz * 0.48, sz * flap * 0.65, -0.35, 0, TAU);
      ctx.ellipse(sz * 0.48, 0, sz * 0.48, sz * flap * 0.65, 0.35, 0, TAU);
      ctx.moveTo(0, -sz * 0.65);
      ctx.lineTo(0, sz * 0.65);
      ctx.stroke();
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  }

  function spawnComet() {
    const dirR = Math.random() < 0.5;
    const ang = (Math.random() - 0.5) * 0.55 + (dirR ? 0 : Math.PI);
    comets.push({ x: dirR ? -40 : W + 40, y: rnd(30, H * 0.65), ang, v: rnd(340, 560), len: rnd(75, 130), life: 0 });
  }

  function drawComets(dt) {
    ctx.lineWidth = 1.4;
    for (let i = comets.length - 1; i >= 0; i--) {
      const k = comets[i];
      k.x += Math.cos(k.ang) * k.v * dt;
      k.y += Math.sin(k.ang) * k.v * dt;
      k.life += dt;
      const tx = k.x - Math.cos(k.ang) * k.len;
      const ty = k.y - Math.sin(k.ang) * k.len;
      const g = ctx.createLinearGradient(tx, ty, k.x, k.y);
      g.addColorStop(0, "rgba(117,255,173,0)");
      g.addColorStop(1, "rgba(255,255,255,.92)");
      ctx.strokeStyle = g;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      ctx.lineTo(k.x, k.y);
      ctx.stroke();
      if (k.life > 2.6 || k.x < -180 || k.x > W + 180) comets.splice(i, 1);
    }
  }

  function spawnFw() {
    const side = Math.random() < 0.5 ? -1 : 1;
    fws.push({
      x: tree.x + side * rnd(155, 255),
      y: tree.base - 20,
      ty: rnd(90, tree.top + tree.h * 0.45),
      col: fwCols[Math.floor(Math.random() * fwCols.length)],
      col2: fwCols[Math.floor(Math.random() * fwCols.length)],
      state: 0,
      sp: [],
    });
  }

  function drawFws(dt) {
    for (let i = fws.length - 1; i >= 0; i--) {
      const fw = fws[i];
      if (fw.state === 0) {
        fw.y -= 240 * dt;
        glow(fw.x, fw.y, 18, fw.col, 0.9);
        if (fw.y <= fw.ty) {
          fw.state = 1;
          for (let j = 0; j < 42; j++) {
            const a = Math.random() * TAU;
            const v = rnd(35, 130);
            fw.sp.push({
              x: fw.x, y: fw.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v,
              life: rnd(0.8, 1.5), max: 1.5, c: Math.random() < 0.65 ? fw.col : fw.col2,
            });
          }
        }
      } else {
        let alive = 0;
        for (const p of fw.sp) {
          if (p.life <= 0) continue;
          alive++;
          p.life -= dt;
          p.vx *= 1 - 1.5 * dt;
          p.vy = p.vy * (1 - 1.5 * dt) + 55 * dt;
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          const al = clamp(p.life / p.max);
          glow(p.x, p.y, 7 + al * 6, p.c, al * 0.85);
        }
        if (!alive) fws.splice(i, 1);
      }
    }
  }

  function drawReflection() {
    ctx.save();
    ctx.globalCompositeOperation = "lighter";
    ctx.translate(tree.x, tree.base + 3);
    ctx.scale(1, 0.16);
    const radius = tree.r * 1.6;
    const halo = ctx.createRadialGradient(0, 0, 0, 0, 0, radius);
    halo.addColorStop(0, "#75ffad55");
    halo.addColorStop(0.32, "#ff96df52");
    halo.addColorStop(0.65, "#c47bff22");
    halo.addColorStop(1, "#c47bff00");
    ctx.globalAlpha = 0.52;
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.fill();
    ctx.restore();

    ctx.globalAlpha = 0.16;
    ctx.strokeStyle = tint("#b7d4ff");
    ctx.lineWidth = 0.9;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.ellipse(tree.x, tree.base + 4 + i * 4, tree.r * (0.65 + i * 0.23), 6 + i * 3, 0, 0, TAU);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function toScreen(lx, ly) {
    return { x: viewOffsetX + lx * viewScale, y: viewOffsetY + ly * viewScale };
  }

  function positionHotspotsAndOrnaments() {
    const showOrnaments = elapsed >= L0 + LDUR * 0.45;
    for (const entry of ornamentEntries) {
      const p = proj(tree.coneR(entry.u) * 0.87, entry.baseAngle + angle, tree.top + entry.u * tree.fh, _q);
      const sp = toScreen(p.x, p.y);
      entry.btn.style.left = `${sp.x}px`;
      entry.btn.style.top = `${sp.y}px`;
      entry.btn.style.setProperty("--depth-opacity", String(0.35 + 0.65 * p.d));
      entry.btn.style.setProperty("--depth-scale", String(0.8 + 0.22 * p.d));
      entry.btn.style.zIndex = String(6 + Math.round(p.d * 3));
      entry.btn.classList.toggle("hidden-during-intro", !showOrnaments);
    }

    const gp = toScreen(tree.x, tree.base - tree.h * 0.036);
    giftBtn.style.left = `${gp.x}px`;
    giftBtn.style.top = `${gp.y}px`;
    giftBtn.style.width = `${Math.max(120, 175 * viewScale)}px`;
    giftBtn.style.height = `${Math.max(58, 72 * viewScale)}px`;

    const sp = toScreen(tree.x, tree.top - tree.h * 0.02);
    const starSize = Math.max(56, 74 * viewScale);
    starBtn.style.left = `${sp.x}px`;
    starBtn.style.top = `${sp.y}px`;
    starBtn.style.width = `${starSize}px`;
    starBtn.style.height = `${starSize}px`;
  }

  function burst(x = tree.x, y = tree.base - tree.h * 0.08, count = 65) {
    for (let i = 0; i < count && sparks.length < 220; i++) {
      const a = rnd(-Math.PI, 0);
      const spd = rnd(65, 220);
      sparks.push({
        x: x + rnd(-12, 12), y, vx: Math.cos(a) * spd, vy: Math.sin(a) * spd,
        life: rnd(0.8, 1.8), max: 1.8, c: BULB_COLORS[i % 4], s: rnd(5, 12),
      });
    }
  }

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth;
    vh = window.innerHeight;
    cv.width = Math.floor(vw * dpr);
    cv.height = Math.floor(vh * dpr);
    const usableH = vh - 78;
    const usableW = vw * 0.94;
    viewScale = Math.min(usableW / W, Math.max(360, usableH) / H) * 1.08 * zoom;
    // Giữ cây luôn nằm gọn trong màn hình, không bao giờ tràn mép trên/dưới
    const maxSafeScale = Math.min((vh - 52) / H, (vw * 0.96) / W);
    viewScale = Math.min(viewScale, maxSafeScale * zoom);
    viewOffsetX = (vw - W * viewScale) / 2;
    viewOffsetY = Math.max(12, (vh - H * viewScale) / 2 - 12);
    positionHotspotsAndOrnaments();
  }

  function frame(now) {
    if (!running) return;
    const dt = last ? Math.min((now - last) / 1000, 0.05) : 0.016;
    last = now;
    elapsed += dt;

    const paused = hoveredTree || wishDialog.open;
    if (!dragging && !paused) {
      angle += velY * dt;
      velY += (0.18 - velY) * Math.min(1, dt * 2.2);
    }

    giftHoverAmt += ((hoverGift ? 1 : 0) - giftHoverAmt) * Math.min(1, dt * 8 + 0.05);

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.clearRect(0, 0, vw, vh);

    ctx.save();
    ctx.translate(viewOffsetX, viewOffsetY);
    ctx.scale(viewScale, viewScale);
    ctx.globalCompositeOperation = "lighter";

    if (elapsed < 1.5) drawWarpIntro(elapsed, dt);
    if (elapsed > nextComet) { spawnComet(); nextComet = elapsed + rnd(2.2, 4.5); }
    if (elapsed > nextFw) { spawnFw(); nextFw = elapsed + rnd(1.5, 2.8); }
    drawComets(dt);
    drawFws(dt);
    drawBokeh(elapsed);
    drawBaseRings(elapsed);
    drawTrunk(elapsed);
    drawLeaves(elapsed, angle);
    drawRibbon(elapsed, angle);
    drawGifts(elapsed);
    ctx.globalCompositeOperation = "lighter";
    drawButterflies(elapsed);
    drawStar(elapsed);
    drawFlies(elapsed);
    spawnRising(elapsed, dt);
    drawSparks(dt);
    ctx.globalCompositeOperation = "source-over";
    drawReflection();
    ctx.restore();

    positionHotspotsAndOrnaments();
    raf = requestAnimationFrame(frame);
  }

  function replay() {
    elapsed = 0;
    last = 0;
    starBurstDone = false;
    sparks.length = 0;
    comets.length = 0;
    fws.length = 0;
    nextComet = 2.6;
    nextFw = 4.2;
    riseAcc = 0;
    angle = 0.6;
    velY = 0.25;
    burst(tree.x, tree.top - tree.h * 0.02, 70);
    triggerTransitionBurst("tree");
  }

  giftBtn.addEventListener("pointerenter", () => { hoverGift = true; });
  giftBtn.addEventListener("pointerleave", () => { hoverGift = false; });
  giftBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    GiftFlow.open();
  });

  // Ấn NGÔI SAO trên đỉnh cây để lặp lại hiệu ứng xuất hiện / bung ra
  starBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    replay();
  });

  cv.addEventListener("pointerdown", (e) => {
    dragging = true;
    movedWhileDrag = false;
    lx = e.clientX;
    ly = e.clientY;
    cv.setPointerCapture(e.pointerId);
  });

  cv.addEventListener("pointermove", (e) => {
    if (dragging) {
      const dx = e.clientX - lx;
      const dy = e.clientY - ly;
      if (Math.abs(dx) + Math.abs(dy) > 3) movedWhileDrag = true;
      lx = e.clientX;
      ly = e.clientY;
      angle += dx * 0.009;
      velY = dx * 0.45;
      tree.tilt = clamp(tree.tilt + dy * 0.001, 0.08, 0.28);
    } else {
      const cx = vw / 2;
      if (Math.abs(e.clientX - cx) < Math.min(vw * 0.26, 220)) {
        if (hoverLastX !== null) {
          const dx = e.clientX - hoverLastX;
          if (Math.abs(dx) > 1) velY = clamp(velY + dx * 0.035, -3.5, 3.5);
        }
      }
      hoverLastX = e.clientX;
    }
  });

  const endDrag = () => {
    if (dragging && !movedWhileDrag) {
      wrap.classList.remove("shaking");
      void wrap.offsetWidth;
      wrap.classList.add("shaking");
      burst(tree.x, tree.top + tree.h * 0.55, 38);
      setTimeout(() => wrap.classList.remove("shaking"), 680);
    }
    dragging = false;
  };
  cv.addEventListener("pointerup", endDrag);
  cv.addEventListener("pointercancel", endDrag);
  cv.addEventListener("pointerleave", () => { hoverLastX = null; });
  ornamentLayer.addEventListener("pointerenter", () => { hoveredTree = true; });
  ornamentLayer.addEventListener("pointerleave", () => { hoveredTree = false; });

  cv.addEventListener(
    "wheel",
    (e) => {
      e.preventDefault();
      zoom = clamp(zoom * (e.deltaY < 0 ? 1.07 : 0.93), 0.65, 1.65);
      resize();
    },
    { passive: false }
  );

  window.addEventListener("resize", () => {
    if (running) resize();
  });

  buildTree();
  buildOrnaments();
  resize();

  return {
    start() {
      if (running) return;
      running = true;
      resize();
      if (!hasPlayedOnce) {
        hasPlayedOnce = true;
        elapsed = 0;
        last = 0;
        starBurstDone = false;
        sparks.length = 0;
        riseAcc = 0;
      }
      raf = requestAnimationFrame(frame);
    },
    pause() {
      running = false;
      cancelAnimationFrame(raf);
    },
    replay,
  };
})();

document.getElementById("to-letter-btn").addEventListener("click", () => {
  goToScene("letter", true);
});

// ============================================================
// CẢNH 3: THƯ LỜI CHÚC GIÁNG SINH
// ============================================================
const envelopeWrap = document.getElementById("envelope-wrap");
const openEnvelopeBtn = document.getElementById("open-envelope-btn");
const letterPaper = document.getElementById("letter-paper");

openEnvelopeBtn.addEventListener("click", () => {
  envelopeWrap.classList.add("opened");
  letterPaper.classList.add("open");
  letterPaper.setAttribute("aria-hidden", "false");
  triggerTransitionBurst("tree");
});

document.getElementById("to-memories-btn").addEventListener("click", () => {
  goToScene("memories", true);
});

// ============================================================
// CẢNH 4: HỒI NIỆM — THÊM NHIỀU ẢNH + LƯU TRỮ + CHẠY MƯỢT VÀO TRÁI TIM
// ============================================================
const MemoryDB = (() => {
  const DB_NAME = "xmas_co_hanh_photos_v2";
  const STORE = "photos";
  let dbPromise = null;

  function openDB() {
    if (!("indexedDB" in window)) return Promise.resolve(null);
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve) => {
      try {
        const req = indexedDB.open(DB_NAME, 1);
        req.onupgradeneeded = () => {
          const db = req.result;
          if (!db.objectStoreNames.contains(STORE)) {
            db.createObjectStore(STORE, { keyPath: "id" });
          }
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
    return dbPromise;
  }

  async function saveAll(list) {
    const db = await openDB();
    if (!db) return;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readwrite");
        const store = tx.objectStore(STORE);
        store.clear();
        list.forEach((item, idx) => {
          store.put({
            id: item.id || `p_${idx}_${Date.now()}`,
            src: item.src,
            caption: item.caption || "",
            isCustom: Boolean(item.isCustom),
            order: idx,
          });
        });
        tx.oncomplete = () => resolve();
        tx.onerror = () => resolve();
      } catch {
        resolve();
      }
    });
  }

  async function loadAll() {
    const db = await openDB();
    if (!db) return null;
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(STORE, "readonly");
        const req = tx.objectStore(STORE).getAll();
        req.onsuccess = () => {
          const rows = Array.isArray(req.result) ? req.result : [];
          rows.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
          resolve(rows.length > 0 ? rows : null);
        };
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  return { saveAll, loadAll };
})();

const MemoriesScene = (() => {
  const TRIGGER_STORAGE_KEY = "xmas_heart_trigger_count";
  const field = document.getElementById("memories-field");
  const dropOverlay = document.getElementById("drop-overlay");
  const statusPill = document.getElementById("memory-status-pill");
  const subtitleEl = document.getElementById("memory-subtitle");
  const countBadge = document.getElementById("photo-count-badge");
  const photoModal = document.getElementById("photo-modal");
  const modalImg = document.getElementById("modal-img");
  const modalCaption = document.getElementById("modal-caption");
  const closeModalBtn = document.getElementById("close-modal-btn");

  const addPhotosBtn = document.getElementById("add-photos-btn");
  const managePhotosBtn = document.getElementById("manage-photos-btn");
  const toggleHeartBtn = document.getElementById("toggle-heart-btn");
  const resetPhotosBtn = document.getElementById("reset-photos-btn");
  const photoFileInput = document.getElementById("photo-file-input");

  const managerModal = document.getElementById("photo-manager-modal");
  const closeManagerBtn = document.getElementById("close-manager-btn");
  const managerGrid = document.getElementById("photo-manager-grid");
  const mgrAddBtn = document.getElementById("mgr-add-btn");
  const mgrClearSamplesBtn = document.getElementById("mgr-clear-samples-btn");
  const mgrResetBtn = document.getElementById("mgr-reset-btn");
  const triggerRange = document.getElementById("heart-trigger-range");
  const triggerValEl = document.getElementById("heart-trigger-value");

  // Mặc định 12 tấm (trong khoảng 10-15 tấm theo yêu cầu), người dùng có thể kéo thanh trượt chỉnh lại
  let heartTriggerCount = Number(localStorage.getItem(TRIGGER_STORAGE_KEY)) || 14;
  heartTriggerCount = Math.min(15, Math.max(10, heartTriggerCount));
  triggerRange.value = String(heartTriggerCount);
  triggerValEl.textContent = String(heartTriggerCount);

  // Đánh dấu id & isCustom cho ảnh mặc định
  memoryPhotos = DEFAULT_MEMORY_PHOTOS.map((p, idx) => ({
    id: `sample_${idx}`,
    src: p.src,
    caption: p.caption,
    isCustom: false,
  }));

  let running = false;
  let rafId = null;
  let mode = "falling"; // "falling" | "heart"
  let drops = [];
  let heartAura = null;
  let passedCount = 0;
  let nextPhotoIdx = 0;
  let lastTime = performance.now();
  let sparkleCooldown = 0;

  function orderedPhotosForDisplay() {
    // Ưu tiên ảnh thật của bạn chạy trước, sau đó mới tới ảnh mẫu (nếu chưa xóa)
    const custom = memoryPhotos.filter((p) => p.isCustom);
    const sample = memoryPhotos.filter((p) => !p.isCustom);
    return custom.length > 0 ? custom.concat(sample) : sample;
  }

  function updateStatus() {
    countBadge.textContent = String(memoryPhotos.length);
    subtitleEl.textContent = `Chạm ảnh để phóng to • Kéo thả nhiều ảnh vào đây • Sau ${heartTriggerCount} tấm sẽ chạy vào hình trái tim 💖`;
    if (mode === "heart") {
      statusPill.textContent = `💖 Trái tim (${memoryPhotos.length} ảnh)`;
      toggleHeartBtn.textContent = "❄️ Thả rơi lại";
    } else {
      statusPill.textContent = `✨ ${Math.min(passedCount, heartTriggerCount)}/${heartTriggerCount} ảnh • Tổng ${memoryPhotos.length}`;
      toggleHeartBtn.textContent = "💖 Ghép tim ngay";
    }
  }

  function spawnSparkle(x, y) {
    const sp = document.createElement("span");
    sp.className = "memory-sparkle";
    const size = 5 + Math.random() * 6;
    sp.style.width = `${size}px`;
    sp.style.height = `${size}px`;
    sp.style.left = `${x}px`;
    sp.style.top = `${y}px`;
    field.appendChild(sp);
    setTimeout(() => sp.remove(), 900);
  }

  function openPhoto(photo) {
    modalImg.src = photo.src;
    modalCaption.textContent = photo.caption;
    photoModal.hidden = false;
  }

  closeModalBtn.addEventListener("click", () => {
    photoModal.hidden = true;
  });
  photoModal.addEventListener("click", (e) => {
    if (e.target === photoModal) photoModal.hidden = true;
  });

  function ensureAura() {
    if (!heartAura || !heartAura.isConnected) {
      heartAura = document.createElement("div");
      heartAura.className = "heart-glow-aura";
      field.appendChild(heartAura);
    }
  }

  function clearCardsOnly() {
    field.querySelectorAll(".memory-card").forEach((el) => el.remove());
  }

  function heartPoint(t) {
    const x = 16 * Math.pow(Math.sin(t), 3);
    const y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
    return { x: x / 17, y: -y / 17 };
  }

  function evenlySpacedHeartPoints(count) {
    const samples = [];
    let total = 0;
    let prev = null;
    const steps = 1800;
    for (let i = 0; i <= steps; i++) {
      const p = heartPoint((Math.PI * 2 * i) / steps);
      if (prev) total += Math.hypot(p.x - prev.x, p.y - prev.y);
      samples.push({ ...p, len: total });
      prev = p;
    }
    return Array.from({ length: count }, (_, i) => {
      const target = (total * i) / count;
      let lo = 0;
      let hi = samples.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (samples[mid].len < target) lo = mid + 1;
        else hi = mid;
      }
      return samples[lo];
    });
  }

  function makeCardEl(photo, cardW) {
    const card = document.createElement("div");
    card.className = "memory-card";
    card.style.setProperty("--card-w", `${cardW}px`);
    card.style.setProperty("--img-h", `${Math.round(cardW * 0.9)}px`);
    const img = document.createElement("img");
    img.src = photo.src;
    img.alt = photo.caption;
    const cap = document.createElement("span");
    cap.textContent = photo.caption;
    card.appendChild(img);
    card.appendChild(cap);
    card.addEventListener("click", () => {
      const current = card._photo || photo;
      openPhoto(current);
    });
    card._photo = photo;
    return card;
  }

  function assignPhotoToDrop(drop, photo) {
    drop.photo = photo;
    drop.el._photo = photo;
    const img = drop.el.querySelector("img");
    const cap = drop.el.querySelector("span");
    img.src = photo.src;
    img.alt = photo.caption;
    cap.textContent = photo.caption;
  }

  function buildDrops() {
    mode = "falling";
    passedCount = 0;
    nextPhotoIdx = 0;
    clearCardsOnly();
    drops = [];
    ensureAura();
    heartAura.classList.remove("show");

    const list = orderedPhotosForDisplay();
    if (list.length === 0) {
      updateStatus();
      return;
    }

    const width = field.clientWidth || window.innerWidth;
    const height = field.clientHeight || window.innerHeight;
    const activeSlots = Math.min(14, Math.max(8, list.length));

    for (let i = 0; i < activeSlots; i++) {
      const photo = list[nextPhotoIdx % list.length];
      nextPhotoIdx += 1;
      const depth = 0.74 + Math.random() * 0.34;
      const cardW = Math.round((window.innerWidth < 640 ? 112 : 148) * depth);
      const card = makeCardEl(photo, cardW);
      if (depth < 0.84) card.style.filter = "brightness(0.92)";

      const drop = {
        el: card,
        photo,
        x: Math.random() * Math.max(40, width - cardW - 24) + 12,
        y: -190 - Math.random() * height,
        speed: (72 + Math.random() * 48) * depth,
        swayAmp: 14 + Math.random() * 20,
        swaySpeed: 0.75 + Math.random() * 0.85,
        phase: Math.random() * Math.PI * 2,
        rotBase: (Math.random() - 0.5) * 14,
        paused: false,
        cardW,
        renderX: 0,
        renderY: 0,
      };
      card.addEventListener("pointerenter", () => { drop.paused = true; });
      card.addEventListener("pointerleave", () => { drop.paused = false; });

      field.appendChild(card);
      drops.push(drop);
    }
    updateStatus();
  }

  // Tạo bố cục trái tim đa lớp để chứa được nhiều ảnh (12, 15, 20, 30+ tấm đều lên đẹp)
  function computeHeartTargets(totalCount, width, height) {
    const cx = width * 0.5;
    const cy = height * 0.46;
    const outerMax = Math.min(18, Math.max(12, totalCount));
    const outerScaleX = Math.min(width * 0.34, height * 0.44);
    const outerScaleY = Math.min(height * 0.38, width * 0.3);
    const isMobile = window.innerWidth < 640;

    const outerCardW = totalCount > 20 ? (isMobile ? 48 : 66) : (isMobile ? 58 : 80);
    const innerCardW = isMobile ? 44 : 60;
    const heroW = isMobile ? 86 : 118;

    const targets = [];
    const outerPts = evenlySpacedHeartPoints(outerMax);
    outerPts.forEach((p, idx) => {
      targets.push({
        x: cx + p.x * outerScaleX,
        y: cy + p.y * outerScaleY,
        w: outerCardW,
        tilt: (Math.random() - 0.5) * 10,
        delay: idx * 45,
        isHero: false,
      });
    });

    const extra = Math.max(0, totalCount - outerMax);
    if (extra > 0) {
      const innerCount = Math.min(extra, 14);
      const innerPts = evenlySpacedHeartPoints(innerCount);
      innerPts.forEach((p, idx) => {
        targets.push({
          x: cx + p.x * outerScaleX * 0.61,
          y: cy + p.y * outerScaleY * 0.61,
          w: innerCardW,
          tilt: (Math.random() - 0.5) * 12,
          delay: 140 + idx * 42,
          isHero: false,
        });
      });
    }

    return { targets, cx, cy, heroW };
  }

  // Chuyển MƯỢT trực tiếp các tấm ảnh đang rơi trên màn hình chạy vào hình trái tim!
  function formHeart() {
    if (mode === "heart") return;
    const list = orderedPhotosForDisplay();
    if (list.length === 0) return;

    mode = "heart";
    updateStatus();
    triggerTransitionBurst("memories");
    ensureAura();
    requestAnimationFrame(() => heartAura.classList.add("show"));

    const width = field.clientWidth || window.innerWidth;
    const height = field.clientHeight || window.innerHeight;
    const customListForHero = memoryPhotos.filter((p) => p.isCustom);
    const heroCandidate = customListForHero.length > 0 ? customListForHero[customListForHero.length - 1] : list[list.length - 1];
    const ringList = list.length >= 13 ? list.filter((p) => p.id !== heroCandidate.id) : list;
    const totalRingCount = Math.min(32, Math.max(12, ringList.length));
    const { targets, cx, cy, heroW } = computeHeartTargets(totalRingCount, width, height);

    // Tái sử dụng trực tiếp các thẻ DOM đang rơi để người xem thấy rõ ảnh bay từ vị trí cũ vô tim
    const reusable = drops.slice(0, targets.length).map((d) => ({
      el: d.el,
      photo: d.photo,
      startX: (d.renderX || d.x) + d.cardW * 0.5,
      startY: (d.renderY || d.y) + d.cardW * 0.45,
    }));
    // Nếu còn thừa drop đang rơi thì cho mờ dần rồi gỡ đi
    drops.slice(targets.length).forEach((d) => {
      d.el.style.transition = "opacity 0.45s ease, transform 0.65s ease";
      d.el.style.opacity = "0";
      setTimeout(() => d.el.remove(), 680);
    });
    drops = [];

    // Đảm bảo tất cả ảnh khác nhau trong danh sách đều góp mặt trong trái tim
    const usedIds = new Set(reusable.map((r) => r.photo.id));
    const missingPhotos = ringList.filter((p) => !usedIds.has(p.id));
    const pool = [...reusable];

    let fillCursor = 0;
    while (pool.length < targets.length) {
      const photo = missingPhotos.length > 0
        ? missingPhotos.shift()
        : ringList[fillCursor++ % ringList.length];
      const spawnAng = Math.random() * Math.PI * 2;
      const sx = cx + Math.cos(spawnAng) * (width * 0.62);
      const sy = cy + Math.sin(spawnAng) * (height * 0.62);
      const card = makeCardEl(photo, targets[pool.length].w);
      card.style.transform = `translate3d(${sx}px, ${sy}px, 0) translate(-50%, -50%) scale(0.35) rotate(${(Math.random() - 0.5) * 28}deg)`;
      card.style.opacity = "0";
      field.appendChild(card);
      pool.push({ el: card, photo, startX: sx, startY: sy });
    }

    // Kích hoạt transition chạy thẳng vào tọa độ trái tim
    pool.forEach((item, i) => {
      const target = targets[i];
      const el = item.el;
      el.style.filter = "none";
      el.style.padding = "6px 6px 10px";
      el.style.width = `${target.w}px`;
      el.style.setProperty("--img-h", `${Math.round(target.w * 0.9)}px`);
      // Ép reflow để trình duyệt nhận đúng vị trí xuất phát trước khi gắn class transition
      void el.offsetWidth;
      el.classList.add("in-heart");

      setTimeout(() => {
        if (mode !== "heart") return;
        el.style.opacity = "1";
        el.style.transform = `translate3d(${target.x}px, ${target.y}px, 0) translate(-50%, -50%) scale(1) rotate(${target.tilt}deg)`;
      }, 30 + target.delay);
    });

    // Ảnh trung tâm nổi bật ở giữa trái tim (ưu tiên ảnh thật đầu tiên/mới nhất)
    const heroPhoto = heroCandidate;
    const heroY = cy + Math.min(height * 0.04, 24);
    const heroCard = makeCardEl(heroPhoto, heroW);
    heroCard.style.padding = "8px 8px 12px";
    heroCard.style.transform = `translate3d(${cx}px, ${heroY}px, 0) translate(-50%, -50%) scale(0.18)`;
    heroCard.style.opacity = "0";
    heroCard.classList.add("in-heart", "center-hero");
    field.appendChild(heroCard);

    setTimeout(() => {
      if (mode !== "heart") return;
      heroCard.style.opacity = "1";
      heroCard.style.transform = `translate3d(${cx}px, ${heroY}px, 0) translate(-50%, -50%) scale(1.04)`;
    }, 340 + targets.length * 28);
  }

  function step(now) {
    if (!running) return;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    sparkleCooldown += dt;

    if (mode === "falling") {
      const width = field.clientWidth || window.innerWidth;
      const height = field.clientHeight || window.innerHeight;
      const list = orderedPhotosForDisplay();

      for (const d of drops) {
        if (!d.paused) {
          d.phase += d.swaySpeed * dt;
          d.y += d.speed * dt;
        }
        const swayX = Math.sin(d.phase) * d.swayAmp;
        const tiltZ = d.rotBase + Math.cos(d.phase) * 7;
        const tiltY = Math.sin(d.phase * 1.2) * 14;
        d.renderX = d.x + swayX;
        d.renderY = d.y;

        if (d.y > height + 40) {
          passedCount += 1;
          updateStatus();
          if (passedCount >= heartTriggerCount) {
            formHeart();
            break;
          }
          if (list.length > 0) {
            const nextPhoto = list[nextPhotoIdx % list.length];
            nextPhotoIdx += 1;
            assignPhotoToDrop(d, nextPhoto);
          }
          d.y = -210 - Math.random() * 120;
          d.x = Math.random() * Math.max(40, width - d.cardW - 24) + 12;
          d.renderX = d.x;
          d.renderY = d.y;
        }

        d.el.style.transform = `translate3d(${d.renderX}px, ${d.renderY}px, 0) rotateZ(${tiltZ}deg) rotateY(${tiltY}deg)`;

        if (sparkleCooldown > 0.14 && Math.random() < 0.18 && d.y > 0 && d.y < height) {
          spawnSparkle(d.renderX + d.cardW * Math.random(), d.y + 10);
          sparkleCooldown = 0;
        }
      }
    } else if (sparkleCooldown > 0.24) {
      const width = field.clientWidth || window.innerWidth;
      const height = field.clientHeight || window.innerHeight;
      spawnSparkle(width * 0.5 + (Math.random() - 0.5) * 340, height * 0.46 + (Math.random() - 0.5) * 280);
      sparkleCooldown = 0;
    }

    rafId = requestAnimationFrame(step);
  }

  // Nén nhẹ ảnh khi lưu vào IndexedDB để chứa được rất nhiều ảnh mà vẫn mượt
  function readAndCompressImage(file) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 920;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const c = document.createElement("canvas");
          c.width = width;
          c.height = height;
          const g = c.getContext("2d");
          g.drawImage(img, 0, 0, width, height);
          resolve(c.toDataURL("image/jpeg", 0.84));
        };
        img.onerror = () => resolve(String(reader.result));
        img.src = String(reader.result);
      };
      reader.onerror = () => resolve(null);
      reader.readAsDataURL(file);
    });
  }

  async function addFiles(fileList) {
    const files = Array.from(fileList || []).filter((f) => f.type.startsWith("image/"));
    if (files.length === 0) return;

    const added = [];
    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const dataUrl = await readAndCompressImage(file);
      if (!dataUrl) continue;
      added.push({
        id: `custom_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 7)}`,
        src: dataUrl,
        caption: file.name.replace(/\.[^.]+$/, "") || `Kỷ niệm #${memoryPhotos.length + i + 1}`,
        isCustom: true,
      });
    }
    if (added.length === 0) return;

    memoryPhotos = memoryPhotos.concat(added);
    await MemoryDB.saveAll(memoryPhotos);
    renderManagerGrid();
    buildDrops();
  }

  function renderManagerGrid() {
    managerGrid.innerHTML = "";
    countBadge.textContent = String(memoryPhotos.length);

    if (memoryPhotos.length === 0) {
      const empty = document.createElement("div");
      empty.className = "mgr-empty";
      empty.textContent = 'Chưa có ảnh nào. Bấm "➕ Thêm nhiều ảnh" hoặc kéo thả ảnh vào màn hình nhé!';
      managerGrid.appendChild(empty);
      return;
    }

    memoryPhotos.forEach((photo, idx) => {
      const item = document.createElement("div");
      item.className = "mgr-item";

      const badge = document.createElement("span");
      badge.className = `mgr-badge ${photo.isCustom ? "custom" : ""}`;
      badge.textContent = photo.isCustom ? `Ảnh #${idx + 1}` : "Mẫu";

      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "mgr-del-btn";
      delBtn.title = "Xóa ảnh này";
      delBtn.textContent = "✕";
      delBtn.addEventListener("click", async () => {
        memoryPhotos = memoryPhotos.filter((p) => p.id !== photo.id);
        await MemoryDB.saveAll(memoryPhotos);
        renderManagerGrid();
        buildDrops();
      });

      const img = document.createElement("img");
      img.src = photo.src;
      img.alt = photo.caption;

      const input = document.createElement("input");
      input.type = "text";
      input.className = "mgr-caption-input";
      input.value = photo.caption;
      input.placeholder = "Chú thích ảnh...";
      input.addEventListener("change", async () => {
        photo.caption = input.value.trim() || "Kỷ niệm đẹp";
        await MemoryDB.saveAll(memoryPhotos);
      });

      item.appendChild(badge);
      item.appendChild(delBtn);
      item.appendChild(img);
      item.appendChild(input);
      managerGrid.appendChild(item);
    });
  }

  // Kéo & thả nhiều ảnh trực tiếp vào khung Hồi Niệm
  field.addEventListener("dragover", (e) => {
    e.preventDefault();
    field.classList.add("drag-over");
  });
  field.addEventListener("dragleave", (e) => {
    if (e.target === field || e.target === dropOverlay) {
      field.classList.remove("drag-over");
    }
  });
  field.addEventListener("drop", (e) => {
    e.preventDefault();
    field.classList.remove("drag-over");
    if (e.dataTransfer && e.dataTransfer.files) {
      addFiles(e.dataTransfer.files);
    }
  });

  addPhotosBtn.addEventListener("click", () => photoFileInput.click());
  mgrAddBtn.addEventListener("click", () => photoFileInput.click());
  photoFileInput.addEventListener("change", async (e) => {
    await addFiles(e.target.files);
    photoFileInput.value = "";
  });

  managePhotosBtn.addEventListener("click", () => {
    renderManagerGrid();
    managerModal.hidden = false;
  });
  closeManagerBtn.addEventListener("click", () => {
    managerModal.hidden = true;
  });
  managerModal.addEventListener("click", (e) => {
    if (e.target === managerModal) managerModal.hidden = true;
  });

  mgrClearSamplesBtn.addEventListener("click", async () => {
    memoryPhotos = memoryPhotos.filter((p) => p.isCustom);
    await MemoryDB.saveAll(memoryPhotos);
    renderManagerGrid();
    buildDrops();
  });

  async function resetDefaults() {
    memoryPhotos = DEFAULT_MEMORY_PHOTOS.map((p, idx) => ({
      id: `sample_${idx}`,
      src: p.src,
      caption: p.caption,
      isCustom: false,
    }));
    await MemoryDB.saveAll(memoryPhotos);
    renderManagerGrid();
    buildDrops();
  }

  mgrResetBtn.addEventListener("click", resetDefaults);
  resetPhotosBtn.addEventListener("click", resetDefaults);

  triggerRange.addEventListener("input", () => {
    heartTriggerCount = Math.min(15, Math.max(10, Number(triggerRange.value) || 12));
    triggerValEl.textContent = String(heartTriggerCount);
    localStorage.setItem(TRIGGER_STORAGE_KEY, String(heartTriggerCount));
    updateStatus();
  });

  toggleHeartBtn.addEventListener("click", () => {
    if (mode === "heart") buildDrops();
    else formHeart();
  });

  document.getElementById("back-to-tree-btn").addEventListener("click", () => {
    goToScene("tree", true);
  });

  // Bản cô Hạnh luôn ưu tiên hiển thị đủ 13 ảnh thật trong thư mục photos/ (tránh cache SVG cũ)

  return {
    start() {
      if (drops.length === 0 && mode === "falling") buildDrops();
      if (running) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(step);
    },
    pause() {
      running = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    },
  };
})();


// ============================================================
// LUỒNG HỘP QUÀ: 404 (+ tiếng lỗi) -> Thử lại -> Loading 7s -> Chúc mừng sinh nhật -> 15s chuyển sang Hồi Niệm
// ============================================================
const GiftFlow = (() => {
  const modal = document.getElementById("gift-flow-modal");
  const closeBtn = document.getElementById("close-gift-modal-btn");
  const stepError = document.getElementById("gift-step-error");
  const stepLoading = document.getElementById("gift-step-loading");
  const stepBirthday = document.getElementById("gift-step-birthday");
  const retryBtn = document.getElementById("gift-retry-btn");
  const loadingTitle = document.getElementById("gift-loading-title");
  const progressBar = document.getElementById("gift-progress-bar");
  const loadingPct = document.getElementById("gift-loading-pct");
  const countdownPill = document.getElementById("bday-countdown-pill");
  const goNowBtn = document.getElementById("bday-go-now-btn");

  let loadTimer = null;
  let bdayTimer = null;

  function playErrorSound() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ac = new Ctx();
      if (ac.state === "suspended") ac.resume().catch(() => { });
      [280, 190].forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "sawtooth";
        const t0 = ac.currentTime + idx * 0.14;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.11, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.16);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + 0.17);
      });
    } catch { }
  }

  function playBirthdayChime() {
    try {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) return;
      const ac = new Ctx();
      if (ac.state === "suspended") ac.resume().catch(() => { });
      [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
        const osc = ac.createOscillator();
        const gain = ac.createGain();
        osc.type = "triangle";
        const t0 = ac.currentTime + idx * 0.09;
        osc.frequency.setValueAtTime(freq, t0);
        gain.gain.setValueAtTime(0.12, t0);
        gain.gain.exponentialRampToValueAtTime(0.001, t0 + 0.45);
        osc.connect(gain);
        gain.connect(ac.destination);
        osc.start(t0);
        osc.stop(t0 + 0.48);
      });
    } catch { }
  }

  function clearTimers() {
    if (loadTimer) { clearInterval(loadTimer); loadTimer = null; }
    if (bdayTimer) { clearInterval(bdayTimer); bdayTimer = null; }
  }

  function showOnly(stepEl) {
    stepError.hidden = stepEl !== stepError;
    stepLoading.hidden = stepEl !== stepLoading;
    stepBirthday.hidden = stepEl !== stepBirthday;
  }

  function closeModal() {
    clearTimers();
    modal.hidden = true;
  }

  function open() {
    clearTimers();
    modal.hidden = false;
    showOnly(stepError);
    playErrorSound();
  }

  function goToMemoriesNow() {
    closeModal();
    goToScene("memories", true);
  }

  function startBirthdayStep() {
    showOnly(stepBirthday);
    playBirthdayChime();
    triggerTransitionBurst("memories");
    let remain = 15;
    countdownPill.textContent = ` ${remain}s`;
    bdayTimer = setInterval(() => {
      remain -= 1;
      if (remain <= 0) {
        goToMemoriesNow();
      } else {
        countdownPill.textContent = ` ${remain}s`;
      }
    }, 1000);
  }

  function startLoading() {
    showOnly(stepLoading);
    const totalMs = 7000; // 7 giây (nằm trong khoảng 5-10s)
    const started = performance.now();
    const msgs = [
      "ĐANG TẢI...",
    ];
    progressBar.style.width = "0%";
    loadingPct.textContent = "0%";
    loadingTitle.textContent = msgs[0];

    loadTimer = setInterval(() => {
      const elapsed = performance.now() - started;
      const pct = Math.min(100, Math.round((elapsed / totalMs) * 100));
      progressBar.style.width = `${pct}%`;
      loadingPct.textContent = `${pct}%`;
      const mIdx = Math.min(msgs.length - 1, Math.floor((pct / 100) * msgs.length));
      loadingTitle.textContent = msgs[mIdx];
      if (elapsed >= totalMs) {
        clearInterval(loadTimer);
        loadTimer = null;
        startBirthdayStep();
      }
    }, 100);
  }

  retryBtn.addEventListener("click", startLoading);
  goNowBtn.addEventListener("click", goToMemoriesNow);
  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal && !stepLoading.hidden) return;
    if (e.target === modal) closeModal();
  });

  return { open, closeModal };
})();

// ============================================================
// TINH LINH "HAI CỤC RAU CÂU" (CHỈ 2 CỤC PHÁT SÁNG, BAY QUANH & HƯỚNG DẪN TỪNG TRANG)
// ============================================================
const SpiritGuide = (() => {
  const spirit = document.getElementById("jelly-spirit");
  const bodyBtn = document.getElementById("spirit-body");
  const bubble = document.getElementById("spirit-bubble");

  const TIPS = {
    tree: "Kéo để xoay, cuộn để zoom. Rê quả cầu xem tên, bấm đọc lời chúc, rồi mở hộp quà nha!",
    letter: "Bấm dấu sáp để mở thư, xong bấm mũi tên tiếp nhé.",
    memories: "Bấm ảnh để phóng to. Đủ 14 tấm sẽ tự ghép hình trái tim.",
  };

  let roamTimer = null;
  let blinkTimer = null;
  let bubbleTimer = null;
  let activeScene = "password";

  function moveRandom() {
    const padX = 24;
    const padY = 24;
    const maxW = Math.max(120, window.innerWidth - 280);
    const maxH = Math.max(120, window.innerHeight - 170);
    const corners = [
      { x: padX, y: padY + 26 },
      { x: maxW, y: padY + 34 },
      { x: padX + 10, y: maxH - 18 },
      { x: maxW - 14, y: maxH - 22 },
      { x: Math.round(maxW * 0.12), y: Math.round(maxH * 0.45) },
      { x: Math.round(maxW * 0.88), y: Math.round(maxH * 0.42) },
    ];
    const spot = corners[Math.floor(Math.random() * corners.length)];
    spirit.style.left = `${spot.x}px`;
    spirit.style.top = `${spot.y}px`;
  }

  function showTip(sceneName, duration = 9000) {
    const msg = TIPS[sceneName];
    if (!msg) return;
    bubble.textContent = msg;
    bubble.hidden = false;
    clearTimeout(bubbleTimer);
    bubbleTimer = setTimeout(() => {
      bubble.hidden = true;
    }, duration);
  }

  function startLoop() {
    stopLoop();
    moveRandom();
    roamTimer = setInterval(moveRandom, 6500);
    blinkTimer = setInterval(() => {
      bodyBtn.classList.add("blink");
      setTimeout(() => bodyBtn.classList.remove("blink"), 140);
    }, 3400);
  }

  function stopLoop() {
    if (roamTimer) { clearInterval(roamTimer); roamTimer = null; }
    if (blinkTimer) { clearInterval(blinkTimer); blinkTimer = null; }
  }

  function onSceneChange(sceneName) {
    activeScene = sceneName;
    const shouldShow = sceneName === "tree" || sceneName === "letter" || sceneName === "memories";
    spirit.hidden = !shouldShow;
    if (shouldShow) {
      startLoop();
      showTip(sceneName, 10000);
    } else {
      stopLoop();
      bubble.hidden = true;
    }
  }

  bodyBtn.addEventListener("click", () => {
    if (bubble.hidden) showTip(activeScene, 9000);
    else bubble.hidden = true;
  });

  return { onSceneChange };
})();

const FullscreenController = (() => {
  const btn = document.getElementById("fullscreen-btn");
  const icon = document.getElementById("fullscreen-icon");
  const toast = document.getElementById("fs-toast");
  let toastTimer = null;

  function showFsToast(msg, ms = 4200) {
    clearTimeout(toastTimer);
    toast.textContent = msg;
    toast.hidden = false;
    toastTimer = setTimeout(() => { toast.hidden = true; }, ms);
  }

  function isFullscreen() {
    return Boolean(
      document.fullscreenElement ||
      document.webkitFullscreenElement ||
      document.msFullscreenElement
    );
  }

  function updateIcon() {
    const active = isFullscreen();
    btn.classList.toggle("active", active);
    icon.textContent = active ? "✕" : "⛶";
    btn.setAttribute("aria-label", active ? "Thoát toàn màn hình" : "Bật toàn màn hình");
    btn.title = active ? "Thoát toàn màn hình" : "Toàn màn hình";
  }

  async function toggleFullscreen() {
    const docEl = document.documentElement;
    try {
      if (!isFullscreen()) {
        const req =
          docEl.requestFullscreen ||
          docEl.webkitRequestFullscreen ||
          docEl.msRequestFullscreen;
        if (!req) {
          showFsToast("Trên iPhone Safari, bấm Chia sẻ → Thêm vào MH chính để mở toàn màn hình nhé!");
          return;
        }
        await req.call(docEl, { navigationUI: "hide" });
      } else {
        const exit =
          document.exitFullscreen ||
          document.webkitExitFullscreen ||
          document.msExitFullscreen;
        if (exit) await exit.call(document);
      }
    } catch {
      showFsToast("Thiết bị không hỗ trợ tự ẩn thanh trình duyệt — bấm Chia sẻ → Thêm vào MH chính nhé!");
    }
    updateIcon();
  }

  btn.addEventListener("click", toggleFullscreen);
  document.addEventListener("fullscreenchange", updateIcon);
  document.addEventListener("webkitfullscreenchange", updateIcon);
  document.addEventListener("msfullscreenchange", updateIcon);
  updateIcon();

  return { toggleFullscreen, isFullscreen };
})();