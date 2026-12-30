import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 3개(additive·multiplicative·self-attention 절). overview 절은 AttentionPipelineViz가 h2 바로 아래에 있다.
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 형식이다.
 * 값은 모두 본문에 있는 것이다: 성분 평균 0·분산 1·독립 가정의 Var(qᵀk)=dₖ와 √dₖ 나눗셈, n×n 점수표.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
] as const;

type Item = readonly [label: string, role: string, tone?: ShortNode["tone"]];
/** [상자 수, 버튼 이름, 제목, 부제, 결론, 설명] */
type Beat = readonly [use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string];

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

function head(tag: string, question: string, items: readonly Item[], beats: readonly Beat[]): Omit<ShortExplainerSpec, "id"> {
  let before = 0;
  return {
    tag,
    question,
    scenes: beats.map(([use, label, title, subtitle, takeaway, narration]) => {
      const nodes: ShortNode[] = items.slice(0, use).map(([l, role, tone], i) => ({
        id: `n${i}`,
        label: l,
        role,
        x: SLOTS[i].x,
        y: SLOTS[i].y,
        tone: tone ?? (i === use - 1 ? "accent" : "base"),
      }));
      const diagram: ShortDiagram = {
        nodes,
        edges: nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` })),
        pulses: [{ from: `n${use - 2}`, to: `n${use - 1}`, kind: "payload" }],
        highlight: nodes.slice(before).map((n) => n.id),
      };
      before = use;
      const text = norm(takeaway + narration);
      return {
        label,
        title,
        subtitle,
        diagram,
        takeaway,
        narration,
        mentions: nodes.slice(use > 2 ? use - 2 : 0).map((n) => n.label).filter((l) => text.includes(norm(l))),
      };
    }),
  };
}

export const ADDITIVE_HEAD_SHORT: ShortExplainerSpec = { id: "att-head-additive", ...head("더하는 점수", "차원이 다른 두 상태를 점수 하나로 어떻게 바꿀까?", [
  ["두 상태", "decoder·encoder"],
  ["공통 공간", "투영해서 더함"],
  ["점수 하나", "tanh와 v_a"],
  ["비중", "softmax, 합 1"],
  ["context", "비중대로 섞음"],
], [
  [3, "점수", "두 상태를 같은 공간에서 더해 점수 하나로 읽는다", "2절 · 투영, 더하기, 읽기", "**공통 공간**에서 더한 값을 **점수 하나**로 줄인다", "decoder 상태와 encoder 상태는 차원이 달라도 W_q와 W_k로 같은 공간에 옮겨 더할 수 있다. 더한 값에 tanh를 씌우고 v_a가 점수 하나로 읽는다."],
  [4, "비중", "모든 위치의 점수를 함께 비교해 합이 1인 비중으로 바꾼다", "2절 · softmax", "**비중**은 같은 시점의 위치끼리 나눈 상대 몫이다", "점수는 source 위치마다 하나씩 나오고 softmax가 이를 함께 비교한다. 비중 α는 현재 출력 시점에서 각 입력 위치가 차지하는 상대적인 몫이다."],
  [5, "context", "비중대로 encoder 상태를 섞어 이번 출력의 context를 만든다", "2절 · 가중합", "**context**는 비중으로 섞은 encoder 상태다", "encoder 상태를 비중만큼 섞으면 이번 출력 시점의 context가 된다. 비중이 큰 위치가 더 많이 들어가지만 작은 위치도 그만큼 남는다."],
]) };

export const MULTIPLICATIVE_HEAD_SHORT: ShortExplainerSpec = { id: "att-head-dot", ...head("내적 점수", "점수를 곱셈 한 번으로 내면 무엇을 조심해야 할까?", [
  ["질의와 키", "마지막 차원이 같음"],
  ["내적 점수", "곱해서 더함"],
  ["분산 dₖ", "차원만큼 커짐", "warn"],
  ["√dₖ 나눗셈", "크기를 맞춤"],
  ["비중", "softmax로"],
], [
  [3, "내적", "질의와 키를 곱해 더한 점수는 차원이 커지면 분산도 커진다", "3절 · 매개변수 없는 점수", "성분이 독립이고 각각 평균 0, 분산 1이면 **내적 점수**의 분산은 dₖ다", "질의와 키는 마지막 차원이 같아야 내적할 수 있다. 성분들이 서로 독립이고 각각 평균 0, 분산 1이면 내적 점수의 분산은 dₖ다. 점수 사이의 차이가 커지면 소프트맥스의 결과가 한 위치에 몰릴 수 있다."],
  [4, "나눗셈", "√dₖ로 나누면 차원 의존성이 줄어든다", "3절 · scaled dot-product", "**√dₖ 나눗셈**은 초기화 직관에서 나온 설계다", "내적을 √dₖ로 나누면 점수의 크기가 차원에 덜 의존한다. 학습 중 분산이 정확히 1이라는 보장까지는 아니다."],
  [5, "비중", "점수를 나누면 비중이 달라질 수 있다", "3절 · 나눈 점수로 비중을 다시 계산한다", "**비중**과 가중합은 달라질 수 있다. 비중을 구해 값을 섞는 순서는 같다", "두 점수를 같은 수로 나누면 두 점수의 차이도 그 수로 나뉜다. 소프트맥스는 이 차이에 따라 비중을 정한다. 따라서 비중이 달라지면 같은 두 값을 섞어도 다른 결과를 얻을 수 있다."],
]) };

export const SELF_HEAD_SHORT: ShortExplainerSpec = { id: "att-head-self", ...head("셀프 어텐션", "한 문장 안에서 토큰끼리 어떻게 정보를 주고받을까?", [
  ["입력 X", "n개 토큰 표현"],
  ["Q·K·V", "X의 세 투영"],
  ["head 여럿", "각자 점수와 읽기"],
  ["합침", "이어 붙여 W_O"],
  ["n×n 점수표", "칸이 제곱으로"],
  ["causal 마스크", "미래 칸을 가림"],
], [
  [3, "투영", "같은 X에서 Q·K·V를 만들고 head마다 따로 읽는다", "4절 · 한 입력, 세 역할, 여러 head", "**Q·K·V**는 같은 X에서 나오지만 값은 다르고 **head 여럿**이 따로 읽는다", "Q=XW_Q, K=XW_K, V=XW_V로 같은 입력에서 질문과 주소와 내용을 따로 투영한다. Q=K=V는 source가 같다는 약식이지 값이 같다는 뜻이 아니다. head마다 다른 투영으로 읽지만 사람이 읽을 수 있는 역할 분담이 생긴다는 보장은 없다."],
  [4, "합침", "head 출력을 이어 붙여 W_O로 모델 차원에 맞춘다", "4절 · concat과 출력 투영", "**합침**으로 head들의 결과가 하나의 표현이 된다", "head H개의 출력을 이어 붙이고 W_O로 섞어 model 차원으로 돌려놓는다."],
  [5, "점수표", "모든 위치의 점수를 동시에 계산하지만 칸은 n×n이다", "4절 · 병렬화의 비용", "**n×n 점수표**가 긴 문맥에서 비용이 된다", "한 layer 안의 모든 위치를 동시에 계산할 수 있지만 점수표는 sequence 길이 n에 대해 n×n으로 커진다."],
  [6, "마스크", "causal 모델은 미래 위치의 점수를 가린다", "4절 · 읽을 수 있는 위치", "**causal 마스크**가 미래 칸의 비중을 0으로 만든다", "causal language model은 각 query가 미래 위치를 읽지 못하게 점수 칸에 −∞를 더한다. 긴 문맥 모델은 sliding window, sparse, linear attention 같은 변형으로 이 비용을 줄인다."],
]) };
