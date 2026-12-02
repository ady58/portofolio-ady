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
    'hero.lead1': 'Saya membantu bisnis Anda tumbuh lewat',
    'hero.leadHl1': 'website',
    'hero.leadHl2': 'desain',
    'hero.lead2': 'iklan, otomasi AI, dan riset',
    'hero.leadHl3': 'yang terukur.',

    'about.kicker': '[ Tentang Saya ]',
    'about.title': 'Halo, saya Ady.',
    // TEBAKAN: paragraf Tentang Saya
    'about.body': 'Saya membantu pemilik usaha membangun kehadiran digital: dari website dan desain, iklan, hingga otomasi AI dan riset. Saya senang bekerja langsung dengan klien, dari ide awal sampai hasil yang bisa diukur.',
    'about.skills': 'Keahlian saya',
    'about.cv': 'Unduh CV',

    'projects.title': 'Proyek Pilihan',
    'projects.subtitle': 'Beberapa pekerjaan yang pernah saya tangani, masing-masing dengan tantangan dan solusinya sendiri.',
    'projects.view': 'Lihat Hasil',
    'projects.p1': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',
    'projects.p2': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',
    'projects.p3': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',
    'projects.p4': 'Deskripsi singkat proyek: masalah klien dan hasil yang dicapai.',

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
    'hero.lead1': 'I help your business grow through',
    'hero.leadHl1': 'web',
    'hero.leadHl2': 'design',
    'hero.lead2': 'ads, AI automation, and research',
    'hero.leadHl3': 'you can measure.',

    'about.kicker': '[ About Me ]',
    'about.title': "Hi, I'm Ady.",
    'about.body': 'I help business owners build their digital presence: from websites and design to ads, AI automation, and research. I enjoy working directly with clients, from the first idea to results you can measure.',
    'about.skills': 'What I do',
    'about.cv': 'Download CV',

    'projects.title': 'Selected Works',
    'projects.subtitle': 'A few pieces of work I have handled, each with its own challenge and solution.',
    'projects.view': 'View Result',
    'projects.p1': 'Short project description: the client’s problem and the result.',
    'projects.p2': 'Short project description: the client’s problem and the result.',
    'projects.p3': 'Short project description: the client’s problem and the result.',
    'projects.p4': 'Short project description: the client’s problem and the result.',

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
