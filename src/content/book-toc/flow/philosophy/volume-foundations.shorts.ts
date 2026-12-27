import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 철학 › 1권 기초 · 도입 뒤 1부 판단의 근거
const diagram = claimDiagram([
  { label: "판단의 근거", before: "시곗바늘은 4시", after: "1분 뒤에도 4시" },
  { label: "고친 주장", before: "처음의 정답", after: "우연히 맞힌 답" },
], {
  path: ["철학", "1권 기초"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_FOUNDATIONS_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-foundations",
  tag: "1권 기초",
  question: "잘 맞히면 믿어도 될까?",
  scenes: [
    {
      label: "첫 판단",
      title: "멈춘 시계가 정확히 4시를 가리켰다",
      subtitle: "(가정) 민아가 고른 시계",
      diagram: diagram(0, "시각을 안다", [
        "시계를 본 순간", "시곗바늘", "4시", "실제 시각", "4시",
      ]),
      takeaway: "시계가 **4시**를 맞혔다. 민아도 지금 시각을 안다고 할까?",
      narration: "민아가 지금 시각을 4시로 맞혔다. 이 정답을 얻은 길이 믿을 만한지 보려면 시간이 조금 지나도 그 시계를 믿을 수 있을지 물어보면 된다.",
      mentions: ["4시"],
    },
    {
      label: "1부",
      title: "1분 뒤에 같은 시계를 본다",
      subtitle: "1부 · 판단의 근거 (가정)",
      diagram: diagram(1, "시계가 멈췄다", [
        "1분 뒤 다시 본 시계", "시곗바늘", "4시", "실제 시각", "4시 1분",
      ]),
      takeaway: "**1분 뒤에도 4시**라면 처음엔 어쩌다 맞힌 셈이다.",
      narration: "시곗바늘이 1분 뒤에도 4시에 멈춰 있다. 맞힌 순간만 봐서는 시각을 제대로 짚었는지 알 수 없다. 이처럼 판단의 근거를 살피는 습관은 행동을 고르거나 원인을 찾을 때도 필요하다.",
      mentions: ["1분 뒤에도 4시"],
    },
    {
      label: "정리",
      title: "처음의 주장을 어디까지 줄일까?",
      subtitle: "정리 · 고친 주장 (가정)",
      diagram: diagram(2, "한 번은 맞았다", [
        "민아가 한 판단", "처음", "시각을 안다", "다시 보니", "우연한 정답",
      ]),
      takeaway: "확인한 사실은 **한 번은 맞았다**는 데까지다.",
      narration: "시계가 어떻게 움직였는지 확인하니 ‘시각을 안다’에서 ‘한 번은 맞았다’로 주장이 좁아졌다. 시험을 잘 치른 기계가 뜻까지 아는지 묻는 자리에서도 이 차이를 기억하자.",
      mentions: ["한 번은 맞았다"],
    },
  ],
};
