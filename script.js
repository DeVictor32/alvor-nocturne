/* ============================================================
   NOCTURNE — script.js
   ★★★  YOU ONLY EDIT THIS CONFIG  ★★★
   Everything about the bar lives in the CONFIG block below:
   the bartender, the drinks, the prices, the packages, the
   hours, the booking links and both languages (FR + EN).
   You never need to touch the engine at the bottom.
   ============================================================ */

const CONFIG = {

  /* The language the site opens in: "fr" or "en" */
  defaultLanguage: "fr",

  /* ---------- THE BAR ---------- */
  bar: {
    name: "NOCTURNE",
    bartender: { fr: "Élias Moreau, barman privé", en: "Élias Moreau, private bartender" },
    email: "bonsoir@nocturne-bruxelles.be",
    phone: "+32 470 00 00 00",
    whatsapp: "32470000000",               // digits only, country code first — "" hides the WhatsApp button
    city: { fr: "Bruxelles et environs", en: "Brussels and surroundings" },
    heroPhoto: "images/hero.jpg",          // the bartender at work, full screen
    signaturePhoto: "images/signature.jpg",
    gallery: [
      "images/gallery-1.jpg",
      "images/gallery-2.jpg",
      "images/gallery-3.jpg",
      "images/gallery-4.jpg",
      "images/gallery-5.jpg"
    ]
  },

  /* ---------- HERO ---------- */
  hero: {
    eyebrow: { fr: "Barman privé · Bruxelles", en: "Private bartender · Brussels" },
    line: {
      fr: "Un vrai comptoir, vos invités, des cocktails qui racontent la nuit — Nocturne installe le bar chez vous.",
      en: "A real bar counter, your guests, cocktails that tell the night — Nocturne brings the bar to you."
    }
  },

  /* ---------- PROOF STRIP ---------- */
  proof: [
    { fr: "**9 ans** derrière le comptoir", en: "**9 years** behind the bar" },
    { fr: "**300+** soirées privées", en: "**300+** private nights" },
    { fr: "Bar mobile **complet**", en: "**Full** mobile bar" },
    { fr: "FR · EN · NL", en: "FR · EN · NL" }
  ],

  /* ---------- SIGNATURE COCKTAIL ---------- */
  signature: {
    eyebrow: { fr: "Le cocktail signature", en: "The signature cocktail" },
    name: "Nocturne Nº 1",
    body: {
      fr: "Notre signature depuis la première nuit : un bourbon profond, l'amertume noble d'un amaro, un sirop de noix fumée maison et une pointe de bitter au cacao. Remué longuement, servi glacé, sans glace.",
      en: "Our signature since the first night: a deep bourbon, the noble bitterness of an amaro, a house smoked-walnut syrup and a hint of cacao bitters. Stirred long, served chilled, never on ice."
    },
    price: 16,                              // a NUMBER — the € sign is added for you
    detail: { fr: "27 % vol · 12 cl", en: "27% vol · 12 cl" },
    tags: [
      { fr: "Signature", en: "Signature" },
      { fr: "Remué · servi « up »", en: "Stirred · served up" }
    ]
  },

  /* ---------- DRINKS MENU ----------
     price is a NUMBER. abv is free text ("12% vol", "0.0% vol").
     tags choose the filters: "signature", "alcohol-free", "vegan".
     allergens is free text, shown small under the drink.        */
  menu: {
    eyebrow: { fr: "La carte", en: "The menu" },
    title: { fr: "Des cocktails, pas une liste", en: "Cocktails, not a list" },
    body: {
      fr: "Douze verres pensés comme des chapitres. Les prix sont ceux du comptoir partenaire ; en bar privé, la carte se compose avec vous.",
      en: "Twelve glasses written like chapters. Prices are those of the partner counter; for a private bar, the menu is composed with you."
    },
    note: {
      fr: "Allergènes : demandez la fiche complète au comptoir — chaque verre peut être adapté.",
      en: "Allergens: ask at the counter for the full sheet — every glass can be adapted."
    },
    drinks: [
      { name: "Nocturne Nº 1", price: 16, abv: "27% vol",
        desc: { fr: "Bourbon, amaro, sirop de noix fumée, bitter cacao.", en: "Bourbon, amaro, smoked-walnut syrup, cacao bitters." },
        tags: ["signature"], allergens: { fr: "Noix", en: "Nuts" } },
      { name: "Velours", price: 15, abv: "22% vol",
        desc: { fr: "Gin, liqueur de violette, citron, blanc d'œuf.", en: "Gin, violet liqueur, lemon, egg white." },
        tags: ["signature"], allergens: { fr: "Œuf", en: "Egg" } },
      { name: "Jardin Secret", price: 14, abv: "9% vol",
        desc: { fr: "Gin, concombre, basilic, citron vert, tonic.", en: "Gin, cucumber, basil, lime, tonic." },
        tags: ["vegan"], allergens: { fr: "", en: "" } },
      { name: "Amaro Tonic", price: 12, abv: "7% vol",
        desc: { fr: "Amaro, tonic, orange sanguine, romarin.", en: "Amaro, tonic, blood orange, rosemary." },
        tags: ["vegan"], allergens: { fr: "", en: "" } },
      { name: "Nuit Blanche", price: 11, abv: "0.0% vol",
        desc: { fr: "Gin 0.0, verjus, sauge, soda — la nuit, sans l'alcool.", en: "0.0 gin, verjus, sage, soda — the night, without the alcohol." },
        tags: ["alcohol-free", "vegan"], allergens: { fr: "", en: "" } },
      { name: "Premier Rendez-vous", price: 10, abv: "0.0% vol",
        desc: { fr: "Shrub de framboise, citron, menthe, eau pétillante.", en: "Raspberry shrub, lemon, mint, sparkling water." },
        tags: ["alcohol-free", "vegan"], allergens: { fr: "", en: "" } }
    ]
  },

  /* ---------- PRIVATE BAR ----------
   maxGuests drives the guest slider: it recommends the
   smallest package that fits the guest count.              */
prive: {
  eyebrow: { fr: "Chez vous, chez eux, partout", en: "At yours, at theirs, anywhere" },
  title: { fr: "Le bar privé, à domicile", en: "The private bar, at home" },
  body: {
    fr: "Un anniversaire, un mariage, une soirée d'entreprise : Nocturne installe un vrai comptoir chez vous — station mobile, verrerie, glace, garnitures — et repart sans laisser de trace.",
    en: "A birthday, a wedding, a company night: Nocturne installs a real bar counter at your place — mobile station, glassware, ice, garnishes — and leaves without a trace."
  },
  guestLabel: { fr: "Vos invités", en: "Your guests" },
  guestWord: { fr: "invités", en: "guests" },
  recommended: { fr: "Formule conseillée :", en: "Recommended package:" },
  packages: [
    { name: "L'Essentiel", price: 390, maxGuests: 30,
      per: { fr: "par soirée", en: "per evening" },
      body: { fr: "Le bar mobile, un barman, 3 cocktails au choix et les classiques. Jusqu'à 30 invités, 4 heures de service.",
              en: "The mobile bar, one bartender, 3 cocktails of your choice plus the classics. Up to 30 guests, 4 hours of service." },
      meta: { fr: "1 barman · 4 h · 3 cocktails", en: "1 bartender · 4 hrs · 3 cocktails" },
      badge: null },
    { name: "La Signature", price: 690, maxGuests: 80,
      per: { fr: "par soirée", en: "per evening" },
      body: { fr: "Deux barmans, carte composée avec vous, le cocktail signature créé pour votre soirée et un verre de bienvenue. Jusqu'à 80 invités, 5 heures.",
              en: "Two bartenders, a menu composed with you, the signature cocktail created for your night and a welcome glass. Up to 80 guests, 5 hours." },
      meta: { fr: "2 barmans · 5 h · carte sur mesure", en: "2 bartenders · 5 hrs · bespoke menu" },
      badge: { fr: "La plus demandée", en: "Most booked" } },
    { name: "La Nocturne", price: 1190, maxGuests: 150,
      per: { fr: "par soirée", en: "per evening" },
      body: { fr: "Le bar entier : trois barmans, station double, carte complète, verrerie premium et service jusqu'au bout de la nuit. Jusqu'à 150 invités.",
              en: "The whole bar: three bartenders, a double station, the full menu, premium glassware and service until the end of the night. Up to 150 guests." },
      meta: { fr: "3 barmans · nuit entière", en: "3 bartenders · full night" },
      badge: null }
  ],
  facts: [
    { fr: "**Bruxelles** + 40 km", en: "**Brussels** + 40 km" },
    { fr: "Réponse sous **24 h**", en: "Reply within **24 hrs**" },
    { fr: "Devis **sans engagement**", en: "**No-obligation** quote" },
    { fr: "Matériel **tout inclus**", en: "Equipment **all included**" }
  ]
},

/* ---------- EVENTS ----------
   full: true shows "Complet / Sold out" instead of the link. */
events: {
  eyebrow: { fr: "Les soirées", en: "The nights" },
  title: { fr: "Nocturne, en résidence", en: "Nocturne, in residence" },
  items: [
    { date: { fr: "Chaque vendredi", en: "Every Friday" },
      name: { fr: "Vendredi Amaro", en: "Amaro Friday" },
      body: { fr: "La collection d'amari du comptoir, en dégustation guidée. Trois verres, une heure, douze places.",
              en: "The counter's amaro collection, in a guided tasting. Three glasses, one hour, twelve seats." },
      linkLabel: { fr: "Réserver", en: "Book" }, url: "", full: false },
    { date: { fr: "Samedi 17 janvier", en: "Saturday 17 January" },
      name: { fr: "Nuit du Smoked Old Fashioned", en: "Smoked Old Fashioned Night" },
      body: { fr: "Le Nº 1 et ses cousins fumés, servis au comptoir partenaire. Places limitées.",
              en: "Nº 1 and its smoked cousins, served at the partner counter. Limited seats." },
      linkLabel: { fr: "Billets", en: "Tickets" }, url: "", full: true },
    { date: { fr: "Sur demande", en: "On request" },
      name: { fr: "Atelier cocktail privé", en: "Private cocktail workshop" },
      body: { fr: "Deux heures pour apprendre trois classiques, shaker en main, chez vous ou au comptoir.",
              en: "Two hours to learn three classics, shaker in hand, at yours or at the counter." },
      linkLabel: { fr: "Demander une date", en: "Ask for a date" }, url: "", full: false }
  ]
},

/* ---------- WORDS ----------
   names is ONE line: the full attribution, per language.    */
testimonials: [
  { quote: { fr: "« Il a lu la soirée mieux que nous. À 23 h, le bar était devenu le cœur de la fête — et à la fin, tout était rangé. »",
             en: "“He read the night better than we did. By 11 pm the bar was the heart of the party — and by the end, everything was put away.”" },
    names: { fr: "Claire & Jonas D., mariage à Uccle", en: "Claire & Jonas D., wedding in Uccle" } },
  { quote: { fr: "« Le cocktail créé pour nos 10 ans est devenu la boisson de la maison. Les invités en parlent encore. »",
             en: "“The cocktail created for our 10th anniversary became the house drink. Guests still talk about it.”" },
    names: { fr: "Marc V., anniversaire privé, Ixelles", en: "Marc V., private birthday, Ixelles" } }
],

/* ---------- AVAILABILITY ----------
   The pill in the header. full: true turns the pill grey
   and shows the "fully booked" label instead.            */
availability: {
  full: false,
  label: { fr: "Disponible · janvier & février", en: "Available · January & February" },
  fullLabel: { fr: "Complet jusqu'à mars", en: "Fully booked until March" }
},

/* ---------- BOOKING ----------
   There is no platform here: people book the bartender
   himself. WhatsApp + the request form below.            */
booking: {
  eyebrow: { fr: "Votre date", en: "Your date" },
  title: { fr: "Réserver le barman", en: "Book the bartender" },
  body: {
    fr: "Racontez-moi votre soirée : la date, le lieu, le nombre d'invités. Je réponds sous 24 h avec un devis sans engagement — et si la date est libre, elle est pour vous.",
    en: "Tell me about your night: the date, the place, the guest count. I reply within 24 hrs with a no-obligation quote — and if the date is free, it is yours."
  },
  whatsappLabel: { fr: "WhatsApp direct", en: "Direct WhatsApp" },
  or: { fr: "Ou par le formulaire", en: "Or by the form" }
},
/* ---------- LEGAL ---------- */
legal: {
  line: "NOCTURNE SRL · BE 0123.456.789 · Rue fictive 12, 1050 Ixelles, Bruxelles",
  drink: {
    fr: "L'abus d'alcool est dangereux pour la santé — à consommer avec modération. Réservé aux adultes.",
    en: "Please drink responsibly. Adults only."
  }
},

/* ---------- INTERFACE TEXTS ---------- */
texts: {
  fr: {
    navMenu: "La carte", navPrive: "Bar privé", navEvents: "Soirées", navBook: "Réserver",
heroBook: "Réserver une date", heroMenu: "Voir les cocktails",
    openNow: "Ouvert · dernier service", closed: "Fermé", opensAt: "Ouvre à", today: "aujourd'hui",
    filters: { all: "Tous", signature: "Signatures", "alcohol-free": "Sans alcool", vegan: "Vegan" },
    tagLabels: { signature: "Signature", "alcohol-free": "0.0 %", vegan: "Vegan" },
    eventFull: "Complet",
    formName: "Votre nom", formDate: "Date de la soirée", formGuests: "Invités (environ)",
    formNote: "Votre soirée, en quelques mots", formSend: "Envoyer la demande",
    formFoot: "La demande ouvre votre e-mail, prête à partir — aucune donnée n'est gardée ici.",
    mailSubject: "Demande de bar privé — Nocturne",
    footerLine: "Barman privé à Bruxelles — comptoir partenaire, bar à domicile et soirées privées."
  },
  en: {
    navMenu: "The menu", navPrive: "Private bar", navEvents: "Nights", navBook: "Book",
    heroBook: "Book a date", heroMenu: "See the cocktails",
    openNow: "Open · last orders", closed: "Closed", opensAt: "Opens at", today: "today",
    filters: { all: "All", signature: "Signatures", "alcohol-free": "Alcohol-free", vegan: "Vegan" },
    tagLabels: { signature: "Signature", "alcohol-free": "0.0%", vegan: "Vegan" },
    eventFull: "Sold out",
    formName: "Your name", formDate: "Date of the night", formGuests: "Guests (roughly)",
    formNote: "Your night, in a few words", formSend: "Send the request",
    formFoot: "The request opens your email, ready to send — no data is kept here.",
    mailSubject: "Private bar request — Nocturne",
    footerLine: "Private bartender in Brussels — partner counter, bar at home and private nights."
  }
}

};






























