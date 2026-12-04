/* =========================================================
   shared.js: loaded on EVERY page (home.html, animals.html, ...)
   Put it BEFORE the page's own js:
     <script src="shared.js"></script>
     <script src="home.js"></script>
   Anything another file needs is exposed on window.Snugly
   ========================================================= */
(() => {
/* =========================================================
   SMART BACK BUTTON
   ========================================================= */
(() => {
  // 1. I-save ang current page BAGO pumunta sa product page.
  const isProductPage = location.pathname.includes("animalproduct.html") || 
                        location.pathname.includes("lcproduct.html");
  
  if (!isProductPage) {
    // Ini-save natin ang buong URL para kahit may filters (e.g., ?id=frog) mabalik nang tama
    sessionStorage.setItem("snugly_prev_page", window.location.href);
  }

  // 2. Kapag nasa product page, i-override ang back button
  if (isProductPage) {
    // Gumamit ng event delegation para mahuli kahit anong back button class
    document.addEventListener("click", (e) => {
      const backBtn = e.target.closest(".back, .co-back");
      if (!backBtn) return;
      
      // Kunin ang na-save na previous page
      const prevPage = sessionStorage.getItem("snugly_prev_page");
      
      if (prevPage) {
        e.preventDefault(); // Pigilan ang default href
        window.location.href = prevPage;
      } else {
        // Fallback: Kung wala sa session storage, gamitin ang history.back()
        // (Babalik sa pinanggalingan base sa browser history)
        e.preventDefault();
        if (document.referrer && document.referrer.includes(window.location.hostname)) {
            history.back();
        } else {
            // Kung galing sa labas ng site (e.g. Google), pabalikin sa animals.html default
            window.location.href = "animals.html";
        }
      }
    });
  }
})();

  const $ = id => document.getElementById(id);

  const header    = $("header");
  const badge     = $("badge");
  const bagBtn    = $("bagBtn");
  const wishBtn   = $("wishBtn");
  const wishBadge = $("wishBadge");
  const bagToasts = $("bagToasts");

  /* ---------- 1. HEADER DROPDOWNS (Shop + Menu) ---------- */
  const toggles = [
    { btn: $("shopBtn"), panel: $("shopPanel") },
    { btn: $("menuBtn"), panel: $("menuPanel") },
  ].filter(t => t.btn && t.panel);

  function setPanel({ btn, panel }, open) {
    panel.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", open);
  }

  function closeAll(except) {
    toggles.forEach(t => { if (t !== except) setPanel(t, false); });
  }

  toggles.forEach(t => {
    t.btn.addEventListener("click", e => {
      e.stopPropagation();
      const open = !t.panel.classList.contains("is-open");
      closeAll(t);
      setPanel(t, open);
    });
  });

  document.addEventListener("click", e => { if (!e.target.closest(".panel")) closeAll(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") closeAll(); });

  /* ---------- 1b. HEADER SEARCH: simple dropdown (like Jellycat) ----------
     Click the SEARCH box: popular + recent searches on the left, Product Type + Price filters
     in the middle, product suggestions on the right. It filters as you type.
     To add or change a product, edit the `catalog` list below.                               */
  const searchInput = $("siteSearch") || document.querySelector('.search input[type="search"]');
  if (searchInput) {
    searchInput.removeAttribute("list");            // the browser's own suggestion list is replaced by the panel
    searchInput.setAttribute("autocomplete", "off");

    const norm = v => String(v || "").trim().toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const peso = n => "₱" + Number(n).toLocaleString("en-US");

    // name, price, picture, page (littlecharacters.html when that friend has no page yet), personalize?
    const P = (name, price, img, href, pz) => ({ name, price, img, href, pz: !!pz, type: img.startsWith("animals/") ? "Animal" : "Little Character" });
    const catalog = [
      // animals
      P("Bashful Bunny", 1500, "animals/bunny.png", "animalproduct.html?id=bunny", true),
      P("Bartholomew Bear", 1500, "animals/bartholomewbear.png", "animalproduct.html?id=bear", true),
      P("Bartholomew Bear Daffodil", 1000, "animals/bartholomewbeardaffodil.png", "animalproduct.html?id=daffodilbear"),
      P("Leola Bear", 1500, "animals/leolabear.png", "animalproduct.html?id=leolabear"),
      P("Woolly Lamb", 1200, "animals/woollylamb.png", "animalproduct.html?id=woollylamb"),
      P("Jack Cat", 1500, "animals/jackcat.png", "animalproduct.html?id=jackcat"),
      P("Keli Pelican", 1000, "animals/kelipelican.png", "animalproduct.html?id=kelipelican"),
      P("Chip Seagull", 800, "animals/chipseagull.png", "seagull.html"),
      P("Munro Scottie Dog", 950, "animals/munroscottiedog.png", "animalproduct.html?id=scottiedog"),
      P("Andy Smudge Puppy", 950, "animals/goldenpuppy.png", "animalproduct.html?id=smudgepuppy"),
      P("Bashful Black & Cream Puppy", 950, "animals/bashfulblack&creampuppy.png", "animalproduct.html?id=black_creampuppy"),
      P("Ricky Rain Frog", 800, "animals/rickyrainfrog.png", "animalproduct.html?id=frog"),
      P("Space Dog", 1520, "animals/spacedog.png", "animalproduct.html?id=spacedog"),
      P("Sachs Sheepdog", 1000, "animals/sheepdog.png", "animalproduct.html?id=sheepdog"),
      P("Peanut Penguin", 1200, "animals/penguin.png", "animalproduct.html?id=penguin"),
      // little characters
// little characters (updated)
P("Cake", 1350, "littlecharacters/cake.png", "lcproduct.html?c=cake"),
P("Amuseable Coffee", 1150, "littlecharacters/coffee.png", "lcproduct.html?c=coffee"),
P("Cinnamon Bun", 1150, "littlecharacters/cinnamonbun.png", "lcproduct.html?c=cinnamonbun"),
P("Egg Sandwich", 1200, "littlecharacters/eggsandwich.png", "lcproduct.html?c=eggsandwich"),
P("Pretzel", 1100, "littlecharacters/pretzel.png", "lcproduct.html?c=pretzel"),
P("Carrot Pal", 950, "littlecharacters/carrot.png", "lcproduct.html?c=carrot"),
P("Garlic", 950, "littlecharacters/garlic.png", "lcproduct.html?c=garlic"),
P("Peanut", 950, "littlecharacters/peanut.png", "lcproduct.html?c=peanut"),
P("Flowers", 1300, "littlecharacters/flowers.png", "lcproduct.html?c=flowers"),
P("Plant", 1200, "littlecharacters/plant.png", "lcproduct.html?c=plant"),
P("Sun", 1250, "littlecharacters/sun.png", "lcproduct.html?c=sun"),
P("Perta Snow Boot", 1100, "littlecharacters/pertasnowboot.png", "lcproduct.html?c=pertasnowboot"),
P("Watering Can", 1200, "littlecharacters/wateringcan.png", "lcproduct.html?c=wateringcan"),
P("Dragon", 1350, "littlecharacters/dragon.png", "lcproduct.html?c=dragon"),
P("Comet", 1250, "littlecharacters/comet.png", "lcproduct.html?c=comet"),
P("Rockleton", 1250, "littlecharacters/rockleton.png", "lcproduct.html?c=rockleton"),
P("Basketball", 1250, "littlecharacters/basketball.png", "lcproduct.html?c=basketball"),
P("Football", 1250, "littlecharacters/football.png", "lcproduct.html?c=football"),
P("Tennis Ball", 1150, "littlecharacters/tennisball.png", "lcproduct.html?c=tennisball"),
    ];
    const pages = [
  ["shop all", "shopall.html"], 
  ["gift ideas", "collection.html?c=giftideas"], 
  ["new arrivals", "collection.html?c=newarrivals"],
  ["best sellers", "collection.html?c=bestsellers"], 
  ["animals", "animals.html"], 
  ["little characters", "littlecharacters.html"]
];

    const POPULAR = ["bunny", "bear", "dog", "lamb", "frog", "cake", "dragon"];
    const TYPES   = ["Animal", "Little Character", "Personalized"];
    const BANDS   = [
      { label: "₱1,000 and under", test: p => p.price <= 1000 },
      { label: "₱1,001 to ₱1,300", test: p => p.price > 1000 && p.price <= 1300 },
      { label: "₱1,301 and up",    test: p => p.price > 1300 },
    ];
    const SHOW = 6;                                    // suggestions shown (2 rows of 3)

    // recent searches live in this browser only
    const RK = "snugly:recentSearches";
    const getRecent = () => { try { return JSON.parse(localStorage.getItem(RK)) || []; } catch { return []; } };
    const addRecent = term => {
      term = String(term || "").trim();
      if (!term) return;
      const next = [term, ...getRecent().filter(t => norm(t) !== norm(term))].slice(0, 5);
      try { localStorage.setItem(RK, JSON.stringify(next)); } catch {}
    };

    const st = { type: null, band: null };

    /* ----- styles + panel (built here, so every page gets it) ----- */
    const spCss = document.createElement("style");
    spCss.textContent = `
      .sp { position: fixed; z-index: 55; left: 50%; top: 96px; width: min(1100px, calc(100% - 24px)); max-height: calc(100vh - 112px); display: grid; grid-template-columns: 230px 200px minmax(0, 1fr); overflow: hidden;
        border-radius: 26px; color: var(--text, #2A1E0A); background: rgba(255,255,255,.97); box-shadow: 0 40px 80px -30px var(--shadow, rgba(60,40,10,.3)), inset 0 0 0 1px rgba(255,255,255,.9);
        opacity: 0; visibility: hidden; transform: translate(-50%, -10px) scale(.98); transform-origin: top center;
        transition: transform .5s var(--ease-spring, ease), opacity .3s var(--ease-smooth, ease), visibility 0s .5s; }
      .sp.is-open { opacity: 1; visibility: visible; transform: translate(-50%, 0); transition: transform .5s var(--ease-spring, ease), opacity .3s var(--ease-smooth, ease), visibility 0s; }
      .sp ul { list-style: none; margin: 0; padding: 0; }
      .sp button, .sp a { font: inherit; color: inherit; text-decoration: none; }
      .sp button { background: none; border: 0; cursor: pointer; }
      .sp h3 { margin: 0 0 10px; font-size: 17px; font-weight: 600; letter-spacing: -.005em; }
      .sp-left { padding: 20px 0; background: rgba(42,30,10,.07); overflow-y: auto; }
      .sp-left h3 { padding: 0 22px; }
      .sp-left h3 + ul { margin-bottom: 18px; }
      .sp-left li button { display: block; width: 100%; padding: 11px 22px; text-align: left; font-size: 15px; transition: background .25s; }
      .sp-left li button:hover { background: rgba(255,255,255,.6); }
      .sp-left li button.is-on { background: #fff; font-weight: 600; }
      .sp-mid { padding: 20px 18px; overflow-y: auto; }
      .sp-mid h3 + ul { margin-bottom: 20px; }
      .sp-mid li button { display: block; padding: 6px 0; font-size: 14px; text-align: left; opacity: .7; transition: opacity .25s; }
      .sp-mid li button:hover { opacity: 1; }
      .sp-mid li button.is-on { opacity: 1; font-weight: 700; text-decoration: underline; text-underline-offset: 4px; }
      .sp-clear { font-size: 13px; text-decoration: underline; text-underline-offset: 3px; opacity: .65; }
      .sp-clear:hover { opacity: 1; }
      .sp-clear[hidden] { display: none; }
      .sp-right { padding: 20px 26px 22px; overflow-y: auto; }
      .sp-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px 22px; }
      .sp-card { display: block; }
      .sp-img { display: grid; place-items: center; aspect-ratio: 1 / .9; margin-bottom: 10px; border-radius: 18px; background: radial-gradient(circle at 50% 40%, #fff, rgba(42,30,10,.05)); overflow: hidden; }
      .sp-img img { width: 82%; height: 82%; object-fit: contain; filter: drop-shadow(0 10px 10px rgba(60,40,10,.2)); transition: transform .6s var(--ease-smooth, ease); }
      .sp-card:hover .sp-img img, .sp-card:focus-visible .sp-img img { transform: scale(1.08); }
      .sp-card b { display: block; font-size: 14px; font-weight: 400; line-height: 1.3; }
      .sp-card span.sp-price { display: block; margin-top: 2px; font-size: 14px; opacity: .65; }
      .sp-card:hover b { text-decoration: underline; text-underline-offset: 3px; }
      .sp-empty { grid-column: 1 / -1; padding: 40px 0; text-align: center; font-size: 14px; opacity: .65; }
      .sp-all { display: inline-block; margin-top: 18px; font-size: 14px; text-decoration: underline !important; text-underline-offset: 4px; }
      .sp-all[hidden] { display: none; }
      @media (max-width: 820px) {
        .sp { grid-template-columns: 1fr; border-radius: 22px; overflow-y: auto; }
        .sp-mid { display: none; }
        .sp-left { padding: 14px 14px 6px; background: none; overflow: visible; }
        .sp-left h3 { padding: 0 4px; font-size: 14px; }
        .sp-left h3 + ul { display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px; }
        .sp-left li button { width: auto; padding: 8px 16px; border-radius: 999px; font-size: 14px; background: rgba(42,30,10,.07); }
        .sp-left li button.is-on { background: var(--text, #2A1E0A); color: #fff; }
        .sp-right { padding: 6px 16px 20px; overflow: visible; }
        .sp-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px; }
      }
      @media (prefers-reduced-motion: reduce) { .sp { transition: none; } }`;
    document.head.appendChild(spCss);

    const sp = document.createElement("div");
    sp.className = "sp";
    sp.setAttribute("role", "dialog");
    sp.setAttribute("aria-label", "Search");
    sp.inert = true;
    sp.innerHTML = `
      <div class="sp-left">
        <h3>Popular Searches</h3>
        <ul id="spPop"></ul>
        <div id="spRecWrap"><h3>Recent Searches</h3><ul id="spRec"></ul></div>
      </div>
      <div class="sp-mid">
        <h3>Product Type</h3>
        <ul id="spType"></ul>
        <h3>Price</h3>
        <ul id="spBand"></ul>
        <button class="sp-clear" id="spClear" type="button" hidden>Clear filters</button>
      </div>
      <div class="sp-right">
        <h3 id="spHead">Product Suggestions</h3>
        <div class="sp-grid" id="spGrid" aria-live="polite"></div>
        <a class="sp-all" id="spAll" href="shopall.html" hidden></a>
      </div>`;
    document.body.append(sp);

    const el = {
      pop: sp.querySelector("#spPop"), recWrap: sp.querySelector("#spRecWrap"), rec: sp.querySelector("#spRec"),
      type: sp.querySelector("#spType"), band: sp.querySelector("#spBand"), clear: sp.querySelector("#spClear"),
      head: sp.querySelector("#spHead"), grid: sp.querySelector("#spGrid"), all: sp.querySelector("#spAll"),
    };
    const li = (cls, data, label) => `<li><button type="button" class="${cls}" data-v="${data}">${label}</button></li>`;
    const plain = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function results() {
      const words = norm(searchInput.value).split(" ").filter(Boolean);
      return catalog.filter(p =>
        words.every(w => norm(p.name).includes(w)) &&
        (!st.type || (st.type === "Personalized" ? p.pz : p.type === st.type)) &&
        (st.band === null || BANDS[st.band].test(p)));
    }

    function render() {
      const q = searchInput.value.trim(), nq = norm(q);
      const recent = getRecent();

      el.pop.innerHTML = POPULAR.map(t => li(norm(t) === nq ? "is-on" : "", plain(t), plain(t))).join("");
      el.recWrap.hidden = !recent.length;
      el.rec.innerHTML = recent.map(t => li(norm(t) === nq ? "is-on" : "", plain(t), plain(t))).join("");
      el.type.innerHTML = TYPES.map(t => li(st.type === t ? "is-on" : "", t, t)).join("");
      el.band.innerHTML = BANDS.map((b, i) => li(st.band === i ? "is-on" : "", i, b.label)).join("");
      el.clear.hidden = st.type === null && st.band === null;

      const list = results();
      el.head.textContent = q ? "Results for “" + q + "”" : "Product Suggestions";
      el.grid.innerHTML = list.length
        ? list.slice(0, SHOW).map(p => `
          <a class="sp-card" href="${p.href}" data-name="${plain(p.name)}">
            <span class="sp-img"><img src="${p.img}" alt="" draggable="false" loading="lazy" onerror="this.style.visibility='hidden'"></span>
            <b>${plain(p.name)}</b>
            <span class="sp-price">${peso(p.price)}</span>
          </a>`).join("")
        : `<p class="sp-empty">No friends found. Try another word or clear the filters.</p>`;

      el.all.hidden = list.length <= SHOW;
      if (!el.all.hidden) {
        el.all.textContent = "See all " + list.length + " results";
        el.all.href = "shopall.html" + (q ? "?search=" + encodeURIComponent(q) : "");
      }
    }

    function placeSp() {                               // sit just under the header
      const r = header ? header.getBoundingClientRect() : { bottom: 84 };
      sp.style.top = Math.max(8, r.bottom + 8) + "px";
      sp.style.maxHeight = "calc(100vh - " + (Math.max(8, r.bottom + 8) + 16) + "px)";
    }

    let spOpen = false;
    function openSearch() {
      if (spOpen) return;
      spOpen = true;
      closeAll();
      headerLockUntil = Infinity;                      // keep the header in view while searching
      header?.classList.remove("is-hidden");
      placeSp(); render();
      sp.inert = false;
      sp.classList.add("is-open");
    }
    function closeSearch() {
      if (!spOpen) return;
      spOpen = false;
      headerLockUntil = 0;
      sp.classList.remove("is-open");
      sp.inert = true;
    }

    searchInput.addEventListener("focus", openSearch);
    searchInput.addEventListener("click", openSearch);
    searchInput.addEventListener("input", () => { openSearch(); render(); });
    const searchBox = searchInput.closest("label.search") || searchInput;
    document.addEventListener("click", e => {          // a click outside the panel and the search box closes it
      const path = e.composedPath();                   // (path, not target: re-rendering removes the clicked button)
      if (spOpen && !path.includes(sp) && !path.includes(searchBox)) closeSearch();
    });
    addEventListener("keydown", e => { if (e.key === "Escape" && spOpen) { closeSearch(); searchInput.blur(); } });
    addEventListener("resize", () => { if (spOpen) placeSp(); });
    addEventListener("pageshow", () => { if (spOpen) closeSearch(); });
    ["shopBtn", "menuBtn", "bagBtn"].forEach(id => $(id)?.addEventListener("click", closeSearch));

    sp.addEventListener("click", e => {
      const b = e.target.closest("button[data-v]");
      if (b) {                                         // popular / recent word, or a filter
        const inLeft = b.closest(".sp-left"), inType = b.closest("#spType"), inBand = b.closest("#spBand");
        if (inLeft) { searchInput.value = b.dataset.v; }
        else if (inType) { st.type = st.type === b.dataset.v ? null : b.dataset.v; }
        else if (inBand) { const i = +b.dataset.v; st.band = st.band === i ? null : i; }
        render();
        return;
      }
      if (e.target.closest("#spClear")) { st.type = null; st.band = null; render(); return; }
      const card = e.target.closest(".sp-card");
      if (card) addRecent(searchInput.value.trim() || card.dataset.name);   // remember it, then the link opens
    });

    function runSearch() {
      const text = searchInput.value.trim(), query = norm(text);
      if (!query) { searchInput.focus(); return; }
      addRecent(text);
      const hit = results()[0];
      if (hit) { location.href = hit.href; return; }
      const page = pages.find(([name]) => name.includes(query) || query.includes(name));
      if (page) { location.href = page[1]; return; }
      location.href = "shopall.html?search=" + encodeURIComponent(text);   // a shop page can use ?search=
    }
    searchInput.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); runSearch(); }
    });
    const searchLabel = searchInput.closest("label.search");
    if (searchLabel) searchLabel.addEventListener("submit", e => { e.preventDefault(); runSearch(); });
  }

  /* ---------- 2. HEADER: hide on scroll down, show on scroll up ---------- */
  let lastY = scrollY;
  let headerLockUntil = 0;     // the toast sets this so the header stays visible for a bit

  addEventListener("scroll", () => {
    if (performance.now() < headerLockUntil) { lastY = scrollY; return; }
    const goingDown = scrollY > lastY && scrollY > 120;
    header?.classList.toggle("is-hidden", goingDown);
    if (goingDown) closeAll();
    lastY = scrollY;
  }, { passive: true });

  /* ---------- 3. THE BAG: a real cart + the slide-in panel ---------- */
  // localStorage keeps the data when you go from one page to another
  const store = {
    get(key, fallback) {
      try { return JSON.parse(localStorage.getItem("snugly:" + key)) ?? fallback; }
      catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("snugly:" + key, JSON.stringify(value)); } catch {}
    },
  };

  const CHECKOUT_URL = "checkout.html";     // PLACEHOLDER: the "View order & checkout" button goes here
  const SHOP_URL     = "animals.html";      // where "browse" goes when the bag is empty
  const MAX_QTY      = 10;                  // most of one item in the bag
  const GIFT_BAG     = 200;                 // the gift bag costs this much (same number as checkout.js)
  const PERSONALIZE_FEE = 500;              // added once per item that has a stitched name (it.text)

  try { localStorage.removeItem("snugly:bagCount"); } catch {}   // old test counter, no longer used

  // the cart is a list of items: { key, name, price, img, variant, text, tint, qty }
  let cart     = store.get("cart", []);
  let giftBag  = store.get("giftBag", false);          // shared with checkout.html

  const money      = n => "₱" + Number(n).toLocaleString("en-US");
  const parsePrice = v => typeof v === "number" ? v : (Number(String(v).replace(/[^\d.]/g, "")) || 0);
  const esc        = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const cartKey    = it => [it.name, it.variant || "", it.text || ""].join("|");
  const cartCount  = () => cart.reduce((n, it) => n + it.qty, 0);
  const cartTotal  = () => cart.reduce((n, it) => n + it.price * it.qty, 0);
  const saveCart   = () => store.set("cart", cart);

  // header bag badge = how many things are in the bag
  function showCount(bump) {
    if (!badge) return;
    badge.textContent = cartCount();
    if (bump) {
      badge.classList.add("is-bumped");
      setTimeout(() => badge.classList.remove("is-bumped"), 250);
    }
  }
  showCount();                                    // show the saved number as soon as the page loads

  let lastAdded = null;                           // so the newest item can animate in
  let bumpKey   = null;                           // so a changed quantity can pop

  // ONE function for every "ADD TO BAG" button on any page.
  // item = { name, price (number or "₱1,200"), img, variant (e.g. color), text (personalized), tint (hex) }
  function addToBag(input) {
    const it = typeof input === "string" ? { name: input } : { ...input };
    it.price = parsePrice(it.price || 0);          // pages pass the BASE price; the personalizing fee is added here
    if (it.text) { it.fee = PERSONALIZE_FEE; it.price += it.fee; }
    it.qty   = 1;
    it.key   = cartKey(it);

    const found = cart.find(c => c.key === it.key);
    if (found) found.qty = Math.min(MAX_QTY, found.qty + 1);
    else cart.push(it);

    lastAdded = it.key;
    bumpKey   = found ? it.key : null;
    saveCart();
    showCount(true);
    renderCart();
    showToast("bag", [it.name, it.variant, it.text ? `“${it.text}”` : ""].filter(Boolean).join(" · "));
  }

  function clearBag() {
    cart = [];
    saveCart();
    showCount();
    renderCart();
    [...toastList].forEach(dismissToast);          // also remove any notifications still on screen
  }

  // keep everything correct when using the back button or another open tab
  function syncFromStorage() {
    cart     = store.get("cart", []);
    giftBag  = store.get("giftBag", false);
    showCount();
    renderCart();
  }
  addEventListener("pageshow", syncFromStorage);
  addEventListener("storage", e => { if (e.key === "snugly:cart" || e.key === "snugly:giftBag") syncFromStorage(); });

  /* ----- the slide-in panel (built here, so every page gets it without extra HTML) ----- */
  const icons = {
    x:     `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>`,
    minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 12h12"/></svg>`,
    plus:  `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 6v12M6 12h12"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M9 7V4.5h6V7M6.5 7l1 13h9l1-13M10 11v6M14 11v6"/></svg>`,
    arrow: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
    clock: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>`,
    bag:   `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M6 8h12l-1 12H7L6 8z"/><path d="M9 8a3 3 0 016 0"/></svg>`,
  };

  const cartCss = document.createElement("style");
  cartCss.textContent = `
    html.cart-lock { overflow: hidden; }

    /* dim + blur the page behind the panel */
    .cart-overlay { position: fixed; inset: 0; z-index: 80; background: rgba(30,20,8,.26); backdrop-filter: blur(7px) saturate(130%); -webkit-backdrop-filter: blur(7px) saturate(130%);
      opacity: 0; pointer-events: none; transition: opacity .55s var(--ease-smooth); }
    .cart-overlay.is-open { opacity: 1; pointer-events: auto; }

    /* the panel: blur glass with a glowing rim + drifting color glow (the glow follows the page's color) */
    .cart { --cg: var(--glow, var(--blob-2, #F2B632));
      position: fixed; z-index: 90; top: calc(env(safe-area-inset-top, 0px) + 12px); right: 12px; bottom: calc(env(safe-area-inset-bottom, 0px) + 12px);
      width: min(330px, calc(100% - 24px)); display: flex; flex-direction: column; overflow: hidden; border-radius: 26px; color: var(--text);
      background: linear-gradient(165deg, rgba(255,255,255,.74), rgba(255,255,255,.34));
      backdrop-filter: blur(28px) saturate(190%); -webkit-backdrop-filter: blur(28px) saturate(190%);
      box-shadow: inset 0 1px 0 #fff, 0 40px 80px -30px var(--shadow), 0 0 80px -12px color-mix(in srgb, var(--cg) 60%, transparent);
      transform: translateX(calc(100% + 36px)) rotate(2deg) scale(.96); opacity: 0; visibility: hidden;
      transition: transform .85s var(--ease-spring), opacity .45s var(--ease-smooth), visibility 0s .85s; }
    .cart.is-open { transform: none; opacity: 1; visibility: visible; transition: transform .85s var(--ease-spring), opacity .45s var(--ease-smooth), visibility 0s; }
    .cart::after { content: ""; position: absolute; inset: 0; z-index: 3; padding: 1.5px; border-radius: inherit; pointer-events: none;
      background: linear-gradient(145deg, #fff, color-mix(in srgb, var(--cg) 80%, #fff) 30%, rgba(255,255,255,0) 55%, color-mix(in srgb, var(--cg) 70%, transparent));
      -webkit-mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); -webkit-mask-composite: xor; mask: linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0); mask-composite: exclude; }
    .cart > :not(.cart-aura) { position: relative; z-index: 1; }

    .cart-aura { position: absolute; inset: 0; z-index: 0; overflow: hidden; pointer-events: none; }
    .cart-aura i { position: absolute; border-radius: 50%; filter: blur(46px); opacity: .8; animation: cart-drift 9s ease-in-out infinite alternate; }
    .cart-aura i:nth-child(1) { width: 75%; aspect-ratio: 1; right: -28%; top: -14%; background: radial-gradient(circle, var(--cg), transparent 68%); }
    .cart-aura i:nth-child(2) { width: 62%; aspect-ratio: 1; left: -24%; bottom: -10%; background: radial-gradient(circle, color-mix(in srgb, var(--cg) 60%, #fff), transparent 68%); animation-duration: 12s; }
    .cart-aura i:nth-child(3) { width: 42%; aspect-ratio: 1; left: 32%; top: 44%; background: radial-gradient(circle, rgba(255,255,255,.75), transparent 70%); animation-duration: 15s; }
    @keyframes cart-drift { to { transform: translate(-9%, 7%) scale(1.18); } }

    /* header */
    .cart-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 16px 14px 8px 18px; }
    .cart-head h2 { font-size: 20px; font-weight: 600; letter-spacing: -.01em; text-shadow: 0 0 24px color-mix(in srgb, var(--cg) 70%, transparent); }
    .cart-count { display: inline-block; margin-top: 3px; padding: 3px 10px; border-radius: 999px; font-size: 11px; letter-spacing: .06em; background: rgba(255,255,255,.66);
      box-shadow: inset 0 0 0 1px rgba(255,255,255,.85), 0 0 18px -4px color-mix(in srgb, var(--cg) 70%, transparent); }
    .cart-x { width: 32px; height: 32px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.7); box-shadow: inset 0 1px 0 #fff, 0 8px 18px -10px var(--shadow); transition: transform .5s var(--ease-spring); }
    .cart-x:hover { transform: rotate(90deg) scale(1.08); }
    .cart-x svg { width: 14px; height: 14px; }

    /* items */
    .cart-list { flex: 1; min-height: 0; overflow-y: auto; display: grid; gap: 8px; align-content: start; padding: 4px 12px 10px; scrollbar-width: thin; scrollbar-color: rgba(60,70,100,.3) transparent; }
    .ci { position: relative; display: grid; grid-template-columns: 54px 1fr auto; gap: 10px; align-items: center; padding: 8px; border-radius: 18px;
      background: linear-gradient(135deg, rgba(255,255,255,.7), rgba(255,255,255,.3));
      box-shadow: inset 0 0 0 1px rgba(255,255,255,.7), inset 0 1px 0 #fff, 0 14px 28px -18px var(--shadow);
      transition: transform .5s var(--ease-spring), opacity .35s, max-height .4s; max-height: 220px; }
    .ci.is-new { animation: ci-in .8s var(--ease-spring); }
    @keyframes ci-in { from { opacity: 0; transform: translateX(40px) scale(.94); } }
    .ci.is-out { opacity: 0; transform: translateX(60px) scale(.9); max-height: 0; padding-top: 0; padding-bottom: 0; margin-bottom: -12px; }
    .ci-pic { width: 54px; height: 54px; border-radius: 14px; display: grid; place-items: center; overflow: hidden;
      background: radial-gradient(100% 90% at 50% 15%, rgba(255,255,255,.95), color-mix(in srgb, var(--t, var(--cg)) 38%, #fff));
      box-shadow: inset 0 0 0 1px rgba(255,255,255,.8), 0 0 26px -4px color-mix(in srgb, var(--t, var(--cg)) 65%, transparent); }
    .ci-pic img { width: 88%; height: 88%; object-fit: contain; filter: drop-shadow(0 6px 6px rgba(40,60,110,.25)); }
    .ci-main { min-width: 0; }
    .ci-name { display: block; font-size: 12px; letter-spacing: .04em; text-transform: uppercase; line-height: 1.25; }
    .ci-chips { display: flex; flex-wrap: wrap; gap: 5px; margin: 3px 0 5px; }
    .ci-chip { display: inline-flex; align-items: center; gap: 6px; padding: 2px 8px; border-radius: 999px; font-size: 10px; letter-spacing: .03em; background: rgba(255,255,255,.7); box-shadow: inset 0 0 0 1px rgba(255,255,255,.85); }
    .ci-chip i { width: 10px; height: 10px; border-radius: 50%; box-shadow: inset 0 0 0 1px rgba(0,0,0,.12); }
    .ci-chip.is-stitch { border: 1.5px dashed rgba(42,30,10,.45); box-shadow: none; font-weight: 600; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
    .ci-row { display: flex; align-items: center; justify-content: space-between; gap: 10px; }
    .ci-qty { display: inline-flex; align-items: center; gap: 2px; padding: 3px; border-radius: 999px; background: rgba(60,80,120,.12); box-shadow: inset 0 1px 3px rgba(40,60,110,.15); }
    .ci-qty button { width: 22px; height: 22px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.85); box-shadow: 0 3px 8px -4px var(--shadow); transition: transform .4s var(--ease-spring), opacity .3s; }
    .ci-qty button:hover { transform: scale(1.12); }
    .ci-qty button:active { transform: scale(.88); }
    .ci-qty button:disabled { opacity: .35; pointer-events: none; }
    .ci-qty svg { width: 11px; height: 11px; }
    .ci-qty b { min-width: 22px; text-align: center; font-size: 12px; }
    .ci-qty b.bump { animation: ci-bump .45s var(--ease-spring); }
    @keyframes ci-bump { 40% { transform: scale(1.5); } }
    .ci-price { font-size: 13px; font-weight: 600; white-space: nowrap; }
    .ci-price small { display: block; font-size: 10px; font-weight: 400; text-align: right; opacity: .6; }
    .ci-rm { align-self: start; width: 26px; height: 26px; border-radius: 50%; display: grid; place-items: center; opacity: .6; transition: transform .45s var(--ease-spring), opacity .3s, background .3s; }
    .ci-rm:hover { opacity: 1; background: rgba(232,84,46,.16); color: #C23A18; transform: scale(1.1) rotate(-8deg); }
    .ci-rm svg { width: 15px; height: 15px; }

    /* empty bag */
    .cart-empty { display: grid; justify-items: center; gap: 10px; padding: 36px 16px; text-align: center; }
    .cart-empty .big { width: 72px; height: 72px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.7);
      box-shadow: inset 0 1px 0 #fff, 0 0 46px color-mix(in srgb, var(--cg) 70%, transparent); animation: cart-pulse 2.8s ease-in-out infinite alternate; }
    .cart-empty .big svg { width: 32px; height: 32px; }
    .cart-empty b { font-size: 17px; font-weight: 600; }
    .cart-empty span { max-width: 26ch; font-size: 13px; line-height: 1.5; opacity: .7; }

    /* footer: packaging, totals and the important buttons */
    .cart-foot { display: grid; gap: 9px; padding: 10px 12px 12px; background: linear-gradient(to top, rgba(255,255,255,.62), rgba(255,255,255,0)); }
    .cart.is-empty .cart-foot .cart-only { display: none; }
    .cart-note { display: flex; align-items: center; gap: 10px; padding: 7px 12px; border-radius: 14px; font-size: 11px; line-height: 1.4; background: rgba(255,255,255,.6); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8); }
    .cart-note svg { flex: none; width: 18px; height: 18px; }
    .cart-note[hidden] { display: none; }

    /* gift wrap switch: a glowing pill slides between the two options */
    .cart-seg { position: relative; display: grid; grid-template-columns: 1fr 1fr; padding: 4px; border-radius: 999px; background: rgba(60,80,120,.13); box-shadow: inset 0 1px 3px rgba(40,60,110,.15); }
    .cart-seg .seg-pill { position: absolute; top: 4px; bottom: 4px; left: var(--x, 4px); width: var(--w, 50%); border-radius: 999px; background: rgba(255,255,255,.92);
      box-shadow: inset 0 1px 0 #fff, 0 0 0 1px rgba(255,255,255,.9), 0 0 24px color-mix(in srgb, var(--cg) 75%, transparent); transition: left .6s var(--ease-spring), width .4s var(--ease-smooth); }
    .cart-seg button { position: relative; z-index: 1; height: 30px; font-size: 11.5px; letter-spacing: .02em; opacity: .65; transition: opacity .3s; }
    .cart-seg button.is-on { opacity: 1; font-weight: 600; }

    .cart-sum { display: grid; gap: 4px; margin: 0 4px; font-size: 12px; }
    .cart-sum div { display: flex; justify-content: space-between; }
    .cart-sum dt, .cart-sum dd { margin: 0; }
    .cart-sum .muted { opacity: .65; }
    .cart-sum .total { margin-top: 3px; padding-top: 8px; border-top: 1.5px dashed rgba(42,30,10,.35); font-size: 15px; font-weight: 600; }

    /* the glowing checkout button */
    .cart-go { position: relative; display: flex; align-items: center; justify-content: space-between; gap: 12px; height: 48px; padding: 0 6px 0 18px; border-radius: 999px;
      font-size: 12.5px; font-weight: 600; letter-spacing: .06em; color: var(--text);
      background: linear-gradient(135deg, color-mix(in srgb, var(--cg) 88%, #fff), color-mix(in srgb, var(--cg) 52%, #fff));
      box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.8), inset 0 1px 0 #fff, 0 0 0 1px color-mix(in srgb, var(--cg) 60%, transparent), 0 14px 34px -10px color-mix(in srgb, var(--cg) 85%, transparent), 0 0 46px -6px color-mix(in srgb, var(--cg) 70%, transparent);
      animation: cart-pulse 2.8s ease-in-out infinite alternate; transition: transform .5s var(--ease-spring); }
    .cart-go:hover { transform: translateY(-3px) scale(1.01); }
    .cart-go:active { transform: scale(.97); }
    .cart-go .go-circle { width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.94); box-shadow: 0 0 24px color-mix(in srgb, var(--cg) 80%, transparent); }
    .cart-go .go-circle svg { width: 17px; height: 17px; transition: transform .5s var(--ease-spring); }
    .cart-go:hover .go-circle svg { transform: translateX(4px); }
    @keyframes cart-pulse { to { filter: brightness(1.06) saturate(1.15); box-shadow: inset 0 0 0 1.5px rgba(255,255,255,.9), inset 0 1px 0 #fff, 0 0 0 1px color-mix(in srgb, var(--cg) 70%, transparent), 0 18px 44px -10px color-mix(in srgb, var(--cg) 95%, transparent), 0 0 70px -4px color-mix(in srgb, var(--cg) 85%, transparent); } }

    .cart-row2 { display: grid; justify-items: center; }
    .cart.is-empty .cart-row2 { display: none; }
    .cart-clear { height: 32px; padding: 0 16px; border-radius: 999px; font-size: 11px; letter-spacing: .04em; opacity: .75; transition: background .3s, opacity .3s, color .3s, transform .4s var(--ease-spring); }
    .cart-clear:hover { opacity: 1; background: rgba(232,84,46,.14); color: #C23A18; }
    .cart-clear.is-sure { opacity: 1; background: #E8542E; color: #fff; transform: scale(1.04); }

    @media (max-width: 560px) {
      .cart { top: calc(env(safe-area-inset-top, 0px) + 8px); right: 8px; bottom: calc(env(safe-area-inset-bottom, 0px) + 8px); width: min(330px, calc(100% - 16px)); border-radius: 24px; }
      .ci { grid-template-columns: 54px 1fr auto; gap: 9px; }
      .ci-pic { width: 54px; height: 54px; border-radius: 14px; }
    }`;
  document.head.appendChild(cartCss);

  const overlay = document.createElement("div");
  overlay.className = "cart-overlay";
  overlay.setAttribute("aria-hidden", "true");

  const panelEl = document.createElement("aside");
  panelEl.className = "cart is-empty";
  panelEl.setAttribute("role", "dialog");
  panelEl.setAttribute("aria-modal", "true");
  panelEl.setAttribute("aria-label", "Your bag");
  panelEl.inert = true;
  panelEl.innerHTML = `
    <div class="cart-aura" aria-hidden="true"><i></i><i></i><i></i></div>

    <div class="cart-head">
      <div><h2>Your bag</h2><span class="cart-count" id="cartCount">0 items</span></div>
      <button class="cart-x" type="button" id="cartClose" aria-label="Close bag">${icons.x}</button>
    </div>

    <div class="cart-list" id="cartList"></div>

    <div class="cart-foot">
      <div class="cart-note cart-only" id="cartNote" hidden>${icons.clock}<span>Personalized items need 3 extra business days and can't be returned.</span></div>

      <div class="cart-seg cart-only" id="cartSeg" role="group" aria-label="Packaging">
        <i class="seg-pill" id="segPill"></i>
        <button type="button" data-gift="0">Plain packaging</button>
        <button type="button" data-gift="1">Gift bag · ₱200</button>
      </div>

      <dl class="cart-sum cart-only">
        <div><dt>Subtotal</dt><dd id="cartSub">₱0</dd></div>
        <div class="muted"><dt>Gift bag</dt><dd id="cartWrap">None</dd></div>
        <div class="muted"><dt>Delivery</dt><dd>Calculated at checkout</dd></div>
        <div class="total"><dt>Estimated total</dt><dd id="cartTotal">₱0</dd></div>
      </dl>

      <a class="cart-go cart-only" id="cartGo" href="${CHECKOUT_URL}"><span>VIEW ORDER &amp; CHECKOUT</span><i class="go-circle">${icons.arrow}</i></a>

      <div class="cart-row2">
        <button class="cart-clear cart-only" type="button" id="cartClear">Clear bag</button>
      </div>
    </div>`;
  document.body.append(overlay, panelEl);

  const ui = {
    count: panelEl.querySelector("#cartCount"),
    list:  panelEl.querySelector("#cartList"),
    note:  panelEl.querySelector("#cartNote"),
    seg:   panelEl.querySelector("#cartSeg"),
    pill:  panelEl.querySelector("#segPill"),
    sub:   panelEl.querySelector("#cartSub"),
    wrap:  panelEl.querySelector("#cartWrap"),
    total: panelEl.querySelector("#cartTotal"),
    clear: panelEl.querySelector("#cartClear"),
  };

  const itemHTML = it => {
    const tint = it.tint ? esc(it.tint) : "";
    return `
    <article class="ci${it.key === lastAdded ? " is-new" : ""}" data-key="${esc(it.key)}"${tint ? ` style="--t:${tint}"` : ""}>
      <div class="ci-pic"><img src="${esc(it.img || "")}" alt="" onerror="this.style.visibility='hidden'"></div>
      <div class="ci-main">
        <b class="ci-name">${esc(it.name)}</b>
        <div class="ci-chips">
          ${it.variant ? `<span class="ci-chip">${tint ? `<i style="background:${tint}"></i>` : ""}${esc(it.variant)}</span>` : ""}
          ${it.text ? `<span class="ci-chip is-stitch">“${esc(it.text)}”</span>` : ""}
        </div>
        <div class="ci-row">
          <div class="ci-qty">
            <button type="button" data-act="dec" aria-label="Fewer ${esc(it.name)}"${it.qty <= 1 ? " disabled" : ""}>${icons.minus}</button>
            <b class="${it.key === bumpKey ? "bump" : ""}" aria-live="polite">${it.qty}</b>
            <button type="button" data-act="inc" aria-label="More ${esc(it.name)}"${it.qty >= MAX_QTY ? " disabled" : ""}>${icons.plus}</button>
          </div>
          <span class="ci-price">${money(it.price * it.qty)}${it.qty > 1 ? `<small>${money(it.price)} each</small>` : ""}${it.text ? `<small>incl. ${money(it.fee || PERSONALIZE_FEE)} personalizing</small>` : ""}</span>
        </div>
      </div>
      <button class="ci-rm" type="button" data-act="rm" aria-label="Remove ${esc(it.name)}">${icons.trash}</button>
    </article>`;
  };

  const emptyHTML = `
    <div class="cart-empty">
      <span class="big">${icons.bag}</span>
      <b>Your bag is empty</b>
      <span>Pick a little friend and they'll wait for you here.</span>
    </div>`;

  let refocus = null;                              // keeps keyboard focus on the same button after a re-render

  function renderCart() {
    const n = cartCount();
    ui.count.textContent = n + (n === 1 ? " item" : " items");
    panelEl.classList.toggle("is-empty", cart.length === 0);

    ui.list.innerHTML = cart.length ? cart.map(itemHTML).join("") : emptyHTML;

    const sub = cartTotal();
    ui.sub.textContent   = money(sub);
    const bagFee = giftBag && cart.length ? GIFT_BAG : 0;     // the gift bag is NOT free: it adds ₱200
    ui.wrap.textContent  = bagFee ? money(bagFee) : "None";
    ui.total.textContent = money(sub + bagFee);
    ui.note.hidden = !cart.some(it => it.text);

    ui.seg.querySelectorAll("button").forEach(b => b.classList.toggle("is-on", (b.dataset.gift === "1") === giftBag));
    placeSeg();

    if (refocus) {                                  // put focus back where it was
      const row = [...ui.list.querySelectorAll(".ci")].find(r => r.dataset.key === refocus.key);
      (row?.querySelector(`[data-act="${refocus.act}"]:not(:disabled)`) || row?.querySelector("[data-act]"))?.focus();
      refocus = null;
    }
    lastAdded = null;
    bumpKey = null;
    dispatchEvent(new Event("snugly:cartchange"));   // lets checkout.html redraw
  }

  function placeSeg() {                             // the glowing pill behind the picked packaging
    const on = ui.seg.querySelector(".is-on");
    if (!on) return;
    ui.pill.style.setProperty("--x", on.offsetLeft + "px");
    ui.pill.style.setProperty("--w", on.offsetWidth + "px");
  }

  function changeQty(key, delta) {
    const it = cart.find(c => c.key === key);
    if (!it) return;
    it.qty = Math.max(1, Math.min(MAX_QTY, it.qty + delta));
    bumpKey = key;
    saveCart();
    showCount(true);
    renderCart();
  }

  function removeItem(key) {
    const row = [...ui.list.querySelectorAll(".ci")].find(r => r.dataset.key === key);
    row?.classList.add("is-out");                   // slide away first, then remove
    setTimeout(() => {
      cart = cart.filter(c => c.key !== key);
      saveCart();
      showCount(true);
      renderCart();
    }, 380);
  }

  ui.list.addEventListener("click", e => {
    const btn = e.target.closest("[data-act]");
    const row = e.target.closest(".ci");
    if (!btn || !row) return;
    const key = row.dataset.key, act = btn.dataset.act;
    refocus = { key, act };
    if (act === "inc") changeQty(key, 1);
    if (act === "dec") changeQty(key, -1);
    if (act === "rm")  { refocus = null; removeItem(key); }
  });

  ui.seg.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    giftBag = b.dataset.gift === "1";
    store.set("giftBag", giftBag);
    renderCart();
  });

  // CLEAR BAG: first click asks "sure?", second click clears
  let sureTimer;
  ui.clear.addEventListener("click", () => {
    if (!ui.clear.classList.contains("is-sure")) {
      ui.clear.classList.add("is-sure");
      ui.clear.textContent = "Tap again to clear";
      sureTimer = setTimeout(resetClear, 3000);
      return;
    }
    resetClear();
    clearBag();
  });
  function resetClear() {
    clearTimeout(sureTimer);
    ui.clear.classList.remove("is-sure");
    ui.clear.textContent = "Clear bag";
  }

  /* ----- open / close ----- */
  let opener = null;

  function openCart() {
    closeAll();
    opener = document.activeElement;
    renderCart();
    panelEl.inert = false;
    overlay.classList.add("is-open");
    panelEl.classList.add("is-open");
    document.documentElement.classList.add("cart-lock");
    requestAnimationFrame(placeSeg);
    setTimeout(() => panelEl.querySelector("#cartClose").focus({ preventScroll: true }), 300);
  }

  function closeCart() {
    if (!panelEl.classList.contains("is-open")) return;
    resetClear();
    overlay.classList.remove("is-open");
    panelEl.classList.remove("is-open");
    panelEl.inert = true;
    document.documentElement.classList.remove("cart-lock");
    opener?.focus?.({ preventScroll: true });
  }

  bagBtn?.addEventListener("click", openCart);
  overlay.addEventListener("click", closeCart);
  panelEl.querySelector("#cartClose").addEventListener("click", closeCart);
  addEventListener("keydown", e => {
    if (!panelEl.classList.contains("is-open")) return;
    if (e.key === "Escape") { closeCart(); return; }
    if (e.key === "Tab") {                          // keep Tab inside the panel while it's open
      const f = [...panelEl.querySelectorAll("button:not(:disabled), a[href]")].filter(el => el.offsetParent !== null || el === document.activeElement);
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  addEventListener("resize", placeSeg);

  renderCart();

  /* ---------- 4. "ADDED TO BAG" TOASTS ---------- */
  let toastList = [];          // newest first

  const checkIcon = `<span class="bag-ico"><svg viewBox="0 0 24 24" fill="none" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>`;
  const pawToast  = `<span class="bag-ico is-paw"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></svg></span>`;

  // click sound for "add to wishlist" (file: sound/click.wav)
  const wishSound = new Audio("sound/click.wav");
  wishSound.preload = "auto";
  function playWishSound() {
    try {
      wishSound.currentTime = 0;                 // restart so quick repeated clicks still play
      const p = wishSound.play();
      if (p && p.catch) p.catch(() => {});       // browser blocked it or file missing: stay silent
    } catch (_) {}
  }

  // kind = "bag" or "wish": same notification, different title / icon / position
  function showToast(kind, name) {
    if (kind === "wish") playWishSound();
    if (!bagToasts) return;    // page has no toast container
    const wish = kind === "wish";

    // bring the header back and keep it visible while the toast shows
    headerLockUntil = performance.now() + 3200;
    header?.classList.remove("is-hidden");

    // line the stack up under the matching icon
    const anchor = (wish ? wishBtn : bagBtn) || bagBtn || wishBtn;
    if (anchor) {
      const r = anchor.getBoundingClientRect();
      bagToasts.style.right = Math.max(12, innerWidth - r.right - 24) + "px";
    }

    // add the new toast on top
    const t = document.createElement("div");
    t.className = "bag-toast glass";
    t.innerHTML = `
      ${wish ? pawToast : checkIcon}
      <span><b>${wish ? "added to wishlist" : "added to bag"}</b><small></small></span>`;
    t.querySelector("small").textContent = name;   // textContent: typed text can never inject HTML
    bagToasts.prepend(t);
    toastList.unshift(t);
    restack();
    setTimeout(() => dismissToast(t), 2600);
  }

  function dismissToast(t) {
    if (!toastList.includes(t)) return;
    toastList = toastList.filter(x => x !== t);
    t.classList.add("is-out");
    restack();
    setTimeout(() => t.remove(), 500);
  }

  function restack() {         // position in the fan: 0 = newest
    toastList.forEach((t, i) => t.style.setProperty("--n", i));
    if (toastList.length > 3) dismissToast(toastList[3]);
  }

  /* ---------- 5. PRODUCT CARD (used by home's shelf, ready for animals' grid) ---------- */
  const wished  = new Set(store.get("wished", []));   // remembers hearts across tabs, re-renders AND pages

  // header paw badge = how many are wishlisted
  function showWishCount(bump) {
    if (!wishBadge) return;       // header has no paw icon yet: skip instead of crashing
    wishBadge.textContent = wished.size;
    if (bump) {
      wishBadge.classList.add("is-bumped");
      setTimeout(() => wishBadge.classList.remove("is-bumped"), 250);
    }
  }
  showWishCount();
  addEventListener("pageshow", () => { wished.clear(); store.get("wished", []).forEach(n => wished.add(n)); showWishCount(); });
  const pawIcon = `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></svg>`;

  /* ---------- PRODUCT TAGS: only these four exist ----------
     tagHTML("Personalize Me") -> a colored liquid-glass chip (same design as the footer chips)
     Anything that is not one of the four (or an empty tag) shows nothing.                       */
  const TAGS = {
    "personalize me": { cls: "yellow", icon: '<path d="M5 8h5M7.500 8v8M13 16l3.500-8 3.500 8"/>' },
    "trending":       { cls: "green",  icon: '<path d="M4 16l5-5 4 4 7-8M15 7h5v5"/>' },
    "best seller":    { cls: "blue",   icon: '<path d="M12 4l2.400 5 5.400.7-4 3.800 1 5.400-4.800-2.700-4.800 2.700 1-5.400-4-3.800 5.400-.7z"/>' },
    "just for you":   { cls: "pink",   icon: '<path d="M12 20C5 15.500 4 12 4 9.500A4.500 4.500 0 0112 7a4.500 4.500 0 018 2.500C20 12 19 15.500 12 20z"/>' },
  };
  const tagStyle = document.createElement("style");
  tagStyle.textContent = `
  .stag { --c: #F2B632; display: inline-flex; align-items: center; gap: 7px; height: 30px; margin: 2px 0 10px 4px; padding: 0 14px 0 6px; border-radius: 999px;
    font-size: 12px; font-weight: 400; letter-spacing: .02em; text-transform: none; white-space: nowrap; color: var(--text, #2A1E0A);
    background: linear-gradient(135deg, color-mix(in srgb, var(--c) 38%, rgba(255,255,255,.6)), color-mix(in srgb, var(--c) 12%, rgba(255,255,255,.4)));
    backdrop-filter: blur(10px) saturate(170%); -webkit-backdrop-filter: blur(10px) saturate(170%);
    box-shadow: inset 0 0 0 1.2px color-mix(in srgb, var(--c) 75%, #fff), inset 0 1px 0 rgba(255,255,255,.9), 0 6px 14px -8px color-mix(in srgb, var(--c) 85%, transparent); }
  .stag i { flex: none; width: 19px; height: 19px; border-radius: 50%; display: grid; place-items: center; color: var(--c); background: rgba(255,255,255,.88); box-shadow: 0 0 8px color-mix(in srgb, var(--c) 65%, transparent); }
  .stag i svg { width: 11px; height: 11px; fill: none; stroke: currentColor; stroke-width: 2.4; stroke-linecap: round; stroke-linejoin: round; }
  .stag-yellow { --c: #F2B632; } .stag-green { --c: #35B26A; } .stag-blue { --c: #4C8DF0; } .stag-pink { --c: #F06FA0; }`;
  document.head.appendChild(tagStyle);

  function tagHTML(label) {
    const t = TAGS[String(label || "").trim().toLowerCase()];
    return t ? `<span class="stag stag-${t.cls}"><i><svg viewBox="0 0 24 24" aria-hidden="true">${t.icon}</svg></i>${label.trim()}</span>` : "";
  }

  // p = { name, price, img, tag, stars, href (optional: product page that opens when the card is clicked) }
  function productCardHTML(p, i = 0) {
    const on = wished.has(p.name);
    return `
    <article class="pcard glass" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}" style="--i:${i}">
      ${tagHTML(p.tag)}
      <div class="pimg">
        <img src="${p.img}" alt="${p.name}" draggable="false">
        <button class="wish${on ? " is-on" : ""}" type="button" data-name="${p.name}" aria-pressed="${on}" aria-label="Add ${p.name} to wishlist">
          <span>${on ? "added to wishlist" : "add to wishlist"}</span>${pawIcon}
        </button>
        <button class="addbag" type="button"><span>ADD TO BAG</span></button>
      </div>
      <div class="pinfo">
        <b>${p.href ? `<a class="plink" href="${p.href}">${p.name}</a>` : p.name}</b>
        <span class="pprice">${p.price}</span>
        <div class="pstars" role="img" aria-label="${p.stars} out of 5">${"★".repeat(p.stars)}${"☆".repeat(5 - p.stars)}</div>
      </div>
    </article>`;
  }

  // toggle one product in the wishlist from anywhere (e.g. the reviews paws): saves it, bumps the header badge,
  // shows the "added to wishlist" notification, and returns true (now wished) / false (removed)
  function toggleWish(name) {
    const on = !wished.has(name);
    on ? wished.add(name) : wished.delete(name);
    store.set("wished", [...wished]);
    showWishCount(true);
    if (on) showToast("wish", name);
    return on;
  }

  // call once per grid: handles the wishlist paw + ADD TO BAG clicks
  function bindProductGrid(grid) {
    grid.addEventListener("click", e => {
      const w = e.target.closest(".wish");
      if (w) {
        const on = w.classList.toggle("is-on");
        on ? wished.add(w.dataset.name) : wished.delete(w.dataset.name);
        store.set("wished", [...wished]);
        showWishCount(true);
        if (on) showToast("wish", w.dataset.name);
        w.setAttribute("aria-pressed", on);
        w.querySelector("span").textContent = on ? "added to wishlist" : "add to wishlist";
        return;
      }
      const add = e.target.closest(".addbag");
      if (add) {
        const card = add.closest("[data-name]");
        addToBag({ name: card.dataset.name, price: card.dataset.price, img: card.dataset.img });
      }
    });
  }

  /* ---------- 6. TEMPORARY: "CLEAR BAG" TEST BUTTON ----------
     The bag panel now has its own Clear bag button, so this one is off.
     Set DEV_TOOLS to true to bring the red test button back. */
  const DEV_TOOLS = false;

  if (DEV_TOOLS) {
    const css = document.createElement("style");
    css.textContent = `
      .dev-clear { position: fixed; z-index: 70; left: 12px; bottom: calc(env(safe-area-inset-bottom, 0px) + 12px);
        padding: 9px 16px; border-radius: 999px; font-size: 12px; letter-spacing: .06em; color: #fff;
        background: rgba(232, 84, 46, .92); box-shadow: 0 10px 24px -10px rgba(0,0,0,.45);
        transition: transform .4s var(--ease-spring), opacity .3s; opacity: .9; }
      .dev-clear:hover { transform: translateY(-2px); opacity: 1; }
      .dev-clear:active { transform: scale(.94); }`;
    document.head.appendChild(css);

    const btn = document.createElement("button");
    btn.className = "dev-clear";
    btn.type = "button";
    btn.textContent = "CLEAR BAG (test)";
    btn.addEventListener("click", () => {
      clearBag();
      btn.textContent = "BAG CLEARED ✓";
      setTimeout(() => { btn.textContent = "CLEAR BAG (test)"; }, 1400);
    });
    document.body.appendChild(btn);
  }

  /* ---------- SOUND: any element with data-sound plays that mp3 when clicked ---------- */
  document.addEventListener("click", e => {
    const el = e.target.closest("[data-sound]");
    if (!el) return;
    const a = new Audio(el.dataset.sound);
    a.volume = 0.2;
    a.play().catch(() => {});
  });

  /* ---------- what other files can use ---------- */
  window.Snugly = { PERSONALIZE_FEE, money, closeAll, addToBag, clearBag, openCart, closeCart, getCart: () => cart.map(i => ({ ...i })), changeQty, removeItem, showToast, toggleWish, productCardHTML, tagHTML, bindProductGrid, pawIcon, isWished: n => wished.has(n) };
})();