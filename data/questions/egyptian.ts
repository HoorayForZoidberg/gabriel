import type { CultureSeed } from "./types";

export const egyptian: CultureSeed = {
  name: "Egyptian",
  slug: "egyptian",
  questions: [
    { text: "Which green-skinned god rules the underworld and the dead?", options: ["Ra", "Osiris", "Set", "Horus"], correctIndex: 1, difficulty: "medium" },
    { text: "Who is the supreme sun god of Egypt?", options: ["Ra", "Anubis", "Thoth", "Geb"], correctIndex: 0, difficulty: "easy" },
    { text: "Which jackal-headed god presides over mummification?", options: ["Horus", "Anubis", "Sobek", "Khnum"], correctIndex: 1, difficulty: "easy" },
    { text: "Which goddess of magic is the wife of Osiris?", options: ["Hathor", "Isis", "Nephthys", "Bastet"], correctIndex: 1, difficulty: "medium" },
    { text: "Which falcon-headed god is the son of Osiris and Isis?", options: ["Set", "Horus", "Thoth", "Ptah"], correctIndex: 1, difficulty: "medium" },
    { text: "Which god of chaos murdered his brother Osiris?", options: ["Set", "Anubis", "Apep", "Sobek"], correctIndex: 0, difficulty: "medium" },
    { text: "Which ibis-headed god is the patron of wisdom and writing?", options: ["Thoth", "Khonsu", "Ptah", "Atum"], correctIndex: 0, difficulty: "medium" },
    { text: "Which cat goddess protects the home and family?", options: ["Sekhmet", "Bastet", "Taweret", "Mut"], correctIndex: 1, difficulty: "medium" },
    { text: "In the afterlife judgment, the heart was weighed against what?", options: ["A feather", "A scarab", "A coin", "An ankh"], correctIndex: 0, difficulty: "hard" },
    { text: "Which serpent of chaos battles the sun god Ra each night?", options: ["Apep", "Wadjet", "Renenutet", "Mehen"], correctIndex: 0, difficulty: "hard" },
    { text: "Which goddess arches over the earth as the night sky?", options: ["Nut", "Isis", "Hathor", "Neith"], correctIndex: 0, difficulty: "hard" },
    { text: "The living pharaoh was seen as the earthly embodiment of which god?", options: ["Horus", "Anubis", "Set", "Geb"], correctIndex: 0, difficulty: "hard" },
    { text: "Which river was central to Egyptian life and mythology?", options: ["Tigris", "Nile", "Euphrates", "Jordan"], correctIndex: 1, difficulty: "easy" },
    { text: "Which cow-horned goddess governs love, music, and joy?", options: ["Hathor", "Bastet", "Sekhmet", "Neith"], correctIndex: 0, difficulty: "medium" },
    { text: "The funerary text guiding souls through the afterlife is the Book of the...?", options: ["Dead", "Caverns", "Gates", "Living"], correctIndex: 0, difficulty: "medium" },
  ],
};
