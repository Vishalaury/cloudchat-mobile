import { io } from "socket.io-client";

// IMPORTANT: Replace with your server
const URL = "https://real-time-chat-backend-2-dw7c.onrender.com";

export const socket = io(URL, {
  autoConnect: false,
  transports: ["websocket"],
});

export function connectWithToken(token) {
  socket.auth = { token };
  socket.connect();
}
