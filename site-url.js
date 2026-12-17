/**
 * Resolves the public site URL used for canonical tags, sitemap, robots and social tags.
 * Order: SITE_URL env var -> site.config.json "siteUrl" -> Vercel production domain -> default.
 */
const fs = require('fs');
const path = require('path');

function resolveSiteUrl() {
  const clean = (u) => String(u || '').trim().replace(/\/+$/, '');
  if (process.env.SITE_URL) return clean(process.env.SITE_URL);
  try {
    const cfg = JSON.parse(fs.readFileSync(path.join(__dirname, 'site.config.json'), 'utf8'));
    if (cfg.siteUrl) return clean(cfg.siteUrl);
  } catch (e) { /* no config file */ }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return 'https://' + clean(process.env.VERCEL_PROJECT_PRODUCTION_URL).replace(/^https?:\/\//, '');
  }
  return 'https://freeworktools.vercel.app';
}

module.exports = { resolveSiteUrl };
