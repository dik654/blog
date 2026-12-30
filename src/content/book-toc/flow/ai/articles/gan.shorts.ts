// 장면 1 distribution, 장면 2 discriminator, 장면 3 objective, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/gan(1권 6부 24장 24.1절). 장 층(chapter:gan)의 "GAN" 칸(C1·R0, 가운데 (222, 25))을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. paper-original-gan은 boundary 안의 인용 블록이라 절이 아니다.
 * 주인공 "잠재 벡터 z"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 배치 32의 z∈ℝ²이다.
 * 숫자는 모두 글에 있는 값이다: 32×3×64×64 이미지 묶음, 진짜 점수 0.8·가짜 점수 0.2, p_data=0.6·p_g=0.2일 때 D*=0.75,
 * D=0.01에서 로짓 기울기 크기 약 0.01(기존 손실)과 약 0.99(−log D).
 * 질문 하나: 확률 없이 표본만 만드는 모델을 어떻게 학습 신호로 이끌까?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "GAN"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 잠재 벡터 z(req)에서 시작해 s1→s2→s3→s4로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "잠재 벡터 z", role: "z∈ℝ², 32개", x: C[0], y: R[0], tone: "accent" }];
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
  id: "flow-gan-article",
  tag: "GAN",
  question: "확률 없이 어떻게 학습할까?",
  scenes: [
    scene(
      "분포",
      "잠재 벡터 32개가 32×3×64×64 이미지 묶음이 된다",
      "00절 · 확률 없이 표본만 만든다",
      [["만드는 쪽", "z를 표본으로"], ["생성 표본", "32×3×64×64"]],
      "**만드는 쪽**은 z를 옮길 뿐 확률을 내지 않는다",
      "배치 32의 잠재 벡터 z는 2차원 값이다. 만드는 쪽이 같은 함수에 넣으면 32×3×64×64 크기의 생성 표본이 나온다. 표본은 얻지만 확률 밀도와 z로 되돌아가는 역변환, 가능도는 자동으로 생기지 않는다.",
      ["잠재 벡터 z", "만드는 쪽", "생성 표본"],
    ),
    scene(
      "비교",
      "판별기가 진짜 표본에는 0.8, 생성 표본에는 0.2를 준다",
      "01절 · 같은 입력 공간에서 비교",
      [["만드는 쪽", "z를 표본으로"], ["생성 표본", "가짜 묶음"], ["가려내는 쪽", "진짜와 비교"], ["점수", "0.8 대 0.2"]],
      "**가려내는 쪽**은 진짜와 가짜를 같은 공간에서 **점수**로 비교한다",
      "가려내는 쪽은 진짜 표본과 생성 표본을 같은 입력 공간에서 받아 0과 1 사이 점수를 낸다. 진짜 표본에 0.8, 생성 표본에 0.2를 주면 둘을 쉽게 가려낸 셈이다. 이상적인 점수는 p_data=0.6, p_g=0.2에서 0.75이지만 실제 신경망의 점수가 보정된 밀도비는 아니다.",
      ["가려내는 쪽", "점수", "생성 표본"],
    ),
    scene(
      "신호",
      "D가 0.01이면 −log D의 로짓 기울기 크기는 약 0.99다",
      "02절 · 포화하지 않는 생성 손실",
      [["만드는 쪽", "z를 표본으로"], ["판별 점수", "D(G(z))=0.01"], ["−log D", "생성 손실"], ["G 갱신", "신호가 돌아옴"]],
      "**−log D**는 D가 낮을수록 로짓 기울기의 크기가 커진다",
      "G가 만든 표본을 진짜라고 보는 판별 점수 D가 0.01이면 기존 손실 log(1−D)의 로짓 기울기 크기는 약 0.01뿐이다. −log D로 바꾸면 같은 점에서 약 0.99이다. 이 신호가 판별기를 지나 G의 매개변수까지 돌아간다. 한 번의 기울기가 강해졌다는 뜻이지 수렴을 보장하지 않는다.",
      ["판별 점수", "−log D", "G 갱신"],
    ),
    scene(
      "경계",
      "표본은 빠르게 만들 수 있지만 가능도·역추적·수렴은 보장되지 않는다",
      "03절 · 얻는 것과 얻지 못하는 것",
      [["빠른 생성", "얻는 것"], ["가능도·역추적", "얻지 못함", "warn"], ["수렴·범위", "판단 못 함", "warn"]],
      "**빠른 생성**은 얻고 **가능도·역추적**은 얻지 못한다",
      "얻은 것은 잠재 벡터에서 데이터 표본으로 가는 빠른 정방향 경로이다. 가능도·역추적은 자동으로 생기지 않고, 학습이 수렴했는지와 목표 mode를 다 덮는지도 아직 판단하지 못한다. 이 판단은 다음 글 GAN 학습 역학의 질문이다.",
      ["빠른 생성", "가능도·역추적", "수렴·범위"],
    ),
  ],
};
