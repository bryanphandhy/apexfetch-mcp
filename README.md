# ApexFetch Remote MCP Server & n8n Workflow Templates

Live Remote MCP Server (`Streamable HTTP`, MCP `2025-03-26`) giving **Claude Desktop, Cursor, Windsurf, VS Code, Antigravity, and n8n AI Agents** instant access to ad intelligence, video transcripts, and real-time B2B DNS MX enrichment.

- **Remote MCP Endpoint:** `https://mcp.apexfetch.cv/mcp`
- **Discovery Card:** `https://mcp.apexfetch.cv/.well-known/mcp/server-card.json`
- **Free No-Login Web Sandbox:** https://apexfetch.cv
- **Apify Store (256 MB PPE, $0 on errors):** https://apify.com/apexfetch
- **RapidAPI Hub (<200ms cached REST):** https://rapidapi.com/search?term=ApexFetch&sortBy=ByRelevance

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

## Available Tools

| Tool | Description |
|---|---|
| `meta_ad_library_search` | Live Meta Ad Library search with EU DSA reach, days active, and landing domains |
| `google_ads_transparency_search` | Live Google Ads Transparency Center creatives by advertiser domain and region |
| `youtube_transcript_extract` | Timestamped YouTube transcripts with manual vs auto-generated caption track detection |
| `b2b_domain_mx_enrich` | Live B2B website email extraction, Shopify/Klaviyo/Pixel stack, and DNS MX/SPF/DMARC checks |

## Ready-to-Import n8n Workflow Templates

Import directly in n8n (**Workflows -> Import from File**) from `n8n-templates/`:
1. `meta-google-ad-spy-to-sheets.json` — Scheduled competitor Meta & Google Ads monitor
2. `youtube-transcript-ai-hooks.json` — Extract timestamped YouTube transcripts & caption tracks
3. `b2b-domain-mx-lead-verifier.json` — Enrich domains with live emails, Shopify/Klaviyo tags, and DNS MX/SPF/DMARC

## License

MIT
