import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import sharp from 'sharp';

const favicon = './img/favicon-32x32.png';

const server = createServer(async (req, res) => {
    console.log(req.url)

    // here I tried to create favicon
    if (req.url === '/favicon.ico') {
        try {
            const img = readFileSync(favicon);
            res.writeHead(200, { 'Content-Type': 'image/png' });
            return res.end(img);
        } catch (err) {
            res.writeHead(404);
            return res.end();
        }
    }
    // ------------------------------

    if (req.url.startsWith('/image/')) {
        try {
            const parts = req.url.split('/');
            const width = parseInt(parts[2]);
            const height = parseInt(parts[3]);

            if (!isNaN(width) && !isNaN(height)) {
                const buffer = await sharp(favicon)
                    .resize(width, height, { fit: 'fill' })
                    .toBuffer();

                res.writeHead(200, { 'Content-Type': 'image/png' });
                res.end(buffer);
                return;
            }
        } catch (err) {
            console.error(err);
            res.writeHead(500);
            return res.end('Error processing image');
        }
    }
});

server.listen(3000, '127.0.0.1', () => {
    console.log('Listening on http://127.0.0.1:3000');
});