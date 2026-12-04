/* =========================================================
   account.js: ONLY for account.html
   Needs shared.js loaded first (uses window.Snugly)

   NOTE: this is a FRONT-END DEMO. The account lives in this browser's
   localStorage (the password is stored as a hash, never as plain text),
   so nothing is sent to a server. Swap the save/login functions for
   your real backend when you have one.
   ========================================================= */
(() => {
  const { productCardHTML, bindProductGrid, isWished, toggleWish, addToBag } = Snugly;
  const $  = id => document.getElementById(id);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  /* ---------- storage ---------- */
  const store = {
    get(k, fb) { try { return JSON.parse(localStorage.getItem("snugly:" + k)) ?? fb; } catch { return fb; } },
    set(k, v)  { try { localStorage.setItem("snugly:" + k, JSON.stringify(v)); } catch {} },
    del(k)     { try { localStorage.removeItem("snugly:" + k); } catch {} },
  };

  async function hash(text) { /* ... keep this same ... */ }

  /* ---------- MASTER CATALOG (auto-pulled from your JS files) ---------- */
  // Kung na-load mo na ang animals.js at littlecharacters.js BAGO ang account.js, 
  // kukunin na lang natin sila direkta para laging consistent.
  const CATALOG = [
    ...(window.SnuglyAnimals || []).map(p => ({
      name: p.name,
      price: p.price,
      img: p.img,
      tag: p.tag || "",
      href: p.href
    })),
    ...(window.SnuglyLC || []).map(p => ({
      name: p.name,
      price: p.price,
      img: p.img,
      tag: p.tag || "",
      href: p.href
    }))
  ];

  const normalizeProductName = n => String(n ?? "").trim().toUpperCase().replace(/\s+/g, " ");
  const findProduct = n => {
    const key = normalizeProductName(n);
    const aliases = { "PERTA SNOW BOOT": "PERTA SNOWBOOT" };
    const wanted = aliases[key] || key;
    return CATALOG.find(p => normalizeProductName(p.name) === wanted);
  };

  // ... (the rest of your code) ...

  /* ---------- per-account data: cleared on log out, brought back when the same account logs in ----------
     On log out everything that belongs to the account (wishlist, bag, orders, address) is
     saved under "snugly:user:<email>" and removed from the browser's active data. Logging in again with the
     same account puts it back.  (Front-end demo: a real site would keep this on the server.) */
  const USER_KEYS = ["wished", "cart", "giftBag", "giftWrap", "orders", "address"];
  const userKey = email => "user:" + String(email).toLowerCase();

  function saveAndClearUserData() {
    const a = store.get("account", null);
    if (a) {
      const blob = {};
      USER_KEYS.forEach(k => {
        const v = store.get(k, undefined);
        if (v === undefined) return;
        blob[k] = k === "orders" ? v.filter(o => String(o.email || "").toLowerCase() === String(a.email).toLowerCase()) : v;
      });
      store.set(userKey(a.email), blob);
    }
    USER_KEYS.forEach(k => store.del(k));
  }

  function restoreUserData() {
    const a = store.get("account", null);
    const blob = a && store.get(userKey(a.email), null);
    if (!blob) return;
    const cur = k => store.get(k, undefined);
    if (blob.wished) store.set("wished", [...new Set([...(cur("wished") || []), ...blob.wished])]);            // hearts: both lists together
    if (blob.orders) {                                                                                         // orders: both lists, no doubles
      const have = cur("orders") || [], ids = new Set(have.map(o => o.id));
      store.set("orders", [...have, ...blob.orders.filter(o => !ids.has(o.id))].sort((x, y) => y.date - x.date));
    }
    if (blob.cart && !(cur("cart") || []).length) store.set("cart", blob.cart);                               // bag: keep what you just added as a guest, else bring the old one back
    ["giftBag", "giftWrap", "address"].forEach(k => { if (blob[k] !== undefined && cur(k) === undefined) store.set(k, blob[k]); });
  }

  /* ---------- the three screens ---------- */
  const viewAuth = $("viewAuth"), viewAcct = $("viewAcct");
  const regForm = $("regForm"), loginForm = $("loginForm");

  function showAuth(which) {                                        // "register" | "login"
    viewAcct.hidden = true; viewAuth.hidden = false;
    regForm.hidden = which !== "register";
    loginForm.hidden = which !== "login";
    $$(".fld-err", viewAuth).forEach(e => e.textContent = "");
    $$("input", viewAuth).forEach(i => i.removeAttribute("aria-invalid"));
    document.title = "snugly | " + (which === "register" ? "create account" : "log in");
  }

  function showAccount() {
    const a = store.get("account", null);
    viewAuth.hidden = true; viewAcct.hidden = false;
    document.title = "snugly | my account";
    $("hiName").textContent = a?.first || "friend";
    fillDetails(); fillAddress();
    renderWish();
    renderOrders();
    buildSuggestions();
    openFromHash();
    scrollTo({ top: 0 });
  }

  // first visit: register. Account exists but you logged out: log in. Signed in: straight to the account.
  function start() {
    const a = store.get("account", null);
    if (!a) showAuth("register");
    else if (store.get("session", false)) showAccount();
    else showAuth("login");
  }

  $$("[data-go]").forEach(b => b.addEventListener("click", () => showAuth(b.dataset.go)));

  /* ---------- form helpers ---------- */
  function setErr(input, msg) {
    const err = input.closest(".fld")?.querySelector(".fld-err");
    if (err) err.textContent = msg || "";
    msg ? input.setAttribute("aria-invalid", "true") : input.removeAttribute("aria-invalid");
    return !msg;
  }
  const emailOk = v => /^\S+@\S+\.\S+$/.test(v);
  const fieldsOf = form => Object.fromEntries([...new FormData(form)].map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]));
  // clear an error as soon as the person starts fixing it
  document.addEventListener("input", e => { if (e.target.matches(".fld input")) setErr(e.target, ""); });

  // show / hide password
  $$(".pw-eye").forEach(b => b.addEventListener("click", () => {
    const input = b.parentElement.querySelector("input");
    const show = input.type === "password";
    input.type = show ? "text" : "password";
    b.setAttribute("aria-pressed", show);
    b.setAttribute("aria-label", show ? "Hide password" : "Show password");
  }));

  /* ---------- REGISTER ---------- */
  regForm.addEventListener("submit", async e => {
    e.preventDefault();
    const f = regForm.elements;
    const v = fieldsOf(regForm);
    const ok = [
      setErr(f.first, v.first ? "" : "Please enter your first name."),
      setErr(f.last,  v.last  ? "" : "Please enter your last name."),
      setErr(f.email, emailOk(v.email) ? "" : "Please enter a valid email."),
      setErr(f.pass,  (f.pass.value.length >= 8) ? "" : "Use at least 8 characters."),
      setErr(f.pass2, f.pass2.value === f.pass.value ? "" : "Passwords do not match."),
    ].every(Boolean);
    if (!ok) { regForm.querySelector("[aria-invalid]")?.focus(); return; }

    store.set("account", { first: v.first, last: v.last, email: v.email.toLowerCase(), phone: "", pass: await hash(f.pass.value), since: Date.now() });
    store.set("session", true);
    regForm.reset();
    showAccount();
  });

  /* ---------- LOG IN ---------- */
  loginForm.addEventListener("submit", async e => {
    e.preventDefault();
    const f = loginForm.elements;
    const a = store.get("account", null);
    const ok1 = setErr(f.email, emailOk(f.email.value.trim()) ? "" : "Please enter a valid email.");
    const ok2 = setErr(f.pass, f.pass.value ? "" : "Please enter your password.");
    if (!ok1 || !ok2) return;
    if (!a || a.email !== f.email.value.trim().toLowerCase()) return void setErr(f.email, "We could not find an account with that email.");
    if (a.pass !== await hash(f.pass.value)) return void setErr(f.pass, "That password is not right.");
    store.set("session", true);
    restoreUserData();                                               // this account's wishlist, bag and orders come back
    location.reload();                                               // refresh the header counts too
  });

  $("logoutBtn").addEventListener("click", () => { store.del("session"); saveAndClearUserData(); location.reload(); });

  /* ---------- offers banner (3 slides, dots, auto-play) ---------- */
  (() => {
    const slides = $$(".bn-slide"), dots = $$(".dot");
    let cur = 0, timer;
    const go = n => {
      cur = (n + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("is-active", i === cur));
      dots.forEach((d, i) => { d.classList.toggle("is-active", i === cur); d.setAttribute("aria-current", i === cur); });
    };
    const play = () => { clearInterval(timer); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) timer = setInterval(() => go(cur + 1), 5000); };
    dots.forEach((d, i) => d.addEventListener("click", () => { go(i); play(); }));
    play();
  })();

  /* ---------- TABS ---------- */
  const tabs = $$(".at"), panels = $$(".ap");
  function openTab(name) {
    tabs.forEach(t => { const on = t.dataset.tab === name; t.classList.toggle("is-on", on); t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1; });
    panels.forEach(p => p.hidden = p.id !== "pn-" + name);
    if (name === "wish") renderWish();
    if (name === "orders") renderOrders();
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => openTab(t.dataset.tab));
    t.addEventListener("keydown", e => {                              // arrow keys move between tabs
      const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!d) return;
      const n = tabs[(i + d + tabs.length) % tabs.length];
      n.focus(); openTab(n.dataset.tab);
    });
  });
  tabs.forEach(t => { if (!t.classList.contains("is-on")) t.tabIndex = -1; });

  /* ---------- ORDERS TAB: orders placed at checkout.html (saved as "snugly:orders") ---------- */
  const ordersPanel = $("pn-orders");
  const emptyOrders = ordersPanel.innerHTML;                          // the "No orders yet" message from the HTML
  const peso = n => "\u20B1" + Number(n || 0).toLocaleString("en-US");
  const PAY = { gcash: "GCash", maya: "Maya", card: "Credit / debit card", cod: "Cash on delivery" };

  function orderHTML(o, i) {
    const d = new Date(o.date).toLocaleDateString("en-PH", { year: "numeric", month: "short", day: "numeric" });
    const t = o.totals || {};
    const ad = o.address || {};
    const where = [ad.street, ad.city, ad.prov, ad.zip].filter(Boolean).join(", ");
    const items = (o.items || []).map(it => `
      <li class="oi">
        <div class="oi-img"><img src="${esc(it.img)}" alt="" draggable="false" onerror="this.style.visibility='hidden'"></div>
        <div class="oi-name"><b>${esc(it.name)}</b>
          ${[it.variant, it.text ? `\u201C${it.text}\u201D` : ""].filter(Boolean).length
            ? `<small>${[it.variant, it.text ? `\u201C${it.text}\u201D` : ""].filter(Boolean).map(esc).join(" \u00B7 ")}</small>` : ""}
          <small>Qty ${it.qty}</small></div>
        <span class="oi-price">${peso(it.price * it.qty)}</span>
      </li>`).join("");
    return `
    <article class="ord" style="--i:${i}">
      <header class="ord-head">
        <div><b class="ord-no">${esc(o.id)}</b><small>${d}</small></div>
        <span class="ord-status">Processing</span>
        <span class="ord-total">${peso(t.total)}</span>
      </header>
      <ul class="oi-list">${items}</ul>
      <div class="ord-foot">
        <div class="ord-meta">
          ${where ? `<p><b>Deliver to</b>${esc(ad.name ? ad.name + " \u00B7 " : "")}${esc(where)}</p>` : ""}
          <p><b>Payment</b>${esc(PAY[o.payment] || o.payment || "")}</p>
          ${o.giftBag ? `<p><b>Extras</b>Gift bag</p>` : ""}
          ${o.giftNote ? `<p><b>Gift note</b>\u201C${esc(o.giftNote)}\u201D</p>` : ""}
        </div>
        <dl class="ord-sum">
          <div><dt>Subtotal</dt><dd>${peso(t.items)}</dd></div>
          ${t.giftBag ? `<div><dt>Gift bag</dt><dd>${peso(t.giftBag)}</dd></div>` : ""}
          ${t.discount ? `<div class="save"><dt>Discount</dt><dd>\u2212${peso(t.discount)}</dd></div>` : ""}
          <div><dt>Shipping</dt><dd>${t.shipping ? peso(t.shipping) : "Free"}</dd></div>
          <div class="tot"><dt>Total</dt><dd>${peso(t.total)}</dd></div>
        </dl>
      </div>
    </article>`;
  }

  function renderOrders() {
    const me = (store.get("account", {}) || {}).email;
    // only this account's orders (checkout saves the account email when you are signed in)
    const list = store.get("orders", []).filter(o => !o.email || !me || String(o.email).toLowerCase() === me);
    ordersPanel.innerHTML = list.length
      ? `<h3 class="ord-title">Your orders <span>${list.length}</span></h3><div class="ord-list">${list.map(orderHTML).join("")}</div>`
      : emptyOrders;
  }

  /* ---------- WISHLIST TAB ---------- */
  const pawSvg = '<svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="5.5" cy="11" rx="2.2" ry="3"/><ellipse cx="10" cy="6.5" rx="2.2" ry="3"/><ellipse cx="16" cy="6.5" rx="2.2" ry="3"/><ellipse cx="20.5" cy="11" rx="2.2" ry="3"/><path d="M12 12c-3.2 0-6 2.9-6 5.4 0 1.8 1.5 2.6 3 2.6 1.1 0 2-.5 3-.5s1.9.5 3 .5c1.5 0 3-.8 3-2.6 0-2.5-2.8-5.4-6-5.4z"/></svg>';
  const wishEl = $("wishList");

  function renderWish() {
    const names = store.get("wished", []);
    if (!names.length) {
      wishEl.className = "";
      wishEl.innerHTML = `<div class="empty"><span class="empty-ico">${pawSvg.replace("<svg", '<svg style="fill:none;stroke:currentColor;stroke-width:1.6"')}</span>
        <h3>Your wishlist is empty</h3><p>Tap the paw on any friend and they will wait for you here.</p><a class="abtn abtn-sm" href="shopall.html">Find a friend</a></div>`;
      return;
    }
    wishEl.className = "wl";
    wishEl.innerHTML = names.map(n => {
      const p = findProduct(n);
      return `<div class="wl-item" data-name="${esc(n)}">
        <div class="wl-img">${p ? `<img src="${p.img}" alt="${esc(n)}" draggable="false">` : pawSvg}</div>
        <b>${esc(String(n).trim())}</b>
        ${p ? `<small>${p.price}</small>` : ""}
        <div class="wl-act">${p ? `<button class="wl-add" type="button">Add to bag</button>` : ""}<button class="wl-rm" type="button">Remove</button></div>
      </div>`;
    }).join("");
  }

  wishEl.addEventListener("click", e => {
    const item = e.target.closest(".wl-item");
    if (!item) return;
    const name = item.dataset.name;
    if (e.target.closest(".wl-rm")) {
      toggleWish(name);                                               // shared.js: updates the header badge too
      renderWish();
      syncSuggestionHearts();
    } else if (e.target.closest(".wl-add")) {
      const p = findProduct(name);
      if (p) addToBag({ name: p.name, price: p.price, img: p.img });
    }
  });

  /* ---------- ADDRESS / DETAILS ---------- */
  function flashSaved(form) {
    const s = form.querySelector(".saved");
    s.textContent = "Saved!"; s.classList.add("is-on");
    clearTimeout(s._t); s._t = setTimeout(() => s.classList.remove("is-on"), 2200);
  }

  function fillAddress() {
    const ad = store.get("address", {});
    const f = $("addrForm").elements;
    ["name", "phone", "street", "city", "prov", "zip"].forEach(k => f[k].value = ad[k] || "");
    if (!ad.name) { const a = store.get("account", {}); f.name.value = [a.first, a.last].filter(Boolean).join(" "); }
  }
  $("addrForm").addEventListener("submit", e => {
    e.preventDefault();
    store.set("address", fieldsOf(e.target));
    flashSaved(e.target);
  });

  function fillDetails() {
    const a = store.get("account", {}), f = $("detForm").elements;
    f.first.value = a.first || ""; f.last.value = a.last || ""; f.email.value = a.email || ""; f.phone.value = a.phone || "";
  }
  $("detForm").addEventListener("submit", e => {
    e.preventDefault();
    const f = e.target.elements, v = fieldsOf(e.target);
    const ok = [
      setErr(f.first, v.first ? "" : "Please enter your first name."),
      setErr(f.last,  v.last  ? "" : "Please enter your last name."),
      setErr(f.email, emailOk(v.email) ? "" : "Please enter a valid email."),
    ].every(Boolean);
    if (!ok) return;
    store.set("account", { ...store.get("account", {}), first: v.first, last: v.last, email: v.email.toLowerCase(), phone: v.phone });
    $("hiName").textContent = v.first;
    flashSaved(e.target);
  });

  /* ---------- SUGGESTIONS: the same hover cards as the home page ---------- */
  const track = $("sgTrack"), prev = $("sgPrev"), next = $("sgNext");

  function buildSuggestions() {
    const wished = new Set(store.get("wished", []).map(n => String(n).trim()));
    const pool = CATALOG.filter(p => !wished.has(p.name));
    for (let i = pool.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [pool[i], pool[j]] = [pool[j], pool[i]]; }   // shuffle
    track.innerHTML = pool.slice(0, 10).map((p, i) => productCardHTML({ ...p, stars: i % 3 ? 5 : 4 }, i)).join("");
    track.scrollLeft = 0;
    updateArrows();
  }

  function syncSuggestionHearts() {                                   // keep the paws on the cards in step with the wishlist tab
    $$(".wish", track).forEach(w => {
      const on = isWished(w.dataset.name);
      w.classList.toggle("is-on", on);
      w.setAttribute("aria-pressed", on);
      w.querySelector("span").textContent = on ? "added to wishlist" : "add to wishlist";
    });
  }

  function updateArrows() {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  }
  const page = () => Math.max(track.clientWidth * .85, 200);
  prev.addEventListener("click", () => track.scrollBy({ left: -page() }));
  next.addEventListener("click", () => track.scrollBy({ left:  page() }));
  track.addEventListener("scroll", updateArrows, { passive: true });
  addEventListener("resize", updateArrows);

  bindProductGrid(track);                                             // wishlist paw + ADD TO BAG (shared.js)
  track.addEventListener("click", e => { if (e.target.closest(".wish")) setTimeout(renderWish, 0); });   // wishlist tab stays up to date

  addEventListener("pageshow", () => { if (!viewAcct.hidden) { renderWish(); renderOrders(); syncSuggestionHearts(); } });

  /* ---------- header wishlist icon: account.html#wishlist opens the Wishlists tab ---------- */
  function openFromHash() {
    if (location.hash === "#wishlist") openTab("wish");
  }
  addEventListener("hashchange", () => { if (!viewAcct.hidden) openFromHash(); });
  $("wishBtn").addEventListener("click", e => {                       // already on this page: just open the tab
    if (viewAcct.hidden) return;                                      // not signed in: the link goes through the login first
    e.preventDefault();
    history.replaceState(null, "", "#wishlist");
    openTab("wish");
    $("pn-wish").scrollIntoView({ behavior: "smooth", block: "center" });
  });

  start();
})();