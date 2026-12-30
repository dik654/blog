// 장면 1 overview, 장면 2 residual-penalty, 장면 3 bayes-act, 장면 4 interval
// 글 머리 큰 그림: ai/regression-metrics(4권 1부 4장 3편). 장 그림의 "회귀 채점" 칸을 확대한다. 숫자는 모두 글의 가정 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "자료에서 모델", "평가 지표", "회귀 채점"], origin: { x: 66, y: 173 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Box = readonly [label: string, role: string];

/** 주인공(req)에서 시작해 이번 절에서 생기는 두 상자로 이어진다. */
function scene(label: string, title: string, subtitle: string, reqRole: string, first: Box, second: Box, takeaway: string, narration: string) {
  const nodes: ShortNode[] = [
    { id: "req", label: "자료 한 행", role: reqRole, x: C[0], y: R[0], tone: "accent" },
    { id: "s1", label: first[0], role: first[1], x: C[1], y: R[0], tone: "base" },
    { id: "s2", label: second[0], role: second[1], x: C[1], y: R[1], tone: "accent" },
  ];
  const text = norm(takeaway + narration);
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges: [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }],
      pulses: [{ from: "s1", to: "s2", kind: "payload" as const }],
      zoom: ZOOM,
      highlight: ["s2"],
    },
    takeaway,
    narration,
    mentions: nodes.map((node) => node.label).filter((name) => text.includes(norm(name))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-reg-metric",
  tag: "4.3 회귀 채점",
  question: "큰 오차는 얼마나 아플까?",
  scenes: [
    scene("개요", "같은 배송 네 건에서 승자가 갈린다", "1절 · 0·0·0·100분", "늦은 배송 100분", ["예측 0분", "MAE 25"], ["예측 25분", "RMSE 43.30"], "**예측 0분**과 **예측 25분**의 승자가 갈린다", "배송 네 건 가운데 하나가 100분 늦었다. MAE는 예측 0분을, RMSE는 예측 25분을 낫게 본다."),
    scene("잔차", "잔차에 절댓값과 제곱 비용을 붙인다", "2절 · 100 대 10,000", "잔차 +100분", ["절댓값", "비용 100"], ["제곱", "비용 10,000"], "**절댓값**과 **제곱**은 같은 잔차에 다른 값", "자료 한 행의 100분 잔차는 절댓값 비용 100, 제곱 비용 10,000이 된다."),
    scene("중심", "비용마다 가장 낮은 예측 자리가 다르다", "3절 · 중앙값과 평균", "예측할 행", ["중앙값", "0분"], ["평균", "25분"], "**중앙값** 0분, **평균** 25분", "네 행의 비용 합은 오차의 크기를 더하면 중앙값에서, 오차를 키워 더하면 평균에서 가장 작다."),
    scene("구간", "실제값을 충분히 담는 구간끼리 폭을 비교한다", "4절 · 75%와 100%", "구간에 드는 행", ["포함률", "3/4와 4/4"], ["폭", "30분과 100분"], "**포함률** 목표가 90%라면 이 네 건에서는 **폭**이 100분인 구간만 통과한다", "자료 한 행마다 실제값이 구간에 드는지 표시한다. 네 건 중 [0,30]에는 세 건이 들어가 포함률이 75%이고 [0,100]에는 네 건이 모두 들어가 100%다. 목표를 채운 후보가 여럿이면 폭이 좁은 쪽을 고른다."),
  ],
};
