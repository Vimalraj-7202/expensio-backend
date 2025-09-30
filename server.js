import './src/config/config.js';
import app from './app.js';
import ConnectDB from './src/config/db.config.js';
import http from 'http';
import { initSocket } from './src/utils/Socket.js';

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:3000";

ConnectDB();

const server = http.createServer(app);
initSocket(server, CLIENT_URL);

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
