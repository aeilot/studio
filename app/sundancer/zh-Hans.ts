import type { SundancerCopy } from "./copy";

export const zhHans = {
  skip: "跳到正文",
  nav: "Sundancer 导航",
  infrastructure: "个人计算",
  harness: "分布式执行",
  install: "安装",
  docs: "文档",
  intro: "在同一个对话里，调度你的设备和 Agent。",
  description:
    "在同一个对话里，调度你的设备、数据和 Agent。通过交互终端、命令行或 MCP 在 macOS 和 Linux 设备上运行授权任务，重连后取回并核验结果。",
  start: "开始使用",
  pairing: "让设备协同工作。",
  devices:
    "从眼前的电脑开始，连上家里的 Mac mini 或实验室的 Linux 工作站。每台设备都能分配任务，也能执行任务。",
  network:
    "设备通过局域网或已有的私有网络直连，各自保留独立身份。配对之后，哪些程序可以运行、哪些文件可以读取、哪些 Agent 可以调用，仍由每台设备的主人分别决定。",
  example:
    "从笔记本发起检索，让工作站用 GPU 查询本地向量索引。原始文档留在工作站，你只需取回匹配记录的行号和分数。",
  learn: "了解设备配对",
  conversation: "一个工作空间，三种入口。",
  shared:
    "每次打开都是新对话。输入 `/chats` 找回本机的历史对话，按 `F2` 查看设备、任务和待审批的请求。",
  interfaces: "使用 Sundancer 的方式",
  chat: {
    name: "任务对话",
    heading: "在 Sundancer 里请 Agent 做规划。",
    text: "选择 Codex、Claude Code、Gemini CLI 或 OpenCode。用 `/effort` 调整 Codex 或 Claude 的思考强度，也可以用 `/team` 让多个 Agent 分别评估方案。发送前，你可以逐一查看将要发给谁、问什么。",
    link: "了解多 Agent 协作",
    enlarge: "查看完整的终端画面",
    alt: "Sundancer 终端呈现两个执行端的 CPU 测量结果、核验记录和另一位 Agent 的分析。",
    caption: "同一台电脑上的两个执行端实际运行了脚本，规划和分析使用固定的模型回复。",
  },
  mcp: {
    name: "MCP",
    heading: "让常用的 Agent 调用你的设备。",
    text: "通过内置 Skill 和 MCP 服务接入 Codex 或 Claude Code。Agent 可以查询可用程序、发起已获授权的任务，换一个会话也能取回结果。",
    link: "接入 MCP 客户端",
    caption:
      "先预览配置，核对后再安装。选择只读模式，客户端就能查看结果，但不能通过 MCP 启动任务。",
    preview: "预览配置",
    apply: "确认后安装",
    inspect: "预览只读配置",
  },
  cli: {
    name: "命令行",
    heading: "让两台电脑测试同一份代码。",
    text: "先在本机跑项目已有的测试。预览要同步的文件，再按需加入已配对的 Linux 工作站。每台设备都会检查自己的权限，分别返回测试结果。",
    link: "配置跨平台 CI",
    caption: "在有测试的 Rust、Python 或 Shell 项目目录执行。首次运行前请检查 sundancer.json。",
    configure: "生成项目配置",
    preview: "预览文件和测试命令",
    run: "确认后在本机运行",
    collect: "核验最近一次的结果",
  },
  runtime: "关掉终端，任务继续。",
  execution: "任务调度、文件传输、结果核验和中断恢复都由 Sundancer 处理，无需调用模型。",
  stages: [
    [
      "分配任务",
      "Sundancer 根据可用资源和剩余授权次数，为每一步匹配合适的设备。各台设备在执行前还会按自己的规则再次检查。",
    ],
    [
      "传递核验过的结果",
      "后续阶段会等待前置任务通过核验。要把文件直接交给下一台设备，需要指明文件，并由收发双方分别授权。",
    ],
    [
      "接着上次的进度继续",
      "执行端可以在断连期间完成已接收的任务。回到原来的工作空间，就能查看进度、取回原文件，并对照执行回执核验。",
    ],
  ],
  architecture: "阅读架构文档",
  first: "从一台电脑开始。",
  platforms: "支持 Apple 芯片 Mac 和 x86-64、ARM64 架构的 Linux 设备。",
  methods: "安装方式",
  reviewScript: "查看脚本",
  release: "Sundancer 发行说明",
  instructions:
    "运行 `sundancer` 打开终端，依次输入 `/node` 和 `/start @local` 试跑内置 CPU 实验。要添加第二台设备，先在那台设备上安装 Sundancer，再在两端打开 `/pair`。",
  linux: "Linux 安装包",
  quick: "快速开始",
  more: "全部下载",
  footer: "项目链接",
  license: "MIT 许可证",
  language: "选择语言",
  copied: "已复制",
  copy: "复制命令",
  failed: "复制失败，请选中命令手动复制。",
} satisfies SundancerCopy;
