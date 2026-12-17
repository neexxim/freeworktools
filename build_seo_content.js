/**
 * FREEWORKTOOLS — build_seo_content.js
 * Extra on-page content (tool tips, new guides, internal links, title overrides)
 * consumed by build_site.js. Edit here and re-run `node build_site.js`.
 */

const H2 = (t) => `<h2 style="margin-top:40px;">${t}</h2>`;

const toolExtras = {
  'pdf-to-text': `
        ${H2('Getting the best results from PDF to Text')}
        <p>PDFs come in two kinds, and the tool treats them differently. A <strong>digital PDF</strong> (exported from Word, Google Docs or a website) already contains text, so extraction is instant and exact. A <strong>scanned PDF</strong> is only a picture of a page, so the text has to be read with OCR (optical character recognition).</p>
        <h3>Tips for scanned PDFs</h3>
        <ul>
          <li>Scans at 200–300 DPI, straight and well lit, read far better than blurry phone photos.</li>
          <li>Choose the document's language before you start. Reading Bangla, Hindi or Arabic with the English model gives poor results.</li>
          <li>Printed text works well. Handwriting and decorative fonts are much less reliable, so always proofread the output.</li>
        </ul>
        <h3>Bangla, Hindi and other non-English PDFs</h3>
        <p>Some PDFs saved from Chrome or Google Docs store Indic characters in a scrambled order. FreeWorkTools detects this and re-reads those pages with OCR automatically. Older Bangla PDFs made with legacy fonts such as SutonnyMJ (Bijoy) look fine on screen but copy out as meaningless Latin letters; use the <em>Force Full OCR</em> option for those files.</p>
        <p>Everything runs inside your browser. Your PDF is never uploaded to a server.</p>`,

  'image-to-text': `
        ${H2('How to get accurate text from an image')}
        <p>OCR quality depends mostly on the picture you give it. A few seconds spent improving the photo usually matters more than any setting.</p>
        <ul>
          <li><strong>Light and focus:</strong> shoot in even light, hold the phone parallel to the page and avoid shadows across the text.</li>
          <li><strong>Crop tightly:</strong> remove borders, tables and photos you do not need so the engine focuses on the text.</li>
          <li><strong>Resolution:</strong> text that is at least about 20 pixels tall reads reliably. Tiny screenshots can be enlarged first.</li>
          <li><strong>Pick the right language:</strong> select Bangla (বাংলা), English, Hindi, Arabic or another of the 90+ supported languages instead of guessing.</li>
        </ul>
        <h3>What OCR cannot do well</h3>
        <p>Cursive handwriting, stylised logos and very low-contrast scans are hard for any OCR engine. Treat the result as a fast first draft and proofread names, numbers and dates.</p>
        <p>Images are processed in your browser and are not uploaded anywhere.</p>`,

  'image-converter': `
        ${H2('Which format should you convert to?')}
        <ul>
          <li><strong>JPG</strong> is best for photos and gives small files. It has no transparency, so transparent areas are filled with a background colour you can choose.</li>
          <li><strong>PNG</strong> keeps sharp edges and transparency, which suits logos, screenshots and graphics with text. Files are larger.</li>
          <li><strong>WebP</strong> is usually noticeably smaller than JPG or PNG at similar quality and is supported by all current browsers.</li>
        </ul>
        <h3>Quality and size</h3>
        <p>For JPG and WebP, a quality of 80–90 is a good balance. Lower it to shrink the file; raise it only if you see blocky artefacts. PNG is lossless, so the quality slider does not apply.</p>
        <p>Very large photos are scaled down automatically if your browser cannot handle the size. Converted files are created on your device and never uploaded.</p>`,

  'image-compressor': `
        ${H2('Compressing images without ruining them')}
        <p>Smaller images load faster, fit into upload limits on job portals and government forms, and are easier to send on WhatsApp or email.</p>
        <ul>
          <li><strong>Resize first.</strong> A 4000-pixel phone photo shown at 800 pixels wastes most of its data. Reducing the dimensions often saves more than lowering quality.</li>
          <li><strong>Use quality 70–85 for photos.</strong> Differences are hard to see, while file size drops sharply.</li>
          <li><strong>Screenshots and logos</strong> compress better as PNG or WebP than as JPG.</li>
          <li><strong>Keep the original.</strong> Compression is lossy, so save the compressed copy under a new name.</li>
        </ul>
        <p>If a form asks for a specific limit, such as 100 KB, compress, check the size, and repeat with a slightly lower quality until it fits.</p>`,

  'jpg-to-pdf': `
        ${H2('Tips for clean image-to-PDF files')}
        <ul>
          <li><strong>Check the order</strong> of your images before converting. The PDF follows that order page by page.</li>
          <li><strong>Straighten and crop</strong> phone photos of documents so each page fills the sheet and is easy to read.</li>
          <li><strong>Keep the size reasonable.</strong> Many portals and email services limit attachments. If the PDF is too large, run it through the PDF Compressor.</li>
          <li><strong>Use one PDF per application.</strong> Combining a CV, ID and certificates into a single file is easier for recruiters and offices to handle.</li>
        </ul>
        <p>The PDF is built in your browser, so private documents such as IDs and certificates never leave your device.</p>`,

  'pdf-merger': `
        ${H2('Merging PDFs the right way')}
        <ul>
          <li><strong>Name files with numbers</strong> (01-cover, 02-cv, 03-certificates) so the order is obvious before you merge.</li>
          <li><strong>Check the result page by page.</strong> Mixed page sizes are normal when combining documents from different sources.</li>
          <li><strong>Remove passwords first.</strong> Protected PDFs may not merge until you have unlocked them in your PDF viewer.</li>
          <li><strong>Shrink if needed.</strong> A merged file can be large. Use the PDF Compressor if it exceeds an upload or email limit; Gmail, for example, caps attachments at 25 MB.</li>
        </ul>
        <p>Merging happens on your device, so confidential contracts and records are not sent to any server.</p>`,

  'pdf-compressor': `
        ${H2('What makes a PDF big, and what you can do')}
        <p>Most oversized PDFs are large because of images, especially scanned pages and photos. Text-only PDFs are usually already small, so there is little to gain from compressing them.</p>
        <ul>
          <li><strong>Scanned documents</strong> shrink the most, often dramatically, because each page is a large image.</li>
          <li><strong>Higher compression means lower image quality.</strong> Check that small print is still readable before you send the file.</li>
          <li><strong>Keep the original</strong> for printing or archiving and share the compressed copy.</li>
        </ul>
        <p>Compression runs in your browser, so the document never leaves your computer.</p>`,

  'pdf-to-word': `
        ${H2('Before you convert: what to expect')}
        <p>Converting a PDF to Word is an approximation, because PDF stores the position of every line while Word flows text. Simple documents convert cleanly; complex layouts need a quick review.</p>
        <ul>
          <li>Check tables, columns and headers after conversion. They are the most likely to shift.</li>
          <li>Scanned PDFs are read with OCR first, so choose the right language for non-English documents.</li>
          <li>If you only need the words and not the layout, the PDF to Text tool gives a cleaner result.</li>
        </ul>`,

  'word-counter': `
        ${H2('Word count targets worth knowing')}
        <ul>
          <li><strong>Essays and assignments:</strong> follow the limit exactly. Many teachers allow about 10% either way, but check your instructions.</li>
          <li><strong>Social posts:</strong> X (Twitter) allows 280 characters for standard accounts; SMS segments are 160 characters in the standard alphabet and shorter in Unicode scripts such as Bangla.</li>
          <li><strong>Search snippets:</strong> a meta description of roughly 120–160 characters displays fully on most results pages.</li>
          <li><strong>Reading time:</strong> adults typically read about 200–250 words per minute, and speak about 130 words per minute, which helps when timing a speech.</li>
        </ul>
        <p>The counter works for Bangla, Hindi, Arabic and other languages, not just English.</p>`,

  'qr-code-generator': `
        ${H2('Making QR codes that scan every time')}
        <ul>
          <li><strong>Keep strong contrast.</strong> Dark code on a light background is the most reliable; avoid inverted or low-contrast colours.</li>
          <li><strong>Leave a quiet border</strong> of white space around the code. Cropping it tight is a common reason scans fail.</li>
          <li><strong>Shorter content scans faster.</strong> A short URL produces a simpler code than a long one.</li>
          <li><strong>Test before printing.</strong> Scan the code with two different phones, at the size it will be printed.</li>
          <li><strong>Size matters.</strong> For print, about 2 cm × 2 cm is a practical minimum; make it bigger for posters or distant scans.</li>
        </ul>
        <p>QR codes are generated in your browser. The links and text you enter are not stored.</p>`,

  'password-generator': `
        ${H2('Creating passwords that are actually safe')}
        <ul>
          <li><strong>Length beats complexity.</strong> Use at least 12 characters, and 16 or more for important accounts like email and banking.</li>
          <li><strong>Never reuse passwords.</strong> If one site is breached, reused passwords open your other accounts.</li>
          <li><strong>Use a password manager</strong> to store them, so you only need to remember one strong master password.</li>
          <li><strong>Turn on two-factor authentication</strong> for email, banking and social accounts.</li>
        </ul>
        <p>Passwords are generated locally in your browser using secure randomness. They are not sent to or stored on any server.</p>`,

  'percentage-calculator': `
        ${H2('Percentage formulas at a glance')}
        <ul>
          <li><strong>X% of Y</strong> = Y × X ÷ 100. Example: 15% of 240 = 240 × 15 ÷ 100 = 36.</li>
          <li><strong>What percent is X of Y</strong> = X ÷ Y × 100. Example: 45 out of 60 = 75%.</li>
          <li><strong>Percentage change</strong> = (new − old) ÷ old × 100. From 80 to 100 is a 25% increase; from 100 to 80 is a 20% decrease.</li>
        </ul>
        <p>Note that a 25% increase followed by a 25% decrease does not return you to the start, because the second percentage applies to a larger number. This matters for prices, salaries and marks.</p>`,

  'age-calculator': `
        ${H2('When an exact age matters')}
        <p>Forms for school admission, jobs, passports and exams often ask for your exact age on a particular date, not today's date. Enter that date to get the correct years, months and days, including leap years.</p>
        <ul>
          <li>Check whether the notice counts age as of the application date, the exam date or a fixed cut-off such as 1 January.</li>
          <li>Use the days-until-next-birthday result to plan celebrations and renewals.</li>
        </ul>`
};

