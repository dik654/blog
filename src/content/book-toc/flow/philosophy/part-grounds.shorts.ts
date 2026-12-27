import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 1권 기초 › 판단의 근거 · 도입 뒤 1장 추론과 지식 → 2장 선택과 권력 → 3장 설명과 이해
const diagram = claimDiagram([
  { label: "추론과 지식", before: "카드 결제 90곳", after: "식당·약국 50곳" },
  { label: "선택과 권력", before: "찬성 60가구", after: "야간 근무 15가구" },
  { label: "설명과 이해", before: "중국어 90점", after: "답을 고른 능력" },
], {
  path: ["철학", "1권 기초", "판단의 근거"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_GROUNDS_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-grounds",
  tag: "1부 판단의 근거",
  question: "어떤 근거가 더 필요할까?",
  scenes: [
    {
      label: "첫 판단",
      title: "카드로 업종을 맞힐까?",
      subtitle: "(가정) 한 가지 단서로 내린 판단",
      diagram: diagram(0, "업종을 안다", [
        "가게 100곳에서 카드 결제", "전자제품", "40곳 모두", "다른 업종", "60곳 중 50곳",
      ]),
      takeaway: "**카드 결제** 한 가지만 보고 가게 업종을 알아낼 수 있을까?",
      narration: "카드 결제 하나만 보고 전자제품 가게라고 판단했다. 이처럼 근거 하나로 결론을 내릴 때 빠진 것이 없는지 가게에서 시작해 표결과 시험 점수까지 짚어 보자.",
      mentions: ["카드 결제"],
    },
    {
      label: "1장",
      title: "전자제품 가게 말고도 카드를 받는다",
      subtitle: "1장 · 추론과 지식 (가정)",
      diagram: diagram(1, "반례가 있다", [
        "카드 결제 90곳의 업종", "전자제품", "40곳", "식당과 약국", "50곳",
      ]),
      takeaway: "**카드 결제**만 보고 업종을 맞혀도 근거는 약하다.",
      narration: "전자제품 가게 40곳 말고도 식당과 약국 50곳에서 카드를 쓴다. 카드 결제로 업종을 우연히 맞힐 수는 있어도 안다고 할 만한 근거는 더 필요하다.",
      mentions: ["카드 결제", "50곳"],
    },
    {
      label: "2장",
      title: "찬성표만 보면 놓치는 사정",
      subtitle: "2장 · 선택과 권력 (가정)",
      diagram: diagram(2, "누가 빠졌을까", [
        "밤 10시 뒤 영업 금지", "찬성 60가구", "소음이 줄기를", "반대 40가구", "야간 근무 15가구",
      ]),
      takeaway: "밤에 장을 봐야 할 **15가구**에게도 전면 금지가 타당할까?",
      narration: "판단이 여러 사람의 행동을 묶을 때는 빠진 사정도 따져야 한다. 60가구가 밤 10시 이후 영업을 막자고 해도 야간 근무를 마친 뒤 약과 식료품을 사야 하는 15가구가 있다.",
      mentions: ["15가구", "야간 근무"],
    },
    {
      label: "3장",
      title: "90점 뒤에 규칙표가 있다",
      subtitle: "3장 · 설명과 이해 (가정)",
      diagram: diagram(3, "뜻도 알까", [
        "중국어 90점의 정답 수", "익숙한 질문", "80개 중 78개", "새 질문", "20개 중 12개",
      ]),
      takeaway: "**90점**은 답을 고른 능력의 증거다. 이해까지 입증할까?",
      narration: "무엇을 설명하려는지에 따라서도 근거가 달라진다. 규칙표로 중국어 90점을 받은 작업자의 답을 보고 문제를 푸는 능력은 인정할 수 있지만, 그 점수만으로 누가 뜻을 알았는지 가리기는 어렵다.",
      mentions: ["90점", "답을 고른 능력"],
    },
  ],
};