/* ============================================================
   ★ ENGINE — you never need to edit below this line ★
   ============================================================ */

let currentLang = CONFIG.defaultLanguage;
let currentFilter = "all";

function pick(field) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[currentLang] || field.fr || field.en || "";
}

function t(key) { return CONFIG.texts[currentLang][key]; }

function formatPrice(n) { return "€" + n; }

function setText(id, value) {
  const el = document.getElementById(id);
  if (el) el.textContent = value;
}

function setPhoto(id, src, alt) {
  const el = document.getElementById(id);
  if (el) { el.src = src; if (alt) el.alt = alt; }
}

/* Turns **word** into bold — used in the proof strip and facts */
function rich(text) {
  return text.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
}

/* ---------- NAV + HEADER ---------- */
function buildNav() {
  const nav = document.getElementById("mainNav");
  nav.innerHTML = "";
  const links = [
    ["#carte", t("navMenu")],
    ["#prive", t("navPrive")],
    ["#soirees", t("navEvents")]
  ];
  links.forEach(function (pair) {
    const a = document.createElement("a");
    a.href = pair[0];
    a.textContent = pair[1];
    nav.appendChild(a);
  });
  setText("headerBook", t("navBook"));
}

/* ---------- HERO ---------- */
function buildHero() {
  setPhoto("heroPhoto", CONFIG.bar.heroPhoto);
  setText("heroEyebrow", pick(CONFIG.hero.eyebrow));
  setText("heroLine", pick(CONFIG.hero.line));
  setText("heroBook", t("heroBook"));
  setText("heroMenu", t("heroMenu"));
}

