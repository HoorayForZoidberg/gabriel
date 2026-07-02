import type { CultureSeed } from "./types";

export const hindu: CultureSeed = {
  name: "Hindu",
  slug: "hindu",
  translations: { fr: { name: "Hindoue" }, es: { name: "Hindú" } },
  questions: [
    {
      text: "Who is the destroyer in the Hindu Trimurti?",
      options: ["Brahma", "Vishnu", "Shiva", "Indra"],
      correctIndex: 2,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui est le destructeur dans la Trimurti hindoue ?", options: ["Brahma", "Vishnu", "Shiva", "Indra"] },
        es: { text: "¿Quién es el destructor en la Trimurti hindú?", options: ["Brahma", "Vishnu", "Shiva", "Indra"] },
      },
    },
    {
      text: "Who is the preserver god who maintains cosmic order?",
      options: ["Vishnu", "Shiva", "Brahma", "Agni"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui est le dieu préservateur qui maintient l'ordre cosmique ?", options: ["Vishnu", "Shiva", "Brahma", "Agni"] },
        es: { text: "¿Quién es el dios preservador que mantiene el orden cósmico?", options: ["Vishnu", "Shiva", "Brahma", "Agni"] },
      },
    },
    {
      text: "Who is the creator god of the Trimurti?",
      options: ["Brahma", "Vishnu", "Shiva", "Yama"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui est le dieu créateur de la Trimurti ?", options: ["Brahma", "Vishnu", "Shiva", "Yama"] },
        es: { text: "¿Quién es el dios creador de la Trimurti?", options: ["Brahma", "Vishnu", "Shiva", "Yama"] },
      },
    },
    {
      text: "Which elephant-headed god removes obstacles?",
      options: ["Hanuman", "Ganesha", "Kartikeya", "Kubera"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel dieu à tête d'éléphant écarte les obstacles ?", options: ["Hanuman", "Ganesha", "Kartikeya", "Kubera"] },
        es: { text: "¿Qué dios con cabeza de elefante elimina los obstáculos?", options: ["Hanuman", "Ganesha", "Kartikeya", "Kubera"] },
      },
    },
    {
      text: "Which devoted monkey god aids the hero Rama?",
      options: ["Garuda", "Hanuman", "Jambavan", "Sugriva"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel dieu-singe dévoué aide le héros Rama ?", options: ["Garuda", "Hanuman", "Jambavan", "Sugriva"] },
        es: { text: "¿Qué devoto dios mono ayuda al héroe Rama?", options: ["Garuda", "Hanuman", "Jambavan", "Sugriva"] },
      },
    },
    {
      text: "Which goddess of wealth is the consort of Vishnu?",
      options: ["Saraswati", "Lakshmi", "Parvati", "Durga"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse de la richesse est l'épouse de Vishnu ?", options: ["Saraswati", "Lakshmi", "Parvati", "Durga"] },
        es: { text: "¿Qué diosa de la riqueza es la consorte de Vishnu?", options: ["Saraswati", "Lakshmi", "Parvati", "Durga"] },
      },
    },
    {
      text: "Which warrior goddess slays the buffalo demon Mahishasura?",
      options: ["Durga", "Sita", "Radha", "Ganga"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quelle déesse guerrière tue le démon-buffle Mahishasura ?", options: ["Durga", "Sita", "Radha", "Ganga"] },
        es: { text: "¿Qué diosa guerrera mata al demonio búfalo Mahishasura?", options: ["Durga", "Sita", "Radha", "Ganga"] },
      },
    },
    {
      text: "Which blue-skinned avatar counsels Arjuna in the Bhagavad Gita?",
      options: ["Rama", "Krishna", "Balarama", "Kalki"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel avatar à la peau bleue conseille Arjuna dans la Bhagavad-Gita ?", options: ["Rama", "Krishna", "Balarama", "Kalki"] },
        es: { text: "¿Qué avatar de piel azul aconseja a Arjuna en el Bhagavad Gita?", options: ["Rama", "Krishna", "Balarama", "Kalki"] },
      },
    },
    {
      text: "Which king of the gods governs rain and thunder?",
      options: ["Agni", "Indra", "Varuna", "Vayu"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel roi des dieux gouverne la pluie et le tonnerre ?", options: ["Agni", "Indra", "Varuna", "Vayu"] },
        es: { text: "¿Qué rey de los dioses gobierna la lluvia y el trueno?", options: ["Agni", "Indra", "Varuna", "Vayu"] },
      },
    },
    {
      text: "Which epic tells the story of Rama and Sita?",
      options: ["Mahabharata", "Ramayana", "Rigveda", "Puranas"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle épopée raconte l'histoire de Rama et Sita ?", options: ["Mahabharata", "Ramayana", "Rigveda", "Puranas"] },
        es: { text: "¿Qué epopeya cuenta la historia de Rama y Sita?", options: ["Mahabharata", "Ramayana", "Rigveda", "Puranas"] },
      },
    },
    {
      text: "Which goddess presides over knowledge, music, and the arts?",
      options: ["Lakshmi", "Parvati", "Saraswati", "Kali"],
      correctIndex: 2,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse préside au savoir, à la musique et aux arts ?", options: ["Lakshmi", "Parvati", "Saraswati", "Kali"] },
        es: { text: "¿Qué diosa preside el conocimiento, la música y las artes?", options: ["Lakshmi", "Parvati", "Saraswati", "Kali"] },
      },
    },
    {
      text: "As which fish avatar did Vishnu save the sage Manu from a flood?",
      options: ["Kurma", "Matsya", "Varaha", "Narasimha"],
      correctIndex: 1,
      difficulty: "hard",
      translations: {
        fr: { text: "Sous quel avatar-poisson Vishnu sauva-t-il le sage Manu d'un déluge ?", options: ["Kurma", "Matsya", "Varaha", "Narasimha"] },
        es: { text: "¿Como qué avatar pez salvó Vishnu al sabio Manu de un diluvio?", options: ["Kurma", "Matsya", "Varaha", "Narasimha"] },
      },
    },
    {
      text: "Who is the god of death and lord of the afterlife?",
      options: ["Yama", "Kubera", "Agni", "Surya"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui est le dieu de la mort et seigneur de l'au-delà ?", options: ["Yama", "Kubera", "Agni", "Surya"] },
        es: { text: "¿Quién es el dios de la muerte y señor del más allá?", options: ["Yama", "Kubera", "Agni", "Surya"] },
      },
    },
    {
      text: "Which ten-headed demon king of Lanka abducts Sita?",
      options: ["Ravana", "Kumbhakarna", "Vibhishana", "Mahabali"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel roi-démon de Lanka à dix têtes enlève Sita ?", options: ["Ravana", "Kumbhakarna", "Vibhishana", "Mahabali"] },
        es: { text: "¿Qué rey demonio de diez cabezas de Lanka secuestra a Sita?", options: ["Ravana", "Kumbhakarna", "Vibhishana", "Mahabali"] },
      },
    },
    {
      text: "Which fierce dark goddess is associated with time and destruction?",
      options: ["Kali", "Lakshmi", "Saraswati", "Sita"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle féroce déesse sombre est associée au temps et à la destruction ?", options: ["Kali", "Lakshmi", "Saraswati", "Sita"] },
        es: { text: "¿Qué feroz diosa oscura se asocia con el tiempo y la destrucción?", options: ["Kali", "Lakshmi", "Saraswati", "Sita"] },
      },
    },
  ],
};
