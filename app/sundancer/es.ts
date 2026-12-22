import type { SundancerCopy } from "./copy";

export const es = {
  skip: "Ir al contenido",
  nav: "Navegación de Sundancer",
  infrastructure: "Infraestructura",
  harness: "Ejecución",
  install: "Instalar",
  docs: "Guías",
  intro: "Coordina tus equipos, datos y agentes en una sola conversación.",
  description:
    "Con Sundancer puedes distribuir tareas autorizadas entre tus equipos macOS y Linux desde el chat, la línea de comandos o MCP. Vuelve a conectarte para verificar los resultados.",
  start: "Empezar",
  pairing: "Tus equipos trabajan juntos.",
  devices:
    "Empieza con el equipo que tienes delante. Vincúlalo con el Mac mini de casa o con una estación de trabajo Linux del laboratorio. Cualquier equipo puede asignar tareas, ejecutarlas o hacer ambas cosas.",
  network:
    "Los dispositivos se conectan directamente por tu red local o por una red privada que ya uses. Cada uno tiene su propia identidad. Tú decides qué programas, archivos y agentes se pueden usar en cada dispositivo.",
  example:
    "Desde tu portátil, consulta un índice vectorial con la GPU de la estación de trabajo. Los documentos se quedan allí. Solo recibes los números de las filas coincidentes y sus puntuaciones.",
  learn: "Cómo vincular dispositivos",
  conversation: "Un espacio de trabajo, tres vías de acceso.",
  shared:
    "El chat de la misión, la línea de comandos y los clientes MCP comparten la identidad del dispositivo. Inicia una tarea con tu agente y consulta su progreso más tarde desde la terminal.",
  interfaces: "Formas de usar Sundancer",
  chat: {
    name: "Chat",
    heading: "Pide a un agente que planifique el trabajo.",
    text: "Elige Codex, Claude Code, Gemini CLI u OpenCode. Define el objetivo con el agente, revisa los pasos que propone y decide cuándo empezar. Puedes delegar el análisis en otro agente autorizado.",
    link: "Cómo colaboran los agentes",
    enlarge: "Ver Mission Control a tamaño completo",
    alt: "Mission Control de Sundancer muestra dos resultados verificados de pruebas de CPU y el análisis de un segundo agente.",
    caption:
      "Dos nodos de un mismo equipo ejecutaron los scripts. Los agentes de planificación y análisis usaron respuestas predefinidas del modelo.",
  },
  mcp: {
    name: "MCP",
    heading: "Conecta tu agente a tus equipos.",
    text: "Conecta Codex o Claude Code con la skill y el servidor MCP que incluye Sundancer. Tu agente puede consultar los programas disponibles, iniciar tareas autorizadas y recuperar los resultados en otra sesión.",
    link: "Conectar un cliente MCP",
    caption:
      "Revisa la configuración antes de aplicarla. En modo de solo lectura, el cliente puede consultar resultados sin iniciar tareas.",
    preview: "Vista previa de la configuración",
    apply: "Instalar tras la revisión",
    inspect: "Vista previa del acceso de solo lectura",
  },
  cli: {
    name: "Comandos",
    heading: "Ejecuta un flujo de trabajo sin usar un modelo.",
    text: "Encadena tareas que dependen unas de otras o reparte distintas combinaciones de parámetros entre varios nodos. Guarda el flujo para volver a ejecutarlo o retoma una ejecución anterior con sus intentos originales.",
    link: "Explorar las cadenas de tareas",
    caption:
      "Estos comandos usan un flujo de búsqueda ya configurado que se ejecuta en un nodo con GPU mediante un programa autorizado.",
    preview: "Revisar el plan",
    run: "Iniciar la cadena de tareas",
    collect: "Consultar la ejecución original",
  },
  runtime: "Cierras la terminal y el trabajo sigue.",
  execution:
    "Sundancer programa las tareas, transfiere los archivos, verifica los resultados y recupera el trabajo tras una interrupción sin recurrir a un modelo.",
  stages: [
    [
      "Elegir un nodo",
      "Sundancer asigna cada paso a un equipo con el hardware y los permisos adecuados. Antes de iniciar la tarea, cada nodo comprueba sus propios límites.",
    ],
    [
      "Pasar un resultado verificado",
      "Cada etapa espera a que se verifiquen los resultados de los que depende. Para enviar un archivo al siguiente nodo, asigna un nombre a la salida y autoriza la transferencia en ambos extremos.",
    ],
    [
      "Retomar la ejecución",
      "Los nodos pueden terminar las tareas aceptadas aunque cierres la terminal. Vuelve al mismo espacio de trabajo para recoger los archivos y cotejarlos con los comprobantes originales.",
    ],
  ],
  architecture: "Leer la guía de arquitectura",
  first: "Empieza con un solo equipo.",
  platforms: "Compatible con equipos Mac con chip de Apple y con Linux en x86-64 o ARM64.",
  methods: "Método de instalación",
  instructions:
    "Ejecuta `sundancer` y escribe primero `/node` y después `/start @local` para probar el experimento de CPU incluido. Para añadir otro equipo, instala Sundancer en él y abre `/pair` en ambos dispositivos.",
  quick: "Inicio rápido",
  linux: "Paquetes para Linux",
  more: "Todas las descargas",
  footer: "Enlaces del proyecto",
  license: "Licencia MIT",
  language: "Elegir idioma",
  copied: "Copiado",
  copy: "Copiar comando",
  failed: "No se pudo copiar. Selecciona el comando y cópialo manualmente.",
} satisfies SundancerCopy;
