/* ===== TRANSLATIONS =====
   Turkish copy lives in the HTML. Elements marked with data-i18n (text),
   data-i18n-html (markup), data-i18n-placeholder or data-i18n-aria are
   switched to the English strings below when EN is selected. */
const translations = {
  en: {
    brand: { role: "Psychologist" },
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      blog: "Blog",
      faq: "FAQ",
      contact: "Contact",
      cta: "Request an Appointment",
      menu: "Open menu",
      abroad_short: "Abroad",
      abroad: "Online Therapy Abroad"
    },
    footer: {
      copy: "© 2026 Psychologist İlknur Yılmazgil · Adana, Türkiye",
      top: "Back to top",
      nav: "Footer menu",
      legal: "Legal",
      privacy: "Privacy Policy",
      cookies: "Cookie Policy",
      disclaimer: "Disclaimer",
      cookie_settings: "Cookie Preferences"
    },
    consent: {
      aria: "Cookie preferences",
      title: "Your cookie preferences",
      text: "This site uses Google cookies to show ads. If you accept, Google may show ads based on your interests; if you decline, no ads or ad cookies are loaded. You can change your choice at any time from “Cookie Preferences” at the bottom of the page.",
      policy: "Cookie Policy",
      accept: "Accept",
      reject: "Decline"
    },
    cta: {
      title: "Take a step<br>for yourself today.",
      text: "A more balanced, more aware life that feels closer to you is possible."
    },
    process: {
      eyebrow: "How does it work?",
      title: "A simple, safe path that suits you.",
      s1_title: "Request an Appointment",
      s1_text: "Apply easily through the form.",
      s2_title: "Initial Conversation",
      s2_text: "We have a short talk to understand your needs.",
      s3_title: "Your Own Process",
      s3_text: "We create a science-based roadmap aligned with your goals."
    },
    home: {
      hero: {
        script: "Feeling better is possible.",
        title: "I'm here<br>for a life closer<br>to yourself.",
        lead: "Whether you live in Türkiye or anywhere else in the world, I'm here to walk alongside you through anxiety, stress, relationship struggles, self-esteem, life abroad and life transitions. I offer a science-based, compassionate psychological support process tailored to you.",
        services: "Explore My Services",
        blog: "Read the Blog"
      },
      focus: {
        f1: "Anxiety & Stress",
        f2: "Emotion Regulation",
        f3: "Relationships",
        f4: "Self-Esteem",
        f5: "Life Transitions",
        f6: "Self-Discovery"
      },
      intro: {
        script: "Hi, I'm İlknur.",
        title: "I truly believe<br>in human stories.",
        text: "Through my psychology training and clinical experience, I accompany people as they come to understand themselves better and remember their strengths in difficult times. Within a science-based, ethical and safe framework, I believe every person's journey is unique.",
        btn: "More About Me"
      },
      values: {
        v1: "Scientific, up-to-date approaches",
        v2: "A safe, non-judgmental space",
        v3: "A personal, holistic process",
        v4: "Online from anywhere, in person in Adana"
      },
      abroad: {
        eyebrow: "For those living abroad",
        title: "Even far from home,<br>a space to talk in your own language.",
        text: "From Germany to Canada, wherever you live: I offer online sessions in Turkish for loneliness, culture shock, motherhood far from family or the challenges of studying abroad.",
        btn: "Online Therapy in Turkish",
        v1: "Sessions in Turkish, your mother tongue",
        v2: "Times shown in your own time zone",
        v3: "Free 30-minute introductory call",
        v4: "On a secure video platform"
      },
      blog: {
        title: "Writing on psychology and everyday life",
        all: "All Articles",
        more: "Read more"
      }
    },
    about: {
      lead: "As Psychologist İlknur Yılmazgil, I focus on women's mental health.",
      p1: "As Psychologist İlknur Yılmazgil, I focus on women's mental health. I'm with you through motherhood, relationship challenges, anxiety and personal growth.",
      p2: "I work in a safe, non-judgmental and warm environment, treating each client as a unique individual with their own story.",
      approaches: "Approaches I work with",
      areas_eyebrow: "Areas of focus",
      areas_title: "Where can I help?",
      edu_eyebrow: "Education & experience",
      edu_title: "My academic background"
    },
    services: {
      script: "How can I walk alongside you?",
      title: "How Can I Help?",
      lead: "Evidence-based therapy services shaped around your individual needs.",
      s1_title: "Individual Therapy",
      s1_desc: "One-on-one sessions for anxiety, depression, self-esteem issues and personal growth.",
      s2_title: "Motherhood Support",
      s2_desc: "Specialized support for postpartum challenges, baby anxiety and the identity shift that comes with motherhood.",
      s3_title: "Relationship Therapy",
      s3_desc: "Work on communication issues, attachment patterns and emotional intimacy between partners.",
      s4_title: "Online Sessions",
      s4_desc: "Safe and effective therapy sessions from wherever you are, in the comfort of your home.",
      s5_title: "Group Therapy",
      s5_desc: "Supportive group sessions where you heal alongside others with similar experiences.",
      s6_title: "Workshops",
      s6_desc: "Guided workshops on self-compassion, boundary setting and emotional awareness.",
      faq_title: "Have a question in mind?",
      faq_text: "Session length, online therapy and confidentiality: I've gathered the most common questions in one place.",
      faq_link: "Frequently Asked Questions"
    },
    faq: {
      script: "The questions on your mind",
      title: "Frequently Asked Questions",
      lead: "Answers to what people often wonder before starting therapy. If you can't find your question here, feel free to write to me."
    },
    booking: {
      script: "I'm here for the first step.",
      title: "Plan Your Session",
      lead: "Choose a suitable time from the online calendar; times are shown in your own time zone. The first conversation for your questions is completely free.",
      i1_title: "Session Length",
      i1_text: "Individual sessions last 50 minutes. The first introductory call is 30 minutes and free of charge.",
      i2_title: "Online Session",
      i2_text: "The meeting link for the secure video platform is sent by email. You can join from abroad too; sessions are held in Turkish.",
      i3_title: "In Person",
      i3_text: "The clinic address in Adana is shared after your appointment is confirmed.",
      i4_title: "Cancellation Policy",
      i4_text: "Please let me know at least 24 hours in advance to cancel a session.",
      mail: "For your questions",
      steps_eyebrow: "Before the first session",
      steps_title: "What should you know before your first session?",
      st1_title: "Book a Time",
      st1_text: "Pick a suitable day and time from the calendar. A confirmation email will follow.",
      st2_title: "No Preparation",
      st2_text: "You don't need to prepare anything. Just being yourself is enough.",
      st3_title: "First Meeting",
      st3_text: "We get to know each other. You talk, I listen. A comfortable, safe setting."
    },
    blog: {
      eyebrow: "Blog",
      title: "Writing on psychology and everyday life",
      lead: "Clear, science-based articles on life abroad, mental health, motherhood, relationships and personal growth.",
      filters: "Categories",
      f_all: "All",
      f_abroad: "Life Abroad",
      f_support: "Psychological Support",
      f_motherhood: "Motherhood",
      f_anxiety: "Anxiety",
      f_selfcomp: "Self-Compassion",
      f_relationships: "Relationships",
      f_growth: "Personal Growth",
      featured: "Featured",
      read: "Read the article",
      soon: "Coming soon",
      empty: "There are no articles in this category yet.",
      nl_title: "Hear about new articles",
      nl_text: "Don't miss new writing on mental health, motherhood and personal growth. No spam, only meaningful content.",
      nl_placeholder: "Your email address",
      nl_btn: "Subscribe",
      nl_sent: "Your email app is opening; sending the prepared message is all it takes."
    },
    post: {
      back: "All articles",
      related: "Related articles",
      cta_title: "Would you like support with this?",
      more: "Read more",
      share: "Share this article",
      share_wa: "Share on WhatsApp",
      share_x: "Share on X",
      share_fb: "Share on Facebook",
      share_in: "Share on LinkedIn",
      copy: "Copy link",
      copied: "Link copied.",
      author_aria: "About the author",
      author_label: "Written by",
      author_bio: "She works on women's mental health, motherhood, anxiety and relationships, drawing on Cognitive Behavioural Therapy, Schema Therapy and Acceptance and Commitment Therapy. She sees clients in person in Adana and online, both in Türkiye and abroad.",
      note: "This article is for general information only and does not replace an individual assessment, diagnosis or treatment by a mental health professional. If you are thinking about harming yourself or someone else, or are in an emergency, call <strong>112</strong> or your local emergency number.",
      note_link: "Disclaimer",
      cta_abroad: "Online Therapy in Turkish"
    },
    abroad: {
      script: "Wherever you are.",
      title: "Online psychological support in Turkish for those living abroad",
      lead: "From Germany to the Netherlands, from the UK to Canada: wherever you live, I offer a safe, non-judgmental space where you can talk about your feelings in your mother tongue.",
      how_btn: "How Do Sessions Work?",
      who_eyebrow: "Who is it for?",
      who_title: "A space for the challenges of life abroad",
      why_eyebrow: "Why your mother tongue?",
      why_title: "Feelings are easier to put into words in your mother tongue",
      topics: "Topics we can work on together",
      how_eyebrow: "Process",
      how_title: "How do sessions work?",
      s1_title: "Choose a time",
      s1_text: "The booking calendar shows times in the time zone of the country you're in.",
      s2_title: "Free introductory call",
      s2_text: "In the first 30-minute call we look at your needs and expectations together.",
      s3_title: "Online sessions",
      s3_text: "50-minute sessions take place on a secure video platform; the link is sent by email.",
      faq_eyebrow: "Common questions",
      faq_title: "Questions on your mind",
      cta_title: "Being far away<br>doesn't mean being alone.",
      cta_text: "As a first step, you can request a free 30-minute introductory call."
    },
    contact: {
      script: "You can write to me.",
      title: "I'd Love to Talk with You",
      lead: "Don't hesitate to reach out whenever you have a concern or something you're wondering about.",
      email_label: "Email",
      city_label: "City",
      city_val: "Adana, Türkiye",
      mode_label: "Session Type",
      mode_val: "Online & In-Person",
      hours_title: "Response Hours",
      d1: "Monday – Friday",
      d2: "Saturday",
      d3: "Sunday",
      closed: "Closed",
      form_title: "Send a Message",
      form_note: "I usually reply within 24 hours.",
      form_name: "Your Name",
      form_name_ph: "Name and surname",
      form_email: "Your Email",
      form_topic: "Topic",
      form_topic_opt0: "Choose a topic",
      form_topic_opt1: "Individual Therapy",
      form_topic_opt2: "Motherhood Support",
      form_topic_opt3: "Online Session",
      form_topic_opt4: "Group Therapy",
      form_topic_opt5: "Other",
      form_mode: "Session Preference",
      mode_online: "Online",
      mode_inperson: "In Person",
      mode_any: "No preference",
      form_message: "Your Message",
      form_message_ph: "You can briefly tell me about yourself and what brings you here...",
      form_btn: "Send",
      form_fine: "When you press Send, your email app opens with your message ready.",
      mail_subject: "Message from the website",
      form_sent: "Your email app is opening. Sending the prepared message is all it takes; I'll get back to you as soon as possible."
    }
  }
};

