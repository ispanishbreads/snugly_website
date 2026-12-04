/* =========================================================
   animals.js: ONLY for animals.html
   Needs shared.js loaded first (uses window.Snugly)
   ========================================================= */
(() => {
  const { pawIcon, isWished, bindProductGrid, tagHTML } = Snugly;
  
  /* ---------- PRODUCT CURSOR (animals) ---------- */
  (() => {
    const svg = inner => "data:image/svg+xml," + encodeURIComponent(
      `<svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" stroke="#fff" stroke-width="1.3" stroke-linejoin="round" paint-order="stroke">${inner}</svg>`);
    const rest  = svg(`<g fill="#B8743A"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></g>`);
    const hover = svg(`<g fill="#F06FA0"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></g>`);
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

  /* ---------- 1. PRODUCTS ---------- */
  const products = [
    { animal: "Bunnies", name: "BASHFUL BUNNY",     price: "₱1,500", img: "animals/bunny.png",           tag: "Personalize Me", href: "animalproduct.html?id=bunny",
      desc: "Floppy ears and a super soft coat. The sweetest first friend for little cuddles.",
      facts: ["Medium · 25 cm", "Machine washable"] },
    { animal: "Dogs",    name: "MUNRO SCOTTIE DOG", price: "₱950", img: "animals/munroscottiedog.png", tag: "", href: "animalproduct.html?id=scottiedog",
      desc: "A tiny, loyal pal with a scruffy beard and a very big heart.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Dogs",    name: "ANDY SMUDGE PUPPY", price: "₱950", img: "animals/goldenpuppy.png",     tag: "", href: "animalproduct.html?id=smudgepuppy",
      desc: "Golden, playful and always ready for a hug. Perfect for bedtime stories.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Bears",   name: "BARTHOLOMEW BEAR",        price: "₱1,500", img: "animals/bartholomewbear.png",       tag: "Personalize Me", href: "animalproduct.html?id=bear",
      desc: "A classic teddy in warm honey fur. Squishy, huggable and made to be loved.",
      facts: ["Medium · 25 cm", "Machine washable"] },
    { animal: "Cats", name: "JACK CAT", price: "₱1,500", img: "animals/jackcat.png", tag: "", href: "animalproduct.html?id=jackcat",
      desc: "Sleek and silky black fur with bright, curious eyes. Jack is a cozy night-time companion who's always ready to curl up beside you.",
      facts: ["Medium · 25 cm", "Machine washable"] },
    { animal: "Birds",   name: "KELI PELICAN",      price: "₱1,000", img: "animals/kelipelican.png",     tag: "", href: "animalproduct.html?id=kelipelican",
      desc: "A gentle, big-billed beach buddy who loves a good snuggle.",
      facts: ["Medium · 25 cm", "Machine washable"] },
    { animal: "Sheep", name: "WOOLLY LAMB", price: "₱1,200", img: "animals/woollylamb.png", tag: "", href: "animalproduct.html?id=woollylamb",
      desc: "A fluffy, cloud-soft lamb who's best at cozy cuddles and sleepy afternoons.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Bears", name: "BARTHOLOMEW BEAR DAFFODIL", price: "₱1,000", img: "animals/bartholomewbeardaffodil.png", tag: "", href: "animalproduct.html?id=daffodilbear",
      desc: "A sunny daffodil-yellow bear with a super soft, squishy coat. Bartholomew brings a little spring into every cuddle and is made to be hugged.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Dogs", name: "BASHFUL BLACK & CREAM PUPPY", price: "₱950", img: "animals/bashfulblack&creampuppy.png", tag: "", href: "animalproduct.html?id=black_creampuppy",
      desc: "Soft cream fur, floppy black ears and a cheeky patch over one eye. This little pup is full of personality and ready for cuddles.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Birds", name: "CHIP SEAGULL", price: "₱800", img: "animals/chipseagull.png", tag: "", href: "seagull.html",
      desc: "A playful seagull with bright eyes and a cheerful personality. Chip is perfect for those who love a good adventure.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Frog", name: "RICKY RAIN FROG", price: "₱800", img: "animals/rickyrainfrog.png", tag: "", href: "animalproduct.html?id=frog",
      desc: "A cheerful rain frog with bright eyes and a playful personality. Ricky is perfect for those who love a good adventure.",
      facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Bears", name: "LEOLA BEAR", price: "₱1,500", img: "animals/leolabear.png", tag: "", href: "animalproduct.html?id=leolabear",
      desc: "A gentle, warm-hearted bear with a soft, fluffy coat. Leola is perfect for those who love a good cuddle.",
      facts: ["Medium · 25 cm", "Machine washable"] },
    { animal: "Dogs", name: "SPACE DOG", price: "₱1,520", img: "animals/spacedog.png", tag: "", href: "animalproduct.html?id=spacedog",
      desc: "A little astronaut pup with a soft, fluffy coat and a big sense of adventure. Space Dog is perfect for dreamers who love a good cuddle, even out of this world.",
      facts: ["Medium · 25 cm", "Machine washable"] },
    { animal: "Dogs", name: "SACHS SHEEPDOG", price: "₱1,000", img: "animals/sheepdog.png", tag: "", href: "animalproduct.html?id=sheepdog",
          desc: "A shaggy, loyal friend with a super soft coat and a heart of gold. Sachs is perfect for anyone who loves a warm, cozy cuddle.",
          facts: ["Small · 15 cm", "Machine washable"] },
    { animal: "Birds", name: "PEANUT PENGUIN", price: "₱1,200", img: "animals/penguin.png", tag: "", href: "animalproduct.html?id=penguin",
          desc: "A waddly little penguin with a toasty-soft tummy, always ready to snuggle in from the cold.",
          facts: ["Small · 15 cm", "Machine washable"] },
  ];

  // --- EXPOSE THE DATA FOR DISCOVER ---
  window.SnuglyAnimals = products;

  // --- STOP IF NOT ON THE ANIMALS PAGE ---
  // Discover page does not have a tab with data-title="Animals", so this prevents it from crashing.
  if (!location.pathname.includes("animals.html")) return;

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

  /* ---------- FILTER + SORT ---------- */
  const PER_PAGE = 12;
  const state = { tab: null, sizes: new Set(), personalize: false, wished: false, sort: "featured", page: 1 };
  const priceNum = p => +p.price.replace(/[^\d.]/g, "");
  const sizeOf   = p => (p.facts[0].match(/^\w+/) || [""])[0];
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
      (!state.tab || p.animal === state.tab) &&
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

  pager.addEventListener("click", e => {
    const b = e.target.closest(".pg");
    if (!b || b.disabled) return;
    state.page = +b.dataset.page;
    render(true);
    document.querySelector(".pet-bar").scrollIntoView({ behavior: "smooth", block: "start" });
  });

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

  bindProductGrid(petGrid);

  petGrid.addEventListener("click", e => {
    if (!matchMedia("(hover: none)").matches) return;
    if (e.target.closest("button")) return;
    const card = e.target.closest(".acard");
    if (!card) return;
    const isOpen = card.classList.contains("is-open");
    if (isOpen && card.querySelector(".alink")) return;
    e.preventDefault();
    petGrid.querySelectorAll(".acard.is-open").forEach(c => c.classList.remove("is-open"));
    card.classList.toggle("is-open", !isOpen);
  });

  function movePetSlider() {
    const on = document.querySelector(".pet-ico.is-on") || petAll;
    const x  = Math.max(0, on.offsetLeft - 10);
    petSlider.style.setProperty("--x", x + "px");
    petSlider.style.setProperty("--w", (on.offsetLeft + on.offsetWidth + 10 - x) + "px");
    petSlider.classList.toggle("is-left", x === 0);
  }

  function selectPet(btn) {
    petIcons.forEach(b => {
      const on = b === btn;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
    });
    petAll.classList.toggle("is-on", !btn);
    petTitle.textContent = btn ? btn.dataset.title : "All animals";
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