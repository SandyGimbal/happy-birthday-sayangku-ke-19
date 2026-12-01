# Happy Birthday Dea Sri Dewi · ke-19 🎂

Website ulang tahun interaktif dari **Sandy** untuk **Dea Sri Dewi** (lahir **6 Desember 2007**).
Satu file `index.html` (HTML + CSS + JS), tema *Midnight Obsidian & Royal Champagne Gold*, visual 3D dengan Three.js.

## Alur halaman (navbar atas di desktop, tab bawah di mobile)

**Kejutan pembuka:** setelah tombol *Buka Kejutan* ditekan, muncul sekuens singkat (~16 detik, bisa dilewati lewat tombol **Lewati**):
kalimat bertahap dari Sandy → hitung mundur 3·2·1 → ledakan ucapan **“Selamat Ulang Tahun ke-19, Sayangku Dea Sri Dewi”**
dengan kembang api 3D berbentuk hati, confetti, hujan hati, dan suara perayaan. Kalimat pembukanya bisa diubah di `CONFIG.kejutan`.

| # | Halaman | Isi |
|---|---------|-----|
| 1 | **Beranda** | Ucapan utama + hitung mundur real-time ke 6 Desember 2026 (zona WIB), usia, total hari Dea menyinari dunia |
| 2 | **Galeri Foto** | Orbit foto 3D (geser/putar, ketuk foto → zoom + lightbox) dan mode grid |
| 3 | **Video** | Pemutar portrait, tiap video punya **pesan** & **doa** dari Sandy; musik latar otomatis mengecil saat video main |
| 4 | **Tiup Lilin** | Kue dengan 19 lilin; tiup lewat tombol, ketuk lilin, atau **mikrofon**; lalu menulis harapan |
| 5 | **Surat & Doa** | Surat ulang tahun + 8 kartu doa + harapan Dea |
| 6 | **Kisah Kita** | *Satu-satunya* halaman yang membahas tanggal jadian (31 Oktober 2026): penghitung real-time + milestone |

Perpindahan halaman memakai hash URL (`#/galeri`, dst.), jadi tombol *Back* browser berfungsi dan musik tidak terputus.

## Cara menjalankan

- **Disarankan:** klik dua kali `start.bat` → server lokal berjalan dan browser terbuka di `http://localhost:3000`.
- Membuka `index.html` langsung (double-click) tetap bisa, tetapi browser memblokir tekstur WebGL dari `file://`,
  jadi galeri otomatis tampil sebagai **grid** (bukan orbit 3D) dan mikrofon tidak tersedia.

## Mengubah isi

Semua teks, tanggal, foto, video, surat, dan doa ada di blok `CONFIG` di bagian atas `<script>` pada `index.html`
(berkomentar bahasa Indonesia). Contoh: `photos` (11 foto), `videos` (7 video + pesan & doa), `surat`, `doa`, `milestones`.

## Mode demo (untuk melihat tampilan hari-H)

- `http://localhost:3000/?demo=hariH` → simulasi saat 6 Desember 2026 (hitung mundur sisa waktu hari itu + confetti)
- `http://localhost:3000/?demo=sesudah` → simulasi beberapa hari setelah ulang tahun

## Catatan aset

- **Foto:** 15 file di `Img/` ternyata berisi hanya **11 foto unik** (3 file identik `…15.44.15`, `…17 (2)`, `…45.14`; 2 identik `…17 (1)` & `…45.14 (1)`; 2 identik `…17` & `…45.09`). Duplikat tidak dipakai di galeri; file aslinya tidak dihapus.
- **Musik:** `music.mp3` dan `celebration.mp3` sebenarnya berformat **WAV** (identik dengan `.wav`). Situs memakai `.wav` lebih dulu dan `.mp3` sebagai cadangan.
- `style.css` adalah sisa proyek lama dan **tidak dipakai** lagi (semua gaya ada di `index.html`); aman dihapus.
