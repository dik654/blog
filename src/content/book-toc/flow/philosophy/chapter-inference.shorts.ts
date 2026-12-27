import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { claimDiagram } from "./claim-diagram.ts";

// 1권 기초 › 판단의 근거 › 추론과 지식 · 도입 뒤 1.1 반례 찾기 → 1.2 우연한 정답
const diagram = claimDiagram([
  { label: "반례 찾기", before: "카드 결제 90곳", after: "다른 업종 50곳" },
  { label: "우연한 정답", before: "멈춘 시계 10개", after: "1분 뒤 오답" },
], {
  path: ["1권 기초", "판단의 근거", "추론과 지식"],
  origin: { x: 222, y: 25 },
});

export const PHILOSOPHY_INFERENCE_FLOW_SHORT: ShortExplainerSpec = {
  id: "ph-inference",
  tag: "1장 추론과 지식",
  question: "맞힌 답은 모두 지식일까?",
  scenes: [
    {
      label: "첫 판단",
      title: "카드 받는 전자제품 가게",
      subtitle: "(가정) 가게 100곳",
      diagram: diagram(0, "전자제품 40곳", [
        "가게 100곳의 업종", "전자제품", "40곳", "그 밖의 업종", "60곳",
      ]),
      takeaway: "전자제품 가게 **40곳**이 다 카드를 받는다. 거꾸로 물어도 될까?",
      narration: "가게 100곳 중 전자제품 가게 40곳은 모두 카드를 받는다. 이때 카드를 받았으니 전자제품 가게라고 짐작했다면 그 판단을 깨뜨릴 가게가 있는지 찾아본다.",
      mentions: ["전자제품", "40곳"],
    },
    {
      label: "반례 찾기",
      title: "카드를 받는 약국도 있다",
      subtitle: "1.1 · 반례 찾기 (가정)",
      diagram: diagram(1, "업종은 모른다", [
        "카드 결제 90곳", "전자제품", "40곳 모두", "다른 업종", "60곳 중 50곳",
      ]),
      takeaway: "카드 결제 90곳 중 **50곳**은 식당이나 약국이다.",
      narration: "전자제품 가게 40곳에 식당과 약국 50곳을 더하면 카드 결제 90곳이다. 이 가운데 약국 한 곳만 찾아도 카드 결제만으로 업종을 확정한 추론은 무너진다. 그러면 결론을 맞혔을 때는 어떨까?",
      mentions: ["카드 결제", "50곳"],
    },
    {
      label: "우연한 정답",
      title: "멈춘 시계도 정각을 맞힌다",
      subtitle: "1.2 · 우연한 정답 (가정)",
      diagram: diagram(2, "4시를 맞혔다", [
        "4시 정각에서 1분이 지나면", "멈춘 시계", "그대로 4시", "실제 시각", "4시 1분",
      ]),
      takeaway: "멈춘 시계로 **4시**를 맞혀도 1분 뒤엔 틀린다.",
      narration: "멈춘 시계 10개 중 민아가 고른 시계는 마침 실제 시각인 4시를 가리켰다. 하지만 1분 뒤에도 그대로다. 정답을 맞혀도 근거가 사실을 따라갔는지 따져야 우연을 가려낼 수 있다.",
      mentions: ["멈춘 시계", "4시"],
    },
  ],
};
