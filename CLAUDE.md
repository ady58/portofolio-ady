# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Ringkasan

Website portofolio satu halaman milik **Ady** (nama tampil **adymndz**) untuk menarik klien freelance. Isinya HTML statis + Tailwind lewat CDN. **Tidak ada build, package manager, linter, maupun test.**

- **Menjalankan:** buka `index.html` di browser, atau pakai Live Server di VS Code.
- **Cek sintaks JS:** `node --check js/main.js`

## Aturan kerja

- **`docs/spec.md` adalah sumber kebenaran untuk konten.** Di sana setiap data ditandai ✅ FINAL / ⚠️ TEBAKAN / 🔲 PLACEHOLDER. Kalau draf berbeda dengan spec, spec yang benar. Teks usulan yang belum dikonfirmasi diberi komentar `TEBAKAN` di `js/main.js`; hapus komentarnya setelah pengguna menyetujui teksnya.
- Jangan mengarang data pribadi (nama, kota, kontak, proyek). Tanyakan dulu sebelum menulis kode bila ada yang belum jelas. Setiap teks baru yang merupakan tebakan dicatat di spec sebagai ⚠️.
- Bahasa komunikasi dengan pengguna: Bahasa Indonesia.
- `referensi/` berisi gambar desain acuan, jangan diubah. Gaya utama mengikuti `referensi/095afb6641248d7e6636964d2c326468.webp` (Miller Smith).

## Arsitektur

- `index.html`: seluruh markup dan konfigurasi Tailwind (`tailwind.config` di `<script>` dalam `<head>`), ditambah sedikit CSS kustom di `<style>` (`.hero-title`, `.giant`).
- `js/main.js`: toggle bahasa, menu mobile, tahun footer.
- `assets/`: `foto.jpg` (foto profil), `cv.pdf`, dan gambar proyek di `proyek/`.

### Dua bahasa (i18n)

- Setiap teks yang bisa diterjemahkan diberi `data-i18n="kunci"` di `index.html`. Isinya ada di objek `translations.id` dan `translations.en` di `js/main.js`.
- **Setiap kunci baru wajib ditambah di `id` dan `en`.** Teks awal di HTML harus sama dengan nilai `id`, karena itu yang tampil sebelum JS jalan.
- Nilai dipasang lewat `innerHTML`, jadi boleh berisi HTML sederhana (`<br />`, `&amp;`).
- `setLanguage()` juga mengganti `<html lang>`, menyusun ulang `?text=` di `#wa-link` dari `contact.waMessage`, dan menyimpan pilihan di `localStorage` (kunci `lang`). Bawaannya `id`.
- Nama, kota, tag proyek, URL, dan nama keahlian ditulis langsung di HTML (tidak diterjemahkan).
- Cek cepat kunci yang hilang: bandingkan semua `data-i18n` di `index.html` dengan kunci di kedua kamus.

## Aturan desain

**Warna**
- Latar `white`; teks utama `neutral-900`; teks sekunder `neutral-500` / `neutral-600`; label redup `neutral-400`; garis `neutral-100` (pemisah section) / `neutral-200` (chip, daftar layanan).
- Aksen `accent` `#F97316`, hover `accent-dark` `#EA580C`, `accent-soft` `#FFF1E6`. Semuanya didefinisikan di `tailwind.config`.
- Oranye **hanya untuk aksen**: tombol CTA, kata kunci di kalimat hero, hover judul/link, titik status, panah serong (SVG seukuran teks, bukan karakter `↗`), titik setelah nama. Jangan dipakai untuk blok/latar besar.
- Tombol sekunder hitam `bg-neutral-900` → hover `neutral-700` (atau `accent` di CTA kontak).

**Mode gelap**
- `darkMode: 'class'`; bawaan terang. Skrip di `<head>` memasang class `dark` dari `localStorage` (kunci `theme`), tombol `#theme-btn` ditangani `setTheme()` di `js/main.js`.
- Setiap elemen berwarna baru wajib punya varian `dark:`: latar `neutral-950`, teks `neutral-100`, sekunder `neutral-400`, redup `neutral-500`, garis `neutral-900` (section) / `neutral-800` (chip, daftar). Tombol hitam berbalik: `dark:bg-neutral-100 dark:text-neutral-900`.
- Varian `dark:` warna menimpa `hover:` biasa, jadi sertakan juga `dark:hover:`.

**Font**
- Inter 400/500/600/700 dari Google Fonts (`font-sans`).
- Judul: `font-semibold tracking-tight`. Judul section: `text-4xl md:text-6xl`. Judul hero: `.hero-title` → `clamp(2.75rem, 11vw, 9.5rem)`. Nama raksasa di footer: `.giant` → `clamp(3.5rem, 15vw, 13rem)`, line-height `.85`, letter-spacing `-0.05em`.
- Label kecil: `text-xs`/`text-sm`, `uppercase tracking-wider` untuk subjudul.

**Spacing & layout**
- Kontainer: `mx-auto max-w-6xl px-5`. Section: `py-24` + `border-t border-neutral-100`; anchor diberi `scroll-mt-20` karena navbar sticky.
- Hero berlatar garis grid gaya Swiss: 4 kolom, garis tipis, `aria-hidden`, di belakang teks (`-z-10`).
- Mobile dulu; 2 kolom di `md:`. Kartu proyek ganjil-genap berselang (`md:mt-24` di kolom kanan).
- Tombol: `rounded-full px-6 py-3 text-sm font-semibold`. Chip: `rounded-full border border-neutral-200 px-4 py-1.5`.
- Gambar: foto 16:9 (4:3 di HP), proyek 4:3; hover `group-hover:scale-105`.

**Pola**
- Penomoran `[01]`, `[02]`, … (abu, oranye saat hover); kicker `[ Tentang Saya ]` berwarna oranye.
