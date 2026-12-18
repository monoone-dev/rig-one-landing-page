import type { SiteContent } from './types'

export default {
  tour: {
    title: "Crea apps con agentes de IA.",
    sub: "En modo Auto, RigOne elige un agente y un modelo para cada paso.",
    product: "Producto",
    teams: "Equipos",
    price: "Precios",
    download: "Descargar RigOne",
    how: "¿Cómo funciona RigOne?",
    example: "Ejemplo",
    autoTitle: "Una tarea, varios agentes",
    autoBody: "Auto prepara un plan y reparte el trabajo. Ves quién se ocupa de cada paso y cuáles han terminado.",
    tryBoard: "Probar tablero",
    request: "Añade un tablero a la lista de tareas.",
    plan: "Revisar lista",
    build: "Mover tarjetas",
    check: "Verificar estados",
    done: "Listo",
    running: "En curso",
    wait: "En espera",
    teamTitle: "Elige tu equipo",
    teamBody: "Un agente planifica, otro escribe el código y un tercero lo revisa. Cada uno puede usar una herramienta y un modelo distintos.",
    meet: "Ver equipo",
    flowTitle: "Guarda tu flujo de trabajo",
    flowBody: "Conecta los pasos en el editor. Tras corregir el código, las pruebas y la revisión pueden ejecutarse en paralelo.",
    replay: "Ver corrección",
    bug: "Reproducir fallo",
    fix: "Corregir código",
    tests: "Pruebas",
    review: "Revisión",
    limits: "Límites",
    limitTitle: "¿Has alcanzado el límite?",
    limitBody: "Elige modelos de reserva. RigOne selecciona automáticamente el primero disponible en tu lista que use otra aplicación.",
    switchModel: "Ver cambio",
    reset: "Al renovar el límite",
    ready: "Disponible",
    active: "En uso",
    out: "Límite alcanzado",
    primary: "principal",
    backup: "reserva",
    boardTitle: "Cómo crea Auto un tablero",
    list: "Lista",
    board: "Tablero",
    todo: "Pendiente",
    search: "Búsqueda",
    mobile: "Vista móvil",
    login: "Acceso",
    theme: "Modo oscuro",
    menu: "Menú",
    move: "Mover a",
    role1: "Busca dónde se guarda el estado de cada tarea.",
    role2: "Crea el tablero y guarda cada movimiento.",
    role3: "Comprueba si la lista refleja los cambios del tablero.",
    step1: "Orion ve que cada tarea ya tiene un estado. Los estados serán las columnas.",
    step2: "Mika crea el tablero. Arrastra una tarjeta o selecciónala para cambiar su estado.",
    step3: "Iris comprueba que el estado coincida en ambas vistas. Compáralo con la lista.",
    works: "Al recargar la página, la tarjeta vuelve a la columna anterior. Mira cómo lo resuelve el equipo.",
    free: "RigOne es gratis, también para uso comercial. Los proveedores de modelos cobran aparte según tu plan.",
    q1: "¿Puedo empezar con un agente?",
    a1: "Sí. Abre la carpeta, elige un agente y describe la tarea.",
    q2: "¿Cuándo conviene un flujo de trabajo?",
    a2: "Auto planifica una tarea nueva. Guarda un flujo si vas a repetir los mismos pasos.",
    q3: "¿Y si no hay modelos de reserva disponibles?",
    a3: "El trabajo puede detenerse. Configura la lista para la aplicación o para cada agente.",
    cta: "¿Qué quieres crear?",
    back: "Anterior",
    next: "Siguiente",
  },
  meta: {
    home: {
      title: "RigOne — Crea apps con agentes de IA.",
      description: "En modo Auto, RigOne elige un agente y un modelo para cada paso. Una tarea, varios agentes",
    },
    features: {
      title: 'Funciones de RigOne: Auto, flujos, revisión, organizaciones y Chrome',
      description: 'Objetivos de Auto que RigOne verifica por sí mismo, flujos visuales, revisión como en un IDE, organizaciones con tableros compartidos, agentes en tus pestañas de Chrome, disparadores de Linear y Discord y una tienda de plugins firmados.',
      breadcrumb: 'Funciones',
    },
    docs: {
      title: 'Documentación de RigOne: instalación, tutorial y cada pantalla',
      description: 'Instala RigOne y sigue un tutorial corto: crea un agente, monta un flujo, ejecútalo y pasa un objetivo a Auto. Además, Score, tableros, proyectos de equipo y costes.',
      breadcrumb: 'Documentación',
    },
    compare: {
      title: 'RigOne frente a OpenBot, Orca, Paseo, Superset y otros',
      description: 'RigOne comparado con OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, la app ChatGPT y Cursor Cloud Agents: qué hace y cuándo encaja mejor otra herramienta.',
      breadcrumb: 'Comparar',
    },
    plugins: {
      title: 'Plugins de RigOne: evaluaciones en Lab y disparadores de Discord',
      description: 'Partes de RigOne que activas o desactivas: Lab compara versiones de agentes con tus propios casos y el plugin firmado de Discord inicia un flujo cuando alguien menciona a tu bot.',
      breadcrumb: 'Plugins',
    },
    changelog: {
      title: 'Novedades de RigOne: notas de versión y sumas de comprobación',
      description: 'Cada versión de RigOne: qué ha cambiado, qué hacer al actualizar y la suma de comprobación de la compilación firmada y notarizada.',
      breadcrumb: 'Novedades',
    },
    download: {
      title: 'Descarga RigOne para macOS: versión firmada y SHA-256',
      description: 'Descarga la app RigOne firmada y notarizada para Mac con Apple Silicon, comprueba su SHA-256 e instálala. Gratis, también para el trabajo.',
      breadcrumb: 'Descargar',
    },
    ogImageAlt: 'RigOne — El centro de control para agentes de código. Hazlos trabajar en equipo y revisa cada línea.',
  },
  common: {
    skipToContent: 'Saltar al contenido',
    homeAria: 'Inicio de RigOne',
    primaryNav: 'Menú principal',
    footerNav: 'Pie de página',
    language: 'Idioma',
    englishOnly: 'Esta página está escrita en inglés.',
    enlarge: 'Abrir a tamaño completo',
    actualSize: 'Tamaño real',
    fitToScreen: 'Ajustar a la ventana',
  },
  nav: {
    features: 'Funciones',
    docs: 'Documentación',
    compare: 'Comparar',
    plugins: 'Plugins',
    faq: 'Preguntas',
    changelog: 'Novedades',
    github: 'GitHub',
    issues: 'Informar de un problema',
    download: 'Descargar',
  },
  pricing: {
    title: 'Precios',
    metaTitle: 'Precios de RigOne para equipos y servidores gestionados',
    lead: 'Empieza gratis en tu Mac. Añade plazas a tu organización o elige un servidor independiente gestionado por MonoOne.',
    period: 'Periodo de facturación',
    month: 'Mensual',
    year: 'Anual',
    net: 'Precios en EUR, sin IVA.',
    teamTitle: 'Planes de organización',
    teamBody: 'Elige cuántas personas pueden unirse.',
    serverTitle: 'Servidores gestionados',
    serverBody: 'Una máquina dedicada para tu organización, con facturación aparte de Team.',
    freeLimit: 'Hasta {seats} personas en tu organización.',
    teamLimit: 'Elige hasta {seats} plazas de pago.',
    specs: '{cpu} vCPU, {ram} GiB de RAM, {disk} GiB de disco',
    perSeatMonth: 'por plaza / mes',
    perServerMonth: 'por servidor / mes',
    annualSeat: '{total} por plaza, con facturación anual',
    annualServer: '{total} por servidor, con facturación anual',
    openApp: 'Abrir en RigOne',
    download: 'Descargar RigOne',
    handoff: 'La persona propietaria consulta la disponibilidad y el importe total en RigOne antes de pagar con Stripe. ¿Necesitas la app para Mac?',
    compare: 'Comparar planes',
    plan: 'Plan',
    members: 'Miembros',
    machine: 'Dónde trabajan los agentes',
    separatePlan: 'Según el plan de organización',
    upTo: 'Hasta {seats}',
    ownMachine: 'Tu propio ordenador',
    costsTitle: 'Qué cubre cada pago',
    plans: {
      free: 'Free',
      team: 'Team',
      server_start: 'Servidor Start',
      server_business: 'Servidor Business',
      server_pro: 'Servidor Pro',
    },
    costs: [
      { title: 'Tú pagas los modelos de IA', body: 'Usa Claude Code, Codex, Gemini, Antigravity, OpenCode o motores mediante ACP. Según el proveedor, conecta una suscripción o una clave de API. Los modelos locales de Ollama o LM Studio funcionan con motores compatibles. El proveedor carga cualquier coste de IA a tu cuenta.' },
      { title: 'MonoOne cubre la máquina', body: 'El precio del servidor cubre una máquina dedicada. MonoOne paga la infraestructura. Para tareas sin supervisión, recomendamos una clave de API si el proveedor la admite.' },
    ],
    faqTitle: 'Preguntas frecuentes',
    faq: [
      { question: '¿Necesito Team para elegir un servidor?', answer: 'Puedes elegir un servidor con Free o Team. Team añade plazas y el servidor tiene su propia suscripción.' },
      { question: '¿Cómo se calcula el IVA?', answer: 'Los precios indicados no incluyen IVA. Stripe calcula el impuesto aplicable con tus datos de facturación y comprueba los números de IVA de la UE en VIES. Verás el total antes de pagar.' },
      { question: '¿Dónde encuentro mis facturas?', answer: 'La persona propietaria puede consultar las facturas y descargar los PDF desde el portal de facturación de Stripe en RigOne.' },
      { question: '¿Cómo cancelo?', answer: 'Cancela en RigOne antes de la renovación. Mantendrás el acceso hasta que termine el periodo pagado. Puedes cancelar Team y el servidor por separado.' },
    ],
  },
  theme: {
    label: 'Tema',
    light: 'Claro',
    dark: 'Oscuro',
    system: 'Sistema',
  },
  home: {
    titleStrong: 'Entrega una tarea a un equipo de agentes de código.',
    titleSoft: 'RigOne ejecuta las pruebas. Tú lees cada línea cambiada.',
    sub: 'Una app gratuita para Mac con Claude Code, Codex, OpenCode, Gemini CLI y Antigravity CLI que usa tu propio plan en cada proveedor.',
    download: 'Descargar para macOS',
    version: 'Versión {version}',
    facts: 'Gratis · macOS 13 o posterior · Apple Silicon · firmada y notarizada',
    docs: 'Leer la documentación',
    steps: {
      title: 'Una tarea, de principio a fin',
      lead: 'En el proyecto de demostración client-website, el mismo correo puede registrarse dos veces. Cuatro pantallas reales y una grabación de la app siguen la corrección. Elige una pantalla para abrirla a tamaño completo.',
      label: 'Los pasos de una tarea',
      items: {
        goal: {
          title: 'Empieza la tarea con un workflow',
          body: 'RigOne elige un workflow guardado para la tarea, y puedes cambiarlo antes de pulsar Run workflow.',
          where: 'Tasks · Run workflow',
        },
        workflow: {
          title: 'Mira cada paso en un lienzo',
          body: 'Una flecha significa «se ejecuta después»: tras Fix, las pruebas y una segunda opinión de Codex se ejecutan a la vez. Selecciona un paso para cambiar lo que hace.',
          where: 'Workflows · Ship a feature',
        },
        run: {
          title: 'RigOne ejecuta las pruebas, tú respondes',
          body: 'RigOne ejecuta npm test por sí mismo, y una pregunta te espera mientras sigue el trabajo que no depende de la respuesta.',
          where: 'Plan · Checks',
        },
        review: {
          title: 'Lee cada línea cambiada',
          body: 'El paso muestra lo que costó. Comenta cualquier línea y envía tus comentarios al agente.',
          where: 'Fix · Changed lines · Cost',
        },
        result: {
          title: 'Fusiona el resultado cuando quieras',
          body: 'Todo lo que cambiaron los agentes espera en una rama propia. Nada llega a main hasta que la fusiones.',
          where: 'Project branches',
        },
      },
      video: {
        alt: 'Grabación: en el lienzo de Ship a feature se selecciona el paso Fix, se añade «Add a test that fails before the fix.» a su instrucción y la tarjeta del lienzo muestra la nueva instrucción.',
        play: 'Reproducir la grabación',
        caption: 'Grabación de RigOne {version}, sin sonido',
      },
    },
    planned: {
      label: 'Planeado',
      title: 'Planeado, no está en la versión {version}',
      lead: 'Estamos trabajando en ello. Nada de esto está en la app que puedes descargar hoy.',
      items: [
        { title: 'Ordenadores', body: 'Envía una tarea a otro Mac de tu organización y sigue trabajando en el tuyo. Los modelos los paga el dueño de ese Mac.' },
        { title: 'Un servidor para tu equipo', body: 'RigOne sin ventana en un servidor: el tuyo o uno que MonoOne gestiona por ti.' },
        { title: 'Planes de pago para equipos', body: 'Planes para equipos y servidores. La app en sí sigue siendo gratuita, también para trabajar.' },
      ],
    },
    install: {
      title: 'Instálala y comprueba el archivo',
      lead: 'Necesitas un Mac con Apple Silicon y macOS 13 o posterior, y al menos una app de agente instalada y con sesión iniciada.',
      steps: [
        'Abre el DMG y arrastra RigOne a Aplicaciones.',
        'En Terminal, ejecuta shasum -a 256 sobre el archivo y compara el resultado con la suma SHA-256 de esta página.',
        'Abre RigOne. Settings → Health check muestra qué apps de agente están listas.',
      ],
      file: 'Archivo',
      checksum: 'SHA-256',
      copy: 'Copiar suma',
      copied: 'Copiada',
      copyFailed: 'No se pudo copiar. Selecciona la suma y cópiala a mano.',
      changelog: 'Notas de la versión',
      features: 'Ver todas las funciones',
    },
  },
  screens: {
    items: {
      run: {
        tab: 'Tasks',
        title: 'Ejecuta un flujo o háblalo antes',
        body: 'Lo que dijo cada agente, en orden, junto al plan con la pregunta que detuvo la ejecución. Elige cuántos agentes pueden trabajar a la vez y pulsa Run workflow.',
        alt: 'La pantalla Tasks mientras se ejecuta Ship a feature: lo que dijo cada agente en el flujo, tres pasos terminados en el plan de la derecha y Second opinion preguntando si publicar ya la corrección o limpiar antes.',
      },
      review: {
        tab: 'Review',
        title: 'Un paso que puedes revisar como un pull request',
        body: 'Cada archivo y línea que cambió el paso. Haz clic en una línea para comentarla; los comentarios llegan al agente en un solo mensaje que nombra cada archivo y línea.',
        alt: 'El paso Fix de Ship a feature: las líneas cambiadas de validate.ts y su prueba, un comentario en la línea 15 que pide quitar los espacios de ancho cero, y Send comments to the agent.',
      },
      'review-tools': {
        tab: 'Preview',
        title: 'Vista previa, versiones y las funciones que tocó',
        body: 'Arranca la app desde la carpeta del paso y abre la vista previa, vuelve a una versión anterior de sus archivos y ve dónde se usa cada función cambiada.',
        alt: 'El paso Fix: dos funciones cambiadas que se usan en dos sitios cada una, la app ejecutándose desde el paso en una dirección local con Open preview, y tres versiones guardadas de los archivos.',
      },
      projects: {
        tab: 'Projects',
        title: 'Dos proyectos lado a lado',
        body: 'Los proyectos se abren como pestañas; pon hasta tres uno junto a otro. Aquí una ejecución espera una respuesta en un proyecto mientras se escribe un objetivo de Auto en otro.',
        alt: 'Dos proyectos lado a lado: client-website, donde Ship a feature espera una respuesta de Second opinion, y docs-site, con una nueva tarea de Auto a medio escribir.',
      },
      'agent-detail': {
        tab: 'Agents',
        title: 'Todo el rol en una pantalla',
        body: 'Sus instrucciones, la app del agente — Claude Code, Codex, OpenCode o Gemini CLI — con su modelo y esfuerzo, si puede cambiar archivos o entrar en la web, y cuándo se rinde.',
        alt: 'El agente Builder abierto en modo lectura: sus instrucciones, Claude Code con su modelo y esfuerzo, qué puede cambiar y alcanzar, y sus skills y conexiones, con Share, Evaluate, Duplicate, Delete y Edit.',
      },
      canvas: {
        tab: 'Canvas',
        title: 'Un flujo que puedes ver',
        body: 'Pasos en un lienzo, unidos por flechas que significan «se ejecuta después». Tras Fix, las pruebas y una segunda opinión del otro proveedor se ejecutan a la vez.',
        alt: 'El lienzo de Ship a feature: Reproduce, luego Fix, y después Tests pass y Second opinion en paralelo.',
      },
      project: {
        tab: 'Overview',
        title: 'Todo el proyecto en una página',
        body: 'Primero un resumen — las cifras y lo que necesita tu atención — y después una pestaña para Score, Repository, Agents, Workflows, Playbook y Automation.',
        alt: 'Overview de client-website en la pestaña Summary: un Score de 78, cuatro agentes, tres workflows, nueve elementos en Playbook, sin cambios y dos disparadores, y dos lecciones nuevas en Needs your attention.',
      },
      knowledge: {
        tab: 'Playbook',
        title: 'Lo que saben tus agentes, con tu visto bueno',
        body: 'Las notas que sugiere un agente esperan en Playbook tu Keep o Discard. Las aprobadas van en cada prompt; las habilidades se usan cuando encajan con el trabajo.',
        alt: 'La pantalla Playbook: Health en buen estado, una pestaña para cada tipo de conocimiento y dos notas sugeridas esperando Keep o Discard.',
      },
      settings: {
        tab: 'Settings',
        title: 'Ajustes en su propia ventana',
        body: 'Categorías para el trabajo, los proyectos, los agentes, la cuenta y la app, con un Health check que dice qué funciona y una página Storage que desglosa el disco que usa RigOne y lo limpia en un solo sitio. Elige claro, oscuro o según macOS, cuánto escritorio se ve a través de la ventana y un color de acento.',
        alt: 'Settings → Appearance: el idioma de la app, System, Light o Dark, la transparencia de la ventana, los colores de acento y la vista de la conversación.',
      },
      'run-panel': {
        tab: 'Auto',
        title: 'Un objetivo dividido en partes que puedes seguir',
        body: 'El Lead solo pregunta lo necesario; Agents & work muestra cada parte del objetivo en Needs attention, In progress, Up next y Finished, con lo que hace ahora y cuánto falta.',
        alt: 'Un objetivo de Auto, Export invoices as CSV: el Lead pregunta qué formato de fecha usar en el CSV, y a la derecha Agents & work con cinco partes, una en curso abierta con su alcance y Open workflow.',
      },
      'boards': {
        tab: 'Boards',
        title: 'Planifica el trabajo y pásalo a los agentes',
        body: 'Épicas, funcionalidades, historias de usuario, tareas y errores en un tablero que comparte tu equipo. Cada tarjeta muestra lo que costó su trabajo, y una funcionalidad suma todo lo que tiene debajo.',
        alt: 'Un tablero de sprint, Product roadmap: Sprint 12 con sus fechas, los días que quedan y el progreso, y columnas de épicas, funcionalidades, historias, tareas y errores, cada tarjeta con su tipo, su ID y lo que costó.',
      },
      score: {
        tab: 'Score',
        title: 'Lo fácil que es para los agentes orientarse',
        body: 'Un agente lee el proyecto y lo puntúa sobre 100 según los criterios que importan aquí, empezando por el más débil. Cada uno trae recomendaciones y un botón que inicia una tarea para arreglarlo.',
        alt: 'La pestaña Score de Overview: 78 de 100, Agents find their way, with a few rough spots, y seis criterios con el más débil, Fast test feedback, abierto en su hallazgo y dos recomendaciones.',
      },
      'analytics': {
        tab: 'Analytics',
        title: 'Mira adónde van el dinero y los tokens',
        body: 'Gasto, tokens, tareas y tiempo de agente en 7, 30 o 90 días, por día, y desglosado por app, modelo, esfuerzo, persona y proyecto, con las tareas más caras primero.',
        alt: 'La pantalla Analytics de 30 días: Spent, Tokens, Tasks y Agent time, gasto por día, uso por app, modelo, esfuerzo, persona y proyecto, y tareas por gasto.',
      },
      'trigger-form': {
        tab: 'Triggers',
        title: 'Una incidencia de Linear inicia una ejecución',
        body: 'Elige el workflow, el espacio de trabajo y cada cuánto comprobar. Una incidencia inicia una ejecución, incluso tras reiniciar.',
        alt: 'Triggers › Edit Linear trigger: el conector de Linear, la variable de entorno con Test connection, una incidencia asignada a ti, el espacio de trabajo, Check every y el workflow.',
      },
      'lab': {
        tab: 'Lab',
        title: 'Mide un cambio con tus propios casos',
        body: 'Ejecuta los mismos casos en columnas que difieren en una cosa, como el modelo, y mira qué pasó.',
        alt: 'El conjunto de Lab Scout on sign-up bugs: casos en dos columnas, Scout today y Scout with Opus, con marcas passed y did not pass, y What did not pass con Propose a fix.',
      },
      'settings-remote': {
        tab: 'Remote access',
        title: 'Tu Mac, desde el teléfono',
        body: 'Empareja un teléfono o tableta con un código, elige View and control o View only y qué proyectos puede ver.',
        alt: 'Settings → Remote access: Allow remote access activado y conectado, un teléfono emparejado con View and control y Revoke, Add a phone or tablet y los proyectos disponibles en remoto.',
      },
      'tutorial-ready': {
        tab: 'Ejecutar',
        title: 'Un workflow listo para ejecutar',
        body: 'RigOne elige un workflow guardado para la tarea; el plan muestra cada paso y el paso tras el que se ejecuta.',
        alt: 'Ship a feature listo para ejecutar en client-website: el aviso de que RigOne eligió este workflow, el plan con cuatro pasos en espera, cada uno con el paso tras el que se ejecuta, y Run workflow con Agents 3.',
      },
      'task-spend': {
        tab: 'Gasto',
        title: 'Lo que costó una tarea',
        body: 'Spent on this task cuenta cada turno de agente de la tarea, incluidos los workflows que inició.',
        alt: 'Ship a feature en marcha, con Spent on this task abierto sobre el flujo: 0,6000 $ de dos turnos de agente, 231k tokens, 82 % desde caché y 4 minutos de tiempo de agentes.',
      },
      'github-panel': {
        tab: 'Ramas',
        title: 'Dónde espera el resultado',
        body: 'Project branches muestra main y las ramas en las que tus ejecuciones dejaron sus cambios.',
        alt: 'La ventana de client-website con Project branches abierto al pie del panel lateral: main y rig-one/ship-a-feature/fix, la rama del paso Fix de Ship a feature, en la copia fix-4c1e.',
      },
    },
  },
  honest: {
    title: 'Los fallos son fallos de producto, no ruido del terminal',
    lead: 'Lo que RigOne se niega a hacer en silencio.',
    items: {
      scopes: { title: 'Dos pasos que cambiaron un archivo de forma distinta', body: 'detienen el paso siguiente, y se conservan las dos copias.' },
      cancel: { title: 'La cancelación', body: 'termina el grupo de procesos entero y después comprueba que está muerto.' },
      timeouts: { title: 'Los tiempos límite', body: 'pasan por el mismo apagado supervisado que la cancelación.' },
      secrets: { title: 'Los prompts y los secretos', body: 'van por stdin, nunca por argumentos de línea de comandos.' },
      env: { title: 'Los entornos de los procesos hijos', body: 'se reconstruyen a partir de una lista explícita de permitidos, salvo que YOLO mode dé a los agentes acceso completo.' },
      unknown: { title: 'Los eventos desconocidos del proveedor', body: 'se registran y se ignoran en lugar de hacer fallar la ejecución.' },
      green: { title: 'Un código de salida verde', body: 'sin prueba de que las pruebas se ejecutaron no se acepta como comprobación verde.' },
      files: { title: 'Los archivos son la fuente de verdad;', body: 'el índice SQLite se puede borrar y reconstruir.' },
    },
  },
  features: {
    title: 'Un IDE para agentes de código, en una ventana',
    lead: 'RigOne monta, ejecuta, revisa y registra el trabajo de los agentes de código. Esto es lo que hace hoy cada parte.',
    groupsLabel: 'Grupos de funciones',
    groups: {
      auto: {
        title: 'Auto',
        lead: 'Dale al Lead un objetivo en una frase. RigOne decide cuándo el trabajo está verificado.',
        planned: [],
      },
      workflows: {
        title: 'Flujos y ejecuciones',
        lead: 'Define los pasos una vez, vuelve a ejecutarlos y lee cada ejecución.',
        planned: [],
      },
      review: {
        title: 'Revisión y resultado',
        lead: 'Lee lo que cambió antes de que nada llegue a tu rama.',
        planned: [],
      },
      project: {
        title: 'Tu proyecto',
        lead: 'Agentes, conocimiento, pruebas sobre tu propio código y lo que costó todo, guardados con el proyecto.',
        planned: [],
      },
      organization: {
        title: 'Organización',
        lead: 'Comparte un proyecto, sus tableros y su configuración con las personas con las que trabajas.',
        planned: [
          { title: 'Ordenadores', body: 'Envía una tarea a otro Mac de tu organización y sigue trabajando en el tuyo. Los modelos los paga el dueño de ese Mac.' },
          { title: 'Un servidor para tu equipo', body: 'RigOne sin ventana en un servidor: el tuyo o uno que MonoOne gestiona por ti.' },
          { title: 'Planes de pago para equipos', body: 'Planes para equipos y servidores. La app en sí sigue siendo gratuita, también para trabajar.' },
        ],
      },
      chrome: {
        title: 'Chrome',
        lead: 'Deja que los agentes trabajen en las pestañas del navegador que elijas.',
        planned: [
          { title: 'Chat en el panel de Chrome', body: 'Habla con tus agentes desde el panel de RigOne en Chrome, con la pestaña abierta como contexto.' },
        ],
      },
      channels: {
        title: 'Canales y tu móvil',
        lead: 'Inicia trabajo desde Linear o Discord y síguelo desde el móvil.',
        planned: [
          { title: 'Más canales de mensajería', body: 'Correo, Slack, Telegram y WhatsApp como lugares donde empieza el trabajo y vuelven las respuestas, como hoy con Discord.' },
        ],
      },
      plugins: {
        title: 'Plugins',
        lead: 'Instala solo las partes que usas.',
        planned: [
          { title: 'Plugins de otros editores', body: 'Plugins de editores verificados junto a los de MonoOne, y plantillas de agentes, equipos, habilidades y flujos.' },
        ],
      },
    },
    items: {
      canvas: {
        title: 'Flujos visuales',
        body: 'Monta un flujo en un lienzo y guárdalo como un grafo que puedes volver a ejecutar. Un paso puede ser un agente, una comprobación o un punto de control donde decides tú.',
        points: [
          'Una flecha significa “se ejecuta después”: el orden sale del grafo',
          'Bucles, caminos condicionales y reintentos con límite',
          'Un paso al que llegan varias flechas lee cada traspaso que recibe',
          'Ejecuta varias copias de un paso (×3) cuando quieras más de una versión',
        ],
      },
      parallel: {
        title: 'Ejecuciones en paralelo de verdad',
        body: 'Las ramas independientes se solapan en el tiempo en vez de turnarse detrás de un único trabajador.',
        points: [
          'Elige cuántos agentes pueden trabajar a la vez',
          'Un aviso opcional cuando una ejecución llega al importe que fijas',
          'Los modelos y niveles de esfuerzo se comprueban con tu app de agente instalada antes de que empiece ningún paso',
          'Los límites del plan de cada app de agente con sesión iniciada, al pie del panel lateral',
        ],
      },
      run: {
        title: 'Una ejecución que se puede leer',
        body: 'Lo que dijo cada agente, en orden, con la pregunta que detuvo la ejecución fijada donde la responderás. El plan de al lado indica el paso que espera cada tarjeta.',
        points: [
          'Preguntas, comandos lanzados, salida y gasto quedan juntos',
          'Los resultados dicen qué pasó: hecho, fallido, detenido o no ejecutado',
          'Un agente principal puede hablarlo contigo — solo /run inicia el trabajo',
          'El modelo y la elección entre Auto, Plan first u One agent están bajo el campo del mensaje',
          'Lo que lleva gastado la tarea, junto al modelo; haz clic para ver los tokens y el desglose por agente',
          'Cada respuesta muestra el modelo y el esfuerzo con que se escribió',
          'Añade archivos, fotos o carpetas con el botón más, o suéltalos en la conversación',
          'Enter siempre acepta tu mensaje; si el Lead está ocupado, espera en orden hasta que se entrega',
          'Menciona en un mensaje a uno de tus agentes guardados del proyecto para llamarlo; se ejecuta con su propia configuración',
          'History encuentra y vuelve a abrir conversaciones pasadas del proyecto; una nueva recibe un título claro tras su primera respuesta',
        ],
      },
      review: {
        title: 'Revisa un paso como en un IDE',
        body: 'Abre un paso y lee lo que cambió como archivos, bloques y líneas. Un comentario en una línea vuelve al agente que la escribió, y un paso terminado sigue en su propia carpeta.',
        points: [
          'Haz clic en una línea, escribe un comentario y pulsa Send comments to the agent',
          'Los comentarios se convierten en un solo mensaje que nombra cada archivo y línea',
          'Abre un archivo cambiado en su línea en tu editor',
          'Pasos en conflicto: el resultado nombra el paso que quedó fuera y los archivos del conflicto',
          'Lo que costó el paso, junto a su estado',
        ],
      },
      preview: {
        title: 'Prueba el cambio antes de aceptarlo',
        body: 'Arranca la app desde la carpeta del propio paso y mírala, ve qué funciones cambiaron y dónde se usan, y vuelve a cualquier versión de los archivos.',
        points: [
          'RigOne arranca tu comando con un puerto libre en PORT',
          'Open preview en su propia ventana o en tu navegador',
          'Una versión guardada tras cada turno; al volver atrás también se guarda la actual',
          'Funciones y tipos cambiados, cada uno con los sitios que lo usan',
        ],
      },
      projects: {
        title: 'Varios proyectos a la vez',
        body: 'Abre cada proyecto como una pestaña y muestra hasta tres lado a lado, cada uno con sus tareas, ejecuciones y preguntas. El trabajo sigue en todos ellos.',
        points: [
          'Una pestaña muestra si su proyecto está trabajando o te espera',
          '⌘⌥\\ abre el siguiente proyecto junto al que estás',
          'Las pestañas y los paneles vuelven tras reiniciar',
          'Arrastra una pestaña sobre otra para verlas en una pestaña dividida; un cuadro de color distingue cada proyecto',
          'Ventanas de tareas experimentales: hasta diez tareas de cualquier proyecto en una pantalla, divididas, movidas y redimensionadas desde el teclado',
        ],
      },
      auto: {
        title: 'De una frase a un resultado verificado',
        body: 'Dale un objetivo al Lead. Auto elige los roles y las habilidades que necesita, crea flujos normales para cada parte y sigue hasta que las comprobaciones y revisiones demuestran el trabajo. Es RigOne quien decide si un objetivo está verificado, no el Lead.',
        points: [
          'Cada decisión que te espera está en una sola lista: Needs you',
          'Los perfiles de Low a Ultra deciden lo potentes que pueden ser los modelos que Auto da a cada tipo de paso',
          'Una comprobación final por repositorio antes de la entrega, y una prueba que ya pasó no se vuelve a ejecutar',
          'Cuando una app de agente se queda sin uso a mitad de un paso, el paso sigue en otra app que permitiste, con el trabajo hecho hasta entonces',
          'Escribe «approve everything» y nada de ese objetivo vuelve a esperar tu aprobación',
          'Pause Auto y Resume; hasta tres objetivos trabajan a la vez en una carpeta',
          'YOLO mode da a los agentes acceso completo durante toda la conversación; Settings → Auto fija el valor por defecto',
          'Los objetivos se reanudan solos tras un reinicio o una actualización; al salir, dice cuánto trabajo en curso se interrumpiría',
        ],
      },
      plans: {
        title: 'Revisa el plan antes de que se ejecute',
        body: 'Antes de que Auto empiece, un agente puede escribir el plan como una página interactiva junto a la conversación. Selecciona texto, comenta y devuelve tus notas; después construye el plan acordado en Auto o divídelo en tareas.',
        points: [
          'Los comentarios se quedan en el texto que seleccionaste, y su número se mantiene sincronizado',
          'Construye el plan en Auto o conviértelo en tareas',
          'Un plan de Auto se abre como un solo flujo con un inicio y un final, cada parte con su propio color',
          'Haz clic en una parte para acercarte a sus pasos; Show everything vuelve al plan completo',
        ],
      },
      design: {
        title: 'Revisa una pantalla mientras el agente la cambia',
        body: 'Cuando una parte cambia la interfaz, Needs you muestra Design review. Se abre con las capturas del agente, tomadas con la sesión iniciada y con datos realistas. Fija comentarios y el mismo agente los corrige mientras la revisión sigue abierta.',
        points: [
          'Los proyectos con una página web pueden pasar a Live y elegir un elemento en la app en marcha',
          'Las capturas nuevas sustituyen a las antiguas; se conservan el antes y el después',
          'La revisión dice qué cambió y dónde mirar en la app',
          'Approve design cierra ese diseño; las comprobaciones se ejecutan sobre la versión aprobada',
        ],
      },
      agents: {
        title: 'Agentes reutilizables',
        body: 'Define un rol una vez y reutilízalo en cada flujo. El rol entero (sus instrucciones, su modelo, su acceso a archivos) aparece en pantalla al abrirlo.',
        points: [
          'Claude Code, Codex, OpenCode o Gemini CLI, con modelo, esfuerzo, tiempo límite y acceso a la web',
          'Acceso a archivos desde “solo mirar” hacia arriba',
          'Servidores de herramientas (conexiones) y habilidades elegidos entre lo que tiene el proyecto',
          'Elige cuáles de tus propios plugins y servidores MCP recibe un rol: todos, algunos o ninguno',
          'Una pasarela de modelos propia, o un modelo local con Ollama',
          'Importa una configuración de otro proyecto sin copiar secretos ni historial',
        ],
      },
      knowledge: {
        title: 'Conocimiento por proyecto',
        body: 'Las notas y las habilidades viven en disco con el proyecto. Una nota que sugiere un agente espera en Playbook y solo llega a un prompt futuro después de que la apruebes.',
        points: [
          'Las notas van en cada prompt; las habilidades se usan cuando encajan con el trabajo',
          'Skills muestra lo que .claude/skills y .agents/skills del proyecto dan a sus agentes',
          'Materials: conjuntos con nombre de texto, Markdown, imágenes y PDF para los pasos que los necesitan',
          'Ve qué materiales usó de verdad una ejecución',
          'Health dice cuánto lleva cada prompt y señala el conocimiento demasiado grande, desactualizado o sin uso',
        ],
      },
      checks: {
        title: 'Comprobaciones que RigOne ejecuta por sí mismo',
        body: 'Cuando un paso termina, RigOne ejecuta las comprobaciones; no le pregunta al agente si ha funcionado. Lo que dijo el agente, lo que encontraron las comprobaciones y lo que aprobaste tú nunca se confunden.',
        points: [
          '“No se ejecutó nada” es un resultado propio, nunca un aprobado',
          'Una revisión de otro proveedor lee el trabajo; en Auto, una revisión fallida lo devuelve para repararlo',
          'El mismo error dos veces detiene los reintentos',
          'Una comprobación en rojo se repite sobre el código sin el cambio, para distinguir fallos antiguos de nuevos',
          'Las pruebas inestables fuera del cambio pasan con un aviso que las nombra',
          'Un criterio de aceptación puede nombrar la prueba que lo demuestra',
        ],
      },
      branches: {
        title: 'Los cambios esperan en su propia rama',
        body: 'Cada paso trabaja en su propia copia de tu código, así que los agentes no se estorban entre sí. Cuando termina la ejecución, el trabajo espera en una rama de tu proyecto.',
        points: [
          'No se sube nada, salvo que dejes que Auto haga push y abra un pull request',
          'Nada llega a tu propia rama hasta que lo aceptas',
          'Un conflicto real indica las ramas donde se guarda el trabajo',
        ],
      },
      boards: {
        title: 'Tableros compartidos para personas y agentes',
        body: 'Planifica épicas, funcionalidades, historias de usuario, tareas y errores en un tablero Kanban o por sprints. Inicia un elemento como flujo o como objetivo de Auto en este Mac; su progreso, las respuestas de los agentes y su coste se ven para todos.',
        points: [
          'Los elementos se anidan: las épicas contienen funcionalidades, las funcionalidades historias y las historias tareas y errores',
          'Cada tarjeta muestra su coste y sus tokens, y una historia, funcionalidad o épica suma todo lo que tiene debajo',
          'Sprints con una cabecera compacta, un backlog agrupado por sprint, columnas propias y una plantilla para cada tipo',
          'Filtra por persona o tipo; una conversación puede llevar su trabajo a un tablero, con un título corto y criterios de aceptación',
          'Todas las personas de una organización ven cada tablero, proyecto y elemento de biblioteca que le pertenece',
          'Las organizaciones comparten habilidades, roles de agente y flujos mediante una biblioteca; actualiza un elemento compartido a una versión nueva desde el diálogo de compartir',
          'Necesita una cuenta de MonoOne, igual que Remote access',
        ],
      },
      analytics: {
        title: 'Sabe lo que costó cada tarea',
        body: 'RigOne cuenta lo que gastan tus agentes mientras trabajan. Cada tarea muestra su gasto junto al modelo, y Analytics lo suma en el periodo que elijas.',
        points: [
          'Gasto, tokens, tareas y tiempo de agente en 7, 30 o 90 días, todo el historial o tus propias fechas',
          'Gasto por día y turnos de agente por app, modelo, esfuerzo, persona y proyecto',
          'Todas las tareas por gasto, la más cara primero',
          'Cuánto se leyó de la caché y qué escribieron los agentes',
          'Calculado en tu Mac a partir de tus propias ejecuciones; no se envía nada a ningún sitio',
        ],
      },
      triggers: {
        title: 'Disparadores y recuperación',
        body: 'Inicia un flujo cuando se te asigne una incidencia de Linear, que se comprueba cada 1, 5, 15 o 60 minutos, o cuando alguien menciona a tu bot en un canal de Discord. El trabajo interrumpido se recupera por la misma vía de inicio, no con un segundo motor.',
        points: [
          'Una incidencia inicia una ejecución, incluso tras un reinicio',
          'Las claves se leen de una variable de entorno y nunca se guardan en el disparador',
          'Borrar un disparador cancela lo que estaba esperando, a la vista',
          'Un disparador desactivado muestra cuántas incidencias esperan y te deja descartarlas',
        ],
      },
      lab: {
        title: 'Prueba un agente con tu propio código',
        body: 'Elige un agente, un workflow o un skill y RigOne redacta casos de prueba a partir de tu proyecto, para ver si un cambio mejoró el trabajo.',
        points: [
          'Los casos salen de tu código, no de un benchmark genérico',
          'Compara un agente antes y después de editarlo',
          'Conjuntos para agentes, workflows y skills, en pestañas, cada uno en su propia página',
          'Elige el agente que escribe los casos y las correcciones',
        ],
      },
      rig: {
        title: 'Una página para todo el proyecto',
        body: 'Quién trabaja en este proyecto, cómo, qué sabe y con qué facilidad se orientan los agentes. El resumen dice qué necesita tu atención; las pestañas contienen Score, Repository, Agents, Workflows, Playbook y Automation.',
        points: [
          'Score: un agente lee el proyecto y lo puntúa sobre 100, primero las áreas más débiles, cada una con recomendaciones y un botón que inicia la corrección',
          'Primero los datos del repositorio: rama, cambios, ramas, tamaño en disco y espacios de trabajo',
          'Abre el proyecto en tu editor desde el resumen',
          'Generate project setup prepara agentes y flujos a partir del repositorio; nada cambia hasta que eliges Apply setup',
          'Un flujo que necesita un cambio lo dice, con Fix cuando RigOne puede hacerlo',
          'Las lecciones nuevas de las ejecuciones esperan aquí tu Keep o Discard',
          'Cambia el nombre de un proyecto o quítalo desde el menú del proyecto',
        ],
      },
      remote: {
        title: 'Tus ejecuciones, desde el móvil',
        body: 'Empareja un móvil o una tableta con un código y sigue tu trabajo desde cualquier sitio. Cada proyecto se abre en su conversación con el Lead: responde lo que el Lead te pasa, inicia un objetivo de Auto, escribe al Lead o detén el trabajo.',
        points: [
          'Cada acción que envías dice en qué punto está: esperando al Mac, aceptada, aplicada o rechazada',
          'Una página indica si lo que muestra está confirmado por tu Mac',
          'Face ID o Touch ID siempre activo',
          'Escribir fuera de una copia y el acceso total de Auto solo se aprueban en el Mac',
          'Elige qué proyectos están disponibles y retira el acceso a un dispositivo cuando quieras',
          'Necesita una cuenta de MonoOne, igual que Boards',
        ],
      },
      evidence: {
        title: 'Pruebas que sobreviven al terminal',
        body: 'Cada ejecución deja una carpeta que puedes abrir: lo que entregó cada paso, las respuestas completas, los registros y un archivo de resultados.',
        points: [
          'Recibos de ejecución y adjuntos completos para las respuestas largas',
          'Prueba de que los procesos cancelados ya no existen',
          'Un paquete de diagnóstico que copias con un clic',
        ],
      },
      organization: {
        title: 'Organizaciones y proyectos de equipo',
        body: 'Crea una organización, invita a personas por correo y conecta una carpeta a uno de sus proyectos. Sus tableros, proyectos y elementos compartidos de la biblioteca son entonces los mismos para todos.',
        points: [
          'Los roles son Owner, Admin y Member; una invitación entra como Member',
          'Una carpeta sigue siendo privada hasta que la conectas, y su ubicación en tu Mac nunca se comparte',
          'Comparte habilidades, roles de agente, materiales, flujos y definiciones de conexión con un proyecto, la organización o personas concretas',
          'Review files muestra exactamente lo que sale de tu Mac: tu carpeta personal pasa a ser ~ y se quita el texto que parece un secreto',
          'Los elementos compartidos tienen versiones: un cambio espera aprobación antes de publicarse',
          'Requiere una cuenta de MonoOne; una carpeta privada funciona sin ella',
        ],
      },
      chrome: {
        title: 'Agentes en tu Chrome',
        body: 'Conecta Chrome en Settings → Chrome y comparte una pestaña, un grupo de pestañas o todas las pestañas de un perfil de Chrome que uses para trabajar. Los agentes actúan en las pestañas compartidas, con tus propias sesiones.',
        points: [
          'Elige qué equipo o qué trabajo puede usar una pestaña compartida',
          'Las pestañas que abras después no se comparten',
          'El panel de RigOne en Chrome muestra la conexión, las solicitudes, las pestañas compartidas y lo que hacen los agentes',
          'Deja de compartir desde Chrome o recupera una pestaña en RigOne cuando quieras',
          'Si el resultado de una acción es incierto, RigOne te devuelve la pestaña y no la repite',
          'Una sola pestaña no necesita acceso a todos los sitios; un grupo de pestañas o un perfil entero sí',
          'La extensión de RigOne para Chrome se instala aparte; con Gemini CLI independiente aún no está verificada',
        ],
      },
      store: {
        title: 'Una tienda de plugins firmados',
        body: 'Settings → Plugins funciona como una tienda, con las pestañas Installed y Store y una búsqueda. Lab viene instalado; Discord está en la tienda.',
        points: [
          'Cada plugin tiene su propia página: su autor, lo que necesita, capturas e Install o Uninstall',
          'Los paquetes están firmados y RigOne rechaza cualquier otro',
          'Un plugin puede tener sus propios ajustes, dar herramientas a los agentes y alimentar disparadores; sus claves se quedan en su propio proceso',
          'Desactivar un plugin nunca borra sus archivos',
          'El cambio funciona tras reiniciar RigOne',
        ],
      },
    },
    chromePrivacy: 'Política de privacidad de RigOne for Chrome',
    storeLink: 'Ver todos los plugins',
  },
  plugins: {
    title: 'Instala solo lo que usas',
    lead: 'Por defecto, RigOne hace una cosa: dibujas un grafo de agentes y lo ejecutas. Todo lo demás es un plugin que puedes desactivar, y desactivarlo nunca borra sus archivos.',
    howTo: 'Instala un plugin desde la tienda en Ajustes, Plugins. Los paquetes están firmados y RigOne rechaza cualquier otro. El cambio funciona tras reiniciar RigOne.',
    status: { included: 'Incluido', store: 'En la tienda', soon: 'Próximamente' },
    items: {
      lab: {
        title: 'Lab',
        body: 'Prueba agentes con un conjunto de casos propios y compara cada versión antes de confiarle trabajo real.',
        points: [
        'Conjuntos de casos en tu proyecto',
        'Resultados de cada versión lado a lado',
        'Instalado por defecto',
        ],
      },
      discord: {
        title: 'Discord',
        body: 'Menciona a tu bot en un canal de Discord y RigOne inicia el flujo que elegiste, con el mensaje como tarea.',
        points: [
        'Un paquete firmado de la tienda, con su propia página y ajustes',
        'Pide el canal y la variable que guarda el token del bot, y prueba la conexión',
        'Solo empieza cuando mencionan al bot, nunca con sus propios mensajes',
        'Los agentes de la ejecución pueden responder en Discord',
        ],
      },
    },
  },
  compare: {
    title: 'RigOne y OpenBot, comparados',
    lead: 'OpenBot, Orca, Paseo y los demás saben mantener ocupados a muchos agentes. RigOne está hecho para lo que viene después: un flujo guardado que pasa el trabajo de un proveedor a otro, y comprobaciones que RigOne ejecuta él mismo antes de que nada cuente como terminado.',
    actions: { table: 'Comparar fila por fila' },
    strengths: {
      title: 'Qué distingue a RigOne',
      lead: 'Comparamos las funciones descritas en la documentación pública de cada producto.',
      items: [
        {
          title: 'Flujos que creas una vez y vuelves a ejecutar',
          body: 'Dibuja los pasos en un lienzo: agentes, comprobaciones y puntos de control donde decides tú. Los bucles, las condiciones y los reintentos con límite forman parte del grafo, así que la siguiente ejecución sigue el mismo camino.',
          others: 'En otros: OpenBot también guarda flujos visuales con condiciones, bucles y aprobaciones, pero sin un paso que ejecute tus comandos. Orca tiene grafos de tareas solo en un modo experimental de línea de comandos.',
        },
        {
          title: 'Terminado significa comprobado, no solo afirmado',
          body: 'Cuando un paso termina, RigOne ejecuta él mismo las comprobaciones. Lo que dijo el agente, lo que encontraron las comprobaciones y lo que aprobaste se mantienen separados, y «no se ejecutó nada» nunca es un aprobado.',
          others: 'En otros: el estado de CI a posteriori, o el agente probando su propio trabajo.',
        },
        {
          title: 'Varios proveedores en una ejecución, al ritmo que elijas',
          body: 'Deja que Claude Code escriba, Codex revise y OpenCode pruebe, y que cada uno pase su trabajo al siguiente en una sola ejecución. Elige cuántos agentes trabajan a la vez y recibe un aviso cuando una ejecución alcance un importe que hayas fijado.',
          others: 'En otros: a menudo agentes uno al lado de otro, uno por espacio de trabajo. Paseo y OpenBot también pasan el trabajo entre proveedores, y OpenBot además permite limitar cuántos hilos se ejecutan a la vez.',
        },
      ],
    },
    extras: {
      title: 'También incluido',
      items: [
        { title: 'Gratis, firmado y notarizado', body: 'Gratis para descargar y usar. Firmado con Apple Developer ID y notarizado por Apple. Las ejecuciones usan tus propios planes de agente.' },
        { title: 'El resultado te espera', body: 'Los pasos trabajan en su propia copia del código y el resultado espera en una rama hasta que lo tomes. Auto también puede hacer push de su propia rama y abrir un pull request.' },
        { title: 'Revisa un paso como en un IDE', body: 'Comenta una línea cambiada y el comentario vuelve al agente que la escribió.' },
        { title: 'Pruebas después de cada ejecución', body: 'Una carpeta con lo que entregó cada paso, las respuestas completas, los registros y un archivo de resultados.' },
      ],
    },
    verdicts: { ahead: 'RigOne por delante', level: 'Más o menos igual', behind: 'RigOne por detrás' },
    losses: {
      title: 'Cuándo otra herramienta puede encajarte mejor',
      lead: 'RigOne abarca menos que algunas de estas herramientas. Esto es lo que no hace hoy, para que elijas sabiéndolo.',
      items: [
        { title: 'Solo Mac, solo Apple Silicon', body: 'OpenBot, Orca, Paseo, Nimbalyst y la app ChatGPT también funcionan en Windows y Linux. OpenBot y Orca admiten además Mac con Intel.' },
        { title: 'Cuándo pasa a ser cerrado el código', body: 'RigOne es gratuito, también en el trabajo. Todas las versiones anteriores a la primera que exige aceptar el contrato de licencia (EULA) en pantalla siguen bajo la licencia AGPL-3.0. Desde esa versión, se aplica ese contrato y el código es cerrado. Orca y Nimbalyst usan la licencia MIT, Paseo Apache 2.0, y OpenBot publica su código con una licencia no comercial.' },
        { title: 'Menos agentes', body: 'Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI y agentes compatibles con ACP. OpenBot, Orca, Paseo y Superset ejecutan o listan muchos más.' },
        { title: 'Sin editor ni terminal integrados', body: 'RigOne abre el archivo en tu propio editor. Orca, Paseo y Nimbalyst integran ambos; OpenBot y la mayoría de los demás tienen un terminal.' },
        { title: 'Pull requests sobre todo con Auto', body: 'El trabajo espera en una rama local; Auto puede hacer push de su propia rama y abrir un pull request. Una ejecución normal no tiene un botón para ello. Orca, Paseo, Superset, Conductor y Cursor abren pull requests desde cualquier tarea, y varios los fusionan.' },
        { title: 'Pocos disparadores y solo con la app abierta', body: 'Pueden iniciar un flujo una incidencia de Linear, un intervalo de un minuto a cinco horas o una mención en Discord con su plugin, mientras RigOne esté abierto. OpenBot, Paseo y Cursor también arrancan a horas fijas o desde GitHub y Slack, y OpenBot puede hacerlo en un servidor.' },
        { title: 'Acceso desde el móvil a través de una página web', body: 'Necesita una cuenta de MonoOne. Paseo tiene apps para iOS y Android sin cuenta; OpenBot, Nimbalyst, ChatGPT y Cursor también tienen apps.' },
        { title: 'Un aviso de gasto, no un límite', body: 'RigOne muestra lo que costó cada tarea y avisa cuando una ejecución alcanza un importe, pero no la detiene. Cursor se detiene en un límite de gasto.' },
      ],
    },
    table: {
      title: 'Fila por fila',
      lead: 'Oculta los productos que no te interesan o muestra solo las filas en las que RigOne va por delante o por detrás.',
      caption: 'RigOne comparado con OpenBot, Orca, Paseo, Superset, Conductor, Nimbalyst, la app ChatGPT y Cursor Cloud Agents',
      capability: 'Capacidad',
      products: 'Productos',
      rows: 'Filas',
      all: 'Todas',
      note: 'Cada fila compara RigOne con el más fuerte de los otros ocho. Solo cuenta como «por delante» cuando ningún otro producto documenta lo mismo; «No indicado» no cuenta como un no.',
    },
    labels: { yes: 'Sí', partial: 'En parte', no: 'No', unknown: 'No indicado' },
    notStated: 'No se indica públicamente',
    groups: {
      where: 'Dónde funciona',
      agents: 'Agentes',
      workflows: 'Flujos y ejecuciones',
      verify: 'Verificación',
      review: 'Revisión y herramientas',
      team: 'Equipos e integraciones',
      cost: 'Coste',
    },
    rows: {
      platforms: {
        criterion: 'Plataformas',
        cells: ['macOS 13+, solo Apple Silicon', 'macOS, Windows, Linux; también servidor y Docker', 'macOS, Windows, Linux', 'macOS, Windows, Linux, web', 'macOS; Linux experimental', 'macOS', 'macOS, Windows, Linux', 'macOS, Windows; Linux en versión preliminar', 'Nube; escritorio, web y móvil'],
      },
      local: {
        criterion: 'Funciona en tu propia máquina y tu carpeta',
        cells: ['', 'Cada agente tiene su carpeta. Puedes añadir otras o trabajar en un servidor', 'También por SSH y en máquinas virtuales en la nube', 'O un daemon en cualquier máquina', 'Espacios en la nube con Team', 'Espacios en la nube con Pro', '', 'Más chats en la nube', 'Máquinas virtuales en la nube o tu propia máquina'],
      },
      remote: {
        criterion: 'Seguir y dirigir desde el móvil',
        cells: ['Una página web; necesita una cuenta', 'Apps para iPhone y Android y web; necesita cuenta', 'App complementaria para iOS y Android, en beta', 'iOS, Android y web; sin cuenta', 'App para iOS con Pro', 'App móvil con Pro', 'App para iOS', 'App ChatGPT para iOS', 'Web, iOS y Android'],
      },
      source: {
        criterion: 'Código abierto',
        cells: ['Gratuito. AGPL-3.0 en todas las versiones anteriores a la primera con pantalla de aceptación. EULA y código cerrado desde esa versión', 'Código disponible, PolyForm Noncommercial', 'MIT', 'Apache 2.0', 'Código disponible, Elastic License 2.0', '', 'MIT', '', ''],
      },
      agents: {
        criterion: 'Agentes que puede ejecutar',
        cells: ['Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI y agentes ACP; modelos locales con Ollama', 'Claude, Codex, Grok, OpenCode, Gemini, Cursor y más, también por ACP; Ollama, LM Studio', 'Cualquier agente de CLI; unos 30 en la lista', '7 integrados, más de 30 con ACP', '21 en la lista, más cualquier agente de CLI', 'Claude Code, Codex, Cursor, OpenCode', 'Claude Code, Codex; OpenCode y Copilot en alfa', 'Solo Codex', 'El agente propio de Cursor'],
      },
      mix: {
        criterion: 'Proveedores distintos se pasan el trabajo',
        cells: ['Pasos de proveedores distintos en una ejecución', 'Agentes de distintos proveedores se escriben y se delegan trabajo', 'Un prompt para varios agentes; por worker en la orquestación experimental', 'Los agentes inician agentes de otros proveedores y les envían mensajes', 'En paralelo en un espacio de trabajo', 'Varios por espacio, uno por pestaña de chat', 'Sesiones en paralelo, un agente cada una', '', ''],
      },
      graph: {
        criterion: 'Flujo de varios pasos guardado que puedes volver a ejecutar',
        cells: ['Grafo visual con bucles, condiciones y reintentos', 'Flujos visuales con condiciones, bucles y aprobaciones', 'Grafos de tareas en la orquestación experimental de CLI', 'Un agente orquesta a partir de un prompt; no se guarda nada', 'Plantillas y scripts de preparación', 'Scripts de preparación, ejecución y archivado', 'Comandos con barra y skills', 'Tareas programadas y scripts de preparación', 'Una automatización ejecuta un agente'],
      },
      triggers: {
        criterion: 'Se ejecuta con una programación o un evento',
        cells: ['Incidencias de Linear, cada 1 min a 5 h, Discord con plugin; solo con la app abierta', 'Programaciones, webhooks, GitHub, Slack, Discord, Telegram', 'Programaciones, con una comprobación antes de cada ejecución', 'Programaciones; menciones en GitHub, Slack y Discord en beta', 'Automatizaciones con Pro', '', '', 'Tareas programadas; Linear y Slack inician chats en la nube', 'Programaciones y eventos de GitHub, Slack, Linear y otros'],
      },
      concurrency: {
        criterion: 'Límite de agentes trabajando a la vez',
        cells: ['Se fija por ejecución', 'Límite de hilos en ejecución a la vez', '', '', '', '', '', '', 'Tantos en paralelo como quieras'],
      },
      spend: {
        criterion: 'Aviso o límite de gasto',
        cells: ['Gasto por tarea y elemento del tablero, Analytics, un aviso por ejecución; sin límite por ejecución', 'Coste estimado por modelo, agente y día', 'Avisos de límite de uso, coste estimado', 'Cuotas y saldos', '', '', '', 'Límites del plan, créditos extra', 'Un límite de gasto'],
      },
      checks: {
        criterion: 'Comprobaciones que ejecuta la herramienta, separadas de lo que afirma el agente',
        cells: ['«No se ejecutó nada» nunca es un aprobado', 'Un script antes de las rutinas programadas; aprobaciones en los flujos', 'Muestra el estado de CI; una comprobación antes de las ejecuciones programadas', 'Ejecuta scripts con nombre; muestra las comprobaciones del pull request', '', 'Muestra CI y las comprobaciones del pull request', '', '', 'El agente prueba su propio trabajo y envía un vídeo'],
      },
      review: {
        criterion: 'Revisión línea por línea con comentarios para el agente',
        cells: ['Los comentarios vuelven al agente que escribió la línea', 'Diffs en el chat; comentarios por línea no indicados', 'Los comentarios vuelven al agente', 'Revisión del diff; comentarios por línea no indicados', 'Comentar, editar y hacer commit', 'Visor de diffs', 'Diffs en línea, revisión de pull requests', 'Comentarios por línea, preparar y revertir', 'Revisar el pull request'],
      },
      preview: {
        criterion: 'Vista previa de la app',
        cells: ['Inicia tu app en un puerto libre', 'Navegador integrado que controlan los agentes', 'Navegador integrado con modo de diseño', 'Navegador integrado', 'Panel de navegador', '', 'Panel de navegador', 'Navegador y uso del ordenador', 'Capturas, vídeo, escritorio remoto'],
      },
      editor: {
        criterion: 'Editor de código integrado',
        cells: ['Abre tu propio editor en la línea', 'Vista de archivos sin edición', 'Editor al estilo de VS Code', 'Edición de archivos', 'Pasa el trabajo a tu IDE', '', 'Editores de código y visuales', '', 'El editor de Cursor'],
      },
      terminal: {
        criterion: 'Terminal integrado',
        cells: ['La salida del agente como registro, sin shell', 'Terminal en un panel lateral', 'Terminales acelerados por GPU', 'Terminales en paneles divididos', 'Pestañas, divisiones, sesiones que se conservan', 'Uno por espacio de trabajo', '', '', 'Escritorio remoto de la máquina virtual'],
      },
      prs: {
        criterion: 'Abrir y fusionar pull requests',
        cells: ['Auto hace push de su rama y puede abrirlo; si no, una rama local', 'Los agentes usan git y gh; los flujos los comentan y revisan', 'Abrir, fusionar, fusión automática', 'GitHub, GitLab, Gitea y más', 'Los agentes los abren con gh', 'Abrir, fusionar y archivar', 'Revisión de pull requests', 'Commit y push', 'Pull requests listos para fusionar'],
      },
      trackers: {
        criterion: 'Gestores de incidencias y chat',
        cells: ['Linear y Discord, como disparadores', 'GitHub, Slack, Discord, Telegram, WhatsApp; Linear y Jira como apps', 'GitHub, GitLab, Linear, Jira', 'Incidencias de GitHub; Slack y Discord con Hub', 'Linear y Slack con Pro', 'Incidencias de Linear y GitHub', 'Con servidores MCP', 'Linear, Slack, GitHub', 'Linear, GitHub, Slack, Bitbucket'],
      },
      boards: {
        criterion: 'Tablero de tareas compartido',
        cells: ['De épicas a errores, sprints, coste por elemento, tableros de organización; necesita una cuenta', 'Canales compartidos y una lista de hilos que muestra lo que te espera', 'Tableros de Jira dentro de la app', 'Con plugins', '', 'Multijugador con Pro', 'Kanban de sesiones, gestor de tareas, wiki del equipo', '', ''],
      },
      price: {
        criterion: 'Precio',
        cells: ['Gratis; usa tus propios planes de agentes', 'Gratis para uso personal; con pago mensual, licencia de trabajo desde 10 € al mes y servidor desde 30 €', 'Gratis; Enterprise bajo petición', 'Gratis; Hub Pro 15 $ por puesto al mes', 'Gratis; Pro 20 $, Team 60 $ por usuario al mes', 'Gratis; Pro 50 $ al mes, Teams 60 $ por usuario', 'Gratis; wiki del equipo 20 $ por usuario, gratis en beta', 'En todos los planes de ChatGPT, Free incluido', 'Un plan de Cursor; uso a precio de los modelos'],
      },
    },
    picks: {
      title: 'Cuál elegir',
      lead: 'Todas son buenas herramientas. Esto es cuándo elegiríamos cada una.',
      rigone: 'Elige RigOne cuando el trabajo sea una secuencia de pasos que vuelves a ejecutar, con comprobaciones que ejecuta la propia herramienta, en un Mac.',
      website: 'Sitio web',
    },
    products: {
      openbot: { kind: 'App de escritorio y servidor, código disponible', pick: 'Elige OpenBot si quieres agentes permanentes en macOS, Windows, Linux o un servidor, con apps para el móvil y canales como Slack y WhatsApp. Para usarlo en el trabajo se necesita una licencia de pago.' },
      orca: { kind: 'App de escritorio, MIT', pick: 'Elige Orca para el soporte de agentes más amplio, Windows y Linux, un editor y un terminal integrados y pull requests fusionados desde la app.' },
      paseo: { kind: 'Escritorio, móvil y web, Apache 2.0', pick: 'Elige Paseo para dirigir agentes desde apps nativas para móvil o desde la web sin cuenta, ejecutarlos en cualquier máquina y mantenerlo todo en código abierto.' },
      superset: { kind: 'App de escritorio, código disponible', pick: 'Elige Superset para ejecutar muchos agentes de línea de comandos distintos en worktrees, con una CLI, un SDK y un servidor MCP alrededor.' },
      conductor: { kind: 'App para Mac', pick: 'Elige Conductor para una app de Mac cuidada con comprobaciones, pull requests y fusión en un solo sitio, y modo multijugador con Pro.' },
      nimbalyst: { kind: 'App de escritorio, MIT', pick: 'Elige Nimbalyst para editores visuales de Markdown, diagramas y maquetas junto a tus sesiones de agentes, en cualquier escritorio.' },
      chatgpt: { kind: 'Codex en la app de escritorio de ChatGPT', pick: 'Elige la app ChatGPT si ya usas Codex: viene con todos los planes de ChatGPT, con uso del ordenador y control desde el móvil.' },
      cursor: { kind: 'Agentes en la nube de Cursor', pick: 'Elige Cursor Cloud Agents para agentes en máquinas virtuales en la nube que arrancan con eventos de GitHub, Slack o Linear y envían un vídeo de su trabajo.' },
    },
    footnoteHtml: 'A partir de la documentación pública, el README y los precios de cada producto, revisados en octubre de 2026; OpenBot (versión 0.88.0, también su código) en diciembre de 2026. Estos productos cambian cada semana, así que algunas filas quedarán desfasadas. ¿Ves un error? <a href="{issues}">Avísanos</a>.',
  },
  faq: {
    title: 'Preguntas frecuentes',
    leadHtml: 'Hay más en la <a href="{docs}">documentación</a>. ¿Falta algo? <a href="{issues}">Abre una incidencia</a>.',
    items: [
      {
        question: '¿Qué necesito para usar RigOne?',
        answer: 'Un Mac con Apple Silicon y macOS 13 o posterior, y al menos una app de agente instalada y con la sesión iniciada: Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI.',
      },
      {
        question: '¿RigOne envía mi código a algún sitio?',
        answer: 'RigOne se ejecuta en tu Mac y trabaja en tu carpeta. Los agentes que inicias, como Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI, envían el código que leen a sus proveedores igual que si los ejecutaras en una terminal. Boards, las organizaciones y Remote access son las únicas partes que necesitan una cuenta; las tareas y los comentarios de los tableros se guardan en el servidor de MonoOne, así que todas las personas con acceso ven el mismo tablero.',
      },
      {
        question: '¿Cuánto cuesta RigOne y qué licencia se aplica?',
        answer: 'RigOne es gratis para descargar y usar. Las ejecuciones usan tu propio plan de Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI. RigOne muestra lo que gastó cada tarea y puede avisarte cuando una ejecución llega al importe que fijas. Todas las versiones anteriores a la primera que exige aceptar el contrato de licencia (EULA) en pantalla al iniciar la app por primera vez siguen bajo la licencia AGPL-3.0. El EULA se aplica desde esa versión.',
      },
      {
        question: '¿RigOne es un IDE?',
        answer: 'Es un IDE para el trabajo de los agentes. Ahí planificas, ejecutas y revisas: cada línea cambiada de un paso, comentarios que vuelven a su agente, versiones guardadas, una vista previa de la app y varios proyectos lado a lado. Cuando quieres escribir código tú mismo, RigOne abre el archivo en su línea en tu propio editor.',
      },
      {
        question: '¿Cómo veo lo que cuestan mis agentes?',
        answer: 'Cada tarea muestra lo que lleva gastado junto al modelo; haz clic para ver tokens, uso de caché, tiempo de agente y el desglose por agente. Analytics lo suma por día, app, modelo, esfuerzo, persona y proyecto, y cada tarjeta del tablero muestra lo que costó su trabajo, sumado a través de historias, funcionalidades y épicas.',
      },
      {
        question: '¿Puedo trabajar en varios proyectos a la vez?',
        answer: 'Sí. Cada proyecto se abre como una pestaña, y hasta tres pueden estar lado a lado en una ventana. Las ejecuciones y los objetivos de Auto siguen trabajando en cada proyecto, y cada pestaña muestra cuándo uno te espera.',
      },
      {
        question: '¿Un agente hará push a mi repositorio?',
        answer: 'Los resultados esperan en una rama de tu proyecto y tú decides cuándo tomarlos. Auto también puede, sin volver a preguntar, hacer push de ese trabajo a su propia rama en GitHub y abrir un pull request; esa publicación nunca va a tu rama principal. Los agentes actúan con tus permisos y tus sesiones, así que trátalos como una sesión de terminal.',
      },
      {
        question: '¿Puedo usar solo Claude Code, o solo Codex?',
        answer: 'Sí. Basta con una app de agente instalada y con la sesión iniciada: Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI. Mezclarlas sirve cuando quieres que un proveedor escriba y otro dé una segunda opinión.',
      },
      {
        question: '¿La app está en mi idioma?',
        answer: 'Sí, en los mismos nueve idiomas que este sitio. Sigue el idioma de macOS y puedes elegir otro en Settings → Appearance. Lo que los agentes escriben en una ejecución sigue en inglés.',
      },
      {
        question: '¿Hay versión para Windows, Linux o Intel?',
        answer: 'Hoy no. RigOne está hecho para macOS 13 o posterior en Apple Silicon.',
      },
      {
        question: '¿Cómo actualizo RigOne?',
        answer: 'RigOne se actualiza solo: Settings → About busca, descarga e instala actualizaciones firmadas, y antes indica cuánto trabajo en curso interrumpiría una actualización. Desde una versión anterior a la 1.13.3, descarga el nuevo DMG una vez y sustituye la app en Aplicaciones. RigOne también puede actualizar Claude Code, Codex y OpenCode en Settings → Agent apps.',
      },
    ],
  },
  cta: {
    title: 'Tus agentes, un IDE',
    lead: 'Gratis para Mac con Apple Silicon. Firmado con Apple Developer ID y notarizado por Apple.',
    download: 'Descargar para macOS',
    docs: 'Leer la documentación',
    compare: 'Cómo se compara',
    note: 'Necesita Claude Code, Codex, OpenCode o Gemini CLI instalado y con la sesión iniciada.',
  },
  changelog: {
    title: 'Qué ha cambiado, versión a versión',
    lead: 'Cada versión explica qué ha cambiado, qué hacer al actualizar y la suma de comprobación de la compilación firmada.',
    download: 'Descargar la última',
    github: 'Versiones en GitHub',
    latest: 'Última',
    englishNote: 'Las notas de versión están escritas en inglés.',
    versions: 'Versiones',
    show: 'Mostrar versiones',
    all: 'Todas',
    featureReleases: 'Funciones',
    patchReleases: 'Correcciones',
    count: 'Versiones:',
    empty: 'No hay versiones de este tipo.',
    showOlder: 'Mostrar versiones anteriores',
    package: 'Paquete',
    copyChecksum: 'Copiar SHA-256',
    copied: 'Copiado',
  },
  billingReturn: {
    title: 'Pago · RigOne',
    description: 'Vuelve a RigOne después de pagar un plan.',
    paid: { title: 'Pago recibido', lead: 'Vuelve a RigOne. El plan se activará en un momento.' },
    cancelled: { title: 'Pago cancelado', lead: 'No se ha cobrado nada. Vuelve a RigOne para elegir un plan de nuevo.' },
    portal: { title: 'Datos de facturación guardados', lead: 'Vuelve a RigOne.' },
    unknown: { title: 'Volver a RigOne', lead: 'Puedes cerrar esta página y volver a la app.' },
    where: 'En RigOne, abre Ajustes → Organizaciones → Plan y pagos. Pulsa Actualizar si el plan aún no ha cambiado.',
    help: 'Planes y pagos',
  },
  download: {
    title: 'Descarga RigOne',
    lead: 'Una sola app firmada y notarizada para Mac con Apple Silicon. Es gratis, también para el trabajo, y ejecuta tus apps de agentes con tu propio plan en cada proveedor.',
    released: 'Versión {version} · publicada el {date}',
    requirements: {
      title: 'Qué necesitas',
      items: [
        'Un Mac con Apple Silicon (M1 o posterior) y macOS 13 o posterior. El modo de voz requiere macOS 26 o posterior.',
        'Al menos una app de agentes, instalada y con sesión iniciada: Claude Code, Codex, OpenCode, Gemini CLI o Antigravity CLI.',
        'Una carpeta de proyecto en tu Mac, normalmente un repositorio Git.',
      ],
    },
    verify: {
      title: 'Comprueba el archivo en Terminal',
      lead: 'Ejecuta los dos comandos en la carpeta donde está el DMG:',
      after: 'La primera línea debe coincidir con el SHA-256 de arriba. La segunda debe decir accepted y source=Notarized Developer ID.',
    },
    updates: {
      title: 'Actualizaciones',
      body: 'Tras la primera instalación, RigOne se actualiza solo. Settings → About busca una versión nueva, y cada actualización se verifica con la clave de firma de RigOne antes de instalarse.',
    },
    license: {
      body: 'Todas las versiones anteriores a la primera que exige aceptar el contrato de licencia (EULA) en pantalla al iniciar la app por primera vez siguen bajo la licencia AGPL-3.0. El EULA se aplica desde esa versión.',
      link: 'Leer el contrato de licencia',
    },
    chrome: {
      title: 'RigOne for Chrome',
      body: 'Una extensión opcional con la que los agentes trabajan en las pestañas que compartes. Se instala aparte y se conecta en Settings → Chrome.',
      privacy: 'Política de privacidad',
    },
    older: {
      title: 'Versiones anteriores',
      body: 'Cada versión, con sus notas y el SHA-256 de su DMG.',
      changelog: 'Cambios',
      github: 'Todas las versiones en GitHub',
    },
  },
  docs: {
    eyebrow: 'Documentación',
    title: 'Cómo usar RigOne',
    lead: 'Instálalo, monta un flujo, ejecútalo sobre un proyecto y lee qué ha pasado.',
    tutorial: 'Empezar el tutorial paso a paso',
    onThisPage: 'En esta página',
    overview: 'Resumen',
    search: 'Buscar en la documentación',
    noMatches: 'Ninguna página coincide con la búsqueda.',
    menu: 'Contenido',
    readTime: '{minutes} min de lectura',
    previous: 'Anterior',
    next: 'Siguiente',
    pager: 'Página anterior y siguiente',
    englishNote: 'Las páginas siguientes están escritas en inglés.',
    helpHtml: '¿Algo poco claro o incorrecto? <a href="{issues}">Abre una incidencia</a>.',
    guidesGroup: 'Lo esencial',
    metaTitle: '{title} — documentación de RigOne',
  },
  guides: {
    start: {
      title: 'Primeros pasos',
      summary: 'Instala RigOne en tu Mac, crea una cuenta si la necesitas y empieza tu primera tarea.',
      sections: {
        install: {
          title: 'Instalación',
          blocks: [
            'RigOne funciona en un Mac con Apple Silicon y macOS {minMacOS} o posterior. Es gratis, también en el trabajo.',
            [
              'Descarga el DMG desde la <a href="{download}">página de descarga</a>.',
              'Ábrelo y arrastra <strong>RigOne</strong> a <strong>Applications</strong>.',
              'Abre RigOne desde Applications.',
            ],
            'RigOne no tiene modelos propios. Inicia los agentes de programación que instalas, como Claude Code o Codex, y estos usan tu propio plan con cada proveedor. Instala al menos uno e inicia sesión en él desde un terminal. Consulta <a href="{engines}">Motores y modelos locales</a>.',
          ],
        },
        account: {
          title: 'Cuenta',
          blocks: [
            'RigOne funciona en tu Mac sin cuenta. Las organizaciones, otros ordenadores, el uso compartido y el acceso remoto necesitan una cuenta de RigOne.',
            'Abre <strong>Settings → Account</strong> y elige <strong>Create an account</strong> o <strong>Sign in</strong>. RigOne envía un código a tu dirección de correo electrónico para confirmarla.',
            'La cuenta la guarda el servidor de RigOne en <code>api.rig-one.io</code>. No es la cuenta de otras apps de MonoOne. Si antes iniciaste sesión en RigOne con una cuenta de MonoOne, crea una cuenta nueva de RigOne.',
          ],
        },
        task: {
          title: 'Tu primera tarea',
          blocks: [
            'Abre la carpeta de un proyecto y pulsa <strong>+</strong> o <strong>⌘N</strong>. Se abre una tarea nueva con Auto activado.',
            'Describe lo que quieres con palabras sencillas y envíalo. Ves cada paso mientras trabaja, y RigOne te pregunta cuando necesita una decisión. En un proyecto con Git, cada tarea de código tiene su propia copia en una rama nueva, así que tu rama sigue como estaba hasta que aceptes el resultado.',
            'El <a href="{tutorial}">tutorial paso a paso</a> (en inglés) recorre una ejecución completa.',
          ],
        },
        modes: {
          title: 'One agent, Plan first y Auto',
          blocks: [
            'Encima del campo de mensaje eliges cómo trabaja una tarea:',
            [
              '<strong>Auto</strong>: RigOne planifica el objetivo, elige los agentes y coordina su trabajo.',
              '<strong>Plan first</strong>: el agente propone tareas para que las revises. Nada empieza hasta que las ejecutas.',
              '<strong>One agent</strong>: tu mensaje va directamente a la app de agente que elegiste. Trabaja con el contexto de tu proyecto, tus habilidades y tus conexiones.',
            ],
            'Los comandos como <code>/run</code>, <code>/ask</code> y <code>/tasks</code> te dan control manual.',
          ],
        },
      },
    },
    organizations: {
      title: 'Organizaciones',
      summary: 'Una organización permite trabajar en proyectos compartidos. Unirte a una no comparte nada hasta que conectas una carpeta a ella.',
      sections: {
        label: {
          title: 'Una etiqueta en una carpeta',
          blocks: [
            'Una organización es una etiqueta que pones en una carpeta. Una carpeta pertenece a una organización o se queda como <strong>Private</strong>.',
            'Unirte a una organización no comparte tus carpetas ni este Mac. Para compartir una carpeta, abre el menú del proyecto y elige <strong>Connect to organization</strong>.',
            'Solo las conversaciones nuevas de una carpeta conectada van a la organización. Las conversaciones anteriores se quedan en tu Mac.',
            'Para crear una, abre <strong>Settings → Organizations</strong> y elige <strong>Create organization</strong>.',
          ],
        },
        private: {
          title: 'Tareas privadas',
          blocks: [
            'Una tarea nueva en una carpeta conectada tiene el interruptor <strong>Private task</strong>. Actívalo y la tarea se queda en este Mac. La organización no la ve.',
            'Una tarea privada siempre se ejecuta en este Mac.',
          ],
        },
        roles: {
          title: 'Roles y acceso',
          blocks: [
            'Cada persona de una organización tiene el rol <strong>Owner</strong>, <strong>Admin</strong> o <strong>Member</strong>. Las personas propietarias y administradoras invitan a otras personas y eligen qué equipos tienen acceso a cada proyecto.',
            'El acceso a un equipo tiene cuatro niveles:',
            [
              '<strong>None</strong>: el equipo queda oculto para esa persona.',
              '<strong>View</strong>: lee la conversación y los resultados, pero no puede escribir.',
              '<strong>Chat</strong>: lee y escribe en el canal del equipo.',
              '<strong>Manage</strong>: además cambia el equipo y quién tiene acceso.',
            ],
            'Las personas propietarias y administradoras obtienen su acceso con su rol. Una organización necesita al menos una persona propietaria, así que la última traspasa la propiedad antes de irse.',
          ],
        },
        invite: {
          title: 'Invitar a personas',
          blocks: [
            'Invita a una persona por correo electrónico o dale un código de invitación. El código tiene 8 caracteres y también se ofrece como enlace y como código QR. Es válido durante 7 días.',
            'La persona introduce el código o el enlace en <strong>Settings → Organizations</strong>. Para unirse necesita una cuenta de RigOne, y la invitación espera mientras inicia sesión.',
            'Un código ya usado, revocado o caducado deja de funcionar. Pide uno nuevo a quien administre la organización.',
          ],
        },
        domains: {
          title: 'Unirse por dominio de correo',
          blocks: [
            'En <strong>Email domains</strong>, una organización puede añadir un dominio como example.com. RigOne te da un registro TXT para añadirlo donde gestionas el dominio y después lo comprueba.',
            'Las personas con una dirección verificada de ese dominio ven una oferta para unirse. Unirse nunca comparte sus carpetas ni su Mac.',
            'Un dominio solo puede verificarlo una organización.',
          ],
        },
      },
    },
    computers: {
      title: 'Ordenadores y estaciones',
      summary: 'Una tarea se ejecuta en este Mac salvo que la envíes a otro ordenador de tu organización. Antes de empezar, muestra dónde se ejecuta y quién paga.',
      sections: {
        where: {
          title: 'Dónde se ejecuta una tarea',
          blocks: [
            'Una tarea nueva se ejecuta en <strong>This Mac</strong>. En una carpeta conectada a una organización también puedes elegir <strong>Automatic</strong>, para que la organización elija un ordenador, o un ordenador concreto por su nombre.',
            'Para enviar una tarea a otro ordenador, elige <strong>One agent</strong>.',
            'También puedes exigir un sistema: macOS, Linux o Windows.',
          ],
        },
        paid: {
          title: 'Quién paga',
          blocks: [
            'Antes de empezar, una tarea muestra <strong>Runs on</strong> y <strong>Paid by</strong>. La ejecutan las apps de agente del ordenador que hace el trabajo, así que <strong>Paid by</strong> indica qué cuentas pagan: las de una persona o una clave de la organización.',
          ],
        },
        stations: {
          title: 'Estaciones',
          blocks: [
            'Una estación es un ordenador que recibe tareas de la organización: un Mac compartido o una máquina sin pantalla que ejecuta <code>rig-server</code>.',
            'Una estación trabaja con la rama subida (push): clona el repositorio o hace pull. Los cambios que no has subido nunca llegan a una estación. RigOne te pide que subas la rama o que dejes la tarea en este Mac.',
            'En una estación, inicia sesión en RigOne, GitHub y las apps de agente con cuentas destinadas al trabajo de la organización, no con las tuyas personales.',
            'Para compartir un Mac, abre <strong>Computers</strong> y elige un nivel en <strong>Share this Mac</strong>: <strong>Don’t share this Mac</strong>, <strong>Only my teams</strong>, <strong>My teams in this organization</strong> u <strong>Organization work</strong>. También defines el horario, el límite de coste, de quién es el plan que paga y si el Mac solo acepta trabajo conectado a la corriente.',
            'Un usuario de macOS aparte, solo para RigOne, mantiene tus archivos, contraseñas y sesiones iniciadas lejos de los pasos del equipo. Es una recomendación, no un requisito.',
          ],
        },
        logs: {
          title: 'Qué ve la organización',
          blocks: [
            'El registro de pasos se queda en el ordenador que hizo el trabajo. La organización ve los mensajes, las preguntas, el progreso y el resultado.',
          ],
        },
        add: {
          title: 'Añadir un ordenador',
          blocks: [
            'En <strong>Settings → Organizations</strong>, abre la organización y luego <strong>Computers → Add a computer</strong>. Hay tres opciones: <strong>On this computer</strong>, <strong>On another computer (command)</strong> y <strong>Server from MonoOne</strong>.',
            '<strong>On another computer (command)</strong> prepara un comando para <code>rig-server</code>, RigOne sin ventana, en Ubuntu o en Docker. Lo crea una persona propietaria o administradora. El comando funciona una sola vez y caduca pronto; si caduca, crea uno nuevo.',
            'En ese ordenador, inicia sesión en <code>rig-server</code> con una cuenta aparte que se unirá a la organización. Pega el comando en un terminal Bash privado con el historial desactivado y después inicia <code>rig-server</code>. Entonces el ordenador aparece en la lista.',
          ],
        },
        offline: {
          title: 'Cuando un ordenador deja de estar disponible',
          blocks: [
            'Si un ordenador que ejecuta una tarea entra en reposo, deja de responder, o RigOne se cierra o se actualiza en él, RigOne puede pasar el trabajo a otro ordenador de la organización. La tarea indica entonces de qué ordenador vino el trabajo y por qué.',
            '<strong>Computers</strong> muestra cada ordenador como <strong>Working</strong>, <strong>Idle</strong>, <strong>Leaving</strong>, <strong>Asleep</strong> u <strong>Offline</strong>. Cerrar la tapa de un Mac que funciona con batería lo deja sin conexión.',
          ],
        },
      },
    },
    servers: {
      title: 'Servidores de MonoOne',
      summary: 'Un servidor de MonoOne es una máquina independiente para una organización. Funciona como cualquier otro ordenador de la organización.',
      sections: {
        machine: {
          title: 'La máquina',
          blocks: [
            'Cada organización recibe su propia máquina virtual en Amazon Web Services, en la región de Estocolmo (eu-north-1). Aparece en <strong>Computers</strong> cuando está lista.',
            'Los planes se diferencian en el tamaño de la máquina y del disco:',
            [
              '<strong>{planStart}</strong>: {specsStart}, {priceStart} al mes.',
              '<strong>{planBusiness}</strong>: {specsBusiness}, {priceBusiness} al mes.',
              '<strong>{planPro}</strong>: {specsPro}, {pricePro} al mes.',
            ],
            'Los precios no incluyen IVA. Con facturación anual cuesta un {discount} menos.',
          ],
        },
        sleep: {
          title: 'Reposo y activación',
          blocks: [
            'El servidor entra en reposo tras {idle} minutos sin trabajo y se activa cuando la organización le envía una tarea.',
          ],
        },
        ai: {
          title: 'Quién paga qué',
          blocks: [
            'MonoOne paga la máquina. Tú pagas los modelos de IA que usan los agentes del servidor, directamente a sus proveedores, con tus propias cuentas.',
            'En el servidor puedes iniciar sesión con una suscripción del proveedor o usar una clave de API. Para el trabajo que se ejecuta sin ti, recomendamos una clave de API si el proveedor la ofrece.',
          ],
        },
        buy: {
          title: 'Comprar un servidor',
          blocks: [
            'La persona propietaria de la organización compra un servidor en RigOne, en <strong>Add a computer → Server from MonoOne</strong> o con <strong>{openApp}</strong> en la <a href="{pricing}">página de precios</a>. El pago se hace con Stripe.',
            'Un servidor funciona con Free o con Team. Es una suscripción aparte.',
            'Al comprar, aceptas las <a href="{terms}">condiciones de los servicios de pago</a> y el <a href="{dpa}">contrato de encargo del tratamiento</a>. MonoOne trata los datos de la organización en el servidor por cuenta tuya.',
          ],
        },
        end: {
          title: 'Cuando termina el plan',
          blocks: [
            'Antes de que termine el servicio, puedes descargar los datos del servidor. Cuando termina, MonoOne elimina el servidor junto con su disco, y elimina las copias de seguridad cuando vence su plazo de conservación. Si lo pides, MonoOne confirma la eliminación.',
          ],
        },
      },
    },
    engines: {
      title: 'Motores y modelos locales',
      summary: 'RigOne inicia los agentes de programación que instalas y en los que inicias sesión tú: Claude Code, Codex, OpenCode, Gemini CLI, Antigravity CLI y agentes ACP.',
      sections: {
        apps: {
          title: 'Apps de agente',
          blocks: [
            'RigOne funciona con Claude Code, Codex, OpenCode, Gemini CLI y Antigravity CLI. Instala los que quieras e inicia sesión en cada uno desde un terminal. Cada ejecución usa tu propio plan o tu clave con ese proveedor.',
            'Activa o desactiva cada uno en <strong>Settings → Agent apps</strong>. Si RigOne no encuentra alguno, instálalo y pulsa <strong>Retry</strong> en el panel lateral.',
          ],
        },
        acp: {
          title: 'Agentes ACP',
          blocks: [
            'También funcionan otros agentes de programación que hablan el Agent Client Protocol (ACP). Actívalos en <strong>Settings → ACP agents</strong>. RigOne busca los que hay instalados en este Mac, y <strong>Custom ACP agent</strong> añade los tuyos.',
            'Los agentes ACP no tienen las comprobaciones de comandos de RigOne. En su lugar, protegen tus archivos sus copias de trabajo y las tarjetas de aprobación que ves.',
          ],
        },
        local: {
          title: 'Modelos locales',
          blocks: [
            'Ollama y LM Studio no son motores en sí mismos. Sirven modelos en tu Mac, y un motor los usa.',
            'Elige un modelo de este Mac en la lista de modelos de un agente. Claude Code no puede ejecutar un modelo de este Mac; para eso, usa Codex.',
            'A un modelo de este Mac se accede en localhost, 127.0.0.1 o [::1] con un número de puerto. Ollama suele escuchar en <code>http://127.0.0.1:11434</code>, y LM Studio en <code>http://127.0.0.1:1234</code>.',
          ],
        },
        missing: {
          title: 'Un motor que falta en otro ordenador',
          blocks: [
            'Cada ordenador tiene sus propias apps de agente. En un ordenador que no tiene la que necesita un agente, el agente aparece como <strong>not on this computer</strong>. Instala la app allí o inicia sesión en ella, o elige otra.',
          ],
        },
      },
    },
    routines: {
      title: 'Rutinas y webhooks',
      summary: 'Una rutina de equipo envía un mensaje o crea una tarea a la hora que elijas. Con una dirección pública, también pueden iniciarla servicios de internet.',
      sections: {
        routine: {
          title: 'Rutinas',
          blocks: [
            'Una rutina pertenece a un equipo. Envía un mensaje o crea una tarea a la hora que elijas: cada pocos minutos, cada hora, cada día, los días laborables, cada semana o según una línea cron.',
            'Abre las rutinas del equipo y elige <strong>Add routine</strong>.',
          ],
        },
        address: {
          title: 'Una dirección pública',
          blocks: [
            'Una rutina de un equipo de una organización puede tener una dirección pública. Elige <strong>Turn on public address</strong>. Así, los servicios de internet pueden iniciar la rutina con una petición POST firmada.',
            '<strong>Turn off</strong> la desactiva: los servicios ya no pueden iniciar la rutina desde internet.',
          ],
        },
        signature: {
          title: 'Peticiones firmadas',
          blocks: [
            'Da la dirección y el secreto de firma al servicio que envía las peticiones. Cada rutina tiene su propio secreto. El servicio firma las peticiones según Standard Webhooks, y RigOne rechaza una petición con una firma incorrecta.',
            '<strong>Make new secret</strong> sustituye el secreto. El actual deja de funcionar al instante.',
          ],
        },
        waiting: {
          title: 'Cuando el ordenador está en reposo',
          blocks: [
            'La rutina se ejecuta en un ordenador de la organización. Cuando ese ordenador está en reposo, la petición lo espera.',
          ],
        },
        requests: {
          title: 'Peticiones recientes',
          blocks: [
            '<strong>Recent requests</strong> muestra lo que llegó y en qué quedó: <strong>Waits for this computer</strong>, <strong>Started the routine</strong>, <strong>Refused</strong> o <strong>Did not work</strong>.',
            '<strong>Send again</strong> entrega una petición otra vez.',
          ],
        },
      },
    },
    chrome: {
      title: 'Panel de Chrome y plugins',
      summary: 'La extensión de RigOne permite a los agentes trabajar en las pestañas de Chrome que compartes y te permite chatear con ellos desde el panel lateral. Los plugins solo añaden las partes que quieres.',
      sections: {
        panel: {
          title: 'La extensión de Chrome',
          blocks: [
            'Añade la extensión de RigOne al perfil de Chrome que usas para trabajar y conéctala en <strong>Settings → Chrome</strong>.',
            'Los agentes solo trabajan en las pestañas que compartes o les dejas abrir, con tus sesiones iniciadas. RigOne te pregunta antes de trabajar en un sitio nuevo, y puedes recuperar una pestaña en cualquier momento. No escribe contraseñas, códigos ni números de tarjeta.',
            'Qué hace la extensión con los datos: su <a href="{chromePrivacy}">política de privacidad</a> (en inglés).',
          ],
        },
        chat: {
          title: 'Chat en el panel lateral',
          blocks: [
            'Abre el panel de RigOne desde la barra de herramientas de Chrome. En <strong>Chat</strong>, elige una carpeta y un agente, y escribe tu mensaje. <strong>Attach current tab</strong> le da al agente la página en la que estás.',
            'Un chat es un <strong>Private chat</strong> o una <strong>Organization task</strong>. Cuando el agente abre una tarjeta, respóndela antes de enviar el siguiente mensaje.',
          ],
        },
        plugins: {
          title: 'Plugins',
          blocks: [
            'Los plugins están en <strong>Settings → Plugins</strong>, en las pestañas <strong>Installed</strong> y <strong>Store</strong>. Los paquetes de la tienda están firmados, y el cambio se aplica después de reiniciar RigOne.',
            'Qué plugins hay: la <a href="{plugins}">página de plugins</a>. El kit de herramientas para quienes crean plugins tiene la licencia MIT; consulta <a href="{license}">Licencia</a>.',
          ],
        },
      },
    },
    billing: {
      title: 'Planes y facturación',
      summary: 'RigOne es gratis. Una organización solo paga por más personas o por un servidor de MonoOne.',
      sections: {
        free: {
          title: 'Free',
          blocks: [
            'La app es gratis, también en el trabajo. Una organización con Free tiene hasta {freeSeats} personas.',
          ],
        },
        team: {
          title: 'Team',
          blocks: [
            'Team cuesta {priceTeam} por persona al mes. Tú eliges el número de plazas de pago.',
            'Con facturación anual, cada plan de pago cuesta un {discount} menos: Team queda entonces en {priceTeamYear} por persona al mes.',
          ],
        },
        servers: {
          title: 'Servidores',
          blocks: [
            '{planStart} cuesta {priceStart}, {planBusiness} {priceBusiness} y {planPro} {pricePro} al mes. Qué incluye cada uno: <a href="{servers}">Servidores de MonoOne</a>.',
          ],
        },
        tax: {
          title: 'Precios e IVA',
          blocks: [
            'Los precios están en euros y no incluyen IVA. Stripe Tax calcula el impuesto con tus datos de facturación y comprueba los números de IVA de la UE en VIES. Ves el total antes de pagar.',
            'La persona propietaria de la organización paga con Stripe en RigOne y encuentra las facturas en el portal de facturación de Stripe.',
          ],
        },
        cancel: {
          title: 'Cancelar',
          blocks: [
            'Cancela en RigOne antes de la renovación. Mantienes el acceso hasta que termina el periodo pagado. Team y un servidor se cancelan por separado.',
            'Todos los planes, uno al lado del otro: <a href="{pricing}">Precios</a>.',
          ],
        },
      },
    },
    license: {
      title: 'Licencia',
      summary: 'RigOne es gratis, también en el trabajo. Las versiones publicadas bajo la AGPL-3.0 siguen bajo esa licencia; el EULA se aplica desde la primera versión con pantalla de aceptación.',
      sections: {
        free: {
          title: 'Gratis, también en el trabajo',
          blocks: [
            'Puedes usar RigOne sin pagar, de forma privada, en una empresa y en trabajos para clientes. Pagas a tus proveedores de IA, y a MonoOne solo si eliges Team o un servidor.',
          ],
        },
        agpl: {
          title: 'Versiones bajo la AGPL-3.0',
          blocks: [
            'Todas las versiones anteriores a la primera que te pide aceptar la licencia en una pantalla al abrirla por primera vez se publicaron bajo la GNU AGPL-3.0. Esas versiones siguen bajo la AGPL-3.0, con los derechos que otorga, incluido el derecho a su código fuente.',
          ],
        },
        eula: {
          title: 'El EULA',
          blocks: [
            'Desde la primera versión con pantalla de aceptación, se aplica el <a href="{eula}">contrato de licencia (EULA)</a> y el código fuente es cerrado. Lo aceptas la primera vez que abres esa versión.',
            'Los servicios de pago se rigen por las <a href="{terms}">condiciones de los servicios de pago</a>.',
          ],
        },
        mit: {
          title: 'Kit para plugins',
          blocks: [
            'El kit de herramientas para crear plugins (SDK) y los plugins de ejemplo tienen la licencia MIT. El EULA no los cubre.',
          ],
        },
      },
    },
  },
  legal: {
    eyebrow: 'Legal',
    documentsLabel: 'Documentos legales',
    onThisPage: 'En esta página',
    updated: 'Última actualización',
    version: 'Versión {version}',
    bindingHtml: 'Esta traducción es informativa. La <a href="{polish}">versión polaca</a> es la vinculante.',
    bindingSelf: 'Esta versión es vinculante.',
    extensionPrivacy: 'Privacidad de RigOne for Chrome',
    controller: {
      role: {
        eula: 'Licenciante',
        terms: 'Prestador del servicio',
        privacy: 'Responsable del tratamiento',
        dpa: 'Encargado del tratamiento',
      },
      entity: '{name}, empresario individual que opera con el nombre comercial “{firm}” (marca {brand})',
      address: 'Dirección',
      country: 'Polonia',
    },
    documents: {
      eula: { short: 'Contrato de licencia (EULA)' },
      terms: { short: 'Condiciones de los servicios de pago' },
      privacy: { short: 'Política de privacidad' },
      dpa: { short: 'Contrato de encargo del tratamiento (DPA)' },
    },
    eula: {
      title: 'Contrato de licencia (EULA) — RigOne',
      description: 'Las condiciones con las que puedes usar gratis la app RigOne para macOS, también en el trabajo: alcance de la licencia, versiones con AGPL, telemetría, responsabilidad y ley aplicable.',
      breadcrumb: 'Contrato de licencia',
      heading: 'Contrato de licencia de usuario final (EULA)',
      lead: 'Este contrato establece las condiciones con las que puedes usar la app RigOne para macOS. RigOne es gratuito, también para trabajar en una empresa y para clientes. Aceptas el contrato con un clic en la pantalla de aceptación al iniciar por primera vez una versión a la que se aplica.',
      sections: {
        scope: {
          title: 'Partes y objeto del contrato',
          blocks: [
            'El contrato se celebra entre el licenciante indicado arriba, que publica RigOne con la marca MonoOne (“MonoOne”, “nosotros”), y la persona o empresa que instala o abre RigOne (“tú”). Si lo aceptas en nombre de una empresa u otra organización, confirmas que puedes representarla a estos efectos.',
            'El contrato cubre la app RigOne para macOS con sus actualizaciones, su documentación y los plugins incluidos en la app (el “Programa”). El Programa es contenido digital en el sentido de la Ley polaca de derechos del consumidor, es decir, datos producidos y suministrados en formato digital. Las funciones de una cuenta MonoOne son servicios digitales; las describe el apartado 6.',
            'Celebras el contrato al hacer clic en <strong>Accept</strong> en la ventana que RigOne muestra la primera vez que lo abres. La ventana enlaza con el texto completo del contrato, que también está en esta página y que puedes guardar o imprimir en cualquier momento.',
          ],
        },
        versions: {
          title: 'Versiones con licencia AGPL y versiones con este contrato',
          blocks: [
            'Todas las versiones de RigOne anteriores a la primera que exige aceptar este contrato en pantalla al iniciar la app por primera vez se publicaron con la licencia GNU Affero General Public License versión 3 (AGPL-3.0). Esas versiones siguen sujetas a la AGPL-3.0, también después de que se publiquen otras más nuevas, junto con los derechos que esa licencia da a quienes las reciben, incluido el derecho al código fuente de esas versiones.',
            'Este contrato se aplica desde la primera versión que exige aceptarlo en pantalla al iniciar la app por primera vez. Al aceptarlo, usas esa versión en las condiciones de este contrato. Esto no cambia tus derechos sobre las copias de las versiones publicadas con la AGPL-3.0.',
            'El kit de herramientas para autores de plugins (SDK) y los plugins de ejemplo se ponen a disposición con la licencia MIT, cuyo texto los acompaña. Este contrato no los cubre.',
          ],
        },
        license: {
          title: 'Licencia',
          blocks: [
            'Te concedemos una licencia no exclusiva y gratuita para usar el Programa, sin límites territoriales, durante la vigencia del contrato (apartado 12). La licencia cubre el uso privado y comercial, también en una empresa y en el trabajo para clientes.',
            'Con la licencia puedes:',
            [
              'descargar el Programa de las fuentes indicadas en este sitio web e instalarlo en cualquier número de Mac que uses tú o tu organización;',
              'ejecutar, mostrar y usar el Programa, incluida su reproducción permanente o temporal en la medida en que lo exija su uso (art. 74, apartado 4, punto 1, de la Ley polaca de derechos de autor y derechos afines);',
              'hacer una copia de seguridad cuando sea necesaria para usar el Programa (art. 75, apartado 2, punto 1, de esa Ley).',
            ],
            'La licencia no es transferible y no incluye el derecho a conceder sublicencias. Cada persona de tu organización que usa el Programa acepta este contrato en su propio nombre la primera vez que lo abre.',
            'Todos los derechos que el contrato no concede expresamente siguen siendo nuestros. La licencia no cubre los nombres y signos RigOne, MonoOne e IndexOne.',
          ],
        },
        limits: {
          title: 'Lo que la licencia no cubre',
          blocks: [
            'Sin nuestro consentimiento no puedes:',
            [
              'descompilar, desensamblar ni reconstruir de otro modo el código fuente del Programa, sin perjuicio del párrafo siguiente;',
              'traducir, adaptar ni modificar el Programa, lo que incluye eliminar o eludir su firma y sus protecciones;',
              'distribuir, alquilar ni prestar el Programa o sus copias; en cambio, puedes compartir un enlace a este sitio web, desde el que cada persona descarga el Programa por sí misma;',
              'eliminar ni cambiar los avisos sobre derechos de autor, licencias y autores;',
              'usar el Programa de forma ilícita o que vulnere los derechos de otras personas.',
            ],
            'Estas restricciones no se aplican a los actos que la Ley polaca de derechos de autor y derechos afines permite sin el consentimiento del titular de los derechos. En particular, conservas el derecho a observar, estudiar y probar el funcionamiento del Programa para comprender sus ideas y principios, y a reproducir el código o traducir su forma cuando sea necesario para lograr la interoperabilidad de un programa creado de forma independiente, en las condiciones del art. 75, apartados 2 y 3, de esa Ley. Las disposiciones contrarias a esas normas son nulas (art. 76).',
            'Las restricciones tampoco se aplican a los componentes de código abierto, que se rigen por sus propias licencias (apartado 5).',
          ],
        },
        components: {
          title: 'Componentes de terceros, apps de agentes y modelos',
          blocks: [
            'El Programa contiene componentes de código abierto. Cada uno se rige por su propia licencia, y una lista de ellos con los textos de las licencias acompaña al Programa. Cuando la licencia de un componente te da derechos más amplios que este contrato, a ese componente se le aplica su licencia.',
            'RigOne inicia apps de agentes como Claude Code, Codex, OpenCode o Gemini CLI, y se conecta a los proveedores de modelos y a los servicios que eliges. Los instalas, inicias sesión en ellos y los pagas según tus propios contratos con sus proveedores. Este contrato no te da ningún derecho sobre ellos, y no somos responsables de su funcionamiento, su disponibilidad ni sus costes.',
          ],
        },
        services: {
          title: 'Cuenta MonoOne, servicios de pago y datos personales',
          blocks: [
            'El Programa funciona sin cuenta. Boards, las organizaciones, los proyectos de equipo, compartir y Remote access necesitan una cuenta MonoOne. Estas funciones son servicios digitales que prestamos gratis en las condiciones de este contrato.',
            'Los servicios de pago, como el plan Team y los servidores de MonoOne, se prestan según las <a href="{terms}">condiciones de los servicios de pago</a>. Cuando usas un servidor de MonoOne, tratamos los datos de tu organización como encargado del tratamiento según el <a href="{dpa}">contrato de encargo del tratamiento</a>.',
            'Cómo tratamos los datos personales se describe en la <a href="{privacy}">política de privacidad</a>.',
          ],
        },
        content: {
          title: 'Tu código y tus archivos',
          blocks: [
            'No adquirimos ningún derecho sobre el código, los archivos u otros contenidos con los que trabajas en RigOne, ni sobre los resultados del trabajo de los agentes. El Programa trabaja en tu Mac, en las carpetas que abres.',
            'Los agentes pueden crear, cambiar y borrar archivos y ejecutar comandos en tus carpetas. RigOne te muestra estos cambios para que los revises, pero tú decides qué aceptas y qué publicas. Antes de que los agentes trabajen con datos importantes, haz una copia de seguridad.',
          ],
        },
        telemetry: {
          title: 'Telemetría',
          blocks: [
            'El Programa no envía telemetría, analítica ni informes de fallos ni a nosotros ni a nadie. Las conexiones que hace el Programa, por ejemplo para descargar actualizaciones y la lista de plugins o para ofrecer las funciones de la cuenta, se describen en la <a href="{privacy}">política de privacidad</a>.',
            'Si algún día el Programa va a recoger datos de uso, primero describiremos en una nueva versión de este contrato y de la política de privacidad qué datos recoge, cuándo y con qué finalidad. La recogida solo se hará con tu consentimiento, y podrás desactivarla en cualquier momento en los ajustes de la app.',
          ],
        },
        updates: {
          title: 'Actualizaciones',
          blocks: [
            'Publicamos las actualizaciones en las versiones de este sitio web en GitHub, y RigOne las descarga desde allí (Settings → About). Las notas de versión de este sitio web describen qué cambia cada versión.',
            'Si eres consumidor, te informamos de las actualizaciones, incluidas las de seguridad, necesarias para mantener la conformidad del Programa con el contrato, y de las consecuencias de no instalarlas. No respondemos de una falta de conformidad que se deba únicamente a que no instales esa actualización en un plazo razonable (art. 43k, apartados 3 y 4, de la Ley polaca de derechos del consumidor).',
          ],
        },
        warranty: {
          title: 'Sin garantía',
          blocks: [
            'El Programa es gratuito y lo ponemos a disposición tal como está. En la medida en que la ley lo permite, no prometemos que funcione sin interrupciones ni errores, que cumpla tus expectativas ni que funcione con todas las apps de agentes y todos los modelos.',
            'Si eres consumidor o empresario individual con derechos de consumidor, conservas todos los derechos que no pueden excluirse por contrato, en particular los del capítulo 5b de la Ley polaca de derechos del consumidor sobre la conformidad de los contenidos digitales y los servicios digitales con el contrato. Las disposiciones menos favorables para ti que esa Ley no te vinculan (art. 7 de esa Ley).',
          ],
        },
        liability: {
          title: 'Responsabilidad',
          blocks: [
            'No respondemos de los daños derivados del uso del Programa o de la imposibilidad de usarlo, incluida la pérdida de datos, código o beneficios y los efectos de las acciones de los agentes y de los comandos que apruebes, salvo que hayamos causado el daño intencionadamente.',
            'Esta limitación no se aplica a los daños personales, a la responsabilidad frente a un consumidor o un empresario individual con derechos de consumidor que la ley no permite excluir ni limitar de forma sustancial (art. 385³, puntos 1 y 2, y art. 385⁵ del Código Civil polaco), ni a otros casos en que la ley prohíbe limitar la responsabilidad.',
          ],
        },
        term: {
          title: 'Duración y terminación',
          blocks: [
            'El contrato es de duración indefinida. Puedes ponerle fin en cualquier momento eliminando el Programa de todos tus ordenadores.',
            'Podemos poner fin al contrato por causa justificada, en particular por un incumplimiento grave del apartado 4, con un preaviso de 30 días.',
            'Cuando termina el contrato, dejas de usar el Programa y borras sus copias. Los archivos que el Programa guardó en tu Mac son tuyos y se quedan. La terminación del contrato no afecta a tus derechos sobre las versiones publicadas con la AGPL-3.0.',
          ],
        },
        changes: {
          title: 'Versiones del contrato y cambios en el Programa',
          blocks: [
            'La versión y la fecha del último cambio del contrato están al principio de esta página. Cuando publiquemos una nueva versión, RigOne te pedirá que la aceptes la primera vez que abras la versión del Programa a la que se aplica. Si no la aceptas, puedes seguir usando la versión instalada en las condiciones anteriores.',
            'Podemos cambiar el Programa y las funciones gratuitas de la cuenta por los siguientes motivos legítimos:',
            [
              'para mantenerlos seguros o corregir un error;',
              'para adaptarlos a cambios en la ley, en macOS o en los servicios con los que funcionan, incluidas las apps de agentes y los proveedores de modelos;',
              'para desarrollarlos añadiendo, cambiando o retirando funciones.',
            ],
            'Un cambio no te cuesta nada, y lo anunciamos en las notas de versión. Si eres consumidor y un cambio afecta de forma sustancial y negativa a tu acceso a un servicio digital o a su uso, te avisaremos con antelación y tendrás los derechos del art. 43q de la Ley polaca de derechos del consumidor.',
          ],
        },
        law: {
          title: 'Ley aplicable y litigios',
          blocks: [
            'El contrato se rige por la ley polaca. Si eres consumidor y tienes tu residencia habitual en otro país, la elección de la ley polaca no te priva de la protección de las normas imperativas de la ley de ese país (art. 6, apartado 2, del Reglamento Roma I).',
            'Los litigios con empresas los resuelve el tribunal competente según la sede del licenciante en Człuchów. Esto no se aplica a los consumidores ni a los empresarios individuales con derechos de consumidor: sus litigios los resuelve el tribunal competente según la ley, y un consumidor de otro país de la Unión Europea también puede demandarnos ante los tribunales del lugar donde vive (art. 18 del Reglamento Bruselas I bis).',
            'Un consumidor también puede recurrir a la resolución extrajudicial de litigios. La Oficina de Competencia y Protección del Consumidor de Polonia enumera las entidades que ayudan con ello en <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'El contrato está redactado en polaco y esa versión es la vinculante. Las versiones en otros idiomas son traducciones informativas.',
          ],
        },
        contact: {
          title: 'Contacto',
          blocks: [
            'Para cuestiones relacionadas con este contrato, escribe a la dirección postal del licenciante que figura al principio de esta página.',
            'Las preguntas sin datos personales y los informes de errores pueden ir al <a href="{issues}">sistema público de incidencias</a>. No publiques allí datos personales, datos de la cuenta ni secretos.',
          ],
        },
      },
    },
    terms: {
      title: 'Condiciones de los servicios de pago — RigOne',
      description: 'Las reglas del plan Team y de los servidores de MonoOne: planes, pagos, duración y renovación, cancelación, reembolsos, derecho de desistimiento y reclamaciones.',
      breadcrumb: 'Condiciones de los servicios de pago',
      heading: 'Condiciones de los servicios de pago',
      lead: 'Estas condiciones establecen las reglas de los servicios de pago de RigOne: el plan Team y los servidores de MonoOne. Describen los planes, los pagos, la duración y la renovación, la cancelación, los reembolsos, el derecho de desistimiento y las reclamaciones. Los servicios de pago aún no están a la venta.',
      sections: {
        scope: {
          title: 'Prestador y alcance',
          blocks: [
            'Los servicios de pago los presta el prestador indicado arriba, que publica RigOne con la marca MonoOne (“MonoOne”, “nosotros”). Estas condiciones establecen las reglas para prestar esos servicios por vía electrónica y forman parte del contrato que celebras con nosotros (“tú”, el “Cliente”).',
            'La app RigOne es gratuita. El <a href="{eula}">contrato de licencia (EULA)</a> se aplica desde la primera versión con pantalla de aceptación. Estas condiciones no modifican el contrato. El tratamiento de datos personales se describe en la <a href="{privacy}">política de privacidad</a>, y el tratamiento de los datos de las organizaciones en los servidores de MonoOne, en el <a href="{dpa}">contrato de encargo del tratamiento</a>.',
            'Los servicios de pago aún no están a la venta. Hasta su lanzamiento, estas condiciones son informativas y no constituyen una oferta. Antes de celebrar un contrato, volverás a verlas y aceptarás la versión vigente en ese momento.',
          ],
        },
        definitions: {
          title: 'Definiciones',
          blocks: [
            [
              '<strong>Consumidor</strong> — persona física que celebra con nosotros un contrato que no está directamente relacionado con su actividad empresarial o profesional;',
              '<strong>Empresario individual con derechos de consumidor</strong> — persona física que celebra un contrato directamente relacionado con su actividad empresarial cuando del contrato se desprende que no tiene para ella carácter profesional (art. 7aa de la Ley polaca de derechos del consumidor, art. 385⁵ del Código Civil polaco); tiene los derechos descritos en los apartados 10 y 11;',
              '<strong>Organización</strong> — la organización en RigOne para la que el Cliente compra el servicio, junto con sus miembros;',
              '<strong>Contenido digital</strong> — datos producidos y suministrados en formato digital (art. 2, punto 5, de la Ley polaca de derechos del consumidor);',
              '<strong>Servicio digital</strong> — servicio que permite crear, tratar o almacenar datos en formato digital o acceder a ellos, compartir esos datos o interactuar de otra forma con ellos (art. 2, punto 5a, de esa Ley);',
              '<strong>Periodo de facturación</strong> — un mes o un año, pagado por adelantado.',
            ],
            'Los servicios de pago de estas condiciones son servicios digitales prestados de forma continua. La app RigOne es contenido digital que suministramos de forma gratuita.',
          ],
        },
        plans: {
          title: 'Planes',
          blocks: [
            'Ofrecemos estos planes:',
            [
              '<strong>Free</strong> — la app RigOne y las funciones de la cuenta MonoOne sin coste;',
              '<strong>Team</strong> — un plan para una organización, que se cobra por cada persona de la organización;',
              '<strong>Servidor Start, Servidor Business y Servidor Pro</strong> — un servidor de MonoOne: una máquina virtual independiente para una sola organización en Amazon Web Services, en la región de Estocolmo (eu-north-1), en la que RigOne realiza las tareas de la organización. Los planes se diferencian por el tamaño de la máquina y del disco.',
            ],
            'El servidor entra en reposo tras 5 minutos sin trabajo y se activa cuando la organización le envía una tarea. Nosotros pagamos la máquina; tú pagas los modelos de IA que usan los agentes del servidor directamente a sus proveedores, con tus propias cuentas. En el servidor puedes iniciar sesión con una suscripción del proveedor o usar una clave de API; recomendamos una clave de API.',
            'Mostramos el alcance de los planes y sus precios antes de la compra. Los precios están en euros. Los consumidores ven el precio con IVA incluido. Una empresa de otro país de la Unión Europea con un número de IVA intracomunitario válido recibe una factura con inversión del sujeto pasivo.',
          ],
        },
        requirements: {
          title: 'Requisitos técnicos',
          blocks: [
            'Para usar los servicios de pago necesitas:',
            [
              'un Mac con Apple Silicon, macOS 13 o posterior y una versión actual de la app RigOne;',
              'una cuenta MonoOne y conexión a internet;',
              'un navegador web para pagar en la página de pago de Stripe;',
              'cuentas con los proveedores de las apps de agentes o de los modelos que quieras usar, también en un servidor de MonoOne.',
            ],
            'No puedes suministrar contenido ilícito a través de los servicios.',
          ],
        },
        order: {
          title: 'Celebración del contrato',
          blocks: [
            'Celebras el contrato en la app RigOne:',
            [
              'eliges un plan y un periodo de facturación;',
              'aceptas estas condiciones y, en el caso de un servidor de MonoOne, también el contrato de encargo del tratamiento; registramos la versión y el momento de la aceptación;',
              'si eres consumidor o empresario individual con derechos de consumidor y quieres que empecemos a prestar el servicio antes de que termine el plazo de desistimiento, lo pides expresamente (apartado 10);',
              'pagas en la página de pago de Stripe, que se abre en tu navegador.',
            ],
            'El contrato se celebra cuando se confirma el pago. Enviamos la confirmación del contrato, junto con estas condiciones y la constancia de tu solicitud de empezar antes el servicio, a la dirección de correo electrónico de tu cuenta MonoOne.',
            'Ponemos el servicio a tu disposición inmediatamente después de celebrar el contrato, salvo que el apartado 10 disponga otra cosa. Un servidor de MonoOne aparece en la lista de ordenadores de la organización cuando está listo.',
          ],
        },
        payment: {
          title: 'Pagos y facturas',
          blocks: [
            'Los pagos los gestiona Stripe (Stripe Payments Europe, Ltd., Irlanda). La página de pago muestra los métodos de pago disponibles. Pagas cada periodo de facturación por adelantado, al principio del periodo.',
            'Stripe calcula el IVA y emite una factura, que recibes por correo electrónico. Si compras como empresa, introduce en la página de pago tu nombre, tu dirección y tu número de IVA; comprobamos los números de IVA intracomunitarios en el sistema VIES.',
            'Si falla el pago del siguiente periodo, te avisamos por correo electrónico. Si el pago sigue sin llegar, podemos suspender el servicio de pago hasta que se pague. La suspensión no borra los datos de la organización.',
          ],
        },
        renewal: {
          title: 'Duración y renovación',
          blocks: [
            'Pagas un plan de forma mensual o anual. Con el pago anual, el precio por mes es menor; mostramos ambos precios antes de la compra.',
            'El contrato se renueva automáticamente por otro periodo de facturación de la misma duración hasta que lo canceles (apartado 8). La app muestra la fecha y el importe de la renovación.',
            'Solo podemos cambiar el precio de periodos futuros por cambios en los costes de infraestructura, en los impuestos o en la ley. Anunciamos un nuevo precio por correo electrónico al menos 30 días antes del inicio del periodo al que se aplica. Si no estás de acuerdo, puedes cancelar sin coste antes de la renovación.',
          ],
        },
        cancel: {
          title: 'Cancelación y cambios de plan',
          blocks: [
            'Puedes cancelar un plan en cualquier momento en la app o escribiendo a la dirección postal del prestador. La cancelación surte efecto al final del periodo de facturación en curso: hasta entonces conservas el servicio de pago; después, el contrato no se renueva y la organización pasa al plan Free.',
            'Cuando termina un plan de servidor, apagamos el servidor y borramos los datos que contiene según el contrato de encargo del tratamiento. Antes de que termine el plan, puedes descargar lo que necesites.',
            'Cambias el plan o el número de personas en la app. Antes de que confirmes un cambio, te mostramos cuándo surte efecto y cómo cambia el cargo.',
          ],
        },
        refunds: {
          title: 'Reembolsos',
          blocks: [
            'Tras la cancelación no reembolsamos la parte no utilizada de un periodo de facturación pagado. Sí reembolsamos el dinero:',
            [
              'tras el desistimiento del contrato (apartado 10);',
              'tras una reducción del precio o la resolución del contrato porque el servicio no es conforme con el contrato (apartado 11);',
              'cuando pones fin al contrato por un cambio en el servicio (apartado 13) o en estas condiciones (apartado 15) — por la parte no utilizada del periodo;',
              'cuando dejamos de prestar el servicio por motivos que no dependen de ti — por la parte no utilizada del periodo.',
            ],
            'Hacemos los reembolsos sin demora indebida y, como máximo, en un plazo de 14 días, con el mismo método de pago que se usó para pagar, salvo que aceptes expresamente otro método que no te suponga ningún coste.',
          ],
        },
        withdrawal: {
          title: 'Derecho de desistimiento',
          blocks: [
            'Si eres consumidor o empresario individual con derechos de consumidor, puedes desistir de un contrato celebrado a distancia en un plazo de 14 días desde el día de su celebración, sin indicar el motivo y sin coste, salvo en lo que se describe a continuación (art. 27 y art. 28, punto 2, de la Ley polaca de derechos del consumidor).',
            'Para desistir, envíanos una declaración de desistimiento a la dirección postal del prestador que figura al principio de esta página. Puedes usar el modelo de formulario del anexo 2 de la Ley polaca de derechos del consumidor, pero no es obligatorio. Basta con enviar la declaración antes de que termine el plazo (art. 30).',
            'Los servicios de pago son servicios digitales. Si antes de que pasen los 14 días nos pides expresamente que empecemos a prestar el servicio y reconoces que perderás el derecho de desistimiento una vez que se haya prestado por completo (art. 21, apartado 2), lo empezamos a prestar de inmediato. Si desistes después de esa solicitud, pagas el servicio prestado hasta el desistimiento, en proporción a su alcance (art. 35). El derecho de desistimiento se extingue cuando el servicio se ha prestado por completo con tu consentimiento expreso y previo (art. 38, apartado 1, punto 1). Sin esa solicitud, empezamos a prestar el servicio cuando han pasado 14 días desde la celebración del contrato.',
            'Con el contenido digital de pago que no se suministra en un soporte material es distinto: el derecho de desistimiento se extingue cuando empezamos a suministrarlo con tu consentimiento expreso y previo, después de informarte de que pierdes ese derecho, lo que reconoces, y después de enviarte una confirmación (art. 38, apartado 1, punto 13). La app RigOne es gratuita, así que esta regla no se le aplica.',
            'El apartado 9 describe el reembolso tras el desistimiento.',
          ],
        },
        conformity: {
          title: 'Conformidad del servicio con el contrato',
          blocks: [
            'Respondemos de que el servicio de pago sea conforme con el contrato durante todo el tiempo en que, según el contrato, debemos prestarlo (art. 43l, apartado 3, de la Ley polaca de derechos del consumidor).',
            'Si eres consumidor o empresario individual con derechos de consumidor y el servicio no es conforme con el contrato, puedes:',
            [
              'exigir que se ponga en conformidad; lo hacemos en un plazo razonable, sin inconvenientes importantes para ti y a nuestra costa (art. 43m);',
              'declarar una reducción del precio o la resolución del contrato en los casos del art. 43n, en particular cuando no ponemos el servicio en conformidad. No puedes resolver el contrato cuando la falta de conformidad es de escasa importancia.',
            ],
            'Reembolsamos el importe debido tras una reducción del precio o la resolución del contrato en un plazo de 14 días desde que recibimos tu declaración (art. 43o, apartado 6). No cobramos el tiempo durante el que el servicio no fue conforme con el contrato.',
          ],
        },
        complaints: {
          title: 'Reclamaciones',
          blocks: [
            'Envía tu reclamación a la dirección postal del prestador que figura al principio de esta página. Describe de qué se trata y qué pides, e indica la dirección de correo electrónico de tu cuenta MonoOne para que podamos vincularla con tu contrato.',
            'Respondemos en un plazo de 14 días desde que recibimos la reclamación, en papel o por correo electrónico. Si eres consumidor y no respondemos en ese plazo, la reclamación se considera aceptada (art. 7a de la Ley polaca de derechos del consumidor). Aplicamos el mismo plazo de respuesta a todos los Clientes.',
          ],
        },
        changes: {
          title: 'Cambios en los servicios',
          blocks: [
            'Podemos cambiar un servicio de pago, cuando no sea necesario para mantener su conformidad con el contrato, solo por los siguientes motivos legítimos:',
            [
              'para mantener la seguridad del servicio o de los datos;',
              'por un cambio en la ley o una decisión de una autoridad;',
              'por un cambio en las condiciones o la oferta de los proveedores cuyos servicios usamos, en particular Amazon Web Services y Stripe;',
              'para desarrollar el servicio añadiendo funciones o cambiando cómo funcionan.',
            ],
            'Un cambio no te cuesta nada, y te informamos de cada uno de forma clara (art. 43p). Si un cambio afecta de forma sustancial y negativa a tu acceso al servicio o a su uso, te avisamos por correo electrónico con una antelación razonable. En ese caso, un consumidor puede poner fin al contrato sin preaviso en un plazo de 30 días desde el cambio o desde que se le informó de él (art. 43q).',
          ],
        },
        use: {
          title: 'Normas de uso',
          blocks: [
            'Cuando usas los servicios de pago:',
            [
              'no suministras contenido ilícito a través de ellos ni los usas para vulnerar los derechos de otras personas;',
              'cumples las condiciones de los proveedores de las apps de agentes y de los modelos que usas, también en un servidor de MonoOne;',
              'proteges los datos de inicio de sesión de tu cuenta y las claves y cuentas de proveedores que configuras;',
              'no intentas acceder a los servidores, los datos ni las cuentas de otras organizaciones.',
            ],
            'Si incumples gravemente estas normas, te pediremos que dejes de hacerlo, y si el incumplimiento continúa podemos poner fin al contrato con un preaviso de 14 días. Si un incumplimiento amenaza directamente la seguridad del servicio o de otras organizaciones, podemos suspender el acceso de inmediato en la medida necesaria y te lo comunicamos sin demora.',
          ],
        },
        amendments: {
          title: 'Cambios en estas condiciones',
          blocks: [
            'La versión y la fecha del último cambio de estas condiciones están al principio de esta página. Podemos cambiarlas por motivos justificados: un cambio en la ley, un cambio en el servicio descrito en el apartado 13 o un cambio en los métodos de pago.',
            'Te informamos de un cambio por correo electrónico al menos 14 días antes de que entre en vigor. Si no lo aceptas, puedes poner fin al contrato antes de esa fecha con efecto desde el día en que el cambio entra en vigor, y recibes un reembolso por la parte no utilizada del periodo.',
          ],
        },
        disputes: {
          title: 'Ley aplicable, litigios y contacto',
          blocks: [
            'El contrato se rige por la ley polaca. Un consumidor de otro país conserva la protección de las normas imperativas de la ley del país donde tiene su residencia habitual (art. 6, apartado 2, del Reglamento Roma I).',
            'Los litigios con empresas los resuelve el tribunal competente según la sede del prestador en Człuchów. Esto no se aplica a los consumidores ni a los empresarios individuales con derechos de consumidor: sus litigios los resuelve el tribunal competente según la ley, y un consumidor de otro país de la Unión Europea también puede demandarnos ante los tribunales del lugar donde vive (art. 18 del Reglamento Bruselas I bis).',
            'Un consumidor también puede recurrir a la resolución extrajudicial de litigios. La Oficina de Competencia y Protección del Consumidor de Polonia enumera las entidades que ayudan con ello en <a href="https://polubowne.uokik.gov.pl">polubowne.uokik.gov.pl</a>.',
            'Para cuestiones relacionadas con los servicios de pago, escribe a la dirección postal del prestador que figura al principio de esta página. La versión polaca de estas condiciones es la vinculante; las versiones en otros idiomas son traducciones informativas.',
          ],
        },
      },
    },
    privacy: {
      title: 'Política de privacidad — RigOne',
      description: 'Qué tratan el sitio web de RigOne, la app para Mac y una cuenta MonoOne, dónde se guardan los datos, quién los recibe y cómo ejercer tus derechos según el RGPD.',
      breadcrumb: 'Política de privacidad',
      heading: 'Política de privacidad',
      lead: 'Esta política explica qué datos personales se tratan cuando visitas este sitio web, usas la app RigOne en tu Mac o inicias sesión en una cuenta MonoOne: con qué finalidad, con qué base jurídica, quién los recibe, cuánto tiempo se conservan y qué derechos tienes.',
      sections: {
        scope: {
          title: 'Quién es responsable y qué cubre esta política',
          blocks: [
            'El responsable del tratamiento de tus datos personales es la empresa indicada arriba, que publica RigOne con la marca MonoOne (“MonoOne”, “nosotros”). Esta política cubre:',
            [
              'este sitio web y sus versiones en otros idiomas;',
              'la app RigOne para macOS, incluidas las funciones que necesitan una cuenta MonoOne: Boards, organizaciones y proyectos de equipo, compartir y Remote access;',
              'las descargas, las notas de versión y los informes de incidencias en el repositorio público de GitHub de este sitio web.',
            ],
            'La extensión RigOne for Chrome tiene su propia <a href="{extensionPrivacy}">política de privacidad</a>, en inglés. Las apps de agentes, los proveedores de modelos y otros servicios que conectes tratan los datos según sus propias condiciones (apartado 4).',
          ],
        },
        website: {
          title: 'El sitio web',
          blocks: [
            'Este sitio web es un conjunto de páginas estáticas alojadas por GitHub en GitHub Pages. Cuando abres una página, tu navegador envía a GitHub los datos habituales de la solicitud: tu dirección IP, la dirección de la página, la hora y el tipo de navegador y de dispositivo.',
            'GitHub trata estos datos para prestar y proteger el servicio, como se describe en la <a href="https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement">GitHub General Privacy Statement</a>. GitHub Pages no nos da acceso a estos registros.',
            'El sitio web no tiene analítica, publicidad ni seguimiento. Las fuentes, los iconos y las imágenes vienen del propio sitio, así que una visita no envía nada a otras empresas.',
            'Tu navegador guarda dos ajustes para este sitio web:',
            [
              'la cookie <code>rig-one-locale</code> recuerda tu idioma;',
              'la entrada <code>rig-one-theme</code> del almacenamiento local recuerda el aspecto claro, oscuro o del sistema.',
            ],
            'Son necesarios para lo que has pedido, así que no requieren consentimiento. Puedes borrarlos en tu navegador en cualquier momento.',
            'GitHub sirve las descargas y las notas de versión. Los <a href="{issues}">informes de incidencias</a> son públicos: lo que escribas allí, junto con tu nombre de usuario de GitHub, lo ve cualquiera, así que no publiques datos personales ni secretos.',
          ],
        },
        app: {
          title: 'La app RigOne en tu Mac',
          blocks: [
            'RigOne se ejecuta en tu Mac y trabaja en las carpetas que abres. Tus agentes, workflows, skills, notas, ajustes, historial de ejecuciones y registros son archivos en tu Mac (<a href="{files}">Files on disk</a>).',
            'Los tokens de la cuenta, las claves de dispositivo y las claves de tableros se guardan en el llavero de macOS. No recibimos nada de esto salvo que uses una función descrita en el apartado 5.',
            'La pantalla Analytics se calcula en tu Mac. <strong>Copy diagnostics</strong> en Settings → About solo copia un informe al portapapeles; revísalo antes de pegarlo en un sitio público.',
            'El modo de voz reconoce el habla con el reconocimiento de voz integrado en macOS, en tu Mac. El texto reconocido va a la app de agente que uses, como cualquier otro mensaje (apartado 4).',
            'Las voces con las que habla RigOne se descargan de Hugging Face, que recibe tu dirección IP durante la descarga.',
            'Para borrar los datos de la app, borra las carpetas indicadas en la documentación. Mover la app a la Papelera conserva tus archivos.',
          ],
        },
        providers: {
          title: 'Apps de agentes, proveedores de modelos y conexiones',
          blocks: [
            'RigOne inicia las apps de agentes que instalas y en las que inicias sesión, como Claude Code, Codex, OpenCode o Gemini CLI. Estas envían lo que leen, incluidos el código y los archivos de tus carpetas, a sus proveedores de modelos con tus propias cuentas, igual que cuando las ejecutas en una terminal. Lo mismo ocurre con una pasarela de modelos que configures y con los servicios a los que llega un disparador o una conexión con tu clave, como Linear o Discord.',
            'No somos parte de estos intercambios ni recibimos estos datos. Cada proveedor los trata según sus propias condiciones y su política de privacidad, que aceptas con ese proveedor. Un modelo local, por ejemplo a través de Ollama, mantiene las instrucciones en tu Mac.',
          ],
        },
        account: {
          title: 'Cuenta MonoOne, Boards, organizaciones y Remote access',
          blocks: [
            'Boards, las organizaciones, los proyectos de equipo, compartir y Remote access necesitan una cuenta MonoOne; el resto de RigOne funciona sin ella.',
            'Qué compartes y quién puede leerlo:',
            [
              'lo que añades a un tablero, una organización o un proyecto de equipo lo ven los miembros de ese tablero u organización. El servidor de MonoOne lo guarda sin cifrar, protegido por HTTPS durante la transmisión, para que todos los miembros vean el mismo estado. No está cifrado de extremo a extremo y el servidor puede leerlo;',
              'los mensajes que RigOne intercambia entre los Mac de los miembros de una organización, y los mensajes entre tu Mac y tu teléfono en Remote access, solo pueden leerlos esos dispositivos. Están cifrados de extremo a extremo: el servidor los reenvía y no puede leerlos;',
              'la ubicación de una carpeta en tu Mac nunca se comparte. Antes de compartir nada, RigOne sustituye tu carpeta de inicio por <code>~</code>, elimina el texto que parece un secreto y te muestra lo que saldrá de tu Mac.',
            ],
            'Para estas funciones tratamos:',
            [
              'datos de la cuenta: tu dirección de correo electrónico, un identificador de usuario y los códigos de inicio de sesión enviados por correo y, si los activas, los códigos de una app de autenticación y una frase de recuperación;',
              'Boards: elementos, comentarios, actividad y quién los hizo;',
              'organizaciones y proyectos de equipo: sus nombres, los miembros con sus direcciones de correo y sus roles, las invitaciones, los ajustes de los proyectos y las skills, agentes, workflows, materiales y definiciones de conexiones que compartes;',
              'los mensajes entre los Mac de los miembros de una organización, que el servidor solo guarda hasta entregarlos;',
              'Remote access: tus dispositivos emparejados y sus nombres y, si permites las notificaciones, un token de notificaciones push.',
            ],
            'Tu contraseña se comprueba con el protocolo OPAQUE, así que nunca nos llega.',
            'El servidor de MonoOne funciona en Amazon Web Services, en la región de Estocolmo (eu-north-1), en la Unión Europea.',
          ],
        },
        updates: {
          title: 'Actualizaciones, plugins y otras descargas',
          blocks: [
            'Cuando buscas actualizaciones en Settings → About, RigOne descarga la información de la actualización y la propia actualización desde las versiones de este sitio web en GitHub. La tienda de plugins lee su lista de este sitio web, y una skill importada de GitHub se descarga de GitHub. Cada una de estas solicitudes da a GitHub tu dirección IP y los datos habituales de la solicitud, como en el sitio web (apartado 2).',
          ],
        },
        telemetry: {
          title: 'Telemetría',
          blocks: [
            'RigOne no envía telemetría, analítica ni informes de fallos ni a nosotros ni a nadie.',
            'Si algún día queremos recoger datos de uso, lo haremos solo con tu consentimiento y después de actualizar esta política, y podrás desactivarlo en los ajustes de la app.',
          ],
        },
        bases: {
          title: 'Finalidades y bases jurídicas',
          blocks: [
            [
              'prestar las funciones de cuenta que usas (la cuenta, Boards, las organizaciones, compartir y Remote access) y mantener seguro el inicio de sesión: ejecución de un contrato, art. 6, apartado 1, letra b) del RGPD;',
              'pagos y facturas de los servicios de pago: ejecución de un contrato, art. 6, apartado 1, letra b) del RGPD, y nuestras obligaciones legales según la normativa fiscal y contable, art. 6, apartado 1, letra c) del RGPD;',
              'enviar una invitación a la dirección de correo que introduce un miembro de una organización y mostrar a los miembros entre sí: el interés legítimo de la organización y el nuestro en que los equipos trabajen juntos, art. 6, apartado 1, letra f) del RGPD;',
              'ofrecer el sitio web, las actualizaciones y la lista de plugins y protegerlos frente a abusos: nuestro interés legítimo en un servicio que funcione y sea seguro, art. 6, apartado 1, letra f) del RGPD;',
              'recordar tu idioma y el aspecto del sitio web: nuestro interés legítimo en mostrarte la versión que elegiste, art. 6, apartado 1, letra f) del RGPD;',
              'responder a las solicitudes sobre tus derechos y dejar constancia de cómo las tramitamos: una obligación legal, art. 6, apartado 1, letra c) del RGPD;',
              'formular, ejercer o defender reclamaciones: nuestro interés legítimo, art. 6, apartado 1, letra f) del RGPD.',
            ],
            'Darnos tus datos es voluntario. Sin una cuenta no puedes usar las funciones del apartado 5; todo lo demás funciona.',
          ],
        },
        recipients: {
          title: 'Quién recibe los datos',
          blocks: [
            'Solo compartimos datos personales con proveedores que gestionan partes del servicio por nosotros, y solo en la medida en que los necesitan:',
            [
              'Amazon Web Services: alojamiento del servidor de MonoOne en la región de Estocolmo;',
              'Cloudflare (R2): almacenamiento de copias de seguridad cifradas de la base de datos del servidor de MonoOne. Las copias se cifran antes de salir del servidor;',
              'Resend: envío de correos, como códigos de inicio de sesión e invitaciones;',
              'Apple (Apple Push Notification service) y Google (Firebase Cloud Messaging): entrega de notificaciones a un teléfono emparejado. Una notificación lleva un texto fijo y genérico y un enlace, nunca tu contenido;',
              'Stripe: pagos, IVA y facturas de los servicios de pago, cuando los lancemos y contrates uno (apartado 13);',
              'GitHub: alojamiento de este sitio web, las descargas, la información de actualizaciones y la lista de plugins.',
            ],
            'Los miembros de una organización ven lo que compartes con ella (apartado 5). No vendemos datos personales ni los usamos para publicidad.',
            'GitHub, Resend y Cloudflare tienen su sede en Estados Unidos, y Apple, Google y Stripe también pueden tratar datos allí. GitHub transfiere datos desde la Unión Europea con el EU–U.S. Data Privacy Framework y cláusulas contractuales tipo, como describe su declaración de privacidad. Los datos solo salen del Espacio Económico Europeo con las garantías que exige el capítulo V del RGPD; puedes preguntarnos por ellas (apartado 15).',
          ],
        },
        retention: {
          title: 'Cuánto tiempo se conservan los datos',
          blocks: [
            [
              'archivos en tu Mac: hasta que los borres;',
              'datos de la cuenta, de Boards y de las organizaciones: mientras exista tu cuenta y uses estas funciones. Cuando se elimina tu cuenta, la borramos junto con tus tableros y tus tokens de notificaciones push;',
              'copias de seguridad cifradas de la base de datos del servidor: 30 días desde que se hace la copia, de modo que los datos borrados del servidor desaparecen de las copias como muy tarde pasado ese plazo;',
              'mensajes entre los Mac de los miembros de una organización: hasta su entrega, como máximo 7 días;',
              'solicitudes al sitio web y descargas: según la declaración de privacidad de GitHub;',
              'correspondencia sobre tus derechos: mientras la necesitemos para responder y defendernos de reclamaciones, dentro de los plazos de prescripción de la legislación polaca.',
            ],
            'RigOne aún no tiene un botón para eliminar una cuenta MonoOne. Para que eliminemos tu cuenta, escríbenos (apartado 15).',
          ],
        },
        rights: {
          title: 'Tus derechos',
          blocks: [
            'Según el RGPD tienes derecho a:',
            [
              'acceder a tus datos y recibir una copia (art. 15);',
              'que se rectifiquen (art. 16);',
              'que se supriman (art. 17);',
              'limitar su tratamiento (art. 18);',
              'recibir los datos que nos diste en un formato de lectura mecánica (art. 20);',
              'oponerte, por motivos relacionados con tu situación particular, al tratamiento basado en nuestro interés legítimo (art. 21).',
            ],
            'Para ejercer estos derechos, escríbenos (apartado 15). Respondemos en el plazo de un mes; en solicitudes complejas podemos ampliarlo otros dos meses y te diremos por qué.',
            'Puedes presentar una reclamación ante el Presidente de la Oficina de Protección de Datos Personales de Polonia (Prezes Urzędu Ochrony Danych Osobowych, ul. Stawki 2, 00-193 Warszawa, <a href="https://uodo.gov.pl">uodo.gov.pl</a>) o ante la autoridad de control del país donde vives o trabajas.',
          ],
        },
        decisions: {
          title: 'Decisiones automatizadas',
          blocks: [
            'No tomamos decisiones sobre ti basadas únicamente en un tratamiento automatizado, incluida la elaboración de perfiles, que produzcan efectos jurídicos en ti o te afecten de forma significativa de modo similar.',
          ],
        },
        paid: {
          title: 'Servicios de pago',
          blocks: [
            'RigOne es gratuito. Hoy no vendemos planes ni servidores de pago, así que no tratamos datos de pago. Las reglas de los servicios de pago se establecen en las <a href="{terms}">condiciones de los servicios de pago</a>. Los datos de una organización en un servidor de MonoOne los tratamos por cuenta del cliente, como encargado del tratamiento, según el <a href="{dpa}">contrato de encargo del tratamiento</a>.',
            'Los pagos de los servicios de pago, como los planes de equipo y los servidores de MonoOne, los gestionará Stripe (Stripe Payments Europe, Ltd., Irlanda). Cuando contratas un servicio, introduces en la página de pago de Stripe:',
            [
              'los datos de tu tarjeta u otro método de pago;',
              'tu nombre o el de tu empresa y tu dirección de facturación;',
              'tu número de IVA, si lo indicas.',
            ],
            'Stripe procesa el pago, calcula el IVA y emite la factura. No recibimos los datos completos de tu tarjeta: vemos el estado del pago y de la suscripción y los datos necesarios para la factura. Para sus propias obligaciones, como la prevención del fraude, Stripe actúa como responsable independiente según su <a href="https://stripe.com/privacy">política de privacidad</a>.',
            'Conservamos las facturas y demás documentos contables durante el plazo que exige la normativa fiscal y contable, por regla general 5 años desde el final del año natural en que venció el pago del impuesto.',
          ],
        },
        changes: {
          title: 'Cambios en esta política',
          blocks: [
            'La versión y la fecha del último cambio están al principio de esta página. Cuando cambie la forma en que tratamos los datos, publicaremos aquí una nueva versión antes de que el cambio entre en vigor.',
            'Esta política se publica en varios idiomas. La versión polaca es la vinculante; las demás son traducciones informativas.',
          ],
        },
        contact: {
          title: 'Contacto',
          blocks: [
            'Para cualquier cuestión sobre esta política o tus datos, escribe a la dirección postal del responsable que figura al principio de esta página.',
            'Las preguntas que no contengan datos personales también pueden ir al <a href="{issues}">sistema público de incidencias</a>. No publiques allí datos personales, datos de la cuenta ni secretos.',
          ],
        },
      },
    },
    dpa: {
      title: 'Contrato de encargo del tratamiento (DPA) — RigOne',
      description: 'El modelo de contrato de encargo del tratamiento de datos personales (art. 28 del RGPD) para los servidores de MonoOne: objeto, duración, tipos de datos, medidas de seguridad, subencargados, auditorías y supresión de los datos.',
      breadcrumb: 'Contrato de encargo del tratamiento',
      heading: 'Contrato de encargo del tratamiento',
      lead: 'Este es el modelo de contrato de encargo del tratamiento (art. 28 del RGPD) para los servidores de MonoOne. El Cliente que compra un servidor para su organización es el responsable de los datos tratados en ese servidor, y nosotros los tratamos por cuenta suya. Los servidores de MonoOne aún no están a la venta; el contrato se celebra al comprar un servidor.',
      sections: {
        conclusion: {
          title: 'Partes y celebración',
          blocks: [
            'El contrato se celebra entre el Cliente que compra un servidor de MonoOne según las <a href="{terms}">condiciones de los servicios de pago</a> (el “Responsable”) y el prestador indicado arriba (el “Encargado”, “nosotros”).',
            'El Responsable celebra el contrato al aceptarlo en la app RigOne cuando compra el servidor; registramos la versión del contrato y el momento de la aceptación. El contrato tiene forma electrónica, que el art. 28, apartado 9, del RGPD admite.',
            'Términos como datos personales, tratamiento, responsable del tratamiento, encargado del tratamiento y violación de la seguridad de los datos personales tienen el significado que les da el Reglamento (UE) 2016/679 (el “RGPD”).',
          ],
        },
        subject: {
          title: 'Objeto, naturaleza y finalidad del tratamiento',
          blocks: [
            'El Responsable nos encarga el tratamiento de datos personales en la medida necesaria para prestar el servicio de servidor de MonoOne descrito en las condiciones: mantener una máquina virtual independiente para la organización del Responsable y ejecutar en ella RigOne, que realiza las tareas de esa organización.',
            'El tratamiento comprende el almacenamiento de los datos en el disco del servidor y en sus copias de seguridad, su lectura y modificación por los agentes que realizan las tareas, el envío de los resultados a los dispositivos de los miembros de la organización y la supresión de los datos. La única finalidad del tratamiento es prestar este servicio.',
            'Las tareas en el servidor las realizan apps de agentes que el Responsable configura con sus propias cuentas en proveedores de modelos. Esos proveedores tratan los datos según sus contratos con el Responsable y no son subencargados nuestros.',
          ],
        },
        duration: {
          title: 'Duración',
          blocks: [
            'El contrato se aplica mientras se presta el servicio de servidor de MonoOne y, después, hasta que los datos se supriman o se devuelvan según el apartado 13.',
          ],
        },
        data: {
          title: 'Tipos de datos y categorías de interesados',
          blocks: [
            'El Responsable decide qué datos van al servidor. Pueden incluir en particular:',
            [
              'datos de los miembros de la organización: nombres o nombres de usuario, direcciones de correo electrónico, roles y quién encargó una tarea;',
              'datos contenidos en repositorios de código, archivos, tareas, mensajes y resultados del trabajo de los agentes, incluidos los datos de los autores de cambios en el historial de los repositorios;',
              'datos de las personas a las que se refieren los contenidos del Responsable, como sus clientes, usuarios o empleados;',
              'credenciales de los servicios que el Responsable configura en el servidor, como claves de API y tokens.',
            ],
            'Las categorías de interesados son los miembros de la organización del Responsable y las personas cuyos datos aparecen en esos contenidos. El Responsable no pone en el servidor categorías especiales de datos (art. 9 del RGPD) ni datos relativos a condenas penales (art. 10 del RGPD), salvo que tenga una base jurídica para ello y acuerde con nosotros garantías adicionales.',
          ],
        },
        instructions: {
          title: 'Instrucciones del Responsable',
          blocks: [
            'Tratamos los datos únicamente siguiendo instrucciones documentadas del Responsable, también en lo relativo a las transferencias a un tercer país, salvo que nos obligue a ello el Derecho de la Unión o de un Estado miembro. En ese caso, informamos al Responsable de esa exigencia legal antes del tratamiento, salvo que ese Derecho lo prohíba (art. 28, apartado 3, letra a) del RGPD).',
            'Son instrucciones este contrato, las condiciones, los ajustes y las acciones del Responsable y de los miembros de su organización en RigOne, incluidas las tareas enviadas al servidor, y otras instrucciones que se nos den por escrito o en forma documental.',
            'Informamos al Responsable sin demora si, en nuestra opinión, una instrucción infringe el RGPD u otras normas de protección de datos.',
          ],
        },
        confidentiality: {
          title: 'Confidencialidad',
          blocks: [
            'Solo tienen acceso a los datos las personas que lo necesitan para prestar el servicio y para mantener y proteger el servidor, y solo en la medida necesaria. Cada una de ellas se ha comprometido a respetar la confidencialidad o está sujeta a una obligación legal de confidencialidad (art. 28, apartado 3, letra b) del RGPD).',
            'No miramos el contenido del servidor salvo que sea necesario para corregir una avería, el Responsable nos lo pida o la ley lo exija.',
          ],
        },
        security: {
          title: 'Medidas técnicas y organizativas',
          blocks: [
            'Aplicamos medidas que garantizan un nivel de seguridad adecuado al riesgo (art. 32 del RGPD), en particular:',
            [
              'una máquina virtual independiente para cada organización, con su propio rol de permisos y sin acceso a los datos de otras organizaciones;',
              'cifrado del disco del servidor y de sus copias de seguridad;',
              'cifrado de las conexiones; el servidor no acepta conexiones entrantes desde internet y es él quien se conecta al servidor de MonoOne;',
              'claves y tokens guardados en un almacén cifrado cuya clave protege el servicio de gestión de claves de AWS;',
              'permisos de administración limitados al mínimo necesario;',
              'copias de seguridad del disco que permiten restablecer el acceso a los datos tras una avería;',
              'actualizaciones periódicas del software del servidor y evaluación de la eficacia de estas medidas.',
            ],
            'Los datos de la organización en el servidor no están cifrados de extremo a extremo, porque el servidor debe leerlos para realizar las tareas. Podemos cambiar las medidas siempre que no rebajemos el nivel de seguridad.',
          ],
        },
        subprocessors: {
          title: 'Subencargo del tratamiento',
          blocks: [
            'El Responsable nos da una autorización general para recurrir a otros encargados del tratamiento (art. 28, apartado 2, del RGPD). Actualmente es:',
            [
              'Amazon Web Services: la máquina virtual del servidor, su disco y sus copias de seguridad, y la gestión de claves, en la región de Estocolmo (eu-north-1).',
            ],
            'Informamos al Responsable por correo electrónico con al menos 30 días de antelación de cualquier incorporación o sustitución prevista de un subencargado. El Responsable puede oponerse durante ese plazo. Si no llegamos a un acuerdo, puede poner fin al contrato del servidor con efecto antes del cambio y recibe un reembolso por la parte no utilizada del periodo.',
            'Imponemos por contrato a cada subencargado las mismas obligaciones de protección de datos que las de este contrato y seguimos respondiendo ante el Responsable de su cumplimiento (art. 28, apartado 4, del RGPD).',
          ],
        },
        transfers: {
          title: 'Lugar del tratamiento',
          blocks: [
            'Guardamos los datos del servidor en la Unión Europea, en la región de Estocolmo (eu-north-1). No los transferimos fuera del Espacio Económico Europeo, salvo siguiendo instrucciones del Responsable o con las garantías que exige el capítulo V del RGPD.',
            'Cuando una tarea del Responsable se conecta a un servicio de fuera del Espacio Económico Europeo, como un proveedor de modelos, los datos se transfieren siguiendo instrucciones del Responsable y según su contrato con ese proveedor.',
          ],
        },
        assistance: {
          title: 'Asistencia al Responsable',
          blocks: [
            'Teniendo en cuenta la naturaleza del tratamiento, ayudamos al Responsable a:',
            [
              'responder a las solicitudes de los interesados que ejercen sus derechos del capítulo III del RGPD; una solicitud que nos llegue la trasladamos al Responsable sin dilación indebida y no la respondemos nosotros (art. 28, apartado 3, letra e) del RGPD);',
              'cumplir sus obligaciones de los arts. 32 a 36 del RGPD, incluidas las evaluaciones de impacto relativas a la protección de datos y la consulta previa a la autoridad de control, en la medida de la información de que disponemos (art. 28, apartado 3, letra f) del RGPD).',
            ],
          ],
        },
        breaches: {
          title: 'Violaciones de la seguridad de los datos personales',
          blocks: [
            'Cuando tenemos conocimiento de una violación de la seguridad de los datos personales, la notificamos al Responsable sin dilación indebida (art. 33, apartado 2, del RGPD), para que pueda notificarla a la autoridad de control en un plazo de 72 horas.',
            'La notificación incluye, cuando es posible, la naturaleza de la violación, las categorías y el número aproximado de interesados y de registros afectados, las consecuencias probables, las medidas adoptadas o propuestas y un punto de contacto. La información que no puede darse de inmediato se facilita por fases.',
          ],
        },
        audit: {
          title: 'Información y auditorías',
          blocks: [
            'Ponemos a disposición del Responsable toda la información necesaria para demostrar el cumplimiento del art. 28 del RGPD y permitimos y contribuimos a la realización de auditorías, incluidas inspecciones, por parte del Responsable o de un auditor autorizado por él (art. 28, apartado 3, letra h) del RGPD).',
            'Una auditoría se anuncia con al menos 14 días de antelación y con una descripción de su alcance. Se realiza en días laborables, de forma que no perturbe los servicios de otros clientes ni revele sus datos, y el auditor se compromete a respetar la confidencialidad. El Responsable asume el coste de la auditoría, salvo que esta revele un incumplimiento sustancial de este contrato.',
          ],
        },
        end: {
          title: 'Fin del contrato y supresión de los datos',
          blocks: [
            'Cuando termina el servicio de servidor, a elección del Responsable, suprimimos o le devolvemos todos los datos personales y suprimimos todas las copias existentes, salvo que el Derecho de la Unión o de un Estado miembro exija conservar los datos (art. 28, apartado 3, letra g) del RGPD).',
            'Antes de que termine el servicio, el Responsable puede descargar él mismo los datos del servidor. Salvo que indique otra cosa, cuando termina el servicio eliminamos el servidor junto con su disco, y suprimimos las copias de seguridad cuando vence su plazo de conservación. A petición del Responsable, confirmamos la supresión.',
          ],
        },
        final: {
          title: 'Responsabilidad y disposiciones finales',
          blocks: [
            'Las partes responden de los daños causados por el tratamiento según el art. 82 del RGPD. Las demás cuestiones se rigen por las condiciones de los servicios de pago, incluidas las disposiciones sobre los derechos de los consumidores y de los empresarios individuales con derechos de consumidor; en materia de protección de datos personales, este contrato prevalece sobre las condiciones.',
            'Cambiamos este contrato con las mismas reglas que las condiciones, y un cambio no puede rebajar el nivel de protección de los datos. El contrato se rige por la ley polaca, y los litigios los resuelve el tribunal indicado en las condiciones.',
            'La versión polaca del contrato es la vinculante; las versiones en otros idiomas son traducciones informativas. Para cuestiones relacionadas con este contrato, escribe a la dirección postal del Encargado que figura al principio de esta página.',
          ],
        },
      },
    },
  },
  footer: {
    tagline: "Crea apps con agentes de IA.",
    legalHtml: '© {year} <a href="{org}">MonoOne</a>. Sitio web bajo licencia <a href="{license}">AGPL-3.0</a>.',
  },
} satisfies SiteContent
