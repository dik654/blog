import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";
import { withBranches } from "./chapter-branches.ts";

/**
 * 장 흐름(4권 8장). 부 그림의 8장 칸 확대이고, 장면은 도입 1(target null) + 본문 글 4편이다.
 * 본문 대응: gradient-boosting → xgboost-tree-objective → lightgbm-efficient-trees → tabular-deep-learning.
 * 주인공 ‘표 데이터’는 분홍 원 점이고 이 장에서는 표 한 줄의 모습이다. 더 읽기·사례 글은 주 흐름에 넣지 않는다.
 */
const ZOOM = { path: ["4권 만들기", "과제별 모델", "표 데이터"], origin: { x: 222, y: 25 } } as const;
const SLOTS = [
  { id: "req", label: "표 데이터", role: "표 한 줄", x: C[0], y: R[0] },
  { id: "a1", label: "부스팅", role: "틀린 만큼 더함", x: C[1], y: R[0] },
  { id: "a2", label: "XGBoost", role: "G·H로 분할", x: C[1], y: R[1] },
  { id: "a3", label: "LightGBM", role: "덜 보고 분할", x: C[0], y: R[1] },
  { id: "a4", label: "표 딥러닝", role: "행을 벡터로", x: C[0], y: R[2] },
] as const;

/** active번째 칸을 켠다(0은 출발점). 지나온 칸은 base, 남은 칸은 muted이고 선은 켜진 칸까지만 잇는다. example은 이 글에서 다룰 대상과 시작값이다. */
function focus(active: number, example?: readonly [label: string, role: string]) {
  const nodes = SLOTS.map((slot, i): ShortNode => ({
    ...slot,
    label: i === 0 && example ? example[0] : slot.label,
    role: i === 0 && example ? example[1] : slot.role,
    tone: i === active ? "accent" : i < active ? "base" : "muted",
  }));
  // 고객 한 줄을 신경망에 넣는 예는 앞서 LightGBM이 고른 분할에서 출발하지 않는다.
  const edges = active === 4
    ? []
    : SLOTS.slice(1, active + 1).map((slot, i) => ({ from: SLOTS[i].id, to: slot.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [SLOTS[active].id] };
}

export const TABULAR_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-tabular",
  tag: "8장 표 데이터",
  question: "표는 어떻게 맞히나?",
  scenes: ([
    {
      label: "표",
      title: "열마다 뜻이 다른 표 한 줄이 들어온다",
      subtitle: "트리에서 신경망까지",
      diagram: focus(0),
      takeaway: "**표 데이터**는 열마다 뜻과 단위가 다르다",
      narration: "표 한 줄에 담긴 값을 보자. 열마다 뜻과 단위가 달라 옆에 놓인 값끼리 묶어 읽기는 어렵다. 먼저 나무를 더해 예측을 고친다.",
      mentions: ["표 데이터", "표 한 줄"],
    },
    {
      label: "8.1",
      title: "새 나무가 틀린 만큼을 조금씩 메운다",
      subtitle: "8.1 · 잔차를 더하는 방법",
      diagram: focus(1, ["집값 예측", "55㎡ 집 4억"]),
      takeaway: "**부스팅**은 지금 예측에 작은 나무를 더한다",
      narration: "집값을 4억 원으로 예측했고 새 나무가 2.4억 원을 냈다고 가정하자. 부스팅은 이 값에 학습률 0.2를 곱한 0.48억 원을 더해 예측을 4.48억 원으로 고친다.",
      mentions: ["부스팅"],
    },
    {
      label: "8.2",
      title: "기울기와 곡률의 합으로 나눌 곳을 고른다",
      subtitle: "8.2 · 잎과 분할의 점수",
      diagram: focus(2, ["행별 통계", "기울기 g·곡률 h"]),
      takeaway: "**XGBoost**는 G·H 합으로 분할의 이득을 잰다",
      narration: "XGBoost는 잎마다 기울기와 곡률을 더해 G와 H로 잎 값을 구한다. 두 자식 점수의 합에서 부모 점수를 뺀 뒤 그 차이의 절반이 분할 비용을 넘는지 살핀다.",
      mentions: ["XGBoost", "G·H"],
    },
    {
      label: "8.3",
      title: "행과 열을 줄여 같은 분할을 싸게 찾는다",
      subtitle: "8.3 · 비용을 줄이는 세 선택",
      diagram: focus(3, ["학습 표", "행 10,000개"]),
      takeaway: "**LightGBM**은 보는 행과 열을 줄인다",
      narration: "행이 1만 개면 분할을 찾는 값도 커진다. LightGBM은 기울기가 큰 행을 남기고 나머지는 일부만 뽑으며, 함께 켜지지 않는 열은 묶는다.",
      mentions: ["LightGBM"],
    },
    {
      label: "8.4",
      title: "신경망은 행을 어떤 벡터로 바꿀지 정한다",
      subtitle: "8.4 · TabNet과 FT-Transformer",
      diagram: focus(4, ["고객 기록", "고객 한 줄"]),
      takeaway: "**표 딥러닝**은 더 배울 구조가 있을 때 고른다",
      narration: "고객 한 줄의 나이와 지역, 결제액을 신경망이 읽으려면 값을 벡터로 바꿔야 한다. 표 딥러닝은 행 수만 보고 고르지 않고 부스팅과 같은 조건에서 견준다.",
      mentions: ["표 딥러닝"],
    },
  ] satisfies ShortScene[]).map(withBranches("tabular")),
};
