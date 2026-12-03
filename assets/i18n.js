(function () {
  var dict = {
    en: {
      "nav.games": "Games",
      "nav.about": "About",
      "nav.contact": "Contact",
      "hero.eyebrow": "Independent mobile game studio",
      "hero.title": "Small games, <span>big fun.</span>",
      "hero.text": "Kubeto Games builds playful, easy-to-learn mobile games for Android and iOS — the kind you pick up for a minute and keep playing for an hour.",
      "hero.cta1": "See our games",
      "hero.cta2": "Get in touch",
      "games.title": "Our games",
      "games.text": "We are currently developing our first titles. Follow along — they are coming soon to Google Play and the App Store.",
      "tag.dev": "In development",
      "g1.genre": "Endless runner",
      "g1.text": "Hold on tight! A jet ski tows a banana boat across the Miami waves. Dodge obstacles, keep your riders on board and go as far as you can.",
      "g2.genre": "One-tap arcade",
      "g2.text": "A winged bug with big dreams flaps through an old city skyline. One tap to fly, a thousand ways to crash. Simple, silly and hard to put down.",
      "g3.genre": "Arcade / Endless fall",
      "g3.text": "A capsule is dropped into a giant borehole drilled toward the Earth's core. Steer with side thrusters, avoid the walls and reach the core.",
      "g4.genre": "Aquarium simulation",
      "g4.text": "Design beautiful aquariums, care for real fish species and discover new generations through breeding.",
      "g5.genre": "Strategy",
      "g5.text": "A long-term project: a magical world of creatures, kingdoms and tactical card battles.",
      "about.title": "About us",
      "about.p1": "Kubeto Games is the game brand of Kubeto LLC, an independent studio with a small, focused team based in Istanbul.",
      "about.p2": "We believe great mobile games should be easy to start, fair to play and respectful of players' time. Ads in our games are designed not to interrupt gameplay, and we take player privacy seriously.",
      "f1.t": "Platforms",
      "f1.d": "Android (Google Play) and iOS (App Store)",
      "f2.t": "Focus",
      "f2.d": "Hyper-casual and casual mobile games",
      "f3.t": "Company",
      "f3.d": "Kubeto LLC — Wyoming, United States",
      "contact.title": "Let's talk",
      "contact.text": "Questions about our games, support requests, partnerships or press — we'd love to hear from you.",
      "contact.email": "Email",
      "contact.company": "Company",
      "footer.privacy": "Privacy Policy",
      "footer.terms": "Terms of Use",
      "footer.rights": "All rights reserved.",
      "back": "← Back to home"
    },
    tr: {
      "nav.games": "Oyunlar",
      "nav.about": "Hakkımızda",
      "nav.contact": "İletişim",
      "hero.eyebrow": "Bağımsız mobil oyun stüdyosu",
      "hero.title": "Küçük oyunlar, <span>büyük eğlence.</span>",
      "hero.text": "Kubeto Games, Android ve iOS için eğlenceli ve öğrenmesi kolay mobil oyunlar geliştirir. Bir dakikalığına açıp bir saat oynadığınız türden oyunlar.",
      "hero.cta1": "Oyunlarımızı görün",
      "hero.cta2": "Bize ulaşın",
      "games.title": "Oyunlarımız",
      "games.text": "İlk oyunlarımızı şu anda geliştiriyoruz. Takipte kalın, yakında Google Play ve App Store'da.",
      "tag.dev": "Geliştiriliyor",
      "g1.genre": "Sonsuz koşu",
      "g1.text": "Sıkı tutunun! Bir jet ski, Miami dalgalarında muz botunu çekiyor. Engellerden kaçın, yolcuları botta tutun ve olabildiğince uzağa gidin.",
      "g2.genre": "Tek dokunuşlu arcade",
      "g2.text": "Büyük hayalleri olan kanatlı bir böcek, eski bir şehrin silüetinde kanat çırpıyor. Uçmak için tek dokunuş, düşmek için bin yol. Basit, komik ve bırakması zor.",
      "g3.genre": "Arcade / Sonsuz düşüş",
      "g3.text": "Bir kapsül, Dünya'nın çekirdeğine doğru açılmış dev bir kuyuya bırakılıyor. Yan iticilerle yönlendirin, duvarlara çarpmayın ve çekirdeğe ulaşın.",
      "g4.genre": "Akvaryum simülasyonu",
      "g4.text": "Güzel akvaryumlar tasarlayın, gerçek balık türlerine bakın ve üretimle yeni nesiller keşfedin.",
      "g5.genre": "Strateji",
      "g5.text": "Uzun vadeli bir proje: yaratıklar, krallıklar ve taktiksel kart savaşlarıyla dolu büyülü bir dünya.",
      "about.title": "Hakkımızda",
      "about.p1": "Kubeto Games, İstanbul merkezli küçük ve odaklı bir ekibe sahip bağımsız stüdyo Kubeto LLC'nin oyun markasıdır.",
      "about.p2": "İyi bir mobil oyunun kolay başlanan, adil oynanan ve oyuncunun zamanına saygı duyan bir oyun olduğuna inanıyoruz. Oyunlarımızdaki reklamlar oynanışı bölmeyecek şekilde tasarlanır ve oyuncu gizliliğini ciddiye alırız.",
      "f1.t": "Platformlar",
      "f1.d": "Android (Google Play) ve iOS (App Store)",
      "f2.t": "Odak",
      "f2.d": "Hiper-casual ve casual mobil oyunlar",
      "f3.t": "Şirket",
      "f3.d": "Kubeto LLC — Wyoming, Amerika Birleşik Devletleri",
      "contact.title": "Konuşalım",
      "contact.text": "Oyunlarımız hakkında sorular, destek talepleri, iş birlikleri veya basın — sizden haber almaktan memnuniyet duyarız.",
      "contact.email": "E-posta",
      "contact.company": "Şirket",
      "footer.privacy": "Gizlilik Politikası",
      "footer.terms": "Kullanım Koşulları",
      "footer.rights": "Tüm hakları saklıdır.",
      "back": "← Ana sayfaya dön"
    }
  };

  function getLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "tr" || q === "en") return q;
    try {
      var s = localStorage.getItem("kubeto-lang");
      if (s === "tr" || s === "en") return s;
    } catch (e) {}
    return "en";
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    var d = dict[lang];
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (d[k] != null) el.innerHTML = d[k];
    });
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.classList.toggle("on", b.dataset.lang === lang);
      b.setAttribute("aria-pressed", b.dataset.lang === lang);
    });
    try { localStorage.setItem("kubeto-lang", lang); } catch (e) {}
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () { apply(b.dataset.lang); });
    });
    var y = document.getElementById("year");
    if (y) y.textContent = new Date().getFullYear();
    apply(getLang());
  });
})();
