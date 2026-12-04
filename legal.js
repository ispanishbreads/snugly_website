/* =========================================================
   legal.js: Privacy policy / Terms & conditions / Cookies
   ========================================================= */
(() => {
  const UPDATED = "October 17, 2026";
  const EMAIL = "hello@snugly.ph";

  /* ---------- 1. THE WORDING ---------- */
  const PAGES = {
    privacy: {
      label: "Privacy policy", title: "Privacy policy",
      intro: "We only ask for what we need to get your friend to you safely. Here is what we collect, why, and the choices you have.",
      sections: [
        { t: "Who we are", h: `<p>snugly ("we", "us") is a plush shop based in the Philippines. This policy explains how we handle your personal information when you shop, personalize, make a wishlist or write to us. We follow the Data Privacy Act of 2012 (Republic Act No. 10173).</p><p>Questions? Write to us any time at <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>` },
        { t: "What we collect", h: `<p>We collect only what is needed for the things you ask us to do:</p><ul><li><b>Your details:</b> name, email, mobile number and delivery address.</li><li><b>Your orders:</b> what you bought, the amount, and any personalization text (like a name to stitch).</li><li><b>Your payment choice:</b> GCash, Maya, card or cash on delivery. Card and wallet details are handled by the payment provider, not stored by us.</li><li><b>Your reviews:</b> your name, rating, words and up to 3 photos you choose to share.</li><li><b>Your messages:</b> anything you send through Say hello or by email.</li><li><b>Your bag and wishlist:</b> saved in your browser so they are still there when you come back.</li></ul>` },
        { t: "How we use it", h: `<ul><li>To take, make, pack and deliver your order.</li><li>To send order updates and answer your questions.</li><li>To send our newsletter and your welcome offer, only if you subscribe. You can unsubscribe any time.</li><li>To show your review on the product page.</li><li>To keep the shop safe and to follow the law.</li></ul>` },
        { t: "Who we share it with", h: `<p>We <b>never sell</b> your information. We share only what is needed with people who help us run the shop:</p><ul><li>Couriers and delivery partners, so your parcel finds you.</li><li>Payment providers, so your payment goes through.</li><li>Tools we use for email and website hosting, under a promise to protect your data.</li><li>Authorities, only when the law requires it.</li></ul>` },
        { t: "How long we keep it", h: `<p>We keep your information only as long as we need it for the purposes above, including keeping order records as required for tax and accounting. When we no longer need it, we delete it or make it anonymous.</p>` },
        { t: "Your rights", h: `<p>Under the Data Privacy Act you have the right to:</p><ul><li>Be informed about how your data is used.</li><li>Access the data we hold about you.</li><li>Correct anything that is wrong.</li><li>Object to, or ask us to stop, certain uses.</li><li>Ask us to erase or block your data.</li><li>Receive a copy of your data.</li><li>Complain to the National Privacy Commission if you feel your rights were not respected.</li></ul><p>To use any of these, email <a href="mailto:${EMAIL}">${EMAIL}</a>. We will reply as soon as we can.</p>` },
        { t: "Keeping it safe", h: `<p>We use sensible technical and organizational steps to protect your information. No website can promise perfect security, but we take care of your data the way we take care of your plush.</p>` },
        { t: "Little ones", h: `<p>Our shop is for grown-ups buying for little ones. If you are under 18, please ask a parent or guardian before placing an order or sending us your details. We do not knowingly collect information from children.</p>` },
        { t: "Changes to this policy", h: `<p>If we change this policy, we will post the new version here with a new "last updated" date. For big changes we will let you know by email or on the site.</p>` },
      ],
    },

    terms: {
      label: "Terms & conditions", title: "Terms & conditions",
      intro: "The simple ground rules for shopping at snugly. By placing an order or using this site, you agree to them.",
      sections: [
        { t: "Using our shop", h: `<p>You may use this site to browse and buy for yourself or as a gift. Please give us true and complete information, and keep your account details private. If you are under 18, please shop together with a parent or guardian.</p>` },
        { t: "Orders and prices", h: `<ul><li>All prices are in Philippine pesos (₱).</li><li>An order is confirmed when we send you an order confirmation, not when you press the button.</li><li>If we spot a mistake in a price or description, we may cancel the order and give you a full refund.</li><li>Stock is limited. If an item sells out, we will contact you with options.</li></ul>` },
        { t: "Payment", h: `<p>We accept GCash, Maya, Visa, Mastercard and cash on delivery. Online payments are handled by secure payment providers. For cash on delivery, please have the exact amount ready for the courier.</p>` },
        { t: "Personalized friends", h: `<p>Personalized items are made just for you, so please check your spelling before you order. Because each one is made to order, we cannot change or take back a personalized item unless it arrives damaged or is not what you ordered.</p><p>Learn how it works on our <a href="personalizing.html">personalizing page</a>.</p>` },
        { t: "Delivery and returns", h: `<p>Delivery times, fees and our return steps are explained on our <a href="info.html?c=delivery">Delivery &amp; Returns</a> page, which is part of these terms.</p>` },
        { t: "Safety and care", h: `<p>Please follow the age guidance and care instructions for each friend. Read more in <a href="info.html?c=safetycare">Safety &amp; care</a> and see how we take sizes on <a href="info.html?c=measure">How we measure</a>. Sizes are approximate and can differ slightly from piece to piece.</p>` },
        { t: "Reviews and photos", h: `<p>When you post a review or photo, you confirm it is yours and that it is honest and kind. You allow us to show it on our site and social pages. We may remove anything that is rude, unsafe or not about our products.</p>` },
        { t: "Our content", h: `<p>The snugly name, logo, characters, photos, designs and words on this site belong to us. Please do not copy or use them without our written permission, except for sharing a link or a product for personal, non-commercial use.</p>` },
        { t: "Limits of responsibility", h: `<p>We work hard to keep the shop running and accurate, but we cannot promise it will always be free of errors or interruptions. To the extent allowed by law, we are not responsible for indirect or unexpected losses. Nothing here limits your rights under Philippine consumer law.</p>` },
        { t: "Governing law", h: `<p>These terms are governed by the laws of the Republic of the Philippines. If we cannot sort out a problem together, it will be handled by the proper courts in the Philippines.</p>` },
        { t: "Changes and contact", h: `<p>We may update these terms from time to time. The version on this page on the day you order is the one that applies to your order. Questions? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>` },
      ],
    },

    cookies: {
      label: "Cookies", title: "Cookies",
      intro: "Little bits of information your browser keeps so the shop can remember you. Here is what we use, and you decide what is allowed.",
      prefs: true,
      sections: [
        { t: "What are cookies?", h: `<p>Cookies are tiny files a website saves in your browser. We also use similar tools, like your browser's own storage. They help a site remember things such as what is in your bag.</p>` },
        { t: "What we use them for", h: `<ul><li><b>Essential:</b> keep your bag and wishlist, and keep the shop working. These are always on, because the shop cannot work without them.</li><li><b>Preferences:</b> remember small choices you make on the site.</li><li><b>Analytics:</b> help us understand which pages are loved, so we can improve. Only used if you allow it.</li><li><b>Marketing:</b> help us show you relevant offers. Only used if you allow it.</li></ul>` },
        { t: "Other websites", h: `<p>When you follow a link to Instagram, Facebook, TikTok or YouTube, or pay with a provider such as GCash or Maya, those sites may set their own cookies. We do not control them, so please check their policies.</p>` },
        { t: "Your choices", h: `<p>Use the panel below to choose what is allowed. You can also delete or block cookies in your browser settings, but then some parts of the shop, like your bag, may not work.</p><p>More about how we handle your data is in our <a href="privacy.html">Privacy policy</a>. Questions? Email <a href="mailto:${EMAIL}">${EMAIL}</a>.</p>` },
      ],
    },
  };

  const PREFS = [
    { k: "essential",   name: "Essential",   d: "Keeps your bag, wishlist and checkout working.", locked: true },
    { k: "preferences", name: "Preferences", d: "Remembers small choices you make on the site." },
    { k: "analytics",   name: "Analytics",   d: "Shows us which pages are loved, so we can improve." },
    { k: "marketing",   name: "Marketing",   d: "Lets us show you offers you might like." },
  ];

  /* ---------- 2. THE DESIGN (WITH MOBILE FIXES) ---------- */
  const css = `
:root {
  --bg-1:#F3E9DB; --bg-2:#FAF5EC;
  --blob-1:#F7E6D0; --blob-2:#EBCFAE; --blob-3:#FFF3DC; --blob-4:#F1DCC4;
  --shadow:rgba(120,90,50,.15);
  --hdr: 72px; /* height of your fixed header: adjust to match header.js */
}
html { scroll-behavior: smooth; -webkit-text-size-adjust: 100%; }
body { min-height: 100vh; min-height: 100dvh; overflow-x: clip; }

.lg {
  --gut: max(16px, env(safe-area-inset-left), env(safe-area-inset-right));
  width: min(900px, calc(100% - 2 * var(--gut)));
  margin: 0 auto;
  padding: calc(var(--hdr) + clamp(16px, 4vw, 48px)) 0 calc(64px + env(safe-area-inset-bottom));
  color: var(--text);
  overflow-wrap: anywhere;
}
.lg h1 { font-size: clamp(30px, 7vw, 64px); font-weight: 600; letter-spacing: -.04em; line-height: 1.1; margin-bottom: 16px; }
.lg h2 { font-size: clamp(20px, 3.5vw, 32px); font-weight: 600; letter-spacing: -.03em; line-height: 1.2; margin-bottom: 12px; }
.lg p  { font-size: clamp(15px, 1.6vw, 17px); line-height: 1.6; opacity: .8; margin-bottom: 16px; max-width: 60ch; }
.lg-eyebrow { display: inline-block; margin-bottom: 16px; font-size: 11px; font-weight: 600; letter-spacing: .1em; text-transform: uppercase; opacity: .6; }
.lg a { color: var(--text); font-weight: 500; text-decoration: underline; text-underline-offset: 3px; }

/* HERO */
.lg-hero { display: flex; flex-direction: column; align-items: flex-start; padding: 10px 0 30px; margin-bottom: 30px; border-bottom: 1px solid rgba(42,30,10,.1); }
.lg-tabs { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 24px; }
.lg-tab { display: inline-flex; align-items: center; min-height: 40px; padding: 0 16px; border-radius: 999px; font-size: 12.5px; font-weight: 600; white-space: nowrap; text-decoration: none !important; color: var(--text); background: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8); transition: background .3s; }
.lg-tab:hover { background: #fff; }
.lg-tab.is-on { background: var(--text); color: #fff; box-shadow: none; }

/* LAYOUT */
.lg-wrap { display: grid; grid-template-columns: 240px minmax(0, 1fr); gap: 48px; align-items: start; }

/* TOC (desktop) */
.lg-toc { position: sticky; top: calc(var(--hdr) + 24px); }
.lg-toc h2 { font-size: 11px; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; opacity: .5; margin-bottom: 16px; }
.lg-toc ol { list-style: none; margin: 0; padding: 0; display: grid; gap: 4px; }
.lg-toc a { display: block; padding: 8px 0; font-size: 14px; text-decoration: none !important; color: var(--text); opacity: .6; transition: opacity .3s, padding-left .3s; }
.lg-toc a:hover, .lg-toc a.is-on { opacity: 1; font-weight: 600; padding-left: 8px; }

/* SECTIONS */
.lg-body { display: grid; gap: 32px; min-width: 0; }
.lg-sec { scroll-margin-top: calc(var(--hdr) + 24px); }
.lg-sec ul { margin: 0 0 20px; padding: 0; list-style: none; display: grid; gap: 10px; }
.lg-sec li { position: relative; padding-left: 20px; line-height: 1.55; font-size: 15px; opacity: .8; }
.lg-sec li::before { content: ""; position: absolute; left: 2px; top: .6em; width: 6px; height: 6px; border-radius: 50%; background: var(--text); opacity: .4; }

/* COOKIE CHOICES */
.lg-prefs { display: grid; gap: 12px; margin: 24px 0; }
.lg-pref { display: flex; align-items: flex-start; justify-content: space-between; gap: 16px; padding: 16px; border-radius: 20px; background: rgba(255,255,255,.4); box-shadow: inset 0 0 0 1px rgba(255,255,255,.6); }
.lg-pref > div { min-width: 0; }
.lg-pref b { display: block; font-size: 15px; font-weight: 600; margin-bottom: 2px; }
.lg-pref small { display: block; font-size: 13px; opacity: .7; line-height: 1.4; }

.lg-sw { position: relative; flex: none; width: 46px; height: 28px; margin-top: 2px; border: 0; border-radius: 999px; background: rgba(42,30,10,.2); box-shadow: inset 0 1px 3px rgba(0,0,0,.15); transition: background .4s; cursor: pointer; -webkit-tap-highlight-color: transparent; }
.lg-sw::before { content: ""; position: absolute; inset: -8px -4px; } /* bigger tap area */
.lg-sw::after { content: ""; position: absolute; left: 3px; top: 3px; width: 22px; height: 22px; border-radius: 50%; background: #fff; box-shadow: 0 3px 8px rgba(0,0,0,.25); transition: transform .5s var(--ease-spring, ease); }
.lg-sw[aria-checked="true"] { background: var(--text); }
.lg-sw[aria-checked="true"]::after { transform: translateX(18px); }
.lg-sw:disabled { opacity: .5; cursor: not-allowed; }

.lg-actions { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin-top: 20px; }
.lg-btn { display: inline-flex; align-items: center; justify-content: center; min-height: 44px; padding: 0 20px; border: 0; border-radius: 999px; font-size: 13px; font-weight: 600; letter-spacing: .02em; text-align: center; color: var(--text); background: rgba(255,255,255,.6); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8); transition: transform .3s, background .3s; cursor: pointer; }
.lg-btn:hover { transform: translateY(-2px); background: #fff; }
.lg-btn.main { color: #fff; background: var(--text); box-shadow: none; }
.lg-btn.main:hover { background: #000; }
.lg-msg { font-size: 12px; min-height: 16px; font-weight: 500; width: 100%; }

/* HELP BOX */
.lg-help { display: flex; flex-direction: column; align-items: flex-start; gap: 16px; margin-top: 40px; padding: 24px; border-radius: 24px; background: rgba(255,255,255,.4); box-shadow: inset 0 0 0 1px rgba(255,255,255,.6); }
.lg-help p { margin: 0; font-size: 15px; line-height: 1.5; }
.lg-pill { display: none; }
/* ---------- MOBILE ---------- */
@media (max-width: 800px) {
  .lg-wrap { grid-template-columns: minmax(0, 1fr); gap: 20px; }

  /* sticky chip row, full-bleed, sits just below the fixed header */
  /* sticky chip row, full-bleed, sits just below the fixed header */
   .lg-toc {
    position: static;
    margin: 0;
    padding: 0;
    background: none;
    border: 0;
        -webkit-mask-image: linear-gradient(90deg, #000 calc(100% - 24px), transparent);
            mask-image: linear-gradient(90deg, #000 calc(100% - 24px), transparent);
  }
  .lg-toc h2 { display: none; }

  .lg-toc ol {
    position: relative;
    display: flex; gap: 4px;
    overflow-x: auto; overscroll-behavior-x: contain;
    scrollbar-width: none; -webkit-overflow-scrolling: touch;
  }
  .lg-toc ol::-webkit-scrollbar { display: none; }
  .lg-toc li { flex: none; }

  /* the one pill that moves */
  .lg-pill {
    display: block;
    position: absolute; left: 0; top: 0;
    height: 36px; width: 0;
    border-radius: 999px;
    background: var(--text);
    pointer-events: none;
  }
  .lg-pill.go {
    transition: transform .45s cubic-bezier(.4, 0, .2, 1), width .45s cubic-bezier(.4, 0, .2, 1);
  }

  .lg-toc a {
    position: relative; z-index: 1;
    display: flex; align-items: center; min-height: 36px;
    padding: 0 14px; border-radius: 999px;
    font-size: 13px; font-weight: 500; white-space: nowrap;
    opacity: .6; background: transparent; box-shadow: none;
    transition: color .3s ease, opacity .3s ease;
  }
  .lg-toc a:hover { opacity: .85; }
  .lg-toc a.is-on { opacity: 1; color: #fff; font-weight: 500; padding-left: 14px; }

  /* header + chip row (~60px) */
    .lg-sec { scroll-margin-top: calc(var(--hdr) + 24px); }

  .lg-hero { padding-bottom: 20px; margin-bottom: 20px; }
  .lg-intro { font-size: 15px !important; max-width: none !important; }

  .lg-pref { padding: 14px; }
  .lg-actions .lg-btn { flex: 1 1 calc(50% - 5px); }
  .lg-actions .lg-btn.main { flex-basis: 100%; }

  .lg-help { padding: 20px; border-radius: 20px; }
  .lg-help .lg-btn { width: 100%; }
}
@media (max-width: 380px) {
  .lg-actions .lg-btn { flex-basis: 100%; }
}
@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .lg * { transition: none !important; }
}
`;

  /* ---------- 3. BUILD THE PAGE ---------- */
  const root = document.getElementById("legal");
  if (!root) return;
  const key = root.dataset.page in PAGES ? root.dataset.page : "privacy";
  const P = PAGES[key];
  const id = i => "s" + (i + 1);

  const style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);
  document.title = P.title + " | snugly";

  const tabs = Object.entries(PAGES).map(([k, v]) =>
    `<a class="lg-tab${k === key ? " is-on" : ""}" href="legal.html?c=${k}"${k === key ? ' aria-current="page"' : ""}>${v.label}</a>`).join("");

  const secs = P.sections.map((s, i) => `
    <section class="lg-sec" id="${id(i)}">
      <h2>${s.t}</h2>
      ${s.h}
      ${P.prefs && i === P.sections.length - 1 ? prefsHTML() : ""}
    </section>`).join("");

  function prefsHTML() {
    return `
      <div class="lg-prefs" id="lgPrefs">${PREFS.map(p => `
        <div class="lg-pref"><div><b>${p.name}</b><small>${p.d}</small></div>
          <button class="lg-sw" type="button" role="switch" data-k="${p.k}" aria-label="${p.name} cookies" aria-checked="${p.locked ? "true" : "false"}" ${p.locked ? "disabled" : ""}></button></div>`).join("")}
      </div>
      <div class="lg-actions">
        <button class="lg-btn" type="button" id="lgReject">Essential only</button>
        <button class="lg-btn" type="button" id="lgAll">Accept all</button>
        <button class="lg-btn main" type="button" id="lgSave">Save my choices</button>
        <span class="lg-msg" id="lgMsg" role="status"></span>
      </div>`;
  }

  root.className = "lg";
  root.innerHTML = `
    <header class="lg-hero">
      <nav class="lg-tabs" aria-label="Legal pages">${tabs}</nav>
      <span class="lg-eyebrow">Last updated: ${UPDATED}</span>
      <h1>${P.title}</h1>
      <p class="lg-intro" style="font-size: 16px; opacity: 0.9; max-width: 50ch;">${P.intro}</p>
    </header>

    <div class="lg-wrap">
      <nav class="lg-toc" aria-label="On this page">
        <h2>On this page</h2>
        <ol>${P.sections.map((s, i) => `<li><a href="#${id(i)}">${s.t}</a></li>`).join("")}</ol>
      </nav>
      <div class="lg-body">
        ${secs}
        <aside class="lg-help"><p><b>Still have a question?</b> We are happy to help.</p><a href="info.html?c=sayhello" class="lg-btn main" style="text-decoration:none;">Say hello</a></aside>
      </div>
    </div>`;

  /* sections fade up as you scroll */
  const secEls = [...root.querySelectorAll(".lg-sec")];
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(en => en.forEach(e => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } }), { threshold: .08 });
    secEls.forEach(s => io.observe(s));
  } else secEls.forEach(s => s.classList.add("is-in"));

  /* the "On this page" list highlights the section you are reading */
  const links = [...root.querySelectorAll(".lg-toc a")];