const newGuides = [
  {
    slug: 'bangla-ocr-extract-text-from-image-or-pdf',
    title: 'Bangla OCR (বাংলা OCR): Extract Text from Image or PDF Free',
    metaDesc: 'Extract Bangla (বাংলা) text from a photo, screenshot or scanned PDF for free. Tips for accurate Bengali OCR, Bijoy vs Unicode, and copying text into Word.',
    category: 'PDF & Documents',
    h1: 'Bangla OCR (বাংলা OCR): How to Extract Text from an Image or PDF for Free',
    lead: 'Need to copy text from a Bangla newspaper clipping, a photographed notice or a scanned PDF? This guide shows how to turn it into editable Unicode text for free, and how to get the most accurate result.',
    readTime: '7 min read',
    toc: [
      { id: 'what-is-ocr', label: '1. What Bangla OCR Does' },
      { id: 'steps', label: '2. Step-by-Step: Image to Bangla Text' },
      { id: 'pdf', label: '3. Extracting Bangla Text from a PDF' },
      { id: 'accuracy', label: '4. How to Improve Accuracy' },
      { id: 'bijoy', label: '5. Bijoy (SutonnyMJ) vs Unicode' },
      { id: 'limits', label: '6. What to Expect and Proofread' }
    ],
    toolCta: {
      title: 'Extract Bangla Text Now',
      desc: 'Upload a photo or screenshot, choose Bangla and copy the text. It runs in your browser.',
      url: '../tools/image-to-text.html',
      btnText: 'Open Image to Text'
    },
    contentHTML: `
      <h2 id="what-is-ocr">1. What Bangla OCR Does</h2>
      <p>OCR (optical character recognition) reads the shapes of letters in a picture and turns them into real, selectable text. For Bangla (বাংলা) this means a photo of a page becomes text you can copy into Word, Facebook, a CMS or a translator, instead of retyping every line.</p>
      <p>Bangla is harder for OCR than English because of conjunct letters (যুক্তাক্ষর), vowel signs (কার) that attach before, after, above and below a consonant, and the matra line. Good tools handle these well on clean, printed text.</p>

      <h2 id="steps">2. Step-by-Step: Image to Bangla Text</h2>
      <ol>
        <li>Open the <a href="../tools/image-to-text.html">Image to Text tool</a>.</li>
        <li>Upload a JPG, PNG or screenshot, or drag it onto the page.</li>
        <li>Choose <strong>Bangla</strong> as the language. For pages that mix Bangla and English, pick the main language and proofread the rest.</li>
        <li>Run the extraction and wait for the progress bar to finish.</li>
        <li>Copy the text or download it as a .txt file, then paste it where you need it.</li>
      </ol>
      <p>Your image is processed inside your browser and is not uploaded to a server.</p>

      <h2 id="pdf">3. Extracting Bangla Text from a PDF</h2>
      <p>For PDFs, use the <a href="../tools/pdf-to-text.html">PDF to Text tool</a>. If the PDF has a real text layer, the text is extracted instantly. If it is a scan, or the text layer is unreliable, the tool switches to OCR for those pages. For stubborn files, tick <em>Force Full OCR</em> and select Bangla.</p>

      <h2 id="accuracy">4. How to Improve Accuracy</h2>
      <ul>
        <li><strong>Use a straight, sharp, well-lit photo.</strong> Tilted or blurry shots cause missing vowel signs.</li>
        <li><strong>Crop to the text.</strong> Remove borders, photos and ads from the picture.</li>
        <li><strong>Scan at 200–300 DPI</strong> when using a scanner. Very small text benefits from being enlarged first.</li>
        <li><strong>Avoid dark backgrounds</strong> and watermarks running through the text.</li>
        <li><strong>Choose Bangla explicitly.</strong> The English model cannot read Bangla letters.</li>
      </ul>

      <h2 id="bijoy">5. Bijoy (SutonnyMJ) vs Unicode</h2>
      <p>Many older Bangla documents were typed in Bijoy-style fonts such as SutonnyMJ. They look correct on screen, but when you copy the text you get garbage like Latin letters and symbols, because the font maps Bangla shapes onto English keys. Unicode Bangla, used by modern websites, phones and Google Docs, stores the real letters.</p>
      <p>OCR sidesteps this problem: it reads the visible shapes, so the output is proper Unicode Bangla even when the original PDF used a legacy font.</p>

      <h2 id="limits">6. What to Expect and Proofread</h2>
      <p>Clean printed text usually comes out well. Handwriting, decorative headline fonts, very small print and low-quality newspaper scans are much harder. Always proofread names, numbers, dates and conjunct letters before publishing, and compare against the original for anything important.</p>
    `
  },
  {
    slug: 'png-vs-jpg-vs-webp-which-image-format',
    title: 'PNG vs JPG vs WebP: Which Image Format Should You Use?',
    metaDesc: 'PNG, JPG or WebP? Learn the differences in quality, file size and transparency, and which format is best for photos, logos, websites and uploads.',
    category: 'Image Tools',
    h1: 'PNG vs JPG vs WebP: Which Image Format Should You Use?',
    lead: 'The right image format can cut a file to a fraction of its size or keep a logo crisp. Here is a plain comparison, with clear rules for choosing and converting.',
    readTime: '6 min read',
    toc: [
      { id: 'quick-answer', label: '1. The Quick Answer' },
      { id: 'jpg', label: '2. JPG (JPEG)' },
      { id: 'png', label: '3. PNG' },
      { id: 'webp', label: '4. WebP' },
      { id: 'compare', label: '5. Side-by-Side Comparison' },
      { id: 'convert', label: '6. How to Convert Safely' }
    ],
    toolCta: {
      title: 'Convert Your Image Format',
      desc: 'Switch between PNG, JPG and WebP in your browser, with quality and background controls.',
      url: '../tools/image-converter.html',
      btnText: 'Open Image Converter'
    },
    contentHTML: `
      <h2 id="quick-answer">1. The Quick Answer</h2>
      <ul>
        <li><strong>Photos:</strong> JPG, or WebP for the smallest size.</li>
        <li><strong>Logos, icons, screenshots and text graphics:</strong> PNG (or WebP).</li>
        <li><strong>Transparent backgrounds:</strong> PNG or WebP. JPG cannot be transparent.</li>
        <li><strong>Website speed:</strong> WebP, which every current browser supports.</li>
        <li><strong>Maximum compatibility, such as email and old software:</strong> JPG or PNG.</li>
      </ul>

      <h2 id="jpg">2. JPG (JPEG)</h2>
      <p>JPG uses lossy compression designed for photographs: it throws away detail the eye barely notices, producing small files. Quality can be tuned; around 80–90 is a common balance. The downsides are no transparency and visible blockiness around sharp text and edges at low quality. Re-saving a JPG repeatedly loses quality each time.</p>

      <h2 id="png">3. PNG</h2>
      <p>PNG is lossless, so it keeps every pixel exactly and supports transparency. That makes it ideal for logos, interface screenshots, diagrams and anything with sharp lines or text. The trade-off is size: photos saved as PNG are often several times larger than the same photo as JPG.</p>

      <h2 id="webp">4. WebP</h2>
      <p>WebP, developed by Google, supports both lossy and lossless compression plus transparency. At similar visual quality its files are usually noticeably smaller than JPG or PNG, which is why it is popular for websites. Some older apps and email clients cannot open it, so convert to JPG or PNG when sharing with them.</p>

      <h2 id="compare">5. Side-by-Side Comparison</h2>
      <div style="overflow-x:auto;">
      <table style="width:100%; border-collapse:collapse;">
        <thead><tr><th style="text-align:left; padding:8px; border-bottom:2px solid var(--border);">Feature</th><th style="text-align:left; padding:8px; border-bottom:2px solid var(--border);">JPG</th><th style="text-align:left; padding:8px; border-bottom:2px solid var(--border);">PNG</th><th style="text-align:left; padding:8px; border-bottom:2px solid var(--border);">WebP</th></tr></thead>
        <tbody>
          <tr><td style="padding:8px; border-bottom:1px solid var(--border);">Compression</td><td style="padding:8px; border-bottom:1px solid var(--border);">Lossy</td><td style="padding:8px; border-bottom:1px solid var(--border);">Lossless</td><td style="padding:8px; border-bottom:1px solid var(--border);">Both</td></tr>
          <tr><td style="padding:8px; border-bottom:1px solid var(--border);">Transparency</td><td style="padding:8px; border-bottom:1px solid var(--border);">No</td><td style="padding:8px; border-bottom:1px solid var(--border);">Yes</td><td style="padding:8px; border-bottom:1px solid var(--border);">Yes</td></tr>
          <tr><td style="padding:8px; border-bottom:1px solid var(--border);">Best for</td><td style="padding:8px; border-bottom:1px solid var(--border);">Photos</td><td style="padding:8px; border-bottom:1px solid var(--border);">Logos, screenshots</td><td style="padding:8px; border-bottom:1px solid var(--border);">Web images</td></tr>
          <tr><td style="padding:8px; border-bottom:1px solid var(--border);">File size</td><td style="padding:8px; border-bottom:1px solid var(--border);">Small</td><td style="padding:8px; border-bottom:1px solid var(--border);">Large for photos</td><td style="padding:8px; border-bottom:1px solid var(--border);">Smallest</td></tr>
          <tr><td style="padding:8px;">Compatibility</td><td style="padding:8px;">Universal</td><td style="padding:8px;">Universal</td><td style="padding:8px;">Modern browsers and apps</td></tr>
        </tbody>
      </table>
      </div>

      <h2 id="convert">6. How to Convert Safely</h2>
      <ol>
        <li>Keep the original file and save the converted image under a new name.</li>
        <li>Converting PNG to JPG? Choose a background colour for transparent areas, because JPG fills them in.</li>
        <li>Converting to JPG or WebP? Start around quality 85 and lower it until the size is acceptable.</li>
        <li>Avoid converting a JPG to PNG expecting better quality. It cannot restore detail that was already lost; it only makes the file larger.</li>
      </ol>
      <p>If you only need a smaller file, the <a href="../tools/image-compressor.html">Image Compressor</a> and <a href="../tools/image-resizer.html">Image Resizer</a> are often better choices than changing format.</p>
    `
  },
  {
    slug: 'how-to-convert-scanned-pdf-to-editable-text',
    title: 'How to Convert a Scanned PDF to Editable Text (Any Language)',
    metaDesc: 'Turn a scanned PDF into editable, searchable text in any language. Learn how OCR works, how to tell scanned from digital PDFs, and how to get accurate results.',
    category: 'PDF & Documents',
    h1: 'How to Convert a Scanned PDF to Editable Text (Any Language)',
    lead: 'A scanned PDF is just a picture of a page, so you cannot select or search it. OCR turns it back into real text. Here is how it works and how to get accurate results in any language.',
    readTime: '6 min read',
    toc: [
      { id: 'scanned-vs-digital', label: '1. Scanned vs Digital PDFs' },
      { id: 'steps', label: '2. Step-by-Step Conversion' },
      { id: 'languages', label: '3. Choosing the Right Language' },
      { id: 'quality', label: '4. Getting Better Accuracy' },
      { id: 'privacy', label: '5. Privacy and Large Files' }
    ],
    toolCta: {
      title: 'Convert Scanned PDF to Text',
      desc: 'Extract text from digital or scanned PDFs, with OCR for 90+ languages, in your browser.',
      url: '../tools/pdf-to-text.html',
      btnText: 'Open PDF to Text'
    },
    contentHTML: `
      <h2 id="scanned-vs-digital">1. Scanned vs Digital PDFs</h2>
      <p>Open the PDF and try to select a sentence with your mouse. If you can highlight individual words, it is a <strong>digital PDF</strong> with a text layer, and extracting text is quick and exact. If the whole page highlights as one block, or nothing highlights, it is a <strong>scanned PDF</strong> and needs OCR.</p>

      <h2 id="steps">2. Step-by-Step Conversion</h2>
      <ol>
        <li>Open the <a href="../tools/pdf-to-text.html">PDF to Text tool</a> and add your file.</li>
        <li>Select the document's language.</li>
        <li>Start the extraction. Pages with a text layer are read directly; scanned pages are processed with OCR automatically.</li>
        <li>For files that still look wrong, tick <em>Force Full OCR</em> and run it again.</li>
        <li>Copy the text or download it as a .txt file. For a formatted document, try the <a href="../tools/pdf-to-word.html">PDF to Word</a> tool.</li>
      </ol>

      <h2 id="languages">3. Choosing the Right Language</h2>
      <p>OCR engines are trained per language and script, so choosing the wrong one produces nonsense. FreeWorkTools supports 90+ languages, including Bangla, Hindi, Arabic, Urdu, Chinese, Japanese, Korean, Thai, Russian and many European languages. For pages that mix two languages, choose the main one and proofread the other.</p>

      <h2 id="quality">4. Getting Better Accuracy</h2>
      <ul>
        <li>Scan at 200–300 DPI in black and white or greyscale, with the page flat and straight.</li>
        <li>Avoid shadows, folds and tinted backgrounds, which confuse letter shapes.</li>
        <li>Rescan pages that look blurry instead of hoping OCR will fix them.</li>
        <li>Proofread numbers, dates, names and tables, which are the most error-prone.</li>
      </ul>

      <h2 id="privacy">5. Privacy and Large Files</h2>
      <p>The conversion runs on your own device, so contracts, certificates and personal records are not uploaded. Long scanned documents take time because every page is read in turn; keep the tab open until the progress bar finishes, or split a very large file first with the <a href="../tools/pdf-splitter.html">PDF Splitter</a>.</p>
    `
  }
];

