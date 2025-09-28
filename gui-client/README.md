# Stocks GUI Client

Web-based GUI client for the Stocks MCP Server.

## Features

- Connect to MCP server via SSE
- Get trending stocks by market
- View detailed stock information
- Analyze market sentiment
- Clean, responsive interface

## Usage

1. Start the MCP server:
   ```bash
   cd ..
   npm run start:http
   ```

2. Start the GUI client:
   ```bash
   npm start
   ```

3. Open browser to `http://localhost:3011`

## Security

- Security headers enabled
- Input validation
- No external dependencies for runtime
- Secure MCP protocol communication