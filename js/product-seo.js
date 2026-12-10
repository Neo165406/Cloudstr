// Dynamic SEO handler for product pages
(function() {
  'use strict';

  function escapeHtml(text) {
    if (!text) return '';
    return String(text)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function updateMetaTag(selector, attribute, value) {
    let el = document.querySelector(selector);
    if (!el) {
      const tag = selector.includes('property') ? 'meta' : 'meta';
      el = document.createElement(tag);
      if (selector.includes('property')) {
        el.setAttribute('property', selector.match(/property="([^"]+)"/)[1]);
      } else if (selector.includes('name')) {
        el.setAttribute('name', selector.match(/name="([^"]+)"/)[1]);
      }
      document.head.appendChild(el);
    }
    el.setAttribute(attribute, value);
  }

  function updateProductSEO(product) {
    if (!product) return;

    const SITE_URL = 'https://cloudstr.vercel.app';
    const title = `${product.name} | ${product.category || 'Vape'} Price in BD | cloudStr`;
    const description = product.description 
      ? `${product.name} - ${product.description.substring(0, 120)}... Price: ৳${product.price || 'N/A'}. Cash on delivery available. 18+ only.`
      : `Buy ${product.name} in Bangladesh. Price: ৳${product.price || 'N/A'}. Cash on delivery nationwide. 18+ only.`;
    
    const imageUrl = product.image || product.images?.[0] || `${SITE_URL}/assets/cloudstr-og.png`;
    const productUrl = `${SITE_URL}/product/${product.slug || product.id}`;

    // Update title
    document.title = title;

    // Update meta description
    updateMetaTag('meta[name="description"]', 'content', description);

    // Update Open Graph tags
    updateMetaTag('meta[property="og:title"]', 'content', title);
    updateMetaTag('meta[property="og:description"]', 'content', description);
    updateMetaTag('meta[property="og:url"]', 'content', productUrl);
    updateMetaTag('meta[property="og:image"]', 'content', imageUrl);
    updateMetaTag('meta[property="og:image:alt"]', 'content', product.name);

    // Update Twitter Card tags
    updateMetaTag('meta[name="twitter:title"]', 'content', title);
    updateMetaTag('meta[name="twitter:description"]', 'content', description);
    updateMetaTag('meta[name="twitter:image"]', 'content', imageUrl);

    // Update canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', productUrl);

    // Inject Product Schema
    injectProductSchema(product, imageUrl, productUrl);
  }

  function injectProductSchema(product, imageUrl, productUrl) {
    const schema = {
      "@context": "https://schema.org/",
      "@type": "Product",
      "name": product.name,
      "image": imageUrl,
      "description": product.description || `${product.name} available at cloudStr Bangladesh`,
      "brand": {
        "@type": "Brand",
        "name": product.brand || "cloudStr"
      },
      "sku": product.sku || product.id,
      "offers": {
        "@type": "Offer",
        "url": productUrl,
        "priceCurrency": "BDT",
        "price": product.price || "0",
        "availability": product.inStock !== false ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
        "seller": {
          "@type": "Organization",
          "name": "cloudStr"
        }
      }
    };

    // Remove existing product schema if any
    const existingSchema = document.querySelector('#product-schema');
    if (existingSchema) existingSchema.remove();

    // Add new schema
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'product-schema';
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  }

  // Listen for product data loaded event
  window.addEventListener('productDataLoaded', function(e) {
    if (e.detail && e.detail.product) {
      updateProductSEO(e.detail.product);
    }
  });

  // Also check if product data is already available
  if (window.currentProduct) {
    updateProductSEO(window.currentProduct);
  }
})();