const EMAIL = "psk.ilknuryilmazgil@gmail.com";
const ADSENSE_CLIENT = "ca-pub-4423286977241665";
const CONSENT_KEY = "cookieConsent";
/* Site root, worked out from this script's own URL (js/main.js), so links
   built here work from blog/ pages too. */
const SITE_ROOT = (() => {
  const script = document.currentScript;
  return script && script.src ? new URL("../", script.src).href : "";
})();

/* ===== LANGUAGE MANAGEMENT ===== */
const I18N_ATTRS = {
  i18n: (el, v) => { el.textContent = v; },
  i18nHtml: (el, v) => { el.innerHTML = v; },
  i18nPlaceholder: (el, v) => { el.placeholder = v; },
  i18nAria: (el, v) => { el.setAttribute("aria-label", v); }
};
const originals = new Map();
let currentLang = readLang();

function readLang() {
  try { return localStorage.getItem("lang") === "en" ? "en" : "tr"; } catch (e) { return "tr"; }
}

function lookup(dict, key) {
  return key.split(".").reduce((node, k) => (node && node[k] !== undefined ? node[k] : undefined), dict);
}

function rememberOriginal(el, attr) {
  if (!originals.has(el)) originals.set(el, {});
  const store = originals.get(el);
  if (attr in store) return;
  if (attr === "i18n") store[attr] = el.textContent;
  else if (attr === "i18nHtml") store[attr] = el.innerHTML;
  else if (attr === "i18nPlaceholder") store[attr] = el.placeholder;
  else store[attr] = el.getAttribute("aria-label") || "";
}

