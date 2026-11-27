/* Kont Technology — shared data + EN/TR switching */
window.KONT = (function () {
  var APPS = [
    { id: 'bubblelevel', type: 'app', color: '#44d389', play: 'com.kont.bubblelevel',
      name: { en: 'Bubble Level: Spirit Level', tr: 'Su Terazisi' },
      short: { en: 'Level surfaces and measure angles.', tr: 'Yüzeyleri dengeleyin, açıları ölçün.' } },
    { id: 'compass', type: 'app', color: '#e1a143', play: 'com.kont.compass',
      name: { en: 'Compass: Digital Compass', tr: 'Pusula' },
      short: { en: 'A clean compass with a clear heading.', tr: 'Net yön gösteren sade bir pusula.' } },
    { id: 'soundmeter', type: 'app', color: '#eb4445', play: 'com.kont.soundmeter',
      name: { en: 'Sound Meter: Decibel Meter', tr: 'Desibel Ölçer' },
      short: { en: 'Measure noise levels in decibels.', tr: 'Gürültü seviyesini desibel olarak ölçün.' } },
    { id: 'pdftools', type: 'app', color: '#2d5c8b', play: 'com.kont.pdftools',
      name: { en: 'PDF Tools: Merge, Sign, Split', tr: 'PDF Araçları: Birleştir, Böl' },
      short: { en: 'PDF reader and toolkit. Fully offline, no watermark.', tr: 'PDF okuyucu ve araç kutusu. Çevrimdışı, filigransız.' } },
    { id: 'qibla', type: 'app', color: '#bda74e', play: 'com.kont.qibla',
      name: { en: 'Qibla Compass: Qibla Finder', tr: 'Kıble Pusulası' },
      short: { en: 'Find the Qibla without location permission.', tr: 'Konum izni olmadan kıbleyi bulun.' } },
    { id: 'tuner', type: 'app', color: '#e3a32f', play: 'com.kont.tuner',
      name: { en: 'Tuner & Metronome: Guitar', tr: 'Akort ve Metronom: Bağlama' },
      short: { en: 'Guitar, bass, ukulele and saz tuner plus a metronome.', tr: 'Bağlama, gitar, ud, keman akordu ve metronom.' } },
    { id: 'tasbih', type: 'app', color: '#deb561', play: 'com.kont.tasbih',
      name: { en: 'Tasbih Counter: Dhikr Tally', tr: 'Zikirmatik: Dijital Tesbih' },
      short: { en: 'Count dhikr with volume keys, even in your pocket.', tr: 'Ses tuşuyla, cepte bile zikir sayın.' } },
    { id: 'phonetest', type: 'app', color: '#36c392', play: 'com.kont.phonetest',
      name: { en: 'Phone Test: Hardware Check', tr: 'Telefon Testi: 2. El Kontrol' },
      short: { en: 'Test 26 phone parts before buying used.', tr: 'İkinci el telefonun 26 parçasını test edin.' } },
    { id: 'photoresizer', type: 'app', color: '#24337d', play: 'com.kont.photoresizer',
      name: { en: 'Photo Resizer: Compress to KB', tr: 'Fotoğraf Küçültücü: KB Ayarla' },
      short: { en: 'Shrink photos to an exact size in KB.', tr: 'Fotoğrafı istenen KB boyutuna küçültün.' } },
    { id: 'gpscamera', type: 'app', color: '#2ec4a9', play: 'com.kont.gpscamera',
      name: { en: 'GPS Camera: Photo PDF Report', tr: 'GPS Kamera: Damga ve PDF Rapor' },
      short: { en: 'Date, address and map on photos. PDF reports.', tr: 'Fotoğrafa tarih, adres ve harita basın. PDF rapor.' } },
    { id: 'speedometer', type: 'app', color: '#ffb020', play: 'com.kont.speedometer',
      name: { en: 'Speedometer: GPS Trip Recorder', tr: 'Hız Göstergesi: Yolculuk Kaydı' },
      short: { en: 'Speedometer, speed alert and trip log.', tr: 'Km sayacı, hız uyarısı ve yolculuk kaydı.' } },
    { id: 'idwatermark', type: 'app', color: '#1f7a74', play: 'com.kont.idwatermark',
      name: { en: 'ID Watermark: Secure Copy', tr: 'Kimlik Filigranı ve Karartma' },
      short: { en: 'Watermark and redact your ID before sending.', tr: 'Kimliği göndermeden önce filigran ekleyin, karartın.' } },
    { id: 'studywell', type: 'app', color: '#2b2f66', play: 'com.kont.studywell',
      name: { en: 'Studywell: Exam Countdown', tr: 'Studywell: Sınav Geri Sayımı' },
      short: { en: 'Exam countdown, focus timer and an owl that grows as you study.', tr: 'Sınav geri sayımı, odak sayacı ve çalıştıkça büyüyen baykuş.' } },
    { id: 'videocompressor', type: 'app', color: '#5a2ea6', play: 'com.kont.videocompressor',
      name: { en: 'Video Compressor: Shrink Video', tr: 'Video Küçültücü: Boyut Küçült' },
      short: { en: 'Fit videos under any MB limit and free up space.', tr: 'Videoyu MB sınırına sığdır, telefonda yer aç.' } },
    { id: 'sleepsounds', type: 'app', color: '#1d2547', play: 'com.kont.sleepsounds',
      name: { en: 'Sleep Sounds: Baby White Noise', tr: 'Uyku Sesleri: Bebek, Ninni' },
      short: { en: 'Lullabies, white noise and cry detection for calm nights.', tr: 'Ninniler, beyaz gürültü ve ağlama algılama ile sakin geceler.' } },
    { id: 'hushbrook', type: 'game', color: '#2e8a6e', play: 'com.kont.hushbrook',
      name: { en: 'Hushbrook: Mahjong Solitaire', tr: 'Hushbrook: Mahjong Solitaire' },
      short: { en: 'Calm Mahjong by the quiet water. One tap, a new board every day.', tr: 'Sakin suyun kıyısında Mahjong. Tek dokunuş, her gün yeni tahta.' } },
    { id: 'arrowly', type: 'game', color: '#5ce1e6', play: 'com.kont.arrowly',
      name: { en: 'Arrowly: Arrow Puzzle', tr: 'Arrowly: Ok Bulmacası' },
      short: { en: 'Tap an arrow, clear the board. Fair puzzles, eight themes.', tr: 'Oka dokun, tahtayı temizle. Adil bulmacalar, sekiz tema.' } },
    { id: 'brickwell', type: 'game', color: '#212d7d', play: 'com.kont.brickwell',
      name: { en: 'Brickwell: Fair Block Puzzle', tr: 'Brickwell: Adil Blok Bulmaca' },
      short: { en: 'Drag blocks, clear lines. Every set of pieces always fits, with undo.', tr: 'Blokları sürükle, satırları temizle. Gelen her set sığar, geri al var.' } },
    { id: 'flaskwell', type: 'game', color: '#39c6e8', play: 'com.kont.flaskwell',
      name: { en: 'Flaskwell: Fair Water Sort', tr: 'Flaskwell: Adil Su Sıralama' },
      short: { en: 'Calm water sorting. Every level solvable, no extra bottle, unlimited undo.', tr: 'Sakin su sıralama. Her seviye ek şişesiz çözülür, geri al sınırsız.' } },
    { id: 'parkbrook', type: 'game', color: '#55a0e9', play: 'com.kont.parkbrook',
      name: { en: 'Parkbrook: Car Parking Puzzle', tr: 'Parkbrook: Otopark Bulmacası' },
      short: { en: 'Slide cars out of the lot. No timer, no lives, every level checked.', tr: 'Araçları kaydır, otoparktan çıkar. Süre yok, can yok, her seviye denetlendi.' } },
    { id: 'burrowly', type: 'game', color: '#4f8740', play: 'com.kont.burrowly',
      name: { en: 'Burrowly: Gecko Puzzle', tr: 'Burrowly: Gecko Bulmacası' },
      short: { en: 'Guide cute geckos home to their burrows. Fair puzzles, no lives, unlimited undo.', tr: 'Sevimli geckoları yuvalarına götür. Adil bulmacalar, can yok, sınırsız geri al.' } },
    { id: 'jellywell', type: 'game', color: '#9f86d6', play: 'com.kont.jellywell',
      name: { en: 'Jellywell: Jelly Block Puzzle', tr: 'Jellywell: Jöle Blok Bulmacası' },
      short: { en: 'Slide wobbly jelly blocks to doors of their color. Fair puzzles, unlimited undo.', tr: 'Jöle blokları kendi rengindeki kapıya kaydır. Adil bulmacalar, sınırsız geri al.' } },
    { id: 'hivewell', type: 'game', color: '#f2b33d', play: 'com.kont.hivewell',
      name: { en: 'Hivewell: Hex Stack Sort', tr: 'Hivewell: Altıgen Yığın Sırala' },
      short: { en: 'Drag hex stacks, merge colors and pop 10 of a kind. Tools are earned, never sold.', tr: 'Altıgen yığınları sürükle, renkleri birleştir, 10’da patlat. Araçlar satılmaz.' } },
    { id: 'boltwell', type: 'game', color: '#e7b95a', play: 'com.kont.boltwell',
      name: { en: 'Boltwell: Screw Puzzle', tr: 'Boltwell: Vida Bulmacası' },
      short: { en: 'Unscrew bolts, drop glass plates, pack the boxes. Every board has a solution.', tr: 'Vidaları sök, cam plakaları düşür, kutuları doldur. Her tahtanın bir çözümü var.' } },
    { id: 'starwise', type: 'game', color: '#fbd173', play: 'com.kont.starwise',
      name: { en: 'Starwise: Star Battle Logic', tr: 'Starwise: Mantık Bulmacası' },
      short: { en: 'Calm, fair logic puzzles under the stars. No guessing.', tr: 'Yıldızların altında sakin, adil mantık bulmacaları.' } }
  ];

  var STR = {
    en: {
      title: 'Kont Technology', role: 'Android developer',
      tagline: 'Small, honest utilities and puzzles. No account needed.',
      apps: 'Apps', game: 'Game', games: 'Games', privacy: 'Privacy',
      appsSub: 'Simple tools that do one job well.',
      gamesSub: 'Calm puzzles for a quiet moment.',
      privacySub: 'Every app has its own privacy policy.',
      get: 'Get', soon: 'Soon', comingSoon: 'Coming soon', onPlay: 'On Google Play',
      policy: 'Privacy policy', open: 'Open',
      dataQ: 'Questions about your data? Write to',
      contact: 'Contact', all: 'All', featured: 'Featured', live: 'Live',
      noAccounts: 'No account needed', offline: 'Works offline', noSignIn: 'Sign-in optional', light: 'Lightweight',
      scroll: 'Explore', madeWith: 'Made with care in Türkiye'
    },
    tr: {
      title: 'Kont Technology', role: 'Android geliştiricisi',
      tagline: 'Küçük, dürüst yardımcı uygulamalar ve bulmacalar. Hesap gerekmez.',
      apps: 'Uygulamalar', game: 'Oyun', games: 'Oyunlar', privacy: 'Gizlilik',
      appsSub: 'Tek bir işi iyi yapan sade araçlar.',
      gamesSub: 'Sakin anlar için dingin bulmacalar.',
      privacySub: 'Her uygulamanın kendi gizlilik politikası var.',
      get: 'Yükle', soon: 'Yakında', comingSoon: 'Çok yakında', onPlay: "Google Play'de",
      policy: 'Gizlilik politikası', open: 'Aç',
      dataQ: 'Verilerinizle ilgili sorularınız için:',
      contact: 'İletişim', all: 'Tümü', featured: 'Öne çıkanlar', live: 'Yayında',
      noAccounts: 'Hesap gerekmez', offline: 'Çevrimdışı', noSignIn: 'Giriş isteğe bağlı', light: 'Hafif',
      scroll: 'Keşfet', madeWith: "Türkiye'de özenle yapıldı"
    }
  };

  function initialLang() {
    try { var s = localStorage.getItem('kont-lang'); if (s === 'en' || s === 'tr') return s; } catch (e) {}
    return (navigator.language || 'en').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
  }

  var lang = initialLang(), listeners = [];

  function t(key) { return (STR[lang] && STR[lang][key]) || STR.en[key] || key; }
  function playUrl(a) { return 'https://play.google.com/store/apps/details?id=' + a.play + (lang === 'tr' ? '&hl=tr' : '&hl=en'); }

  function apply() {
    document.documentElement.lang = lang;
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
    [].forEach.call(document.querySelectorAll('[data-lang]'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-lang') === lang);
    });
    listeners.forEach(function (fn) { fn(lang); });
  }

  function setLang(l) {
    lang = l;
    try { localStorage.setItem('kont-lang', l); } catch (e) {}
    apply();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-lang]');
    if (b) { e.preventDefault(); setLang(b.getAttribute('data-lang')); }
  });

  return {
    APPS: APPS, t: t, playUrl: playUrl, setLang: setLang, apply: apply,
    lang: function () { return lang; },
    onChange: function (fn) { listeners.push(fn); },
    esc: function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  };
})();
