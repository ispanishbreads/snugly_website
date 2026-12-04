/* =========================================================
   lcproduct.js: the JS for every little-characters product page
   Needs shared.js loaded first, and window.PRODUCT set by the page:
   { name, price (number), photos: [{label, img}], tint, friends: [...], trending: [...] }
   ========================================================= */
(() => {
  const $ = id => document.getElementById(id);
  const P = window.PRODUCT;
  const NAME = P.name, KEY = P.name.toUpperCase(), PRICE = P.price, photos = P.photos, TILE = P.tint, FALLBACK = photos[0].img;

  /* ---------- 1. PHOTOS: thumbnails + big picture ---------- */
  let cur = 0;
  const hero = $("pdHero"), big = $("bigImg"), thumbs = $("thumbs"), prevBtn = $("prev"), nextBtn = $("next");
  thumbs.innerHTML = photos.map((p, i) => `
    <button class="th" type="button" aria-pressed="false" aria-label="Photo ${i + 1} of ${photos.length}" data-label="${p.label}" style="--c:${TILE}"><img src="${p.img}" alt="" draggable="false"
      onerror="this.onerror=null;this.src='${FALLBACK}'"></button>`).join("");
  const ths = [...thumbs.querySelectorAll(".th")];

  function update(prev) {
    ths.forEach((b, i) => { b.classList.toggle("is-on", i === cur); b.setAttribute("aria-pressed", i === cur); });
    big.onerror = () => { big.onerror = null; big.src = FALLBACK; };
    big.alt = NAME + ", photo " + (cur + 1);
    big.src = photos[cur].img;
    prevBtn.disabled = cur === 0;
    nextBtn.disabled = cur === photos.length - 1;
    const t = ths[cur];
    thumbs.scrollTo({ left: t.offsetLeft - (thumbs.clientWidth - t.offsetWidth) / 2, behavior: prev == null ? "auto" : "smooth" });
  }
  function go(n) {
    n = Math.max(0, Math.min(photos.length - 1, n));
    if (n === cur) return;
    const prev = cur; cur = n; update(prev);
  }
  prevBtn.addEventListener("click", () => go(cur - 1));
  nextBtn.addEventListener("click", () => go(cur + 1));
  ths.forEach((b, i) => b.addEventListener("click", () => go(i)));

  let startX = null;
  hero.addEventListener("pointerdown", e => { startX = e.clientX; });
  addEventListener("pointerup", e => {
    if (startX == null) return;
    const dx = e.clientX - startX; startX = null;
    if (Math.abs(dx) > 45) go(cur + (dx < 0 ? 1 : -1));
  });
  addEventListener("pointercancel", () => { startX = null; });
  addEventListener("keydown", e => {
    if (e.target.matches("input, textarea")) return;
    if (e.key === "ArrowLeft")  go(cur - 1);
    if (e.key === "ArrowRight") go(cur + 1);
  });

  /* ---------- 2. ADD TO BAG + WISHLIST (logic lives in shared.js) ---------- */
  $("buyBtn").addEventListener("click", () => Snugly.addToBag({ name: KEY, price: PRICE, img: photos[0].img, tint: TILE }));
  const wishB = $("wishB");
  wishB.insertAdjacentHTML("beforeend", Snugly.pawIcon);
  if (Snugly.isWished(KEY)) {
    wishB.classList.add("is-on");
    wishB.setAttribute("aria-pressed", "true");
    wishB.querySelector(".tip").textContent = "added to wishlist";
  }
  Snugly.bindProductGrid($("buyRow"));
  update(null);

  /* ---------- 3. ABOUT THIS FRIEND (the header's ABOUT link opens it too) ---------- */
  (() => {
    const card = $("about"), btn = $("aboutBtn"), body = $("aboutBody");
    const set = open => { card.classList.toggle("is-open", open); btn.setAttribute("aria-expanded", open); body.inert = !open; };
    btn.addEventListener("click", () => set(btn.getAttribute("aria-expanded") !== "true"));
    document.querySelectorAll('a[href="#about"]').forEach(a => a.addEventListener("click", () => set(true)));
    if (location.hash === "#about") set(true);
  })();

  /* ---------- 4. REVIEWS: up to 3 photos. They only live in this page until you hook up a backend. ---------- */
  (() => {
    const wrap = $("rvwFormWrap"), openBtn = $("rvwOpen"), form = $("rvwForm"), list = $("rvwList");
    const pick = $("rvwPick"), fileIn = $("rvwFile"), addBtn = $("rvwAdd"), up = $("rvwUp"), err = $("rvwErr");
    const lb = $("rvwLb"), lbImg = lb.querySelector("img");
    const MAX = 3, MAX_MB = 5;
    let rating = 0, ups = [];
    const reviews = [];
    const stars = n => "★".repeat(n) + "☆".repeat(5 - n);
    const esc = s => s.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

    function summary() {
      const n = reviews.length;
      const avg = n ? reviews.reduce((a, b) => a + b, 0) / n : 0;
      const count = n === 0 ? "No reviews yet" : n + (n === 1 ? " review" : " reviews");
      $("rvwAvg").textContent = avg.toFixed(1);
      $("rvwAvgStars").textContent = stars(Math.round(avg));
      $("rvwCount").textContent = count;
      $("rvTabAvg").textContent = $("rvLinkAvg").textContent = avg.toFixed(1);
      $("rvTabCount").textContent = $("rvLinkCount").textContent = count;
      $("rvLinkStars").textContent = stars(Math.round(avg));
      $("rvwEmpty").hidden = n > 0;
    }
    function setOpen(o) {
      wrap.classList.toggle("is-open", o); wrap.inert = !o; openBtn.setAttribute("aria-expanded", o);
      if (o) setTimeout(() => { wrap.scrollIntoView({ behavior: "smooth", block: "nearest" }); $("rvwName").focus({ preventScroll: true }); }, 400);
    }
    openBtn.addEventListener("click", () => setOpen(!wrap.classList.contains("is-open")));
    $("rvwCancel").addEventListener("click", () => setOpen(false));

    for (let i = 1; i <= 5; i++) {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = "★"; b.setAttribute("role", "radio");
      b.setAttribute("aria-label", i + (i === 1 ? " star" : " stars")); b.setAttribute("aria-checked", "false");
      b.addEventListener("click", () => { rating = i; paintPick(); });
      pick.appendChild(b);
    }
    function paintPick() { [...pick.children].forEach((b, k) => { b.classList.toggle("is-on", k < rating); b.setAttribute("aria-checked", k + 1 === rating); }); }

    function drawThumbs() {
      up.querySelectorAll(".rvw-thumb").forEach(t => t.remove());
      ups.forEach((p, i) => {
        const t = document.createElement("div");
        t.className = "rvw-thumb";
        t.innerHTML = `<img src="${p.url}" alt="Your photo ${i + 1}"><button type="button" aria-label="Remove photo ${i + 1}">&times;</button>`;
        t.querySelector("button").addEventListener("click", () => { URL.revokeObjectURL(p.url); ups.splice(i, 1); drawThumbs(); });
        up.insertBefore(t, addBtn);
      });
      addBtn.hidden = ups.length >= MAX;
    }
    addBtn.addEventListener("click", () => fileIn.click());
    fileIn.addEventListener("change", () => {
      err.textContent = "";
      for (const f of fileIn.files) {
        if (ups.length >= MAX) { err.textContent = "You can add up to 3 photos."; break; }
        if (!f.type.startsWith("image/")) { err.textContent = "Please choose image files only."; continue; }
        if (f.size > MAX_MB * 1024 * 1024) { err.textContent = `"${f.name}" is over ${MAX_MB} MB.`; continue; }
        ups.push({ url: URL.createObjectURL(f) });
      }
      fileIn.value = ""; drawThumbs();
    });

    const closeLb = () => { lb.classList.remove("is-open"); lb.setAttribute("aria-hidden", "true"); };
    list.addEventListener("click", e => {
      const b = e.target.closest(".rvw-photos button");
      if (!b) return;
      lbImg.src = b.querySelector("img").src;
      lb.classList.add("is-open"); lb.setAttribute("aria-hidden", "false");
    });
    lb.addEventListener("click", e => { if (e.target === lb || e.target.closest("#rvwLbX")) closeLb(); });
    addEventListener("keydown", e => { if (e.key === "Escape") closeLb(); });

    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = $("rvwName").value.trim(), head = $("rvwHead").value.trim(), text = $("rvwText").value.trim();
      if (!name) { err.textContent = "Please add your name."; return $("rvwName").focus(); }
      if (!rating) { err.textContent = "Please pick a star rating."; return; }
      if (text.length < 5) { err.textContent = "Please write a few words about your friend."; return $("rvwText").focus(); }
      err.textContent = "";
      const li = document.createElement("li");
      li.className = "rvw-card glass";
      li.innerHTML = `
        <div class="rvw-top"><span class="rvw-av" aria-hidden="true">${esc(name[0].toUpperCase())}</span><div class="rvw-who"><b>${esc(name)}</b><small>Just now</small></div></div>
        <div class="rvw-stars" role="img" aria-label="${rating} out of 5">${stars(rating)}</div>
        ${head ? `<h3>${esc(head)}</h3>` : ""}
        <p>${esc(text)}</p>
        ${ups.length ? `<div class="rvw-photos">${ups.map((p, i) => `<button type="button" aria-label="View photo ${i + 1}"><img src="${p.url}" alt="Photo from ${esc(name)}'s review"></button>`).join("")}</div>` : ""}`;
      list.prepend(li);
      reviews.push(rating);
      summary();
      form.reset(); rating = 0; paintPick(); ups = []; drawThumbs(); setOpen(false);
      li.scrollIntoView({ behavior: "smooth", block: "center" });
    });
    summary();
  })();

  /* ---------- 5. REVIEWS SIDE PANEL ---------- */
  (() => {
    const pd = $("pd"), panel = $("rvPanel"), tab = $("rvTab"), link = $("rvLink");
    const set = open => {
      pd.classList.toggle("is-open", open);
      document.body.classList.toggle("rv-open", open);
      panel.inert = !open;
      tab.setAttribute("aria-expanded", open);
      link.setAttribute("aria-expanded", open);
    };
    tab.addEventListener("click", () => set(true));
    link.addEventListener("click", () => set(!pd.classList.contains("is-open")));
    $("rvX").addEventListener("click", () => set(false));
    $("rvBack").addEventListener("click", () => set(false));
    addEventListener("keydown", e => { if (e.key === "Escape") set(false); });
    if (location.hash === "#reviews") set(true);
    const tabs = [...panel.querySelectorAll(".rv-t")];
    tabs.forEach(b => b.addEventListener("click", () => {
      tabs.forEach(x => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", on); $(x.dataset.pane).hidden = !on; });
    }));
  })();

  /* ---------- 6. MEET MY FRIENDS | TRENDING ---------- */
  (() => {
    const { productCardHTML, bindProductGrid } = Snugly;
    const grid = $("moreGrid"), pill = $("morePill");
    const tabs = [...document.querySelectorAll(".more-tab")];
    const lists = { friends: P.friends, trending: P.trending };
    const render = k => { grid.innerHTML = lists[k].map(productCardHTML).join(""); };
    const movePill = () => {
      const on = document.querySelector(".more-tab.is-on");
      pill.style.left = on.offsetLeft + "px";
      pill.style.width = on.offsetWidth + "px";
    };
    tabs.forEach(t => t.addEventListener("click", () => {
      tabs.forEach(x => { x.classList.toggle("is-on", x === t); x.setAttribute("aria-selected", x === t); });
      movePill(); render(t.dataset.tab);
    }));
    bindProductGrid(grid);
    render("friends"); movePill();
    addEventListener("resize", movePill);
    if (document.fonts) document.fonts.ready.then(movePill);
  })();
})();