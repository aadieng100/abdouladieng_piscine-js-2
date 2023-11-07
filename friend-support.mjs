import { createServer } from 'http';
import { readFile } from 'fs/promises';

const server = createServer(async(request, response) => {
    const { url } = request;
    const guestName = url.slice(1);

    response.setHeader('Content-Type', 'application/json');

    try {
        // Read the corresponding guest JSON file
        const data = await readFile(`./guests/${guestName}.json`, 'utf8');
        const guest = JSON.parse(data);

        // Send JSON response with guest information
        response.writeHead(200);
        response.end(JSON.stringify(guest));
    } catch (err) {
        if (err.code === 'ENOENT') {
            // File not found error
            const errorResponse = { error: 'guest not found' };
            response.writeHead(404);
            response.end(JSON.stringify(errorResponse));
        } else {
            // Other server error
            const errorResponse = { error: 'server failed' };
            response.writeHead(500);
            response.end(JSON.stringify(errorResponse));
        }
    }
});

const PORT = 5000;

server.listen(PORT, () => {
    console.log(`Server listening on http://localhost:${PORT}/`);
});
