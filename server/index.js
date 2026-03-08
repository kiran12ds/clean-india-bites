import http from "http";
import { readFile, writeFile } from "fs/promises";
import { existsSync } from "fs";
import { dirname, join } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DATA_PATH = join(__dirname, "posts.json");
const PORT = process.env.PORT || 5174;

async function readPosts() {
  if (!existsSync(DATA_PATH)) {
    return [];
  }
  const raw = await readFile(DATA_PATH, "utf-8");
  if (!raw.trim()) {
    return [];
  }
  return JSON.parse(raw);
}

async function writePosts(posts) {
  await writeFile(DATA_PATH, JSON.stringify(posts, null, 2));
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end(JSON.stringify(payload));
}

function sendEmpty(res, status) {
  res.writeHead(status, {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
  });
  res.end();
}

const server = http.createServer(async (req, res) => {
  const { method, url } = req;

  if (method === "OPTIONS") {
    sendEmpty(res, 204);
    return;
  }

  if (url === "/api/posts" && method === "GET") {
    try {
      const posts = await readPosts();
      const sorted = posts.slice().sort((a, b) => b.createdAt - a.createdAt);
      sendJson(res, 200, { posts: sorted });
    } catch (err) {
      sendJson(res, 500, { error: "Failed to load posts." });
    }
    return;
  }

  if (url === "/api/posts" && method === "POST") {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
    });
    req.on("end", async () => {
      try {
        const payload = JSON.parse(body || "{}");
        const title = String(payload.title || "").trim();
        const content = String(payload.content || "").trim();
        if (!title || !content) {
          sendJson(res, 400, { error: "Title and content are required." });
          return;
        }
        const posts = await readPosts();
        const newPost = {
          id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
          title,
          content,
          createdAt: Date.now(),
        };
        posts.push(newPost);
        await writePosts(posts);
        sendJson(res, 201, { post: newPost });
      } catch (err) {
        sendJson(res, 500, { error: "Failed to save post." });
      }
    });
    return;
  }

  sendJson(res, 404, { error: "Not found." });
});

server.listen(PORT, () => {
  console.log(`Blog API listening on http://localhost:${PORT}`);
});
