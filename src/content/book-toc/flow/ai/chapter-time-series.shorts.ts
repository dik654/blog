import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 6부 31장 ‘시계열 예측’ 흐름. 부 층 `시계열` 칸(C1·R3)의 확대다: zoom.origin이 그 상자 가운데(222, 247)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 시계열 예측"이다.
 * 장면 i ↔ 본문 글: 31.1 arima, 31.2 lstm-timeseries (맨 앞 장면은 도입, target null).
 * 숫자는 글에 있는 값만 썼다: 31.2의 과거 6개 step 입력과 다음 3개 step target(L=6, H=3). 31.1은 숫자 없이 차분·잔차를 쓴다.
 * 주인공 ‘시계열 한 줄’은 시점 순서로 놓인 관측값 한 줄을 담은 분홍 원 점이다. 31.1에서는 차분과 잔차 점검을 거쳐 기준선 예측이 되고, 31.2에서는 6개 입력과 3개 target으로 잘려 같은 기준으로 다시 견준다.
 * 같은 시계열을 ARIMA와 LSTM에 각각 넣어 예측 결과를 비교한다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "시계열 예측"], origin: { x: 222, y: 247 } } as const;

const SLOTS = [
  { id: "series", label: "시계열 한 줄", x: C[0], y: R[0] },
  { id: "arima", label: "ARIMA", x: C[1], y: R[0] },
  { id: "lstm", label: "LSTM 예측", x: C[1], y: R[1] },
] as const;

const ROLES = ["해석 가능한 기준선", "같은 검증 틀"];

/** index번째 칸을 켠다(0이면 도입). activeRole은 켜진 칸의 role을 바꾼다. */
function scene(index: number, seriesRole: string, activeRole?: string) {
  const nodes = SLOTS.map((slot, i): ShortNode => {
    if (i === 0) return { ...slot, role: seriesRole, tone: "base" };
    return { ...slot, role: i === index && activeRole ? activeRole : ROLES[i - 1], tone: i === index ? "accent" : "muted" };
  });
  const edges = index === 2
    ? [{ from: "series", to: "arima" }, { from: "series", to: "lstm" }]
    : index ? [{ from: "series", to: "arima" }] : [];
  const last = edges[edges.length - 1];
  return {
    nodes,
    edges,
    pulses: last ? [{ ...last, kind: "request" as const }] : [],
    zoom: ZOOM,
    highlight: [SLOTS[index].id],
  };
}

export const TIME_SERIES_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-time-series",
  tag: "31장 시계열",
  question: "정말 나아졌는지 어떻게 알까?",
  scenes: [
    {
      label: "시계열 한 줄",
      title: "시점 순서로 놓인 값 한 줄에서 앞으로의 값을 예측한다",
      subtitle: "장의 흐름: 해석 가능한 기준선에서 순환 신경망까지",
      diagram: scene(0, "관측값 한 줄"),
      takeaway: "**시계열 한 줄**을 같은 검증 틀에서 두 모델로 예측한다",
      narration: "이 장은 시점 순서로 놓인 관측값 한 줄을 예측한다. 먼저 차분과 잔차 점검으로 설명할 수 있는 ARIMA 기준선을 만들고, 같은 예측 조건을 순환 신경망 LSTM의 입력 창으로 옮긴다. 복잡한 모델은 기준선을 같은 조건에서 이겨야 쓸 이유가 생긴다.",
      mentions: ["시계열 한 줄"],
    },
    {
      label: "ARIMA",
      title: "예측 시점과 범위를 먼저 고정하고 차분으로 기준선을 만든다",
      subtitle: "31.1절 · 차분, 관성과 충격, 미래 구간 검증",
      diagram: scene(1, "과거 관측값", "차분과 잔차"),
      takeaway: "**ARIMA**는 설명할 수 있는 기준선이다",
      narration: "다음 달 수요처럼 맞힐 대상과 예측 시점에 알 수 있는 정보를 먼저 정한다. 필요한 만큼 차분한 뒤 평균과 시차별 공분산이 안정적인지 살핀다. 과거 값의 관성과 지난 예측 오차의 흔적을 선형식으로 나타낸다. 미래를 흉내 낸 구간과 잔차로 가정을 다시 확인해야 기준선으로 쓸 수 있다.",
      mentions: ["ARIMA"],
    },
    {
      label: "LSTM 예측",
      title: "과거 6개 step을 입력으로, 다음 3개 step을 target으로 묶는다",
      subtitle: "31.2절 · 입력 창, 누출 점검, 기준선과의 비교",
      diagram: scene(2, "같은 예측 시점", "입력 6, 정답 3"),
      takeaway: "**LSTM 예측**은 같은 시점에서 기준선을 이길 때만 채택한다",
      narration: "예측 시점 t까지의 여섯 관측이 입력이고 그다음 세 값이 target이다. 미래 정보가 학습에 섞이지 않게 시점을 기준으로 누출을 점검하고, 같은 예측 시점에서 ARIMA와 단순 기준선을 이기는지 확인한 뒤에야 LSTM을 고른다.",
      mentions: ["LSTM 예측"],
    },
  ],
};
