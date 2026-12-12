# Spesifikasi Website Portofolio — adymndz

Dokumen ini merangkum tujuan, susunan halaman, dan status setiap konten. Ini adalah **sumber kebenaran untuk konten**: kalau isi `index.html` / `js/main.js` berbeda dengan dokumen ini, yang benar adalah dokumen ini.

## Arti penanda

| Penanda | Arti |
|---|---|
| ✅ FINAL | Sudah Anda putuskan. |
| ⚠️ TEBAKAN | Saya isi sendiri tanpa konfirmasi. **Mohon dicek atau diganti.** |
| 🔲 PLACEHOLDER | Teks/gambar contoh. **Wajib diganti sebelum online.** |

> **Catatan (2026-12-02, review kedua):** bagian 2, 3b–3e, dan 4b sudah mengikuti perubahan review (hapus pengulangan keahlian, foto pindah ke Tentang, 5 proyek nyata). Isi di bawah = isi file sekarang. Lihat juga 4c (gambar proyek asli, 6 kartu).
>
> **Catatan (2026-12-02, review pertama):** 9 perubahan di bagian 4 **sudah diterapkan** ke `index.html` dan `js/main.js`. Kolom "Draf sekarang" di bagian 3 menunjukkan isi draf *sebelum* perubahan itu; kolom "Nilai yang benar" kini sama dengan isi file. Teks ⚠️ TEBAKAN memakai usulan di bawah dan ditandai komentar `TEBAKAN` di `js/main.js` / `index.html`.

---

> **Revisi ketiga (berlaku, menggantikan baris lama yang berbeda):**
> - Hero: judul **"Halo, saya Ady."** (EN "Hi, I'm Ady.") rata kiri ✅; tagline dan tombol **rata kanan** ✅; peran "Web Developer & UI/UX Designer" (dari CV) ✅. `adymndz` tetap di logo, `<title>`, dan footer.
> - Tentang: judul "Apa yang saya tawarkan." ⚠️ TEBAKAN; paragraf baru disusun dari CV ⚠️ TEBAKAN; **tanpa nama UNIMMA/UAD** ✅. Tinggi foto sejajar dengan kolom kanan pada layar ≥1024px (di bawahnya ditumpuk) ✅.
> - Keahlian mengikuti CV ✅, tampil sebagai chip di Tentang: Web Development (HTML & CSS, Tailwind CSS, JavaScript, WordPress + Elementor, Google Apps Script) · Desain (UI/UX, Web Design, Branding, Desain Grafis) · AI & Riset (Otomasi dengan AI, Claude Code, Image Processing, Computer Vision).
> - Layanan tetap 5, termasuk Ads ✅. Deskripsi Web Dev, Design, Researcher disesuaikan dengan CV ⚠️ TEBAKAN.
> - Ikon tombol dan panah memakai SVG seukuran teks ✅.
>
> **Revisi keempat:**
> - Hero: dua tombol **di tengah** (tagline tetap rata kanan) ✅; latar bergaris **grid Swiss 4 kolom** ✅.
> - Angka: **50+** proyek selesai, **20+** klien terbantu ✅.
> - Kartu 1 jadi **"Website Fakultas Kampus"** tanpa nama kampus di teks ✅; gambarnya tetap (logo kampus masih terlihat, disetujui).
> - Kartu 2 (tiket jalan sehat) **sudah diganti** dengan desain UI/UX aplikasi Alif Bank ✅. Gambar tiket dihapus dari `assets/proyek/`.
> - Kontak: ditambah Dribbble dan Pinterest ✅.
> - Footer: kalimat "Dibuat dengan HTML & Tailwind CSS" dihapus ✅, lalu **dikembalikan atas revisi pengguna** (2026-12-12) dengan format "Dibangun dengan ♥ menggunakan HTML, Tailwind CSS & JavaScript." sejajar dengan copyright (`footer.builtWith`, `footer.builtUsing`). Daftar teknologinya ⚠️ TEBAKAN.

