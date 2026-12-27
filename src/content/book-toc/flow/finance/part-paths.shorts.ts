import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 3권 모형과 가격 › 모형과 오차 · 도입 뒤 3장 경로와 격자 → 4장 모형의 가정
const diagram = tradeDiagram([
  { label: "경로와 격자", before: "네 경로", after: "평균 3.75" },
  { label: "모형의 가정", before: "변동성 가정", after: "오차 합 14%p" },
], {
  path: ["금융", "3권 모형과 가격", "모형과 오차"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_PATHS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-paths",
  tag: "2부 모형과 오차",
  question: "만기의 지급에서 오늘 값까지 어떻게 갈까?",
  scenes: [
    {
      label: "출발",
      title: "하루 동안 가격이 흔들린다",
      subtitle: "거래 한 건으로 보는 모형과 오차",
      diagram: diagram(0, "한 번의 변화", [
        "출발 가격 100", "오르면", "101.26", "내리면", "98.74",
      ]),
      takeaway: "위아래로 흔들린 **출발 가격 100**을 제곱해 본다.",
      narration: "오르거나 내린 폭이 같아도 가격을 제곱하면 기울기만으로는 설명할 수 없는 항이 남는다. 경로와 격자는 이 움직임을 계산에 담는 방법이다.",
      mentions: ["출발 가격 100"],
    },
    {
      label: "3장",
      title: "두 쌍의 지급을 평균 낸다",
      subtitle: "3장 · 경로와 격자 (가정)",
      diagram: diagram(1, "지급을 합친다", [
        "할인 전 지급", "첫째 쌍", "5와 0", "둘째 쌍", "10과 0",
      ]),
      takeaway: "네 경로의 지급을 평균 내면 **3.75**다.",
      narration: "첫째 쌍은 5와 0, 둘째 쌍은 10과 0이다. 네 값을 평균 내고 지급일에 맞춰 할인한다. 경로 수에 따른 오차도 따로 본다.",
      mentions: ["3.75"],
    },
    {
      label: "4장",
      title: "모든 옵션에 20%를 쓴다면",
      subtitle: "4장 · 모형의 가정 (가정)",
      diagram: diagram(2, "호가와 견준다", [
        "행사가가 다른 옵션", "90 풋", "30%", "110 콜", "24%",
      ]),
      takeaway: "**90 풋**과 110 콜에서 오차가 각각 10%p와 4%p다.",
      narration: "가운데 변동성 20%로는 양쪽의 변동성을 동시에 설명하기 어렵다. 가정을 바꿔 세 호가를 맞춘 뒤에는 큰 이동을 줬을 때의 차이도 따진다.",
      mentions: ["90 풋"],
    },
  ],
};
