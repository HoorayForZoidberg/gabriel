import { io, type Socket } from "socket.io-client";
import type { ClientToServerEvents, ServerToClientEvents } from "./types";

// socket.io-client's Socket is typed as Socket<ListenEvents, EmitEvents>.
export type GameSocket = Socket<ServerToClientEvents, ClientToServerEvents>;

let socket: GameSocket | null = null;

/** One shared connection to the game server for the whole browser tab. */
export function getSocket(): GameSocket {
  if (!socket) {
    socket = io({ autoConnect: true });
  }
  return socket;
}
