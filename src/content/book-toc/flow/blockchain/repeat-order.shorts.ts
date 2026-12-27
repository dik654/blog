import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_REPEAT_ORDER = {
  id: "bc-nav-repeat-order", tag: "1장 복제", question: "세 대가 같은 답을 내려면 무엇을 맞춰야 할까?",
  scenes: follow([
    {
      target: null, node: ["복제", "서로 다른 도착", "같은 처리 결과"],
      title: "컴퓨터 세 대의 처리 순서", subtitle: "서로 다른 도착 → 같은 처리 결과",
      takeaway: "같은 순서와 규칙을 정해야 세 컴퓨터에서 **같은 처리 결과**가 나온다.",
      narration: "거래를 구별하고 순서를 정한 뒤 같은 규칙으로 처리하는 과정을 본다.",
      mentions: ["같은 처리 결과"],
    },
    {
      target: "blockchain/distributed-systems", node: ["도착 시점", "두 거래", "서로 다른 순서"],
      title: "모두 같은 순서로 받았을까?", subtitle: "두 거래 → 서로 다른 순서",
      takeaway: "같은 **두 거래**가 컴퓨터마다 다른 순서로 도착할 수 있다.",
      narration: "한쪽에는 입금이 먼저 보이고 다른 쪽에는 출금이 먼저 보인다. 도착한 차례대로 장부에 쓰면 어디서 차이가 생길까?",
      mentions: ["두 거래"],
    },
    {
      target: "blockchain/crypto-theory", node: ["기록 확인", "받은 자료", "자료 식별값"],
      title: "같은 거래를 보았는지 어떻게 알까?", subtitle: "받은 자료 → 자료 식별값",
      takeaway: "**받은 자료**를 구별하는 일과 보낸 사람을 확인하는 일은 다르다.",
      narration: "거래의 내용을 가리키는 값과 그 내용을 승인한 사람이 남긴 서명은 쓰임이 다르다. 두 기록이 각각 어떤 질문에 답하는지 살핀다.",
      mentions: ["받은 자료"],
    },
    {
      target: "blockchain/consensus-mechanisms", node: ["참여 기준", "참여 요청", "결정에 쓸 무게"],
      title: "한 사람이 여러 이름으로 참여한다면?", subtitle: "참여 요청 → 결정에 쓸 무게",
      takeaway: "**참여 기준**에 따라 결정에 미치는 영향이 달라진다.",
      narration: "컴퓨터 이름만 세면 실제 참여 규모를 알기 어렵다. 투입한 작업량을 보는 방식과 맡겨 둔 지분을 보는 방식을 비교한다.",
      mentions: ["참여 기준"],
    },
    {
      target: "blockchain/smr-theory", node: ["같은 실행", "합의한 순서", "같은 처리 결과"],
      title: "순서를 정했다면 다음에는 무엇을 맞출까?", subtitle: "합의한 순서 → 같은 처리 결과",
      takeaway: "**합의한 순서**에 같은 규칙을 적용해 장부를 갱신한다.",
      narration: "세 컴퓨터가 처음에 같은 잔액을 갖고 있었다. 입금과 출금을 같은 차례로 계산했을 때 마지막 잔액이 같은지 대조한다.",
      mentions: ["합의한 순서"],
    },
  ], fromParent(["1권 합의", "1부 거래 순서", "1장 복제"], 1)),
} satisfies ShortExplainerSpec;
