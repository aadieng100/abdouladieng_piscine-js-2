import { createServer } from 'http';
import { readFile } from 'fs/promises';

const server = createServer(async(request, response) => {
    const { url } = request;
    const guestName = url.slice(1);

    response.setHeader('Content-Type', 'application/json');

    try {
        const data = await readFile(`./guests/${guestName}.json`, 'utf8');
        const guest = JSON.parse(data);

        response.writeHead(200);
        response.end(JSON.stringify(guest));
    } catch (err) {
        if (err.code === 'ENOENT') {
            const errorResponse = { error: 'guest not found' };
            response.writeHead(404);
            response.end(JSON.stringify(errorResponse));
        } else {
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
