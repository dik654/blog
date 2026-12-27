import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COMET_ROUND = {
  id: "bc-nav-comet-round", tag: "2장 제안 과정", question: "한 노드에서 승인한 거래를 다른 노드도 이미 처리했을까?",
  scenes: follow([
    {
      target: null, node: ["제안 과정", "전달한 거래", "라운드 결과"],
      title: "도착한 거래가 제안에 오르는 때", subtitle: "전달한 거래 → 라운드 결과",
      takeaway: "**전달한 거래**가 대기열에 들어갔어도 아직 블록에 실리지 않았을 수 있다.",
      narration: "거래가 전달되는 경로에서 대기열에 들어온 시점과 합의를 위한 제안에 실린 시점을 찾는다.",
      mentions: ["전달한 거래"],
    },
    {
      target: "blockchain/cometbft-p2p", node: ["자료 전달", "이웃의 메시지", "받을 담당자"],
      title: "연결 하나로 들어온 소식은 어디로 갈까?", subtitle: "이웃의 메시지 → 받을 담당자",
      takeaway: "**이웃의 메시지**를 종류에 따라 맡을 곳으로 보낸다.",
      narration: "한 연결에서 거래와 투표 소식이 차례로 도착했다. 두 메시지에 적힌 통로를 읽고 어느 처리기로 넘어가는지 표시한다.",
      mentions: ["이웃의 메시지"],
    },
    {
      target: "blockchain/cometbft-mempool", node: ["접수와 대기", "접수한 거래", "제안 후보"],
      title: "접수를 마친 거래는 어디서 기다릴까?", subtitle: "접수한 거래 → 제안 후보",
      takeaway: "**접수한 거래**가 대기열에서 제안 후보로 옮겨 가는 때를 본다.",
      narration: "한 노드가 요청을 받아 목록에 쓴 뒤 새 블록이 들어왔다. 여전히 넣을 수 있는 거래인지 다시 확인하는 시점을 짚는다.",
      mentions: ["접수한 거래"],
    },
    {
      target: "blockchain/cometbft-consensus", node: ["합의 차례", "받은 제안", "모인 표"],
      title: "한 차례에 결정하지 못하면 무엇을 기다릴까?", subtitle: "받은 제안 → 모인 표",
      takeaway: "**모인 표**를 읽고 같은 차례를 마칠지 다음으로 넘어갈지 살핀다.",
      narration: "제안을 받은 시각과 두 번에 걸쳐 표를 받은 시각을 그린다. 표가 충분한 경우와 다음 차례로 넘어간 경우를 비교한다.",
      mentions: ["모인 표"],
    },
  ], fromParent(["5권 앱과 합의", "1부 블록 전달", "2장 제안 과정"], 2), "여러 노드가 본 거래 한 건"),
} satisfies ShortExplainerSpec;
