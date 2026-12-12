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

    'hero.title': 'Halo, saya Ady',
    // TEBAKAN: kalimat hero
    'hero.role': 'Web Developer &amp;<br />UI/UX Designer',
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
    // TEBAKAN: judul & paragraf Tentang Saya
    'about.title': 'Apa yang saya tawarkan.',
    'about.body': 'Saya web developer dan desainer UI/UX yang membantu UMKM, sekolah, dan institusi tampil profesional secara online. Saya mengerjakan website dari desain hingga SEO, merancang antarmuka dan materi visual, serta mengotomasi pekerjaan berulang dengan AI.',
    'about.skillDesign': 'Desain',
    'about.skillAi': 'AI &amp; Riset',
    'about.chipGraphic': 'Desain Grafis',
    'about.chipAutomation': 'Otomasi dengan AI',
    // Label tiga angka (angkanya ada di index.html)
    'about.stat1': 'Tahun pengalaman',
    'about.stat2': 'Proyek selesai',
    'about.stat3': 'Klien terbantu',
    'about.cv': 'Unduh CV',

    'projects.title': 'Proyek Pilihan',
    'projects.subtitle': 'Beberapa pekerjaan yang pernah saya tangani, masing-masing dengan tantangan dan solusinya sendiri.',
    'projects.view': 'Lihat Hasil',
    // TEBAKAN: deskripsi enam proyek (belum dikonfirmasi pengguna)
    'projects.p1': 'Situs resmi sebuah fakultas untuk menyampaikan informasi program studi, berita, dan pendaftaran mahasiswa baru.',
    'projects.p2': 'Rancangan antarmuka aplikasi perbankan di ponsel, dari beranda dan pindai QR sampai halaman pembayaran.',
    'projects.p3': 'Website untuk Digitaka yang menampilkan profil dan layanannya dengan tampilan rapi dan responsif.',
    'projects.p4': 'Riset deteksi hilal otomatis dengan Phase Stretch Transform dan Morphological Arc Filtering, dirangkum dalam poster ilmiah.',
    'projects.p5': 'Rancangan antarmuka (UI/UX) situs properti, dari beranda dan pencarian sampai daftar listing.',
    'projects.p6': 'Desain sampul Book of Abstract untuk Borobudur International Symposium ke-7 (2025).',

    'services.title': 'Layanan',
    'services.subtitle': 'Apa yang bisa saya bantu untuk bisnis Anda.',
    // TEBAKAN: semua deskripsi layanan
    'services.s1.title': 'Web Dev',
    'services.s1.body': 'Company profile, landing page, toko online, dan sistem web, dari desain hingga SEO.',
    'services.s2.title': 'Design',
    'services.s2.body': 'UI/UX web dan aplikasi, branding, serta desain grafis untuk publikasi.',
    'services.s3.title': 'Ads',
    'services.s3.body': 'Iklan Meta/Google yang tertarget untuk mendatangkan calon pelanggan.',
    'services.s4.title': 'AI Automation',
    'services.s4.body': 'Otomatisasi pekerjaan berulang (chatbot, alur kerja, laporan) dengan AI.',
    'services.s5.title': 'Researcher',
    'services.s5.body': 'Riset pengolahan citra digital dan computer vision.',

    'contact.title1': 'Punya proyek?',
    'contact.title2': 'Mari bicara.',
    // TEBAKAN: waktu balas
    'contact.body': 'Ceritakan kebutuhan Anda. Saya biasanya membalas dalam 1×24 jam.',
    'contact.wa': 'Chat via WhatsApp',
    'contact.email': 'Kirim Email',
    // TEBAKAN: pesan WA otomatis
    'contact.waMessage': 'Halo Ady, saya tertarik bekerja sama untuk sebuah proyek. Boleh diskusi?',

    'footer.rights': 'Hak cipta dilindungi.',
    'footer.builtWith': 'Dibangun dengan',
    // TEBAKAN: daftar teknologi belum dikonfirmasi pengguna
    'footer.builtUsing': 'menggunakan HTML, Tailwind CSS &amp; JavaScript.',  },

  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.cta': 'Contact',

    'hero.role': 'Web Developer &amp;<br />UI/UX Designer',
    'hero.title': "Hi, I'm Ady",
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
    'about.title': 'What I offer.',
    'about.body': 'I am a web developer and UI/UX designer who helps small businesses, schools, and institutions look professional online. I build websites from design through SEO, create interfaces and visual materials, and automate repetitive work with AI.',
    'about.skillDesign': 'Design',
    'about.skillAi': 'AI &amp; Research',
    'about.chipGraphic': 'Graphic Design',
    'about.chipAutomation': 'AI Automation',
    'about.stat1': 'Years of experience',
    'about.stat2': 'Projects completed',
    'about.stat3': 'Clients helped',
    'about.cv': 'Download CV',

    'projects.title': 'Selected Works',
    'projects.subtitle': 'A few pieces of work I have handled, each with its own challenge and solution.',
    'projects.view': 'View Result',
    'projects.p1': 'The official website of a university faculty, presenting study programs, news, and new student registration.',
    'projects.p2': 'A mobile banking app interface design, from the home screen and QR scan to the payment page.',
    'projects.p3': 'A website for Digitaka presenting its profile and services in a clean, responsive layout.',
    'projects.p4': 'Research on automatic crescent moon (hilal) detection using Phase Stretch Transform and Morphological Arc Filtering, summarized in a scientific poster.',
    'projects.p5': 'A UI/UX design for a property website, from the homepage and search to the listing cards.',
    'projects.p6': 'Cover design for the Book of Abstract of the 7th Borobudur International Symposium (2025).',

    'services.title': 'Services',
    'services.subtitle': 'How I can help your business.',
    'services.s1.title': 'Web Dev',
    'services.s1.body': 'Company profiles, landing pages, online stores, and web systems, from design through SEO.',
    'services.s2.title': 'Design',
    'services.s2.body': 'Web and app UI/UX, branding, and graphic design for publications.',
    'services.s3.title': 'Ads',
    'services.s3.body': 'Targeted Meta/Google ads that bring in potential customers.',
    'services.s4.title': 'AI Automation',
    'services.s4.body': 'Automating repetitive work (chatbots, workflows, reports) with AI.',
    'services.s5.title': 'Researcher',
    'services.s5.body': 'Research in digital image processing and computer vision.',

    'contact.title1': 'Have a project?',
    'contact.title2': "Let's talk.",
    'contact.body': 'Tell me what you need. I usually reply within 24 hours.',
    'contact.wa': 'Chat on WhatsApp',
    'contact.email': 'Send Email',
    'contact.waMessage': "Hi Ady, I'm interested in working together on a project. Can we talk?",

    'footer.rights': 'All rights reserved.',
    'footer.builtWith': 'Built with',
    'footer.builtUsing': 'using HTML, Tailwind CSS &amp; JavaScript.',  },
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
    btn.classList.toggle('dark:bg-neutral-100', active);
    btn.classList.toggle('dark:text-neutral-900', active);
    btn.classList.toggle('text-neutral-500', !active);
    btn.classList.toggle('dark:text-neutral-400', !active);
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

// ===== Mode gelap =====
// Class `dark` awal sudah dipasang skrip di <head> (bawaan terang).
const THEME_KEY = 'theme';
const themeBtn = document.getElementById('theme-btn');
const root = document.documentElement;

function setTheme(theme) {
  const dark = theme === 'dark';
  root.classList.toggle('dark', dark);
  themeBtn.setAttribute('aria-pressed', String(dark));
  try { localStorage.setItem(THEME_KEY, dark ? 'dark' : 'light'); } catch (e) { /* mode privat: abaikan */ }
}

themeBtn.setAttribute('aria-pressed', String(root.classList.contains('dark')));
themeBtn.addEventListener('click', () => setTheme(root.classList.contains('dark') ? 'light' : 'dark'));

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
