import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 1부 4장). 1부 그림의 4장 칸 확대다: zoom.origin이 그 상자 가운데(66, 173)다.
 * 본문 대응: evaluation-metrics → classification-metrics → regression-metrics. 장면은 도입 1(target null) + 글 3.
 * 주인공 ‘자료 한 행’은 분홍 원 점. 글마다 계산용 예시가 다르며 그 값은 각 글의 가정이다.
 */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "평가 지표"], origin: { x: 66, y: 173 } } as const;
const SLOTS = [
  { id: "row", label: "자료 한 행", role: "예측을 받은 행", x: C[0], y: R[0] },
  { id: "a1", label: "행동 비용", role: "단위로 모으기", x: C[1], y: R[0] },
  { id: "a2", label: "분류 채점", role: "순위·확률·행동", x: C[1], y: R[1] },
  { id: "a3", label: "회귀 채점", role: "오차의 값", x: C[0], y: R[1] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. roles는 이 장면에서 바뀌는 칸의 말이다. */
function focus(active: number, roles: Partial<Record<number, string>> = {}) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    role: roles[i] ?? slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 분류 결과를 회귀에 넣지 않는다. 행에서 회귀로 바로 그은 선은 분류 칸을 지난다.
  const edges = active === 3
    ? []
    : SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const METRICS_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-metrics",
  tag: "4장 평가 지표",
  question: "점수는 무엇으로 고르나?",
  scenes: ([
    {
      label: "한 행",
      title: "예측이 있어도 채점법은 아직 비어 있다",
      subtitle: "세 편이 매기는 값",
      diagram: focus(0),
      takeaway: "**자료 한 행**의 틀림에 얼마를 매길지 정한다",
      narration: "자료 한 행에 예측이 붙었다면 틀림의 값을 매길 차례다. 세 편은 행동의 비용, 분류의 채점, 회귀의 채점을 차례로 본다.",
      mentions: ["자료 한 행"],
    },
    {
      label: "4.1",
      title: "지표 이름보다 내릴 결정을 먼저 적는다",
      subtitle: "4.1 · 연체 심사 예시",
      diagram: focus(1, { 0: "행동이 정해짐", 1: "놓침 20·헛경보 1" }),
      takeaway: "**행동 비용**을 결정 단위마다 모아 평균낸다",
      narration: "점수 0.73이 0.70 이상이면 수동 심사로 보낸다. 행동 비용은 놓친 쪽이 20, 잘못 부른 쪽이 1이며 같은 고객의 행은 먼저 묶는다.",
      mentions: ["행동 비용"],
    },
    {
      label: "4.2",
      title: "순위가 완벽해도 확률은 틀릴 수 있다",
      subtitle: "4.2 · 점수 .51과 .49",
      diagram: focus(2, { 0: "점수를 해석", 2: "문턱에서 행동" }),
      takeaway: "**분류 채점**은 세 질문을 서로 대신하지 않는다",
      narration: "양성이 모두 음성보다 높아도 .51을 실제 51%로 믿을 수는 없다. 분류 채점은 순서와 확률을 따로 보고, 문턱을 고른 뒤 행동을 센다.",
      mentions: ["분류 채점"],
    },
    {
      label: "4.3",
      title: "큰 오차 하나를 어떻게 셀지가 답을 바꾼다",
      subtitle: "4.3 · 배송 지연 네 건",
      diagram: focus(3, { 0: "배송 지연 시간", 3: "0분 대 25분" }),
      takeaway: "**회귀 채점**은 비용에 따라 좋은 예측이 달라진다",
      narration: "배송 네 건의 지연 시간이 [0,0,0,100]분일 때 MAE는 0분 예측을, RMSE는 25분 예측을 더 낫게 본다. 회귀 채점은 이 선택을 비용에서 정한다.",
      mentions: ["회귀 채점"],
    },
  ] satisfies ShortScene[]).map(withBranches("metrics")),
};
