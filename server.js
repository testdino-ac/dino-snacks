import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml' };
const port = process.env.PORT || 3000;

createServer(async (req, res) => {
  const path = normalize(new URL(req.url, 'http://localhost').pathname);
  const file = path === '/' ? 'index.html' : path;
  try {
    const body = await readFile(join(import.meta.dirname, 'src', file));
    res.writeHead(200, { 'Content-Type': types[extname(file)] ?? 'text/plain' }).end(body);
  } catch {
    res.writeHead(404).end('Not found');
  }
}).listen(port, () => console.log(`Dino Snacks is open on http://localhost:${port}`));
