/**
 * cloudStr — Featured Content (admin-managed)
 * ----------------------------------------------
 * Best/New Products animated slider + Models collage. Both are
 * edited from admin.html and persisted in localStorage, same
 * per-browser pattern already used for the age gate and cart.
 */

const BEST_KEY = "cs_best_products";
const MODELS_KEY = "cs_models";
const HERO_KEY = "cs_hero_banners";

const DEFAULT_MODELS = [
  {
    id: "m1",
    name: "Studio Look 1",
    image: "https://images.unsplash.com/photo-1622037022824-0c71d511ef3c?q=80&w=800&auto=format&fit=crop",
    caption: "Aero LUXE series"
  },
  {
    id: "m2",
    name: "Studio Look 2",
    image: "https://images.unsplash.com/photo-1605648916361-9bc12ad6a569?q=80&w=800&auto=format&fit=crop",
    caption: "Pod Devices lineup"
  },
  {
    id: "m3",
    name: "Studio Look 3",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=800&auto=format&fit=crop",
    caption: "Disposables in hand"
  },
  {
    id: "m4",
    name: "Studio Look 4",
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=900&auto=format&fit=crop",
    caption: "New drop preview"
  }
];

const DEFAULT_HERO_BANNERS = [
  {
    id: "h1",
    image: "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?q=80&w=900&auto=format&fit=crop",
    alt: "Nic salt bottles with tobacco leaf styling"
  },
  {
    id: "h2",
    image: "https://images.unsplash.com/photo-1585386959984-a4155224a1ad?q=80&w=900&auto=format&fit=crop",
    alt: "Disposable device with cyan lighting"
  },
  {
    id: "h3",
    image: "https://images.unsplash.com/photo-1620288627223-53302f4e8c74?q=80&w=900&auto=format&fit=crop",
    alt: "Pod device kit on a display stand"
  }
];

/* ----- Hero banners (admin-managed) ---- */

function getHeroBanners() {
  const raw = localStorage.getItem(HERO_KEY);
  if (raw === null) return DEFAULT_HERO_BANNERS.slice();
  try {
    return JSON.parse(raw) || [];
  } catch (e) {
    console.warn("[cloudStr] Failed to parse hero banners:", e);
    return [];
  }
}

function saveHeroBanners(banners) {
  try {
    localStorage.setItem(HERO_KEY, JSON.stringify(banners));
  } catch (e) {
    console.warn("[cloudStr] Failed to save hero banners:", e);
  }
}

/**
 * Renders hero slides and starts auto-play animation:
 * - smooth scroll-snap advance
 * - active slide scale + Ken Burns zoom on image
 * - progress dots + prev/next controls
 * - pauses on hover / focus / reduced-motion
 */
