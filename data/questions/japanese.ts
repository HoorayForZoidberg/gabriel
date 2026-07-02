import type { CultureSeed } from "./types";

export const japanese: CultureSeed = {
  name: "Japanese",
  slug: "japanese",
  translations: { fr: { name: "Japonaise" }, es: { name: "Japonesa" } },
  questions: [
    {
      text: "Which sun goddess is the mythical ancestor of Japan's imperial line?",
      options: ["Amaterasu", "Izanami", "Uzume", "Inari"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse du soleil est l'ancêtre mythique de la lignée impériale du Japon ?", options: ["Amaterasu", "Izanami", "Uzume", "Inari"] },
        es: { text: "¿Qué diosa del sol es la antepasada mítica del linaje imperial de Japón?", options: ["Amaterasu", "Izanami", "Uzume", "Inari"] },
      },
    },
    {
      text: "Which unruly storm god is the brother of the sun goddess?",
      options: ["Susanoo", "Raijin", "Fujin", "Ryujin"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu turbulent des tempêtes est le frère de la déesse du soleil ?", options: ["Susanoo", "Raijin", "Fujin", "Ryujin"] },
        es: { text: "¿Qué revoltoso dios de las tormentas es el hermano de la diosa del sol?", options: ["Susanoo", "Raijin", "Fujin", "Ryujin"] },
      },
    },
    {
      text: "Who is the moon god of Japanese myth?",
      options: ["Tsukuyomi", "Ebisu", "Hachiman", "Daikoku"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Qui est le dieu de la lune dans le mythe japonais ?", options: ["Tsukuyomi", "Ebisu", "Hachiman", "Daikoku"] },
        es: { text: "¿Quién es el dios de la luna en el mito japonés?", options: ["Tsukuyomi", "Ebisu", "Hachiman", "Daikoku"] },
      },
    },
    {
      text: "Which deity of rice and prosperity is served by fox messengers?",
      options: ["Inari", "Hachiman", "Tenjin", "Ebisu"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle divinité du riz et de la prospérité est servie par des messagers renards ?", options: ["Inari", "Hachiman", "Tenjin", "Ebisu"] },
        es: { text: "¿Qué deidad del arroz y la prosperidad es servida por mensajeros zorro?", options: ["Inari", "Hachiman", "Tenjin", "Ebisu"] },
      },
    },
    {
      text: "Which eight-headed serpent did Susanoo slay?",
      options: ["Yamata no Orochi", "Nue", "Ryujin", "Bakekujira"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel serpent à huit têtes Susanoo a-t-il tué ?", options: ["Yamata no Orochi", "Nue", "Ryujin", "Bakekujira"] },
        es: { text: "¿Qué serpiente de ocho cabezas mató Susanoo?", options: ["Yamata no Orochi", "Nue", "Ryujin", "Bakekujira"] },
      },
    },
    {
      text: "What is the Shinto term for gods and sacred spirits?",
      options: ["Kami", "Yokai", "Oni", "Kappa"],
      correctIndex: 0,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel est le terme shinto désignant les dieux et les esprits sacrés ?", options: ["Kami", "Yokai", "Oni", "Kappa"] },
        es: { text: "¿Cuál es el término sintoísta para los dioses y espíritus sagrados?", options: ["Kami", "Yokai", "Oni", "Kappa"] },
      },
    },
    {
      text: "Which primordial pair created the islands of Japan?",
      options: ["Izanagi and Izanami", "Raijin and Fujin", "Ebisu and Daikoku", "Fujin and Inari"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel couple primordial créa les îles du Japon ?", options: ["Izanagi et Izanami", "Raijin et Fujin", "Ebisu et Daikoku", "Fujin et Inari"] },
        es: { text: "¿Qué pareja primordial creó las islas de Japón?", options: ["Izanagi e Izanami", "Raijin y Fujin", "Ebisu y Daikoku", "Fujin e Inari"] },
      },
    },
    {
      text: "Which water creature has a dish of water on its head?",
      options: ["Kappa", "Tengu", "Oni", "Tanuki"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle créature aquatique porte une coupelle d'eau sur la tête ?", options: ["Kappa", "Tengu", "Oni", "Tanuki"] },
        es: { text: "¿Qué criatura acuática tiene un plato de agua en la cabeza?", options: ["Kappa", "Tengu", "Oni", "Tanuki"] },
      },
    },
    {
      text: "Which long-nosed, bird-like spirit haunts the mountains?",
      options: ["Tengu", "Kappa", "Kitsune", "Bakeneko"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel esprit au long nez, semblable à un oiseau, hante les montagnes ?", options: ["Tengu", "Kappa", "Kitsune", "Bakeneko"] },
        es: { text: "¿Qué espíritu de nariz larga, parecido a un pájaro, ronda las montañas?", options: ["Tengu", "Kappa", "Kitsune", "Bakeneko"] },
      },
    },
    {
      text: "Which horned, ogre-like demons are often depicted in red or blue?",
      options: ["Oni", "Yurei", "Tengu", "Kappa"],
      correctIndex: 0,
      difficulty: "easy",
      translations: {
        fr: { text: "Quels démons cornus, semblables à des ogres, sont souvent représentés en rouge ou en bleu ?", options: ["Oni", "Yurei", "Tengu", "Kappa"] },
        es: { text: "¿Qué demonios con cuernos, parecidos a ogros, suelen representarse en rojo o azul?", options: ["Oni", "Yurei", "Tengu", "Kappa"] },
      },
    },
    {
      text: "Which shape-shifting fox spirit features in many folktales?",
      options: ["Kitsune", "Tanuki", "Inugami", "Nekomata"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel esprit renard métamorphe figure dans de nombreux contes ?", options: ["Kitsune", "Tanuki", "Inugami", "Nekomata"] },
        es: { text: "¿Qué espíritu zorro cambiaformas aparece en muchos cuentos populares?", options: ["Kitsune", "Tanuki", "Inugami", "Nekomata"] },
      },
    },
    {
      text: "Which thunder god is depicted surrounded by drums?",
      options: ["Raijin", "Fujin", "Susanoo", "Ryujin"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu du tonnerre est représenté entouré de tambours ?", options: ["Raijin", "Fujin", "Susanoo", "Ryujin"] },
        es: { text: "¿Qué dios del trueno se representa rodeado de tambores?", options: ["Raijin", "Fujin", "Susanoo", "Ryujin"] },
      },
    },
    {
      text: "Which dragon god rules the sea from a coral palace?",
      options: ["Ryujin", "Susanoo", "Ebisu", "Inari"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel dieu dragon règne sur la mer depuis un palais de corail ?", options: ["Ryujin", "Susanoo", "Ebisu", "Inari"] },
        es: { text: "¿Qué dios dragón gobierna el mar desde un palacio de coral?", options: ["Ryujin", "Susanoo", "Ebisu", "Inari"] },
      },
    },
    {
      text: "The mirror, sword, and jewel together form Japan's Imperial...?",
      options: ["Regalia", "Tributes", "Relics", "Charms"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Le miroir, l'épée et le joyau forment ensemble les Insignes impériaux du Japon, aussi appelés... ?", options: ["Regalia", "Tributs", "Reliques", "Amulettes"] },
        es: { text: "El espejo, la espada y la joya forman juntos las Insignias Imperiales de Japón, también llamadas...?", options: ["Regalia", "Tributos", "Reliquias", "Amuletos"] },
      },
    },
    {
      text: "Which land of the dead did Izanami descend to after death?",
      options: ["Yomi", "Takamagahara", "Jigoku", "Tokoyo"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Dans quel pays des morts Izanami descendit-elle après sa mort ?", options: ["Yomi", "Takamagahara", "Jigoku", "Tokoyo"] },
        es: { text: "¿A qué tierra de los muertos descendió Izanami tras su muerte?", options: ["Yomi", "Takamagahara", "Jigoku", "Tokoyo"] },
      },
    },
  ],
};
