interface Game {
  rank: number;
  title: string;
  slug: string;
  image: string;
  imageAlt: string;
  developer: string;
  publisher?: string;
  engine?: string;
  releaseDate: string;
  genre: string;
  platforms: string[];
  storeUrl?: string;
  playtime?: string;
  description: string;
  summary: string;
  pros: string[];
  cons: string[];
  linux: string;
  rankingReason: string;
  tags?: string[];
}

export const GAMES: Game[] = [
  {
    rank: 1,
    title: "Disco Elysium - The Final Cut",
    slug: "disco-elysium",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/632470/ss_fbd29930bbad721ce251391d5ec622917b416aed.1920x1080.jpg",
    imageAlt: "Vue isométrique de Revachol dans Disco Elysium",
    developer: "ZA/UM",
    publisher: "ZA/UM",
    engine: "Unity",
    releaseDate: "2019-10-15",
    genre: "RPG / Detective",
    platforms: ["PC", "Mac", "PS4", "PS5", "Xbox", "Switch"],
    storeUrl:
      "https://store.steampowered.com/app/632470/Disco_Elysium__The_Final_Cut/",
    playtime: "30h-50h",
    description:
      "Incarnez un détective amnésique dans une ville en proie au chaos. Un RPG révolutionnaire sans combat traditionnel, où vos compétences sont vos véritables armes.",
    summary:
      "Une expérience narrative unique. Le meilleur système de dialogues jamais créé dans un jeu vidéo.",
    pros: [
      "Écriture exceptionnelle",
      "Système de compétences génial",
      "Direction artistique sublime",
      "Humour noir percutant",
    ],
    cons: ["Pas de combat classique", "Rythme parfois contemplatif"],
    linux:
      "Support natif Linux. Parfois des bugs audio mineurs, réglés avec Proton-GE.",
    rankingReason:
      "L'écriture est d'une qualité littéraire rare. Une œuvre d'art qui traite le joueur comme un adulte intelligent.",
    tags: ["rpg", "story-rich", "choices-matter", "detective"],
  },
  {
    rank: 2,
    title: "No Man's Sky",
    slug: "no-mans-sky",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/275850/47005e90c31a62121610cbf29ce3dcc3c49dfa96/ss_47005e90c31a62121610cbf29ce3dcc3c49dfa96.1920x1080.jpg?t=1765800348",
    imageAlt: "Exploration planétaire dans No Man's Sky",
    developer: "Hello Games",
    publisher: "Hello Games",
    engine: "Havoc",
    releaseDate: "2016-08-12",
    genre: "Open World / Survival / Exploration",
    platforms: ["PC", "PS4", "PS5", "Xbox", "Switch", "Mac"],
    storeUrl: "https://store.steampowered.com/app/275850/No_Mans_Sky/",
    playtime: "+100h",
    description:
      "Un jeu d'exploration et de survie se déroulant dans un univers infini généré de manière procédurale. Explorez des planètes uniques et des formes de vie inconnues.",
    summary:
      "La plus grande rédemption de l'histoire du jeu vidéo. Un univers entier à portée de main.",
    pros: [
      "Contenu titanesque et gratuit",
      "Liberté totale",
      "Magnifique en VR",
      "Mises à jour constantes",
    ],
    cons: [
      "Boucle de gameplay répétitive",
      "Inventaire parfois lourd à gérer",
      "Vieux bugs toujours présents",
    ],
    linux:
      "Fonctionne parfaitement via Proton. Support VR excellent sous Linux.",
    rankingReason:
      "Pour son ambition démesurée enfin accomplie et sa capacité à offrir un sentiment d'émerveillement constant.",
    tags: ["open-world", "space", "exploration", "survival"],
  },
  {
    rank: 3,
    title: "Foxhole",
    slug: "foxhole",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/505460/ss_0f46a6eb53224036d4e67c896ee87f5e364f34a4.1920x1080.jpg",
    imageAlt: "Soldats et logistique sur le champ de bataille de Foxhole",
    developer: "Siege Camp",
    publisher: "Siege Camp",
    engine: "Unreal Engine 4",
    releaseDate: "2022-09-28",
    genre: "Massively Multiplayer / Wargame / Logistics",
    platforms: ["PC"],
    storeUrl: "https://store.steampowered.com/app/505460/Foxhole/",
    playtime: "+200h",
    description:
      "Foxhole est un jeu massivement multijoueur où chaque soldat est un joueur. La guerre est persistante et chaque aspect, de la fabrication des balles au front, dépend des joueurs.",
    summary:
      "Une simulation de guerre totale où la logistique est aussi importante que le combat.",
    pros: [
      "Échelle de conflit incroyable",
      "Coopération indispensable",
      "Économie gérée par les joueurs",
      "Super communauté",
    ],
    cons: ["Très chronophage", "Courbe d'apprentissage abrupte"],
    linux:
      "Support Gold via Proton. Pas de version native mais tourne parfaitement.",
    rankingReason:
      "Il n'existe aucun autre jeu capable de simuler une telle coordination entre des milliers de joueurs simultanément.",
    tags: ["war", "multiplayer", "logistics", "strategy"],
  },
  {
    rank: 4,
    title: "Counter-Strike 2",
    slug: "counter-strike-2",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/730/ss_ef82850f036dac5772cb07dbc2d1116ea13eb163.1920x1080.jpg?t=1749053861",
    imageAlt: "Action de tir tactique dans Counter-Strike 2",
    developer: "Valve",
    publisher: "Valve",
    engine: "Source 2",
    releaseDate: "2023-09-27",
    genre: "FPS / Competitive",
    platforms: ["PC", "Linux"],
    storeUrl: "https://store.steampowered.com/app/730/CounterStrike_2/",
    playtime: "Illimité",
    description:
      "Le successeur de CS:GO. Un jeu de tir tactique à la première personne qui définit les standards de l'e-sport depuis plus de deux décennies.",
    summary: "Le roi du FPS compétitif, modernisé sur un nouveau moteur.",
    pros: ["Gameplay ultra-précis", "Physique des fumigènes"],
    cons: ["Problèmes de triche", "Moins de cartes que CS:GO au lancement"],
    linux: "Support natif Linux par Valve. Performance excellente.",
    rankingReason:
      "Indétrônable dans sa catégorie, c'est la pureté absolue du skill et de la tactique en équipe.",
    tags: ["fps", "competitive", "shooter", "multiplayer"],
  },
  {
    rank: 5,
    title: "Shadow Gambit: The Cursed Crew",
    slug: "shadow-gambit",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1545560/ss_ce45a6e3761279a809fd7db91c9e948e1ab78b08.1920x1080.jpg?t=1769171508",
    imageAlt: "Pirates fantômes en mission d'infiltration",
    developer: "Mimimi Games",
    publisher: "Mimimi Games",
    engine: "Unity",
    releaseDate: "2023-08-17",
    genre: "Stealth / Strategy / Real-time Tactics",
    platforms: ["PC", "PS5", "Xbox Series"],
    storeUrl:
      "https://store.steampowered.com/app/1545560/Shadow_Gambit_The_Cursed_Crew/",
    playtime: "25h-40h",
    description:
      "Rejoignez un navire fantôme et rassemblez un équipage de pirates maudits. Utilisez des pouvoirs magiques pour infiltrer les forteresses de l'Inquisition.",
    summary:
      "Le summum du genre infiltration tactique par les maîtres du genre.",
    pros: [
      "Liberté d'approche totale",
      "Personnages hauts en couleur",
      "Mécanique de save intégrée au lore",
    ],
    cons: [
      "Le dernier jeu du studio Mimimi",
      "Peut sembler répétitif sur la fin",
    ],
    linux: "Fonctionne impeccablement avec Proton (Platinum).",
    rankingReason:
      "Une lettre d'adieu parfaite pour Mimimi Games, sublimant la formule de Desperados et Shadow Tactics.",
    tags: ["stealth", "tactical", "pirates", "strategy"],
  },
  {
    rank: 6,
    title: "Intravenous",
    slug: "intravenous",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1486630/ss_3b8b9b535a4c883bad2ab47f50453a815ee651fe.1920x1080.jpg?t=1757946721",
    imageAlt: "Infiltration en vue de dessus dans Intravenous",
    developer: "Explosive Squat Games",
    publisher: "Explosive Squat Games",
    engine: "Love2D",
    releaseDate: "2021-07-26",
    genre: "Stealth / Top-Down Shooter",
    platforms: ["PC"],
    storeUrl: "https://store.steampowered.com/app/1486630/Intravenous/",
    playtime: "10h-15h",
    description:
      "Un hommage brutal aux premiers Splinter Cell. Infiltrez-vous dans l'ombre ou déclenchez un carnage dans ce jeu d'action tactique exigeant.",
    summary: "Un mélange parfait entre Hotline Miami et Splinter Cell.",
    pros: [
      "IA très réactive",
      "Gestion de la lumière et du bruit poussée",
      "Grande rejouabilité",
    ],
    cons: ["Expérience assez courte"],
    linux: "Très stable via Proton.",
    rankingReason:
      "Pour son respect des mécaniques de furtivité hardcore qui se font rares aujourd'hui.",
    tags: ["stealth", "tactical", "hardcore", "action"],
  },
  {
    rank: 7,
    title: "Hades",
    slug: "hades",
    image:
      "https://shared.fastly.steamstatic.com/store_item_assets/steam/apps/1145360/ss_5e52844b891b54608eb51a850d6b53313eeed0f7.1920x1080.jpg?t=1758127023",
    imageAlt: "Zagreus combattant dans les enfers",
    developer: "Supergiant Games",
    publisher: "Supergiant Games",
    engine: "The Forge (Interne)",
    releaseDate: "2020-09-17",
    genre: "Roguelike / Action / Hack and Slash",
    platforms: ["PC", "Mac", "PS4", "PS5", "Xbox", "Switch", "iOS"],
    storeUrl: "https://store.steampowered.com/app/1145360/Hades/",
    playtime: "40h-100h",
    description:
      "Défiez le dieu des morts et frayez-vous un chemin hors des Enfers dans ce rogue-like dungeon crawler récompensé à de multiples reprises.",
    summary: "Le jeu qui a réconcilié tout le monde avec le genre Roguelite.",
    pros: [
      "Narration parfaitement intégrée à la mort",
      "Direction artistique et musique incroyables",
      "Combat dynamique",
    ],
    cons: ["L'aspect grind pour voir la vraie fin"],
    linux:
      "Support exceptionnel via Proton, fonctionne mieux que sur Windows pour certains.",
    rankingReason:
      "Une perfection de design où chaque mort fait avancer l'histoire. Un chef-d'œuvre de Supergiant Games.",
    tags: ["roguelike", "action", "mythology", "hack-and-slash"],
  },
];
