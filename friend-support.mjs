import { createServer } from 'http';
import { readFile } from 'fs/promises';

const server = createServer((request, response) => {
    response.setHeader('Content-Type', 'application/json');

    if (request.method === 'GET' && request.url !== '/') {
        let guestName = request.url.slice(1);

        readFile(`./guest/${guestName}.json`, 'utf-8', (err, data) => {
            if (err) {
                let errorResponse = { error: 'guest not found' };
                response.writeHead(404);
                response.end(JSON.stringify(errorResponse));
            } else {
                try {
                    let guest = JSON.parse(data);
                    response.writeHead(200);
                    response.end(JSON.stringify(guest));
                } catch (parseError) {
                    let errorResponse = { error: 'Invalid JSON format' };
                    response.writeHead(500);
                    response.end(JSON.stringify(errorResponse));
                }
            }
        });
    } else {
        let errorResponse = { error: 'Invalid request' };
        response.writeHead(400);
        response.end(JSON.stringify(errorResponse));
    }
});

const PORT = 5000;

server.listen(PORT, () => {
    console.log(`Server listening on port ${PORT}`);
});
