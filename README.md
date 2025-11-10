
# Chat App System Design Exploration

This repository is an exploration of a chat application system design. It includes a simple chat interface, a backend server, and offline storage support through IndexedDB.

## System Architecture

The application consists of three main layers:

1. **UI Layer:**
   - Built using React, the UI layer displays chat messages and user information.
   - It interacts with the controller layer to send and receive data.

2. **Controller Layer:**
   - Acts as an intermediary to handle data flow between the UI and backend.
   - Manages data retrieval and storage in IndexedDB for offline usage.
   - Utilizes functions like `getChats`, `getUsers`, and `getMessages`.

3. **Backend Server:**
   - A Node.js server using Express and WebSocket.
   - Provides endpoints for sending messages and health checks.
   - WebSockets are used for real-time communication.

## Backend Server

A backend server is included in the same application to handle real-time communications and REST API calls. A simple example of using the server with `curl` is shown below:

```bash
curl -X POST http://localhost:4000/message \
   -H "Content-Type: application/json" \
   -d '{"type": "chat_message", "payload": {"chatId": "1", "content": "Hello", "userId": "0"}}'
```

This command sends a chat message to the server, which broadcasts it to all connected WebSocket clients.

## Conclusion

This repository demonstrates a system design of a chat application with a focus on seamless interaction between the front-end, controller layer, and backend, along with offline support via IndexedDB.


