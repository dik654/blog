import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 1권 돈과 청구권 › 돈을 받을 권리 · 도입 뒤 3장 채권과 주식 → 4장 상품별 청구권
const diagram = tradeDiagram([
  { label: "채권과 주식", before: "채권의 지급", after: "오늘 값으로 환산" },
  { label: "상품별 청구권", before: "원금 100억 원", after: "손실 15억 원" },
], {
  path: ["금융", "1권 돈과 청구권", "돈을 받을 권리"],
  origin: { x: 222, y: 99 },
});

export const FINANCE_ASSETS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-assets",
  tag: "2부 돈을 받을 권리",
  question: "약속한 돈을 누가 먼저 받을까?",
  scenes: [
    {
      label: "출발",
      title: "회사가 갚을 순서를 정한다",
      subtitle: "거래 한 건으로 보는 돈을 받을 권리",
      diagram: diagram(0, "지급 순서", [
        "회사 자금", "채권자", "먼저 받을 몫", "주주", "나중에 남는 몫",
      ]),
      takeaway: "**주주**의 몫은 약속한 지급을 마친 뒤에 남는다.",
      narration: "약속한 현금흐름부터 가격으로 바꾼 뒤, 지급에 순서가 있을 때 현금이 줄어들면 누가 먼저 손실을 받는지 살핀다.",
      mentions: ["주주"],
    },
    {
      label: "3장",
      title: "3년 뒤 액면을 돌려받는다",
      subtitle: "3장 · 채권과 주식 (가정)",
      diagram: diagram(1, "시점을 바꾼다", [
        "액면 100만 원", "첫해와 둘째 해", "각 3만 원", "마지막 해", "103만 원",
      ]),
      takeaway: "**마지막 해**에는 이자 3만 원과 원금 100만 원을 받는다.",
      narration: "연 3%로 3년간 이자를 지급한다. 이자와 원금을 받는 날짜가 다르므로 각각의 오늘 값을 구해 더한다.",
      mentions: ["마지막 해"],
    },
    {
      label: "4장",
      title: "대출을 세 몫으로 나눈다",
      subtitle: "4장 · 상품별 청구권 (가정)",
      diagram: diagram(2, "끝에서 줄인다", [
        "선순위 70억 원", "중순위 20억 원", "5억 원 손실", "후순위 10억 원", "10억 원 손실",
      ]),
      takeaway: "**손실 15억 원**은 마지막 순위부터 깎는다.",
      narration: "대출을 70억, 20억, 10억 원씩 나눠 순서를 매긴다. 손실이 15억 원이면 후순위 몫 10억 원이 사라진 뒤 중순위가 나머지 5억 원을 잃는다.",
      mentions: ["손실 15억 원"],
    },
  ],
};
