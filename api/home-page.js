const seo = require('./_seo');

const B = seo.BUSINESS || {};
const STORE_ID = seo.STORE_ID || (seo.SITE + '/#store');
const WEBSITE_ID = seo.WEBSITE_ID || (seo.SITE + '/#website');
const CATALOG_ID = seo.SITE + '/#catalog';
const PAGE_ID = seo.SITE + '/#webpage';

const HOME_TITLE = 'Vape Shop Bangladesh | Pods & Disposables | cloudStr';
const KEYWORDS = 'vape bangladesh, vape shop bd, disposable vape price in bangladesh, pod device price in bd, nic salt bd, e-liquid dhaka, cash on delivery vape';
const H1 = 'Vape Devices, Pods and E-liquid in Bangladesh';

/* One source of truth: the visible FAQ and the FAQ schema are built from
   this same array, so they can never drift apart. */
const HOME_FAQ = [
  ['Where can I buy a vape in Bangladesh?',
   'cloudStr lists disposable vapes, pod devices, pod mods, nic salts, coils and freebase e-liquid with prices in BDT and cash on delivery across Bangladesh.'],
  ['What is the vape price in BD?',
   'Every listing shows its current price in BDT, and the price list on this page follows the live catalog. Open a product for photos, specifications and stock.'],
  ['Do you offer cash on delivery?',
   'Yes. Checkout is cash on delivery, so you pay when the parcel reaches you. Nationwide delivery is available.'],
  ['How long does delivery take?',
   'Dhaka is the fastest route and other districts take longer. Delivery windows are estimates, not guarantees — message your district on WhatsApp to confirm the current charge and timing before ordering.'],
  ['Which device should a beginner choose?',
   'A disposable is the simplest start because it arrives pre-filled and pre-charged. A refillable pod device costs less to run over time. Nic salts suit low-wattage pods, while freebase e-liquid suits higher-wattage sub-ohm devices.'],
  ['How do I know which coil fits my device?',
   'Read the specification table on the product page for resistance and compatible devices. If you are unsure, send your device name on WhatsApp and we will match it.'],
  ['Is there an age restriction?',
   'Yes. Nicotine vaping products are for adults 18 and older only, and age confirmation is required before ordering. Nicotine is an addictive substance.']
];

const GUIDE = [
  ['disposables', 'Start with a disposable',
   'A disposable arrives pre-filled and pre-charged, so there is nothing to refill or set up. Compare listings by puff count and flavour, then check the current BDT price before you order.'],
  ['pod-devices', 'Move to a refillable pod kit',
   'Pod kits use refillable pods and replaceable coils, which usually costs less to run than buying disposables. Many models let you adjust airflow for a tighter or looser draw.'],
  ['podmod-devices', 'Step up to a pod mod',
   'A pod mod carries a larger battery and adjustable wattage, so you can tune output to the coil you fit. Check the power range in the specification table before choosing.'],
  ['nic-salts', 'Pick nic salts for low wattage',
   'Nic salt e-liquid is made for low-wattage pod devices and feels smoother at higher strengths. It is not intended for sub-ohm coils running at high power.'],
  ['freebase-eliquid', 'Pick freebase for sub-ohm',
   'Freebase e-liquid comes in larger bottles and lower strengths, and suits higher-wattage sub-ohm tanks where vapour output is greater.'],
  ['coils-cartridges', 'Replace coils before flavour drops',
   'Match resistance and the compatible device model, then replace the coil when flavour fades or tastes burnt. Fitting the wrong resistance is the most common mistake.']
];

const STEPS = [
  ['Browse and compare', 'Open any category, compare the current BDT price and check whether the item is in stock.'],
  ['Checkout with your address', 'Add to cart and enter your name, phone number and full delivery address. Age confirmation is required.'],
  ['We dispatch nationwide', 'Your order ships across Bangladesh. Follow its status any time from the Track Order page.'],
  ['Pay when it arrives', 'Checkout is cash on delivery, so you hand over the money only when the parcel reaches you.']
];

function money(value) {
  const n = Number(value);
  return Number.isFinite(n) ? '৳' + n.toLocaleString('en-US') : '';
}

function homeDescription(products) {
  const prices = products.map((p) => Number(p.price)).filter((n) => Number.isFinite(n) && n > 0);
  const from = prices.length ? ` from ৳${Math.min(...prices)}` : '';
  return seo.clip(
    `Shop vape devices${from} at cloudStr in Bangladesh. Disposables, pod kits, nic salts and e-liquid with BDT prices and cash on delivery. 18+ only.`,
    160
  );
}

function newestDate(products) {
  const stamps = products.map((p) => String(p.updateTime || '')).filter(Boolean).sort();
  const last = stamps.pop();
  return last ? last.slice(0, 10) : '';
}

