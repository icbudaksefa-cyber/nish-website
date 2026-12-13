// 1. Açılış (Preloader) Koreografisi
const preloader = document.getElementById('preloader');

function runPreloader() {
  document.body.classList.remove('site-ready');
  preloader.classList.remove('hidden-loader', 'active');
  void preloader.offsetWidth; // Reflow tetikle
  preloader.classList.add('active');

  setTimeout(() => {
    preloader.classList.add('hidden-loader');
    document.body.classList.add('site-ready');
  }, 2100);
}

window.addEventListener('DOMContentLoaded', () => {
  runPreloader();
  // Yavaş bağlantılar için güvenlik zamanlayıcısı
  setTimeout(() => {
    preloader.classList.add('hidden-loader');
    document.body.classList.add('site-ready');
  }, 3000);
});

document.getElementById('replay-intro-btn').addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
  runPreloader();
});

// 2. Yapışkan Menü & Paralaks Efekti
const navbar = document.getElementById('navbar');
const heroBg = document.getElementById('hero-bg');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id], footer[id]');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  if (scrollY > 50) {
    navbar.classList.add('bg-[#0B0A09]/95', 'backdrop-blur-md', 'border-[#B69A68]/20');
    navbar.classList.remove('border-transparent');
  } else {
    navbar.classList.remove('bg-[#0B0A09]/95', 'backdrop-blur-md', 'border-[#B69A68]/20');
    navbar.classList.add('border-transparent');
  }

  if (heroBg && scrollY < window.innerHeight) {
    heroBg.style.transform = `scale(1.06) translateY(${scrollY * 0.22}px)`;
  }

  // Aktif bölüm takibi
  let currentId = 'home';
  sections.forEach(sec => {
    const top = sec.offsetTop - 160;
    if (scrollY >= top) {
      currentId = sec.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${currentId}`) {
      link.classList.add('active');
    }
  });
}, { passive: true });

// 3. Mobil Menü Aç/Kapat
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
const iconOpen = document.getElementById('icon-open');
const iconClose = document.getElementById('icon-close');
let menuOpen = false;

function toggleMobileMenu(forceClose = false) {
  menuOpen = forceClose ? false : !menuOpen;
  if (menuOpen) {
    mobileMenu.style.maxHeight = '460px';
    iconOpen.classList.add('hidden');
    iconClose.classList.remove('hidden');
  } else {
    mobileMenu.style.maxHeight = '0px';
    iconOpen.classList.remove('hidden');
    iconClose.classList.add('hidden');
  }
}

mobileBtn.addEventListener('click', () => toggleMobileMenu());
document.querySelectorAll('.mobile-nav-link').forEach(link => {
  link.addEventListener('click', () => toggleMobileMenu(true));
});

// 4. Menü Verileri ve Kategori Filtreleme
const menuItems = [
  // Kahve
  {
    category: 'Kahve',
    name: 'NISH İmza Espresso',
    origin: 'Etiyopya Guji & Brezilya Cerrado',
    price: '165 ₺',
    desc: 'Bitter kakao, kavrulmuş fındık ve koyu vişne notalarıyla kadifemsi gövdeli özel harman.',
    img: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Kahve',
    name: 'V60 Tek Köken Pour-Over',
    origin: 'Kolombiya Huila • Yıkanmış',
    price: '210 ₺',
    desc: 'Bergamot çiçeği, kırmızı erik ve karamelize esmer şeker bitişli berrak el demlemesi.',
    img: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Kahve',
    name: 'Kadife Cortado',
    origin: 'Mikro Köpük & Çift Ristretto',
    price: '185 ₺',
    desc: 'İpeksi dokuda ısıtılmış süt ile dengelenmiş yoğun kavrum çift ristretto.',
    img: 'https://images.unsplash.com/photo-1534778101976-62847782c213?auto=format&fit=crop&w=900&q=85'
  },
  // İmza İçecekler
  {
    category: 'İmza İçecekler',
    name: 'Tütsülenmiş Biberiye Cold Brew',
    origin: '18 Saat Soğuk Demleme',
    price: '240 ₺',
    desc: 'Taze biberiye tütsüsü, kan portakalı kabuğu ve botanik tonik ile servis edilen soğuk demleme.',
    img: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'İmza İçecekler',
    name: 'Safran & Kakuleli Gece İksiri',
    origin: 'Alkolsüz Botanik Seçki',
    price: '255 ₺',
    desc: 'İran safranı infüzyonu, ezilmiş yeşil kakule ve soğuk sıkım nar özü.',
    img: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'İmza İçecekler',
    name: 'Siyah Susamlı Buzlu Latte',
    origin: 'Ev Yapımı Kavrulmuş Susam Ezmesi',
    price: '230 ₺',
    desc: 'Kavrulmuş siyah susam kreması, akçaağaç özü ve çift shot NISH espresso.',
    img: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&w=900&q=85'
  },
  // Kahvaltı
  {
    category: 'Kahvaltı',
    name: 'Trüflü Poşe Yumurta & Brioche',
    origin: 'Ekşi Mayalı Tereyağlı Brioche',
    price: '420 ₺',
    desc: 'Kızarmış brioche üzerinde 63°C poşe yumurta, siyah trüf hollandaise ve yabani mantar sote.',
    img: 'https://images.unsplash.com/photo-1525351484163-7529414342d8?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Kahvaltı',
    name: 'Avokado & İsli Somon Tartine',
    origin: 'Odun Fırını Çavdar Ekmeği',
    price: '460 ₺',
    desc: 'Limon kabuklu avokado ezmesi, soğuk tütsülenmiş somon, kapari çiçeği ve dereotu yağı.',
    img: 'https://images.unsplash.com/photo-1603046891744-1f76eb10aec7?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Kahvaltı',
    name: 'NISH Artizan Sabah Tabağı',
    origin: 'Yerel Üretici Seçkisi',
    price: '510 ₺',
    desc: 'Eski Kars gravyeri, isli Çerkez peyniri, Gemlik siyah zeytin, petek bal ve sıcak simit.',
    img: 'https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=85'
  },
  // Tatlılar
  {
    category: 'Tatlılar',
    name: 'Yanık Bask Cheesecake',
    origin: 'Espresso Karamel Sos Eşliğinde',
    price: '295 ₺',
    desc: 'Akışkan iç dokulu karamelize cheesecake, deniz tuzu kristalleri ve espresso reduksiyonu.',
    img: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Tatlılar',
    name: '%72 Bitter Çikolata & Fındık Ganaj',
    origin: 'Giresun Tombul Fındığı',
    price: '310 ₺',
    desc: 'Kakaolu kıtır taban üzerinde yoğun bitter çikolata ganaj ve kavrulmuş fındık pralini.',
    img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Tatlılar',
    name: 'NISH Tiramisu',
    origin: 'Mascarpone & Tek Köken Espresso',
    price: '285 ₺',
    desc: 'Taze çekilmiş NISH espresso ile ıslatılmış savoiardi ve vanilya çubuklu mascarpone kreması.',
    img: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=900&q=85'
  },
  // Ana Yemekler
  {
    category: 'Ana Yemekler',
    name: 'Ağır Ateşte Dana Kaburga',
    origin: '12 Saat Kemik Suyunda Pişmiş',
    price: '790 ₺',
    desc: 'Közlenmiş kereviz püresi, arpacık soğan glazesi ve espresso-demi glace sos ile.',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Ana Yemekler',
    name: 'Odun Ateşinde Levrek Fileto',
    origin: 'Ege Denizinden Günlük',
    price: '720 ₺',
    desc: 'Rezene konfi, safranlı tereyağı emülsiyonu ve körpe deniz börülcesi eşliğinde.',
    img: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=900&q=85'
  },
  {
    category: 'Ana Yemekler',
    name: 'Yabani Mantarlı Trüf Risotto',
    origin: 'Acquerello Carnaroli Pirinci',
    price: '610 ₺',
    desc: 'Porçini ve kuzu göbeği mantarları, 24 aylık parmesan ve taze siyah trüf dilimleri.',
    img: 'https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=85'
  }
];

const menuGrid = document.getElementById('menu-grid');
const menuTabs = document.querySelectorAll('.menu-tab');

function renderMenu(category) {
  const filtered = menuItems.filter(item => item.category === category);
  menuGrid.innerHTML = filtered.map(item => `
    <article class="group bg-[#0B0A09] border border-[#B69A68]/20 overflow-hidden flex flex-col justify-between transition-all duration-500 hover:border-[#B69A68]/60">
      <div>
        <div class="relative h-64 overflow-hidden">
          <img src="${item.img}" alt="${item.name}" class="w-full h-full object-cover img-zoom brightness-90" />
          <div class="absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-transparent to-transparent opacity-80"></div>
          <span class="absolute top-4 left-4 bg-[#0B0A09]/85 border border-[#B69A68]/30 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#B69A68]">
            ${item.origin}
          </span>
        </div>
        <div class="p-7">
          <div class="flex items-baseline justify-between gap-4 mb-3">
            <h3 class="font-serif text-2xl text-[#F5EFE6] group-hover:text-[#B69A68] transition-colors">${item.name}</h3>
            <span class="font-serif text-xl text-[#D73522] whitespace-nowrap">${item.price}</span>
          </div>
          <p class="text-sm text-[#A89F94] font-light leading-relaxed">${item.desc}</p>
        </div>
      </div>
      <div class="px-7 pb-6 pt-2 flex items-center justify-between border-t border-[#B69A68]/10">
        <span class="text-[10px] uppercase tracking-[0.22em] text-[#E8D9C5]/60">${item.category}</span>
        <a href="#reservation" class="text-[11px] uppercase tracking-[0.2em] text-[#B69A68] hover:text-[#F5EFE6] transition-colors">
          Masa Ayırt &rarr;
        </a>
      </div>
    </article>
  `).join('');
}

menuTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    menuTabs.forEach(t => {
      t.classList.remove('active', 'bg-[#B69A68]', 'text-[#0B0A09]', 'font-medium', 'border-[#B69A68]');
      t.classList.add('border-[#B69A68]/30', 'text-[#E8D9C5]');
    });
    tab.classList.add('active', 'bg-[#B69A68]', 'text-[#0B0A09]', 'font-medium', 'border-[#B69A68]');
    tab.classList.remove('border-[#B69A68]/30', 'text-[#E8D9C5]');
    renderMenu(tab.dataset.category);
  });
});

renderMenu('Kahve');

// 5. NISH Anları Lightbox
const momentsData = [
  {
    tag: '01 • Kavurma Barı',
    title: 'Kadife Dokulu Sabah Espressosu',
    desc: '9 bar basınç altında, 93°C sabit ısıda özütlenen mikro-lot çekirdeklerin fındıksı krema dokusu.',
    img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=85'
  },
  {
    tag: '02 • Ana Salon',
    title: 'Kehribar Işığında Akşam',
    desc: 'Koyu ceviz ahşap yüzeyler, ham taş dokular ve akşam saatlerinde kısılan sıcak aydınlatma mimarisi.',
    img: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1400&q=85'
  },
  {
    tag: '03 • Hassas Demleme',
    title: 'Tek Köken Pour-Over',
    desc: 'Her fincan için sipariş anında öğütülen yüksek rakımlı çekirdeklerin katmanlı aroma profili.',
    img: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?auto=format&fit=crop&w=1400&q=85'
  },
  {
    tag: '04 • Pastane',
    title: 'Bitter Çikolata & Kavrulmuş Fındık',
    desc: 'Kahve tadım notalarını tamamlamak üzere şef pastacımız tarafından günlük hazırlanan artizan tatlılar.',
    img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=1400&q=85'
  },
  {
    tag: '05 • Gastronomi',
    title: 'Odun Ateşinde Dinlendirilmiş Seçki',
    desc: 'Akşam servisinde mevsimsel yerel malzemelerle kurgulanan sıcak tabaklar.',
    img: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=85'
  }
];

const lightboxModal = document.getElementById('lightbox-modal');
document.querySelectorAll('.moment-card').forEach(card => {
  card.addEventListener('click', () => {
    const item = momentsData[Number(card.dataset.lightboxIndex)];
    document.getElementById('lightbox-img').src = item.img;
    document.getElementById('lightbox-tag').textContent = item.tag;
    document.getElementById('lightbox-title').textContent = item.title;
    document.getElementById('lightbox-desc').textContent = item.desc;
    lightboxModal.classList.remove('hidden');
    lightboxModal.classList.add('flex');
  });
});

document.getElementById('lightbox-close').addEventListener('click', () => {
  lightboxModal.classList.add('hidden');
  lightboxModal.classList.remove('flex');
});

lightboxModal.addEventListener('click', (e) => {
  if (e.target === lightboxModal) {
    lightboxModal.classList.add('hidden');
    lightboxModal.classList.remove('flex');
  }
});

// 6. Topluluk Takvimi & Davet Formu
const toggleEventsBtn = document.getElementById('toggle-events-btn');
const eventsDrawer = document.getElementById('events-drawer');
toggleEventsBtn.addEventListener('click', () => {
  const isHidden = eventsDrawer.classList.contains('hidden');
  eventsDrawer.classList.toggle('hidden');
  toggleEventsBtn.textContent = isHidden ? 'Takvimi Gizle' : 'Kış Takvimini Görüntüle';
});

const commForm = document.getElementById('community-form');
const commError = document.getElementById('comm-error');
const commSuccess = document.getElementById('comm-success');

commForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('comm-name').value.trim();
  const email = document.getElementById('comm-email').value.trim();
  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!name || !emailValid) {
    commError.textContent = 'Lütfen adınızı ve geçerli bir e-posta adresini eksiksiz girin.';
    commError.classList.remove('hidden');
    return;
  }
  commError.classList.add('hidden');
  commForm.classList.add('hidden');
  commSuccess.classList.remove('hidden');
});

// 7. Rezervasyon Formu Doğrulama
const resForm = document.getElementById('reservation-form');
const resConfirm = document.getElementById('reservation-confirmation');
const resDateInput = document.getElementById('res-date');

const todayStr = new Date().toISOString().split('T')[0];
resDateInput.setAttribute('min', todayStr);

function setFieldError(id, msg) {
  const el = document.getElementById(id);
  if (msg) {
    el.textContent = msg;
    el.classList.remove('hidden');
  } else {
    el.textContent = '';
    el.classList.add('hidden');
  }
}

resForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('res-name').value.trim();
  const email = document.getElementById('res-email').value.trim();
  const phone = document.getElementById('res-phone').value.trim();
  const guests = document.getElementById('res-guests').value;
  const date = document.getElementById('res-date').value;
  const time = document.getElementById('res-time').value;

  let valid = true;

  if (name.length < 3) {
    setFieldError('err-name', 'Lütfen adınızı ve soyadınızı girin.');
    valid = false;
  } else {
    setFieldError('err-name', '');
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setFieldError('err-email', 'Geçerli bir e-posta adresi girin.');
    valid = false;
  } else {
    setFieldError('err-email', '');
  }

  if (phone.replace(/\D/g, '').length < 10) {
    setFieldError('err-phone', 'Geçerli bir telefon numarası girin.');
    valid = false;
  } else {
    setFieldError('err-phone', '');
  }

  if (!guests) {
    setFieldError('err-guests', 'Lütfen misafir sayısını seçin.');
    valid = false;
  } else {
    setFieldError('err-guests', '');
  }

  if (!date) {
    setFieldError('err-date', 'Lütfen bir rezervasyon tarihi seçin.');
    valid = false;
  } else {
    setFieldError('err-date', '');
  }

  if (!time) {
    setFieldError('err-time', 'Lütfen bir saat aralığı seçin.');
    valid = false;
  } else {
    setFieldError('err-time', '');
  }

  if (!valid) return;

  const refCode = 'NISH-' + Math.floor(100000 + Math.random() * 900000);
  document.getElementById('confirmation-summary').textContent =
    `Sayın ${name}, ${date} tarihinde (${time}) ${guests} için masa talebiniz alınmıştır. Onay detayları ${email} adresine iletilecektir.`;
  document.getElementById('confirmation-code').textContent = refCode;

  resForm.classList.add('hidden');
  resConfirm.classList.remove('hidden');
});

document.getElementById('new-reservation-btn').addEventListener('click', () => {
  resForm.reset();
  resConfirm.classList.add('hidden');
  resForm.classList.remove('hidden');
});

// 8. Kaydırma Animasyonu Gözlemcisi
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal-on-scroll').forEach(el => observer.observe(el));