/* ---------- PROOF ---------- */
function buildProof() {
  const list = document.getElementById("proofList");
  list.innerHTML = "";
  CONFIG.proof.forEach(function (item) {
    const li = document.createElement("li");
    li.innerHTML = rich(pick(item));
    list.appendChild(li);
  });
}

/* ---------- SIGNATURE ---------- */
function buildSignature() {
  const s = CONFIG.signature;
  setPhoto("signaturePhoto", CONFIG.bar.signaturePhoto);
  setText("signatureEyebrow", pick(s.eyebrow));
  setText("signatureName", s.name);
  setText("signatureBody", pick(s.body));
  setText("signaturePrice", formatPrice(s.price));
  setText("signatureDetail", pick(s.detail));
  const row = document.getElementById("signatureTags");
  row.innerHTML = "";
  s.tags.forEach(function (tag) {
    const span = document.createElement("span");
    span.textContent = pick(tag);
    row.appendChild(span);
  });
}

/* ---------- MENU + FILTERS ---------- */
function buildMenu() {
  const m = CONFIG.menu;
  setText("menuEyebrow", pick(m.eyebrow));
  setText("menuTitle", pick(m.title));
  setText("menuBody", pick(m.body));
  setText("menuNote", pick(m.note));

  const filters = document.getElementById("menuFilters");
  filters.innerHTML = "";
  const labels = t("filters");
  Object.keys(labels).forEach(function (key) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "filter-btn" + (key === currentFilter ? " is-active" : "");
    btn.textContent = labels[key];
    btn.addEventListener("click", function () {
      currentFilter = key;
      buildMenu();
    });
    filters.appendChild(btn);
  });

  const list = document.getElementById("menuList");
  list.innerHTML = "";
  m.drinks.forEach(function (drink) {
    if (currentFilter !== "all" && drink.tags.indexOf(currentFilter) === -1) return;
    const div = document.createElement("div");
    div.className = "drink";

    const top = document.createElement("div");
    top.className = "drink-top";
    const name = document.createElement("span");
    name.className = "drink-name";
    name.textContent = drink.name;
    const dots = document.createElement("span");
    dots.className = "drink-dots";
    const price = document.createElement("span");
    price.className = "drink-price";
    price.textContent = formatPrice(drink.price);
    top.appendChild(name);
    top.appendChild(dots);
    top.appendChild(price);
    div.appendChild(top);

    const desc = document.createElement("p");
    desc.className = "drink-desc";
    desc.textContent = pick(drink.desc) + " · " + drink.abv;
    div.appendChild(desc);

    const tags = document.createElement("div");
    tags.className = "drink-tags";
    drink.tags.forEach(function (key) {
      const span = document.createElement("span");
      span.textContent = t("tagLabels")[key] || key;
      tags.appendChild(span);
    });
    if (pick(drink.allergens)) {
      const span = document.createElement("span");
      span.textContent = pick(drink.allergens);
      tags.appendChild(span);
    }
    div.appendChild(tags);

    list.appendChild(div);
  });
}

