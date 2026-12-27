import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_REDEMPTION = {
  id: "bc-nav-redemption", tag: "4장 상환 청구", question: "화면에 표시된 한 단위를 어디에서 돌려받을까?",
  scenes: follow([
    {
      target: null, node: ["상환 청구", "보유한 토큰", "행사할 권리"],
      title: "토큰을 현금으로 돌려받는 과정", subtitle: "보유한 토큰 → 행사할 권리",
      takeaway: "**보유한 토큰**마다 현금으로 돌려받을 수 있는 조건과 상대가 다르다.",
      narration: "발행과 담보, 매매와 상환을 나누고 토큰별로 보유자가 행사할 수 있는 권리를 대조한다.",
      mentions: ["보유한 토큰"],
    },
    {
      target: "blockchain/stablecoin-overview", node: ["상환 방식", "토큰 한 단위", "상환 경로"],
      title: "한 단위의 가치를 무엇으로 뒷받침할까?", subtitle: "토큰 한 단위 → 상환 경로",
      takeaway: "네 가지 사례에서 **상환 경로**를 하나씩 짚는다.",
      narration: "가격표에 보인 숫자를 적고 같은 토큰을 가져갔을 때 누구에게 무엇을 요구할 수 있는지 살펴본다. 그 경로가 열리는 조건도 기록한다.",
      mentions: ["상환 경로"],
    },
    {
      target: "blockchain/usdc-circle", node: ["발행과 회수", "입금한 달러", "지급 기록"],
      title: "입금한 100달러는 어디를 거칠까?", subtitle: "입금한 달러 → 지급 기록",
      takeaway: "**입금한 달러**와 발행한 토큰의 수량을 대조한다.",
      narration: "입금부터 발행까지 기록한 뒤 방향을 돌려 토큰을 회수하고 돈을 지급하는 과정을 따라간다. 중간에 시장에서 거래된 가격은 따로 적어 둔다.",
      mentions: ["입금한 달러"],
    },
    {
      target: "blockchain/dai-maker", node: ["담보 장부", "맡긴 자산", "부채 기록"],
      title: "발행한 금액은 어디에 적힐까?", subtitle: "맡긴 자산 → 부채 기록",
      takeaway: "**담보 장부**의 양쪽에서 맡긴 자산과 생긴 부채를 찾는다.",
      narration: "한 보관함을 정해 담보를 넣기 전과 후를 비교한다. 여기에 남은 빚이 어떤 조건에서 달라질 수 있는지 해당 예제의 설정을 확인한다.",
      mentions: ["담보 장부"],
    },
    {
      target: "blockchain/rwa-composition", node: ["펀드 지분", "보유한 토큰", "현금 회수 절차"],
      title: "화면 속 잔액으로 무엇을 청구할 수 있을까?", subtitle: "보유한 토큰 → 현금 회수 절차",
      takeaway: "**펀드 지분**의 평가액과 현금을 받는 절차를 구별한다.",
      narration: "토큰 보유자를 기록하는 곳에서 자산을 운용하는 곳까지 따라간다. 지분을 파는 경우와 상환을 신청하는 경우의 상대를 각각 표시한다.",
      mentions: ["펀드 지분"],
    },
  ], fromParent(["7권 거래 결과", "2부 권리와 상환", "4장 상환 청구"], 2)),
} satisfies ShortExplainerSpec;
