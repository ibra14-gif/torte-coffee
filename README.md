# Torte Coffee

> **More Calm and Focus** — Teman singgah 24 jam di Yogyakarta untuk nugas, WFC, dan santai.

Website konsep statis modular untuk **Torte Coffee** (Demangan, Taman Siswa, dan Jakal) dengan arsitektur modern **zero-build ES Modules**. Dibangun ulang dari satu berkas HTML monolitik menjadi struktur proyek yang rapi, cepat dimuat, aksesibel, mudah dirawat, dan siap di-deploy ke layanan static hosting mana pun.

---

## Ringkasan Peningkatan Arsitektur

| Aspek | Sebelum (Monolith) | Sesudah (Modular) |
| --- | --- | --- |
| **Ukuran `index.html`** | ±1,88 MB (23 gambar base64 tertanam) | ±39 KB (turun ~98%, gambar terpisah & cacheable) |
| **Struktur Kode** | 1 file berisi HTML, CSS, JS, data & aset | Terpisah rapi: `assets/`, `src/data/`, `src/styles/`, `src/scripts/`, `scripts/` |
| **Duplikasi Data & UI** | Kartu promo, daftar menu, & kredit ditulis ulang | Single source of truth di `src/data/*.js` |
| **Bug Hash Router** | Event `hashchange` diteruskan sebagai nama halaman | Router bersih mendukung deep-link query (`#/menu?q=...&cat=...`) |
| **Tampilan Halaman Menu** | Banyak kartu placeholder generik untuk item tanpa foto | **Dual-Tier Layout**: Photo Spotlight Grid + Cafe Menu Board 2 kolom |
| **Fitur Produktivitas** | Pencarian dasar tanpa filter/sort/catatan | Filter kategori, hanya foto, urutkan harga/nama, tombol clear, & **Catatan Pesanan** |
| **SEO & Standar Web** | Tanpa Open Graph, manifest, maupun JSON-LD | Dilengkapi Open Graph, `manifest.webmanifest`, JSON-LD `CafeOrCoffeeShop`, skip link |
| **Kualitas Visual & Kontras** | Banyak gradien bertumpuk & duplikasi logo di hero | Palet coastal-editorial tenang, tipografi `Bricolage Grotesque` + `Figtree`, kontras tinggi |

---

## Fitur Utama

- **4 Halaman SPA (Hash Routing)** dengan transisi halus dan dukungan query string (`#/`, `#/menu`, `#/cabang`, `#/cerita`).
- **Pilih Ritme Singgah (Beranda):** Rekomendasi otomatis mengikuti waktu Yogyakarta (`WIB`) — *Mode Fokus*, *Mode Santai*, atau *Mode Lembur* lengkap dengan thumbnail minuman dan tautan langsung ke menu terkait.
- **Menu Dual-Tier & Catatan Pesanan:**
  - Grid foto asli untuk menu visual unggulan dan papan menu 2 kolom yang cepat dipindai untuk seluruh daftar **48 item menu**.
  - Filter kategori, tombol *Hanya dengan foto*, urutkan harga/nama, dan pencarian live.
  - **Catatan Pesanan (Order Note):** catat pilihan minuman, lihat estimasi total rupiah (tersimpan di `localStorage`), dan salin daftar pesanan untuk dikirim ke grup WhatsApp.
- **Pencari Cabang 24 Jam:** Jam live Yogyakarta (`WIB`), status buka 24 jam, rating Google, tag keunggulan cabang, tautan langsung Google Maps, dan tombol **Salin Alamat** dengan notifikasi toast.
- **Promo Interaktif:** Klik chip menu pada *Today's Favourite (21K)* atau *Mood Booster Gen-Z (18K)* untuk langsung membuka hasil pencariannya di halaman Menu.
- **Sertifikasi Halal & Aksesibilitas:** Tombol salin nomor sertifikat Halal (`ID33110035266021125`), skip link, fokus keyboard jelas, `aria-live`, dan dukungan penuh `prefers-reduced-motion`.

---

## Struktur Direktori