function renderHeroBanners(trackId) {
  const el = document.getElementById(trackId);
  if (!el) return;

  const carousel = el.closest(".hero-carousel");
  const banners = getHeroBanners();

  if (!banners.length) {
    if (carousel) carousel.style.display = "none";
    return;
  }

  if (carousel) carousel.style.display = "";

  el.innerHTML = banners
    .map((b, i) => {
      const loadingAttr = i === 0 ? "eager" : "lazy";
      const altText = b.alt || "";
      return `<div class="hero-slide">
        <img src="${b.image}" alt="${altText}" loading="${loadingAttr}" decoding="async">
        <div class="hero-copy">
          <span class="hero-eyebrow">CLOUDSTR / SELECTED COLLECTION</span>
          <h1>MAKE YOUR<br><em>OWN STATEMENT.</em></h1>
          <a class="hero-cta" href="shop.html">EXPLORE COLLECTION <span aria-hidden="true">↗</span></a>
        </div>
        <span class="hero-index">0${i + 1} <i>/ 0${banners.length}</i></span>
      </div>`;
    })
    .join("");

  let dots = carousel.querySelector(".hero-dots");
  if (!dots) {
    dots = document.createElement("div");
    dots.className = "hero-dots";
    dots.setAttribute("role", "tablist");
    dots.setAttribute("aria-label", "Hero slides");
    carousel.appendChild(dots);
  }

  dots.innerHTML = banners
    .map((_, i) => {
      const isActive = i === 0 ? " is-active" : "";
      const isSelected = i === 0 ? "true" : "false";
      return `<button type="button" class="hero-dot${isActive}" role="tab" aria-label="Go to slide ${i + 1}" data-index="${i}" aria-selected="${isSelected}"></button>`;
    })
    .join("");

  let prevBtn = carousel.querySelector(".hero-nav.prev");
  let nextBtn = carousel.querySelector(".hero-nav.next");

  if (!prevBtn) {
    prevBtn = document.createElement("button");
    prevBtn.type = "button";
    prevBtn.className = "hero-nav prev";
    prevBtn.setAttribute("aria-label", "Previous slide");
    prevBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>`;
    carousel.appendChild(prevBtn);
  }

  if (!nextBtn) {
    nextBtn = document.createElement("button");
    nextBtn.type = "button";
    nextBtn.className = "hero-nav next";
    nextBtn.setAttribute("aria-label", "Next slide");
    nextBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>`;
    carousel.appendChild(nextBtn);
  }

  const slides = Array.from(el.querySelectorAll(".hero-slide"));
  const dotBtns = Array.from(dots.querySelectorAll(".hero-dot"));
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let index = 0;
  let timer = null;
  const INTERVAL = 4200;

  function slideOffset(i) {
    const slide = slides[i];
    if (!slide) return 0;
    return slide.offsetLeft;
  }

  function setActive(i, smooth = true) {
    if (!slides.length) return;
    index = ((i % slides.length) + slides.length) % slides.length;
    
    slides.forEach((s, n) => s.classList.toggle("is-active", n === index));
    dotBtns.forEach((d, n) => {
      d.classList.toggle("is-active", n === index);
      d.setAttribute("aria-selected", n === index ? "true" : "false");
    });

    if (smooth) {
      el.scrollTo({ left: slideOffset(index), behavior: reduce ? "auto" : "smooth" });
    } else {
      el.scrollLeft = slideOffset(index);
    }
  }

  function next() {
    setActive(index + 1);
  }

  function prev() {
    setActive(index - 1);
  }

  function stop() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function start() {
    stop();
    if (reduce || slides.length < 2) return;
    timer = setInterval(next, INTERVAL);
  }

  nextBtn.onclick = () => {
    next();
    start();
  };

  prevBtn.onclick = () => {
    prev();
    start();
  };

  dotBtns.forEach((btn) => {
    btn.onclick = () => {
      setActive(Number(btn.dataset.index));
      start();
    };
  });

  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", (e) => {
    if (!carousel.contains(e.relatedTarget)) start();
  });

  el.addEventListener("touchstart", stop, { passive: true });
  el.addEventListener("touchend", () => setTimeout(start, 2500), { passive: true });

  let scrollSync = null;
  el.addEventListener("scroll", () => {
    clearTimeout(scrollSync);
    scrollSync = setTimeout(() => {
      const left = el.scrollLeft;
      let best = 0;
      let bestDist = Infinity;
      
      slides.forEach((s, i) => {
        const d = Math.abs(s.offsetLeft - left);
        if (d < bestDist) {
          bestDist = d;
          best = i;
        }
      });

      if (best !== index) {
        index = best;
        slides.forEach((s, n) => s.classList.toggle("is-active", n === index));
        dotBtns.forEach((d, n) => d.classList.toggle("is-active", n === index));
      }
    }, 80);
  }, { passive: true });

  setActive(0, false);
  start();

  window.addEventListener("resize", () => setActive(index, false));
}

/* ----- Best / New products ---- */

function getBestProductIds() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY)) || [];
  } catch (e) {
    console.warn("[cloudStr] Failed to parse best product IDs:", e);
    return [];
  }
}

function setBestProductIds(ids) {
  try {
    localStorage.setItem(BEST_KEY, JSON.stringify(ids));
  } catch (e) {
    console.warn("[cloudStr] Failed to save best product IDs:", e);
  }
}

function getBestProducts(limit = 10) {
  const ids = getBestProductIds();
  
  // Wait for catalog to be ready if using Firebase
  const allProducts = typeof getAllProducts === "function" ? getAllProducts() : [];
  const picks = ids.length 
    ? allProducts.filter((p) => ids.includes(p.id)) 
    : allProducts.filter((p) => p.isNew);
  
  return picks.slice(0, limit);
}

