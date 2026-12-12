# Laman Web Korporat Syarikat Air Melaka Berhad (SAMB)

Laman web statik rasmi untuk **Syarikat Air Melaka Berhad (SAMB)** yang dibangunkan menggunakan **HTML5**, **CSS3**, dan **Vanilla JavaScript (ES6+)** tanpa sebarang rangka kerja JS, pra-pemproses CSS atau proses binaan (*build step*), sedia untuk penempatan terus ke **GitHub Pages**.

---

## Struktur Fail Projek

```text
/
├── index.html                  # Halaman utama (mengikut reka bentuk mockup diluluskan)
├── latar-belakang.html         # Sejarah & pengkorporatan SAMB
├── profil-korporat.html        # Visi & misi, carta organisasi, pengurusan, polisi, tender & kerjaya
├── perkhidmatan.html           # Pembayaran & semakan bil, kadar tarif, sambungan meter, tukang paip & piagam
├── pelanggan.html              # Soalan lazim pelanggan & maklumat rujukan
├── berita-pengumuman.html      # Halaman baharu Media: berita & pengumuman, buletin, galeri & video
├── integriti.html              # Whistleblowing, polisi antirasuah, kod etika, pekeliling, info, borang & galeri
├── aduan-awam.html             # Saluran Talian 15800, WhatsApp & borang aduan
├── hubungi-kami.html           # Wisma Air, waktu kaunter, borang pertanyaan & peta laman
├── assets/
│   ├── css/
│   │   ├── style.css           # Tipografi Satoshi (@font-face), komponen & susun atur
│   │   ├── backgrounds.css     # Latar belakang seksyen, scrim & kesan kaca kabur
│   │   └── responsive.css      # Titik putus responsif & sokongan reduced-motion
│   ├── js/
│   │   └── main.js             # Interaksi Vanilla JS (menu, tab hero, FAQ, carian, aksesibiliti)
│   ├── fonts/
│   │   ├── Satoshi-Light.woff2
│   │   ├── Satoshi-Regular.woff2
│   │   ├── Satoshi-Medium.woff2
│   │   ├── Satoshi-Bold.woff2
│   │   └── Satoshi-Black.woff2
│   └── images/
│       ├── hero/               # Foto latar hero
│       ├── news/               # Foto kad berita & pengumuman
│       └── logo/               # Logo placeholder SAMB & agensi kawal selia
└── README.md
```

---

## Cara Penempatan ke GitHub Pages

1. Muat naik kesemua fail HTML (`*.html`), folder `assets/` dan `README.md` ke repositori GitHub anda.
2. Pergi ke **Settings > Pages** dalam repositori GitHub.
3. Di bawah **Build and deployment**, pilih **Deploy from a branch**, kemudian pilih branch `main` dan folder `/ (root)`.
4. Simpan tetapan. Semua pautan navigasi dan aset menggunakan laluan relatif (`assets/...`, `perkhidmatan.html`, dsb.) supaya berfungsi lancar di subdirektori GitHub Pages.

---

## Senarai Aset Visual Rasmi Digunakan

