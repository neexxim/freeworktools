/**
 * FREEWORKTOOLS — build_guides_data.js
 * 20 Comprehensive, High-Quality Educational Guides and Tutorials.
 */

const guidesData = [
  // Guide 1
  {
    slug: 'how-to-improve-broken-english',
    title: 'How to Improve Broken English: A Practical Step-by-Step Guide',
    metaDesc: 'Learn how to transition from broken English to fluent, natural sentences. Actionable strategies for verb tenses, prepositions, and vocabulary.',
    category: 'Writing & Language',
    h1: 'How to Improve Broken English: A Practical Step-by-Step Guide',
    lead: 'Speaking or writing in broken English is a normal stage of language learning. Here is how to identify core grammatical gaps, eliminate literal translation habits, and build confident English communication skills.',
    readTime: '8 min read',
    toc: [
      { id: 'understanding', label: '1. What Causes Broken English?' },
      { id: 'verb-tenses', label: '2. Mastering Duration and Verb Tenses' },
      { id: 'prepositions', label: '3. Fixing Preposition Traps (From vs For)' },
      { id: 'sentence-patterns', label: '4. The S-V-O Sentence Rule' },
      { id: 'daily-habits', label: '5. Practical Daily Improvement Habits' }
    ],
    toolCta: {
      title: 'Practice Your English with Our Free Grammar Checker',
      desc: 'Paste your sentences to see instant grammatical improvements and clear explanations.',
      url: '../tools/grammar-checker.html',
      btnText: 'Open Grammar Checker'
    },
    contentHTML: `
      <h2 id="understanding">1. What Causes Broken English?</h2>
      <p>"Broken English" typically occurs when non-native speakers translate thoughts word-for-word from their mother tongue into English. Because different languages use fundamentally different word orders, preposition systems, and verb conjugation rules, literal translations often sound awkward, stiff, or grammatically incomplete.</p>
      <p>For example, in many South Asian and Romance languages, you express ongoing durations using words that translate to "from" rather than "for". Translating directly creates sentences like <em>"I am working in this company from two years"</em> instead of the correct English construction: <em>"I have been working at this company for two years."</em></p>

      <div class="callout callout-tip">
        <div class="callout-title">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg>
          The Core Mindset Shift
        </div>
        <p>Stop translating individual words. Instead, learn complete phrases and standard sentence frames. Memorizing phrases like "I have been doing X for Y years" prevents grammatical friction before it happens.</p>
      </div>

      <h2 id="verb-tenses">2. Mastering Duration and Verb Tenses</h2>
      <p>One of the most frequent errors in non-native English is using the present continuous tense (<em>"I am living"</em>, <em>"I am working"</em>) for actions that started in the past and continue today. English reserves the <strong>Present Perfect Continuous</strong> for ongoing durations:</p>

      <div class="table-responsive">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Broken / Awkward Phrasing</th>
              <th>Correct English</th>
              <th>Grammar Principle</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>I am staying here from 2021.</td>
              <td>I have been living here since 2021.</td>
              <td>Use "since" for starting points in time.</td>
            </tr>
            <tr>
              <td>He is knowing him from long time.</td>
              <td>He has known him for a long time.</td>
              <td>"Know" is a stative verb; use present perfect.</td>
            </tr>
            <tr>
              <td>I am working on this project from 3 months.</td>
              <td>I have been working on this project for three months.</td>
              <td>Use "for" to express total duration.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="prepositions">3. Fixing Preposition Traps (From vs For vs Since)</h2>
      <p>Prepositions rarely translate directly across languages. Remember this simple rule:</p>
      <ul>
        <li><strong>FOR:</strong> Used for a period or length of time (e.g., <em>for two weeks</em>, <em>for five years</em>, <em>for an hour</em>).</li>
        <li><strong>SINCE:</strong> Used for a specific starting point in the past (e.g., <em>since Monday</em>, <em>since 2018</em>, <em>since 9:00 AM</em>).</li>
        <li><strong>FROM:</strong> Used for origins or boundaries (e.g., <em>from 9 AM to 5 PM</em>, <em>from London to Paris</em>), but never alone to mean duration.</li>
      </ul>

      <h2 id="sentence-patterns">4. The S-V-O Sentence Rule</h2>
      <p>English is strictly a <strong>Subject-Verb-Object (S-V-O)</strong> language. Keep your core sentence components together. Avoid inserting adverbs or prepositional phrases between the verb and its direct object.</p>
      <p><strong>Incorrect:</strong> I like very much this website.<br>
      <strong>Correct:</strong> I like this website very much.</p>

      <h2 id="daily-habits">5. Practical Daily Improvement Habits</h2>
      <ol>
        <li><strong>Read authentic modern articles:</strong> Read clean business publications, tech blogs, and quality news daily to internalize natural cadence.</li>
        <li><strong>Speak sentences aloud:</strong> Muscle memory plays an enormous role in language fluency. Repeat corrected sentences out loud three times.</li>
        <li><strong>Verify draft communications:</strong> Before sending critical workplace messages or emails, run them through an automated grammar and text polishing tool to examine identified mechanical patterns.</li>
      </ol>
    `
  },

  // Guide 2
  {
    slug: 'common-english-grammar-mistakes',
    title: 'Common English Grammar Mistakes Non-Native Speakers Make (and How to Fix Them)',
    metaDesc: 'Comprehensive guide to the top 10 grammar mistakes made by non-native English speakers: subject-verb agreement, articles, plurals, and prepositions.',
    category: 'Writing & Language',
    h1: 'Common English Grammar Mistakes Non-Native Speakers Make',
    lead: 'Even advanced learners make consistent mistakes with articles, singular vs plural nouns, and subject-verb agreement. Learn how to spot and correct the most common errors.',
    readTime: '9 min read',
    toc: [
      { id: 'articles', label: '1. The Articles Conundrum (A vs An vs The)' },
      { id: 'plural-nouns', label: '2. Countable vs Uncountable Nouns' },
      { id: 'subject-verb', label: '3. Third-Person Singular Agreement' },
      { id: 'redundancies', label: '4. Common Redundant Phrasings' }
    ],
    toolCta: {
      title: 'Eliminate Grammar Errors in Your Writing',
      desc: 'Use our free Grammar Checker to instantly spot subject-verb mismatches and preposition issues.',
      url: '../tools/grammar-checker.html',
      btnText: 'Test Your Sentences'
    },
    contentHTML: `
      <h2 id="articles">1. The Articles Conundrum (A vs An vs The)</h2>
      <p>Many languages (such as Russian, Hindi, and Japanese) do not have definite or indefinite articles. As a result, non-native speakers often omit them or use them inappropriately.</p>
      <ul>
        <li><strong>A vs An:</strong> The choice depends on the <em>initial sound</em> of the following word, not just the written letter. Use "an" before vowel sounds (<em>an hour</em>, <em>an honest person</em>, <em>an apple</em>) and "a" before consonant sounds (<em>a university</em>, <em>a European country</em>, <em>a unique opportunity</em>).</li>
        <li><strong>The:</strong> Use "the" when both the speaker and listener know specifically which item is being discussed.</li>
      </ul>

      <h2 id="plural-nouns">2. Countable vs Uncountable Nouns</h2>
      <p>Words like <em>information</em>, <em>advice</em>, <em>equipment</em>, <em>software</em>, and <em>feedback</em> are uncountable in English. They never take an "s" at the end and cannot be preceded directly by "a" or "an".</p>

      <div class="table-responsive">
        <table class="guide-table">
          <thead>
            <tr>
              <th>Incorrect Usage</th>
              <th>Correct Usage</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>He gave me many advices and informations.</td>
              <td>He gave me a lot of advice and information.</td>
            </tr>
            <tr>
              <td>We installed a new software.</td>
              <td>We installed a new software program (or new software).</td>
            </tr>
            <tr>
              <td>I need an equipment for this task.</td>
              <td>I need a piece of equipment for this task.</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="subject-verb">3. Third-Person Singular Agreement</h2>
      <p>In the present simple tense, subjects like <em>he</em>, <em>she</em>, <em>it</em>, or singular noun phrases require the verb to end in <strong>-s</strong> or <strong>-es</strong>:</p>
      <ul>
        <li><strong>Incorrect:</strong> The manager want to inspect the results.</li>
        <li><strong>Correct:</strong> The manager <strong>wants</strong> to inspect the results.</li>
        <li><strong>Incorrect:</strong> It don't make sense.</li>
        <li><strong>Correct:</strong> It <strong>doesn't</strong> make sense.</li>
      </ul>

      <h2 id="redundancies">4. Common Redundant Phrasings</h2>
      <p>Watch out for double-wordings that repeat the same concept:</p>
      <ul>
        <li><em>"Revert back"</em> &rarr; Use <strong>"revert"</strong> or <strong>"reply"</strong>.</li>
        <li><em>"Discuss about"</em> &rarr; Use <strong>"discuss"</strong> (e.g., <em>"We need to discuss the project"</em>).</li>
        <li><em>"Repeat again"</em> &rarr; Use <strong>"repeat"</strong>.</li>
      </ul>
    `
  },

  // Guide 3
  {
    slug: 'how-to-write-professional-emails',
    title: 'How to Write Professional Emails for Work and Business',
    metaDesc: 'Master professional workplace email writing. Proven structures, polite subject lines, greetings, calls to action, and real templates.',
    category: 'Writing & Language',
    h1: 'How to Write Professional Emails for Work and Business',
    lead: 'Clear, polite workplace emails build credibility and get faster responses. Master the 5-component email architecture used by top business communicators.',
    readTime: '10 min read',
    toc: [
      { id: 'architecture', label: '1. The 5-Part Professional Email Architecture' },
      { id: 'subject-lines', label: '2. Crafting Actionable Subject Lines' },
      { id: 'greetings', label: '3. Appropriate Salutations and Sign-Offs' },
      { id: 'templates', label: '4. Real Workplace Email Templates' }
    ],
    toolCta: {
      title: 'Generate Professional Emails in Seconds',
      desc: 'Turn your rough notes and bullets into structured workplace emails automatically.',
      url: '../tools/email-writer.html',
      btnText: 'Use Email Writer'
    },
    contentHTML: `
      <h2 id="architecture">1. The 5-Part Professional Email Architecture</h2>
      <p>Every effective business email follows a dependable, structured flow:</p>
      <ol>
        <li><strong>Subject Line:</strong> Specific, concise, and informative.</li>
        <li><strong>Salutation:</strong> Professional greeting addressing the recipient.</li>
        <li><strong>Context & Core Request:</strong> State your purpose in the first two sentences.</li>
        <li><strong>Call to Action / Next Steps:</strong> Explicitly specify what you need and by when.</li>
        <li><strong>Sign-off & Signature:</strong> Courteous closing and professional contact details.</li>
      </ol>

      <h2 id="subject-lines">2. Crafting Actionable Subject Lines</h2>
      <p>Busy colleagues and clients receive dozens of emails every hour. Vague subjects like <em>"Question"</em> or <em>"Update"</em> get delayed. Always include the project name and the specific action required:</p>
      <ul>
        <li><strong>Weak:</strong> <em>"Meeting"</em> &rarr; <strong>Strong:</strong> <em>"Rescheduling Marketing Sync: Tuesday 2:00 PM?"</em></li>
        <li><strong>Weak:</strong> <em>"Application"</em> &rarr; <strong>Strong:</strong> <em>"Job Application: Senior Frontend Engineer — Alex Chen"</em></li>
        <li><strong>Weak:</strong> <em>"Review this"</em> &rarr; <strong>Strong:</strong> <em>"Action Required: Q3 Budget Draft Approval by Friday"</em></li>
      </ul>

      <h2 id="greetings">3. Appropriate Salutations and Sign-Offs</h2>
      <p>Match your greeting to your organizational relationship:</p>
      <ul>
        <li><strong>Formal / External:</strong> <em>"Dear Ms. Anderson,"</em> or <em>"Dear Hiring Team,"</em></li>
        <li><strong>Professional / Internal:</strong> <em>"Hello Sarah,"</em> or <em>"Good morning David,"</em></li>
        <li><strong>Sign-offs:</strong> Use <em>"Best regards,"</em> <em>"Sincerely,"</em> or <em>"Thank you for your assistance,"</em>. Avoid overly casual closings like <em>"Cheers"</em> or <em>"Later"</em> in formal business settings.</li>
      </ul>

      <h2 id="templates">4. Real Workplace Email Templates</h2>
      <div class="example-box">
        <h4>Template: Following Up on a Project Status</h4>
        <div class="example-snippet">
Subject: Status Update Request: Client Onboarding Workflow

Hello Marcus,

I hope you are having a productive week.

I am writing to check in on the client onboarding workflow deliverables. Could you please provide a brief update on the completion timeline so we can align the QA schedule accordingly?

Thank you for your time and hard work on this.

Best regards,
[Your Name]
[Your Role]
        </div>
      </div>
    `
  },

  // Guide 4
  {
    slug: 'how-to-make-english-sentences-more-natural',
    title: 'How to Make English Sentences Sound Natural and Fluent',
    metaDesc: 'Techniques to make your English sentences sound conversational, idiomatic, and fluent instead of stiff and textbook-like.',
    category: 'Writing & Language',
    h1: 'How to Make English Sentences Sound Natural and Fluent',
    lead: 'Writing grammatically correct English is only half the battle. Learn how to use natural collocations, rhythmic phrasing, and idiomatic flow to sound like a fluent communicator.',
    readTime: '7 min read',
    toc: [
      { id: 'collocations', label: '1. The Secret of Collocations' },
      { id: 'phrasal-verbs', label: '2. Using Phrasal Verbs Naturally' },
      { id: 'sentence-variety', label: '3. Varying Sentence Length and Rhythm' }
    ],
    toolCta: {
      title: 'Polish Your English Writing',
      desc: 'Use our English Text Polisher to turn stiff phrasing into natural, fluent English.',
      url: '../tools/text-polisher.html',
      btnText: 'Polish Your Writing'
    },
    contentHTML: `
      <h2 id="collocations">1. The Secret of Collocations</h2>
      <p>Collocations are natural pairings of words that native speakers instinctively use together. Using grammatically valid synonyms that do not naturally collocate is the primary reason English sounds "foreign" or robotic.</p>
      <p>For example, in English you <strong>make</strong> a mistake (not <em>do a mistake</em>), you <strong>take</strong> a photo (not <em>make a photo</em>), and traffic is <strong>heavy</strong> (not <em>thick traffic</em>).</p>

      <h2 id="phrasal-verbs">2. Using Phrasal Verbs Naturally</h2>
      <p>Textbook English frequently relies on formal Latinate verbs when everyday native English prefers natural phrasal verbs:</p>
      <ul>
        <li>Instead of: <em>"We must postpone the discussion."</em> &rarr; Try: <em>"We need to put off the meeting until next week."</em></li>
        <li>Instead of: <em>"I will investigate this inquiry."</em> &rarr; Try: <em>"I will look into this right away."</em></li>
      </ul>

      <h2 id="sentence-variety">3. Varying Sentence Length and Rhythm</h2>
      <p>Stiff writing often consists of uniformly structured sentences of identical length. Good English writing has musicality. Alternate between short, punchy sentences that emphasize key points and longer, flowing compound sentences that deliver detailed context.</p>
    `
  },

  // Guide 5
  {
    slug: 'how-to-simplify-complicated-english',
    title: 'How to Simplify Complicated English Sentences for Clarity',
    metaDesc: 'Cut fluff, eliminate nominalizations, and transform dense, complicated writing into clear, punchy Plain English.',
    category: 'Writing & Language',
    h1: 'How to Simplify Complicated English Sentences',
    lead: 'Dense, academic, or bureaucratic writing confuses readers. Learn the Plain English principles that make your writing punchy, clear, and easy to read.',
    readTime: '8 min read',
    toc: [
      { id: 'fluff', label: '1. Eliminating Filler Phrases' },
      { id: 'nominalizations', label: '2. Unmasking Smothered Verbs (Nominalizations)' },
      { id: 'active-voice', label: '3. Choosing Active over Passive Voice' }
    ],
    toolCta: {
      title: 'Simplify Wordy Sentences Instantly',
      desc: 'Paste your complicated text into our Sentence Simplifier to remove fluff and jargon.',
      url: '../tools/sentence-simplifier.html',
      btnText: 'Simplify Sentences'
    },
    contentHTML: `
      <h2 id="fluff">1. Eliminating Filler Phrases</h2>
      <p>Writers often pad their sentences with redundant phrases believing it makes them sound more authoritative. In reality, wordiness slows down the reader:</p>
      <ul>
        <li><em>"Due to the fact that"</em> &rarr; <strong>"Because"</strong></li>
        <li><em>"In the event that"</em> &rarr; <strong>"If"</strong></li>
        <li><em>"At this point in time"</em> &rarr; <strong>"Now"</strong></li>
        <li><em>"For the purpose of"</em> &rarr; <strong>"To"</strong></li>
      </ul>

      <h2 id="nominalizations">2. Unmasking Smothered Verbs (Nominalizations)</h2>
      <p>A nominalization is a verb that has been turned into an abstract noun, usually ending in <em>-tion</em>, <em>-ment</em>, or <em>-ance</em>. When you turn strong verbs into weak nouns, your sentences become sluggish:</p>
      <ul>
        <li><strong>Weak:</strong> <em>"We conducted an investigation into the discrepancy."</em><br><strong>Clear:</strong> <em>"We investigated the discrepancy."</em></li>
        <li><strong>Weak:</strong> <em>"The board came to a decision regarding the merger."</em><br><strong>Clear:</strong> <em>"The board decided on the merger."</em></li>
      </ul>

      <h2 id="active-voice">3. Choosing Active over Passive Voice</h2>
      <p>In active voice, the subject performs the action. It is direct and concise. While passive voice has a place in scientific reports, active voice makes business communication much more engaging.</p>
    `
  },

  // Guide 6
  {
    slug: 'english-vs-bangla-translation-tips',
    title: 'English vs Bangla Translation: Key Cultural & Grammatical Differences',
    metaDesc: 'Essential translation tips between English and Bengali (Bangla). Understand SOV vs SVO word order, honorifics, and postpositions.',
    category: 'Writing & Language',
    h1: 'English vs Bangla Translation: Key Differences',
    lead: 'Translating between English and Bengali involves more than matching dictionary words. Learn how syntax structures, honorific levels, and postpositions shape natural translation.',
    readTime: '9 min read',
    toc: [
      { id: 'word-order', label: '1. SVO vs SOV Sentence Structure' },
      { id: 'honorifics', label: '2. Bengali Honorifics and Pronouns' },
      { id: 'postpositions', label: '3. Prepositions vs Postpositions' }
    ],
    toolCta: {
      title: 'Translate Between English and Bangla Free',
      desc: 'Use our dedicated translator for instant bidirectional translation between English, Bangla, and 13 other languages.',
      url: '../tools/translator.html',
      btnText: 'Open Translator'
    },
    contentHTML: `
      <h2 id="word-order">1. SVO vs SOV Sentence Structure</h2>
      <p>The biggest linguistic barrier between English and Bengali is sentence typology:</p>
      <ul>
        <li><strong>English is Subject-Verb-Object (SVO):</strong> <em>I (S) eat (V) rice (O).</em></li>
        <li><strong>Bangla is Subject-Object-Verb (SOV):</strong> <em>আমি (S) ভাত (O) খাই (V).</em></li>
      </ul>
      <p>When translating English to Bangla, the main verb moves to the very end of the clause. Failing to reorder words properly produces nonsensical literal translations.</p>

      <h2 id="honorifics">2. Bengali Honorifics and Pronouns</h2>
      <p>English uses the universal second-person pronoun <em>"you"</em> for everyone. In contrast, Bengali features a rich three-tier honorific system:</p>
      <ul>
        <li><strong>আপনি (Apni):</strong> Formal / Respectful (for elders, strangers, workplace colleagues).</li>
        <li><strong>তুমি (Tumi):</strong> Familiar / Casual (for friends, peers, family members).</li>
        <li><strong>তুই (Tui):</strong> Very intimate / Informal (for childhood friends or younger siblings).</li>
      </ul>
      <p>Choosing the correct register is critical for workplace communication, customer service, and professional translation.</p>

      <h2 id="postpositions">3. Prepositions vs Postpositions</h2>
      <p>Where English places relational words <em>before</em> the noun (pre-positions: <em>on the table</em>, <em>in the room</em>), Bengali attaches inflections and post-positions <em>after</em> the noun (টেবিলের উপর, ঘরের মধ্যে).</p>
    `
  },

  // Guide 7
  {
    slug: 'how-to-write-a-professional-job-application-email',
    title: 'How to Write a Professional Job Application Email That Gets Interviews',
    metaDesc: 'Learn how to write a compelling cover email for job applications. Subject line formulas, pitch structure, resume attachments, and templates.',
    category: 'Writing & Language',
    h1: 'How to Write a Professional Job Application Email',
    lead: 'Hiring managers review hundreds of job applications. Learn how to write a crisp, professional cover email that highlights your qualifications and secures interviews.',
    readTime: '10 min read',
    toc: [
      { id: 'subject', label: '1. The Perfect Job Application Subject Line' },
      { id: 'structure', label: '2. The 3-Paragraph Pitch Framework' },
      { id: 'attachments', label: '3. Handling Resume Attachments' },
      { id: 'template', label: '4. Proven Job Application Template' }
    ],
    toolCta: {
      title: 'Generate Your Cover Email in 30 Seconds',
      desc: 'Use our Email Writer to generate customized application emails without hallucinating facts.',
      url: '../tools/email-writer.html',
      btnText: 'Write Job Email'
    },
    contentHTML: `
      <h2 id="subject">1. The Perfect Job Application Subject Line</h2>
      <p>Your subject line should state exactly who you are, the role title, and the job requisition ID if available:</p>
      <p class="example-snippet">Application: Frontend Engineer (Req #4029) — Sarah Jenkins</p>

      <h2 id="structure">2. The 3-Paragraph Pitch Framework</h2>
      <ol>
        <li><strong>Paragraph 1 (The Hook):</strong> State the position you are applying for and how your background aligns with the company mission.</li>
        <li><strong>Paragraph 2 (The Proof):</strong> Summarize 2 or 3 concrete accomplishments with quantifiable impact (e.g., <em>"optimized application load time by 35%"</em>).</li>
        <li><strong>Paragraph 3 (The Close):</strong> Express enthusiastic interest in an interview, mention your attached resume, and provide contact details.</li>
      </ol>

      <h2 id="attachments">3. Handling Resume Attachments</h2>
      <p>Always attach your resume in <strong>PDF format</strong> rather than Word .docx to ensure consistent formatting across all operating systems. Name your file professionally: <code>FirstName-LastName-Resume.pdf</code>.</p>
    `
  },

  // Guide 8
  {
    slug: 'how-to-correct-common-verb-tense-mistakes',
    title: 'How to Master English Verb Tenses: Fixing Past, Present & Future Errors',
    metaDesc: 'A complete reference to fixing English verb tense errors. Understand past simple vs present perfect, continuous tenses, and timelines.',
    category: 'Writing & Language',
    h1: 'How to Master English Verb Tenses',
    lead: 'Tense consistency is essential for professional writing. Learn the rules that separate Past Simple from Present Perfect and eliminate common verb mistakes.',
    readTime: '8 min read',
    toc: [
      { id: 'past-vs-present-perfect', label: '1. Past Simple vs Present Perfect' },
      { id: 'timeline-rules', label: '2. The Completed Action Principle' },
      { id: 'tense-consistency', label: '3. Maintaining Tense Consistency' }
    ],
    toolCta: {
      title: 'Check Your Verb Tenses Automatically',
      desc: 'Paste your sentences into our Grammar Checker to catch irregular verbs and tense shifts.',
      url: '../tools/grammar-checker.html',
      btnText: 'Check Verb Tenses'
    },
    contentHTML: `
      <h2 id="past-vs-present-perfect">1. Past Simple vs Present Perfect</h2>
      <p>The distinction between <strong>Past Simple</strong> and <strong>Present Perfect</strong> confuses millions of English learners:</p>
      <ul>
        <li><strong>Past Simple:</strong> Used when the action happened at a <em>specific, completed time</em> in the past (e.g., <em>yesterday</em>, <em>last year</em>, <em>in 2020</em>).<br>
        <em>"I completed the report yesterday."</em></li>
        <li><strong>Present Perfect:</strong> Used when the exact time is unspecified or when the experience connects to the present moment.<br>
        <em>"I have completed three reports this week."</em></li>
      </ul>

      <h2 id="timeline-rules">2. The Completed Action Principle</h2>
      <p>Never use the present perfect with specific past time markers:</p>
      <ul>
        <li><strong>Incorrect:</strong> <em>"I have graduated from college in 2021."</em></li>
        <li><strong>Correct:</strong> <em>"I graduated from college in 2021."</em></li>
      </ul>
    `
  },

  // Guide 9
  {
    slug: 'how-to-remove-duplicate-lines',
    title: 'How to Remove Duplicate Lines from Lists and Large Text Datasets',
    metaDesc: 'Learn how to clean email lists, spreadsheet exports, and text files by removing duplicate lines while preserving row sequence.',
    category: 'Text Tools',
    h1: 'How to Remove Duplicate Lines from Lists and Data',
    lead: 'Duplicate lines corrupt spreadsheet formulas, inflate marketing send costs, and mess up database imports. Here is how to clean them efficiently.',
    readTime: '6 min read',
    toc: [
      { id: 'why-deduplicate', label: '1. Why Deduplication Matters' },
      { id: 'case-sensitivity', label: '2. Case Sensitivity and Whitespace Traps' },
      { id: 'online-cleaning', label: '3. Browser-Based Client-Side Cleaning' }
    ],
    toolCta: {
      title: 'Clean Your List Now',
      desc: 'Paste your lines into our Duplicate Line Remover to strip out duplicates instantly.',
      url: '../tools/duplicate-line-remover.html',
      btnText: 'Remove Duplicates'
    },
    contentHTML: `
      <h2 id="why-deduplicate">1. Why Deduplication Matters</h2>
      <p>Whether handling mailing lists, survey answers, or server log files, repeated entries waste storage space and compromise analytical accuracy. Clean data ensures reliable counts and professional reporting.</p>

      <h2 id="case-sensitivity">2. Case Sensitivity and Whitespace Traps</h2>
      <p>Common deduplication pitfalls include trailing whitespace and case mismatches. For example, <code>user@example.com</code> and <code>User@example.com</code> represent the same email, but strict binary filters treat them as distinct. Always verify whether your dataset requires case-insensitive evaluation.</p>
    `
  },

  // Guide 10
  {
    slug: 'how-to-count-words-accurately',
    title: 'How to Count Words and Characters Accurately Across Different Languages',
    metaDesc: 'Discover the mechanics of word and character counting across Unicode scripts, Bengali, Chinese, and emojis.',
    category: 'Writing & Language',
    h1: 'How to Count Words and Characters Accurately',
    lead: 'Counting words is easy in English, but complex across international Unicode scripts, Bengali alphabets, and modern emojis. Understand how text counting algorithms work.',
    readTime: '7 min read',
    toc: [
      { id: 'unicode-basics', label: '1. How Modern Word Counters Work' },
      { id: 'multilingual', label: '2. Unicode Script Boundaries and Bengali' },
      { id: 'emojis', label: '3. The Emoji Character Count Trap' }
    ],
    toolCta: {
      title: 'Test Your Multilingual Text Count',
      desc: 'Use our Unicode-compliant Word Counter for real-time word, character, and reading time tracking.',
      url: '../tools/word-counter.html',
      btnText: 'Count Words Free'
    },
    contentHTML: `
      <h2 id="unicode-basics">1. How Modern Word Counters Work</h2>
      <p>In English, spaces and punctuation delineate word boundaries. However, legacy word counters that split text only on ASCII spaces fail completely on multilingual texts, hyphens, and non-breaking whitespace.</p>

      <h2 id="emojis">2. The Emoji Character Count Trap</h2>
      <p>Emojis like 👩‍💻 (woman technologist) are formed by combining multiple Unicode code points with Zero-Width Joiners (ZWJ). A naive character counter will report 5 or 7 characters for a single emoji! Modern counters use grapheme cluster matching to count visual characters accurately.</p>
    `
  },

  // Guide 11
  {
    slug: 'how-to-sort-text-alphabetically',
    title: 'How to Sort Text Alphabetically and Numerically Online',
    metaDesc: 'Learn the differences between ASCII sorting, alphabetical sorting, natural numerical ordering, and how to sort lists online.',
    category: 'Text Tools',
    h1: 'How to Sort Text Alphabetically and Numerically Online',
    lead: 'Organizing long lists of names, inventory parts, or references is essential for productivity. Master the differences between natural numerical sorting and alphabetical ordering.',
    readTime: '6 min read',
    toc: [
      { id: 'alphabetical', label: '1. Standard Alphabetical Sorting (A-Z)' },
      { id: 'natural-sort', label: '2. Natural Sorting vs Lexicographical Sorting' },
      { id: 'tips', label: '3. Tips for Organizing Large Text Lists' }
    ],
    toolCta: {
      title: 'Sort Lists in One Click',
      desc: 'Sort lines alphabetically, numerically, or reverse list order instantly in your browser.',
      url: '../tools/text-sorter.html',
      btnText: 'Open Text Sorter'
    },
    contentHTML: `
      <h2 id="alphabetical">1. Standard Alphabetical Sorting (A-Z)</h2>
      <p>Alphabetical sorting compares strings character by character based on their regional collation rules. Choosing case-insensitive sorting ensures that "apple" and "Apple" appear adjacent to each other.</p>

      <h2 id="natural-sort">2. Natural Sorting vs Lexicographical Sorting</h2>
      <p>In standard computer ASCII sorting, "Item 10" comes before "Item 2" because '1' is sorted before '2'. <strong>Natural numerical sorting</strong> parses numbers embedded in strings so that Item 1, Item 2, and Item 10 arrange in human-friendly logical sequence.</p>
    `
  },

  // Guide 12
  {
    slug: 'how-to-convert-jpg-to-pdf',
    title: 'How to Convert JPG and PNG Images to PDF Documents for Free',
    metaDesc: 'Complete tutorial on converting photos, receipts, and scans into standardized PDF files directly in your browser without uploading to external servers.',
    category: 'PDF & Documents',
    h1: 'How to Convert JPG and PNG Images to PDF Documents',
    lead: 'Need to combine multiple image files or photo receipts into a single PDF document? Learn how browser-based conversion protects your document privacy.',
    readTime: '7 min read',
    toc: [
      { id: 'why-pdf', label: '1. Why Convert Images to PDF?' },
      { id: 'client-side', label: '2. The Privacy Advantage of In-Browser Conversion' },
      { id: 'steps', label: '3. Step-by-Step Conversion Walkthrough' }
    ],
    toolCta: {
      title: 'Convert Images to PDF Right Now',
      desc: 'Select your JPG, PNG, or WebP images and convert them to a clean PDF in seconds.',
      url: '../tools/jpg-to-pdf.html',
      btnText: 'Convert JPG to PDF'
    },
    contentHTML: `
      <h2 id="why-pdf">1. Why Convert Images to PDF?</h2>
      <p>PDF is the universal standard for business proposals, receipts, academic assignments, and official applications. Converting photos into a single PDF ensures consistent page sizes and easy printing.</p>

      <h2 id="client-side">2. The Privacy Advantage of In-Browser Conversion</h2>
      <p>Many online PDF conversion sites require you to upload your sensitive passports, tax forms, or personal photos to their cloud servers. Using FreeWorkTools, the entire PDF generation occurs in your local browser memory using JavaScript and the HTML5 Canvas API. Your files are never uploaded or stored anywhere.</p>
    `
  },

  // Guide 13
  {
    slug: 'how-to-convert-pdf-pages-to-images',
    title: 'How to Convert PDF Pages into High-Quality Image Files',
    metaDesc: 'Step-by-step instructions on rendering multi-page PDF documents into crisp, high-resolution JPG images client-side.',
    category: 'PDF & Documents',
    h1: 'How to Convert PDF Pages into High-Quality Image Files',
    lead: 'Learn how to extract individual pages from a PDF document and save them as high-definition JPEG images for presentations and social sharing.',
    readTime: '6 min read',
    toc: [
      { id: 'reasons', label: '1. When to Convert PDF to JPG' },
      { id: 'resolution', label: '2. Maintaining Image Resolution & Sharpness' },
      { id: 'walkthrough', label: '3. Free In-Browser Conversion Steps' }
    ],
    toolCta: {
      title: 'Convert Your PDF to JPG Online',
      desc: 'Render every page of your PDF into crisp JPEG images with single-click downloads.',
      url: '../tools/pdf-to-jpg.html',
      btnText: 'Open PDF to JPG'
    },
    contentHTML: `
      <h2 id="reasons">1. When to Convert PDF to JPG</h2>
      <p>PDFs are ideal for reading documents, but embedding them into PowerPoint slides, social media posts, or graphic design software often requires raster image formats like JPEG or PNG.</p>

      <h2 id="resolution">2. Maintaining Image Resolution & Sharpness</h2>
      <p>When rasterizing vector PDF pages, scaling is crucial. A 1.5x to 2x viewport scale ensures crisp fonts and legible diagrams even on high-DPI Retina screens.</p>
    `
  },

  // Guide 14
  {
    slug: 'how-to-merge-pdf-files-safely-in-browser',
    title: 'How to Merge Multiple PDF Documents Safely in Your Browser',
    metaDesc: 'Learn how to combine and merge multiple PDF documents into a single file safely in your browser without compromising confidential data.',
    category: 'PDF & Documents',
    h1: 'How to Merge Multiple PDF Documents Safely in Your Browser',
    lead: 'Merging contracts, bank statements, or project reports requires absolute privacy. Discover how modern client-side PDF merging keeps your documents confidential.',
    readTime: '7 min read',
    toc: [
      { id: 'security', label: '1. The Security Risks of Cloud PDF Tools' },
      { id: 'client-merging', label: '2. How In-Browser PDF Merging Works' },
      { id: 'organization', label: '3. Best Practices for Arranging Merged Pages' }
    ],
    toolCta: {
      title: 'Merge PDFs Safely with Zero Uploads',
      desc: 'Combine multiple PDF files into one clean document directly in your browser.',
      url: '../tools/pdf-merger.html',
      btnText: 'Merge PDFs Now'
    },
    contentHTML: `
      <h2 id="security">1. The Security Risks of Cloud PDF Tools</h2>
      <p>Traditional PDF utilities upload your files to remote servers for processing. When handling financial records, legal contracts, or medical files, this creates unnecessary data leakage risks. Modern WebAssembly and JavaScript libraries allow your browser to merge PDFs locally.</p>
    `
  },

  // Guide 15
  {
    slug: 'how-to-split-pdf-pages-online',
    title: 'How to Split PDF Pages and Extract Specific Sheets Online',
    metaDesc: 'A guide to extracting specific page ranges, separating chapters, and splitting large PDF documents into smaller files for free.',
    category: 'PDF & Documents',
    h1: 'How to Split PDF Pages and Extract Specific Sheets Online',
    lead: 'Large multi-page PDF documents are difficult to share over email. Learn how to extract only the specific pages you need in seconds.',
    readTime: '6 min read',
    toc: [
      { id: 'extracting', label: '1. Why Split Large PDF Files?' },
      { id: 'ranges', label: '2. Specifying Page Ranges (1-3, 5)' },
      { id: 'saving', label: '3. Saving and Naming Extracted Documents' }
    ],
    toolCta: {
      title: 'Split Your PDF in Seconds',
      desc: 'Extract individual pages or custom ranges without uploading your files.',
      url: '../tools/pdf-splitter.html',
      btnText: 'Split PDF Free'
    },
    contentHTML: `
      <h2 id="extracting">1. Why Split Large PDF Files?</h2>
      <p>Whether you need to send just one signed contract sheet or extract a single chapter from an eBook, splitting large PDFs reduces file size and focuses your reader\'s attention on the relevant material.</p>
    `
  },

  // Guide 16
  {
    slug: 'how-to-calculate-percentage',
    title: 'How to Calculate Percentages in Everyday Business and Life',
    metaDesc: 'Master percentage formulas with simple step-by-step examples. Learn how to calculate percentage of numbers, test scores, and sales tax.',
    category: 'Calculators',
    h1: 'How to Calculate Percentages in Everyday Business and Life',
    lead: 'Percentages appear everywhere: sales tax, exam scores, discounts, and tips. Master the simple mathematical formulas that make percentage calculations effortless.',
    readTime: '8 min read',
    toc: [
      { id: 'basics', label: '1. What Does "Percent" Really Mean?' },
      { id: 'formula-1', label: '2. Finding X% of a Number' },
      { id: 'formula-2', label: '3. Finding What Percentage One Number is of Another' }
    ],
    toolCta: {
      title: 'Solve Percentages Instantly',
      desc: 'Use our 3-in-1 Percentage Calculator for step-by-step answers to any percentage problem.',
      url: '../tools/percentage-calculator.html',
      btnText: 'Open Percentage Calculator'
    },
    contentHTML: `
      <h2 id="basics">1. What Does "Percent" Really Mean?</h2>
      <p>The word "percent" comes from the Latin <em>per centum</em>, meaning "by the hundred". A percentage is simply a ratio or fraction whose denominator is 100.</p>

      <h2 id="formula-1">2. Finding X% of a Number</h2>
      <p>To find X% of Y, convert the percentage into a decimal by dividing by 100, then multiply by Y:</p>
      <div class="callout callout-tip">
        <div class="callout-title">Formula:</div>
        <p><strong>Result = (Percentage ÷ 100) × Total</strong><br>
        Example: What is 15% of 80? &rarr; (15 ÷ 100) × 80 = 0.15 × 80 = <strong>12.00</strong></p>
      </div>
    `
  },

  // Guide 17
  {
    slug: 'how-to-calculate-percentage-increase-and-decrease',
    title: 'How to Calculate Percentage Increase and Decrease with Formulas',
    metaDesc: 'Formulas and shortcuts to measure revenue growth, price inflation, weight changes, and percentage drops accurately.',
    category: 'Calculators',
    h1: 'How to Calculate Percentage Increase and Decrease',
    lead: 'Measuring financial growth or price changes requires accurate percentage change formulas. Here is how to calculate percentage increase and decrease step by step.',
    readTime: '7 min read',
    toc: [
      { id: 'formula', label: '1. The Percentage Change Formula' },
      { id: 'increase-example', label: '2. Calculating Percentage Increase' },
      { id: 'decrease-example', label: '3. Calculating Percentage Decrease' }
    ],
    toolCta: {
      title: 'Calculate Percentage Change Online',
      desc: 'Enter your initial and final values to see the exact percentage change and difference.',
      url: '../tools/percentage-increase-calculator.html',
      btnText: 'Calculate Percentage Change'
    },
    contentHTML: `
      <h2 id="formula">1. The Percentage Change Formula</h2>
      <div class="callout callout-tip">
        <div class="callout-title">Universal Formula:</div>
        <p><strong>Percentage Change = ((New Value - Old Value) ÷ |Old Value|) × 100</strong></p>
      </div>
      <p>A positive result indicates a <strong>percentage increase</strong>, while a negative number represents a <strong>percentage decrease</strong>.</p>
    `
  },

  // Guide 18
  {
    slug: 'how-to-calculate-discount-and-savings',
    title: 'How to Calculate Discounts, Markdowns, and Total Shopping Savings',
    metaDesc: 'Learn how to calculate retail discounts, sales markdowns, and final checkout prices with taxes in your head and online.',
    category: 'Calculators',
    h1: 'How to Calculate Discounts and Total Savings',
    lead: 'Shopping clearance sales can be confusing with multiple percentage markdowns and taxes. Learn the mental math rules and formulas to verify your savings.',
    readTime: '7 min read',
    toc: [
      { id: 'discount-formula', label: '1. The Discount Formula' },
      { id: 'mental-math', label: '2. Fast Mental Math Tricks for Shopping' },
      { id: 'sales-tax', label: '3. Factoring in Sales Tax' }
    ],
    toolCta: {
      title: 'Calculate Your Final Sale Price',
      desc: 'Enter original prices and discount percentages to calculate exact final prices and savings.',
      url: '../tools/discount-calculator.html',
      btnText: 'Calculate Discount'
    },
    contentHTML: `
      <h2 id="discount-formula">1. The Discount Formula</h2>
      <p>To calculate how much you save on a discounted item:</p>
      <ul>
        <li><strong>Discount Amount = Original Price × (Discount % ÷ 100)</strong></li>
        <li><strong>Final Price = Original Price - Discount Amount</strong></li>
      </ul>
      <p>For example, an item priced at 120 with a 25% discount gives savings of 120 × 0.25 = 30.00, leading to a final price of 90.00.</p>
    `
  },

  // Guide 19
  {
    slug: 'how-to-calculate-profit-margin',
    title: 'How to Calculate Profit Margin, Gross Margin & Markup for Business',
    metaDesc: 'The essential business guide to calculating gross profit, net profit margin percentage, and markup to price products profitably.',
    category: 'Calculators',
    h1: 'How to Calculate Profit Margin and Markup for Business',
    lead: 'Confusing profit margin with markup is one of the most common pricing mistakes small businesses and freelancers make. Learn the mathematical difference.',
    readTime: '9 min read',
    toc: [
      { id: 'margin-vs-markup', label: '1. Margin vs Markup: The Critical Difference' },
      { id: 'profit-formula', label: '2. How to Calculate Gross Profit Margin' },
      { id: 'pricing-strategy', label: '3. Setting Profitable Product Pricing' }
    ],
    toolCta: {
      title: 'Calculate Profit, Margin & Markup',
      desc: 'Use our Profit Calculator to verify revenue, profit margins, and markups in seconds.',
      url: '../tools/profit-calculator.html',
      btnText: 'Open Profit Calculator'
    },
    contentHTML: `
      <h2 id="margin-vs-markup">1. Margin vs Markup: The Critical Difference</h2>
      <p>While both metrics evaluate profitability, they use different denominators:</p>
      <ul>
        <li><strong>Profit Margin:</strong> The percentage of selling revenue that is profit.<br>
        <code>Margin = (Profit ÷ Selling Price) × 100</code></li>
        <li><strong>Markup:</strong> The percentage added to your cost price to determine the selling price.<br>
        <code>Markup = (Profit ÷ Cost Price) × 100</code></li>
      </ul>
      <p>If you buy a product for 50 and sell it for 100, your profit is 50. Your <strong>markup is 100%</strong> (50/50), but your <strong>margin is 50%</strong> (50/100).</p>
    `
  },

  // Guide 20
  {
    slug: 'simple-vs-compound-interest-explained',
    title: 'Simple Interest vs Compound Interest: Formulas, Differences & Growth',
    metaDesc: 'Understand the power of compound growth over simple interest. Formulas, compounding frequency schedules, and wealth building examples.',
    category: 'Calculators',
    h1: 'Simple Interest vs Compound Interest Explained',
    lead: 'Albert Einstein famously called compound interest the eighth wonder of the world. Learn how compounding interest accelerates savings compared to simple interest.',
    readTime: '10 min read',
    toc: [
      { id: 'simple-interest', label: '1. How Simple Interest Works' },
      { id: 'compound-interest', label: '2. The Power of Compounding Interest' },
      { id: 'comparison', label: '3. Year-by-Year Growth Comparison' }
    ],
    toolCta: {
      title: 'Project Your Compound Interest Growth',
      desc: 'Use our Compound Interest Calculator to simulate wealth growth across monthly and annual compounding schedules.',
      url: '../tools/compound-interest-calculator.html',
      btnText: 'Calculate Compound Interest'
    },
    contentHTML: `
      <h2 id="simple-interest">1. How Simple Interest Works</h2>
      <p>Simple interest is calculated exclusively on the original principal amount. The formula is: <code>I = (P × R × T) / 100</code>.</p>
      <p>If you deposit 10,000 at 5% simple annual interest for 5 years, you earn 500 each year, totaling 2,500 in interest.</p>

      <h2 id="compound-interest">2. The Power of Compounding Interest</h2>
      <p>Compound interest earns interest on both the initial principal and the accumulated interest from preceding periods. Over time, compounding creates an exponential growth curve that far outpaces simple interest.</p>
    `
  }
];

module.exports = { guidesData };
