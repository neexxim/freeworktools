/**
 * FREEWORKTOOLS — build_site.js
 * Master Site Generator: Builds all Tools, Guides, Pages, Tools Directory, 404, Homepage, Sitemap, and SEO files.
 * Fully optimized for Technical and On-Page SEO, Accessibility, Structured Data, and Netlify hosting.
 */

const fs = require('fs');
const path = require('path');
const { toolsData } = require('./build_tools_data.js');
const { guidesData } = require('./build_guides_data.js');
const { toolExtras, newGuides, guideLinks, toolOverrides } = require('./build_seo_content.js');
guidesData.unshift(...newGuides);
const BUILD_DATE = new Date().toISOString().slice(0, 10);

// Keep <title> within ~60 characters so Google does not cut it off
function fullTitle(raw) {
  const brand = ' | FreeWorkTools';
  if ((raw + brand).length <= 60) return raw + brand;
  if (raw.length <= 60) return raw;
  const base = raw.split(/ — |: /)[0].trim();
  if ((base + brand).length <= 60) return base + brand;
  if (base.length <= 60) return base;
  return base.slice(0, 57).replace(/\s+\S*$/, '') + '…';
}

const BASE_DIR = __dirname;

// Generated page folders may not exist in a fresh checkout (e.g. after a partial GitHub upload)
['tools', 'guides', 'pages', 'assets'].forEach((d) => fs.mkdirSync(path.join(BASE_DIR, d), { recursive: true }));

