import type { ShortExplainerSpec } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: horizon(범위 안과 밖, 길게 굴리기, 하위목표) → detour(완벽한 시뮬레이터) → 후보 선별.
 * 숫자는 모두 한계 연구(독립 연구진, 시뮬레이션 중심)의 저자 보고값: 순위 신뢰 5~10스텝, 20스텝 목표에서 같은 계산 예산 47%,
 * 전문가 하위목표 76%, 완벽한 시뮬레이터 92% → 41%, 후보 8개 선별 65% → 77%.
 */
export const JEPA_HORIZON_SHORT: ShortExplainerSpec = {
  id: "jepa-horizon",
  tag: "계획 범위 · 한계 연구",
  question: "목표가 몇 스텝 앞이면 표현 공간에서 굴린 후보의 순위를 믿을 수 있을까?",
  scenes: [
    {
      label: "범위 안",
      title: "목표가 굴린 끝 근처면 순위가 갈린다",
      subtitle: "후보 행동 셋을 표현 공간에서 굴린다",
      diagram: {
        nodes: [
          { id: "now", label: "현재 표현", role: "지금 장면", x: C[0], y: R[0], tone: "base" },
          { id: "cands", label: "후보 행동 셋", role: "각각 5스텝", x: C[1], y: R[0], tone: "accent" },
          { id: "end", label: "굴린 끝", role: "후보마다 다름", x: C[0], y: R[1], tone: "base" },
          { id: "goal", label: "목표 표현", role: "5스텝 앞", x: C[1], y: R[1], tone: "store" },
          { id: "best", label: "가장 가까운 후보", role: "하나만 남는다", x: C[0], y: R[2], w: 284, tone: "accent" },
        ],
        edges: [
          { from: "now", to: "cands" },
          { from: "end", to: "best" },
        ],
        pulses: [
          { from: "now", to: "cands", kind: "request" },
          { from: "end", to: "best", kind: "payload", delay: 0.4 },
        ],
        highlight: ["cands", "best"],
      },
      takeaway: "목표가 **굴린 끝** 근처면 거리가 후보를 가른다",
      narration: "현재 표현에서 후보 행동 셋을 각각 5스텝 굴리면 굴린 끝이 후보마다 다른 점에 놓인다. 목표 표현이 5스텝 앞이라 거리를 재면 가장 가까운 후보 하나가 남는다.",
      mentions: ["현재 표현", "후보 행동 셋", "굴린 끝", "목표 표현", "가장 가까운 후보"],
    },
    {
      label: "범위 밖",
      title: "목표가 20스텝 앞이면 굴린 끝이 모두 멀다",
      subtitle: "5스텝 굴림은 4분의 1만 닿는다",
      diagram: {
        nodes: [
          { id: "end", label: "굴린 끝", role: "모두 멂", x: C[0], y: R[0], tone: "base" },
          { id: "goal", label: "목표 표현", role: "20스텝 앞", x: C[1], y: R[0], tone: "warn" },
          { id: "tie", label: "순위 흐림", role: "거리 차가 작다", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "end", to: "goal", dashed: true }],
        pulses: [{ from: "end", to: "goal", kind: "payload" }],
        marks: [{ x: 144, y: 148, text: "5 ÷ 20 = 25%만 닿는다", anchor: "middle" }],
        highlight: ["goal", "tie"],
      },
      takeaway: "목표가 **범위 밖**이면 거리 순위가 흐려진다",
      narration: "목표 표현이 20스텝 앞이면 5스텝 굴린 끝은 어느 후보든 목표에서 비슷하게 멀다. 거리 차가 작아 순위 흐림이 생기고, 굴림은 목표 길이의 25%만 닿는다.",
      mentions: ["굴린 끝", "목표 표현", "순위 흐림"],
    },
    {
      label: "길게",
      title: "굴리는 길이를 목표까지 늘리면 순위가 돌아온다",
      subtitle: "같은 계산 예산에서도 47%",
      diagram: {
        nodes: [
          { id: "end", label: "굴린 끝", role: "목표까지 늘림", x: C[0], y: R[0], tone: "accent" },
          { id: "goal", label: "목표 표현", role: "20스텝 앞", x: C[1], y: R[0], tone: "base" },
          { id: "rank", label: "순위 복구", role: "20스텝까지 확인", x: C[0], y: R[1], w: 284, tone: "store" },
          { id: "budget", label: "계산 예산", role: "5스텝일 때와 같게", x: C[0], y: R[2], w: 284, tone: "base" },
        ],
        edges: [{ from: "end", to: "rank" }],
        pulses: [{ from: "end", to: "rank", kind: "payload" }],
        marks: [{ x: 144, y: 218, text: "5스텝 30% → 30스텝 47%", anchor: "middle" }],
        highlight: ["rank", "budget"],
      },
      takeaway: "범위를 늘리는 쪽이 **계산 예산**보다 먼저다",
      narration: "굴린 끝을 목표까지 늘리면 시험한 가장 먼 20스텝까지 순위 복구가 확인된다. 후보 수를 줄여 계산 예산을 5스텝일 때와 같게 맞춰도 재계획 성공률이 30%에서 47%로 올랐다.",
      mentions: ["굴린 끝", "순위 복구", "계산 예산"],
    },
    {
      label: "하위목표",
      title: "가까운 하위목표를 주면 76%까지 오른다",
      subtitle: "다만 전문가 영상에서 가져온 값",
      diagram: {
        nodes: [
          { id: "goal", label: "목표 표현", role: "사진 하나면 30%", x: C[0], y: R[0], tone: "base" },
          { id: "sub", label: "하위목표", role: "5스텝 앞", x: C[1], y: R[0], tone: "accent" },
          { id: "expert", label: "전문가 영상", role: "같은 시연에서 가져옴", x: C[0], y: R[1], w: 284, tone: "warn" },
        ],
        edges: [{ from: "sub", to: "expert", dir: "none" }],
        marks: [
          { x: 144, y: 148, text: "성공 76%", anchor: "middle" },
          { x: 144, y: 176, text: "스스로 만드는 법은 열린 문제", anchor: "middle" },
        ],
        highlight: ["sub", "expert"],
      },
      takeaway: "76%는 **전문가가 준** 하위목표 값이다",
      narration: "목표 사진 하나 대신 5스텝 앞 하위목표를 연달아 주면 성공 76%였다. 하위목표를 같은 시연의 전문가 영상에서 꺼냈으니 방법의 값이 아니라 상한에 가깝다.",
      mentions: ["하위목표", "전문가 영상", "성공 76%"],
    },
    {
      label: "완벽",
      title: "예측이 완벽해도 점수 규칙이 우회를 벌준다",
      subtitle: "시뮬레이터로 후보를 평가해도 92% → 41%",
      diagram: {
        nodes: [
          { id: "goal", label: "목표 표현", role: "20스텝 앞", x: C[0], y: R[0], tone: "base" },
          { id: "sim", label: "시뮬레이터", role: "예측 오차 0", x: C[1], y: R[0], tone: "store" },
          { id: "score", label: "거리 점수", role: "가까울수록 좋음", x: C[0], y: R[1], w: 284, tone: "accent" },
        ],
        edges: [{ from: "sim", to: "score" }],
        pulses: [{ from: "sim", to: "score", kind: "payload" }],
        marks: [
          { x: 144, y: 148, text: "우회가 필요하면 처음엔 더 멀어짐", anchor: "middle" },
          { x: 144, y: 176, text: "성공 92% → 41%", anchor: "middle" },
        ],
        highlight: ["sim", "score"],
      },
      takeaway: "원인은 예측기가 아니라 **점수 규칙**이다",
      narration: "실제 시뮬레이터가 결과를 정확히 알려 줘도 거리 점수는 우회가 필요한 행동을 낮게 매긴다. 목표가 5스텝 앞일 때 92%였던 성공이 20스텝 앞에서는 41%로 떨어졌다.",
      mentions: ["시뮬레이터", "거리 점수", "우회가 필요", "41%"],
    },
    {
      label: "고르기",
      title: "범위 안의 일에서는 후보 고르기가 쓸모 있다",
      subtitle: "행동 정책이 낸 후보 8개 가운데 하나",
      diagram: {
        nodes: [
          { id: "vla", label: "행동 정책", role: "후보 8개 제안", x: C[0], y: R[0], tone: "base" },
          { id: "wm", label: "월드 모델", role: "하나를 고름", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "vla", to: "wm" }],
        pulses: [{ from: "vla", to: "wm", kind: "payload" }],
        marks: [
          { x: 144, y: 100, text: "성공 65% → 77%", anchor: "middle" },
          { x: 144, y: 126, text: "16개 과제, 악화 없음", anchor: "middle" },
          { x: 144, y: 168, text: "새 물체·새 동작은 0 근처", anchor: "middle", tone: "warn" },
        ],
        highlight: ["wm"],
      },
      takeaway: "고르는 일은 **범위 안**에서만 도움이 된다",
      narration: "행동 정책이 후보 8개를 내면 월드 모델이 하나를 골라 성공률이 65%에서 77%로 올랐고 어느 과제도 나빠지지 않았다. 새 물체·새 동작에서는 두 방식 모두 0 근처에 머물렀다.",
      mentions: ["행동 정책", "월드 모델", "65%", "77%", "새 물체·새 동작"],
    },
  ],
};