function applyTranslations(lang) {
  Object.keys(I18N_ATTRS).forEach(attr => {
    const selector = "[data-" + attr.replace(/[A-Z]/g, c => "-" + c.toLowerCase()) + "]";
    document.querySelectorAll(selector).forEach(el => {
      rememberOriginal(el, attr);
      const value = lang === "tr" ? originals.get(el)[attr] : lookup(translations[lang], el.dataset[attr]);
      if (value !== undefined) I18N_ATTRS[attr](el, value);
    });
  });
}

function setLang(lang) {
  currentLang = lang;
  try { localStorage.setItem("lang", lang); } catch (e) { /* private mode */ }
  document.documentElement.lang = lang;
  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle("active", active);
    btn.setAttribute("aria-pressed", active);
  });
  applyTranslations(lang);
}

function t(key, fallback) {
  return currentLang === "tr" ? fallback : (lookup(translations[currentLang], key) || fallback);
}

/* ===== HEADER ===== */
function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 4);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ===== MOBILE MENU ===== */
function initMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.getElementById("site-nav");
  if (!toggle || !nav) return;
  const setOpen = open => {
    toggle.setAttribute("aria-expanded", open);
    nav.classList.toggle("is-open", open);
  };
  toggle.addEventListener("click", () => setOpen(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", e => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  const desktop = window.matchMedia("(min-width: 1080px)");
  const onChange = e => { if (e.matches) setOpen(false); };
  if (desktop.addEventListener) desktop.addEventListener("change", onChange);
  else desktop.addListener(onChange);
}

/* ===== SCROLL REVEAL ===== */
function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("is-visible"));
    return;
  }
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  items.forEach(el => observer.observe(el));
}

