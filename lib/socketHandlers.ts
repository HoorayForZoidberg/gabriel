import type { Server, Socket } from "socket.io";
import type {
  ClientToServerEvents,
  PublicQuestion,
  ServerToClientEvents,
} from "./types";
import {
  QUESTION_TIME_MS,
  REVEAL_TIME_MS,
  roomStore,
  type Room,
} from "./gameManager";
import { getRandomQuestions } from "./questions";
import { prisma } from "./prisma";

type IO = Server<ClientToServerEvents, ServerToClientEvents>;
type Sock = Socket<ClientToServerEvents, ServerToClientEvents>;

const MIN_QUESTIONS = 5;
const MAX_QUESTIONS = 15;

function clamp(n: number, lo: number, hi: number): number {
  if (!Number.isFinite(n)) return lo;
  return Math.max(lo, Math.min(hi, Math.round(n)));
}

export function registerGameHandlers(io: IO) {
  io.on("connection", (socket: Sock) => {
    socket.on("host:create", async ({ name, cultureSlug, questionCount, locale }, cb) => {
      try {
        const hostName = (name || "").trim();
        if (!hostName) return cb({ ok: false, error: "Please enter a name." });

        const count = clamp(questionCount, MIN_QUESTIONS, MAX_QUESTIONS);
        const data = await getRandomQuestions(cultureSlug, count, locale ?? "en");
        if (!data || data.questions.length === 0) {
          return cb({ ok: false, error: "That mythology has no questions yet." });
        }

        const room = roomStore.createRoom({
          hostId: socket.id,
          hostName,
          cultureId: data.culture.id,
          cultureName: data.culture.name,
          cultureSlug: data.culture.slug,
          questionCount: data.questions.length,
        });
        room.questions = data.questions.map((q) => ({
          text: q.text,
          options: q.options,
          correctIndex: q.correctIndex,
        }));

        socket.join(room.code);
        cb({ ok: true, roomCode: room.code, lobby: roomStore.lobbyState(room) });
        io.to(room.code).emit("lobby:update", roomStore.lobbyState(room));
      } catch (err) {
        console.error("host:create failed", err);
        cb({ ok: false, error: "Something went wrong creating the room." });
      }
    });

    socket.on("player:join", ({ roomCode, name }, cb) => {
      const { room, error } = roomStore.joinRoom(roomCode || "", socket.id, name || "");
      if (error || !room) {
        return cb({ ok: false, error: error || "Could not join the room." });
      }
      socket.join(room.code);
      cb({ ok: true, lobby: roomStore.lobbyState(room) });
      io.to(room.code).emit("lobby:update", roomStore.lobbyState(room));
    });

    socket.on("host:start", ({ roomCode }) => {
      const room = roomStore.getRoom(roomCode);
      if (!room) return;
      if (room.hostId !== socket.id) {
        socket.emit("game:error", { message: "Only the host can start the game." });
        return;
      }
      if (room.status !== "lobby" || room.questions.length === 0) return;
      runQuestion(io, room);
    });

    socket.on("player:answer", ({ roomCode, optionIndex }) => {
      const room = roomStore.getRoom(roomCode);
      if (!room) return;
      const accepted = roomStore.recordAnswer(room, socket.id, optionIndex);
      if (accepted && roomStore.allAnswered(room)) finishQuestion(io, room);
    });

    socket.on("disconnect", () => {
      const room = roomStore.removePlayer(socket.id);
      if (!room) return;
      io.to(room.code).emit("lobby:update", roomStore.lobbyState(room));
      if (room.status === "playing" && roomStore.allAnswered(room)) {
        finishQuestion(io, room);
      }
    });
  });
}

function runQuestion(io: IO, room: Room) {
  roomStore.beginQuestion(room);
  const q = room.questions[room.currentIndex];
  const payload: PublicQuestion = {
    index: room.currentIndex,
    total: room.questions.length,
    text: q.text,
    options: q.options,
    endsAt: room.questionStartedAt + QUESTION_TIME_MS,
    timeLimitMs: QUESTION_TIME_MS,
  };
  io.to(room.code).emit("game:question", payload);
  room.timer = setTimeout(() => finishQuestion(io, room), QUESTION_TIME_MS);
}

function finishQuestion(io: IO, room: Room) {
  if (room.status !== "playing") return; // guard: timer + all-answered can both fire
  if (room.timer) {
    clearTimeout(room.timer);
    room.timer = undefined;
  }
  const q = room.questions[room.currentIndex];
  const scoreboard = roomStore.scoreQuestion(room); // also flips status -> "reveal"
  io.to(room.code).emit("game:reveal", { correctIndex: q.correctIndex, scoreboard });

  room.timer = setTimeout(() => {
    room.currentIndex++;
    if (room.currentIndex >= room.questions.length) {
      void endGame(io, room);
    } else {
      runQuestion(io, room);
    }
  }, REVEAL_TIME_MS);
}

async function endGame(io: IO, room: Room) {
  room.status = "over";
  const scoreboard = roomStore.scoreboard(room);
  io.to(room.code).emit("game:over", { scoreboard });

  try {
    if (scoreboard.length) {
      await prisma.gameResult.createMany({
        data: scoreboard.map((p) => ({
          displayName: p.name,
          cultureId: room.cultureId,
          score: p.score,
          mode: "multi",
        })),
      });
    }
  } catch (err) {
    console.error("Failed to persist multiplayer results", err);
  }

  // Free the room a minute later so a final scoreboard can linger.
  setTimeout(() => roomStore.deleteRoom(room.code), 60_000);
}
