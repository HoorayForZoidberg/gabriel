import type { CultureSeed } from "./types";

export const egyptian: CultureSeed = {
  name: "Egyptian",
  slug: "egyptian",
  translations: { fr: { name: "Égyptienne" }, es: { name: "Egipcia" } },
  questions: [
    {
      text: "Which green-skinned god rules the underworld and the dead?",
      options: ["Ra", "Osiris", "Set", "Horus"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu à la peau verte règne sur les Enfers et les morts ?", options: ["Ra", "Osiris", "Set", "Horus"] },
        es: { text: "¿Qué dios de piel verde gobierna el inframundo y los muertos?", options: ["Ra", "Osiris", "Set", "Horus"] },
      },
    },
    {
      text: "Who is the supreme sun god of Egypt?",
      options: ["Ra", "Anubis", "Thoth", "Geb"],
      correctIndex: 0,
      difficulty: "easy",
      translations: {
        fr: { text: "Qui est le dieu solaire suprême de l'Égypte ?", options: ["Ra", "Anubis", "Thoth", "Geb"] },
        es: { text: "¿Quién es el dios solar supremo de Egipto?", options: ["Ra", "Anubis", "Thoth", "Geb"] },
      },
    },
    {
      text: "Which jackal-headed god presides over mummification?",
      options: ["Horus", "Anubis", "Sobek", "Khnum"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel dieu à tête de chacal préside à la momification ?", options: ["Horus", "Anubis", "Sobek", "Khnum"] },
        es: { text: "¿Qué dios con cabeza de chacal preside la momificación?", options: ["Horus", "Anubis", "Sobek", "Khnum"] },
      },
    },
    {
      text: "Which goddess of magic is the wife of Osiris?",
      options: ["Hathor", "Isis", "Nephthys", "Bastet"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse de la magie est l'épouse d'Osiris ?", options: ["Hathor", "Isis", "Nephthys", "Bastet"] },
        es: { text: "¿Qué diosa de la magia es la esposa de Osiris?", options: ["Hathor", "Isis", "Nephthys", "Bastet"] },
      },
    },
    {
      text: "Which falcon-headed god is the son of Osiris and Isis?",
      options: ["Set", "Horus", "Thoth", "Ptah"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu à tête de faucon est le fils d'Osiris et d'Isis ?", options: ["Set", "Horus", "Thoth", "Ptah"] },
        es: { text: "¿Qué dios con cabeza de halcón es el hijo de Osiris e Isis?", options: ["Set", "Horus", "Thoth", "Ptah"] },
      },
    },
    {
      text: "Which god of chaos murdered his brother Osiris?",
      options: ["Set", "Anubis", "Apep", "Sobek"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu du chaos assassina son frère Osiris ?", options: ["Set", "Anubis", "Apep", "Sobek"] },
        es: { text: "¿Qué dios del caos asesinó a su hermano Osiris?", options: ["Set", "Anubis", "Apep", "Sobek"] },
      },
    },
    {
      text: "Which ibis-headed god is the patron of wisdom and writing?",
      options: ["Thoth", "Khonsu", "Ptah", "Atum"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu à tête d'ibis est le patron de la sagesse et de l'écriture ?", options: ["Thoth", "Khonsu", "Ptah", "Atum"] },
        es: { text: "¿Qué dios con cabeza de ibis es el patrón de la sabiduría y la escritura?", options: ["Thoth", "Khonsu", "Ptah", "Atum"] },
      },
    },
    {
      text: "Which cat goddess protects the home and family?",
      options: ["Sekhmet", "Bastet", "Taweret", "Mut"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse-chat protège le foyer et la famille ?", options: ["Sekhmet", "Bastet", "Taweret", "Mut"] },
        es: { text: "¿Qué diosa gata protege el hogar y la familia?", options: ["Sekhmet", "Bastet", "Taweret", "Mut"] },
      },
    },
    {
      text: "In the afterlife judgment, the heart was weighed against what?",
      options: ["A feather", "A scarab", "A coin", "An ankh"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Lors du jugement de l'au-delà, le cœur était pesé contre quoi ?", options: ["Une plume", "Un scarabée", "Une pièce", "Un ankh"] },
        es: { text: "En el juicio del más allá, ¿contra qué se pesaba el corazón?", options: ["Una pluma", "Un escarabajo", "Una moneda", "Un anj"] },
      },
    },
    {
      text: "Which serpent of chaos battles the sun god Ra each night?",
      options: ["Apep", "Wadjet", "Renenutet", "Mehen"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel serpent du chaos combat le dieu solaire Ra chaque nuit ?", options: ["Apep", "Wadjet", "Renenutet", "Mehen"] },
        es: { text: "¿Qué serpiente del caos lucha contra el dios solar Ra cada noche?", options: ["Apep", "Wadjet", "Renenutet", "Mehen"] },
      },
    },
    {
      text: "Which goddess arches over the earth as the night sky?",
      options: ["Nut", "Isis", "Hathor", "Neith"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quelle déesse s'arque au-dessus de la terre tel le ciel nocturne ?", options: ["Nut", "Isis", "Hathor", "Neith"] },
        es: { text: "¿Qué diosa se arquea sobre la tierra como el cielo nocturno?", options: ["Nut", "Isis", "Hathor", "Neith"] },
      },
    },
    {
      text: "The living pharaoh was seen as the earthly embodiment of which god?",
      options: ["Horus", "Anubis", "Set", "Geb"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Le pharaon vivant était considéré comme l'incarnation terrestre de quel dieu ?", options: ["Horus", "Anubis", "Set", "Geb"] },
        es: { text: "¿El faraón vivo era visto como la encarnación terrenal de qué dios?", options: ["Horus", "Anubis", "Set", "Geb"] },
      },
    },
    {
      text: "Which river was central to Egyptian life and mythology?",
      options: ["Tigris", "Nile", "Euphrates", "Jordan"],
      correctIndex: 1,
      difficulty: "easy",
      translations: {
        fr: { text: "Quel fleuve était central dans la vie et la mythologie égyptiennes ?", options: ["Tigre", "Nil", "Euphrate", "Jourdain"] },
        es: { text: "¿Qué río era central en la vida y la mitología egipcias?", options: ["Tigris", "Nilo", "Éufrates", "Jordán"] },
      },
    },
    {
      text: "Which cow-horned goddess governs love, music, and joy?",
      options: ["Hathor", "Bastet", "Sekhmet", "Neith"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse aux cornes de vache gouverne l'amour, la musique et la joie ?", options: ["Hathor", "Bastet", "Sekhmet", "Neith"] },
        es: { text: "¿Qué diosa con cuernos de vaca gobierna el amor, la música y la alegría?", options: ["Hathor", "Bastet", "Sekhmet", "Neith"] },
      },
    },
    {
      text: "The funerary text guiding souls through the afterlife is the Book of the...?",
      options: ["Dead", "Caverns", "Gates", "Living"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Le texte funéraire guidant les âmes dans l'au-delà est le Livre des... ?", options: ["Morts", "Cavernes", "Portes", "Vivants"] },
        es: { text: "El texto funerario que guía a las almas por el más allá es el Libro de los...?", options: ["Muertos", "Cavernas", "Portales", "Vivos"] },
      },
    },
  ],
};
