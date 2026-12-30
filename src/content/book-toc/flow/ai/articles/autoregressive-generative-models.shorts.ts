// 장면 1 overview, 장면 2 factorization, 장면 3 train-sample, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/autoregressive-generative-models(1권 6부 23장 23.2절). 장 층(chapter:generative-basics)의 "자기회귀" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다. overview 안의 sequence는 span이라 절이 아니다.
 * 무대 틀: 주인공 "관측값 x"(속이 빈 분홍 원)는 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 두 칸짜리 열 (1, 0)이다.
 * 첫 장면은 장 층의 해당 장면 상태(열 (1, 0), "자기회귀" 칸이 켜짐, role "p = .6 × .5 = .3")와 이어진다.
 * 숫자는 모두 글에 있는 값이다: p(x₁=1)=.6, p(x₂=0|x₁=1)=.5, 곱 .3, 로그 합 ≈ −1.20, 길이 T=4(가정).
 * 질문 하나: 열 전체의 확률을 어떻게 한 칸씩 쪼개 계산하나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "생성 모델의 출발점", "자기회귀"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 네 칸을 병렬로 평가하는 학습과 순서대로 뽑는 생성을 구분한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "trainOrSample" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "관측값 x", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "trainOrSample") {
    edges = [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "req", to: "s3" }];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last || (layout === "trainOrSample" && to === "s2")).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: layout === "trainOrSample" ? ["s2", "s3"] : [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-autoregressive",
  tag: "자기회귀 생성",
  question: "열 전체의 확률을 어떻게 한 칸씩 쪼개 계산하나?",
  scenes: [
    scene(
      "개요",
      "열은 왼쪽부터 한 칸씩 만들고 한 칸의 확률은 앞부분이 정한다",
      "1절 · 앞부분과 조건부 확률",
      "열 (1, 0)",
      [["앞부분", "둘째 칸 앞은 1"], ["조건부 확률", "다음 칸의 분포"]],
      "다음 칸의 **조건부 확률**은 이미 본 앞부분이 정한다",
      "관측값 x가 두 칸짜리 열 (1, 0)이면 둘째 칸을 예측할 때 이미 아는 앞부분은 첫 값 1이다. 다음 칸의 조건부 확률은 이 앞부분이 주어졌을 때 가능한 값마다 매겨지며 합은 1이다. 더 긴 열에서 넷째 칸을 예측한다면 앞부분은 x₁, x₂, x₃이다.",
      ["관측값 x", "앞부분", "조건부 확률"],
    ),
    scene(
      "분해",
      "첫 칸의 .6과 이어지는 칸의 .5를 곱하면 열 (1, 0)의 확률은 .3이다",
      "2절 · 같은 경로라 더하지 않고 곱한다",
      "열 (1, 0)",
      [["첫 칸", "p(x₁=1) = .6"], ["둘째 칸", ".5, 앞이 1일 때"], ["곱", ".6 × .5 = .3"], ["로그 합", "약 −1.20"]],
      "한 경로에서 둘 다 일어나야 하므로 **곱한다**",
      "열 (1, 0)은 첫 칸이 1이고 그 뒤 둘째 칸이 0인 한 경로다. 첫 칸이 1일 확률이 .6이고 앞이 1일 때 둘째 칸이 0일 확률이 .5이므로 두 사건이 함께 일어날 확률은 .6 × .5 = .3이다. 더하면 1.1이 되어 확률이 될 수 없다. 자연로그를 씌우면 곱이 합이 되어 약 −1.20으로 쌓는다.",
      ["관측값 x", "첫 칸", "둘째 칸", "로그 합"],
    ),
    scene(
      "학습과 생성",
      "학습은 정답 앞부분이 있어 함께 계산하고 생성은 한 칸씩 기다린다",
      "3절 · 병렬 학습과 순차 생성",
      "네 칸짜리 열",
      [["정답 앞부분", "학습 때 모두 있음"], ["병렬 계산", "위치 4개를 함께"], ["순서대로 생성", "T번의 결정"]],
      "정확한 확률이 있어도 **생성**은 순서를 건너뛰지 못한다",
      "이번에는 길이 T=4인 열을 가정한다. 학습할 때는 정답 앞부분이 이미 있어서 네 위치를 병렬 계산으로 함께 처리한다. 생성할 때는 x₁을 뽑아야 x₂의 조건이 생기므로 네 번의 결정이 순서대로 생성된다. 이전 계산을 저장해 재계산을 줄이는 방법도 이 순서 자체를 없애지는 못한다.",
      ["관측값 x", "정답 앞부분", "병렬 계산", "순서대로 생성"],
      "trainOrSample",
    ),
    scene(
      "경계",
      "순서, 노출 간극, 지연을 따로 기록해야 모델을 비교할 수 있다",
      "4절 · 정확한 곱셈이 보장하지 않는 것",
      "열 (1, 0)",
      [["순서", "같은 joint"], ["노출 간극", "정답 대 뽑은 값"], ["지연", "NLL과 따로 기록", "warn"]],
      "정확한 확률 곱이 **순서·노출·지연**을 대신 답해 주지는 않는다",
      "같은 열의 확률이라도 칸을 읽는 순서가 바뀌면 각 칸의 확률이 맡는 과제가 달라진다. 학습은 정답 값을 쓰고 생성은 모델이 뽑은 값을 쓰므로 둘 사이에 노출 간극이 생길 수 있다. 확률 값이 정확하다는 사실과 지연이 짧다는 사실도 별개여서 NLL, 초당 토큰 수, 첫 토큰까지의 시간, 메모리를 따로 잰다.",
      ["관측값 x", "순서", "노출 간극", "지연"],
    ),
  ],
};