// Core static files that are NOT generated. If any are missing the GitHub upload is incomplete.
const REQUIRED_FILES = [
  'favicon.svg', 'css/main.css', 'css/tools.css', 'js/main.js', 'js/search.js',
  'js/services/ocrservice.js', 'js/services/imageservice.js', 'js/services/pdftextutils.js',
  'js/vendor/pdf.min.js', 'js/vendor/pdf.worker.min.js', 'js/vendor/tesseract.min.js',
  'js/vendor/tesseract/worker.min.js', 'js/vendor/tesseract/core/tesseract-core-lstm.wasm.js',
  'js/vendor/tesseract/core/tesseract-core-simd-lstm.wasm.js', 'js/ocr-languages.json',
  'assets/og-image.png', 'site-url.js', 'build_tools_data.js', 'build_guides_data.js', 'build_seo_content.js'
];
const missingCore = REQUIRED_FILES.filter((f) => !fs.existsSync(path.join(BASE_DIR, f)));
if (missingCore.length) {
  console.error('\nBUILD STOPPED: these required files are missing from the repository:\n  - ' + missingCore.join('\n  - '));
  console.error('\nYour GitHub upload is incomplete (the GitHub website drops files when a folder has many files).');
  console.error('Upload the project again with GitHub Desktop or git so every file and folder is included.\n');
  process.exit(1);
}
const langDir = path.join(BASE_DIR, 'js/vendor/tesseract/lang');
const langCount = fs.existsSync(langDir) ? fs.readdirSync(langDir).filter((f) => f.endsWith('.gz')).length : 0;
if (langCount < 93) console.warn(`Warning: only ${langCount} of 93 OCR language files found; missing languages will download from the public CDN.`);
const { resolveSiteUrl } = require('./site-url.js');
const SITE_URL = resolveSiteUrl();
const SITE_HOST = SITE_URL.replace(/^https?:\/\//, '');
const OG_IMAGE_URL = `${SITE_URL}/assets/og-image.png`;

const ADSENSE_HEAD_SCRIPT = `  <!-- Google tag (gtag.js) -->
  <script async src="https://www.googletagmanager.com/gtag/js?id=G-K7CQ3T6PMV"></script>
  <script>
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());

    gtag('config', 'G-K7CQ3T6PMV');
  </script>

  <!-- Google AdSense Verification & Auto-Ads -->
  <meta name="google-adsense-account" content="ca-pub-7157958128419108">
  <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-7157958128419108"
     crossorigin="anonymous"></script>`;

function getNavHeader(activeSection = '', depth = 1) {
  const root = depth === 0 ? './' : '../';
  return `
  <a href="#mainContent" class="skip-link">Skip to main content</a>
  <header class="site-header">
    <div class="container header-inner">
      <a href="${root}index.html" class="brand-link" aria-label="FREEWORKTOOLS Homepage">
        <img src="${root}favicon.svg" alt="FREEWORKTOOLS Logo" class="brand-icon" width="26" height="26">
        <span class="brand-name">FREEWORK<span>TOOLS</span></span>
      </a>

      <nav class="site-nav" aria-label="Main Navigation">
        <a href="${root}tools/index.html" class="nav-link ${activeSection === 'tools' ? 'active' : ''}">All Tools</a>
        <a href="${root}index.html#writing" class="nav-link ${activeSection === 'writing' ? 'active' : ''}">Writing</a>
        <a href="${root}index.html#text" class="nav-link ${activeSection === 'text' ? 'active' : ''}">Text</a>
        <a href="${root}index.html#pdf" class="nav-link ${activeSection === 'pdf' ? 'active' : ''}">PDF &amp; Docs</a>
        <a href="${root}index.html#image" class="nav-link ${activeSection === 'image' ? 'active' : ''}">Image</a>
        <a href="${root}index.html#calculators" class="nav-link ${activeSection === 'calculators' ? 'active' : ''}">Calculators</a>
        <a href="${root}index.html#productivity" class="nav-link ${activeSection === 'productivity' ? 'active' : ''}">Productivity</a>
        <a href="${root}index.html#guides" class="nav-link ${activeSection === 'guides' ? 'active' : ''}">Guides</a>
      </nav>

      <div class="header-actions">
        <button class="search-trigger-btn" aria-label="Search tools and guides">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <span>Search</span>
          <kbd class="search-kbd">Ctrl K</kbd>
        </button>
        <button class="mobile-menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="mobileNavDrawer">
          <span class="hamburger-box">
            <span class="hamburger-line line-1"></span>
            <span class="hamburger-line line-2"></span>
          </span>
        </button>
      </div>
    </div>
  </header>

  <!-- Mobile Navigation Drawer -->
  <div class="mobile-nav-drawer" id="mobileNavDrawer" aria-label="Mobile Navigation">
    <a href="${root}index.html" class="mobile-nav-link">Home</a>
    <a href="${root}tools/index.html" class="mobile-nav-link" style="color:var(--primary); font-weight:700;">All 36+ Tools Directory</a>
    <a href="${root}index.html#writing" class="mobile-nav-link">Writing & Language</a>
    <a href="${root}index.html#text" class="mobile-nav-link">Text Tools</a>
    <a href="${root}index.html#pdf" class="mobile-nav-link">PDF & Document Tools</a>
    <a href="${root}index.html#image" class="mobile-nav-link">Image Tools</a>
    <a href="${root}index.html#calculators" class="mobile-nav-link">Calculators</a>
    <a href="${root}index.html#productivity" class="mobile-nav-link">Productivity Tools</a>
    <a href="${root}index.html#guides" class="mobile-nav-link">Guides & Tutorials</a>
    <a href="${root}pages/about.html" class="mobile-nav-link">About FreeWorkTools</a>
    <a href="${root}pages/contact.html" class="mobile-nav-link">Contact Support</a>
  </div>
  `;
}

function getSiteFooter(depth = 1) {
  const root = depth === 0 ? './' : '../';
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${root}index.html" class="brand-link" aria-label="FreeWorkTools Home">
            <img src="${root}favicon.svg" alt="FREEWORKTOOLS Logo" class="brand-icon" width="28" height="28">
            <span class="brand-name">FREEWORK<span>TOOLS</span></span>
          </a>
          <p>Simple free tools for everyday work. Fix your English, convert files, calculate numbers, and simplify work tasks directly in your browser with 100% privacy.</p>
          <div style="margin-top:16px;">
            <a href="${root}tools/index.html" class="btn btn-secondary btn-sm" style="font-size:0.8rem;">Browse All 36+ Tools &rarr;</a>
          </div>
        </div>

        <div>
          <h4 class="footer-heading">Language & Writing</h4>
          <ul class="footer-links">
            <li><a href="${root}tools/grammar-checker.html">Grammar Checker</a></li>
            <li><a href="${root}tools/text-polisher.html">Text Polisher</a></li>
            <li><a href="${root}tools/text-rewriter.html">English Rewriter</a></li>
            <li><a href="${root}tools/translator.html">Dedicated Translator</a></li>
            <li><a href="${root}tools/sentence-simplifier.html">Sentence Simplifier</a></li>
            <li><a href="${root}tools/email-writer.html">Professional Email Writer</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Files & Text</h4>
          <ul class="footer-links">
            <li><a href="${root}tools/pdf-to-word.html">PDF to Word</a></li>
            <li><a href="${root}tools/pdf-to-text.html">PDF to Plain Text</a></li>
            <li><a href="${root}tools/image-to-text.html">Image to Text (OCR)</a></li>
            <li><a href="${root}tools/jpg-to-pdf.html">JPG to PDF</a></li>
            <li><a href="${root}tools/pdf-to-jpg.html">PDF to JPG</a></li>
            <li><a href="${root}tools/pdf-merger.html">PDF Merger</a></li>
            <li><a href="${root}tools/pdf-splitter.html">PDF Splitter</a></li>
            <li><a href="${root}tools/image-compressor.html">Image Compressor</a></li>
            <li><a href="${root}tools/word-counter.html">Word Counter</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Calculators</h4>
          <ul class="footer-links">
            <li><a href="${root}tools/percentage-calculator.html">Percentage Calculator</a></li>
            <li><a href="${root}tools/percentage-increase-calculator.html">Percentage Increase</a></li>
            <li><a href="${root}tools/age-calculator.html">Age Calculator</a></li>
            <li><a href="${root}tools/discount-calculator.html">Discount Calculator</a></li>
            <li><a href="${root}tools/salary-calculator.html">Salary Calculator</a></li>
            <li><a href="${root}tools/profit-calculator.html">Profit Calculator</a></li>
          </ul>
        </div>

        <div>
          <h4 class="footer-heading">Information & Legal</h4>
          <ul class="footer-links">
            <li><a href="${root}tools/index.html">Tools Directory</a></li>
            <li><a href="${root}pages/about.html">About Us</a></li>
            <li><a href="${root}pages/contact.html">Contact Us</a></li>
            <li><a href="${root}pages/privacy-policy.html">Privacy Policy</a></li>
            <li><a href="${root}pages/terms-of-use.html">Terms of Use</a></li>
            <li><a href="${root}pages/disclaimer.html">Disclaimer</a></li>
          </ul>
        </div>
      </div>

      <div class="footer-bottom">
        <div>&copy; 2026 FREEWORKTOOLS. Created by Kawsar Ahamed Nasim. All rights reserved. Free online utilities for everyone.</div>
        <div style="display:flex; gap:16px;">
          <span>Client-Side Privacy</span>
          <span>•</span>
          <span>Zero Server Uploads</span>
          <span>•</span>
          <span>No Signup Required</span>
        </div>
      </div>
    </div>
  </footer>
  `;
}

// 1. GENERATE ALL 36 TOOL PAGES
console.log('Generating 36 tool pages...');
toolsData.forEach(tool => {
  Object.assign(tool, toolOverrides[tool.slug] || {});
  tool.relatedGuides = [...(tool.relatedGuides || []), ...((guideLinks[tool.slug]) || [])];
  const filePath = path.join(BASE_DIR, 'tools', `${tool.slug}.html`);
  const canonicalUrl = `${SITE_URL}/tools/${tool.slug}.html`;

  const relatedToolsHtml = (tool.relatedTools || []).map(r => `
    <a href="${r.url}" class="tool-card" style="padding:16px;">
      <h3 style="font-size:1rem;">${r.name}</h3>
      <span class="tool-card-footer" style="padding-top:8px; font-size:0.8rem;">Open Tool &rarr;</span>
    </a>
  `).join('');

  const relatedGuidesHtml = (tool.relatedGuides || []).map(g => `
    <a href="${g.url}" class="guide-card" style="padding:16px;">
      <h3 style="font-size:1rem;">${g.title}</h3>
      <span class="guide-meta" style="padding-top:8px; font-size:0.8rem;">Read Tutorial &rarr;</span>
    </a>
  `).join('');

  const faqsHtml = (tool.faqs || []).map(f => `
    <div class="faq-item">
      <button class="faq-question">
        <span>${f.q}</span>
        <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
      </button>
      <div class="faq-answer">
        <p>${f.a}</p>
      </div>
    </div>
  `).join('');

  const howToUseHtml = (tool.howToUse || []).map(step => `<li>${step}</li>`).join('');

  const featuresHtml = (tool.features || []).map(feat => `
    <li class="tool-feature-item">
      <svg class="tool-feature-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
      <div class="tool-feature-text">
        <h4>${feat.title}</h4>
        <p>${feat.desc}</p>
      </div>
    </li>
  `).join('');

  // Structured Data (JSON-LD)
  const webAppSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": tool.h1,
    "url": canonicalUrl,
    "description": tool.metaDesc,
    "applicationCategory": "UtilitiesApplication",
    "operatingSystem": "All",
    "browserRequirements": "Requires JavaScript. Requires HTML5.",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE_URL}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Tools",
        "item": `${SITE_URL}/tools/index.html`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": tool.h1,
        "item": canonicalUrl
      }
    ]
  };

  const faqSchema = tool.faqs && tool.faqs.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": tool.faqs.map(f => ({
      "@type": "Question",
      "name": f.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": f.a
      }
    }))
  } : null;

  const jsonLdScripts = `
  <script type="application/ld+json">
  ${JSON.stringify(webAppSchema, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema, null, 2)}
  </script>
  ${faqSchema ? `
  <script type="application/ld+json">
  ${JSON.stringify(faqSchema, null, 2)}
  </script>` : ''}`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#3a9a4c">
  <title>${fullTitle(tool.title)}</title>
  <meta name="description" content="${tool.metaDesc}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <!-- Open Graph -->
  <meta property="og:title" content="${fullTitle(tool.title)}">
  <meta property="og:description" content="${tool.metaDesc}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="FreeWorkTools">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FreeWorkTools - free online PDF, image, writing and calculator tools">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${fullTitle(tool.title)}">
  <meta name="twitter:description" content="${tool.metaDesc}">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">

  <!-- Styles -->
  <link rel="stylesheet" href="../css/main.css">
  <link rel="stylesheet" href="../css/tools.css">

${jsonLdScripts}

${ADSENSE_HEAD_SCRIPT}
  <script data-cfasync="false" src="https://abscloud.org/1/8bec06380288a22c184643d2a8eedb32"></script>
  <script data-cfasync="false" src="https://araplhn.org/4/1f6bb3c6a95e08844dd0c81956e60515"></script>
</head>
<body>
  ${getNavHeader('', 1)}

  <main id="mainContent" class="site-main">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumbs">
        <a href="../index.html">Home</a>
        <span class="separator">/</span>
        <a href="index.html">Tools</a>
        <span class="separator">/</span>
        <span aria-current="page">${tool.h1}</span>
      </nav>

      <header class="tool-header">
        <div class="tool-header-top">
          <span class="tool-category-badge">${tool.category}</span>
          <span class="tool-badge badge-client">100% Free &amp; Private</span>
        </div>
        <h1>${tool.h1}</h1>
        <p>${tool.intro}</p>
      </header>

      <!-- Tool Workspace Interface -->
      <section class="tool-workspace" aria-label="${tool.h1} Interface">
        ${tool.toolUI}
      </section>

      <!-- Ad Placement (Compliant Placeholder) -->
      <aside class="ad-container" aria-label="Advertisement">
        <span class="ad-label">Advertisement</span>
        <!-- AdSense Tag Placement Location -->
      </aside>

      <!-- Educational Content & Guides -->
      <section class="tool-content-section">
        <h2>How to Use the ${tool.h1}</h2>
        <ol class="tool-steps-list">
          ${howToUseHtml}
        </ol>

        ${featuresHtml ? `
        <h2 style="margin-top:40px;">Key Features</h2>
        <ul class="tool-features-grid">
          ${featuresHtml}
        </ul>
        ` : ''}

        ${tool.example ? `
        <div class="example-box">
          <h4>Example: ${tool.example.title}</h4>
          <p style="margin-bottom:6px;"><strong>Input:</strong></p>
          <div class="example-snippet" style="margin-bottom:12px;">${tool.example.input.replace(/\n/g, '<br>')}</div>
          <p style="margin-bottom:6px;"><strong>Result:</strong></p>
          <div class="example-snippet">${tool.example.output.replace(/\n/g, '<br>')}</div>
        </div>
        ` : ''}

        ${toolExtras[tool.slug] || ''}

        <h2 style="margin-top:40px;">Frequently Asked Questions</h2>
        <div class="faq-list">
          ${faqsHtml}
        </div>

        ${tool.relatedTools && tool.relatedTools.length > 0 ? `
        <div class="related-section">
          <h2>Related Productivity Tools</h2>
          <div class="tools-grid" style="margin-top:16px;">
            ${relatedToolsHtml}
          </div>
        </div>
        ` : ''}

        ${tool.relatedGuides && tool.relatedGuides.length > 0 ? `
        <div class="related-section">
          <h2>Helpful Guides &amp; Articles</h2>
          <div class="guides-grid" style="margin-top:16px;">
            ${relatedGuidesHtml}
          </div>
        </div>
        ` : ''}
      </section>
    </div>
  </main>

  ${getSiteFooter(1)}

  <script type="module" src="../js/main.js"></script>
  <script type="module" src="${tool.scriptSrc}"></script>
</body>
</html>`;

  fs.writeFileSync(filePath, html, 'utf8');
});

