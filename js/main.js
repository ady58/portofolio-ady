// ===== Kamus dua bahasa =====
// Kunci harus sama dengan atribut data-i18n di index.html.
// Nilai boleh berisi HTML sederhana (mis. <br />).
const translations = {
  id: {
    'nav.about': 'Tentang',
    'nav.projects': 'Proyek',
    'nav.services': 'Layanan',
    'nav.contact': 'Kontak',
    'nav.cta': 'Hubungi',

    'hero.role': 'Web &amp; Frontend<br />Developer',
    'hero.basedIn': 'Berbasis di',
    'hero.available': 'Tersedia',
    'hero.forProjects': 'untuk proyek baru',
    'hero.lead1': 'Saya membangun website yang',
    'hero.leadHl1': 'cepat',
    'hero.leadHl2': 'rapi',
    'hero.lead2': 'dan membantu bisnis Anda',
    'hero.leadHl3': 'mendapat lebih banyak pelanggan.',

    'about.kicker': '[ Tentang Saya ]',
    'about.title': 'Halo, saya Ady.',
    'about.body': 'Saya web developer yang fokus pada frontend: mengubah desain menjadi website yang responsif, mudah diakses, dan cepat dimuat. Saya senang bekerja langsung dengan pemilik usaha, dari ide awal hingga website online.',
    'about.skills': 'Teknologi yang saya gunakan',
    'about.cv': 'Unduh CV',

    'projects.title': 'Proyek Pilihan',
    'projects.subtitle': 'Beberapa website yang pernah saya bangun, masing-masing dengan tantangan dan solusinya sendiri.',
    'projects.p1': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',
    'projects.p2': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',
    'projects.p3': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',
    'projects.p4': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',

    'services.title': 'Layanan',
    'services.subtitle': 'Apa yang bisa saya bantu untuk bisnis Anda.',
    'services.s1.title': 'Landing Page',
    'services.s1.body': 'Satu halaman yang fokus menjual satu produk atau layanan, dengan ajakan bertindak yang jelas.',
    'services.s2.title': 'Company Profile',
    'services.s2.body': 'Website profil usaha yang profesional agar calon pelanggan lebih percaya.',
    'services.s3.title': 'Website Toko',
    'services.s3.body': 'Katalog produk dengan pemesanan lewat WhatsApp atau keranjang belanja sederhana.',
    'services.s4.title': 'Perbaikan &amp; Optimasi',
    'services.s4.body': 'Membuat website lama lebih cepat, responsif di HP, dan lebih mudah ditemukan di Google.',

    'contact.title1': 'Punya proyek?',
    'contact.title2': 'Mari bicara.',
    'contact.body': 'Ceritakan kebutuhan Anda. Saya biasanya membalas dalam 1×24 jam.',
    'contact.wa': 'Chat via WhatsApp',
    'contact.waMessage': 'Halo Ady, saya tertarik membuat website. Boleh diskusi?',

    'footer.rights': 'Hak cipta dilindungi.',
    'footer.built': 'Dibuat dengan HTML &amp; Tailwind CSS.',
  },

  en: {
    'nav.about': 'About',
    'nav.projects': 'Projects',
    'nav.services': 'Services',
    'nav.contact': 'Contact',
    'nav.cta': 'Contact',

    'hero.role': 'Web &amp; Frontend<br />Developer',
    'hero.basedIn': 'Based in',
    'hero.available': 'Available',
    'hero.forProjects': 'for new projects',
    'hero.lead1': 'I build websites that are',
    'hero.leadHl1': 'fast',
    'hero.leadHl2': 'clean',
    'hero.lead2': 'and help your business',
    'hero.leadHl3': 'win more customers.',

    'about.kicker': '[ About Me ]',
    'about.title': "Hi, I'm Ady.",
    'about.body': 'I am a web developer focused on the frontend: turning designs into websites that are responsive, accessible, and fast to load. I enjoy working directly with business owners, from the first idea to a live website.',
    'about.skills': 'Technologies I use',
    'about.cv': 'Download CV',

    'projects.title': 'Selected Works',
    'projects.subtitle': 'A few websites I have built, each with its own challenge and solution.',
    'projects.p1': 'Short project description: the client’s problem and the result.',
    'projects.p2': 'Short project description: the client’s problem and the result.',
    'projects.p3': 'Short project description: the client’s problem and the result.',
    'projects.p4': 'Short project description: the client’s problem and the result.',

    'services.title': 'Services',
    'services.subtitle': 'How I can help your business.',
    'services.s1.title': 'Landing Page',
    'services.s1.body': 'A single page focused on selling one product or service, with a clear call to action.',
    'services.s2.title': 'Company Profile',
    'services.s2.body': 'A professional business website that builds trust with potential customers.',
    'services.s3.title': 'Online Store',
    'services.s3.body': 'A product catalog with ordering via WhatsApp or a simple shopping cart.',
    'services.s4.title': 'Fixes &amp; Optimization',
    'services.s4.body': 'Making older websites faster, mobile-friendly, and easier to find on Google.',

    'contact.title1': 'Have a project?',
    'contact.title2': "Let's talk.",
    'contact.body': 'Tell me what you need. I usually reply within 24 hours.',
    'contact.wa': 'Chat on WhatsApp',
    'contact.waMessage': "Hi Ady, I'm interested in building a website. Can we talk?",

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
