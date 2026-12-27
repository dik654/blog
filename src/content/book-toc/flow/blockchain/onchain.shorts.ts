import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_ONCHAIN = {
  id: "bc-nav-onchain", tag: "7권 거래 결과", question: "거래가 끝난 뒤 누가 무엇을 돌려받을 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["거래 결과", "보낸 자산", "남은 권리"],
      title: "보낸 자산은 지금 어떤 권리로 남았을까?", subtitle: "교환과 대출, 상환의 장부",
      takeaway: "**거래 결과**에서 바뀐 잔액과 나중에 돌려받을 권리를 찾는다.",
      narration: "수량이 달라지는 순간을 표시한다. 주문을 냈을 때와 체결 뒤 실제로 잔액이 변한 때를 구별한다. 영수증에 적힌 수량과 청구할 수 있는 자산을 나란히 놓는다. 서로 다른 계약을 같은 조건으로 보지 않도록 한다.",
      mentions: ["거래 결과"],
    },
    {
      target: "exchange", node: ["교환 정산", "교환 요청", "바뀐 잔액"],
      title: "주문한 수량과 실제로 받은 양이 같은가?", subtitle: "교환이 끝나는 순간",
      takeaway: "**바뀐 잔액**을 확인해야 두 자산을 얼마씩 주고받았는지 알 수 있다.",
      narration: "주문을 맞추는 시장과 자산을 모아 둔 풀에서 각각 무엇을 기준으로 교환 수량을 정하는지 살핀다.",
      mentions: ["바뀐 잔액"],
    },
    {
      target: "token-claim", node: ["권리와 상환", "계정의 수량", "상환 조건"],
      title: "계정의 수량 가운데 얼마를 돌려받을 수 있을까?", subtitle: "빌린 금액과 돌려받을 자산",
      takeaway: "**상환 조건**을 살펴 내가 받을 자산과 갚아야 할 자산을 구별한다.",
      narration: "매매로 수량이 변한 계정에서 빌린 금액과 담보, 상환을 청구할 상대를 따로 표시한다.",
      mentions: ["상환 조건"],
    },
  ], fromParent(["7권 거래 결과"], 7), "계정에 남은 토큰 한 단위"),
} satisfies ShortExplainerSpec;