> **Audit pra-rilis (2026-12-08, berlaku):**
> - `<title>` dan `og:title`: "adymndz — Web Developer & UI/UX Designer" ✅.
> - Link "Lihat Hasil" hanya di kartu yang punya URL: Digitaka → `https://digitaka.id` ✅. Kartu lain tanpa link.
> - Favicon `assets/favicon-32.png` (+ `apple-touch-icon.png`, `favicon-512.png`): crop wajah dari `foto.jpg` (3D cartoon) ✅ FINAL.
> - Gambar Digitaka dipotong dari sisi kanan (`object-left`) agar judulnya terbaca.
> - Domain ✅ FINAL: `https://ady.digitaka.id/` (canonical, `og:url`, `og:image`, `sitemap.xml`, `robots.txt`).
> - 🔲 Belum: `assets/og-image.jpg`, konversi `website-digitaka.png` (780 KB) ke WebP.
> - Saat upload, kirim hanya `index.html`, `robots.txt`, `sitemap.xml`, `js/`, `assets/`. Jangan sertakan `sumber-asli/` (berisi gambar asli yang belum disensor).

> **Mode gelap (2026-12-11, berlaku):**
> - Tombol bulan/matahari di navbar; tampilan awal **selalu terang**; pilihan pengunjung diingat ✅.
> - Warna gelap (latar neutral-950, teks neutral-100, tombol hitam berbalik jadi terang, aksen oranye tetap) ⚠️ TEBAKAN.

## 1. Tujuan & audiens

| Hal | Keputusan | Status |
|---|---|---|
| Tujuan | Menarik **klien freelance** | ✅ FINAL |
| Profil yang ditonjolkan | Lima keahlian: **Web Dev, Design, Ads, AI Automation, Researcher** | ✅ FINAL |
| Pengunjung | Calon klien (pemilik usaha, UMKM, startup) | ⚠️ TEBAKAN (turunan dari tujuan) |
| Gaya visual | Mengikuti referensi **Miller Smith** (`referensi/095afb6641248d7e6636964d2c326468.webp`): minimalis hitam-putih, nama sangat besar | ✅ FINAL |
| Warna aksen | **Oranye** | ✅ FINAL |
| Bahasa | **Dua bahasa, toggle ID/EN** | ✅ FINAL |
| Bahasa bawaan | Bahasa Indonesia | ⚠️ TEBAKAN |
| Cara klien menghubungi | **Tombol WhatsApp + tombol email**, plus link sosial | ✅ FINAL |
| Teknologi situs | HTML + Tailwind via CDN, tanpa build | ✅ FINAL |

## 2. Bagian halaman (urutan dari atas)

| # | Bagian | Anchor | Isi seharusnya | Teks diatur di |
|---|---|---|---|---|
| 1 | Navbar (sticky) | – | Logo **adymndz**, menu Tentang/Proyek/Layanan/Kontak, tombol ID/EN, tombol "Hubungi", hamburger di mobile | `nav.*` di `js/main.js`; logo di `index.html` |
| 2 | Hero | `#top` | Judul besar **"Halo, saya Ady."**, baris info 3 kolom (peran · Magelang · status tersedia), tagline rata kanan, dua tombol "Lihat Proyek" / "Hubungi Saya" di tengah, latar garis grid 4 kolom. | `hero.*`; kota di `index.html` |
| 3 | Tentang Saya | `#tentang` | Kicker dan judul di atas. Kolom kiri: **foto**. Kolom kanan (setinggi foto): paragraf, **chip keahlian** dari CV, **3 angka**, tombol **Unduh CV**. | `about.*`; angka dan sebagian chip di `index.html` |
| 4 | Proyek Pilihan | `#proyek` | Grid 2 kolom, **6 kartu** (gambar, nama, tag, deskripsi, link "Lihat Hasil") | `projects.*`; nama/tag/link di `index.html` |
| 5 | Layanan | `#layanan` | Daftar bernomor **[01]–[05]** = 5 keahlian.  | `services.*` |
| 6 | Kontak (CTA) | `#kontak` | Kiri: "Punya proyek? Mari bicara.", tombol **WhatsApp** + **Kirim Email** (alamat tidak ditulis). Kanan: lima baris bergaris GitHub/LinkedIn/Dribbble/Pinterest/Instagram, sejajar vertikal di tengah | `contact.*`; nomor/email/link di `index.html` |
| 7 | Footer | – | Hak cipta + tahun otomatis, nama raksasa **adymndz** | `footer.*` |

## 3. Konten

### 3a. Identitas & kontak

