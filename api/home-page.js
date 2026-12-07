const seo = require('./_seo');

const B = seo.BUSINESS || {};
const STORE_ID = seo.STORE_ID || (seo.SITE + '/#store');
const WEBSITE_ID = seo.WEBSITE_ID || (seo.SITE + '/#website');
const CATALOG_ID = seo.SITE + '/#catalog';
const PAGE_ID = seo.SITE + '/#webpage';
const CRUMB_ID = seo.SITE + '/#breadcrumb';

const HOME_TITLE = 'Vape Shop Bangladesh | Pods & Disposables | cloudStr';
const KEYWORDS = 'vape bangladesh, vape shop bd, disposable vape price in bangladesh, pod device price in bd, nic salt bd, e-liquid dhaka, cash on delivery vape';
const H1 = 'Vape Devices, Pods and E-liquid in Bangladesh';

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

const SEO_CSS = `
.seo-h1,.seo-lede,.seo-trust-row,.seo-catalog,.seo-guide,.seo-steps,.seo-faq,.seo-note{
--se:#ff5a1f;--sh:#ff8a3d;--sd:#c2360b;--sl:#b8ff3d;--sa:#ffb020;--sc:#3ddcff;--sm:#ff3d9e;--sr:#ff3b52;
--sbg:#0a0908;--s1:#171412;--s2:#221c16;--sw:#f5efe6;--sdm:#c2b8ab;--scl:#8b8378;
--sln:rgba(245,239,230,.10);--slh:rgba(255,90,31,.30);--sez:cubic-bezier(.22,1,.36,1);}
.seo-h1{margin:.2rem 0 .55rem;font-size:clamp(1.65rem,3.9vw,2.5rem);line-height:1.1;letter-spacing:-.035em;font-weight:850;color:var(--sw);max-width:24ch}
.seo-lede{margin:0 0 1.15rem;max-width:68ch;color:var(--sdm);font-size:1rem;line-height:1.68}
.seo-trust-row{display:flex;flex-wrap:wrap;gap:.5rem;margin:0 0 2.2rem}
.seo-chip{display:inline-flex;align-items:center;gap:.45rem;padding:.4rem .8rem;border-radius:99px;font-size:.76rem;font-weight:650;background:rgba(255,90,31,.09);border:1px solid var(--slh);color:var(--sh)}
.seo-chip svg{width:13px;height:13px;flex:none}
.seo-chip.lime{background:rgba(184,255,61,.08);border-color:rgba(184,255,61,.28);color:var(--sl)}
.seo-chip.cyan{background:rgba(61,220,255,.08);border-color:rgba(61,220,255,.28);color:var(--sc)}
.seo-chip.warn{background:rgba(255,176,32,.08);border-color:rgba(255,176,32,.28);color:var(--sa)}
.seo-catalog,.seo-guide,.seo-steps,.seo-faq{margin:0 0 2.6rem;color:var(--sw)}
.seo-catalog>h2,.seo-guide>h2,.seo-steps>h2,.seo-faq>h2{margin:0 0 .5rem;font-size:clamp(1.25rem,2.6vw,1.65rem);letter-spacing:-.03em;line-height:1.18;font-weight:800}
.seo-catalog>h2::before,.seo-guide>h2::before,.seo-steps>h2::before,.seo-faq>h2::before{content:"";display:block;width:34px;height:2px;margin-bottom:.7rem;border-radius:2px;background:linear-gradient(90deg,var(--se),var(--sm),transparent)}
.seo-sub{margin:0 0 1.15rem;color:var(--sdm);font-size:.92rem;max-width:70ch;line-height:1.65}
.seo-cat-links{display:flex;flex-wrap:wrap;gap:.45rem;margin:0 0 1.1rem}
.seo-cat-links a{padding:.42rem .85rem;border-radius:99px;font-size:.8rem;font-weight:650;background:rgba(245,239,230,.045);border:1px solid var(--sln);color:var(--sdm);transition:transform .22s var(--sez),color .22s,border-color .22s,background .22s}
.seo-cat-links a:hover{transform:translateY(-2px);color:#fff;border-color:transparent;background:linear-gradient(135deg,var(--sh),var(--sd))}
.seo-catalog ul{list-style:none;margin:0;padding:.35rem;max-height:420px;overflow-y:auto;background:linear-gradient(165deg,var(--s1),var(--sbg));border:1px solid var(--sln);border-radius:18px;scrollbar-width:thin;scrollbar-color:var(--sd) #141210}
.seo-catalog ul::-webkit-scrollbar{width:10px}
.seo-catalog ul::-webkit-scrollbar-track{background:#141210;border-radius:99px}
.seo-catalog ul::-webkit-scrollbar-thumb{background:linear-gradient(180deg,var(--sh),var(--sd));border:2px solid #141210;border-radius:99px}
.seo-catalog ul::-webkit-scrollbar-thumb:hover{background:linear-gradient(180deg,var(--sl),var(--se))}
.seo-catalog li{display:flex;align-items:center;gap:.75rem;flex-wrap:wrap;padding:.72rem .9rem;border-radius:12px;transition:background .2s}
.seo-catalog li+li{border-top:1px solid rgba(245,239,230,.055)}
.seo-catalog li:hover{background:rgba(255,90,31,.08)}
.seo-catalog li>a{font-weight:650;font-size:.92rem;color:var(--sw);flex:1 1 200px;min-width:0}
.seo-catalog li>a:hover{color:var(--sh)}
.seo-cat{font-size:.7rem;color:var(--scl);letter-spacing:.06em;text-transform:uppercase}
.seo-price{font-weight:750;font-size:.92rem;color:var(--sh);font-variant-numeric:tabular-nums}
.seo-stock{display:inline-flex;align-items:center;gap:.35rem;font-size:.72rem;font-weight:700}
.seo-stock::before{content:"";width:7px;height:7px;border-radius:99px;flex:none}
.seo-stock.in{color:var(--sl)}.seo-stock.in::before{background:var(--sl);box-shadow:0 0 8px var(--sl)}
.seo-stock.out{color:var(--sa)}.seo-stock.out::before{background:var(--sa);box-shadow:0 0 8px var(--sa)}
.seo-empty{padding:1.4rem;border-radius:16px;background:rgba(255,176,32,.06);border:1px solid rgba(255,176,32,.22);color:var(--sdm);font-size:.9rem;line-height:1.65}
.seo-guide-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(268px,1fr));gap:.9rem}
.seo-guide-card{position:relative;padding:1.25rem;border-radius:18px;overflow:hidden;background:linear-gradient(165deg,var(--s1),var(--sbg));border:1px solid var(--sln);transition:transform .3s var(--sez),border-color .3s,box-shadow .3s}
.seo-guide-card::after{content:"";position:absolute;inset:0;opacity:0;pointer-events:none;transition:opacity .35s;background:radial-gradient(72% 58% at 50% 0%,rgba(255,90,31,.16),transparent 72%)}
.seo-guide-card:hover{transform:translateY(-4px);border-color:var(--slh);box-shadow:0 26px 50px -28px rgba(255,90,31,.4)}
.seo-guide-card:hover::after{opacity:1}
.seo-guide-card>*{position:relative}
.seo-guide-card .n{font-size:.68rem;font-weight:800;letter-spacing:.18em;color:var(--sd);font-variant-numeric:tabular-nums}
.seo-guide-card h3{margin:.4rem 0 .5rem;font-size:1.04rem;letter-spacing:-.02em;line-height:1.25}
.seo-guide-card h3 a{color:var(--sw)}.seo-guide-card h3 a:hover{color:var(--sh)}
.seo-guide-card p{margin:0 0 .85rem;font-size:.87rem;line-height:1.66;color:var(--sdm)}
.seo-guide-card .go{display:inline-flex;align-items:center;gap:.4rem;font-size:.79rem;font-weight:700;color:var(--sh)}
.seo-guide-card .go svg{width:14px;height:14px;transition:transform .25s var(--sez)}
.seo-guide-card:hover .go svg{transform:translateX(4px)}
.seo-guide-card:nth-child(2) .n{color:var(--sc)}.seo-guide-card:nth-child(3) .n{color:var(--sm)}
.seo-guide-card:nth-child(4) .n{color:var(--sl)}.seo-guide-card:nth-child(5) .n{color:var(--sa)}
.seo-guide-card:nth-child(6) .n{color:var(--sc)}
.seo-step-list{display:grid;grid-template-columns:repeat(auto-fit,minmax(228px,1fr));gap:.9rem}
.seo-step{padding:1.2rem;border-radius:18px;background:linear-gradient(165deg,var(--s2),var(--sbg));border:1px solid var(--sln)}
.seo-step .num{width:34px;height:34px;border-radius:11px;display:grid;place-items:center;margin-bottom:.75rem;font-weight:850;font-size:.9rem;color:#fff;font-variant-numeric:tabular-nums;background:linear-gradient(135deg,var(--sh),var(--sd));box-shadow:0 10px 22px -12px rgba(255,90,31,.85)}
.seo-step:nth-child(2) .num{background:linear-gradient(135deg,var(--sc),#1a7fa8)}
.seo-step:nth-child(3) .num{background:linear-gradient(135deg,var(--sm),#a81a5f)}
.seo-step:nth-child(4) .num{background:linear-gradient(135deg,var(--sl),#57c227);color:#0a2405}
.seo-step b{display:block;font-size:.98rem;margin-bottom:.35rem;letter-spacing:-.015em}
.seo-step p{margin:0;font-size:.86rem;line-height:1.62;color:var(--sdm)}
.seo-faq details{border:1px solid var(--sln);border-radius:14px;margin-bottom:.6rem;overflow:hidden;background:linear-gradient(165deg,var(--s1),var(--sbg));transition:border-color .25s}
.seo-faq details[open]{border-color:var(--slh)}
.seo-faq summary{padding:.95rem 1.15rem;cursor:pointer;font-weight:700;font-size:.95rem;display:flex;align-items:center;gap:.75rem;list-style:none;color:var(--sw);transition:color .2s}
.seo-faq summary::-webkit-details-marker{display:none}
.seo-faq summary::after{content:"";margin-left:auto;width:9px;height:9px;flex:none;border-right:2px solid var(--sh);border-bottom:2px solid var(--sh);transform:rotate(45deg);transition:transform .3s var(--sez)}
.seo-faq details[open] summary::after{transform:rotate(-135deg)}
.seo-faq summary:hover{color:var(--sh)}
.seo-faq details p{margin:0;padding:0 1.15rem 1.05rem;font-size:.89rem;line-height:1.72;color:var(--sdm)}
.seo-note{display:flex;gap:.7rem;align-items:flex-start;padding:1rem 1.15rem;border-radius:14px;background:rgba(255,59,82,.055);border:1px solid rgba(255,59,82,.22);font-size:.84rem;line-height:1.62;color:var(--sdm);margin:0 0 2.4rem}
.seo-note b{color:#ff8095;display:block;margin-bottom:.2rem;font-size:.88rem}
.seo-note svg{width:20px;height:20px;flex:none;color:var(--sr);margin-top:2px}
@media(max-width:640px){.seo-catalog ul{max-height:340px}.seo-catalog li{gap:.5rem}.seo-cat{order:3;flex-basis:100%}}
@media(prefers-reduced-motion:reduce){.seo-catalog *,.seo-guide *,.seo-steps *,.seo-faq *{animation:none!important;transition:none!important}.seo-guide-card:hover{transform:none}}
`;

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
  const out = GUIDE.map(([key, title, body], index) => {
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
    <div class="seo-guide-grid">${out}</div>
  </section>`;
}

function stepsHtml() {
  const out = STEPS.map(([title, body], index) => `<article class="seo-step">
    <span class="num">${index + 1}</span>
    <b>${seo.esc(title)}</b>
    <p>${seo.esc(body)}</p>
  </article>`).join('');
  return `<section class="seo-steps" aria-label="How ordering works">
    <h2>How ordering works</h2>
    <p class="seo-sub">Four steps from browsing to paying at your door. No card details are needed at any point.</p>
    <div class="seo-step-list">${out}</div>
  </section>`;
}

function noticeHtml() {
  return `<div class="seo-note">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>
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
    breadcrumb: { '@id': CRUMB_ID }
  };
  if (modified) page.dateModified = modified;

  const breadcrumb = seo.breadcrumbSchema([{ name: 'Home', path: '/' }]);
  breadcrumb['@id'] = CRUMB_ID;

  return {
    '@context': 'https://schema.org',
    '@graph': [seo.orgSchema(), website, page, itemList, seo.faqSchema(HOME_FAQ), breadcrumb]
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

  if (!html.includes('id="cloudstr-seo-css"')) {
    html = html.replace('</head>',
      `  <style id="cloudstr-seo-css">${SEO_CSS}</style>\n`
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