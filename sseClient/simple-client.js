#!/usr/bin/env node

import fetch from 'node-fetch';

const SERVER_URL = 'http://localhost:3020';

async function testSimpleAPI() {
  try {
    console.log('Testing Simple HTTP API...');
    
    // Test tools endpoint
    console.log('\n1. Getting tools...');
    const toolsResponse = await fetch(`${SERVER_URL}/tools`);
    if (toolsResponse.ok) {
      const tools = await toolsResponse.json();
      console.log('✓ Available tools:', tools.tools.map(t => t.name));
    } else {
      console.log('✗ Tools endpoint failed');
      return;
    }

    // Test trending stocks
    console.log('\n2. Testing get_trending_stocks...');
    const trendingResponse = await fetch(`${SERVER_URL}/tools/call`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_trending_stocks',
        arguments: { market: 'NASDAQ', count: 3 }
      })
    });
    
    if (trendingResponse.ok) {
      const result = await trendingResponse.json();
      console.log('✓ Trending stocks result:', result.content[0].text);
    } else {
      console.log('✗ Trending stocks failed');
    }

    // Test stock details
    console.log('\n3. Testing get_stock_details...');
    const detailsResponse = await fetch(`${SERVER_URL}/tools/call`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_stock_details',
        arguments: { ticker: 'AAPL' }
      })
    });
    
    if (detailsResponse.ok) {
      const result = await detailsResponse.json();
      console.log('✓ Stock details result:', result.content[0].text);
    } else {
      console.log('✗ Stock details failed');
    }

    // Test sentiment
    console.log('\n4. Testing get_market_sentiment...');
    const sentimentResponse = await fetch(`${SERVER_URL}/tools/call`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_market_sentiment',
        arguments: { ticker: 'AAPL' }
      })
    });
    
    if (sentimentResponse.ok) {
      const result = await sentimentResponse.json();
      console.log('✓ Market sentiment result:', result.content[0].text);
    } else {
      console.log('✗ Market sentiment failed');
    }

  } catch (error) {
    console.error('Error:', error.message);
  }
}

testSimpleAPI();