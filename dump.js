const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// A very naive text extractor that strips tags to see what's left
let text = html.replace(/<style[^>]*>.*?<\/style>/gis, '');
text = text.replace(/<script[^>]*>.*?<\/script>/gis, '');
text = text.replace(/<[^>]+>/g, ' \n');

// Split by newlines, trim, and filter out empty or short meaningless strings
let lines = text.split('\n').map(l => l.trim()).filter(l => l.length > 2);

// Filter out some common non-text artifacts
lines = lines.filter(l => !l.includes('var ') && !l.includes('function(') && !l.includes('{'));

// Make unique
let uniqueLines = [...new Set(lines)];

fs.writeFileSync('texts.txt', uniqueLines.join('\n'), 'utf8');
console.log("Extracted text to texts.txt");
