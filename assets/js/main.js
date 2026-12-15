/* OBRUK — ortak bileşenler, TR/EN, animasyonlar */
(function () {
  "use strict";

  var SITE = {
    whatsapp: "905542162785",
    instagram: "https://www.instagram.com/obrukistanbul/",
    tiktok: "#", youtube: "#", facebook: "#", linkedin: "#", // hesap adresleri müşteriden bekleniyor
    menuPdf: "assets/docs/obruk-menu.pdf",
    rezervasyon: "iletisim.html#rezervasyon"
  };
  var WA_URL = "https://wa.me/" + SITE.whatsapp;

  /* ---------- İkonlar ---------- */
  var IC = {
    instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r=".9" fill="currentColor" stroke="none"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.6 2h-3.3v13.3a2.9 2.9 0 1 1-2-2.8V9.1a6.3 6.3 0 1 0 5.3 6.2V8.6a7.9 7.9 0 0 0 4.4 1.4V6.7a4.4 4.4 0 0 1-4.4-4.4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 8.2a3 3 0 0 0-2.1-2.1C18 5.6 12 5.6 12 5.6s-6 0-7.9.5A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12 31 31 0 0 0 2 15.8a3 3 0 0 0 2.1 2.1c1.9.5 7.9.5 7.9.5s6 0 7.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .4-3.8 31 31 0 0 0-.4-3.8zM10 15V9l5.2 3z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-1.6 19.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.8l-.4 2.9h-2.3v7A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM3 8.5h3V21H3zM9 8.5h2.9v1.7h.1a3.2 3.2 0 0 1 2.9-1.6c3 0 3.6 2 3.6 4.6V21h-3v-6.8c0-1.6 0-3.7-2.3-3.7S11.9 12.3 11.9 14v7H9z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z"/></svg>',
    ok: '<svg viewBox="0 0 22 10" fill="none" stroke="currentColor" stroke-width="1.3"><path d="M0 5h20M16 1l4 4-4 4"/></svg>',
    indir: '<svg viewBox="0 0 12 14" width="12" height="14" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 0v11M1.5 6.5 6 11l4.5-4.5M0 13.3h12"/></svg>'
  };
  // Organik (el çizimi) halka — footer sosyal ikonları
  var HALKALAR = [
    "M21 2.5c7 .2 15.8 3.6 17.6 10.4 2 7.6-1.2 17.2-7.4 21.8-6.4 4.7-17.4 5.5-23.6.2C1.9 30.3 1.4 20.2 4 12.9 6.4 6.3 13.9 2.3 21 2.5z",
    "M19 3.2c7.8-.9 16.3 3.4 18.4 11 2 7.4-2.4 16.8-9 20.6-6.9 4-16.6 3.3-22.2-2.6C1.3 27.1 2 16.8 5.8 10.6 8.6 6 13.6 3.8 19 3.2z",
    "M22.4 3c6.5.6 13.6 4.6 15 11.4 1.5 7.4-2.3 15.7-8.7 19.6-6.6 4-16.9 4.2-22.3-1.6C1.6 27.2 2.2 18.6 5 12.4 8 5.8 15.4 2.4 22.4 3z",
    "M20.5 2.8c7.2.4 14.7 4 16.8 11 2.2 7.5-1.6 16.6-8.4 20.5-6.6 3.8-16.7 3.5-21.9-2.2C2.5 27 2.3 18 5.6 11.4 8.4 5.7 14.2 2.5 20.5 2.8z",
    "M21.6 3.4c6.9.3 14.4 3.9 16.1 10.8 1.9 7.6-2.3 16.4-9 20.2-6.7 3.8-17.1 3.4-22-2.7C2.4 27 2.9 18.7 5.9 12.6 8.9 6.6 15.1 3.1 21.6 3.4z"
  ];
  function sosyal(ad, href, i) {
    return '<a href="' + href + '" target="_blank" rel="noopener" aria-label="' + ad + '">' +
      '<svg class="halka" viewBox="0 0 42 40" fill="none" stroke="currentColor" stroke-width="1.5"><path d="' + HALKALAR[i % HALKALAR.length] + '"/></svg>' +
      '<span class="ic">' + IC[ad.toLowerCase()] + '</span></a>';
  }

  /* ---------- Header / menü / footer ---------- */
  var dilHTML = '<span class="dil"><button type="button" data-dil="tr">TR</button>/<button type="button" data-dil="en">EN</button></span>';

  function headerHTML() {
    return '<div class="kap site-header__ic">' +
      '<button class="hamburger" type="button" aria-label="Menüyü aç" data-i18n-aria="menu_ac" aria-expanded="false" aria-controls="menu-panel"><span></span><span></span><span></span></button>' +
      '<a class="site-logo" href="index.html" aria-label="Obruk ana sayfa"><img src="assets/img/web/logo-koyu.webp" alt="Obruk" width="240" height="240"></a>' +
      '<div class="header-sag">' + dilHTML +
      '<a class="ikon-btn" href="' + SITE.instagram + '" target="_blank" rel="noopener" aria-label="Instagram">' + IC.instagram + '</a>' +
      '<a class="btn" href="' + SITE.rezervasyon + '" data-i18n="rezervasyon">Rezervasyon</a>' +
      '</div></div>';
  }

  function menuHTML() {
    return '<div class="menu-panel" id="menu-panel" role="dialog" aria-modal="true" aria-label="Menü">' +
      '<img class="menu-panel__duvar" src="assets/img/web/duvar.webp" alt="" aria-hidden="true">' +
      '<button class="menu-kapat" type="button" aria-label="Kapat" data-i18n-aria="kapat"></button>' +
      '<ul class="menu-liste">' +
      '<li><a href="hikaye.html" data-i18n="m_hikaye">Hikaye</a></li>' +
      '<li><a href="' + SITE.menuPdf + '" download="Obruk-Menu.pdf" data-i18n="m_menu">Menü</a></li>' +
      '<li><a href="galeri.html" data-i18n="m_galeri">Galeri</a></li>' +
      '<li><a href="basin.html" data-i18n="m_basin">Basın</a></li>' +
      '<li><a href="kariyer.html" data-i18n="m_kariyer">Kariyer</a></li>' +
      '<li><a href="iletisim.html" data-i18n="m_iletisim">İletişim</a></li>' +
      '</ul>' +
      '<div class="menu-alt">' + dilHTML +
      '<a href="' + SITE.instagram + '" target="_blank" rel="noopener">' + IC.instagram + ' Instagram</a></div>' +
      '</div>';
  }

  function footerHTML() {
    return '<div class="kap site-footer__ust">' + dilHTML + '</div>' +
      '<div class="kap site-footer__grid">' +
        '<div class="f-marka">' +
          '<a href="index.html" aria-label="Obruk"><svg class="f-halka" viewBox="0 0 52 52" fill="none" stroke="currentColor" stroke-width="2.6" aria-hidden="true"><path d="M26 4c11 0 22 7 22 20 0 13-10 24-23 24S4 38 4 26 13 4 26 4z"/><path d="M22 9c10-2 21 6 21 17 0 10-7 19-18 19S8 38 9 27c1-10 5-16 13-18z" stroke-width="2"/></svg><img src="assets/img/web/logotype-beyaz.webp" alt="Obruk" width="600" height="251" loading="lazy"></a>' +
          '<p class="f-adres">KNC Meydan Sitesi, Kaldırım Cad.<br>Çengelköy, Üsküdar / İstanbul</p>' +
          '<div class="f-sosyal">' +
            sosyal("Instagram", SITE.instagram, 0) + sosyal("TikTok", SITE.tiktok, 1) +
            sosyal("YouTube", SITE.youtube, 2) + sosyal("Facebook", SITE.facebook, 3) +
            sosyal("LinkedIn", SITE.linkedin, 4) +
          '</div>' +
        '</div>' +
        '<nav class="f-kolon" aria-label="Obruk"><h3>Obruk</h3><ul>' +
          '<li><a href="hikaye.html" data-i18n="f_hikaye">Hikaye</a></li>' +
          '<li><a href="' + SITE.menuPdf + '" download="Obruk-Menu.pdf" data-i18n="f_menu">Menü</a></li>' +
          '<li><a href="galeri.html" data-i18n="f_galeri">Galeri</a></li>' +
          '<li><a href="basin.html" data-i18n="f_basin">Basın</a></li>' +
          '<li><a href="kariyer.html" data-i18n="f_kariyer">Kariyer</a></li>' +
        '</ul></nav>' +
        '<nav class="f-kolon" aria-label="Ziyaret"><h3 data-i18n="f_ziyaret">Ziyaret</h3><ul>' +
          '<li><a href="' + SITE.rezervasyon + '" data-i18n="f_rezervasyon">Rezervasyon</a></li>' +
          '<li><a href="iletisim.html" data-i18n="f_iletisim">İletişim</a></li>' +
          '<li><a href="' + WA_URL + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
        '</ul></nav>' +
        '<nav class="f-kolon" aria-label="Destek"><h3 data-i18n="f_destek">Destek</h3><ul>' +
          '<li><a href="gizlilik.html" data-i18n="f_gizlilik">Gizlilik Politikası</a></li>' +
          '<li><a href="kvkk.html">KVKK</a></li>' +
        '</ul></nav>' +
      '</div>' +
      '<div class="site-footer__cizim" aria-hidden="true"><img src="assets/img/web/footer-catalhoyuk.webp" alt="" loading="lazy" width="1848" height="663"></div>' +
      '';
  }

  function kur() {
    var h = document.querySelector("[data-site-header]");
    if (h) { h.classList.add("site-header"); h.innerHTML = headerHTML(); }
    var f = document.querySelector("[data-site-footer]");
    if (f) { f.classList.add("site-footer"); f.innerHTML = footerHTML(); }
    if (h) document.body.insertAdjacentHTML("beforeend", menuHTML());
    if (!document.querySelector(".wa-btn") && !document.body.hasAttribute("data-wa-yok")) {
      document.body.insertAdjacentHTML("beforeend",
        '<a class="wa-btn" href="' + WA_URL + '" target="_blank" rel="noopener" aria-label="WhatsApp ile yazın">' + IC.whatsapp + '</a>');
    }
    document.querySelectorAll("[data-ikon]").forEach(function (el) {
      el.insertAdjacentHTML("beforeend", IC[el.getAttribute("data-ikon")] || "");
    });
    document.querySelectorAll("[data-menu-pdf]").forEach(function (a) { a.href = SITE.menuPdf; a.setAttribute("download", "Obruk-Menu.pdf"); });
    document.querySelectorAll("[data-rezervasyon]").forEach(function (a) { a.href = SITE.rezervasyon; });
    document.querySelectorAll("[data-wa]").forEach(function (a) { a.href = WA_URL; });
  }

  /* ---------- Menü aç/kapa ---------- */
  function menu() {
    var panel = document.getElementById("menu-panel");
    var ac = document.querySelector(".hamburger");
    if (!panel || !ac) return;
    var kapat = panel.querySelector(".menu-kapat");
    function durum(acik) {
      panel.classList.toggle("acik", acik);
      document.body.classList.toggle("menu-acik", acik);
      ac.setAttribute("aria-expanded", acik ? "true" : "false");
      if (acik) kapat.focus(); else ac.focus();
    }
    ac.addEventListener("click", function () { durum(true); });
    kapat.addEventListener("click", function () { durum(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape" && panel.classList.contains("acik")) durum(false); });
    panel.querySelectorAll(".menu-liste a").forEach(function (a) {
      a.addEventListener("click", function () { if (a.hasAttribute("download")) durum(false); });
    });
  }

  /* ---------- TR / EN ---------- */
  var SOZLUK = window.OBRUK_EN || {};
  var orijinal = new Map();
  function dilUygula(dil) {
    document.documentElement.lang = dil;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var k = el.getAttribute("data-i18n");
      if (!orijinal.has(el)) orijinal.set(el, el.innerHTML);
      el.innerHTML = dil === "en" && SOZLUK[k] != null ? SOZLUK[k] : orijinal.get(el);
    });
    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (cift) {
        var p = cift.split(":"), attr = p[0], k = p[1], sakla = "data-tr-" + attr;
        if (!el.hasAttribute(sakla)) el.setAttribute(sakla, el.getAttribute(attr) || "");
        el.setAttribute(attr, dil === "en" && SOZLUK[k] != null ? SOZLUK[k] : el.getAttribute(sakla));
      });
    });
    document.querySelectorAll("[data-dil]").forEach(function (b) {
      b.classList.toggle("aktif", b.getAttribute("data-dil") === dil);
      b.setAttribute("aria-pressed", b.getAttribute("data-dil") === dil ? "true" : "false");
    });
    if (SOZLUK["_title_" + document.body.id] && dil === "en") document.title = SOZLUK["_title_" + document.body.id];
    else if (document.body.dataset.trTitle) document.title = document.body.dataset.trTitle;
    try { localStorage.setItem("obruk-dil", dil); } catch (e) {}
  }
  function dil() {
    document.body.dataset.trTitle = document.title;
    var kayitli = "tr";
    try { kayitli = localStorage.getItem("obruk-dil") || "tr"; } catch (e) {}
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "en" || q === "tr") kayitli = q;
    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-dil]");
      if (b) dilUygula(b.getAttribute("data-dil"));
    });
    dilUygula(kayitli);
  }

  /* ---------- Kayarak giriş ---------- */
  function kayma() {
    var els = document.querySelectorAll(".kay");
    if (!("IntersectionObserver" in window)) { els.forEach(function (e) { e.classList.add("gorundu"); }); return; }
    var io = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) { if (g.isIntersecting) { g.target.classList.add("gorundu"); io.unobserve(g.target); } });
    }, { threshold: .15, rootMargin: "0px 0px -40px 0px" });
    els.forEach(function (e) { io.observe(e); });
  }

  /* ---------- Paralaks (bant arka planı, heykel yazısı) ---------- */
  function paralaks() {
    var bantlar = document.querySelectorAll(".bant__arka");
    var yazi = document.querySelector(".heykel__yazi");
    if (!bantlar.length && !yazi) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    var bekliyor = false;
    function guncelle() {
      bekliyor = false;
      var vh = window.innerHeight;
      bantlar.forEach(function (img) {
        var r = img.parentElement.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        img.style.transform = "translateY(" + (p * -40).toFixed(1) + "px)";
      });
      if (yazi) {
        var r2 = yazi.parentElement.getBoundingClientRect();
        if (r2.bottom > 0 && r2.top < vh) {
          var p2 = (vh - r2.top) / (vh + r2.height);
          yazi.style.transform = "translateY(-50%) translateX(" + (-p2 * 40 + 5).toFixed(2) + "%)";
        }
      }
    }
    window.addEventListener("scroll", function () { if (!bekliyor) { bekliyor = true; requestAnimationFrame(guncelle); } }, { passive: true });
    guncelle();
  }

  /* ---------- Yatay galeri şeridi ---------- */
  function serit() {
    document.querySelectorAll(".serit").forEach(function (s) {
      var iz = s.querySelector(".serit__iz");
      s.querySelectorAll(".serit__ok").forEach(function (b) {
        b.addEventListener("click", function () {
          var yon = b.classList.contains("serit__ok--sol") ? -1 : 1;
          iz.scrollBy({ left: yon * iz.clientWidth * 0.7, behavior: "smooth" });
        });
      });
    });
  }

  /* ---------- Galeri ışık kutusu ---------- */
  function isikKutusu() {
    var izgara = document.querySelector(".galeri-izgara");
    if (!izgara) return;
    var resimler = Array.prototype.slice.call(izgara.querySelectorAll("img"));
    var kutu = document.createElement("div");
    kutu.className = "isik-kutusu";
    kutu.setAttribute("role", "dialog");
    kutu.setAttribute("aria-modal", "true");
    kutu.innerHTML = '<img alt=""><button class="kapat" aria-label="Kapat">×</button><button class="onceki" aria-label="Önceki">‹</button><button class="sonraki" aria-label="Sonraki">›</button>';
    document.body.appendChild(kutu);
    var buyuk = kutu.querySelector("img"), i = 0;
    function goster(n) { i = (n + resimler.length) % resimler.length; buyuk.src = resimler[i].currentSrc || resimler[i].src; buyuk.alt = resimler[i].alt; }
    function kapat() { kutu.classList.remove("acik"); document.body.classList.remove("menu-acik"); }
    resimler.forEach(function (img, n) {
      img.parentElement.addEventListener("click", function () { goster(n); kutu.classList.add("acik"); document.body.classList.add("menu-acik"); kutu.querySelector(".kapat").focus(); });
    });
    kutu.querySelector(".kapat").addEventListener("click", kapat);
    kutu.querySelector(".onceki").addEventListener("click", function () { goster(i - 1); });
    kutu.querySelector(".sonraki").addEventListener("click", function () { goster(i + 1); });
    kutu.addEventListener("click", function (e) { if (e.target === kutu) kapat(); });
    document.addEventListener("keydown", function (e) {
      if (!kutu.classList.contains("acik")) return;
      if (e.key === "Escape") kapat();
      if (e.key === "ArrowLeft") goster(i - 1);
      if (e.key === "ArrowRight") goster(i + 1);
    });
  }

  /* ---------- Kariyer formu ---------- */
  function kariyerFormu() {
    var form = document.getElementById("kariyer-formu");
    if (!form) return;
    var durum = form.querySelector(".form-durum");
    var dosya = form.querySelector('input[type="file"]');
    var dosyaAd = form.querySelector("[data-dosya-ad]");
    var en = function () { return document.documentElement.lang === "en"; };
    if (dosya) dosya.addEventListener("change", function () {
      var f = dosya.files[0];
      dosyaAd.textContent = f ? f.name : (en() ? "Upload file" : "Dosya yükle");
    });
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var hatali = false;
      form.querySelectorAll(".form-alan").forEach(function (a) { a.classList.remove("hata"); var m = a.querySelector(".hata-mesaj"); if (m) m.remove(); });
      function hata(el, msg) {
        hatali = true;
        var a = el.closest(".form-alan"); a.classList.add("hata");
        a.insertAdjacentHTML("beforeend", '<span class="hata-mesaj">' + msg + "</span>");
      }
      ["ad", "eposta", "telefon", "pozisyon"].forEach(function (n) {
        var el = form.elements[n];
        if (!el.value.trim()) hata(el, en() ? "Required" : "Zorunlu");
      });
      var ep = form.elements.eposta;
      if (ep.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ep.value)) hata(ep, en() ? "Invalid email" : "Geçersiz e-posta");
      var f = dosya && dosya.files[0];
      if (f) {
        if (f.size > 5 * 1024 * 1024) hata(dosya, en() ? "Max 5 MB" : "En fazla 5 MB");
        else if (!/\.(pdf|docx?)$/i.test(f.name)) hata(dosya, en() ? "PDF or Word" : "PDF veya Word");
      }
      if (hatali) { durum.className = "form-durum hata"; durum.textContent = en() ? "Please check the highlighted fields." : "Lütfen işaretli alanları kontrol edin."; return; }

      // Sunucu tarafı gönderim adresi tanımlanınca (data-endpoint) dosyayla birlikte gönderilir.
      var hedef = form.getAttribute("data-endpoint");
      if (hedef) {
        durum.className = "form-durum"; durum.textContent = en() ? "Sending…" : "Gönderiliyor…";
        fetch(hedef, { method: "POST", body: new FormData(form) }).then(function (r) {
          if (!r.ok) throw new Error();
          form.reset(); if (dosyaAd) dosyaAd.textContent = en() ? "Upload file" : "Dosya yükle";
          durum.className = "form-durum ok"; durum.textContent = en() ? "Thank you, we received your application." : "Teşekkürler, başvurunuzu aldık.";
        }).catch(function () {
          durum.className = "form-durum hata"; durum.textContent = en() ? "Could not send. Please email kariyer@obrukistanbul.com." : "Gönderilemedi. Lütfen kariyer@obrukistanbul.com adresine yazın.";
        });
        return;
      }
      var g = form.elements;
      var govde = "Ad Soyad: " + g.ad.value + "\nE-posta: " + g.eposta.value + "\nTelefon: " + g.telefon.value +
        "\nPozisyon: " + g.pozisyon.value + "\n\n" + g.mesaj.value + (f ? "\n\n(Özgeçmiş: " + f.name + " — lütfen ekleyin)" : "");
      location.href = "mailto:kariyer@obrukistanbul.com?subject=" + encodeURIComponent("Başvuru — " + g.pozisyon.value) + "&body=" + encodeURIComponent(govde);
      durum.className = "form-durum ok";
      durum.textContent = en() ? "Your email app is opening. Please attach your CV before sending." : "E-posta uygulamanız açılıyor. Göndermeden önce özgeçmişinizi ekleyin.";
    });
  }

  kur();
  menu();
  dil();
  kayma();
  paralaks();
  serit();
  isikKutusu();
  kariyerFormu();
})();
