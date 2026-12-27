import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/sequence-modeling-tabular의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 숫자와 날짜는 해당 절 본문과 그림의 설명용 예다.
 */
type Box = readonly [label: string, role: string];
/** 상자 여섯 자리. 첫 장면부터 두 줄을 쓰도록 둘째 상자를 아랫줄에 둔다. */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
] as const;

function diagram(boxes: readonly Box[], added: number) {
  const nodes: ShortNode[] = boxes.map(([label, role], i) => ({ id: `n${i}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i >= boxes.length - added ? "accent" : "base" }));
  const edges = boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: nodes.slice(-added).map((node) => node.id) };
}

/* 2절 encoding */
const T: readonly Box[] = [["cart 사건", "vector z₂"], ["종류", "embedding"], ["수치", "projection"], ["순번", "두 번째, p₂"], ["간격", "view 뒤 16분"], ["PAD와 자르기", "mask와 길이"]];

export const SMT_ENCODING: ShortExplainerSpec = {
  id: "smt-encode",
  tag: "2절 token",
  question: "사건을 어떻게 적나?",
  scenes: [
    { label: "종류", title: "행동 이름은 embedding을 찾아온다", subtitle: "view·cart·purchase", diagram: diagram(T.slice(0, 2), 2), takeaway: "**cart 사건**의 **종류**는 조회로 얻는다", narration: "cart 사건 하나를 따라간다. 종류는 embedding에서 찾고 모든 신호를 같은 폭 d에 맞춘다.", mentions: ["cart 사건", "종류"] },
    { label: "수치", title: "금액 같은 값은 projection한다", subtitle: "단위와 결측 규칙", diagram: diagram(T.slice(0, 3), 1), takeaway: "**수치**는 같은 폭으로 옮겨 더한다", narration: "amount나 duration 같은 수치는 projection으로 같은 hidden 폭에 맞춘다. 단위와 결측 규칙이 함께 필요하다.", mentions: ["수치", "projection"] },
    { label: "두 시간", title: "몇 번째인지와 얼마나 지났는지는 다르다", subtitle: "p와 Δt", diagram: diagram(T.slice(0, 5), 2), takeaway: "**순번**과 **간격**은 서로를 대신하지 못한다", narration: "cart는 두 번째 사건이고 직전 view에서 16분이 지났다. 순번과 간격을 따로 더해 token z₂를 만든다.", mentions: ["순번", "간격", "z₂"] },
    { label: "길이", title: "길이를 맞추고 넘치면 정책으로 자른다", subtitle: "잘린 것은 복구 안 됨", diagram: diagram(T, 1), takeaway: "**PAD와 자르기**는 tensor 모양 이상의 정책이다", narration: "짧은 sequence에는 PAD를 붙여 mask로 빼고, 긴 history는 잘라야 한다. PAD와 자르기 규칙은 무엇을 버리는지까지 정한다.", mentions: ["PAD와 자르기"] },
  ],
};

/* 3절 aggregation */
const A: readonly Box[] = [["ABACA", "길이 5"], ["사건 횟수", "A3 B1 C1"], ["이웃 쌍", "AB BA AC CA"], ["P(B|A)", "α=0이면 1/2"], ["ACABA", "같은 요약"], ["나란히 비교", "같은 cutoff"]];

export const SMT_SUMMARY: ShortExplainerSpec = {
  id: "smt-summary",
  tag: "3절 flat 요약",
  question: "무엇이 남나?",
  scenes: [
    { label: "횟수", title: "횟수만 세면 순서는 사라진다", subtitle: "고정 길이 특성", diagram: diagram(A.slice(0, 2), 2), takeaway: "**사건 횟수**는 순서를 버린 압축이다", narration: "ABACA를 사건 횟수로만 적으면 A 3번, B 1번, C 1번이다. 빠르게 GBDT 기준선을 세울 수 있지만 순서는 남지 않는다.", mentions: ["ABACA", "사건 횟수"] },
    { label: "이웃", title: "바로 이웃한 두 개의 순서는 남긴다", subtitle: "bigram", diagram: diagram(A.slice(0, 3), 1), takeaway: "**이웃 쌍**은 한 단계의 순서를 지킨다", narration: "이웃 쌍을 세면 AB, BA, AC, CA가 한 번씩 나온다. 전체 횟수만으로는 안 보이던 짧은 순서다.", mentions: ["이웃 쌍"] },
    { label: "비율", title: "A 다음에 B가 올 비율로 바꾼다", subtitle: "α=1이면 0.4", diagram: diagram(A.slice(0, 4), 1), takeaway: "**P(B|A)**는 α에 따라 1/2 또는 0.4다", narration: "A에서 나간 전이는 둘이고 그중 B가 하나라 P(B|A)는 1/2이다. α=1, 사건 종류 3개라는 가정에서는 0.4가 된다.", mentions: ["P(B|A)"] },
    { label: "충돌", title: "다른 경로가 같은 표가 된다", subtitle: "summary collision", diagram: diagram(A.slice(0, 5), 1), takeaway: "**ABACA**와 **ACABA**는 요약으로 구분되지 않는다", narration: "ACABA는 사건 횟수도 이웃 전이도 ABACA와 같다. B를 거친 뒤 C로 갔는지 묻는 target에는 문제가 된다.", mentions: ["ACABA", "ABACA", "사건 횟수"], textOnly: [] },
    { label: "비교", title: "같은 조건에서 세 갈래를 나란히 둔다", subtitle: "gain이 나는 slice", diagram: diagram(A, 1), takeaway: "**나란히 비교**해 순서의 이득을 확인한다", narration: "recency·count GBDT, 순서를 아는 flat model, sequence model을 같은 cutoff와 split에서 나란히 비교한다.", mentions: ["나란히 비교", "cutoff"] },
  ],
};

/* 4절 transformer */
const M: readonly Box[] = [["과거 사건", "cutoff 전"], ["PAD mask", "항상 가림"], ["causal mask", "오른쪽 가림"], ["pooling", "하나로 모음"], ["순서 섞기", "Δ 순서 확인"], ["비용 예산", "길이와 지연"]];

export const SMT_MASK: ShortExplainerSpec = {
  id: "smt-mask",
  tag: "4절 attention",
  question: "어디까지 읽나?",
  scenes: [
    { label: "PAD", title: "한 번 묻는 예측은 과거끼리 다 읽는다", subtitle: "PAD만 가림", diagram: diagram(M.slice(0, 2), 2), takeaway: "**과거 사건**은 서로 읽고 **PAD mask**로 빈칸을 뺀다", narration: "24시간 안의 구매를 한 번 묻는다면 과거 사건끼리 양방향으로 읽어도 누출이 아니다. PAD mask와 cutoff 뒤 제외는 언제나 필요하다.", mentions: ["과거 사건", "PAD mask", "cutoff"] },
    { label: "causal", title: "다음 사건 맞히기는 미래를 가린다", subtitle: "k ≤ q", diagram: diagram(M.slice(0, 3), 1), takeaway: "**causal mask**는 현재 오른쪽을 가린다", narration: "위치마다 다음 사건을 맞히는 목적이면 causal mask로 현재보다 오른쪽 token을 가린다.", mentions: ["causal mask"] },
    { label: "모으기", title: "여러 상태를 sample 표현 하나로 모은다", subtitle: "CLS·mean·last", diagram: diagram(M.slice(0, 4), 1), takeaway: "**pooling**의 평균은 유효 길이 L로 나눈다", narration: "미래 label 하나를 맞히려면 pooling이 필요하다. masked mean은 PAD를 지우고 tensor 길이 T가 아니라 유효 길이 L로 나눈다.", mentions: ["pooling"] },
    { label: "섞기", title: "순서만 섞어 성능 감소를 잰다", subtitle: "Δ = 원래 − 섞음", diagram: diagram(M.slice(0, 5), 1), takeaway: "**순서 섞기**로 순서에 기댄 정도를 본다", narration: "사건 구성과 길이는 두고 순서 섞기만 한다. 감소가 0에 가까우면 순서 대신 횟수나 embedding만 썼을 수 있다.", mentions: ["순서 섞기"] },
    { label: "비용", title: "길어질수록 attention 비용이 빨리 는다", subtitle: "latency budget", diagram: diagram(M, 1), takeaway: "**비용 예산** 안에서 길이를 정한다", narration: "max length, batch, hidden 폭은 latency 비용 예산 안에서 함께 비교한다. ensemble은 오차가 실제로 다를 때만 검토한다.", mentions: ["비용 예산"] },
  ],
};
