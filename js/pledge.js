/* =========================================================
   BAYANG NUSANTARA — Janji Dalang Digital
   Kartu ikrar dirender di canvas; nama tidak pernah dikirim.
   ========================================================= */
(function () {
  "use strict";

  const canvas = document.getElementById("pledgeCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width, H = canvas.height;

  const PLEDGES = [
    { sila: "Sila 1", text: "Aku jujur di layar: tidak membuat dan tidak meneruskan informasi yang belum pasti." },
    { sila: "Sila 2", text: "Aku melindungi data dan martabat orang lain seperti melindungi milikku sendiri." },
    { sila: "Sila 3", text: "Aku menolak hoaks pemecah belah dan memilih merawat persatuan." },
    { sila: "Sila 4", text: "Aku menimbang sebelum menayangkan: cek sumber, konteks, dan keaslian." },
    { sila: "Sila 5", text: "Aku berbagi terang: membantu keluarga dan sesama mengenali penipuan digital." }
  ];

  const FONT = '"Plus Jakarta Sans", Tahoma, Arial, sans-serif';
  const state = { checked: [false, false, false, false, false], name: "", logo: null };
  const downloadBtn = document.getElementById("downloadPledge");
  const shareBtn = document.getElementById("sharePledge");
  const statusEl = document.getElementById("pledgeStatus");
  const nameInput = document.getElementById("pledgeName");
  const checks = Array.prototype.slice.call(document.querySelectorAll("[data-pledge]"));

  function toast(msg) {
    if (typeof window.BNToast === "function") window.BNToast(msg);
  }

  function setFont(c, weight, size) {
    c.font = weight + " " + size + "px " + FONT;
  }

  function wrap(c, text, maxWidth) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = "";
    words.forEach((w) => {
      const test = line ? line + " " + w : w;
      if (c.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = w;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function roundRect(c, x, y, w, h, r) {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  }

  function allChecked() {
    return state.checked.every(Boolean);
  }

  function drawCard(c, width, height) {
    const s = width / 540;
    c.save();
    c.scale(s, s);
    const w = 540, h = 675;

    // latar
    const bg = c.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, "#031a2a");
    bg.addColorStop(0.55, "#083a5a");
    bg.addColorStop(1, "#052438");
    c.fillStyle = bg;
    c.fillRect(0, 0, w, h);

    // cahaya blencong
    const glow = c.createRadialGradient(w * 0.5, h * 0.18, 10, w * 0.5, h * 0.18, w * 0.62);
    glow.addColorStop(0, "rgba(255,194,71,.28)");
    glow.addColorStop(1, "rgba(255,194,71,0)");
    c.fillStyle = glow;
    c.fillRect(0, 0, w, h);

    // gelembung hiasan
    const bubbles = [
      [70, 560, 64], [480, 90, 46], [500, 600, 84], [40, 120, 34], [260, 640, 26], [440, 330, 18]
    ];
    bubbles.forEach((b) => {
      const g = c.createRadialGradient(b[0] - b[2] * 0.3, b[1] - b[2] * 0.4, 1, b[0], b[1], b[2]);
      g.addColorStop(0, "rgba(230,250,255,.20)");
      g.addColorStop(0.7, "rgba(120,215,232,.06)");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g;
      c.beginPath();
      c.arc(b[0], b[1], b[2], 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = "rgba(220,245,255,.22)";
      c.lineWidth = 1;
      c.stroke();
    });

    // bingkai emas
    c.strokeStyle = "rgba(255,194,71,.85)";
    c.lineWidth = 1.6;
    roundRect(c, 18, 18, w - 36, h - 36, 14);
    c.stroke();
    c.strokeStyle = "rgba(255,255,255,.18)";
    roundRect(c, 25, 25, w - 50, h - 50, 11);
    c.stroke();
    [[30, 30], [w - 30, 30], [30, h - 30], [w - 30, h - 30]].forEach((p) => {
      c.save();
      c.translate(p[0], p[1]);
      c.rotate(Math.PI / 4);
      c.fillStyle = "#FFC247";
      c.fillRect(-3, -3, 6, 6);
      c.restore();
    });

    // logo
    if (state.logo) {
      c.drawImage(state.logo, w / 2 - 26, 36, 52, 52);
    }

    c.textAlign = "center";
    setFont(c, 800, 25);
    c.fillStyle = "#FFF4D8";
    c.fillText("JANJI DALANG DIGITAL", w / 2, 118);
    setFont(c, 600, 10.5);
    c.fillStyle = "#8FD8EC";
    c.fillText("S A R I N G   B A Y A N G ,   J A G A   T E R A N G", w / 2, 137);

    c.strokeStyle = "rgba(255,194,71,.5)";
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(w / 2 - 90, 150);
    c.lineTo(w / 2 + 90, 150);
    c.stroke();

    // nama
    const displayName = state.name.trim() || "Dalang Digital";
    setFont(c, 600, 10);
    c.fillStyle = "rgba(190,225,240,.8)";
    c.fillText("AKU,", w / 2, 178);
    setFont(c, 800, 30);
    c.fillStyle = "#FFD77A";
    const nameLines = wrap(c, displayName, w - 130).slice(0, 2);
    nameLines.forEach((ln, i) => c.fillText(ln, w / 2, 208 + i * 32));
    setFont(c, 500, 10.5);
    c.fillStyle = "rgba(200,230,242,.7)";
    c.fillText("menyatakan dengan sadar:", w / 2, 208 + nameLines.length * 30 + 8);

    // daftar ikrar
    let y = 286;
    const left = 52, right = w - 52, maxW = right - left - 34;
    PLEDGES.forEach((p, i) => {
      const on = state.checked[i];
      // lingkaran centang
      c.beginPath();
      c.arc(left + 9, y - 4, 9, 0, Math.PI * 2);
      c.fillStyle = on ? "#279B50" : "rgba(255,255,255,.08)";
      c.fill();
      c.strokeStyle = on ? "#8BE3AC" : "rgba(255,255,255,.3)";
      c.lineWidth = 1;
      c.stroke();
      if (on) {
        c.strokeStyle = "#EFFFF4";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(left + 4, y - 4);
        c.lineTo(left + 8, y);
        c.lineTo(left + 15, y - 9);
        c.stroke();
      }
      setFont(c, 500, 11.8);
      c.textAlign = "left";
      c.fillStyle = on ? "#EAF8FF" : "rgba(220,240,250,.55)";
      const lines = wrap(c, p.text, maxW);
      lines.forEach((ln, li) => {
        c.fillText(ln, left + 28, y + li * 15.5);
      });
      c.textAlign = "right";
      setFont(c, 700, 8.5);
      c.fillStyle = "rgba(143,216,236,.75)";
      c.fillText(p.sila.toUpperCase(), right, y);
      y += lines.length * 15.5 + 15;
    });

    // tanda tangan
    c.textAlign = "right";
    setFont(c, 600, 11);
    c.fillStyle = "#FFD77A";
    c.fillText("— " + displayName, right, y + 6);

    // footer
    const date = new Date().toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
    c.textAlign = "left";
    setFont(c, 500, 10);
    c.fillStyle = "rgba(180,215,232,.8)";
    c.fillText("Denpasar, " + date, 40, h - 46);
    setFont(c, 700, 9.5);
    c.fillStyle = "#8FD8EC";
    c.fillText("#SaringBayangJagaTerang", 40, h - 30);
    const host = location.hostname || "bayangnusantara";
    c.textAlign = "right";
    setFont(c, 500, 9);
    c.fillStyle = "rgba(160,200,218,.7)";
    c.fillText(host, w - 40, h - 46);
    c.fillText("Panca Kelir · 5 Sila", w - 40, h - 30);

    // status kelengkapan
    c.textAlign = "center";
    setFont(c, 600, 8.5);
    c.fillStyle = allChecked() ? "rgba(139,227,172,.9)" : "rgba(255,194,71,.75)";
    c.fillText(
      allChecked() ? "IKRAR LENGKAP · 5/5" : "IKRAR TERISI · " + state.checked.filter(Boolean).length + "/5",
      w / 2, h - 32
    );

    c.restore();
  }

  function render() {
    ctx.clearRect(0, 0, W, H);
    drawCard(ctx, W, H);
    if (statusEl) {
      statusEl.textContent = allChecked()
        ? "Ikrar lengkap. Unduh kartumu, lalu bagikan kebaikannya."
        : "Centang kelima ikrar untuk membuka unduhan. Namamu hanya diproses di peramban ini.";
    }
    if (downloadBtn) downloadBtn.disabled = !allChecked();
    if (shareBtn) shareBtn.disabled = !allChecked();
  }

  function blobFor(c, w, h) {
    const g = c.getContext("2d");
    g.clearRect(0, 0, w, h);
    drawCard(g, w, h);
    return new Promise((resolve, reject) => {
      c.toBlob((b) => (b ? resolve(b) : reject(new Error("Gagal membuat kartu"))), "image/png");
    });
  }

  checks.forEach((input, i) => {
    input.addEventListener("change", () => {
      state.checked[i] = input.checked;
      input.closest(".pledge-item").classList.toggle("is-done", input.checked);
      render();
    });
  });

  if (nameInput) {
    nameInput.addEventListener("input", () => {
      state.name = nameInput.value.replace(/[<>]/g, "");
      render();
    });
  }

  if (downloadBtn) {
    downloadBtn.addEventListener("click", async () => {
      if (!allChecked()) return;
      try {
        const c = document.createElement("canvas");
        c.width = 1080; c.height = 1350;
        const blob = await blobFor(c, 1080, 1350);
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "BayangNusantara-KartuJanjiDalang.png";
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 4000);
        toast("Kartu ikrar tersimpan. Bagikan dan tandai kami.");
      } catch (err) {
        console.error(err);
        toast("Kartu gagal dibuat di peramban ini.");
      }
    });
  }

  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      if (!allChecked()) return;
      const text = "Aku sudah mengikrarkan Janji Dalang Digital: Saring Bayang, Jaga Terang. Nyalakan blencong sebelum membagikan! #SaringBayangJagaTerang";
      const shareUrl = location.href.split("#")[0];
      try {
        const c = document.createElement("canvas");
        c.width = 1080; c.height = 1350;
        const blob = await blobFor(c, 1080, 1350);
        const file = new File([blob], "BayangNusantara-KartuJanjiDalang.png", { type: "image/png" });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({ files: [file], title: "Janji Dalang Digital", text: text });
          return;
        }
        if (navigator.share) {
          await navigator.share({ title: "Janji Dalang Digital", text: text, url: shareUrl });
          return;
        }
        await navigator.clipboard.writeText(text + " " + shareUrl);
        toast("Teks ikrar disalin. Tempel di media sosialmu.");
      } catch (err) {
        if (err && err.name === "AbortError") return;
        toast("Berbagi tidak didukung peramban ini. Unduh kartunya saja.");
      }
    });
  }

  function init() {
    render();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      const img = new Image();
      img.onload = () => { state.logo = img; render(); };
      img.onerror = () => render();
      img.src = "assets/img/logo.svg";
    });
  } else {
    const img = new Image();
    img.onload = () => { state.logo = img; render(); };
    img.onerror = () => render();
    img.src = "assets/img/logo.svg";
  }
  init();
})();
