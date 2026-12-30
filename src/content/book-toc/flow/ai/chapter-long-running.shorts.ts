import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 14장). 부 그림의 14장 칸(C1·R0) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-run-contract. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 390px 화면에서 40px 넘치는 문서를 고치는 요청이다.
 * 폭·버전·재시도 횟수는 그 글의 학습용 가정이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기", "실행 계약"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "40px 넘침", x: C[0], y: R[0] },
  { id: "main", label: "실행 계약", role: "끝 조건 기록", x: C[1], y: R[0] },
  { id: "out", label: "실행 기록", role: "두 폭 측정", x: C[1], y: R[1] },
  { id: "next", label: "결과 검증", role: "15장 이어가기", x: C[0], y: R[1] },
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

export const LONG_RUNNING_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-long-run",
  tag: "14장 계약",
  question: "언제 끝났다고 하나?",
  scenes: ([
    {
      label: "넘침",
      title: "화면을 고쳐 달라는 말만으로는 끝이 없다",
      subtitle: "390px에서 40px 넘침",
      diagram: focus(0),
      takeaway: "**요청 하나**에 끝을 확인할 기준이 아직 없다",
      narration: "폭 390px에서 문서가 430px라 40px 넘침이 있다(가정). 고쳐 달라는 요청 하나만으로는 언제 멈출지 정하기 어렵다.",
      mentions: ["요청 하나", "40px 넘침"],
    },
    {
      label: "계약",
      title: "끝 조건과 바꿀 범위를 작업 전에 적는다",
      subtitle: "14.1 · 실행 계약",
      diagram: focus(1, { 0: "화면 고쳐 줘", 1: "390px·1440px", 2: "두 폭과 버튼" }),
      takeaway: "**실행 계약**은 목표, 권한, 검사, 복구를 묶는다",
      narration: "실행 계약에 두 가지 완료 조건을 적는다. 폭 390px와 1440px에서 문서가 화면을 벗어나지 않고 기존 버튼도 그대로 작동해야 한다. 바꿀 파일은 하나이고 검사 재시도는 최대 2회로 둔다(가정).",
      mentions: ["실행 계약", "390px", "1440px"],
    },
    {
      label: "인계",
      title: "검사한 버전과 결과를 다음 실행에 남긴다",
      subtitle: "다음 장은 결과 검증",
      diagram: focus(3, { 0: "화면 고쳐 줘", 2: "v2 두 폭과 버튼" }),
      takeaway: "**실행 기록**이 있어야 다음 실행이 추측하지 않는다",
      narration: "같은 수정본 v2에서 문서 폭이 390px와 1440px로 나오는지, 버튼도 동작하는지 확인한다. 그 결과를 버전과 함께 실행 기록에 붙인다(가정). 통과하지 못하면 미완료로 남겨 넘긴다. 다음 장은 결과 검증이다.",
      mentions: ["실행 기록", "v2", "결과 검증"],
    },
  ] satisfies ShortScene[]).map(withBranches("long-running")),
};
