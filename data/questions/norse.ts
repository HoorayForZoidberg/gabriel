import type { CultureSeed } from "./types";

export const norse: CultureSeed = {
  name: "Norse",
  slug: "norse",
  translations: { fr: { name: "Nordique" }, es: { name: "Nórdica" } },
  questions: [
    {
      text: "Who is the Allfather and chief of the Norse gods?",
      options: ["Thor", "Odin", "Loki", "Freyr"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est le Père de Tout et chef des dieux nordiques ?", options: ["Thor", "Odin", "Loki", "Freyr"] },
        es: { text: "¿Quién es el Padre de Todo y jefe de los dioses nórdicos?", options: ["Thor", "Odin", "Loki", "Freyr"] },
      },
    },
    {
      text: "Which god of thunder wields a mighty hammer?",
      options: ["Odin", "Tyr", "Thor", "Baldr"],
      correctIndex: 2,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel dieu du tonnerre manie un puissant marteau ?", options: ["Odin", "Tyr", "Thor", "Baldr"] },
        es: { text: "¿Qué dios del trueno empuña un poderoso martillo?", options: ["Odin", "Tyr", "Thor", "Baldr"] },
      },
    },
    {
      text: "Who is the shape-shifting trickster god?",
      options: ["Loki", "Heimdall", "Njord", "Vidar"],
      correctIndex: 0,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est le dieu farceur capable de changer de forme ?", options: ["Loki", "Heimdall", "Njord", "Vidar"] },
        es: { text: "¿Quién es el dios embaucador que cambia de forma?", options: ["Loki", "Heimdall", "Njord", "Vidar"] },
      },
    },
    {
      text: "What is the name of the great world tree?",
      options: ["Bifrost", "Yggdrasil", "Valhalla", "Midgard"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel est le nom du grand arbre-monde ?", options: ["Bifrost", "Yggdrasil", "Valhalla", "Midgard"] },
        es: { text: "¿Cuál es el nombre del gran árbol del mundo?", options: ["Bifrost", "Yggdrasil", "Valhalla", "Midgard"] },
      },
    },
    {
      text: "In which hall do slain warriors feast with Odin?",
      options: ["Folkvangr", "Asgard", "Valhalla", "Helheim"],
      correctIndex: 2,
      difficulty: "medium",
      translations: {
        fr: { text: "Dans quelle salle les guerriers tombés festoient-ils avec Odin ?", options: ["Folkvangr", "Asgard", "Valhalla", "Helheim"] },
        es: { text: "¿En qué salón festejan los guerreros caídos con Odin?", options: ["Folkvangr", "Asgard", "Valhalla", "Helheim"] },
      },
    },
    {
      text: "What is the name of Thor's hammer?",
      options: ["Gungnir", "Mjolnir", "Gram", "Laevateinn"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel est le nom du marteau de Thor ?", options: ["Gungnir", "Mjolnir", "Gram", "Laevateinn"] },
        es: { text: "¿Cuál es el nombre del martillo de Thor?", options: ["Gungnir", "Mjolnir", "Gram", "Laevateinn"] },
      },
    },
    {
      text: "Who is the goddess of love, beauty, and fertility?",
      options: ["Frigg", "Freya", "Sif", "Idun"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui est la déesse de l'amour, de la beauté et de la fertilité ?", options: ["Frigg", "Freya", "Sif", "Idun"] },
        es: { text: "¿Quién es la diosa del amor, la belleza y la fertilidad?", options: ["Frigg", "Freya", "Sif", "Idun"] },
      },
    },
    {
      text: "What is the rainbow bridge connecting Asgard to Midgard?",
      options: ["Bifrost", "Gjallarbru", "Naglfar", "Gleipnir"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel est le pont arc-en-ciel reliant Asgard à Midgard ?", options: ["Bifrost", "Gjallarbru", "Naglfar", "Gleipnir"] },
        es: { text: "¿Cuál es el puente de arcoíris que conecta Asgard con Midgard?", options: ["Bifrost", "Gjallarbru", "Naglfar", "Gleipnir"] },
      },
    },
    {
      text: "What is the prophesied final battle and end of the world?",
      options: ["Fimbulwinter", "Ragnarok", "Surtr", "Vanaheim"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle est la bataille finale prophétisée et la fin du monde ?", options: ["Fimbulwinter", "Ragnarok", "Surtr", "Vanaheim"] },
        es: { text: "¿Cuál es la batalla final profetizada y el fin del mundo?", options: ["Fimbulwinter", "Ragnarok", "Surtr", "Vanaheim"] },
      },
    },
    {
      text: "Which monstrous wolf is fated to devour Odin at Ragnarok?",
      options: ["Fenrir", "Garm", "Skoll", "Hati"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel loup monstrueux est destiné à dévorer Odin lors du Ragnarök ?", options: ["Fenrir", "Garm", "Skoll", "Hati"] },
        es: { text: "¿Qué lobo monstruoso está destinado a devorar a Odin en el Ragnarok?", options: ["Fenrir", "Garm", "Skoll", "Hati"] },
      },
    },
    {
      text: "Odin sacrificed an eye at whose well to gain wisdom?",
      options: ["Mimir's", "Urd's", "Hvergelmir", "Hel's"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Odin sacrifia un œil au puits de qui pour acquérir la sagesse ?", options: ["Mimir", "Urd", "Hvergelmir", "Hel"] },
        es: { text: "¿En el pozo de quién sacrificó Odin un ojo para obtener sabiduría?", options: ["Mimir", "Urd", "Hvergelmir", "Hel"] },
      },
    },
    {
      text: "What is the name of the serpent encircling the world?",
      options: ["Nidhogg", "Jormungandr", "Fafnir", "Lindworm"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel est le nom du serpent qui encercle le monde ?", options: ["Nidhogg", "Jormungandr", "Fafnir", "Lindworm"] },
        es: { text: "¿Cuál es el nombre de la serpiente que rodea el mundo?", options: ["Nidhogg", "Jormungandr", "Fafnir", "Lindworm"] },
      },
    },
    {
      text: "How many ravens does Odin keep as informants?",
      options: ["One", "Two", "Three", "Four"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Combien de corbeaux Odin garde-t-il comme informateurs ?", options: ["Un", "Deux", "Trois", "Quatre"] },
        es: { text: "¿Cuántos cuervos tiene Odin como informantes?", options: ["Uno", "Dos", "Tres", "Cuatro"] },
      },
    },
    {
      text: "Who is the ever-watchful guardian of the Bifrost bridge?",
      options: ["Tyr", "Heimdall", "Vidar", "Forseti"],
      correctIndex: 1,
      difficulty: "hard",
      translations: {
        fr: { text: "Qui est le gardien toujours vigilant du pont Bifrost ?", options: ["Tyr", "Heimdall", "Vidar", "Forseti"] },
        es: { text: "¿Quién es el guardián siempre vigilante del puente Bifrost?", options: ["Tyr", "Heimdall", "Vidar", "Forseti"] },
      },
    },
    {
      text: "Which realm is home to humankind?",
      options: ["Asgard", "Midgard", "Jotunheim", "Alfheim"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel royaume est la demeure de l'humanité ?", options: ["Asgard", "Midgard", "Jotunheim", "Alfheim"] },
        es: { text: "¿Qué reino es el hogar de la humanidad?", options: ["Asgard", "Midgard", "Jotunheim", "Alfheim"] },
      },
    },
  ],
};
