import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_TOKEN_CLAIM = {
  id: "bc-nav-token-claim", tag: "2부 권리와 상환", question: "계정의 수량 가운데 얼마를 돌려받을 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["권리와 상환", "계정의 수량", "상환 조건"],
      title: "빌린 금액과 돌려받을 자산", subtitle: "계정의 수량 → 상환 조건",
      takeaway: "**상환 조건**을 살펴 내가 받을 자산과 갚아야 할 자산을 구별한다.",
      narration: "매매로 수량이 변한 계정에서 빌린 금액과 담보, 상환을 청구할 상대를 따로 표시한다.",
      mentions: ["상환 조건"],
    },
    {
      target: "lending", node: ["대출 잔액", "담보와 대출", "갚을 수량"],
      title: "담보를 맡긴 수량과 갚을 수량은 어떻게 다르게 기록될까?", subtitle: "대출과 담보의 장부",
      takeaway: "**담보와 대출**을 따로 적고 시간이 지나며 남은 빚이 얼마인지 확인한다.",
      narration: "이자가 붙은 대출 잔액을 먼저 찾고 담보 가치가 달라질 때 두 서비스가 확인하는 조건을 비교한다.",
      mentions: ["담보와 대출"],
    },
    {
      target: "redemption", node: ["상환 청구", "보유한 토큰", "행사할 권리"],
      title: "화면에 표시된 한 단위를 어디에서 돌려받을까?", subtitle: "토큰을 현금으로 돌려받는 과정",
      takeaway: "**보유한 토큰**마다 현금으로 돌려받을 수 있는 조건과 상대가 다르다.",
      narration: "발행과 담보, 매매와 상환을 나누고 토큰별로 보유자가 행사할 수 있는 권리를 대조한다.",
      mentions: ["보유한 토큰"],
    },
  ], fromParent(["7권 거래 결과", "2부 권리와 상환"], 2), "담보를 돌려받는 조건"),
} satisfies ShortExplainerSpec;
