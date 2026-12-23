import type { SundancerCopy } from "./copy";

export const ko = {
  skip: "본문으로 건너뛰기",
  nav: "Sundancer 탐색 메뉴",
  infrastructure: "인프라",
  harness: "분산 실행",
  install: "설치",
  docs: "문서",
  intro: "하나의 대화에서 내 기기와 데이터, 에이전트를 함께 활용하세요.",
  description:
    "Sundancer로 대화형 터미널, CLI, MCP에서 macOS와 Linux 기기에 승인된 작업을 배정하세요. 다시 연결한 뒤에도 같은 작업의 진행 상황을 확인하고 결과물을 검증할 수 있습니다.",
  start: "시작하기",
  pairing: "내 기기들이 함께 일합니다.",
  devices:
    "지금 쓰는 컴퓨터를 집에 있는 Mac mini나 연구실의 Linux 워크스테이션과 페어링하세요. 어느 기기에서든 작업을 배정하거나 실행할 수 있고, 두 역할을 동시에 맡을 수도 있습니다.",
  network:
    "각 기기는 고유한 ID를 가지며 LAN이나 기존 사설 네트워크를 통해 직접 연결됩니다. 프로그램 실행, 파일 읽기, 에이전트 호출 권한은 기기별로 따로 설정할 수 있습니다.",
  example:
    "노트북에서 검색을 요청하면 워크스테이션의 GPU가 벡터 인덱스를 검색합니다. 원본 문서는 워크스테이션에 그대로 두고, 검색 결과의 행 번호와 점수만 받아볼 수 있습니다.",
  learn: "기기 페어링 방법 보기",
  conversation: "하나의 작업 공간, 세 가지 사용법.",
  shared:
    "실행할 때마다 새 대화가 열립니다. `/chats`로 이 기기의 이전 대화를 이어 가세요. `F2`를 누르면 기기, 작업, 승인 대기 중인 요청을 볼 수 있습니다.",
  interfaces: "Sundancer 사용 방법",
  chat: {
    name: "미션 대화",
    heading: "에이전트에게 작업 계획을 맡기세요.",
    text: "Codex, Claude Code, Gemini CLI, OpenCode 중에서 선택하세요. `/effort`로 Codex와 Claude의 추론 강도를 조절할 수 있습니다. `/team`으로 여러 에이전트에 대안 비교를 요청하고, 보내기 전에 각 질문을 검토하세요.",
    link: "에이전트 협업 방식 살펴보기",
    enlarge: "Mission Control을 원본 크기로 보기",
    alt: "검증을 마친 CPU 측정 결과 두 건과 다른 에이전트의 분석을 보여 주는 Sundancer의 Mission Control 화면.",
    caption:
      "컴퓨터 한 대에서 워커 두 개가 스크립트를 실행했습니다. 계획과 분석에는 미리 준비한 모델 응답을 사용했습니다.",
  },
  mcp: {
    name: "MCP",
    heading: "에이전트에 기기 접근 권한을 부여하세요.",
    text: "기본 제공 스킬과 MCP 서버로 Codex나 Claude Code를 연결하세요. 에이전트가 사용 가능한 프로그램을 확인하고 승인된 작업을 시작한 뒤, 다른 세션에서 결과를 가져올 수 있습니다.",
    link: "MCP 클라이언트 연결하기",
    caption:
      "설정을 미리 보고 검토한 뒤 적용하세요. 읽기 전용 모드에서는 MCP를 통해 결과를 확인할 수 있지만 작업을 시작할 수는 없습니다.",
    preview: "설정 미리 보기",
    apply: "검토 후 설치",
    inspect: "읽기 전용 설정 미리 보기",
  },
  cli: {
    name: "명령줄",
    heading: "두 기기에서 같은 코드를 테스트하세요.",
    text: "먼저 이 컴퓨터에서 프로젝트의 기존 테스트를 실행하세요. 공유할 파일을 확인한 뒤 필요할 때 페어링한 Linux 워크스테이션을 추가하세요. 각 기기는 자체 권한을 확인하고 결과를 따로 보고합니다.",
    link: "프로젝트 CI 설정",
    caption: "테스트가 있는 Rust, Python 또는 셸 프로젝트에서 실행하세요. 처음 실행하기 전에 sundancer.json을 확인하세요.",
    configure: "프로젝트 설정 만들기",
    preview: "파일과 테스트 미리 보기",
    run: "확인 후 로컬에서 실행",
    collect: "최근 결과 검증",
  },
  runtime: "터미널을 닫아도 작업은 계속됩니다.",
  execution: "Sundancer는 모델을 호출하지 않고 작업 스케줄링, 파일 전송, 검증, 복구를 처리합니다.",
  stages: [
    [
      "워커 선택",
      "Sundancer는 각 단계에 필요한 하드웨어와 권한을 갖춘 기기를 선택합니다. 각 워커는 작업을 시작하기 전에 실행 횟수 등 자체 제한을 확인합니다.",
    ],
    [
      "검증된 결과 전달",
      "각 단계는 필요한 선행 작업의 결과가 검증될 때까지 기다립니다. 다음 워커에 파일을 직접 전달하려면 출력 파일 이름을 지정하고 보내는 쪽과 받는 쪽에서 모두 전송을 승인해야 합니다.",
    ],
    [
      "기존 작업 이어가기",
      "터미널을 닫은 뒤에도 워커는 이미 받은 작업을 끝까지 실행할 수 있습니다. 같은 작업 공간에 다시 연결하면 결과 파일을 가져와 원래 실행 기록과 대조해 검증할 수 있습니다.",
    ],
  ],
  architecture: "아키텍처 가이드 읽기",
  first: "한 대로 시작하세요.",
  platforms: "Apple Silicon 탑재 Mac과 x86-64 또는 ARM64 기반 Linux 기기를 지원합니다.",
  methods: "설치 방법",
  reviewScript: "스크립트 보기",
  release: "Sundancer 릴리스 노트",
  instructions:
    "터미널에서 `sundancer`를 실행하고 `/node`와 `/start @local`을 차례로 입력하면 기본 제공 CPU 벤치마크를 실행할 수 있습니다. 두 번째 기기를 추가하려면 해당 기기에도 Sundancer를 설치한 뒤 양쪽에서 `/pair`를 입력하세요.",
  quick: "빠른 시작",
  linux: "Linux 설치 패키지",
  more: "전체 다운로드",
  footer: "프로젝트 관련 링크",
  license: "MIT 라이선스",
  language: "언어 선택",
  copied: "복사됨",
  copy: "명령어 복사",
  failed: "복사하지 못했습니다. 명령어를 선택해 직접 복사하세요.",
} satisfies SundancerCopy;
