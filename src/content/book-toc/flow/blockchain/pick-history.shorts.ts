import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PICK_HISTORY = {
  id: "bc-nav-pick-history", tag: "2장 기록 선택", question: "두 갈래로 나뉜 기록 중 무엇을 남길까?",
  scenes: follow([
    {
      target: null, node: ["기록 선택", "두 갈래 기록", "선택의 근거"],
      title: "두 기록 중 하나를 고르는 기준", subtitle: "두 갈래 기록 → 선택의 근거",
      takeaway: "**두 갈래 기록**에서 한쪽을 고르는 근거가 합의 방식마다 다르다.",
      narration: "분기의 무게를 따지는 방식과 주변의 응답을 표본으로 삼는 방식을 구분하고 장애를 어디까지 가정했는지 살핀다.",
      mentions: ["두 갈래 기록"],
    },
    {
      target: "blockchain/longest-chain", node: ["분기 무게", "두 갈래 기록", "선택한 분기"],
      title: "서로 다른 끝을 가리키면 어떻게 할까?", subtitle: "두 갈래 기록 → 선택한 분기",
      takeaway: "**선택한 분기**가 바뀌면 장부에 실린 거래도 달라질 수 있다.",
      narration: "한 부모 블록에 두 자식이 생겼다. 뒤에 블록이 더 붙기 전과 후에 노드가 어느 기록을 따라가는지 확인한다.",
      mentions: ["선택한 분기"],
    },
    {
      target: "blockchain/avalanche-consensus", node: ["표본 응답", "이웃의 선택", "누적한 판단"],
      title: "한 번 들은 의견으로 결정할까?", subtitle: "이웃의 선택 → 누적한 판단",
      takeaway: "작은 표본에서 확인한 **이웃의 선택**을 여러 번 살핀다.",
      narration: "노드 한 대가 일부 이웃에게 물어본 답을 적어 본다. 이번에 모은 응답과 지금까지 쌓인 판단을 구분한다.",
      mentions: ["이웃의 선택"],
    },
    {
      target: "blockchain/bft-theory", node: ["장애 가정", "서로 다른 답", "안전 조건"],
      title: "서로 다른 두 결정이 함께 나올 수 있을까?", subtitle: "서로 다른 답 → 안전 조건",
      takeaway: "**장애 가정**에 따라 같은 결정을 지킬 조건이 달라진다.",
      narration: "답이 늦은 참여자와 상대마다 다른 답을 보낸 참여자를 구별한다. 결과가 엇갈리지 않는 조건과 처리가 계속되는 조건을 나누어 본다.",
      mentions: ["장애 가정"],
    },
  ], fromParent(["1권 합의", "1부 거래 순서", "2장 기록 선택"], 2), "서로 다른 두 갈래의 끝"),
} satisfies ShortExplainerSpec;
