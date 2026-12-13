import { WebSocketServer, WebSocket } from "ws";

const wss = new WebSocketServer({ port: 8080 });

// CREATE EVENT
wss.on("connection", (socket, request) => {
  // CLIENT IP ADDRESS
  const ip = request.socket.remoteAddress;

  socket.on("message", (rawData) => {
    const message = rawData.toString();

    console.log("Client Message:", message);

    for (const client of wss.clients) {
      // CONNECTION TYPES
      // --------------------------------------------------------
      // 0: CONNECTING
      // 1: OPEN (The only state where you can safely send messages)
      // 2: CLOSING
      // 3: CLOSED
      // --------------------------------------------------------
      if (client.readyState === WebSocket.OPEN) {
        client.send(`Server Broadcast: ${message}`);
      }
    }
  });

  socket.on("error", (error) => {
    console.log(`Error: ${error.message}`);
    console.log(`IP Address: ${ip}`);
  });

  socket.on("close", () => {
    console.log('Client disconnected');
  });
});

console.log("Web Socket Server is running on: ws://localhost:8080");
