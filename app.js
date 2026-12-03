const spanishProjects = [
  {
    id: 'tower-foundry', title: 'Tower Foundry', genre: 'Defensa', real: true,
    platform: 'PC',
    slogan: 'Build, Defend, Research & Repeat',
    engine: 'Unity', playUrl: 'https://lonflisstudio.itch.io/tower-foundry',
    trailerUrl: 'https://www.youtube.com/watch?v=bICT4Yyma0A',
    description: 'Defensas modulares y combate en primera persona frente a oleadas de enemigos.',
    tags: ['Tower defense', 'FPS', 'Construcción modular'],
    role: 'Por documentar', scope: 'Tower defense / FPS',
    cover: './assets/tower-foundry/cover.png',
    premise: 'Tower Foundry es un juego de supervivencia en el que infinitas oleadas de enemigos tratarán de destruir tu base.',
    experience: 'Compra e investiga módulos para construir torretas automáticas que mantengan alejados a los enemigos.',
    technicalDetails: [{
      title: 'Sistema modular de torretas',
      paragraphs: [
        'Una de las características de Tower Foundry es su sistema modular de construcción de torretas automatizadas. El jugador puede comprar módulos con distintos comportamientos y estadísticas y combinarlos para configurar sus defensas.',
        'El sistema se basa en puntos de acoplamiento (slots). Cada módulo ocupa un slot compatible con su tipo y expone nuevos slots para conectar otros módulos. Así se forma una estructura en árbol en la que cada pieza se acopla a las anteriores según su tipo.',
        'Las diferentes configuraciones dan lugar a torretas con comportamientos y estadísticas distintos, según los módulos que las componen.'
      ]
    }, {
      title: 'Árbol tecnológico de desbloqueos',
      paragraphs: [
        'Para establecer una progresión entre los módulos más básicos y los más potentes, Tower Foundry cuenta con un sistema de desbloqueos organizado como un árbol tecnológico.',
        'Antes de desbloquear un módulo, el jugador debe haber desbloqueado los módulos que lo preceden en el árbol. Estos requisitos permiten avanzar de forma gradual hacia opciones más potentes.'
      ]
    }, {
      title: 'Interfaz adaptable a cada torreta',
      paragraphs: [
        'Las estadísticas de una torreta dependen de los módulos que la componen. Cada configuración utiliza unos atributos u otros, por lo que la información que se muestra debe adaptarse a sus características.',
        'Para ello, Tower Foundry cuenta con un sistema que genera la interfaz de detalles de cada torreta en función de las estadísticas que le corresponden. Así, el jugador puede consultar la información relevante de cada configuración.'
      ]
    }, {
      title: 'Durabilidad y estado de los módulos',
      paragraphs: [
        'Durante el combate, los módulos que componen una torreta pierden durabilidad y se degradan. Esta degradación reduce sus estadísticas y afecta al rendimiento de la torreta.',
        'Por ejemplo, un cañón degradado pierde precisión, mientras que una estructura puede ver reducida su velocidad de giro. De este modo, el estado de cada módulo influye en el funcionamiento del conjunto.'
      ]
    }],
    media: [
      {src: './assets/tower-foundry/vista-primera-persona.png', label: 'Primera persona', alt: 'Vista en primera persona con una pistola, plataformas de defensa e inventario rápido.', caption: 'Primera persona · Armas, inventario rápido y preparación de las defensas.'},
      {src: './assets/tower-foundry/combate.jpg', label: 'Combate', alt: 'Combate con un rifle en primera persona mientras una torreta dispara contra enemigos.', caption: 'Combate · El jugador y las torretas participan en la defensa.'},
      {src: './assets/tower-foundry/modulos-orbita.gif?v=20261203-orbit-v2', poster: './assets/tower-foundry/construccion-modular.png', animated: true, label: 'Módulos en movimiento', alt: 'GIF del montaje modular de una torreta en Tower Foundry.', caption: 'Montaje modular · Secuencia animada del sistema de torretas.'}
    ]
  },
  {
    id: 'house-edge-simulator', title: 'House Edge Simulator', genre: 'Simulador', real: true,
    platform: 'PC',
    slogan: 'Crea y gestiona un imperio de apuestas deportivas',
    engine: 'Unity', playUrl: 'https://lonflisstudio.itch.io/house-edge-simulator',
    description: 'Dirige una casa de apuestas deportivas: selecciona partidos, ajusta las cuotas y busca clientes.',
    tags: ['Simulador', 'Gestión', 'Apuestas deportivas'], scope: 'Simulador',
    cover: './assets/house-edge-simulator/cover.png', coverWidth: 315, coverHeight: 250,
    coverAlt: 'Portada de House Edge Simulator, con el título del juego, una pizarra de cuotas y un periódico deportivo.',
    premise: 'House Edge Simulator te convierte en el director de una casa de apuestas deportivas. Deberás seleccionar los partidos para los que ofrecer apuestas, ajustar las cuotas de cada equipo y buscar clientes que quieran participar.',
    experience: 'Lee el periódico cada mañana, busca eventos relevantes que puedan influir en los equipos y ajusta las cuotas constantemente para maximizar las ganancias. Si lo gestionas bien, la casa siempre gana.',
    technicalDetails: [{
      title: 'Periódico',
      paragraphs: [
        'El periódico es el elemento central de House Edge Simulator. Publica el calendario de los próximos partidos y los eventos que pueden influir en el rendimiento de los equipos.',
        'Se construye a partir de distintas distribuciones (layouts), formadas por espacios (slots) para las noticias. Cada noticia calcula su relevancia y, en función de ella, ocupa un espacio de mayor o menor tamaño.',
        'Después de cada partido, el periódico también publica el resultado del encuentro.'
      ]
    }, {
      title: 'Gestor de cuotas',
      paragraphs: [
        'Para calcular las cuotas de cada partido, el jugador establece la probabilidad de victoria de cada equipo y el nivel de riesgo que quiere asumir.',
        'Las probabilidades se basan en la fuerza de los equipos. Cada uno tiene una fuerza base que puede variar según su estado de forma, la ventaja de jugar como local y determinados eventos, como el fichaje de un jugador estrella por otro equipo o la dimisión del entrenador.',
        'El riesgo de las cuotas influye en la captación de clientes. Unas cuotas más generosas atraen a más participantes, pero un resultado desfavorable puede suponer grandes pérdidas para el jugador.',
        'Unas cuotas más conservadoras atraen a menos clientes, pero permiten mantener un riesgo más controlado.'
      ]
    }, {
      title: 'Planificador de partidos',
      paragraphs: [
        'House Edge Simulator cuenta con un sistema de liga que establece los días de la semana en los que se disputan las jornadas.',
        'El calendario genera los encuentros siguiendo un formato de todos contra todos a doble vuelta (double round robin): cada equipo se enfrenta dos veces a cada uno de sus rivales, una como local y otra como visitante.',
        'El planificador asigna los partidos a los días establecidos y distribuye sus horarios para evitar solapamientos.'
      ]
    }],
    media: [
      {src: './assets/house-edge-simulator/board.png', label: 'Gestión de cuotas', alt: 'Pizarra de mercados de apuestas con partidos, cuotas, probabilidades, riesgo e interés del público.', caption: 'Gestión de cuotas · Selección de partidos y ajuste de los mercados de apuestas.', width: 2560, height: 1440},
      {src: './assets/house-edge-simulator/newspaper-cover.png', label: 'Periódico diario', alt: 'Portada del periódico Daily News con los próximos partidos, en una calle del juego.', caption: 'Periódico diario · Consulta la información deportiva cada mañana.', width: 2560, height: 1440},
      {src: './assets/house-edge-simulator/newspaper.png', label: 'Noticias y partidos', alt: 'Páginas del periódico con noticias y detalles de los próximos enfrentamientos entre equipos.', caption: 'Noticias y partidos · Busca eventos que puedan influir en los equipos.', width: 2560, height: 1440},
      {src: './assets/house-edge-simulator/npc-ui.png', label: 'Clientes y apuestas', alt: 'Interacción con una clienta que solicita una apuesta, con opciones para aceptarla o rechazarla.', caption: 'Clientes y apuestas · Consulta y gestiona las propuestas de los participantes.', width: 2560, height: 1440}
    ]
  },
  {
    id: 'neon-maze', title: 'Neon Maze', genre: 'Puzles', real: true,
    platform: 'Mobile',
    engine: 'Unity', scope: 'Puzle',
    availability: 'El juego estuvo publicado en Play Store, pero fue descatalogado debido a un inconveniente.',
    description: 'Recorre laberintos alternando entre distintas vistas para reconstruirlos mentalmente y encontrar la salida.',
    tags: ['Puzles', 'Laberintos', 'Cambio de vistas'],
    cover: './assets/neon-maze/cover.jpg', coverWidth: 450, coverHeight: 450,
    coverAlt: 'Portada de Neon Maze, con letras de neón violetas y blancas sobre un fondo estrellado.',
    premise: 'Neon Maze es un juego de puzles en el que tendrás que recorrer laberintos sin poder verlos completos. Para orientarte, deberás alternar entre distintas vistas y reconstruir mentalmente su distribución.',
    experience: 'Cada vista muestra una parte de la información: el jugador, las paredes verticales, las paredes horizontales o los enemigos. El objetivo es llegar a la salida sin chocar con los enemigos por el camino.',
    technicalDetails: [{
      title: 'Generación procedural de niveles',
      paragraphs: [
        'Para agilizar el diseño y desarrollo de niveles, Neon Maze cuenta con una herramienta capaz de construir niveles completos a partir de una imagen de un laberinto en blanco y negro.',
        'El sistema recorre la imagen píxel a píxel, comprueba el color de cada uno y construye las paredes en función de esa información.',
        'Según las dimensiones de cada pared, determina si es vertical u horizontal y la asigna a la vista correspondiente.'
      ]
    }, {
      title: 'Implementación de anuncios y compras in-game',
      paragraphs: [
        'A modo de prueba, Neon Maze integra anuncios intersticiales (interstitial) y una interfaz de compras dentro del juego completamente funcional.'
      ]
    }],
    media: [
      {src: './assets/neon-maze/level.jpg', label: 'Diseño del laberinto', alt: 'Diseño de un laberinto con paredes de neón, el jugador en verde, enemigos rosas y una salida.', caption: 'Diseño del nivel · Distribución del laberinto, las paredes y los enemigos.', width: 921, height: 450},
      {src: './assets/neon-maze/player-view.jpg', label: 'Vista del jugador', alt: 'Vista del jugador: un punto verde y la señal de salida sobre un fondo estrellado.', caption: 'Vista del jugador · Localiza tu posición y la salida.', width: 800, height: 450},
      {src: './assets/neon-maze/vertical-view.jpg', label: 'Paredes verticales', alt: 'Vista de las paredes verticales del laberinto, iluminadas en rosa.', caption: 'Paredes verticales · Una parte de la estructura del laberinto.', width: 800, height: 450},
      {src: './assets/neon-maze/horizontal-view.jpg', label: 'Paredes horizontales', alt: 'Vista de las paredes horizontales del laberinto, iluminadas en cian.', caption: 'Paredes horizontales · Completa mentalmente la distribución de las paredes.', width: 800, height: 450},
      {src: './assets/neon-maze/enemies-view.jpg', label: 'Vista de enemigos', alt: 'Vista de un enemigo rosa sobre el fondo estrellado del juego.', caption: 'Vista de enemigos · Identifica los obstáculos que debes evitar.', width: 800, height: 450},
      {src: './assets/neon-maze/main-menu.jpg', label: 'Menú principal', alt: 'Menú principal de Neon Maze con el título rosa y un botón de inicio verde.', caption: 'Menú principal · La identidad visual de Neon Maze.', width: 800, height: 450}
    ]
  },
  {
    id: 'gears-of-hell', title: 'Gears of Hell', genre: 'Roguelike', real: true,
    slogan: '¿Cuánto tiempo podrás sobrevivir en una fábrica infestada de enemigos?',
    platform: 'Web', engine: 'Unity', scope: 'Roguelike',
    playUrl: 'https://punicgames.itch.io/gears-of-hell',
    trailerUrl: 'https://www.youtube.com/watch?v=AJOldRpuy-M',
    description: 'Sobrevive a infinitas oleadas de enemigos comprando y mejorando tus armas y habilidades.',
    tags: ['Roguelike', 'Supervivencia', 'Proyecto en equipo'],
    cover: './assets/gears-of-hell/cover.png', coverWidth: 2559, coverHeight: 1439,
    coverAlt: 'Portada de Gears of Hell, con el logotipo blanco del juego sobre un fondo negro.',
    premise: 'Gears of Hell es un proyecto desarrollado en equipo durante el grado universitario de Desarrollo de Videojuegos. Es un roguelike en el que el jugador debe sobrevivir a infinitas oleadas de enemigos comprando y mejorando sus armas y habilidades.',
    experience: 'Se puede jugar desde el navegador, tanto en ordenador como en móvil.',
    participation: 'Mi aportación al proyecto se centró en optimizar la versión móvil y desarrollar las mecánicas roguelike de compra y mejora de armas y ventajas.',
    technicalDetails: [],
    media: [
      {src: './assets/gears-of-hell/combat.png', label: 'Combate', alt: 'Combate con vista cenital en una fábrica, con enemigos, armas y los indicadores de salud y munición.', caption: 'Combate · Sobrevive a las oleadas de enemigos dentro de la fábrica.', width: 2559, height: 1439},
      {src: './assets/gears-of-hell/shop.png', label: 'Tienda y mejoras', alt: 'Tienda de Gears of Hell con armas y ventajas disponibles para comprar y mejorar.', caption: 'Tienda y mejoras · Compra armas y ventajas para afrontar las siguientes oleadas.', width: 2559, height: 1439}
    ]
  },
  {
    id: 'war-room', title: 'War Room', genre: 'FPS', real: true,
    slogan: 'VR shooter', platform: 'Meta Quest 2', engine: 'Unity', scope: 'FPS',
    showcaseUrl: 'https://www.youtube.com/watch?v=VLtOS5gIGAI',
    description: 'Una demo de shooter en realidad virtual con distintas armas, un campo de tiro y un circuito de habilidad.',
    tags: ['Realidad virtual', 'FPS', 'Trabajo de fin de grado'],
    cover: './assets/war-room/sky-view.jpg', coverWidth: 589, coverHeight: 450,
    coverAlt: 'Vista aérea del campo de tiro de War Room, con dianas, obstáculos y un edificio junto a una zona desértica.',
    premise: 'War Room fue presentado como mi trabajo de fin de grado. Es una demo de un shooter en realidad virtual para Meta Quest 2 que incluye distintas armas, cada una con sus propias mecánicas.',
    experience: 'Cuenta con un campo de tiro donde puedes probar todas las armas con calma y un circuito de habilidad para poner a prueba tu destreza.',
    technicalDetails: [{
      title: 'Mecánicas de armas realistas',
      paragraphs: [
        'Cada tipo de arma cuenta con mecánicas de interacción propias. En el arco, la tensión aplicada a la cuerda determina la fuerza con la que se dispara la flecha.',
        'Las armas de fuego incorporan una recarga manual: el jugador debe retirar el cargador vacío, colocar uno nuevo y accionar el cerrojo para introducir una bala en la recámara.',
        'En el rifle de precisión, el jugador debe alinear correctamente el arma con sus ojos para poder mirar a través de la mira.'
      ]
    }],
    media: [
      {src: './assets/war-room/rifle.png', label: 'Rifle', alt: 'Vista en realidad virtual de un rifle apuntando hacia las dianas del campo de tiro.', caption: 'Rifle · Prueba las armas en el campo de tiro.', width: 2559, height: 1439},
      {src: './assets/war-room/sniper.png', label: 'Rifle de precisión', alt: 'Vista a través de la mira de un rifle de precisión apuntando a una diana.', caption: 'Rifle de precisión · Apunta a las dianas a través de la mira.', width: 2559, height: 1439},
      {src: './assets/war-room/bow.png', label: 'Arco', alt: 'Uso de un arco en realidad virtual frente a las dianas del campo de tiro.', caption: 'Arco · Una de las armas disponibles en la demo.', width: 2559, height: 1439},
      {src: './assets/war-room/settings.png', label: 'Ajustes', alt: 'Menú de ajustes en realidad virtual con opciones de movimiento, giro y sonido.', caption: 'Ajustes · Opciones de movimiento, giro y sonido.', width: 2559, height: 1439}
    ]
  }
];

