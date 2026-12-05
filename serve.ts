// serve.ts — preview SHIFTWORD on your own machine.
//
// One job: serve game/ as plain static files on localhost, so the game can
// be opened in a browser without any install. Node 22, standard library
// only. Usage: node serve.ts [port] (default 8080), then open
// http://localhost:8080/ — or http://localhost:8080/?shot=play for a live
// round straight away.

import { createServer } from "node:http";
import { readFileSync } from "node:fs";
import { extname, join, normalize, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const gameDir = resolve(join(fileURLToPath(new URL(".", import.meta.url)), "game"));
const port = Number(process.argv[2] || 8080);

const CONTENT_TYPES: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".json": "application/json; charset=utf-8",
};

const server = createServer((req, res) => {
  const rawPath = decodeURIComponent((req.url || "/").split("?")[0] || "/");
  const relPath = rawPath === "/" ? "index.html" : rawPath.replace(/^\//, "");
  const filePath = resolve(join(gameDir, normalize(relPath)));
  if (!filePath.startsWith(gameDir + "/") && filePath !== gameDir) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const body = readFileSync(filePath);
    res.writeHead(200, { "Content-Type": CONTENT_TYPES[extname(filePath)] || "application/octet-stream" });
    res.end(body);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(port, () => {
  console.log("SHIFTWORD preview at http://localhost:" + port + "/");
});
