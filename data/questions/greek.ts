import type { CultureSeed } from "./types";

export const greek: CultureSeed = {
  name: "Greek",
  slug: "greek",
  questions: [
    { text: "Who is the king of the Greek gods?", options: ["Poseidon", "Zeus", "Apollo", "Hades"], correctIndex: 1, difficulty: "easy" },
    { text: "Which goddess is the patron of wisdom and war strategy?", options: ["Aphrodite", "Hera", "Athena", "Artemis"], correctIndex: 2, difficulty: "easy" },
    { text: "Who rules the sea and wields a trident?", options: ["Poseidon", "Zeus", "Ares", "Hermes"], correctIndex: 0, difficulty: "easy" },
    { text: "Which hero beheaded the gorgon Medusa?", options: ["Achilles", "Theseus", "Perseus", "Heracles"], correctIndex: 2, difficulty: "medium" },
    { text: "Who is the ruler of the underworld?", options: ["Charon", "Hades", "Cerberus", "Cronus"], correctIndex: 1, difficulty: "easy" },
    { text: "Which messenger god wears winged sandals?", options: ["Apollo", "Hephaestus", "Dionysus", "Hermes"], correctIndex: 3, difficulty: "medium" },
    { text: "On which island was the Labyrinth of the Minotaur built?", options: ["Crete", "Delos", "Rhodes", "Naxos"], correctIndex: 0, difficulty: "medium" },
    { text: "Who fell to his death after flying too close to the sun?", options: ["Daedalus", "Icarus", "Jason", "Bellerophon"], correctIndex: 1, difficulty: "medium" },
    { text: "Who is the goddess of love and beauty?", options: ["Demeter", "Hestia", "Aphrodite", "Persephone"], correctIndex: 2, difficulty: "easy" },
    { text: "Who led the Argonauts in the quest for the Golden Fleece?", options: ["Odysseus", "Jason", "Perseus", "Heracles"], correctIndex: 1, difficulty: "medium" },
    { text: "How many labors did Heracles famously complete?", options: ["Ten", "Twelve", "Seven", "Nine"], correctIndex: 1, difficulty: "medium" },
    { text: "Who opened the jar that released all evils into the world?", options: ["Helen", "Medea", "Cassandra", "Pandora"], correctIndex: 3, difficulty: "medium" },
    { text: "Who is the god of wine and revelry?", options: ["Apollo", "Pan", "Dionysus", "Eros"], correctIndex: 2, difficulty: "easy" },
    { text: "The famous Oracle of Delphi was sacred to which god?", options: ["Zeus", "Apollo", "Hermes", "Ares"], correctIndex: 1, difficulty: "hard" },
    { text: "Whose touch turned everything to gold?", options: ["King Minos", "Tantalus", "King Midas", "Sisyphus"], correctIndex: 2, difficulty: "medium" },
  ],
};
