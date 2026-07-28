const fs = require('fs');
let html = fs.readFileSync('origin.html', 'utf8');

// Search for where counter targets are defined in original
const scripts = [...html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/gi)];
scripts.forEach((s, i) => {
    const content = s[1];
    // Look for lines with big negative yPercent (digit targeting)
    const lines = content.split('\n');
    lines.forEach((line, li) => {
        const match = line.match(/yPercent[:\s]+(-[3-9]\d\d|-\d{4})/);
        if (match) {
            console.log(`Script ${i}, Line ${li}: ${line.trim()}`);
        }
    });
    // Also look for explicit digit count references
    if (content.includes('.numbers') || content.includes('numbers-wrapper')) {
        console.log(`Script ${i} references .numbers`);
        const lines2 = content.split('\n');
        lines2.forEach((line, li) => {
            if (line.includes('number') || line.includes('digit')) {
                console.log(`  L${li}: ${line.trim()}`);
            }
        });
    }
});
