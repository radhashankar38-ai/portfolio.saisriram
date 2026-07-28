const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Inject Lenis if missing (to prevent ReferenceError: Lenis is not defined)
if (!html.includes('lenis.min.js')) {
    html = html.replace('</head>', '  <script src="https://unpkg.com/@studio-freight/lenis@1.0.34/dist/lenis.min.js"></script>\n</head>');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log("Injected Lenis.");
