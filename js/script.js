document.addEventListener("DOMContentLoaded", () => {

  // ─────────────────────────────────────────────────────
  // 1. TRANSLATION DATA (IT / EN)
  // ─────────────────────────────────────────────────────
  const translations = {
    it: {
      // Nav
      nav_eredita: "Eredità",
      nav_vini: "Vini",
      nav_vigna: "La Vigna",
      nav_contatti: "Contatti",
      // Hero
      hero_overline: "DAL MDCCCLXXXVII · TOSCANA",
      hero_headline: 'Il tempo, <i>paziente</i>,<br>custodisce ogni<br>vendemmia.',
      hero_subtext: "Quattro generazioni, una sola collina. Una tenuta intatta dove ogni bottiglia nasce dalla mano dell'uomo e dalla carità della terra.",
      hero_btn: "Scopri I Vini",
      // Heritage
      heritage_overline: "— CAPITOLO I — L'EREDITÀ",
      heritage_headline: 'Una famiglia,<br><i>una collina</i>,<br>quattro<br>generazioni.',
      heritage_p1: "Fu Anselmo, nel 1887, a piantare le prime barbatelle su questa collina silenziosa. Da allora ogni stagione è stata vegliata con la stessa cura, la stessa lentezza, la stessa devozione.",
      heritage_p2: "Non abbiamo mai ampliato la vigna. Abbiamo soltanto imparato ad ascoltarla meglio — pianta dopo pianta, anno dopo anno.",
      heritage_quote: "«La terra non si possiede. Si custodisce.»",
      heritage_quote_author: "— ANSELMO VALDARNO, 1901",
      heritage_caption: "LA FAMIGLIA VALDARNO, CANTINA STORICA · 1982",
      // Rarity
      rarity_overline: "CAPITOLO II — RARITÀ",
      rarity_headline: '<i>Soltanto</i> tremiladuecento<br>bottiglie all\'anno.',
      rarity_label1: "BOTTIGLIE VENDEMMIA",
      rarity_label2: "ETTARI COLTIVATI",
      rarity_label3: "GENERAZIONI",
      rarity_label4: "ANNI DI CUSTODIA",
      rarity_desc: "Ogni bottiglia è numerata a mano, sigillata in cera e affidata a chi saprà aspettare. Una produzione che non cerca di crescere — cerca soltanto di rimanere fedele a sé stessa.",
      // Gesto
      gesto_overline: "— CAPITOLO III — IL GESTO",
      gesto_headline: 'La mano,<br>prima della<br><i>macchina</i>.',
      gesto_body: "La vendemmia avviene ancora all'alba, grappolo per grappolo, come insegnava il nonno. Nessuna fretta. Nessuna scorciatoia. Solo il ritmo antico del lavoro fatto bene.",
      gesto_step1_title: "Raccolta manuale",
      gesto_step1_desc: "Selezione grappolo per grappolo all'alba.",
      gesto_step2_title: "Vinificazione lenta",
      gesto_step2_desc: "Fermentazione spontanea con lieviti indigeni.",
      gesto_step3_title: "Affinamento in rovere",
      gesto_step3_desc: "Trentasei mesi nelle nostre botti storiche.",
      // Quote overlay
      cellar_quote: "«Il vino non si fa. Si attende.»",
      // Collection
      collection_overline: "— CAPITOLO IV — LA COLLEZIONE",
      collection_headline: 'Tre vini.<br><i>Una sola</i> filosofia.',
      collection_body: "Una collezione essenziale, pensata per chi cerca verità più che varietà. Disponibili soltanto su prenotazione.",
      prod1_meta: "RISERVA 2017",
      prod1_title: "Anselmo",
      prod1_sub: "SANGIOVESE IN PUREZZA",
      prod1_desc: "AFFINATO 36 MESI IN ROVERE FRANCESE.",
      prod2_meta: "ANNATA 2020",
      prod2_title: "Margherita",
      prod2_sub: "VERMENTINO DI COLLINA",
      prod2_desc: "VINIFICATO IN ANFORE DI TERRACOTTA.",
      prod3_meta: "EDIZIONE LIMITATA MMXXII",
      prod3_title: "Notturno",
      prod3_sub: "CUVÉE DELLA CASA",
      prod3_desc: "SOLTANTO 400 BOTTIGLIE NUMERATE.",
      cta: "RICHIEDI LA COLLEZIONE",
      // Visit
      visit_headline: 'Visitate la<br><i>tenuta</i>.',
      visit_body: "Apriamo le porte di casa a un numero ristretto di ospiti ogni stagione. Una giornata tra le vigne, la cantina e la nostra tavola.",
      // Footer
      footer_tagline: "VINI DI FAMIGLIA CUSTODITI TRA LE COLLINE\nDELLA TOSCANA SIN DAL 1887.",
      footer_col_tenuta: "TENUTA",
      footer_col_contatti: "CONTATTI",
      footer_address: "LOCALITÀ VALDARNO 7<br>53024 MONTALCINO (SI)<br>ITALIA",
      footer_copyright: "© MMXXVI TENUTA VALDARNO · TUTTI I DIRITTI RISERVATI"
    },
    en: {
      // Nav
      nav_eredita: "Heritage",
      nav_vini: "Wines",
      nav_vigna: "The Vineyard",
      nav_contatti: "Contact",
      // Hero
      hero_overline: "SINCE MDCCCLXXXVII · TUSCANY",
      hero_headline: 'Time, <i>patient</i>,<br>preserves every<br>harvest.',
      hero_subtext: "Four generations, one single hill. An intact estate where every bottle is born from human hands and the generosity of the land.",
      hero_btn: "Discover the Wines",
      // Heritage
      heritage_overline: "— CHAPTER I — THE HERITAGE",
      heritage_headline: 'One family,<br><i>one hill</i>,<br>four<br>generations.',
      heritage_p1: "It was Anselmo, in 1887, who planted the first vines on this silent hillside. Since then, every season has been watched over with the same care, the same slowness, the same devotion.",
      heritage_p2: "We have never expanded the vineyard. We have only learned to listen to it better — plant by plant, year by year.",
      heritage_quote: "«The land is not owned. It is kept.»",
      heritage_quote_author: "— ANSELMO VALDARNO, 1901",
      heritage_caption: "THE VALDARNO FAMILY, HISTORIC CELLAR · 1982",
      // Rarity
      rarity_overline: "CHAPTER II — RARITY",
      rarity_headline: '<i>Only</i> thirty-two hundred<br>bottles a year.',
      rarity_label1: "BOTTLES PER HARVEST",
      rarity_label2: "HECTARES CULTIVATED",
      rarity_label3: "GENERATIONS",
      rarity_label4: "YEARS OF STEWARDSHIP",
      rarity_desc: "Each bottle is hand-numbered, wax-sealed, and entrusted to those who know how to wait. A production that does not seek to grow — only to remain true to itself.",
      // Gesto
      gesto_overline: "— CHAPTER III — THE GESTURE",
      gesto_headline: 'The hand,<br>before the<br><i>machine</i>.',
      gesto_body: "The harvest still happens at dawn, cluster by cluster, as grandfather taught. No rush. No shortcuts. Only the ancient rhythm of work done well.",
      gesto_step1_title: "Hand-harvesting",
      gesto_step1_desc: "Cluster-by-cluster selection at dawn.",
      gesto_step2_title: "Slow vinification",
      gesto_step2_desc: "Spontaneous fermentation with indigenous yeasts.",
      gesto_step3_title: "Oak ageing",
      gesto_step3_desc: "Thirty-six months in our historic barrels.",
      // Quote overlay
      cellar_quote: "«Wine is not made. It is awaited.»",
      // Collection
      collection_overline: "— CHAPTER IV — THE COLLECTION",
      collection_headline: 'Three wines.<br><i>One single</i> philosophy.',
      collection_body: "An essential collection, crafted for those who seek truth over variety. Available by reservation only.",
      prod1_meta: "RISERVA 2017",
      prod1_title: "Anselmo",
      prod1_sub: "PURE SANGIOVESE",
      prod1_desc: "AGED 36 MONTHS IN FRENCH OAK.",
      prod2_meta: "VINTAGE 2020",
      prod2_title: "Margherita",
      prod2_sub: "HILLSIDE VERMENTINO",
      prod2_desc: "VINIFIED IN TERRACOTTA AMPHORAE.",
      prod3_meta: "LIMITED EDITION MMXXII",
      prod3_title: "Notturno",
      prod3_sub: "HOUSE CUVÉE",
      prod3_desc: "ONLY 400 NUMBERED BOTTLES.",
      cta: "REQUEST THE COLLECTION",
      // Visit
      visit_headline: 'Visit the<br><i>estate</i>.',
      visit_body: "We open our doors to a select number of guests each season. A day among the vines, the cellar, and our table.",
      // Footer
      footer_tagline: "FAMILY WINES KEPT AMONG THE HILLS\nOF TUSCANY SINCE 1887.",
      footer_col_tenuta: "ESTATE",
      footer_col_contatti: "CONTACT",
      footer_address: "LOCALITÀ VALDARNO 7<br>53024 MONTALCINO (SI)<br>ITALY",
      footer_copyright: "© MMXXVI TENUTA VALDARNO · ALL RIGHTS RESERVED"
    }
  };

  // ─────────────────────────────────────────────────────
  // 2. APPLY TRANSLATION
  // ─────────────────────────────────────────────────────
  function applyLang(lang) {
    const t = translations[lang];
    if (!t) return;

    // Helper
    const set = (sel, key, attr = "innerHTML") => {
      const el = document.querySelector(sel);
      if (el) el[attr] = t[key];
    };
    const setAll = (sel, key, attr = "innerHTML") => {
      document.querySelectorAll(sel).forEach(el => el[attr] = t[key]);
    };

    // Nav links
    set('[data-t="nav_eredita"]',  'nav_eredita');
    set('[data-t="nav_vini"]',     'nav_vini');
    set('[data-t="nav_vigna"]',    'nav_vigna');
    set('[data-t="nav_contatti"]', 'nav_contatti');

    // Hero
    set('[data-t="hero_overline"]', 'hero_overline');
    set('[data-t="hero_headline"]', 'hero_headline');
    set('[data-t="hero_subtext"]',  'hero_subtext', 'textContent');
    set('[data-t="hero_btn"]',      'hero_btn');

    // Heritage
    set('[data-t="heritage_overline"]',      'heritage_overline');
    set('[data-t="heritage_headline"]',      'heritage_headline');
    set('[data-t="heritage_p1"]',            'heritage_p1', 'textContent');
    set('[data-t="heritage_p2"]',            'heritage_p2', 'textContent');
    set('[data-t="heritage_quote"]',         'heritage_quote');
    set('[data-t="heritage_quote_author"]',  'heritage_quote_author');
    set('[data-t="heritage_caption"]',       'heritage_caption');

    // Rarity
    set('[data-t="rarity_overline"]', 'rarity_overline');
    set('[data-t="rarity_headline"]', 'rarity_headline');
    set('[data-t="rarity_label1"]',   'rarity_label1');
    set('[data-t="rarity_label2"]',   'rarity_label2');
    set('[data-t="rarity_label3"]',   'rarity_label3');
    set('[data-t="rarity_label4"]',   'rarity_label4');
    set('[data-t="rarity_desc"]',     'rarity_desc', 'textContent');

    // Gesto
    set('[data-t="gesto_overline"]',    'gesto_overline');
    set('[data-t="gesto_headline"]',    'gesto_headline');
    set('[data-t="gesto_body"]',        'gesto_body', 'textContent');
    set('[data-t="gesto_step1_title"]', 'gesto_step1_title');
    set('[data-t="gesto_step1_desc"]',  'gesto_step1_desc');
    set('[data-t="gesto_step2_title"]', 'gesto_step2_title');
    set('[data-t="gesto_step2_desc"]',  'gesto_step2_desc');
    set('[data-t="gesto_step3_title"]', 'gesto_step3_title');
    set('[data-t="gesto_step3_desc"]',  'gesto_step3_desc');

    // Quote overlay
    set('[data-t="cellar_quote"]', 'cellar_quote');

    // Collection
    set('[data-t="collection_overline"]', 'collection_overline');
    set('[data-t="collection_headline"]', 'collection_headline');
    set('[data-t="collection_body"]',     'collection_body', 'textContent');
    set('[data-t="prod1_meta"]',  'prod1_meta');
    set('[data-t="prod1_title"]', 'prod1_title');
    set('[data-t="prod1_sub"]',   'prod1_sub');
    set('[data-t="prod1_desc"]',  'prod1_desc');
    set('[data-t="prod2_meta"]',  'prod2_meta');
    set('[data-t="prod2_title"]', 'prod2_title');
    set('[data-t="prod2_sub"]',   'prod2_sub');
    set('[data-t="prod2_desc"]',  'prod2_desc');
    set('[data-t="prod3_meta"]',  'prod3_meta');
    set('[data-t="prod3_title"]', 'prod3_title');
    set('[data-t="prod3_sub"]',   'prod3_sub');
    set('[data-t="prod3_desc"]',  'prod3_desc');
    setAll('[data-t="cta"]', 'cta');

    // Visit
    set('[data-t="visit_headline"]', 'visit_headline');
    set('[data-t="visit_body"]',     'visit_body', 'textContent');

    // Footer
    set('[data-t="footer_tagline"]',      'footer_tagline', 'textContent');
    set('[data-t="footer_col_tenuta"]',   'footer_col_tenuta');
    set('[data-t="footer_col_contatti"]', 'footer_col_contatti');
    set('[data-t="footer_address"]',      'footer_address');
    set('[data-t="footer_copyright"]',    'footer_copyright');
  }

  // ─────────────────────────────────────────────────────
  // 3. LANGUAGE SWITCHER (desktop + mobile synced)
  // ─────────────────────────────────────────────────────
  let currentLang = 'it';

  function setActiveLang(lang) {
    currentLang = lang;
    applyLang(lang);

    // Sync all lang-switch spans across desktop and mobile
    document.querySelectorAll('.lang-switch span, .lang-switch-mobile span').forEach(span => {
      const isActive = span.dataset.lang === lang;
      span.classList.toggle('active', isActive);
      span.classList.toggle('lang-inactive', !isActive);
    });
  }

  document.querySelectorAll('.lang-switch span, .lang-switch-mobile span').forEach(span => {
    span.addEventListener('click', function () {
      const lang = this.dataset.lang;
      if (lang && lang !== currentLang) setActiveLang(lang);
    });
  });

  // ─────────────────────────────────────────────────────
  // 4. STICKY NAVBAR — add .scrolled on scroll
  // ─────────────────────────────────────────────────────
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 60);
    }, { passive: true });
  }

  // ─────────────────────────────────────────────────────
  // 5. SMOOTH SCROLL — hero "Discover" button + nav links
  // ─────────────────────────────────────────────────────
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        const navH = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });

        // Close mobile nav if open
        const bsCollapse = document.getElementById('navbarNav');
        if (bsCollapse && bsCollapse.classList.contains('show')) {
          const toggler = document.querySelector('.navbar-toggler');
          if (toggler) toggler.click();
        }
      }
    });
  });

  // Discover button special case — scroll to heritage section
  const discoverBtn = document.querySelector('.discover-btn');
  if (discoverBtn) {
    discoverBtn.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector('.heritage-section');
      if (target) {
        const navH = navbar ? navbar.offsetHeight : 0;
        const top = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    });
  }

  // ─────────────────────────────────────────────────────
  // 6. SCROLL ANIMATIONS (Intersection Observer)
  // ─────────────────────────────────────────────────────
  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.1
  };

  const scrollObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  document.querySelectorAll(".fade-up").forEach(el => scrollObserver.observe(el));

});
