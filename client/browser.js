// Note: Some browsers does not allow to paste code.
// If this is your case, just put at top:
"allow pasting";

// Paste this code to browser console.
const socket = new WebSocket('ws://localhost:8080');

socket.onmessage = (event) => {
  console.log(`Message from server: ${event.data}`);
};

socket.onopen = () => {
  socket.send("Hello from Chrome console");
};
