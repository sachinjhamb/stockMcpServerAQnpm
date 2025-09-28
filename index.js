#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { StockAPI } from "./api/stockApi.js";
import { SentimentAPI } from "./api/sentimentApi.js";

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

// Initialize API clients
const stockAPI = new StockAPI();
const sentimentAPI = new SentimentAPI();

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

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch(console.error);