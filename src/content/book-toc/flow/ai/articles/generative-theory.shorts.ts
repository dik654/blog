// 장면 1 overview, 장면 2 tractability, 장면 3 evaluation, 장면 4 family-map
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/generative-theory(1권 6부 23장 23.1절). 장 층(chapter:generative-basics)의 "생성 모델 지도" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "관측값 x"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 모델이 준 확률 .8과 .25다.
 * 첫 장면은 장 층의 해당 장면 상태(관측값 x, "생성 모델 지도" 칸이 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: 확률 .8과 .25, likelihood .2, log-likelihood ≈ −1.609, 평균 NLL ≈ .805.
 * 질문 하나: 무엇이 나올 수 있는지를 어떻게 정의하고, 어떤 연산을 계산할 수 있을까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "생성 모델의 출발점"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 관측값 x(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  const nodes: ShortNode[] = [{ id: "req", label: "관측값 x", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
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
  id: "flow-generative-theory",
  tag: "생성 모델 지도",
  question: "무엇이 나올 수 있는지를 어떻게 정의하고, 어떤 연산을 계산할 수 있을까?",
  scenes: [
    scene(
      "개요",
      "생성 모델은 나올 수 있는 관측값 전체에 확률 규칙을 둔다",
      "1절 · 관측값 x와 조건 c",
      "x와 조건 c",
      [["확률 규칙", "x마다 확률을 둠"], ["새 sample", "규칙에서 뽑음"]],
      "관측값 하나가 아니라 **확률 규칙**을 정의한다",
      "관측값 x는 이미지나 token 열이고 조건 c는 prompt나 class label처럼 범위를 좁히는 입력이다. 생성 모델은 sample 하나를 복사하는 함수가 아니라 가능한 x마다 확률을 두는 규칙이며, 학습 뒤 이 규칙에서 뽑은 새 sample은 학습 목록에 없던 관측값이다. 새롭다는 사실이 품질·안전·저작권을 보장하지는 않는다.",
      ["관측값 x", "확률 규칙", "새 sample"],
    ),
    scene(
      "계산 가능",
      "계산 가능은 밀도 평가·잠재 추론·새 sample 생성을 따로 묻는다",
      "2절 · 존재와 계산의 차이",
      "x와 조건 c",
      [["밀도 평가", "x의 확률 값"], ["잠재 추론", "숨은 원인 추정"], ["새 생성", "새 x를 뽑음"]],
      "**계산 가능**은 시간·메모리 안에서 구한다는 뜻이다",
      "수학적으로 존재하는 양이라도 학습·평가·생성 중에 필요한 시간과 메모리 안에서 구하지 못하면 계산 가능하다고 하지 않는다. 밀도 평가, 잠재 추론, 새 생성은 서로 다른 기능이고, 어느 것을 직접 계산하게 만들었는지에 따라 자기회귀·숨은 원인·flow·GAN과 score의 갈래가 나뉜다.",
      ["관측값 x", "밀도 평가", "잠재 추론", "새 생성"],
    ),
    scene(
      "평가",
      "두 조건에서 관측한 값의 확률 .8과 .25로 평균 NLL을 구한다",
      "3절 · likelihood에서 평균 NLL까지",
      "조건이 다른 두 값",
      [["곱한 .2", "독립으로 평가"], ["log 합", "약 −1.609"], ["평균 NLL", "약 .805"]],
      "**평균 NLL**은 품질 전체가 아니라 한 축이다",
      "서로 다른 조건에서 두 값을 독립적으로 관측했다. 각 조건에서 관측한 값의 확률이 .8과 .25라면 곱한 likelihood는 .2이고, 로그를 취한 합은 약 −1.609다. 부호를 뒤집고 관측 수 2로 나눈 평균 NLL은 약 .805다. 이 값만으로 이미지가 더 자연스러운지, 다양성과 조건 충실도가 어떤지는 알 수 없다.",
      ["관측값 x", "곱한 .2", "log 합", "평균 NLL"],
    ),
    scene(
      "갈래",
      "필요한 연산을 맡은 글로 가서 갈래를 이어 간다",
      "4절 · 네 갈래의 글",
      "필요한 연산을 정함",
      [["자기회귀 글", "시퀀스 확률"], ["잠재변수 글", "원인과 ELBO"], ["flow 글", "가역 density"], ["GAN·score", "각각 별도 글"]],
      "필요한 **연산**에 맞춰 이어 읽을 글이 정해진다",
      "필요한 연산을 정했으면 그 연산을 맡은 글로 간다. Sequence likelihood는 자기회귀 글에서, 숨은 원인과 ELBO는 잠재변수 글에서, 가역 density는 flow 글에서 이어 다룬다. GAN의 비교 신호와 score는 각각 별도 글에서 시작한다.",
      ["관측값 x", "자기회귀 글", "잠재변수 글", "flow 글", "GAN·score"],
    ),
  ],
};
