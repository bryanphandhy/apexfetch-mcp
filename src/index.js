// ApexFetch Remote MCP Server v2.0.0 (Streamable HTTP JSON-RPC 2.0, MCP 2025-03-26)
// Endpoint: https://mcp.apexfetch.cv/mcp
// 17 Live Edge & Ad Intelligence Tools (Zero Install, Zero Auth Required for Free Edge Tier)

const PROTOCOL_VERSION = "2025-03-26";
const SERVER_INFO = {
  name: "apexfetch-mcp",
  version: "2.0.0",
  title: "ApexFetch Studio | 17-in-1 Ad Spy, AEO, Shopify, Polymarket/Kalshi, RDAP & AI Research MCP",
};

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id, Mcp-Protocol-Version, Authorization",
  "Access-Control-Expose-Headers": "Mcp-Session-Id, Mcp-Protocol-Version",
};

const SCALE_UP = {
  web_sandbox: "https://apexfetch.cv",
  pilot_30_brands_29_onetime: "https://buy.polar.sh/polar_cl_qsgToMi3ADSdGLGRJtDbYXZ6ODGa0JqIR8bYQ3gEVDN",
  custom_100_brands_79_onetime: "https://buy.polar.sh/polar_cl_beCQwI9SHHAInTVW33obqRumObl9MVVBnATm82tnncq",
  weekly_feed_7d_free_trial: "https://buy.polar.sh/polar_cl_9L1hVL7EBjJ1zKdPwj3bLDvHEtdQWYZ4lSIMH4SLZgu",
  apimarket_20_apis: "https://api.market/store/apexfetch",
  rapidapi_20_apis: "https://rapidapi.com/search?term=ApexFetch&sortBy=ByRelevance",
  zylalabs_apis: "https://zylalabs.com/api-marketplace/search?q=ApexFetch",
  apify_store: "https://apify.com/apexfetch",
  email: "bryan@apexfetch.cv",
};

