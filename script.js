/* =====================================================================
   Simxers — Birthday 21 (bd21) Interactive Card Maker & Wish Wall
   ===================================================================== */

const FIRESTORE_COLLECTION = "simxers_bd21_wishes";
const STORAGE_KEY = "simxers_bd21_wishes_v1";
const REACTED_KEY = "simxers_bd21_reacted_v1";

/* =====================================================================
   Helper: Toast Notification
   ===================================================================== */
const toastEl = document.getElementById("toast");
const toastTextEl = document.getElementById("toastText");
let toastTimer = null;

function showToast(message, durationMs = 2000) {
  if (!toastEl || !toastTextEl) {
    console.log(message);
    return;
  }
  toastTextEl.textContent = message;
  toastEl.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => {
    toastEl.classList.remove("is-visible");
  }, durationMs);
}

/* =====================================================================
   Top-Right Copy Link Button
   ===================================================================== */
const copyLinkBtn = document.getElementById("copyLinkBtn");
let copyBtnTimer = null;

function fallbackCopy(text) {
  const ta = document.createElement("textarea");
  ta.value = text;
  ta.setAttribute("readonly", "");
  ta.style.position = "fixed";
  ta.style.top = "-9999px";
  document.body.appendChild(ta);
  ta.select();
  ta.setSelectionRange(0, text.length);
  let ok = false;
  try { ok = document.execCommand("copy"); } catch { ok = false; }
  document.body.removeChild(ta);
  return ok;
}

if (copyLinkBtn) {
  copyLinkBtn.addEventListener("click", async () => {
    const url = window.location.href;
    let copied = false;
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch { copied = false; }
    }
    if (!copied) copied = fallbackCopy(url);
    if (copied) {
      showToast("คัดลอกลิงก์แล้ว! 🐣", 2000);
      copyLinkBtn.classList.add("is-copied");
      window.clearTimeout(copyBtnTimer);
      copyBtnTimer = window.setTimeout(() => copyLinkBtn.classList.remove("is-copied"), 2000);
    }
  });
}

/* =====================================================================
   Confetti Engine (Canvas)
   ===================================================================== */
const confettiCanvas = document.getElementById("confettiCanvas");
const confettiCtx = confettiCanvas ? confettiCanvas.getContext("2d") : null;
let confettiParticles = [];
let confettiRaf = null;

function resizeConfetti() {
  if (!confettiCanvas) return;
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeConfetti);
resizeConfetti();

function launchConfetti(originX = window.innerWidth / 2, originY = window.innerHeight * 0.35, count = 90) {
  if (!confettiCtx) return;
  const colors = ["#FACC15", "#FDE047", "#38BDF8", "#60A5FA", "#FB7185", "#A78BFA", "#34D399"];
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const speed = 3 + Math.random() * 8;
    confettiParticles.push({
      x: originX,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - (3 + Math.random() * 4),
      size: 6 + Math.random() * 6,
      color: colors[Math.floor(Math.random() * colors.length)],
      rotation: Math.random() * 360,
      vr: (Math.random() - 0.5) * 14,
      gravity: 0.16 + Math.random() * 0.08,
      alpha: 1,
      shape: Math.random() > 0.35 ? "rect" : "circle"
    });
  }
  if (!confettiRaf) animateConfetti();
}

function animateConfetti() {
  if (!confettiCtx) return;
  confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

  confettiParticles = confettiParticles.filter((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += p.gravity;
    p.vx *= 0.99;
    p.rotation += p.vr;
    p.alpha -= 0.0085;
    if (p.alpha <= 0 || p.y > confettiCanvas.height + 30) return false;

    confettiCtx.save();
    confettiCtx.globalAlpha = p.alpha;
    confettiCtx.translate(p.x, p.y);
    confettiCtx.rotate((p.rotation * Math.PI) / 180);
    confettiCtx.fillStyle = p.color;
    if (p.shape === "rect") {
      confettiCtx.fillRect(-p.size / 2, -p.size * 0.35, p.size, p.size * 0.7);
    } else {
      confettiCtx.beginPath();
      confettiCtx.arc(0, 0, p.size * 0.4, 0, Math.PI * 2);
      confettiCtx.fill();
    }
    confettiCtx.restore();
    return true;
  });

  if (confettiParticles.length > 0) {
    confettiRaf = window.requestAnimationFrame(animateConfetti);
  } else {
    confettiRaf = null;
  }
}

/* =====================================================================
   Duck Track: ฝูงน้องเป็ด 🐣 วิ่งเล่น + กดทักทาย + กดรางปล่อยฝูง 🐣
   ===================================================================== */
const duckTrack = document.getElementById("duckTrack");
const duckWalker = document.getElementById("duckWalker");
const duckBtn = document.getElementById("duckBtn");
const duckSpeech = document.getElementById("duckSpeech");

const duckMessages = [
  "ก๊าบ! HBD น้องซิม 🎂🐣",
  "อายุครบ 21 ปีแล้ว ปังๆ น้า!",
  "แก๊ง 🐣 มารายงานตัวแล้ว!",
  "ขอให้มีแต่รอยยิ้มตลอดปี ✨",
  "กดที่รางเพื่อปล่อย 🐣 เพิ่มได้เลย!"
];
let duckSpeechTimer = null;

function spawnDucks(count = 10) {
  if (!duckTrack) return;
  for (let i = 0; i < count; i++) {
    const wrap = document.createElement("span");
    wrap.className = "duck-burst-wrap";
    wrap.style.bottom = `${4 + Math.floor(Math.random() * 34)}px`;
    wrap.style.animationDelay = `${(i * 0.12).toFixed(2)}s`;

    const duck = document.createElement("span");
    duck.className = "party-duck-svg";
    wrap.appendChild(duck);

    duckTrack.appendChild(wrap);
    window.setTimeout(() => wrap.remove(), 2900);
  }
}

