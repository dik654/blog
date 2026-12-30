// 장면 1 overview, 장면 2 judgment-boundary, 장면 3 ndcg, 장면 4 query-population
// 글 머리 큰 그림: ai/ranking-metrics(4권 1부 4장 곁가지). 장 그림의 "행동 비용" 칸(평가 계약)에서 갈라진다. 구체물은 검색 한 번이고 숫자는 글의 설명용 값이다.
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "평가 지표", "행동 비용", "목록 채점"], origin: { x: 222, y: 25 } } as const;

type Box = readonly [label: string, role: string];

/** 주인공에서 시작해 이번 절에서 생기는 두 상자로 이어진다. */
function scene(label: string, title: string, subtitle: string, hero: string, first: Box, second: Box, takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "req", label: "검색 한 번", role: hero, x: C[0], y: R[0], tone: "accent" },
    { id: "s1", label: first[0], role: first[1], x: C[1], y: R[0], tone: "base" },
    { id: "s2", label: second[0], role: second[1], x: C[1], y: R[1], tone: "accent" },
  ];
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
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-rank-art",
  tag: "4.1 더 읽기",
  question: "검색 결과의 순서를 어떻게 채점할까?",
  scenes: [
    scene("갈라짐", "검색 목록은 한 덩어리로 채점한다", "1절 · 평가 계약에서", "A·B·C", ["평가 계약", "행동과 단위"], ["목록 하나", "k=3"], "**목록 하나**가 평가 단위다", "검색 한 번은 평가 계약에서 갈라져, 관련도 3·0·2가 붙은 목록 하나로 채점한다.", ["평가 계약", "목록 하나"]),
    scene("판정", "미판정 D를 0점이라 하지 않는다", "2절 · 판정 집합", "D·A·C", ["미판정 D", "관련도 모름"], ["추가 판정", "D = 3"], "**추가 판정**으로 판정 집합부터 확정한다", "검색 한 번에 새로 올라온 미판정 D는 추가 판정 뒤에 채점한다.", ["미판정 D", "추가 판정"]),
    scene("NDCG", "관련도와 위치를 한 점수로", "3절 · DCG ÷ IDCG", "D=3 판정 뒤", ["기존 A·B·C", "0.658"], ["후보 D·A·C", "1.000"], "**후보 D·A·C**가 이상적 순서와 같다", "검색 한 번의 NDCG@3은 기존 A·B·C가 0.658, 후보 D·A·C가 1.000이다.", ["기존 A·B·C", "후보 D·A·C"]),
    scene("집계", "어느 사용자 집단으로 합치나", "4절 · 두 평균", "질의 둘", ["종류별 평균", "기존이 높음"], ["횟수별 평균", "후보가 높음"], "**횟수별 평균**과 종류별 평균의 승자가 다르다", "검색 한 번씩의 점수를 종류별 평균으로 합치면 기존이, 횟수별 평균이면 후보가 앞선다.", ["종류별 평균", "횟수별 평균"]),
  ],
};
