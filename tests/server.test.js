import request from 'supertest';
import express from 'express';
import cors from 'cors';
import { StockAPI } from '../api/stockApi.js';
import { SentimentAPI } from '../api/sentimentApi.js';

const app = express();
app.use(cors());
app.use(express.json());

const stockAPI = new StockAPI();
const sentimentAPI = new SentimentAPI();

// Copy server routes for testing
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

describe('Server Endpoints', () => {
  test('GET /tools returns available tools', async () => {
    const response = await request(app).get('/tools');
    expect(response.status).toBe(200);
    expect(response.body.tools).toHaveLength(3);
  });

  test('POST /tools/call with get_trending_stocks', async () => {
    const response = await request(app)
      .post('/tools/call')
      .send({ name: 'get_trending_stocks', arguments: { market: 'NASDAQ', count: 3 } });
    expect(response.status).toBe(200);
    expect(response.body.content).toBeDefined();
  }, 15000);

  test('POST /tools/call with invalid tool returns error', async () => {
    const response = await request(app)
      .post('/tools/call')
      .send({ name: 'invalid_tool', arguments: {} });
    expect(response.status).toBe(500);
  });
});