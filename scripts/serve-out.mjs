// Serve a página pronta de `out/`, só neste computador. Uso: node scripts/serve-out.mjs [porta]
import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "../out");
const port = Number(process.argv[2] ?? 3000);
const types = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml",
  ".webp": "image/webp", ".mp3": "audio/mpeg", ".png": "image/png", ".ico": "image/x-icon", ".txt": "text/plain; charset=utf-8", ".json": "application/json", ".xml": "application/xml",
};

if (!existsSync(root)) throw new Error("Rode `pnpm build` antes: a pasta out/ não existe.");

createServer((request, response) => {
  const { pathname } = new URL(request.url ?? "/", "http://localhost");
  const wanted = path.join(root, decodeURIComponent(pathname));
  const found = [wanted, `${wanted}.html`, path.join(wanted, "index.html")].find((file) => file.startsWith(root) && existsSync(file) && statSync(file).isFile());
  const file = found ?? path.join(root, "404.html");
  const headers = { "Content-Type": types[path.extname(file)] ?? "application/octet-stream", "Accept-Ranges": "bytes" };
  // O navegador pede a música em pedaços para poder avançar e voltar nela.
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.range ?? "");
  const last = statSync(file).size - 1;
  const start = Number(range?.[1] ?? 0);
  const end = Math.min(range?.[2] ? Number(range[2]) : last, last);
  if (found && range && start <= end) {
    response.writeHead(206, { ...headers, "Content-Range": `bytes ${start}-${end}/${last + 1}`, "Content-Length": end - start + 1 });
    createReadStream(file, { start, end }).pipe(response);
    return;
  }
  response.writeHead(found ? 200 : 404, { ...headers, "Content-Length": last + 1 });
  createReadStream(file).pipe(response);
}).listen(port, "127.0.0.1", () => console.log(`http://localhost:${port}`));
