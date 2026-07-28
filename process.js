const fs = require('fs');

let html = fs.readFileSync('origin.html', 'utf8');

// 1. Replace CSS
html = html.replace(
    /https:\/\/cdn\.prod\.website-files\.com\/[a-zA-Z0-9/._-]+\/css\/origin-studio-template\.webflow\.shared\.[a-zA-Z0-9]+\.css/g,
    'origin.css'
);

// 2. Add local style.css
html = html.replace('</head>', '  <link rel="stylesheet" href="style.css">\n</head>');

// 3. Replace Titles
html = html.replace(/>Studio</g, '>SAISRIRAM<');
html = html.replace(/>Origin®</g, '>STUDIO<');
html = html.replace(/>Studio</g, '>DEVELOPER<'); // Only affects remaining
html = html.replace(/>\[ Los Angeles \]</g, '>[ DEVELOPER ]<');
html = html.replace(/>Available for work</g, '>SAISRIRAM S<');

html = html.replace(/We Don’t Just Design for the Present/g, 'I Don’t Just Write Code');
html = html.replace(/—We Craft Experiences for the Future\./g, '—I Build Experiences for the Future.');

// 4. Replace Images and remove srcset/sizes
const user_images = ['saisriram1.jpg', 'saisriram2.avif', 'sairiram.avif'];

html = html.replace(/\ssrcset="[^"]+"/g, '');
html = html.replace(/\ssizes="[^"]+"/g, '');

const imgPattern = /https:\/\/cdn\.prod\.website-files\.com\/[a-zA-Z0-9/._-]+\.(?:webp|png|jpg|jpeg)/g;
const matches = [...new Set(html.match(imgPattern))];

matches.forEach((m, i) => {
    if (!m.includes('OriginWebclip') && !m.includes('Origin.svg') && !m.includes('OpenGraph')) {
        // use split/join for global replacement
        html = html.split(m).join(user_images[i % 3]);
    }
});

// Replace videos with images
html = html.replace(/data-poster-url="[^"]+"/g, 'data-poster-url="saisriram1.jpg"');
html = html.replace(/data-video-urls="[^"]+"/g, '');
html = html.replace(/style="background-image:url\([^)]+\)"/g, 'style="background-image:url(saisriram1.jpg)"');
html = html.replace(/<source src="[^"]+"[^>]*>/g, '');

fs.writeFileSync('index.html', html, 'utf8');

const overrideCss = `
/* Overrides to make sure the Saisriram images fit correctly */
.hero-thumb, .hero-full-image, .cube-image, .cube-core, .work-image, .metrics-image-01, .metrics-image-02, .metrics-image-03, .metrics-image-04, .metrics-image-05, .metrics-image-06, .metrics-image-07, .metrics-image-08 {
    object-fit: cover !important;
}
`;

fs.writeFileSync('style.css', overrideCss, 'utf8');
fs.writeFileSync('main.js', '// Animations are handled natively by the cloned Webflow code', 'utf8');

console.log("Processed successfully.");
