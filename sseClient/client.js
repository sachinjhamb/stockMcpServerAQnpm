#!/usr/bin/env node

import EventSource from "eventsource";
global.EventSource = EventSource;

import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { SSEClientTransport } from "@modelcontextprotocol/sdk/client/sse.js";

async function main() {
  const client = new Client(
    {
      name: "sse-test-client",
      version: "1.0.0",
    },
    {
      capabilities: {},
    }
  );

  const transport = new SSEClientTransport(new URL("http://localhost:3020/sse"));
  
  try {
    console.log("Connecting to MCP server...");
    await client.connect(transport);
    console.log("✓ Connected successfully");

    // List available tools
    console.log("\nListing tools...");
    const tools = await client.listTools();
    console.log("Available tools:", tools.tools.map(t => t.name));

    // Test get_trending_stocks
    console.log("\nTesting get_trending_stocks...");
    const trendingResult = await client.callTool({
      name: "get_trending_stocks",
      arguments: { market: "NASDAQ", count: 3 }
    });
    console.log("Trending stocks result:", trendingResult.content[0].text);

    // Test get_stock_details
    console.log("\nTesting get_stock_details...");
    const detailsResult = await client.callTool({
      name: "get_stock_details",
      arguments: { ticker: "AAPL" }
    });
    console.log("Stock details result:", detailsResult.content[0].text);

    // Test get_market_sentiment
    console.log("\nTesting get_market_sentiment...");
    const sentimentResult = await client.callTool({
      name: "get_market_sentiment",
      arguments: { ticker: "AAPL" }
    });
    console.log("Market sentiment result:", sentimentResult.content[0].text);

  } catch (error) {
    console.error("Error:", error.message);
  } finally {
    await client.close();
    console.log("\nConnection closed");
  }
}

main().catch(console.error);