// Dynamic sitemap generator for cloudStr
const { SITE, CATEGORIES } = require('./_seo.js');

module.exports = async function handler(req, res) {
  try {
    const staticPages = [
      { url: '/', priority: '1.0', changefreq: 'daily' },
      { url: '/shop', priority: '0.9', changefreq: 'daily' },
      { url: '/about', priority: '0.6', changefreq: 'monthly' },
      { url: '/contact', priority: '0.6', changefreq: 'monthly' },
      { url: '/track-order', priority: '0.5', changefreq: 'weekly' }
    ];

    const categoryPages = Object.values(CATEGORIES).map(cat => ({
      url: cat.path,
      priority: '0.8',
      changefreq: 'daily'
    }));

    // Individual product-detail URLs are intentionally excluded.
    const allPages = [...staticPages, ...categoryPages];

    let xml = '<?xml version="1.0" encoding="UTF-8"?>\n';
    xml += '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n';

    allPages.forEach(page => {
      xml += '  <url>\n';
      xml += `    <loc>${SITE}${page.url}</loc>\n`;
      xml += `    <changefreq>${page.changefreq}</changefreq>\n`;
      xml += `    <priority>${page.priority}</priority>\n`;
      xml += '  </url>\n';
    });

    xml += '</urlset>';

    res.setHeader('Content-Type', 'application/xml');
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    res.status(200).send(xml);
  } catch (error) {
    console.error('Sitemap generation error:', error);
    res.status(500).send('Error generating sitemap');
  }
};
