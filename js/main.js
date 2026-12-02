// ===== Kamus dua bahasa =====
// Kunci harus sama dengan atribut data-i18n di index.html.
// Nilai boleh berisi HTML sederhana (mis. <br />).
// Tanda "TEBAKAN" = teks usulan Claude yang belum dikonfirmasi (lihat docs/spec.md).
const translations = {
  id: {
    'nav.about': 'Tentang',
    'nav.projects': 'Proyek',
    'nav.services': 'Layanan',
    'nav.contact': 'Kontak',
    'nav.cta': 'Hubungi',

    // TEBAKAN: peran & kalimat hero
    'hero.role': 'Web Developer &amp;<br />Digital Specialist',
    'hero.basedIn': 'Berbasis di',
    'hero.available': 'Tersedia',
    'hero.forProjects': 'untuk proyek baru',
    'hero.lead1': 'Saya membuat',
    'hero.leadHl1': 'website',
    'hero.lead2': 'dan',
    'hero.leadHl2': 'desain',
    'hero.lead3': 'yang membuat bisnis Anda tampil profesional dan dipercaya.',
    // TEBAKAN: teks tombol hero
    'hero.ctaProjects': 'Lihat Proyek',
    'hero.ctaContact': 'Hubungi Saya',

    'about.kicker': '[ Tentang Saya ]',
    'about.title': 'Halo, saya Ady.',
    // TEBAKAN: paragraf Tentang Saya (fakta dari pengguna: staf Humas & Protokoler UNIMMA, lulusan S2 Informatika UAD)
    'about.body': 'Saya staf Humas &amp; Protokoler di UNIMMA dan lulusan S2 Informatika UAD. Sehari-hari saya terbiasa menyampaikan pesan dengan jelas kepada banyak orang, dan latar belakang informatika membuat saya bisa mewujudkannya sebagai produk digital. Perpaduan itu yang saya bawa ke setiap proyek klien.',
    // TEBAKAN: label tiga angka (angkanya ada di index.html)
    'about.stat1': 'Tahun pengalaman',
    'about.stat2': 'Proyek selesai',
    'about.stat3': 'Klien terbantu',
    'about.cv': 'Unduh CV',

    'projects.title': 'Proyek Pilihan',
    'projects.subtitle': 'Beberapa pekerjaan yang pernah saya tangani, masing-masing dengan tantangan dan solusinya sendiri.',
    'projects.view': 'Lihat Hasil',
    // TEBAKAN: deskripsi enam proyek (belum dikonfirmasi pengguna)
    'projects.p1': 'Situs resmi Fakultas Agama Islam UNIMMA untuk menyampaikan informasi program studi, berita, dan pendaftaran mahasiswa baru.',
    'projects.p2': 'Sistem e-tiket untuk Jalan Sehat Milad 62 UNIMMA, lengkap dengan kode QR untuk penukaran kaos dan kupon.',
    'projects.p3': 'Website untuk Digitaka yang menampilkan profil dan layanannya dengan tampilan rapi dan responsif.',
    'projects.p4': 'Riset deteksi hilal otomatis dengan Phase Stretch Transform dan Morphological Arc Filtering, dirangkum dalam poster ilmiah.',
    'projects.p5': 'Rancangan antarmuka (UI/UX) situs properti, dari beranda dan pencarian sampai daftar listing.',
    'projects.p6': 'Desain sampul Book of Abstract untuk Borobudur International Symposium ke-7 (2025).',

    'services.title': 'Layanan',
    'services.subtitle': 'Apa yang bisa saya bantu untuk bisnis Anda.',
    // TEBAKAN: semua deskripsi layanan
    'services.s1.title': 'Web Dev',
    'services.s1.body': 'Landing page, company profile, dan toko online yang cepat dan responsif.',
    'services.s2.title': 'Design',
    'services.s2.body': 'Desain UI, materi visual, dan identitas brand yang rapi dan konsisten.',
    'services.s3.title': 'Ads',
    'services.s3.body': 'Iklan Meta/Google yang tertarget untuk mendatangkan calon pelanggan.',
    'services.s4.title': 'AI Automation',
    'services.s4.body': 'Otomatisasi pekerjaan berulang (chatbot, alur kerja, laporan) dengan AI.',
    'services.s5.title': 'Researcher',
    'services.s5.body': 'Riset pasar, kompetitor, dan pengguna sebagai dasar keputusan bisnis.',

    'contact.title1': 'Punya proyek?',
    'contact.title2': 'Mari bicara.',
    // TEBAKAN: waktu balas
    'contact.body': 'Ceritakan kebutuhan Anda. Saya biasanya membalas dalam 1×24 jam.',
    'contact.wa': 'Chat via WhatsApp',
    'contact.email': 'Kirim Email',
    // TEBAKAN: pesan WA otomatis
    'contact.waMessage': 'Halo Ady, saya tertarik bekerja sama untuk sebuah proyek. Boleh diskusi?',

    'footer.rights': 'Hak cipta dilindungi.',
    'footer.built': 'Dibuat dengan HTML &amp; Tailwind CSS.',
  },

  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.cta': 'Contact',

    'hero.role': 'Web Developer &amp;<br />Digital Specialist',
    'hero.basedIn': 'Based in',
    'hero.available': 'Available',
    'hero.forProjects': 'for new projects',
    'hero.lead1': 'I build',
    'hero.leadHl1': 'websites',
    'hero.lead2': 'and',
    'hero.leadHl2': 'designs',
    'hero.lead3': 'that make your business look professional and trustworthy.',
    'hero.ctaProjects': 'View Projects',
    'hero.ctaContact': 'Contact Me',

    'about.kicker': '[ About Me ]',
    'about.title': "Hi, I'm Ady.",
    'about.body': 'I work as a Public Relations &amp; Protocol staff member at UNIMMA and hold a Master’s degree in Informatics from UAD. Day to day I communicate clearly with many people, and my informatics background lets me turn that into digital products. That combination is what I bring to every client project.',
    'about.stat1': 'Years of experience',
    'about.stat2': 'Projects completed',
    'about.stat3': 'Clients helped',
    'about.cv': 'Download CV',

    'projects.title': 'Selected Works',
    'projects.subtitle': 'A few pieces of work I have handled, each with its own challenge and solution.',
    'projects.view': 'View Result',
    'projects.p1': 'The official website of UNIMMA’s Faculty of Islamic Studies, presenting study programs, news, and new student registration.',
    'projects.p2': 'An e-ticket system for the UNIMMA 62nd Anniversary Fun Walk, with a QR code for redeeming shirts and coupons.',
    'projects.p3': 'A website for Digitaka presenting its profile and services in a clean, responsive layout.',
    'projects.p4': 'Research on automatic crescent moon (hilal) detection using Phase Stretch Transform and Morphological Arc Filtering, summarized in a scientific poster.',
    'projects.p5': 'A UI/UX design for a property website, from the homepage and search to the listing cards.',
    'projects.p6': 'Cover design for the Book of Abstract of the 7th Borobudur International Symposium (2025).',

    'services.title': 'Services',
    'services.subtitle': 'How I can help your business.',
    'services.s1.title': 'Web Dev',
    'services.s1.body': 'Landing pages, company profiles, and online stores that are fast and responsive.',
    'services.s2.title': 'Design',
    'services.s2.body': 'UI design, visual materials, and brand identity that feel clean and consistent.',
    'services.s3.title': 'Ads',
    'services.s3.body': 'Targeted Meta/Google ads that bring in potential customers.',
    'services.s4.title': 'AI Automation',
    'services.s4.body': 'Automating repetitive work (chatbots, workflows, reports) with AI.',
    'services.s5.title': 'Researcher',
    'services.s5.body': 'Market, competitor, and user research as a basis for business decisions.',

    'contact.title1': 'Have a project?',
    'contact.title2': "Let's talk.",
    'contact.body': 'Tell me what you need. I usually reply within 24 hours.',
    'contact.wa': 'Chat on WhatsApp',
    'contact.email': 'Send Email',
    'contact.waMessage': "Hi Ady, I'm interested in working together on a project. Can we talk?",

    'footer.rights': 'All rights reserved.',
    'footer.built': 'Built with HTML &amp; Tailwind CSS.',
  },
};

