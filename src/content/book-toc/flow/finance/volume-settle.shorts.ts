import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { tradeDiagram } from "./trade-diagram.ts";

// 금융 › 5권 정산과 손실 · 도입 뒤 1부 거래와 정리 → 2부 원자료 대조 → 3부 만기와 손실
const diagram = tradeDiagram([
  { label: "거래와 정리", before: "한 점 25만 원", after: "50만 원 손실" },
  { label: "원자료 대조", before: "체결 시각", after: "주문 과정 확인" },
  { label: "만기와 손실", before: "만기와 담보", after: "현금 수요 확인" },
], {
  path: ["금융", "5권 정산과 손실"],
  origin: { x: 222, y: 173 },
});

export const FINANCE_SETTLE_FLOW_SHORT: ShortExplainerSpec = {
  id: "fi-settle",
  tag: "5권 정산과 손실",
  question: "거래를 끝내고도 무엇이 남을까?",
  scenes: [
    {
      label: "출발",
      title: "한 계약이 2포인트 내렸다",
      subtitle: "거래 한 건으로 보는 정산과 손실",
      diagram: diagram(0, "2포인트 하락", [
        "지수선물 한 계약", "매수가", "330", "정산가", "328",
      ]),
      takeaway: "계좌에는 **2포인트**가 얼마의 현금으로 찍힐까?",
      narration: "지수선물을 330에 사서 328에 정산한다. 숫자를 돈으로 바꾸려면 계약 한 건의 단위가 필요하다.",
      mentions: ["2포인트"],
    },
    {
      label: "1부",
      title: "계좌에서 빠져나간 돈",
      subtitle: "1부 · 거래와 정리 (가정)",
      diagram: diagram(1, "승수를 적용한다", [
        "다른 입출금 없음", "정산 전", "300만 원", "정산 뒤", "250만 원",
      ]),
      takeaway: "**50만 원 손실**을 반영하자 250만 원이 남았다.",
      narration: "2포인트를 잃은 계약 한 건에 승수 25만 원을 적용했다. 손실을 정산한 뒤에는 계약을 유지하기에 남은 잔액이 충분한지 확인한다.",
      mentions: ["50만 원 손실"],
    },
    {
      label: "2부",
      title: "손실의 원인을 되짚는다",
      subtitle: "2부 · 원자료 대조 (가정)",
      diagram: diagram(2, "기록을 맞춘다", [
        "한 주문의 기록", "입력부터 수정", "0.25초", "수정부터 취소", "0.25초",
      ]),
      takeaway: "**한 주문의 기록**에 남은 0.5초를 둘로 나눠 본다.",
      narration: "입력 이후 수정 시각과 취소 시각을 대조한다. 각 시스템 시계가 같은 기준인지 확인하고 대화와 반대편 주문도 맞춰 봐야 한다.",
      mentions: ["한 주문의 기록"],
    },
    {
      label: "3부",
      title: "만기 전에 돈이 모자라면",
      subtitle: "3부 · 만기와 손실 (가정)",
      diagram: diagram(3, "언제 낼까", [
        "빚 80억 원", "자산 100억 원", "내 몫 20억 원", "자산 90억 원", "내 몫 10억 원",
      ]),
      takeaway: "빚이 그대로면 **내 몫**은 20억 원에서 10억 원으로 줄어든다.",
      narration: "자산가치가 100억 원에서 90억 원으로 내리고 빚은 80억 원이 남은 예다. 만기에 받을 돈이 있더라도 그 전에 담보를 보충할 현금이 필요할 수 있다.",
      mentions: ["내 몫"],
    },
  ],
};
