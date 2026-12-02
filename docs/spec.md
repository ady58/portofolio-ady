# Spesifikasi Website Portofolio — adymndz

Dokumen ini merangkum tujuan, susunan halaman, dan status setiap konten. Ini adalah **sumber kebenaran untuk konten**: kalau isi `index.html` / `js/main.js` berbeda dengan dokumen ini, yang benar adalah dokumen ini.

## Arti penanda

| Penanda | Arti |
|---|---|
| ✅ FINAL | Sudah Anda putuskan. |
| ⚠️ TEBAKAN | Saya isi sendiri tanpa konfirmasi. **Mohon dicek atau diganti.** |
| 🔲 PLACEHOLDER | Teks/gambar contoh. **Wajib diganti sebelum online.** |

> **Catatan (2026-12-02):** 9 perubahan di bagian 4 **sudah diterapkan** ke `index.html` dan `js/main.js`. Kolom "Draf sekarang" di bagian 3 menunjukkan isi draf *sebelum* perubahan itu; kolom "Nilai yang benar" kini sama dengan isi file. Teks ⚠️ TEBAKAN memakai usulan di bawah dan ditandai komentar `TEBAKAN` di `js/main.js` / `index.html`.

---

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
| 2 | Hero | `#top` | Nama raksasa **adymndz**, baris info 3 kolom (peran · Magelang · status tersedia), kalimat pengantar, foto besar | `hero.*`; nama & kota di `index.html` |
| 3 | Tentang Saya + Keahlian | `#tentang` | "Halo, saya Ady.", paragraf, chip **5 keahlian** (bukan daftar teknologi), tombol **Unduh CV** | `about.*`; chip di `index.html` |
| 4 | Proyek Pilihan | `#proyek` | Grid 2 kolom, kartu proyek (gambar, nama, tag, deskripsi, link) | `projects.*`; nama/tag/link di `index.html` |
| 5 | Layanan | `#layanan` | Daftar bernomor **[01]–[05]** = 5 keahlian | `services.*` |
| 6 | Kontak (CTA) | `#kontak` | "Punya proyek? Mari bicara.", tombol **WhatsApp**, tombol **Kirim Email** (alamat tidak ditulis), link GitHub/LinkedIn/Instagram | `contact.*`; nomor/email/link di `index.html` |
| 7 | Footer | – | Hak cipta + tahun otomatis, nama raksasa **adymndz** | `footer.*` |

## 3. Konten

### 3a. Identitas & kontak

| Data | Draf sekarang | Nilai yang benar | Status |
|---|---|---|---|
| Nama tampil (logo, `<title>`, hero, footer) | `Ady` | **`adymndz`** | ✅ FINAL |
| Nama di teks ("Halo, saya …", pesan WA) | `Ady` | **`Ady`** | ✅ FINAL |
| Kota | `Yogyakarta, Indonesia` | **`Magelang, Indonesia`** | ✅ FINAL |
| WhatsApp | `wa.me/6281234567890` | **`wa.me/6285800595462`** (dari 085800595462) | ✅ FINAL |
| Email | `email@contoh.com` ditulis besar | **Tombol "Kirim Email"** → `mailto:adysupra58@gmail.com`; alamat **tidak** ditulis di halaman | ✅ FINAL |
| GitHub | `https://github.com/` | **`https://github.com/adymndz`** | ✅ FINAL |
| LinkedIn | `https://www.linkedin.com/` | **`https://www.linkedin.com/in/adymndz`** | ✅ FINAL |
| Instagram | `https://www.instagram.com/` | **`https://www.instagram.com/adymndz`** | ✅ FINAL |
| Status "Tersedia untuk proyek baru" | selalu tampil | – | ⚠️ TEBAKAN |
| Waktu balas "1×24 jam" | `contact.body` | – | ⚠️ TEBAKAN |
| Teks pesan WA otomatis | "Halo Ady, saya tertarik membuat website…" | Perlu dibuat umum (tidak hanya website) | ⚠️ TEBAKAN |

### 3b. Keahlian & layanan

| Data | Draf sekarang | Nilai yang benar | Status |
|---|---|---|---|
| Chip di Tentang Saya | HTML, CSS, JavaScript, Tailwind CSS, React, Git & GitHub, Figma | **Web Dev · Design · Ads · AI Automation · Researcher** | ✅ FINAL |
| Judul Layanan [01]–[05] | 4 layanan website (Landing Page, Company Profile, Website Toko, Perbaikan & Optimasi) | **[01] Web Dev · [02] Design · [03] Ads · [04] AI Automation · [05] Researcher** | ✅ FINAL |
| Deskripsi tiap layanan | – | Belum ada; usulan saya di bawah | ⚠️ TEBAKAN |
| Peran di hero | "Web & Frontend Developer" | Usulan: "Web Developer & Digital Specialist" | ⚠️ TEBAKAN |

Usulan deskripsi layanan (⚠️ semuanya tebakan, mohon diperbaiki):

