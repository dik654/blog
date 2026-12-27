import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COSMOS_EVM = {
  id: "bc-nav-cosmos-evm", tag: "4장 거래 식별", question: "지갑에 표시된 거래를 다른 장부에서도 찾을 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["거래 식별", "지갑의 거래", "블록 위치"],
      title: "거래의 두 가지 이름", subtitle: "지갑의 거래 → 블록 위치",
      takeaway: "**지갑의 거래**를 블록 안에서 다시 찾으려면 두 기록에 쓰인 이름을 연결해야 한다.",
      narration: "두 체인의 사례에서 이더리움 형식의 거래와 블록에 기록된 거래를 연결하는 값을 찾아본다.",
      mentions: ["지갑의 거래"],
    },
    {
      target: "blockchain/initia-evm", node: ["거래 포장", "지갑의 거래", "앱이 읽은 거래"],
      title: "지갑과 앱은 같은 요청을 어떻게 읽을까?", subtitle: "지갑의 거래 → 앱이 읽은 거래",
      takeaway: "**지갑의 거래**가 MiniEVM에 도착하기까지 붙은 정보를 살핀다.",
      narration: "지갑이 보여 준 거래 한 건을 고른다. 앱이 받을 수 있는 형식으로 옮긴 뒤에도 보낸 사람과 실행할 내용이 어디에서 보이는지 확인한다.",
      mentions: ["지갑의 거래"],
    },
    {
      target: "blockchain/evmos", node: ["기록 찾기", "화면 식별값", "블록의 위치"],
      title: "한 거래를 두 가지 이름으로 찾는다면?", subtitle: "화면 식별값 → 블록의 위치",
      takeaway: "**화면 식별값**으로 본 거래와 블록에 담긴 항목을 연결한다.",
      narration: "Evmos의 거래 한 건을 지갑에서 먼저 읽는다. 노드가 남긴 기록의 이름과 처리한 블록의 번호를 찾아 같은 요청인지 대조한다.",
      mentions: ["화면 식별값"],
    },
  ], fromParent(["5권 앱과 합의", "2부 체인 비교", "4장 거래 식별"], 1), "같은 요청의 두 표시"),
} satisfies ShortExplainerSpec;