const STORAGE_KEY = 'lang';

function setLanguage(lang) {
  const dict = translations[lang] || translations.id;

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const value = dict[el.dataset.i18n];
    if (value !== undefined) el.innerHTML = value;
  });

  document.documentElement.lang = lang;

  // Pesan WhatsApp mengikuti bahasa
  const wa = document.getElementById('wa-link');
  if (wa) {
    const base = wa.href.split('?')[0];
    wa.href = `${base}?text=${encodeURIComponent(dict['contact.waMessage'])}`;
  }

  // Tampilan tombol aktif
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    const active = btn.dataset.langBtn === lang;
    btn.classList.toggle('bg-neutral-900', active);
    btn.classList.toggle('text-white', active);
    btn.classList.toggle('text-neutral-500', !active);
    btn.setAttribute('aria-pressed', String(active));
  });

  try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) { /* mode privat: abaikan */ }
}

// ===== Inisialisasi =====
let saved = null;
try { saved = localStorage.getItem(STORAGE_KEY); } catch (e) { /* abaikan */ }
setLanguage(saved === 'en' ? 'en' : 'id');

document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => setLanguage(btn.dataset.langBtn));
});

// Menu mobile
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});
mobileMenu.querySelectorAll('a').forEach((a) =>
  a.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn.setAttribute('aria-expanded', 'false');
  })
);

// Tahun di footer
document.getElementById('year').textContent = new Date().getFullYear();