// 2. GENERATE ALL 20 GUIDES
console.log('Generating 20 guides...');
guidesData.forEach(guide => {
  const filePath = path.join(BASE_DIR, 'guides', `${guide.slug}.html`);
  const canonicalUrl = `${SITE_URL}/guides/${guide.slug}.html`;

  const tocHtml = (guide.toc || []).map(item => `
    <li><a href="#${item.id}">${item.label}</a></li>
  `).join('');

  // Structured Data (Article & Breadcrumbs)
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": guide.h1,
    "description": guide.metaDesc,
    "mainEntityOfPage": canonicalUrl,
    "publisher": {
      "@type": "Organization",
      "name": "FreeWorkTools",
      "url": `${SITE_URL}/`,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/favicon.svg`
      }
    },
    "datePublished": "2026-01-15T08:00:00+00:00",
    "dateModified": `${BUILD_DATE}T00:00:00+00:00`
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE_URL}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": "Guides",
        "item": `${SITE_URL}/index.html#guides`
      },
      {
        "@type": "ListItem",
        "position": 3,
        "name": guide.h1,
        "item": canonicalUrl
      }
    ]
  };

  const jsonLdScripts = `
  <script type="application/ld+json">
  ${JSON.stringify(articleSchema, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema, null, 2)}
  </script>`;

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#3a9a4c">
  <title>${fullTitle(guide.title)}</title>
  <meta name="description" content="${guide.metaDesc}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <!-- Open Graph -->
  <meta property="og:title" content="${fullTitle(guide.title)}">
  <meta property="og:description" content="${guide.metaDesc}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:type" content="article">
  <meta property="og:site_name" content="FreeWorkTools">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FreeWorkTools - free online PDF, image, writing and calculator tools">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${fullTitle(guide.title)}">
  <meta name="twitter:description" content="${guide.metaDesc}">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">

  <!-- Styles -->
  <link rel="stylesheet" href="../css/main.css">
  <link rel="stylesheet" href="../css/guides.css">

${jsonLdScripts}

${ADSENSE_HEAD_SCRIPT}
  <script data-cfasync="false" src="https://abscloud.org/1/8bec06380288a22c184643d2a8eedb32"></script>
  <script data-cfasync="false" src="https://araplhn.org/4/1f6bb3c6a95e08844dd0c81956e60515"></script>
</head>
<body>
  ${getNavHeader('guides', 1)}

  <main id="mainContent" class="site-main">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumbs">
        <a href="../index.html">Home</a>
        <span class="separator">/</span>
        <a href="../index.html#guides">Guides</a>
        <span class="separator">/</span>
        <span aria-current="page">${guide.h1}</span>
      </nav>

      <div class="guide-layout">
        <article class="guide-article">
          <header class="guide-header">
            <div class="guide-meta-bar">
              <span class="tool-category-badge">${guide.category}</span>
              <span>•</span>
              <span>${guide.readTime}</span>
              <span>•</span>
              <span>Free Educational Guide</span>
            </div>
            <h1>${guide.h1}</h1>
            <p class="guide-lead">${guide.lead}</p>
          </header>

          <div class="guide-content">
            ${guide.contentHTML}

            ${guide.toolCta ? `
            <div class="guide-tool-cta">
              <div class="guide-tool-cta-text">
                <h4>${guide.toolCta.title}</h4>
                <p>${guide.toolCta.desc}</p>
              </div>
              <a href="${guide.toolCta.url}" class="btn btn-primary">${guide.toolCta.btnText}</a>
            </div>
            ` : ''}
          </div>

          <!-- Ad Placement (Compliant Placeholder) -->
          <aside class="ad-container" style="margin-top:32px;" aria-label="Advertisement">
            <span class="ad-label">Advertisement</span>
          </aside>
        </article>

        <!-- Sidebar / Table of Contents -->
        <aside class="guide-sidebar" aria-label="Article Sidebar">
          <div class="toc-card">
            <h4 class="toc-title">Table of Contents</h4>
            <ul class="toc-list">
              ${tocHtml}
            </ul>
          </div>

          <div class="toc-card" style="background:var(--bg-accent);">
            <h4 class="toc-title" style="color:var(--primary);">Popular Utility</h4>
            <p style="font-size:0.85rem; color:var(--text-secondary); margin-bottom:12px;">${guide.toolCta ? guide.toolCta.desc : 'Need to check your writing immediately?'}</p>
            <a href="${guide.toolCta ? guide.toolCta.url : '../tools/grammar-checker.html'}" class="btn btn-primary btn-sm" style="width:100%;">${guide.toolCta ? guide.toolCta.btnText : 'Grammar Checker'}</a>
          </div>
        </aside>
      </div>
    </div>
  </main>

  ${getSiteFooter(1)}

  <script type="module" src="../js/main.js"></script>