/* ===== MAIL HELPERS ===== */
function openMail(subject, body) {
  window.location.href = "mailto:" + EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);
}

function showNote(note, text) {
  if (!note) return;
  note.textContent = text;
  note.hidden = false;
}

/* ===== CONTACT FORM =====
   No backend yet: the form composes an email in the visitor's mail app
   instead of pretending the message was sent. */
function initContactForm() {
  const form = document.getElementById("contactForm");
  if (!form) return;
  const note = document.getElementById("formNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const topicSelect = form.querySelector("select[name='topic']");
    const topic = topicSelect && topicSelect.value ? topicSelect.options[topicSelect.selectedIndex].text : "";
    const modeInput = form.querySelector("input[name='mode']:checked");
    const mode = modeInput ? modeInput.nextElementSibling.textContent.trim() : "";
    const lines = [
      t("contact.form_name", "Ad Soyad") + ": " + data.get("name"),
      t("contact.email_label", "E-posta") + ": " + data.get("email")
    ];
    if (topic) lines.push(t("contact.form_topic", "Konu") + ": " + topic);
    if (mode) lines.push(t("contact.form_mode", "Seans Tercihi") + ": " + mode);
    lines.push("", data.get("message") || "");
    const subject = t("contact.mail_subject", "Web sitesinden mesaj") + (topic ? " – " + topic : "");
    openMail(subject, lines.join("\n"));
    showNote(note, t("contact.form_sent", "E-posta uygulaman açılıyor. Hazırlanan mesajı göndermen yeterli; en kısa sürede dönüş yapacağım."));
  });
}

/* ===== NEWSLETTER ===== */
function initNewsletter() {
  const form = document.getElementById("newsletterForm");
  if (!form) return;
  const note = document.getElementById("newsletterNote");
  form.addEventListener("submit", e => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    const email = new FormData(form).get("email");
    openMail(
      currentLang === "en" ? "Blog newsletter" : "Blog bülteni",
      (currentLang === "en" ? "I'd like to hear about new articles: " : "Yeni yazılardan haberdar olmak istiyorum: ") + email
    );
    showNote(note, t("blog.nl_sent", "E-posta uygulaman açılıyor; hazırlanan mesajı göndermen yeterli."));
  });
}

/* ===== BLOG FILTERS ===== */
function initBlogFilters() {
  const buttons = document.querySelectorAll(".filter-btn[data-filter]");
  if (!buttons.length) return;
  const items = document.querySelectorAll("[data-category]");
  const empty = document.getElementById("filterEmpty");
  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      let shown = 0;
      buttons.forEach(b => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", b === btn);
      });
      items.forEach(item => {
        const match = filter === "all" || item.dataset.category === filter;
        item.hidden = !match;
        if (match) shown += 1;
      });
      if (empty) empty.hidden = shown > 0;
    });
  });
}

