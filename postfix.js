const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Fix hero headline part 1: "We Don't Just Design for the Present" -> "I Don't Just Write Code"
//    The "Don't" uses a straight apostrophe. The text is inside an h2 with &nbsp; chars.
//    The replacement of "Design for the Present" happened partially because "Design" was in EXACT_TEXT_MAP
//    We need to do a targeted fix in the exact h2 context.
html = html.replace(
    "We Don't Just Design for the Present ",
    "I Don't Just Write Code "
);
// If curly apostrophe version:
html = html.replace(
    "We Don\u2019t Just Design for the Present ",
    "I Don't Just Write Code "
);

// 2. Fix hero headline part 2: the second part is inside a <span>
//    It currently says: —I Build Solutions for the Habit Tracker.
//    (Because "Future" got replaced by "Habit Tracker" globally)
//    The correct text should be: —I Build Solutions for the Future.
html = html.replace(
    '\u2014I Build Solutions for the Habit Tracker.',
    '\u2014I Build Solutions for the Future.'
);
// Also handle: —We Craft Experiences for the Future. -> —I Build Solutions for the Future.
html = html.replace(
    '\u2014We Craft Experiences for the Future.',
    '\u2014I Build Solutions for the Future.'
);

// 3. Fix "Design" service title - it didn't get replaced because cheerio adds quotes around attributes
//    The exact context is: [Service03=""] class="service-title">Design</h2>
html = html.replace(
    '>Design</h2>',
    '>Projects</h2>'
);

// 4. Fix nav "Studio" -> "SAISRIRAM"
//    Context: class="nav-link">Studio</p>
html = html.replace(
    'class="nav-link">Studio</p>',
    'class="nav-link">SAISRIRAM</p>'
);

// 5. Fix blog/article "Project" standalone -> "AI Project"  
//    Context: it appears as class="blog-tag">Project</div> or similar
//    Let's look specifically at the blog card context
html = html.replace(
    '>Project</div>',
    '>AI Project</div>'
);

// 6. Fix "Available for work" -> "Open to Internships"
html = html.replace(
    '>Available for work<',
    '>Open to Internships<'
);

// 7. Fix "Origin®" in the logo area  
//    The cheerio conversion might encode Origin® differently
html = html.replace(/Origin®/g, 'PORTFOLIO');
html = html.replace(/Origin&#xae;/gi, 'PORTFOLIO');
html = html.replace(/Origin&reg;/gi, 'PORTFOLIO');
// Also fix "Originr" artifact
html = html.replace(/Originr\b/g, 'PORTFOLIO');

// 8. Fix "[ Los Angeles ]" -> "[ COIMBATORE ]"
html = html.replace(
    '>[ Los Angeles ]<',
    '>[ COIMBATORE ]<'
);

// 9. Fix the footer copyright
html = html.replace(
    '>© 2026 Origin Studio. All Rights Reserved.<',
    '>© 2026 Saisriram S. All Rights Reserved.<'
);
// Cheerio might encode the © differently
html = html.replace(
    '>&#xA9; 2026 Origin Studio. All Rights Reserved.<',
    '>© 2026 Saisriram S. All Rights Reserved.<'
);
html = html.replace(
    '>c 2026 Saisriram S.<',
    '>© 2026 Saisriram S.<'
);

// 10. Fix the "-I Build Solutions..." - cheerio strips em-dash from spans sometimes
// The dash is rendered as literal '-' in text dump but might be \u2014 in HTML
html = html.replace(
    '>-I Build Solutions for the Future.</span>',
    '>\u2014I Build Solutions for the Future.</span>'
);
html = html.replace(
    '>\u2014I Build Solutions for the Habit Tracker.</span>',
    '>\u2014I Build Solutions for the Future.</span>'
);

// 11. Fix duplicate "Studio" logo text (second instance in hero large text)
html = html.replace(
    '>Studio</div>',
    '>SAISRIRAM</div>'
);
// Fix any remaining standalone Studio tags
html = html.replace(/>Studio<\/h/g, '>SAISRIRAM</h');
html = html.replace(/>Studio<\/p/g, '>SAISRIRAM</p');

// 12. Fix "Available for work" - may be a second instance or different element
html = html.replace(/Available for work/g, 'Open to Internships');

// 13. Fix "Design" leftover in blog tag (class="blog-tag">Design</)
html = html.replace(
    'class="blog-tag">Design<',
    'class="blog-tag">Dev Project<'
);
// Any other Design as tag text
html = html.replace(/>Design<\/div>/g, '>Dev Project</div>');
html = html.replace(/>Design<\/span>/g, '>Dev Project</span>');

// 14. Fix copyright (© getting encoded as 'c' or lost)
html = html.replace(
    '>c 2026 Saisriram S. All Rights Reserved.<',
    '>\u00a9 2026 Saisriram S. All Rights Reserved.<'
);
html = html.replace(
    '>&#xA9; 2026 Origin Studio. All Rights Reserved.<',
    '>\u00a9 2026 Saisriram S. All Rights Reserved.<'
);

// 15. Webflow badge - also try removing by inline string
html = html.replace(/<a href="#" class="w-webflow-badge"[^>]*>.*?<\/a>/gs, '');
html = html.replace(/<a[^>]*w-webflow-badge[^>]*>.*?<\/a>/gs, '');

// 16. Remove "Powered By Webflow" and "Built By" footer text
html = html.replace(/>Webflow<\/a>/g, '>');
html = html.replace(/>Saisriram S<\/a>\n.*?Built By/g, '>Saisriram S</a>');

// 17. Fix footer sitemap Studio -> SAISRIRAM
html = html.replace(/>Studio</g, '>SAISRIRAM<');

// 18. Remove entire "Powered By" and "Built By" row from footer
html = html.replace(/<p[^>]*class="[^"]*footer-bottom-text[^"]*"[^>]*>Powered By[^<]*<\/p>/g, '');
html = html.replace(/<p[^>]*class="[^"]*footer-bottom-text[^"]*"[^>]*>Built By[^<]*<\/p>/g, '');

// 11. Hide the "Webflow" and "Built By" footer links completely in CSS instead
fs.writeFileSync('index.html', html, 'utf8');

// Update style.css
let css = fs.readFileSync('style.css', 'utf8');
if (!css.includes('w-webflow-badge')) {
    css += `
/* Hide Webflow attribution */
.w-webflow-badge { display: none !important; }

/* Remove focus outlines */
a:focus, button:focus { outline: none !important; }

/* Fix images to always cover their containers */
img { object-fit: cover; }
`;
    fs.writeFileSync('style.css', css, 'utf8');
}

console.log('\u2705 Post-process fixes applied!');
