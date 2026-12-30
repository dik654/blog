import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_CARRY_BLOCK = {
  id: "bc-nav-carry-block", tag: "6장 원문 전파", question: "블록을 받았다는 기록만으로 원문도 찾을 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["원문 전파", "받은 블록", "원문 위치"],
      title: "블록 원문을 전하는 경로", subtitle: "받은 블록 → 원문 위치",
      takeaway: "**받은 블록**을 다른 사람이 읽을 수 있도록 원문이 남은 곳을 찾는다.",
      narration: "연결한 상대를 확인한 뒤 블록 원문과 그 식별값이 어디에서 다시 만나는지 살핀다.",
      mentions: ["받은 블록"],
    },
    {
      target: "blockchain/commonware-deep-dive", node: ["전체 경로", "블록 한 건", "원문과 결정"],
      title: "같은 블록은 어디에 두 번 등장할까?", subtitle: "블록 한 건 → 원문과 결정",
      takeaway: "**블록 한 건**을 고르면 전달한 원문과 결정한 기록을 함께 찾을 수 있다.",
      narration: "Commonware에서 블록을 보내는 쪽과 순서를 정하는 쪽이 무엇을 주고받는지 따라간다. 마지막에 결과를 읽을 곳도 짚는다.",
      mentions: ["블록 한 건"],
    },
    {
      target: "blockchain/commonware-crypto-p2p", node: ["상대 확인", "새 연결", "확인한 상대"],
      title: "어느 참여자에게서 메시지가 왔을까?", subtitle: "새 연결 → 확인한 상대",
      takeaway: "**확인한 상대**의 공개 키와 메시지를 함께 받는다.",
      narration: "Alice와 Bob이 새 연결을 열고 서로를 확인한다. Alice 쪽에서 전송 요청을 받은 때와 Bob의 프로그램이 7번 채널에서 메시지를 읽은 때를 나눠 본다.",
      mentions: ["새 연결", "확인한 상대"],
    },
    {
      target: "blockchain/commonware-broadcast", node: ["원문 찾기", "자료 식별값", "찾아낸 블록"],
      title: "원문보다 식별값이 먼저 왔다면?", subtitle: "자료 식별값 → 찾아낸 블록",
      takeaway: "**자료 식별값**으로 잠시 보관한 원문을 찾는다.",
      narration: "블록을 받은 때와 그 블록이 필요해진 때는 다를 수 있다. 중간에 보관한 자료가 있는 경우와 다시 요청해야 하는 경우를 대조한다.",
      mentions: ["자료 식별값"],
    },
  ], fromParent(["1권 합의", "3부 구현 대조", "6장 원문 전파"], 1), "블록의 이름과 본문"),
} satisfies ShortExplainerSpec;
