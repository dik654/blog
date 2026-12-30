// 장면 1 overview, 장면 2 residual-stream, 장면 3 polysemanticity, 장면 4 sae-architecture, 장면 5 feature-steering, 장면 6 limitations, 장면 7 paper-reading-notes
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/sparse-autoencoder(1권 6부 21장 21.4절). 장 층(chapter:autoencoders)의 "희소 AE" 칸(C0·R2)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(7개, 순서 그대로): 위 주석의 목록과 같다. paper-reading-notes도 실제 절이다.
 * 무대 틀: 주인공 "숫자 묶음"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 언어 모델 안에서 꺼낸 activation 값이다.
 * 이 글에는 고유한 숫자 예가 없어서 값을 지어내지 않고 "소수 방향의 합"으로만 쓴다. 장면에 나오는 12층은 본문 그림의 "Layer 12 feature" 보기이다.
 * 질문 하나: 고정된 언어 모델 안의 값을 어떻게 소수의 방향으로 읽을까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "오토인코더"], origin: { x: 222, y: 247 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 계산 순서는 기본 화살표로 잇고, 같은 입력을 나눠 쓰거나 두 결과를 합칠 때는 연결을 명시한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  links?: readonly (readonly [string, string])[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "숫자 묶음", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = links
    ? links.map(([from, to]) => ({ from, to }))
    : steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = links?.[links.length - 1]?.[1] ?? SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter((edge) => edge.to === last).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-sparse-ae",
  tag: "희소 오토인코더",
  question: "모델 속 값을 어떻게 읽을까?",
  scenes: [
    scene(
      "개요",
      "모델은 그대로 두고 값에 새 좌표를 붙인다",
      "1절 · 사후 분석 모델",
      "모델 속 값",
      [["고정한 모델", "weight를 안 바꿈"], ["넓은 사전", "소수 방향의 합"], ["검증할 좌표", "설명이 아님", "warn"]],
      "SAE가 주는 것은 설명이 아니라 **검증할 좌표**다",
      "숫자 묶음은 이미 학습이 끝난 언어 모델에서 꺼낸 activation이다. 고정한 모델은 그대로 두고, 이 값을 넓은 사전의 소수 방향이 더해진 합으로 복원한다. 이렇게 얻은 것은 설명이 아니라 개입으로 확인해야 하는 검증할 좌표이다.",
      ["숫자 묶음", "고정한 모델", "넓은 사전", "검증할 좌표"],
    ),
    scene(
      "측정 위치",
      "어디서 뽑은 값인지부터 고정한다",
      "2절 · 해석보다 먼저 측정 대상",
      "한 토큰의 값",
      [["측정 위치", "hook 이름까지"], ["토큰 자리", "벡터 한 개"], ["기록표", "모델·말뭉치"]],
      "해석보다 먼저 **무엇을 쟀는지** 정한다",
      "숫자 묶음은 모델 안의 한 위치에서 토큰 자리 하나에 해당하는 벡터이다. 12층이라도 attention 출력과 MLP 출력, 합산 뒤 residual은 다른 값이라 측정 위치를 hook 이름까지 적는다. 체크포인트와 말뭉치까지 기록표에 남겨야 결과를 다시 만들 수 있다.",
      ["숫자 묶음", "측정 위치", "토큰 자리", "기록표"],
    ),
    scene(
      "겹침",
      "축보다 많은 방향을 두고 소수만 켠다",
      "3절 · 동기 가설일 뿐",
      "여러 뜻이 섞임",
      [["neuron 축", "두 좌표로 읽음"], ["넓은 방향", "축보다 많음"], ["소수 방향", "나머지는 0"]],
      "겹쳐 저장했다는 말은 **가설**이지 증명이 아니다",
      "숫자 묶음을 neuron 축으로 읽으면 두 좌표가 모두 커서 이름을 붙이기 어렵다. 겹쳐 저장했다는 가설에서는 축보다 많은 넓은 방향을 두고 sample마다 소수 방향만 켜서 다시 쓴다. 이 분해는 하나로 정해지지 않고 원래 개념을 찾았다는 보장도 없다.",
      ["숫자 묶음", "neuron 축", "넓은 방향", "소수 방향"],
    ),
    scene(
      "손실",
      "값을 잘 복원하면서 한 번에 켤 특징을 줄인다",
      "4절 · L1 벌점과 Top-K 선택을 구별한다",
      "복원할 값",
      [["복원 오차", "입력과 비교"], ["L1 방식", "두 항의 합"], ["희소 벌점", "켜진 절댓값 합"]],
      "**복원 오차**와 **희소 벌점**은 서로 다른 실패를 줄인다",
      "숫자 묶음을 부호화한 뒤 복원 오차만 줄이면 많은 특징을 켜서 입력을 그대로 복사할 수 있다. 반대로 희소 벌점만 줄이면 정보가 사라질 수 있다. L1 방식은 두 항을 함께 쓴다. Top-K는 점수가 높은 K개만 남긴다. JumpReLU는 학습한 문턱을 넘긴 값만 통과시킨다. 이렇게 켜는 방식이 다르면 비슷한 수의 특징을 켰을 때의 복원 성능을 비교한다.",
      ["숫자 묶음", "복원 오차", "희소 벌점", "L1 방식"],
      [["req", "s1"], ["req", "s3"], ["s1", "s2"], ["s3", "s2"]],
    ),
    scene(
      "개입",
      "붙인 라벨은 개입으로 확인한다",
      "5절 · 관찰에서 개입으로",
      "켜진 방향",
      [["예시 라벨", "상위 사례 가설"], ["대조군", "반례·held-out"], ["방향 개입", "α만큼 더함"]],
      "관찰한 라벨은 **개입**으로 검증한다",
      "숫자 묶음에서 켜진 방향에 붙인 예시 라벨은 상위 activation 사례에서 나온 가설일 뿐이다. 반례와 held-out 사례를 대조군으로 견주고, 마지막으로 방향 개입에서 방향을 α만큼 더해 예측한 변화가 나오는지 본다. α가 너무 크면 정상 범위 밖의 출력일 수 있다.",
      ["숫자 묶음", "예시 라벨", "대조군", "방향 개입"],
    ),
    scene(
      "한계",
      "SAE는 현미경이지 완성된 설명서가 아니다",
      "6절 · 한계와 주장의 범위",
      "찾은 방향들",
      [["복원 잔차", "작아도 중요할 수"], ["갈라짐·합침", "폭·seed 변화", "warn"], ["회로 증거", "patching 필요"]],
      "FVE가 높아도 **남은 잔차**를 따로 확인한다",
      "찾은 방향을 믿기 전에 복원 잔차에 중요한 성분이 남지 않았는지 본다. 사전 폭이나 seed가 바뀌면 갈라짐·합침이 생겨 번호로는 비교할 수 없다. 숫자 묶음이 어떤 계산 경로를 지나는지는 회로 증거를 더해야 말할 수 있다.",
      ["숫자 묶음", "복원 잔차", "갈라짐·합침", "회로 증거"],
    ),
    scene(
      "논문",
      "논문은 결과보다 가정부터 읽는다",
      "7절 · 서로 다른 근거 층",
      "논문 네 편",
      [["toy 모델", "겹침이 생길 조건"], ["SAE 연구", "복원·평가 방법"], ["개입 사례", "출력이 바뀐 결과"]],
      "**가정과 실험 범위**를 먼저 읽는다",
      "숫자 묶음을 다룬 논문 네 편은 서로 다른 근거 층이다. toy 모델은 겹침이 생길 조건을 보였고, SAE 연구는 복원과 평가 방법을, 개입 사례는 방향을 건드렸을 때 출력이 바뀐 결과를 보였다. 어느 것도 모델의 유일한 개념 목록을 찾았다는 결론은 아니다.",
      ["숫자 묶음", "toy 모델", "SAE 연구", "개입 사례"],
    ),
  ],
};
