// Simple HTTP client for GUI (fallback if MCP doesn't work)
let isConnected = false;

window.connect = async function() {
    try {
        updateStatus('Connecting...');
        
        // Test server connection
        const response = await fetch('http://localhost:3020/sse', {
            method: 'GET',
            headers: { 'Accept': 'text/event-stream' }
        });
        
        if (response.ok) {
            isConnected = true;
            updateStatus('Connected (HTTP)', true);
            log('✓ Connected to server via HTTP');
        } else {
            throw new Error('Server not responding');
        }
        
    } catch (error) {
        updateStatus('Connection failed', false);
        log(`✗ Connection error: ${error.message}`);
    }
};

window.disconnect = function() {
    isConnected = false;
    updateStatus('Disconnected', false);
    log('Connection closed');
};

window.getTrendingStocks = async function() {
    if (!isConnected) {
        alert('Please connect first');
        return;
    }
    
    try {
        const market = document.getElementById('market').value;
        const count = parseInt(document.getElementById('count').value);
        
        const response = await fetch('http://localhost:3020/tools/call', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'get_trending_stocks',
                arguments: { market, count }
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            document.getElementById('trending-result').textContent = result.content[0].text;
        } else {
            throw new Error('Request failed');
        }
    } catch (error) {
        document.getElementById('trending-result').textContent = `Error: ${error.message}`;
    }
};

window.getStockDetails = async function() {
    if (!isConnected) {
        alert('Please connect first');
        return;
    }
    
    try {
        const ticker = document.getElementById('ticker').value.toUpperCase();
        const timeframe = document.getElementById('timeframe').value;
        
        const response = await fetch('http://localhost:3020/tools/call', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'get_stock_details',
                arguments: { ticker, timeframe }
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            document.getElementById('details-result').textContent = result.content[0].text;
        } else {
            throw new Error('Request failed');
        }
    } catch (error) {
        document.getElementById('details-result').textContent = `Error: ${error.message}`;
    }
};

window.getMarketSentiment = async function() {
    if (!isConnected) {
        alert('Please connect first');
        return;
    }
    
    try {
        const ticker = document.getElementById('sentiment-ticker').value.toUpperCase();
        const sources = document.getElementById('sources').value;
        
        const response = await fetch('http://localhost:3020/tools/call', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'get_market_sentiment',
                arguments: { ticker, sources }
            })
        });
        
        if (response.ok) {
            const result = await response.json();
            document.getElementById('sentiment-result').textContent = result.content[0].text;
        } else {
            throw new Error('Request failed');
        }
    } catch (error) {
        document.getElementById('sentiment-result').textContent = `Error: ${error.message}`;
    }
};

function updateStatus(message, connected = false) {
    const status = document.getElementById('status');
    status.textContent = message;
    status.className = `status ${connected ? 'connected' : 'disconnected'}`;
}

function log(message) {
    const logElement = document.getElementById('connection-log');
    logElement.textContent += `${new Date().toLocaleTimeString()}: ${message}\n`;
}