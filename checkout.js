/* =========================================================
   checkout.js: ONLY for checkout.html
   Needs shared.js loaded first (uses window.Snugly for the bag)
   Steps:  1. Your Bag  ->  2. Checkout  ->  3. Done
   ========================================================= */
(() => {
  const $ = id => document.getElementById(id);
  const S = window.Snugly;

  /* ---------- SETTINGS: change the numbers here ---------- */
  const FREE_AT  = 1500;     // free shipping from this much
  const SHIP_FEE = 150;      // shipping when it is not free  (PLACEHOLDER: use your real rate)
  const GIFT_BAG = 200;      // the gift bag add-on
  const BULK_QTY = 3;        // buy this many items...
  const BULK_OFF = 0.2;      // ...and save 20%

  const store = {
    get(k, fb) { try { return JSON.parse(localStorage.getItem("snugly:" + k)) ?? fb; } catch { return fb; } },
    set(k, v)  { try { localStorage.setItem("snugly:" + k, JSON.stringify(v)); } catch {} },
    del(k)     { try { localStorage.removeItem("snugly:" + k); } catch {} },
  };
  /* ---------- per-account data: cleared on log out, brought back when the same account logs in ----------
     On log out everything that belongs to the account (wishlist, bag, orders, address, preferences) is
     saved under "snugly:user:<email>" and removed from the browser's active data. Logging in again with the
     same account puts it back.  (Front-end demo: a real site would keep this on the server.) */
  const USER_KEYS = ["wished", "cart", "giftBag", "giftWrap", "orders", "address", "prefs"];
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
    ["giftBag", "giftWrap", "address", "prefs"].forEach(k => { if (blob[k] !== undefined && cur(k) === undefined) store.set(k, blob[k]); });
  }

  const money = n => "₱" + Number(n).toLocaleString("en-US");
  const esc   = v => String(v ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

  let giftBag = !!store.get("giftBag", false);
  let step = "bag";
  let firstPaint = true;

  /* ---------- the numbers ---------- */
  function totals() {
    const cart  = S.getCart();
    const qty   = cart.reduce((n, i) => n + i.qty, 0);
    const items = cart.reduce((n, i) => n + i.price * i.qty, 0);
    const discount = qty >= BULK_QTY ? Math.round(items * BULK_OFF) : 0;
    const bag   = giftBag && cart.length ? GIFT_BAG : 0;
    const free  = items >= FREE_AT;
    const shipping = cart.length && !free ? SHIP_FEE : 0;
    return { cart, qty, items, discount, bag, free, shipping, total: items - discount + bag + shipping };
  }

  function rowsHTML(t) {
    const row = (k, v, cls = "") => `<div class="row ${cls}"><dt>${k}</dt><dd>${v}</dd></div>`;
    return row("Subtotal", t.cart.length ? money(t.items) : "—") +
      (t.bag ? row("Gift bag", money(t.bag)) : "") +
      (t.discount ? row(`Save ${BULK_OFF * 100}%`, "−" + money(t.discount), "save") : "") +
      row("Shipping", !t.cart.length ? "—" : t.free ? "Free" : money(t.shipping)) +
      row("Total", t.cart.length ? money(t.total) : "—", "tot");
  }

  /* ---------- STEP 1: YOUR BAG ---------- */
  function itemHTML(it, i) {
    const meta = [it.variant, it.text ? `“${esc(it.text)}”` : "", it.text ? `incl. ${money(it.fee || S.PERSONALIZE_FEE)} personalizing` : ""].filter(Boolean);
    return `
    <li class="bi glass${firstPaint ? " is-new" : ""}" data-key="${esc(it.key)}" style="animation-delay:${i * 60}ms">
      <div class="bi-img"><img src="${esc(it.img)}" alt="" draggable="false" onerror="this.style.visibility='hidden'"></div>
      <div class="bi-name">
        <b>${esc(it.name)}</b>
        ${meta.length ? `<small>${meta.map(m => m.startsWith("“") ? `<i>${m}</i>` : esc(m)).join(" · ")}</small>` : ""}
        <button class="bi-rm" type="button" data-act="rm">Remove</button>
      </div>
      <div class="bi-end">
        <span class="bi-price">${money(it.price * it.qty)}</span>
        <div class="qty" role="group" aria-label="Quantity for ${esc(it.name)}">
          <button type="button" data-act="minus" aria-label="One less" ${it.qty <= 1 ? "disabled" : ""}>−</button>
          <output aria-live="polite">${it.qty}</output>
          <button type="button" data-act="plus" aria-label="One more" ${it.qty >= 10 ? "disabled" : ""}>+</button>
        </div>
      </div>
    </li>`;
  }

  function renderBag(t) {
    const empty = !t.cart.length;
    $("bagList").innerHTML = empty
      ? `<li class="co-card glass co-empty"><h3>Your bag is empty</h3><p>Pick a little friend and they will wait for you here.</p><a class="abtn abtn-sm" href="shopall.html">Start shopping</a></li>`
      : t.cart.map(itemHTML).join("");

    // free-shipping bar: first stretch = money toward free shipping, second = items toward the 20% saving
    const x = clamp(t.items / FREE_AT);
    const p = 33 * x + (x >= 1 ? 33 * clamp((t.qty - 1) / (BULK_QTY - 1)) : 0);
    $("shipFill").style.setProperty("--p", p + "%");
    $("nodeShip").classList.toggle("is-on", t.free && !empty);
    $("nodeSave").classList.toggle("is-on", t.qty >= BULK_QTY);
    $("shipMsg").textContent = empty ? "Your bag is empty." :
      t.free ? (t.qty >= BULK_QTY ? "You got Free Shipping and 20% off!" : "You got Free Shipping!") :
      `Add ${money(FREE_AT - t.items)} more to get Free Shipping.`;

    // gift bag add-on
    $("gb").hidden = empty;
    $("gb").classList.toggle("is-on", giftBag);
    $("gbBtn").textContent = giftBag ? "ADDED ✓" : "+ ADD";
    $("gbBtn").setAttribute("aria-pressed", giftBag);

    $("sumRows").innerHTML = rowsHTML(t);
    $("goCheckout").disabled = empty;
    firstPaint = false;
  }

  $("bagList").addEventListener("click", e => {
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const li = b.closest(".bi"), key = li.dataset.key;
    if (b.dataset.act === "plus")  S.changeQty(key, 1);
    if (b.dataset.act === "minus") S.changeQty(key, -1);
    if (b.dataset.act === "rm")  { li.classList.add("is-out"); S.removeItem(key); }
  });

  $("gbBtn").addEventListener("click", () => { giftBag = !giftBag; store.set("giftBag", giftBag); renderAll(); });

  /* ---------- STEP 2: CHECKOUT (the right side + the buttons) ---------- */
  function renderPay(t) {
    $("sumItems").innerHTML = t.cart.map(it => `
      <li class="sum-it"><img src="${esc(it.img)}" alt="" onerror="this.style.visibility='hidden'">
        <div><b>${esc(it.name)}</b><small>${[it.variant, it.text ? "“" + esc(it.text) + "”" : "", it.qty > 1 ? "× " + it.qty : ""].filter(Boolean).map(s => s.startsWith("“") ? s : esc(s)).join(" · ")}</small></div>
        <span>${money(it.price * it.qty)}</span></li>`).join("") +
      (t.bag ? `<li class="sum-it"><span></span><div><b>Gift bag</b><small>Added to your order</small></div><span>${money(t.bag)}</span></li>` : "");
    $("sumRows2").innerHTML = rowsHTML(t);
    $("placeBtn").querySelector("span").textContent = t.cart.length ? `PLACE ORDER · ${money(t.total)}` : "PLACE ORDER";
  }

  function renderAll() {
    giftBag = !!store.get("giftBag", false);        // the bag drawer can change it too
    const t = totals();
    renderBag(t);
    renderPay(t);
    if (step === "pay" && !t.cart.length) show("bag");
  }
  addEventListener("snugly:cartchange", renderAll);

  /* ---------- moving between the steps ---------- */
  function show(which) {
    step = which;
    $("stepBag").hidden  = which !== "bag";
    $("stepPay").hidden  = which !== "pay";
    $("stepDone").hidden = which !== "done";
    document.title = "snugly | " + (which === "bag" ? "your bag" : which === "pay" ? "checkout" : "thank you");
    scrollTo({ top: 0 });
  }
  function route() {
    if (step === "done") return;
    show(location.hash === "#checkout" && S.getCart().length ? "pay" : "bag");
  }
  addEventListener("hashchange", route);
  $("goCheckout").addEventListener("click", () => { if (S.getCart().length) location.hash = "checkout"; });
  $("backBag").addEventListener("click", e => { e.preventDefault(); location.hash = "bag"; });

  /* ---------- the checkout form ---------- */
  const form = $("payForm");

  // who is checking out
  function renderWho() {
    const a = store.get("account", null), signed = !!(a && store.get("session", false));
    $("whoSigned").hidden = !signed;
    $("guestBox").hidden  = signed;
    if (signed) {
      $("whoAv").textContent = String(a.first || a.email || "?")[0].toUpperCase();
      $("whoMail").textContent = a.email;
    }
  }
  $("whoOut").addEventListener("click", () => { store.del("session"); saveAndClearUserData(); location.reload(); });

  // fill what we already know
  (function prefill() {
    const ad = store.get("address", {}), a = store.get("account", {}) || {};
    $("cName").value   = ad.name   || [a.first, a.last].filter(Boolean).join(" ");
    $("cPhone").value  = ad.phone  || a.phone || "";
    $("cStreet").value = ad.street || "";
    $("cCity").value   = ad.city   || "";
    $("cProv").value   = ad.prov   || "";
    $("cZip").value    = ad.zip    || "";
    $("cEmail").value  = a.email   || "";
    renderWho();
  })();

  // gift note: ticking the box reveals the message box
  const noteBox = $("giftNote"), noteReveal = $("noteReveal"), noteArea = $("noteText");
  noteBox.addEventListener("change", () => {
    noteReveal.classList.toggle("is-open", noteBox.checked);
    noteReveal.querySelectorAll("textarea").forEach(t => t.disabled = !noteBox.checked);
    if (noteBox.checked) setTimeout(() => noteArea.focus({ preventScroll: true }), 400);
    else clearErr(noteArea);
  });
  noteArea.disabled = true;
  noteArea.addEventListener("input", () => { $("noteCnt").textContent = noteArea.value.length + "/200"; clearErr(noteArea); });

  // payment method
  const cardBox = $("cardFields"), pmNote = $("pmNote");
  const PM_NOTES = {
    gcash: "We will send a GCash payment request to the number you gave us. Approve it to confirm your order.",
    maya:  "We will send a Maya payment request to the number you gave us. Approve it to confirm your order.",
    cod:   "Pay in cash when your parcel arrives. Please prepare the exact amount.",
  };
  form.addEventListener("change", e => {
    if (e.target.name !== "pm") return;
    const v = e.target.value;
    cardBox.hidden = v !== "card";
    pmNote.hidden  = v === "card";
    pmNote.textContent = PM_NOTES[v] || "";
    $("pmErr").textContent = "";
  });

  // card number: groups of 4; expiry: MM/YY
  $("cardNo").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 19).replace(/(.{4})/g, "$1 ").trim(); });
  $("cardExp").addEventListener("input", e => {
    let v = e.target.value.replace(/\D/g, "").slice(0, 4);
    e.target.value = v.length > 2 ? v.slice(0, 2) + "/" + v.slice(2) : v;
  });
  $("cardCvc").addEventListener("input", e => { e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4); });

  /* ---------- checking the form: nothing goes through until everything is finished ---------- */
  const luhn = n => { let s = 0, d = false; for (let i = n.length - 1; i >= 0; i--) { let x = +n[i]; if (d) { x *= 2; if (x > 9) x -= 9; } s += x; d = !d; } return s % 10 === 0; };
  function setErr(input, msg) {
    input.setAttribute("aria-invalid", "true");
    const e = input.closest(".fld")?.querySelector(".fld-err") || input.closest(".reveal-pad")?.querySelector(".fld-err");
    if (e) e.textContent = msg;
  }
  function clearErr(input) {
    input.removeAttribute("aria-invalid");
    const e = input.closest(".fld")?.querySelector(".fld-err") || input.closest(".reveal-pad")?.querySelector(".fld-err");
    if (e) e.textContent = "";
  }
  form.addEventListener("input", e => { if (e.target.matches("input, textarea")) { clearErr(e.target); $("placeErr").textContent = ""; } });

  function validate() {
    const bad = [];
    const need = (el, ok, msg) => { if (!ok) { setErr(el, msg); bad.push(el); } else clearErr(el); };
    const val = id => $(id).value.trim();

    if (!$("guestBox").hidden) need($("cEmail"), /^\S+@\S+\.\S+$/.test(val("cEmail")), "Please enter a valid email.");
    if (noteBox.checked) need(noteArea, val("noteText").length > 0, "Write your gift note, or untick the box.");
    need($("cName"),   val("cName").length >= 2, "Please enter the full name.");
    need($("cPhone"),  /^(?:\+?63|0)?9\d{9}$/.test(val("cPhone").replace(/[\s-]/g, "")), "Enter a mobile number, like 09XX XXX XXXX.");
    need($("cStreet"), val("cStreet").length >= 3, "Please enter the house no., street and barangay.");
    need($("cCity"),   val("cCity").length >= 2, "Please enter the city or municipality.");
    need($("cProv"),   val("cProv").length >= 2, "Please enter the province.");
    need($("cZip"),    /^\d{4}$/.test(val("cZip")), "Enter the 4-digit postal code.");

    const pm = form.elements.pm.value;
    if (!pm) { $("pmErr").textContent = "Please choose how you would like to pay."; bad.push(form.querySelector('input[name="pm"]')); }
    else $("pmErr").textContent = "";
    if (pm === "card") {
      const num = val("cardNo").replace(/\s/g, ""), [mm, yy] = val("cardExp").split("/");
      const exp = new Date(2000 + +yy, +mm, 1);                 // first day after the expiry month
      need($("cardName"), val("cardName").length >= 2, "Enter the name on the card.");
      need($("cardNo"),   num.length >= 13 && luhn(num), "That card number does not look right.");
      need($("cardExp"),  /^(0[1-9]|1[0-2])\/\d{2}$/.test(val("cardExp")) && exp > new Date(), "Enter a valid expiry, like 08/28.");
      need($("cardCvc"),  /^\d{3,4}$/.test(val("cardCvc")), "3 or 4 digits.");
    }
    return bad;
  }

  form.addEventListener("submit", e => {
    e.preventDefault();
    const t = totals();
    if (!t.cart.length) { show("bag"); return; }

    const bad = validate();
    if (bad.length) {                                            // not finished: stay here and show what is missing
      $("placeErr").textContent = "Please finish the highlighted fields to place your order.";
      bad[0].scrollIntoView({ behavior: "smooth", block: "center" });
      bad[0].focus({ preventScroll: true });
      return;
    }
    $("placeErr").textContent = "";

    const v = id => $(id).value.trim();
    const a = store.get("account", {}) || {};
    const email = $("guestBox").hidden ? a.email : v("cEmail");
    const address = { name: v("cName"), phone: v("cPhone"), street: v("cStreet"), city: v("cCity"), prov: v("cProv"), zip: v("cZip") };
    const order = {
      id: "SNG-" + Date.now().toString(36).toUpperCase().slice(-6),
      date: Date.now(), email, address,
      items: t.cart.map(({ name, price, qty, variant, text, img }) => ({ name, price, qty, variant, text, img })),
      giftBag: !!t.bag, giftNote: noteBox.checked ? v("noteText") : "",
      payment: form.elements.pm.value,                           // (card details are never saved)
      totals: { items: t.items, discount: t.discount, giftBag: t.bag, shipping: t.shipping, total: t.total },
    };
    store.set("orders", [order, ...store.get("orders", [])]);
    if ($("saveInfo").checked) store.set("address", address);
    if ($("optIn").checked)    store.set("prefs", { ...store.get("prefs", {}), news: true });

    // thank-you screen
    $("doneName").textContent = (address.name.split(" ")[0]) || "friend";
    $("doneNo").textContent = order.id;
    $("doneMail").textContent = email || "your email";
    $("doneTotal").textContent = money(t.total);

    step = "done";
    giftBag = false; store.set("giftBag", false);
    S.clearBag();                                                // empties the bag (and the header number)
    history.replaceState(null, "", location.pathname);
    show("done");
  });

  /* ---------- go ---------- */
  renderAll();
  route();
})();


/* =========================================================
   PDF popup: opens a PDF in a dialog, with a Download button
   (links that have a data-pdf attribute open here)
   ========================================================= */
const dlg = document.getElementById("pdfDlg");
const pdfObj = document.getElementById("pdfObj");
const pdfDownload = document.getElementById("pdfDownload");

document.addEventListener("click", e => {
  const a = e.target.closest("a[data-pdf]");
  if (!a) return;
  e.preventDefault();                                   // stay on the checkout page
  const file = a.dataset.pdf;
  document.getElementById("pdfTitle").textContent = a.dataset.title || "Document";
  document.getElementById("pdfFallback").href = file;
  pdfDownload.href = file;
  pdfDownload.setAttribute("download", file.split("/").pop());   // saves with the original file name
  pdfObj.data = file;
  dlg.showModal();
});

document.getElementById("pdfClose").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });   // click outside to close
dlg.addEventListener("close", () => pdfObj.removeAttribute("data"));          // unload the PDF when closed