/* ---------- PRIVATE BAR + GUEST SLIDER ---------- */
function recommendedPackage(guests) {
  let best = CONFIG.prive.packages[CONFIG.prive.packages.length - 1];
  for (let i = 0; i < CONFIG.prive.packages.length; i++) {
    if (guests <= CONFIG.prive.packages[i].maxGuests) { best = CONFIG.prive.packages[i]; break; }
  }
  return best;
}

function buildPrive() {
  const p = CONFIG.prive;
  setText("priveEyebrow", pick(p.eyebrow));
  setText("priveTitle", pick(p.title));
  setText("priveBody", pick(p.body));
  setText("guestLabel", pick(p.guestLabel));
  setText("guestWord", pick(p.guestWord));

  const grid = document.getElementById("packageGrid");
  grid.innerHTML = "";
  const guests = parseInt(document.getElementById("guestRange").value, 10);
  const reco = recommendedPackage(guests);

  p.packages.forEach(function (pack) {
    const card = document.createElement("article");
    card.className = "package" + (pack === reco ? " is-recommended" : "");
    if (pack.badge) {
      const badge = document.createElement("span");
      badge.className = "package-badge";
      badge.textContent = pick(pack.badge);
      card.appendChild(badge);
    }
    const name = document.createElement("h3");
    name.className = "package-name";
    name.textContent = pack.name;
    card.appendChild(name);
    const price = document.createElement("p");
    price.className = "package-price";
    price.innerHTML = formatPrice(pack.price) + " <small>" + pick(pack.per) + "</small>";
    card.appendChild(price);
    const body = document.createElement("p");
    body.className = "package-body";
    body.textContent = pick(pack.body);
    card.appendChild(body);
    const meta = document.createElement("p");
    meta.className = "package-meta";
    meta.textContent = pick(pack.meta);
    card.appendChild(meta);
    grid.appendChild(card);
  });

  const hint = document.getElementById("guestHint");
  hint.innerHTML = pick(p.recommended) + " <strong>" + reco.name + "</strong> · " + formatPrice(reco.price);

  const facts = document.getElementById("priveFacts");
  facts.innerHTML = "";
  p.facts.forEach(function (fact) {
    const li = document.createElement("li");
    li.innerHTML = rich(pick(fact));
    facts.appendChild(li);
  });
}