```text
torte-coffee/
├── index.html                  # Shell HTML semantik, SVG sprite, SEO JSON-LD (~39 KB)
├── manifest.webmanifest        # Web App Manifest (PWA metadata)
├── package.json                # Skrip developer tanpa dependensi eksternal
├── .gitignore
├── README.md
│
├── assets/
│   ├── brand/                  # Identitas visual SVG mandiri
│   │   ├── favicon.svg
│   │   ├── logo-torte.svg
│   │   └── halal-indonesia.svg
│   └── images/                 # Seluruh 22 aset gambar (hero, gallery, menu, story)
│       ├── hero/               # Foto hero beranda
│       ├── gallery/            # Foto counter halal & preview Instagram
│       ├── menu/               # Foto produk menu editorial seragam (12 item, 960×720)
│       └── story/              # Galeri editorial Cerita Kami (5 foto)
│
├── src/
│   ├── data/                   # Single source of truth konten (ES Modules)
│   │   ├── site.js             # Info brand, sosmed, Halal, galeri, kredit & timeline
│   │   ├── menu.js             # 4 kategori, 2 promo, unggulan & 48 item menu
│   │   ├── branches.js         # 3 cabang Yogyakarta & 6 fasilitas standar
│   │   ├── modes.js            # Data interaktif Ritme Singgah
│   │   └── faq.js              # FAQ terstruktur per halaman
│   │
│   ├── styles/                 # Desain sistem CSS modular
│   │   ├── main.css            # Entry point (@import berurutan)
│   │   ├── tokens.css          # Palet warna, tipografi, spasi, radius & shadow
│   │   ├── base.css            # Reset, tema surface browser & tipografi dasar
│   │   ├── layout.css          # Header lengket, grid, section rhythm & footer
│   │   ├── components.css      # Tombol, promo, search, FAQ, toast & dialog pesanan
│   │   ├── pages.css           # Tata letak khusus Beranda, Menu, Cabang & Cerita
│   │   └── motion.css          # Animasi pelan ala penyu & reduced-motion
│   │
│   └── scripts/                # Logika aplikasi (ES Modules)
│       ├── main.js             # Bootstrap & integrasi modul
│       ├── router.js           # Hash router + query parameter
│       ├── ui.js               # Utilitas escape HTML, clipboard, toast, waktu WIB, nav
│       ├── motion.js           # Scroll reveal aman untuk SPA & promo counter
│       ├── rhythm.js           # Interaksi Mode Fokus / Santai / Lembur
│       ├── render-home.js      # Beranda & state Catatan Pesanan (localStorage)
│       ├── render-menu.js      # Menu Dual-Tier, filter, pencarian & sort
│       ├── render-branches.js  # Cabang, jam live WIB & pencarian cabang
│       └── render-story.js     # Galeri cerita, timeline, prinsip & FAQ
│
└── scripts/
    ├── dev-server.mjs          # Server HTTP lokal statis (Node.js murni)
    └── verify-assets.mjs       # Validator integritas aset, JSON-LD, manifest & ID
```

---

## Menjalankan Secara Lokal

> **Catatan:** Karena website menggunakan native ES Modules (`<script type="module">`), jalankan melalui server HTTP lokal (bukan membuka `index.html` langsung via `file://`).

### Menggunakan Node.js (Direkomendasikan)

```bash
npm run dev
```

Lalu buka `http://127.0.0.1:4173` di browser.

### Alternatif Menggunakan Python

```bash
python -m http.server 4173
```

---

## Verifikasi Kualitas Proyek

Untuk memastikan tidak ada aset hilang, base64 raster tertinggal, JSON-LD/manifest rusak, atau duplikasi `id` di HTML:

```bash
npm run verify
```

---

## Mengubah Konten

Seluruh data terpusat di `src/data/` sehingga tidak perlu menyentuh markup HTML:

- **Menambah/mengubah menu atau harga:** edit `MENU_ITEMS` di `src/data/menu.js`.
- **Memperbarui promo:** edit `PROMOS` di `src/data/menu.js` (otomatis berubah di Beranda dan Menu).
- **Mengubah alamat, rating, atau link Maps cabang:** edit `BRANCHES` di `src/data/branches.js`.
- **Mengubah FAQ:** edit `FAQ_ITEMS` di `src/data/faq.js`.
- **Mengubah warna/font/spacing:** edit token di `src/styles/tokens.css`.

---

## Deployment

Proyek ini **zero build step** (tanpa bundler wajib), sehingga dapat langsung di-deploy dari root repository ke:

- **GitHub Pages:** Aktifkan Pages dari branch `main` folder `/ (root)`.
- **Netlify / Vercel / Cloudflare Pages:** Pilih *Static site* dengan Publish Directory `.` dan tanpa Build Command.

---

## Informasi & Kredit

- **Brand:** Torte Coffee (`@torte.coffee`) · [linktr.ee/tortespace](https://linktr.ee/tortespace)
- **Cabang (Buka 24 Jam):**
  - Demangan — Jl. Kenari I No. 7, Yogyakarta
  - Taman Siswa — Jl. Taman Siswa No. 49, Wirogunan, Yogyakarta
  - Jakal — Jl. Kaliurang No. 32, Yogyakarta
- **Sertifikasi Halal Indonesia:** `ID33110035266021125`
- **Foto:** Bersumber dari Instagram resmi `@torte.coffee` (tautan sumber dicantumkan pada masing-masing halaman), digunakan untuk demo konsep.
- **Dibuat oleh:** Ibrahim (`ibrahim14102914@gmail.com`)
