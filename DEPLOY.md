# Deploying FreeWorkTools (GitHub + Vercel)

1. Push this folder to a GitHub repository (use Git or GitHub Desktop; the GitHub website
   only accepts 100 files per upload, and this project has more than that).
2. In Vercel: Add New > Project > import the repository. Framework preset: **Other**.
   Settings are read from `vercel.json` (build command `node build_site.js`, output directory `.`).
3. Deploy. The build regenerates every page, the sitemap and robots.txt with your real Vercel address.
4. Custom domain later: add it in Vercel > Settings > Domains. Optionally set an Environment
   Variable `SITE_URL` = `https://yourdomain.com` and redeploy so canonical tags and the sitemap
   use it (or put it in `site.config.json` as `"siteUrl"`).
5. Add the new address to Google Search Console and submit `/sitemap.xml`.

Local test: `node server.js` then open http://localhost:8080
Rebuild pages after editing the data files: `node build_site.js`
Netlify-only files (`_redirects`) are kept for reference and are ignored by Vercel.
