// Shared contract between the Socket.IO server and the browser client.

export type RoomStatus = "lobby" | "playing" | "reveal" | "over";

export interface LobbyPlayer {
  id: string;
  name: string;
}

export interface LobbyState {
  roomCode: string;
  cultureName: string;
  questionCount: number;
  hostId: string;
  players: LobbyPlayer[];
  status: RoomStatus;
}

/** A question as sent to clients — never includes the correct answer. */
export interface PublicQuestion {
  index: number; // 0-based
  total: number;
  text: string;
  options: string[];
  endsAt: number; // epoch ms when answering closes
  timeLimitMs: number;
}

export interface ScoreEntry {
  id: string;
  name: string;
  score: number; // cumulative
  lastPoints: number; // points earned on the question just revealed
  correct: boolean; // whether they got the last question right
}

export interface RevealPayload {
  correctIndex: number;
  scoreboard: ScoreEntry[];
}

export interface GameOverPayload {
  scoreboard: ScoreEntry[];
}

// ---- Acknowledgement responses for client->server calls ----

export type CreateResponse =
  | { ok: true; roomCode: string; lobby: LobbyState }
  | { ok: false; error: string };

export type JoinResponse =
  | { ok: true; lobby: LobbyState }
  | { ok: false; error: string };

// ---- Event name <-> payload maps (handy for typed sockets) ----

export interface ServerToClientEvents {
  "lobby:update": (state: LobbyState) => void;
  "game:question": (q: PublicQuestion) => void;
  "game:reveal": (payload: RevealPayload) => void;
  "game:over": (payload: GameOverPayload) => void;
  "game:error": (payload: { message: string }) => void;
}

export interface ClientToServerEvents {
  "host:create": (
    args: {
      name: string;
      cultureSlug: string;
      questionCount: number;
      /** Host's UI language; the whole room's questions use it. */
      locale?: "en" | "fr" | "es";
    },
    cb: (res: CreateResponse) => void,
  ) => void;
  "player:join": (
    args: { roomCode: string; name: string },
    cb: (res: JoinResponse) => void,
  ) => void;
  "host:start": (args: { roomCode: string }) => void;
  "player:answer": (args: { roomCode: string; optionIndex: number }) => void;
}
