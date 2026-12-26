# TrigoLab — Modul & Simulasi Trigonometri Interaktif

Aplikasi web pembelajaran Trigonometri berbasis **HTML, Tailwind CSS, dan Vanilla JavaScript** dengan struktur folder terorganisir serta dukungan **Mobile Full Screen Mode**.

## Struktur Folder
```
trigonometri-interaktif/
├── index.html          # Halaman utama (responsif desktop & mobile)
├── manifest.json       # Konfigurasi PWA standalone (layar penuh di HP)
├── README.md           # Dokumentasi singkat
├── css/
│   └── style.css       # Tema warna hangat (Light/Dark Mode) & safe-area mobile
└── js/
    ├── data-materi.js  # Seluruh 12 bab materi Trigonometri
    ├── simulasi.js     # Simulasi lingkaran satuan, grafik fungsi, pohon & atap
    ├── kuis.js         # Bank soal & kuis interaktif 10 soal
    └── app.js          # Navigasi, drawer mobile, tema, dan tombol fullscreen
```

## Cara Menjalankan
1. Ekstrak file `trigonometri-interaktif.zip`.
2. Buka `index.html` langsung di browser (Chrome/Edge/Safari) atau jalankan lewat Live Server.
3. Di HP, klik tombol **Fullscreen** di pojok kanan atas atau pilih **Add to Home Screen** agar berjalan dalam mode layar penuh (`standalone`).
