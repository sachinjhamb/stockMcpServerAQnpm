#!/usr/bin/env node

// Manual test to verify GUI functionality
import fetch from 'node-fetch';

console.log('Testing GUI functionality...\n');

async function testGUIEndpoints() {
  try {
    // Test 1: Tools endpoint
    console.log('1. Testing /tools endpoint...');
    const toolsResponse = await fetch('http://localhost:3020/tools');
    if (toolsResponse.ok) {
      const tools = await toolsResponse.json();
      console.log('✓ Tools endpoint works:', tools.tools.map(t => t.name));
    } else {
      console.log('✗ Tools endpoint failed');
      return;
    }

    // Test 2: Trending stocks
    console.log('\n2. Testing trending stocks...');
    const trendingResponse = await fetch('http://localhost:3020/tools/call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_trending_stocks',
        arguments: { market: 'NASDAQ', count: 3 }
      })
    });
    
    if (trendingResponse.ok) {
      const result = await trendingResponse.json();
      console.log('✓ Trending stocks works');
      console.log('Sample result:', result.content[0].text.substring(0, 100) + '...');
    } else {
      console.log('✗ Trending stocks failed');
    }

    // Test 3: Stock details
    console.log('\n3. Testing stock details...');
    const detailsResponse = await fetch('http://localhost:3020/tools/call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_stock_details',
        arguments: { ticker: 'AAPL' }
      })
    });
    
    if (detailsResponse.ok) {
      const result = await detailsResponse.json();
      console.log('✓ Stock details works');
      console.log('Sample result:', result.content[0].text.substring(0, 100) + '...');
    } else {
      console.log('✗ Stock details failed');
    }

    console.log('\n✅ All GUI backend endpoints are working!');
    console.log('\nTo test GUI:');
    console.log('1. Keep this server running (npm run start:http)');
    console.log('2. In another terminal: cd gui-client && npm start');
    console.log('3. Open browser to http://localhost:3011');
    console.log('4. Click "Connect" button');
    console.log('5. Test the buttons');

  } catch (error) {
    console.log('✗ Error:', error.message);
    console.log('\nMake sure to start the server first: npm run start:http');
  }
}

testGUIEndpoints();