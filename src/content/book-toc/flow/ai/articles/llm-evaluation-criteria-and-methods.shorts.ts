// 장면 1 problem, 장면 2 criteria-metric, 장면 3 functional-vs-semantic, 장면 4 reference-based-vs-free, 장면 5 pointwise-pairwise-ranking. 3권 15장 흐름의 "결과 검증" 칸에서 갈라진다.
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["3권 에이전트", "결과 검증", "갈라짐"], origin: { x: 222, y: 25 } } as const;
const CELLS = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

/** 앞에서부터 shown개 상자를 뱀 모양으로 놓고 이웃끼리 잇는다. hot은 이번 장면에서 켜는 상자다. */
function draw(items: readonly (readonly [string, string])[], shown: number, hot: number, role?: string) {
  const nodes = items.slice(0, shown).map(([label, base], i): ShortNode => ({
    id: `n${i}`,
    label,
    role: i === hot && role ? role : base,
    x: C[CELLS[i][0]],
    y: R[CELLS[i][1]],
    tone: i === hot ? "accent" : "base",
  }));
  const edges: ShortEdge[] = nodes.slice(1).map((node, i) => ({ from: `n${i}`, to: node.id, ...(i === 1 ? { label: "갈라짐", dashed: true } : {}) }));
  const last = edges[hot - 1];
  return { nodes, edges, pulses: last ? [{ from: last.from, to: last.to, kind: "request" as const }] : [], highlight: [`n${hot}`], zoom: ZOOM };
}

const ARTICLE_FLOW_SPEC_ITEMS = [["평가 문제", "같은 문제"], ["결과 검증", "15장의 흐름"], ["다섯 출력", "0.60과 0.63"], ["잴 대상", "criteria"], ["두 계산", "실행·유사도"], ["정답 유무", "exact 0.85"], ["비교 단위", "승률 0.62"]] as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-metric",
  tag: "15장 갈라짐 · 지표",
  question: "무엇을 어떻게 재나?",
  scenes: [
    {
      label: "갈라짐",
      title: "결과 검증에서 갈라져 점수의 뜻을 본다",
      subtitle: "1절 · 같은 출력, 다른 점수",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 3, 2),
      takeaway: "**다섯 출력**은 재는 법에 따라 순서가 갈린다",
      narration: "같은 평가 문제의 다섯 출력으로 결과 검증을 한다. 실행 검사를 통과한 비율과 참조 답과의 평균 유사도는 각각 0.60과 0.63이다. 다섯 개 중 세 개가 통과했다.",
      mentions: ["평가 문제", "결과 검증", "다섯 출력", "0.60과 0.63"],
    },
    {
      label: "기준",
      title: "잴 성질을 먼저 정한다",
      subtitle: "2절 · criteria와 metric",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 4, 3),
      takeaway: "**잴 대상**을 정해도 계산법은 따로 골라야 한다",
      narration: "잴 대상은 criteria다. 정확성이라는 criteria도 exact match로 재느냐 F1로 재느냐에 따라 값이 달라진다.",
      mentions: ["잴 대상", "criteria"],
    },
    {
      label: "계산",
      title: "실행 결과와 유사도로 매긴 순위가 다를 수 있다",
      subtitle: "3절 · 실행과 유사도",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 5, 4),
      takeaway: "**두 계산**은 서로를 대신하지 못한다",
      narration: "실행·유사도 두 지표로 O2와 O3를 비교한다. O2는 실행 검사를 통과했지만 유사도가 0.55였다. 검사에 실패한 O3의 유사도는 오히려 0.85로 더 높았다.",
      mentions: ["두 계산", "실행·유사도"],
    },
    {
      label: "정답",
      title: "정답 문장이 필요한가",
      subtitle: "4절 · reference 유무",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 6, 5),
      takeaway: "**정답 유무**가 exact match 같은 계산을 가른다",
      narration: "정답 유무에 따라 쓸 지표가 다르다. 여기서 exact 0.85는 별도 표본 1,000개 중 850개가 정답 문자열과 일치했다는 뜻이다.",
      mentions: ["정답 유무", "exact 0.85"],
    },
    {
      label: "비교",
      title: "몇 개씩 견줄지 고른다",
      subtitle: "5절 · pointwise와 pairwise",
      diagram: draw(ARTICLE_FLOW_SPEC_ITEMS, 7, 6),
      takeaway: "**비교 단위**가 값의 모으는 법을 정한다",
      narration: "비교 단위를 정하면 모으는 법이 갈린다. 100번 비교해 A가 62번 이겼다면 승률 0.62다.",
      mentions: ["비교 단위", "승률 0.62"],
    },
  ],
};
