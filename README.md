# ApexFetch Remote MCP Server v2.0 (17 Live Edge Tools)

Live zero-install Remote MCP Server (`Streamable HTTP`, MCP `2025-03-26`) giving **Claude Desktop, Claude Code, Cursor, Windsurf, VS Code, Antigravity, and n8n AI Agents** instant access to **17 live intelligence tools** across ad libraries, ecommerce, prediction markets, WHOIS/RDAP, finance, and AI research.

- **Remote MCP Endpoint:** `https://mcp.apexfetch.cv/mcp`
- **Free No-Login Web Sandbox:** https://apexfetch.cv
- **API.market (20 PAYG APIs):** https://api.market/store/apexfetch
- **RapidAPI Hub (20 Public APIs):** https://rapidapi.com/search?term=ApexFetch&sortBy=ByRelevance
- **ZylaLabs & Zyla MCP:** https://zylalabs.com/api-marketplace/search?q=ApexFetch
- **Apify Store (256 MB PPE Actors):** https://apify.com/apexfetch

## Quick Install (Zero Local Setup)

Add this to your `mcp.json` (Cursor, Windsurf, Claude Desktop, VS Code, Antigravity):

```json
{
  "mcpServers": {
    "apexfetch": {
      "url": "https://mcp.apexfetch.cv/mcp"
    }
  }
}
```

Or in **Claude Code** CLI:

```bash
claude mcp add --transport http apexfetch https://mcp.apexfetch.cv/mcp
```

## 17 Live Remote MCP Tools

### Ad Intelligence, Video & B2B Lead Enrichment
| Tool | Description |
|---|---|
| `meta_ad_library_search` | Active Meta (Facebook & Instagram) Ad Library ads with EU DSA reach, days running, and landing domains |
| `google_ads_transparency_search` | Google Ads Transparency Center creatives (Search, YouTube, Display) by advertiser domain and region |
| `youtube_transcript_extract` | Timestamped YouTube transcripts with manual vs auto-generated caption track detection |
| `b2b_domain_mx_enrich` | Crawl public company pages for business contact emails, phones, social links, and DNS MX checks |
| `aeo_llms_klaviyo_audit` | Audit `/llms.txt`, `/llms-full.txt`, `robots.txt` AI crawlers (`GPTBot`, `ClaudeBot`, `PerplexityBot`), Shopify, Klaviyo, and ad pixels |

### Ecommerce, Prediction Markets, WHOIS/RDAP & LLM Scraping
| Tool | Description |
|---|---|
| `shopify_store_products` | Live Shopify storefront products, variant prices, compare-at discount %, stock availability, and SKUs |
| `prediction_markets_odds` | Unified Polymarket + Kalshi live open markets with implied Yes/No probabilities, 24h volume, and liquidity |
| `domain_whois_rdap_dns` | Authoritative IANA RDAP registrar, registration/expiry dates, domain age, MX email provider, SPF, and DMARC |
| `url_to_llm_markdown` | Convert any public webpage URL into clean, token-efficient Markdown for LLMs and RAG pipelines |
| `substack_publication_posts` | Substack newsletter archive posts sorted by `new` or `top` with exact word counts, paywall flags, and reactions |

### Finance, Biotech, Open-Source & AI Research
| Tool | Description |
|---|---|
| `sec_edgar_filings` | Live SEC EDGAR `10-K`, `10-Q`, `8-K`, and Form 4 filings by US stock ticker or 10-digit CIK |
| `huggingface_hub_trends` | Trending Hugging Face models, datasets, and Spaces via `trendingScore`, downloads, or likes with real `gated` status |
| `clinical_trials_search` | ClinicalTrials.gov v2 studies by condition, drug intervention, sponsor, and official recruiting status |
| `github_repo_intel` | GitHub repository stars, forks, `starsPerDay` growth velocity, and latest release notes |
| `arxiv_papers_search` | Strict multi-word AND arXiv search with category filters (`cs.AI`, `cs.LG`, `q-fin.TR`), abstracts, and PDF URLs |
| `hacker_news_trends` | Hacker News stories, Show HN, Ask HN, and comments with `pointsPerHour` velocity and `discussionHeat` |
| `bluesky_feeds_search` | Public Bluesky ATProto author feeds, profile stats, engagement scores, and account search |

## Ready-to-Import n8n Workflow Templates

Inside `n8n-templates/`:
1. `meta-google-ad-spy-to-sheets.json` - Scheduled competitor Meta & Google Ads monitor straight to Google Sheets
2. `youtube-transcript-ai-hooks.json` - Turn any YouTube video URL into clean transcript + 3s hooks summary
3. `b2b-domain-mx-lead-verifier.json` - Enrich company domains with live emails, Shopify/Klaviyo tags, and MX/SPF/DMARC

## License

MIT
