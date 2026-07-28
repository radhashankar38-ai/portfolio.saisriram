const fs = require('fs');
const cheerio = require('cheerio');

// Always build fresh from the original, unmodified origin.html
let html = fs.readFileSync('origin.html', 'utf8');

// ── 1. STRIP INTEGRITY / CROSSORIGIN (breaks local serving) ──────────────
html = html.replace(/\sintegrity="[^"]+"/g, '');
html = html.replace(/\scrossorigin="[^"]+"/g, '');

// ── 2. SWAP CDN CSS → LOCAL CSS ──────────────────────────────────────────
html = html.replace(
  /https:\/\/cdn\.prod\.website-files\.com\/[a-zA-Z0-9/._-]+\/css\/origin-studio-template\.webflow\.shared\.[a-zA-Z0-9]+\.css/g,
  'origin.css'
);

// ── 3. INJECT LOCAL OVERRIDES + LENIS ────────────────────────────────────
html = html.replace(
  '</head>',
  '  <link rel="stylesheet" href="style.css">\n  <script src="https://unpkg.com/@studio-freight/lenis@1.0.34/dist/lenis.min.js"></script>\n</head>'
);

// ── 4. CLEAN UP IMAGE TAGS ───────────────────────────────────────────────
html = html.replace(/\ssrcset="[^"]+"/g, '');
html = html.replace(/\ssizes="[^"]+"/g, '');
html = html.replace(/<source src="[^"]+"[^>]*>/g, '');
html = html.replace(/data-poster-url="[^"]+"/g, 'data-poster-url="saisriram1.jpg"');
html = html.replace(/data-video-urls="[^"]+"/g, '');

// ── 5. LOAD INTO CHEERIO ─────────────────────────────────────────────────
const $ = cheerio.load(html);

// ── 6. SWAP CDN IMAGES → LOCAL PHOTOS ───────────────────────────────────
const userPhotos = ['saisriram1.jpg', 'saisriram2.avif', 'sairiram.avif'];
let photoIdx = 0;
$('img').each((_, el) => {
  const src = $(el).attr('src') || '';
  if (
    src.includes('cdn.prod.website-files.com') &&
    !src.includes('OriginWebclip') &&
    !src.includes('Origin.svg') &&
    !src.includes('OpenGraph')
  ) {
    $(el).attr('src', userPhotos[photoIdx % 3]);
    photoIdx++;
  }
});

// ── 7. FIX ALL BROKEN INTERNAL LINKS ────────────────────────────────────
$('a').each((_, el) => {
  const href = $(el).attr('href') || '';
  if (href.startsWith('/') || href.includes('webflow.com') || href.includes('rickmummery')) {
    $(el).attr('href', '#');
  }
});

// ── 8. REMOVE SECTIONS WE DON'T WANT ────────────────────────────────────
// Remove logos section
$('.logos-wrapper').closest('section').remove();
// Remove pricing section (contains data-pricing or similar)
// We find the section containing pricing-specific elements
$('*').each((_, el) => {
  const text = $(el).children().length === 0 ? $(el).text() : '';
  if (text === 'Our Pricing') {
    $(el).closest('section').remove();
  }
});

// ── 9. REMOVE WEBFLOW BADGE ──────────────────────────────────────────────
$('.w-webflow-badge').remove();

// ── 10. TARGETED TEXT REPLACEMENTS (only on text nodes, safe) ────────────
// Using a whitelist-only approach per specific selector

// Page title
$('title').text('Saisriram S — Developer Portfolio');
$('meta[property="og:title"]').attr('content', 'Saisriram S — Developer Portfolio');
$('meta[name="twitter:title"]').attr('content', 'Saisriram S — Developer Portfolio');
$('meta[name="description"]').attr('content', 'First-year B.E. CSE student passionate about AI-powered software, web development, and Android OS customization.');

// Nav "Studio" → "SAISRIRAM"
$('.navbar-logo-text, .logo-text, [class*="logo"]').each((_, el) => {
  if ($(el).text().trim() === 'Studio') $(el).text('SAISRIRAM');
});

// Hero location tag
$('[class*="location"], [class*="tag"]').each((_, el) => {
  if ($(el).text().trim() === '[ Los Angeles ]') $(el).text('[ COIMBATORE ]');
});

