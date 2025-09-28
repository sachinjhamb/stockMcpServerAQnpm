// Browser compatibility - EventSource polyfill
if (typeof EventSource === 'undefined') {
    const { default: EventSource } = await import('https://cdn.skypack.dev/eventsource');
    window.EventSource = EventSource;
}

import { Client } from 'https://cdn.skypack.dev/@modelcontextprotocol/sdk/client/index.js';
import { SSEClientTransport } from 'https://cdn.skypack.dev/@modelcontextprotocol/sdk/client/sse.js';

let mcpClient = null;
let isConnected = false;

window.connect = async function() {
    try {
        updateStatus('Connecting...');
        
        mcpClient = new Client({
            name: "stocks-gui-client",
            version: "1.0.0"
        }, {
            capabilities: {}
        });

        const transport = new SSEClientTransport(new URL("http://localhost:3020/sse"));
        await mcpClient.connect(transport);
        
        isConnected = true;
        updateStatus('Connected', true);
        log('✓ Connected to MCP server');
        
        // List available tools
        const tools = await mcpClient.listTools();
        log(`Available tools: ${tools.tools.map(t => t.name).join(', ')}`);
        
    } catch (error) {
        updateStatus('Connection failed', false);
        log(`✗ Connection error: ${error.message}`);
    }
};

window.disconnect = async function() {
    if (mcpClient && isConnected) {
        await mcpClient.close();
        isConnected = false;
        updateStatus('Disconnected', false);
        log('Connection closed');
    }
};

window.getTrendingStocks = async function() {
    if (!isConnected) {
        alert('Please connect first');
        return;
    }
    
    try {
        const market = document.getElementById('market').value;
        const count = parseInt(document.getElementById('count').value);
        
        const result = await mcpClient.callTool({
            name: "get_trending_stocks",
            arguments: { market, count }
        });
        
        document.getElementById('trending-result').textContent = result.content[0].text;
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
        
        const result = await mcpClient.callTool({
            name: "get_stock_details",
            arguments: { ticker, timeframe }
        });
        
        document.getElementById('details-result').textContent = result.content[0].text;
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
        
        const result = await mcpClient.callTool({
            name: "get_market_sentiment",
            arguments: { ticker, sources }
        });
        
        document.getElementById('sentiment-result').textContent = result.content[0].text;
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