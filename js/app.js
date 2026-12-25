/* Velvet Leaf Bookstore — Complete Interactive Engine */
(function () {
  const BOOKS = window.BOOKSTORE_BOOKS || [];
  const GENRES = window.BOOKSTORE_GENRES || [];
  const AUTHOR_BIOS = window.BOOKSTORE_AUTHOR_BIOS || {};
  const BUNDLES = window.BOOKSTORE_BUNDLES || [];
  const FAQS = window.BOOKSTORE_FAQS || [];
  const IS_SPA = Boolean(window.BOOKSTORE_SPA_MODE);
  const ASSETS = window.BOOKSTORE_ASSETS || {
    hero: "assets/images/hero-bookstore.jpg",
    nook: "assets/images/reading-nook.jpg",
    table: "assets/images/curated-table.jpg",
    library: "assets/images/grand-library.jpg",
  };

  const FORMAT_MULTIPLIER = { Hardcover: 1.0, Paperback: 0.78, "E-Book": 0.58, Audiobook: 0.88 };
  const PROMO_CODES = {
    BOOK20: { type: "percent", value: 20, min: 40, label: "20% off orders $40+" },
    READ10: { type: "percent", value: 10, min: 0, label: "10% off entire order" },
    FREESHIP: { type: "ship", value: 0, min: 0, label: "Free standard shipping" },
  };

  function safeGet(key, fallback) {
    try {
      const v = localStorage.getItem(key);
      return v ? JSON.parse(v) : fallback;
    } catch (e) {
      return fallback;
    }
  }
  function safeSet(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (e) {}
  }

  const state = {
    cart: safeGet("vl_cart", []),
    wishlist: safeGet("vl_wishlist", []),
    reviews: safeGet("vl_reviews", {}),
    promo: safeGet("vl_promo", null),
    shipping: safeGet("vl_shipping", "standard"),
    theme: safeGet("vl_theme", "light"),
    q: "",
    genre: "all",
    format: "all",
    maxPrice: 60,
    minRating: 0,
    sort: "featured",
    viewMode: "grid",
    page: 1,
    perPage: 16,
    authorQuery: "",
    detailFormat: "Hardcover",
  };

  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    const btn = document.getElementById("themeToggleBtn");
    if (btn) btn.setAttribute("title", state.theme === "dark" ? "Switch to White Theme" : "Switch to Dark Theme");
  }

  function esc(str) {
    return String(str).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  }
  function money(n) { return "$" + Number(n).toFixed(2); }
  function stars(r) { const full = Math.round(r); return "★".repeat(full) + "☆".repeat(Math.max(0, 5 - full)); }
  function genreName(id) { const g = GENRES.find((x) => x.id === id); return g ? g.name : id; }

  function showToast(msg) {
    let stack = document.getElementById("toastStack");
    if (!stack) {
      stack = document.createElement("div");
      stack.id = "toastStack";
      stack.className = "toast-stack";
      document.body.appendChild(stack);
    }
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = msg;
    stack.appendChild(el);
    setTimeout(() => { el.style.opacity = "0"; setTimeout(() => el.remove(), 220); }, 2600);
  }

  // Distinct Visual Cover Art per Book Type (Manga, Comics, Tech, Blueprint, Culinary, Playful, Horror, etc.)
  function renderCoverSVG(book, cls) {
    const [bg, acc, ink] = book.palette;
    const words = book.title.split(" ");
    const lines = [];
    let cur = "";
    words.forEach((w) => {
      if ((cur + " " + w).trim().length <= 15) cur = (cur + " " + w).trim();
      else { if (cur) lines.push(cur); cur = w; }
    });
    if (cur) lines.push(cur);
    const displayLines = lines.slice(0, 4);
    const style = book.coverStyle || "editorial";

    const fontFam = (style === "tech" || style === "blueprint")
      ? "ui-monospace,SFMono-Regular,Menlo,monospace"
      : (style === "manga" || style === "comic" || style === "athletic" || style === "modern")
      ? "Inter,system-ui,sans-serif"
      : "Georgia,serif";

    const titleSvg = displayLines
      .map((l, i) => `<text x="108" y="${66 + i * 21}" text-anchor="middle" fill="${ink}" font-family="${fontFam}" font-size="${style === "tech" ? 13.5 : 15.5}" font-weight="700">${esc(l)}</text>`)
      .join("");

    let art = "";
    if (style === "manga") {
      art = `<rect x="26" y="152" width="160" height="96" fill="none" stroke="${ink}" stroke-width="2.5"/>
             <line x1="26" y1="205" x2="186" y2="175" stroke="${ink}" stroke-width="2"/>
             <polygon points="108,162 124,196 162,196 132,216 144,244 108,224 72,244 84,216 54,196 92,196" fill="${acc}" opacity="0.88"/>
             <rect x="148" y="14" width="38" height="22" fill="${acc}"/><text x="167" y="29" text-anchor="middle" fill="#fff" font-size="9" font-weight="700">VOL.1</text>`;
    } else if (style === "comic") {
      art = `<polygon points="24,158 186,144 186,246 24,234" fill="${acc}" opacity="0.22"/>
             <polygon points="108,154 128,184 166,178 138,204 156,238 112,220 76,242 86,206 54,184 92,184" fill="${acc}" stroke="${ink}" stroke-width="2"/>
             <circle cx="48" cy="164" r="6" fill="${ink}"/><circle cx="164" cy="232" r="5" fill="${ink}"/>`;
    } else if (style === "tech") {
      art = `<rect x="30" y="156" width="152" height="86" rx="6" fill="rgba(255,255,255,0.06)" stroke="${acc}" stroke-width="1.5"/>
             <circle cx="44" cy="169" r="3" fill="#EF4444"/><circle cx="54" cy="169" r="3" fill="#F59E0B"/><circle cx="64" cy="169" r="3" fill="#22C55E"/>
             <text x="42" y="194" fill="${acc}" font-family="monospace" font-size="11">&gt; import craft</text>
             <text x="42" y="212" fill="${ink}" font-family="monospace" font-size="10" opacity="0.85">build(scale: 100)</text>
             <rect x="42" y="222" width="46" height="6" rx="2" fill="${acc}" opacity="0.5"/>`;
    } else if (style === "blueprint") {
      art = `<path d="M30 160 H182 M30 185 H182 M30 210 H182 M30 235 H182 M60 152 V244 M108 152 V244 M156 152 V244" stroke="${acc}" stroke-width="0.7" opacity="0.35"/>
             <circle cx="108" cy="198" r="32" fill="none" stroke="${acc}" stroke-width="2"/>
             <circle cx="108" cy="198" r="12" fill="none" stroke="${acc}" stroke-width="1.8" stroke-dasharray="4 3"/>
             <line x1="62" y1="198" x2="154" y2="198" stroke="${acc}" stroke-width="1.4"/>`;
    } else if (style === "culinary") {
      art = `<circle cx="108" cy="198" r="38" fill="none" stroke="${acc}" stroke-width="2.2"/>
             <circle cx="108" cy="198" r="28" fill="${acc}" opacity="0.18"/>
             <path d="M108 174 V222 M96 184 Q108 198 120 184" stroke="${acc}" stroke-width="2" fill="none"/>`;
    } else if (style === "playful") {
      art = `<circle cx="82" cy="196" r="26" fill="${acc}" opacity="0.28"/>
             <circle cx="132" cy="190" r="22" fill="${acc}" opacity="0.5"/>
             <path d="M62 228 Q108 202 154 228" fill="none" stroke="${acc}" stroke-width="3.5" stroke-linecap="round"/>
             <circle cx="108" cy="166" r="7" fill="${acc}"/>`;
    } else if (style === "horror") {
      art = `<path d="M108 156 L116 238 L108 224 L100 238 Z" fill="${acc}" opacity="0.9"/>
             <circle cx="108" cy="196" r="34" fill="none" stroke="${acc}" stroke-width="1.5" opacity="0.45"/>
             <path d="M54 240 L162 162" stroke="${acc}" stroke-width="1.2" opacity="0.4"/>`;
    } else if (style === "romance") {
      art = `<path d="M108 226 C74 202 68 172 90 166 C100 164 106 172 108 178 C110 172 116 164 126 166 C148 172 142 202 108 226 Z" fill="${acc}" opacity="0.26" stroke="${acc}" stroke-width="2"/>`;
    } else if (style === "athletic") {
      art = `<path d="M40 226 L78 186 L108 204 L144 166 L174 182" fill="none" stroke="${acc}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
             <circle cx="144" cy="166" r="6" fill="${acc}"/>`;
    } else if (style === "travel") {
      art = `<polygon points="44,234 92,168 134,234" fill="${acc}" opacity="0.35"/>
             <polygon points="94,234 134,178 174,234" fill="${acc}" opacity="0.65"/>
             <circle cx="148" cy="166" r="11" fill="${acc}" opacity="0.8"/>`;
    } else if (style === "scifi") {
      art = `<circle cx="108" cy="196" r="24" fill="${acc}" opacity="0.75"/>
             <ellipse cx="108" cy="196" rx="52" ry="14" transform="rotate(-18 108 196)" fill="none" stroke="${ink}" stroke-width="1.8" opacity="0.8"/>`;
    } else {
      art = `<path d="M56 240 V184 A52 52 0 0 1 160 184 V240" fill="none" stroke="${acc}" stroke-width="2" opacity="0.8"/>
             <circle cx="108" cy="196" r="18" fill="${acc}" opacity="0.25"/>`;
    }

    return `<svg class="${cls || "book-cover-svg"}" viewBox="0 0 200 300" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(book.title)} cover">
      <rect width="200" height="300" rx="6" fill="${bg}"/>
      <rect x="0" y="0" width="14" height="300" fill="rgba(0,0,0,0.12)"/>
      <line x1="14" y1="0" x2="14" y2="300" stroke="rgba(255,255,255,0.22)" stroke-width="1"/>
      <rect x="22" y="12" width="166" height="276" rx="4" fill="none" stroke="${acc}" stroke-width="1" opacity="0.35"/>
      <text x="108" y="32" text-anchor="middle" fill="${acc}" font-family="Inter,sans-serif" font-size="8.2" font-weight="700" letter-spacing="1.4">${esc(book.subgenre.toUpperCase().slice(0, 22))}</text>
      ${titleSvg}
      ${art}
      <text x="108" y="274" text-anchor="middle" fill="${ink}" font-family="Inter,sans-serif" font-size="10.2" font-weight="600" opacity="0.88">${esc(book.author.slice(0, 24))}</text>
    </svg>`;
  }

  function navUrl(page, params) {
    const qs = params ? new URLSearchParams(params).toString() : "";
    if (IS_SPA) return "#" + page + (qs ? "?" + qs : "");
    const map = {
      home: "index.html", catalog: "catalog.html", categories: "categories.html",
      book: "book.html", authors: "authors.html", deals: "deals.html",
      wishlist: "wishlist.html", cart: "cart.html", checkout: "checkout.html",
      about: "about.html", contact: "contact.html",
    };
    return (map[page] || "index.html") + (qs ? "?" + qs : "");
  }

  function goTo(page, params) {
    if (IS_SPA) {
      window.location.hash = navUrl(page, params);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.location.href = navUrl(page, params);
    }
  }

  function addToCart(bookId, format, qty) {
    const book = BOOKS.find((b) => b.id === Number(bookId));
    if (!book) return;
    const fmt = format || "Hardcover";
    const count = Math.max(1, Number(qty) || 1);
    const unitPrice = Number((book.price * (FORMAT_MULTIPLIER[fmt] || 1)).toFixed(2));
    const key = `${book.id}_${fmt}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) existing.qty += count;
    else state.cart.push({ key, bookId: book.id, format: fmt, price: unitPrice, qty: count });
    safeSet("vl_cart", state.cart);
    updateHeaderBadges();
    showToast(`Added "${book.title}" (${fmt}) to cart`);
  }

  function addBundleToCart(bundleId) {
    const bundle = BUNDLES.find((b) => b.id === bundleId);
    if (!bundle) return;
    bundle.bookIds.forEach((id) => addToCart(id, "Hardcover", 1));
    showToast(`Added "${bundle.title}" bundle to cart!`);
  }

  function updateCartQty(key, delta) {
    const item = state.cart.find((c) => c.key === key);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) state.cart = state.cart.filter((c) => c.key !== key);
    safeSet("vl_cart", state.cart);
    updateHeaderBadges();
    rerenderCurrentPage();
  }

  function removeCartItem(key) {
    state.cart = state.cart.filter((c) => c.key !== key);
    safeSet("vl_cart", state.cart);
    updateHeaderBadges();
    rerenderCurrentPage();
    showToast("Item removed from cart");
  }

  function toggleWishlist(bookId) {
    const id = Number(bookId);
    const idx = state.wishlist.indexOf(id);
    const book = BOOKS.find((b) => b.id === id);
    if (idx >= 0) {
      state.wishlist.splice(idx, 1);
      showToast(`Removed "${book ? book.title : "Book"}" from wishlist`);
    } else {
      state.wishlist.push(id);
      showToast(`Saved "${book ? book.title : "Book"}" to wishlist`);
    }
    safeSet("vl_wishlist", state.wishlist);
    updateHeaderBadges();
    document.querySelectorAll(`[data-wish="${id}"]`).forEach((btn) => {
      const active = state.wishlist.includes(id);
      btn.classList.toggle("active", active);
      btn.innerHTML = active ? "♥" : "♡";
    });
    if (getCurrentRoute().page === "wishlist") rerenderCurrentPage();
  }

  function calcCartTotals() {
    const subtotal = state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    let discount = 0;
    let shipCost = state.shipping === "express" ? 12.99 : state.shipping === "pickup" ? 0 : subtotal >= 45 || subtotal === 0 ? 0 : 5.99;
    if (state.promo && PROMO_CODES[state.promo]) {
      const p = PROMO_CODES[state.promo];
      if (p.type === "percent" && subtotal >= p.min) discount = (subtotal * p.value) / 100;
      if (p.type === "ship" && state.shipping === "standard") shipCost = 0;
    }
    const tax = Math.max(0, subtotal - discount) * 0.06;
    const total = Math.max(0, subtotal - discount) + shipCost + tax;
    return { subtotal, discount, shipCost, tax, total };
  }

  function updateHeaderBadges() {
    const cartQty = state.cart.reduce((s, c) => s + c.qty, 0);
    const wishQty = state.wishlist.length;
    const cb = document.getElementById("cartBadge");
    const wb = document.getElementById("wishBadge");
    if (cb) { cb.textContent = cartQty; cb.classList.toggle("hidden", cartQty === 0); }
    if (wb) { wb.textContent = wishQty; wb.classList.toggle("hidden", wishQty === 0); }
  }

  function renderBookCard(book) {
    const wished = state.wishlist.includes(book.id);
    const badgeHtml = book.badge
      ? `<span class="book-badge ${book.deal ? "deal" : ""}">${esc(book.badge)}</span>`
      : book.deal
      ? `<span class="book-badge deal">Save ${Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)}%</span>`
      : "";
    return `<article class="book-card">
      ${badgeHtml}
      <button class="wish-btn ${wished ? "active" : ""}" data-wish="${book.id}" data-action="wish" data-id="${book.id}" aria-label="Save to wishlist">${wished ? "♥" : "♡"}</button>
      <div class="book-cover-wrap" data-action="open-book" data-id="${book.id}">${renderCoverSVG(book)}</div>
      <div class="book-body">
        <span class="book-genre">${esc(genreName(book.genre))}</span>
        <h3 class="book-title" data-action="open-book" data-id="${book.id}">${esc(book.title)}</h3>
        <p class="book-author">${esc(book.author)} · ${book.year}</p>
        <p class="book-desc-short">${esc(book.description)}</p>
        <div class="book-rating"><span class="stars">${stars(book.rating)}</span> <strong>${book.rating.toFixed(1)}</strong> (${book.reviewsCount.toLocaleString()})</div>
        <div class="book-footer">
          <div class="price-wrap">
            <span class="price">${money(book.price)}</span>
            ${book.originalPrice > book.price ? `<span class="price-old">${money(book.originalPrice)}</span>` : ""}
          </div>
          <button class="btn btn-primary btn-sm" data-action="add-cart" data-id="${book.id}">+ Add</button>
        </div>
      </div>
    </article>`;
  }

  function renderChrome(activePage) {
    const links = [
      ["home", "Home"],
      ["catalog", "100 Books"],
      ["categories", "20 Types"],
      ["authors", "Authors"],
      ["deals", "Deals & Sets"],
      ["about", "About"],
      ["contact", "Contact"],
    ];
    const navHtml = links
      .map(([id, label]) => `<a class="nav-link ${activePage === id ? "active" : ""}" href="${navUrl(id)}">${label}</a>`)
      .join("");

    const headerEl = document.getElementById("siteHeader");
    if (headerEl) {
      headerEl.innerHTML = `
        <div class="promo-strip">Free shipping on orders over <strong>$45</strong> · Use code <strong>BOOK20</strong> for 20% off $40+</div>
        <header class="site-header">
          <div class="container nav-bar">
            <a class="brand" href="${navUrl("home")}">
              <span class="brand-mark">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>
              </span>
              <span class="brand-text">
                <span class="brand-title">Velvet Leaf</span>
                <span class="brand-sub">Bookstore</span>
              </span>
            </a>
            <nav class="nav-links" aria-label="Main navigation">${navHtml}</nav>
            <div class="nav-actions">
              <button class="icon-btn" id="openSearchBtn" title="Search 100 books" aria-label="Search">🔍</button>
              <button class="icon-btn" id="themeToggleBtn" title="Toggle theme" aria-label="Toggle theme">${state.theme === "dark" ? "☀️" : "🌙"}</button>
              <a class="icon-btn" href="${navUrl("wishlist")}" title="Wishlist" aria-label="Wishlist">♡<span id="wishBadge" class="badge-count hidden">0</span></a>
              <a class="icon-btn" href="${navUrl("cart")}" title="Shopping Cart" aria-label="Shopping Cart">🛒<span id="cartBadge" class="badge-count hidden">0</span></a>
              <button class="icon-btn mobile-menu-btn" id="mobileMenuBtn" aria-label="Menu">☰</button>
            </div>
          </div>
          <div class="mobile-drawer" id="mobileDrawer">${navHtml}</div>
        </header>`;
    }

    const footerEl = document.getElementById("siteFooter");
    if (footerEl) {
      footerEl.innerHTML = `
        <footer class="site-footer">
          <div class="container">
            <div class="footer-grid">
              <div class="footer-col">
                <h4 style="font-size:1.25rem;">Velvet Leaf Bookstore</h4>
                <p style="font-size:0.88rem;color:var(--ink-muted);margin:0 0 14px;">100 unique books by 100 authors across 20 distinct categories—from Manga, Comics, and Cookbooks to Coding, Engineering, Fiction, and Fitness.</p>
                <div style="font-size:0.82rem;color:var(--accent);font-weight:600;">Open Daily · 9:00 AM – 10:00 PM</div>
              </div>
              <div class="footer-col">
                <h4>Explore</h4>
                <a href="${navUrl("catalog")}">All 100 Books</a>
                <a href="${navUrl("categories")}">20 Book Types</a>
                <a href="${navUrl("authors")}">100 Authors</a>
                <a href="${navUrl("deals")}">Deals & Box Sets</a>
              </div>
              <div class="footer-col">
                <h4>Customer Care</h4>
                <a href="${navUrl("cart")}">Shopping Cart</a>
                <a href="${navUrl("wishlist")}">Saved Wishlist</a>
                <a href="${navUrl("about")}">Our Story</a>
                <a href="${navUrl("contact")}">Contact & FAQ</a>
              </div>
              <div class="footer-col">
                <h4>Reading Dispatch</h4>
                <p style="font-size:0.84rem;color:var(--ink-muted);margin:0 0 10px;">Weekly staff picks and subscriber-only discounts.</p>
                <form id="footerNewsletterForm" style="display:flex;gap:6px;">
                  <input type="email" required placeholder="you@example.com" class="input" />
                  <button type="submit" class="btn btn-accent btn-sm">Join</button>
                </form>
              </div>
            </div>
            <div class="footer-bottom">
              <span>© 2026 Velvet Leaf Bookstore. All rights reserved.</span>
              <span>100 Unique Titles · 20 Distinct Genres · 100 Authors</span>
            </div>
          </div>
        </footer>`;
    }
    updateHeaderBadges();
  }

  function openSearchModal() {
    let modal = document.getElementById("searchModal");
    if (!modal) {
      modal = document.createElement("div");
      modal.id = "searchModal";
      modal.className = "modal-backdrop";
      modal.innerHTML = `<div class="modal-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
          <h3 style="margin:0;font-family:var(--font-serif);">Search 100 Books, 20 Types & 100 Authors</h3>
          <button class="btn btn-ghost btn-sm" id="closeSearchModal">✕</button>
        </div>
        <input id="quickSearchInput" class="input" placeholder="Try Manga, Python, Cookbook, Horror, Fitness, Dune..." autofocus />
        <div id="quickSearchResults" style="margin-top:16px;display:grid;gap:10px;"></div>
      </div>`;
      document.body.appendChild(modal);
      modal.addEventListener("click", (e) => { if (e.target === modal) modal.classList.remove("open"); });
      modal.querySelector("#closeSearchModal").addEventListener("click", () => modal.classList.remove("open"));
      modal.querySelector("#quickSearchInput").addEventListener("input", (e) => renderQuickSearch(e.target.value));
    }
    modal.classList.add("open");
    const inp = modal.querySelector("#quickSearchInput");
    inp.value = "";
    inp.focus();
    renderQuickSearch("");
  }

  function renderQuickSearch(q) {
    const box = document.getElementById("quickSearchResults");
    if (!box) return;
    const term = q.trim().toLowerCase();
    const matches = term
      ? BOOKS.filter((b) =>
          b.title.toLowerCase().includes(term) ||
          b.author.toLowerCase().includes(term) ||
          b.subgenre.toLowerCase().includes(term) ||
          genreName(b.genre).toLowerCase().includes(term)
        ).slice(0, 8)
      : BOOKS.filter((b) => b.featured).slice(0, 6);

    if (!matches.length) {
      box.innerHTML = `<p style="color:var(--ink-muted);text-align:center;padding:20px;">No books found for "${esc(q)}".</p>`;
      return;
    }
    box.innerHTML = matches
      .map((b) => `<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px;border:1px solid var(--border);border-radius:10px;cursor:pointer;" data-action="quick-open" data-id="${b.id}">
        <div>
          <strong style="font-family:var(--font-serif);">${esc(b.title)}</strong>
          <div style="font-size:0.8rem;color:var(--ink-muted);">${esc(b.author)} · ${esc(genreName(b.genre))}</div>
        </div>
        <strong style="color:var(--accent);">${money(b.price)}</strong>
      </div>`)
      .join("");
  }

  // ==================== PAGE RENDERERS ====================

  function renderHomePage(el) {
    // Diverse showcase picking across different book types (Manga, Coding, Cooking, Sci-Fi, Horror, Romance, Fitness, Children's)
    const diversePicks = [31, 51, 61, 6, 21, 26, 66, 41].map((id) => BOOKS.find((b) => b.id === id)).filter(Boolean);
    const staffPicks = [36, 56, 96, 86].map((id) => BOOKS.find((b) => b.id === id)).filter(Boolean);

    el.innerHTML = `
      <section class="hero">
        <div class="hero-content">
          <span class="eyebrow">20 Distinct Book Categories</span>
          <h1>Explore 100 Different Books Across Every Genre.</h1>
          <p>From Japanese Manga, Graphic Novels, Cookbooks, and Python Coding to Engineering, Horror, Romance, Fitness, and Children's Classics—100 unique books by 100 authors.</p>
          <div class="hero-actions">
            <a class="btn btn-accent btn-lg" href="${navUrl("catalog")}">Explore All 100 Books →</a>
            <a class="btn btn-outline btn-lg" href="${navUrl("categories")}">Browse 20 Book Types</a>
          </div>
          <div class="hero-stats">
            <div class="hero-stat"><strong>100</strong><span>Unique Titles</span></div>
            <div class="hero-stat"><strong>20</strong><span>Different Types</span></div>
            <div class="hero-stat"><strong>100</strong><span>Unique Authors</span></div>
            <div class="hero-stat"><strong>4 Formats</strong><span>Print, E-Book & Audio</span></div>
          </div>
        </div>
        <div class="hero-media">
          <img src="${ASSETS.hero}" alt="Velvet Leaf Bookstore shelves" />
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">Explore 20 Different Book Types</h2>
            <p class="section-sub">Every category offers a completely different world—Manga, Coding, Cookbooks, Engineering, Horror, Fitness & more.</p>
          </div>
          <a class="btn btn-outline btn-sm" href="${navUrl("categories")}">All 20 Categories →</a>
        </div>
        <div class="genre-grid">
          ${GENRES.map((g) => `<a class="genre-card" href="${navUrl("catalog", { genre: g.id })}">
            <span class="genre-dot" style="background:${g.accent};"></span>
            <h3>${esc(g.name)}</h3>
            <p>${esc(g.tagline)}</p>
            <span class="genre-count">5 Books →</span>
          </a>`).join("")}
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">Featured Across Genres</h2>
            <p class="section-sub">A hand-picked sample from Manga, Coding, Culinary, Sci-Fi, Horror, Romance, Fitness, and Kids.</p>
          </div>
          <a class="btn btn-outline btn-sm" href="${navUrl("catalog")}">View All 100 →</a>
        </div>
        <div class="books-grid">${diversePicks.map(renderBookCard).join("")}</div>
      </section>

      <section class="section">
        <div class="editorial-split">
          <img src="${ASSETS.nook}" alt="Curated reading table with coffee and hardcover books" />
          <div class="editorial-body">
            <span class="eyebrow">Curated Bundles</span>
            <h2>Collector Box Sets Across Every Interest</h2>
            <p>Bundle Engineer & Coder packs, Manga starter sets, Home Chef trios, or Illustrated Family classics and save up to 19% instantly.</p>
            <div style="display:flex;gap:10px;flex-wrap:wrap;">
              <a class="btn btn-primary" href="${navUrl("deals")}">Explore Deals & Sets</a>
              <a class="btn btn-outline" href="${navUrl("authors")}">Meet All 100 Authors</a>
            </div>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="section-head">
          <div>
            <h2 class="section-title">Editor's Spotlight</h2>
            <p class="section-sub">Standout graphic novels, engineering handbooks, poetry, and memoirs.</p>
          </div>
        </div>
        <div class="books-grid">${staffPicks.map(renderBookCard).join("")}</div>
      </section>
    `;
  }

  function renderCatalogPage(el, params) {
    if (params && params.genre && params.genre !== state.genre && !el.dataset.initialized) {
      state.genre = params.genre;
      state.page = 1;
    }
    if (params && params.author && !el.dataset.initialized) {
      state.q = params.author;
      state.page = 1;
    }
    el.dataset.initialized = "1";

    let filtered = BOOKS.filter((b) => {
      if (state.genre !== "all" && b.genre !== state.genre) return false;
      if (b.price > state.maxPrice) return false;
      if (b.rating < state.minRating) return false;
      if (state.q.trim()) {
        const t = state.q.trim().toLowerCase();
        if (
          !b.title.toLowerCase().includes(t) &&
          !b.author.toLowerCase().includes(t) &&
          !b.subgenre.toLowerCase().includes(t) &&
          !genreName(b.genre).toLowerCase().includes(t) &&
          !b.description.toLowerCase().includes(t)
        ) return false;
      }
      return true;
    });

    if (state.sort === "price-asc") filtered.sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") filtered.sort((a, b) => b.price - a.price);
    else if (state.sort === "rating") filtered.sort((a, b) => b.rating - a.rating || b.reviewsCount - a.reviewsCount);
    else if (state.sort === "newest") filtered.sort((a, b) => b.year - a.year);
    else if (state.sort === "title") filtered.sort((a, b) => a.title.localeCompare(b.title));
    else filtered.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || a.id - b.id);

    const totalPages = Math.max(1, Math.ceil(filtered.length / state.perPage));
    if (state.page > totalPages) state.page = 1;
    const start = (state.page - 1) * state.perPage;
    const slice = filtered.slice(start, start + state.perPage);

    el.innerHTML = `
      <div class="page-banner">
        <div>
          <h1>Complete 100-Book Catalog</h1>
          <p>Browse 100 unique books across 20 distinct types—filter by genre, price, rating, or search any keyword.</p>
        </div>
        <div style="font-weight:700;color:var(--accent);background:var(--surface);border:1px solid var(--border);padding:10px 16px;border-radius:10px;">
          Showing ${filtered.length} of ${BOOKS.length} Books
        </div>
      </div>

      <div class="catalog-layout">
        <aside class="filter-panel">
          <div class="filter-group">
            <label class="filter-label" for="catSearch">Search Library</label>
            <input id="catSearch" class="input" value="${esc(state.q)}" placeholder="Manga, Python, Cooking..." />
          </div>
          <div class="filter-group">
            <span class="filter-label">Book Type (${GENRES.length})</span>
            <div class="chip-list">
              <button class="chip ${state.genre === "all" ? "active" : ""}" data-filter-genre="all">All (100)</button>
              ${GENRES.map((g) => `<button class="chip ${state.genre === g.id ? "active" : ""}" data-filter-genre="${g.id}">${esc(g.name.split(" ")[0].replace(",", ""))}</button>`).join("")}
            </div>
          </div>
          <div class="filter-group">
            <label class="filter-label" for="priceRange">Max Price: <strong>${money(state.maxPrice)}</strong></label>
            <input id="priceRange" type="range" min="12" max="60" step="1" value="${state.maxPrice}" style="width:100%;accent-color:var(--accent);" />
          </div>
          <div class="filter-group">
            <span class="filter-label">Minimum Rating</span>
            <div class="chip-list">
              ${[0, 4.6, 4.8, 4.9].map((r) => `<button class="chip ${state.minRating === r ? "active" : ""}" data-filter-rating="${r}">${r === 0 ? "Any" : r + "★ & up"}</button>`).join("")}
            </div>
          </div>
          <button class="btn btn-outline btn-sm" id="resetFiltersBtn" style="width:100%;">Reset All Filters</button>
        </aside>

        <div>
          <div class="toolbar">
            <span style="font-size:0.88rem;color:var(--ink-muted);">Page <strong>${state.page}</strong> of <strong>${totalPages}</strong></span>
            <div style="display:flex;gap:10px;align-items:center;flex-wrap:wrap;">
              <select id="sortSelect" class="select" style="width:auto;min-width:170px;">
                <option value="featured" ${state.sort === "featured" ? "selected" : ""}>Sort: Featured Mix</option>
                <option value="rating" ${state.sort === "rating" ? "selected" : ""}>Sort: Highest Rated</option>
                <option value="price-asc" ${state.sort === "price-asc" ? "selected" : ""}>Sort: Price Low → High</option>
                <option value="price-desc" ${state.sort === "price-desc" ? "selected" : ""}>Sort: Price High → Low</option>
                <option value="newest" ${state.sort === "newest" ? "selected" : ""}>Sort: Publication Year</option>
                <option value="title" ${state.sort === "title" ? "selected" : ""}>Sort: Title A–Z</option>
              </select>
              <div style="display:flex;gap:4px;">
                <button class="btn btn-sm ${state.viewMode === "grid" ? "btn-primary" : "btn-outline"}" data-view="grid">Grid</button>
                <button class="btn btn-sm ${state.viewMode === "list" ? "btn-primary" : "btn-outline"}" data-view="list">List</button>
              </div>
            </div>
          </div>

          ${slice.length
            ? `<div class="books-grid ${state.viewMode === "list" ? "list-view" : ""}">${slice.map(renderBookCard).join("")}</div>`
            : `<div class="page-banner" style="justify-content:center;text-align:center;"><div><h3>No matching books found</h3><p>Try widening your price ceiling or clearing filters.</p></div></div>`}

          <div class="pagination">
            <button class="page-btn" data-page="${state.page - 1}" ${state.page <= 1 ? "disabled" : ""}>← Prev</button>
            ${Array.from({ length: totalPages }, (_, i) => i + 1)
              .map((p) => `<button class="page-btn ${p === state.page ? "active" : ""}" data-page="${p}">${p}</button>`)
              .join("")}
            <button class="page-btn" data-page="${state.page + 1}" ${state.page >= totalPages ? "disabled" : ""}>Next →</button>
          </div>
        </div>
      </div>
    `;

    el.querySelector("#catSearch").addEventListener("input", (e) => {
      state.q = e.target.value; state.page = 1; renderCatalogPage(el);
      const inp = el.querySelector("#catSearch");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
    el.querySelector("#priceRange").addEventListener("input", (e) => { state.maxPrice = Number(e.target.value); state.page = 1; renderCatalogPage(el); });
    el.querySelector("#sortSelect").addEventListener("change", (e) => { state.sort = e.target.value; state.page = 1; renderCatalogPage(el); });
    el.querySelector("#resetFiltersBtn").addEventListener("click", () => {
      state.q = ""; state.genre = "all"; state.maxPrice = 60; state.minRating = 0; state.sort = "featured"; state.page = 1; renderCatalogPage(el);
    });
    el.querySelectorAll("[data-filter-genre]").forEach((btn) =>
      btn.addEventListener("click", () => { state.genre = btn.dataset.filterGenre; state.page = 1; renderCatalogPage(el); })
    );
    el.querySelectorAll("[data-filter-rating]").forEach((btn) =>
      btn.addEventListener("click", () => { state.minRating = Number(btn.dataset.filterRating); state.page = 1; renderCatalogPage(el); })
    );
    el.querySelectorAll("[data-view]").forEach((btn) =>
      btn.addEventListener("click", () => { state.viewMode = btn.dataset.view; renderCatalogPage(el); })
    );
    el.querySelectorAll("[data-page]").forEach((btn) =>
      btn.addEventListener("click", () => {
        const p = Number(btn.dataset.page);
        if (p >= 1 && p <= totalPages) { state.page = p; renderCatalogPage(el); window.scrollTo({ top: 120, behavior: "smooth" }); }
      })
    );
  }

  function renderCategoriesPage(el) {
    el.innerHTML = `
      <div class="page-banner">
        <div>
          <h1>All 20 Book Categories</h1>
          <p>Explore 20 distinct types of books—5 hand-picked titles in every department, totaling 100 unique books.</p>
        </div>
        <a class="btn btn-primary" href="${navUrl("catalog")}">Browse All 100 →</a>
      </div>

      <div class="editorial-split" style="margin-bottom:36px;">
        <img src="${ASSETS.table}" alt="Curated bookstore display table" />
        <div class="editorial-body">
          <h2>Every Interest Has Its Own Shelf</h2>
          <p>Jump straight into Manga, Superhero Comics, Python & Distributed Systems, Electrical & HVAC Engineering, World Cookbooks, Strength Training, Horror, Romance, or Poetry.</p>
          <a class="btn btn-accent" href="${navUrl("deals")}">View Curated Bundles</a>
        </div>
      </div>

      <div style="display:grid;gap:28px;">
        ${GENRES.map((g) => {
          const gBooks = BOOKS.filter((b) => b.genre === g.id);
          return `<section style="background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:24px;">
            <div class="section-head" style="margin-bottom:16px;">
              <div>
                <span class="genre-dot" style="background:${g.accent};display:block;margin-bottom:8px;"></span>
                <h2 class="section-title" style="font-size:1.4rem;">${esc(g.name)}</h2>
                <p class="section-sub">${esc(g.tagline)}</p>
              </div>
              <a class="btn btn-outline btn-sm" href="${navUrl("catalog", { genre: g.id })}">View All ${gBooks.length} →</a>
            </div>
            <div class="books-grid">${gBooks.slice(0, 4).map(renderBookCard).join("")}</div>
          </section>`;
        }).join("")}
      </div>
    `;
  }

  function renderBookDetailPage(el, params) {
    const id = Number(params && params.id) || 1;
    const book = BOOKS.find((b) => b.id === id) || BOOKS[0];
    const wished = state.wishlist.includes(book.id);
    const fmtPrice = Number((book.price * (FORMAT_MULTIPLIER[state.detailFormat] || 1)).toFixed(2));
    const related = BOOKS.filter((b) => b.genre === book.genre && b.id !== book.id).slice(0, 4);
    const userReviews = state.reviews[book.id] || [
      { name: "Nadia R.", rating: 5, text: "Crisp edition with standout printing quality and engaging content from start to finish." },
      { name: "Tariq M.", rating: 5, text: "Arrived quickly in mint condition. Easily one of the top picks in this category." },
    ];

    el.innerHTML = `
      <div style="margin:20px 0 8px;font-size:0.86rem;color:var(--ink-muted);">
        <a href="${navUrl("home")}">Home</a> / <a href="${navUrl("catalog", { genre: book.genre })}">${esc(genreName(book.genre))}</a> / <strong>${esc(book.title)}</strong>
      </div>
      <div class="detail-grid">
        <div class="detail-cover-box">${renderCoverSVG(book)}</div>
        <div>
          <span class="book-genre">${esc(genreName(book.genre))} · ${esc(book.subgenre)}</span>
          <h1 style="font-family:var(--font-serif);font-size:clamp(1.7rem,3vw,2.45rem);margin:6px 0 8px;line-height:1.15;">${esc(book.title)}</h1>
          <p style="font-size:1.05rem;margin:0 0 12px;color:var(--ink-muted);">by <a href="${navUrl("catalog", { author: book.author })}" style="color:var(--accent);font-weight:600;text-decoration:underline;">${esc(book.author)}</a></p>
          <div class="book-rating" style="font-size:0.95rem;margin-bottom:16px;">
            <span class="stars">${stars(book.rating)}</span>
            <strong>${book.rating.toFixed(1)}</strong> · ${(book.reviewsCount + (state.reviews[book.id] ? state.reviews[book.id].length : 0)).toLocaleString()} ratings · <span style="color:#16A34A;font-weight:600;">In Stock (${book.stock} copies)</span>
          </div>
          <p style="font-size:1rem;line-height:1.7;margin:0 0 18px;">${esc(book.description)}</p>
          <div>
            <span class="filter-label" style="margin-bottom:6px;">Select Edition Format</span>
            <div class="format-pills">
              ${book.formats.map((f) => {
                const fp = (book.price * FORMAT_MULTIPLIER[f]).toFixed(2);
                return `<button class="format-pill ${state.detailFormat === f ? "active" : ""}" data-fmt="${f}">${f} · $${fp}</button>`;
              }).join("")}
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin:20px 0;">
            <span style="font-size:1.8rem;font-weight:700;font-family:var(--font-serif);">${money(fmtPrice)}</span>
            <button class="btn btn-primary btn-lg" id="detailAddCart">Add to Cart</button>
            <button class="btn btn-outline btn-lg" id="detailWishBtn">${wished ? "♥ Saved in Wishlist" : "♡ Save to Wishlist"}</button>
          </div>
          <div class="meta-specs">
            <div><span>Publisher</span><strong>${esc(book.publisher)}</strong></div>
            <div><span>Published</span><strong>${book.year}</strong></div>
            <div><span>Length</span><strong>${book.pages} pages</strong></div>
            <div><span>ISBN-13</span><strong>${esc(book.isbn)}</strong></div>
            <div><span>Language</span><strong>${esc(book.language)}</strong></div>
          </div>
        </div>
      </div>

      <section class="section" style="background:var(--surface);border:1px solid var(--border);border-radius:18px;padding:28px;">
        <h2 class="section-title" style="font-size:1.45rem;margin-bottom:18px;">Reader Reviews</h2>
        <div style="display:grid;gap:14px;margin-bottom:24px;">
          ${userReviews.map((r) => `<div style="padding:14px 16px;background:var(--surface-alt);border:1px solid var(--border);border-radius:12px;">
            <div style="display:flex;justify-content:space-between;margin-bottom:6px;">
              <strong>${esc(r.name)}</strong><span class="stars">${stars(r.rating)}</span>
            </div>
            <p style="margin:0;color:var(--ink-muted);font-size:0.92rem;">${esc(r.text)}</p>
          </div>`).join("")}
        </div>
        <form id="reviewForm" class="form-grid">
          <div class="field"><label>Your Name</label><input id="revName" required class="input" placeholder="e.g. Ayesha K." /></div>
          <div class="field"><label>Rating</label>
            <select id="revRating" class="select"><option value="5">5 ★ — Loved it</option><option value="4">4 ★ — Great read</option><option value="3">3 ★ — Good</option></select>
          </div>
          <div class="field form-full"><label>Your Review</label><textarea id="revText" required rows="3" class="textarea" placeholder="Share your thoughts about this edition..."></textarea></div>
          <div class="form-full"><button type="submit" class="btn btn-primary">Post Review</button></div>
        </form>
      </section>

      <section class="section">
        <div class="section-head"><h2 class="section-title">More in ${esc(genreName(book.genre))}</h2></div>
        <div class="books-grid">${related.map(renderBookCard).join("")}</div>
      </section>
    `;

    el.querySelectorAll("[data-fmt]").forEach((btn) =>
      btn.addEventListener("click", () => { state.detailFormat = btn.dataset.fmt; renderBookDetailPage(el, params); })
    );
    el.querySelector("#detailAddCart").addEventListener("click", () => addToCart(book.id, state.detailFormat, 1));
    el.querySelector("#detailWishBtn").addEventListener("click", () => { toggleWishlist(book.id); renderBookDetailPage(el, params); });
    el.querySelector("#reviewForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = el.querySelector("#revName").value.trim();
      const rating = Number(el.querySelector("#revRating").value);
      const text = el.querySelector("#revText").value.trim();
      if (!name || !text) return;
      state.reviews[book.id] = [...userReviews, { name, rating, text }];
      safeSet("vl_reviews", state.reviews);
      showToast("Thank you! Your review has been published.");
      renderBookDetailPage(el, params);
    });
  }

  function renderAuthorsPage(el) {
    const authors = BOOKS
      .filter((b) => !state.authorQuery.trim() || b.author.toLowerCase().includes(state.authorQuery.trim().toLowerCase()) || genreName(b.genre).toLowerCase().includes(state.authorQuery.trim().toLowerCase()))
      .sort((a, b) => a.author.localeCompare(b.author));

    el.innerHTML = `
      <div class="page-banner">
        <div>
          <h1>100 Unique Authors Directory</h1>
          <p>Every single book in our catalog is written by a distinct author spanning 20 genres worldwide.</p>
        </div>
        <input id="authorSearchInput" class="input" style="max-width:290px;" value="${esc(state.authorQuery)}" placeholder="Search authors or genres..." />
      </div>
      <div class="author-grid">
        ${authors.map((book) => {
          const bio = AUTHOR_BIOS[book.author] || [genreName(book.genre), `Acclaimed creator in ${book.subgenre}, celebrated for "${book.title}".`];
          const initials = book.author.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase();
          return `<div class="author-card">
            <div style="display:flex;align-items:center;gap:12px;">
              <div class="author-avatar">${esc(initials)}</div>
              <div>
                <h3 style="margin:0;font-family:var(--font-serif);font-size:1.02rem;">${esc(book.author)}</h3>
                <span style="font-size:0.78rem;color:var(--accent);font-weight:600;">${esc(bio[0])}</span>
              </div>
            </div>
            <p style="margin:0;font-size:0.86rem;color:var(--ink-muted);flex:1;">${esc(bio[1])}</p>
            <div style="display:flex;justify-content:space-between;align-items:center;padding-top:8px;border-top:1px solid var(--border);gap:8px;">
              <span style="font-size:0.78rem;color:var(--ink-muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(book.title)}</span>
              <a class="btn btn-outline btn-sm" href="${navUrl("book", { id: book.id })}">View Book →</a>
            </div>
          </div>`;
        }).join("")}
      </div>
    `;
    el.querySelector("#authorSearchInput").addEventListener("input", (e) => {
      state.authorQuery = e.target.value; renderAuthorsPage(el);
      const inp = el.querySelector("#authorSearchInput");
      if (inp) { inp.focus(); inp.setSelectionRange(inp.value.length, inp.value.length); }
    });
  }

  function renderDealsPage(el) {
    const dealBooks = BOOKS.filter((b) => b.deal).slice(0, 12);
    el.innerHTML = `
      <div class="page-banner">
        <div>
          <h1>Deals, Box Sets & Curated Bundles</h1>
          <p>Save up to 19% on cross-genre collector sets. Stack with code <strong>BOOK20</strong> in your cart.</p>
        </div>
        <button class="btn btn-accent" id="copyPromoBtn">Copy Code: BOOK20</button>
      </div>
      <section class="section" style="margin-top:24px;">
        <h2 class="section-title" style="margin-bottom:18px;">Curated Collector Bundles</h2>
        <div class="bundle-grid">
          ${BUNDLES.map((bnd) => {
            const bList = bnd.bookIds.map((id) => BOOKS.find((x) => x.id === id)).filter(Boolean);
            return `<div class="bundle-card">
              <div style="display:flex;justify-content:space-between;align-items:center;">
                <span class="book-badge deal" style="position:static;">${esc(bnd.tag)}</span>
                <span style="font-size:0.82rem;color:var(--ink-muted);">3 Hardcovers</span>
              </div>
              <div class="bundle-covers">${bList.map((b) => renderCoverSVG(b)).join("")}</div>
              <div>
                <h3 style="font-family:var(--font-serif);margin:0 0 4px;">${esc(bnd.title)}</h3>
                <p style="margin:0;font-size:0.86rem;color:var(--ink-muted);">${esc(bnd.subtitle)}</p>
              </div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-top:auto;padding-top:10px;border-top:1px solid var(--border);">
                <div class="price-wrap"><span class="price">${money(bnd.price)}</span><span class="price-old">${money(bnd.originalPrice)}</span></div>
                <button class="btn btn-primary btn-sm" data-bundle="${bnd.id}">Add Bundle</button>
              </div>
            </div>`;
          }).join("")}
        </div>
      </section>
      <section class="section">
        <div class="section-head"><h2 class="section-title">Markdown Favorites</h2></div>
        <div class="books-grid">${dealBooks.map(renderBookCard).join("")}</div>
      </section>
    `;
    el.querySelector("#copyPromoBtn").addEventListener("click", () => {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText("BOOK20").catch(() => {});
      showToast("Promo code BOOK20 copied! Apply it in your cart.");
    });
    el.querySelectorAll("[data-bundle]").forEach((btn) => btn.addEventListener("click", () => addBundleToCart(btn.dataset.bundle)));
  }

  function renderWishlistPage(el) {
    const saved = BOOKS.filter((b) => state.wishlist.includes(b.id));
    el.innerHTML = `
      <div class="page-banner">
        <div><h1>Your Saved Wishlist</h1><p>Keep track of the titles you plan to read next and move them to your cart anytime.</p></div>
        ${saved.length ? `<button class="btn btn-outline btn-sm" id="clearWishBtn">Clear Wishlist</button>` : ""}
      </div>
      ${saved.length
        ? `<div class="books-grid">${saved.map(renderBookCard).join("")}</div>`
        : `<div class="page-banner" style="justify-content:center;text-align:center;padding:56px 24px;">
            <div>
              <h2 style="font-family:var(--font-serif);margin-bottom:8px;">Your reading list is empty</h2>
              <p style="margin:0 auto 20px;">Tap the heart icon on any of our 100 books to bookmark it here.</p>
              <a class="btn btn-primary" href="${navUrl("catalog")}">Explore 100 Books</a>
            </div>
          </div>`}
    `;
    const clr = el.querySelector("#clearWishBtn");
    if (clr) clr.addEventListener("click", () => { state.wishlist = []; safeSet("vl_wishlist", []); updateHeaderBadges(); renderWishlistPage(el); });
  }

  function renderCartPage(el) {
    const totals = calcCartTotals();
    el.innerHTML = `
      <div class="page-banner">
        <div><h1>Shopping Cart</h1><p>Review your selected formats, apply promo codes, and choose your shipping speed.</p></div>
        <a class="btn btn-outline btn-sm" href="${navUrl("catalog")}">← Continue Exploring</a>
      </div>
      ${!state.cart.length
        ? `<div class="page-banner" style="justify-content:center;text-align:center;padding:56px 24px;">
            <div>
              <h2 style="font-family:var(--font-serif);margin-bottom:8px;">Your cart is currently empty</h2>
              <p style="margin:0 auto 20px;">Browse 100 books across 20 categories or grab a curated collector bundle.</p>
              <a class="btn btn-primary" href="${navUrl("catalog")}">Browse Catalog</a>
            </div>
          </div>`
        : `<div class="cart-layout">
            <div>
              ${state.cart.map((item) => {
                const book = BOOKS.find((b) => b.id === item.bookId);
                if (!book) return "";
                return `<div class="cart-item">
                  <div style="cursor:pointer;" data-action="open-book" data-id="${book.id}">${renderCoverSVG(book)}</div>
                  <div>
                    <span class="book-genre">${esc(item.format)}</span>
                    <h3 style="margin:2px 0 4px;font-family:var(--font-serif);font-size:1.05rem;">${esc(book.title)}</h3>
                    <p style="margin:0 0 10px;font-size:0.84rem;color:var(--ink-muted);">${esc(book.author)} · ${money(item.price)} each</p>
                    <div style="display:flex;align-items:center;gap:12px;flex-wrap:wrap;">
                      <div class="qty-control">
                        <button data-qty-minus="${esc(item.key)}">−</button>
                        <span>${item.qty}</span>
                        <button data-qty-plus="${esc(item.key)}">+</button>
                      </div>
                      <button class="btn btn-ghost btn-sm" data-remove-key="${esc(item.key)}">Remove</button>
                    </div>
                  </div>
                  <strong style="font-size:1.08rem;">${money(item.price * item.qty)}</strong>
                </div>`;
              }).join("")}
            </div>
            <aside class="summary-card">
              <h3 style="font-family:var(--font-serif);margin:0 0 16px;">Order Summary</h3>
              <div style="margin-bottom:14px;">
                <label class="filter-label">Shipping Method</label>
                <select id="shipSelect" class="select">
                  <option value="standard" ${state.shipping === "standard" ? "selected" : ""}>Standard (3–5 days) — Free $45+ ($5.99)</option>
                  <option value="express" ${state.shipping === "express" ? "selected" : ""}>Express 2-Day — $12.99</option>
                  <option value="pickup" ${state.shipping === "pickup" ? "selected" : ""}>In-Store Pickup — Free</option>
                </select>
              </div>
              <form id="promoForm" style="display:flex;gap:8px;margin-bottom:14px;">
                <input id="promoInput" class="input" placeholder="Promo: BOOK20 / READ10" value="${esc(state.promo || "")}" />
                <button type="submit" class="btn btn-outline btn-sm">Apply</button>
              </form>
              ${state.promo ? `<div style="font-size:0.8rem;color:var(--accent);margin-bottom:12px;">Applied: <strong>${esc(state.promo)}</strong> (${esc(PROMO_CODES[state.promo].label)})</div>` : ""}
              <div class="summary-row"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>
              ${totals.discount > 0 ? `<div class="summary-row" style="color:#16A34A;"><span>Promo Discount</span><span>−${money(totals.discount)}</span></div>` : ""}
              <div class="summary-row"><span>Shipping</span><span>${totals.shipCost === 0 ? "Free" : money(totals.shipCost)}</span></div>
              <div class="summary-row"><span>Estimated Tax (6%)</span><span>${money(totals.tax)}</span></div>
              <div class="summary-row summary-total"><span>Total</span><span>${money(totals.total)}</span></div>
              <a class="btn btn-primary btn-lg" style="width:100%;margin-top:16px;" href="${navUrl("checkout")}">Proceed to Checkout →</a>
            </aside>
          </div>`}
    `;
    el.querySelectorAll("[data-qty-minus]").forEach((b) => b.addEventListener("click", () => updateCartQty(b.dataset.qtyMinus, -1)));
    el.querySelectorAll("[data-qty-plus]").forEach((b) => b.addEventListener("click", () => updateCartQty(b.dataset.qtyPlus, 1)));
    el.querySelectorAll("[data-remove-key]").forEach((b) => b.addEventListener("click", () => removeCartItem(b.dataset.removeKey)));
    const ship = el.querySelector("#shipSelect");
    if (ship) ship.addEventListener("change", (e) => { state.shipping = e.target.value; safeSet("vl_shipping", state.shipping); renderCartPage(el); });
    const pf = el.querySelector("#promoForm");
    if (pf) pf.addEventListener("submit", (e) => {
      e.preventDefault();
      const code = el.querySelector("#promoInput").value.trim().toUpperCase();
      if (PROMO_CODES[code]) { state.promo = code; safeSet("vl_promo", code); showToast(`Promo code ${code} applied!`); renderCartPage(el); }
      else showToast("Invalid code. Try BOOK20, READ10, or FREESHIP.");
    });
  }

  function renderCheckoutPage(el) {
    const totals = calcCartTotals();
    if (!state.cart.length) {
      el.innerHTML = `<div class="page-banner" style="justify-content:center;text-align:center;padding:56px 24px;">
        <div><h1>No items to check out</h1><p style="margin:0 auto 20px;">Add books to your cart before proceeding to checkout.</p><a class="btn btn-primary" href="${navUrl("catalog")}">Explore 100 Books</a></div>
      </div>`;
      return;
    }
    el.innerHTML = `
      <div class="page-banner">
        <div><h1>Secure Checkout</h1><p>Complete your delivery and payment details to place your Velvet Leaf order.</p></div>
        <a class="btn btn-outline btn-sm" href="${navUrl("cart")}">← Back to Cart</a>
      </div>
      <div class="cart-layout">
        <form id="checkoutForm" style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;">
          <h3 style="font-family:var(--font-serif);margin:0 0 16px;">1. Shipping Details</h3>
          <div class="form-grid" style="margin-bottom:24px;">
            <div class="field"><label>Full Name</label><input id="chkName" required class="input" placeholder="Alex Morgan" /></div>
            <div class="field"><label>Email Address</label><input id="chkEmail" type="email" required class="input" placeholder="alex@example.com" /></div>
            <div class="field form-full"><label>Street Address</label><input required class="input" placeholder="42 Maplewood Avenue" /></div>
            <div class="field"><label>City</label><input required class="input" placeholder="Portland" /></div>
            <div class="field"><label>Postal Code</label><input required class="input" placeholder="97205" /></div>
          </div>
          <h3 style="font-family:var(--font-serif);margin:0 0 16px;">2. Payment Method</h3>
          <div class="form-grid" style="margin-bottom:22px;">
            <div class="field form-full"><select class="select"><option>Credit / Debit Card</option><option>Mobile Wallet / Instant Pay</option><option>Cash on Delivery</option></select></div>
            <div class="field"><label>Cardholder Name</label><input required class="input" placeholder="Alex Morgan" /></div>
            <div class="field"><label>Card Last 4 (Demo)</label><input required class="input" placeholder="4242" maxlength="19" /></div>
          </div>
          <button type="submit" class="btn btn-accent btn-lg" style="width:100%;">Place Order · ${money(totals.total)}</button>
        </form>
        <aside class="summary-card">
          <h3 style="font-family:var(--font-serif);margin:0 0 14px;">In Your Order (${state.cart.reduce((s, c) => s + c.qty, 0)})</h3>
          <div style="display:grid;gap:10px;margin-bottom:16px;max-height:260px;overflow:auto;">
            ${state.cart.map((i) => {
              const b = BOOKS.find((x) => x.id === i.bookId);
              return `<div style="display:flex;justify-content:space-between;font-size:0.86rem;">
                <span>${esc(b ? b.title : "")} <em style="color:var(--ink-muted);">(${i.format} ×${i.qty})</em></span>
                <strong>${money(i.price * i.qty)}</strong>
              </div>`;
            }).join("")}
          </div>
          <div class="summary-row"><span>Subtotal</span><span>${money(totals.subtotal)}</span></div>
          ${totals.discount > 0 ? `<div class="summary-row" style="color:#16A34A;"><span>Discount</span><span>−${money(totals.discount)}</span></div>` : ""}
          <div class="summary-row"><span>Shipping</span><span>${totals.shipCost === 0 ? "Free" : money(totals.shipCost)}</span></div>
          <div class="summary-row"><span>Tax</span><span>${money(totals.tax)}</span></div>
          <div class="summary-row summary-total"><span>Total</span><span>${money(totals.total)}</span></div>
        </aside>
      </div>
    `;
    el.querySelector("#checkoutForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const orderId = "VL-" + Math.floor(100000 + Math.random() * 900000);
      const name = el.querySelector("#chkName").value.trim();
      state.cart = []; state.promo = null; safeSet("vl_cart", []); safeSet("vl_promo", null); updateHeaderBadges();
      el.innerHTML = `<div class="page-banner" style="justify-content:center;text-align:center;padding:56px 28px;">
        <div style="max-width:520px;">
          <div style="font-size:2.6rem;margin-bottom:10px;">🎉</div>
          <h1 style="margin-bottom:8px;">Order Confirmed!</h1>
          <p style="margin:0 auto 18px;">Thank you, <strong>${esc(name)}</strong>. Your receipt number is <strong>${orderId}</strong>.</p>
          <a class="btn btn-primary btn-lg" href="${navUrl("catalog")}">Continue Exploring 100 Books</a>
        </div>
      </div>`;
      showToast(`Order ${orderId} placed successfully!`);
    });
  }

  function renderAboutPage(el) {
    el.innerHTML = `
      <div class="page-banner">
        <div>
          <h1>Our Bookstore Story</h1>
          <p>A bright, modern online bookstore uniting 100 unique titles across 20 distinct categories—from Manga and Coding to Cookbooks, Engineering, and Fiction.</p>
        </div>
      </div>
      <div class="editorial-split" style="margin-bottom:36px;">
        <img src="${ASSETS.library}" alt="Velvet Leaf grand reading hall" />
        <div class="editorial-body">
          <h2>Built for Every Kind of Reader</h2>
          <p>Whether you are studying electrical circuits, learning Python automation, exploring Japanese manga, cooking a new dish, or unwinding with a horror thriller, every aisle at Velvet Leaf is thoughtfully stocked with zero filler.</p>
          <a class="btn btn-primary" href="${navUrl("catalog")}">Walk the Shelves →</a>
        </div>
      </div>
      <div class="genre-grid">
        <div class="genre-card"><span class="genre-dot" style="background:#2563EB;"></span><h3>20 Different Types</h3><p>Manga, Comics, Coding, Engineering, Cooking, Fitness, Horror, Romance, Kids & more.</p></div>
        <div class="genre-card"><span class="genre-dot" style="background:#059669;"></span><h3>100 Unique Authors</h3><p>Zero duplicate authors—every single book brings a fresh voice and perspective.</p></div>
        <div class="genre-card"><span class="genre-dot" style="background:#D97706;"></span><h3>Four Formats</h3><p>Switch effortlessly between Hardcover, Paperback, E-Book, and Audiobook.</p></div>
        <div class="genre-card"><span class="genre-dot" style="background:#7C3AED;"></span><h3>Fast Delivery</h3><p>Recycled book mailers, tracked shipping, and free delivery over $45.</p></div>
      </div>
    `;
  }

  function renderContactPage(el) {
    el.innerHTML = `
      <div class="page-banner">
        <div><h1>Contact & Reader Support</h1><p>Questions about an order, bulk academic pricing, or a special book request? Message our team directly.</p></div>
      </div>
      <div class="cart-layout">
        <form id="contactForm" style="background:var(--surface);border:1px solid var(--border);border-radius:16px;padding:28px;">
          <h3 style="font-family:var(--font-serif);margin:0 0 16px;">Send a Message</h3>
          <div class="form-grid">
            <div class="field"><label>Your Name</label><input required class="input" placeholder="Your full name" /></div>
            <div class="field"><label>Email</label><input type="email" required class="input" placeholder="you@example.com" /></div>
            <div class="field form-full"><label>Topic</label>
              <select class="select"><option>Order & Shipping Inquiry</option><option>Book Recommendation Request</option><option>Author Event / Book Club</option><option>Bulk & Institutional Orders</option></select>
            </div>
            <div class="field form-full"><label>Message</label><textarea required rows="4" class="textarea" placeholder="Tell us how our booksellers can help..."></textarea></div>
            <div class="form-full"><button type="submit" class="btn btn-primary btn-lg">Send Message</button></div>
          </div>
        </form>
        <div class="summary-card">
          <h3 style="font-family:var(--font-serif);margin:0 0 12px;">Visit Our Flagship</h3>
          <p style="font-size:0.9rem;color:var(--ink-muted);margin:0 0 14px;">214 Elmwood Terrace, Literary Quarter<br/>Open Daily: 9:00 AM – 10:00 PM</p>
          <p style="font-size:0.9rem;margin:0 0 6px;"><strong>Email:</strong> hello@velvetleafbooks.example</p>
          <p style="font-size:0.9rem;margin:0;"><strong>Reader Desk:</strong> +1 (555) 019-4820</p>
        </div>
      </div>
      <section class="section">
        <h2 class="section-title" style="margin-bottom:18px;">Frequently Asked Questions</h2>
        ${FAQS.map(([q, a], idx) => `<div class="faq-item ${idx === 0 ? "open" : ""}">
          <button class="faq-q" data-faq="${idx}"><span>${esc(q)}</span><span>+</span></button>
          <div class="faq-a">${esc(a)}</div>
        </div>`).join("")}
      </section>
    `;
    el.querySelector("#contactForm").addEventListener("submit", (e) => {
      e.preventDefault(); e.target.reset(); showToast("Message received! Our booksellers will reply within 24 hours.");
    });
    el.querySelectorAll("[data-faq]").forEach((btn) =>
      btn.addEventListener("click", () => btn.closest(".faq-item").classList.toggle("open"))
    );
  }

  function getCurrentRoute() {
    if (IS_SPA) {
      const raw = (window.location.hash || "#home").slice(1);
      const [pagePart, queryPart] = raw.split("?");
      const params = {};
      if (queryPart) new URLSearchParams(queryPart).forEach((v, k) => (params[k] = v));
      return { page: pagePart || "home", params };
    }
    const page = document.body.dataset.page || "home";
    const params = {};
    new URLSearchParams(window.location.search).forEach((v, k) => (params[k] = v));
    return { page, params };
  }

  function rerenderCurrentPage() {
    const { page, params } = getCurrentRoute();
    renderChrome(page);
    const main = document.getElementById("pageMain");
    if (!main) return;
    delete main.dataset.initialized;
    const map = {
      home: renderHomePage, catalog: renderCatalogPage, categories: renderCategoriesPage,
      book: renderBookDetailPage, authors: renderAuthorsPage, deals: renderDealsPage,
      wishlist: renderWishlistPage, cart: renderCartPage, checkout: renderCheckoutPage,
      about: renderAboutPage, contact: renderContactPage,
    };
    (map[page] || renderHomePage)(main, params);
  }

  document.addEventListener("click", (e) => {
    const target = e.target.closest("[data-action], #openSearchBtn, #themeToggleBtn, #mobileMenuBtn");
    if (!target) return;
    if (target.id === "openSearchBtn") return openSearchModal();
    if (target.id === "themeToggleBtn") {
      state.theme = state.theme === "dark" ? "light" : "dark";
      safeSet("vl_theme", state.theme);
      applyTheme();
      target.textContent = state.theme === "dark" ? "☀️" : "🌙";
      return;
    }
    if (target.id === "mobileMenuBtn") {
      const d = document.getElementById("mobileDrawer");
      if (d) d.classList.toggle("open");
      return;
    }
    const action = target.dataset.action;
    if (action === "add-cart") return addToCart(target.dataset.id, "Hardcover", 1);
    if (action === "wish") return toggleWishlist(target.dataset.id);
    if (action === "open-book") return goTo("book", { id: target.dataset.id });
    if (action === "quick-open") {
      const modal = document.getElementById("searchModal");
      if (modal) modal.classList.remove("open");
      return goTo("book", { id: target.dataset.id });
    }
  });

  document.addEventListener("submit", (e) => {
    if (e.target && e.target.id === "footerNewsletterForm") {
      e.preventDefault(); e.target.reset(); showToast("Subscribed to the Velvet Leaf Reading Dispatch!");
    }
  });

  if (IS_SPA) window.addEventListener("hashchange", rerenderCurrentPage);
  applyTheme();
  rerenderCurrentPage();
})();