let projects = localizeProjects(spanishProjects);
let selectedFilter = 'all';
let selectedMedia = 0;
const main = document.querySelector('main');
let lastRoute = '';
function card(project) {
  return `<a class="project-card featured-project" href="#proyecto/${project.id}" aria-label="${t('projectDetails', {title: project.title})}"><div class="project-image"><img src="${project.cover}" alt="${project.coverAlt || t('cover', {title: project.title})}" width="${project.coverWidth || 630}" height="${project.coverHeight || 500}" loading="lazy"><span class="image-label">${t('projectBadge')}</span></div><div class="featured-copy"><h3>${project.title}<span class="blue">.</span></h3><p>${project.description}</p><div class="project-tags">${project.tags.map(tag=>`<span>${tag}</span>`).join('')}</div><span class="featured-link">${t('exploreProject')}</span></div></a>`;
}

function home() {
  document.title = t('pageTitle');
  main.innerHTML = `<div class="container fade-in"><section class="hero" id="inicio" aria-labelledby="hero-title"><div><h1 id="hero-title">${t('heroTitle')}</h1><p class="intro"><strong>${t('hello')}</strong><br>${t('intro')}</p><div class="hero-actions"><a class="button primary" href="#proyectos">${t('explore')}</a></div></div><div class="hero-visual"><figure class="hero-art hero-gameplay"><img class="hero-gif" src="./assets/tower-foundry/modulos-orbita.gif?v=20261203-orbit-v2" alt="${t('heroMediaAlt')}" width="640" height="360" decoding="async" fetchpriority="high"><figcaption><span>Tower Foundry</span><a href="#proyecto/tower-foundry">${t('heroMediaLink')}</a></figcaption></figure></div></section><div class="skills-strip" aria-label="${t('specialties')}"><span>${t('gameplay')}</span><span>${t('mechanics')}</span><span>${t('systems')}</span><span>${t('interaction')}</span></div><section class="projects" id="proyectos" aria-labelledby="projects-title"><div class="section-top"><div><h2 class="section-title" id="projects-title">${t('selectedProjects')}<span class="blue">.</span></h2></div></div><div class="gallery-toolbar"><div class="filters" role="group" aria-label="${t('filter')}">${[{id: 'all', label: t('all')}, ...Array.from(new Map(projects.map(project => [project.genreId, {id: project.genreId, label: project.genre}])).values())].map(({id,label})=>`<button type="button" class="filter" data-filter="${id}" aria-pressed="${id===selectedFilter}">${label}</button>`).join('')}</div><span class="result-count" aria-live="polite">${projectCount(filteredProjects())}</span></div><div class="project-grid">${filteredProjects().map(card).join('')}</div></section><section class="contact" id="contacto" aria-labelledby="contact-title"><div><h2 id="contact-title">${t('contactTitle')}</h2><p>${t('contactCopy')}</p></div><div class="contact-links"><a class="contact-link" href="https://www.linkedin.com/in/miguel-rodriguez-de-rojas-3b55b9260" target="_blank" rel="noopener noreferrer"><svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M5.2 9h3v10h-3V9Zm1.5-4.8a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 9h2.9v1.4c.5-.9 1.5-1.7 3.1-1.7 3.3 0 3.8 2.1 3.8 4.8V19h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6v5H10V9Z"/></svg><span class="contact-link-copy"><span class="contact-link-label">LinkedIn</span><span class="contact-link-value">Miguel Rodríguez</span></span></a><a class="contact-link" href="mailto:miguelrodriguezderojas@gmail.com"><svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#4285f4" d="M2 6.5 5.5 9v11H3a1 1 0 0 1-1-1V6.5Z"/><path fill="#34a853" d="m18.5 9 3.5-2.5V19a1 1 0 0 1-1 1h-2.5V9Z"/><path fill="#ea4335" d="M5.5 4.8 12 9.5l6.5-4.7V9L12 13.7 5.5 9V4.8Z"/><path fill="#c5221f" d="M2 6.5V5.1c0-1.6 1.8-2.5 3.1-1.6l.4.3V9L2 6.5Z"/><path fill="#fbbc04" d="m18.5 3.8.4-.3c1.3-.9 3.1 0 3.1 1.6v1.4L18.5 9V3.8Z"/></svg><span class="contact-link-copy"><span class="contact-link-label">${t('email')}</span><span class="contact-link-value">miguelrodriguezderojas<wbr>@gmail.com</span></span></a></div></section><aside class="ai-disclosure" aria-labelledby="ai-title"><h2 id="ai-title">${t('aiTitle')}</h2><p>${t('aiWebsite')}</p><p>${t('aiProjects')}</p></aside></div>`;
  main.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    selectedFilter = button.dataset.filter;
    main.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const filtered = filteredProjects();
    main.querySelector('.project-grid').innerHTML = filtered.map(card).join('');
    main.querySelector('.result-count').textContent = projectCount(filtered);
  }));
}

