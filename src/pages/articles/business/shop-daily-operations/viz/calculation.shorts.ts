import { compareRecords } from "../../../../../components/viz/compare-records.ts";

export const PAYMENT_CHECK = {
  id: "example-shop-card",
  ...compareRecords("카드 정산", "판매한 날과 통장에 돈이 들어온 날은 같을까?", [
    {
      label: "판매", left: ["주문 20건", "160,000원"], right: ["은행 입금", "확인 전"],
      title: "매출은 잡혔고 정산은 남았다",
      takeaway: "**주문 20건**의 합계가 판매일 장부에 남는다.",
      narration: "카드 결제 기록에 매출 16만 원이 찍혔다. 아직 정산 업체가 보낼 돈이 들어오지 않았으므로 통장의 입금 기록은 비어 있다.",
      mentions: ["주문 20건"],
    },
    {
      label: "정산", left: ["예시 수수료", "3,200원"], right: ["입금 예정액", "156,800원"],
      title: "예상 금액을 먼저 적는다",
      takeaway: "**예시 수수료** 2%를 적용한 금액을 매출에서 뺀다.",
      narration: "수수료를 2%로 가정해 계산하면 3천200원이다. 매출 16만 원에서 수수료를 뺀 15만6천800원을 입금 예정액으로 적는다.",
      mentions: ["예시 수수료"],
    },
    {
      label: "대조", left: ["정산 명세", "156,800원"], right: ["이틀 뒤 입금", "156,800원"],
      title: "통장에 찍힌 날에 맞춰 본다",
      takeaway: "**이틀 뒤 입금**과 정산 명세의 금액이 같다.",
      narration: "지급 명세에 적힌 주문과 실제 입금 내역을 대조한다. 이 예에서는 차이가 0원이다. 판매한 날의 매출을 다시 한 번 더하지 않는다.",
      mentions: ["이틀 뒤 입금"],
    },
  ]),
};