| # | Keahlian | Usulan deskripsi |
|---|---|---|
| 01 | Web Dev | Landing page, company profile, dan toko online yang cepat dan responsif. |
| 02 | Design | Desain UI, materi visual, dan identitas brand yang rapi dan konsisten. |
| 03 | Ads | Iklan Meta/Google yang tertarget untuk mendatangkan calon pelanggan. |
| 04 | AI Automation | Otomatisasi pekerjaan berulang (chatbot, alur kerja, laporan) dengan AI. |
| 05 | Researcher | Riset pasar, kompetitor, dan pengguna sebagai dasar keputusan bisnis. |

### 3c. Teks lainnya (karangan saya)

| Data | Draf sekarang (ID) | Status | Lokasi |
|---|---|---|---|
| Kalimat hero | "Saya membangun website yang cepat, rapi, dan membantu bisnis Anda mendapat lebih banyak pelanggan." Masih fokus ke website saja, perlu mencakup 5 keahlian. | ⚠️ TEBAKAN | `hero.lead*`, `hero.leadHl*` |
| Paragraf Tentang Saya | "Saya web developer yang fokus pada frontend…" Perlu mencakup 5 keahlian. | ⚠️ TEBAKAN | `about.body` |
| Judul subbagian keahlian | "Teknologi yang saya gunakan" → mis. "Keahlian saya" | ⚠️ TEBAKAN | `about.skills` |
| Meta description | "Portofolio Ady, Web/Frontend Developer freelance." | ⚠️ TEBAKAN | `index.html` `<head>` |

Semua teks di atas juga punya versi Inggris di `js/main.js` yang perlu disesuaikan.

### 3d. Proyek

| Data | Draf sekarang | Status |
|---|---|---|
| Jumlah proyek | 4 kartu | ⚠️ TEBAKAN (bisa 3–6) |
| Nama proyek | "Nama Proyek 1" … "Nama Proyek 4" | 🔲 PLACEHOLDER |
| Tag proyek | "Landing Page · Tailwind", dll. Sebaiknya memakai nama keahlian (mis. "Ads · Meta") | 🔲 PLACEHOLDER |
| Deskripsi (ID + EN) | "Deskripsi singkat proyek: masalah klien dan hasil yang dicapai." | 🔲 PLACEHOLDER |
| Link Live Demo & GitHub | `#` (tidak semua proyek punya GitHub, mis. Ads/Research) | 🔲 PLACEHOLDER |

### 3e. File

| File | Status | Catatan |
|---|---|---|
| `assets/foto.jpg` | 🔲 PLACEHOLDER (belum ada) | Rasio 16:9 di desktop, 4:3 di HP; wajah di bagian atas. |
| `assets/cv.pdf` | 🔲 PLACEHOLDER (belum ada) | Tombol "Unduh CV" gagal sampai file ini ada. |
| `assets/proyek/proyek-1.jpg` … `proyek-4.jpg` | 🔲 PLACEHOLDER (folder kosong) | Rasio 4:3. |

## 4. Daftar perubahan untuk draf — ✅ SUDAH DITERAPKAN (2026-12-02)

1. Ganti nama tampil `Ady` → `adymndz` di `<title>`, logo navbar, `<h1>` hero, dan footer (2×). `about.title` tetap "Ady".
2. Kota → `Magelang, Indonesia`.
3. `#wa-link` → `https://wa.me/6285800595462`; perbarui `contact.waMessage` (ID & EN).
4. Ganti blok email besar dengan tombol "Kirim Email" (`mailto:adysupra58@gmail.com`), plus kunci i18n baru.
5. Link sosial → `adymndz` (GitHub, LinkedIn `/in/`, Instagram).
6. Chip teknologi → 5 keahlian; `about.skills` → "Keahlian saya" / "What I do".
7. Layanan: 4 item → 5 item ([05] baru), kunci `services.s5.*`.
8. Perbarui `hero.role`, kalimat hero, `about.body`, meta description untuk mencakup 5 keahlian.
9. Kartu proyek: link utama kini berlabel "Lihat Hasil" / "View Result" (`projects.view`); link GitHub hanya ada di kartu 1 dan bersifat opsional. Tag proyek placeholder = nama keahlian (Web Dev, Design, Ads, AI Automation).

Hasil penerapan yang perlu diketahui:
- Teks hero baru: "Saya membantu bisnis Anda tumbuh lewat **website**, **desain**, iklan, otomasi AI, dan riset **yang terukur.**" (⚠️ TEBAKAN; kata oranye mengikuti kerangka lama).
- Pesan WA otomatis: "Halo Ady, saya tertarik bekerja sama untuk sebuah proyek. Boleh diskusi?" (⚠️ TEBAKAN).
- Footer: "© tahun adymndz".
- Nama keahlian (chip dan judul layanan) sama di ID dan EN, tidak diterjemahkan.

## 5. Di luar cakupan (untuk saat ini)

Form kontak, testimoni, FAQ, blog, mode gelap, dan build step (Tailwind CLI).

## 6. Checklist sebelum online

- [ ] Semua baris ⚠️ sudah dicek dan 🔲 sudah diganti.
- [ ] Perubahan di bagian 4 sudah diterapkan.
- [ ] Versi EN di `js/main.js` sudah sesuai dengan teks ID.
- [ ] Tombol WhatsApp, Kirim Email, Unduh CV, dan link sosial sudah dicoba.
- [ ] Tampilan dicek di lebar 375px, 768px, dan 1280px.