function filteredProjects() {
  return projects.filter(project => selectedFilter === 'all' || project.genreId === selectedFilter);
}

function projectCount(items) {
  return `${items.length} ${t(items.length === 1 ? 'project' : 'projectPlural')}${items.length === projects.length ? t('forNow') : ''}`;
}

function realDetail(project) {
  const hasTechnicalDetails = Boolean(project.technicalDetails?.length);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  document.title = `${project.title} — Miguel Rodríguez`;
  main.innerHTML = `
    <article class="container fade-in real-project">
      <a class="back-link" href="#proyectos">${t('back')}</a>
      <div class="detail-heading">
        <div><h1>${project.title}<span class="blue">.</span></h1>${project.slogan ? `<p>${project.slogan}</p>` : ''}</div>
      </div>
      <div class="real-cover"><img src="${project.cover}" alt="${project.coverAlt || t('cover', {title: project.title})}" width="${project.coverWidth || 630}" height="${project.coverHeight || 500}" fetchpriority="high"><div class="cover-copy"><dl class="cover-facts"><div><dt>${t('genre')}</dt><dd>${project.scope}</dd></div><div><dt>${t('platform')}</dt><dd>${project.platform}</dd></div><div><dt>${t('engine')}</dt><dd>${project.engine}</dd></div></dl><div class="project-links">${project.playUrl ? `<a class="button primary" href="${project.playUrl}" target="_blank" rel="noopener noreferrer">${t('play')}</a>` : ''}${project.showcaseUrl ? `<a class="button primary" href="${project.showcaseUrl}" target="_blank" rel="noopener noreferrer">${t('showcase')}</a>` : ''}${project.trailerUrl ? `<a class="button" href="${project.trailerUrl}" target="_blank" rel="noopener noreferrer">${t('trailer')}</a>` : ''}${project.availability ? `<p class="availability-note">${project.availability}</p>` : ''}</div></div></div>
      <div class="detail-body"><aside aria-label="${t('onPage')}"><a href="#proyecto/${project.id}/juego">${t('aboutGame')}</a><a href="#proyecto/${project.id}/galeria">${t('gallery')}</a>${hasTechnicalDetails ? `<a href="#proyecto/${project.id}/aportes">${t('technical')}</a>` : ''}</aside>
        <div class="detail-copy"><section id="juego"><h2>${t('aboutGame')}</h2><p>${project.premise}</p><p>${project.experience}</p>${project.participation ? `<p>${project.participation}</p>` : ''}</section>
          <section class="game-media" id="galeria" aria-labelledby="media-title"><h2 id="media-title">${t('gallery')}</h2>
            <figure class="media-figure"><div class="media-stage"><img id="media-preview" src="${project.media[0].src}" alt="${project.media[0].alt}" width="${project.media[0].width || 2215}" height="${project.media[0].height || 1246}" loading="lazy"><button class="media-expand" type="button" aria-label="${t('enlargeImage')}">${t('enlarge')}</button></div><figcaption id="media-caption">${project.media[0].caption}</figcaption></figure>
            <div class="media-thumbnails" style="--media-count:${(project.media.length > 4 ? 3 : project.media.length)}" role="group" aria-label="${t('selectScreenshot')}">${project.media.map((item,index)=>`<button class="media-thumb" type="button" data-media="${index}" aria-pressed="${index===0}" aria-label="${item.label}"><span class="thumb-image"><img src="${item.poster || item.src}" alt="" width="240" height="135" loading="lazy">${item.animated ? '<span class="gif-tag">GIF</span>' : ''}</span><span>${item.label}</span></button>`).join('')}</div>
            <div class="gif-controls" hidden><button type="button" class="button" id="gif-toggle">${t('playGif')}</button><span id="gif-status" role="status">${t('gifHint')}</span></div>
          </section>
          ${hasTechnicalDetails ? `<section class="contributions" id="aportes"><h2>${t('technical')}</h2>${project.technicalDetails.map(detail => `<section class="technical-section"><h3 class="technical-title">${detail.title}</h3>${detail.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</section>`).join('')}</section>` : ''}
        </div>
      </div>
      <div class="detail-next"><a class="back-link" style="margin:0" href="#proyectos">${t('allProjects')}</a><div><span>${t('nextProject')}</span><br><a href="#proyecto/${next.id}">${next.title}</a></div></div>
      <dialog class="image-dialog" aria-label="${t('enlargedImage', {title: project.title})}"><button class="dialog-close" type="button" aria-label="${t('closeImage')}">${t('close')}</button><img alt=""><p></p></dialog>
    </article>`;

  const preview = main.querySelector('#media-preview');
  const controls = main.querySelector('.gif-controls');
  const toggle = main.querySelector('#gif-toggle');
  const status = main.querySelector('#gif-status');
  const dialog = main.querySelector('dialog');
  let selected = Math.min(selectedMedia, project.media.length - 1);
  let playing = false;
  function refreshMedia() {
    const item = project.media[selected];
    preview.src = item.animated && playing ? item.src : item.poster || item.src;
    preview.alt = item.alt;
    preview.width = item.animated && playing ? 640 : item.width || 2215;
    preview.height = item.animated && playing ? 360 : item.height || 1246;
    main.querySelector('#media-caption').textContent = item.caption;
    controls.hidden = !item.animated;
    toggle.textContent = t(playing ? 'stopGif' : 'playGif');
    status.textContent = t(playing ? 'gifLoading' : 'gifHint');
    main.querySelectorAll('[data-media]').forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.media)===selected)));
  }
  main.querySelectorAll('[data-media]').forEach(button => button.addEventListener('click', () => {
    selected = Number(button.dataset.media); selectedMedia = selected; playing = false; refreshMedia();
  }));
  toggle.addEventListener('click', () => { playing = !playing; refreshMedia(); });
  preview.addEventListener('load', () => { if (playing) status.textContent = t('gifPlaying'); });
  preview.addEventListener('error', () => { if (playing) { playing = false; refreshMedia(); status.textContent = t('gifError'); } });
  main.querySelector('.media-expand').addEventListener('click', () => {
    const image = dialog.querySelector('img');
    image.src = preview.src; image.alt = preview.alt;
    dialog.querySelector('p').textContent = project.media[selected].caption;
    dialog.showModal();
  });
  refreshMedia();
  const closeDialog = () => { dialog.close(); dialog.querySelector('img').removeAttribute('src'); };
  dialog.querySelector('button').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if(event.target === dialog) closeDialog(); });
  dialog.addEventListener('close', () => { dialog.querySelector('img').removeAttribute('src'); });
}