if (duckTrack) {
  duckTrack.addEventListener("click", (e) => {
    if (e.target.closest("#duckBtn")) return;
    spawnDucks(10);
    const rect = duckTrack.getBoundingClientRect();
    launchConfetti(rect.left + rect.width / 2, rect.top, 35);
    showToast("ปล่อยฝูงน้องเป็ดวิ่งฉลองให้น้องซิม! 🐣💨", 1500);
  });
}

if (duckBtn && duckSpeech) {
  duckBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    const msg = duckMessages[Math.floor(Math.random() * duckMessages.length)];
    duckSpeech.textContent = msg;
    duckSpeech.classList.add("is-open");

    duckBtn.classList.remove("is-bouncing");
    void duckBtn.offsetWidth;
    duckBtn.classList.add("is-bouncing");

    if (duckWalker) duckWalker.classList.add("is-paused");
    window.clearTimeout(duckSpeechTimer);
    duckSpeechTimer = window.setTimeout(() => {
      duckSpeech.classList.remove("is-open");
      if (duckWalker) duckWalker.classList.remove("is-paused");
    }, 2500);
  });
}

/* =====================================================================
   Candle / Cake Relight Button (ถ้ามีในหน้า)
   ===================================================================== */
const relightBtn = document.getElementById("relightBtn");
if (relightBtn) {
  relightBtn.addEventListener("click", () => {
    launchConfetti(window.innerWidth / 2, window.innerHeight * 0.35, 95);
    spawnDucks(8);
    showToast("จุดเทียนวันเกิดให้น้องซิมแล้ว! 🕯️🐣", 2000);
  });
}

/* =====================================================================
   Wish Wall (Local Fallback / Ready for Firestore)
   ===================================================================== */
const wishBoard = document.getElementById("wishBoard");
const wishCount = document.getElementById("wishCount");
const storageBadge = document.getElementById("storageBadge");

const firestoreDb =
  window.firebase && typeof window.firebase.firestore === "function" && window.firebase.apps && window.firebase.apps.length
    ? window.firebase.firestore()
    : null;

if (storageBadge) {
  storageBadge.textContent = firestoreDb
    ? "🟢 ออนไลน์ Realtime"
    : "โหมดในเครื่อง (localStorage)";
}

const SAMPLE_WISHES = [
  {
    id: "bd21-1",
    sender: "พี่แชท",
    message: "สุขสันต์วันเกิดอายุครบ 21 ปีนะน้องซิม! ขอให้ปีนี้มีแต่เรื่องดีๆ 🐣🎂",
    reactions: { heart: 12, duck: 9, cake: 7 },
    createdAt: Date.now() - 1000 * 60 * 40
  }
];

function getReactedMap() {
  try { return JSON.parse(localStorage.getItem(REACTED_KEY) || "{}"); }
  catch { return {}; }
}

function saveReactedMap(map) {
  try { localStorage.setItem(REACTED_KEY, JSON.stringify(map)); } catch {}
}

function loadWishes() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(SAMPLE_WISHES));
      return SAMPLE_WISHES.slice();
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : SAMPLE_WISHES.slice();
  } catch {
    return SAMPLE_WISHES.slice();
  }
}

function saveWishes(list) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(list)); } catch {}
}

let wishes = loadWishes();

function renderWishWall() {
  if (!wishBoard) return;
  if (wishCount) wishCount.textContent = String(wishes.length);
  const reactedMap = getReactedMap();
  wishBoard.innerHTML = "";

  const defs = [
    { key: "heart", emoji: "💛" },
    { key: "duck", emoji: "🐣" },
    { key: "cake", emoji: "🎂" }
  ];

  wishes.forEach((wish) => {
    const card = document.createElement("article");
    card.className = "wall-item";

    const msg = document.createElement("p");
    msg.className = "card-message";
    msg.textContent = wish.message || "";

    const from = document.createElement("div");
    from.className = "card-from";
    from.textContent = `— จาก ${wish.sender || "ไม่ระบุชื่อ"}`;

    const bar = document.createElement("div");
    bar.className = "reaction-bar";

    defs.forEach((def) => {
      const rKey = `${wish.id}:${def.key}`;
      const isReacted = Boolean(reactedMap[rKey]);
      const count = (wish.reactions && wish.reactions[def.key]) || 0;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "react-btn" + (isReacted ? " is-reacted" : "");
      btn.textContent = `${def.emoji} ${count}`;
      btn.addEventListener("click", () => {
        const delta = isReacted ? -1 : 1;
        if (isReacted) delete reactedMap[rKey];
        else reactedMap[rKey] = true;
        saveReactedMap(reactedMap);
        wish.reactions = wish.reactions || { heart: 0, duck: 0, cake: 0 };
        wish.reactions[def.key] = Math.max(0, (wish.reactions[def.key] || 0) + delta);
        saveWishes(wishes);
        renderWishWall();
      });
      bar.appendChild(btn);
    });

    card.append(msg, from, bar);
    wishBoard.appendChild(card);
  });
}

function initWishListener() {
  if (firestoreDb) {
    firestoreDb
      .collection(FIRESTORE_COLLECTION)
      .orderBy("createdAt", "desc")
      .onSnapshot(
        (snap) => {
          wishes = snap.empty ? SAMPLE_WISHES.slice() : snap.docs.map((d) => ({ ...d.data(), id: d.id }));
          renderWishWall();
        },
        () => renderWishWall()
      );
    return;
  }
  renderWishWall();
}

initWishListener();
