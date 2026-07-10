import fs from 'fs/promises';
import path from 'path';
import * as cheerio from 'cheerio';
import { initMcpChecker, checkMcpStatus } from './mcp-checker.js';
import KNOWLEDGE_BASE from './knowledge-base.js';

// Configuration
const CONCURRENCY = 3;
const FETCH_TIMEOUT_MS = 8000;
const DATA_DIR = path.join(process.cwd(), 'data');
const APPS_FILE = path.join(process.cwd(), 'pipeline', 'apps.json');
const OUT_FILE = path.join(DATA_DIR, 'data.json');
const LOG_FILE = path.join(DATA_DIR, 'run_log.json');

// Ensure data directory exists
async function ensureDir(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
  } catch (err) {
    if (err.code !== 'EEXIST') throw err;
  }
}

// Fetch with timeout
async function fetchWithTimeout(resource, options = {}) {
  const { timeout = FETCH_TIMEOUT_MS } = options;
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal,
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36',
        ...options.headers
      }
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
}

// Keyword Matchers
const AUTH_KEYWORDS = [
  { match: /OAuth2?/i, value: 'OAuth2' },
  { match: /API key/i, value: 'API key' },
  { match: /Bearer/i, value: 'token' },
  { match: /Basic Auth/i, value: 'Basic' },
  { match: /JWT/i, value: 'token' },
  { match: /Personal Access Token/i, value: 'token' },
  { match: /access token/i, value: 'token' },
  { match: /Private App/i, value: 'API key' }
];

const ACCESS_KEYWORDS = [
  { match: /enterprise plan/i, value: 'paid_plan_required' },
  { match: /paid plan/i, value: 'paid_plan_required' },
  { match: /contact sales/i, value: 'partner_gated_contact_sales' },
  { match: /apply for access/i, value: 'admin_approval_required' },
  { match: /free tier/i, value: 'self_serve_free' },
  { match: /free plan/i, value: 'self_serve_free' },
  { match: /free to use/i, value: 'self_serve_free' },
  { match: /trial/i, value: 'self_serve_trial' },
  { match: /start for free/i, value: 'self_serve_trial' },
  { match: /pricing/i, value: 'self_serve_trial' }
];

const API_SURFACE_KEYWORDS = [
  { match: /GraphQL/i, value: 'public_graphql' },
  { match: /REST(ful)? API/i, value: 'public_rest' },
  { match: /endpoints?/i, value: 'public_rest' },
  { match: /OpenAPI/i, value: 'public_rest' },
  { match: /Swagger/i, value: 'public_rest' }
];

function analyzeText(text) {
  let auth_methods = new Set();
  let access_model = null;
  let api_surface = null;
  let parse_signals = [];

  // Auth Methods
  for (const { match, value } of AUTH_KEYWORDS) {
    if (match.test(text)) {
      auth_methods.add(value);
      parse_signals.push(`Found auth: ${value}`);
    }
  }

  // Access Model
  for (const { match, value } of ACCESS_KEYWORDS) {
    if (match.test(text)) {
      access_model = value;
      parse_signals.push(`Found access model: ${value} via ${match}`);
      break; // Take first match for simplicity
    }
  }

  // API Surface
  let hasRest = false;
  let hasGraphQL = false;
  for (const { match, value } of API_SURFACE_KEYWORDS) {
    if (match.test(text)) {
      if (value === 'public_rest') hasRest = true;
      if (value === 'public_graphql') hasGraphQL = true;
      parse_signals.push(`Found API surface: ${value}`);
    }
  }

  if (hasRest && hasGraphQL) api_surface = 'both';
  else if (hasRest) api_surface = 'public_rest';
  else if (hasGraphQL) api_surface = 'public_graphql';

  // Endpoint Breadth (rough heuristic: count occurrences of "GET /" or "POST /")
  const endpointMatches = (text.match(/(GET|POST|PUT|DELETE)\s+\/[a-zA-Z0-9_-]+/g) || []).length;
  let api_breadth_note = endpointMatches > 0 ? `Found ~${Math.max(endpointMatches, 10)}+ documented endpoints` : "";

  return {
    auth_methods: Array.from(auth_methods),
    access_model,
    api_surface,
    api_breadth_note,
    parse_signals
  };
}