| Fail | Tujuan | Sumber |
| :--- | :--- | :--- |
| `assets/images/logo/logo-samb-white.png` | Logo rasmi SAMB (putih) pada header & menu mudah alih | Aset rasmi dibekalkan |
| `assets/images/logo/logo-samb-color.png` | Logo rasmi SAMB (berwarna) untuk latar cerah | Aset rasmi dibekalkan |
| `assets/images/logo/logo-tentang-samb.png` | Ikon titisan SAMB pada Tentang SAMB & Footer | Aset rasmi dibekalkan |
| `assets/images/icons/wheelchair.png` | Ikon aksesibiliti pada bar utiliti atas | Aset rasmi dibekalkan |
| `assets/images/logo/related-agency-1.png` | Jata Kerajaan Negeri Melaka | Aset rasmi dibekalkan |
| `assets/images/logo/related-agency-2.png` | Jata Kementerian Air, Tanah dan Sumber Asli | Aset rasmi dibekalkan |
| `assets/images/logo/related-agency-3.png` | Logo rasmi SPAN | Aset rasmi dibekalkan |
| `assets/images/logo/related-agency-4.png` | Logo rasmi PAAB | Aset rasmi dibekalkan |
| `assets/images/hero/hero-image-1.png` | Foto latar utama Hero 01 | Aset rasmi dibekalkan |
| `assets/images/hero/hero-image-2.png` | Foto latar Hero 02 | Aset rasmi dibekalkan |
| `assets/images/hero/hero-image-3.png` | Foto latar Hero 03 | Aset rasmi dibekalkan |
| `assets/images/news/article-1.png` | Kad berita Pelarasan Tarif Bekalan Air (TSM) | Aset rasmi dibekalkan |
| `assets/images/news/article-2.png` | Kad berita Waktu Operasi Kaunter SAMB | Aset rasmi dibekalkan |
| `assets/images/news/article-3.png` | Kad berita Dokumentasi Pelan Anti Rasuah | Aset rasmi dibekalkan |

---

## Ciri-Ciri Menunggu Integrasi Pelayan (Backend-Dependent)

Semua borang dan portal berikut dilengkapi pengesahan sisi klien (*client-side validation*) serta paparan notis placeholder yang jelas:

1. **Semakan & Pembayaran Bil Atas Talian (`perkhidmatan.html#bil`)**: Menunggu sambungan API sistem bil SAMB, FPX dan JomPAY.
2. **Permohonan Bekalan Baru & Tukar Nama (`perkhidmatan.html#bekalan-baru`)**: Menunggu sambungan sistem pendaftaran meter baharu SAMB.
3. **Suapan Langsung Info Gangguan (`perkhidmatan.html#gangguan`)**: Menunggu sambungan pangkalan data / SCADA operasi daerah.
4. **Penghantaran Tiket Aduan Awam (`aduan-awam.html`)**: Menunggu integrasi pelayan pengurusan aduan (CRM) SAMB.
5. **Log Masuk Portal Warga SAMB (`profil-korporat.html#warga-samb`)**: Menunggu sambungan sistem SSO intranet kakitangan SAMB.
6. **Statistik Pelawat Footer (`index.html` & semua halaman)**: Nilai statik rujukan; sambungkan kepada pengira pelawat pelayan atau analitik rasmi apabila beroperasi.

---

## Senarai Semak Kebolehcapaian (WCAG 2.2 AA & JDN SPLaSK) dan Kualiti

- [x] Struktur HTML5 semantik (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`, `<address>`).
- [x] Pautan langkau ke kandungan utama (*Skip to main content*) pada setiap halaman.
- [x] Hierarki tajuk berstruktur (`<h1>` -> `<h2>` -> `<h3>`) tanpa lompatan aras.
- [x] Navigasi papan kekunci lengkap dengan indikator fokus jelas (`:focus-visible`) dan kekunci `Escape` untuk menu & modal.
- [x] Kawalan kebolehcapaian terbina: pelarasan saiz teks (`A- / A / A+`), mod kontras tinggi, dan garis bawah pautan (`localStorage`).
- [x] Sokongan `prefers-reduced-motion` untuk mengurangkan animasi bagi pengguna sensitif gerakan.
- [x] Tiada kebergantungan kepada warna semata-mata; mesej ralat borang dinyatakan dalam teks jelas berserta `aria-invalid` dan `aria-live`.
- [x] Reka bentuk responsif merentasi desktop (`>=1200px`), komputer riba (`992–1199px`), tablet (`768–991px`) dan telefon pintar (`<768px`) tanpa limpahan mendatar.
- *Nota: Pematuhan penuh JDN SPLaSK memerlukan penilaian rasmi pihak audit sebelum penandaan pensijilan rasmi digunakan.*
