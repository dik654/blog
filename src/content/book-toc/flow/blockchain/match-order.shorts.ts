import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_MATCH_ORDER = {
  id: "bc-nav-match-order", tag: "1장 주문 처리", question: "주문을 전송한 때와 결과가 확정된 때는 얼마나 다를까?",
  scenes: follow([
    {
      target: null, node: ["주문 처리", "보낸 주문", "결제 기록"],
      title: "주문과 거래의 확정", subtitle: "보낸 주문 → 결제 기록",
      takeaway: "**보낸 주문**에서 체결한 수량을 찾고 기록을 확정한 시점을 확인한다.",
      narration: "주문을 받아 정산하는 두 시장을 비교한 뒤 별도의 체인 사례에서 기록이 확정되는 단계를 찾아본다.",
      mentions: ["보낸 주문"],
    },
    {
      target: "blockchain/dydx", node: ["주문 후보", "전파한 주문", "체결 기록"],
      title: "보낸 주문이 어디에 남았을까?", subtitle: "전파한 주문 → 체결 기록",
      takeaway: "각 노드가 본 **주문 후보**와 블록에 남은 체결 결과를 대조한다.",
      narration: "같은 주문을 받은 두 노드가 잠시 서로 다른 호가를 볼 수 있다. 블록을 처리한 뒤 두 장부에 공통으로 남은 결과를 찾아본다.",
      mentions: ["주문 후보"],
    },
    {
      target: "blockchain/hyperliquid", node: ["체결과 잔액", "승인한 주문", "계정의 변화"],
      title: "매매를 승인한 순간에 잔액도 바뀔까?", subtitle: "승인한 주문 → 계정의 변화",
      takeaway: "**승인한 주문**을 실제로 체결한 수량과 대조한다.",
      narration: "사용자가 누른 버튼에서 출발해 계정의 담보와 보유 수량이 달라지는 시점을 표시한다. 누가 어느 단계에 관여하는지도 따라간다.",
      mentions: ["승인한 주문"],
    },
    {
      target: "blockchain/giwa-chain", node: ["체인 확정", "받은 블록", "확정된 범위"],
      title: "어느 블록까지 확정됐을까?", subtitle: "받은 블록 → 확정된 범위",
      takeaway: "노드가 **받은 블록**과 확정한 블록의 위치를 함께 표시한다.",
      narration: "이번에는 GIWA의 노드가 보는 세 표시를 비교한다. 앱에서 어떤 기록을 읽었는지 확인한 뒤 그 시점에 확정된 범위를 찾아본다.",
      mentions: ["받은 블록"],
    },
  ], fromParent(["7권 거래 결과", "1부 교환 정산", "1장 주문 처리"], 1), "전송과 체결 사이의 기록"),
} satisfies ShortExplainerSpec;
