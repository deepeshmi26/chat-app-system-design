// Simple Node.js server with:
// 1) WebSocket that the UI can listen to
// 2) POST /message that broadcasts payloads to all connected websocket clients

const http = require("http");
const express = require("express");
const cors = require("cors");
const { WebSocketServer } = require("ws");

const PORT = process.env.PORT || 4000;
const WS_PATH = process.env.WS_PATH || "/ws";

const app = express();
app.use(cors());
app.use(express.json());

// Create HTTP server and bind Express
const server = http.createServer(app);

// Create WebSocket server
const wss = new WebSocketServer({ server, path: WS_PATH });

function broadcastJson(data) {
  const message = JSON.stringify(data);
  wss.clients.forEach((client) => {
    if (client.readyState === 1) {
      client.send(message);
    }
  });
}

wss.on("connection", (ws) => {
  ws.send(
    JSON.stringify({
      type: "connected",
      payload: { message: "WebSocket connected" },
    })
  );
});

// POST endpoint to broadcast a message to all websocket clients
// Example body:
// {
//   "type": "chat_message",
//   "payload": { "chatId": "1", "content": "Hello", "userId": "0", "timestamp": "..." }
// }
app.post("/message", (req, res) => {
  const { type = "chat_message", payload = {} } = req.body || {};

  // Add server timestamp if not present
  if (!payload.timestamp) {
    payload.timestamp = new Date().toISOString();
  }

  broadcastJson({ type, payload });
  res.status(202).json({ ok: true });
});

// Health check
app.get("/health", (_req, res) => res.json({ ok: true }));

server.listen(PORT, () => {
  console.log(`HTTP server listening on http://localhost:${PORT}`);
  console.log(`WebSocket available at ws://localhost:${PORT}${WS_PATH}`);
});
