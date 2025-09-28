#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { SSEServerTransport } from "@modelcontextprotocol/sdk/server/sse.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { StockAPI } from "./api/stockApi.js";
import { SentimentAPI } from "./api/sentimentApi.js";
import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3020;

app.use(cors());
app.use(express.json());

const stockAPI = new StockAPI();
const sentimentAPI = new SentimentAPI();

function createServer() {
  const server = new Server(
    {
      name: "stocks-server",
      version: "1.0.0",
    },
    {
      capabilities: {
        tools: {},
      },
    }
  );

  server.setRequestHandler(ListToolsRequestSchema, async () => {
    return {
      tools: [
        {
          name: "get_trending_stocks",
          description: "Fetch top trending stocks in real-time",
          inputSchema: {
            type: "object",
            properties: {
              region: { type: "string", description: "Region (e.g., US, IN)" },
              market: { type: "string", description: "Market (NSE, NASDAQ, NYSE)" },
              count: { type: "number", description: "Number of stocks to return", default: 10 }
            },
            required: ["market"]
          }
        },
        {
          name: "get_stock_details",
          description: "Fetch key info on a stock symbol",
          inputSchema: {
            type: "object",
            properties: {
              ticker: { type: "string", description: "Stock ticker symbol" },
              timeframe: { type: "string", description: "Timeframe (intraday, 1d, 1w, 1m)", default: "1d" }
            },
            required: ["ticker"]
          }
        },
        {
          name: "get_market_sentiment",
          description: "Pull sentiment from news and social media",
          inputSchema: {
            type: "object",
            properties: {
              ticker: { type: "string", description: "Stock ticker symbol" },
              sources: { type: "string", description: "Sources (news, social, analyst)", default: "news" }
            },
            required: ["ticker"]
          }
        }
      ]
    };
  });

  server.setRequestHandler(CallToolRequestSchema, async (request) => {
    const { name, arguments: args } = request.params;

    try {
      switch (name) {
        case "get_trending_stocks": {
          const { market, count = 10 } = args;
          const stocks = await stockAPI.getTrendingStocks(market, count);
          return {
            content: [{
              type: "text",
              text: JSON.stringify(stocks, null, 2)
            }]
          };
        }

        case "get_stock_details": {
          const { ticker, timeframe = "1d" } = args;
          const details = await stockAPI.getStockDetails(ticker, timeframe);
          return {
            content: [{
              type: "text",
              text: JSON.stringify(details, null, 2)
            }]
          };
        }

        case "get_market_sentiment": {
          const { ticker, sources = "news" } = args;
          const sentiment = await sentimentAPI.getMarketSentiment(ticker, sources);
          return {
            content: [{
              type: "text",
              text: JSON.stringify(sentiment, null, 2)
            }]
          };
        }

        default:
          throw new Error(`Unknown tool: ${name}`);
      }
    } catch (error) {
      return {
        content: [{
          type: "text",
          text: JSON.stringify({ error: error.message })
        }]
      };
    }
  });

  return server;
}

app.get("/sse", async (req, res) => {
  try {
    const server = createServer();
    const transport = new SSEServerTransport("/sse", res);
    await server.connect(transport);
  } catch (error) {
    console.error('SSE connection error:', error);
    if (!res.headersSent) {
      res.status(500).send('Server error');
    }
  }
});

app.post("/sse/message", async (req, res) => {
  res.json({ received: true });
});

// HTTP API endpoints for GUI client
app.get('/tools', (req, res) => {
  res.json({
    tools: [
      { name: "get_trending_stocks", description: "Fetch trending stocks" },
      { name: "get_stock_details", description: "Get stock details" },
      { name: "get_market_sentiment", description: "Get market sentiment" }
    ]
  });
});

app.post('/tools/call', async (req, res) => {
  const { name, arguments: args } = req.body;
  try {
    let result;
    switch (name) {
      case "get_trending_stocks":
        result = await stockAPI.getTrendingStocks(args.market, args.count || 10);
        break;
      case "get_stock_details":
        result = await stockAPI.getStockDetails(args.ticker, args.timeframe || "1d");
        break;
      case "get_market_sentiment":
        result = await sentimentAPI.getMarketSentiment(args.ticker, args.sources || "news");
        break;
      default:
        throw new Error(`Unknown tool: ${name}`);
    }
    res.json({ content: [{ type: "text", text: JSON.stringify(result, null, 2) }] });
  } catch (error) {
    res.status(500).json({ content: [{ type: "text", text: JSON.stringify({ error: error.message }) }] });
  }
});

async function main() {
  app.listen(PORT, () => {
    console.log(`MCP Server running on http://localhost:${PORT}`);
    console.log(`SSE endpoint: http://localhost:${PORT}/sse`);
  });
}

main().catch(console.error);