// Hero availability
$('[class*="available"], [class*="status"]').each((_, el) => {
  if ($(el).text().trim() === 'Available for work') $(el).text('Open to Internships');
});

// We'll do a broad text-node walk with a SAFE map (exact full-string matches only)
const EXACT_TEXT_MAP = {
  // Hero headline
  "We Don't Just Design for the Present ": "I Don't Just Write Code ",
  "\u2014We Craft Experiences for the Future.": "\u2014I Build Solutions for the Future.",

  // Hero sub-paragraph
  'Specializing in creating visually captivating designs that leave a lasting impression by transforming your ideas into stunning visuals. Crafting unique and immersive brand narratives that captivate audiences across digital platforms.':
    'First-year B.E. CSE student at Sri Ramakrishna Institute of Technology, Coimbatore. Passionate about building AI-powered software, web development, and Android OS customization.',

  // "Trusted by teams" marquee
  'Trusted by teams': 'Always Learning,',
  'who outgrew the ordinary.': 'Always Building.',

  // Services titles (FULL strings only to avoid partial matches)
  'Strategy': 'Education',
  'Positioning, audience research, brand architecture, naming. Before a single pixel, we define exactly why your brand deserves attention.':
    'B.E. Computer Science & Engineering \u2014 Sri Ramakrishna Institute of Technology, Coimbatore. Graduation: 2029. Courses: C++, Python, Mathematics.',

  'Identity': 'Core Skills',
  'Logo systems, typography, color, guidelines. We design identities built to flex across every screen and surface without losing their soul.':
    'Languages: C, C++, Python, HTML, CSS. Tools: Git, GitHub, Android Studio, Google AI Studio. Competencies: Debugging, Prompt Engineering, Technical Writing.',

  'Websites, landing pages, e-commerce, product UI. We build digital experiences that load fast, feel effortless, and move visitors.':
    'CropDoc AI — AI-powered agricultural app concept for crop disease diagnosis via photo or voice. Habit Tracker — Python productivity app integrated with Google AI Studio.',

  'Motion': 'Experience',
  'Showreels, social content, launch films, 3D. Movement is how modern brands hold attention, so we treat every frame as brand real estate.':
    'Independent Developer & Tech Enthusiast (2025 \u2013 Present). Version control via Git/GitHub, Android OS customization, app debugging and troubleshooting.',

  // Metrics
  'Every number tells a story. ': 'My journey, ',
  "And we\u2019re here to help you make sense of it.": 'captured in numbers.',
  'LOYAL CLIENTS': 'GRADUATION YEAR',
  'PROJECTS COMPLETED': 'APPS BUILT',
  'Years Experience': 'YEARS CODING',

  // Testimonials -> Projects showcase
  'Their strategies increased our online visibility by 75% in just 3 months. Highly recommend!':
    'AI-powered agricultural app concept helping farmers diagnose crop diseases via photo or voice commands.',
  'Davis Jones': 'CropDoc AI',
  'Founder': 'Concept App \u2014 2025',
  'We were struggling with our brand identity until this agency stepped in.':
    'Responsive daily productivity app built in Python, integrated with Google AI Studio for personalised insights.',
  'Maria Smith': 'Habit Tracker App',
  'Owner': 'Python Project \u2014 2025',
  'Their team is proactive, creative, and truly understands the startup journey.':
    'Installed, modified and optimised custom Android ROMs on real hardware to understand system-level architecture.',
  'Jacob Black': 'Android OS',
  'CEO': 'Personal Practice \u2014 2025',

  // Blog / article cards
  'Turn Outstanding Designs': 'CropDoc AI \u2014 Concept',
  'Maria Carter': 'Saisriram S',
  'How to Build a Solid Portfolio': 'Habit Tracker App',
  'Alex Rivera': 'Saisriram S',

  // FAQ
  "Below you'll find answers to the most common questions we receive about our services.":
    'Get to know my background, skills, and what I am looking to build next.',
  'What types of services do you offer?': 'What programming languages do you know?',
  'We offer comprehensive web design and development services tailored to your business needs. Our expertise includes custom website design, responsive development, e-commerce solutions, and content management systems. Our team delivers solutions that combine aesthetic excellence with functional performance.':
    'I am proficient in C, C++, and Python for software development, and I use HTML and CSS for front-end web interfaces.',
  'How can I request a quote or proposal for my project?': 'What developer tools do you use?',
  "Requesting a quote is simple and straightforward. You can reach out through our website contact form, email, or phone. We'll schedule a consultation to discuss your project requirements, goals, and timeline, then prepare a detailed proposal outlining our recommended approach, scope, deliverables, and timeline.":
    'I use Git and GitHub for version control, Android Studio for app development, and Google AI Studio to integrate AI features into my projects.',
  'How long does it typically take to complete a project?': 'What is your Android OS experience?',
  "Project timelines vary depending on scope and complexity. A standard business website typically takes 6-8 weeks from consultation to launch, while more complex projects may require 10-16 weeks or longer. During our initial consultation, we'll provide an accurate timeline estimate specific to your project requirements.":
    'I have hands-on experience installing, modifying, and optimising custom Android operating systems on real hardware to understand system-level architecture and improve device performance.',
  'What is the cost of your services?': 'What roles are you targeting?',
  "We keep our pricing transparent and published, so you know exactly what to expect. Our Starter plan is a flat $5,999 per project \u2014 senior-designer work with a 2\u20133 day turnaround, delivered within a 2\u20134 week sprint. For brands that need ongoing design and development, our Pro plan is $7,999 per month: unlimited requests, an average 24-hour turnaround, full Webflow development, and a private Slack channel, with the freedom to pause or cancel anytime.":
    'I am actively seeking a Software Engineering Intern, App Developer Intern, or Junior Developer role in IT, software development, app startups, or AI and automation ventures.',

  // CTA
  "Let's Build Your Brand!": "Let's Build Together!",
  'Say hello': 'Get In Touch',
  'Beautiful design has the power to captivate audiences.': 'Great code has the power to solve real problems.',

  // Footer
  '© 2026 Origin Studio. All Rights Reserved.': '© 2026 Saisriram S. All Rights Reserved.',
  'Rick Mummery': 'Saisriram S',
};

