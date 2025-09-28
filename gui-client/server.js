import { createServer } from 'http';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));

export function start() {
    const server = createServer((req, res) => {
        const url = new URL(req.url, `http://${req.headers.host}`);
        
        // Security headers
        res.setHeader('X-Content-Type-Options', 'nosniff');
        res.setHeader('X-Frame-Options', 'DENY');
        res.setHeader('X-XSS-Protection', '1; mode=block');
        
        try {
            if (url.pathname === '/' || url.pathname === '/index.html') {
                res.setHeader('Content-Type', 'text/html');
                res.end(readFileSync(join(__dirname, 'index.html')));
            } else if (url.pathname === '/client-simple.js') {
                res.setHeader('Content-Type', 'application/javascript');
                res.end(readFileSync(join(__dirname, 'client-simple.js')));
            } else if (url.pathname === '/client.js') {
                res.setHeader('Content-Type', 'application/javascript');
                res.end(readFileSync(join(__dirname, 'client.js')));
            } else {
                res.statusCode = 404;
                res.end('Not Found');
            }
        } catch (error) {
            res.statusCode = 500;
            res.end('Server Error');
        }
    });

    const PORT = 3011;
    server.listen(PORT, () => {
        console.log(`GUI Client running on http://localhost:${PORT}`);
        console.log('Make sure MCP server is running on port 3020');
    });
}