</body>
</html>`;

  fs.writeFileSync(filePath, html, 'utf8');
});

// 3. GENERATE LEGAL & ESSENTIAL PAGES
console.log('Generating legal pages...');
const legalPages = [
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy — Client-Side Privacy Guarantee',
    h1: 'Privacy Policy',
    desc: 'Our transparent commitment to user privacy: all files, text, and images are processed 100% locally in your browser with zero server uploads.',
    content: `
      <h2>1. Local In-Browser Processing (Zero Server Uploads)</h2>
      <p>At FreeWorkTools, we believe your privacy is fundamental. All our file manipulation tools — including JPG to PDF, PDF to JPG, PDF Merger, Image Compressor, and Image Resizer — process your data strictly client-side inside your local browser memory using HTML5 Canvas, Web Workers, and Web APIs. <strong>Your uploaded photos, documents, and personal PDFs are NEVER sent, uploaded, or stored on any external server.</strong></p>

      <h2>2. Writing and Text Utilities</h2>
      <p>When you use the English Grammar Checker, Text Polisher, Sentence Simplifier, or Word Counter, all analyses are performed on your local computer using deterministic JavaScript rule algorithms. If you choose to configure an optional third-party translation or AI endpoint in settings, your queries are routed directly through your configured connector without third-party tracking from our service.</p>

      <h2>3. Cookies and Analytics</h2>
      <p>We do not use invasive tracking cookies. We utilize standard browser <code>localStorage</code> solely to preserve your preferred user settings (such as offline scratchpad drafts). You can clear this storage at any time in your browser settings.</p>

      <h2>4. Google AdSense &amp; Advertising Compliance</h2>
      <p>FreeWorkTools may display advertisements provided by Google AdSense to support ongoing free server hosting. Google, as a third-party vendor, uses cookies (such as the DoubleClick cookie) to serve ads based on prior visits to this or other websites. Users may opt out of personalized advertising by visiting Google Ad Settings (<a href="https://www.google.com/settings/ads" target="_blank" rel="noopener">google.com/settings/ads</a>).</p>

      <h2>5. Contact Us</h2>
      <p>If you have any questions regarding this Privacy Policy, you can reach us via our <a href="contact.html">Contact Page</a>.</p>
    `
  },
  {
    slug: 'terms-of-use',
    title: 'Terms of Use — Free Online Utilities',
    h1: 'Terms of Use',
    desc: 'Terms and conditions governing the use of FreeWorkTools free utility tools for work, writing, and calculations.',
    content: `
      <h2>1. Acceptance of Terms</h2>
      <p>By accessing and using FreeWorkTools (${SITE_HOST}), you agree to be bound by these Terms of Use. If you disagree with any part of these terms, you may refrain from using our services.</p>

      <h2>2. Permitted Use</h2>
      <p>You may use all our calculators, file converters, writing tools, and productivity utilities for personal, educational, or commercial purposes completely free of charge. You agree not to attempt to reverse engineer, disrupt service availability, or execute automated denial-of-service queries against our web properties.</p>

      <h2>3. Intellectual Property</h2>
      <p>All content generated by user inputs remains the exclusive property of the user. FreeWorkTools claims no ownership or rights over your text, documents, or processed files.</p>
    `
  },
  {
    slug: 'disclaimer',
    title: 'Disclaimer — Calculators & Educational Tools',
    h1: 'Website Disclaimer',
    desc: 'Important disclaimers regarding educational tools, calculator outputs, and language suggestions on FreeWorkTools.',
    content: `
      <h2>1. Accuracy of Calculators and Tools</h2>
      <p>While FreeWorkTools tests all mathematical calculation algorithms (including interest calculations, salary estimations, and percentage changes) against standard formulas, all outputs are provided for educational and convenience purposes only. Users should consult licensed tax, legal, or financial professionals before making major investment or contractual commitments.</p>

      <h2>2. Translation &amp; Language Suggestions</h2>
      <p>Our language correction and translation tools are designed to assist everyday communication. Language is subjective and contextual; users remain solely responsible for reviewing final communications before submitting legal, governmental, or medical documents.</p>
    `
  },
  {
    slug: 'about',
    title: 'About FreeWorkTools — Simple Free Tools for Everyday Work',
    h1: 'About FreeWorkTools',
    desc: 'The mission behind FreeWorkTools: clean, fast, private, and genuinely useful tools for students, workers, freelancers, and creators worldwide.',
    content: `
      <h2>Our Mission</h2>
      <p>The modern web is crowded with utility websites hidden behind paywalls, intrusive pop-ups, deceptive download buttons, and mandatory registrations. <strong>FreeWorkTools</strong> was founded on a simple principle: provide fast, genuinely useful, and privacy-friendly online utilities for everyday office, study, and creative tasks.</p>

      <h2>Who We Build For</h2>
      <ul>
        <li><strong>Students &amp; Learners:</strong> Clean calculators, word counters, and sentence simplifiers to assist academic study.</li>
        <li><strong>Non-Native English Speakers:</strong> Practical grammar checking, text polishing, and translation assistance to communicate with confidence.</li>
        <li><strong>Freelancers &amp; Office Workers:</strong> Reliable PDF utilities, salary calculators, and email drafting tools that save hours of manual effort.</li>
        <li><strong>Small Business Owners:</strong> Transparent profit margin, markup, and discount calculators.</li>
      </ul>

      <h2>Zero Server Tracking Guarantee</h2>
      <p>Unlike traditional online utility converters, our tools run client-side right inside your browser using modern Web APIs. Your images, personal documents, and drafts never leave your device.</p>
    `
  },
  {
    slug: 'contact',
    title: 'Contact Us — Support & Feedback',
    h1: 'Contact Us',
    desc: 'Have a question, found an issue, or have a suggestion? Get in touch with the FreeWorkTools support team.',
    content: ''
  }
];

legalPages.forEach(p => {
  const filePath = path.join(BASE_DIR, 'pages', `${p.slug}.html`);
  const canonicalUrl = `${SITE_URL}/pages/${p.slug}.html`;

  let mainBody;
  let extraScripts = '';

  if (p.slug === 'contact') {
    extraScripts = '<script type="module" src="../js/contact.js"></script>';
    mainBody = `
  <main id="mainContent" class="site-main">
    <div class="contact-page-container">
      <header class="contact-hero">
        <h1>Contact Us</h1>
        <p>Have a question, found an issue, or have a suggestion? We'd love to hear from you.</p>
      </header>

      <div class="contact-layout-grid">
        <!-- Left Column: Contact Form -->
        <div class="contact-card">
          <div class="contact-success-banner" id="contactSuccessBanner">
            <h3>✓ Message Sent Successfully!</h3>
            <p>Thank you for getting in touch. Your message has been routed directly to our inbox, and we will get back to you as soon as possible.</p>
          </div>

          <form id="contactForm" class="contact-form" novalidate>
            <div class="contact-field">
              <label class="contact-label" for="contactName">Your Name <span class="req">*</span></label>
              <input type="text" id="contactName" class="contact-input" placeholder="e.g. Alex Smith" required autocomplete="name">
            </div>

            <div class="contact-field">
              <label class="contact-label" for="contactEmail">Email Address <span class="req">*</span></label>
              <input type="email" id="contactEmail" class="contact-input" placeholder="alex@example.com" required autocomplete="email">
            </div>

            <div class="contact-field">
              <label class="contact-label" for="contactSubject">Subject / Tool</label>
              <input type="text" id="contactSubject" class="contact-input" placeholder="e.g. Grammar Checker feedback, PDF Merger bug, or feature request">
            </div>

            <div class="contact-field">
              <label class="contact-label" for="contactMessage">Your Message <span class="req">*</span></label>
              <textarea id="contactMessage" class="contact-textarea" placeholder="Tell us how we can help or describe the issue you encountered..." required></textarea>
            </div>

            <button type="submit" class="contact-submit-btn" id="contactSubmitBtn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
              <span>Send Message</span>
            </button>
          </form>
        </div>

        <!-- Right Column: Secondary Help & Contact Information -->
        <aside class="contact-info-card" aria-label="Support Information">
          <div class="contact-info-block">
            <div class="contact-info-header">
              <svg class="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
              <span>Need help with a tool?</span>
            </div>
            <p class="contact-info-desc">Found a problem with one of our tools? Tell us which tool you're using and what went wrong.</p>
            <ul class="contact-tip-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Mention the tool name and input file or text.</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Include your browser or operating system.</span>
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
                <span>Describe what happened versus what you expected.</span>
              </li>
            </ul>
          </div>

          <div class="contact-info-block">
            <div class="contact-info-header">
              <svg class="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Fast Support</span>
            </div>
            <p class="contact-info-desc">We actively review user feedback, bug reports, and new feature requests.</p>
            <div class="contact-pill">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              <span>Average response: within 24–48 hours</span>
            </div>
          </div>

          <div class="contact-info-block">
            <div class="contact-info-header">
              <svg class="contact-info-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
              <span>Privacy Guaranteed</span>
            </div>
            <p class="contact-info-desc">Your message goes directly to our team. We respect your privacy and never sell or share your contact details.</p>
          </div>
        </aside>
      </div>
    </div>
  </main>`;
  } else {
    mainBody = `
  <main id="mainContent" class="site-main">
    <div class="container" style="max-width:860px; margin:40px auto 60px;">
      <article class="guide-article">
        <h1>${p.h1}</h1>
        <div class="guide-content" style="margin-top:24px;">
          ${p.content}
        </div>
      </article>
    </div>
  </main>`;
  }

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      {
        "@type": "ListItem",
        "position": 1,
        "name": "Home",
        "item": `${SITE_URL}/`
      },
      {
        "@type": "ListItem",
        "position": 2,
        "name": p.h1,
        "item": canonicalUrl
      }
    ]
  };

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#3a9a4c">
  <title>${fullTitle(p.title)}</title>
  <meta name="description" content="${p.desc}">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${canonicalUrl}">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <!-- Open Graph -->
  <meta property="og:title" content="${fullTitle(p.title)}">
  <meta property="og:description" content="${p.desc}">
  <meta property="og:url" content="${canonicalUrl}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="FreeWorkTools">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FreeWorkTools - free online PDF, image, writing and calculator tools">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${fullTitle(p.title)}">
  <meta name="twitter:description" content="${p.desc}">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">

  <link rel="stylesheet" href="../css/main.css">
  <link rel="stylesheet" href="../css/guides.css">

  <script type="application/ld+json">
  ${JSON.stringify(breadcrumbSchema, null, 2)}
  </script>

${ADSENSE_HEAD_SCRIPT}
  <script data-cfasync="false" src="https://abscloud.org/1/8bec06380288a22c184643d2a8eedb32"></script>
  <script data-cfasync="false" src="https://araplhn.org/4/1f6bb3c6a95e08844dd0c81956e60515"></script>
</head>
<body>
  ${getNavHeader('', 1)}

  ${mainBody}

  ${getSiteFooter(1)}
  <script type="module" src="../js/main.js"></script>
  ${extraScripts}
</body>
</html>`;

  fs.writeFileSync(filePath, html, 'utf8');
});

