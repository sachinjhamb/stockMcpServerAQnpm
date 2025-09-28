import fetch from 'node-fetch';

async function testSSE() {
  try {
    console.log('Testing SSE endpoint...');
    
    const response = await fetch('http://localhost:3020/sse', {
      headers: {
        'Accept': 'text/event-stream',
        'Cache-Control': 'no-cache'
      }
    });
    
    if (response.ok) {
      console.log('✓ SSE endpoint is accessible');
      console.log('Status:', response.status);
      console.log('Headers:', Object.fromEntries(response.headers));
    } else {
      console.log('✗ SSE endpoint failed');
      console.log('Status:', response.status);
    }
  } catch (error) {
    console.log('✗ Connection failed:', error.message);
  }
}

testSSE();