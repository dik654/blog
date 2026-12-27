import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_SWAP_POOL = {
  id: "bc-nav-swap-pool", tag: "2장 교환 수량", question: "같은 수량을 넣어도 나오는 양은 왜 다를까?",
  scenes: follow([
    {
      target: null, node: ["교환 수량", "넣은 수량", "받은 수량"],
      title: "풀에서 나가는 수량", subtitle: "넣은 수량 → 받은 수량",
      takeaway: "풀의 잔액과 수수료가 다르면 **넣은 수량**이 같아도 받는 양이 달라질 수 있다.",
      narration: "한 번의 교환에서 풀의 두 잔액이 어떻게 변하고 어느 시점에 남은 금액을 정산하는지 비교한다.",
      mentions: ["넣은 수량"],
    },
    {
      target: "blockchain/uniswap-v2", node: ["두 자산의 풀", "교환 전 잔액", "교환 후 잔액"],
      title: "두 자산이 든 풀에서 얼마가 나갔을까?", subtitle: "교환 전 잔액 → 교환 후 잔액",
      takeaway: "풀의 두 잔액을 **교환 전 잔액**과 각각 비교한다.",
      narration: "한 자산을 보내고 다른 자산을 받았다. 마지막에 풀에 얼마가 남았는지 세어 교환 내역과 맞춰 본다.",
      mentions: ["교환 전 잔액"],
    },
    {
      target: "blockchain/uniswap-v3", node: ["가격 구간", "현재 가격", "다음 구간"],
      title: "교환 도중 경계를 넘으면 무엇이 달라질까?", subtitle: "현재 가격 → 다음 구간",
      takeaway: "**가격 구간**이 바뀌는 지점에서 거래에 쓰이는 유동성을 다시 본다.",
      narration: "주문을 두 부분으로 나누어 경계에 닿기까지 쓴 수량과 그 뒤에 쓴 수량을 기록한다. 마지막에는 두 구간에서 받은 양을 더한다.",
      mentions: ["가격 구간"],
    },
    {
      target: "blockchain/uniswap-v4", node: ["차액 정산", "거래별 증감", "남은 차액"],
      title: "여러 교환을 마치고 무엇을 옮길까?", subtitle: "거래별 증감 → 남은 차액",
      takeaway: "자산마다 **거래별 증감**을 합쳐 남은 금액을 찾는다.",
      narration: "100개를 내고 98개를 받는 예를 따라간다. 교환을 계산한 시점과 실제로 자산을 옮겨 기록을 맞춘 시점을 구별한다.",
      mentions: ["거래별 증감"],
    },
    {
      target: "blockchain/curve-stable", node: ["교환 견적", "입력 1,000", "실수령량"],
      title: "천 단위를 넣어 얼마를 받을까?", subtitle: "입력 1,000 → 실수령량",
      takeaway: "서로 다른 표시 단위를 맞춘 뒤 **교환 견적**을 읽는다.",
      narration: "예제로 주어진 두 자산의 잔액에서 시작한다. 교환량을 계산하는 단계와 수수료를 빼는 단계에서 숫자가 어떻게 달라지는지 살핀다.",
      mentions: ["교환 견적"],
    },
  ], fromParent(["7권 거래 결과", "1부 교환 정산", "2장 교환 수량"], 2)),
} satisfies ShortExplainerSpec;