const TOOLS = [
  {
    name: "meta_ad_library_search",
    description:
      "Search active Meta (Facebook and Instagram) Ad Library ads by brand or keyword with EU DSA reach, days running longevity, landing domain, and ad copy.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Brand name or keyword (e.g., Nike, Shopify, skincare)" },
        country: { type: "string", description: "2-letter ISO country code (e.g., US, DE, GB, FR)", default: "DE" },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "google_ads_transparency_search",
    description:
      "Query Google Ads Transparency Center creatives (Search, YouTube, Display) by advertiser domain and region, returning active ad counts, days running, and creative metadata.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Advertiser domain or brand (e.g., nike.com, hubspot.com)" },
        region: { type: "string", description: "2-letter region code (e.g., US, DE, GB)", default: "US" },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "youtube_transcript_extract",
    description:
      "Extract clean timestamped transcripts, available caption tracks (manual vs auto-generated), and video metadata from any public YouTube video or Shorts URL.",
    inputSchema: {
      type: "object",
      properties: {
        video: { type: "string", description: "Full YouTube URL or 11-character video ID (e.g., e6My6S_QFJk)" },
      },
      required: ["video"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "b2b_domain_mx_enrich",
    description:
      "Crawl public company website pages to extract business contact emails, phone numbers, social links, and basic DNS MX verification. Use this specifically for finding website contact emails (NOT for WHOIS/RDAP domain age or /llms.txt audits).",
    inputSchema: {
      type: "object",
      properties: {
        domain: { type: "string", description: "Company website domain (e.g., apify.com, stripe.com)" },
      },
      required: ["domain"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "aeo_llms_klaviyo_audit",
    description:
      "Audit a storefront domain strictly for AI Search (AEO) readiness (/llms.txt, /llms-full.txt, robots.txt GPTBot/ClaudeBot/PerplexityBot rules, JSON-LD) and ecommerce stack gaps (Shopify without Klaviyo, missing ad pixels). Use this for AEO/storefront stack audits (NOT for extracting emails or RDAP WHOIS).",
    inputSchema: {
      type: "object",
      properties: {
        domain: { type: "string", description: "Website domain to audit (e.g., allbirds.com, stripe.com)" },
      },
      required: ["domain"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "shopify_store_products",
    description:
      "Extract live product catalogs, variant prices, compare-at discount percentages, stock availability, SKUs, and collections from any public Shopify storefront.",
    inputSchema: {
      type: "object",
      properties: {
        domain: { type: "string", description: "Public Shopify store domain (e.g., allbirds.com, gymshark.com)" },
        limit: { type: "integer", description: "Maximum products returned (1-50)", default: 10 },
        page: { type: "integer", description: "Pagination page number (1-20)", default: 1 },
        collection: { type: "string", description: "Optional Shopify collection handle filter" },
      },
      required: ["domain"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "prediction_markets_odds",
    description:
      "Query live open prediction markets across both Polymarket and Kalshi in one unified schema, returning implied Yes/No probabilities, 24h USD volume, and liquidity.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Event, crypto asset, macro, or election keyword (e.g., bitcoin, fed, trump)" },
        venue: { type: "string", enum: ["all", "polymarket", "kalshi"], description: "Venue filter", default: "all" },
        limit: { type: "integer", description: "Maximum open markets returned (1-30)", default: 10 },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "domain_whois_rdap_dns",
    description:
      "Inspect any public domain via authoritative IANA RDAP and DNS-over-HTTPS for registration status, registrar, registration and expiry dates, domain age in days, MX email provider (Google Workspace/M365), SPF, and DMARC. Use this for WHOIS/RDAP and DNS security inspection (NOT for crawling website emails).",
    inputSchema: {
      type: "object",
      properties: {
        domain: { type: "string", description: "Public domain to inspect (e.g., stripe.com, github.com)" },
      },
      required: ["domain"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "url_to_llm_markdown",
    description:
      "Convert any public webpage URL into clean, token-efficient Markdown for LLMs and RAG pipelines, stripping navigation/scripts/footers and returning metadata, word count, and outbound links.",
    inputSchema: {
      type: "object",
      properties: {
        url: { type: "string", description: "Public http(s) URL to extract as Markdown" },
        maxChars: { type: "integer", description: "Maximum Markdown characters returned (500-40000)", default: 12000 },
      },
      required: ["url"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "substack_publication_posts",
    description:
      "Fetch Substack newsletter archive posts sorted by newest or top from any Substack handle or custom domain, including authors, exact word counts, paywall flags, and reaction metrics.",
    inputSchema: {
      type: "object",
      properties: {
        handle: { type: "string", description: "Substack handle (e.g., lenny) or custom domain (e.g., newsletter.pragmaticengineer.com)" },
        sort: { type: "string", enum: ["new", "top"], description: "Archive sort order", default: "new" },
        limit: { type: "integer", description: "Maximum posts returned (1-30)", default: 10 },
        offset: { type: "integer", description: "Pagination offset (0-500)", default: 0 },
      },
      required: ["handle"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "sec_edgar_filings",
    description:
      "Resolve any US stock ticker or 10-digit CIK to live SEC EDGAR filings (10-K, 10-Q, 8-K, Form 4) with filing dates and direct SEC document URLs.",
    inputSchema: {
      type: "object",
      properties: {
        ticker: { type: "string", description: "US stock ticker (e.g., NVDA, AAPL, MSFT) or 10-digit CIK" },
        forms: { type: "string", description: "Optional comma-separated SEC form types (e.g., 10-K,10-Q,8-K)" },
        limit: { type: "integer", description: "Maximum filings returned (1-30)", default: 10 },
      },
      required: ["ticker"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "huggingface_hub_trends",
    description:
      "Search trending Hugging Face models, datasets, and Spaces via trendingScore, downloads, likes, or lastModified, returning real gated status, licenses, and pipeline tags.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Search keyword (e.g., llama, deepseek, flux)" },
        type: { type: "string", enum: ["models", "datasets", "spaces"], description: "Hub entity type", default: "models" },
        sort: { type: "string", enum: ["downloads", "likes", "lastModified", "trendingScore"], description: "Sort metric", default: "trendingScore" },
        limit: { type: "integer", description: "Maximum items returned (1-30)", default: 10 },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "clinical_trials_search",
    description:
      "Search ClinicalTrials.gov v2 clinical studies by medical condition, drug intervention, sponsor, and official recruiting status in clean flattened JSON.",
    inputSchema: {
      type: "object",
      properties: {
        condition: { type: "string", description: "Medical condition or disease (e.g., lung cancer)" },
        intervention: { type: "string", description: "Drug, biologic, or therapy name (e.g., pembrolizumab)" },
        sponsor: { type: "string", description: "Lead sponsor organization (e.g., Pfizer)" },
        status: { type: "string", description: "Overall status filter (e.g., RECRUITING, COMPLETED)" },
        limit: { type: "integer", description: "Maximum studies returned (1-30)", default: 10 },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "github_repo_intel",
    description:
      "Inspect a GitHub open-source repository (owner/name) for stars, forks, computed starsPerDay velocity, and latest release notes, or search top repositories by keyword.",
    inputSchema: {
      type: "object",
      properties: {
        repo: { type: "string", description: "Repository in owner/name format (e.g., anthropics/anthropic-sdk-python)" },
        query: { type: "string", description: "Optional search keyword if repo is not specified" },
        limit: { type: "integer", description: "Maximum search results (1-20)", default: 10 },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "arxiv_papers_search",
    description:
      "Search arXiv scientific and AI/ML research papers with strict multi-word AND matching and category filtering (e.g., cs.AI, cs.CL, q-fin.TR), returning clean JSON abstracts, authors, and PDF URLs.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Multi-word search query (each word AND-matched)" },
        category: { type: "string", description: "Optional arXiv category filter (e.g., cs.AI, cs.LG)" },
        sortBy: { type: "string", enum: ["submittedDate", "lastUpdatedDate", "relevance"], default: "submittedDate" },
        limit: { type: "integer", description: "Maximum papers returned (1-30)", default: 10 },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "hacker_news_trends",
    description:
      "Search Hacker News stories, Show HN, Ask HN, and comments with computed pointsPerHour velocity, discussionHeat ratio, and extracted target domains.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keyword or topic to search on Hacker News" },
        tags: { type: "string", description: "HN tag filter (story, comment, show_hn, ask_hn)", default: "story" },
        sort: { type: "string", enum: ["relevance", "date"], default: "relevance" },
        limit: { type: "integer", description: "Maximum hits returned (1-30)", default: 10 },
      },
      required: ["query"],
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
  {
    name: "bluesky_feeds_search",
    description:
      "Fetch public Bluesky ATProto author feeds with profile metrics and weighted engagement scores, or discover Bluesky accounts by keyword without login.",
    inputSchema: {
      type: "object",
      properties: {
        actor: { type: "string", description: "Bluesky handle (e.g., bsky.app) to fetch profile and recent posts" },
        query: { type: "string", description: "Optional keyword to search matching Bluesky accounts" },
        limit: { type: "integer", description: "Maximum posts or accounts returned (1-30)", default: 10 },
      },
    },
    annotations: { readOnlyHint: true, openWorldHint: true },
  },
];

const SERVER_CARD = {
  $schema: "https://static.modelcontextprotocol.io/schemas/2025-12-11/server.schema.json",
  name: "cv.apexfetch/mcp",
  title: SERVER_INFO.title,
  description:
    "Zero-install Remote MCP Server with 17 live tools: Meta & Google Ad Libraries, YouTube transcripts, AEO /llms.txt + Shopify/Klaviyo auditing, Shopify store pricing, Polymarket + Kalshi live odds, authoritative IANA RDAP/DNS, URL-to-LLM Markdown, Substack, SEC EDGAR, Hugging Face, ClinicalTrials, GitHub, arXiv, Hacker News, and Bluesky.",
  version: SERVER_INFO.version,
  websiteUrl: "https://apexfetch.cv",
  repository: { url: "https://github.com/bryanphandhy/apexfetch-mcp", source: "github" },
  remotes: [{ type: "streamable-http", url: "https://mcp.apexfetch.cv/mcp" }],
  tools: TOOLS.map((t) => ({ name: t.name, description: t.description })),
};

const GLAMA_MANIFEST = {
  $schema: "https://glama.ai/mcp/schemas/connector.json",
  claim: "glama_claim_u1Fhs9oGmmlknpqR8PFmC2tLZDTkMsvb",
};

const TOOL_LIST_HTML = TOOLS.map(
  (t) => `<li><code>${t.name}</code>: ${t.description.replace(/</g, "&lt;")}</li>`
).join("\n        ");

const DOCS_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>ApexFetch Remote MCP Server (17 Live Tools) | mcp.apexfetch.cv</title>
  <meta name="description" content="Zero-install Remote MCP Server with 17 live Edge intelligence tools for Claude, Cursor, Windsurf, and n8n.">
  <style>
    body{margin:0;background:#060913;color:#f1f5f9;font-family:Inter,system-ui,sans-serif;line-height:1.6}
    .wrap{max-width:880px;margin:48px auto;padding:0 20px}
    .card{background:rgba(15,23,42,0.8);border:1px solid rgba(56,189,248,0.22);border-radius:14px;padding:22px;margin-top:18px}
    h1{margin:0 0 8px;font-size:28px;color:#22d3ee}
    h2{margin:0 0 10px;font-size:18px}
    pre{background:#020617;padding:14px;border-radius:10px;overflow-x:auto;border:1px solid rgba(148,163,184,0.2);font-size:13px;color:#e2e8f0}
    a{color:#38bdf8}
    li{margin-bottom:6px;font-size:14px;color:#cbd5e1}
    code{color:#38bdf8}
    .pill{display:inline-block;padding:4px 10px;border-radius:999px;background:rgba(34,211,238,0.12);border:1px solid rgba(34,211,238,0.35);color:#22d3ee;font-size:12px;font-weight:600}
  </style>
</head>
<body>
  <div class="wrap">
    <span class="pill">Streamable HTTP MCP 2025-03-26 · 17 Live Edge Tools · Zero Install</span>
    <h1>ApexFetch Remote MCP Server v2.0</h1>
    <p style="color:#94a3b8">Give Claude Desktop, Claude Code, Cursor, Windsurf, VS Code, or n8n AI Agents instant live access to 17 ad intelligence, ecommerce, prediction markets, RDAP/DNS, finance, and AI research tools in one config line.</p>
    <div class="card">
      <h2>Connect in Cursor / Claude / Windsurf / Antigravity</h2>
      <pre><code>{
  "mcpServers": {
    "apexfetch": {
      "url": "https://mcp.apexfetch.cv/mcp"
    }
  }
}</code></pre>
      <p style="margin:10px 0 0;font-size:13px;color:#94a3b8">Claude Code CLI: <code>claude mcp add --transport http apexfetch https://mcp.apexfetch.cv/mcp</code></p>
    </div>
    <div class="card">
      <h2>17 Live MCP Tools</h2>
      <ul>
        ${TOOL_LIST_HTML}
      </ul>
      <p style="color:#94a3b8;margin-bottom:0">Scale up with unlimited PAYG REST APIs on <a href="https://api.market/store/apexfetch">API.market</a>, <a href="https://rapidapi.com/search?term=ApexFetch&sortBy=ByRelevance">RapidAPI</a>, <a href="https://apify.com/apexfetch">Apify Store</a>, or order custom verified brand lists on <a href="https://apexfetch.cv">apexfetch.cv</a> ($29 pilot / $79 100-brand list).</p>
    </div>
  </div>
</body>
</html>`;

function buildQs(obj) {
  const qs = new URLSearchParams();
  for (const [k, v] of Object.entries(obj || {})) {
    if (v !== undefined && v !== null && String(v).trim() !== "") {
      qs.set(k, String(v).trim().slice(0, 300));
    }
  }
  return qs.toString();
}

const EDGE_TOOL_ROUTES = {
  aeo_llms_klaviyo_audit: "/public-demo/aeo-audit",
  shopify_store_products: "/public-demo/shopify-products",
  prediction_markets_odds: "/public-demo/prediction-markets",
  domain_whois_rdap_dns: "/public-demo/domain-intel",
  url_to_llm_markdown: "/public-demo/web-markdown",
  substack_publication_posts: "/public-demo/substack",
  sec_edgar_filings: "/public-demo/sec-edgar",
  huggingface_hub_trends: "/public-demo/huggingface",
  clinical_trials_search: "/public-demo/clinical-trials",
  github_repo_intel: "/public-demo/github-intel",
  arxiv_papers_search: "/public-demo/arxiv",
  hacker_news_trends: "/public-demo/hacker-news",
  bluesky_feeds_search: "/public-demo/bluesky",
};

async function callUpstreamTool(name, args, env) {
  const base = "https://api.apexfetch.cv";
  let url = "";

  if (EDGE_TOOL_ROUTES[name]) {
    const qs = buildQs(args);
    url = `${base}${EDGE_TOOL_ROUTES[name]}${qs ? "?" + qs : ""}`;
  } else if (name === "meta_ad_library_search") {
    const q = String(args?.query || "").trim().slice(0, 80);
    const c = String(args?.country || "DE").trim().toUpperCase().slice(0, 2);
    if (!q) return { error: "Parameter 'query' is required" };
    url = `${base}/public-demo/meta-ads?query=${encodeURIComponent(q)}&country=${encodeURIComponent(c)}`;
  } else if (name === "google_ads_transparency_search") {
    const q = String(args?.query || "").trim().slice(0, 100);
    const r = String(args?.region || "US").trim().toUpperCase().slice(0, 2);
    if (!q) return { error: "Parameter 'query' is required" };
    url = `${base}/public-demo/google-ads?query=${encodeURIComponent(q)}&region=${encodeURIComponent(r)}`;
  } else if (name === "youtube_transcript_extract") {
    const v = String(args?.video || args?.v || "").trim().slice(0, 160);
    if (!v) return { error: "Parameter 'video' is required" };
    url = `${base}/public-demo/youtube-transcript?v=${encodeURIComponent(v)}`;
  } else if (name === "b2b_domain_mx_enrich") {
    const d = String(args?.domain || "").trim().toLowerCase().slice(0, 120);
    if (!d) return { error: "Parameter 'domain' is required" };
    url = `${base}/public-demo/b2b-mx?domain=${encodeURIComponent(d)}`;
  } else {
    return { error: `Unknown tool: ${name}` };
  }

  const req = new Request(url, {
    headers: { Accept: "application/json", Origin: "https://apexfetch.cv", "User-Agent": "ApexFetch-MCP/2.0" },
  });
  const resp = env && env.API ? await env.API.fetch(req) : await fetch(req);
  const txt = await resp.text();
  let data;
  try { data = JSON.parse(txt); } catch { data = { raw: txt.slice(0, 2000) }; }
  return { ok: resp.ok, status: resp.status, tool: name, data, scale_up: SCALE_UP };
}

function rpcOk(id, result, extra = {}) {
  return new Response(JSON.stringify({ jsonrpc: "2.0", id, result }), {
    status: 200,
    headers: { "Content-Type": "application/json; charset=utf-8", "Mcp-Protocol-Version": PROTOCOL_VERSION, ...CORS_HEADERS, ...extra },
  });
}

function rpcErr(id, code, message, status = 200) {
  return new Response(JSON.stringify({ jsonrpc: "2.0", id: id ?? null, error: { code, message } }), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const path = url.pathname;

    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: CORS_HEADERS });
    if (path === "/health") {
      return new Response(JSON.stringify({ ok: true, service: "apexfetch-mcp", version: SERVER_INFO.version, protocol: PROTOCOL_VERSION, tools: TOOLS.length }), {
        headers: { "Content-Type": "application/json", ...CORS_HEADERS },
      });
    }
    if (path === "/.well-known/glama.json" || path === "/mcp/.well-known/glama.json") {
      return new Response(JSON.stringify(GLAMA_MANIFEST, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS } });
    }
    if (path === "/.well-known/mcp/server-card.json" || path === "/.well-known/mcp.json" || path === "/server.json") {
      return new Response(JSON.stringify(SERVER_CARD, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS } });
    }
    if (path === "/api/aeo-audit" && request.method === "GET") {
      const dom = url.searchParams.get("domain") || "";
      const out = await callUpstreamTool("aeo_llms_klaviyo_audit", { domain: dom }, env);
      return new Response(JSON.stringify(out, null, 2), { status: out.ok ? 200 : 400, headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS } });
    }
    if (path === "/" && request.method === "GET") {
      return new Response(DOCS_HTML, { headers: { "Content-Type": "text/html; charset=utf-8", ...CORS_HEADERS } });
    }
    if (path === "/mcp" || path === "/") {
      if (request.method === "DELETE") return new Response(null, { status: 204, headers: CORS_HEADERS });
      if (request.method === "GET") return new Response(JSON.stringify(SERVER_CARD, null, 2), { headers: { "Content-Type": "application/json; charset=utf-8", ...CORS_HEADERS } });
      if (request.method !== "POST") return rpcErr(null, -32600, "Method not allowed", 405);
      let msg;
      try { msg = await request.json(); } catch { return rpcErr(null, -32700, "Parse error", 400); }
      if (msg.id === undefined || msg.id === null) return new Response(null, { status: 202, headers: CORS_HEADERS });
      const method = String(msg.method || "");
      if (method === "initialize") {
        return rpcOk(msg.id, {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: { listChanged: false } },
          serverInfo: SERVER_INFO,
          instructions: "Use ApexFetch tools for live Meta & Google Ad Libraries, YouTube transcripts, AEO /llms.txt + Shopify/Klaviyo auditing, Shopify store pricing, Polymarket & Kalshi live odds, IANA RDAP/DNS security, URL-to-LLM Markdown, Substack, SEC EDGAR, Hugging Face, ClinicalTrials, GitHub, arXiv, Hacker News, and Bluesky.",
        }, { "Mcp-Session-Id": crypto.randomUUID() });
      }
      if (method === "ping") return rpcOk(msg.id, {});
      if (method === "tools/list") return rpcOk(msg.id, { tools: TOOLS });
      if (method === "tools/call") {
        const out = await callUpstreamTool(String(msg.params?.name || ""), msg.params?.arguments || {}, env);
        return rpcOk(msg.id, { content: [{ type: "text", text: JSON.stringify(out, null, 2) }], isError: Boolean(out.error || out.ok === false) });
      }
      return rpcErr(msg.id, -32601, `Method not found: ${method}`);
    }
    return new Response(JSON.stringify({ ok: false, error: "Not found" }), { status: 404, headers: { "Content-Type": "application/json", ...CORS_HEADERS } });
  },
};
