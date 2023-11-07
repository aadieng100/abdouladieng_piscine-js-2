import { createServer } from 'http';
import { writeFile } from 'fs/promises';


function authenticateUser(username, password) {
    const allowedUsers = {
        'Caleb_Squires': 'abracadabra',
        'Tyrique_Dalton': 'abracadabra',
        'Rahima_Young': 'abracadabra'
    };

    return allowedUsers[username] === password;
}

const server = createServer((request, response) => {

    const authHeader = request.headers['authorization'];

    if (authHeader) {

        const auth = authHeader.split(' ')[1];
        const [username, password] = Buffer.from(auth, 'base64').toString().split(':');

        if (authenticateUser(username, password)) {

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
                                response.writeHead(200, { 'Content-Type': 'application/json' });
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
            }else {
                response.writeHead(404, { 'Content-Type': 'application/json' });
                const errorResponse = { error: 'Invalid request method' };
                response.end(JSON.stringify(errorResponse));
            }
        } else {
            response.writeHead(401, { 'WWW-Authenticate': 'Basic realm="User Visible Realm"' });
            response.end('Access Denied');
        }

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


