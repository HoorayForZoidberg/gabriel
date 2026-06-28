import type { CultureSeed } from "./types";

export const norse: CultureSeed = {
  name: "Norse",
  slug: "norse",
  questions: [
    { text: "Who is the Allfather and chief of the Norse gods?", options: ["Thor", "Odin", "Loki", "Freyr"], correctIndex: 1, difficulty: "easy" },
    { text: "Which god of thunder wields a mighty hammer?", options: ["Odin", "Tyr", "Thor", "Baldr"], correctIndex: 2, difficulty: "easy" },
    { text: "Who is the shape-shifting trickster god?", options: ["Loki", "Heimdall", "Njord", "Vidar"], correctIndex: 0, difficulty: "easy" },
    { text: "What is the name of the great world tree?", options: ["Bifrost", "Yggdrasil", "Valhalla", "Midgard"], correctIndex: 1, difficulty: "medium" },
    { text: "In which hall do slain warriors feast with Odin?", options: ["Folkvangr", "Asgard", "Valhalla", "Helheim"], correctIndex: 2, difficulty: "medium" },
    { text: "What is the name of Thor's hammer?", options: ["Gungnir", "Mjolnir", "Gram", "Laevateinn"], correctIndex: 1, difficulty: "easy" },
    { text: "Who is the goddess of love, beauty, and fertility?", options: ["Frigg", "Freya", "Sif", "Idun"], correctIndex: 1, difficulty: "medium" },
    { text: "What is the rainbow bridge connecting Asgard to Midgard?", options: ["Bifrost", "Gjallarbru", "Naglfar", "Gleipnir"], correctIndex: 0, difficulty: "medium" },
    { text: "What is the prophesied final battle and end of the world?", options: ["Fimbulwinter", "Ragnarok", "Surtr", "Vanaheim"], correctIndex: 1, difficulty: "medium" },
    { text: "Which monstrous wolf is fated to devour Odin at Ragnarok?", options: ["Fenrir", "Garm", "Skoll", "Hati"], correctIndex: 0, difficulty: "hard" },
    { text: "Odin sacrificed an eye at whose well to gain wisdom?", options: ["Mimir's", "Urd's", "Hvergelmir", "Hel's"], correctIndex: 0, difficulty: "hard" },
    { text: "What is the name of the serpent encircling the world?", options: ["Nidhogg", "Jormungandr", "Fafnir", "Lindworm"], correctIndex: 1, difficulty: "medium" },
    { text: "How many ravens does Odin keep as informants?", options: ["One", "Two", "Three", "Four"], correctIndex: 1, difficulty: "medium" },
    { text: "Who is the ever-watchful guardian of the Bifrost bridge?", options: ["Tyr", "Heimdall", "Vidar", "Forseti"], correctIndex: 1, difficulty: "hard" },
    { text: "Which realm is home to humankind?", options: ["Asgard", "Midgard", "Jotunheim", "Alfheim"], correctIndex: 1, difficulty: "medium" },
  ],
};
