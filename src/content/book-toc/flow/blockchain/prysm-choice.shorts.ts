import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM_CHOICE = {
  id: "bc-nav-prysm-choice", tag: "4장 분기와 확정", question: "방금 본 블록을 확정했다고 말해도 될까?",
  scenes: follow([
    {
      target: null, node: ["분기와 확정", "나뉜 기록", "확정 지점"],
      title: "현재의 끝과 확정한 지점", subtitle: "나뉜 기록 → 확정 지점",
      takeaway: "방금 선택한 끝과 **확정 지점**은 서로 다른 블록일 수 있다.",
      narration: "두 갈래 중에서 지금 따라갈 쪽을 고르는 일과 앞서 결정한 지점을 되짚어 본다.",
      mentions: ["확정 지점"],
    },
    {
      target: "blockchain/prysm-forkchoice", node: ["분기 선택", "두 갈래 기록", "현재 선택"],
      title: "동시에 보이는 두 가지 중 어디를 따라갈까?", subtitle: "두 갈래 기록 → 현재 선택",
      takeaway: "새 표가 도착하면 **현재 선택**이 달라질 수 있다.",
      narration: "같은 지점에서 갈라진 두 기록을 나란히 둔다. 표를 한 묶음씩 받은 뒤 어느 지점을 기준으로 삼는지 매번 표시한다.",
      mentions: ["현재 선택"],
    },
    {
      target: "blockchain/prysm-finality", node: ["최종 확정", "기준점의 표", "확정한 지점"],
      title: "지금 따라가는 블록이 벌써 확정됐을까?", subtitle: "기준점의 표 → 확정한 지점",
      takeaway: "지금 선택한 끝과 **확정한 지점**을 한 줄에 따로 표시한다.",
      narration: "방금 본 블록에서 뒤로 거슬러 간다. 여러 시점에 모인 표를 확인해야 어느 지점까지 확정했는지 알 수 있는 이유를 살핀다.",
      mentions: ["확정한 지점"],
    },
  ], fromParent(["4권 합의 노드", "2부 제안과 표", "4장 분기와 확정"], 2), "지금 고른 끝과 확정한 끝"),
} satisfies ShortExplainerSpec;
