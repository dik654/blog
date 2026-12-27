// 장면 1 problem, 장면 2 objective, 장면 3 architecture, 장면 4 compression, 장면 5 domain-adaptation, 장면 6 evidence
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["4권 만들기", "임베딩 검색", "이중 인코더", "임베딩 미세 조정"], origin: { x: 222, y: 192 } } as const;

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
  id: "flow-emft-art",
  tag: "10장 더 읽기",
  question: "정답 쌍은 뭘 바꾸나?",
  scenes: [
    scene("정답 쌍", "정답 쌍이 검색 순위를 바꾼다", "1절 · 한 배치", [["이중 인코더", "10.4 본편"], ["정답 쌍", "Q1 · D1"]], "**정답 쌍**의 신호가 가중치로 들어간다", "이중 인코더에서 갈라져, 질문 Q1과 정답 문서 D1이 encoder를 바꾸는 과정을 따라간다.", ["정답 쌍", "이중 인코더", "Q1"], 1, ZOOM),
    scene("행렬", "배치가 점수 행렬을 만든다", "2절 · InfoNCE", [["이중 인코더", "10.4 본편"], ["정답 쌍", "Q1 · D1"], ["점수 행렬", "3×3 logit"]], "**점수 행렬**의 대각선이 정답이다", "정답 쌍 세 개를 교차 비교하면 3×3 점수 행렬이 나오고, 대각선 밖은 negative가 된다.", ["점수 행렬", "정답 쌍"], 2, ZOOM),
    scene("역할", "입력 역할과 가중치 공유를 가른다", "3절 · encoder 구조", [["이중 인코더", "10.4 본편"], ["정답 쌍", "Q1 · D1"], ["점수 행렬", "3×3 logit"], ["입력 역할", "query·passage"]], "**입력 역할**이 다르다고 가중치가 둘은 아니다", "질문과 문서의 입력 역할은 다르지만 encoder 가중치를 나눌지는 따로 정한다.", ["입력 역할"], 3, ZOOM),
    scene("차원", "자를 길이까지 loss로 가르친다", "4절 · Matryoshka", [["이중 인코더", "10.4 본편"], ["정답 쌍", "Q1 · D1"], ["점수 행렬", "3×3 logit"], ["입력 역할", "query·passage"], ["prefix 학습", "768 → 128"]], "**prefix 학습**은 짧은 벡터도 직접 가르친다", "768차원 벡터의 앞 128차원까지 prefix 학습으로 같은 검색 관계를 가르친다.", ["prefix 학습", "128"], 4, ZOOM),
    scene("pair", "pair가 틀리면 검색도 틀리게 배운다", "5절 · 도메인 경계", [["이중 인코더", "10.4 본편"], ["정답 쌍", "Q1 · D1"], ["점수 행렬", "3×3 logit"], ["입력 역할", "query·passage"], ["prefix 학습", "768 → 128"], ["pair 검수", "false negative"]], "**pair 검수**가 loss 감소보다 먼저다", "도메인 pair를 넣을 때는 false negative를 거르는 pair 검수가 필요하다.", ["pair 검수", "false negative"], 5, ZOOM),
    scene("근거", "어디까지 확인했는지 적는다", "6절 · 논문과 문서", [["이중 인코더", "10.4 본편"], ["정답 쌍", "Q1 · D1"], ["점수 행렬", "3×3 logit"], ["입력 역할", "query·passage"], ["prefix 학습", "768 → 128"], ["pair 검수", "false negative"], ["근거", "논문과 문서"]], "**근거**의 수치는 저자 환경의 값이다", "DPR, E5, Matryoshka 논문과 공식 문서에서 확인한 범위를 따로 적어 근거로 남긴다.", ["근거"], 6, ZOOM),
  ],
};
