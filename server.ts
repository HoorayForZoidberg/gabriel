import "dotenv/config";
import { createServer } from "node:http";
import next from "next";
import { Server as IOServer } from "socket.io";
import type { ClientToServerEvents, ServerToClientEvents } from "./lib/types";
import { registerGameHandlers } from "./lib/socketHandlers";

const dev = process.env.NODE_ENV !== "production";
const port = parseInt(process.env.PORT || "3000", 10);

const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => handle(req, res));

  const io = new IOServer<ClientToServerEvents, ServerToClientEvents>(httpServer, {
    // Same-origin in production; permissive in dev for convenience.
    cors: dev ? { origin: true } : undefined,
  });
  registerGameHandlers(io);

  httpServer.listen(port, () => {
    console.log(`> Gabriel ready on http://localhost:${port} (dev=${dev})`);
  });
});
