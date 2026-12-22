import type { SundancerCopy } from "./copy";

export const fr = {
  skip: "Aller au contenu",
  nav: "Navigation de Sundancer",
  infrastructure: "Infrastructure",
  harness: "Exécution",
  install: "Installation",
  docs: "Doc",
  intro: "Vos machines, vos données et vos agents dans une seule conversation.",
  description:
    "Avec Sundancer, pilotez les tâches autorisées sur macOS et Linux par chat, en ligne de commande ou via MCP. Reconnectez-vous pour vérifier les résultats.",
  start: "Commencer",
  pairing: "Vos machines travaillent ensemble.",
  devices:
    "Commencez avec l’ordinateur que vous avez sous la main. Associez-le au Mac mini de la maison ou à la station Linux du labo. Chaque machine peut répartir les tâches, les exécuter ou faire les deux.",
  network:
    "Les appareils se connectent directement via votre réseau local ou un réseau privé existant. Chacun a sa propre identité. Sur chaque machine, vous définissez séparément les droits d’accès aux programmes, aux fichiers et aux agents.",
  example:
    "Depuis votre ordinateur portable, lancez une recherche dans un index vectoriel. Le GPU de la station de travail s’en charge. Les documents restent sur la station. Vous récupérez les numéros de ligne et les scores de similarité des résultats.",
  learn: "Associer des appareils",
  conversation: "Un espace de travail, trois points d’entrée.",
  shared:
    "Le chat Mission, la ligne de commande et les clients MCP utilisent la même identité d’appareil. Demandez à votre agent de lancer une tâche et suivez sa progression plus tard dans le terminal.",
  interfaces: "Modes d’utilisation de Sundancer",
  chat: {
    name: "Chat Mission",
    heading: "Confiez la planification à un agent.",
    text: "Choisissez Codex, Claude Code, Gemini CLI ou OpenCode. Discutez de votre objectif, examinez les étapes proposées et décidez quand lancer l’exécution. Vous pouvez déléguer l’analyse à un autre agent autorisé.",
    link: "Découvrir comment les agents collaborent",
    enlarge: "Afficher Mission Control en taille réelle",
    alt: "Mission Control de Sundancer affiche deux résultats CPU vérifiés et l’analyse d’un second agent.",
    caption:
      "Deux workers ont exécuté les scripts sur la même machine. Les agents chargés de la planification et de l’analyse ont utilisé des réponses de modèle prédéfinies.",
  },
  mcp: {
    name: "MCP",
    heading: "Donnez à votre agent accès à vos machines.",
    text: "Connectez Codex ou Claude Code avec le skill et le serveur MCP fournis. Votre agent peut consulter la liste des programmes disponibles, lancer les tâches autorisées et récupérer les résultats lors d’une session ultérieure.",
    link: "Connecter un client MCP",
    caption:
      "Vérifiez la configuration avant de l’appliquer. En lecture seule, un client peut consulter les résultats sans pouvoir lancer de tâche.",
    preview: "Afficher la configuration prévue",
    apply: "Installer après vérification",
    inspect: "Prévisualiser l’accès en lecture seule",
  },
  cli: {
    name: "CLI",
    heading: "Exécutez un workflow sans modèle d’IA.",
    text: "Créez un pipeline de tâches qui dépendent les unes des autres ou faites tester plusieurs combinaisons de paramètres par différents workers. Enregistrez le workflow pour le relancer ou reprenez une exécution en conservant les tentatives précédentes.",
    link: "Découvrir les pipelines",
    caption:
      "Commandes shell pour un pipeline de recherche déjà configuré avec un worker GPU et un programme autorisé.",
    preview: "Vérifier le plan",
    run: "Lancer le pipeline",
    collect: "Consulter l’exécution initiale",
  },
  runtime: "Vos tâches continuent après la fin de la session.",
  execution:
    "Sundancer gère l’ordonnancement des tâches, le transfert des fichiers, la vérification des résultats et la reprise après interruption sans faire appel à un modèle.",
  stages: [
    [
      "Choisir un worker",
      "Pour chaque étape, Sundancer sélectionne une machine qui dispose du matériel et des autorisations nécessaires. Chaque worker vérifie ses propres limites avant de lancer une tâche.",
    ],
    [
      "Transmettre un résultat vérifié",
      "Chaque étape attend la fin des tâches dont elle dépend. Pour transmettre un fichier directement au worker suivant, précisez le nom du fichier de sortie et autorisez le transfert des deux côtés.",
    ],
    [
      "Reprendre la même exécution",
      "Les workers peuvent terminer les tâches acceptées même après la fermeture du terminal. Reconnectez-vous au même espace de travail pour récupérer les fichiers et les vérifier à l’aide des reçus d’exécution d’origine.",
    ],
  ],
  architecture: "Lire le guide d’architecture",
  first: "Une machine suffit pour commencer.",
  platforms: "Pour les Mac avec puce Apple et les machines Linux x86-64 ou ARM64.",
  methods: "Méthode d’installation",
  instructions:
    "Lancez `sundancer`, puis saisissez `/node` et `/start @local` pour essayer le test CPU intégré. Pour ajouter une deuxième machine, installez-y Sundancer et ouvrez `/pair` sur les deux appareils.",
  quick: "Démarrage rapide",
  linux: "Paquets Linux",
  more: "Tous les téléchargements",
  footer: "Liens du projet",
  license: "Licence MIT",
  language: "Choisir la langue",
  copied: "Commande copiée",
  copy: "Copier la commande",
  failed: "Échec de la copie. Sélectionnez la commande et copiez-la manuellement.",
} satisfies SundancerCopy;
