// 장면 1 overview, 장면 2 additive, 장면 3 multiplicative, 장면 4 self-attention
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/attention-theory(1권 3부 9장 9.1절). 장 층(chapter:attention-transformer)의 "어텐션 이론" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "질의와 키"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 질의 하나와 키 둘의 점수 log 2와 0이다.
 * 첫 장면은 장 층의 해당 장면 상태(질의와 키 log 2·0, "어텐션 이론" 칸이 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: 점수 (log 2, 0), 비중 (2/3, 1/3), 값 (3, 0)·(0, 6), 섞은 값 (2, 2),
 * 성분 평균 0·분산 1·독립이라는 가정에서 내적의 분산 dₖ와 √dₖ 나눗셈, n×n 점수표.
 * 질문 하나: decoder가 마지막 상태 하나 대신 필요한 위치를 매번 다시 고를 수 있을까?
 */
const ZOOM = { path: ["1권 이론", "어텐션에서 트랜스포머까지", "어텐션 이론"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 질의와 키(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "질의와 키", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-attention-theory",
  tag: "어텐션 이론",
  question: "필요한 위치를 어떻게 골라 읽을까?",
  scenes: [
    scene(
      "개요",
      "두 값에 서로 다른 비중을 곱했는데 두 방향으로 2씩 움직인다",
      "1절 · 7장의 두 점수 ln 2와 0에 값 (3,0)과 (0,6)을 짝짓는다",
      "점수 log 2·0",
      [["비중 2/3·1/3", "(2,0)과 (0,2)"], ["섞은 값", "(2, 2)"]],
      "첫 값의 2/3는 (2,0), 둘째 값의 1/3은 (0,2)다. 둘을 더한 **섞은 값**은 (2,2)다",
      "질의와 키를 비교해 얻은 점수는 log 2와 0이다. 여기서 log는 자연로그다. 두 위치를 모두 읽으면 비중 2/3·1/3을 얻는다. 첫 위치의 값 (3,0)에 2/3를 곱하면 (2,0), 둘째 위치의 값 (0,6)에 1/3을 곱하면 (0,2)다. 비중은 달라도 두 벡터의 길이는 각각 2다.",
      ["질의와 키", "비중 2/3·1/3", "섞은 값"],
    ),
    scene(
      "더하는 점수",
      "Bahdanau는 두 상태를 같은 공간에서 더해 작은 신경망으로 채점한다",
      "2절 · additive attention",
      "질의와 키 둘",
      [["공통 공간", "두 상태를 투영"], ["작은 신경망", "tanh와 v_a"]],
      "**작은 신경망**이 정렬 점수를 학습한다",
      "차원이 다른 decoder 상태와 encoder 상태를 W_q와 W_k로 같은 공간에 옮겨 더한다. 더한 값에 tanh를 씌우고 v_a가 점수 하나로 읽는다. 이 점수가 softmax를 거쳐 비중이 되고 encoder 상태를 그 비중으로 섞는다.",
      ["질의와 키", "공통 공간", "작은 신경망"],
    ),
    scene(
      "내적",
      "내적 점수를 √dₖ로 나누면 점수 차이도 같은 비율로 바뀐다",
      "3절 · 질의와 키의 차원이 dₖ일 때",
      "질의와 키 둘",
      [["내적 점수", "곱해서 더함"], ["√dₖ 나눗셈", "가정에서 분산 1"]],
      "**내적 점수**를 나누면 비중이 달라질 수 있다. 그 비중으로 값을 섞는 방법은 같다",
      "질의와 키의 성분이 서로 독립이고 각각 평균 0, 분산 1이라면 내적 점수의 분산은 dₖ다. √dₖ 나눗셈으로 이때의 분산을 1로 맞춘다. 나눈 점수에 소프트맥스를 적용하므로 점수 차이가 줄면 비중도 달라질 수 있다. 학습 내내 분산이 1로 유지된다는 뜻은 아니다.",
      ["질의와 키", "내적 점수", "√dₖ 나눗셈"],
    ),
    scene(
      "셀프 어텐션",
      "같은 입력에서 Q·K·V를 만들고 여러 head로 읽는다",
      "4절 · self-attention과 multi-head",
      "토큰 표현 X",
      [["Q·K·V", "X의 세 투영"], ["head 여럿", "각자 읽고 합침"], ["n×n 점수표", "칸이 제곱으로"]],
      "**n×n 점수표**가 병렬화의 대가이자 긴 문맥 비용이다",
      "질의와 키와 값이 모두 같은 입력 X의 서로 다른 선형 투영에서 나온다. head 여럿이 각자 읽은 결과를 이어 붙이면 토큰마다 새 표현이 된다. 모든 위치의 점수를 한꺼번에 계산하지만 점수표는 n×n으로 커진다.",
      ["질의와 키", "Q·K·V", "head 여럿", "n×n 점수표"],
    ),
  ],
};
