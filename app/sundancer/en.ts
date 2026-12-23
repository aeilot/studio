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
    "Each launch starts a fresh conversation. Use `/chats` to reopen a thread on this machine. Press `F2` to check devices, jobs and approvals.",
  interfaces: "Ways to use Sundancer",
  chat: {
    name: "Mission chat",
    heading: "Ask an agent to plan the work.",
    text: "Choose Codex, Claude Code, Gemini CLI or OpenCode. Set the reasoning effort for Codex or Claude with `/effort`. Ask several agents to compare options with `/team`, then review the proposed calls before sending.",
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
    heading: "Test the same revision on two machines.",
    text: "Start with your project’s tests on this computer. Preview the files, then add a paired Linux worker when you need a second platform. Each worker checks its permissions and reports its own result.",
    link: "Set up project CI",
    caption: "Run these commands from a Rust, Python or shell project with tests. Review sundancer.json before the first run.",
    configure: "Create the project configuration",
    preview: "Preview the files and tests",
    run: "Review and run locally",
    collect: "Verify the latest results",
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
  reviewScript: "Review script",
  release: "Release notes for Sundancer",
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
