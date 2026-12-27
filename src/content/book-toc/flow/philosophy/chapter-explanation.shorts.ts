import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 1권 기초 › 판단의 근거 › 설명과 이해 · 도입 뒤 3.1 원인 찾기 → 3.2 뜻의 이해
const diagram = claimDiagram([
  { label: "원인 찾기", before: "판매 많은 42일", after: "비가 온 36일" },
  { label: "뜻의 이해", before: "중국어 90점", after: "규칙표로 90점" },
], {
  path: ["1권 기초", "판단의 근거", "설명과 이해"],
  origin: { x: 66, y: 99 },
});

export const PHILOSOPHY_EXPLANATION_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-explanation",
  tag: "3장 설명과 이해",
  question: "결과만 보고 어디까지 알까?",
  scenes: [
    {
      label: "첫 판단",
      title: "우산이 많이 팔리면 사고가 늘어난다",
      subtitle: "(가정) 100일간의 판매량과 사고",
      diagram: diagram(0, "우산 탓이다", [
        "우산 판매량과 사고가 난 날", "많이 팔린 날", "42일 중 18일", "적게 팔린 날", "58일 중 7일",
      ]),
      takeaway: "우산이 잘 팔린 **42일** 중 18일에 사고가 났다.",
      narration: "우산이 잘 팔린 42일 중 18일, 덜 팔린 58일 중 7일에 사고가 났다. 우산 판매를 줄이면 사고도 줄어들까?",
      mentions: ["우산", "42일"],
    },
    {
      label: "원인 찾기",
      title: "우산 가게를 닫아도 길은 미끄럽다",
      subtitle: "3.1 · 원인 찾기 (가정)",
      diagram: diagram(1, "비가 원인일까", [
        "판매가 많은 42일 중 비가 온 36일", "비가 오면", "우산 수요 증가", "같은 비에", "노면도 미끄러움",
      ]),
      takeaway: "잘 팔린 42일 중 **36일**은 비가 왔다. 노면도 함께 살핀다.",
      narration: "우산 판매가 많은 42일 중 비가 온 날이 36일이다. 비가 우산 구매를 늘리고 길도 미끄럽게 했다면 판매를 막는 것과 배수를 개선하는 것은 효과가 다를 수 있다.",
      mentions: ["42일", "36일"],
    },
    {
      label: "뜻의 이해",
      title: "규칙표만 보고도 정답을 고른다",
      subtitle: "3.2 · 뜻의 이해 (가정)",
      diagram: diagram(2, "뜻도 알까", [
        "중국어 100문항에서 고른 정답", "익숙한 문제", "80개 중 78개", "새 조합", "20개 중 12개",
      ]),
      takeaway: "같은 **90점**이라도 누가 뜻을 아는지는 따로 묻는다.",
      narration: "규칙표로 익숙한 질문 78개와 새 질문 12개에 답해 90점을 받았다. 중국어를 모르는 작업자도 낼 수 있는 점수다. 그렇다고 작업자와 규칙표를 합친 체계 전체도 이해하지 못한다고 단정할 수는 없다.",
      mentions: ["규칙표", "90점"],
    },
  ],
};