| Data | Draf sekarang | Nilai yang benar | Status |
|---|---|---|---|
| Nama tampil (logo, `<title>`, hero, footer) | `Ady` | **`adymndz`** | ✅ FINAL |
| Nama di teks ("Halo, saya …", pesan WA) | `Ady` | **`Ady`** | ✅ FINAL |
| Nama lengkap (alt foto, nama file unduhan CV) | – | **`Ady Suprayitno`** | ✅ FINAL |
| Kota | `Yogyakarta, Indonesia` | **`Magelang, Indonesia`** | ✅ FINAL |
| WhatsApp | `wa.me/6281234567890` | **`wa.me/6285800595462`** (dari 085800595462) | ✅ FINAL |
| Email | `email@contoh.com` ditulis besar | **Tombol "Kirim Email"** → `mailto:adysupra58@gmail.com`; alamat **tidak** ditulis di halaman | ✅ FINAL |
| GitHub | `https://github.com/` | **`https://github.com/ady58`** | ✅ FINAL |
| LinkedIn | `https://www.linkedin.com/` | **`https://www.linkedin.com/in/adysuprayitno`** | ✅ FINAL |
| Instagram | `https://www.instagram.com/` | **`https://www.instagram.com/adymndz`** | ✅ FINAL |
| Dribbble | – | **`https://dribbble.com/adysupra`** (dari CV) | ✅ FINAL |
| Pinterest | – | **`https://www.pinterest.com/adysupra58/`** (dari CV) | ✅ FINAL |
| Status "Tersedia untuk proyek baru" | selalu tampil | – | ⚠️ TEBAKAN |
| Waktu balas "1×24 jam" | `contact.body` | – | ⚠️ TEBAKAN |
| Teks pesan WA otomatis | "Halo Ady, saya tertarik membuat website…" | Perlu dibuat umum (tidak hanya website) | ⚠️ TEBAKAN |

### 3b. Keahlian & layanan

| Data | Draf sekarang | Nilai yang benar | Status |
|---|---|---|---|
| Chip keahlian di Tentang Saya | – | Tampil, mengikuti CV, bersama 3 angka (lihat revisi ketiga) | ✅ FINAL |
| Judul Layanan [01]–[05] | 4 layanan website (Landing Page, Company Profile, Website Toko, Perbaikan & Optimasi) | **[01] Web Dev · [02] Design · [03] Ads · [04] AI Automation · [05] Researcher** | ✅ FINAL |
| Deskripsi tiap layanan | – | Belum ada; usulan saya di bawah | ⚠️ TEBAKAN |
| Peran di hero | "Web & Frontend Developer" | **"Web Developer & UI/UX Designer"** (dari CV) | ✅ FINAL |
| Keahlian di tagline hero | – | Hanya **2 keahlian utama: website dan desain** | ✅ FINAL |

Usulan deskripsi layanan (⚠️ semuanya tebakan, mohon diperbaiki):

| # | Keahlian | Usulan deskripsi |
|---|---|---|
| 01 | Web Dev | Company profile, landing page, toko online, dan sistem web, dari desain hingga SEO. |
| 02 | Design | UI/UX web dan aplikasi, branding, serta desain grafis untuk publikasi. |
| 03 | Ads | Iklan Meta/Google yang tertarget untuk mendatangkan calon pelanggan. |
| 04 | AI Automation | Otomatisasi pekerjaan berulang (chatbot, alur kerja, laporan) dengan AI. |
| 05 | Researcher | Riset pengolahan citra digital dan computer vision. |

### 3c. Teks lainnya (karangan saya)

| Data | Draf sekarang (ID) | Status | Lokasi |
|---|---|---|---|
| Tagline hero | "Saya membuat **website** dan **desain** yang membuat bisnis Anda tampil profesional dan dipercaya." (kata tebal = oranye) | ⚠️ TEBAKAN | `hero.lead1-3`, `hero.leadHl1-2` |
| Tombol hero | "Lihat Proyek" / "Hubungi Saya" (EN: View Projects / Contact Me) | ⚠️ TEBAKAN | `hero.ctaProjects`, `hero.ctaContact` |
| Paragraf Tentang Saya | Fokus pada keahlian yang ditawarkan, tanpa nama instansi. Disusun dari CV. | ⚠️ TEBAKAN | `about.body` |
| Tiga angka di Tentang | **3+** tahun pengalaman · **50+** proyek selesai · **20+** klien terbantu. Angka dari pengguna (2026-12-08). | ✅ FINAL | angka di `index.html`; label `about.stat1-3` |
| Meta description (juga `og:description`) | "Portofolio adymndz (Ady): web development, desain UI/UX, ads, AI automation, dan riset untuk klien freelance. Berbasis di Magelang." | ⚠️ TEBAKAN | `index.html` `<head>` |
| Subjudul Proyek | "Beberapa pekerjaan yang pernah saya tangani, masing-masing dengan tantangan dan solusinya sendiri." | ⚠️ TEBAKAN | `projects.subtitle` |
| Subjudul Layanan | "Apa yang bisa saya bantu untuk bisnis Anda." | ⚠️ TEBAKAN | `services.subtitle` |
| Judul Kontak | "Punya proyek? Mari bicara." | ⚠️ TEBAKAN | `contact.title1-2` |

