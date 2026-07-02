import type { CultureSeed } from "./types";

export const greek: CultureSeed = {
  name: "Greek",
  slug: "greek",
  translations: { fr: { name: "Grecque" }, es: { name: "Griega" } },
  questions: [
    {
      text: "Who is the king of the Greek gods?",
      options: ["Poseidon", "Zeus", "Apollo", "Hades"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est le roi des dieux grecs ?", options: ["Poseidon", "Zeus", "Apollo", "Hades"] },
        es: { text: "¿Quién es el rey de los dioses griegos?", options: ["Poseidon", "Zeus", "Apollo", "Hades"] },
      },
    },
    {
      text: "Which goddess is the patron of wisdom and war strategy?",
      options: ["Aphrodite", "Hera", "Athena", "Artemis"],
      correctIndex: 2,
      difficulty: "easy",
      translations: {
        fr: { text: "Quelle déesse est la patronne de la sagesse et de la stratégie guerrière ?", options: ["Aphrodite", "Hera", "Athena", "Artemis"] },
        es: { text: "¿Qué diosa es la patrona de la sabiduría y la estrategia de guerra?", options: ["Aphrodite", "Hera", "Athena", "Artemis"] },
      },
    },
    {
      text: "Who rules the sea and wields a trident?",
      options: ["Poseidon", "Zeus", "Ares", "Hermes"],
      correctIndex: 0,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui règne sur la mer et manie un trident ?", options: ["Poseidon", "Zeus", "Ares", "Hermes"] },
        es: { text: "¿Quién gobierna el mar y empuña un tridente?", options: ["Poseidon", "Zeus", "Ares", "Hermes"] },
      },
    },
    {
      text: "Which hero beheaded the gorgon Medusa?",
      options: ["Achilles", "Theseus", "Perseus", "Heracles"],
      correctIndex: 2,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel héros a décapité la gorgone Méduse ?", options: ["Achilles", "Theseus", "Perseus", "Heracles"] },
        es: { text: "¿Qué héroe decapitó a la gorgona Medusa?", options: ["Achilles", "Theseus", "Perseus", "Heracles"] },
      },
    },
    {
      text: "Who is the ruler of the underworld?",
      options: ["Charon", "Hades", "Cerberus", "Cronus"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est le souverain des Enfers ?", options: ["Charon", "Hades", "Cerberus", "Cronus"] },
        es: { text: "¿Quién es el soberano del inframundo?", options: ["Charon", "Hades", "Cerberus", "Cronus"] },
      },
    },
    {
      text: "Which messenger god wears winged sandals?",
      options: ["Apollo", "Hephaestus", "Dionysus", "Hermes"],
      correctIndex: 3,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu messager porte des sandales ailées ?", options: ["Apollo", "Hephaestus", "Dionysus", "Hermes"] },
        es: { text: "¿Qué dios mensajero lleva sandalias aladas?", options: ["Apollo", "Hephaestus", "Dionysus", "Hermes"] },
      },
    },
    {
      text: "On which island was the Labyrinth of the Minotaur built?",
      options: ["Crete", "Delos", "Rhodes", "Naxos"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Sur quelle île le Labyrinthe du Minotaure fut-il construit ?", options: ["Crète", "Délos", "Rhodes", "Naxos"] },
        es: { text: "¿En qué isla se construyó el Laberinto del Minotauro?", options: ["Creta", "Delos", "Rodas", "Naxos"] },
      },
    },
    {
      text: "Who fell to his death after flying too close to the sun?",
      options: ["Daedalus", "Icarus", "Jason", "Bellerophon"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui mourut en tombant après avoir volé trop près du soleil ?", options: ["Daedalus", "Icarus", "Jason", "Bellerophon"] },
        es: { text: "¿Quién cayó a su muerte tras volar demasiado cerca del sol?", options: ["Daedalus", "Icarus", "Jason", "Bellerophon"] },
      },
    },
    {
      text: "Who is the goddess of love and beauty?",
      options: ["Demeter", "Hestia", "Aphrodite", "Persephone"],
      correctIndex: 2,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est la déesse de l'amour et de la beauté ?", options: ["Demeter", "Hestia", "Aphrodite", "Persephone"] },
        es: { text: "¿Quién es la diosa del amor y la belleza?", options: ["Demeter", "Hestia", "Aphrodite", "Persephone"] },
      },
    },
    {
      text: "Who led the Argonauts in the quest for the Golden Fleece?",
      options: ["Odysseus", "Jason", "Perseus", "Heracles"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui mena les Argonautes dans la quête de la Toison d'or ?", options: ["Odysseus", "Jason", "Perseus", "Heracles"] },
        es: { text: "¿Quién lideró a los Argonautas en la búsqueda del Vellocino de oro?", options: ["Odysseus", "Jason", "Perseus", "Heracles"] },
      },
    },
    {
      text: "How many labors did Heracles famously complete?",
      options: ["Ten", "Twelve", "Seven", "Nine"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Combien de travaux Héraclès a-t-il accomplis ?", options: ["Dix", "Douze", "Sept", "Neuf"] },
        es: { text: "¿Cuántos trabajos completó famosamente Heracles?", options: ["Diez", "Doce", "Siete", "Nueve"] },
      },
    },
    {
      text: "Who opened the jar that released all evils into the world?",
      options: ["Helen", "Medea", "Cassandra", "Pandora"],
      correctIndex: 3,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui ouvrit la jarre qui libéra tous les maux dans le monde ?", options: ["Helen", "Medea", "Cassandra", "Pandora"] },
        es: { text: "¿Quién abrió la jarra que liberó todos los males al mundo?", options: ["Helen", "Medea", "Cassandra", "Pandora"] },
      },
    },
    {
      text: "Who is the god of wine and revelry?",
      options: ["Apollo", "Pan", "Dionysus", "Eros"],
      correctIndex: 2,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est le dieu du vin et de la fête ?", options: ["Apollo", "Pan", "Dionysus", "Eros"] },
        es: { text: "¿Quién es el dios del vino y la celebración?", options: ["Apollo", "Pan", "Dionysus", "Eros"] },
      },
    },
    {
      text: "The famous Oracle of Delphi was sacred to which god?",
      options: ["Zeus", "Apollo", "Hermes", "Ares"],
      correctIndex: 1,
      difficulty: "hard",
      translations: {
        fr: { text: "Le célèbre Oracle de Delphes était consacré à quel dieu ?", options: ["Zeus", "Apollo", "Hermes", "Ares"] },
        es: { text: "¿A qué dios estaba consagrado el famoso Oráculo de Delfos?", options: ["Zeus", "Apollo", "Hermes", "Ares"] },
      },
    },
    {
      text: "Whose touch turned everything to gold?",
      options: ["King Minos", "Tantalus", "King Midas", "Sisyphus"],
      correctIndex: 2,
      difficulty: "medium",
      translations: {
        fr: { text: "Le contact de qui transformait tout en or ?", options: ["Roi Minos", "Tantalus", "Roi Midas", "Sisyphus"] },
        es: { text: "¿El toque de quién convertía todo en oro?", options: ["Rey Minos", "Tantalus", "Rey Midas", "Sisyphus"] },
      },
    },
  ],
};
