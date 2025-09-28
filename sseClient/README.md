# SSE Client Test

Simple MCP client to test SSE server functionality.

## Usage

1. Start the MCP server:
```bash
cd ..
npm run start:http
```

2. Run the test client:
```bash
npm start
```

## Tests

The client will:
- Connect to the SSE endpoint
- List available tools
- Test each tool with sample data
- Display results