const MATERI_TRIGONOMETRI = [
  {
    id: "bab-1",
    bab: "Bab 1",
    judul: "Sudut, Derajat, Radian & Kuadran",
    kategori: "Dasar",
    ringkasan: "Dua satuan pengukuran sudut (derajat dan radian), tabel sudut istimewa, serta aturan tanda fungsi trigonometri di Kuadran I–IV.",
    konsep: [
      {
        subjudul: "Konversi Derajat dan Radian",
        isi: "Satu putaran penuh lingkaran sama dengan 360° atau 2π radian, sehingga 180° = π radian. Radian didefinisikan sebagai perbandingan panjang busur (s) terhadap jari-jari (r).",
        rumus: [
          "θ (rad) = s / r",
          "Derajat → Radian : θ° × (π / 180°)",
          "Radian → Derajat : θ rad × (180° / π)"
        ]
      },
      {
        subjudul: "Tabel Sudut Istimewa",
        isi: "Nilai eksak fungsi trigonometri untuk sudut-sudut utama di Kuadran I:",
        tabel: {
          headers: ["Sudut", "Radian", "sin", "cos", "tan"],
          rows: [
            ["0°", "0", "0", "1", "0"],
            ["30°", "π/6", "1/2", "(1/2)√3", "(1/3)√3"],
            ["45°", "π/4", "(1/2)√2", "(1/2)√2", "1"],
            ["60°", "π/3", "(1/2)√3", "1/2", "√3"],
            ["90°", "π/2", "1", "0", "Tak terdefinisi"]
          ]
        }
      },
      {
        subjudul: "Aturan Tanda di Empat Kuadran",
        isi: "Tanda nilai trigonometri berubah mengikuti tanda koordinat (x, y) pada bidang Kartesius:",
        poin: [
          "Kuadran I (0°–90°): Semua bernilai positif (+).",
          "Kuadran II (90°–180°): Hanya sin dan csc yang positif (+). Relasi: 180° − α.",
          "Kuadran III (180°–270°): Hanya tan dan cot yang positif (+). Relasi: 180° + α.",
          "Kuadran IV (270°–360°): Hanya cos dan sec yang positif (+). Relasi: 360° − α."
        ]
      }
    ],
    contoh: {
      soal: "Tentukan nilai eksak dari cos 150° dan tan 240°.",
      langkah: [
        "150° berada di Kuadran II (cos bernilai negatif): cos 150° = −cos(180° − 150°) = −cos 30° = −(1/2)√3.",
        "240° berada di Kuadran III (tan bernilai positif): tan 240° = tan(240° − 180°) = tan 60° = √3."
      ]
    }
  },
  {
    id: "bab-2",
    bab: "Bab 2",
    judul: "Perbandingan Segitiga Siku-Siku",
    kategori: "Dasar",
    ringkasan: "Anatomi sisi depan, samping, dan miring terhadap sudut acuan, enam rasio trigonometri, serta fungsi invers (arcsin, arccos, arctan).",
    konsep: [
      {
        subjudul: "Enam Rasio Trigonometri (SOHCAHTOA)",
        isi: "Pada segitiga siku-siku, sisi miring (hipotenusa) selalu di depan sudut 90°, sedangkan sisi depan dan samping bergantung pada sudut acuan θ.",
        rumus: [
          "sin θ = depan / miring   ↔   csc θ = miring / depan",
          "cos θ = samping / miring ↔   sec θ = miring / samping",
          "tan θ = depan / samping  ↔   cot θ = samping / depan"
        ]
      },
      {
        subjudul: "Mencari Sudut dengan Fungsi Invers",
        isi: "Jika dua sisi segitiga siku-siku diketahui, besar sudut lancip θ dicari menggunakan kebalikan rasio dasar:",
        rumus: [
          "θ = arcsin(depan / miring)",
          "θ = arccos(samping / miring)",
          "θ = arctan(depan / samping)"
        ]
      }
    ],
    contoh: {
      soal: "Diketahui segitiga siku-siku dengan sisi depan = 6 dan sisi samping = 8. Tentukan sisi miring dan besar sudut θ.",
      langkah: [
        "Sisi miring c = √(6² + 8²) = √(36 + 64) = √100 = 10.",
        "tan θ = 6/8 = 0,75 ⇒ θ = arctan(0,75) ≈ 36,87°."
      ]
    }
  },
  {
    id: "bab-3",
    bab: "Bab 3",
    judul: "Grafik Fungsi Trigonometri",
    kategori: "Fungsi",
    ringkasan: "Karakteristik grafik y = sin x, y = cos x, y = tan x serta transformasi bentuk umum y = a · f(b(x − c)) + d.",
    konsep: [
      {
        subjudul: "Sifat Grafik Dasar",
        isi: "Fungsi trigonometri bersifat periodik karena nilainya berulang mengikuti putaran pada lingkaran satuan.",
        tabel: {
          headers: ["Fungsi", "Periode", "Range", "Asimtot Vertikal"],
          rows: [
            ["y = sin x", "360° (2π)", "[−1, 1]", "Tidak ada"],
            ["y = cos x", "360° (2π)", "[−1, 1]", "Tidak ada"],
            ["y = tan x", "180° (π)", "(−∞, ∞)", "x = 90° + 180°k"]
          ]
        }
      },
      {
        subjudul: "Transformasi Bentuk Umum: y = a · f(b(x − c)) + d",
        isi: "Keempat parameter mengubah bentuk dan posisi grafik sebagai berikut:",
        poin: [
          "Amplitudo = |a| (jarak dari garis tengah ke puncak; jika a < 0 grafik dicerminkan).",
          "Periode = 360°/|b| untuk sin & cos, atau 180°/|b| untuk tan.",
          "Pergeseran fase = c (geser kanan jika c > 0, kiri jika c < 0).",
          "Pergeseran vertikal = d (garis tengah baru berada di y = d)."
        ]
      }
    ],
    contoh: {
      soal: "Tentukan amplitudo, periode, dan nilai maksimum dari y = 3 sin(2x) + 1.",
      langkah: [
        "Amplitudo = |a| = 3.",
        "Periode = 360° / 2 = 180°.",
        "Garis tengah y = 1, sehingga nilai maksimum = 1 + 3 = 4 dan minimum = 1 − 3 = −2."
      ]
    }
  },
  {
    id: "bab-4",
    bab: "Bab 4",
    judul: "Konsep Identitas Trigonometri",
    kategori: "Identitas",
    ringkasan: "Tiga kelompok identitas dasar (Pythagoras, Kebalikan, dan Perbandingan) yang berlaku untuk semua sudut yang terdefinisi.",
    konsep: [
      {
        subjudul: "Identitas Pythagoras",
        isi: "Diturunkan langsung dari lingkaran satuan (x² + y² = 1):",
        rumus: [
          "sin²θ + cos²θ = 1",
          "1 + tan²θ = sec²θ   (dibagi cos²θ)",
          "1 + cot²θ = csc²θ   (dibagi sin²θ)"
        ]
      },
      {
        subjudul: "Identitas Kebalikan & Perbandingan",
        isi: "Digunakan untuk mengubah seluruh ekspresi menjadi bentuk sin dan cos agar mudah disederhanakan:",
        rumus: [
          "csc θ = 1/sin θ,   sec θ = 1/cos θ,   cot θ = 1/tan θ",
          "tan θ = sin θ / cos θ,   cot θ = cos θ / sin θ"
        ]
      }
    ],
    contoh: {
      soal: "Buktikan bahwa tan θ + cot θ = 1 / (sin θ cos θ).",
      langkah: [
        "Ubah ke sin dan cos: tan θ + cot θ = (sin θ / cos θ) + (cos θ / sin θ).",
        "Samakan penyebut: (sin²θ + cos²θ) / (sin θ cos θ).",
        "Gunakan identitas Pythagoras (sin²θ + cos²θ = 1), diperoleh 1 / (sin θ cos θ). Terbukti."
      ]
    }
  },
  {
    id: "bab-5",
    bab: "Bab 5",
    judul: "Aturan Sinus, Cosinus & Luas Segitiga",
    kategori: "Segitiga",
    ringkasan: "Penyelesaian segitiga sembarang (tanpa sudut 90°) menggunakan Aturan Sinus, Aturan Cosinus, Rumus Heron, dan rumus luas trigonometri.",
    konsep: [
      {
        subjudul: "Aturan Sinus & Aturan Cosinus",
        isi: "Pada segitiga ABC dengan sisi a, b, c berturut-turut di hadapan sudut A, B, C:",
        rumus: [
          "Aturan Sinus : a / sin A = b / sin B = c / sin C   (kasus ASA, AAS, SSA)",
          "Aturan Cosinus (sisi) : a² = b² + c² − 2bc cos A   (kasus SAS)",
          "Aturan Cosinus (sudut): cos A = (b² + c² − a²) / (2bc)   (kasus SSS)"
        ]
      },
      {
        subjudul: "Rumus Luas Segitiga",
        isi: "Pemilihan rumus luas disesuaikan dengan unsur segitiga yang diketahui:",
        rumus: [
          "Dasar (alas & tinggi) : L = (1/2) × a × t",
          "Trigonometri (2 sisi + 1 sudut apit) : L = (1/2) × a × b × sin C",
          "Rumus Heron (3 sisi diketahui) : L = √[s(s−a)(s−b)(s−c)],  s = (a+b+c)/2"
        ]
      }
    ],
    contoh: {
      soal: "Segitiga ABC memiliki sisi a = 6 cm, b = 8 cm, dan sudut apit C = 60°. Hitung luas segitiga tersebut.",
      langkah: [
        "Gunakan rumus luas trigonometri: L = (1/2) · a · b · sin C.",
        "L = (1/2) × 6 × 8 × sin 60° = 24 × (1/2)√3 = 12√3 cm² ≈ 20,78 cm²."
      ]
    }
  },
  {
    id: "bab-6",
    bab: "Bab 6",
    judul: "Jumlah dan Selisih Dua Sudut",
    kategori: "Identitas",
    ringkasan: "Rumus untuk menghitung nilai eksak sudut non-istimewa (seperti 15°, 75°, 105°) dari kombinasi sudut istimewa serta identitas kofungsi.",
    konsep: [
      {
        subjudul: "Rumus Jumlah & Selisih",
        isi: "Penting diingat bahwa sin(A + B) ≠ sin A + sin B dan cos(A − B) ≠ cos A − cos B.",
        rumus: [
          "sin(A ± B) = sin A cos B ± cos A sin B",
          "cos(A ± B) = cos A cos B ∓ sin A sin B",
          "tan(A ± B) = (tan A ± tan B) / (1 ∓ tan A tan B)"
        ]
      },
      {
        subjudul: "Identitas Kofungsi",
        isi: "Hubungan sudut berkomplemen (90° − θ):",
        rumus: [
          "sin(90° − θ) = cos θ   |   cos(90° − θ) = sin θ",
          "tan(90° − θ) = cot θ   |   cot(90° − θ) = tan θ"
        ]
      }
    ],
    contoh: {
      soal: "Hitung nilai eksak dari sin 75°.",
      langkah: [
        "Pecah 75° menjadi 45° + 30°.",
        "sin(45° + 30°) = sin 45° cos 30° + cos 45° sin 30°.",
        "= ((1/2)√2)((1/2)√3) + ((1/2)√2)(1/2) = (1/4)(√6 + √2)."
      ]
    }
  },
  {
    id: "bab-7",
    bab: "Bab 7",
    judul: "Sudut Ganda dan Sudut Paruh",
    kategori: "Identitas",
    ringkasan: "Identitas untuk menentukan nilai fungsi trigonometri dari sudut 2α (rangkap) dan α/2 (pertengahan) dari sudut tunggal α.",
    konsep: [
      {
        subjudul: "Rumus Sudut Ganda (2α)",
        isi: "Diturunkan dari identitas jumlah dua sudut (α + α):",
        rumus: [
          "sin 2α = 2 sin α cos α",
          "cos 2α = cos²α − sin²α = 2 cos²α − 1 = 1 − 2 sin²α",
          "tan 2α = (2 tan α) / (1 − tan²α)"
        ]
      },
      {
        subjudul: "Rumus Sudut Paruh (α/2)",
        isi: "Tanda (+) atau (−) ditentukan dari letak kuadran sudut α/2:",
        rumus: [
          "sin(α/2) = ±√[(1 − cos α) / 2]",
          "cos(α/2) = ±√[(1 + cos α) / 2]",
          "tan(α/2) = ±√[(1 − cos α) / (1 + cos α)] = (1 − cos α) / sin α = sin α / (1 + cos α)"
        ]
      }
    ],
    contoh: {
      soal: "Jika sin A = 3/5 dengan A di Kuadran I, tentukan sin 2A dan cos 2A.",
      langkah: [
        "Di Kuadran I, cos A = √(1 − (3/5)²) = 4/5.",
        "sin 2A = 2(3/5)(4/5) = 24/25.",
        "cos 2A = (4/5)² − (3/5)² = 16/25 − 9/25 = 7/25."
      ]
    }
  },
  {
    id: "bab-8",
    bab: "Bab 8",
    judul: "Perkalian ↔ Penjumlahan Trigonometri",
    kategori: "Identitas",
    ringkasan: "Konversi bentuk perkalian sinus/kosinus menjadi bentuk penjumlahan/selisih dan sebaliknya untuk menyederhanakan ekspresi.",
    konsep: [
      {
        subjudul: "Rumus Perkalian ke Penjumlahan",
        isi: "Mengubah hasil kali dua fungsi menjadi jumlah atau selisih:",
        rumus: [
          "2 sin A cos B = sin(A + B) + sin(A − B)",
          "2 cos A sin B = sin(A + B) − sin(A − B)",
          "2 cos A cos B = cos(A + B) + cos(A − B)",
          "−2 sin A sin B = cos(A + B) − cos(A − B)"
        ]
      },
      {
        subjudul: "Rumus Penjumlahan ke Perkalian",
        isi: "Mengubah jumlah atau selisih menjadi bentuk perkalian:",
        rumus: [
          "sin A + sin B = 2 sin((A+B)/2) cos((A−B)/2)",
          "sin A − sin B = 2 cos((A+B)/2) sin((A−B)/2)",
          "cos A + cos B = 2 cos((A+B)/2) cos((A−B)/2)",
          "cos A − cos B = −2 sin((A+B)/2) sin((A−B)/2)"
        ]
      }
    ],
    contoh: {
      soal: "Hitung nilai eksak dari 2 sin 75° cos 15°.",
      langkah: [
        "Gunakan 2 sin A cos B = sin(A + B) + sin(A − B).",
        "2 sin 75° cos 15° = sin(75° + 15°) + sin(75° − 15°) = sin 90° + sin 60° = 1 + (1/2)√3."
      ]
    }
  },
  {
    id: "bab-9",
    bab: "Bab 9",
    judul: "Persamaan Trigonometri",
    kategori: "Persamaan",
    ringkasan: "Mencari himpunan penyelesaian nilai sudut x pada interval tertentu untuk bentuk dasar, bentuk kuadrat, dan bentuk a cos x + b sin x = c.",
    konsep: [
      {
        subjudul: "Rumus Umum Penyelesaian (k ∈ bilangan bulat)",
        isi: "Ubah persamaan ke bentuk dasar terlebih dahulu sebelum memasukkan nilai k:",
        rumus: [
          "sin x = sin α  ⇒  x = α + k·360°  atau  x = (180° − α) + k·360°",
          "cos x = cos α  ⇒  x = α + k·360°  atau  x = −α + k·360°",
          "tan x = tan α  ⇒  x = α + k·180°"
        ]
      },
      {
        subjudul: "Bentuk Lanjutan",
        isi: "Variasi yang sering muncul dalam soal:",
        poin: [
          "Bentuk Kuadrat: misalkan p = sin x atau p = cos x, lalu faktorkan (contoh: 2 cos²x + cos x − 1 = 0).",
          "Bentuk a cos x + b sin x = c: ubah menjadi k cos(x − α) = c dengan k = √(a² + b²) dan tan α = b/a."
        ]
      }
    ],
    contoh: {
      soal: "Tentukan himpunan penyelesaian dari sin x = 1/2 untuk 0° ≤ x ≤ 360°.",
      langkah: [
        "Ubah ke bentuk dasar: sin x = sin 30° (α = 30°).",
        "Rumus 1 (k = 0): x = 30°.",
        "Rumus 2 (k = 0): x = 180° − 30° = 150°.",
        "Himpunan Penyelesaian (HP) = {30°, 150°}."
      ]
    }
  },
  {
    id: "bab-10",
    bab: "Bab 10",
    judul: "Pertidaksamaan Trigonometri",
    kategori: "Persamaan",
    ringkasan: "Menentukan interval sudut yang memenuhi pertidaksamaan trigonometri melalui pembuat nol, garis bilangan/grafik, dan perhatian pada asimtot tangen.",
    konsep: [
      {
        subjudul: "Langkah Umum Penyelesaian",
        isi: "Berbeda dengan persamaan yang menghasilkan titik, pertidaksamaan menghasilkan rentang (interval).",
        poin: [
          "1. Ubah ke bentuk dasar (satu fungsi di ruas kiri, konstanta di ruas kanan).",
          "2. Cari pembuat nol dengan mengganti tanda menjadi '=' pada interval domain.",
          "3. Uji titik pada garis bilangan atau sketsa grafik untuk menentukan daerah HP.",
          "4. Khusus fungsi tan x: selalu tandai asimtot (90°, 270°) sebagai batas bulatan kosong."
        ]
      }
    ],
    contoh: {
      soal: "Tentukan himpunan penyelesaian dari sin x > 1/2 untuk 0° ≤ x ≤ 360°.",
      langkah: [
        "Pembuat nol: sin x = 1/2 ⇒ x = 30° dan x = 150° (bulatan kosong karena tanda '>').",
        "Uji titik x = 90°: sin 90° = 1 > 1/2 (memenuhi).",
        "Jadi HP = {x | 30° < x < 150°}."
      ]
    }
  },
  {
    id: "bab-11",
    bab: "Bab 11",
    judul: "Aplikasi dalam Penyelesaian Soal",
    kategori: "Aplikasi",
    ringkasan: "Strategi pemodelan soal cerita menggunakan sudut elevasi, sudut depresi, tinggi mata pengamat, dan aturan segitiga sembarang.",
    konsep: [
      {
        subjudul: "Sudut Elevasi & Sudut Depresi",
        isi: "Sudut elevasi diukur ke atas dari garis horizontal mata; sudut depresi diukur ke bawah. Keduanya bernilai sama pada garis sejajar (sudut berseberangan dalam).",
        rumus: [
          "Tinggi total objek = (jarak × tan θ) + tinggi mata pengamat"
        ]
      },
      {
        subjudul: "Langkah Strategis Soal Cerita",
        isi: "Urutan kerja sistematis agar tidak salah tafsir:",
        poin: [
          "1. Buat sketsa segitiga dan beri label semua sisi serta sudut yang diketahui.",
          "2. Perhatikan apakah tinggi mata pengamat perlu ditambahkan di akhir.",
          "3. Pilih rasio siku-siku (sin/cos/tan) atau Aturan Sinus/Cosinus untuk segitiga sembarang.",
          "4. Hitung dalam bentuk eksak terlebih dahulu sebelum membulatkan."
        ]
      }
    ],
    contoh: {
      soal: "Pengamat dengan tinggi mata 1,6 m berdiri 20 m dari menara dan melihat puncaknya dengan sudut elevasi 45°. Berapa tinggi menara?",
      langkah: [
        "tan 45° = x / 20 ⇒ 1 = x / 20 ⇒ x = 20 m.",
        "Tinggi total menara = 20 + 1,6 = 21,6 m."
      ]
    }
  },
  {
    id: "bab-12",
    bab: "Bab 12",
    judul: "Aplikasi dalam Kehidupan Sehari-hari",
    kategori: "Aplikasi",
    ringkasan: "Penerapan nyata trigonometri dalam pengukuran tidak langsung, arsitektur atap rumah, navigasi GPS, gelombang suara, hingga pencitraan medis.",
    konsep: [
      {
        subjudul: "Bidang Penerapan Utama",
        isi: "Trigonometri menjembatani teori sudut dengan pengukuran dunia nyata:",
        poin: [
          "Pengukuran & Konstruksi: Menentukan tinggi pohon/gedung menggunakan klinometer atau metode buku terbidik (kesebangunan tan θ = b/x = h'/d).",
          "Arsitektur & Teknik Sipil: Merancang sudut kemiringan atap rumah segitiga sama kaki (tan θ = t / (w/2)) agar aliran air hujan optimal dan struktur kuat.",
          "Navigasi & Astronomi: Triangulasi sinyal GPS, rute kapal/pesawat, serta paralaks benda langit.",
          "Teknologi, Fisika & Medis: Gelombang suara/cahaya, grafika 3D, serta rekonstruksi citra CT Scan dan MRI."
        ]
      }
    ],
    contoh: {
      soal: "Atap rumah segitiga sama kaki memiliki lebar 4 m dan tinggi puncak 3 m. Berapa panjang sisi miring (kasau) dan sudut kemiringannya?",
      langkah: [
        "Setengah lebar alas a = 4/2 = 2 m, tinggi t = 3 m.",
        "Sisi miring r = √(2² + 3²) = √13 ≈ 3,61 m.",
        "tan θ = 3/2 = 1,5 ⇒ θ = arctan(1,5) ≈ 56,31°."
      ]
    }
  }
];