const guideLinks = {
  'image-to-text': [
    { title: 'Bangla OCR (বাংলা OCR): Extract Text from Image or PDF Free', url: '../guides/bangla-ocr-extract-text-from-image-or-pdf.html' }
  ],
  'pdf-to-text': [
    { title: 'Bangla OCR (বাংলা OCR): Extract Text from Image or PDF Free', url: '../guides/bangla-ocr-extract-text-from-image-or-pdf.html' },
    { title: 'How to Convert a Scanned PDF to Editable Text (Any Language)', url: '../guides/how-to-convert-scanned-pdf-to-editable-text.html' }
  ],
  'pdf-to-word': [
    { title: 'How to Convert a Scanned PDF to Editable Text (Any Language)', url: '../guides/how-to-convert-scanned-pdf-to-editable-text.html' }
  ],
  'image-converter': [
    { title: 'PNG vs JPG vs WebP: Which Image Format Should You Use?', url: '../guides/png-vs-jpg-vs-webp-which-image-format.html' }
  ],
  'image-compressor': [
    { title: 'PNG vs JPG vs WebP: Which Image Format Should You Use?', url: '../guides/png-vs-jpg-vs-webp-which-image-format.html' }
  ]
};

// Keyword-focused titles / descriptions for the tools people search for most
const toolOverrides = {
  'image-to-text': {
    title: 'Free Image to Text OCR – Bangla, English, Hindi & More',
    metaDesc: 'Extract text from images for free with OCR. Supports Bangla (বাংলা), English, Hindi, Arabic and 90+ languages. Private: runs in your browser, no upload.'
  },
  'pdf-to-text': {
    title: 'Free PDF to Text Converter with OCR – Bangla & 90+ Languages',
    metaDesc: 'Convert any PDF to plain text for free, including scanned PDFs, with OCR for Bangla (বাংলা), English, Hindi, Arabic and 90+ languages. No upload, no sign-up.'
  }
};

module.exports = { toolExtras, newGuides, guideLinks, toolOverrides };
