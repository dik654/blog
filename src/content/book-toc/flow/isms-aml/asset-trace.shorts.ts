import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const ASSET_PART = {
  id: "review-asset-trace", tag: "2부 자산", question: "수량이 맞으면 충분할까?",
  scenes: trace("자산 기록", "남은 양 7개", {
    title: "남은 수량은 일곱 개다", subtitle: "누가 세 건을 승인했는지 찾는다",
    compare: ["세 건에 한 개씩", "출금 전", "10개", "출금 후", "7개"],
    takeaway: "**자산 기록**의 수량만 보면 누가 승인했는지 알 수 없다.",
    narration: "잔액은 정확히 일곱 개다. 잘못된 요청까지 장부에 그대로 옮겨 적었다면 수량은 맞아도 문제가 남는다. 개별 승인이 적힌 기록을 찾는다.",
    mentions: ["자산 기록"],
  }, [
    {
      target: "custody-and-orders", node: ["보관 점검", "출금 내역", "승인 기록"],
      title: "세 건의 승인을 실행 기록과 연결한다", subtitle: "금액과 대상이 모두 일치하는지 본다",
      compare: ["한 건씩 비교", "승인 내역", "세 건", "실행 내역", "세 건"],
      takeaway: "**승인 기록**을 실행 내역에 한 건씩 대응시킨다.",
      narration: "건수가 같아도 대상이나 수량이 바뀌면 결과는 달라진다. 어느 지갑에서 얼마가 나갔는지 승인 당시의 내용과 대조한다.",
      mentions: ["승인 기록"],
    },
    {
      target: null, node: ["주문 확인", "승인 기록", "주문 시각"],
      title: "주문 시점은 별도 기록에서 찾는다", subtitle: "출금과 주문은 기록하는 사건이 다르다",
      compare: ["질문이 달라진다", "출금 기록", "누가 승인했나", "주문 기록", "언제 체결됐나"],
      takeaway: "**주문 시각**과 체결 당시 상황은 시장 기록에서 확인한다.",
      narration: "지갑에서 자산이 나간 시각과 시장에서 주문이 체결된 시각은 다를 수 있다. 시장에서 일어난 일을 이해하려면 주문과 체결 자료를 따로 확인한다.",
      mentions: ["주문 시각"],
    },
  ], { path: ["2권 거래 검토", "2부 자산"], origin: { x: 222, y: 99 } }),
} satisfies ShortExplainerSpec;
