import { spawn } from 'child_process';
import fetch from 'node-fetch';

describe('GUI Functionality Tests', () => {
  let serverProcess;

  beforeAll(async () => {
    serverProcess = spawn('node', ['server-http.js'], { 
      cwd: process.cwd(),
      stdio: 'pipe'
    });
    await new Promise(resolve => setTimeout(resolve, 2000));
  });

  afterAll(() => {
    if (serverProcess) serverProcess.kill();
  });



  test('Server HTTP endpoints work for GUI', async () => {
    // Test tools endpoint
    const toolsResponse = await fetch('http://localhost:3020/tools');
    expect(toolsResponse.status).toBe(200);
    const tools = await toolsResponse.json();
    expect(tools.tools).toHaveLength(3);

    // Test trending stocks call
    const trendingResponse = await fetch('http://localhost:3020/tools/call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_trending_stocks',
        arguments: { market: 'NASDAQ', count: 3 }
      })
    });
    expect(trendingResponse.status).toBe(200);
    const trendingResult = await trendingResponse.json();
    expect(trendingResult.content).toBeDefined();

    // Test stock details call
    const detailsResponse = await fetch('http://localhost:3020/tools/call', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'get_stock_details',
        arguments: { ticker: 'AAPL' }
      })
    });
    expect(detailsResponse.status).toBe(200);
    const detailsResult = await detailsResponse.json();
    expect(detailsResult.content).toBeDefined();
  }, 15000);


});