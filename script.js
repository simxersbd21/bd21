(() => {
  "use strict";

  const STORAGE_KEY = "simxers_bd21_wishes_v1";
  const REACTED_KEY = "simxers_bd21_reacted_v1";

  // Toast
  const toastEl = document.getElementById("toast");
  const toastTextEl = document.getElementById("toastText");
  let toastTimer = null;

  function showToast(msg, ms = 1800) {
    if (!toastEl || !toastTextEl) return;
    toastTextEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), ms);
  }

  // Copy Link
  const copyLinkBtn = document.getElementById("copyLinkBtn");
  if (copyLinkBtn) {
    copyLinkBtn.addEventListener("click", async () => {
      const url = window.location.href;
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(url);
        } else {
          const ta = document.createElement("textarea");
          ta.value = url;
          ta.style.position = "fixed";
          ta.style.opacity = "0";
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
        }
        copyLinkBtn.classList.add("is-copied");
        showToast("คัดลอกลิงก์แล้ว! 💛");
        setTimeout(() => copyLinkBtn.classList.remove("is-copied"), 1800);
      } catch {
        showToast("คัดลอกลิงก์ไม่สำเร็จ");
      }
    });
  }

  // Countdown (ไม่พังถ้าหน้านี้ไม่มี element นับถอยหลัง)
  const cdDays = document.getElementById("cdDays");
  const cdHours = document.getElementById("cdHours");
  const cdMinutes = document.getElementById("cdMinutes");
  const cdSeconds = document.getElementById("cdSeconds");
  const countdownLabel = document.getElementById("countdownLabel");
  const countdownGrid = document.getElementById("countdownGrid");
  const birthdayBanner = document.getElementById("birthdayBanner");

  function tickCountdown() {
    if (!cdDays && !cdHours && !cdMinutes && !cdSeconds) return;
    const target = Date.parse("2027-01-01T00:00:00+07:00");
    const diff = target - Date.now();

    if (diff <= 0) {
      if (countdownGrid) countdownGrid.hidden = true;
      if (birthdayBanner) birthdayBanner.hidden = false;
      if (countdownLabel) countdownLabel.textContent = "ถึงเวลาฉลองแล้ว! 🎂";
      return;
    }

    if (countdownGrid) countdownGrid.hidden = false;
    if (birthdayBanner) birthdayBanner.hidden = true;

    const totalSec = Math.floor(diff / 1000);
    if (cdDays) cdDays.textContent = String(Math.floor(totalSec / 86400)).padStart(2, "0");
    if (cdHours) cdHours.textContent = String(Math.floor((totalSec % 86400) / 3600)).padStart(2, "0");
    if (cdMinutes) cdMinutes.textContent = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
    if (cdSeconds) cdSeconds.textContent = String(totalSec % 60).padStart(2, "0");
  }

  tickCountdown();
  setInterval(tickCountdown, 1000);

  // Duck Track: เดินช้าๆ + กดทักทาย + กดรางปล่อยฝูงเป็ด
  const duckTrack = document.getElementById("duckTrack");
  const duckWalker = document.getElementById("duckWalker");
  const duckBtn = document.getElementById("duckBtn");
  const duckSpeech = document.getElementById("duckSpeech");
  let speechTimer = null;

  function spawnDucks(count = 7) {
    if (!duckTrack) return;
    for (let i = 0; i < count; i++) {
      const wrap = document.createElement("span");
      wrap.className = "duck-burst-wrap";
      wrap.style.bottom = `${6 + Math.floor(Math.random() * 36)}px`;
      wrap.style.animationDelay = `${(i * 0.18).toFixed(2)}s`;

      const duck = document.createElement("span");
      duck.className = "party-duck-svg";
      wrap.appendChild(duck);
      duckTrack.appendChild(wrap);

      setTimeout(() => wrap.remove(), 4200);
    }
  }

  if (duckTrack) {
    duckTrack.addEventListener("click", (e) => {
      if (e.target.closest("#duckBtn")) return;
      spawnDucks(7);
      showToast("ปล่อยฝูงเป็ดให้น้องซิมวิ่งแล้ว! 💛");
    });
  }

  if (duckBtn && duckSpeech) {
    duckBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      duckSpeech.classList.add("is-open");
      if (duckWalker) duckWalker.classList.add("is-paused");
      clearTimeout(speechTimer);
      speechTimer = setTimeout(() => {
        duckSpeech.classList.remove("is-open");
        if (duckWalker) duckWalker.classList.remove("is-paused");
      }, 2200);
    });
  }

  // Wish Wall (localStorage safe fallback)
  const wishBoard = document.getElementById("wishBoard");
  const wishCount = document.getElementById("wishCount");
  const storageBadge = document.getElementById("storageBadge");

  if (storageBadge) storageBadge.textContent = "โหมดในเครื่อง (localStorage)";

  const defaultWishes = [
    {
      id: "bd21-1",
      sender: "พี่แชท",
      message: "สุขสันต์วันเกิดอายุครบ 21 ปีนะน้องซิม! ขอให้ปีนี้มีแต่เรื่องดีๆ 🎂💛",
      reactions: { heart: 12, duck: 9, cake: 7 }
    }
  ];

  function readJson(key, fallback) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "null");
      return v ?? fallback;
    } catch {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch {}
  }

  let wishes = readJson(STORAGE_KEY, null);
  if (!Array.isArray(wishes) || !wishes.length) {
    wishes = defaultWishes.slice();
    writeJson(STORAGE_KEY, wishes);
  }

  function renderWishes() {
    if (!wishBoard) return;
    if (wishCount) wishCount.textContent = String(wishes.length);
    const reacted = readJson(REACTED_KEY, {});
    wishBoard.innerHTML = "";

    const defs = [
      { k: "heart", e: "💛" },
      { k: "duck", e: "🦆" },
      { k: "cake", e: "🎂" }
    ];

    wishes.forEach((w) => {
      const card = document.createElement("article");
      card.className = "wall-item";

      const msg = document.createElement("p");
      msg.className = "card-message";
      msg.textContent = w.message || "";

      const from = document.createElement("div");
      from.className = "card-from";
      from.textContent = `— จาก ${w.sender || "ไม่ระบุชื่อ"}`;

      const bar = document.createElement("div");
      bar.className = "reaction-bar";

      defs.forEach((d) => {
        const rk = `${w.id}:${d.k}`;
        const active = Boolean(reacted[rk]);
        const count = (w.reactions && w.reactions[d.k]) || 0;

        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "react-btn" + (active ? " is-reacted" : "");
        btn.textContent = `${d.e} ${count}`;
        btn.addEventListener("click", () => {
          const delta = active ? -1 : 1;
          if (active) delete reacted[rk];
          else reacted[rk] = true;
          writeJson(REACTED_KEY, reacted);
          w.reactions = w.reactions || { heart: 0, duck: 0, cake: 0 };
          w.reactions[d.k] = Math.max(0, (w.reactions[d.k] || 0) + delta);
          writeJson(STORAGE_KEY, wishes);
          renderWishes();
        });
        bar.appendChild(btn);
      });

      card.append(msg, from, bar);
      wishBoard.appendChild(card);
    });
  }

  renderWishes();
})();
