# NISH — Kahveden Fazlası | Çağdaş Kahve Evi & Gastronomi

NISH, nitelikli mikro-lot kahve kavurma kültürünü akşam gastronomisiyle birleştiren konsept mekan için tasarlanmış; koyu, sıcak ve mimari estetiğe sahip tek sayfalık (SPA) web arayüzüdür.

## Öne Çıkan Özellikler

* **Açılış Koreografisi (Preloader):** Özel tipografi ve çizgi animasyonlu giriş ekranı; sayfa altbilgisinden (footer) tekrar oynatılabilir.
* **Paralaks Hero & Yapışkan Navigasyon:** Kaydırma konumuna göre bulanıklaşan üst menü, aktif bölüm takibi, mobil çekmece menü ve paralaks arka plan geçişi.
* **Dinamik Mevsimsel Menü:** *Kahve, İmza İçecekler, Kahvaltı, Tatlılar* ve *Ana Yemekler* kategorileri arasında anlık filtreleme.
* **NISH Anları (Editorial Galeri & Lightbox):** Asimetrik dergi düzeninde galeri ve tıklanabilir tam ekran görsel inceleme penceresi.
* **NISH Çevresi (Topluluk & Etkinlik Takvimi):** Açılır/kapanır kış tadım takvimi ve doğrulamalı davetiye talep formu.
* **İnteraktif Masa Rezervasyonu:** Tarih kısıtlamalı, misafir sayısı ve saat aralığı seçmeli, istemci taraflı form doğrulamalı ve otomatik referans kodu (`NISH-XXXXXX`) üreten rezervasyon modülü.

## Kullanılan Teknolojiler

* **HTML5** — Semantik sayfa yapısı
* **Tailwind CSS (CDN)** — Özel renk paleti (`#0B0A09`, `#171412`, `#38251F`, `#E8D9C5`, `#B69A68`, `#D73522`) ve duyarlı (responsive) ızgara sistemi
* **CSS3 (`style.css`)** — Özel kaydırma çubuğu, preloader geçişleri, görsel yakınlaştırma (zoom) ve `IntersectionObserver` animasyon stilleri
* **Vanilla JavaScript (`script.js`)** — DOM manipülasyonu, dinamik menü render motoru, lightbox kontrolü ve form doğrulama mantığı
* **Google Fonts** — *Cormorant Garamond* (Serif) & *DM Sans* (Sans-serif)

## Klasör Yapısı

```text
├── index.html   # Ana sayfa iskeleti ve tüm bölümler
├── style.css    # Özel animasyonlar, geçişler ve tipografi kuralları
├── script.js    # Etkileşimler, menü verileri, lightbox ve form doğrulama
└── README.md    # Proje dokümantasyonu
