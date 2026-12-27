import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * ai/time-features의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다.
 * 숫자와 날짜는 해당 절 본문과 그림의 설명용 예다.
 */
type Box = readonly [label: string, role: string];
/** 상자 여섯 자리. 첫 장면부터 두 줄을 쓰도록 둘째 상자를 아랫줄에 둔다. */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
] as const;

function diagram(boxes: readonly Box[], added: number) {
  const nodes: ShortNode[] = boxes.map(([label, role], i) => ({ id: `n${i}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i >= boxes.length - added ? "accent" : "base" }));
  const edges = boxes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], highlight: nodes.slice(-added).map((node) => node.id) };
}

/* 2절 lag */
const L: readonly Box[] = [["cutoff", "08-01 00:00"], ["k칸 전", "관측 순서"], ["Δ시간 전", "as-of 값"], ["도착 시각", "cutoff 이하"], ["차이 Δk", "두 값의 뺄셈"], ["빈 이력", "0과 구분"]];

export const TF_LAG: ShortExplainerSpec = {
  id: "tf-lag",
  tag: "2절 lag",
  question: "몇 칸? 며칠?",
  scenes: [
    { label: "칸", title: "같은 entity를 정렬해 k칸 앞을 본다", subtitle: "observation lag", diagram: diagram(L.slice(0, 2), 2), takeaway: "**k칸 전**은 관측 개수로 센 과거다", narration: "cutoff를 고정한 뒤 같은 entity의 기록을 정렬한다. k칸 전은 지금 위치에서 k번째 이전 관측이다.", mentions: ["cutoff", "k칸 전"] },
    { label: "시간", title: "칸 수가 아니라 시간 길이로 거슬러 간다", subtitle: "duration lag", diagram: diagram(L.slice(0, 3), 1), takeaway: "**Δ시간 전**은 **k칸 전**과 다른 질문이다", narration: "간격이 불규칙한 거래에서는 이전 7개 거래와 최근 7일이 갈린다. Δ시간 전은 cutoff에서 Δ를 뺀 무렵에 확정된 값이고, k칸 전과 고르는 과거가 다르다.", mentions: ["Δ시간 전", "k칸 전", "cutoff"] },
    { label: "도착", title: "일어난 날이 과거여도 늦게 오면 뺀다", subtitle: "available time", diagram: diagram(L.slice(0, 4), 1), takeaway: "**도착 시각**이 늦으면 lag 후보가 아니다", narration: "7월 매출이 8월 5일에 정산된다면 8월 1일에는 모르는 값이다. 도착 시각이 cutoff 이하인 기록에서만 lag를 고른다.", mentions: ["도착 시각", "cutoff"] },
    { label: "차이", title: "두 lag 값을 빼 변화를 본다", subtitle: "level 대신 변화", diagram: diagram(L.slice(0, 5), 1), takeaway: "**차이 Δk**는 y와 같은 단위의 변화량이다", narration: "차이 Δk는 지금 값에서 k칸 앞 값을 뺀 것이다. 두 값 모두 cutoff에 도착해 있어야 한다.", mentions: ["차이 Δk", "cutoff"] },
    { label: "빈 칸", title: "이력이 모자란 것도 정보로 남긴다", subtitle: "후보는 ACF로 좁힘", diagram: diagram(L, 1), takeaway: "**빈 이력**은 0으로 몰래 채우지 않는다", narration: "첫 k개 행에는 lag가 없다. 0이 실제 값인 자료라면 빈 이력은 결측과 표시 열로 남기고, ACF로 좁힌 후보는 rolling-origin 검증에서 다시 판정한다.", mentions: ["빈 이력"] },
  ],
};

/* 3절 rolling */
const W: readonly Box[] = [["cutoff c", "값 20은 제외"], ["7일 창", "c−7d부터"], ["평균 10", "8, 12, 10"], ["관측 수", "3건, 끝 c−2"], ["EMA", "α만큼 섞음"], ["창 길이", "반응과 안정"]];

export const TF_ROLLING: ShortExplainerSpec = {
  id: "tf-roll",
  tag: "3절 창 통계",
  question: "창에 무엇이 드나?",
  scenes: [
    { label: "양끝", title: "왼쪽 끝은 넣고 cutoff는 뺀다", subtitle: "[c−7d, c)", diagram: diagram(W.slice(0, 2), 2), takeaway: "**7일 창**은 **cutoff c** 직전까지다", narration: "7일 창은 c−7일 기록을 포함하고 cutoff c 시각의 값은 뺀다. 창 안이어도 cutoff 뒤에 도착한 기록은 쓰지 못한다.", mentions: ["7일 창", "cutoff c"] },
    { label: "평균", title: "남은 세 값의 평균은 10이다", subtitle: "(8+12+10)/3", diagram: diagram(W.slice(0, 3), 1), takeaway: "**평균 10**은 창 안 값 셋에서 나온다", narration: "창에 든 값이 8, 12, 10이면 평균 10이다. c−8의 값 4는 창 밖이다.", mentions: ["평균 10"] },
    { label: "개수", title: "몇 건인지와 얼마나 최근인지 함께 둔다", subtitle: "count와 freshness", diagram: diagram(W.slice(0, 4), 1), takeaway: "**관측 수**가 있어야 드문 이력을 가려낸다", narration: "같은 평균이라도 한 번 본 값과 백 번 본 값은 다르다. 관측 수는 3건이고 마지막 관측은 c−2라고 함께 적는다.", mentions: ["관측 수", "c−2"] },
    { label: "EMA", title: "오래된 값은 버리지 않고 옅게 남긴다", subtitle: "이전 몫 1−α", diagram: diagram(W.slice(0, 5), 1), takeaway: "**EMA**는 먼 과거의 weight를 지수로 줄인다", narration: "EMA는 직전 확정값을 α만큼, 이전 상태를 1−α만큼 섞는다. α가 크면 빠르게 반응하고 작으면 오래 기억한다.", mentions: ["EMA"] },
    { label: "길이", title: "짧은 창과 긴 창은 서로 다른 것을 얻는다", subtitle: "업무 시간 척도", diagram: diagram(W, 1), takeaway: "**창 길이**는 반응 속도와 잡음의 거래다", narration: "짧은 창 길이는 변화를 빨리 따라가지만 잡음이 크고, 긴 창은 안정적인 대신 regime 변화를 늦게 반영한다.", mentions: ["창 길이"] },
  ],
};

/* 4절 cyclic */
const Y: readonly Box[] = [["23시와 0시", "숫자 차 23"], ["시계 간격", "1시간 차"], ["원 위 좌표", "cos와 sin"], ["거리 제곱", "약 0.068"], ["harmonic", "k=2, 3, …"], ["달력 특성", "휴일은 따로"]];

export const TF_CYCLIC: ShortExplainerSpec = {
  id: "tf-cycle",
  tag: "4절 주기",
  question: "끝과 시작을 잇기",
  scenes: [
    { label: "경계", title: "숫자로만 넣으면 가장 멀어 보인다", subtitle: "실제로는 한 시간", diagram: diagram(Y.slice(0, 2), 2), takeaway: "**23시와 0시**의 숫자 차이는 23이다", narration: "hour를 0부터 23까지의 수로만 넣으면 23시와 0시는 23만큼 떨어져 보인다. 시계 간격은 한 시간이다.", mentions: ["23시와 0시", "시계 간격"] },
    { label: "원", title: "한 주기를 원 한 바퀴에 얹는다", subtitle: "각도 2πx/T", diagram: diagram(Y.slice(0, 3), 1), takeaway: "**원 위 좌표** 두 개로 시각을 적는다", narration: "주기 T를 2π 한 바퀴에 대응시켜 원 위 좌표를 쓴다. sin 하나만 쓰면 다른 각도가 같은 값이 될 수 있어 cos와 함께 둔다.", mentions: ["원 위 좌표"] },
    { label: "거리", title: "경계 양쪽이 가까운 점이 된다", subtitle: "2−2cos(2π/24)", diagram: diagram(Y.slice(0, 4), 1), takeaway: "23시와 0시의 **거리 제곱**은 약 0.068이다", narration: "두 점의 거리 제곱은 각도 차의 cosine으로 정리된다. T=24에서 23시와 0시는 약 0.068이다.", mentions: ["거리 제곱", "23시와 0시"] },
    { label: "배수", title: "하루 안의 봉우리가 여럿이면 더한다", subtitle: "낮은 주파수부터", diagram: diagram(Y.slice(0, 5), 1), takeaway: "**harmonic**을 늘리면 모양과 과적합이 함께 는다", narration: "harmonic 쌍을 더하면 하루 두 번의 peak 같은 모양을 표현하기 쉽다. 대신 특성 수와 과적합 가능성이 늘어난다.", mentions: ["harmonic"] },
    { label: "달력", title: "불규칙한 달력 효과는 원에 맡기지 않는다", subtitle: "ablation으로 확인", diagram: diagram(Y, 1), takeaway: "휴일과 급여일은 **달력 특성**으로 따로 둔다", narration: "달의 길이, 휴일, 급여일은 규칙이 끊긴다. 별도의 달력 특성을 만들어 ablation한다.", mentions: ["달력 특성"] },
  ],
};

/* 5절 leakage */
const E: readonly Box[] = [["학습 구간", "1~3월"], ["평가 구간", "5월"], ["gap", "4월은 비움"], ["다음 fold", "origin 전진"], ["과거 replay", "당시 값 대조"], ["최종 test", "마지막에 연다"]];

export const TF_EVAL: ShortExplainerSpec = {
  id: "tf-eval",
  tag: "5절 평가",
  question: "과거를 어떻게 재현?",
  scenes: [
    { label: "방향", title: "과거로 배우고 뒤 구간을 맞힌다", subtitle: "fold 1", diagram: diagram(E.slice(0, 2), 2), takeaway: "**학습 구간**은 늘 **평가 구간**보다 앞이다", narration: "random K-fold는 미래 행으로 배워 과거를 맞힐 수 있다. 학습 구간을 origin 앞에 두고 평가 구간을 뒤에 둔다.", mentions: ["학습 구간", "평가 구간"] },
    { label: "gap", title: "정답 구간이 겹치면 사이를 비운다", subtitle: "끊을 경로를 먼저 적음", diagram: diagram(E.slice(0, 3), 1), takeaway: "**gap**은 정보가 건너는 길을 끊는다", narration: "label 구간이 길면 학습 정답이 평가 시기와 겹친다. 어떤 정보 경로를 끊는지 적은 뒤 gap을 둔다.", mentions: ["gap"] },
    { label: "전진", title: "origin을 한 칸씩 옮겨 반복한다", subtitle: "1~4월 학습, 6월 평가", diagram: diagram(E.slice(0, 4), 1), takeaway: "**다음 fold**도 과거에서 미래로 간다", narration: "다음 fold는 origin을 한 달 옮겨 1~4월로 배우고 6월을 평가한다. 모델을 다시 맞추는 주기도 운영과 같게 둔다.", mentions: ["다음 fold", "origin"] },
    { label: "replay", title: "특성 계산까지 그때로 되돌린다", subtitle: "snapshot 기준", diagram: diagram(E.slice(0, 5), 1), takeaway: "**과거 replay**로 특성 값 자체를 확인한다", narration: "과거 replay는 그때의 source snapshot에서 특성을 다시 만들어 값과 결측, 신선도를 대조하는 일이다.", mentions: ["과거 replay"] },
    { label: "test", title: "고르는 일이 끝날 때까지 닫아 둔다", subtitle: "선택과 분리", diagram: diagram(E, 1), takeaway: "**최종 test**는 선택에 쓰지 않는다", narration: "fold 선택, 특성 ablation, hyperparameter 조정이 끝날 때까지 최종 test 기간은 열지 않는다.", mentions: ["최종 test"] },
  ],
};