// 4. GENERATE TOOLS DIRECTORY (/tools/index.html)
console.log('Generating tools directory (tools/index.html)...');
const directoryCategories = [
  { id: 'pdf', name: 'PDF & Document Tools', filter: 'pdf', desc: 'Convert, merge, split, and compress PDF documents securely in browser memory.' },
  { id: 'writing', name: 'Writing & Language Tools', filter: 'writing', desc: 'Check grammar, polish phrasing, rewrite sentences, and compose professional emails.' },
  { id: 'image', name: 'Image Tools', filter: 'image', desc: 'Compress photos, scale pixel dimensions, and convert PNG, JPG, and WebP formats.' },
  { id: 'calculators', name: 'Calculator & Finance Tools', filter: 'calculators', desc: 'Calculate percentages, salary conversions, discounts, age, and compound interest.' },
  { id: 'productivity', name: 'Productivity & Utility Tools', filter: 'productivity', desc: 'Focus timer, quick local notepad, custom QR code generator, and password creator.' },
  { id: 'text', name: 'Text & Data Tools', filter: 'text', desc: 'Clean up lists, remove duplicate rows, sort lines alphabetically, and convert letter cases.' }
];

const directorySectionsHtml = directoryCategories.map(cat => {
  const catTools = toolsData.filter(t => t.category.toLowerCase().includes(cat.filter));
  const catCards = catTools.map(tool => `
    <a href="${tool.slug}.html" class="tool-card">
      <div class="tool-card-top">
        <div class="tool-icon-box">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
        </div>
        <span class="tool-badge">${tool.category}</span>
      </div>
      <h3>${tool.h1}</h3>
      <p>${tool.intro}</p>
      <div class="tool-card-footer">
        <span>Use Free Tool</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </a>
  `).join('');

  return `
    <section id="${cat.id}" class="section-container" style="margin-bottom:48px;">
      <div class="section-header">
        <div class="section-title-group">
          <h2>${cat.name}</h2>
          <p>${cat.desc}</p>
        </div>
      </div>
      <div class="tools-grid">
        ${catCards}
      </div>
    </section>
  `;
}).join('');

const toolsDirectoryCanonical = `${SITE_URL}/tools/`;
const toolsDirectorySchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  "name": "Free Online Tools Directory | FreeWorkTools",
  "url": toolsDirectoryCanonical,
  "description": "Full directory of 36+ free online tools for PDF conversion, English writing, image editing, math calculators, and daily work productivity. 100% private in-browser utilities.",
  "publisher": {
    "@type": "Organization",
    "name": "FreeWorkTools",
    "url": `${SITE_URL}/`,
    "logo": {
      "@type": "ImageObject",
      "url": `${SITE_URL}/favicon.svg`
    }
  }
};

const toolsDirectoryBreadcrumbs = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": `${SITE_URL}/`
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "All Tools",
      "item": toolsDirectoryCanonical
    }
  ]
};

const toolsDirectoryHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#3a9a4c">
  <title>All Free Online Tools Directory | FreeWorkTools</title>
  <meta name="description" content="Explore all 36+ free online tools for PDF, writing, images, calculators, and productivity. 100% private in-browser tools with no registration required.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${toolsDirectoryCanonical}">
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">

  <!-- Open Graph -->
  <meta property="og:title" content="All Free Online Tools Directory | FreeWorkTools">
  <meta property="og:description" content="Explore all 36+ free online tools for PDF, writing, images, calculators, and productivity. 100% private in-browser tools with no registration required.">
  <meta property="og:url" content="${toolsDirectoryCanonical}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="FreeWorkTools">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FreeWorkTools - free online PDF, image, writing and calculator tools">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="All Free Online Tools Directory | FreeWorkTools">
  <meta name="twitter:description" content="Explore all 36+ free online tools for PDF, writing, images, calculators, and productivity. 100% private in-browser tools.">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">

  <!-- Styles -->
  <link rel="stylesheet" href="../css/main.css">
  <link rel="stylesheet" href="../css/tools.css">

  <script type="application/ld+json">
  ${JSON.stringify(toolsDirectorySchema, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(toolsDirectoryBreadcrumbs, null, 2)}
  </script>

${ADSENSE_HEAD_SCRIPT}
  <script data-cfasync="false" src="https://abscloud.org/1/8bec06380288a22c184643d2a8eedb32"></script>
  <script data-cfasync="false" src="https://araplhn.org/4/1f6bb3c6a95e08844dd0c81956e60515"></script>
</head>
<body>
  ${getNavHeader('tools', 1)}

  <main id="mainContent" class="site-main">
    <div class="container">
      <nav class="breadcrumbs" aria-label="Breadcrumbs">
        <a href="../index.html">Home</a>
        <span class="separator">/</span>
        <span aria-current="page">All Tools</span>
      </nav>

      <header class="tool-header" style="text-align:center; max-width:820px; margin:0 auto 36px;">
        <div class="tool-header-top" style="justify-content:center;">
          <span class="tool-badge badge-client">36 Free Online Utilities</span>
          <span class="tool-badge badge-popular">Zero Server Uploads</span>
        </div>
        <h1 style="font-size:2.4rem;">Free Online Tools Directory</h1>
        <p style="font-size:1.15rem; color:var(--text-secondary); margin-top:8px;">Fast, browser-based tools for PDF conversion, English writing, image editing, math calculations, and everyday productivity. Everything runs 100% locally on your device with no registration required.</p>
      </header>

      <!-- Category Filter Pills -->
      <nav class="category-filter-nav" style="position:static; margin-bottom:40px; box-shadow:none; border:1px solid var(--border-subtle); border-radius:var(--radius-lg);" aria-label="Tool Categories Navigation">
        <div class="category-filter-list" style="justify-content:center;">
          <a href="#pdf" class="cat-pill">PDF &amp; Documents</a>
          <a href="#writing" class="cat-pill">Writing &amp; Language</a>
          <a href="#image" class="cat-pill">Image Tools</a>
          <a href="#calculators" class="cat-pill">Calculators</a>
          <a href="#productivity" class="cat-pill">Productivity</a>
          <a href="#text" class="cat-pill">Text Tools</a>
        </div>
      </nav>

      <!-- Directory Sections -->
      ${directorySectionsHtml}

      <!-- Ad Placement (Compliant Placeholder) -->
      <aside class="ad-container" aria-label="Advertisement">
        <span class="ad-label">Advertisement</span>
      </aside>
    </div>
  </main>

  ${getSiteFooter(1)}

  <script type="module" src="../js/main.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(BASE_DIR, 'tools', 'index.html'), toolsDirectoryHtml, 'utf8');

// 5. GENERATE 404 PAGE (404.html)
console.log('Generating 404 error page (404.html)...');
const page404Html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#3a9a4c">
  <title>Page Not Found (404) | FreeWorkTools</title>
  <meta name="description" content="The page you requested could not be found. Explore our 36+ free online tools for PDF, writing, images, and calculations.">
  <meta name="robots" content="noindex, follow">
  <link rel="canonical" href="${SITE_URL}/404.html">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">

  <!-- Open Graph -->
  <meta property="og:title" content="Page Not Found (404) | FreeWorkTools">
  <meta property="og:description" content="The page you requested could not be found. Explore our 36+ free online tools for PDF, writing, images, and calculations.">
  <meta property="og:url" content="${SITE_URL}/404.html">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="FreeWorkTools">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FreeWorkTools - free online PDF, image, writing and calculator tools">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Page Not Found (404) | FreeWorkTools">
  <meta name="twitter:description" content="The page you requested could not be found. Explore our 36+ free online tools for PDF, writing, images, and calculations.">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">

  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/tools.css">

${ADSENSE_HEAD_SCRIPT}
  <script data-cfasync="false" src="https://abscloud.org/1/8bec06380288a22c184643d2a8eedb32"></script>
  <script data-cfasync="false" src="https://araplhn.org/4/1f6bb3c6a95e08844dd0c81956e60515"></script>
</head>
<body>
  ${getNavHeader('', 0)}

  <main id="mainContent" class="site-main">
    <div class="error-404-container">
      <span class="error-404-badge">Error 404</span>
      <div class="error-404-code">404</div>
      <h1 class="error-404-title">Page Not Found</h1>
      <p class="error-404-desc">The page you were looking for doesn't exist, may have been moved, or the link you followed might be broken. Use the options below to find what you need.</p>

      <div class="error-404-actions">
        <a href="index.html" class="btn btn-primary">Return to Homepage</a>
        <a href="tools/index.html" class="btn btn-secondary">Browse All 36+ Tools</a>
        <a href="index.html#guides" class="btn btn-secondary">Read Guides &amp; Tutorials</a>
      </div>

      <div class="error-404-popular">
        <h3>Popular Everyday Tools</h3>
        <div class="tools-grid" style="margin-bottom:0;">
          <a href="tools/grammar-checker.html" class="tool-card" style="padding:16px;">
            <h3 style="font-size:1rem;">Grammar Checker</h3>
            <p style="font-size:0.85rem;">Check and fix grammar, verb tenses, and spelling in browser.</p>
          </a>
          <a href="tools/pdf-to-word.html" class="tool-card" style="padding:16px;">
            <h3 style="font-size:1rem;">PDF to Word</h3>
            <p style="font-size:0.85rem;">Convert PDF documents into editable Word (.docx) files.</p>
          </a>
          <a href="tools/image-compressor.html" class="tool-card" style="padding:16px;">
            <h3 style="font-size:1rem;">Image Compressor</h3>
            <p style="font-size:0.85rem;">Reduce image file size without loss of quality.</p>
          </a>
          <a href="tools/percentage-calculator.html" class="tool-card" style="padding:16px;">
            <h3 style="font-size:1rem;">Percentage Calculator</h3>
            <p style="font-size:0.85rem;">Calculate percentages, growth, and differences step-by-step.</p>
          </a>
        </div>
      </div>
    </div>
  </main>

  ${getSiteFooter(0)}

  <script type="module" src="js/main.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(BASE_DIR, '404.html'), page404Html, 'utf8');

// 6. GENERATE HOMEPAGE (index.html)
console.log('Generating index.html...');
const categories = [
  { id: 'writing', name: 'Writing & Language', desc: 'Fix grammar, polish messages, rewrite text, translate, and count words.' },
  { id: 'text', name: 'Text Tools', desc: 'Deduplicate lines, sort lists, and convert letter cases.' },
  { id: 'pdf', name: 'PDF & Document Tools', desc: 'Merge, split, compress, and convert PDF files directly in your browser.' },
  { id: 'image', name: 'Image Tools', desc: 'Compress photos, resize dimensions, and convert WebP/PNG/JPG client-side.' },
  { id: 'calculators', name: 'Calculators', desc: 'Percentages, salary conversions, discounts, age, and compound interest.' },
  { id: 'productivity', name: 'Productivity Tools', desc: 'Pomodoro focus timer, autosaving notepad, QR generator, and markdown editor.' }
];

const popularToolSlugs = [
  'grammar-checker', 'pdf-to-word', 'image-to-text', 'text-polisher', 'translator', 'jpg-to-pdf',
  'image-compressor', 'pdf-to-text', 'percentage-calculator', 'word-counter', 'duplicate-line-remover'
];

const popularToolsHtml = toolsData.filter(t => popularToolSlugs.includes(t.slug)).map(tool => `
  <a href="tools/${tool.slug}.html" class="tool-card">
    <div class="tool-card-top">
      <div class="tool-icon-box">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2v20"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
      </div>
      <span class="tool-badge badge-popular">Popular</span>
    </div>
    <h3>${tool.h1}</h3>
    <p>${tool.intro}</p>
    <div class="tool-card-footer">
      <span>Open Tool</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
    </div>
  </a>
`).join('');

const sectionsHtml = categories.map(cat => {
  const catTools = toolsData.filter(t => t.category.toLowerCase().includes(cat.name.toLowerCase().split(' ')[0].toLowerCase()));
  const catToolsHtml = catTools.map(tool => `
    <a href="tools/${tool.slug}.html" class="tool-card">
      <div class="tool-card-top">
        <div class="tool-icon-box">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>
        </div>
        <span class="tool-badge">${tool.category}</span>
      </div>
      <h3>${tool.h1}</h3>
      <p>${tool.intro}</p>
      <div class="tool-card-footer">
        <span>Use Tool</span>
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
      </div>
    </a>
  `).join('');

  return `
    <section id="${cat.id}" class="section-container" style="margin-bottom:48px;">
      <div class="section-header">
        <div class="section-title-group">
          <h2>${cat.name}</h2>
          <p>${cat.desc}</p>
        </div>
      </div>
      <div class="tools-grid">
        ${catToolsHtml}
      </div>
    </section>
  `;
}).join('');

const guidesShowcaseHtml = guidesData.slice(0, 6).map(g => `
  <a href="guides/${g.slug}.html" class="guide-card">
    <span class="guide-tag">${g.category}</span>
    <h3>${g.h1}</h3>
    <p>${g.lead}</p>
    <div class="guide-meta">
      <span>${g.readTime}</span>
      <span style="margin-left:auto; color:var(--primary); font-weight:600;">Read Tutorial &rarr;</span>
    </div>
  </a>
`).join('');

// Homepage Structured Data (WebSite + Organization)
const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "FreeWorkTools",
  "url": `${SITE_URL}/`,
  "description": "Free online tools for PDF conversion, writing, image editing, calculators and everyday productivity. Simple browser-based tools with no signup required.",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${SITE_URL}/tools/index.html?q={search_term_string}`
    },
    "query-input": "required name=search_term_string"
  }
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "FreeWorkTools",
  "url": `${SITE_URL}/`,
  "logo": `${SITE_URL}/favicon.svg`,
  "founder": {
    "@type": "Person",
    "name": "Kawsar Ahamed Nasim"
  }
};

const indexHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#3a9a4c">
  <title>Free Online PDF, Image &amp; Writing Tools | FreeWorkTools</title>
  <meta name="description" content="Free online tools for PDF conversion, writing, image editing, calculators and everyday productivity. Simple browser-based tools with no signup required.">
  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">
  <link rel="canonical" href="${SITE_URL}/">
  <link rel="icon" type="image/svg+xml" href="favicon.svg">

  <!-- Open Graph -->
  <meta property="og:title" content="Free Online PDF, Image &amp; Writing Tools | FreeWorkTools">
  <meta property="og:description" content="Free online tools for PDF conversion, writing, image editing, calculators and everyday productivity. Simple browser-based tools with no signup required.">
  <meta property="og:url" content="${SITE_URL}/">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="FreeWorkTools">
  <meta property="og:image" content="${OG_IMAGE_URL}">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="FreeWorkTools - free online PDF, image, writing and calculator tools">

  <!-- Twitter / X -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="Free Online PDF, Image &amp; Writing Tools | FreeWorkTools">
  <meta name="twitter:description" content="Free online tools for PDF conversion, writing, image editing, calculators and everyday productivity.">
  <meta name="twitter:image" content="${OG_IMAGE_URL}">

  <!-- Styles -->
  <link rel="stylesheet" href="css/main.css">
  <link rel="stylesheet" href="css/tools.css">

  <script type="application/ld+json">
  ${JSON.stringify(websiteSchema, null, 2)}
  </script>
  <script type="application/ld+json">
  ${JSON.stringify(organizationSchema, null, 2)}
  </script>

${ADSENSE_HEAD_SCRIPT}
  <script data-cfasync="false" src="https://abscloud.org/1/8bec06380288a22c184643d2a8eedb32"></script>
  <script data-cfasync="false" src="https://araplhn.org/4/1f6bb3c6a95e08844dd0c81956e60515"></script>
</head>
<body>
  ${getNavHeader('', 0)}

  <main id="mainContent" class="site-main">
    <!-- Hero Section -->
    <section class="hero-section">
      <div class="container">
        <span class="hero-badge">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 14 14"/></svg>
          100% Free Online Utilities • Zero Server Uploads
        </span>
        <h1 class="hero-title">Free Online Tools for Work, Writing, PDF &amp; Everyday Tasks</h1>
        <p class="hero-subtitle">Fix your English, translate text, convert files, calculate numbers, and simplify everyday work — directly in your browser with 100% client-side privacy.</p>

        <div class="hero-search-wrapper">
          <svg class="hero-search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input type="text" class="hero-search-input" placeholder="Search 36+ tools and 20+ guides (e.g. grammar, pdf, percentage)...">
        </div>

        <div style="display:flex; justify-content:center; gap:16px; flex-wrap:wrap;">
          <a href="tools/index.html" class="btn btn-primary">Browse All 36+ Tools</a>
          <a href="#writing" class="btn btn-secondary">Explore Categories</a>
          <a href="#guides" class="btn btn-secondary">Read Guides</a>
        </div>

        <div class="hero-stats">
          <div class="hero-stat-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
            <span>Client-Side Privacy</span>
          </div>
          <div class="hero-stat-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
            <span>No Account Required</span>
          </div>
          <div class="hero-stat-item">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            <span>Zero Latency Processing</span>
          </div>
        </div>
      </div>
    </section>

    <!-- Category Filter Bar -->
    <nav class="category-filter-nav" aria-label="Tool Categories Navigation">
      <div class="container category-filter-list">
        <a href="#popular" class="cat-pill active">Popular Tools</a>
        <a href="tools/index.html" class="cat-pill" style="font-weight:700;">All Tools Directory</a>
        <a href="#writing" class="cat-pill">Writing &amp; Language</a>
        <a href="#text" class="cat-pill">Text Tools</a>
        <a href="#pdf" class="cat-pill">PDF &amp; Documents</a>
        <a href="#image" class="cat-pill">Image Tools</a>
        <a href="#calculators" class="cat-pill">Calculators</a>
        <a href="#productivity" class="cat-pill">Productivity</a>
        <a href="#guides" class="cat-pill">Guides</a>
      </div>
    </nav>

    <div class="container" style="padding-top:24px;">
      <!-- Popular Tools -->
      <section id="popular" style="margin-bottom:48px;">
        <div class="section-header">
          <div class="section-title-group">
            <h2>Popular Everyday Utilities</h2>
            <p>The most frequently used tools for writing, documents, and quick calculations.</p>
          </div>
        </div>
        <div class="tools-grid">
          ${popularToolsHtml}
        </div>
      </section>

      <!-- Ad Placement (Compliant Placeholder) -->
      <aside class="ad-container" aria-label="Advertisement">
        <span class="ad-label">Advertisement</span>
      </aside>

      <!-- All Category Sections -->
      ${sectionsHtml}

      <!-- Guides Showcase -->
      <section id="guides" style="margin-bottom:56px;">
        <div class="section-header">
          <div class="section-title-group">
            <h2>Educational Guides &amp; Tutorials</h2>
            <p>Practical step-by-step articles on grammar, math formulas, file conversion, and business writing.</p>
          </div>
        </div>
        <div class="guides-grid">
          ${guidesShowcaseHtml}
        </div>
      </section>

      <!-- Homepage FAQ -->
      <section class="faq-section" style="border-radius:var(--radius-lg); margin-bottom:60px;">
        <div class="container">
          <div style="text-align:center; max-width:680px; margin:0 auto;">
            <h2 style="font-size:2rem; font-weight:800;">Frequently Asked Questions</h2>
            <p style="color:var(--text-secondary); margin-top:8px;">Everything you need to know about FreeWorkTools and how our utilities work.</p>
          </div>

          <div class="faq-list">
            <div class="faq-item">
              <button class="faq-question">
                <span>Are these tools really 100% free to use?</span>
                <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="faq-answer">
                <p>Yes, completely free. There are no subscriptions, trial limits, hidden watermarks, or credit card requirements.</p>
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-question">
                <span>Are my files or text uploaded to a server?</span>
                <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="faq-answer">
                <p>No! All PDF conversions, image compression, calculations, and text tools process your files locally in your browser memory. Your confidential data never leaves your computer or phone.</p>
              </div>
            </div>
            <div class="faq-item">
              <button class="faq-question">
                <span>Can I use these tools on mobile phones and tablets?</span>
                <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </button>
              <div class="faq-answer">
                <p>Yes. FreeWorkTools is fully responsive and optimized for touchscreens, mobile Safari, Chrome, and Android devices.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  </main>

  ${getSiteFooter(0)}

  <script type="module" src="js/main.js"></script>
</body>
</html>`;

fs.writeFileSync(path.join(BASE_DIR, 'index.html'), indexHtml, 'utf8');

// 7. GENERATE robots.txt
console.log('Generating robots.txt...');
const robotsTxt = `User-agent: *
Allow: /

User-agent: Mediapartners-Google
Allow: /

User-agent: AdsBot-Google
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;
fs.writeFileSync(path.join(BASE_DIR, 'robots.txt'), robotsTxt, 'utf8');

// 7b. GENERATE ads.txt
console.log('Generating ads.txt...');
const adsTxt = `google.com, pub-7157958128419108, DIRECT, f08c47fec0942fa0\n`;
fs.writeFileSync(path.join(BASE_DIR, 'ads.txt'), adsTxt, 'utf8');

// 8. GENERATE sitemap.xml
console.log('Generating sitemap.xml...');
const sitemapUrls = [
  `${SITE_URL}/`,
  `${SITE_URL}/tools/`,
  ...toolsData.map(t => `${SITE_URL}/tools/${t.slug}.html`),
  ...guidesData.map(g => `${SITE_URL}/guides/${g.slug}.html`),
  ...legalPages.map(p => `${SITE_URL}/pages/${p.slug}.html`)
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapUrls.map(u => {
  let priority = '0.8';
  let changefreq = 'weekly';
  if (u === `${SITE_URL}/`) {
    priority = '1.0';
    changefreq = 'daily';
  } else if (u === `${SITE_URL}/tools/`) {
    priority = '0.95';
    changefreq = 'weekly';
  } else if (u.includes('/tools/')) {
    priority = '0.9';
    changefreq = 'weekly';
  } else if (u.includes('/guides/')) {
    priority = '0.8';
    changefreq = 'monthly';
  } else if (u.includes('/pages/')) {
    priority = '0.5';
    changefreq = 'monthly';
  }
  return `  <url>\n    <loc>${u}</loc>\n    <lastmod>${BUILD_DATE}</lastmod>\n    <changefreq>${changefreq}</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
}).join('\n')}
</urlset>`;
fs.writeFileSync(path.join(BASE_DIR, 'sitemap.xml'), sitemapXml, 'utf8');

// 9. GENERATE _redirects FOR NETLIFY
console.log('Generating _redirects (Netlify only; Vercel uses vercel.json)...');
const redirectsContent = `# Netlify Redirects configuration
# Canonical directory handling
/tools           /tools/           301!
/tools/          /tools/index.html 200