/* ----- Models collage ---- */

function getModels() {
  const raw = localStorage.getItem(MODELS_KEY);
  if (raw === null) return DEFAULT_MODELS.slice();
  try {
    return JSON.parse(raw) || [];
  } catch (e) {
    console.warn("[cloudStr] Failed to parse models:", e);
    return [];
  }
}

function saveModels(models) {
  try {
    localStorage.setItem(MODELS_KEY, JSON.stringify(models));
  } catch (e) {
    console.warn("[cloudStr] Failed to save models:", e);
  }
}

/* ----- Storefront rendering ---- */

function renderBestSlider(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const products = getBestProducts(10);
  const wrap = el.closest(".best-slider-wrap");

  if (!products.length) {
    if (wrap) wrap.style.display = "none";
    return;
  }

  if (wrap) wrap.style.display = "";
  el.innerHTML = products.map(renderProductCard).join("");
}

function renderModelsCollage(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const models = getModels();
  const wrap = el.closest(".models-wrap");

  if (!models.length) {
    if (wrap) wrap.style.display = "none";
    return;
  }

  if (wrap) wrap.style.display = "";

  el.innerHTML = models
    .map((m, i) => {
      const spanClass = i % 5 === 0 ? "span-2" : "";
      const caption = m.caption || m.name;
      return `
        <figure class="collage-item ${spanClass}">
          <img src="${m.image}" alt="${m.name}" loading="lazy">
          <figcaption>${caption}</figcaption>
        </figure>
      `;
    })
    .join("");
}

/* ----- News ticker (best products + offers) ---- */

function renderNewsTicker(containerId) {
  const el = document.getElementById(containerId);
  if (!el) return;

  const offers = [
    { tag: "OFFER", kind: "offer", text: "Free delivery on orders over ৳1500", href: "shop.html" },
    { tag: "DEAL", kind: "offer", text: "Up to 20% off selected disposables", href: "shop.html?category=disposables" },
    { tag: "NEW", kind: "offer", text: "Fresh nic salts just dropped", href: "shop.html?category=nic-salts&sort=new" },
    { tag: "COD", kind: "offer", text: "Cash on Delivery available nationwide", href: "shop.html" }
  ];

  let products = [];
  try {
    products = (typeof getBestProducts === "function" ? getBestProducts(6) : []).map((p) => ({
      tag: "BEST",
      kind: "best",
      text: p.name + (p.price != null ? " — ৳" + p.price : ""),
      href: "product.html?slug=" + encodeURIComponent(p.slug)
    }));
  } catch (e) {
    console.warn("[cloudStr] Failed to load products for ticker:", e);
    products = [];
  }

  const items = [];
  // interleave best + offers
  const max = Math.max(products.length, offers.length, 1);
  for (let i = 0; i < max; i++) {
    if (i < products.length) items.push(products[i]);
    if (i < offers.length) items.push(offers[i]);
  }

  if (!items.length) {
    el.style.display = "none";
    return;
  }

  el.style.display = "";

  const row = items
    .map((it) => {
      const tagClass = it.kind === "offer" ? "offer" : "";
      return `<a class="news-ticker-item" href="${it.href}">` +
        `<span class="dot"></span>` +
        `<span class="tag ${tagClass}">${it.tag}</span>` +
        `<span>${it.text}</span>` +
        `</a>`;
    })
    .join("");

  // duplicate for seamless loop
  el.innerHTML =
    `<span class="news-ticker-label">Special</span>` +
    `<div class="news-ticker-track-wrap"><div class="news-ticker-track">${row}${row}</div></div>`;
}

// Auto-initialize when DOM is ready
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", () => {
    renderHeroBanners("hero-track");
    renderBestSlider("best-track");
    renderModelsCollage("models-collage");
    renderNewsTicker("news-ticker");
  });
} else {
  // DOM already loaded
  renderHeroBanners("hero-track");
  renderBestSlider("best-track");
  renderModelsCollage("models-collage");
  renderNewsTicker("news-ticker");
}

// Listen for product updates to re-render
window.addEventListener("cloudstr-products-updated", () => {
  renderBestSlider("best-track");
  renderNewsTicker("news-ticker");
});