import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_VALIDATOR = {
  id: "bc-nav-validator", tag: "2부 제안과 표", question: "검증자는 어느 블록에 표를 남길까?",
  scenes: follow([
    {
      target: null, node: ["제안과 표", "검증자 역할", "결정한 지점"],
      title: "블록을 제시하고 표를 모으는 사람들", subtitle: "검증자 역할 → 결정한 지점",
      takeaway: "그때 맡은 **검증자 역할**을 보면 어떤 메시지를 누구에게 보냈는지 알 수 있다.",
      narration: "한 검증자가 맡은 일을 추적한다. 같은 시점의 표를 보고 선택한 블록과 확정한 기록을 나눠 찾는다.",
      mentions: ["검증자 역할"],
    },
    {
      target: "prysm-request", node: ["검증자 업무", "배정한 업무", "보낸 메시지"],
      title: "검증자는 어떤 때에 제안하고 어떤 때에 표를 보낼까?", subtitle: "검증자가 맡은 한 번의 업무",
      takeaway: "**배정한 업무**에 따라 제안하거나 다른 사람의 제안에 응답한다.",
      narration: "제안과 투표, 동기화 위원회 참여를 같은 시계 위에 놓고 각 메시지를 받을 사람이 무엇을 확인하는지 살핀다.",
      mentions: ["배정한 업무"],
    },
    {
      target: "prysm-choice", node: ["분기와 확정", "나뉜 기록", "확정 지점"],
      title: "방금 본 블록을 확정했다고 말해도 될까?", subtitle: "현재의 끝과 확정한 지점",
      takeaway: "방금 선택한 끝과 **확정 지점**은 서로 다른 블록일 수 있다.",
      narration: "두 갈래 중에서 지금 따라갈 쪽을 고르는 일과 앞서 결정한 지점을 되짚어 본다.",
      mentions: ["확정 지점"],
    },
  ], fromParent(["4권 합의 노드", "2부 제안과 표"], 2), "한 사람에게 배정된 차례"),
} satisfies ShortExplainerSpec;
