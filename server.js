// server.js
const WebSocket = require('ws');

// Create a WebSocket server on port 8080
const wss = new WebSocket.Server({ port: 8080 });

console.log("✅ Server B running on ws://localhost:8080");

wss.on('connection', ws => {
  console.log("🔗 Flutter connected");

  // Simulate data from Server A
  setInterval(() => {
    const data = {
      message: "Live data from Server A",
      timestamp: new Date().toISOString()
    };
    ws.send(JSON.stringify(data));
  }, 2000);

  ws.on('close', () => {
    console.log("❌ Flutter disconnected");
  });
});