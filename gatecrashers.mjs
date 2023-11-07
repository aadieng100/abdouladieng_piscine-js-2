import http from "http";
import { writeFile } from "fs/promises";
import { Buffer } from "buffer";

const host = 'localhost';
const port = 5000;
const pathGuests = `guests`;
const bestFriends = ['Caleb_Squires', 'Tyrique_Dalton', 'Rahima_Young'];

const guestData = (req, res) => {
    let statusCode = 200;
    res.setHeader('Content-Type', 'application/json');
    const guestFile = `${req.url.slice(1)}.json`;

    const errHandler = (statusCode, message) => {
        let bodyRes = JSON.stringify({ error: message });

        res.writeHead(statusCode, {
            'Content-Length': Buffer.byteLength(bodyRes),
        });
        res.end(bodyRes);
    };

    let baseAuthorization = req.headers['authorization'];
    if (!baseAuthorization) {
        errHandler(401, 'no credentials found');
        return;
    }
    let credentials = Buffer.from(baseAuthorization.slice(6), "base64").toString().split(':');

    if (!bestFriends.includes(credentials[0]) || credentials[1] !== 'abracadabra') {
        errHandler(401, 'wrong credentials');
        return;
    }

    let bodyReq = '';
    req.on('data', (chunk) => {
        bodyReq += chunk;
    });

    req.on('end', () => {
        writeFile(`${pathGuests}/${guestFile}`, bodyReq)
            .then(() => {
                let bodyRes = bodyReq;
                res.writeHead(statusCode, {
                    'Content-Length': Buffer.byteLength(bodyRes),
                });
                res.end(bodyRes);
            })
            .catch((err) => {
                errHandler(500, err.message);
            });
    });
};

const server = http.createServer(guestData);
server.listen(port, host, () => {
    console.log(`Server is running on http://${host}:${port}`);
});