/* Server-rendered cards so the homepage carries real product content,
   prices and image alt text before any JavaScript runs. */
function cards(products) {
  return products.map((product) => {
    const priceText = money(product.price);
    const image = Array.isArray(product.images) && product.images[0] ? product.images[0] : '';
    const cat = seo.CATEGORIES[product.category];
    const alt = cat
      ? `${product.name} ${cat.label} price in Bangladesh`
      : `${product.name} price in Bangladesh`;
    return `<article class="product-card" data-ssr="1">
      <div class="product-info">
        <h2 class="product-name"><a href="/product/${seo.esc(product.slug)}">${seo.esc(product.name)}</a></h2>
        <p>${priceText}</p>
        ${image ? `<img src="${seo.esc(image)}" alt="${seo.esc(alt)}" loading="lazy" decoding="async">` : ''}
      </div>
    </article>`;
  }).join('');
}

function trustRow() {
  const hours = B.hoursDisplay || '12 pm – 10 pm, every day';
  const phone = B.phoneDisplay || '01870034368';
  return `<div class="seo-trust-row">
    <span class="seo-chip lime"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M22 11.1V12a10 10 0 1 1-5.9-9.1"/><path d="M22 4L12 14.01l-3-3"/></svg>Cash on delivery</span>
    <span class="seo-chip"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><rect x="1" y="3" width="15" height="13"/><path d="M16 8h4l3 3v5h-7V8z"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>Nationwide dispatch</span>
    <span class="seo-chip cyan"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>${seo.esc(hours)}</span>
    <span class="seo-chip warn"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/></svg>18+ only · Hotline ${seo.esc(phone)}</span>
  </div>`;
}

function catalogHtml(products) {
  const cats = Object.values(seo.CATEGORIES)
    .map((cat) => `<a href="${cat.path}">${seo.esc(cat.label)}</a>`).join('');
  const nav = `<nav class="seo-cat-links" aria-label="Shop by category">${cats}</nav>`;

  if (!products.length) {
    return `<section class="seo-catalog" aria-label="Vape price list">
      <h2>Vape price list in Bangladesh</h2>
      <p class="seo-sub">The catalog is being updated right now. Browse a category below, or message the hotline for current stock and BDT prices.</p>
      ${nav}
      <div class="seo-empty">No listings are published at this moment. New stock is added regularly — check a category page or ask on WhatsApp at ${seo.esc(B.phoneDisplay || '01870034368')}.</div>
    </section>`;
  }

  const items = products.slice(0, 36).map((product) => {
    const cat = seo.CATEGORIES[product.category];
    const priceText = money(product.price) || 'Ask for price';
    const inStock = Number(product.stock) > 0;
    return `<li>
      <a href="/product/${seo.esc(product.slug)}">${seo.esc(product.name)}</a>
      <span class="seo-cat">${seo.esc(cat ? cat.label : 'Vape')}</span>
      <span class="seo-price">${priceText}</span>
      <span class="seo-stock ${inStock ? 'in' : 'out'}">${inStock ? 'In stock' : 'Out of stock'}</span>
    </li>`;
  }).join('');

  return `<section class="seo-catalog" aria-label="Vape price list">
    <h2>Vape price list in Bangladesh</h2>
    <p class="seo-sub">Current cloudStr listings with live BDT prices and stock. Open a product for photos and full specifications. Cash on delivery, adults 18+ only.</p>
    ${nav}
    <ul>${items}</ul>
  </section>`;
}

function guideHtml() {
  const cardsHtml = GUIDE.map(([key, title, body], index) => {
    const cat = seo.CATEGORIES[key];
    const path = cat ? cat.path : '/shop';
    const label = cat ? cat.label : 'Shop';
    const num = String(index + 1).padStart(2, '0');
    return `<article class="seo-guide-card">
      <span class="n">${num}</span>
      <h3><a href="${path}">${seo.esc(title)}</a></h3>
      <p>${seo.esc(body)}</p>
      <a class="go" href="${path}">Browse ${seo.esc(label)}<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M5 12h14"/><path d="M13 6l6 6-6 6"/></svg></a>
    </article>`;
  }).join('');
  return `<section class="seo-guide" aria-label="How to choose a vape device">
    <h2>How to choose the right device</h2>
    <p class="seo-sub">Six categories, six different jobs. Use this to work out what fits how you vape before you compare prices.</p>
    <div class="seo-guide-grid">${cardsHtml}</div>
  </section>`;
}

