const projects = [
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
      {src: './assets/tower-foundry/modulos-orbita.gif', poster: './assets/tower-foundry/construccion-modular.png', animated: true, label: 'Módulos en movimiento', alt: 'GIF del montaje modular de una torreta en Tower Foundry.', caption: 'Montaje modular · Secuencia animada del sistema de torretas.'}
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

const main = document.querySelector('main');
let lastRoute = '';
const stars = Array.from({length: 35}, (_, i) => `<circle cx="${(i * 163 + 37) % 800}" cy="${(i * 79 + 18) % 355}" r="${i % 3 === 0 ? 1.4 : .7}" fill="#97bfff" opacity="${.2 + (i % 5) * .1}"/>`).join('');

function art(type, id, hero = false) {
  const defs = `<defs><linearGradient id="sky-${id}" x2="0" y2="1"><stop stop-color="#0a1426"/><stop offset="1" stop-color="#132e54"/></linearGradient><linearGradient id="light-${id}" x2="0" y2="1"><stop stop-color="#9bc9ff"/><stop offset="1" stop-color="#3272ef"/></linearGradient><radialGradient id="glow-${id}"><stop stop-color="#3778e8" stop-opacity=".4"/><stop offset="1" stop-color="#1b467b" stop-opacity="0"/></radialGradient><linearGradient id="portal-${id}" x2="1" y2="1"><stop stop-color="#69abff"/><stop offset="1" stop-color="#1f4db2"/></linearGradient></defs>`;
  let scene;
  if (hero) {
    scene = `<ellipse cx="400" cy="285" rx="330" ry="260" fill="url(#glow-${id})"/><g stroke="#284773" stroke-width=".7" opacity=".45">${Array.from({length:12},(_,i)=>`<path d="M${25+i*45} 360l300-173M${40+i*45} 185l300 173"/>`).join('')}</g><ellipse cx="410" cy="367" rx="178" ry="42" fill="#02060d" opacity=".8"/><path d="m187 311 211-122 208 122-208 122Z" fill="#101f36" stroke="#4269a1"/><path d="m187 311 211 122v39L187 350Z" fill="#0c1422" stroke="#203854"/><path d="m398 433 208-122v39L398 472Z" fill="#101b2c" stroke="#29405f"/><path d="m208 311 190-109 187 109-187 109Z" fill="#142a48" stroke="#365986"/> <g stroke="#28476d" stroke-width="1">${Array.from({length:7},(_,i)=>`<path d="M${230+i*24} ${299-i*14}l183 106M${230+i*24} ${323+i*14}l183-106"/>`).join('')}</g><path d="m342 318 67 39 76-44-67-39Z" fill="#255896" stroke="#6da5f2"/><path d="m342 318 67 39v12l-67-39Zm67 39 76-44v12l-76 44Z" fill="#142f54" stroke="#375d91"/><path d="m361 315 48 28 56-32-48-28Z" fill="#3264ad" stroke="#8ab5ef"/><path d="m377 305 31 18 42-24-31-18Z" fill="#427fca"/><path d="M345 294V140l96-55 40 23v155l-40-23V113l-72 42v153Z" fill="#122b4b" stroke="#7faff4" stroke-width="1.5"/><path d="m369 308 72-42V113l-72 42Z" fill="url(#portal-${id})" opacity=".35"/><path d="M369 308V155l72-42v153Z" fill="none" stroke="#82bbff" stroke-width="3"/><path d="m345 140 24 15 72-42-24-14m24 14 40-5" fill="none" stroke="#8cbcff"/><path d="m373 304 64-37V121l-64 37Z" fill="url(#portal-${id})" opacity=".15"/><path d="m481 263-40 23v-20l40-23" fill="#204778"/><circle cx="420" cy="46" r="3" fill="#80adf3"/><path d="M420 31v-11m0 52V61m-15-15h-11m52 0h-11" stroke="#3d648d"/><circle cx="245" cy="173" r="3" fill="#426f9f"/><path d="m542 203 17-10 17 10-17 10Zm17-10v-19m-17 29v19l17 10 17-10v-19m-17 10v19" fill="none" stroke="#638abc"/><path d="m264 351 29-17 28 17-28 17Z" fill="#13243e" stroke="#5d85ba"/><path d="m264 351 29 17v21l-29-17Zm29 17 28-17v21l-28 17Z" fill="#0c1a2e" stroke="#365c8a"/><path d="M204 122h38m-19-19v38" stroke="#34547b"/><path d="m522 388 33-19" stroke="#679de0" stroke-width="2"/>`;
  } else if (type === 'aurora') {
    scene = `<rect width="800" height="550" fill="url(#sky-${id})"/>${stars}<ellipse cx="420" cy="250" rx="300" ry="270" fill="url(#glow-${id})"/><circle cx="582" cy="105" r="42" fill="#35639d" opacity=".38"/><path d="m0 319 120-156 104 138 119-104 128 155 116-145 213 130v213H0Z" fill="#173453"/><path d="m0 403 154-139 91 119 141-89 118 130 127-146 169 99v173H0Z" fill="#0b1c32"/><path d="m0 493 261-92 173 25 121-42 245 80v86H0Z" fill="#09121f"/><path d="m293 550 107-139 33-17 72 156Z" fill="#1f3a5b"/><path d="m420 411 8-167 64-5 5 171Z" fill="#061020" stroke="#4b81c6" stroke-width="2"/><path d="M435 399V257h42v143" fill="url(#light-${id})" opacity=".9"/><path d="m435 399-55 102 139-3-42-99Z" fill="#5989d4" opacity=".15"/><path d="m446 440-24 34m38 11-27 42" stroke="#7297c6" stroke-width="2"/><path d="m177 434 8-38 9 2 3 35m-13-36 4-10 8 3" fill="#060b12" stroke="#8aa9cb" stroke-width="2"/>`;
  } else if (type === 'abismo') {
    scene = `<rect width="800" height="550" fill="url(#sky-${id})"/>${stars}<ellipse cx="350" cy="320" rx="330" ry="280" fill="url(#glow-${id})"/><circle cx="400" cy="220" r="120" fill="none" stroke="#304e72" stroke-width=".8"/><circle cx="400" cy="220" r="155" fill="none" stroke="#233c5d" stroke-width=".7"/><path d="M0 500 100 380v170H0m80 0V314l86-42v278m36 0V370l76-45v225m291 0V266l65 30v254m26 0V358l88-50v242m20 0V180l72 53v317" fill="#0c1a2d"/><g stroke="#315a88"><path d="m62 368 175-40 79 42-175 42Z" fill="#345d8a"/><path d="m62 368 79 44v56l-79-44Zm79 44 175-42v55l-175 43Z" fill="#142b48"/><path d="m355 290 112-28 65 34-112 28Z" fill="#4778af"/><path d="m355 290 65 34v54l-65-35Zm65 34 112-28v54l-112 28Z" fill="#1c3859"/><path d="m547 213 120-27 74 40-120 27Z" fill="#5b88bb"/><path d="m547 213 74 40v45l-74-40Zm74 40 120-27v45l-120 27Z" fill="#233f60"/></g><path d="m238 302 13-38 12 3 4 35m-14-36 4-11 10 3" fill="#95c8ff"/><path d="M278 282q54-79 108-21" fill="none" stroke="#78a8e8" stroke-dasharray="3 9" opacity=".65"/><path d="m390 290 50-12" stroke="#9bc6fa" stroke-width="3"/>`;
  } else {
    scene = `<rect width="800" height="550" fill="url(#sky-${id})"/>${stars}<ellipse cx="400" cy="320" rx="350" ry="260" fill="url(#glow-${id})"/><ellipse cx="410" cy="420" rx="215" ry="53" fill="#071322"/><g stroke="#527ba7" stroke-width="1.4"><path d="m164 320 237-138 237 138-237 138Z" fill="#162c46"/><path d="m164 320 237 138v43L164 363Zm237 138 237-138v43L401 501Z" fill="#0b192a"/>${[0,1,2].map((r)=>[0,1,2].map(c=>{const x=238+c*76+r*66;const y=313-c*44+r*38;return `<path d="m${x} ${y} 57-33 53 31-57 33Z" fill="${(r+c)%2?'#284c75':'#1c3b5f'}"/>`;}).join('')).join('')}</g><path d="m344 294 64 37 62-36-64-37Z" fill="#79abe4" stroke="#accdff"/><path d="m344 294 64 37v-91l-64-37Zm64 37 62-36v-91l-62 36Z" fill="#29588c" stroke="#80aee8"/><path d="m344 203 64 37 62-36-64-37Z" fill="#7babdf" stroke="#b0d1ff"/><path d="m408 240 62-36v91l-62 36Z" fill="#224576"/><path d="m249 349 47-27 46 27-47 27Z" fill="#a4cbff" stroke="#d0e4ff"/><path d="m249 349 46 27v18l-46-27Zm46 27 47-27v18l-47 27Z" fill="#4378b5"/><path d="m511 317 26-15 26 15-26 15Z" fill="#659cdf"/><path d="M537 305v-79" stroke="#80b6fc" stroke-dasharray="3 5"/><circle cx="537" cy="209" r="12" fill="none" stroke="#9dc8ff" stroke-width="3"/>`;
  }
  return `<svg viewBox="0 0 800 550" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${hero ? 'Ilustración geométrica de un portal azul sobre una plataforma' : 'Ilustración conceptual de ejemplo: ' + type}">${defs}${scene}</svg>`;
}

function card(project) {
  if (project.real) return `<a class="project-card featured-project" href="#proyecto/${project.id}" aria-label="Ver detalles de ${project.title}"><div class="project-image"><img src="${project.cover}" alt="${project.coverAlt || `Portada de ${project.title}`}" width="${project.coverWidth || 630}" height="${project.coverHeight || 500}" loading="lazy"><span class="image-label">PROYECTO</span></div><div class="featured-copy"><h3>${project.title}<span class="blue">.</span></h3><p>${project.description}</p><div class="project-tags">${project.tags.map(tag=>`<span>${tag}</span>`).join('')}</div><span class="featured-link">Explorar el proyecto</span></div></a>`;
  return `<a class="project-card" href="#proyecto/${project.id}" aria-label="Ver detalles de ${project.title}"><div class="project-image">${art(project.id, 'card-'+project.id)}<span class="image-label">PROYECTO DE EJEMPLO</span><span class="image-bottom">${project.id.toUpperCase()}</span><span class="image-mark" aria-hidden="true">＋</span></div><div class="project-meta"><span>${project.genre}</span><span>Concepto / demo</span></div><h3>${project.title}</h3><p>${project.description}</p><div class="project-tags">${project.tags.map(tag=>`<span>${tag}</span>`).join('')}</div></a>`;
}

function home() {
  document.title = 'Miguel Rodríguez — Portfolio de videojuegos';
  main.innerHTML = `<div class="container fade-in"><section class="hero" id="inicio" aria-labelledby="hero-title"><div><h1 id="hero-title">Ideas que se<br>convierten en<br><span class="blue">mundos.</span></h1><p class="intro"><strong>Hola, soy Miguel Rodríguez.</strong><br>Este será el espacio para presentarte, contar qué te mueve a crear videojuegos y qué puedes aportar a un equipo.</p><div class="hero-actions"><a class="button primary" href="#proyectos">Explorar proyectos</a><a class="button" href="#sobre-mi">Un poco sobre mí</a></div></div><div class="hero-visual"><div class="hero-art">${art('aurora','hero',true)}<div class="visual-caption"><span>EL SIGUIENTE MUNDO EMPIEZA AQUÍ</span><span>CONCEPT / 001</span></div></div></div></section><div class="skills-strip" aria-label="Especialidades"><span>Gameplay</span><span>Mecánicas</span><span>Sistemas</span><span>Interacción</span></div><section class="projects" id="proyectos" aria-labelledby="projects-title"><div class="section-top"><div><h2 class="section-title" id="projects-title">Proyectos seleccionados<span class="blue">.</span></h2></div></div><div class="gallery-toolbar"><div class="filters" role="group" aria-label="Filtrar proyectos por género">${['Todos', ...new Set(projects.map(project => project.genre))].map((name,i)=>`<button type="button" class="filter" data-filter="${name}" aria-pressed="${i===0}">${name}</button>`).join('')}</div><span class="result-count" aria-live="polite">${projectCount(projects)}</span></div><div class="project-grid">${projects.map(card).join('')}</div></section><section class="about" id="sobre-mi" aria-labelledby="about-title"><div><h2 class="section-title" id="about-title">Un poco sobre mí<span class="blue">.</span></h2></div><div class="about-copy"><p>Aquí irá una breve historia sobre ti: cómo empezaste a crear videojuegos, qué disfrutas del proceso y hacia dónde quieres llevar tu trabajo.</p><p class="secondary">Podremos añadir tu especialidad, tus herramientas habituales y aquello que define tu forma de trabajar. Un texto cercano, breve y con tu propia voz.</p></div></section><section class="contact" id="contacto" aria-labelledby="contact-title"><div><h2 id="contact-title">¿Creamos algo interesante<span class="blue">?</span></h2><p>Puedes contactar conmigo por correo o a través de LinkedIn.</p></div><div class="contact-links"><a class="contact-link" href="https://www.linkedin.com/in/miguel-rodriguez-de-rojas-3b55b9260" target="_blank" rel="noopener noreferrer"><svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect width="24" height="24" rx="4" fill="#0a66c2"/><path fill="#fff" d="M5.2 9h3v10h-3V9Zm1.5-4.8a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM10 9h2.9v1.4c.5-.9 1.5-1.7 3.1-1.7 3.3 0 3.8 2.1 3.8 4.8V19h-3v-4.9c0-1.2 0-2.7-1.7-2.7s-2 1.3-2 2.6v5H10V9Z"/></svg><span class="contact-link-copy"><span class="contact-link-label">LinkedIn</span><span class="contact-link-value">Miguel Rodríguez</span></span></a><a class="contact-link" href="mailto:miguelrodriguezderojas@gmail.com"><svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path fill="#4285f4" d="M2 6.5 5.5 9v11H3a1 1 0 0 1-1-1V6.5Z"/><path fill="#34a853" d="m18.5 9 3.5-2.5V19a1 1 0 0 1-1 1h-2.5V9Z"/><path fill="#ea4335" d="M5.5 4.8 12 9.5l6.5-4.7V9L12 13.7 5.5 9V4.8Z"/><path fill="#c5221f" d="M2 6.5V5.1c0-1.6 1.8-2.5 3.1-1.6l.4.3V9L2 6.5Z"/><path fill="#fbbc04" d="m18.5 3.8.4-.3c1.3-.9 3.1 0 3.1 1.6v1.4L18.5 9V3.8Z"/></svg><span class="contact-link-copy"><span class="contact-link-label">Correo electrónico</span><span class="contact-link-value">miguelrodriguezderojas<wbr>@gmail.com</span></span></a></div></section></div>`;
  main.querySelectorAll('[data-filter]').forEach(button => button.addEventListener('click', () => {
    const filter = button.dataset.filter;
    main.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    const filtered = projects.filter(project => filter === 'Todos' || project.genre === filter);
    main.querySelector('.project-grid').innerHTML = filtered.map(card).join('');
    main.querySelector('.result-count').textContent = projectCount(filtered);
  }));
}

function projectCount(items) {
  const examples = items.filter(item => !item.real).length;
  return `${items.length} ${items.length === 1 ? 'proyecto' : 'proyectos'}${examples ? ` · ${examples} de ejemplo` : items.length === projects.length ? ', de momento' : ''}`;
}

function realDetail(project) {
  const hasTechnicalDetails = Boolean(project.technicalDetails?.length);
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  document.title = `${project.title} — Miguel Rodríguez`;
  main.innerHTML = `
    <article class="container fade-in real-project">
      <a class="back-link" href="#proyectos">Volver a los proyectos</a>
      <div class="detail-heading">
        <div><h1>${project.title}<span class="blue">.</span></h1>${project.slogan ? `<p>${project.slogan}</p>` : ''}</div>
      </div>
      <div class="real-cover"><img src="${project.cover}" alt="${project.coverAlt || `Portada de ${project.title}`}" width="${project.coverWidth || 630}" height="${project.coverHeight || 500}" fetchpriority="high"><div class="cover-copy"><dl class="cover-facts"><div><dt>Género</dt><dd>${project.scope}</dd></div><div><dt>Plataforma</dt><dd>${project.platform}</dd></div><div><dt>Motor</dt><dd>${project.engine}</dd></div></dl><div class="project-links">${project.playUrl ? `<a class="button primary" href="${project.playUrl}" target="_blank" rel="noopener noreferrer">Jugar en itch.io</a>` : ''}${project.showcaseUrl ? `<a class="button primary" href="${project.showcaseUrl}" target="_blank" rel="noopener noreferrer">Ver showcase</a>` : ''}${project.trailerUrl ? `<a class="button" href="${project.trailerUrl}" target="_blank" rel="noopener noreferrer">Ver tráiler</a>` : ''}${project.availability ? `<p class="availability-note">${project.availability}</p>` : ''}</div></div></div>
      <div class="detail-body"><aside aria-label="En esta ficha"><a href="#proyecto/${project.id}/juego">Sobre el juego</a><a href="#proyecto/${project.id}/galeria">Capturas y gameplay</a>${hasTechnicalDetails ? `<a href="#proyecto/${project.id}/aportes">Detalles técnicos</a>` : ''}</aside>
        <div class="detail-copy"><section id="juego"><h2>Sobre el juego</h2><p>${project.premise}</p><p>${project.experience}</p>${project.participation ? `<p>${project.participation}</p>` : ''}</section>
          <section class="game-media" id="galeria" aria-labelledby="media-title"><h2 id="media-title">Capturas y gameplay</h2>
            <figure class="media-figure"><div class="media-stage"><img id="media-preview" src="${project.media[0].src}" alt="${project.media[0].alt}" width="${project.media[0].width || 2215}" height="${project.media[0].height || 1246}" loading="lazy"><button class="media-expand" type="button" aria-label="Ampliar imagen">Ampliar</button></div><figcaption id="media-caption">${project.media[0].caption}</figcaption></figure>
            <div class="media-thumbnails" style="--media-count:${(project.media.length > 4 ? 3 : project.media.length)}" role="group" aria-label="Seleccionar captura">${project.media.map((item,index)=>`<button class="media-thumb" type="button" data-media="${index}" aria-pressed="${index===0}" aria-label="${item.label}"><span class="thumb-image"><img src="${item.poster || item.src}" alt="" width="240" height="135" loading="lazy">${item.animated ? '<span class="gif-tag">GIF</span>' : ''}</span><span>${item.label}</span></button>`).join('')}</div>
            <div class="gif-controls" hidden><button type="button" class="button" id="gif-toggle">Reproducir GIF</button><span id="gif-status" role="status">La animación se carga al reproducirla.</span></div>
          </section>
          ${hasTechnicalDetails ? `<section class="contributions" id="aportes"><h2>Detalles técnicos</h2>${project.technicalDetails.map(detail => `<section class="technical-section"><h3 class="technical-title">${detail.title}</h3>${detail.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}</section>`).join('')}</section>` : ''}
        </div>
      </div>
      <div class="detail-next"><a class="back-link" style="margin:0" href="#proyectos">Todos los proyectos</a><div><span>Siguiente proyecto${next.real ? '' : ' · ejemplo'}</span><br><a href="#proyecto/${next.id}">${next.title}</a></div></div>
      <dialog class="image-dialog" aria-label="Imagen ampliada de ${project.title}"><button class="dialog-close" type="button" aria-label="Cerrar imagen ampliada">Cerrar ×</button><img alt=""><p></p></dialog>
    </article>`;

  const preview = main.querySelector('#media-preview');
  const controls = main.querySelector('.gif-controls');
  const toggle = main.querySelector('#gif-toggle');
  const status = main.querySelector('#gif-status');
  const dialog = main.querySelector('dialog');
  let selected = 0;
  let playing = false;
  function refreshMedia() {
    const item = project.media[selected];
    preview.src = item.animated && playing ? item.src : item.poster || item.src;
    preview.alt = item.alt;
    preview.width = item.animated && playing ? 720 : item.width || 2215;
    preview.height = item.animated && playing ? 405 : item.height || 1246;
    main.querySelector('#media-caption').textContent = item.caption;
    controls.hidden = !item.animated;
    toggle.textContent = playing ? 'Detener GIF' : 'Reproducir GIF';
    status.textContent = playing ? 'Cargando animación…' : 'La animación se carga al reproducirla.';
    main.querySelectorAll('[data-media]').forEach(button => button.setAttribute('aria-pressed',String(Number(button.dataset.media)===selected)));
  }
  main.querySelectorAll('[data-media]').forEach(button => button.addEventListener('click', () => {
    selected = Number(button.dataset.media); playing = false; refreshMedia();
  }));
  toggle.addEventListener('click', () => { playing = !playing; refreshMedia(); });
  preview.addEventListener('load', () => { if (playing) status.textContent = 'Animación en reproducción.'; });
  preview.addEventListener('error', () => { if (playing) { playing = false; refreshMedia(); status.textContent = 'No se pudo cargar la animación. Puedes volver a intentarlo.'; } });
  main.querySelector('.media-expand').addEventListener('click', () => {
    const image = dialog.querySelector('img');
    image.src = preview.src; image.alt = preview.alt;
    dialog.querySelector('p').textContent = project.media[selected].caption;
    dialog.showModal();
  });
  const closeDialog = () => { dialog.close(); dialog.querySelector('img').removeAttribute('src'); };
  dialog.querySelector('button').addEventListener('click', closeDialog);
  dialog.addEventListener('click', event => { if(event.target === dialog) closeDialog(); });
  dialog.addEventListener('close', () => { dialog.querySelector('img').removeAttribute('src'); });
}

function detail(project) {
  if (project.real) { realDetail(project); return; }
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  document.title = `${project.title} — Miguel Rodríguez`;
  main.innerHTML = `<article class="container fade-in"><a class="back-link" href="#proyectos">Volver a los proyectos</a><div class="detail-heading"><div><h1>${project.title}<span class="blue">.</span></h1><p>${project.subtitle}</p></div><span class="demo-badge">Contenido ficticio para la maqueta</span></div><div class="detail-art">${art(project.id,'detail-'+project.id)}<span class="image-label">ILUSTRACIÓN CONCEPTUAL DE EJEMPLO</span></div><dl class="detail-facts"><div><dt>Tipo de proyecto</dt><dd>${project.scope}</dd></div><div><dt>Motor / herramientas</dt><dd>Por definir</dd></div><div><dt>Estado</dt><dd>Ejemplo de maquetación</dd></div></dl><div class="detail-body"><aside aria-label="En esta ficha"><a href="#proyecto/${project.id}/juego">Sobre el juego</a><a href="#proyecto/${project.id}/aportes">Detalles técnicos</a></aside><div class="detail-copy"><section id="juego"><h2>Sobre el juego</h2><p>${project.premise}</p><p>${project.experience}</p></section><section class="contributions" id="aportes"><h2>Detalles técnicos</h2>${project.contributions.map(([title,copy])=>`<div class="contribution"><h3>${title}</h3><p>${copy}</p></div>`).join('')}<p class="detail-note">Esta ficha es una muestra de estructura. Los nombres, las ilustraciones y los textos se sustituirán por tus proyectos y aportaciones reales.</p></section></div></div><div class="detail-next"><a class="back-link" style="margin:0" href="#proyectos">Todos los proyectos</a><div><span>Siguiente proyecto</span><br><a href="#proyecto/${next.id}">${next.title}</a></div></div></article>`;
}

function render() {
  const hash = location.hash.slice(1) || 'inicio';
  const [,id,section] = hash.startsWith('proyecto/') ? hash.split('/') : [];
  const project = projects.find(item=>item.id === id);
  const route = project ? 'proyecto/'+id : 'home';
  const changed = route !== lastRoute;
  if (changed) {
    if (project) detail(project); else home();
    lastRoute = route;
    window.scrollTo({top:0,behavior:'instant'});
  }
  const target = project ? section : hash;
  if (target) requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({behavior: changed ? 'instant' : 'smooth'}));
  if (changed && document.activeElement?.tagName !== 'BODY') main.focus({preventScroll:true});
  document.querySelectorAll('nav a').forEach(link => {
    if ((!project && link.hash === location.hash) || (project && link.hash === '#proyectos')) link.setAttribute('aria-current','location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange',render);
render();
