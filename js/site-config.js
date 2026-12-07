/* cloudStr — real business identity. Single source of truth.
 * ---------------------------------------------------------------
 * REQUIRED: fill the empty strings below with your real details.
 * Any field left empty is NEVER shown on the site and NEVER sent
 * to Google. Nothing fake is ever published.
 * ---------------------------------------------------------------
 */
(function (root, factory) {
  var identity = factory();
  if (typeof module === 'object' && module.exports) { module.exports = identity; }
  if (root) { root.CLOUDSTR_SITE = identity; }
})(typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : this), function () {

  var B = {
    brand: 'cloudStr',
    legalName: '',                 // REQUIRED — registered trade name
    url: 'https://cloudstr.vercel.app',

    phone: '+8801870034368',       // verified from your storefront
    phoneDisplay: '01870034368',
    whatsapp: '8801870034368',

    email: '',                     // REQUIRED — real inbox you read

    street: '',                    // REQUIRED — shop / road / house
    locality: '',                  // REQUIRED — city, e.g. Dhaka
    region: '',                    // REQUIRED — division, e.g. Dhaka Division
    postalCode: '',                // REQUIRED — e.g. 1207
    country: 'BD',
    countryName: 'Bangladesh',
    lat: null,                     // optional — Google Maps latitude
    lng: null,                     // optional — Google Maps longitude

    opens: '12:00',
    closes: '22:00',
    hoursDisplay: '12 pm – 10 pm, every day',

    facebook: '',                  // optional — full profile URL
    instagram: '',                 // optional — full profile URL
    youtube: '',                   // optional — full channel URL

    currency: 'BDT',
    minAge: 18,
    delivery: 'Cash on delivery across Bangladesh',
    warning: 'Nicotine is an addictive substance. Adults 18+ only.'
  };

  B.hasAddress = function () {
    return !!(B.street && B.locality && B.region && B.country);
  };
  B.hasGeo = function () {
    return typeof B.lat === 'number' && typeof B.lng === 'number';
  };
  B.hasEmail = function () { return !!B.email; };
  B.addressLine = function () {
    if (!B.hasAddress()) return '';
    return [B.street, B.locality, B.region, B.postalCode, B.countryName]
      .filter(Boolean).join(', ');
  };
  B.socialList = function () {
    return [B.facebook, B.instagram, B.youtube].filter(function (u) {
      return typeof u === 'string' && /^https?:\/\//.test(u);
    });
  };

  /* Copy that replaces every leftover prototype sentence, site-wide. */
  var REAL_COPY = {
    brandBlurb: 'cloudStr is an online vape store in Bangladesh. We list disposable vapes, '
      + 'pod devices, pod mods, nic salts, coils and freebase e-liquid with live BDT prices '
      + 'and stock. Cash on delivery, nationwide. Adults 18+ only.',
    ageFine: 'Nicotine products are for adults 18 and older and are addictive. By entering '
      + 'you confirm you meet the minimum age. Cash on delivery across Bangladesh.',
    footerBottom: '18+ only. Nicotine is an addictive substance.'
  };

  var SCRUB = [
    [/This is a UI prototype[^.]*\./gi, REAL_COPY.ageFine],
    [/cloudStr is a concept vape storefront prototype[\s\S]*?not a licensed retailer\./gi, REAL_COPY.brandBlurb],
    [/Shop 18-21, 4th Floor, Concept Plaza, Dhaka \(fictional address\)/gi, ''],
    [/\(fictional address\)/gi, ''],
    [/hello@cloudstr\.example/gi, ''],
    [/Prototype concept\s*—\s*18\+ only\. Nicotine is addictive\./gi, REAL_COPY.footerBottom],
    [/a UI concept, not a licensed retailer/gi, ''],
    [/concept vape storefront prototype/gi, 'online vape store']
  ];

  function setText(doc, key, value) {
    var nodes = doc.querySelectorAll('[data-site="' + key + '"]');
    for (var i = 0; i < nodes.length; i++) { nodes[i].textContent = value; }
  }

  function reveal(doc, key, filled) {
    var rows = doc.querySelectorAll('[data-site-row="' + key + '"]');
    for (var i = 0; i < rows.length; i++) {
      rows[i].hidden = !filled;
      rows[i].style.display = filled ? '' : 'none';
    }
  }

  B.apply = function (doc) {
    doc = doc || (typeof document !== 'undefined' ? document : null);
    if (!doc || doc.documentElement.getAttribute('data-site-ready') === '1') return;
    doc.documentElement.setAttribute('data-site-ready', '1');

    var year = String(new Date().getFullYear());
    setText(doc, 'brand', B.brand);
    setText(doc, 'year', year);
    setText(doc, 'phoneDisplay', B.phoneDisplay);
    setText(doc, 'hours', B.hoursDisplay);
    setText(doc, 'delivery', B.delivery);
    setText(doc, 'warning', B.warning);
    setText(doc, 'brandBlurb', REAL_COPY.brandBlurb);
    setText(doc, 'ageFine', REAL_COPY.ageFine);
    setText(doc, 'footerBottom', REAL_COPY.footerBottom);

    var tel = doc.querySelectorAll('[data-site="phone-link"]');
    for (var i = 0; i < tel.length; i++) { tel[i].setAttribute('href', 'tel:' + B.phone); }
    var wa = doc.querySelectorAll('[data-site="wa-link"]');
    for (var j = 0; j < wa.length; j++) { wa[j].setAttribute('href', 'https://wa.me/' + B.whatsapp); }

    var addr = B.addressLine();
    setText(doc, 'address', addr);
    reveal(doc, 'address', !!addr);

    setText(doc, 'email', B.email);
    var mail = doc.querySelectorAll('[data-site="email-link"]');
    for (var k = 0; k < mail.length; k++) {
      if (B.email) { mail[k].setAttribute('href', 'mailto:' + B.email); }
      else { mail[k].removeAttribute('href'); }
    }
    reveal(doc, 'email', B.hasEmail());

    var socials = { facebook: B.facebook, instagram: B.instagram, youtube: B.youtube };
    Object.keys(socials).forEach(function (name) {
      var url = socials[name];
      var ok = typeof url === 'string' && /^https?:\/\//.test(url);
      var links = doc.querySelectorAll('[data-site-social="' + name + '"]');
      for (var n = 0; n < links.length; n++) {
        links[n].hidden = !ok;
        links[n].style.display = ok ? '' : 'none';
        if (ok) {
          links[n].setAttribute('href', url);
          links[n].setAttribute('target', '_blank');
          links[n].setAttribute('rel', 'noopener noreferrer');
          links[n].setAttribute('aria-label', B.brand + ' on ' + name);
        } else {
          links[n].removeAttribute('href');
        }
      }
    });

    /* Scrub any prototype wording left on secondary pages. */
    var walker = doc.createTreeWalker(doc.body || doc.documentElement, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode && node.parentNode.nodeName;
        if (p === 'SCRIPT' || p === 'STYLE' || p === 'NOSCRIPT') return NodeFilter.FILTER_REJECT;
        return node.nodeValue && node.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var batch = [], current;
    while ((current = walker.nextNode())) { batch.push(current); }
    batch.forEach(function (node) {
      var out = node.nodeValue;
      SCRUB.forEach(function (pair) { out = out.replace(pair[0], pair[1]); });
      out = out.replace(/[ \t]{2,}/g, ' ').replace(/\s+([,.])/g, '$1');
      if (out !== node.nodeValue) { node.nodeValue = out; }
    });

    var empties = doc.querySelectorAll('.footer-contact-row, .footer-brand p');
    for (var m = 0; m < empties.length; m++) {
      var el = empties[m];
      if (!el.textContent.trim() && !el.querySelector('a[href]')) { el.style.display = 'none'; }
    }
  };

  if (typeof document !== 'undefined') {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', function () { B.apply(document); });
    } else {
      B.apply(document);
    }
  }

  B.REAL_COPY = REAL_COPY;
  return B;
});