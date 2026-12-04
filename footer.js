/* =========================================================
   footer.js: the snugly footer, same on every page
   ========================================================= */
(() => {
  const css = `
  .sf { position: relative; width: min(1200px, calc(100% - 24px)); margin: 60px auto 12px; color: var(--text); }

  /* NEWSLETTER: starts hidden behind the footer panel, slides UP when the footer scrolls into view */
  .sf-news { position: relative; z-index: 1; overflow: hidden; isolation: isolate; min-height: 150px; margin-bottom: -36px; padding: 24px clamp(22px,4vw,48px) 60px;
    border-radius: 28px 28px 0 0; display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 16px 28px; color: #fff;
    background: linear-gradient(135deg, rgba(60,50,30,.55), rgba(60,50,30,.3));
    transform: translateY(90px); opacity: 0; transition: transform 1s var(--ease-spring), opacity .6s var(--ease-smooth); }
  .sf.is-in .sf-news { transform: none; opacity: 1; }
  .sf-news > img { position: absolute; inset: 0; z-index: -3; width: 100%; height: 100%; object-fit: cover; }
  .sf-news::before { content: ""; position: absolute; inset: 0; z-index: -1; backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); background: linear-gradient(rgba(0,0,0,.08), rgba(0,0,0,.32)); }
  .sf-news h2 { font-size: clamp(18px,2.4vw,24px); font-weight: 600; text-shadow: 0 2px 14px rgba(0,0,0,.4); }
  .sf-news p { margin-top: 4px; font-size: 13px; opacity: .9; text-shadow: 0 1px 8px rgba(0,0,0,.4); }
  .sf-form { display: flex; align-items: center; gap: 10px; flex: 1 1 320px; max-width: 420px; }
  .sf-form input { flex: 1; min-width: 0; height: 44px; padding: 0 18px; border: 0; outline: 0; border-radius: 999px; font-size: 13px; color: #fff;
    background: rgba(255,255,255,.22); box-shadow: inset 0 0 0 1px rgba(255,255,255,.5), inset 0 1px 0 rgba(255,255,255,.7); backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px); }
  .sf-form input::placeholder { color: rgba(255,255,255,.8); }
  .sf-form input:focus { background: rgba(255,255,255,.34); }
  .sf-go { flex: none; width: 44px; height: 44px; border-radius: 50%; display: grid; place-items: center; background: rgba(255,255,255,.92); color: var(--text);
    box-shadow: 0 10px 24px -10px rgba(0,0,0,.5); transition: transform .5s var(--ease-spring); }
  .sf-go:hover { transform: scale(1.1) translateX(3px); }
  .sf-go svg { width: 18px; height: 18px; }
  .sf-msg { flex-basis: 100%; min-height: 16px; font-size: 12px; text-shadow: 0 1px 8px rgba(0,0,0,.5); }

  /* MAIN GLASS PANEL */
  .sf-main { position: relative; z-index: 2; padding: clamp(20px,2.5vw,32px); border-radius: 28px; display: grid; gap: 24px; overflow: hidden; }
  .sf-main::after { content: ""; position: absolute; z-index: -1; width: 60%; aspect-ratio: 1; left: 20%; top: -30%; border-radius: 50%; filter: blur(60px); opacity: .55;
    background: radial-gradient(circle, var(--glow, var(--blob-2, #E8B02E)), transparent 65%); pointer-events: none; }

  /* COLUMNS */
  .sf-cols { display: grid; grid-template-columns: 1.4fr 1fr 1fr 1fr; gap: 24px 30px; }
  .sf-brand img { display: block; height: 36px; width: auto; }
  .sf-brand p { margin: 8px 0 12px; max-width: 30ch; font-size: 13px; line-height: 1.5; opacity: .75; }
  .sf-contact { display: grid; gap: 4px; margin-bottom: 14px; font-size: 12px; opacity: .8; }
  .sf-col h3 { display: inline-block; margin-bottom: 12px; padding: 4px 14px; border-radius: 999px; font-size: 11px; font-weight: 600; letter-spacing: .06em; text-transform: uppercase;
    background: rgba(255,255,255,.5); box-shadow: inset 0 0 0 1px rgba(255,255,255,.8), inset 0 1px 0 #fff; }
  .sf-col ul { list-style: none; padding: 0; display: grid; gap: 6px; }
  .sf-col a { position: relative; font-size: 13px; opacity: .8; transition: opacity .3s, padding-left .4s var(--ease-smooth); }
  .sf-col a::before { content: ""; position: absolute; left: 0; top: 50%; width: 0; height: 2px; border-radius: 2px; background: currentColor; transition: width .4s var(--ease-smooth); }
  .sf-col a:hover { opacity: 1; padding-left: 16px; }
  .sf-col a:hover::before { width: 10px; }

  /* SOCIAL ICONS: glide up on hover */
  .sf-soc { display: flex; gap: 8px; }
  .sf-soc a { --c: #F06FA0; position: relative; width: 38px; height: 38px; border-radius: 12px; display: grid; place-items: center;
    background: linear-gradient(135deg, rgba(255,255,255,.7), rgba(255,255,255,.3)); box-shadow: inset 0 0 0 1px rgba(255,255,255,.85), inset 0 1px 0 #fff, 0 8px 16px -12px var(--shadow);
    transition: transform .7s var(--ease-smooth), box-shadow .7s var(--ease-smooth), background .5s, color .5s; }
  .sf-soc a:nth-child(2) { --c: #4C8DF0; } .sf-soc a:nth-child(3) { --c: #8A6CF0; } .sf-soc a:nth-child(4) { --c: #F0645A; }
  .sf-soc svg { width: 18px; height: 18px; fill: none; stroke: currentColor; stroke-width: 1.7; stroke-linecap: round; stroke-linejoin: round; transition: transform .7s var(--ease-smooth); }
  .sf-soc a:hover, .sf-soc a:focus-visible { transform: translateY(-6px); color: #fff; background: linear-gradient(135deg, color-mix(in srgb, var(--c) 90%, #fff), var(--c));
    box-shadow: inset 0 1px 0 rgba(255,255,255,.7), 0 22px 26px -14px var(--c), 0 0 26px -4px var(--c); }
  .sf-soc a:hover svg { transform: scale(1.1) rotate(-6deg); }

  /* BOTTOM BAR */
  .sf-bottom { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 14px 22px; padding-top: 18px; border-top: 1.5px dashed rgba(42,30,10,.25); font-size: 12px; }
  .sf-legal { display: flex; flex-wrap: wrap; gap: 4px 14px; opacity: .75; }
  .sf-legal a:hover { opacity: 1; text-decoration: underline; }
  .sf-top svg { width: 14px; height: 14px; transition: transform .5s var(--ease-spring); }
  .sf-top:hover svg { transform: translateY(-2px); }

  /* RESPONSIVE */
  @media (max-width: 900px) { 
    .sf-cols { grid-template-columns: 1fr 1fr; } 
    .sf-brand { grid-column: 1 / -1; } 
  }
  @media (max-width: 520px) { 
    /* Mobile: Keep Shopping and Help side-by-side to save vertical space */
    .sf-cols { 
      grid-template-columns: 1fr 1fr; 
      gap: 20px 14px; /* Tighter gap */
    } 
    .sf-brand { grid-column: 1 / -1; margin-bottom: 4px; } 
    .sf-news { padding-bottom: 56px; margin-bottom: -28px; } 
  }`;

  const I = {
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12h16M14 6l6 6-6 6"/></svg>',
    up:    '<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
  };
  const year = new Date().getFullYear();

  const html = `
  <div class="sf-news">
    <img src="banners/join.png" alt="" onerror="this.style.display='none'">
    <div><h2>Subscribe to our newsletter!</h2><p>Get 15% off your first order, plus early access to new friends.</p></div>
    <form class="sf-form" id="sfForm" novalidate>
      <input id="sfEmail" type="email" placeholder="Enter your email" autocomplete="email" aria-label="Email address">
      <button class="sf-go" type="submit" aria-label="Subscribe">${I.arrow}</button>
    </form>
    <p class="sf-msg" id="sfMsg" role="status"></p>
  </div>

  <div class="sf-main glass">
    <div class="sf-cols">
      <div class="sf-brand">
        <a href="home.html" aria-label="Home"><img src="snugly.png" alt="snugly"></a>
        <div class="sf-contact"><a href="mailto:hello@snugly.ph">hello@snugly.ph</a></div>
        <div class="sf-soc" aria-label="Social media">
          <a href="https://www.instagram.com/annehathaway/?hl=en" aria-label="Instagram"><svg viewBox="0 0 24 24"><rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17" cy="7" r=".6" fill="currentColor"/></svg></a>
          <a href="https://www.facebook.com/" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v5h4v-5h3l1-4h-4V8.500z"/></svg></a>
          <a href="https://www.tiktok.com/" aria-label="TikTok"><svg viewBox="0 0 24 24"><path d="M14 4v10.500a3.500 3.500 0 11-3.500-3.500M14 4c.4 2.400 2.200 4 4.500 4.200"/></svg></a>
          <a href="https://www.youtube.com/" aria-label="YouTube"><svg viewBox="0 0 24 24"><rect x="3" y="6" width="18" height="12" rx="4"/><path d="M10.500 9.500v5l4-2.500z"/></svg></a>
        </div>
      </div>

      <nav class="sf-col" aria-label="Shopping"><h3>Shopping</h3><ul>
        <li><a href="shopall.html">Shop all</a></li>
        <li><a href="animals.html">Animals</a></li>
        <li><a href="littlecharacters.html">Little characters</a></li>
        <li><a href="discover.html">Discover</a></li>
      </ul></nav>

      <nav class="sf-col" aria-label="Help"><h3>Help</h3><ul>
        <li><a href="info.html?c=sayhello">Say Hello</a></li>
        <li><a href="info.html?c=delivery">Delivery &amp; Returns</a></li>
        <li><a href="info.html?c=safetycare">Safety &amp; care</a></li>
        <li><a href="info.html?c=measure">How We Measure</a></li>
      </ul></nav>

      <nav class="sf-col" aria-label="About"><h3>About</h3><ul>
        <li><a href="info.html?c=aboutus">About us</a></li>
        <li><a href="info.html?c=personalizing">How personalizing works</a></li>

        <li><a href="home.html#rvTitle">Happy reviews</a></li>
      </ul></nav>
    </div>

    <div class="sf-bottom">
      <!-- Removed the sf-pay block (GCash, Maya, etc) -->
      <div class="sf-legal">
        <span>© ${year} snugly</span>
        <a href="legal.html?c=privacy">Privacy policy</a>
        <a href="legal.html?c=terms">Terms of service</a>
      </div>
      <button class="chip sf-top" style="--c:#4C8DF0; height:32px; padding:0 14px; border-radius:999px; font-size:12px; display:inline-flex; align-items:center; gap:6px; background:rgba(255,255,255,.5); box-shadow:inset 0 0 0 1px rgba(255,255,255,.8);" type="button" id="sfTop">
        <span style="width:18px; height:18px; display:grid; place-items:center; background:#fff; border-radius:50%; color:#4C8DF0;">${I.up}</span> Back to top
      </button>
    </div>
  </div>`;


  const f = document.createElement("footer");
  f.className = "sf";
  f.innerHTML = html;
  const toasts = document.getElementById("bagToasts");
  toasts ? document.body.insertBefore(f, toasts) : document.body.appendChild(f);

  // newsletter slides up when the footer scrolls into view
  if ("IntersectionObserver" in window) {
    new IntersectionObserver((en, io) => { if (en[0].isIntersecting) { f.classList.add("is-in"); io.disconnect(); } }, { threshold: .25 }).observe(f);
  } else f.classList.add("is-in");

  f.querySelector("#sfTop").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

  f.querySelector("#sfForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = f.querySelector("#sfEmail").value.trim(), m = f.querySelector("#sfMsg");
    m.textContent = /^\S+@\S+\.\S+$/.test(v) ? "You're in! Check your inbox for your 15% off code." : "Please enter a valid email.";
    if (/^\S+@\S+\.\S+$/.test(v)) e.target.reset();
  });
})();