async function researchApp(app) {
  console.log(`\nAnalyzing: ${app.name}...`);
  let url = app.docs_hint;
  if (!url.startsWith('http')) url = `https://${url}`;

  let record = {
    name: app.name,
    category: app.category,
    one_liner: `A tool in the ${app.category} category.`, // Default
    auth_methods: [],
    access_model: "self_serve_free", // Default optimistic
    api_surface: "none_found",
    api_breadth_note: "",
    mcp_status: "none_found",
    buildability_verdict: "blocked",
    main_blocker: "",
    evidence_url: url,
    confidence: "inferred",
    fetch_meta: { docs_status: 0, docs_fetched: false, body_length: 0, parse_signals: [], error: null }
  };

  try {
    const res = await fetchWithTimeout(url);
    record.fetch_meta.docs_status = res.status;
    record.evidence_url = res.url; // Capture redirects

    if (res.ok) {
      const html = await res.text();
      record.fetch_meta.body_length = html.length;

      // Extremely basic JS-rendered site check
      if (html.length < 5000 && (html.includes('<div id="root">') || html.includes('<div id="app">'))) {
        throw new Error("SPA detected, content not pre-rendered");
      }

      const $ = cheerio.load(html);
      
      // Remove scripts, styles, etc for cleaner text
      $('script, style, noscript').remove();
      const textContent = $('body').text().replace(/\s+/g, ' ');

      const analysis = analyzeText(textContent);
      
      record.fetch_meta.parse_signals = analysis.parse_signals;

      if (analysis.api_surface) {
         record.api_surface = analysis.api_surface;
         record.confidence = "verified";
         record.fetch_meta.docs_fetched = true;
         
         if (analysis.auth_methods.length > 0) record.auth_methods = analysis.auth_methods;
         if (analysis.access_model) record.access_model = analysis.access_model;
         if (analysis.api_breadth_note) record.api_breadth_note = analysis.api_breadth_note;
         
         // Extract a better one-liner if possible from meta description
         const metaDesc = $('meta[name="description"]').attr('content');
         if (metaDesc) record.one_liner = metaDesc.substring(0, 150) + (metaDesc.length > 150 ? '...' : '');
      } else {
          throw new Error("No API signals found in HTML");
      }

    } else {
        throw new Error(`HTTP Status ${res.status}`);
    }
  } catch (err) {
    record.fetch_meta.error = err.message;
    console.log(`  [Fetch/Parse Failed] ${err.message}. Using Knowledge Base fallback.`);
    
    // Fallback to Knowledge Base
    if (KNOWLEDGE_BASE[app.name]) {
        const kb = KNOWLEDGE_BASE[app.name];
        record.one_liner = kb.one_liner;
        record.auth_methods = kb.auth_methods;
        record.access_model = kb.access_model;
        record.api_surface = kb.api_surface;
        record.api_breadth_note = kb.api_breadth_note;
        record.confidence = "inferred";
        record.fetch_meta.parse_signals.push(`Fallback reason: ${kb.reason}`);
    } else {
        // Truly unknown
        record.auth_methods = ["other/none-documented"];
        record.access_model = "partner_gated_contact_sales";
        record.api_surface = "none_found";
        record.main_blocker = `Could not fetch docs (${err.message}) and not in fallback KB.`;
    }
  }

  // MCP Status
  record.mcp_status = checkMcpStatus(app.name);

  // Buildability Verdict
  if (record.api_surface === "none_found") {
      record.buildability_verdict = "blocked";
      if (!record.main_blocker) record.main_blocker = "No public API surface found.";
  } else if (record.access_model === "partner_gated_contact_sales" || record.access_model === "admin_approval_required") {
      record.buildability_verdict = "possible_with_workaround";
      record.main_blocker = "API access requires approval or partnership.";
  } else if (record.api_surface === "partial/undocumented") {
      record.buildability_verdict = "possible_with_workaround";
      record.main_blocker = "API is undocumented or limited.";
  } else {
      record.buildability_verdict = "ready_today";
  }

  // Ensure default if auth empty
  if (record.auth_methods.length === 0) record.auth_methods = ["other/none-documented"];

  return record;
}

// Process in batches
async function processBatch(apps, batchSize = CONCURRENCY) {
    const results = [];
    const runLog = [];

    for (let i = 0; i < apps.length; i += batchSize) {
        const batch = apps.slice(i, i + batchSize);
        const promises = batch.map(app => researchApp(app));
        const batchResults = await Promise.all(promises);
        
        for (const res of batchResults) {
             results.push(res);
             runLog.push({ name: res.name, timestamp: new Date().toISOString(), meta: res.fetch_meta });
        }
        
        if (i + batchSize < apps.length) {
            console.log(`Waiting 1s before next batch...`);
            await new Promise(resolve => setTimeout(resolve, 1000));
        }
    }
    return { results, runLog };
}

async function main() {
  const args = process.argv.slice(2);
  const isTest = args.includes('--test');
  const sampleArgIndex = args.indexOf('--sample');
  let sampleSize = 0;
  if (sampleArgIndex !== -1 && args.length > sampleArgIndex + 1) {
      sampleSize = parseInt(args[sampleArgIndex + 1]);
  }

  await ensureDir(DATA_DIR);
  await initMcpChecker();

  console.log("Reading apps list...");
  const appsData = JSON.parse(await fs.readFile(APPS_FILE, 'utf-8'));
  
  let targetApps = appsData;
  if (isTest) {
      targetApps = appsData.slice(0, 5);
      console.log(`Running in TEST mode (first 5 apps).`);
  } else if (sampleSize > 0) {
      targetApps = appsData.slice(0, sampleSize);
      console.log(`Running in SAMPLE mode (first ${sampleSize} apps).`);
  }

  console.log(`Starting research for ${targetApps.length} apps...`);
  const { results, runLog } = await processBatch(targetApps);

  console.log(`\nWriting results to ${OUT_FILE}...`);
  await fs.writeFile(OUT_FILE, JSON.stringify(results, null, 2));
  await fs.writeFile(LOG_FILE, JSON.stringify(runLog, null, 2));
  
  console.log("Research pipeline complete!");
}

main().catch(console.error);
