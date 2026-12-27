import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_ARRIVALS = {
  id: "bc-nav-reth-arrivals", tag: "7장 거래 대기", question: "받은 거래를 모두 대기열에 넣을까?",
  scenes: follow([
    {
      target: null, node: ["거래 대기", "받은 메시지", "대기 중 거래"],
      title: "이웃이 보낸 거래와 대기열", subtitle: "받은 메시지 → 대기 중 거래",
      takeaway: "**받은 메시지**에서 거래를 꺼내 어느 순서에 놓일지 살핀다.",
      narration: "이웃 노드와 주고받은 메시지에서 대기열에 들어간 거래를 찾고 기록이 바뀌면 어떤 거래를 다시 살필지 확인한다.",
      mentions: ["받은 메시지"],
    },
    {
      target: "blockchain/reth-net", node: ["이웃 노드", "후보 주소", "열린 연결"],
      title: "주소 하나가 언제 이웃이 될까?", subtitle: "후보 주소 → 열린 연결",
      takeaway: "**후보 주소**를 받은 순간과 자료를 주고받을 수 있는 순간을 나눈다.",
      narration: "연결을 기다리는 목록에서 한 주소를 고른다. 상대와 사용할 규칙을 확인한 뒤 어떤 기록을 남기는지 읽는다.",
      mentions: ["후보 주소"],
    },
    {
      target: "blockchain/reth-net-validation", node: ["연결 복구", "끊긴 연결", "재개한 통신"],
      title: "연결이 끊긴 동안 요청은 어디에 남을까?", subtitle: "끊긴 연결 → 재개한 통신",
      takeaway: "**끊긴 연결**에서 끝난 요청과 다시 해야 할 요청을 구분한다.",
      narration: "한 이웃이 응답을 보내기 전에 연결이 끊어졌다. 이전에 받은 마지막 응답과 다시 연결한 뒤 처음 받은 응답을 나란히 놓는다.",
      mentions: ["끊긴 연결"],
    },
    {
      target: "blockchain/reth-txpool", node: ["거래 대기열", "도착한 거래", "대기 위치"],
      title: "먼저 온 거래를 먼저 실행할까?", subtitle: "도착한 거래 → 대기 위치",
      takeaway: "**도착한 거래**가 곧바로 실행 후보에 드는지 확인한다.",
      narration: "한 계정에서 보낸 거래 순번을 적고 대기열에서 각각의 자리를 찾는다. 빈 순번이 채워지면 어느 거래가 이동하는지 살핀다.",
      mentions: ["도착한 거래"],
    },
    {
      target: "blockchain/reth-txpool-validation", node: ["대기열 복원", "바뀐 블록", "복원한 거래"],
      title: "블록이 바뀌면 기다리던 거래는 어떻게 될까?", subtitle: "바뀐 블록 → 복원한 거래",
      takeaway: "**바뀐 블록**을 기준으로 대기 목록을 다시 읽는다.",
      narration: "블록에 이미 실린 거래와 아직 기다리던 거래를 따로 표시한다. 기록이 교체된 뒤 각 거래가 어느 쪽에 남았는지 대조한다.",
      mentions: ["바뀐 블록"],
    },
  ], fromParent(["3권 실행 노드", "3부 전파와 조립", "7장 거래 대기"], 1)),
} satisfies ShortExplainerSpec;
