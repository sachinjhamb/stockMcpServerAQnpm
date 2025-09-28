import { StockAPI } from '../api/stockApi.js';
import { SentimentAPI } from '../api/sentimentApi.js';

describe('StockAPI', () => {
  let stockAPI;

  beforeEach(() => {
    stockAPI = new StockAPI();
  });

  test('getTrendingStocks returns data for valid market', async () => {
    const result = await stockAPI.getTrendingStocks('NASDAQ', 5);
    expect(result).toBeDefined();
    expect(Array.isArray(result)).toBe(true);
  }, 10000);

  test('getStockDetails returns data for valid ticker', async () => {
    const result = await stockAPI.getStockDetails('AAPL', '1d');
    expect(result).toBeDefined();
    expect(result.ticker).toBe('AAPL');
  }, 10000);

  test('getStockDetails throws error for invalid ticker', async () => {
    await expect(stockAPI.getStockDetails('INVALID123', '1d')).rejects.toThrow();
  }, 10000);
});

describe('SentimentAPI', () => {
  let sentimentAPI;

  beforeEach(() => {
    sentimentAPI = new SentimentAPI();
  });

  test('getMarketSentiment returns data for valid ticker', async () => {
    const result = await sentimentAPI.getMarketSentiment('AAPL', 'news');
    expect(result).toBeDefined();
    expect(result.ticker).toBe('AAPL');
  }, 10000);
});