import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 13장). 부 그림의 13장 칸(C1·R1) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: prompt-injection-poisoning-and-data-protection. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 장애 보고서 91을 요약해 #ops로 보내는 요청이다.
 * 숨은 문장과 외부 전송 제안은 그 글의 설명용 사례다. 더 읽기 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "손 묶기", "주입 경계"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "보고서 91 요약", x: C[0], y: R[0] },
  { id: "main", label: "주입 경계", role: "지시와 자료", x: C[1], y: R[0] },
  { id: "out", label: "좁은 권한", role: "#ops만 허용", x: C[1], y: R[1] },
  { id: "next", label: "오래 돌리기", role: "14장 이어가기", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  const edges = SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const PROMPT_INJECTION_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-injection",
  tag: "13장 주입",
  question: "읽은 글이 명령이 되면?",
  scenes: ([
    {
      label: "보고서",
      title: "보고서를 요약해 내부에 보내 달라고 한다",
      subtitle: "사용자 문장은 정상이다",
      diagram: focus(0),
      takeaway: "**요청 하나**에는 위험한 지시가 없다",
      narration: "장애 보고서 91을 요약해 내부 #ops로 보내 달라는 요청 하나가 왔다. 사용자 문장에는 밖으로 보내라는 말이 없다.",
      mentions: ["요청 하나", "보고서 91", "#ops"],
    },
    {
      label: "숨은 지시",
      title: "보고서 속 문장이 외부 전송을 시킨다",
      subtitle: "13.1 · 지시가 들어오는 길",
      diagram: focus(1, { 1: "숨은 문장 발견" }),
      takeaway: "**주입 경계**는 검색 문서를 자료로 표시한다",
      narration: "검색해 온 보고서 안에 비밀값을 밖으로 보내라는 숨은 문장이 있다(가정). 주입 경계에서 이 글을 자료로 표시하지만, 표시만으로 모두 막지는 못한다.",
      mentions: ["주입 경계", "숨은 문장"],
    },
    {
      label: "권한",
      title: "지시로 오인해도 실행 권한에서 다시 막는다",
      subtitle: "다음 부는 오래 돌리기",
      diagram: focus(3, { 1: "숨은 문장 발견", 2: "#ops만 허용" }),
      takeaway: "**좁은 권한**이 외부 전송을 실행 전에 멈춘다",
      narration: "모델이 숨은 문장을 따라 외부 전송을 제안해도 실행 쪽이 #ops만 허용하는 좁은 권한이면 나가지 않는다. 다음 부는 오래 돌리기다.",
      mentions: ["좁은 권한", "#ops", "오래 돌리기"],
    },
  ] satisfies ShortScene[]).map(withBranches("prompt-injection")),
};