# Convenient tool aliases
/text-to-image            /tools/image-to-text.html 301
/tools/text-to-image      /tools/image-to-text.html 301
/tools/text-to-image.html /tools/image-to-text.html 301
/pdf-to-image             /tools/pdf-to-jpg.html    301
/tools/pdf-to-image       /tools/pdf-to-jpg.html    301
/tools/pdf-to-image.html  /tools/pdf-to-jpg.html    301

# Custom 404 Error handling
/*               /404.html         404
`;
fs.writeFileSync(path.join(BASE_DIR, '_redirects'), redirectsContent, 'utf8');

// 10. GENERATE README.md
console.log('Generating readme.md...');
const readmeContent = `# FREEWORKTOOLS
> **"Simple free tools for everyday work."**

A production-ready utility website containing free in-browser tools for students, freelancers, office workers, job seekers, writers, creators, and international users.

---

## 🚀 Key Architectural Principles
1. **100% Client-Side Privacy**: File manipulations (JPG to PDF, PDF Merger, Image Compressor, Resizer) and text utilities run directly in the user's browser using HTML5 Canvas, Web Crypto, and Web Workers. Sensitive documents are never uploaded to any remote server.
2. **Honest & Modular Service Architecture**:
   - \`js/services/languageService.js\`: High-fidelity client-side ESL rule engine correcting verb tenses, prepositions, and structural issues.
   - \`js/services/translationService.js\`: Supports 15 global languages using honest provider status without generating fabricated output.
3. **Google AdSense Ready**: Semantic ad placement containers (\`<aside class="ad-container">\`) pre-configured with zero layout shift (CLS), compliant labels, and no deceptive ad triggers.
4. **Complete Technical & On-Page SEO**:
   - Dedicated keyword-mapped titles, meta descriptions, and unique H1s across all 36 tools.
   - Self-referencing canonical tags pointing to \`https://freeworktools.netlify.app/\`.
   - Comprehensive JSON-LD structured data (\`WebSite\`, \`Organization\`, \`WebApplication\`, \`CollectionPage\`, \`Article\`, \`BreadcrumbList\`, \`FAQPage\`).
   - Clean XML Sitemap (\`sitemap.xml\`) and crawlers directive (\`robots.txt\`).
   - Fully accessible 404 page and clean Netlify directory routing via \`_redirects\`.

---

## 📁 Directory Structure
\`\`\`
D:\\\\Free Tool Kit By Nasim\\\\
├── index.html                           # Homepage with hero, instant search, tool grid, FAQ
├── 404.html                             # Custom user-friendly 404 error page
├── _redirects                           # Netlify redirects and clean directory mapping
├── robots.txt                           # Search engine crawling directives
├── sitemap.xml                          # XML sitemap indexing all 36 tools, directory, 20 guides, and pages
├── favicon.svg                          # Vector brand icon
├── assets/
│   └── og-image.svg                     # 1200x630 social share Open Graph card
├── css/
│   ├── main.css                         # Design system tokens, layout, header, footer, search modal, 404
│   ├── tools.css                        # Tool UI styles: dual panels, diff suggestions, features grid
│   └── guides.css                       # Editorial article styling, callouts, comparison tables
├── js/
│   ├── main.js                          # Navigation, copy buttons, toast notifications
│   ├── search.js                        # Instant fuzzy search index across all tools and guides
│   ├── services/                        # Modular service engines
│   │   ├── languageService.js           # Grammar checker, text polisher, rewriter, email generator
│   │   ├── translationService.js        # 15-language translation abstraction
│   │   ├── pdfService.js                # In-browser PDF generator and reader
│   │   ├── imageService.js              # HTML5 Canvas image compressor and resizer
│   │   ├── calculatorService.js         # Validated math engine (preventing NaN/Infinity)
│   │   └── textService.js               # Multilingual/Bengali/Unicode text counter and sorter
│   └── tools/                           # Interactive controllers for each tool
├── tools/
│   ├── index.html                       # Dedicated Tools Directory hub
│   └── *.html                           # 36 Dedicated tool pages
├── guides/                              # 20 High-quality educational guides
└── pages/                               # Privacy Policy, Terms, Disclaimer, About, Contact
\`\`\`

---

## 🛠️ Tool Catalog (36 Production Tools)
1. **Grammar Checker**: Free Grammar Checker Online
2. **Text Polisher**: Free English Text Polisher Online
3. **Text Rewriter**: Free English Rewriter & Paraphraser Online
4. **Sentence Simplifier**: Free Sentence Simplifier Online
5. **Email Writer**: Free Professional Email Writer Online
6. **Translator**: Free Online Multi-Language Translator
7. **Text Summarizer**: Free Text Summarizer Online
8. **Word Counter**: Free Word Counter & Text Analyzer
9. **Character Counter**: Free Character Counter Online
10. **Case Converter**: Free Text Case Converter Online
11. **Duplicate Line Remover**: Free Duplicate Line Remover Online
12. **Text Sorter**: Free Text Sorter Online
13. **JPG to PDF**: Free JPG to PDF Converter Online
14. **PDF to JPG**: Free PDF to JPG Converter Online
15. **PDF Merger**: Free PDF Merger Online
16. **PDF Splitter**: Free PDF Splitter Online
17. **PDF Compressor**: Free PDF Compressor Online
18. **PDF to Word**: Free PDF to Word Converter Online
19. **PDF to Text**: Free PDF to Plain Text Converter
20. **Image to Text (OCR)**: Free Image to Text Converter (OCR)
21. **Image Compressor**: Free Image Compressor Online
22. **Image Resizer**: Free Image Resizer Online
23. **Image Format Converter**: Free Image Format Converter Online
24. **Percentage Calculator**: Free Percentage Calculator Online
25. **Percentage Increase Calculator**: Free Percentage Increase & Decrease Calculator
26. **Age Calculator**: Free Chronological Age Calculator Online
27. **Discount Calculator**: Free Discount & Sale Price Calculator
28. **Salary Calculator**: Free Salary & Wage Calculator
29. **Profit Margin Calculator**: Free Profit & Margin Calculator
30. **Simple Interest Calculator**: Free Simple Interest Calculator Online
31. **Compound Interest Calculator**: Free Compound Interest Calculator Online
32. **Pomodoro Timer**: Free Pomodoro & Focus Timer Online
33. **Quick Notes**: Free Quick Scratchpad & Notes Online
34. **QR Code Generator**: Free QR Code Generator Online
35. **Markdown Editor**: Free Markdown Previewer & Editor Online
36. **Password Generator**: Free Secure Password Generator Online
`;

fs.writeFileSync(path.join(BASE_DIR, 'readme.md'), readmeContent, 'utf8');

console.log('Site generation completed successfully!');
