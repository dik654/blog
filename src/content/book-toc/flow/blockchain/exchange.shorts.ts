import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_EXCHANGE = {
  id: "bc-nav-exchange", tag: "1부 교환 정산", question: "주문한 수량과 실제로 받은 양이 같은가?",
  scenes: follow([
    {
      target: null, node: ["교환 정산", "교환 요청", "바뀐 잔액"],
      title: "교환이 끝나는 순간", subtitle: "교환 요청 → 바뀐 잔액",
      takeaway: "**바뀐 잔액**을 확인해야 두 자산을 얼마씩 주고받았는지 알 수 있다.",
      narration: "주문을 맞추는 시장과 자산을 모아 둔 풀에서 각각 무엇을 기준으로 교환 수량을 정하는지 살핀다.",
      mentions: ["바뀐 잔액"],
    },
    {
      target: "match-order", node: ["주문 처리", "보낸 주문", "결제 기록"],
      title: "주문을 전송한 때와 결과가 확정된 때는 얼마나 다를까?", subtitle: "주문과 거래의 확정",
      takeaway: "**보낸 주문**에서 체결한 수량을 찾고 기록을 확정한 시점을 확인한다.",
      narration: "주문을 받아 정산하는 두 시장을 비교한 뒤 별도의 체인 사례에서 기록이 확정되는 단계를 찾아본다.",
      mentions: ["보낸 주문"],
    },
    {
      target: "swap-pool", node: ["교환 수량", "넣은 수량", "받은 수량"],
      title: "같은 수량을 넣어도 나오는 양은 왜 다를까?", subtitle: "풀에서 나가는 수량",
      takeaway: "풀의 잔액과 수수료가 다르면 **넣은 수량**이 같아도 받는 양이 달라질 수 있다.",
      narration: "한 번의 교환에서 풀의 두 잔액이 어떻게 변하고 어느 시점에 남은 금액을 정산하는지 비교한다.",
      mentions: ["넣은 수량"],
    },
  ], fromParent(["7권 거래 결과", "1부 교환 정산"], 1), "주문한 양과 실제로 받은 양"),
} satisfies ShortExplainerSpec;
