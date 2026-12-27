import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { trace } from "./trace.ts";

export const ASSET_CHAPTER = {
  id: "review-custody-and-orders", tag: "8장 자산 기록", question: "지갑 잔액으로 무엇을 알까?",
  scenes: trace("출금 내역", "한 개씩 세 건", {
    title: "보관하던 자산 세 개가 나갔다", subtitle: "한 개씩 세 번 출금한 예를 따라간다",
    compare: ["출금 전후 수량", "처음", "10개", "남은 양", "7개"],
    takeaway: "**출금 내역**에서 지갑과 장부를 연결할 거래를 고른다.",
    narration: "이용자들이 맡긴 같은 종류의 자산 열 개 중 세 개가 나갔다. 다른 입출금이나 수수료는 없다고 하고, 그중 첫 번째 출금부터 확인한다.",
    mentions: ["출금 내역"],
  }, [
    {
      target: "isms-aml/vasp-wallet-security", node: ["출금 승인", "출금 세 건", "승인한 수량"],
      title: "승인한 대로 한 개가 나갔을까?", subtitle: "대상과 수량을 실행 기록과 대조한다",
      compare: ["첫 번째 출금", "승인", "한 개", "실행", "한 개"],
      takeaway: "**승인한 수량**과 실제로 보낸 수량을 비교한다.",
      narration: "첫 번째 요청에서 승인한 수량과 받을 곳을 찾았다. 실행 기록에서 두 값이 모두 일치하는지 확인하고 같은 방법으로 나머지 두 건을 살핀다.",
      mentions: ["승인한 수량"],
    },
    {
      target: "isms-aml/vasp-custody-management", node: ["보관 대조", "승인한 수량", "남은 수량"],
      title: "누구에게 몇 개를 돌려줘야 할까?", subtitle: "이용자별 장부와 보관 수량을 대조한다",
      compare: ["같은 시점에 비교", "돌려줄 수량", "7개", "보관 수량", "7개"],
      takeaway: "**남은 수량**과 이용자에게 돌려줘야 할 수량을 같은 시점에 비교한다.",
      narration: "일곱 개를 보관하고 있다는 사실만으로 이용자에게 얼마를 돌려줘야 하는지 알 수는 없다. 이용자별 잔액을 합해 같은 자산의 보관 수량과 맞춰 본다.",
      mentions: ["남은 수량"],
    },
    {
      target: "isms-aml/vasp-unfair-trading", node: ["주문 검토", "남은 수량", "주문 이력"],
      title: "시장에서는 어떤 주문이 있었을까?", subtitle: "주문과 체결 이력으로 질문을 바꾼다",
      compare: ["거래가 이뤄진 과정", "주문 기록", "시각과 수량", "체결 기록", "가격과 수량"],
      takeaway: "**주문 이력**과 체결 기록을 시간순으로 놓아야 거래 과정을 볼 수 있다.",
      narration: "장부와 지갑의 수량은 맞았다. 그 자산이 시장에서 어떻게 거래됐는지 알아보려면 별도 자료가 필요하다. 주문 시점의 정보와 실제 체결 내용을 대조한다.",
      mentions: ["주문 이력"],
    },
  ], { path: ["2권 거래 검토", "2부 자산", "8장 자산 기록"], origin: { x: 222, y: 25 } }),
} satisfies ShortExplainerSpec;
