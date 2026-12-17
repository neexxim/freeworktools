/**
 * FREEWORKTOOLS — generator.js
 * Generates all Tool pages, Guides, Legal pages, and Homepage.
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = __dirname;

// Common Layout Helpers
function getNavHeader(activeSection = '', depth = 0) {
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

function getSiteFooter(depth = 0) {
  const root = depth === 0 ? './' : '../';
  return `
  <footer class="site-footer">
    <div class="container">
      <div class="footer-grid">
        <div class="footer-brand">
          <a href="${root}index.html" class="brand-link">
            <img src="${root}favicon.svg" alt="Logo" class="brand-icon" width="28" height="28">
            <span class="brand-name">FREEWORK<span>TOOLS</span></span>
          </a>
          <p>Simple free tools for everyday work. Fix your English, convert files, calculate numbers, and simplify work tasks directly in your browser with 100% privacy.</p>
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

console.log('Template helper loaded.');
