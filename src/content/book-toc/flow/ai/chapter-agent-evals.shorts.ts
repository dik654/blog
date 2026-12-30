import type { ShortExplainerSpec, ShortScene, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(3권 15장). 부 그림의 15장 칸(C1·R1) 확대이고, 장면은 도입 1 + 글 1 + 넘김 1이다(맨 앞·맨 뒤는 target null).
 * 본문 대응: agent-verification. 주인공 ‘요청 하나’는 분홍 원 점이고 글의 구체물은 검사 27개 가운데 26개만 통과한 코드 수정이다.
 * 검사 수는 그 글의 학습용 가정이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["3권 에이전트", "오래 돌리기", "결과 검증"], origin: { x: 222, y: 99 } } as const;
const SLOTS = [
  { id: "req", label: "요청 하나", role: "코드 고쳐 줘", x: C[0], y: R[0] },
  { id: "main", label: "결과 검증", role: "필수 조건", x: C[1], y: R[0] },
  { id: "out", label: "통과 판정", role: "모두 통과해야", x: C[1], y: R[1] },
  { id: "next", label: "실패 복구", role: "16장 이어가기", x: C[0], y: R[1] },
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

export const AGENT_EVALS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-agent-evals",
  tag: "15장 검증",
  question: "다 됐다는 말을 믿나?",
  scenes: ([
    {
      label: "말",
      title: "다 고쳤다는 답과 실제 성공은 다르다",
      subtitle: "27개 중 1개 실패",
      diagram: focus(0, { 0: "26/27 통과" }),
      takeaway: "**요청 하나**의 결과에 실패한 검사가 남아 있다",
      narration: "코드를 고쳐 달라는 요청 하나를 처리한 뒤 검사 27개 중 26개만 통과해 26/27이다(가정). 다 됐다는 답이 나와도 성공이라고 할 수 없다.",
      mentions: ["요청 하나", "26/27"],
    },
    {
      label: "검증",
      title: "결과, 경로, 실제 변경, 비용을 따로 본다",
      subtitle: "15.1 · 결과 검증",
      diagram: focus(1, { 1: "네 조건 따로" }),
      takeaway: "**결과 검증**은 좋은 점수로 필수 실패를 덮지 않는다",
      narration: "결과 검증은 산출물과 실행 경로, 바깥에 남은 변경, 예산을 네 조건으로 나눠 확인한다. 하나라도 0이면 통과가 아니다.",
      mentions: ["결과 검증", "네 조건"],
    },
    {
      label: "판정",
      title: "코드를 고쳐 27개 검사를 모두 통과해도 세 조건이 더 남는다",
      subtitle: "다음 장은 실패 복구",
      diagram: focus(3, { 0: "26/27 통과", 1: "코드 수정 뒤 재검", 2: "27/27과 세 조건" }),
      takeaway: "**통과 판정**에는 검사한 범위가 따라붙는다",
      narration: "실패한 곳의 코드를 고친 뒤 같은 검사를 다시 돌려 27/27을 얻는다. 실행 경로와 외부 변경, 예산까지 확인해 세 조건을 모두 만족해야 통과 판정을 낸다(가정). 실패가 반복되면 다음 장의 실패 복구로 간다.",
      mentions: ["통과 판정", "실패 복구", "27/27"],
    },
  ] satisfies ShortScene[]).map(withBranches("agent-evals")),
};
