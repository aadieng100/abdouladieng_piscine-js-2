import { createServer } from 'http';
import { writeFile } from 'fs/promises';

const server = createServer((request, response) => {
    if (request.method === 'POST') {
        let body = '';

        request.on('data', (chunk) => {
            body += chunk;
        });

        request.on('end', () => {
            try {
                const guestName = request.url.slice(1);
                const filePath = `./guests/${guestName}.json`;

                writeFile(filePath, body, 'utf8')
                    .then(() => {
                        response.writeHead(201, { 'Content-Type': 'application/json' });
                        response.end(body);
                    })
                    .catch((error) => {
                        response.writeHead(500, { 'Content-Type': 'application/json' });
                        const errorResponse = { error: 'server failed' };
                        response.end(JSON.stringify(errorResponse));
                    });
            } catch (error) {
                response.writeHead(500, { 'Content-Type': 'application/json' });
                const errorResponse = { error: 'server failed' };
                response.end(JSON.stringify(errorResponse));
            }
        });
    } else {
        response.writeHead(404, { 'Content-Type': 'application/json' });
        const errorResponse = { error: 'Invalid request method' };
        response.end(JSON.stringify(errorResponse));
    }
});

const PORT = 5000;

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}/`);
});
