// pipeline/mcp-checker.js
// Dedicated module to check MCP server existence from the awesome-mcp-servers repo and official registry.


const AWESOME_MCP_URL = "https://raw.githubusercontent.com/punkpeye/awesome-mcp-servers/main/README.md";
const OFFICIAL_MCP_URL = "https://raw.githubusercontent.com/modelcontextprotocol/servers/main/README.md";

let cachedAwesomeMcpText = null;
let cachedOfficialMcpText = null;

async function fetchRepoReadme(url) {
  try {
    const res = await fetch(url);
    if (!res.ok) return "";
    return await res.text();
  } catch (err) {
    console.error(`Failed to fetch ${url}:`, err.message);
    return "";
  }
}

export async function initMcpChecker() {
  if (!cachedAwesomeMcpText) {
    console.log("Fetching awesome-mcp-servers list...");
    cachedAwesomeMcpText = await fetchRepoReadme(AWESOME_MCP_URL);
  }
  if (!cachedOfficialMcpText) {
    console.log("Fetching official MCP servers list...");
    cachedOfficialMcpText = await fetchRepoReadme(OFFICIAL_MCP_URL);
  }
}

/**
 * Check MCP status for a given app name.
 * @param {string} appName - The name of the app to check.
 * @returns {string} - 'official_mcp_exists', 'community_mcp_exists', or 'none_found'
 */
export function checkMcpStatus(appName) {
  if (!cachedAwesomeMcpText || !cachedOfficialMcpText) {
    console.warn("MCP checker not initialized. Returning none_found.");
    return "none_found";
  }

  // Normalize app name for searching
  const searchName = appName.toLowerCase().replace(/[^a-z0-9]/g, '');
  
  // Create a regex to find the app name near the word "mcp" or as part of a repo URL/name
  // We want to avoid false positives for very short names.
  if (searchName.length < 3) return "none_found";

  const regexStr = `\\b${searchName}\\b|${searchName}[\\-_]?mcp|mcp[\\-_]?${searchName}`;
  const regex = new RegExp(regexStr, 'i');

  if (regex.test(cachedOfficialMcpText)) {
    return "official_mcp_exists";
  }

  if (regex.test(cachedAwesomeMcpText)) {
    return "community_mcp_exists";
  }

  return "none_found";
}
