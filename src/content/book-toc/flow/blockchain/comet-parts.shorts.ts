import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COMET_PARTS = {
  id: "bc-nav-comet-parts", tag: "1장 역할 구분", question: "어떤 일을 앱이 맡고 어떤 일을 합의 엔진이 맡을까?",
  scenes: follow([
    {
      target: null, node: ["역할 구분", "앱과 노드", "나눈 역할"],
      title: "블록과 표를 읽는 두 프로그램", subtitle: "앱과 노드 → 나눈 역할",
      takeaway: "**앱과 노드**를 나란히 놓고 어느 쪽이 거래를 처리하고 순서를 정하는지 본다.",
      narration: "Cosmos SDK와 CometBFT의 역할을 구분하고 블록과 표가 오갈 때 확인하는 내용을 짚는다.",
      mentions: ["앱과 노드"],
    },
    {
      target: "blockchain/cosmos-sdk", node: ["앱의 규칙", "보낸 거래", "갱신할 상태"],
      title: "한 거래가 앱의 어느 값을 바꿀까?", subtitle: "보낸 거래 → 갱신할 상태",
      takeaway: "**보낸 거래**를 처리하는 앱에서 값을 읽고 쓰는 지점을 찾는다.",
      narration: "계정 하나의 잔액을 거래 전후로 비교한다. 요청을 받았을 때 계산한 값이 언제 장부에 남는지 차례로 짚는다.",
      mentions: ["보낸 거래"],
    },
    {
      target: "blockchain/cometbft", node: ["합의 엔진", "거래 목록", "정한 순서"],
      title: "여러 컴퓨터가 받은 거래를 누가 정렬할까?", subtitle: "거래 목록 → 정한 순서",
      takeaway: "**합의 엔진**은 여러 노드가 어느 블록을 처리할지 정하는 일을 맡는다.",
      narration: "CometBFT가 이웃에게 받은 거래를 모아 블록으로 제안하는 장면이다. 블록을 받은 앱이 맡을 일과 이웃들이 맡을 일을 나눈다.",
      mentions: ["합의 엔진"],
    },
    {
      target: "blockchain/cometbft-types", node: ["블록과 표", "제안자와 표", "투표 대상"],
      title: "이 표가 가리키는 블록은 무엇일까?", subtitle: "제안자와 표 → 투표 대상",
      takeaway: "**블록과 표**를 짝지어 누가 어떤 제안에 응답했는지 읽는다.",
      narration: "한 시점에 제안된 블록과 검증자 명단을 펼친다. 각 표가 어느 차례의 어떤 블록을 가리키는지 같은 줄에 표시한다.",
      mentions: ["블록과 표"],
    },
    {
      target: "blockchain/cometbft-crypto", node: ["기록의 대상", "서명한 표", "가리키는 블록"],
      title: "표의 서명과 블록에 붙은 표시는 무엇을 가리킬까?", subtitle: "서명한 표 → 가리키는 블록",
      takeaway: "**서명한 표**에 적힌 대상과 블록 안의 자료를 구별한다.",
      narration: "예제의 투표 기록에서 응답한 사람과 선택한 대상을 찾는다. 블록에 자료가 담겼다는 기록은 어느 항목에서 읽는지 확인한다.",
      mentions: ["서명한 표"],
    },
  ], fromParent(["5권 앱과 합의", "1부 블록 전달", "1장 역할 구분"], 1)),
} satisfies ShortExplainerSpec;
