/* ==========================================================================
   MODERN SANGAM STUDIO — Shared Multi-Page Layout & Interactive Engine
   Injects consistent header (with real umbrella logo), footer, drawers,
   lightbox, live Patna IST status, and smooth page transitions.
   ========================================================================== */

(() => {
  "use strict";

  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const formatINR = (num) => "₹" + Number(num || 0).toLocaleString("en-IN");
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const pageId = document.body.dataset.page || "home";

  const state = {
    catalogCategory: "all",
    galleryCategory: "all",
    bag: JSON.parse(localStorage.getItem("mss_min_bag") || "[]"),
    selectedItemId: null,
    activeGalleryList: [],
    activePhotoIdx: -1
  };

  /* ---------- Live Patna IST Studio Open/Closed Status ---------- */
  function getPatnaStatus() {
    const now = new Date();
    const utcMs = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utcMs + 5.5 * 3600000);
    const day = ist.getDay(); // 0=Sun..6=Sat
    const hour = ist.getHours() + ist.getMinutes() / 60;
    const row = window.HOURS_TABLE.find((h) => h.dayIndex === day);

    if (row && row.open !== null && hour >= row.open && hour < row.close) {
      const closeStr = row.close === 20 ? "8:00 PM" : "9:00 PM";
      return { open: true, day, text: `Open Now · Until ${closeStr} IST` };
    }
    if (day === 0) {
      return { open: false, day, text: "Closed Today · Opens Mon 10:00 AM" };
    }
    return { open: false, day, text: "Closed Now · Verify Hours" };
  }

  /* ---------- Inject Shared Chrome (Utility Bar, Header, Footer, Overlays) ---------- */
  function injectSharedChrome() {
    const S = window.STUDIO_INFO;
    const status = getPatnaStatus();

    // Scroll progress & grain & transition veil
    document.body.insertAdjacentHTML(
      "afterbegin",
      `
      <div class="grain-overlay" aria-hidden="true"></div>
      <div class="scroll-progress" id="scrollProgress" aria-hidden="true"></div>
      <div class="page-veil" id="pageVeil" aria-hidden="true">
        <div class="page-veil-mark">
          <span class="page-veil-badge"><img src="${S.logoMark}" alt="" /></span>
          <span>Modern Sangam Studio</span>
        </div>
      </div>

      <div class="utility-bar">
        <div class="utility-inner">
          <div>
            <span class="status-dot ${status.open ? "is-open" : "is-closed"}"></span>
            <span>${status.text}</span>
          </div>
          <div class="utility-links">
            <a href="tel:+916202103835">${S.phoneDisplay}</a>
            <a href="mailto:${S.email}">${S.email}</a>
            <a href="${S.googleMapsUrl}" target="_blank" rel="noopener">5.0 ★ (${S.gmapsReviews})</a>
          </div>
        </div>
      </div>

      <header class="site-header" id="siteHeader">
        <div class="nav-inner">
          <a href="index.html" class="brand" aria-label="Modern Sangam Studio Home">
            <span class="brand-logo-chip"><img src="${S.logoMark}" alt="Modern Sangam Studio umbrella logo" /></span>
            <span class="brand-text">
              <span class="brand-name">Modern Sangam Studio</span>
              <span class="brand-sub">Wedding Photography &amp; Films</span>
            </span>
          </a>

          <nav class="nav-links" aria-label="Primary Navigation">
            ${window.NAV_ITEMS.map(
              (n) => `<a href="${n.href}" class="nav-link ${n.id === pageId ? "active" : ""}">${n.label}</a>`
            ).join("")}
          </nav>

          <div class="nav-actions">
            <a href="contact.html" class="nav-cta-btn ${pageId === "contact" ? "active" : ""}">
              <span class="status-dot ${status.open ? "is-open" : "is-closed"}" aria-hidden="true"></span>
              <span>Book a Shoot</span>
            </a>
            <button type="button" class="bag-trigger" id="bagTrigger" aria-label="Open inquiry list">
              <span class="bag-label">List</span>
              <span class="bag-count" id="bagCount">0</span>
            </button>
            <button type="button" class="menu-toggle" id="menuToggle" aria-label="Toggle Menu" aria-expanded="false">
              <span></span><span></span>
            </button>
          </div>
        </div>
      </header>

      <nav class="pages-strip" aria-label="All Pages Strip">
        <div class="pages-strip-inner">
          ${window.NAV_ITEMS.map(
            (n) => `<a href="${n.href}" class="strip-link ${n.id === pageId ? "active" : ""}">${n.label}</a>`
          ).join("")}
          <a href="contact.html" class="strip-link ${pageId === "contact" ? "active" : ""}">Book</a>
        </div>
      </nav>

      <div class="mobile-nav" id="mobileNav" aria-hidden="true">
        ${window.NAV_ITEMS.map(
          (n) => `<a href="${n.href}" class="${n.id === pageId ? "active" : ""}">${n.label}</a>`
        ).join("")}
        <a href="contact.html" class="${pageId === "contact" ? "active" : ""}">Book a Shoot</a>
      </div>
      `
    );

    // Footer + Floating WhatsApp + Drawers + Lightbox
    document.body.insertAdjacentHTML(
      "beforeend",
      `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-top">
            <div class="footer-col">
              <div class="footer-logo-box">
                <img src="${S.logoMark}" alt="Modern Sangam Studio umbrella mark" />
                <div>
                  <div class="footer-logo-title">Modern Sangam Studio</div>
                  <div class="footer-logo-sub">${S.hindiName} · Patna</div>
                </div>
              </div>
              <p style="max-width:320px;">${S.category} on Ashiana–Digha Road, Patna. Rated ${S.rating}★ across ${S.reviewsRange} reviews.</p>
            </div>
            <div class="footer-col">
              <h4>Pages</h4>
              <a href="index.html">Home</a>
              <a href="catalog.html">Catalog &amp; Pricing</a>
              <a href="gallery.html">Photo Gallery</a>
              <a href="films.html">YouTube Films</a>
            </div>
            <div class="footer-col">
              <h4>Studio</h4>
              <a href="about.html">About &amp; FAQ</a>
              <a href="reviews.html">Client Reviews (${S.rating}★)</a>
              <a href="maps.html">Maps &amp; Directions</a>
              <a href="contact.html">Book &amp; Quote</a>
            </div>
            <div class="footer-col">
              <h4>Contact</h4>
              <a href="tel:+916202103835">${S.phoneDisplay}</a>
              <a href="tel:+917488021159">${S.phoneSecondary}</a>
              <a href="mailto:${S.email}">${S.email}</a>
              <p>Mon 10–8 · Tue–Sat 10–9 · Sun Closed</p>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ${new Date().getFullYear()} Modern Sangam Studio (${S.hindiName}) · Patna</span>
            <span>Real Studio Media &amp; Verified Public Listings</span>
          </div>
        </div>
      </footer>

      <a class="fab-whatsapp" href="https://wa.me/${S.phoneRaw}?text=${encodeURIComponent("Hello Modern Sangam Studio, I would like to inquire about photography & videography booking.")}" target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <span>WhatsApp</span> ↗
      </a>

      <div class="backdrop" id="backdrop"></div>

      <aside class="drawer" id="detailDrawer" aria-hidden="true" aria-label="Service details">
        <div class="drawer-header">
          <span class="eyebrow" id="detailEyebrow">Service Detail</span>
          <button type="button" class="drawer-close" id="detailClose" aria-label="Close">×</button>
        </div>
        <div class="drawer-body" id="detailBody"></div>
        <div class="drawer-footer">
          <div>
            <div class="price-lbl" id="detailPriceNote">Indicative Pricing</div>
            <div class="price-val" id="detailPrice">Ask for Quote</div>
          </div>
          <button type="button" class="btn-primary" id="detailAddBtn">Add to List</button>
        </div>
      </aside>

      <aside class="drawer" id="bagDrawer" aria-hidden="true" aria-label="Inquiry list">
        <div class="drawer-header">
          <span class="eyebrow">Inquiry List</span>
          <button type="button" class="drawer-close" id="bagClose" aria-label="Close">×</button>
        </div>
        <div class="drawer-body" id="bagBody"></div>
        <div class="drawer-footer">
          <div>
            <div class="price-lbl">Indicative Estimate</div>
            <div class="price-val" id="bagTotal">₹0</div>
          </div>
          <a href="contact.html" class="btn-primary">Proceed to Book ↗</a>
        </div>
      </aside>

      <div class="lightbox" id="lightbox" aria-hidden="true" role="dialog" aria-label="Media preview">
        <div class="lightbox-card">
          <div class="lightbox-media" id="lightboxMedia"></div>
          <div class="lightbox-info">
            <div>
              <div class="eyebrow" id="lightboxKind" style="margin-bottom:6px;">Media</div>
              <h3 class="display-md" id="lightboxTitle">Title</h3>
            </div>
            <div style="display:flex;gap:10px;align-items:center;">
              <a id="lightboxLink" href="#" target="_blank" rel="noopener" class="btn-primary" style="display:none;">Open on YouTube ↗</a>
              <button type="button" class="drawer-close" id="lightboxClose" aria-label="Close">×</button>
            </div>
          </div>
        </div>
      </div>

      <div class="toast" id="toast" role="status" aria-live="polite"></div>
      `
    );
  }

  /* ---------- Page Transition Veil ---------- */
  function initPageVeil() {
    const veil = $("#pageVeil");
    if (!veil) return;
    requestAnimationFrame(() => setTimeout(() => veil.classList.add("is-ready"), 40));

    if (prefersReducedMotion) return;
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a) return;
      const href = a.getAttribute("href");
      if (
        !href ||
        href.startsWith("#") ||
        href.startsWith("http") ||
        href.startsWith("tel:") ||
        href.startsWith("mailto:") ||
        a.target === "_blank" ||
        e.metaKey ||
        e.ctrlKey ||
        e.shiftKey
      ) {
        return;
      }
      e.preventDefault();
      veil.classList.remove("is-ready");
      veil.classList.add("is-leaving");
      setTimeout(() => { window.location.href = href; }, 240);
    });
  }

  /* ---------- Scroll Progress & Reveals ---------- */
  function initScroll() {
    const bar = $("#scrollProgress");
    const update = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();

    const targets = $$("[data-reveal]");
    if (!targets.length) return;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const revealVisible = () => {
      targets.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < window.innerHeight * 0.98) {
          el.classList.add("is-visible");
        }
      });
    };
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("is-visible");
            obs.unobserve(en.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 60px 0px" }
    );
    targets.forEach((el) => obs.observe(el));
    window.addEventListener("scroll", revealVisible, { passive: true });
    setTimeout(revealVisible, 160);
  }

  /* ---------- Mobile Nav ---------- */
  function initMobileNav() {
    const toggle = $("#menuToggle");
    const nav = $("#mobileNav");
    if (!toggle || !nav) return;
    const close = () => {
      toggle.classList.remove("open");
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      nav.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.classList.toggle("open", open);
      toggle.setAttribute("aria-expanded", String(open));
      nav.setAttribute("aria-hidden", String(!open));
      document.body.classList.toggle("modal-open", open);
    });
    $$("a", nav).forEach((a) => a.addEventListener("click", close));
  }

  /* ---------- Catalog Builder (Home Preview or Full Catalog Page) ---------- */
  function cardHTML(item) {
    return `
      <article class="catalog-card">
        <div class="catalog-media" data-open-detail="${item.id}">
          <img src="${item.image}" alt="${item.title} — Modern Sangam Studio" style="object-position:${item.imagePos || "center 20%"};" loading="lazy" />
          <span class="chip-index">No. ${item.index}</span>
        </div>
        <div class="catalog-body">
          <div class="catalog-kicker">
            <span>${item.categoryLabel}</span>
            <span style="color:var(--ink-muted);">${item.minPrice ? "Indicative" : "Custom"}</span>
          </div>
          <h3 class="catalog-title">${item.title}</h3>
          <p class="catalog-sub">${item.subtitle}</p>
          <div class="catalog-footer">
            <div>
              <div class="price-lbl">${item.minPrice ? "Justdial Range" : "Pricing"}</div>
              <div class="price-val">${item.priceLabel}</div>
            </div>
            <div class="card-actions">
              <button type="button" class="btn-card" data-open-detail="${item.id}">Details</button>
              <button type="button" class="btn-card btn-card--add" data-quick-add="${item.id}">+ List</button>
            </div>
          </div>
        </div>
      </article>`;
  }

  function initCatalog() {
    const preview = $("#homeCatalogPreview");
    if (preview) {
      preview.innerHTML = window.CATALOG_ITEMS.slice(0, 4).map(cardHTML).join("");
    }

    const fullGrid = $("#catalogGrid");
    const filterHost = $("#catalogFilters");
    const countEl = $("#catalogCount");
    if (!fullGrid) return;

    const render = (animate = false) => {
      const items =
        state.catalogCategory === "all"
          ? window.CATALOG_ITEMS
          : window.CATALOG_ITEMS.filter((i) => i.category === state.catalogCategory);
      if (countEl) countEl.textContent = `${items.length} ${items.length === 1 ? "Service" : "Services"}`;

      const paint = () => {
        fullGrid.innerHTML = items.map(cardHTML).join("");
      };
      if (animate && !prefersReducedMotion) {
        $$(".catalog-card", fullGrid).forEach((c) => c.classList.add("is-filtering-out"));
        setTimeout(paint, 170);
      } else {
        paint();
      }
    };

    if (filterHost) {
      filterHost.innerHTML = window.CATALOG_CATEGORIES.map(
        (c) => `<button type="button" class="filter-btn ${c.id === "all" ? "active" : ""}" data-cat="${c.id}">${c.label}</button>`
      ).join("");
      filterHost.addEventListener("click", (e) => {
        const b = e.target.closest("[data-cat]");
        if (!b || b.dataset.cat === state.catalogCategory) return;
        state.catalogCategory = b.dataset.cat;
        $$(".filter-btn", filterHost).forEach((x) => x.classList.toggle("active", x === b));
        render(true);
      });
    }
    render(false);

    const tableBody = $("#rateTableBody");
    if (tableBody) {
      tableBody.innerHTML = window.CATALOG_ITEMS.map(
        (i) => `
        <tr>
          <td><strong>${i.title}</strong><div class="muted" style="font-size:12.5px;">${i.subtitle}</div></td>
          <td class="mono" style="font-size:10px;text-transform:uppercase;color:var(--ochre);">${i.categoryLabel}</td>
          <td class="price-cell">${i.priceLabel}</td>
          <td><button type="button" class="btn-card btn-card--add" data-quick-add="${i.id}">+ Add</button></td>
        </tr>`
      ).join("");
    }
  }

  /* ---------- Gallery Builder ---------- */
  function initGallery() {
    const homeGal = $("#homeGalleryPreview");
    if (homeGal && window.HOME_GALLERY_PREVIEW) {
      homeGal.innerHTML = window.HOME_GALLERY_PREVIEW.map(
        (p, i) => `
        <figure class="gallery-tile" data-g-src="${p.src}" data-g-cap="${p.caption}" data-g-source="${p.source}" data-g-idx="${i}">
          <div class="gallery-tile-img"><img src="${p.src}" alt="${p.caption}" style="object-position:${p.pos};" loading="lazy" /></div>
          <figcaption class="gallery-tile-meta"><span>${p.caption}</span><span>${p.source}</span></figcaption>
        </figure>`
      ).join("");
      state.activeGalleryList = window.HOME_GALLERY_PREVIEW;
    }

    const grid = $("#galleryGrid");
    const filterHost = $("#galleryFilters");
    const countEl = $("#galleryCount");
    if (!grid) return;

    const render = () => {
      const list =
        state.galleryCategory === "all"
          ? window.REAL_GALLERY
          : window.REAL_GALLERY.filter((p) => p.category === state.galleryCategory);
      state.activeGalleryList = list;
      if (countEl) countEl.textContent = `${list.length} Photographs`;
      grid.innerHTML = list
        .map(
          (p, i) => `
        <figure class="gallery-tile" data-g-src="${p.src}" data-g-cap="${p.caption}" data-g-source="${p.source}" data-g-idx="${i}">
          <div class="gallery-tile-img"><img src="${p.src}" alt="${p.caption}" style="object-position:${p.pos};" loading="lazy" /></div>
          <figcaption class="gallery-tile-meta"><span>${p.caption}</span><span>${p.source}</span></figcaption>
        </figure>`
        )
        .join("");
    };

    if (filterHost) {
      filterHost.innerHTML = window.GALLERY_CATEGORIES.map(
        (c) => `<button type="button" class="filter-btn ${c.id === "all" ? "active" : ""}" data-gcat="${c.id}">${c.label}</button>`
      ).join("");
      filterHost.addEventListener("click", (e) => {
        const b = e.target.closest("[data-gcat]");
        if (!b || b.dataset.gcat === state.galleryCategory) return;
        state.galleryCategory = b.dataset.gcat;
        $$(".filter-btn", filterHost).forEach((x) => x.classList.toggle("active", x === b));
        render();
      });
    }
    render();
  }

  /* ---------- Films Builder ---------- */
  function initFilms() {
    const grid = $("#filmsGrid");
    if (grid) {
      grid.innerHTML = window.FEATURED_FILMS.map(
        (f, i) => `
        <article class="film-card" data-open-film="${i}">
          <div class="film-thumb">
            <img src="${f.image}" alt="${f.title}" loading="lazy" />
            <div class="film-play"><div class="film-play-btn">▶</div></div>
          </div>
          <div class="film-meta">
            <div class="film-kind"><span>${f.kind}</span><span>${f.duration}</span></div>
            <h3 class="film-title">${f.title}</h3>
          </div>
        </article>`
      ).join("");
    }

    const uploads = $("#uploadsDirectory");
    if (uploads) {
      uploads.innerHTML = window.MORE_YOUTUBE_VIDEOS.map(
        (v) => `
        <a href="${v.url}" target="_blank" rel="noopener" class="upload-row">
          <span class="upload-title">${v.title}</span>
          <span class="upload-tag">${v.type}</span>
          <span class="mono" style="font-size:11px;color:var(--ink-muted);">${v.meta}</span>
          <span class="mono" style="font-size:10px;color:var(--ochre);">WATCH ↗</span>
        </a>`
      ).join("");
    }
  }

  /* ---------- FAQ Accordion ---------- */
  function initFaq() {
    const host = $("#faqList");
    if (!host) return;
    host.innerHTML = window.FAQS.map(
      (f, i) => `
      <div class="faq-item ${i === 0 ? "open" : ""}">
        <button type="button" class="faq-q"><span>${f.q}</span><span class="faq-icon">+</span></button>
        <div class="faq-a" style="${i === 0 ? "max-height:220px;" : ""}"><div class="faq-a-inner">${f.a}</div></div>
      </div>`
    ).join("");

    host.addEventListener("click", (e) => {
      const btn = e.target.closest(".faq-q");
      if (!btn) return;
      const item = btn.parentElement;
      const panel = $(".faq-a", item);
      const isOpen = item.classList.toggle("open");
      panel.style.maxHeight = isOpen ? panel.scrollHeight + "px" : "0";
    });
  }

  /* ---------- Hours Table (Maps Page) ---------- */
  function initHours() {
    const host = $("#hoursTable");
    if (!host) return;
    const { day } = getPatnaStatus();
    host.innerHTML = window.HOURS_TABLE.map(
      (h) => `
      <div class="hours-row ${h.dayIndex === day ? "is-today" : ""}">
        <span>${h.day}${h.dayIndex === day ? ' <span class="mono" style="font-size:9px;color:var(--ochre);margin-left:8px;">TODAY</span>' : ""}</span>
        <span class="mono" style="font-size:12px;">${h.label}</span>
      </div>`
    ).join("");

    const badge = $("#mapsLiveStatus");
    if (badge) {
      const st = getPatnaStatus();
      badge.innerHTML = `<span class="status-dot ${st.open ? "is-open" : "is-closed"}"></span>${st.text}`;
    }
  }

  /* ---------- Bag / Inquiry List & Contact Page Summary ---------- */
  function computeBagRange() {
    let min = 0, max = 0, hasQuotes = false;
    state.bag.forEach((b) => {
      if (b.minPrice && b.maxPrice) { min += b.minPrice; max += b.maxPrice; }
      else hasQuotes = true;
    });
    if (!state.bag.length) return "₹0";
    if (!min && hasQuotes) return "Quote on Request";
    const r = `${formatINR(min)} – ${formatINR(max)}`;
    return hasQuotes ? `${r} + Quote` : r;
  }

  function saveBag() { localStorage.setItem("mss_min_bag", JSON.stringify(state.bag)); }

  function addToBag(itemId) {
    const item = window.CATALOG_ITEMS.find((i) => i.id === itemId);
    if (!item) return;
    if (state.bag.some((b) => b.id === item.id)) {
      showToast(`${item.title} already in list`);
      return;
    }
    state.bag.push({ id: item.id, title: item.title, priceLabel: item.priceLabel, minPrice: item.minPrice, maxPrice: item.maxPrice, image: item.image });
    saveBag();
    updateBagUI(true);
    showToast(`Added ${item.title}`);
  }

  function removeFromBag(id) {
    state.bag = state.bag.filter((b) => b.id !== id);
    saveBag();
    updateBagUI(false);
  }

  function updateBagUI(bump = false) {
    const countEl = $("#bagCount");
    const totalEl = $("#bagTotal");
    const body = $("#bagBody");
    if (countEl) {
      countEl.textContent = String(state.bag.length);
      if (bump) { countEl.classList.remove("bump"); void countEl.offsetWidth; countEl.classList.add("bump"); setTimeout(() => countEl.classList.remove("bump"), 350); }
    }
    if (totalEl) totalEl.textContent = computeBagRange();

    const html = state.bag.length
      ? state.bag
          .map(
            (b) => `
          <div class="bag-item">
            <img src="${b.image}" alt="${b.title}" />
            <div>
              <div style="font-family:var(--font-display);font-size:20px;line-height:1.15;">${b.title}</div>
              <div class="mono" style="font-size:9.5px;color:var(--ochre);margin-top:3px;">${b.priceLabel}</div>
            </div>
            <button type="button" class="drawer-close" data-remove-id="${b.id}" style="width:30px;height:30px;font-size:14px;" aria-label="Remove">×</button>
          </div>`
          )
          .join("")
      : `<div style="text-align:center;padding:38px 12px;"><div class="display-md" style="margin-bottom:8px;">List is empty.</div><p class="muted" style="font-size:13.5px;margin:0 0 18px;">Add services from the catalog to estimate your package range.</p><a href="catalog.html" class="btn-ghost">Open Catalog</a></div>`;

    if (body) body.innerHTML = html;

    // Also mirror live summary on contact.html
    const contactList = $("#contactBagSummary");
    if (contactList) {
      contactList.innerHTML = state.bag.length
        ? `${html}<div style="display:flex;justify-content:space-between;align-items:center;padding-top:16px;font-family:var(--font-mono);font-size:11px;text-transform:uppercase;"><span>Indicative Range</span><strong style="font-family:var(--font-display);font-size:22px;color:var(--ink);">${computeBagRange()}</strong></div>`
        : `<p class="muted" style="font-size:13.5px;margin:0;">No catalog services added yet. Pick one in the dropdown or <a href="catalog.html" style="color:var(--ochre-deep);text-decoration:underline;">browse the catalog</a>.</p>`;
    }
  }

  /* ---------- Overlays ---------- */
  function closeAll() {
    [$("#detailDrawer"), $("#bagDrawer"), $("#lightbox")].forEach((el) => {
      if (el) { el.classList.remove("open"); el.setAttribute("aria-hidden", "true"); }
    });
    const media = $("#lightboxMedia");
    if (media) media.innerHTML = "";
    $("#backdrop")?.classList.remove("open");
    document.body.classList.remove("modal-open");
    state.activePhotoIdx = -1;
  }

  function openDetail(itemId) {
    const item = window.CATALOG_ITEMS.find((i) => i.id === itemId);
    if (!item) return;
    state.selectedItemId = item.id;
    $("#detailEyebrow").textContent = `No. ${item.index} · ${item.categoryLabel}`;
    $("#detailPriceNote").textContent = item.priceNote;
    $("#detailPrice").textContent = item.priceLabel;
    $("#detailBody").innerHTML = `
      <img class="drawer-hero-img" src="${item.image}" alt="${item.title}" style="object-position:${item.imagePos || "center 20%"};" />
      <h2 class="display-md" style="margin-bottom:10px;">${item.title}</h2>
      <p class="muted" style="font-size:14.5px;margin:0 0 20px;">${item.description}</p>
      <div class="eyebrow">Service Scope</div>
      <ul class="highlights-list">${item.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>`;
    closeAll();
    $("#backdrop").classList.add("open");
    $("#detailDrawer").classList.add("open");
    $("#detailDrawer").setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function openPhoto(src, cap, source, idx = -1) {
    closeAll();
    state.activePhotoIdx = idx;
    $("#lightboxMedia").innerHTML = `<img src="${src}" alt="${cap}" />`;
    $("#lightboxKind").textContent = source || "Studio Photo";
    $("#lightboxTitle").textContent = cap;
    const lnk = $("#lightboxLink");
    if (lnk) lnk.style.display = "none";
    $("#lightbox").classList.add("open");
    $("#lightbox").setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  function openFilm(idx) {
    const f = window.FEATURED_FILMS[idx];
    if (!f) return;
    closeAll();
    if (f.localSrc) {
      $("#lightboxMedia").innerHTML = `<video src="${f.localSrc}" poster="${f.image}" controls autoplay playsinline style="display:block;width:100%;max-height:70vh;background:#111;"></video>`;
      $("#lightboxKind").textContent = `${f.kind} · ${f.duration}`;
      $("#lightboxTitle").textContent = f.title;
      const lnk = $("#lightboxLink");
      if (lnk) lnk.style.display = "none";
    } else {
      $("#lightboxMedia").innerHTML = `<iframe src="https://www.youtube.com/embed/${f.videoId}?autoplay=1&rel=0" title="${f.title}" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
      $("#lightboxKind").textContent = `${f.kind} · ${f.duration} · YouTube`;
      $("#lightboxTitle").textContent = f.title;
      const lnk = $("#lightboxLink");
      if (lnk) { lnk.href = f.youtubeUrl; lnk.style.display = "inline-flex"; }
    }
    $("#lightbox").classList.add("open");
    $("#lightbox").setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
  }

  /* ---------- Contact Form ---------- */
  function initContactForm() {
    const form = $("#bookingForm");
    if (!form) return;
    const status = $("#formStatus");
    const buildMsg = () => {
      const lines = state.bag.length
        ? state.bag.map((b) => `• ${b.title} (${b.priceLabel})`).join("\n")
        : `• ${form.type.value}`;
      return [
        "Hello Modern Sangam Studio,",
        "I would like to inquire about booking:",
        "",
        `Name: ${form.name.value.trim()}`,
        `Phone: ${form.phone.value.trim()}`,
        `Event Date: ${form.date.value || "TBD"}`,
        form.notes.value.trim() ? `Venue / Details: ${form.notes.value.trim()}` : null,
        "",
        "Selected Services:",
        lines,
        state.bag.length ? `Indicative Range: ${computeBagRange()}` : null
      ].filter((l) => l !== null).join("\n");
    };

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      window.open(`https://wa.me/${window.STUDIO_INFO.phoneRaw}?text=${encodeURIComponent(buildMsg())}`, "_blank", "noopener");
      status.textContent = "WhatsApp opened with your booking brief.";
      showToast("WhatsApp brief ready");
    });

    $("#emailBtn")?.addEventListener("click", () => {
      window.location.href = `mailto:${window.STUDIO_INFO.email}?subject=${encodeURIComponent("Booking Inquiry — Modern Sangam Studio")}&body=${encodeURIComponent(buildMsg())}`;
      status.textContent = "Opening email app addressed to modernsangamstudio@gmail.com.";
    });

    $("#copyBriefBtn")?.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(buildMsg());
        status.textContent = "Inquiry brief copied to clipboard.";
        showToast("Brief copied");
      } catch {
        status.textContent = "Copy unavailable — use WhatsApp or Email.";
      }
    });
  }

  /* ---------- Copy Helpers (Maps Page) ---------- */
  function initCopyButtons() {
    document.addEventListener("click", async (e) => {
      const btn = e.target.closest("[data-copy-text]");
      if (!btn) return;
      try {
        await navigator.clipboard.writeText(btn.dataset.copyText);
        showToast(btn.dataset.copyLabel || "Copied");
      } catch {
        showToast("Copy unavailable");
      }
    });
  }

  /* ---------- Toast ---------- */
  let tTimer = null;
  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(tTimer);
    tTimer = setTimeout(() => el.classList.remove("show"), 2300);
  }

  /* ---------- Global Delegated Events ---------- */
  function initEvents() {
    document.addEventListener("click", (e) => {
      const det = e.target.closest("[data-open-detail]");
      if (det) return openDetail(det.dataset.openDetail);
      const add = e.target.closest("[data-quick-add]");
      if (add) return addToBag(add.dataset.quickAdd);
      const rm = e.target.closest("[data-remove-id]");
      if (rm) return removeFromBag(rm.dataset.removeId);
      const gTile = e.target.closest("[data-g-src]");
      if (gTile) return openPhoto(gTile.dataset.gSrc, gTile.dataset.gCap, gTile.dataset.gSource, Number(gTile.dataset.gIdx ?? -1));
      const film = e.target.closest("[data-open-film]");
      if (film) return openFilm(Number(film.dataset.openFilm));
    });

    $("#detailAddBtn")?.addEventListener("click", () => {
      if (state.selectedItemId) { addToBag(state.selectedItemId); closeAll(); }
    });
    $("#bagTrigger")?.addEventListener("click", () => {
      updateBagUI(false);
      closeAll();
      $("#backdrop").classList.add("open");
      $("#bagDrawer").classList.add("open");
      $("#bagDrawer").setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    });
    $("#detailClose")?.addEventListener("click", closeAll);
    $("#bagClose")?.addEventListener("click", closeAll);
    $("#lightboxClose")?.addEventListener("click", closeAll);
    $("#backdrop")?.addEventListener("click", closeAll);
    $("#lightbox")?.addEventListener("click", (e) => { if (e.target === $("#lightbox")) closeAll(); });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
      if ($("#lightbox")?.classList.contains("open") && state.activePhotoIdx >= 0 && state.activeGalleryList.length) {
        const list = state.activeGalleryList;
        if (e.key === "ArrowRight") {
          const n = (state.activePhotoIdx + 1) % list.length;
          openPhoto(list[n].src, list[n].caption, list[n].source, n);
        }
        if (e.key === "ArrowLeft") {
          const p = (state.activePhotoIdx - 1 + list.length) % list.length;
          openPhoto(list[p].src, list[p].caption, list[p].source, p);
        }
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    injectSharedChrome();
    initPageVeil();
    initScroll();
    initMobileNav();
    initCatalog();
    initGallery();
    initFilms();
    initFaq();
    initHours();
    initContactForm();
    initCopyButtons();
    updateBagUI(false);
    initEvents();
  });
})();