function render(preservePosition = false) {
  const hash = location.hash.slice(1) || 'inicio';
  const [,id,section] = hash.startsWith('proyecto/') ? hash.split('/') : [];
  const project = projects.find(item=>item.id === id);
  const route = project ? 'proyecto/'+id : 'home';
  const changed = route !== lastRoute;
  if (changed) {
    if (!preservePosition) selectedMedia = 0;
    if (project) realDetail(project); else home();
    lastRoute = route;
    if (!preservePosition) window.scrollTo({top:0,behavior:'instant'});
  }
  const target = project ? section : hash;
  if (target && !preservePosition) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({behavior: changed ? 'instant' : 'smooth'}));
  if (changed && !preservePosition && document.activeElement?.tagName !== 'BODY') main.focus({preventScroll:true});
  document.querySelectorAll('nav a').forEach(link => {
    if ((!project && link.hash === location.hash) || (project && link.hash === '#proyectos')) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
function updateLanguage() {
  document.documentElement.lang = language;
  document.querySelector('meta[name="description"]').content = t('metaDescription');
  document.querySelectorAll('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
  document.querySelectorAll('[data-i18n-label]').forEach(element => { element.setAttribute('aria-label', t(element.dataset.i18nLabel)); });
  document.querySelector('#language-select').value = language;
}

const languageSelect = document.querySelector('#language-select');
languageSelect.addEventListener('change', () => {
  const nextLanguage = languageSelect.value;
  if (!['en', 'es'].includes(nextLanguage) || nextLanguage === language) return;
  const position = window.scrollY;
  language = nextLanguage;
  try { localStorage.setItem('portfolio-language', language); } catch { /* Language switching remains available without storage. */ }
  projects = localizeProjects(spanishProjects);
  updateLanguage();
  lastRoute = '';
  render(true);
  window.scrollTo({top: position, behavior: 'instant'});
});
window.addEventListener('hashchange', () => render());
updateLanguage();
render();