function setupGuestSlider() {
  const range = document.getElementById("guestRange");
  range.addEventListener("input", function () {
    setText("guestCount", range.value);
    buildPrive();
  });
}

/* ---------- EVENTS ---------- */
function buildEvents() {
  setText("eventsEyebrow", pick(CONFIG.events.eyebrow));
  setText("eventsTitle", pick(CONFIG.events.title));
  const list = document.getElementById("eventsList");
  list.innerHTML = "";
  CONFIG.events.items.forEach(function (ev) {
    const row = document.createElement("div");
    row.className = "event";
    const date = document.createElement("span");
    date.className = "event-date";
    date.textContent = pick(ev.date);
    const mid = document.createElement("div");
    const name = document.createElement("h3");
    name.className = "event-name";
    name.textContent = pick(ev.name);
    const body = document.createElement("p");
    body.className = "event-body";
    body.textContent = pick(ev.body);
    mid.appendChild(name);
    mid.appendChild(body);
    row.appendChild(date);
    row.appendChild(mid);
    if (ev.full) {
      const full = document.createElement("span");
      full.className = "event-full";
      full.textContent = t("eventFull");
      row.appendChild(full);
    } else {
      const a = document.createElement("a");
      a.className = "event-link";
      a.textContent = pick(ev.linkLabel);
      if (ev.url) { a.href = ev.url; a.target = "_blank"; a.rel = "noopener"; }
      else { a.href = "#reserver"; }
      row.appendChild(a);
    }
    list.appendChild(row);
  });
}

