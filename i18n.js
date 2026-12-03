const messages = {
  en: {
    pageTitle: 'Miguel Rodríguez — Game development portfolio',
    metaDescription: 'Miguel Rodríguez’s game development portfolio: projects, development process and contact information.',
    skip: 'Skip to content', home: 'Miguel Rodríguez, home', navigation: 'Main navigation',
    projects: 'Projects', about: 'About me', contact: 'Contact', language: 'Language',
    footer: 'A small selection of worlds to build.',
    heroTitle: 'Ideas that<br>become<br><span class="blue">worlds.</span>',
    hello: 'Hi, I’m Miguel “Lonflis”.',
    intro: 'This is my personal game development portfolio, where I add and update my projects. I’ve always been passionate about games, and that passion has inspired me to build worlds like the ones I’ve enjoyed exploring as a player. I specialize in programming, particularly gameplay and game mechanics.',
    explore: 'Explore projects', aboutLink: 'A little about me',
    portal: 'Geometric illustration of a blue portal on a platform',
    visualCaption: 'THE NEXT WORLD STARTS HERE', concept: 'CONCEPT / 001',
    specialties: 'Specialties', gameplay: 'Gameplay', mechanics: 'Mechanics', systems: 'Systems', interaction: 'Interaction',
    selectedProjects: 'Selected projects', filter: 'Filter projects by genre', all: 'All',
    project: 'project', projectPlural: 'projects', forNow: ', for now',
    projectBadge: 'PROJECT', projectDetails: 'View details of {title}', cover: 'Cover of {title}', exploreProject: 'Explore project',
    aboutFirst: 'A brief story about you will go here: how you started making games, what you enjoy about the process and where you want to take your work.',
    aboutSecond: 'We can add your specialty, your usual tools and what defines the way you work. A short, personal text in your own voice.',
    contactTitle: 'Let’s create something interesting<span class="blue">?</span>',
    contactCopy: 'You can reach me by email or through LinkedIn.', email: 'Email',
    back: 'Back to projects', genre: 'Genre', platform: 'Platform', engine: 'Engine',
    play: 'Play on itch.io', showcase: 'Watch showcase', trailer: 'Watch trailer',
    onPage: 'On this page', aboutGame: 'About the game', gallery: 'Screenshots & gameplay', technical: 'Technical details',
    enlarge: 'Enlarge', enlargeImage: 'Enlarge image', selectScreenshot: 'Select screenshot',
    playGif: 'Play GIF', stopGif: 'Stop GIF', gifHint: 'The animation loads when you play it.',
    gifLoading: 'Loading animation…', gifPlaying: 'Animation playing.', gifError: 'The animation could not be loaded. Please try again.',
    allProjects: 'All projects', nextProject: 'Next project', enlargedImage: 'Enlarged image of {title}', closeImage: 'Close enlarged image', close: 'Close ×'
  },
  es: {
    pageTitle: 'Miguel Rodríguez — Portfolio de videojuegos',
    metaDescription: 'Portfolio de videojuegos de Miguel Rodríguez: proyectos, proceso de desarrollo y contacto.',
    skip: 'Saltar al contenido', home: 'Miguel Rodríguez, inicio', navigation: 'Navegación principal',
    projects: 'Proyectos', about: 'Sobre mí', contact: 'Contacto', language: 'Idioma',
    footer: 'Una pequeña selección de mundos por construir.',
    heroTitle: 'Ideas que se<br>convierten en<br><span class="blue">mundos.</span>',
    hello: 'Hola, soy Miguel «Lonflis».',
    intro: 'Este es mi portfolio personal de videojuegos, donde voy añadiendo y actualizando mis proyectos. Siempre me han apasionado los videojuegos, y esa pasión me ha llevado a querer construir mundos como los que he disfrutado jugando. Mi especialidad es la programación, especialmente el gameplay y las mecánicas de juego.',
    explore: 'Explorar proyectos', aboutLink: 'Un poco sobre mí',
    portal: 'Ilustración geométrica de un portal azul sobre una plataforma',
    visualCaption: 'EL SIGUIENTE MUNDO EMPIEZA AQUÍ', concept: 'CONCEPTO / 001',
    specialties: 'Especialidades', gameplay: 'Gameplay', mechanics: 'Mecánicas', systems: 'Sistemas', interaction: 'Interacción',
    selectedProjects: 'Proyectos seleccionados', filter: 'Filtrar proyectos por género', all: 'Todos',
    project: 'proyecto', projectPlural: 'proyectos', forNow: ', de momento',
    projectBadge: 'PROYECTO', projectDetails: 'Ver detalles de {title}', cover: 'Portada de {title}', exploreProject: 'Explorar el proyecto',
    aboutFirst: 'Aquí irá una breve historia sobre ti: cómo empezaste a crear videojuegos, qué disfrutas del proceso y hacia dónde quieres llevar tu trabajo.',
    aboutSecond: 'Podremos añadir tu especialidad, tus herramientas habituales y aquello que define tu forma de trabajar. Un texto cercano, breve y con tu propia voz.',
    contactTitle: '¿Creamos algo interesante<span class="blue">?</span>',
    contactCopy: 'Puedes contactar conmigo por correo o a través de LinkedIn.', email: 'Correo electrónico',
    back: 'Volver a los proyectos', genre: 'Género', platform: 'Plataforma', engine: 'Motor',
    play: 'Jugar en itch.io', showcase: 'Ver showcase', trailer: 'Ver tráiler',
    onPage: 'En esta ficha', aboutGame: 'Sobre el juego', gallery: 'Capturas y gameplay', technical: 'Detalles técnicos',
    enlarge: 'Ampliar', enlargeImage: 'Ampliar imagen', selectScreenshot: 'Seleccionar captura',
    playGif: 'Reproducir GIF', stopGif: 'Detener GIF', gifHint: 'La animación se carga al reproducirla.',
    gifLoading: 'Cargando animación…', gifPlaying: 'Animación en reproducción.', gifError: 'No se pudo cargar la animación. Puedes volver a intentarlo.',
    allProjects: 'Todos los proyectos', nextProject: 'Siguiente proyecto', enlargedImage: 'Imagen ampliada de {title}', closeImage: 'Cerrar imagen ampliada', close: 'Cerrar ×'
  }
};

