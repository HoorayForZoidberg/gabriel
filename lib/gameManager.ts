import type { LobbyPlayer, LobbyState, RoomStatus, ScoreEntry } from "./types";

export const QUESTION_TIME_MS = 15_000;
export const REVEAL_TIME_MS = 4_500;
export const BASE_POINTS = 1000;
const ROOM_CODE_LENGTH = 4;
const ROOM_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"; // no easily-confused chars

export interface RoomQuestion {
  text: string;
  options: string[]; // already shuffled
  correctIndex: number;
}

export interface Player {
  id: string;
  name: string;
  score: number;
  lastPoints: number;
  lastCorrect: boolean;
}

export interface Room {
  code: string;
  hostId: string;
  cultureId: number;
  cultureName: string;
  cultureSlug: string;
  questionCount: number;
  players: Map<string, Player>;
  status: RoomStatus;
  questions: RoomQuestion[];
  currentIndex: number;
  questionStartedAt: number;
  answers: Map<string, { optionIndex: number; answeredAt: number }>;
  timer?: NodeJS.Timeout;
}

/**
 * In-memory store of live game rooms. Holds no timers or IO — the socket layer
 * drives the question loop and calls these pure-ish state transitions.
 */
export class RoomStore {
  private rooms = new Map<string, Room>();

  getRoom(code: string): Room | undefined {
    return this.rooms.get(code.toUpperCase());
  }

  private generateCode(): string {
    let code = "";
    do {
      code = Array.from(
        { length: ROOM_CODE_LENGTH },
        () => ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)],
      ).join("");
    } while (this.rooms.has(code));
    return code;
  }

  createRoom(args: {
    hostId: string;
    hostName: string;
    cultureId: number;
    cultureName: string;
    cultureSlug: string;
    questionCount: number;
  }): Room {
    const code = this.generateCode();
    const room: Room = {
      code,
      hostId: args.hostId,
      cultureId: args.cultureId,
      cultureName: args.cultureName,
      cultureSlug: args.cultureSlug,
      questionCount: args.questionCount,
      players: new Map(),
      status: "lobby",
      questions: [],
      currentIndex: 0,
      questionStartedAt: 0,
      answers: new Map(),
    };
    room.players.set(args.hostId, {
      id: args.hostId,
      name: args.hostName,
      score: 0,
      lastPoints: 0,
      lastCorrect: false,
    });
    this.rooms.set(code, room);
    return room;
  }

  /** Add a player to a lobby. Returns an error string if it can't be done. */
  joinRoom(code: string, playerId: string, name: string): { room?: Room; error?: string } {
    const room = this.getRoom(code);
    if (!room) return { error: "Room not found." };
    if (room.status !== "lobby") return { error: "That game has already started." };
    const trimmed = name.trim();
    if (!trimmed) return { error: "Please enter a name." };
    const nameTaken = [...room.players.values()].some(
      (p) => p.name.toLowerCase() === trimmed.toLowerCase(),
    );
    if (nameTaken) return { error: "That name is already taken in this room." };
    room.players.set(playerId, {
      id: playerId,
      name: trimmed,
      score: 0,
      lastPoints: 0,
      lastCorrect: false,
    });
    return { room };
  }

  /** Remove a player from whatever room they're in. Returns the affected room. */
  removePlayer(playerId: string): Room | undefined {
    for (const room of this.rooms.values()) {
      if (!room.players.has(playerId)) continue;
      room.players.delete(playerId);
      room.answers.delete(playerId);
      if (room.players.size === 0) {
        if (room.timer) clearTimeout(room.timer);
        this.rooms.delete(room.code);
        return undefined;
      }
      // Reassign host if the host left.
      if (room.hostId === playerId) {
        room.hostId = room.players.keys().next().value as string;
      }
      return room;
    }
    return undefined;
  }

  deleteRoom(code: string) {
    const room = this.getRoom(code);
    if (room?.timer) clearTimeout(room.timer);
    this.rooms.delete(code.toUpperCase());
  }

  beginQuestion(room: Room) {
    room.status = "playing";
    room.answers.clear();
    room.questionStartedAt = Date.now();
    for (const p of room.players.values()) {
      p.lastPoints = 0;
      p.lastCorrect = false;
    }
  }

  recordAnswer(room: Room, playerId: string, optionIndex: number): boolean {
    if (room.status !== "playing") return false;
    if (!room.players.has(playerId)) return false;
    if (room.answers.has(playerId)) return false; // first answer counts
    room.answers.set(playerId, { optionIndex, answeredAt: Date.now() });
    return true;
  }

  allAnswered(room: Room): boolean {
    return room.answers.size >= room.players.size;
  }

  /** Score the current question, update cumulative scores, return per-player results. */
  scoreQuestion(room: Room): ScoreEntry[] {
    const q = room.questions[room.currentIndex];
    for (const player of room.players.values()) {
      const answer = room.answers.get(player.id);
      const correct = !!answer && answer.optionIndex === q.correctIndex;
      let points = 0;
      if (correct && answer) {
        const elapsed = answer.answeredAt - room.questionStartedAt;
        const frac = Math.min(1, Math.max(0, elapsed / QUESTION_TIME_MS));
        points = Math.round(BASE_POINTS * (1 - 0.5 * frac));
      }
      player.lastPoints = points;
      player.lastCorrect = correct;
      player.score += points;
    }
    room.status = "reveal";
    return this.scoreboard(room);
  }

  /** Cumulative scoreboard, sorted high to low. */
  scoreboard(room: Room): ScoreEntry[] {
    return [...room.players.values()]
      .map((p) => ({
        id: p.id,
        name: p.name,
        score: p.score,
        lastPoints: p.lastPoints,
        correct: p.lastCorrect,
      }))
      .sort((a, b) => b.score - a.score);
  }

  lobbyState(room: Room): LobbyState {
    const players: LobbyPlayer[] = [...room.players.values()].map((p) => ({
      id: p.id,
      name: p.name,
    }));
    return {
      roomCode: room.code,
      cultureName: room.cultureName,
      questionCount: room.questionCount,
      hostId: room.hostId,
      players,
      status: room.status,
    };
  }
}

// One shared store for the process (single web dyno).
export const roomStore = new RoomStore();
