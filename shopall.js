/* =========================================================
   shopall.js: logic for shopall.html
   ========================================================= */
(() => {
  const { pawIcon, isWished, bindProductGrid, tagHTML } = Snugly;
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

  /* ---------- 1. PRODUCTS ---------- */
  const rawProducts = [
    ...(window.SnuglyAnimals || []).map(p => ({ ...p, group: "animals" })),
    ...(window.SnuglyLC || []).map(p => ({ ...p, group: "little" }))
  ];

  // Map the names to the groups and chips used on this page
  const products = rawProducts.map(p => {
    let cat = "Other";
    const name = p.name.toUpperCase();

    if (p.group === "animals") {
      if (name.includes("BEAR")) cat = "Bears";
      else if (name.includes("BUNNY")) cat = "Bunnies";
      else if (name.includes("CAT")) cat = "Cats";
      else if (name.includes("DOG") || name.includes("PUPPY")) cat = "Dogs";
      else if (name.includes("PELICAN") || name.includes("SEAGULL") || name.includes("PENGUIN")) cat = "Birds";
      else if (name.includes("LAMB")) cat = "Sheep";
      else if (name.includes("FROG")) cat = "Frogs";
    } else {
      if (name.includes("CAKE") || name.includes("BUN") || name.includes("COFFEE") || name.includes("SANDWICH") || name.includes("PRETZEL")) cat = "Foods";
      else if (name.includes("ASPARAGUS") || name.includes("BROCCOLI") || name.includes("CARROT") || name.includes("CORN") || name.includes("EGGPLANT") || name.includes("GARLIC") || name.includes("PEANUT")) cat = "Veggies";
      else if (name.includes("BASKETBALL") || name.includes("FOOTBALL") || name.includes("TENNIS")) cat = "Sports";
      else if (name.includes("FLOWERS") || name.includes("PLANT") || name.includes("SUN")) cat = "Nature";
      else if (name.includes("BOOT") || name.includes("CAN")) cat = "Objects";
      else if (name.includes("COMET") || name.includes("DRAGON") || name.includes("ROCKLETON")) cat = "Fantasy";
    }

    return {
      ...p,
      cat,
      size: p.facts ? p.facts[0] : "Small",
    };
  });

  const GROUPS = {
    all:     { title: "All our friends",        sub: "Every plush, one big pile of cuddles.",                cats: [] },
    animals: { title: "Animals",                sub: "Soft, loyal and ready for bedtime stories.",           cats: ["Bears", "Bunnies", "Cats", "Dogs", "Birds", "Sheep", "Frogs"] },
    little:  { title: "Little characters",      sub: "Snacks, veggies, sports and more, all with a smile.",  cats: ["Foods", "Veggies", "Sports", "Nature", "Objects", "Fantasy"] },
  };

  /* ---------- 2. CARD ---------- */
  function cardHTML(p, i) {
    const on = isWished(p.name), n = esc(p.name);
    return `
    <article class="sa-card glass" data-name="${n}" data-price="${esc(p.price)}" data-img="${esc(p.img)}" style="--i:${i % 12}">
      <span class="sa-tagwrap">${tagHTML(p.tag)}</span>
      <button class="wish${on ? " is-on" : ""}" type="button" data-name="${n}" aria-pressed="${on}" aria-label="Add ${n} to wishlist">
        <span>${on ? "added to wishlist" : "add to wishlist"}</span>${pawIcon}
      </button>
      <div class="sa-fig"><img src="${esc(p.img)}" alt="${n}" loading="lazy" draggable="false"></div>
      <div class="sa-info">
        <a class="sa-name" href="${p.href}">${n}</a>
        <div class="sa-meta"><span>${p.price}</span><span>${p.size}</span></div>
      </div>
      <button class="addbag" type="button"><span>ADD TO BAG</span></button>
    </article>`;
  }

  /* ---------- 3. FILTER + SORT + PAGES ---------- */
  const PER_PAGE = 12;
  const state = { group: "all", cat: null, q: "", size: new Set(), price: new Set(), tag: new Set(), wished: false, sort: "featured", page: 1 };
  const num = p => +p.price.replace(/[^\d.]/g, "");
  const sizeOf = p => p.size.split(" ")[0];
  const bucket = p => num(p) < 1000 ? "under" : num(p) <= 1250 ? "mid" : "high";
  const sorters = {
    featured: null,
    az:   (a, b) => a.name.localeCompare(b.name),
    za:   (a, b) => b.name.localeCompare(a.name),
    low:  (a, b) => num(a) - num(b),
    high: (a, b) => num(b) - num(a),
  };
  const filtersOn = () => state.size.size + state.price.size + state.tag.size + (state.wished ? 1 : 0);

  function visible() {
    const q = state.q.trim().toLowerCase();
    let list = products.filter(p =>
      (state.group === "all" || p.group === state.group) &&
      (!state.cat || p.cat === state.cat) &&
      (!q || p.name.toLowerCase().includes(q)) &&
      (!state.size.size  || state.size.has(sizeOf(p))) &&
      (!state.price.size || state.price.has(bucket(p))) &&
      (!state.tag.size   || state.tag.has(p.tag)) &&
      (!state.wished || isWished(p.name)));
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  const grid = $("saGrid"), pager = $("saPager");

  function renderPager(pages) {
    pager.hidden = pages <= 1;
    if (pages <= 1) { pager.innerHTML = ""; return; }
    const p = state.page;
    pager.innerHTML =
      `<button class="sa-pg" type="button" data-page="${p - 1}" ${p === 1 ? "disabled" : ""}>Previous</button>` +
      Array.from({ length: pages }, (_, k) => k + 1).map(n =>
        `<button class="sa-pg" type="button" data-page="${n}" aria-label="Page ${n}" ${n === p ? 'aria-current="page"' : ""}>${n}</button>`).join("") +
      `<button class="sa-pg" type="button" data-page="${p + 1}" ${p === pages ? "disabled" : ""}>Next</button>`;
  }

  function render(keepPage) {
    if (!keepPage) state.page = 1;
    const list  = visible();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page  = Math.min(state.page, pages);
    const shown = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    grid.innerHTML = list.length
      ? shown.map(cardHTML).join("")
      : `<p class="sa-empty">${filtersOn() || state.q ? "No friends match that. Try clearing a filter or search." : "No friends here yet. Check back soon!"}</p>`;
    $("saCount").textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
    const n = filtersOn();
    $("saN").textContent = n; $("saN").hidden = !n;
    renderPager(pages);
  }

  pager.addEventListener("click", e => {
    const b = e.target.closest(".sa-pg");
    if (!b || b.disabled) return;
    state.page = +b.dataset.page;
    render(true);
    $("saTop").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  bindProductGrid(grid);

  const segBtns = [...document.querySelectorAll("#saSeg button")], pill = $("saPill"), chips = $("saChips");
  function movePill() {
    const on = segBtns.find(b => b.classList.contains("is-on"));
    pill.style.width = on.offsetWidth + "px";
    pill.style.transform = `translateX(${on.offsetLeft}px)`;
  }
  function drawChips() {
    const g = GROUPS[state.group];
    chips.hidden = !g.cats.length;
    chips.innerHTML = g.cats.map((c, i) => {
      const n = products.filter(p => p.group === state.group && p.cat === c).length;
      return `<button class="sa-chip" type="button" style="--i:${i}" data-cat="${c}" aria-pressed="${state.cat === c}">${c}<small>${n}</small></button>`;
    }).join("");
  }
  function selectGroup(key) {
    state.group = key; state.cat = null;
    segBtns.forEach(b => { const on = b.dataset.group === key; b.classList.toggle("is-on", on); b.setAttribute("aria-selected", on); });
    $("saTitle").textContent = GROUPS[key].title;
    $("saSub").textContent = GROUPS[key].sub;
    movePill(); drawChips(); render();
  }
  segBtns.forEach(b => b.addEventListener("click", () => selectGroup(b.dataset.group)));
  chips.addEventListener("click", e => {
    const c = e.target.closest(".sa-chip");
    if (!c) return;
    state.cat = state.cat === c.dataset.cat ? null : c.dataset.cat;
    chips.querySelectorAll(".sa-chip").forEach(x => x.setAttribute("aria-pressed", x.dataset.cat === state.cat));
    render();
  });

  const fBtn = $("saFilterBtn"), fPanel = $("saFilter");
  fBtn.addEventListener("click", () => {
    const open = !fPanel.classList.contains("is-open");
    fPanel.classList.toggle("is-open", open); fPanel.inert = !open; fBtn.setAttribute("aria-expanded", open);
  });
  fPanel.addEventListener("click", e => {
    const chip = e.target.closest(".sa-fchip");
    if (chip) {
      const f = chip.dataset.f; let on;
      if (f === "wished") { state.wished = !state.wished; on = state.wished; }
      else { const s = state[f], v = chip.dataset.v; on = !s.has(v); on ? s.add(v) : s.delete(v); }
      chip.setAttribute("aria-pressed", on);
      render();
    } else if (e.target.closest("#saClear")) {
      state.size.clear(); state.price.clear(); state.tag.clear(); state.wished = false;
      fPanel.querySelectorAll(".sa-fchip").forEach(c => c.setAttribute("aria-pressed", "false"));
      render();
    }
  });

  const sBtn = $("saSortBtn"), sMenu = $("saMenu");
  const setSort = open => { sMenu.classList.toggle("is-open", open); sBtn.setAttribute("aria-expanded", open); };
  sBtn.addEventListener("click", e => { e.stopPropagation(); setSort(!sMenu.classList.contains("is-open")); });
  sMenu.addEventListener("click", e => {
    const o = e.target.closest("[data-sort]");
    if (!o) return;
    state.sort = o.dataset.sort;
    sMenu.querySelectorAll("[data-sort]").forEach(b => b.setAttribute("aria-selected", b === o));
    setSort(false); render();
  });
  document.addEventListener("click", e => { if (!e.target.closest(".sa-sort")) setSort(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setSort(false); });

  drawChips(); render(); movePill();
  addEventListener("resize", movePill);
  if (document.fonts) document.fonts.ready.then(movePill);
  
  const h = location.hash.slice(1);
  if (GROUPS[h] && h !== "all") selectGroup(h);
  const qs = new URLSearchParams(location.search).get("search");
  if (qs) { state.q = qs; render(); }

  /* ---------- 4. HERO PILE ---------- */
  const animals = ["bunny", "bartholomewbear", "bartholomewbeardaffodil", "bashfulblack&creampuppy", "chipseagull",
                   "goldenpuppy", "jackcat", "rickyrainfrog", "woollylamb"];
  const little  = ["basketball", "broccoli", "cake", "carrot", "cinnamonbun", "coffee", "corn", "dragon",
                   "eggsandwich", "flowers", "football", "tennisball", "pretzel", "comet", "sun"];

  const files = [];
  for (let a = 0, l = 0; a < animals.length || l < little.length; ) {
    if (l < little.length) files.push(`littlecharacters/${little[l++]}.png`);
    if (l < little.length) files.push(`littlecharacters/${little[l++]}.png`);
    if (a < animals.length) files.push(`animals/${animals[a++]}.png`);
  }

  const stage = $("stage");
  const pile  = $("pile");
  pile.innerHTML = files.map((f, i) => {
    const w = 19 + (i * 7) % 5;
    return `<div class="sk${i % 2 ? " opt" : ""}" style="--w:${w}"><img src="${esc(f)}" alt="" draggable="false" loading="lazy"></div>`;
  }).join("");

  const hero = $("hero");
  const copy = $("heroCopy");
  const hint = $("scrollHint");

  const items = [...pile.querySelectorAll(".sk")].map((el, i) => {
    const r0  = ((i * 53) % 70) - 35;
    const r1  = ((i * 29) % 60) - 30;
    const spin = 0;
    return { el, i, r0, dr: (r1 - r0) + spin, s0: .88 + ((i * 13) % 5) * .05 };
  });

  const jit  = (i, k, amp) => (((i * k) % 17) / 16 - .5) * 2 * amp;
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  let c0 = [];

  function layout() {
    const phone = innerWidth <= 700;
    const vis = items.filter(c => c.el.offsetParent !== null);
    const n = vis.length;

    // 1. Increase columns to fit ALL the pictures (since we unhid the .opt ones)
    const cols = phone ? 6 : 8; 
    const rows = Math.ceil(n / cols);
    
    // 2. Keep a good spread so the grid reaches the corners
    const spread = phone ? 1.1 : 1.05; 
    
    // 3. Bring the scale down just a tiny bit so they don't overlap/cut off
    const scaleAdjust = phone ? 0.95 : 0.85; 

    vis.forEach((c, v) => {
      const col = v % cols, row = Math.floor(v / cols);
      
      // Base grid position
      let x = (col + .5) / cols * 100;
      let y = (row + .5) / rows * 100;

      // Random jitter (messy look)
      const jitterX = jit(c.i, 5, 8); 
      const jitterY = jit(c.i, 3, 10);

      // Apply spread, jitter, and center offset
      c.sx = 50 + (x - 50) * spread + jitterX;
      c.sy = 50 + (y - 50) * spread + jitterY;
      
      c.d  = 0;
      c.z  = (c.i * 37) % 100;
      c.ix = jit(c.i, 5, 28);
      c.iy = 38 + jit(c.i, 3, 18);
      c.ir = jit(c.i, 7, 9);
      
      c.s0 = (.88 + ((c.i * 13) % 5) * .05) * scaleAdjust; 
    });

    const MIN_R = phone ? .78 : .62;
    vis.forEach(c => {
      let u = (c.sx - 50) / 50, w = (c.sy - 50) / 50;
      let d = Math.hypot(u, w); if (d < .01) { u = 1; w = 0; d = 1; }
      const far = c.i % 3 === 0 ? 1.8 : 1.3;
      const nd = Math.max(d * far, MIN_R);
      c.ex = 50 + (u / d) * nd * 50 + jit(c.i, 7, 3);
      c.ey = 50 + (w / d) * nd * 50 + jit(c.i, 11, 3);
    });
    c0 = vis;
  }

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let queued = false, cur = 0;
  const t0 = performance.now() + 150;
  const INTRO = 1000, STAG = 30;

  function update() {
    queued = false;
    const now = performance.now();
    let introBusy = false;
    const W = stage.clientWidth, H = stage.clientHeight;
    const span = hero.offsetHeight - innerHeight;
    const target = still ? 1 : clamp(-hero.getBoundingClientRect().top / span);
    cur = still ? 1 : cur + (target - cur) * .14;
    if (Math.abs(target - cur) > .0005) queue();
    const raw = cur;
    const k = clamp(raw / .9);
    c0.forEach(c => {
      const e = k * k * (3 - 2 * k);
      const x = (c.sx + (c.ex - c.sx) * e) / 100 * W;
      const y = (c.sy + (c.ey - c.sy) * e) / 100 * H;
      const rot = c.r0 + c.dr * e;
      const s = c.s0 + (1.04 - c.s0) * e;
      const it = still ? 1 : clamp((now - t0 - c.i * STAG) / INTRO);
      if (it < 1) introBusy = true;
      const ie = 1 - Math.pow(1 - it, 3);
      const px = x + (1 - ie) * c.ix, py = y + (1 - ie) * c.iy;
      c.el.style.opacity = ie.toFixed(3);
      c.el.style.zIndex = c.z;
      c.el.style.transform = `translate(${px.toFixed(1)}px, ${py.toFixed(1)}px) translate(-50%, -50%) rotate(${(rot + (1 - ie) * c.ir).toFixed(1)}deg) scale(${(s * (.9 + .1 * ie)).toFixed(3)})`;
    });
    const o = clamp((k - .5) / .4);
    copy.style.opacity = o.toFixed(3);
    copy.style.transform = `translateY(${((1 - o) * 24).toFixed(1)}px) scale(${(.96 + .04 * o).toFixed(3)})`;
    hero.classList.toggle("is-open", o > .6);
    hint.style.opacity = (1 - clamp(raw * 8)).toFixed(3);
    if (introBusy) queue();
  }
  const queue = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };

  layout(); update();
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", () => { layout(); queue(); });
  addEventListener("load", () => { layout(); queue(); });
})();