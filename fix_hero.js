const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// Remove the &nbsp; padding that's causing the offset
// The hero h2 text starts with multiple &nbsp; chars
html = html.replace(/(&nbsp;)+I Don/g, 'I Don');
html = html.replace(/(&nbsp;)+We Don/g, 'We Don');

fs.writeFileSync('index.html', html, 'utf8');
console.log('Removed &nbsp; padding from hero headline.');
