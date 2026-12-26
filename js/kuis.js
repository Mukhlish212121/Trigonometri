const BANK_KUIS = [
  {
    bab: "Bab 1",
    q: "Sudut 150° berada di Kuadran II. Berapakah nilai eksak dari cos 150°?",
    opts: ["(1/2)√3", "−(1/2)√3", "−1/2", "1/2"],
    ans: 1,
    exp: "Di Kuadran II cos bernilai negatif: cos 150° = −cos(180° − 150°) = −cos 30° = −(1/2)√3."
  },
  {
    bab: "Bab 2",
    q: "Jika sisi depan = 3 dan sisi samping = 4 pada segitiga siku-siku, berapakah nilai sin θ?",
    opts: ["3/4", "4/5", "3/5", "5/3"],
    ans: 2,
    exp: "Sisi miring = √(3² + 4²) = 5, sehingga sin θ = depan / miring = 3/5."
  },
  {
    bab: "Bab 3",
    q: "Berapakah periode dari grafik fungsi y = 3 sin(2x) − 1?",
    opts: ["90°", "180°", "360°", "720°"],
    ans: 1,
    exp: "Periode fungsi sinus = 360° / |b| = 360° / 2 = 180°."
  },
  {
    bab: "Bab 4",
    q: "Bentuk sederhana dari (1 − cos θ)(1 + cos θ) adalah ...",
    opts: ["sin²θ", "cos²θ", "tan²θ", "1"],
    ans: 0,
    exp: "(1 − cos θ)(1 + cos θ) = 1 − cos²θ = sin²θ (dari identitas Pythagoras)."
  },
  {
    bab: "Bab 5",
    q: "Pada segitiga sembarang dengan ketiga sisi diketahui (SSS), aturan apa yang harus digunakan terlebih dahulu untuk mencari sudut?",
    opts: ["Aturan Sinus", "Aturan Cosinus", "Teorema Pythagoras", "Identitas Kebalikan"],
    ans: 1,
    exp: "Aturan Cosinus (cos A = (b² + c² − a²)/(2bc)) digunakan untuk kasus SSS."
  },
  {
    bab: "Bab 6",
    q: "Nilai dari cos 87° cos 93° − sin 87° sin 93° adalah ...",
    opts: ["1", "0", "−1", "1/2"],
    ans: 2,
    exp: "Menggunakan rumus cos(A + B): cos(87° + 93°) = cos 180° = −1."
  },
  {
    bab: "Bab 7",
    q: "Jika sin A = 3/5 dan A di Kuadran I, maka nilai sin 2A adalah ...",
    opts: ["6/5", "12/25", "24/25", "7/25"],
    ans: 2,
    exp: "cos A = 4/5, sehingga sin 2A = 2 sin A cos A = 2(3/5)(4/5) = 24/25."
  },
  {
    bab: "Bab 8",
    q: "Nilai eksak dari 2 sin 75° cos 15° adalah ...",
    opts: ["1 + (1/2)√3", "1 − (1/2)√3", "(1/2)√3", "1/2"],
    ans: 0,
    exp: "2 sin 75° cos 15° = sin(75°+15°) + sin(75°−15°) = sin 90° + sin 60° = 1 + (1/2)√3."
  },
  {
    bab: "Bab 9",
    q: "Himpunan penyelesaian dari sin x = 1/2 untuk 0° ≤ x ≤ 360° adalah ...",
    opts: ["{30°, 60°}", "{30°, 150°}", "{60°, 120°}", "{30°, 330°}"],
    ans: 1,
    exp: "sin x positif di Kuadran I (30°) dan Kuadran II (180° − 30° = 150°)."
  },
  {
    bab: "Bab 10",
    q: "Himpunan penyelesaian dari sin x > 1/2 untuk 0° ≤ x ≤ 360° adalah ...",
    opts: ["30° < x < 150°", "30° ≤ x ≤ 150°", "0° < x < 30°", "150° < x < 360°"],
    ans: 0,
    exp: "Pembuat nol 30° dan 150° dengan bulatan kosong (>), uji x = 90° menghasilkan 1 > 1/2 (benar)."
  }
];

function initKuis() {
  const container = document.getElementById("kuisContainer");
  const scoreEl = document.getElementById("kuisScore");
  const resetBtn = document.getElementById("resetKuisBtn");
  if (!container) return;

  let score = 0;
  let answeredCount = 0;

  function renderQuiz() {
    score = 0;
    answeredCount = 0;
    scoreEl.textContent = `Skor: 0 / ${BANK_KUIS.length}`;
    container.innerHTML = "";

    BANK_KUIS.forEach((item, idx) => {
      const card = document.createElement("div");
      card.className = "bg-theme-card border border-theme rounded-2xl p-4 sm:p-5 shadow-sm";

      const head = document.createElement("div");
      head.className = "flex items-center justify-between mb-2";
      head.innerHTML = `<span class="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-theme-soft text-theme-accent">${item.bab}</span>
                        <span class="text-xs text-theme-muted">Soal ${idx + 1}/${BANK_KUIS.length}</span>`;
      card.appendChild(head);

      const qEl = document.createElement("p");
      qEl.className = "font-semibold text-sm sm:text-base mb-3 text-theme-main";
      qEl.textContent = item.q;
      card.appendChild(qEl);

      const optsWrap = document.createElement("div");
      optsWrap.className = "grid grid-cols-1 sm:grid-cols-2 gap-2";

      const fb = document.createElement("div");
      fb.className = "hidden mt-3 text-xs sm:text-sm p-3 rounded-xl";

      let locked = false;
      item.opts.forEach((opt, oi) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "text-left px-3.5 py-2.5 rounded-xl border border-theme bg-theme-soft hover:opacity-90 text-sm text-theme-main transition";
        btn.textContent = opt;

        btn.addEventListener("click", () => {
          if (locked) return;
          locked = true;
          answeredCount++;

          const allBtns = optsWrap.querySelectorAll("button");
          allBtns.forEach((b, bi) => {
            b.disabled = true;
            if (bi === item.ans) {
              b.classList.add("ring-2", "ring-emerald-600", "bg-emerald-600/15", "font-semibold");
            } else if (bi === oi) {
              b.classList.add("ring-2", "ring-rose-600", "bg-rose-600/15");
            } else {
              b.classList.add("opacity-50");
            }
          });

          if (oi === item.ans) {
            score++;
            fb.className = "mt-3 text-xs sm:text-sm p-3 rounded-xl bg-emerald-600/15 text-emerald-700 dark:text-emerald-300";
            fb.textContent = "Benar! " + item.exp;
          } else {
            fb.className = "mt-3 text-xs sm:text-sm p-3 rounded-xl bg-rose-600/15 text-rose-700 dark:text-rose-300";
            fb.textContent = "Kurang tepat. " + item.exp;
          }

          scoreEl.textContent = `Skor: ${score} / ${BANK_KUIS.length} (${answeredCount} terjawab)`;
        });

        optsWrap.appendChild(btn);
      });

      card.appendChild(optsWrap);
      card.appendChild(fb);
      container.appendChild(card);
    });
  }

  if (resetBtn) resetBtn.addEventListener("click", renderQuiz);
  renderQuiz();
}
