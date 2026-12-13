// tools/preview-server.mjs — 本機預覽用的靜態伺服器（開發工具，不屬於網站本身）
// 用法：雙擊專案根目錄的「預覽網站.cmd」，或執行 node tools/preview-server.mjs [port]
// 只用 Node.js 內建模組，不需要 npm install。
//
// 為什麼需要它：直接雙擊 index.html 會用 file:// 開啟，瀏覽器的安全限制會擋住
// sandbox iframe 裡的 Demo（飲料工具、Boom 會空白或出現 Unmatched Route）。
// 透過 http://127.0.0.1 瀏覽就和部署後的網站行為一致。
//
// 安全設計：
// - 只綁定 127.0.0.1，同一個網路的其他裝置連不進來。
// - 只提供網站用得到的檔案（白名單），原始素材（CV.pdf、Cases.docx、PN_Dashboard/、各 App 原始碼資料夾）一律 404。

import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { exec } from "node:child_process";

const ROOT = resolve(fileURLToPath(new URL("..", import.meta.url)));
const HOST = "127.0.0.1";
const START_PORT = Number(process.argv[2]) || 8080;

// 網站對外公開的檔案與資料夾（與 AGENTS.md 1.1 的允許清單一致）
const ALLOWED_FILES = new Set(["index.html", "style.css", "app.js", "resume-data.js", "favicon.ico", "favicon.svg"]);
const ALLOWED_DIRS = ["assets", "demos"];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".ico": "image/x-icon",
  ".pdf": "application/pdf",
  ".woff": "font/woff",
  ".woff2": "font/woff2",
  ".ttf": "font/ttf",
  ".txt": "text/plain; charset=utf-8",
  ".map": "application/json; charset=utf-8",
  ".xlsx": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
};

function isAllowed(relPath) {
  const parts = relPath.split("/").filter(Boolean);
  if (parts.length === 0) return true; // 根目錄 → index.html
  if (parts.some((p) => p.startsWith("."))) return false; // 隱藏檔
  if (parts.length === 1) return ALLOWED_FILES.has(parts[0]);
  return ALLOWED_DIRS.includes(parts[0]);
}

async function resolveFile(urlPath) {
  let rel;
  try {
    rel = decodeURIComponent(urlPath.split("?")[0].split("#")[0]);
  } catch {
    return null;
  }
  if (!isAllowed(rel)) return null;
  const full = normalize(join(ROOT, rel));
  if (full !== ROOT && !full.startsWith(ROOT + sep)) return null; // 防止 ../ 跳出專案
  try {
    const info = await stat(full);
    if (info.isDirectory()) {
      const index = join(full, "index.html");
      return (await stat(index)).isFile() ? index : null;
    }
    return info.isFile() ? full : null;
  } catch {
    return null;
  }
}

const server = createServer(async (req, res) => {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.writeHead(405).end();
    return;
  }
  const file = await resolveFile(req.url || "/");
  if (!file) {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("404 Not Found");
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, {
      "Content-Type": MIME[extname(file).toLowerCase()] || "application/octet-stream",
      "Cache-Control": "no-store", // 改完檔案重新整理就看得到
      // sandbox iframe 的來源是 null，Demo 的資源需要允許跨來源讀取
      "Access-Control-Allow-Origin": "*"
    });
    res.end(req.method === "HEAD" ? undefined : body);
  } catch {
    res.writeHead(500).end();
  }
});

function listen(port, triesLeft) {
  server.once("error", (err) => {
    if (err.code === "EADDRINUSE" && triesLeft > 0) listen(port + 1, triesLeft - 1);
    else {
      console.error("無法啟動預覽伺服器：", err.message);
      process.exit(1);
    }
  });
  server.listen(port, HOST, () => {
    const url = `http://${HOST}:${port}/`;
    console.log("");
    console.log("  作品集本機預覽已啟動： " + url);
    console.log("  關閉這個視窗（或按 Ctrl + C）就會停止。");
    console.log("");
    if (!process.env.NO_OPEN) {
      const cmd = process.platform === "win32" ? `start "" "${url}"` : process.platform === "darwin" ? `open "${url}"` : `xdg-open "${url}"`;
      exec(cmd);
    }
  });
}

listen(START_PORT, 20);