/* the sliding pill (mobile) */
const toc = root.querySelector(".lg-toc ol");
const pill = document.createElement("span");
pill.className = "lg-pill";
pill.setAttribute("aria-hidden", "true");
toc.appendChild(pill);

const movePill = () => {
  const on = links.find(a => a.classList.contains("is-on"));
  if (!on) return;
  const li = on.parentElement;
  pill.style.width = li.offsetWidth + "px";
  pill.style.transform = `translateX(${li.offsetLeft}px)`;
};

let last = -1;
const spy = () => {
  let cur = 0;
  const line = innerHeight * 0.35;
  secEls.forEach((s, i) => { if (s.getBoundingClientRect().top < line) cur = i; });
  links.forEach((a, i) => a.classList.toggle("is-on", i === cur));
  if (cur !== last) {
    last = cur;
    movePill();
  }
};
addEventListener("scroll", spy, { passive: true });
addEventListener("resize", () => { pill.classList.remove("go"); movePill(); });
spy();
requestAnimationFrame(() => requestAnimationFrame(() => pill.classList.add("go")));

  /* cookie choices (cookies page only): saved in this browser */
  if (P.prefs) {
    const KEY = "snugly-cookie-choices";
    const sws = [...root.querySelectorAll(".lg-sw")];
    const msg = root.querySelector("#lgMsg");
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (_) {}
    const setAll = fn => sws.forEach(b => { if (!b.disabled) b.setAttribute("aria-checked", fn(b.dataset.k)); });
    setAll(k => !!saved[k]);
    sws.forEach(b => b.addEventListener("click", () => { if (!b.disabled) b.setAttribute("aria-checked", b.getAttribute("aria-checked") !== "true"); }));
    const save = text => {
      const out = { essential: true };
      sws.forEach(b => { out[b.dataset.k] = b.getAttribute("aria-checked") === "true"; });
      try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (_) {}
      msg.textContent = text;
      setTimeout(() => { if (msg.textContent === text) msg.textContent = ""; }, 3500);
    };
    root.querySelector("#lgReject").addEventListener("click", () => { setAll(() => false); save("Saved. Only essential cookies are on."); });
    root.querySelector("#lgAll").addEventListener("click", () => { setAll(() => true); save("Saved. All cookies are on."); });
    root.querySelector("#lgSave").addEventListener("click", () => save("Saved. Thank you!"));
  }

  /* arriving with #s3 in the link: jump to that section once it is built */
  if (location.hash) { const t = document.querySelector(location.hash); if (t) setTimeout(() => t.scrollIntoView(), 50); }
})();