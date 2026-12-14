/* =========================================================
   BAYANG NUSANTARA — interaksi utama
   ========================================================= */
(function () {
  "use strict";

  /* ---------- toast ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  window.BNToast = function (msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 3400);
  };
  function toast(msg) { window.BNToast(msg); }

  /* ---------- mode animasi ---------- */
  const motionToggle = document.getElementById("motionToggle");
  function applyMotion(reduce) {
    document.body.classList.toggle("reduce-motion", reduce);
    if (motionToggle) motionToggle.setAttribute("aria-pressed", reduce ? "true" : "false");
  }
  try {
    applyMotion(localStorage.getItem("bn-reduce-motion") === "1");
  } catch (e) { applyMotion(false); }
  if (motionToggle) {
    motionToggle.addEventListener("click", () => {
      const reduce = !document.body.classList.contains("reduce-motion");
      applyMotion(reduce);
      try { localStorage.setItem("bn-reduce-motion", reduce ? "1" : "0"); } catch (e) {}
      toast(reduce ? "Animasi dikurangi." : "Animasi diaktifkan.");
    });
  }

  /* ---------- pembuka kayonan ---------- */
  const overlay = document.getElementById("kayonan");
  function closeOverlay() {
    if (!overlay || overlay.classList.contains("is-hidden")) return;
    overlay.classList.add("is-closing");
    document.body.style.overflow = "";
    setTimeout(() => {
      overlay.classList.add("is-hidden");
      const h = document.getElementById("heroTitle");
      if (h) {
        h.setAttribute("tabindex", "-1");
        h.focus({ preventScroll: true });
      }
    }, 900);
    try { sessionStorage.setItem("bn-started", "1"); } catch (e) {}
  }
  if (overlay) {
    let seen = false;
    try { seen = sessionStorage.getItem("bn-started") === "1"; } catch (e) {}
    if (seen) {
      overlay.classList.add("is-hidden");
    } else {
      document.body.style.overflow = "hidden";
      const start = document.getElementById("startShow");
      const skip = document.getElementById("skipShow");
      if (start) start.addEventListener("click", closeOverlay);
      if (skip) skip.addEventListener("click", closeOverlay);
      overlay.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeOverlay();
      });
      if (start) start.focus({ preventScroll: true });
    }
  }

  /* ---------- menu seluler ---------- */
  const menuToggle = document.getElementById("menuToggle");
  const nav = document.getElementById("mainNav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
      menuToggle.textContent = open ? "✕" : "☰";
    });
    nav.addEventListener("click", (e) => {
      if (e.target.closest("a")) {
        nav.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      }
    });
  }

  /* ---------- senter blencong di hero ---------- */
  const hero = document.querySelector(".hero");
  if (hero) {
    let raf = null;
    const move = (clientX, clientY) => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = null;
        const rect = hero.getBoundingClientRect();
        const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
        const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
        hero.style.setProperty("--mx", (x / rect.width) * 100 + "%");
        hero.style.setProperty("--my", (y / rect.height) * 100 + "%");
      });
    };
    hero.addEventListener("pointermove", (e) => move(e.clientX, e.clientY), { passive: true });
    hero.addEventListener("pointerleave", () => {
      hero.style.setProperty("--mx", "50%");
      hero.style.setProperty("--my", "42%");
    });
    hero.addEventListener("touchmove", (e) => {
      if (e.touches[0]) move(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    hero.style.setProperty("--mx", "50%");
    hero.style.setProperty("--my", "42%");
  }

  /* ---------- angka berjalan ---------- */
  const counters = Array.prototype.slice.call(document.querySelectorAll(".count"));
  const nf = (dec) => new Intl.NumberFormat("id-ID", {
    minimumFractionDigits: dec, maximumFractionDigits: dec
  });
  function animateCount(el) {
    const target = parseFloat(el.dataset.target || "0");
    const dec = parseInt(el.dataset.decimals || "0", 10);
    const fmt = nf(dec);
    const dur = 1500;
    const t0 = performance.now();
    function frame(t) {
      const p = Math.min(1, (t - t0) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt.format(target * eased);
      if (p < 1) requestAnimationFrame(frame);
      else el.textContent = fmt.format(target);
    }
    requestAnimationFrame(frame);
  }
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCount(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.5 });
    counters.forEach((c) => io.observe(c));
  } else {
    counters.forEach((c) => {
      const dec = parseInt(c.dataset.decimals || "0", 10);
      c.textContent = nf(dec).format(parseFloat(c.dataset.target || "0"));
    });
  }

  /* ---------- reveal ---------- */
  const reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    const ro = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          ro.unobserve(e.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => ro.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }

  /* ---------- scrollspy ---------- */
  const spySections = ["lakon", "panca-kelir", "kelir-fakta", "blencong-cek", "unduh", "janji"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);
  const navLinks = nav ? Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]')) : [];
  function setActive(id) {
    navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + id));
  }
  if ("IntersectionObserver" in window && spySections.length) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) setActive(e.target.id);
      });
    }, { rootMargin: "-42% 0px -52% 0px", threshold: 0 });
    spySections.forEach((s) => so.observe(s));
  }

  /* ---------- kartu panca kelir ---------- */
  document.querySelectorAll(".flip-card").forEach((card) => {
    const front = card.querySelector(".flip-front");
    const back = card.querySelector(".flip-back");
    if (front) {
      front.addEventListener("click", () => {
        const flipped = card.classList.toggle("is-flipped");
        front.setAttribute("aria-expanded", flipped ? "true" : "false");
      });
    }
    if (back) {
      back.addEventListener("click", (e) => {
        if (e.target.closest("button, a")) return;
        card.classList.remove("is-flipped");
        if (front) front.setAttribute("aria-expanded", "false");
      });
    }
  });

  /* ---------- unduh poster dari kartu sila ---------- */
  document.querySelectorAll("[data-poster]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.poster;
      if (window.BNPoster && typeof window.BNPoster.download === "function") {
        window.BNPoster.download(id, "ig");
      } else {
        location.hash = "#unduh";
      }
    });
  });

  /* ---------- blencong cek ---------- */
  const stepBoxes = Array.prototype.slice.call(document.querySelectorAll("[data-step]"));
  const lampVisual = document.getElementById("lampVisual");
  const lampCaption = document.getElementById("lampCaption");
  const blencongMsg = document.getElementById("blencongMessage");
  function updateSteps() {
    let n = 0;
    stepBoxes.forEach((box) => {
      const i = parseInt(box.dataset.step, 10);
      const flame = document.getElementById("flame" + i);
      const on = box.checked;
      if (on) n++;
      if (flame) flame.classList.toggle("lit", on);
      const step = box.closest(".step");
      if (step) step.classList.toggle("is-done", on);
    });
    if (lampCaption) lampCaption.textContent = "Blencong menyala " + n + "/5";
    if (lampVisual) lampVisual.classList.toggle("is-full", n === 5);
    if (blencongMsg) {
      if (n === 5) {
        blencongMsg.textContent = "Blencong menyala penuh. Sekarang informasi ini layak kamu timbang untuk dibagikan — bukan otomatis benar.";
        blencongMsg.classList.add("is-on");
      } else {
        blencongMsg.textContent = "Blencong menyala " + n + "/5. Periksa satu per satu — jangan buru-buru membagikan.";
        blencongMsg.classList.remove("is-on");
      }
    }
  }
  stepBoxes.forEach((b) => b.addEventListener("change", updateSteps));
  if (stepBoxes.length) updateSteps();

  /* ---------- pembanding deepfake ---------- */
  const compare = document.getElementById("compare");
  const compareRange = document.getElementById("compareRange");
  function setCompare(pct) {
    if (!compare) return;
    const v = Math.max(2, Math.min(98, pct));
    compare.style.setProperty("--pos", v + "%");
    if (compareRange) compareRange.value = String(v);
  }
  if (compare) {
    setCompare(50);
    if (compareRange) {
      compareRange.addEventListener("input", () => setCompare(parseFloat(compareRange.value)));
    }
    let dragging = false;
    const fromEvent = (e) => {
      const rect = compare.getBoundingClientRect();
      setCompare(((e.clientX - rect.left) / rect.width) * 100);
    };
    compare.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".hotspot")) return;
      dragging = true;
      if (compare.setPointerCapture) compare.setPointerCapture(e.pointerId);
      fromEvent(e);
    });
    compare.addEventListener("pointermove", (e) => {
      if (!dragging) return;
      fromEvent(e);
    });
    compare.addEventListener("pointerup", () => { dragging = false; });
    compare.addEventListener("pointercancel", () => { dragging = false; });
    compare.addEventListener("pointerleave", () => { dragging = false; });
  }

  /* ---------- hotspot deepfake ---------- */
  const hsTitle = document.getElementById("hotspotTitle");
  const hsText = document.getElementById("hotspotText");
  const hsButtons = Array.prototype.slice.call(document.querySelectorAll(".hotspot, .hotspot-chip"));
  hsButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const title = btn.dataset.find;
      const text = btn.dataset.text;
      if (hsTitle) hsTitle.textContent = title;
      if (hsText) hsText.textContent = text;
      document.querySelectorAll(".hotspot").forEach((h) => h.classList.remove("is-open"));
      if (btn.classList.contains("hotspot")) btn.classList.add("is-open");
    });
  });

  /* ---------- topeng data ---------- */
  const maskFill = document.getElementById("maskFill");
  const maskScore = document.getElementById("maskScore");
  const maskCaption = document.getElementById("maskCaption");
  const maskAdvice = document.getElementById("maskAdvice");
  const quizButtons = Array.prototype.slice.call(document.querySelectorAll(".q-choices button"));
  const answers = {};
  const TOTAL_Q = 8;
  function evaluateQuiz() {
    let score = 0, answered = 0;
    Object.keys(answers).forEach((q) => {
      const safe = answers[q].safe;
      answered++;
      if (answers[q].value === safe) score++;
    });
    if (maskScore) maskScore.textContent = String(score);
    if (maskFill) maskFill.style.setProperty("--fill", String(score / TOTAL_Q));
    let caption, advice;
    if (score >= 8) {
      caption = "Topeng Utuh";
      advice = "Hebat! Kebiasaan digitalmu sudah aman. Bantu teman dan keluarga memeriksa kebiasaan mereka.";
    } else if (score >= 6) {
      caption = "Topeng Kokoh";
      advice = "Bagus. Perbaiki beberapa kebiasaan yang masih longgar, misalnya verifikasi dua langkah dan kata sandi unik.";
    } else if (score >= 4) {
      caption = "Topeng Retak";
      advice = "Ada celah yang perlu ditutup. Mulai dari 2FA, kata sandi berbeda untuk setiap akun, dan tidak membagikan OTP.";
    } else {
      caption = "Topeng Rapuh";
      advice = "Jangan panik — mulai dari satu langkah: jangan bagikan OTP dan aktifkan verifikasi dua langkah hari ini.";
    }
    if (answered < TOTAL_Q) advice += " (Jawab semua " + TOTAL_Q + " pertanyaan untuk hasil akurat.)";
    if (maskCaption) maskCaption.textContent = caption;
    if (maskAdvice) maskAdvice.textContent = advice;
  }
  quizButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const group = btn.closest(".q-choices");
      group.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", "false"));
      btn.setAttribute("aria-pressed", "true");
      const q = btn.dataset.q;
      const value = btn.textContent.trim().toLowerCase() === "ya" ? "ya" : "tidak";
      answers[q] = { value: value, safe: btn.dataset.safe };
      evaluateQuiz();
    });
  });
  evaluateQuiz();

  /* ---------- tahun ---------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());
})();
