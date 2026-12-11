export const projectFilters = [
  { id: "all", label: "Tots" },
  { id: "web", label: "Web" },
  { id: "android", label: "Android" },
  { id: "apple", label: "Ecosistema Apple" },
];

export const projects = [
  {
    title: "KeyboardFight",
    category: "web",
    featured: true,
    description: "Joc de preguntes i combat 2D al navegador. Els encerts es converteixen en atacs, i les ratxes i l’especialitat de cada personatge permeten fer cops més potents. Es pot jugar contra un altre jugador en temps real o contra la IA.",
    technologies: ["TypeScript", "Phaser", "Vite", "Node.js", "Express", "Socket.IO", "SQLite", "MongoDB", "Firebase Authentication"],
  },
  {
    title: "GameShelf",
    category: "apple",
    description: "Prototip de catàleg de videojocs amb dades de mostra, cerca, filtres i fitxes de detall. La vista del catàleg es pot explorar des de la previsualització d’Xcode.",
    technologies: ["Swift", "SwiftUI", "Xcode"],
    repositoryUrl: "https://github.com/XavierHR1/GameShelf",
  },
  {
    title: "LlistaCompra",
    category: "android",
    description: "Aplicació Android per crear i compartir llistes de la compra i marcar els productes a mesura que els compres. Inclou un catàleg de productes i suggereix la categoria de cada article a partir del nom. Desenvolupada amb Javier Santos com a projecte intermodular de DAM2.",
    technologies: ["Kotlin", "Jetpack Compose", "Material 3", "Firebase Authentication", "Cloud Firestore"],
    repositoryUrl: "https://github.com/XavierHR1/LlistaCompraApp",
  },
  {
    title: "FitnessApp",
    category: "android",
    description: "Aplicació Android amb un catàleg d’exercicis, registre del pes corporal, càlcul de l’IMC i edició del perfil.",
    technologies: ["Kotlin", "Jetpack Compose", "Retrofit"],
    repositoryUrl: "https://github.com/XavierHR1/FitnessApp",
  },
  {
    title: "HorseApp",
    category: "android",
    description: "Aplicació Android que mostra fitxes de cavalls i actualitza el llistat en temps real amb Cloud Firestore.",
    technologies: ["Kotlin", "Jetpack Compose", "Cloud Firestore"],
    repositoryUrl: "https://github.com/XavierHR1/HorseApp",
  },
];
