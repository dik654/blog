import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/ranking-metrics의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 검색 한 번이고, 숫자는 본문의 설명용 값이다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
] as const;

/** 주인공에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, hero: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [{ id: "row", label: "검색 한 번", role: hero, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const RANK_LIST: ShortExplainerSpec = {
  id: "rank-list",
  tag: "1절 평가 단위",
  question: "무엇을 먼저 고정하나?",
  scenes: [
    scene("검색어", "검색어 하나가 평가 단위다", "1절 · 요청", "야간 소아과", [["검색어", "서울 야간 소아과"]], "**검색어** 하나를 시험지 한 장으로 본다", "검색 한 번의 검색어는 서울 야간 소아과다.", ["검색어"]),
    scene("목록", "순서 있는 결과 세 개와 관련도", "1절 · 목록", "A·B·C", [["검색어", "서울 야간 소아과"], ["관련도", "3·0·2"]], "**관련도**는 결과마다 붙인 판정값이다", "검색 한 번의 결과 A·B·C에 관련도 3·0·2를 붙인다.", ["관련도"]),
    scene("깊이", "사용자가 보는 칸까지 평가한다", "1절 · 깊이", "세 칸", [["검색어", "서울 야간 소아과"], ["관련도", "3·0·2"], ["깊이 k=3", "처음 세 결과"]], "**깊이 k=3**이 평가 범위다", "검색 한 번에서 처음 세 결과를 보므로 깊이 k=3이다.", ["깊이 k=3"]),
    scene("질문", "같은 목록에 다른 질문을 던진다", "1절 · 지표", "같은 목록", [["검색어", "서울 야간 소아과"], ["관련도", "3·0·2"], ["깊이 k=3", "처음 세 결과"], ["RR · Recall", "첫 정답 · 회수"]], "**RR · Recall**은 서로 다른 것을 묻는다", "검색 한 번의 목록에 RR · Recall은 첫 정답 위치와 회수를 각각 묻는다.", ["RR · Recall"]),
  ],
};

export const RANK_NDCG: ShortExplainerSpec = {
  id: "rank-ndcg",
  tag: "3절 NDCG",
  question: "순서를 점수로 바꾸면?",
  scenes: [
    scene("이득", "관련도 r을 2ʳ−1 이득으로 바꾼다", "3절 · 이득", "3·3·2", [["이득 2ʳ−1", "7·7·3"]], "**이득 2ʳ−1**로 높은 관련도를 키운다", "검색 한 번의 관련도 3·3·2는 이득 2ʳ−1로 7·7·3이 된다.", ["이득 2ʳ−1"]),
    scene("할인", "아래 위치일수록 로그로 깎는다", "3절 · 위치", "위치 1·2·3", [["이득 2ʳ−1", "7·7·3"], ["위치 할인", "log₂(j+1)"]], "**위치 할인**을 곱해 더하면 DCG다", "검색 한 번의 이득에 위치 할인을 곱해 더하면 DCG가 된다.", ["위치 할인"]),
    scene("정규화", "이상적 DCG로 나눈다", "3절 · IDCG", "12.917", [["이득 2ʳ−1", "7·7·3"], ["위치 할인", "log₂(j+1)"], ["NDCG", "DCG ÷ IDCG"]], "**NDCG**는 최고 순서와의 비다", "검색 한 번의 DCG를 이상적 DCG 12.917로 나누면 NDCG다.", ["NDCG"]),
    scene("반례", "이득 변환과 k가 승자를 바꾼다", "3절 · 주의", "X와 Y", [["이득 2ʳ−1", "7·7·3"], ["위치 할인", "log₂(j+1)"], ["NDCG", "DCG ÷ IDCG"], ["승자 바뀜", "이득 · k"]], "식과 k에 따라 **승자 바뀜**이 생긴다", "검색 한 번의 두 목록 X와 Y는 이득 변환이나 k에 따라 승자 바뀜이 생긴다.", ["승자 바뀜"]),
  ],
};
