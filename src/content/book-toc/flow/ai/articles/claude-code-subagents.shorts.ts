// 장면 1 overview, 장면 2 handoff-contract, 장면 3 merge-boundary
/**
 * 글 머리 큰 그림: ai/claude-code-subagents(3권 11장의 사례 글). 장 흐름(chapter-delegation)의 "하위 에이전트" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"는 장 그림과 같은 C0·R0에 있고, 이 글의 구체물은 결제 login 실패 INC-81 조사다.
 */
import type { ShortExplainerSpec, ShortNode, ShortEdge } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } } as const;

const BASE: ShortNode[] = [
  { id: "req", label: "요청 하나", role: "INC-81 조사", x: C[0], y: R[0] },
  { id: "main", label: "하위 에이전트", role: "11장의 본 흐름", x: C[1], y: R[0] },
];
const SUB: ShortNode = { id: "sub", label: "일반 agent", role: "새 context", x: C[1], y: R[1] };
const FORK: ShortNode = { id: "fork", label: "fork", role: "대화 전체", x: C[0], y: R[1] };
const GATE: ShortNode = { id: "gate", label: "다섯 항목", role: "빠지면 중단", x: C[1], y: R[2] };
const BACK: ShortNode = { id: "back", label: "main 검증", role: "원자료 재확인", x: C[0], y: R[2] };

const FIRST_EDGES: ShortEdge[] = [
  { from: "req", to: "main" },
  { from: "main", to: "sub", label: "갈라짐", dashed: true },
  { from: "sub", to: "fork", dashed: true, dir: "none" },
];
const GATE_EDGES: ShortEdge[] = [...FIRST_EDGES, { from: "sub", to: "gate" }, { from: "gate", to: "back" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-cc-sub",
  tag: "11장 갈라짐 · 위임",
  question: "누구에게 맡기나?",
  scenes: [
    {
      label: "두 방식",
      title: "일반 agent와 fork는 받는 것이 다르다",
      subtitle: "1절 · 별도 context",
      diagram: {
        nodes: [...BASE, { ...SUB, tone: "accent" }, { ...FORK, tone: "accent" }],
        edges: FIRST_EDGES,
        pulses: [{ from: "main", to: "sub", kind: "request" }],
        zoom: ZOOM,
        highlight: ["sub", "fork"],
      },
      takeaway: "**일반 agent**는 main 대화를 받지 않는다",
      narration: "요청 하나가 하위 에이전트 칸에서 갈라진다. 일반 agent는 task message를 들고 새 context에서 시작하고, fork는 main의 대화 전체를 이어받는다.",
      mentions: ["요청 하나", "하위 에이전트", "일반 agent", "fork"],
    },
    {
      label: "계약",
      title: "다섯 항목이 다 있어야 맡긴다",
      subtitle: "2절 · handoff 판정",
      diagram: {
        nodes: [...BASE, SUB, FORK, { ...GATE, tone: "accent" }],
        edges: [...FIRST_EDGES, { from: "sub", to: "gate" }],
        pulses: [{ from: "sub", to: "gate", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["gate"],
      },
      takeaway: "**다섯 항목** 중 하나만 빠져도 시작하지 않는다",
      narration: "다섯 항목은 목표, 입력, 권한, 반환물, 검증자다. 점수를 평균 내지 않고 모두 있어야 위임을 시작한다.",
      mentions: ["다섯 항목"],
    },
    {
      label: "합치기",
      title: "읽기는 나누고 쓰기는 한 명에게",
      subtitle: "3절 · 병렬화의 경계",
      diagram: {
        nodes: [...BASE, SUB, FORK, GATE, { ...BACK, tone: "accent" }, { id: "writer", label: "writer 1명", role: "최소 diff", x: C[0], y: R[3], tone: "accent" }],
        edges: [...GATE_EDGES, { from: "back", to: "writer" }],
        pulses: [{ from: "back", to: "writer", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["back", "writer"],
      },
      takeaway: "**writer 1명**이 최소 diff를 적용한다",
      narration: "조사는 read-only로 나눌 수 있다. 돌아온 요약은 main 검증에서 원자료와 다시 맞추고, 확인한 뒤의 수정은 writer 1명에게 맡긴다.",
      mentions: ["writer 1명", "main 검증"],
    },
  ],
};