function stepsHtml() {
  const items = STEPS.map(([title, body], index) => `<article class="seo-step">
    <span class="num">${index + 1}</span>
    <b>${seo.esc(title)}</b>
    <p>${seo.esc(body)}</p>
  </article>`).join('');
  return `<section class="seo-steps" aria-label="How ordering works">
    <h2>How ordering works</h2>
    <p class="seo-sub">Four steps from browsing to paying at your door. No card details are needed at any point.</p>
    <div class="seo-step-list">${items}</div>
  </section>`;
}

function noticeHtml() {
  return `<div class="seo-note">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" style="width:20px;height:20px;flex:none;color:#ff3b52;margin-top:2px" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
    <div><b>Adults 18+ only — nicotine is addictive</b>These products contain nicotine, an addictive chemical. They are not smoking-cessation medicine and are not risk-free. Age confirmation is required before ordering.</div>
  </div>`;
}

function graph(products, description) {
  const modified = newestDate(products);
  const itemList = {
    '@type': 'ItemList',
    '@id': CATALOG_ID,
    name: 'cloudStr vape catalog',
    numberOfItems: products.length,
    itemListElement: products.slice(0, 36).map((product, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: `${seo.SITE}/product/${product.slug}`,
      name: product.name
    }))
  };

  const website = typeof seo.websiteSchema === 'function'
    ? seo.websiteSchema(description)
    : {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: 'cloudStr',
        url: seo.SITE + '/',
        description,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${seo.SITE}/shop?q={search_term_string}`,
          'query-input': 'required name=search_term_string'
        }
      };

  const page = {
    '@type': 'CollectionPage',
    '@id': PAGE_ID,
    url: seo.SITE + '/',
    name: HOME_TITLE,
    description,
    inLanguage: 'en',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': STORE_ID },
    mainEntity: { '@id': CATALOG_ID },
    breadcrumb: { '@id': seo.SITE + '/#breadcrumb' }
  };
  if (modified) page.dateModified = modified;

  const breadcrumb = seo.breadcrumbSchema([{ name: 'Home', path: '/' }]);
  breadcrumb['@id'] = seo.SITE + '/#breadcrumb';

  return {
    '@context': 'https://schema.org',
    '@graph': [
      seo.orgSchema(),
      website,
      page,
      itemList,
      seo.faqSchema(HOME_FAQ),
      breadcrumb
    ]
  };
}

module.exports = async function handler(req, res) {
  let html = seo.readTemplate('index.html');
  let products = [];
  try {
    products = await seo.fetchAllProducts();
  } catch (error) {
    console.error('Homepage inventory fetch failed:', error);
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('Retry-After', '120');
    res.setHeader('X-Robots-Tag', 'noindex, nofollow');
    res.status(503).send('Storefront temporarily unavailable. Please try again shortly.');
    return;
  }

  const description = homeDescription(products);
  const modified = newestDate(products);

  html = seo.applyHead(html, {
    title: HOME_TITLE,
    description,
    url: seo.SITE + '/',
    keywords: KEYWORDS,
    imageAlt: 'cloudStr — vape devices, pods and e-liquid in Bangladesh',
    jsonLd: graph(products, description)
  });

  if (!html.includes('href="css/seo.css"')) {
    html = html.replace('</head>',
      `  <link rel="stylesheet" href="css/seo.css">\n`
      + `  <link rel="alternate" hreflang="en-bd" href="${seo.SITE}/">\n`
      + `  <link rel="alternate" hreflang="x-default" href="${seo.SITE}/">\n`
      + `</head>`);
  }
  if (modified && !html.includes('property="article:modified_time"')) {
    html = html.replace('</head>', `  <meta property="article:modified_time" content="${seo.esc(modified)}">\n</head>`);
  }

  if (!html.includes('class="seo-h1"')) {
    html = html.replace(
      /(<main class="storefront-main">\s*<div class="wrap">)/,
      `$1\n      <h1 class="seo-h1">${seo.esc(H1)}</h1>\n      <p class="seo-lede">${seo.esc(description)}</p>\n      ${trustRow()}`
    );
  }

  const arrivals = products.slice(0, 4);
  if (arrivals.length && html.includes('<div class="product-grid" id="new-arrivals-grid"></div>')) {
    html = html.replace(
      '<div class="product-grid" id="new-arrivals-grid"></div>',
      `<div class="product-grid" id="new-arrivals-grid">${cards(arrivals)}</div>`
    );
  }

  if (!html.includes('class="seo-catalog"')) {
    html = html.replace(
      '<div id="category-rows"></div>',
      `<div id="category-rows"></div>\n      ${catalogHtml(products)}\n      ${guideHtml()}\n      ${stepsHtml()}\n      ${seo.faqHtml(HOME_FAQ)}\n      ${noticeHtml()}`
    );
  }

  seo.sendHtml(res, html);
};