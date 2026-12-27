import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 1권 돈과 청구권 · 도입 뒤 1부 예금과 송금 → 2부 돈을 받을 권리
const diagram = tradeDiagram([
  { label: "예금과 송금", before: "보낼 6억 원", after: "하루만 빌린다" },
  { label: "돈을 받을 권리", before: "나중에 받을 돈", after: "오늘 가치로 할인" },
], {
  path: ["금융", "1권 돈과 청구권"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_BASE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-base",
  tag: "1권 돈과 청구권",
  question: "통장의 돈은 어디서 생길까?",
  scenes: [
    {
      label: "출발",
      title: "공장이 10억 원을 빌린다",
      subtitle: "거래 한 건으로 보는 돈과 청구권",
      diagram: diagram(0, "은행의 두 기록", [
        "대출 직후", "빌려준 돈", "10억 원 증가", "공장 예금", "10억 원 증가",
      ]),
      takeaway: "은행의 장부에서 대출과 **공장 예금**이 함께 늘었다.",
      narration: "공장 통장을 채운 것은 은행의 지급 약속이다. 은행이 받을 돈과 바로 보낼 수 있는 돈의 시점에 주목해 보자.",
      mentions: ["공장 예금"],
    },
    {
      label: "1부",
      title: "지금 쓸 수 있는 돈은?",
      subtitle: "1부 · 예금과 송금 (가정)",
      diagram: diagram(1, "오늘 필요한 돈", [
        "오늘의 부족분", "필요한 돈", "20억 원", "바로 쓸 돈", "14억 원",
      ]),
      takeaway: "오늘 20억 원이 필요해도 **바로 쓸 돈**은 14억 원이다.",
      narration: "은행이 나중에 받을 대금이 있어도 지금 비는 6억 원은 따로 마련해야 한다. 다른 은행에서 하루 동안 빌릴 때의 금리를 계산해 본다.",
      mentions: ["바로 쓸 돈"],
    },
    {
      label: "2부",
      title: "3년 뒤 받을 돈에 값을 매긴다",
      subtitle: "2부 · 돈을 받을 권리 (가정)",
      diagram: diagram(2, "언제 받는가", [
        "표면금리 연 3%", "액면", "100만 원", "할인율 5%", "약 94만 6천 원",
      ]),
      takeaway: "액면이 **100만 원**인 채권도 오늘 값은 100만 원과 다를 수 있다.",
      narration: "3년 동안 3만 원, 3만 원, 103만 원을 받는 약속을 연 5%로 할인한다. 약속한 금액이 없는 주식에서는 채권자에게 주고 남을 몫이 얼마인지도 따져야 한다.",
      mentions: ["100만 원"],
    },
  ],
};
