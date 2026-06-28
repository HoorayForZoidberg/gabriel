import type { CultureSeed } from "./types";

export const hindu: CultureSeed = {
  name: "Hindu",
  slug: "hindu",
  questions: [
    { text: "Who is the destroyer in the Hindu Trimurti?", options: ["Brahma", "Vishnu", "Shiva", "Indra"], correctIndex: 2, difficulty: "medium" },
    { text: "Who is the preserver god who maintains cosmic order?", options: ["Vishnu", "Shiva", "Brahma", "Agni"], correctIndex: 0, difficulty: "medium" },
    { text: "Who is the creator god of the Trimurti?", options: ["Brahma", "Vishnu", "Shiva", "Yama"], correctIndex: 0, difficulty: "medium" },
    { text: "Which elephant-headed god removes obstacles?", options: ["Hanuman", "Ganesha", "Kartikeya", "Kubera"], correctIndex: 1, difficulty: "easy" },
    { text: "Which devoted monkey god aids the hero Rama?", options: ["Garuda", "Hanuman", "Jambavan", "Sugriva"], correctIndex: 1, difficulty: "easy" },
    { text: "Which goddess of wealth is the consort of Vishnu?", options: ["Saraswati", "Lakshmi", "Parvati", "Durga"], correctIndex: 1, difficulty: "medium" },
    { text: "Which warrior goddess slays the buffalo demon Mahishasura?", options: ["Durga", "Sita", "Radha", "Ganga"], correctIndex: 0, difficulty: "hard" },
    { text: "Which blue-skinned avatar counsels Arjuna in the Bhagavad Gita?", options: ["Rama", "Krishna", "Balarama", "Kalki"], correctIndex: 1, difficulty: "medium" },
    { text: "Which king of the gods governs rain and thunder?", options: ["Agni", "Indra", "Varuna", "Vayu"], correctIndex: 1, difficulty: "medium" },
    { text: "Which epic tells the story of Rama and Sita?", options: ["Mahabharata", "Ramayana", "Rigveda", "Puranas"], correctIndex: 1, difficulty: "medium" },
    { text: "Which goddess presides over knowledge, music, and the arts?", options: ["Lakshmi", "Parvati", "Saraswati", "Kali"], correctIndex: 2, difficulty: "medium" },
    { text: "As which fish avatar did Vishnu save the sage Manu from a flood?", options: ["Kurma", "Matsya", "Varaha", "Narasimha"], correctIndex: 1, difficulty: "hard" },
    { text: "Who is the god of death and lord of the afterlife?", options: ["Yama", "Kubera", "Agni", "Surya"], correctIndex: 0, difficulty: "medium" },
    { text: "Which ten-headed demon king of Lanka abducts Sita?", options: ["Ravana", "Kumbhakarna", "Vibhishana", "Mahabali"], correctIndex: 0, difficulty: "medium" },
    { text: "Which fierce dark goddess is associated with time and destruction?", options: ["Kali", "Lakshmi", "Saraswati", "Sita"], correctIndex: 0, difficulty: "medium" },
  ],
};
