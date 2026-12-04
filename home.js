(() => {
  const $ = id => document.getElementById(id);
  const { productCardHTML, bindProductGrid } = Snugly;

  /* ---------- 1. "LITTLE FRIENDS" CAROUSEL ---------- */
  function initCarousel() {
    const track = $("track");
    if (!track) return;
    const prev = $("prev");
    const next = $("next");

   const products = [
      { name: "BASHFUL BUNNY", tag: "Floppy ears, extra soft", price: "₱1,500", img: "animals/bunny.png", href: "animalproduct.html?id=bunny" },
      { name: "PERTA SNOWBOOT", tag: "Cozy winter footwear style", price: "₱1,200", img: "littlecharacters/pertasnowboot.png", href: "lcproduct.html?c=pertasnowboot" },
      { name: "CAKE", tag: "Sweet celebration companion", price: "₱1,200", img: "littlecharacters/cake.png", href: "lcproduct.html?c=cake" },
      { name: "ROCKLETON", tag: "Sturdy and steadfast friend", price: "₱1,200", img: "littlecharacters/rockleton.png", href: "lcproduct.html?c=rockleton" },
      { name: "CARROT", tag: "Fresh, crunchy, and bright", price: "₱1,200", img: "littlecharacters/carrot.png", href: "lcproduct.html?c=carrot" },
      { name: "SMUDGE MONKEYCAKE", tag: "Cheeky and playful treat", price: "₱1,200", img: "littlecharacters/cake.png", href: "lcproduct.html?c=cake" },
      { name: "COFFEE", tag: "Warm, rich, and energizing", price: "₱1,200", img: "littlecharacters/coffee.png", href: "lcproduct.html?c=coffee" },
      { name: "KELI PELICAN", tag: "Big-beaked coastal buddy", price: "₱1,000", img: "animals/kelipelican.png", href: "animalproduct.html?id=kelipelican" },
      { name: "GARLIC", tag: "Pungent, quirky, and cute", price: "₱1,200", img: "littlecharacters/garlic.png", href: "lcproduct.html?c=garlic" },
      { name: "BASKETBALL", tag: "Ready for game day", price: "₱1,200", img: "littlecharacters/basketball.png", href: "lcproduct.html?c=basketball" },
    ];

    track.innerHTML = products.map(p => `
      <a class="card" href="${p.href}">
        <div class="tile"><img src="${p.img}" alt="${p.name}" loading="lazy" draggable="false"></div>
        <div class="info">
          <b>${p.name}</b>
          <small>${p.tag}</small>
          <em class="price">${p.price}</em>
        </div>
      </a>`).join("");

    const cards  = [...track.children];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    function pageStep() {
      const gap  = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = cards[0].offsetWidth + gap;
      return step * Math.max(1, Math.floor(track.clientWidth / step));
    }
    prev.addEventListener("click", () => track.scrollBy({ left: -pageStep() }));
    next.addEventListener("click", () => track.scrollBy({ left:  pageStep() }));

    function update() {
      const t   = track.getBoundingClientRect();
      const mid = t.left + t.width / 2;
      if (!reduce) {
        cards.forEach(c => {
          const r = c.getBoundingClientRect();
          const d = Math.min(Math.abs(r.left + r.width / 2 - mid) / (t.width / 2), 1);
          c.style.setProperty("--s", (1 - .06 * d * d).toFixed(3));
          c.style.setProperty("--o", (1 - .45 * d * d).toFixed(3));
        });
      }
      prev.disabled = track.scrollLeft < 4;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
    }

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => { update(); ticking = false; });
    };
    track.addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    update();
  }

  /* ---------- 2. CLICKABLE TOYS ON THE BIG IMAGE ---------- */
  function initHotspots() {
    const map = $("map");
    if (!map) return;
    const tip     = $("tip");
    const tipName = $("tipName");

    const REF_W = 951, REF_H = 532;   
    const DEBUG = false;              

    const spots = [
      { name: "Corn",  href: "lcproduct.html?c=corn", x:  20, y: 190, w:  80, h: 190 },
      { name: "Asparagus",      href: "lcproduct.html?c=asparagus", x:  92, y: 180, w:  60, h: 185 },
      { name: "Broccoli",       href: "lcproduct.html?c=broccoli", x: 150, y: 175, w: 160, h: 235 },
      { name: "Carrot",         href: "lcproduct.html?c=carrot", x: 295, y: 190, w:  95, h: 210 },
      { name: "Bartholomew Bear Daffodil", href: "animalproduct.html?id=daffodilbear", x: 362, y:  40, w: 190, h: 350 },
      { name: "Woolly Lamb",    href: "animalproduct.html?id=woollylamb", x: 568, y: 160, w: 135, h: 230 },
      { name: "Leola Bear",      href: "animalproduct.html?id=leolabear", x: 702, y: 115, w: 153, h: 245 },
      { name: "Watering Can",   href: "lcproduct.html?c=wateringcan", x: 765, y: 255, w: 135, h: 120 },
      { name: "Ricky Rain Frog",     href: "animalproduct.html?id=frog", x:   5, y: 375, w: 215, h: 135 },
      { name: "Peanut",     href: "lcproduct.html?c=peanut", x: 228, y: 375, w:  87, h: 135 },
      { name: "Eggplant",       href: "lcproduct.html?c=eggplant", x: 685, y: 410, w:  85, h: 100 },
      { name: "Chip Seagull",        href: "seagull.html", x: 780, y: 365, w: 171, h: 145 },
    ];

    map.insertAdjacentHTML("beforeend", spots.map(s => `
      <a class="spot" href="${s.href}" data-name="${s.name}" aria-label="${s.name}"
        style="left:${s.x / REF_W * 100}%; top:${s.y / REF_H * 100}%; width:${s.w / REF_W * 100}%; height:${s.h / REF_H * 100}%"></a>`).join(""));

    let current = null;

    function showTip(el) {
      const m = map.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      tipName.textContent = el.dataset.name;

      const half = tip.offsetWidth / 2;
      const x = Math.min(Math.max(r.left - m.left + r.width / 2, half + 8), m.width - half - 8);   
      const y = r.top - m.top + 8;

      const first = !tip.classList.contains("is-show");
      if (first) tip.classList.add("no-glide");
      tip.style.setProperty("--x", x + "px");
      tip.style.setProperty("--y", y + "px");
      if (first) { tip.offsetWidth; tip.classList.remove("no-glide"); }   
      tip.classList.add("is-show");
      current = el;
    }

    function hideTip() {
      tip.classList.remove("is-show");
      current = null;
    }

    map.addEventListener("pointerover", e => {
      if (e.pointerType === "touch") return;
      const s = e.target.closest(".spot");
      s ? showTip(s) : hideTip();
    });
    map.addEventListener("pointerleave", e => { if (e.pointerType !== "touch") hideTip(); });

    map.addEventListener("focusin",  e => { const s = e.target.closest(".spot"); if (s) showTip(s); });
    map.addEventListener("focusout", hideTip);

    map.addEventListener("click", e => {
      const s = e.target.closest(".spot");
      if (DEBUG) {
        e.preventDefault();
        const m = map.getBoundingClientRect();
        console.log("x:", Math.round((e.clientX - m.left) / m.width  * REF_W),
                    "y:", Math.round((e.clientY - m.top)  / m.height * REF_H));
        return;
      }
      if (s && matchMedia("(hover: none)").matches && current !== s) {
        e.preventDefault();
        showTip(s);
      }
    });
    document.addEventListener("click", e => { if (!e.target.closest("#map")) hideTip(); });

    if (DEBUG) map.classList.add("debug");
  }

  /* ---------- 3. PROMO BANNER SLIDESHOW ---------- */
  function initBanner() {
    const slides = [...document.querySelectorAll(".slide")];
    const dotBox = document.querySelector(".dots");
    if (!slides.length || !dotBox) return;
    const dots = [...document.querySelectorAll(".dot")];
    let currentSlide = 0;

    function goTo(n) {
      currentSlide = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === currentSlide));
      dots.forEach((d, i) => {
        d.classList.toggle("is-active", i === currentSlide);
        d.setAttribute("aria-current", i === currentSlide);
      });
    }

    dots.forEach((d, i) => d.addEventListener("click", () => goTo(i)));

    dotBox.addEventListener("animationend", e => {
      if (e.animationName === "fill") goTo(currentSlide + 1);
    });
  }

  /* ---------- 4. TRENDING / CHOSEN FOR YOU SHELF ---------- */
  function initShelf() {
    const grid = $("shelfGrid");
    if (!grid) return;
    const tabs = [...document.querySelectorAll(".shelf-tab")];
    const pill = $("shelfPill");

    const shelf = {
      trending: [
        { name: "BASHFUL BUNNY",     price: "₱1,500", img: "animals/bunny.png",            tag: "Personalize Me", stars: 5, href: "animalproduct.html?id=bunny" },
        { name: "MUNRO SCOTTIE DOG", price: "₱950", img: "animals/munroscottiedog.png",  tag: "Best Seller",    stars: 5 },
        { name: "ANDY SMUDGE PUPPY",      price: "₱950", img: "animals/goldenpuppy.png",      tag: "Best Seller",    stars: 5 },
        { name: "KELI PELICAN",      price: "₱1,000", img: "animals/kelipelican.png",      tag: "Best Seller",    stars: 5 },
      ],
      chosen: [
        { name: "CAKE",              price: "₱1,350", img: "littlecharacters/cake.png",            tag: "Just for you",   stars: 5, href: "lcproduct.html?c=cake" },
        { name: "CARROT PAL",        price: "₱950",   img: "littlecharacters/carrot.png",          tag: "Best Seller", stars: 4, href: "lcproduct.html?c=carrot" },
        { name: "GOLDEN PUPPY",      price: "₱1,200", img: "animals/goldenpuppy.png",              tag: "Just for you",   stars: 5 },
        { name: "PERTA SNOW BOOT",   price: "₱1,100", img: "littlecharacters/pertasnowboot.png",   tag: "Just for you",   stars: 4, href: "lcproduct.html?c=pertasnowboot" },
      ],
    };

    const render = key => { grid.innerHTML = shelf[key].map(productCardHTML).join(""); };

    function movePill() {
      const on = document.querySelector(".shelf-tab.is-on");
      pill.style.left  = on.offsetLeft + "px";
      pill.style.width = on.offsetWidth + "px";
    }

    tabs.forEach(t => t.addEventListener("click", () => {
      tabs.forEach(x => {
        x.classList.toggle("is-on", x === t);
        x.setAttribute("aria-selected", x === t);
      });
      movePill();
      render(t.dataset.tab);
    }));

    bindProductGrid(grid);      
    render("trending");
    movePill();
    addEventListener("resize", movePill);
    if (document.fonts) document.fonts.ready.then(movePill);
  }

  /* ---------- 5. DISCOVERY LIST ---------- */
  function initDiscovery() {
    const list = $("discList");
    if (!list) return;
    const pointer = $("discPointer");
    const fig     = $("discFig");
    const img     = fig.querySelector("img");

    const items = [
      { name: "Birthday",      sub: "Plush that make the day extra special.", tint: "#f0e6de", img: "discover/birthday.png",     href: "discover.html#birthday" },
      { name: "Just Because",  sub: "A little surprise, no reason needed.",   tint: "#7CC4F2", img: "discover/justbecause.png",  href: "discover.html#just-because" },
      { name: "Space",         sub: "Stars, planets and cosmic cuddles.",     tint: "#fcff44", img: "discover/space.png",        href: "discover.html#space" },
      { name: "Get Well Soon", sub: "Soft hugs for a speedy recovery.",       tint: "#bbe2e0", img: "discover/getwellsoon.png",  href: "discover.html#get-well-soon" },
      { name: "Cozy",          sub: "Warm, fuzzy friends for quiet nights.",  tint: "#57c95d", img: "discover/cozy.png",         href: "discover.html#cozy" },
      { name: "Fantasy",       sub: "Dragons, unicorns and magical friends.", tint: "#64bb2a", img: "discover/fantasy.png",      href: "discover.html#fantasy" },
      { name: "Nature",        sub: "Woodland and garden friends.",           tint: "#ffb5f0", img: "discover/nature.png",       href: "discover.html#nature" },
      { name: "Sports",        sub: "For the little champions.",              tint: "#e98828", img: "discover/sports.png",       href: "discover.html#sports" },
    ];

    list.innerHTML = items.map(d => `
      <li>
        <a class="row" href="${d.href}" style="--tint:${d.tint}" data-img="${d.img}">
          <span class="row-title">${d.name}</span>
          <span class="row-sub">${d.sub}</span>
          <span class="row-go" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>
          </span>
        </a>
      </li>`).join("");

    let x = 0, y = 0, tx = 0, ty = 0, raf = null, activeRow = null;

    function loop() {
      x += (tx - x) * .15;
      y += (ty - y) * .15;
      pointer.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      const moving = Math.abs(tx - x) > .3 || Math.abs(ty - y) > .3;
      raf = moving ? requestAnimationFrame(loop) : null;
    }
    function move(px, py, snap) {
      tx = px; ty = py;
      if (snap) { x = px; y = py; }
      if (!raf) raf = requestAnimationFrame(loop);
    }

    function show(row) {
      if (row === activeRow) return;
      const first = !activeRow;
      activeRow = row;
      img.src = row.dataset.img;
      fig.classList.remove("is-show");
      void fig.offsetWidth;                 
      fig.classList.add("is-show");
      return first;
    }
    function hide() { activeRow = null; fig.classList.remove("is-show"); }

    list.addEventListener("pointermove", e => {
      if (e.pointerType === "touch") return;
      const row = e.target.closest(".row");
      if (!row) return;
      const first = show(row) || !fig.classList.contains("is-show");
      move(e.clientX, e.clientY, first && !raf);
    });
    list.addEventListener("pointerleave", hide);

    list.addEventListener("focusin", e => {
      const row = e.target.closest(".row");
      if (!row) return;
      const r = row.getBoundingClientRect();
      show(row);
      move(r.left + r.width * .62, r.top + r.height / 2, true);
    });
    list.addEventListener("focusout", hide);
  }

  initCarousel();
  initHotspots();
  initBanner();
  initShelf();
  initDiscovery();

  /* ---------- 6. EMAIL SIGN-UP ---------- */
  function initSignup() {
    const form = $("joinForm");
    if (!form) return;
    const input = $("joinEmail");
    const msg   = $("joinMsg");

    form.addEventListener("submit", e => {
      e.preventDefault();
      const email = input.value.trim();

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        form.classList.remove("is-bad"); void form.offsetWidth; form.classList.add("is-bad");   
        msg.textContent = "Please enter a valid email address.";
        input.focus();
        return;
      }

      msg.textContent = "";
      $("join").classList.add("is-done");
    });

    input.addEventListener("input", () => { form.classList.remove("is-bad"); msg.textContent = ""; });
  }

  initSignup();
  initHeroMore();

  /* ---------- 7. HERO: three dots open / close the 3 buttons ---------- */
  function initHeroMore() {
    const wrap = $("heroMore"), btn = $("moreBtn");
    if (!wrap || !btn) return;
    const set = open => { wrap.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open); };
    btn.addEventListener("click", e => { e.stopPropagation(); set(!wrap.classList.contains("is-open")); });
    wrap.addEventListener("click", e => { if (wrap.classList.contains("is-open") && !e.target.closest("a")) set(false); });   
    document.addEventListener("click", e => { if (!e.target.closest("#heroMore")) set(false); });
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
  }
})();

