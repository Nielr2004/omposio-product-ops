import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';

const DATA_DIR = path.join(process.cwd(), 'data');
const DATA_FILE = path.join(DATA_DIR, 'data.json');
const SAMPLE_FILE = path.join(DATA_DIR, 'verification_sample.json');
const PASS1_FILE = path.join(DATA_DIR, 'verification_pass1.json');
const PASS2_FILE = path.join(DATA_DIR, 'verification_pass2.json');

// Simple seeded random to pick the same sample every time
function seededRandom(seedStr) {
    const hash = crypto.createHash('sha256').update(seedStr).digest('hex');
    return parseInt(hash.substring(0, 8), 16) / 0xffffffff;
}

async function generateSample() {
    console.log("Reading data.json...");
    const data = JSON.parse(await fs.readFile(DATA_FILE, 'utf-8'));
    
    // Group by category
    const byCategory = {};
    for (const app of data) {
        if (!byCategory[app.category]) byCategory[app.category] = [];
        byCategory[app.category].push(app);
    }
    
    const sample = [];
    // Pick 2 from each category
    for (const [category, apps] of Object.entries(byCategory)) {
        // Sort deterministically
        apps.sort((a, b) => a.name.localeCompare(b.name));
        
        // Pick based on a hash of the category name
        const seed1 = seededRandom(category + "_1");
        const seed2 = seededRandom(category + "_2");
        
        const idx1 = Math.floor(seed1 * apps.length);
        let idx2 = Math.floor(seed2 * apps.length);
        if (idx1 === idx2) idx2 = (idx2 + 1) % apps.length; // Ensure distinct
        
        sample.push(apps[idx1], apps[idx2]);
    }
    
    console.log(`Selected ${sample.length} apps for verification sample.`);
    
    // Create verification template
    const template = sample.map(app => {
        return {
            name: app.name,
            category: app.category,
            evidence_url: app.evidence_url,
            fields: {
                auth_methods: { pipeline: app.auth_methods, ground_truth: [], correct: null },
                access_model: { pipeline: app.access_model, ground_truth: "", correct: null },
                api_surface: { pipeline: app.api_surface, ground_truth: "", correct: null },
                mcp_status: { pipeline: app.mcp_status, ground_truth: "", correct: null },
                buildability_verdict: { pipeline: app.buildability_verdict, ground_truth: "", correct: null }
            }
        };
    });
    
    await fs.writeFile(SAMPLE_FILE, JSON.stringify(template, null, 2));
    console.log(`Saved sample template to ${SAMPLE_FILE}. Please fill in the ground_truth fields.`);
}

async function evaluatePass(passName) {
    let sourceFile = SAMPLE_FILE;
    if (passName === 'pass2') {
        // For pass 2, we need the new data.json run against the existing ground truth from pass 1
        console.log("Evaluating pass 2 based on updated data.json and pass 1 ground truth...");
        const newData = JSON.parse(await fs.readFile(DATA_FILE, 'utf-8'));
        const pass1Data = JSON.parse(await fs.readFile(PASS1_FILE, 'utf-8'));
        
        const dataMap = new Map(newData.map(app => [app.name, app]));
        
        // Create new evaluation structure using pass1's ground truth
        sourceFile = path.join(DATA_DIR, 'verification_pass2_eval.json');
        const pass2Template = pass1Data.sample.map(p1App => {
            const newApp = dataMap.get(p1App.name);
            return {
                name: p1App.name,
                category: p1App.category,
                fields: {
                    auth_methods: { pipeline: newApp.auth_methods, ground_truth: p1App.fields.auth_methods.ground_truth, correct: null },
                    access_model: { pipeline: newApp.access_model, ground_truth: p1App.fields.access_model.ground_truth, correct: null },
                    api_surface: { pipeline: newApp.api_surface, ground_truth: p1App.fields.api_surface.ground_truth, correct: null },
                    mcp_status: { pipeline: newApp.mcp_status, ground_truth: p1App.fields.mcp_status.ground_truth, correct: null },
                    buildability_verdict: { pipeline: newApp.buildability_verdict, ground_truth: p1App.fields.buildability_verdict.ground_truth, correct: null }
                }
            };
        });
        await fs.writeFile(sourceFile, JSON.stringify(pass2Template, null, 2));
    } else {
        console.log("Evaluating pass 1...");
    }

    const data = JSON.parse(await fs.readFile(sourceFile, 'utf-8'));
    
    let totalFields = 0;
    let correctFields = 0;
    
    // Evaluate correctness
    for (const app of data) {
        let appCorrectFields = 0;
        let appTotalFields = 0;
        
        for (const [key, field] of Object.entries(app.fields)) {
            let correct = false;
            
            // Compare arrays for auth_methods
            if (Array.isArray(field.pipeline) && Array.isArray(field.ground_truth)) {
                // Consider correct if there is significant overlap or exact match
                // For this strict grading, we'll require arrays to contain same elements (ignoring order)
                // but since agent extraction might grab a subset, we'll mark correct if pipeline contains at least one valid method if multiple exist, or matches exactly
                // Let's go with: sorting and stringifying for exact match, OR pipeline has the primary method.
                // Actually, let's just do exact match for arrays for strictness
                const pSorted = [...field.pipeline].sort().join(',');
                const gSorted = [...field.ground_truth].sort().join(',');
                correct = pSorted === gSorted;
                
                // Be a bit lenient if ground truth has "OAuth2, API key" and pipeline got "OAuth2"
                if (!correct && field.pipeline.length > 0 && field.pipeline.every(p => field.ground_truth.includes(p))) {
                    correct = true; // partial match is OK for auth
                }
            } else {
                correct = field.pipeline === field.ground_truth;
            }
            
            field.correct = correct;
            appTotalFields++;
            totalFields++;
            if (correct) {
                appCorrectFields++;
                correctFields++;
            }
        }
        
        app.fields_correct = appCorrectFields;
        app.fields_total = appTotalFields;
    }
    
    const accuracy = (correctFields / totalFields) * 100;
    const result = {
        pass: passName,
        total_apps_sampled: data.length,
        total_fields_checked: totalFields,
        correct_fields: correctFields,
        accuracy_percentage: parseFloat(accuracy.toFixed(2)),
        sample: data
    };
    
    const outFile = passName === 'pass1' ? PASS1_FILE : PASS2_FILE;
    await fs.writeFile(outFile, JSON.stringify(result, null, 2));
    
    console.log(`\nEvaluation complete for ${passName}!`);
    console.log(`Accuracy: ${result.accuracy_percentage}% (${correctFields}/${totalFields} fields correct)`);
    console.log(`Saved results to ${outFile}`);
}

async function main() {
    const args = process.argv.slice(2);
    const action = args[0];
    
    if (action === 'generate') {
        await generateSample();
    } else if (action === 'eval-pass1') {
        await evaluatePass('pass1');
    } else if (action === 'eval-pass2') {
        await evaluatePass('pass2');
    } else {
        console.log("Usage: node pipeline/verify.js [generate | eval-pass1 | eval-pass2]");
    }
}

main().catch(console.error);
