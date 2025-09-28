# Stocks MCP Server

A Model Context Protocol server providing stock market data tools.

## Tools

1. **get_trending_stocks** - Fetch trending stocks by market
2. **get_stock_details** - Get detailed stock information  
3. **get_market_sentiment** - Analyze market sentiment

## Setup

```bash
npm install

# Local stdio server
npm start

# Remote HTTP server
npm run start:http
```

## Usage

The server now uses real APIs:
- **Yahoo Finance** - Free, no API key needed (primary data source)
- **RSS News Feeds** - Free sentiment analysis
- **Optional APIs** - Copy `.env.example` to `.env` and add keys for enhanced data

## API Sources

**Free (No API Key Required):**
- Yahoo Finance API - Stock quotes and market data
- Yahoo Finance RSS - News headlines for sentiment

**Optional (Free Tier Available):**
- Alpha Vantage - 25 requests/day
- Financial Modeling Prep - 250 requests/day  
- News API - 1000 requests/month

## Connection Methods

**Local (stdio):**
```bash
node index.js
```

**Remote (HTTP/SSE):**
```bash
node server-http.js
# Server runs on http://localhost:3020
# SSE endpoint: http://localhost:3020/sse
```

**GUI Client:**
```bash
cd gui-client
npm install
npm start
# GUI runs on http://localhost:3011
```

## Security

- No API keys required for basic functionality
- Environment variables for optional keys
- Input validation and error handling
- CORS enabled for remote access
- No CVEs in dependencies