(() => {
  const reviews = [
    { name: "Mia R.",   stars: 5, size: "tall", x:     2, y:  2, product: "BASHFUL BUNNY",     price: "₱1,500", img: "animals/bunny.png",                  href: "animalproduct.html?id=bunny", tint: "#CFE0FF", quote: "The fur is so soft and the stitched name on the ear looks adorable. It came gift wrapped too!" },
    { name: "Paris H.", stars: 5, size: "wide", x:   26, y: 24, product: "AMUSEABLE COFFEE",  price: "₱1,150", img: "littlecharacters/coffee.png",         href: "lcproduct.html?c=coffee",      tint: "#E3D9FF", quote: "10/10. Arrived gift wrapped and right on time. The stitched name made my sister cry happy tears." },
    { name: "Paolo S.", stars: 5, size: "mini", x:   27, y:  2, product: "MUNRO SCOTTIE DOG", price: "₱950", img: "animals/munroscottiedog.png",         href: "animalproduct.html?id=scottiedog",          tint: "#CFE0FF", quote: "Birthday gift for my nephew. He carried it around all day." },
    { name: "Anna L.",  stars: 5, size: "tall", x:   56, y:  8, product: "ANDY SMUDGE PUPPY",      price: "₱950", img: "animals/goldenpuppy.png",             href: "animalproduct.html?id=smudgepuppy",          tint: "#FFE9B8", quote: "Washed it twice and it still looks brand new. Worth every peso!" },
    { name: "Jen T.",   stars: 4, size: "mini", x:   77, y:  2, product: "CAKE",              price: "₱1,350", img: "littlecharacters/cake.png",           href: "lcproduct.html?c=cake",      tint: "#FFD9E2", quote: "Super cute get well soon gift. Wish it came in more sizes." },
    { name: "Carlo M.", stars: 5, size: "wide", x:   78, y: 24, product: "KELI PELICAN",      price: "₱1,000", img: "animals/kelipelican.png",             href: "animalproduct.html?id=kelipelican",          tint: "#CFE0FF", quote: "nice." },
    { name: "Ken D.",   stars: 5, size: "mini", x:   96, y:  2, product: "PERTA SNOWBOOT",   price: "₱1,100", img: "littlecharacters/pertasnowboot.png",  href: "lcproduct.html?c=pertasnowboot",      tint: "#E3D9FF", quote: "Fast delivery and perfect packaging." },
    { name: "Bea G.",   stars: 5, size: "tall", x: 116, y:  6, product: "CARROT PAL",        price: "₱950",   img: "littlecharacters/carrot.png",         href: "lcproduct.html?c=carrot",      tint:"#FFE9B8", quote: "Mas malambot pa sa inaasahan ko. Pang-display lang sana, pero natutulog na kasama ng anak ko." },
    { name: "Lia V.",   stars: 5, size: "wide", x: 136, y: 24, product: "BASHFUL BUNNY",     price: "₱1,500", img: "animals/bunny.png",                  href: "animalproduct.html?id=bunny", tint: "#FFD9E2", quote: "Ordered the rose bunny for my best friend's baby shower. Everyone asked where I got it!" },
    { name: "Marco P.", stars: 4, size: "tall", x: 168, y:  4, product: "ROCKLETON",         price: "₱1,250", img: "littlecharacters/rockleton.png",      href: "lcproduct.html?c=rockleton",      tint: "#CFE0FF", quote: "Quality is lovely and the box was so cute. Will order again for Christmas." },
  ];
 
  const track = document.getElementById("rvTrack");
  const paw = `<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></svg>`;
  const ok  = `<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
  const fallback = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><ellipse cx="50" cy="60" rx="30" ry="28" fill="#F3E6CF"/><circle cx="32" cy="30" r="12" fill="#F3E6CF"/><circle cx="68" cy="30" r="12" fill="#F3E6CF"/><circle cx="40" cy="55" r="3" fill="#4a3320"/><circle cx="60" cy="55" r="3" fill="#4a3320"/><path d="M44 66q6 5 12 0" stroke="#4a3320" stroke-width="2.5" fill="none" stroke-linecap="round"/></svg>`);
  const S = window.Snugly;                          
  const localWished = new Set();
  const isWished = n => S ? S.isWished(n) : localWished.has(n);
 
  const card = (r, i, clone) => {
    const t = clone ? ' tabindex="-1"' : "";                                
    return `
    <article class="rv glass ${r.size}" style="--x:${r.x}; --y:${r.y}; --i:${i}; --tint:${r.tint}">
      <div class="rv-main">
        <div class="rv-text">
          <div class="rv-top">
            <span class="rv-stars" role="img" aria-label="${r.stars} out of 5">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</span>
            <span class="rv-ok" title="Verified buyer">${ok}</span>
          </div>
          <blockquote><p>“${r.quote}”</p></blockquote>
          <cite>${r.name}</cite>
        </div>
        <div class="rv-img"><img src="${r.img}" alt="" draggable="false" onerror="this.onerror=null;this.src='${fallback}'"></div>
      </div>
      <div class="rv-prod">
        <div><a class="rv-link" href="${r.href}"${t}><b>${r.product}</b></a><span>${r.price}</span></div>
        <button class="rv-paw${isWished(r.product) ? " is-on" : ""}" type="button" data-name="${r.product}" aria-pressed="${isWished(r.product)}" aria-label="Add ${r.product} to wishlist" title="Add to wishlist"${t}>${paw}</button>
      </div>
      <button class="rv-add" type="button" data-name="${r.product}"${t}><span>ADD TO BAG</span></button>
    </article>`;
  };
 
  const set = clone => `<div class="rv-set${clone ? " clone" : ""}"${clone ? ' aria-hidden="true"' : ""}>${reviews.map((r, i) => card(r, i, clone)).join("")}</div>`;
  track.innerHTML = set(false) + set(true);
 
  track.addEventListener("click", e => {
    const p = e.target.closest(".rv-paw");
    if (p) {                                                                 
      const name = p.dataset.name;
      let on;
      if (S) on = S.toggleWish(name);
      else { on = !localWished.has(name); on ? localWished.add(name) : localWished.delete(name); }
      track.querySelectorAll(".rv-paw").forEach(b => {                       
        if (b.dataset.name === name) { b.classList.toggle("is-on", on); b.setAttribute("aria-pressed", on); }
      });
      return;
    }
    const a = e.target.closest(".rv-add");
    if (a) {                                                                 
      if (S) {
        const product = reviews.find(r => r.product === a.dataset.name) || reviews.find(r => r.product.replace(/\\s+/g, "") === a.dataset.name.replace(/\\s+/g, ""));
        if (product) S.addToBag({ name: product.product, price: product.price, img: product.img, tint: product.tint });
      }
      const label = a.querySelector("span");
      a.classList.add("is-done"); label.textContent = "ADDED";
      setTimeout(() => { a.classList.remove("is-done"); label.textContent = "ADD TO BAG"; }, 1600);
    }
  });
})();