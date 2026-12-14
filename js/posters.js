/* =========================================================
   BAYANG NUSANTARA — Galeri poster Panca Kelir
   Enam poster final (PNG 1620×2025) ditampilkan di galeri,
   lalu diunduhkan sebagai PNG A3, PNG Instagram, PDF A3,
   dan ZIP. Semua proses berjalan di peramban.
   ========================================================= */
(function () {
  "use strict";

  const CANONICAL_URL = "https://bluzegamer.github.io/BayangNusantara/";
  const SITE_URL = /^https?:/.test(location.protocol) &&
    !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)
    ? location.origin + location.pathname.replace(/index\.html$/, "")
    : CANONICAL_URL;

  const POSTERS = [
    {
      id: "utama", no: "00", label: "Poster Utama",
      title: "Saring Bayang, Jaga Terang",
      src: "assets/poster/poster-utama.png",
      preview: "assets/poster/preview-utama.jpg"
    },
    {
      id: "sila1", no: "01", label: "Panca Kelir · Sila 1",
      title: "Jujur di Layar, Jujur di Hati",
      src: "assets/poster/poster-sila1.png",
      preview: "assets/poster/preview-sila1.jpg"
    },
    {
      id: "sila2", no: "02", label: "Panca Kelir · Sila 2",
      title: "Lindungi Data, Lindungi Manusia",
      src: "assets/poster/poster-sila2.png",
      preview: "assets/poster/preview-sila2.jpg"
    },
    {
      id: "sila3", no: "03", label: "Panca Kelir · Sila 3",
      title: "Satu Kelir, Banyak Warna",
      src: "assets/poster/poster-sila3.png",
      preview: "assets/poster/preview-sila3.jpg"
    },
    {
      id: "sila4", no: "04", label: "Panca Kelir · Sila 4",
      title: "Timbang Sebelum Tayang",
      src: "assets/poster/poster-sila4.png",
      preview: "assets/poster/preview-sila4.jpg"
    },
    {
      id: "sila5", no: "05", label: "Panca Kelir · Sila 5",
      title: "Terang untuk Semua",
      src: "assets/poster/poster-sila5.png",
      preview: "assets/poster/preview-sila5.jpg"
    }
  ];

  const IG_W = 1080, IG_H = 1350;
  const A3_W = 3508, A3_H = 4961;
  const PDF_W = 2480, PDF_H = 3508;

  const state = {
    imgs: {},
    igBlobs: {},
    ready: false
  };

  /* ---------- util ---------- */
  function toast(msg) {
    if (typeof window.BNToast === "function") window.BNToast(msg);
  }

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Gagal memuat " + src));
      img.src = src;
    });
  }

  function getImage(poster) {
    if (state.imgs[poster.id]) return Promise.resolve(state.imgs[poster.id]);
    return loadImage(poster.src).then((img) => {
      state.imgs[poster.id] = img;
      return img;
    });
  }

  function makeCanvas(W, H) {
    const c = document.createElement("canvas");
    c.width = W; c.height = H;
    return c;
  }

  function toBlob(canvas, type, quality) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("Gagal membuat berkas"))), type, quality);
    });
  }

  function saveBlob(blob, filename) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
  }

  function formatBytes(n) {
    if (!n) return "";
    if (n > 1024 * 1024) return (n / 1024 / 1024).toFixed(1).replace(".", ",") + " MB";
    return Math.round(n / 1024) + " KB";
  }

  function slug(poster) {
    return poster.id === "utama" ? "Utama" : "Sila" + poster.no.replace(/^0/, "");
  }

  function escapeHtml(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
  }

  function drawCover(ctx, img, W, H) {
    const scale = Math.max(W / img.width, H / img.height);
    const dw = img.width * scale, dh = img.height * scale;
    ctx.drawImage(img, (W - dw) / 2, (H - dh) / 2, dw, dh);
  }

  /* Poster tajam di atas latar buram, berbingkai margin tipis. */
  function composeCanvas(img, W, H) {
    const canvas = makeCanvas(W, H);
    const ctx = canvas.getContext("2d");

    ctx.save();
    try { ctx.filter = "blur(" + Math.round(W * 0.02) + "px)"; } catch (e) { /* tanpa blur */ }
    drawCover(ctx, img, W, H);
    ctx.restore();
    ctx.fillStyle = "rgba(4,25,42,.42)";
    ctx.fillRect(0, 0, W, H);

    const margin = W * 0.03;
    const dw = W - margin * 2;
    const dh = dw * img.height / img.width;
    const dx = margin;
    const dy = (H - dh) / 2;

    ctx.save();
    ctx.shadowColor = "rgba(0,10,20,.55)";
    ctx.shadowBlur = W * 0.012;
    ctx.shadowOffsetY = W * 0.004;
    ctx.drawImage(img, dx, dy, dw, dh);
    ctx.restore();

    return canvas;
  }

  /* ---------- PDF writer (single page, JPEG) ---------- */
  function buildPdf(jpeg, W, H, Wpt, Hpt) {
    const enc = new TextEncoder();
    const parts = [];
    let len = 0;
    const offsets = [0];
    const push = (data) => {
      const bytes = typeof data === "string" ? enc.encode(data) : data;
      parts.push(bytes);
      len += bytes.length;
    };
    const pushObj = (num, chunks) => {
      offsets[num] = len;
      push(num + " 0 obj\n");
      chunks.forEach((c) => push(c));
      push("\nendobj\n");
    };

    push("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    pushObj(1, ["<< /Type /Catalog /Pages 2 0 R >>"]);
    pushObj(2, ["<< /Type /Pages /Kids [3 0 R] /Count 1 >>"]);
    pushObj(3, ["<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + Wpt + " " + Hpt + "] /Resources << /XObject << /Im0 5 0 R >> >> /Contents 4 0 R >>"]);
    const content = "q " + Wpt + " 0 0 " + Hpt + " 0 0 cm /Im0 Do Q";
    pushObj(4, ["<< /Length " + content.length + " >>\nstream\n", content, "\nendstream"]);
    offsets[5] = len;
    push("5 0 obj\n<< /Type /XObject /Subtype /Image /Width " + W + " /Height " + H +
      " /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpeg.length + " >>\nstream\n");
    push(jpeg);
    push("\nendstream\nendobj\n");

    const xrefStart = len;
    let xref = "xref\n0 6\n0000000000 65535 f \n";
    for (let i = 1; i <= 5; i++) {
      xref += String(offsets[i]).padStart(10, "0") + " 00000 n \n";
    }
    push(xref);
    push("trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n" + xrefStart + "\n%%EOF");

    return new Blob(parts, { type: "application/pdf" });
  }

  function dataUrlToBytes(dataUrl) {
    const base64 = dataUrl.split(",")[1];
    const bin = atob(base64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return bytes;
  }

  /* ---------- ZIP writer (store) ---------- */
  const CRC_TABLE = (function () {
    const table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
      table[n] = c >>> 0;
    }
    return table;
  })();

  function crc32(bytes) {
    let c = 0xFFFFFFFF;
    for (let i = 0; i < bytes.length; i++) c = CRC_TABLE[(c ^ bytes[i]) & 0xFF] ^ (c >>> 8);
    return (c ^ 0xFFFFFFFF) >>> 0;
  }

  function buildZip(files) {
    const enc = new TextEncoder();
    const chunks = [];
    const central = [];
    let offset = 0;
    const now = new Date();
    const dosTime = ((now.getHours() << 11) | (now.getMinutes() << 5) | (now.getSeconds() / 2)) & 0xFFFF;
    const dosDate = (((now.getFullYear() - 1980) << 9) | ((now.getMonth() + 1) << 5) | now.getDate()) & 0xFFFF;

    files.forEach((f) => {
      const name = enc.encode(f.name);
      const data = f.data;
      const crc = crc32(data);
      const local = new Uint8Array(30 + name.length);
      const dv = new DataView(local.buffer);
      dv.setUint32(0, 0x04034B50, true);
      dv.setUint16(4, 20, true);
      dv.setUint16(6, 0x0800, true);
      dv.setUint16(8, 0, true);
      dv.setUint16(10, dosTime, true);
      dv.setUint16(12, dosDate, true);
      dv.setUint32(14, crc, true);
      dv.setUint32(18, data.length, true);
      dv.setUint32(22, data.length, true);
      dv.setUint16(26, name.length, true);
      dv.setUint16(28, 0, true);
      local.set(name, 30);

      const cent = new Uint8Array(46 + name.length);
      const cv = new DataView(cent.buffer);
      cv.setUint32(0, 0x02014B50, true);
      cv.setUint16(4, 20, true);
      cv.setUint16(6, 20, true);
      cv.setUint16(8, 0x0800, true);
      cv.setUint16(10, 0, true);
      cv.setUint16(12, dosTime, true);
      cv.setUint16(14, dosDate, true);
      cv.setUint32(16, crc, true);
      cv.setUint32(20, data.length, true);
      cv.setUint32(24, data.length, true);
      cv.setUint16(28, name.length, true);
      cv.setUint16(30, 0, true);
      cv.setUint16(32, 0, true);
      cv.setUint16(34, 0, true);
      cv.setUint16(36, 0, true);
      cv.setUint32(38, 0, true);
      cv.setUint32(42, offset, true);
      cent.set(name, 46);

      chunks.push(local, data);
      central.push(cent);
      offset += local.length + data.length;
    });

    const centralStart = offset;
    let centralSize = 0;
    central.forEach((c) => {
      chunks.push(c);
      centralSize += c.length;
    });

    const end = new Uint8Array(22);
    const ev = new DataView(end.buffer);
    ev.setUint32(0, 0x06054B50, true);
    ev.setUint16(8, files.length, true);
    ev.setUint16(10, files.length, true);
    ev.setUint32(12, centralSize, true);
    ev.setUint32(16, centralStart, true);
    chunks.push(end);

    return new Blob(chunks, { type: "application/zip" });
  }

  /* ---------- public downloads ---------- */
  async function ensureIg(poster) {
    if (state.igBlobs[poster.id]) return state.igBlobs[poster.id];
    const img = await getImage(poster);
    const canvas = makeCanvas(IG_W, IG_H);
    canvas.getContext("2d").drawImage(img, 0, 0, IG_W, IG_H);
    const blob = await toBlob(canvas, "image/png");
    state.igBlobs[poster.id] = blob;
    const el = document.querySelector('[data-size="ig-' + poster.id + '"]');
    if (el) el.textContent = "1080×1350 · " + formatBytes(blob.size);
    return blob;
  }

  async function downloadKind(id, kind) {
    const poster = POSTERS.find((p) => p.id === id);
    if (!poster) return;
    try {
      if (kind === "ig") {
        toast("Menyiapkan poster Instagram…");
        const blob = await ensureIg(poster);
        saveBlob(blob, "BayangNusantara-" + slug(poster) + "-IG-1080x1350.png");
        toast("Tersimpan. Bagikan di story dan tandai kami.");
        return;
      }
      if (kind === "a3") {
        toast("Menata poster A3 300 dpi — mohon tunggu…");
        const img = await getImage(poster);
        await new Promise((r) => setTimeout(r, 60));
        const canvas = composeCanvas(img, A3_W, A3_H);
        const blob = await toBlob(canvas, "image/png");
        saveBlob(blob, "BayangNusantara-" + slug(poster) + "-A3-300dpi.png");
        const el = document.querySelector('[data-size="a3-' + poster.id + '"]');
        if (el) el.textContent = "300 dpi · " + formatBytes(blob.size);
        toast("Poster A3 tersimpan. Tempel di mading, lalu tandai kami.");
        return;
      }
      if (kind === "pdf") {
        toast("Menyiapkan PDF A3…");
        const img = await getImage(poster);
        await new Promise((r) => setTimeout(r, 60));
        const canvas = composeCanvas(img, PDF_W, PDF_H);
        const jpeg = dataUrlToBytes(canvas.toDataURL("image/jpeg", 0.93));
        const pdf = buildPdf(jpeg, PDF_W, PDF_H, 841.89, 1190.55);
        saveBlob(pdf, "BayangNusantara-" + slug(poster) + "-A3.pdf");
        const el = document.querySelector('[data-size="pdf-' + poster.id + '"]');
        if (el) el.textContent = "A3 · " + formatBytes(pdf.size);
        toast("PDF A3 tersimpan.");
      }
    } catch (err) {
      console.error(err);
      toast("Berkas gagal dibuat di peramban ini. Coba lagi di desktop.");
    }
  }

  async function downloadZip(btn) {
    const original = btn ? btn.textContent : "";
    if (btn) { btn.disabled = true; btn.textContent = "Menyiapkan ZIP…"; }
    try {
      const files = [];
      for (const p of POSTERS) {
        const blob = await ensureIg(p);
        const buf = new Uint8Array(await blob.arrayBuffer());
        files.push({ name: "BayangNusantara-" + slug(p) + "-IG-1080x1350.png", data: buf });
      }
      const license = "BAYANG NUSANTARA — Panca Kelir\n" +
        "Saring Bayang, Jaga Terang\n\n" +
        "Seri poster oleh Tim Bayang Nusantara, Program Studi Sistem Informasi, ITB STIKOM Bali.\n" +
        "Ilustrasi poster dibuat dengan bantuan AI generatif; teks, data, dan tata letak disusun tim.\n" +
        "Sumber data tercantum pada setiap poster. Silakan sebarkan untuk edukasi dengan atribusi.\n" +
        "Website: " + SITE_URL + "\n";
      files.push({ name: "BACA-SAYA.txt", data: new TextEncoder().encode(license) });
      const zip = buildZip(files);
      saveBlob(zip, "BayangNusantara-PancaKelir-IG.zip");
      toast("Enam poster Instagram diunduh dalam satu ZIP.");
    } catch (err) {
      console.error(err);
      toast("ZIP gagal dibuat. Coba unduh poster satu per satu.");
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = original; }
    }
  }

  /* ---------- galeri ---------- */
  function buildCards() {
    const grid = document.getElementById("posterGrid");
    if (!grid) return;
    grid.innerHTML = "";
    POSTERS.forEach((p) => {
      const article = document.createElement("article");
      article.className = "poster-card reveal";
      const title = p.id === "utama" ? "Poster Utama — " + p.title : "Sila " + p.no.replace(/^0/, "") + " — " + p.title;
      article.innerHTML =
        '<div class="poster-thumb">' +
          '<span class="loading">Memuat poster…</span>' +
          '<img src="' + p.preview + '" width="660" height="825" loading="lazy" decoding="async" alt="' +
            escapeHtml(p.label + ": " + p.title) + '">' +
        '</div>' +
        '<div class="poster-body">' +
          '<h3>' + escapeHtml(title) + '</h3>' +
          '<p class="poster-meta">A3 297 × 420 mm · Instagram 1080 × 1350 · PDF</p>' +
          '<div class="dl-row">' +
            '<button class="btn btn-sm" type="button" data-dl="a3" data-id="' + p.id + '">A3 PNG <span class="sz" data-size="a3-' + p.id + '">300 dpi</span></button>' +
            '<button class="btn btn-sm btn-gold" type="button" data-dl="ig" data-id="' + p.id + '">IG PNG <span class="sz" data-size="ig-' + p.id + '">4:5</span></button>' +
            '<button class="btn btn-sm btn-ghost" type="button" data-dl="pdf" data-id="' + p.id + '">PDF <span class="sz" data-size="pdf-' + p.id + '">A3</span></button>' +
          '</div>' +
        '</div>';
      grid.appendChild(article);

      const imgEl = article.querySelector("img");
      const loading = article.querySelector(".loading");
      const done = () => { if (loading) loading.remove(); };
      imgEl.addEventListener("load", done);
      if (imgEl.complete && imgEl.naturalWidth) done();

      article.querySelectorAll("[data-dl]").forEach((btn) => {
        btn.addEventListener("click", () => downloadKind(btn.dataset.id, btn.dataset.dl));
      });
    });

    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { threshold: 0.12 });
      grid.querySelectorAll(".reveal").forEach((el) => io.observe(el));
    } else {
      grid.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-in"));
    }
  }

  function init() {
    if (!document.getElementById("posterGrid")) return;
    buildCards();
    state.ready = true;
    window.dispatchEvent(new CustomEvent("bn:posters-ready"));
  }

  window.BNPoster = {
    ready: new Promise((resolve) => {
      if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", () => { init(); resolve(); });
      } else {
        init(); resolve();
      }
    }),
    download: async (id, kind) => {
      await window.BNPoster.ready;
      downloadKind(id, kind || "ig");
    },
    downloadZip: () => {
      const btn = document.getElementById("zipButton");
      downloadZip(btn);
    }
  };

  document.addEventListener("DOMContentLoaded", () => {
    const zipBtn = document.getElementById("zipButton");
    if (zipBtn) zipBtn.addEventListener("click", () => downloadZip(zipBtn));
  });
})();