Semua teks di atas juga punya versi Inggris di `js/main.js` yang perlu disesuaikan.

### 3d. Proyek

| # | Nama proyek | Tag | Gambar (`assets/proyek/`) | Status nama/tag |
|---|---|---|---|---|
| 1 | Website Fakultas Kampus | Web Dev | `web-fakultas-kampus.webp` | ✅ FINAL |
| 2 | Desain UI/UX Aplikasi Alif Bank | Design | `desain-ui-ux-mobile.webp` | ✅ FINAL (gambar); nama ⚠️ TEBAKAN (dari isi gambar dan CV) |
| 3 | Website Digitaka | Web Dev | `website-digitaka.png` | ✅ FINAL |
| 4 | Riset Deteksi Hilal | Researcher | `riset-hilal.jpg` | ✅ FINAL (nama); tag ⚠️ TEBAKAN |
| 5 | Desain UI/UX Website Properti | Design | `desain-ui-ux.webp` | ⚠️ TEBAKAN (nama dari isi gambar) |
| 6 | Desain Book of Abstract | Design | `desain-book-abstract.jpg` | ⚠️ TEBAKAN (nama dari teks di sampul) |

Ditunda: **Iklan Meta Fanpage UNIMMA** (tag Ads), kartunya dihapus sementara karena belum ada gambar. Tambahkan kembali bila gambarnya tersedia.

| Data | Status |
|---|---|
| Deskripsi singkat 6 proyek (ID + EN, `projects.p1-p6`) | ⚠️ TEBAKAN: ditulis dari judul dan isi gambar, tanpa klaim hasil/angka. **Mohon dikoreksi sesuai kenyataan.** |
| Link "Lihat Hasil" | ✅ Digitaka (`https://digitaka.id`). Lima kartu lain tanpa link sampai ada URL |
| Link GitHub | Dihapus dari semua kartu (belum ada repositori yang dikonfirmasi); tambahkan lagi bila ada |
| Gambar proyek | ✅ Sudah ada (6 file). Tampil rasio 4:3 dengan `object-cover`, `loading="lazy"`, alt text deskriptif. |
| Alt text gambar | Bahasa Indonesia, tidak ikut toggle bahasa (belum diterjemahkan ke EN) |

### 3e. File

| File | Status | Catatan |
|---|---|---|
| `assets/foto.jpg` | ✅ FINAL | Foto profil di kolom kiri **Tentang**, rasio **4:5**, `object-cover`, sudut membulat. Diperkecil ke lebar 800px; file asli ada di `sumber-asli/foto.png` (diabaikan git). |
| `assets/cv.pdf` | ✅ FINAL | Diunduh lewat tombol "Unduh CV" dengan nama `CV-Ady-Suprayitno.pdf`. |
| `assets/proyek/web-fakultas-kampus.webp`, `desain-ui-ux-mobile.webp`, `website-digitaka.png`, `riset-hilal.jpg`, `desain-ui-ux.webp`, `desain-book-abstract.jpg` | ✅ ADA | Tampil 4:3 (`object-cover`). File di `sumber-asli/` masuk `.gitignore`, jangan di-commit. `desain-ui-ux.webp` dikonfirmasi karya sendiri. |

## 4. Daftar perubahan untuk draf — ✅ SUDAH DITERAPKAN (2026-12-02)

