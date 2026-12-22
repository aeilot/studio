export const en = {
  skip: "Skip to content",
  nav: "Sundancer navigation",
  infrastructure: "Infrastructure",
  harness: "Harness",
  install: "Install",
  docs: "Docs",
  intro: "Bring your machines, data, and agents into one conversation.",
  description:
    "Bring your machines, data, and agents into one conversation. Coordinate approved work on macOS and Linux from the terminal, CLI, or MCP and verify the results.",
  start: "Get started",
  pairing: "Your machines work together.",
  devices:
    "Start with the computer in front of you. Pair it with a Mac mini at home or a Linux workstation in the lab. Any machine can assign work, run it, or do both.",
  network:
    "Devices connect directly over your LAN or an existing private network. Each has its own identity. You grant access to programs, files, and agents separately on each machine.",
  example:
    "Use your laptop to search a vector index on the workstation’s GPU. The documents stay on the workstation. You get the matching row numbers and scores.",
  learn: "Explore device pairing",
  conversation: "One workspace, three ways in.",
  shared:
    "Mission chat, the command line, and MCP clients use the same device identity. Start a task from your agent and check it later in the terminal.",
  interfaces: "Ways to use Sundancer",
  chat: {
    name: "Mission chat",
    heading: "Ask an agent to plan the work.",
    text: "Choose Codex, Claude Code, Gemini CLI, or OpenCode. Discuss a goal, review the proposed steps, then decide when to run. You can delegate analysis to another authorized agent.",
    link: "See how agents collaborate",
    enlarge: "View Mission Control at full size",
    alt: "Sundancer Mission Control showing two verified CPU results and analysis from a second agent.",
    caption:
      "Two workers on one computer ran the scripts. The planner and analyst used fixed model replies.",
  },
  mcp: {
    name: "MCP",
    heading: "Give your agent access to your machines.",
    text: "Connect Codex or Claude Code with the bundled skill and MCP server. Your agent can inspect available programs, start approved tasks, and retrieve the results in a later session.",
    link: "Connect an MCP client",
    caption:
      "Preview the configuration, then apply it after review. Read-only mode lets a client inspect results without launching work.",
    preview: "Preview setup",
    apply: "Install after review",
    inspect: "Preview read-only access",
  },
  cli: {
    name: "Command line",
    heading: "Run a workflow without a model.",
    text: "Define a pipeline of dependent tasks or sweep a range of parameters across workers. Save the recipe for a new run, or resume an existing run with its original attempts.",
    link: "Explore pipelines",
    caption:
      "Shell commands for a prepared retrieval pipeline with a GPU worker and an approved program.",
    preview: "Check the plan",
    run: "Start the pipeline",
    collect: "Inspect the original run",
  },
  runtime: "Work that outlives the session.",
  execution:
    "Sundancer handles scheduling, file transfers, verification, and recovery without calling a model.",
  stages: [
    [
      "Choose a worker",
      "Sundancer matches each step to a machine with the right hardware and permissions. Each worker checks its limits before starting a task.",
    ],
    [
      "Pass a verified result",
      "A stage waits for its dependencies. To pass a file directly to the next worker, name the output and authorize the transfer at both ends.",
    ],
    [
      "Pick up the same run",
      "Workers can finish accepted jobs after you close the terminal. Reconnect to the same workspace to collect the files and verify them against the original receipts.",
    ],
  ],
  architecture: "Read the architecture guide",
  first: "Start on one machine.",
  platforms: "Apple Silicon Macs and Linux on x86-64 or ARM64.",
  methods: "Installation method",
  instructions:
    "Run `sundancer`, then enter `/node` and `/start @local` to try the built-in CPU experiment. To add a second machine, install Sundancer there and open `/pair` on both devices.",
  linux: "Linux packages",
  quick: "Quick start",
  more: "All downloads",
  footer: "Project links",
  license: "MIT license",
  language: "Choose language",
  copied: "Copied",
  copy: "Copy command",
  failed: "Copy failed. Select the command and copy it manually.",
};
