/* =========================================================
   BAYANG NUSANTARA — Kelir Fakta
   Permainan tebak hoaks/fakta. Skor hanya di peramban.
   ========================================================= */
(function () {
  "use strict";

  const SRC = {
    kompasHoaks: "https://www.kompas.com/cekfakta/read/2026/07/31/084800682/komdigi-temukan-16.999-hoaks-sejak-2018-hingga-29-juli-2026-isu",
    komdigiDemo: "https://www.komdigi.go.id/berita/siaran-pers/detail/marak-konten-hoaks-aksi-demo-jelang-hut-ri-menkomdigi-ajak-masyarakat-dan-media-lawan-disinformasi",
    kompasPdp: "https://tekno.kompas.com/read/2024/10/18/13483697/uu-perlindungan-data-pribadi-berlaku-sepenuhnya-di-indonesia",
    unesco: "https://ich.unesco.org/en/RL/wayang-puppet-theatre-00063",
    komdigiDeepfake: "https://portal.komdigi.go.id/kanal-publik/berita-kini/9608",
    tirto: "https://tirto.id/mafindo-1593-hoaks-selama-setahun-pemerintahan-prabowo-gibran-hlN6",
    selular: "https://selular.id/2025/10/katanya-sudah-ditangkap-bjorka-bocorkan-128-juta-data-sim-card-indonesia/",
    komdigiImdi: "https://www.komdigi.go.id/berita/siaran-pers/detail/imdi-2025-naik-ke-4453-indonesia-makin-cakap-digital"
  };

  const CARDS = [
    {
      text: "“Ada pendaftaran bantuan Rp3 juta untuk ibu hamil dari PKH. Cukup isi data dan nomor Telegram.”",
      answer: "hoaks",
      verdict: "Hoaks · penipuan data",
      explain: "Kanal resmi tidak pernah meminta data pribadi lewat tautan tak dikenal atau nomor Telegram pribadi. Pola ini adalah modus pencurian data yang berulang.",
      signs: ["Meminta data pribadi dan nomor Telegram", "Iming-iming bantuan dengan tenggat mendesak", "Tautan bukan domain resmi pemerintah"],
      source: { label: "Mafindo & Komdigi", url: SRC.kompasHoaks }
    },
    {
      text: "“Video aksi massa ini baru terjadi hari ini di kota besar.” — ternyata rekaman lama yang diunggah ulang.",
      answer: "hoaks",
      verdict: "Hoaks · konteks keliru",
      explain: "Komdigi mencatat banyak video demo yang viral adalah rekaman lama atau hasil editan. Tanggal dan lokasi sering tidak cocok dengan klaim.",
      signs: ["Video tanpa tanggal dan lokasi jelas", "Sudah pernah beredar pada peristiwa lain", "Narasi memancing emosi tanpa konteks"],
      source: { label: "Komdigi", url: SRC.komdigiDemo }
    },
    {
      text: "“UU Pelindungan Data Pribadi sudah berlaku penuh sejak Oktober 2024.”",
      answer: "fakta",
      verdict: "Fakta · dapat diverifikasi",
      explain: "UU Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi berlaku penuh sejak 17 Oktober 2024. Ini bisa dicek di salinan resmi UU dan pemberitaan arus utama.",
      signs: ["Ada nomor dan tahun UU yang jelas", "Dapat dicek di JDIH dan media kredibel", "Tanggal berlaku spesifik, bukan kabur"],
      source: { label: "Kompas Tekno", url: SRC.kompasPdp }
    },
    {
      text: "“Wayang Indonesia diakui UNESCO sebagai warisan budaya takbenda.”",
      answer: "fakta",
      verdict: "Fakta · tercatat resmi",
      explain: "Wayang diproklamasikan UNESCO pada 2003 dan masuk Daftar Representatif Warisan Budaya Takbenda pada 2008. Catatan resminya dapat diakses di situs UNESCO.",
      signs: ["Dapat dicek langsung di situs resmi UNESCO", "Disebutkan tahun pengakuan", "Tidak meminta data pribadi atau uang"],
      source: { label: "UNESCO ICH", url: SRC.unesco }
    },
    {
      text: "“Video pidato Menteri Keuangan ini utuh.” — padahal pidatonya dipotong dan disebar tanpa konteks.",
      answer: "hoaks",
      verdict: "Hoaks · video diedit",
      explain: "Video deepfake dan potongan pidato tokoh publik marak pada 2025–2026. Komdigi mencatat kenaikan konten deepfake 550% dan meminta platform global menyediakan fitur cek konten AI.",
      signs: ["Kalimat terasa melompat dan tidak nyambung", "Sumber video bukan kanal resmi", "Tidak ada versi lengkap dari media kredibel"],
      source: { label: "Portal Komdigi", url: SRC.komdigiDeepfake }
    },
    {
      text: "“Mafindo memetakan 1.593 hoaks dalam setahun, dan 12,7 persennya berupa deepfake.”",
      answer: "fakta",
      verdict: "Fakta · ada laporan sumber",
      explain: "Angka ini berasal dari pemetaan Mafindo periode Oktober 2024–Oktober 2025 dan diberitakan sejumlah media kredibel. Datanya dapat dilacak ke laporan aslinya.",
      signs: ["Menyebut lembaga dan periode data", "Bisa dilacak ke laporan resmi", "Angka spesifik, bukan klaim tanpa dasar"],
      source: { label: "Tirto.id (Mafindo)", url: SRC.tirto }
    },
    {
      text: "“Dugaan kebocoran 128 juta data registrasi kartu SIM memuat NIK dan nomor telepon.”",
      answer: "fakta",
      verdict: "Fakta · laporan dugaan",
      explain: "Peristiwa ini dilaporkan pada September–Oktober 2025. Karena masih berstatus dugaan, penyajian yang bertanggung jawab tetap menyebut kata “diduga” dan menyertakan sumbernya.",
      signs: ["Menyebut status dugaan, bukan vonis", "Ada pemberitaan media dan respons pihak berwenang", "Tidak menyebarkan data pribadi korban"],
      source: { label: "Selular.id", url: SRC.selular }
    },
    {
      text: "“Klik tautan ini, lalu masukkan NIK dan kode OTP untuk menerima bantuan Rp500 ribu.”",
      answer: "hoaks",
      verdict: "Hoaks · phishing",
      explain: "Kode OTP adalah kunci akunmu. Tidak ada program bantuan resmi yang meminta OTP. Memberikannya berarti menyerahkan akses rekening atau akun kepada penipu.",
      signs: ["Meminta OTP — tanda bahaya paling jelas", "Tautan pendek tanpa identitas resmi", "Iming-iming uang dengan data sensitif"],
      source: { label: "Mafindo & Komdigi", url: SRC.kompasHoaks }
    },
    {
      text: "“IMDI 2025 naik ke 44,53, tetapi skor pilar literasi digital justru turun menjadi 49,28.”",
      answer: "fakta",
      verdict: "Fakta · siaran resmi",
      explain: "Angka ini berasal dari siaran pers Komdigi tentang IMDI 2025. Penurunan literasi digital menjadi pengingat bahwa kemajuan indeks tidak otomatis meningkatkan kemampuan memverifikasi informasi.",
      signs: ["Disertai nama indeks dan tahun", "Ada siaran pers/sumber resmi", "Bisa dicek di dataset terbuka"],
      source: { label: "Komdigi", url: SRC.komdigiImdi }
    },
    {
      text: "“Konten deepfake di Indonesia naik 550 persen.”",
      answer: "fakta",
      verdict: "Fakta · data resmi",
      explain: "Komdigi mencatat lonjakan konten deepfake sebesar 550%. Karena itu, kebiasaan mengecek sumber dan konteks menjadi makin penting, bukan makin opsional.",
      signs: ["Angka disertai sumber pemerintah", "Konsisten dengan pemberitaan lain", "Tidak meminta kamu menyebarkan tanpa cek"],
      source: { label: "Portal Komdigi", url: SRC.komdigiDeepfake }
    }
  ];

  const el = {
    card: document.getElementById("gameCard"),
    text: document.getElementById("gameCardText"),
    choices: document.getElementById("gameChoices"),
    progress: document.getElementById("gameProgress"),
    count: document.getElementById("gameCount"),
    score: document.getElementById("gameScore"),
    feedback: document.getElementById("gameFeedback"),
    explanation: document.getElementById("gameExplanation")
  };
  if (!el.card || !el.choices) return;

  let deck = [];
  let index = 0;
  let score = 0;
  let locked = false;
  let startX = 0, startY = 0, tracking = false;

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function updateScore() {
    el.score.textContent = "Skor " + score;
  }

  function reset() {
    deck = shuffle(CARDS);
    index = 0;
    score = 0;
    locked = false;
    el.choices.hidden = false;
    el.choices.style.display = "";
    el.card.innerHTML = '<p id="gameCardText">Memuat kartu…</p>';
    el.text = document.getElementById("gameCardText");
    updateScore();
    el.feedback.textContent = "Pilih jawabanmu — tidak ada data yang dikirim ke mana pun.";
    showIntro();
    renderCard();
  }

  function showIntro() {
    el.explanation.innerHTML =
      "<h3>Bagaimana cara bermain?</h3>" +
      "<p>Setiap kartu memuat klaim yang pernah beredar. Pilih <b>Fakta</b> jika klaim benar dan dapat dilacak sumbernya, atau <b>Hoaks</b> jika klaim menyesatkan, konteksnya keliru, atau merupakan penipuan.</p>" +
      "<p class=\"small\">Sumber kartu: klarifikasi Komdigi, Mafindo, dan kanal cek fakta resmi. Contoh disajikan tanpa wajah korban maupun data pribadi.</p>";
  }

  function renderCard() {
    const card = deck[index];
    locked = false;
    el.card.classList.remove("swipe-left", "swipe-right");
    el.card.style.opacity = "1";
    el.text.textContent = card.text;
    el.card.setAttribute("tabindex", "0");
    el.card.setAttribute("aria-label", "Kartu " + (index + 1) + ". Geser kanan untuk fakta, kiri untuk hoaks.");
    el.count.textContent = "Kartu " + (index + 1) + "/" + deck.length;
    el.progress.style.width = (index / deck.length) * 100 + "%";
    el.choices.querySelectorAll("button").forEach((b) => { b.disabled = false; });
  }

  function choose(answer, direction) {
    if (locked || index >= deck.length) return;
    locked = true;
    const card = deck[index];
    const correct = answer === card.answer;
    if (correct) score++;
    updateScore();
    el.choices.querySelectorAll("button").forEach((b) => { b.disabled = true; });

    el.card.classList.add(direction === "left" ? "swipe-left" : "swipe-right");
    el.feedback.textContent = correct
      ? "Tepat! Kartu ini " + (card.answer === "hoaks" ? "hoaks." : "fakta yang bisa dilacak.")
      : "Belum tepat. Kartu ini " + (card.answer === "hoaks" ? "hoaks." : "fakta.") + " Baca alasannya di samping.";

    el.progress.style.width = ((index + 1) / deck.length) * 100 + "%";

    const isLast = index === deck.length - 1;
    el.explanation.innerHTML =
      '<h3><span class="verdict ' + (card.answer === "hoaks" ? "is-hoaks" : "is-fakta") + '">' +
        (card.answer === "hoaks" ? "Hoaks" : "Fakta") + "</span> " + card.verdict + "</h3>" +
      "<p>" + card.explain + "</p>" +
      "<p class=\"small\" style=\"margin-bottom:.3rem\"><b>Tanda yang perlu dicurigai:</b></p>" +
      "<ul>" + card.signs.map((s) => "<li>" + s + "</li>").join("") + "</ul>" +
      '<p class="small">Sumber: <a href="' + card.source.url + '" target="_blank" rel="noopener">' + card.source.label + " ↗</a></p>" +
      '<button class="btn btn-gold btn-sm" type="button" id="nextCard">' + (isLast ? "Lihat hasil" : "Kartu berikutnya →") + "</button>";

    const next = document.getElementById("nextCard");
    if (next) {
      next.addEventListener("click", () => {
        index++;
        if (index >= deck.length) {
          showResult();
        } else {
          showIntro();
          renderCard();
          el.feedback.textContent = "Lanjut. Cek sumber sebelum memutuskan.";
        }
      });
      next.focus({ preventScroll: true });
    }
  }

  function showResult() {
    const total = deck.length;
    let gelar, medal, note;
    if (score >= 9) {
      gelar = "Dalang Utama";
      medal = "🏆";
      note = "Kamu jeli memisahkan wayang tengen dan wayang kiwa. Ajak temanmu mencoba!";
    } else if (score >= 6) {
      gelar = "Dalang Muda";
      medal = "🎭";
      note = "Bekal verifikasimu sudah kuat. Periksa lagi tanda-tanda yang masih terlewat.";
    } else {
      gelar = "Murid Dalang";
      medal = "🪔";
      note = "Tidak apa-apa — justru di sinilah blencong mulai dinyalakan. Coba lagi dan baca alasannya.";
    }
    el.card.classList.remove("swipe-left", "swipe-right");
    el.card.innerHTML =
      '<div class="game-result">' +
        '<div class="medal" aria-hidden="true">' + medal + "</div>" +
        '<div class="gelar">' + gelar + "</div>" +
        '<div class="skor">Skor akhir ' + score + " dari " + total + "</div>" +
        '<button class="btn btn-gold" type="button" id="playAgain">Main lagi</button>' +
      "</div>";
    el.card.removeAttribute("tabindex");
    el.choices.hidden = true;
    el.count.textContent = "Selesai";
    el.progress.style.width = "100%";
    el.feedback.textContent = note;
    el.explanation.innerHTML =
      "<h3>Pesan dalang</h3>" +
      "<p>" + note + "</p>" +
      "<p>Lanjutkan ke <a href=\"#blencong-cek\">Blencong Cek</a> untuk memakai lima langkah verifikasi, atau unduh <a href=\"#unduh\">poster Panca Kelir</a> untuk dibagikan.</p>";

    const again = document.getElementById("playAgain");
    if (again) again.addEventListener("click", reset);
  }

  el.choices.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      const answer = btn.dataset.answer;
      choose(answer, answer === "hoaks" ? "left" : "right");
    });
  });

  el.card.addEventListener("pointerdown", (e) => {
    if (locked) return;
    tracking = true;
    startX = e.clientX;
    startY = e.clientY;
    el.card.setPointerCapture && el.card.setPointerCapture(e.pointerId);
  });
  el.card.addEventListener("pointerup", (e) => {
    if (!tracking) return;
    tracking = false;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy) * 1.4) {
      choose(dx > 0 ? "fakta" : "hoaks", dx > 0 ? "right" : "left");
    }
  });
  el.card.addEventListener("pointercancel", () => { tracking = false; });

  el.card.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); choose("hoaks", "left"); }
    if (e.key === "ArrowRight") { e.preventDefault(); choose("fakta", "right"); }
  });

  reset();
})();
