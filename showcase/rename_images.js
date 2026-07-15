import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceDir = path.join(__dirname, 'source_images');
const sourceJsonPath = path.join(__dirname, 'source.json');

// Read files
const files = fs.readdirSync(sourceDir).filter(f => !f.startsWith('DEF012') && (f.endsWith('.png') || f.endsWith('.jpg') || f.endsWith('.jpeg')));

let sourceData = [];
if (fs.existsSync(sourceJsonPath)) {
    sourceData = JSON.parse(fs.readFileSync(sourceJsonPath, 'utf8'));
}

const refNo = 'DEF012';
let index = 1;

files.forEach(file => {
    const ext = path.extname(file);
    const newName = `${refNo}-0${index}${ext}`;
    const oldPath = path.join(sourceDir, file);
    const newPath = path.join(sourceDir, newName);
    
    fs.renameSync(oldPath, newPath);
    console.log(`Renamed: ${file} -> ${newName}`);
    
    // Check if already in json
    const existing = sourceData.find(item => item.path === `./source_images/${newName}`);
    if (!existing) {
        sourceData.push({
            ref_no: refNo,
            path: `./source_images/${newName}`,
            index: index
        });
    }
    
    index++;
});

fs.writeFileSync(sourceJsonPath, JSON.stringify(sourceData, null, 4));
console.log('source.json has been updated successfully!');