// Translated copy shares the original assets, links and project identifiers.
const englishProjects = {
  'tower-foundry': {
    genre: 'Defense', description: 'Modular defenses and first-person combat against waves of enemies.',
    tags: ['Tower defense', 'FPS', 'Modular construction'],
    premise: 'Tower Foundry is a survival game in which endless waves of enemies try to destroy your base.',
    experience: 'Buy and research modules to build automated turrets that keep enemies at bay.',
    technicalDetails: [
      {title: 'Modular turret system', paragraphs: [
        'One of Tower Foundry’s features is its modular system for building automated turrets. Players can buy modules with different behaviors and stats and combine them to configure their defenses.',
        'The system is based on attachment points, or slots. Each module occupies a slot compatible with its type and exposes new slots for connecting other modules. This creates a tree structure in which each part attaches to the previous ones according to its type.',
        'Different configurations produce turrets with different behaviors and stats, depending on the modules used.'
      ]},
      {title: 'Technology tree and unlocks', paragraphs: [
        'To provide progression from basic modules to more powerful ones, Tower Foundry has an unlock system organized as a technology tree.',
        'Before unlocking a module, players must unlock the modules that precede it in the tree. These requirements allow gradual progression toward more powerful options.'
      ]},
      {title: 'An interface that adapts to each turret', paragraphs: [
        'A turret’s stats depend on the modules it contains. Each configuration uses different attributes, so the information displayed needs to adapt to its characteristics.',
        'Tower Foundry therefore includes a system that generates each turret’s details interface based on its applicable stats. Players can see the information relevant to each configuration.'
      ]},
      {title: 'Module durability and condition', paragraphs: [
        'During combat, the modules that make up a turret lose durability and deteriorate. This degradation reduces their stats and affects the turret’s performance.',
        'For example, a worn barrel loses accuracy, while a structural module may have a reduced rotation speed. Each module’s condition therefore affects how the whole turret works.'
      ]}
    ],
    media: [
      {label: 'First-person view', alt: 'First-person view with a pistol, defense platforms and a quick-access inventory.', caption: 'First-person view · Weapons, quick-access inventory and defense preparation.'},
      {label: 'Combat', alt: 'First-person rifle combat while a turret fires at enemies.', caption: 'Combat · The player and the turrets work together to defend the base.'},
      {label: 'Modules in motion', alt: 'Animated GIF of a turret’s modular assembly in Tower Foundry.', caption: 'Modular assembly · An animated sequence of the turret system.'}
    ]
  },
  'house-edge-simulator': {
    genre: 'Simulation', scope: 'Simulation', slogan: 'Create and manage a sports betting empire',
    description: 'Run a sports betting business: choose matches, adjust the odds and find customers.',
    tags: ['Simulation', 'Management', 'Sports betting'],
    coverAlt: 'House Edge Simulator cover featuring the game title, an odds board and a sports newspaper.',
    premise: 'House Edge Simulator puts you in charge of a sports betting business. Choose which matches to offer bets on, adjust the odds for each team and find customers who want to take part.',
    experience: 'Read the newspaper every morning, look for relevant events that could affect the teams and keep adjusting the odds to maximize profits. With good management, the house always wins.',
    technicalDetails: [
      {title: 'Newspaper', paragraphs: [
        'The newspaper is the central element of House Edge Simulator. It publishes the upcoming match schedule and events that may affect team performance.',
        'It is built using different layouts containing slots for news articles. Each article calculates its relevance and takes up a larger or smaller slot accordingly.',
        'After each match, the newspaper also publishes the result.'
      ]},
      {title: 'Odds manager', paragraphs: [
        'To calculate the odds for each match, players set each team’s probability of winning and the level of risk they want to take.',
        'Probabilities are based on team strength. Each team has a base strength that can vary with its current form, home advantage and events such as a star player transferring to another team or the coach resigning.',
        'The risk level of the odds affects customer acquisition. More generous odds attract more participants, but an unfavorable result can lead to major losses for the player.',
        'More conservative odds attract fewer customers but keep the risk more manageable.'
      ]},
      {title: 'Match scheduler', paragraphs: [
        'House Edge Simulator includes a league system that defines which days of the week matchdays take place.',
        'The schedule generates fixtures using a double round-robin format: each team plays every opponent twice, once at home and once away.',
        'The scheduler assigns matches to the designated days and distributes their start times to avoid overlaps.'
      ]}
    ],
    media: [
      {label: 'Odds management', alt: 'Betting markets board showing matches, odds, probabilities, risk and public interest.', caption: 'Odds management · Choose matches and adjust betting markets.'},
      {label: 'Daily newspaper', alt: 'Daily News front page showing upcoming matches on a street in the game.', caption: 'Daily newspaper · Read the sports news every morning.'},
      {label: 'News and matches', alt: 'Newspaper pages with news and details of upcoming matches between teams.', caption: 'News and matches · Look for events that could affect the teams.'},
      {label: 'Customers and bets', alt: 'Interaction with a customer requesting a bet, with options to accept or reject it.', caption: 'Customers and bets · Review and manage customers’ proposals.'}
    ]
  },
  'neon-maze': {
    genre: 'Puzzles', scope: 'Puzzle',
    availability: 'The game was published on the Play Store but was later delisted due to an issue.',
    description: 'Explore mazes by switching between different views to reconstruct them mentally and find the exit.',
    tags: ['Puzzles', 'Mazes', 'View switching'],
    coverAlt: 'Neon Maze cover with violet and white neon lettering on a starry background.',
    premise: 'Neon Maze is a puzzle game in which you navigate mazes without being able to see the whole layout. To find your way, you must switch between different views and reconstruct the maze in your mind.',
    experience: 'Each view shows part of the information: the player, vertical walls, horizontal walls or enemies. The goal is to reach the exit without colliding with enemies along the way.',
    technicalDetails: [
      {title: 'Procedural level generation', paragraphs: [
        'To speed up level design and development, Neon Maze includes a tool that can build complete levels from a black-and-white maze image.',
        'The system reads the image pixel by pixel, checks each pixel’s color and builds the walls based on that information.',
        'It uses each wall’s dimensions to determine whether it is vertical or horizontal and assigns it to the corresponding view.'
      ]},
      {title: 'Ads and in-game purchases', paragraphs: [
        'As an experiment, Neon Maze integrates interstitial ads and a fully functional in-game purchase interface.'
      ]}
    ],
    media: [
      {label: 'Maze layout', alt: 'Maze layout with neon walls, a green player, pink enemies and an exit.', caption: 'Level design · The layout of the maze, walls and enemies.'},
      {label: 'Player view', alt: 'Player view showing a green dot and the exit marker on a starry background.', caption: 'Player view · Locate yourself and the exit.'},
      {label: 'Vertical walls', alt: 'View of the maze’s vertical walls illuminated in pink.', caption: 'Vertical walls · One part of the maze’s structure.'},
      {label: 'Horizontal walls', alt: 'View of the maze’s horizontal walls illuminated in cyan.', caption: 'Horizontal walls · Complete the wall layout in your mind.'},
      {label: 'Enemy view', alt: 'View of a pink enemy against the game’s starry background.', caption: 'Enemy view · Identify the obstacles you need to avoid.'},
      {label: 'Main menu', alt: 'Neon Maze main menu with a pink title and a green play button.', caption: 'Main menu · Neon Maze’s visual identity.'}
    ]
  },
  'gears-of-hell': {
    slogan: 'How long can you survive in a factory overrun with enemies?',
    description: 'Survive endless waves of enemies by buying and upgrading your weapons and abilities.',
    tags: ['Roguelike', 'Survival', 'Team project'],
    coverAlt: 'Gears of Hell cover with the game’s white logo on a black background.',
    premise: 'Gears of Hell is a team project developed during a university degree in Game Development. It is a roguelike in which players must survive endless waves of enemies by buying and upgrading their weapons and abilities.',
    experience: 'It is playable in the browser on both desktop and mobile devices.',
    participation: 'My contribution focused on optimizing the mobile version and developing the roguelike systems for buying and upgrading weapons and perks.',
    media: [
      {label: 'Combat', alt: 'Top-down combat in a factory, with enemies, weapons, health and ammunition indicators.', caption: 'Combat · Survive waves of enemies inside the factory.'},
      {label: 'Shop and upgrades', alt: 'Gears of Hell shop showing weapons and perks available to buy and upgrade.', caption: 'Shop and upgrades · Buy weapons and perks to face the next waves.'}
    ]
  },
  'war-room': {
    description: 'A virtual reality shooter demo with different weapons, a shooting range and a skill course.',
    tags: ['Virtual reality', 'FPS', 'Final degree project'],
    coverAlt: 'Aerial view of War Room’s shooting range, with targets, obstacles and a building beside a desert area.',
    premise: 'War Room was presented as my final degree project. It is a virtual reality shooter demo for Meta Quest 2, featuring a variety of weapons, each with its own mechanics.',
    experience: 'It includes a shooting range where you can try every weapon at your own pace and a skill course to put your abilities to the test.',
    technicalDetails: [{title: 'Realistic weapon mechanics', paragraphs: [
      'Each weapon type has its own interaction mechanics. With the bow, the tension applied to the string determines the force of the arrow’s release.',
      'Firearms use manual reloading: players must remove the empty magazine, insert a new one and operate the bolt to chamber a round.',
      'With the sniper rifle, players must align the weapon correctly with their eyes to look through the scope.'
    ]}],
    media: [
      {label: 'Rifle', alt: 'Virtual reality view of a rifle aimed at targets on the shooting range.', caption: 'Rifle · Try out the weapons on the shooting range.'},
      {label: 'Sniper rifle', alt: 'View through a sniper rifle’s scope aimed at a target.', caption: 'Sniper rifle · Aim at targets through the scope.'},
      {label: 'Bow', alt: 'Using a bow in virtual reality in front of the shooting range targets.', caption: 'Bow · One of the weapons available in the demo.'},
      {label: 'Settings', alt: 'Virtual reality settings menu with movement, turning and sound options.', caption: 'Settings · Movement, turning and sound options.'}
    ]
  }
};

let language = 'en';
try {
  const savedLanguage = localStorage.getItem('portfolio-language');
  if (savedLanguage === 'es' || savedLanguage === 'en') language = savedLanguage;
} catch { /* The English default also works when browser storage is unavailable. */ }

function t(key, values = {}) {
  const message = messages[language][key];
  if (message === undefined) throw new Error('Missing translation: ' + key);
  return message.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? '');
}

function localizeProjects(source) {
  return source.map(project => {
    const translated = englishProjects[project.id];
    if (language === 'es') return {
      ...project, genreId: project.genre,
      platform: project.platform === 'Mobile' ? 'Móvil' : project.platform,
      ...(project.id === 'tower-foundry' ? {slogan: 'Construye, defiende, investiga y repite', scope: 'Defensa de torres / FPS', tags: ['Defensa de torres', 'FPS', 'Construcción modular']} : {}),
      ...(project.id === 'war-room' ? {slogan: 'Shooter en realidad virtual'} : {})
    };
    return {...project, ...translated, genreId: project.genre,
      media: project.media.map((item, index) => ({...item, ...translated.media[index]}))};
  });
}
