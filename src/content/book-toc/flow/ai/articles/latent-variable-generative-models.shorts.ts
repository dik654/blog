// 장면 1 overview, 장면 2 marginalization, 장면 3 elbo, 장면 4 paper-aevb
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/latent-variable-generative-models(1권 6부 23장 23.3절). 장 층(chapter:generative-basics)의 "숨은 원인" 칸(C0·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. overview 안의 latent-cause는 span이고 paper-aevb는 CitationBlock이 든 실제 절(h2 있음)이다.
 * 무대 틀: 주인공 "관측값 x"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 원인을 모르는 관측값 하나다.
 * 첫 장면은 장 층의 해당 장면 상태("숨은 원인" 칸이 켜짐, role "p(x) = .35")와 이어진다.
 * 숫자는 모두 글에 있는 값이다: p(z=0)=.75, p(x|0)=.2, p(z=1)=.25, p(x|1)=.8, 몫 .15와 .20, p(x)=.35, 사후 3/7과 4/7(≈.43·.57),
 * q(z=1|x)=.25일 때 G=.213, q=4/7일 때 G=0과 ELBO=log p(x)=−1.050.
 * 질문 하나: 보이지 않는 원인이 있을 때 관측값의 확률을 어떻게 구하나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "생성 모델의 출발점", "숨은 원인"], origin: { x: 222, y: 173 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 생성 경로는 사전 분포에서 시작한다. 관측 확률은 두 원인의 몫을 각각 구해 더한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "generate" | "marginal" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "관측값 x", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges: { from: string; to: string }[] = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  let last: string = SLOTS[steps.length - 1].id;
  if (layout === "generate") {
    edges = [{ from: "s2", to: "s1" }, { from: "s1", to: "s3" }, { from: "s3", to: "req" }];
    nodes[1] = { ...nodes[1], x: C[1], y: R[1] };
    nodes[2] = { ...nodes[2], x: C[1], y: R[0] };
    last = "req";
  } else if (layout === "marginal") {
    nodes[2].x = C[0];
    nodes[3].x = C[1];
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s2" },
      { from: "s1", to: "s3" }, { from: "s2", to: "s3" }, { from: "s3", to: "s4" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-latent-variable",
  tag: "숨은 원인",
  question: "보이지 않는 원인이 있을 때 관측값의 확률을 어떻게 구하나?",
  scenes: [
    scene(
      "개요",
      "관측값 x를 만든 원인 z는 기록에 없다",
      "1절 · 숨은 원인과 네 분포",
      "원인을 모름",
      [["숨은 원인 z", "기록에 없음"], ["사전 분포", "p(z)에서 뽑음"], ["디코더", "p(x|z)로 생성"]],
      "원인 z를 **사전 분포**에서 뽑고 **디코더**가 x를 만든다",
      "관측값 x를 만들었다고 가정하는 숨은 원인 z는 dataset에 직접 기록되지 않는다. 먼저 사전 분포 p(z)에서 z를 뽑고, 디코더가 그 z에서 x의 조건부 분포를 만든다. 가능한 z를 모두 합한 주변 분포와 이미 본 x에서 z를 거꾸로 묻는 분포가 이어서 필요하다.",
      ["숨은 원인", "사전 분포", "디코더"],
      "generate",
    ),
    scene(
      "주변화",
      "몫 .15와 .20을 더하면 관측값의 확률은 .35이다",
      "2절 · 가능한 설명을 모두 가중해 더하기",
      "p(x)가 궁금함",
      [["원인 0 몫", ".75 × .2 = .15"], ["원인 1 몫", ".25 × .8 = .20"], ["더하기", "p(x) = .35"], ["사후 분포", "3/7과 4/7"]],
      "어느 원인이었는지 모르므로 **몫을 모두 더한다**",
      "관측값 x를 만든 원인을 모르므로 원인마다 선택될 확률과 거기서 x가 나올 확률을 곱해 몫을 만든다. 원인 0의 몫은 .75×.2=.15이고 원인 1의 몫은 .25×.8=.20이며 둘을 더한 .35가 p(x)이다. x를 본 뒤의 사후 분포는 .15/.35와 .20/.35, 곧 3/7과 4/7이다.",
      ["관측값", "원인 0 몫", "원인 1 몫", "더하기", "사후 분포"],
      "marginal",
    ),
    scene(
      "ELBO",
      "사후 분포를 못 구하면 q로 대신해 하한을 올린다",
      "3절 · 근사 사후 분포 q와 ELBO",
      "p(x)는 어려움",
      [["사후 분포", "계산이 어려움"], ["대신 쓰는 q", "q(z|x)는 계산 가능"], ["ELBO", "log p(x) 이하"], ["차이 G", "q와 사후의 KL"]],
      "**ELBO**와 log p(x)의 차이는 q와 사후 분포의 KL이다",
      "고차원 연속 원인에서는 사후 분포와 p(x)의 적분이 어려울 수 있어 계산 가능한 q(z|x)로 대신한다. ELBO는 q가 무엇이든 log p(x) 이하이고 차이 G는 q와 사후 분포의 KL이다. 앞의 두 원인 예에서 q(z=1|x)=.25이면 G≈.213이다. 이 확률이 사후 확률 4/7과 같으면 G=0이 되어 ELBO는 log p(x)≈−1.050이다.",
      ["관측값", "사후 분포", "대신 쓰는 q", "ELBO", "차이 G"],
    ),
    scene(
      "원문",
      "원문은 인코더와 추정기를 제시하지만 분해 표현을 보장하지 않는다",
      "4절 · Auto-Encoding Variational Bayes",
      "원문을 읽는 중",
      [["풀려는 문제", "사후가 계산 불가"], ["기여", "인코더와 추정기"], ["근거 범위", "ELBO 유도, 실험"], ["과장 금지", "자동 보장 아님", "warn"]],
      "원문의 **근거 범위** 밖으로 넓혀 읽지 않는다",
      "원문은 사후가 계산 불가한 모델을 학습하는 문제를 다루고 amortized encoder와 reparameterization estimator를 제시한다. 근거 범위는 ELBO 유도와 해당 실험이다. disentanglement나 perceptual quality를 자동으로 보장한다는 주장은 아니다.",
      ["관측값", "풀려는 문제", "기여", "근거 범위", "과장 금지"],
    ),
  ],
};
