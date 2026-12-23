import type { SundancerCopy } from "./copy";

export const zhHant = {
  skip: "跳至主要內容",
  nav: "Sundancer 導覽",
  infrastructure: "個人運算",
  harness: "分散式執行",
  install: "安裝",
  docs: "文件",
  intro: "在同一段對話裡，調度你的裝置、資料和 AI 代理。",
  description:
    "透過 Sundancer 的任務對話、命令列或 MCP，在 macOS 和 Linux 裝置之間分派已授權的任務。重新連線後，隨時都能取回並驗證原有的執行結果。",
  start: "開始使用",
  pairing: "讓你的裝置分工合作。",
  devices:
    "從眼前的電腦開始，與家裡的 Mac mini 或實驗室的 Linux 工作站配對。每台裝置都能分派任務，也能同時負責執行。",
  network:
    "裝置透過區域網路或現有的私人網路直接連線，各自保有獨立的身分。你可以在每台裝置上分別設定哪些程式可以執行、哪些檔案可以讀取，以及哪些 AI 代理可以使用。",
  example:
    "從筆電發出查詢，讓工作站用 GPU 搜尋向量索引。原始文件留在工作站，筆電只會收到符合條件的資料列編號和分數。",
  learn: "瞭解如何配對裝置",
  conversation: "一個工作區，三種使用方式。",
  shared:
    "每次啟動都會開啟新對話。用 `/chats` 繼續這台電腦上的舊對話，按 `F2` 查看裝置、工作與待核准的要求。",
  interfaces: "使用 Sundancer 的方式",
  chat: {
    name: "任務對話",
    heading: "請 AI 代理規劃工作。",
    text: "選擇 Codex、Claude Code、Gemini CLI 或 OpenCode。用 `/effort` 調整 Codex 或 Claude 的推理強度，或用 `/team` 讓多個代理程式分別評估方案。送出前，可以先確認每個代理程式會收到哪些問題。",
    link: "瞭解 AI 代理如何分工",
    enlarge: "以原始大小檢視 Mission Control",
    alt: "Sundancer 的 Mission Control 顯示兩筆已驗證的 CPU 測試結果，以及另一個代理提供的分析。",
    caption:
      "兩個執行節點在同一台電腦上執行了指令碼。負責規劃和分析的代理都使用預先設定的模型回覆。",
  },
  mcp: {
    name: "MCP",
    heading: "讓 AI 代理使用你的裝置。",
    text: "透過內建的 Skill 和 MCP 伺服器連接 Codex 或 Claude Code。代理可以查看可用的程式、啟動已獲授權的任務，之後再從另一個工作階段取回結果。",
    link: "連接 MCP 用戶端",
    caption: "先預覽設定，確認後再套用。選用唯讀模式時，用戶端可以查看結果，但無法啟動任務。",
    preview: "預覽設定",
    apply: "確認後安裝",
    inspect: "預覽唯讀設定",
  },
  cli: {
    name: "命令列",
    heading: "用兩台電腦測試同一份程式碼。",
    text: "先在本機執行專案現有的測試。預覽要同步的檔案，再視需要加入已配對的 Linux 工作站。各裝置會檢查自身權限，分別回報測試結果。",
    link: "設定跨平台 CI",
    caption: "請在含有測試的 Rust、Python 或 Shell 專案目錄執行。首次執行前請檢查 sundancer.json。",
    configure: "建立專案設定",
    preview: "預覽檔案與測試指令",
    run: "確認後在本機執行",
    collect: "驗證最近一次的結果",
  },
  runtime: "關閉終端機，任務繼續執行。",
  execution: "Sundancer 負責任務排程、檔案傳輸、結果驗證和中斷復原，整個過程都不需要呼叫模型。",
  stages: [
    [
      "選擇執行節點",
      "Sundancer 會為每個步驟選擇硬體和權限都符合需求的裝置。各節點會在啟動任務前再次檢查自身的限制。",
    ],
    [
      "傳遞已驗證的結果",
      "每個階段都會等前置任務的結果通過驗證。要將檔案直接傳給下一個節點，請指定輸出名稱，並在傳送端和接收端分別授權。",
    ],
    [
      "接續上次的工作",
      "即使關閉終端機，節點仍能完成已接下的任務。重新連回同一個工作區，就能取回檔案，並依據原始執行回條驗證檔案內容。",
    ],
  ],
  architecture: "閱讀架構指南",
  first: "從一台電腦開始。",
  platforms: "支援配備 Apple 晶片的 Mac，以及採用 x86-64 或 ARM64 架構的 Linux 裝置。",
  methods: "安裝方式",
  reviewScript: "檢視指令碼",
  release: "Sundancer 版本說明",
  instructions:
    "執行 `sundancer`，再依序輸入 `/node` 和 `/start @local`，試跑內建的 CPU 實驗。若要加入第二台裝置，請先在該裝置上安裝 Sundancer，再於兩台裝置上分別輸入 `/pair`。",
  quick: "快速入門",
  linux: "Linux 安裝套件",
  more: "所有下載項目",
  footer: "專案連結",
  license: "MIT 授權條款",
  language: "選擇語言",
  copied: "已複製",
  copy: "複製指令",
  failed: "複製失敗，請選取指令並手動複製。",
} satisfies SundancerCopy;
