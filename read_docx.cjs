const fs = require('fs');
const path = require('path');
const mammoth = require('mammoth');

async function extractText() {
    const parentDir = path.join(__dirname, '..');
    const files = fs.readdirSync(parentDir).filter(f => f.endsWith('.docx') && !f.startsWith('~$'));
    
    for (const file of files) {
        console.log(`\n\n--- START OF ${file} ---\n\n`);
        const filePath = path.join(parentDir, file);
        try {
            const result = await mammoth.extractRawText({path: filePath});
            console.log(result.value);
        } catch (e) {
            console.error(`Error reading ${file}:`, e);
        }
        console.log(`\n\n--- END OF ${file} ---\n\n`);
    }
}

extractText().catch(console.error);