1. Ganti nama tampil `Ady` → `adymndz` di `<title>`, logo navbar, `<h1>` hero, dan footer (2×). `about.title` tetap "Ady".
2. Kota → `Magelang, Indonesia`.
3. `#wa-link` → `https://wa.me/6285800595462`; perbarui `contact.waMessage` (ID & EN).
4. Ganti blok email besar dengan tombol "Kirim Email" (`mailto:adysupra58@gmail.com`), plus kunci i18n baru.
5. Link sosial → `adymndz` (GitHub, LinkedIn `/in/`, Instagram). LinkedIn kemudian diganti ke `adysuprayitno` (lihat 3a).
6. Chip teknologi → 5 keahlian; `about.skills` → "Keahlian saya" / "What I do".
7. Layanan: 4 item → 5 item ([05] baru), kunci `services.s5.*`.
8. Perbarui `hero.role`, kalimat hero, `about.body`, meta description untuk mencakup 5 keahlian.
9. Kartu proyek: link utama kini berlabel "Lihat Hasil" / "View Result" (`projects.view`); link GitHub hanya ada di kartu 1 dan bersifat opsional. Tag proyek placeholder = nama keahlian (Web Dev, Design, Ads, AI Automation).

Hasil penerapan saat itu (riwayat; bagian 4, 4b, 4c bisa sudah diganti revisi yang lebih baru):
- Teks hero baru: "Saya membantu bisnis Anda tumbuh lewat **website**, **desain**, iklan, otomasi AI, dan riset **yang terukur.**" (⚠️ TEBAKAN; kata oranye mengikuti kerangka lama).
- Pesan WA otomatis: "Halo Ady, saya tertarik bekerja sama untuk sebuah proyek. Boleh diskusi?" (⚠️ TEBAKAN).
- Footer: "© tahun adymndz".
- Nama keahlian (chip dan judul layanan) sama di ID dan EN, tidak diterjemahkan.

### 4b. Perubahan dari review kedua — ✅ SUDAH DITERAPKAN (2026-12-02)

1. Hero: tagline dipersingkat jadi website + desain; blok abu-abu berisi foto dihapus, diganti dua tombol.
2. Tentang: chip keahlian dihapus, diganti 3 angka (⚠️ TEBAKAN); `about.skills` dihapus.
3. Tentang: paragraf jadi latar belakang (Humas & Protokoler UNIMMA, S2 Informatika UAD); foto placeholder di kolom kiri.
4. Kontak: grid rata tengah vertikal; link sosial jadi tiga baris bergaris.
5. Proyek: 4 kartu placeholder → 5 proyek nyata (lihat 3d).

### 4c. Perubahan dari gambar proyek asli — ✅ SUDAH DITERAPKAN (2026-12-02)

1. Kotak placeholder abu-abu diganti `<img>` dengan `object-cover`, `loading="lazy"`, dan alt text deskriptif; `onerror` dihapus.
2. Kartu 1 diganti nama menjadi "Website FAI UNIMMA" (file gambar `web-fai-unimma.webp`, bukan `website-unimma.webp`).
3. Kartu "Iklan Meta Fanpage UNIMMA" dihapus sementara (belum ada gambar).
4. Dua kartu desain baru: "Desain UI/UX" dan "Desain Book of Abstract". Jumlah kartu: 6.
5. Deskripsi `projects.p1-p6` (ID + EN) disesuaikan dengan isi gambar.
6. `tiket-jalan-sehat.png`: empat area sensitif (nama, QR, telepon, kode tiket) dipikselkan; asli dicadangkan ke `sumber-asli/` dan diabaikan git. Alt text kartu 2 diperbarui.
7. Pengguna mengonfirmasi `desain-ui-ux.webp` adalah karya sendiri.

## 5. Di luar cakupan (untuk saat ini)

Form kontak, testimoni, FAQ, blog, dan build step (Tailwind CLI).

## 6. Checklist sebelum online

- [ ] Semua baris ⚠️ sudah dicek dan 🔲 sudah diganti.
- [x] Perubahan di bagian 4, 4b, dan 4c sudah diterapkan.
- [x] Tiga angka di Tentang dikonfirmasi sebagai data asli.
- [ ] Deskripsi 6 proyek dikoreksi.
- [x] `tiket-jalan-sehat.png`: data sensitif sudah dipikselkan.
- [x] `desain-ui-ux.webp`: dikonfirmasi karya sendiri.
- [ ] Kartu Iklan Meta ditambahkan kembali bila gambarnya sudah ada.
- [ ] Versi EN di `js/main.js` sudah sesuai dengan teks ID.
- [ ] Tombol WhatsApp, Kirim Email, Unduh CV, dan link sosial sudah dicoba.
- [ ] Tampilan dicek di lebar 375px, 768px, dan 1280px.
