const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Fix all broken internal links starting with a slash
const matches = [...html.matchAll(/href="(\/[^"]+)"/g)];
const internalLinks = [...new Set(matches.map(m => m[1]))];

internalLinks.forEach(link => {
    const regex = new RegExp(`href="${link}"`, 'g');
    html = html.replace(regex, 'href="#"');
});

// Also replace href="/" with href="#" for the logo/home buttons to prevent reloading the page
html = html.replace(/href="\/"/g, 'href="#"');

// 2. Remove Webflow specific branding links
html = html.replace(/href="https:\/\/webflow\.com\/"/g, 'href="#" target="_blank"');
html = html.replace(/href="https:\/\/webflow\.com\/[^"]+"/g, 'href="#" target="_blank"');
html = html.replace(/href="https:\/\/www\.rickmummery\.com"/g, 'href="#" target="_blank"');
html = html.replace(/href="https:\/\/x\.com\/rickmummery"/g, 'href="#" target="_blank"');

// 3. Ensure the Webflow badge is completely hidden in CSS
let css = fs.readFileSync('style.css', 'utf8');
if (!css.includes('.w-webflow-badge')) {
    css += `
/* Hide Webflow Badge */
.w-webflow-badge {
    display: none !important;
}
/* Ensure links don't have default ugly blue outlines on click */
a:focus, button:focus {
    outline: none !important;
}
`;
    fs.writeFileSync('style.css', css, 'utf8');
}

fs.writeFileSync('index.html', html, 'utf8');
console.log("Perfection updates applied.");
