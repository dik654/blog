// 장면 1 overview, 장면 2 seccomp, 장면 3 application-kernel, 장면 4 guest-kernel, 장면 5 runtime-spectrum
// 12장 흐름의 "승인·격리" 칸에서 갈라지는 글. 구체물은 report-91.md를 여는 openat() 호출 하나다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { sandboxFlow } from "../../../../../pages/articles/ai/shared/sandbox-flow.ts";

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sbx-runtime",
  ...sandboxFlow({
  tag: "12장 갈라짐",
  question: "openat은 누가 처리할까?",
  path: ["3권 에이전트", "12장 승인·격리", "갈라진 글"],
  nodes: {
    ch: ["승인·격리", "12장 흐름의 칸", 0, 0, "muted"],
    call: ["openat 호출", "report-91.md", 0, 1],
    sec: ["seccomp", "허용·거부", 1, 0],
    host: ["호스트 커널", "실제 처리", 1, 1],
    sentry: ["Sentry", "API 구현", 0, 2],
    guest: ["게스트 커널", "VM 안 처리", 1, 2],
    gate: ["네 가지 조건", "모두 통과", 0, 3],
  },
  edges: [["ch", "call", true], ["call", "host"], ["sec", "host"]],
  scenes: [
    ["호출", "같은 파일 열기 요청 하나를 고정한다", "00절 · 비교 입력", "ch call",
      "**openat 호출** 하나를 바꾸지 않고 비교한다",
      "12장 흐름의 승인·격리 칸에서 갈라진 글이다. 샌드박스 안의 코드가 report-91.md를 읽으려고 openat 호출을 낸다고 두고, 파일과 플래그는 끝까지 그대로 둔다.",
      ["승인·격리", "openat 호출"]],
    ["필터", "seccomp는 거르고 커널은 그대로다", "01절 · 호스트 커널 앞", "ch call sec host",
      "**seccomp**가 허용하면 처리는 호스트 커널이 한다",
      "seccomp는 호출 번호와 인자를 보고 허용할지 고른다. 허용된 openat은 여전히 호스트 커널로 들어가며, 어느 경로를 열 수 있는지는 필터가 정하지 않는다.",
      ["seccomp", "호스트 커널"]],
    ["중개", "gVisor는 Sentry가 API를 구현한다", "02절 · 중개 커널", "ch call sec host sentry",
      "**Sentry**는 필터 목록이 아니라 API를 구현하는 커널이다",
      "gVisor에서는 애플리케이션이 보는 Linux API를 Sentry가 직접 구현한다. 호스트 파일이 필요할 때만 제한된 통로로 요청이 나간다.",
      ["Sentry"]],
    ["VM", "Kata는 VM 안 커널이 처리한다", "03절 · 게스트 커널", "ch call sec host sentry guest",
      "**게스트 커널**을 두는 대신 기동과 메모리 비용이 붙는다",
      "Kata에서는 openat을 VM 안의 게스트 커널이 처리한다. 호스트 파일이나 장치와 주고받는 일은 VMM이 만드는 가상화 경계를 지난다.",
      ["게스트 커널"]],
    ["선택", "한 줄 순위 대신 조건을 따로 본다", "04절 · 승인 조건", "ch call sec host sentry guest gate",
      "**네 가지 조건**이 모두 참이어야 후보로 남는다",
      "셋을 강한 순서로 세우지 않는다. 격리 경계, 호환성, 기동 시간, 메모리라는 네 가지 조건을 같은 작업으로 확인해 모두 통과한 런타임만 고른다.",
      ["네 가지 조건"]],
  ],
  }),
};
