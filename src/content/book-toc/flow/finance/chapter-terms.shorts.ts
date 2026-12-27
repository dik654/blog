import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 5권 정산과 손실 › 원자료 대조 › 거래의 근거 · 도입 뒤 3.1 스왑션 호가 → 3.2 판매 기록 → 3.3 내재상관 → 3.4 신용 구간
const diagram = tradeDiagram([
  { label: "스왑션 호가", before: "차이 10bp", after: "가치 차이 85만 원" },
  { label: "판매 기록", before: "18분 녹취", after: "전체 22분" },
  { label: "내재상관", before: "각각 20%", after: "약 17.32%" },
  { label: "신용 구간", before: "전체 손실 7", after: "구간별 3·4·0" },
], {
  path: ["5권 정산과 손실", "원자료 대조", "거래의 근거"],
  origin: { x: 222, y: 25 },
});

export const FINANCE_TERMS_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-terms",
  tag: "3장 거래의 근거",
  question: "가격 한 줄을 무엇과 대조할까?",
  scenes: [
    {
      label: "출발",
      title: "금리 차이가 10bp다",
      subtitle: "본문의 예시로 보는 거래의 근거",
      diagram: diagram(0, "무엇의 가격일까", [
        "스왑션의 조건", "선도금리", "4.00%", "행사가", "4.10%",
      ]),
      takeaway: "**행사가**와 선도금리의 차이가 곧 옵션값일까?",
      narration: "호가와 판매 시각을 원래 기록에서 찾고 두 자산의 상관과 손실 부담 순서가 계산에 들어가는 자리를 짚는다.",
      mentions: ["행사가"],
    },
    {
      label: "스왑션 호가",
      title: "선도금리와 행사가의 차이",
      subtitle: "3.1 · 스왑션 호가 (가정)",
      diagram: diagram(1, "호가를 읽는다", [
        "명목금액 1억 원", "선도스왑금리", "4.00%", "행사가", "4.10%",
      ]),
      takeaway: "10bp를 스왑 가치로 바꾸면 이 예에서 **85만 원**이다.",
      narration: "3개월 뒤 시작할 10년 스왑의 두 금리 차이를 스왑 가치 단위로 옮긴다. 이 계산에서 나온 85만 원과 스왑을 선택하는 권리에 내는 프리미엄을 구분한다.",
      mentions: ["85만 원"],
    },
    {
      label: "판매 기록",
      title: "녹취 앞뒤에는 무슨 일이 있었나",
      subtitle: "3.2 · 판매 기록 (가정)",
      diagram: diagram(2, "주문과 연결한다", [
        "18분 녹취", "고객 정보 확정", "14시 10분", "주문", "14시 32분",
      ]),
      takeaway: "**18분 녹취**는 정보 확정부터 주문까지의 22분 중 일부다.",
      narration: "14시 12분에 시작한 설명이 14시 30분에 끝났다. 주문까지 남은 2분 동안 무엇을 확인했는지와 당시 설명서가 어느 판이었는지도 기록에서 찾는다.",
      mentions: ["18분 녹취"],
    },
    {
      label: "내재상관",
      title: "두 종목이 만드는 지수",
      subtitle: "3.3 · 내재상관 (가정)",
      diagram: diagram(3, "상관을 되짚는다", [
        "두 종목에 반씩", "상관 0", "약 14.14%", "상관 0.5", "약 17.32%",
      ]),
      takeaway: "**상관 0.5**일 때 지수의 변동성은 약 17.32%다.",
      narration: "비중이 같고 변동성이 각각 20%인 두 종목에서 상관을 바꾸면 지수의 변동성도 바뀐다. 반대로 지수와 종목 옵션의 변동성에서 상관을 거꾸로 짚을 수도 있다.",
      mentions: ["상관 0.5"],
    },
    {
      label: "신용 구간",
      title: "손실이 두 구간을 다 채운다",
      subtitle: "3.4 · 신용 구간 (가정)",
      diagram: diagram(4, "전체 손실 7", [
        "7~10은 손실 0", "0~3 구간", "3", "3~7 구간", "4",
      ]),
      takeaway: "**전체 손실 7**은 셋째 구간에 닿지 않는다.",
      narration: "손실의 첫 3은 0부터 3까지의 구간에 넣는다. 남은 4는 3부터 7까지의 구간에 들어간다. 7부터 10까지의 구간이 손실을 받으려면 전체 손실이 7을 넘어야 한다.",
      mentions: ["전체 손실 7"],
    },
  ],
};
