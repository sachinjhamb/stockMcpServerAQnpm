import { spawn } from 'child_process';
import fetch from 'node-fetch';

describe('GUI Client Integration', () => {
  let serverProcess, guiProcess;

  beforeAll(async () => {
    // Start MCP server
    serverProcess = spawn('node', ['server-http.js'], { 
      cwd: process.cwd(),
      stdio: 'pipe'
    });
    
    // Start GUI server
    guiProcess = spawn('node', ['-e', "import('./server.js').then(m => m.start())"], { 
      cwd: 'gui-client',
      stdio: 'pipe'
    });
    
    await new Promise(resolve => setTimeout(resolve, 3000)); // Wait for servers
  });

  afterAll(() => {
    if (serverProcess) serverProcess.kill();
    if (guiProcess) guiProcess.kill();
  });

  test('GUI client serves HTML page', async () => {
    const response = await fetch('http://localhost:3011/');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('text/html');
    
    const html = await response.text();
    expect(html).toContain('Stocks MCP Client');
  }, 10000);

  test('GUI client serves JavaScript', async () => {
    const response = await fetch('http://localhost:3011/client.js');
    expect(response.status).toBe(200);
    expect(response.headers.get('content-type')).toContain('application/javascript');
  }, 10000);

  test('GUI client has security headers', async () => {
    const response = await fetch('http://localhost:3011/');
    expect(response.headers.get('x-content-type-options')).toBe('nosniff');
    expect(response.headers.get('x-frame-options')).toBe('DENY');
    expect(response.headers.get('x-xss-protection')).toBe('1; mode=block');
  }, 10000);
});