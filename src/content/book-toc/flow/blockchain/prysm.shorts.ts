import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM = {
  id: "bc-nav-prysm", tag: "4권 합의 노드", question: "새 블록이 보이기 시작한 때와 확정되는 때가 왜 다를까?",
  scenes: follow([
    {
      target: null, node: ["합의 노드", "제안한 블록", "확정한 기록"],
      title: "다른 컴퓨터도 이 블록을 선택했을까?", subtitle: "Prysm에서 블록이 확정되기까지",
      takeaway: "**합의 노드**는 지금 선택한 블록과 이미 확정한 블록을 구별한다.",
      narration: "슬롯 하나를 골라 블록을 제안하는 사람과 그 블록을 본 사람이 각각 무엇을 보내는지 확인한다. 분기 두 개를 그려서 지금 따르는 끝과 이미 확정한 지점을 따로 표시한다.",
      mentions: ["합의 노드"],
    },
    {
      target: "beacon", node: ["시간과 상태", "받은 자료", "시점별 상태"],
      title: "블록이 없을 때도 다음 차례가 올까?", subtitle: "검증자가 보는 시간과 상태",
      takeaway: "**시점별 상태**를 나란히 놓으면 시간만 지나도 바뀌는 값이 보인다.",
      narration: "검증자가 받은 자료가 어느 시각의 상태를 가리키는지 확인한다. 블록이 비어 있던 시간도 표시한다.",
      mentions: ["시점별 상태"],
    },
    {
      target: "validator", node: ["제안과 표", "검증자 역할", "결정한 지점"],
      title: "검증자는 어느 블록에 표를 남길까?", subtitle: "블록을 제시하고 표를 모으는 사람들",
      takeaway: "그때 맡은 **검증자 역할**을 보면 어떤 메시지를 누구에게 보냈는지 알 수 있다.",
      narration: "한 검증자가 맡은 일을 추적한다. 같은 시점의 표를 보고 선택한 블록과 확정한 기록을 나눠 찾는다.",
      mentions: ["검증자 역할"],
    },
    {
      target: "beacon-data", node: ["저장과 조회", "받은 블록", "요청에 대한 답"],
      title: "다른 노드에서 받아 둔 자료를 어떻게 찾을까?", subtitle: "네트워크에서 조회 화면까지",
      takeaway: "**받은 블록**을 보관한 곳에서 조회를 처리하는 과정까지 거슬러 본다.",
      narration: "새로 합류한 노드가 블록을 따라잡고 다른 프로그램에 상태를 알려 주기까지 필요한 자료를 찾는다.",
      mentions: ["받은 블록"],
    },
  ], fromParent(["4권 합의 노드"], 4), "한 검증자가 받은 블록"),
} satisfies ShortExplainerSpec;
