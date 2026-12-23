import type { SundancerCopy } from "./copy";

export const de = {
  skip: "Zum Inhalt",
  nav: "Sundancer-Navigation",
  infrastructure: "Infrastruktur",
  harness: "Ausführung",
  install: "Installation",
  docs: "Doku",
  intro: "Deine Rechner, Daten und Agenten in einem Chat.",
  description:
    "Mit Sundancer steuerst du freigegebene Aufgaben auf macOS und Linux per Chat, CLI oder MCP. Verbinde dich später erneut und prüfe die Ergebnisse.",
  start: "Loslegen",
  pairing: "Deine Rechner arbeiten zusammen.",
  devices:
    "Starte mit dem Rechner vor dir. Kopple ihn mit dem Mac mini zu Hause oder der Linux-Workstation im Labor. Jeder Rechner kann Aufgaben verteilen, ausführen oder beides.",
  network:
    "Die Geräte verbinden sich direkt über dein LAN oder ein bestehendes privates Netzwerk. Jedes Gerät hat eine eigene Identität. Du legst für jeden Rechner einzeln fest, welche Programme, Dateien und Agenten du freigibst.",
  example:
    "Starte die Vektorsuche vom Laptop aus. Die GPU der Workstation durchsucht den lokalen Index. Die Dokumente bleiben dort. Du erhältst die Zeilennummern und Ähnlichkeitswerte der Treffer.",
  learn: "So koppelst du Geräte",
  conversation: "Ein Arbeitsbereich, drei Zugänge.",
  shared:
    "Bei jedem Start öffnet sich ein neuer Chat. Mit `/chats` setzt du frühere Gespräche auf diesem Gerät fort. `F2` zeigt Geräte, Aufgaben und ausstehende Freigaben.",
  interfaces: "Sundancer verwenden",
  chat: {
    name: "Mission-Chat",
    heading: "Lass einen Agenten die Arbeit planen.",
    text: "Wähle Codex, Claude Code, Gemini CLI oder OpenCode. Mit `/effort` legst du den Denkaufwand für Codex oder Claude fest. Mit `/team` lässt du mehrere Agenten Lösungen vergleichen. Prüfe die einzelnen Fragen vor dem Absenden.",
    link: "So arbeiten Agenten zusammen",
    enlarge: "Mission Control in Originalgröße anzeigen",
    alt: "Sundancer Mission Control zeigt zwei geprüfte CPU-Ergebnisse und die Analyse eines zweiten Agenten.",
    caption:
      "Zwei Worker auf demselben Rechner haben die Skripte ausgeführt. Für Planung und Analyse kamen vorgegebene Modellantworten zum Einsatz.",
  },
  mcp: {
    name: "MCP",
    heading: "Erlaube deinem Agenten den Zugriff auf deine Rechner.",
    text: "Binde Codex oder Claude Code über den mitgelieferten Skill und den MCP-Server an. Dein Agent kann verfügbare Programme auflisten, freigegebene Aufgaben starten und die Ergebnisse in einer späteren Sitzung abrufen.",
    link: "MCP-Client verbinden",
    caption:
      "Prüfe die Konfiguration in der Vorschau, bevor du sie übernimmst. Mit reinem Lesezugriff kann ein Client Ergebnisse einsehen, aber keine Aufgaben starten.",
    preview: "Konfiguration anzeigen",
    apply: "Nach Prüfung installieren",
    inspect: "Vorschau für reinen Lesezugriff",
  },
  cli: {
    name: "CLI",
    heading: "Teste denselben Stand auf zwei Geräten.",
    text: "Führe die Tests deines Projekts zuerst lokal aus. Prüfe die Dateien und füge bei Bedarf einen gekoppelten Linux-Rechner hinzu. Jedes Gerät prüft seine Berechtigungen und liefert eigene Ergebnisse.",
    link: "Projekt-CI einrichten",
    caption: "Starte in einem Rust-, Python- oder Shell-Projekt mit Tests. Prüfe vor dem ersten Lauf die Datei sundancer.json.",
    configure: "Projekt konfigurieren",
    preview: "Dateien und Tests prüfen",
    run: "Bestätigen und lokal testen",
    collect: "Letzte Ergebnisse verifizieren",
  },
  runtime: "Deine Aufgaben laufen nach Sitzungsende weiter.",
  execution:
    "Sundancer übernimmt die Planung, den Dateitransfer, die Prüfung der Ergebnisse und die Wiederherstellung, ohne ein Modell aufzurufen.",
  stages: [
    [
      "Worker auswählen",
      "Sundancer wählt für jeden Schritt einen Rechner mit passender Hardware und den nötigen Berechtigungen aus. Vor dem Start prüft jeder Worker seine eigenen Limits.",
    ],
    [
      "Geprüfte Ergebnisse weitergeben",
      "Jede Stufe wartet, bis ihre Voraussetzungen erfüllt sind. Um eine Datei direkt an den nächsten Worker zu übergeben, gib den Namen der Ausgabedatei an und erlaube die Übertragung auf beiden Seiten.",
    ],
    [
      "Denselben Lauf fortsetzen",
      "Worker können angenommene Aufgaben auch dann abschließen, wenn du das Terminal schließt. Verbinde dich erneut mit demselben Arbeitsbereich, um die Dateien abzurufen und anhand der ursprünglichen Ausführungsbelege zu prüfen.",
    ],
  ],
  architecture: "Zum Architekturleitfaden",
  first: "Ein Rechner reicht für den Anfang.",
  platforms: "Für Macs mit Apple-Chip und Linux auf x86-64 oder ARM64.",
  methods: "Installationsmethode",
  reviewScript: "Skript ansehen",
  release: "Versionshinweise für Sundancer",
  instructions:
    "Starte `sundancer` und gib nacheinander `/node` und `/start @local` ein, um das integrierte CPU-Experiment auszuprobieren. Um einen zweiten Rechner zu verbinden, installiere Sundancer auch dort und öffne auf beiden Geräten `/pair`.",
  quick: "Schnellstart",
  linux: "Linux-Pakete",
  more: "Alle Downloads",
  footer: "Projektlinks",
  license: "MIT-Lizenz",
  language: "Sprache auswählen",
  copied: "Kopiert",
  copy: "Befehl kopieren",
  failed: "Kopieren fehlgeschlagen. Markiere den Befehl und kopiere ihn manuell.",
} satisfies SundancerCopy;
