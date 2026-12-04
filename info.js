/* =========================================================
   info.js: logic for info.html
   ========================================================= */
(() => {
  // 1. Figure out which page to show based on URL
  const params = new URLSearchParams(location.search);
  let page = params.get("c") || "aboutus";

  // Hide all sections, then show the active one
  document.querySelectorAll(".page-section").forEach(el => el.classList.remove("active"));
  const activePage = document.getElementById("page-" + page);
  if (activePage) {
    activePage.classList.add("active");
    document.title = "snugly | " + page.charAt(0).toUpperCase() + page.slice(1);
  }

  // 2. Personalizing: name preview + start button
  const nameIn = document.getElementById("nameIn");
  const nameOut = document.getElementById("nameOut");
  const nameCount = document.getElementById("nameCount");
  
  // Only run this if the elements exist (since not all pages have the personalizing section)
  if (nameIn && nameOut && nameCount) {
    nameIn.addEventListener("input", () => {
      nameOut.textContent = nameIn.value.trim() || "Your name";
      nameCount.textContent = nameIn.value.length + "/11";
      nameOut.classList.add("pop");
      setTimeout(() => nameOut.classList.remove("pop"), 160);
    });
  }

  const startBtn = document.getElementById("startBtn");
  if (startBtn) {
    startBtn.addEventListener("click", e => {
      if (history.length > 1) { e.preventDefault(); history.back(); }
    });
  }

  // 3. Copy to clipboard logic
  function copy(btn, text) {
    const old = btn.textContent;
    (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
      .then(() => { btn.textContent = "Copied!"; })
      .catch(() => { btn.textContent = "Press Ctrl+C"; })
      .finally(() => setTimeout(() => { btn.textContent = old; }, 1600));
  }

  document.querySelectorAll("[data-copy-btn]").forEach(btn => {
    btn.addEventListener("click", e => {
      copy(e.currentTarget, e.currentTarget.dataset.copy);
    });
  });
})();