// 장면 1 overview, 장면 2 analyzer-output, 장면 3 tf-idf, 장면 4 inverted-index-posting-list, 장면 5 bm25-saturation-and-length-norm, 장면 6 lucene-source, 장면 7 failure-boundary, 장면 8 evidence, 장면 9 prediction-questions
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "임베딩 검색", "이중 인코더", "단어 색인"], origin: { x: 222, y: 192 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

/** 상자를 차례로 잇는다. active번째 상자가 이번 장면의 주인공이다. 상자가 둘뿐인 장면은 키를 키워 무대를 채운다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], active = boxes.length - 1, zoom?: ShortZoom) {
  const nodes: ShortNode[] = boxes.map(([name, role], i) => ({ id: `n${i}`, label: name, role, x: SLOTS[i].x, y: SLOTS[i].y, h: boxes.length <= 2 ? 90 : undefined, tone: i === active ? "accent" : "base" }));
  const edges = boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const pulses = active > 0 ? [{ ...edges[active - 1], kind: "request" as const }] : [];
  return { label, title, subtitle, diagram: { nodes, edges, pulses, zoom, highlight: [`n${active}`] }, takeaway, narration, mentions };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-bm25-art",
  tag: "10장 더 읽기",
  question: "같은 단어로 어떻게?",
  scenes: [
    scene("검색어", "검색어 하나로 먼저 거른다", "1절 · 후보와 순서", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"]], "**q-18**은 문서를 다 읽지 않고 찾는다", "이중 인코더의 문서 찾기에서 갈라져, 검색어 q-18 ‘충전 오류’를 단어로 찾는 길을 따라간다.", ["q-18", "이중 인코더", "충전 오류"], 1, ZOOM),
    scene("token", "색인과 질의를 같은 규칙으로 자른다", "2절 · analyzer", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"]], "**token**이 같아야 서로 만난다", "q-18은 analyzer를 지나 token 두 개, 충전과 오류가 된다. 설명용 가정이다.", ["token", "q-18", "충전"], 2, ZOOM),
    scene("TF-IDF", "반복 횟수에 희귀도를 곱한다", "3절 · TF와 IDF", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"], ["TF-IDF", "D1 1.2164"]], "**TF-IDF**는 반복을 그대로 키운다", "두 단어의 IDF는 모두 ln(3/2)로 약 0.4055다. D1에서는 충전이 두 번, 오류가 한 번 나온다. 반올림 전의 값에 3을 곱한 TF-IDF 점수는 1.2164다.", ["TF-IDF", "1.2164"], 3, ZOOM),
    scene("posting", "목록 두 개를 합쳐 후보를 만든다", "4절 · inverted index", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"], ["TF-IDF", "D1 1.2164"], ["후보", "D1 · D3"]], "**후보**는 D1과 D3뿐이다", "충전과 오류의 posting list를 합치면 후보는 D1과 D3이고 D2는 빠진다.", ["후보", "충전"], 4, ZOOM),
    scene("BM25", "반복을 누르고 긴 문서를 보정한다", "5절 · BM25", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"], ["TF-IDF", "D1 1.2164"], ["후보", "D1 · D3"], ["BM25", "0.5539 1위"]], "**BM25**는 D1을 0.5539로 앞에 둔다", "두 후보를 BM25로 채점하면 D1이 0.5539, D3이 0.3547이다.", ["BM25", "0.5539"], 5, ZOOM),
    scene("소스", "Lucene 소스가 같은 통계를 읽는다", "6절 · BM25Similarity", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"], ["TF-IDF", "D1 1.2164"], ["후보", "D1 · D3"], ["BM25", "0.5539 1위"], ["Lucene 코드", "k1 1.2 b .75"]], "**Lucene 코드**의 기본값은 k1 1.2, b 0.75다", "Lucene 코드는 DF, 평균 길이, TF 순서로 통계를 읽어 같은 점수를 만든다.", ["Lucene 코드"], 6, ZOOM),
    scene("경계", "같은 token이 없으면 후보가 못 된다", "7절 · 실패 경계", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"], ["TF-IDF", "D1 1.2164"], ["후보", "D1 · D3"], ["BM25", "0.5539 1위"], ["Lucene 코드", "k1 1.2 b .75"], ["빠지는 문서", "공통 token 0"]], "**빠지는 문서**는 점수를 받지 못한다", "뜻이 가까워도 공통 token이 없으면 빠지는 문서가 된다.", ["빠지는 문서", "token"], 7, ZOOM),
    scene("근거", "설명용 값과 확인한 소스를 가른다", "8절 · 확인 범위", [["이중 인코더", "10.4 본편"], ["q-18", "충전 오류"], ["token", "충전 · 오류"], ["TF-IDF", "D1 1.2164"], ["후보", "D1 · D3"], ["BM25", "0.5539 1위"], ["Lucene 코드", "k1 1.2 b .75"], ["빠지는 문서", "값은 가정"]], "**BM25** 식은 논문과 코드로 확인했다", "세 문서와 점수의 값은 가정이고, 식과 기본값은 논문과 Lucene 소스로 확인했다.", ["BM25", "가정"], 5, ZOOM),
  ],
};
