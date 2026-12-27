import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 3권 모형과 가격 › 시장 자료 읽기 › 가격과 민감도 · 도입 뒤 1.1 헤지 수량 → 1.2 조기 행사 → 1.3 변동성 차이
const diagram = tradeDiagram([
  { label: "헤지 수량", before: "금액상 40계약", after: "매도 32계약" },
  { label: "조기 행사", before: "주가 80", after: "즉시 행사 20" },
  { label: "변동성 차이", before: "콜 24%", after: "차이 −6%p" },
], {
  path: ["3권 모형과 가격", "시장 자료 읽기", "가격과 민감도"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_QUOTES_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-quotes",
  tag: "1장 가격과 민감도",
  question: "가격이 늘 같은 폭으로 움직일까?",
  scenes: [
    {
      label: "출발",
      title: "1억 원의 가격 변화를 줄인다",
      subtitle: "본문의 예시로 보는 가격과 민감도",
      diagram: diagram(0, "함께 움직일까", [
        "두 가격", "현물", "1억 원어치", "선물 한 계약", "250만 원",
      ]),
      takeaway: "금액만 맞추면 **1억 원**에 40계약이다. 두 가격의 움직임은 어떨까?",
      narration: "두 가격이 함께 움직이는 정도로 헤지 수량을 조정하고, 옵션의 행사 시점과 거래 가격에 담긴 변동성을 살핀다.",
      mentions: ["1억 원"],
    },
    {
      label: "헤지 수량",
      title: "두 가격의 움직임을 맞춘다",
      subtitle: "1.1 · 헤지 수량 (가정)",
      diagram: diagram(1, "기울기를 곱한다", [
        "기울기 0.8", "현물 금액", "1억 원", "선물 한 계약", "250만 원",
      ]),
      takeaway: "40계약에 **기울기 0.8**을 곱하면 32계약이다.",
      narration: "현물 1억 원을 선물 한 계약의 금액 250만 원으로 나누면 40계약이다. 현물 변화와 선물 변화의 회귀 기울기가 0.8로 유지된다는 조건에서 매도 수량은 32계약이다.",
      mentions: ["기울기 0.8"],
    },
    {
      label: "조기 행사",
      title: "한 기간 더 기다린다면",
      subtitle: "1.2 · 조기 행사 (가정)",
      diagram: diagram(2, "기다릴까", [
        "행사가 100인 풋", "지금 행사", "20", "대기 가치", "약 15.24",
      ]),
      takeaway: "하락한 가지에서 **지금 행사**한 20이 15.24보다 크다.",
      narration: "지금 팔 권리를 쓰면 100에서 80을 뺀 20을 받는다. 다음 지급 4와 36에 모형의 가중치 0.625와 0.375를 곱해 합치고 1.05로 나누면 약 15.24다.",
      mentions: ["지금 행사"],
    },
    {
      label: "변동성 차이",
      title: "행사가가 다른 두 옵션",
      subtitle: "1.3 · 변동성 차이 (가정)",
      diagram: diagram(3, "만기를 맞춘다", [
        "역산 변동성", "110 콜", "24%", "90 풋", "30%",
      ]),
      takeaway: "콜에서 풋을 빼면 변동성 차이가 **−6%p**다.",
      narration: "만기가 같은 옵션의 가격에서 변동성을 거꾸로 구한다. 행사가 110인 콜의 24%에서 행사가 90인 풋의 30%를 뺀다. 이 차이만으로 주가가 내려갈지 알 수는 없다.",
      mentions: ["−6%p"],
    },
  ],
};
