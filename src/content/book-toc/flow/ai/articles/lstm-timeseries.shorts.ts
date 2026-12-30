// 장면 1 overview, 장면 2 cell-architecture, 장면 3 training, 장면 4 applications
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/lstm-timeseries(1권 6부 31장 31.2절). 장 층(chapter:time-series)의 "LSTM 예측" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "시계열 한 줄"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 과거 6개 step 입력과 다음 3개 step 정답으로 잘린다.
 * 첫 장면은 장 층의 LSTM 예측 장면(입력 6, 정답 3)과 이어진다. 숫자는 글에 있는 6과 3만 쓴다.
 * 질문 하나: 같은 예측 계약을 LSTM의 입력 창으로 옮기면 언제 기준선을 이기나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "시계열 예측"], origin: { x: 222, y: 99 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 입력과 정답은 같은 시계열을 나눠 얻는다. 예측과 상태 보관은 마지막 상태에서 갈라진다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "state" | "window" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "시계열 한 줄", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "state") {
    nodes[4] = { ...nodes[4], x: C[1] };
    edges = [
      { from: "req", to: "s1" }, { from: "s1", to: "s2" },
      { from: "s2", to: "s3" }, { from: "s2", to: "s4" },
    ];
  } else if (layout === "window") {
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s3" },
      { from: "s3", to: "s2" }, { from: "s3", to: "s4" },
    ];
  }
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: edges.filter(({ to }) => to === last).map((edge) => ({ ...edge, kind: "request" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lstm-ts",
  tag: "LSTM 시계열",
  question: "LSTM은 언제 기준선을 이길까?",
  scenes: [
    scene(
      "개요",
      "과거 6개 step은 입력이고 다음 3개 step은 정답이다",
      "1절 · 예측 시점 t의 입력 창",
      "입력 6, 정답 3",
      [["입력 창", "t−5부터 t까지"], ["미래 비공개", "손실·사후 평가용"], ["정답 창", "t+1부터 t+3"], ["창 옮기기", "겹치는 표본"]],
      "t까지 **입력 6개**를 보고 뒤의 3개를 예측한다",
      "예측 시점 t에서 t−5부터 t까지 여섯 관측이 입력 창이고, t+1부터 t+3까지 세 값이 정답 창이다. 미래 비공개는 예측할 때 정답을 가린다는 뜻이다. 정답은 학습 손실을 구하거나 나중에 성능을 평가할 때 쓴다. 창 옮기기로 시점을 한 칸씩 옮기면 sample이 늘지만 겹치는 입력 때문에 독립 관측은 같은 비율로 늘지 않는다.",
      ["입력 창", "정답 창", "미래 비공개", "창 옮기기"],
      "window",
    ),
    scene(
      "텐서와 상태",
      "입력 묶음의 축과 상태의 수명을 함께 정한다",
      "2절 · 배치·길이·특징, 숨은 상태",
      "입력 6, 정답 3",
      [["입력 묶음", "배치·길이·특징", "muted"], ["마지막 상태", "창을 끝까지 읽음"], ["예측 머리", "예측값 3개"], ["상태 수명", "설비마다 따로"]],
      "다음 값 3개를 **예측 머리**가 한 번에 내고 상태는 주인마다 따로 둔다",
      "입력 묶음은 배치, 길이, 특징 순서이고 숨은 상태와 셀 상태는 층 수와 방향 수가 먼저 오는 다른 축 순서를 쓴다. 예측 머리는 마지막 상태에서 예측값 3개를 한 번에 낸다. 상태는 설비별로 따로 보관하고 세션 경계에서 비운다. 양방향으로 읽을 때는 예측 시점 뒤의 관측이 섞이지 않아야 한다.",
      ["입력 묶음", "마지막 상태", "예측 머리", "상태 수명"],
      "state",
    ),
    scene(
      "학습",
      "누출은 창의 모양이 아니라 정보가 생긴 시점으로 가른다",
      "3절 · 시점 경계, 변환, 손실, 기울기",
      "입력 6, 정답 3",
      [["시점 경계", "미래 지식을 막음", "muted"], ["학습 구간", "변환은 여기서만"], ["손실 고르기", "비대칭 비용"], ["기울기 자름", "원인을 가리지 않게"]],
      "변환은 **학습 구간**으로만 맞추고 시점 경계 뒤는 건드리지 않는다",
      "먼저 원래 시간 축에 경계를 긋고 결측 처리와 척도 변환은 그 앞 학습 구간으로만 맞춘다. 검증의 첫 예측이 학습 끝의 입력 6개를 과거로 읽는 것은 정상이다. 손실은 평균 오차로 둘지 분위수 비용으로 둘지 정하고, 기울기 자르기는 얼마나 자주 걸리는지 기록해 원인을 가리지 않게 한다.",
      ["시점 경계", "학습 구간", "손실 고르기", "기울기 자름"],
    ),
    scene(
      "모델 선택",
      "같은 예측 시점에서 기준선을 이길 때만 채택한다",
      "4절 · 반복 평가, 기준선 비교, 배포",
      "입력 6, 정답 3",
      [["같은 시점", "시점을 앞으로 옮김", "muted"], ["MASE", "단순 예측이 분모"], ["단순 기준선", "ARIMA와 견줌"], ["채택과 복귀", "어기면 되돌림"]],
      "**단순 기준선**을 같은 시점에서 이기지 못하면 LSTM을 고르지 않는다",
      "예측 시점까지의 자료로 다시 학습하고 다음 3개 값을 예측한다. MASE는 평가 구간의 평균 절대 오차를 학습 자료에서 단순 예측이 낸 평균 절대 오차로 나눈 값이다. 같은 시점에서 ARIMA와 단순 기준선을 함께 비교한다. 중요한 구간에서 기준을 어기면 이전 모델로 되돌린다.",
      ["같은 시점", "MASE", "단순 기준선", "채택과 복귀"],
    ),
  ],
};
