import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 대응: #capability, #execution-loop의 절 머리 흐름. */
type Edge = { from: string; to: string };

/** 앞에서부터 count개 칸을 보이고 마지막 칸을 켠다. */
function upto(all: readonly ShortNode[], edges: readonly Edge[], count: number) {
  const nodes = all.slice(0, count).map((node, i): ShortNode => ({ ...node, tone: i === count - 1 ? "accent" : "base" }));
  const ids = new Set(nodes.map((node) => node.id));
  const shown = edges.filter((edge) => ids.has(edge.from) && ids.has(edge.to));
  const last = shown[shown.length - 1];
  return { nodes, edges: shown, pulses: last ? [{ ...last, kind: "request" as const }] : [], highlight: [nodes[count - 1].id] };
}

const CAP: readonly ShortNode[] = [
  { id: "prog", label: "program", role: "타입 통과", x: C[0], y: R[0] },
  { id: "proxy", label: "proxy", role: "서버가 검사", x: C[1], y: R[0] },
  { id: "read", label: "repo.read", role: "대상 org만", x: C[1], y: R[1] },
  { id: "write", label: "issue.write", role: "label 쓰기", x: C[1], y: R[2] },
  { id: "no", label: "연결 안 함", role: "shell·network", x: C[0], y: R[2] },
];
const CAP_EDGES: readonly Edge[] = [
  { from: "prog", to: "proxy" },
  { from: "proxy", to: "read" },
  { from: "read", to: "write" },
  { from: "prog", to: "no" },
];

export const CM_CAPABILITY: ShortExplainerSpec = {
  id: "cm-capability",
  tag: "권한",
  question: "타입이 권한을 주나?",
  scenes: [
    {
      label: "proxy",
      title: "program의 호출은 proxy를 거친다",
      subtitle: "타입은 인자 모양만 본다",
      diagram: upto(CAP, CAP_EDGES, 3),
      takeaway: "**proxy**가 서버 쪽에서 권한을 검사한다",
      narration: "program이 타입 검사를 통과해도 권한은 생기지 않는다. repo.read 같은 호출은 proxy가 서버 쪽에서 다시 검사한다.",
      mentions: ["program", "proxy", "repo.read"],
    },
    {
      label: "연결",
      title: "이번 요청에 필요한 도구만 연결한다",
      subtitle: "#101~#105 label 작업",
      diagram: upto(CAP, CAP_EDGES, 4),
      takeaway: "**repo.read**와 **issue.write**만 연다",
      narration: "이 요청에는 repo.read와 issue.write만 연결한다.",
      mentions: ["repo.read", "issue.write"],
    },
    {
      label: "차단",
      title: "나머지는 이름조차 주지 않는다",
      subtitle: "범용 열쇠를 넘기지 않는다",
      diagram: upto(CAP, CAP_EDGES, 5),
      takeaway: "**연결 안 함**: shell과 임의 network",
      narration: "shell·network는 연결 안 함으로 둔다. host filesystem도 마찬가지다.",
      mentions: ["연결 안 함", "shell·network"],
      textOnly: ["host filesystem"],
    },
  ],
};

const REPAIR: readonly ShortNode[] = [
  { id: "list", label: "허용 API", role: "12개만", x: C[0], y: R[0] },
  { id: "run", label: "실행", role: "timeout 5초", x: C[1], y: R[0] },
  { id: "err", label: "error", role: "stderr 첨부", x: C[1], y: R[1] },
  { id: "fix", label: "program 수정", role: "모델이 고침", x: C[0], y: R[1] },
  { id: "stop", label: "사람에게", role: "3회 뒤", x: C[0], y: R[2] },
];
const REPAIR_EDGES: readonly Edge[] = [
  { from: "list", to: "run" },
  { from: "run", to: "err" },
  { from: "err", to: "fix" },
  { from: "fix", to: "stop" },
];

export const CM_REPAIR: ShortExplainerSpec = {
  id: "cm-repair",
  tag: "실행",
  question: "실패하면 어떻게 고치나?",
  scenes: [
    {
      label: "제한",
      title: "부를 수 있는 것과 시간을 먼저 묶는다",
      subtitle: "목록 밖 이름은 없다",
      diagram: upto(REPAIR, REPAIR_EDGES, 3),
      takeaway: "**허용 API** 안에서 5초까지 실행한다",
      narration: "허용 API 12개만 보이게 하고, 실행은 timeout 5초 안에서 하고 결과의 error를 받는다.",
      mentions: ["허용 API", "timeout 5초", "error"],
      textOnly: ["12개"],
    },
    {
      label: "되먹임",
      title: "error를 다음 입력에 붙여 고친다",
      subtitle: "stderr와 exception",
      diagram: upto(REPAIR, REPAIR_EDGES, 4),
      takeaway: "**program 수정**은 error를 근거로 한다",
      narration: "실패하면 error를 모델의 다음 입력에 붙이고, 모델은 이를 근거로 program 수정을 시도한다. 민감한 값은 가리고 보낸다.",
      mentions: ["error", "program 수정"],
    },
    {
      label: "예산",
      title: "세 번 뒤에도 같으면 사람에게 넘긴다",
      subtitle: "늘 수렴하지는 않는다",
      diagram: upto(REPAIR, REPAIR_EDGES, 5),
      takeaway: "**사람에게** 넘기는 끝을 정해 둔다",
      narration: "재시도 예산을 3회로 두면 같은 error가 되풀이될 때 멈추고 사람에게 넘긴다.",
      mentions: ["사람에게", "3회"],
    },
  ],
};
