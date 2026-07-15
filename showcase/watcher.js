import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import PDFDocument from 'pdfkit';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const sourceJsonPath = path.join(__dirname, 'source.json');
const finalJsonPath = path.join(__dirname, 'final.json');
const finalPdfsDir = path.join(__dirname, '../public/pdfs');

if (!fs.existsSync(finalPdfsDir)) {
    fs.mkdirSync(finalPdfsDir, { recursive: true });
}

// Function to generate PDFs for missing final objects
function processJSON() {
    console.log('Checking source.json for new objects...');
    
    let sourceData = [];
    try {
        if (fs.existsSync(sourceJsonPath)) {
            sourceData = JSON.parse(fs.readFileSync(sourceJsonPath, 'utf8'));
        }
    } catch(e) { return; }

    let finalData = [];
    try {
        if (fs.existsSync(finalJsonPath)) {
            finalData = JSON.parse(fs.readFileSync(finalJsonPath, 'utf8'));
        }
    } catch(e) { }

    // Group source data by ref_no
    const groups = {};
    for (const item of sourceData) {
        if (!groups[item.ref_no]) groups[item.ref_no] = [];
        groups[item.ref_no].push(item);
    }

    let isUpdated = false;

    for (const ref_no in groups) {
        // Check if PDF already generated in finalData
        const exists = finalData.find(item => item.ref_no === ref_no);
        if (exists) continue; // skip, already created

        console.log(`Found new object [${ref_no}]. Generating PDF in background...`);
        const items = groups[ref_no].sort((a, b) => a.index - b.index);
        
        const pdfPathRel = `/pdfs/${ref_no}.pdf`;
        const pdfPathAbs = path.join(finalPdfsDir, `${ref_no}.pdf`);
        
        try {
            const doc = new PDFDocument({ autoFirstPage: false });
            doc.pipe(fs.createWriteStream(pdfPathAbs));
            
            for (const item of items) {
                // Remove leading ./ if any
                const imagePathRel = item.path.startsWith('./') ? item.path.slice(2) : item.path;
                const imagePathAbs = path.join(__dirname, imagePathRel);
                
                if (fs.existsSync(imagePathAbs)) {
                    doc.addPage();
                    doc.image(imagePathAbs, 0, 0, { width: 600 });
                } else {
                    console.warn(`Image missing: ${imagePathAbs}`);
                }
            }
            
            doc.end();
            
            const metaDetails = items
                .map(item => item.meta_info)
                .filter(info => info && info.trim() !== '')
                .join(' | ');

            finalData.push({
                id: `id_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
                ref_no: ref_no,
                total_pages: items.length,
                meta_detail: metaDetails,
                path: pdfPathRel,
                created_at: new Date().toISOString()
            });
            isUpdated = true;
            console.log(`Successfully generated ${ref_no}.pdf`);
        } catch (error) {
            console.error(`Error generating PDF for ${ref_no}:`, error);
        }
    }

    if (isUpdated) {
        fs.writeFileSync(finalJsonPath, JSON.stringify(finalData, null, 4));
        console.log('final.json updated with new PDFs.');
    }
}

console.log("Background PDF Watcher Started! (Press Ctrl+C to stop)");
console.log("Watching source.json for new additions...");

// Run once on startup
processJSON();

// Watch for changes on source.json
fs.watch(sourceJsonPath, (eventType) => {
    if (eventType === 'change') {
        setTimeout(processJSON, 500); // small delay to let file write complete
    }
});
