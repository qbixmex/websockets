const statusElement = document.getElementById("status");
const form = document.getElementById("message-form");
const input = document.getElementById("message-input");
const log = document.getElementById("log");

const urlAddress = "ws://localhost:8080";

// 1. Initiate handshake
const socket = new WebSocket(urlAddress);

// 2. Event Listeners (The WebSocket Lifecycle)
socket.addEventListener('open', () => {
  statusElement.textContent = `CONNECTED: ${urlAddress}`;
  statusElement.classList.remove("status-off");
  statusElement.classList.add("status-on");

  appendLog("[SYSTEM]", "Tunnel Established.")
});

socket.addEventListener('close', () => {
  statusElement.textContent = "DISCONNECTED";
  statusElement.classList.remove("status-on");
  statusElement.classList.add("status-off");

  appendLog("[SYSTEM]", "Tunnel Collapsed.")
});

socket.addEventListener('message', (event) => {
  // This is where the broadcast from OTHER clients appears
  appendLog("[RECEIVED]", event.data);
});

// 3. Sending Data
form.addEventListener("submit", (event) => {
  event.preventDefault();

  // SENIOR CHECK: Don't try to send if the socket is dead
  if (socket.readyState !== WebSocket.OPEN) {
    appendLog("[ERROR]:", "No active tunnel found !");
  }

  const message = input.value.trim();

  socket.send(message);

  // Sending raw text through the tunnel
  appendLog("[SENT]:", message);

  input.value = "";
});

/**
 * Utility Log
 * @param {string} label The message label
 * @param {string} message The message content
 */
function appendLog(label, message) {
  const currentDate = new Date();

  let entry = '';

  entry += "[" + currentDate.toLocaleDateString() + " ";
  entry += currentDate.toLocaleTimeString() + "]\n";
  entry += message + " ";
  entry += label;
  entry += "\n" + "-".repeat(50) + "\n";

  // Prepend for fast reading
  log.textContent = entry + log.textContent;
};