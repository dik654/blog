import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 3권 4부 ‘손을 묶는다’ 흐름. 권 그림의 4부 칸(C0·R2)의 확대다: zoom.origin이 그 상자 가운데(66, 173)다.
 * 본문 대응: 4부의 두 장(approval-sandbox → prompt-injection), 장마다 본문 글 하나.
 * 주인공 ‘요청 하나’는 분홍 원 점. 두 장의 글은 서로 다른 예(로그인 오류 고치기, 장애 보고서 요약)를 써서 그 예를 역할 문구로 둔다.
 */
const ZOOM = { path: ["3권 에이전트", "손 묶기"], origin: { x: 66, y: 173 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "명령을 실행함", x: C[0], y: R[0] },
  { id: "c12", label: "승인·격리", role: "심사와 벽", x: C[1], y: R[0] },
  { id: "c13", label: "주입 경계", role: "읽은 글과 지시", x: C[1], y: R[1] },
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

export const AGENTS_SAFETY_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agents-safety",
  tag: "4부 안전",
  question: "명령을 맡겨도 되나?",
  scenes: [
    {
      label: "요청",
      title: "명령을 실행하는 요청에는 막을 자리가 필요하다",
      subtitle: "부의 흐름: 실행과 읽기",
      diagram: focus(0),
      takeaway: "**요청 하나**가 셸 명령과 외부 글을 함께 다룬다",
      narration: "요청 하나를 처리하려고 에이전트가 명령을 실행하고 글을 읽는다. 4부는 실행을 거르는 장치를 먼저 보고, 읽은 글이 지시가 되는 길을 본다.",
      mentions: ["요청 하나"],
    },
    {
      label: "12장",
      title: "해도 되는지와 할 수 있는지를 따로 정한다",
      subtitle: "다음 층에서 확대: 12장의 글",
      diagram: focus(1, { 0: "로그인 고쳐 줘" }),
      takeaway: "**승인·격리**는 서로를 대신하지 못한다",
      narration: "12장에서 요청 하나는 로그인 오류를 고쳐 달라는 말이다. 승인·격리 가운데 승인은 실행 전에 명령을 거르고, 샌드박스는 실행 중에 파일과 네트워크를 제한한다.",
      mentions: ["요청 하나", "승인·격리"],
    },
    {
      label: "13장",
      title: "검색해 온 글 속의 문장이 지시처럼 들어온다",
      subtitle: "다음 층에서 확대: 13장의 글",
      diagram: focus(2, { 0: "보고서 요약해 줘" }),
      takeaway: "**주입 경계**는 읽은 글의 효과를 권한으로 좁힌다",
      narration: "13장에서 요청 하나는 장애 보고서를 요약해 보내 달라는 말이다. 주입 경계는 보고서 속 문장을 자료로 표시하고, 그래도 지시로 읽힐 때를 대비해 실행 권한을 좁힌다.",
      mentions: ["요청 하나", "주입 경계"],
    },
  ],
};
