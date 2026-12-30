// 장면 1 overview, 장면 2 components, 장면 3 modeling, 장면 4 applications
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/arima(1권 6부 31장 31.1절). 장 층(chapter:time-series)의 "ARIMA" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(4개, 순서 그대로): 위 주석의 목록과 같다.
 * 무대 틀: 주인공 "시계열 한 줄"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 이 글에서는 차분한 값 한 줄과 잔차 점검을 거쳐 기준선 예측이 된다.
 * 한 번 차분하는 예와 월별 자료에서 연간 반복을 가정한 예를 사용한다.
 * 질문 하나: 복잡한 모델이 이겨야 할 해석 가능한 기준선은 어떻게 만드나?
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "시계열 예측"], origin: { x: 222, y: 25 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 과거 관측과 충격을 함께 쓰며, 후보를 고른 뒤 미래 오차와 잔차를 따로 점검한다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  layout: "chain" | "terms" | "score" = "chain",
) {
  const nodes: ShortNode[] = [{ id: "req", label: "시계열 한 줄", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  let edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  if (layout === "terms") {
    edges = [
      { from: "req", to: "s1" }, { from: "req", to: "s3" },
      { from: "s1", to: "s2" }, { from: "s2", to: "s4" }, { from: "s3", to: "s4" },
    ];
  } else if (layout === "score") {
    edges = [{ from: "req", to: "s1" }, { from: "s1", to: "s2" }, { from: "s2", to: "s3" }, { from: "s2", to: "s4" }];
    nodes[4] = { ...nodes[4], x: C[1] };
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
  id: "flow-arima",
  tag: "ARIMA",
  question: "이겨야 할 기준선은 무엇일까?",
  scenes: [
    scene(
      "개요",
      "예측 조건을 먼저 정하고 차분한 값에 ARMA를 맞춘다",
      "1절 · 예측 계약과 차분",
      "관측값 한 줄",
      [["예측 계약", "대상·시점 고정"], ["차분", "d=1인 예"], ["ARMA", "관성과 충격"], ["되돌리기", "누적해 level로"]],
      "**ARMA**의 예측은 **되돌리기**로 원래 level이 된다",
      "맞힐 대상, 관측 간격, 예측 범위, 예측 시점에 알 수 있는 정보를 먼저 고정한다. 여기서는 한 번 차분해 증가분에 ARMA를 맞춘다. 되돌리기에서는 마지막 관측값에 예측한 증가분을 차례로 더한다.",
      ["예측 계약", "차분", "ARMA", "되돌리기"],
    ),
    scene(
      "구성",
      "d번 차분한 값에 과거 관측 p개와 과거 충격 q개를 반영한다",
      "2절 · AR 관성과 MA 흔적",
      "차분한 값 한 줄",
      [["AR 관성", "과거 p개 값"], ["충격 꼬리", "p보다 길 수 있음"], ["MA 흔적", "과거 q개 충격"], ["근 점검", "정상성·가역성"]],
      "**AR 관성**은 과거 값을, **MA 흔적**은 과거 충격을 읽는다",
      "d는 차분한 횟수다. AR은 과거 p개 값을 읽고 MA는 새 충격에 과거 q개 충격의 흔적을 더한다. AR로 전해지는 충격 꼬리는 p보다 길 수 있다. 근 점검에서는 AR의 근이 모두 단위원 밖에 있는지로 인과적 정상성을, MA의 근으로 가역성을 확인한다.",
      ["AR 관성", "MA 흔적", "충격 꼬리", "근 점검"],
      "terms",
    ),
    scene(
      "모델링",
      "ACF와 AIC는 후보를 만들고 미래 구간과 잔차가 결론을 낸다",
      "3절 · 후보, 미래 구간, 잔차",
      "차분한 값 한 줄",
      [["시점 자르기", "미래 안 섞음"], ["후보 비교", "ACF·AIC 등"], ["잔차 점검", "Ljung–Box"], ["미래 오차", "시점별로 측정"]],
      "**잔차 점검**과 **미래 오차** 측정은 서로 다른 질문에 답한다",
      "시점 자르기로 학습 구간을 정한다. ACF·PACF로 차수를 좁히고 AIC·BIC로 후보 비교를 한다. 잔차에 상관이 남았는지는 Ljung–Box로 확인한다. 미래 오차는 예측 시점을 옮겨 가며 매번 같은 거리만큼 앞을 예측해 잰다.",
      ["시점 자르기", "후보 비교", "잔차 점검", "미래 오차"],
      "score",
    ),
    scene(
      "확장",
      "계절성과 외생 변수는 예측 시점에 아는 정보 안에서만 더한다",
      "4절 · SARIMA, 외생 변수, 다음 모델",
      "기준선 예측",
      [["계절 주기", "월별·연간 s=12"], ["외생 변수", "예측 시점 정보"], ["다른 모델", "같은 조건 비교"], ["기준선", "ARIMA로 남음"]],
      "**다른 모델**은 **기준선**과 같은 조건에서 견준다",
      "월별 자료에 연간 반복이 있으면 계절 반복 항을 더한다. 외생 변수는 예측 시점에 알 수 있어야 한다. 신경망 같은 다른 모델은 같은 시점과 범위에서 ARIMA 기준선과 견준다.",
      ["계절 주기", "외생 변수", "다른 모델", "기준선"],
    ),
  ],
};
