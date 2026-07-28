const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const match = html.match(/<h2[^>]*id="abc"[^>]*>([\s\S]*?)<\/h2>/);
console.log(match ? match[1] : 'Not found');
