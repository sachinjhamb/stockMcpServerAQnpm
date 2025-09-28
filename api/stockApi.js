import fetch from 'node-fetch';
import { config } from '../config.js';

export class StockAPI {
  
  async getTrendingStocks(market, count = 10) {
    try {
      const symbols = this.getMarketSymbols(market);
      const results = [];
      
      for (const symbol of symbols.slice(0, count)) {
        const data = await this.fetchYahooQuote(symbol);
        if (data) results.push(data);
      }
      
      return results;
    } catch (error) {
      console.error('Error fetching trending stocks:', error.message);
      return [];
    }
  }

  async getStockDetails(ticker, timeframe = '1d') {
    try {
      const data = await this.fetchYahooQuote(ticker);
      if (!data) throw new Error('Stock not found');
      
      return {
        ticker: ticker.toUpperCase(),
        price: data.price,
        change: data.change,
        changePercent: data.changePercent,
        volume: data.volume,
        marketCap: data.marketCap || 'N/A',
        pe: data.pe || 'N/A',
        timeframe
      };
    } catch (error) {
      throw new Error(`Failed to fetch stock details: ${error.message}`);
    }
  }

  async fetchYahooQuote(symbol) {
    try {
      const url = `${config.yahooFinance.baseUrl}/${symbol}`;
      const response = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0' }
      });
      
      if (!response.ok) return null;
      
      const data = await response.json();
      const quote = data.chart?.result?.[0]?.meta;
      
      if (!quote) return null;
      
      return {
        ticker: symbol,
        price: quote.regularMarketPrice,
        change: quote.regularMarketPrice - quote.previousClose,
        changePercent: ((quote.regularMarketPrice - quote.previousClose) / quote.previousClose * 100).toFixed(2),
        volume: quote.regularMarketVolume,
        sector: 'Unknown'
      };
    } catch (error) {
      console.error(`Error fetching ${symbol}:`, error.message);
      return null;
    }
  }

  getMarketSymbols(market) {
    const symbols = {
      'NASDAQ': ['AAPL', 'MSFT', 'GOOGL', 'AMZN', 'TSLA', 'META', 'NVDA', 'NFLX'],
      'NYSE': ['JPM', 'JNJ', 'V', 'PG', 'UNH', 'HD', 'MA', 'DIS'],
      'NSE': ['RELIANCE.NS', 'TCS.NS', 'INFY.NS', 'HDFCBANK.NS', 'ICICIBANK.NS']
    };
    
    return symbols[market.toUpperCase()] || symbols['NASDAQ'];
  }
}