/* ===== COOKIE CONSENT & ADS =====
   Google AdSense loads only on pages marked <body data-ads>, and only after
   the visitor accepts cookies. Declining loads no ad script and no ad
   cookies. The choice is kept in localStorage and can be changed from the
   "Çerez Tercihleri" link in the footer ([data-cookie-settings]). */
function readConsent() {
  try { return localStorage.getItem(CONSENT_KEY); } catch (e) { return null; }
}

function saveConsent(value) {
  try { localStorage.setItem(CONSENT_KEY, value); } catch (e) { /* private mode */ }
}

function loadAds() {
  if (!document.body.hasAttribute("data-ads") || document.getElementById("adsense-js")) return;
  const script = document.createElement("script");
  script.id = "adsense-js";
  script.async = true;
  script.crossOrigin = "anonymous";
  script.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + ADSENSE_CLIENT;
  document.head.appendChild(script);
}

function buildConsentBanner() {
  const banner = document.createElement("section");
  banner.className = "consent";
  banner.hidden = true;
  banner.setAttribute("aria-label", "Çerez tercihleri");
  banner.dataset.i18nAria = "consent.aria";
  banner.innerHTML =
    '<div class="consent-copy">' +
      '<p class="consent-title" data-i18n="consent.title">Çerez tercihleriniz</p>' +
      '<p class="consent-text"><span data-i18n="consent.text">Bu sitede reklam göstermek için Google çerezleri kullanılır. Kabul ederseniz Google, ilgi alanlarınıza göre reklam gösterebilir; reddederseniz reklam ve reklam çerezleri yüklenmez. Tercihinizi sayfanın altındaki “Çerez Tercihleri” bağlantısından istediğiniz zaman değiştirebilirsiniz.</span> ' +
      '<a href="' + SITE_ROOT + 'cerez-politikasi.html" data-i18n="consent.policy">Çerez Politikası</a></p>' +
    '</div>' +
    '<div class="consent-actions">' +
      '<button type="button" class="btn btn-outline btn-sm" data-consent="denied" data-i18n="consent.reject">Reddet</button>' +
      '<button type="button" class="btn btn-primary btn-sm" data-consent="granted" data-i18n="consent.accept">Kabul Et</button>' +
    '</div>';
  document.body.appendChild(banner);

  banner.addEventListener("click", e => {
    const btn = e.target.closest("[data-consent]");
    if (!btn) return;
    const previous = readConsent();
    const choice = btn.dataset.consent;
    saveConsent(choice);
    banner.hidden = true;
    if (choice === "granted") loadAds();
    // Ads already on the page cannot be unloaded: reload without them.
    else if (previous === "granted" && document.getElementById("adsense-js")) window.location.reload();
  });
  return banner;
}

function initConsent() {
  const banner = buildConsentBanner();
  const consent = readConsent();
  if (consent === "granted") loadAds();
  else if (consent !== "denied") banner.hidden = false;

  document.querySelectorAll("[data-cookie-settings]").forEach(link => {
    link.addEventListener("click", () => {
      banner.hidden = false;
      const first = banner.querySelector("[data-consent]");
      if (first) first.focus();
    });
  });
}

/* ===== SHARE: COPY LINK ===== */
function initShare() {
  document.querySelectorAll("[data-copy-link]").forEach(btn => {
    const note = btn.closest(".article-share") && btn.closest(".article-share").querySelector(".share-note");
    btn.addEventListener("click", () => {
      const url = btn.dataset.copyLink || window.location.href;
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText(url).then(() => {
        showNote(note, t("post.copied", "Bağlantı kopyalandı."));
      }, () => { /* clipboard blocked: nothing to do */ });
    });
  });
}

/* ===== INIT ===== */
document.addEventListener("DOMContentLoaded", () => {
  initHeader();
  initMenu();
  initReveal();
  initContactForm();
  initNewsletter();
  initBlogFilters();
  initConsent();
  initShare();

  document.querySelectorAll(".lang-toggle button").forEach(btn => {
    btn.addEventListener("click", () => setLang(btn.dataset.lang));
  });
  setLang(currentLang);
});
