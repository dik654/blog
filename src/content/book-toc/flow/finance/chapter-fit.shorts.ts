import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 3권 모형과 가격 › 모형과 오차 › 모형의 가정 · 도입 뒤 4.1 모형 보정 → 4.2 금리 모형 → 4.3 부도 모형
const diagram = tradeDiagram([
  { label: "모형 보정", before: "세 곳 모두 20%", after: "오차 합 14%p" },
  { label: "금리 모형", before: "연 변동성 1%", after: "연 2bp" },
  { label: "부도 모형", before: "위험강도 연 2%", after: "부도 약 1.98%" },
], {
  path: ["3권 모형과 가격", "모형과 오차", "모형의 가정"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_FIT_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-fit",
  tag: "4장 모형의 가정",
  question: "한 숫자로 충분할까?",
  scenes: [
    {
      label: "출발",
      title: "행사가가 다른 세 옵션",
      subtitle: "본문의 예시로 보는 모형의 가정",
      diagram: diagram(0, "같은 만기", [
        "시장에서 본 변동성", "90 풋", "30%", "110 콜", "24%",
      ]),
      takeaway: "중앙의 20%로는 **90 풋**과 110 콜을 함께 맞출 수 없다.",
      narration: "한 가지 변동성으로 여러 옵션을 설명할 때 생기는 오차와 금리·부도 모형이 내놓는 수치의 뜻을 살핀다.",
      mentions: ["90 풋"],
    },
    {
      label: "모형 보정",
      title: "중앙만 맞추면 무엇이 남을까",
      subtitle: "4.1 · 모형 보정 (가정)",
      diagram: diagram(1, "양쪽을 비교한다", [
        "가운데는 20%", "90 풋", "30%", "110 콜", "24%",
      ]),
      takeaway: "세 곳에 20%를 넣으면 절대 **오차 합**은 14%p다.",
      narration: "행사가에 따라 관찰한 변동성은 30%, 20%, 24%다. 가운데 값으로 통일하면 양끝에서 10%포인트와 4%포인트가 어긋난다. 가격 오차와 구분해서 읽는다.",
      mentions: ["오차 합"],
    },
    {
      label: "금리 모형",
      title: "2년 앞의 금리를 본다",
      subtitle: "4.2 · 금리 모형 (가정)",
      diagram: diagram(2, "곡선을 본다", [
        "같은 변동성 가정", "해마다", "1%", "2년 구간 누적", "2%",
      ]),
      takeaway: "두 값을 곱하면 모형의 평균 몫은 **연 2bp**다.",
      narration: "2년까지 각 구간의 선도금리가 같은 크기로 흔들린다고 놓는다. 연 1%와 2년 동안 쌓인 2%를 곱하면 0.02%다. 이 값은 무차익 모형의 평균 항으로 실제 금리 전망과 구분한다.",
      mentions: ["연 2bp"],
    },
    {
      label: "부도 모형",
      title: "1년을 무사히 넘길 확률",
      subtitle: "4.3 · 부도 모형 (가정)",
      diagram: diagram(3, "생존을 먼저 본다", [
        "강도가 일정할 때", "생존확률", "약 98.02%", "부도확률", "약 1.98%",
      ]),
      takeaway: "생존확률을 1에서 빼면 **약 1.98%**가 남는다.",
      narration: "가격 모형에서 부도가 발생하는 강도를 연 2%로 일정하게 둔다. 그러면 1년 뒤까지 생존할 확률은 약 98.02%다. 이 숫자를 실제 부도 빈도로 해석하지 않는다.",
      mentions: ["약 1.98%"],
    },
  ],
};
