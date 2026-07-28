const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const matches = [...html.matchAll(/href="([^"]+)"/g)];
const uniqueLinks = [...new Set(matches.map(m => m[1]))];

console.log("Found links:");
console.log(uniqueLinks.join('\n'));
