import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(본문 절 4개 가운데 2절 components와 4절 applications는 h2 바로 아래에 이미 절 전체를 보이는 Viz가 있어 새로 만들지 않았다).
 * 같은 길(왼쪽 위 → 오른쪽 위 → 오른쪽 아래 → 왼쪽 아래 → …)에 상자를 하나씩 더해 가는 틀이다. 장면은 절마다 3개다.
 * 1차 차분의 수치는 바로 아래 증가분 예측 그림과 같다.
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

export const OVERVIEW_HEAD_SHORT: ShortExplainerSpec = { id: "arima-head-overview", ...head("예측 계약", "기준선은 무엇을 먼저 정하고 만드나?", [
  ["시계열 한 줄", "관측값 한 줄"],
  ["예측 계약", "대상·시점 고정"],
  ["약정상성", "평균·분산 일정"],
  ["차분", "4, 3, 5, 4"],
  ["되돌리기", "116 → 120 → 124"],
], [
  [3, "계약", "모델보다 먼저 예측 조건을 고정하고 ARMA의 전제를 확인한다", "1절 · 예측 계약과 약정상성", "**예측 계약**을 고정한 뒤 **약정상성**을 확인한다", "맞힐 대상, 관측 간격, 예측 범위, 예측 시점에 알 수 있는 정보를 먼저 정한다. ARMA에 넣을 값의 평균과 분산이 일정하고, 두 시점 사이의 공분산이 시차에만 달리는지 본다."],
  [4, "차분", "오르는 level은 직전 값을 빼 증가분으로 바꾼다", "1절 · 차분", "**차분**은 level을 지우고 증가분을 남긴다", "예시 값 100, 104, 107, 112, 116에서 직전 값을 빼면 증가분 4, 3, 5, 4가 나온다. 차분을 과하게 하면 유용한 느린 신호도 지워진다."],
  [5, "되돌리기", "예측한 증가분은 누적해 원래 level로 되돌린다", "1절 · 되돌리기", "**되돌리기**에서는 마지막 관측값에 예측 증가분을 더한다", "다음 두 증가분을 각각 4로 예측했다고 하자. 마지막 값 116에 4를 더하면 120이고 한 번 더 4를 더하면 124다."],
]) };

export const MODELING_HEAD_SHORT: ShortExplainerSpec = { id: "arima-head-modeling", ...head("후보와 검증", "후보는 어떻게 만들고 무엇이 결론을 내나?", [
  ["시점 자르기", "미래 안 섞음"],
  ["ACF·PACF", "후보 좁힘"],
  ["AIC·BIC", "후보 비교"],
  ["잔차 점검", "Ljung–Box"],
  ["구간 오차", "origin마다 기록"],
], [
  [3, "후보", "시점으로 자른 자료에서만 후보를 좁히고 견준다", "3절 · cutoff와 후보", "**시점 자르기**를 먼저 하고 **ACF·PACF**와 **AIC·BIC**로 후보를 정한다", "무작위로 섞으면 미래 정보가 학습에 들어간다. cutoff 앞의 자료에서 ACF·PACF로 후보 차수를 좁히고 AIC·BIC로 견준다. 이 plot은 확정 규칙이 아니라 진단이다."],
  [4, "점검", "남은 상관은 잔차로 확인한다", "3절 · 잔차", "**잔차 점검**은 여러 lag에 남은 상관을 한꺼번에 본다", "Ljung–Box는 여러 lag의 잔차 상관을 한꺼번에 검정한다. 점수가 좋아도 미래 오차가 최소라는 보장은 없다."],
  [5, "구간", "forecast origin을 앞으로 옮기며 오차를 기록한다", "3절 · rolling origin", "**구간 오차**를 origin마다 기록해야 한 번의 우연을 가린다", "한 번의 holdout은 우연히 쉽거나 어려울 수 있다. origin을 앞으로 옮기며 매번 전처리·차분 차수·적합을 그 시점까지의 자료로 다시 하고 같은 horizon의 오차를 기록한다."],
]) };
