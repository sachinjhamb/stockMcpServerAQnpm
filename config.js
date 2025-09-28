export const config = {
  // Alpha Vantage - Free tier: 25 requests/day
  alphaVantage: {
    baseUrl: 'https://www.alphavantage.co/query',
    apiKey: process.env.ALPHA_VANTAGE_API_KEY || 'demo'
  },
  
  // Yahoo Finance Alternative - No API key needed
  yahooFinance: {
    baseUrl: 'https://query1.finance.yahoo.com/v8/finance/chart'
  },
  
  // Financial Modeling Prep - Free tier: 250 requests/day
  fmp: {
    baseUrl: 'https://financialmodelingprep.com/api/v3',
    apiKey: process.env.FMP_API_KEY || ''
  },
  
  // News API - Free tier: 1000 requests/month
  newsApi: {
    baseUrl: 'https://newsapi.org/v2',
    apiKey: process.env.NEWS_API_KEY || ''
  }
};