import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LENDING = {
  id: "bc-nav-lending", tag: "3장 대출 잔액", question: "담보를 맡긴 수량과 갚을 수량은 어떻게 다르게 기록될까?",
  scenes: follow([
    {
      target: null, node: ["대출 잔액", "담보와 대출", "갚을 수량"],
      title: "대출과 담보의 장부", subtitle: "담보와 대출 → 갚을 수량",
      takeaway: "**담보와 대출**을 따로 적고 시간이 지나며 남은 빚이 얼마인지 확인한다.",
      narration: "이자가 붙은 대출 잔액을 먼저 찾고 담보 가치가 달라질 때 두 서비스가 확인하는 조건을 비교한다.",
      mentions: ["담보와 대출"],
    },
    {
      target: "blockchain/aave-v3", node: ["이자와 담보", "빌린 수량", "현재 빚"],
      title: "대출 뒤 시간이 지나면 무엇이 변할까?", subtitle: "빌린 수량 → 현재 빚",
      takeaway: "**빌린 수량**부터 지금까지 쌓인 이자를 따라간다.",
      narration: "한 사용자가 담보를 맡기고 자산을 빌렸다. 같은 시점의 담보 가치와 갚아야 할 금액을 장부에서 각각 찾는다.",
      mentions: ["빌린 수량"],
    },
    {
      target: "blockchain/compound-v3", node: ["대출 기준", "기준 자산", "담보별 기록"],
      title: "장부에서 담보는 어느 쪽에 적힐까?", subtitle: "기준 자산 → 담보별 기록",
      takeaway: "**기준 자산**의 잔액 옆에 자산별로 맡긴 담보를 적는다.",
      narration: "빌리기 전과 후의 잔액 부호를 비교한다. 더 빌릴 수 있는지를 살필 때와 이미 빌린 금액을 확인할 때 쓰는 기준을 나누어 읽는다.",
      mentions: ["기준 자산"],
    },
  ], fromParent(["7권 거래 결과", "2부 권리와 상환", "3장 대출 잔액"], 1), "오늘 갚아야 하는 금액"),
} satisfies ShortExplainerSpec;
