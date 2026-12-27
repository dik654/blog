import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 3권 모형과 가격 › 모형과 오차 › 경로와 격자 · 도입 뒤 3.1 제곱항 → 3.2 경로 평균 → 3.3 격자 계산
const diagram = tradeDiagram([
  { label: "제곱항", before: "100에서 ±1.26", after: "보정 약 1.59" },
  { label: "경로 평균", before: "5·0·10·0", after: "평균 3.75" },
  { label: "격자 계산", before: "지급 0·0·10", after: "앞 칸 0.2" },
], {
  path: ["3권 모형과 가격", "모형과 오차", "경로와 격자"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_GRID_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-grid",
  tag: "3장 경로와 격자",
  question: "오늘 가격을 어떻게 계산할까?",
  scenes: [
    {
      label: "출발",
      title: "만기 지급을 오늘로 옮긴다",
      subtitle: "본문의 예시로 보는 경로와 격자",
      diagram: diagram(0, "시간을 나눈다", [
        "계산하는 방향", "경로", "오늘부터 만기", "격자", "만기부터 오늘",
      ]),
      takeaway: "가격이 갈 **경로**를 그리거나 만기부터 거꾸로 계산한다.",
      narration: "가격이 조금 움직일 때 남는 제곱항을 확인하고, 경로를 여러 번 그리거나 격자를 거슬러 오늘 값을 구한다.",
      mentions: ["경로"],
    },
    {
      label: "제곱항",
      title: "가격이 내려도 남는 항",
      subtitle: "3.1 · 제곱항 (가정)",
      diagram: diagram(1, "변화를 제곱한다", [
        "100에서 1.26 상승", "기울기만 쓸 때", "252", "제곱값 변화", "약 253.59",
      ]),
      takeaway: "오르든 내리든 제곱에서 **약 1.59**가 더 남는다.",
      narration: "가격이 100에서 101.26이 되면 제곱값은 약 253.59만큼 바뀐다. 기울기만 쓴 252와의 차이는 1.26의 제곱이다. 같은 폭으로 내릴 때에도 이 항은 양수다.",
      mentions: ["약 1.59"],
    },
    {
      label: "경로 평균",
      title: "네 경로를 둘씩 비교한다",
      subtitle: "3.2 · 경로 평균 (가정)",
      diagram: diagram(2, "두 쌍으로 묶는다", [
        "서로 반대인 경로", "첫 쌍 5와 0", "평균 2.5", "둘째 쌍 10과 0", "평균 5",
      ]),
      takeaway: "네 경로의 지급은 **평균 3.75**다. 아직 할인 전이다.",
      narration: "무작위 수와 부호를 뒤집은 수로 경로를 하나씩 만든다. 두 쌍의 평균은 2.5와 5다. 전체 평균은 같아도 계산 오차를 따질 때에는 한 쌍 안의 관계를 고려한다.",
      mentions: ["평균 3.75"],
    },
    {
      label: "격자 계산",
      title: "가운데 칸을 한 번 옮긴다",
      subtitle: "3.3 · 격자 계산 (가정)",
      diagram: diagram(3, "만기를 거슬러", [
        "주가 100", "가운데 굽음", "0.1", "시간 간격", "0.01년",
      ]),
      takeaway: "**0.01년**을 거슬러 계산하면 가운데 값은 0.2다.",
      narration: "주가 90, 100, 110에서 만기 지급이 0, 0, 10이다. 가운데 굽음 0.1과 연 변동성 20%를 넣은 예에서 굽음의 몫은 20이다. 시간 간격을 곱해 얻은 0.2는 한 칸 전의 근삿값이다.",
      mentions: ["0.01년"],
    },
  ],
};
