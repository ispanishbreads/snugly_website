/* =========================================================
   littlecharacters.js: ONLY for littlecharacters.html
   Needs shared.js loaded first (uses window.Snugly)
   ========================================================= */
(() => {
  const { pawIcon, isWished, bindProductGrid, tagHTML } = Snugly;
  /* ---------- PRODUCT CURSOR (little characters): shows while pointing at a product card ----------
     Two versions: a calm one over the card, and a brighter one over things you can click
     (name link, wishlist, ADD TO BAG). Change the colors / shapes in the two SVGs below. */
  (() => {
    const svg = inner => "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" stroke="#fff" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke">${inner}</svg>`);
    const rest  = svg(`<path fill="#8A6CF0" d="M12 2C12.6 7.5 16.5 11.4 22 12C16.5 12.6 12.6 16.5 12 22C11.4 16.5 7.5 12.6 2 12C7.5 11.4 11.4 7.5 12 2Z"/><circle cx="19" cy="5" r="1.6" fill="#8A6CF0"/><circle cx="5" cy="19" r="1.2" fill="#8A6CF0"/>`);
    const hover = svg(`<path fill="#F2B632" d="M12 2C12.6 7.5 16.5 11.4 22 12C16.5 12.6 12.6 16.5 12 22C11.4 16.5 7.5 12.6 2 12C7.5 11.4 11.4 7.5 12 2Z"/><circle cx="19" cy="5" r="1.6" fill="#F2B632"/><circle cx="5" cy="19" r="1.2" fill="#F2B632"/>`);
    const st = document.createElement("style");
    st.textContent = `
      .acard, .acard * { cursor: url("${rest}") 18 18, auto; }
      .acard a, .acard button, .acard button * { cursor: url("${hover}") 18 18, pointer; }`;
    document.head.appendChild(st);
  })();


  const petIcons  = [...document.querySelectorAll(".pet-ico")];
  const petAll    = document.querySelector(".pet-all");
  const petSlider = document.getElementById("petSlider");
  const petTitle  = document.getElementById("petTitle");
  const petGrid   = document.getElementById("petGrid");

  /* ---------- 1. PRODUCTS ----------
     cat   = must match the tab names (data-title in the HTML):
             Foods, Veggies, Sports, Nature, Objects, Fantasy
     tag   = one of: Personalize Me, Trending, Best Seller, Just for you ("" = nothing)
     href  = (optional) product page that opens when the card is clicked
     mk(category, file name in littlecharacters/, name, price, tag, description, size)
     href  = made automatically from the file name: "asparagus" opens asparagus.html
     NOTE: the names, prices, tags and descriptions are SAMPLES. Swap in your real ones. */
  const mk = (cat, file, name, price, tag, desc, size) =>
    ({ cat, name, price, img: `littlecharacters/${file}.png`, tag, href: `lcproduct.html?c=${file}`, desc, facts: [size, "Machine washable"] });

  const products = [
    // FOODS
    mk("Foods", "cake",        "CAKE",             "₱1,350", "Just for you",  "A cheerful birthday cake with a tiny candle on top. Every day is a party when it's around.", "Small · 20 cm"),
    mk("Foods", "cinnamonbun", "CINNAMON BUN",     "₱1,150", "",              "A warm, swirly cinnamon bun that is best enjoyed with a big hug.", "Small · 18 cm"),
    mk("Foods", "coffee",      "AMUSEABLE COFFEE", "₱1,150", "Best Seller",   "A sleepy cup of coffee with a big smile. Perfect company for slow, cozy mornings.", "Small · 18 cm"),
    mk("Foods", "eggsandwich", "EGG SANDWICH",     "₱1,200", "",              "Sunny-side up on soft toast. A breakfast friend who is always in a good mood.", "Small · 20 cm"),
    mk("Foods", "pretzel",     "PRETZEL",          "₱1,100", "",              "A twisty, golden pretzel with a squishy hug and a very salty sense of humor.", "Small · 22 cm"),
    mk("Foods", "sandwich",    "SANDWICH",         "₱1,200", "",              "Stuffed with good vibes and cozy cuddles. A lunchtime pal who is always up for a snuggle.", "Medium · 28 cm"),
    // VEGGIES
    mk("Veggies", "asparagus", "ASPARAGUS",        "₱1,000", "",              "A tall, leafy stalk with a sweet smile. Stands tall and gives even taller hugs.", "Small · 22 cm"),
    mk("Veggies", "broccoli",  "BROCCOLI",         "₱1,050", "",              "A fluffy little tree-top with a big heart. Surprisingly good at being cuddled.", "Small · 20 cm"),
    mk("Veggies", "carrot",    "CARROT PAL",       "₱950",   "",              "A bright, crunchy-looking carrot with a soft, squishy middle. Easy to love and easy to hold.", "Small · 24 cm"),
    mk("Veggies", "corn",      "CORN",             "₱1,100", "",              "A golden cob wrapped in leafy green. Always a-maize-ing at giving hugs.", "Small · 24 cm"),
    mk("Veggies", "eggplant",  "EGGPLANT",         "₱1,100", "Trending",      "A shiny purple eggplant with a cheeky grin. The coolest veggie in the patch.", "Small · 22 cm"),
    mk("Veggies", "garlic",    "GARLIC",           "₱950",   "Just for you",  "A round, cloud-soft bulb with leafy green feet. Keeps everyone close, never too strong.", "Small · 16 cm"),
    mk("Veggies", "peanut",    "PEANUT",           "₱950",   "",              "A snug little peanut in a toasty brown shell. Small, sweet and extra huggable.", "Small · 18 cm"),
    // SPORTS
    mk("Sports", "basketball", "BASKETBALL",       "₱1,250", "Best Seller",   "A bouncy, squishy basketball that never misses a cuddle. Ready for game night and nap time.", "Medium · 24 cm"),
    mk("Sports", "football",   "FOOTBALL",         "₱1,250", "",              "A tough-looking football with the softest heart. Perfect for tackling a bad day.", "Medium · 26 cm"),
    mk("Sports", "tennisball", "TENNIS BALL",      "₱1,150", "",              "A zippy tennis ball in a sweatband, ready for a rally of hugs.", "Small · 20 cm"),
    // NATURE
    mk("Nature", "flowers",    "FLOWERS",          "₱1,300", "Just for you",  "A pretty bouquet that never wilts. A sweet little gift for someone you love.", "Medium · 26 cm"),
    mk("Nature", "plant",      "PLANT",            "₱1,200", "",              "A leafy little palm that needs no watering, only cuddles.", "Medium · 28 cm"),
    mk("Nature", "sun",        "SUN",              "₱1,250", "Trending",      "A warm, golden sun with a sleepy smile. Brings sunshine to any shelf, even on rainy days.", "Small · 22 cm"),
    // OBJECTS
    mk("Objects", "pertasnowboot", "PERTA SNOW BOOT", "₱1,100", "Just for you", "A cozy snow boot with a little loop to hang by. Keeps your toes (and your heart) warm.", "Small · 22 cm"),
    mk("Objects", "wateringcan",   "WATERING CAN",    "₱1,200", "",             "A cheerful green watering can who helps every garden grow, one cuddle at a time.", "Small · 22 cm"),
    // FANTASY
    mk("Fantasy", "comet",     "COMET",            "₱1,250", "Trending",      "A fluffy little comet that zoomed in from outer space, tail first.", "Small · 20 cm"),
    mk("Fantasy", "dragon",    "DRAGON",           "₱1,350", "Best Seller",   "A gentle blue dragon with a sleepy smile. Breathes only warm, fuzzy feelings.", "Medium · 30 cm"),
    mk("Fantasy", "rockleton", "ROCKLETON",        "₱1,250", "",              "A mossy little rock creature with a very big heart. Solid, steady and softer than he looks.", "Medium · 26 cm"),
  ];
// --- EXPOSE IT ---
  window.SnuglyLC = products;

  // --- STOP IF NOT ON THE LC PAGE ---
// Only run the page-building code if we are on the Little Characters page
if (!location.pathname.includes("littlecharacters.html")) return;
  /* ---------- 2. CARD TEMPLATE ---------- */
  function cardHTML(p, i) {
    const on = isWished(p.name);
    return `
    <article class="acard glass" tabindex="0" data-name="${p.name}" data-price="${p.price}" data-img="${p.img}" style="--i:${i}">
      <span class="atag">${tagHTML(p.tag)}</span>

      <div class="afig">
        <img src="${p.img}" alt="${p.name}" loading="lazy" draggable="false">
      </div>

      <div class="abody">
        <div class="arow">
          <div>
            ${p.href
              ? `<a class="aname alink" href="${p.href}">${p.name}</a>`
              : `<b class="aname">${p.name}</b>`}
            <span class="aprice">${p.price}</span>
          </div>
          <button class="wish${on ? " is-on" : ""}" type="button" data-name="${p.name}" aria-pressed="${on}" aria-label="Add ${p.name} to wishlist">
            <span>${on ? "added to wishlist" : "add to wishlist"}</span>${pawIcon}
          </button>
        </div>

        <div class="adesc">
          <div class="adesc-in">
            <p>${p.desc}</p>
            <ul class="afacts">${p.facts.map(f => `<li>${f}</li>`).join("")}</ul>
            <button class="addbag" type="button"><span>ADD TO BAG</span></button>
          </div>
        </div>
      </div>
    </article>`;
  }

  /* ---------- FILTER + SORT ----------
     state.tab = the animal tab picked above (null = all)
     the Filter panel (Size, Extras) and the Sort By menu work on top of that     */
  const PER_PAGE = 12;                                                  // how many friends on each page
  const state = { tab: null, sizes: new Set(), personalize: false, wished: false, sort: "featured", page: 1 };
  const priceNum = p => +p.price.replace(/[^\d.]/g, "");
  const sizeOf   = p => (p.facts[0].match(/^\w+/) || [""])[0];         // "Small · 20 cm" -> "Small"
  const sorters  = {
    featured: null,
    az:   (a, b) => a.name.localeCompare(b.name),
    za:   (a, b) => b.name.localeCompare(a.name),
    low:  (a, b) => priceNum(a) - priceNum(b),
    high: (a, b) => priceNum(b) - priceNum(a),
  };

  const countEl = document.getElementById("petCount");
  const fCount  = document.getElementById("fCount");

  function filtersOn() { return state.sizes.size + (state.personalize ? 1 : 0) + (state.wished ? 1 : 0); }

  function visibleProducts() {
    let list = products.filter(p =>
      (!state.tab || p.cat === state.tab) &&
      (!state.sizes.size || state.sizes.has(sizeOf(p))) &&
      (!state.personalize || /personalize/i.test(p.tag)) &&
      (!state.wished || isWished(p.name)));
    if (sorters[state.sort]) list = [...list].sort(sorters[state.sort]);
    return list;
  }

  const pager = document.getElementById("petPager");

  function renderPager(pages) {
    pager.hidden = pages <= 1;
    if (pages <= 1) { pager.innerHTML = ""; return; }
    const p = state.page;
    pager.innerHTML =
      `<button class="pg pg-nav" type="button" data-page="${p - 1}" ${p === 1 ? "disabled" : ""}><span>Previous</span></button>` +
      Array.from({ length: pages }, (_, k) => k + 1).map(n =>
        `<button class="pg" type="button" data-page="${n}" aria-label="Page ${n}" ${n === p ? 'aria-current="page"' : ""}><span>${n}</span></button>`).join("") +
      `<button class="pg pg-nav" type="button" data-page="${p + 1}" ${p === pages ? "disabled" : ""}><span>Next</span></button>`;
  }

  // keepPage = true only when the person clicks a page button; every filter / sort / tab change starts again at page 1
  function render(keepPage) {
    if (!keepPage) state.page = 1;
    const list  = visibleProducts();
    const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
    state.page  = Math.min(state.page, pages);
    const shown = list.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    petGrid.innerHTML = list.length
      ? shown.map(cardHTML).join("")
      : `<p class="pet-empty">${!filtersOn() && state.tab ? `No ${state.tab.toLowerCase()} yet. Check back soon!` : "No friends match those filters. Try clearing one."}</p>`;
    countEl.textContent = `${list.length} ${list.length === 1 ? "item" : "items"}`;
    fCount.textContent = filtersOn();
    fCount.hidden = !filtersOn();
    renderPager(pages);
  }

  // page buttons: Previous / 1 / 2 / Next
  pager.addEventListener("click", e => {
    const b = e.target.closest(".pg");
    if (!b || b.disabled) return;
    state.page = +b.dataset.page;
    render(true);
    document.querySelector(".pet-bar").scrollIntoView({ behavior: "smooth", block: "start" });   // back to the top of the list
  });

  // Filter button + panel
  const filterBtn   = document.getElementById("filterBtn");
  const filterPanel = document.getElementById("filterPanel");
  filterBtn.addEventListener("click", () => {
    const open = filterPanel.classList.toggle("is-open");
    filterBtn.setAttribute("aria-expanded", open);
  });
  filterPanel.addEventListener("click", e => {
    const chip = e.target.closest(".fchip");
    if (chip) {
      const type = chip.dataset.filter;
      let on;
      if (type === "size") {
        on = !state.sizes.has(chip.dataset.value);
        on ? state.sizes.add(chip.dataset.value) : state.sizes.delete(chip.dataset.value);
      } else { state[type] = !state[type]; on = state[type]; }
      chip.setAttribute("aria-pressed", on);
      render();
    } else if (e.target.closest("#fClear")) {
      state.sizes.clear(); state.personalize = false; state.wished = false;
      filterPanel.querySelectorAll(".fchip").forEach(c => c.setAttribute("aria-pressed", "false"));
      render();
    }
  });

  // Sort By menu
  const sortBtn  = document.getElementById("sortBtn");
  const sortMenu = document.getElementById("sortMenu");
  const setSortOpen = open => { sortMenu.classList.toggle("is-open", open); sortBtn.setAttribute("aria-expanded", open); };
  sortBtn.addEventListener("click", e => { e.stopPropagation(); setSortOpen(!sortMenu.classList.contains("is-open")); });
  sortMenu.addEventListener("click", e => {
    const o = e.target.closest("[data-sort]");
    if (!o) return;
    state.sort = o.dataset.sort;
    sortMenu.querySelectorAll("[data-sort]").forEach(b => b.setAttribute("aria-selected", b === o));
    setSortOpen(false);
    render();
  });
  document.addEventListener("click", e => { if (!e.target.closest(".pet-sort")) setSortOpen(false); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") setSortOpen(false); });

  bindProductGrid(petGrid);                         // wishlist + ADD TO BAG (shared.js)

  // phones have no hover: tap a card to open it, tap again to close
  petGrid.addEventListener("click", e => {
    if (!matchMedia("(hover: none)").matches) return;
    if (e.target.closest("button")) return;
    const card = e.target.closest(".acard");
    if (!card) return;
    const isOpen = card.classList.contains("is-open");
    if (isOpen && card.querySelector(".alink")) return;     // already open: let the link open the product page
    e.preventDefault();                                      // first tap only opens the card
    petGrid.querySelectorAll(".acard.is-open").forEach(c => c.classList.remove("is-open"));
    card.classList.toggle("is-open", !isOpen);
  });

  /* ---------- 3. ANIMAL TABS: the highlight slides to the picked icon ---------- */
  function movePetSlider() {
    const on = document.querySelector(".pet-ico.is-on") || petAll;
    const x  = Math.max(0, on.offsetLeft - 10);                       // 10px of room around the item
    petSlider.style.setProperty("--x", x + "px");
    petSlider.style.setProperty("--w", (on.offsetLeft + on.offsetWidth + 10 - x) + "px");
    petSlider.classList.toggle("is-left", x === 0);
  }

  function selectPet(btn) {                                           // btn = one animal, or null for "all"
    petIcons.forEach(b => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
    });
    petAll.classList.toggle("is-on", !btn);
    petTitle.textContent = btn ? btn.dataset.title : "All little characters";
    movePetSlider();
    state.tab = btn ? btn.dataset.title : null;
    render();
  }

  petIcons.forEach(b => b.addEventListener("click", () => selectPet(b.classList.contains("is-on") ? null : b)));
  petAll.addEventListener("click", () => selectPet(null));

  render();
  movePetSlider();
  addEventListener("resize", movePetSlider);
  if (document.fonts) document.fonts.ready.then(movePetSlider);
})();

