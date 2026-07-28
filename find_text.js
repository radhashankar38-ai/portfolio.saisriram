const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');
const lines = html.split('\n');
lines.forEach((line, i) => {
    if (line.toLowerCase().includes('don\'t just')) {
        console.log(`Line ${i + 1}: ${line.trim()}`);
    }
});
