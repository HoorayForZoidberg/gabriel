import type { CultureSeed } from "./types";

export const celtic: CultureSeed = {
  name: "Celtic",
  slug: "celtic",
  translations: { fr: { name: "Celtique" }, es: { name: "Celta" } },
  questions: [
    {
      text: "Which Irish god of many skills is associated with the sun and light?",
      options: ["Lugh", "Bres", "Nuada", "Goibniu"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu irlandais aux multiples talents est associé au soleil et à la lumière ?", options: ["Lugh", "Bres", "Nuada", "Goibniu"] },
        es: { text: "¿Qué dios irlandés de muchas habilidades se asocia con el sol y la luz?", options: ["Lugh", "Bres", "Nuada", "Goibniu"] },
      },
    },
    {
      text: "Which father-god owns a magic cauldron and a great club?",
      options: ["Lugh", "The Dagda", "Ogma", "Manannán"],
      correctIndex: 1,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel dieu-père possède un chaudron magique et une grande massue ?", options: ["Lugh", "Le Dagda", "Ogma", "Manannán"] },
        es: { text: "¿Qué dios padre posee un caldero mágico y una gran maza?", options: ["Lugh", "El Dagda", "Ogma", "Manannán"] },
      },
    },
    {
      text: "Which war goddess takes the form of a crow over battlefields?",
      options: ["Brigid", "The Morrigan", "Danu", "Áine"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle déesse de la guerre prend la forme d'une corneille au-dessus des champs de bataille ?", options: ["Brigid", "La Morrigan", "Danu", "Áine"] },
        es: { text: "¿Qué diosa de la guerra toma la forma de un cuervo sobre los campos de batalla?", options: ["Brigid", "La Morrigan", "Danu", "Áine"] },
      },
    },
    {
      text: "Who is the mother goddess of the Tuatha Dé Danann?",
      options: ["Danu", "Macha", "Boann", "Ériu"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Qui est la déesse-mère des Tuatha Dé Danann ?", options: ["Danu", "Macha", "Boann", "Ériu"] },
        es: { text: "¿Quién es la diosa madre de los Tuatha Dé Danann?", options: ["Danu", "Macha", "Boann", "Ériu"] },
      },
    },
    {
      text: "Which sea god is linked to the Isle of Man?",
      options: ["Lir", "Manannán mac Lir", "Dylan", "Nodens"],
      correctIndex: 1,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel dieu de la mer est lié à l'île de Man ?", options: ["Lir", "Manannán mac Lir", "Dylan", "Nodens"] },
        es: { text: "¿Qué dios del mar está vinculado a la Isla de Man?", options: ["Lir", "Manannán mac Lir", "Dylan", "Nodens"] },
      },
    },
    {
      text: "Which Ulster Cycle hero is known as the 'Hound of Culann'?",
      options: ["Fionn mac Cumhaill", "Cú Chulainn", "Conchobar", "Ferdiad"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel héros du Cycle d'Ulster est connu comme le « Chien de Culann » ?", options: ["Fionn mac Cumhaill", "Cú Chulainn", "Conchobar", "Ferdiad"] },
        es: { text: "¿Qué héroe del Ciclo del Úlster es conocido como el «Sabueso de Culann»?", options: ["Fionn mac Cumhaill", "Cú Chulainn", "Conchobar", "Ferdiad"] },
      },
    },
    {
      text: "Who leads the legendary warrior band known as the Fianna?",
      options: ["Cú Chulainn", "Fionn mac Cumhaill", "Oisín", "Diarmuid"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Qui dirige la légendaire bande de guerriers appelée les Fianna ?", options: ["Cú Chulainn", "Fionn mac Cumhaill", "Oisín", "Diarmuid"] },
        es: { text: "¿Quién lidera la legendaria banda de guerreros conocida como los Fianna?", options: ["Cú Chulainn", "Fionn mac Cumhaill", "Oisín", "Diarmuid"] },
      },
    },
    {
      text: "Which goddess of poetry, healing, and smithcraft was later venerated as a saint?",
      options: ["Brigid", "Danu", "Áine", "Étaín"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quelle déesse de la poésie, de la guérison et de la forge fut ensuite vénérée comme une sainte ?", options: ["Brigid", "Danu", "Áine", "Étaín"] },
        es: { text: "¿Qué diosa de la poesía, la sanación y la herrería fue luego venerada como una santa?", options: ["Brigid", "Danu", "Áine", "Étaín"] },
      },
    },
    {
      text: "What is the supernatural race of gods in Irish mythology?",
      options: ["Fomorians", "Tuatha Dé Danann", "Milesians", "Fir Bolg"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle est la race surnaturelle des dieux dans la mythologie irlandaise ?", options: ["Fomoires", "Tuatha Dé Danann", "Milésiens", "Fir Bolg"] },
        es: { text: "¿Cuál es la raza sobrenatural de dioses en la mitología irlandesa?", options: ["Fomorianos", "Tuatha Dé Danann", "Milesios", "Fir Bolg"] },
      },
    },
    {
      text: "Which shape-shifting magician of Welsh myth raised the hero Lleu?",
      options: ["Gwydion", "Pwyll", "Bran", "Pryderi"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel magicien métamorphe du mythe gallois éleva le héros Lleu ?", options: ["Gwydion", "Pwyll", "Bran", "Pryderi"] },
        es: { text: "¿Qué mago cambiaformas del mito galés crió al héroe Lleu?", options: ["Gwydion", "Pwyll", "Bran", "Pryderi"] },
      },
    },
    {
      text: "Which giant king of Britain ordered his own severed head buried in London?",
      options: ["Bran the Blessed", "Pwyll", "Math", "Manawydan"],
      correctIndex: 0,
      difficulty: "hard",
      translations: {
        fr: { text: "Quel roi géant de Bretagne ordonna que sa propre tête tranchée soit enterrée à Londres ?", options: ["Bran le Béni", "Pwyll", "Math", "Manawydan"] },
        es: { text: "¿Qué rey gigante de Britania ordenó que su propia cabeza cortada fuera enterrada en Londres?", options: ["Bran el Bendito", "Pwyll", "Math", "Manawydan"] },
      },
    },
    {
      text: "What is the Irish otherworld 'Land of the Young' called?",
      options: ["Tír na nÓg", "Annwn", "Hy-Brasil", "Mag Mell"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Comment s'appelle l'autre-monde irlandais, le « Pays de la Jeunesse » ?", options: ["Tír na nÓg", "Annwn", "Hy-Brasil", "Mag Mell"] },
        es: { text: "¿Cómo se llama el otro mundo irlandés, la «Tierra de la Juventud»?", options: ["Tír na nÓg", "Annwn", "Hy-Brasil", "Mag Mell"] },
      },
    },
    {
      text: "Which antlered god is associated with animals and fertility?",
      options: ["Cernunnos", "Taranis", "Belenus", "Esus"],
      correctIndex: 0,
      difficulty: "medium",
      translations: {
        fr: { text: "Quel dieu à bois de cerf est associé aux animaux et à la fertilité ?", options: ["Cernunnos", "Taranis", "Belenus", "Esus"] },
        es: { text: "¿Qué dios con cornamenta se asocia con los animales y la fertilidad?", options: ["Cernunnos", "Taranis", "Belenus", "Esus"] },
      },
    },
    {
      text: "Which Celtic festival on May 1 marks the beginning of summer?",
      options: ["Samhain", "Beltane", "Imbolc", "Lughnasadh"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Quelle fête celtique du 1er mai marque le début de l'été ?", options: ["Samhain", "Beltane", "Imbolc", "Lughnasadh"] },
        es: { text: "¿Qué festival celta del 1 de mayo marca el comienzo del verano?", options: ["Samhain", "Beltane", "Imbolc", "Lughnasadh"] },
      },
    },
    {
      text: "During which festival (Nov 1) does the veil to the otherworld thin?",
      options: ["Beltane", "Samhain", "Imbolc", "Lughnasadh"],
      correctIndex: 1,
      difficulty: "medium",
      translations: {
        fr: { text: "Lors de quelle fête (1er nov.) le voile vers l'autre-monde s'amincit-il ?", options: ["Beltane", "Samhain", "Imbolc", "Lughnasadh"] },
        es: { text: "¿Durante qué festival (1 de nov.) se adelgaza el velo hacia el otro mundo?", options: ["Beltane", "Samhain", "Imbolc", "Lughnasadh"] },
      },
    },
  ],
};
