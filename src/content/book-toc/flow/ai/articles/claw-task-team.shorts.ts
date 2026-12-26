// 장면 1 overview, 장면 2 registry, 장면 3 team-cron, 장면 4 validation
/**
 * 글 머리 큰 그림: ai/claw-task-team(3권 11장의 사례 글). 장 흐름(chapter-delegation)의 "하위 에이전트" 칸(C1·R0)에서 갈라지는 글이라 zoom.origin이 그 칸 가운데(222, 25)다.
 * 주인공 "요청 하나"는 장 그림과 같은 C0·R0에 있고, 이 글의 구체물은 작업 auth-401-17이다.
 */
import type { ShortExplainerSpec, ShortNode, ShortEdge } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "하위 에이전트", "갈라짐"], origin: { x: 222, y: 25 } } as const;

const BASE: ShortNode[] = [
  { id: "req", label: "요청 하나", role: "401 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "하위 에이전트", role: "11장의 본 흐름", x: C[1], y: R[0] },
];
const PACKET: ShortNode = { id: "packet", label: "TaskPacket", role: "auth-401-17", x: C[1], y: R[1] };
const REG: ShortNode = { id: "reg", label: "registry", role: "전이와 근거", x: C[0], y: R[1] };
const CRON: ShortNode = { id: "cron", label: "cron", role: "같은 경로", x: C[0], y: R[2] };
const TEAM: ShortNode = { id: "team", label: "team", role: "실행 범위", x: C[1], y: R[2] };

const E1: ShortEdge[] = [{ from: "req", to: "main" }, { from: "main", to: "packet", label: "갈라짐", dashed: true }];
const E2: ShortEdge[] = [...E1, { from: "packet", to: "reg" }];
const E3: ShortEdge[] = [...E2, { from: "cron", to: "reg", label: "생성" }, { from: "packet", to: "team" }];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-claw-task",
  tag: "11장 갈라짐 · 작업",
  question: "맡긴 일은 어떻게 남나?",
  scenes: [
    {
      label: "계약",
      title: "요청을 판정할 수 있는 명세로 바꾼다",
      subtitle: "1절 · TaskPacket",
      diagram: {
        nodes: [...BASE, { ...PACKET, tone: "accent" }],
        edges: E1,
        pulses: [{ from: "main", to: "packet", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["packet"],
      },
      takeaway: "**TaskPacket**이 범위와 완료 조건을 고정한다",
      narration: "요청 하나가 하위 에이전트 칸에서 갈라져 작업 명세가 된다. TaskPacket은 auth-401-17의 목표, 범위, 제약, 완료 조건을 담는다.",
      mentions: ["요청 하나", "하위 에이전트", "TaskPacket", "auth-401-17"],
    },
    {
      label: "상태",
      title: "상태보다 전이의 근거를 남긴다",
      subtitle: "2절 · task registry",
      diagram: {
        nodes: [...BASE, PACKET, { ...REG, tone: "accent" }],
        edges: E2,
        pulses: [{ from: "packet", to: "reg", kind: "request" }],
        zoom: ZOOM,
        highlight: ["reg"],
      },
      takeaway: "**registry**가 유효한 전이를 판정한다",
      narration: "registry는 owner, attempt, version, evidence를 함께 관리한다. 같은 생성 요청의 재시도는 기존 task와 맞춰 중복을 막는다.",
      mentions: ["registry"],
    },
    {
      label: "배정",
      title: "team은 범위를 묶고 cron은 task를 만든다",
      subtitle: "3절 · team과 cron",
      diagram: {
        nodes: [...BASE, PACKET, REG, { ...CRON, tone: "accent" }, { ...TEAM, tone: "accent" }],
        edges: E3,
        pulses: [{ from: "cron", to: "reg", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cron", "team"],
      },
      takeaway: "**cron**도 같은 registry 검증을 지난다",
      narration: "team은 worker pool과 쓰기 범위를 묶는 실행 단위다. cron은 team을 직접 돌리지 않고 task를 만들어 같은 경로에 넣는다.",
      mentions: ["cron", "team", "registry"],
    },
    {
      label: "검증",
      title: "등록·실행·완료에서 따로 확인한다",
      subtitle: "4절 · validation",
      diagram: {
        nodes: [...BASE, PACKET, REG, CRON, TEAM, { id: "val", label: "검증 세 번", role: "등록·실행·완료", x: C[1], y: R[3], tone: "accent" }],
        edges: [...E3, { from: "team", to: "val" }],
        pulses: [{ from: "team", to: "val", kind: "request" }],
        zoom: ZOOM,
        highlight: ["val"],
      },
      takeaway: "**검증 세 번**은 서로를 대신하지 못한다",
      narration: "검증 세 번은 질문이 다르다. 명세가 온전한지, worker에게 그 범위의 권한이 있는지, 결과가 완료 조건을 넘었는지를 차례로 본다.",
      mentions: ["검증 세 번"],
    },
  ],
};
