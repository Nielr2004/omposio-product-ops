# Composio Product Ops Research Pipeline

This repo contains the data pipeline and frontend dashboard for Composio's AI Product Ops research tool. It evaluates 100 top SaaS applications for API surface, authentication methods, access models, and MCP server availability to determine their "buildability" for Composio toolsets.

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the research pipeline (fetches real docs for all 100 apps):
   ```bash
   npm run research
   ```
   *Note: This takes about 1-2 minutes. Results are saved to `data/data.json`.*

3. Start the dashboard:
   ```bash
   npm start
   ```
   *Open the provided localhost link in your browser to view the interactive case study.*

## Scripts

- `npm run research` — Runs the full pipeline on all 100 apps.
- `npm run research:test` — Runs a quick test on the first 5 apps.
- `npm run verify:generate` — Generates a 20-app stratified sample for manual verification.
- `npm run verify:pass1` — Computes accuracy using the Pass 1 baseline logic.
- `npm run verify:pass2` — Computes accuracy using the refined Pass 2 logic.

## Architecture

- `pipeline/research-pipeline.js` — The core engine. Uses `fetch` and `cheerio` to scrape and parse developer docs, extracting semantic intent based on regex keyword heuristics.
- `pipeline/mcp-checker.js` — Fetches the canonical `awesome-mcp-servers` and official registry lists from GitHub, scanning for community and official MCP packages.
- `pipeline/knowledge-base.js` — A fallback dataset. When docs are SPA-rendered (preventing static `fetch`) or return 403s/404s, the pipeline honestly marks confidence as "inferred" and falls back to this hardcoded truth.
- `pipeline/verify.js` — Used for computing pipeline accuracy.

## Design

The frontend (`index.html`, `index.css`) uses a custom "dark terminal" developer-ops aesthetic. No bloated frameworks; just vanilla JS rendering a functional, interactive data table.