function walkText(node) {
  if (!node) return;
  if (node.nodeType === 3) { // text node
    let text = node.data;
    for (const [from, to] of Object.entries(EXACT_TEXT_MAP)) {
      if (text.includes(from)) {
        text = text.split(from).join(to);
      }
    }
    node.data = text;
  } else if (node.type === 'tag' && node.name !== 'script' && node.name !== 'style') {
    (node.children || []).forEach(walkText);
  }
}

$('*:not(script):not(style)').each((_, el) => {
  (el.children || []).forEach(walkText);
});

// ── Fix contact link to open email ──────────────────────────────────────────
$('a').each((_, el) => {
  const href = $(el).attr('href') || '';
  const text = $(el).text().trim();
  if (text === 'Get In Touch' || text === "Let's Talk" || href.includes('/contact')) {
    $(el).attr('href', 'mailto:srsaisriram@gmail.com');
  }
});

// ── Fix Works circular text (SVG textPath) ───────────────────────────────────
let finalHtml = $.html();
finalHtml = finalHtml.replace(/\bModern\b/g, 'CropDoc AI');
finalHtml = finalHtml.replace(/\bFuture\b/g, 'Habit Tracker');
finalHtml = finalHtml.replace(/\bFocus\b/g, 'Portfolio');

// ── Fix page title ──────────────────────────────────────────────────────────
finalHtml = finalHtml.replace('ORIGIN STUDIO - Webflow HTML Website Template', 'Saisriram S — Developer Portfolio');
finalHtml = finalHtml.replace(/Origin Studio/g, 'Saisriram S');

// ── Remove Webflow badge completely ─────────────────────────────────────────
finalHtml = finalHtml.replace(/<a[^>]*class="[^"]*w-webflow-badge[^"]*"[^>]*>.*?<\/a>/gs, '');

// ── 11. WRITE OUTPUT ──────────────────────────────────────────────────────
fs.writeFileSync('index.html', finalHtml, 'utf8');
console.log('\u2705 Clean build complete!');
