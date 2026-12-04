const fs = require('fs');
const path = require('path');
const pages = require('../client/src/seo.json');

const origin = 'https://www.downtothedetailsllc.com';
const indexFile = path.join(__dirname, '..', 'client', 'build', 'index.html');
const marker = /<title>[\s\S]*?<meta property="og:type" content="website"\s*\/?>/;
const escape = (value) => value.replace(/[&<>"']/g, (c) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
}[c]));

function metadata(page, route) {
  const title = escape(page.title);
  const description = escape(page.description);
  const url = escape(origin + route);
  return `<title>${title}</title>
  <meta name="description" content="${description}" />
  <link rel="canonical" href="${url}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${description}" />
  <meta property="og:url" content="${url}" />
  <meta property="og:image" content="${escape(origin + page.image)}" />
  <meta property="og:site_name" content="Down to the Details LLC" />
  <meta property="og:type" content="website" />
  `;
}

function serveSeoPage(req, res, next) {
  const route = req.path.replace(/\/$/, '') || '/';
  if (!Object.prototype.hasOwnProperty.call(pages, route)) return next();
  fs.readFile(indexFile, 'utf8', (err, html) => {
    if (err) return next(err);
    res.type('html').send(html.replace(marker, () => metadata(pages[route], route)));
  });
}

module.exports = { serveSeoPage };
