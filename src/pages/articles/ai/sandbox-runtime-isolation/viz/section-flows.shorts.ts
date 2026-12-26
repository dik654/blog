/** 본문 대응: #application-kernel, #guest-kernel, #runtime-spectrum 절 머리 그림. */
import { sandboxFlow } from "../../shared/sandbox-flow.ts";

export const SBX_SENTRY = {
  id: "sbx-sentry",
  ...sandboxFlow({
  tag: "gVisor 경로",
  question: "Sentry는 무엇을 하나?",
  nodes: {
    app: ["생성 코드", "openat 요청", 0, 0],
    sentry: ["Sentry", "Linux API 구현", 0, 1],
    gofer: ["Gofer 통로", "제한된 I/O", 1, 1],
    host: ["호스트 커널", "좁은 접점", 1, 2],
  },
  edges: [["app", "sentry"], ["sentry", "gofer"], ["gofer", "host"]],
  scenes: [
    ["받기", "호출을 Sentry가 받는다", "애플리케이션이 보는 API", "app sentry",
      "**Sentry**가 애플리케이션의 시스템 API를 구현한다",
      "생성 코드의 요청을 사용자 공간에서 도는 Sentry가 받아 Linux API로 처리한다.",
      ["생성 코드", "Sentry"]],
    ["통로", "파일은 제한된 통로로 요청한다", "구성에 따라", "app sentry gofer",
      "**Gofer 통로** 같은 좁은 길로 호스트 I/O를 낸다",
      "호스트 파일이 필요하면 구성에 따라 Gofer 통로 같은 제한된 길을 거친다.",
      ["Gofer 통로"]],
    ["접점", "호스트에는 좁은 접점만 닿는다", "남는 의존", "app sentry gofer host",
      "**호스트 커널**과의 접점은 남고 VM 경계와는 다르다",
      "호스트 커널은 좁아진 접점으로만 닿는다. 그래도 하드웨어 VM과 같은 경계는 아니며 지원하지 않는 API는 호환성 실패가 될 수 있다.",
      ["호스트 커널"]],
  ],
  }),
};

export const SBX_GUEST = {
  id: "sbx-guest",
  ...sandboxFlow({
  tag: "Kata 경로",
  question: "VM 안에서는 누가 여나?",
  nodes: {
    app: ["생성 코드", "openat 요청", 0, 0],
    guest: ["게스트 커널", "VM 안 처리", 0, 1],
    vmm: ["VMM", "가상 장치 경계", 1, 1],
    hw: ["호스트·장비", "실제 입출력", 1, 2],
    cost: ["추가 조건", "기동·메모리", 0, 2, "warn"],
  },
  edges: [["app", "guest"], ["guest", "vmm"], ["vmm", "hw"]],
  scenes: [
    ["처리", "게스트 커널이 호출을 처리한다", "VM 안", "app guest",
      "**게스트 커널**이 openat을 직접 처리한다",
      "생성 코드가 낸 openat은 호스트가 아니라 VM 안의 게스트 커널이 처리한다.",
      ["생성 코드", "게스트 커널"]],
    ["경계", "바깥으로는 VMM을 지난다", "가상화 경계", "app guest vmm hw",
      "**VMM**이 만드는 가상 경로로만 호스트와 만난다",
      "호스트·장비와 주고받는 파일·장치 작업은 VMM의 가상화된 경로를 통과한다.",
      ["VMM", "호스트·장비"]],
    ["비용", "새 커널에는 새 조건이 따른다", "한계", "app guest vmm hw cost",
      "**추가 조건**이 있어 별도 커널이 늘 정답은 아니다",
      "기동 시간, 메모리, 이미지, 중첩 가상화 같은 추가 조건을 함께 통과해야 한다.",
      ["추가 조건"]],
  ],
  }),
};

export const SBX_GATE = {
  id: "sbx-gate",
  ...sandboxFlow({
  tag: "승인 조건",
  question: "어떤 후보가 남을까?",
  nodes: {
    cand: ["런타임 후보", "같은 작업", 0, 0],
    iso: ["격리 조건", "필요한 경계", 0, 1],
    compat: ["호환 조건", "필수 기능", 1, 1],
    cost: ["비용 조건", "기동·메모리", 1, 2],
    ok: ["후보 승인", "모두 1일 때", 0, 2],
  },
  edges: [["cand", "iso"], ["iso", "compat"], ["compat", "cost"], ["cost", "ok"]],
  scenes: [
    ["경계", "필요한 커널 경계부터 본다", "같은 작업", "cand iso",
      "**격리 조건**은 작업이 요구한 경계를 묻는다",
      "런타임 후보마다 같은 작업을 놓고 격리 조건을 먼저 본다.",
      ["런타임 후보", "격리 조건"]],
    ["동작", "기능이 그대로 도는지 본다", "syscall·I/O", "cand iso compat",
      "**호환 조건**이 깨지면 경계가 좋아도 못 쓴다",
      "필수 시스템 호출과 I/O가 회귀 없이 도는지가 호환 조건이다.",
      ["호환 조건"]],
    ["승인", "비용까지 통과해야 남는다", "AND", "cand iso compat cost ok",
      "**후보 승인**은 모든 조건이 참일 때만 난다",
      "마지막으로 기동과 메모리의 비용 조건을 확인하고, 모두 1인 후보만 후보 승인으로 남긴다.",
      ["비용 조건", "후보 승인"]],
  ],
  }),
};
