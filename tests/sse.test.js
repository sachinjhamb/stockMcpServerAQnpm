import { spawn } from 'child_process';
import fetch from 'node-fetch';

describe('SSE Integration', () => {
  let serverProcess;

  beforeAll(async () => {
    serverProcess = spawn('node', ['server-http.js'], { 
      cwd: process.cwd(),
      stdio: 'pipe'
    });
    await new Promise(resolve => setTimeout(resolve, 2000)); // Wait for server start
  });

  afterAll(() => {
    if (serverProcess) serverProcess.kill();
  });

  test('SSE endpoint is accessible', async () => {
    const response = await fetch('http://localhost:3020/sse', {
      headers: { 'Accept': 'text/event-stream' }
    });
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/event-stream');
  }, 10000);
});