/* ---------- GALLERY ---------- */
function buildGallery() {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";
  CONFIG.bar.gallery.forEach(function (src) {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "Nocturne";
    img.loading = "lazy";
    grid.appendChild(img);
  });
}

/* ---------- WORDS ---------- */
function buildWords() {
  const list = document.getElementById("wordsList");
  list.innerHTML = "";
  CONFIG.testimonials.forEach(function (word) {
    const fig = document.createElement("figure");
    fig.className = "word";
    const quote = document.createElement("blockquote");
    quote.textContent = pick(word.quote);
    const cap = document.createElement("figcaption");
    cap.textContent = pick(word.names);
    fig.appendChild(quote);
    fig.appendChild(cap);
    list.appendChild(fig);
  });
}

/* ---------- BOOKING ---------- */
function buildBooking() {
  const b = CONFIG.booking;
  setText("bookingEyebrow", pick(b.eyebrow));
  setText("bookingTitle", pick(b.title));
  setText("bookingBody", pick(b.body));
  setText("bookingOr", pick(b.or));

  const links = document.getElementById("bookingLinks");
  links.innerHTML = "";
  
  if (CONFIG.bar.whatsapp) {
    const wa = document.createElement("a");
    wa.className = "btn";
    wa.textContent = pick(b.whatsappLabel);
    wa.href = "https://wa.me/" + CONFIG.bar.whatsapp;
    wa.target = "_blank";
    wa.rel = "noopener";
    links.appendChild(wa);
  }

  setText("labelName", t("formName"));
  setText("labelDate", t("formDate"));
  setText("labelGuests", t("formGuests"));
  setText("labelNote", t("formNote"));
  setText("formSubmit", t("formSend"));
  setText("formNote", t("formFoot"));
  setText("footerName", CONFIG.bar.name);
  setText("footerLine", t("footerLine"));
  setText("footerLegal", CONFIG.legal.line);
  setText("footerDrink", pick(CONFIG.legal.drink));
}

