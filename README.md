# ApexFetch Remote MCP Server

Give **Claude Desktop**, **Claude Code**, **Cursor**, **Windsurf**, **VS Code**, and **n8n AI Agents** live access to Meta Ad Library EU DSA reach, Google Ads Transparency, YouTube transcripts, B2B DNS MX enrichment, and `/llms.txt` + Shopify/Klaviyo auditing in one line — zero local install or headless Chrome required.

[![Glama MCP Connector](https://glama.ai/mcp/connectors/cv.apexfetch.mcp/apex-fetch-studio/badges/score.svg)](https://glama.ai/mcp/connectors/cv.apexfetch.mcp/apex-fetch-studio)

## Quick Connect (Streamable HTTP MCP 2025-03-26)

### Claude Code
```bash
claude mcp add --transport http apexfetch https://mcp.apexfetch.cv/mcp
```

### Cursor / Claude Desktop / Windsurf / VS Code (`mcp.json`)
```json
{
  "mcpServers": {
    "apexfetch": {
      "url": "https://mcp.apexfetch.cv/mcp"
    }
  }
}
```

## 5 Live Tools (Free Edge Tier, No API Key Required)

| Tool | Description |
|---|---|
| `meta_ad_library_search` | Live Meta (Facebook & Instagram) Ad Library ads with EU DSA reach, days running, and landing domain. |
| `google_ads_transparency_search` | Active Google Ads Transparency creatives (Search, YouTube, Display) by domain and region. |
| `youtube_transcript_extract` | Timestamped YouTube transcripts with manual vs auto-caption track flags and video metadata. |
| `b2b_domain_mx_enrich` | Public company emails, ad pixels, and live DNS MX, SPF, and DMARC deliverability checks. |
| `aeo_llms_klaviyo_audit` | Sub-second Cloudflare Edge audit checking `/llms.txt`, `/llms-full.txt`, `robots.txt` AI crawler access (`GPTBot`, `ClaudeBot`, `PerplexityBot`, `OAI-SearchBot`), JSON-LD schema, Shopify/Klaviyo scripts, and live chat widgets. |

## Free No-Login Web Tools & Bulk Runs

- **Live `/llms.txt` + Shopify/Klaviyo Checker:** [apexfetch.cv/tools/llms-txt-aeo-checker](https://apexfetch.cv/tools/llms-txt-aeo-checker)
- **Live Meta & Google Ad Spy:** [apexfetch.cv/tools/ad-spy](https://apexfetch.cv/tools/ad-spy)
- **Live B2B DNS MX & Stack Enricher:** [apexfetch.cv/tools/b2b-mx-checker](https://apexfetch.cv/tools/b2b-mx-checker)
- **Bulk 256 MB Apify Actors ($5 Free Credit):** [apify.com/apexfetch](https://apify.com/apexfetch)
- **Ready-to-Import n8n JSON Workflows:** see [`n8n-templates/`](./n8n-templates/)

## License
MIT