function setupBookingForm() {
  const form = document.getElementById("bookingForm");
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    const name = document.getElementById("fieldName").value;
    const date = document.getElementById("fieldDate").value;
    const guests = document.getElementById("fieldGuests").value;
    const note = document.getElementById("fieldNote").value;
    const lines = [
      t("formName") + ": " + name,
      t("formDate") + ": " + date,
      t("formGuests") + ": " + guests,
      t("formNote") + ": " + note
    ];
    const href = "mailto:" + CONFIG.bar.email
      + "?subject=" + encodeURIComponent(t("mailSubject"))
      + "&body=" + encodeURIComponent(lines.join("\n"));
    window.location.href = href;
  });
}


/* ---------- AVAILABILITY PILL ---------- */
function buildAvailability() {
  const pill = document.getElementById("openPill");
  if (CONFIG.availability.full) {
    pill.textContent = pick(CONFIG.availability.fullLabel);
    pill.classList.add("is-closed");
  } else {
    pill.textContent = pick(CONFIG.availability.label);
    pill.classList.remove("is-closed");
  }
}
  

/* ---------- LANGUAGE ---------- */
function applyLanguage() {
  document.documentElement.lang = currentLang;
  buildNav();
  buildHero();
  buildProof();
  buildSignature();
  buildMenu();
  buildPrive();
  buildEvents();
  buildGallery();
  buildWords();
  buildBooking();
  buildAvailability();
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.classList.toggle("is-active", btn.dataset.lang === currentLang);
  });
}

function setupLangSwitch() {
  document.querySelectorAll(".lang-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentLang = btn.dataset.lang;
      applyLanguage();
    });
  });
}

/* ---------- HEADER, REVEAL, BACK TO TOP ---------- */
function setupHeader() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", function () {
    header.classList.toggle("scrolled", window.scrollY > 40);
  });
}

function setupReveal() {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) entry.target.classList.add("is-in");
    });
  }, { threshold: 0.12 });
  document.querySelectorAll("main section").forEach(function (section) {
    section.classList.add("reveal");
    observer.observe(section);
  });
}

function setupBackToTop() {
  const btn = document.getElementById("toTop");
  window.addEventListener("scroll", function () {
    btn.classList.toggle("is-visible", window.scrollY > 600);
  });
  btn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------- IGNITION ---------- */
applyLanguage();
setupLangSwitch();
setupGuestSlider();
setupBookingForm();
setupHeader();
setupReveal();
setupBackToTop();






