import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LOTUS_AGREE = {
  id: "bc-nav-lotus-agree", tag: "3장 확정 시점", question: "최근 블록과 확정된 기록의 차이를 어떻게 볼까?",
  scenes: follow([
    {
      target: null, node: ["확정 시점", "최근 블록", "확정 위치"],
      title: "블록 선택과 빠른 확정", subtitle: "최근 블록 → 확정 위치",
      takeaway: "**최근 블록**의 위치와 참여자들이 확정한 구간의 끝을 비교한다.",
      narration: "노드가 따라가는 체인을 정하는 과정과 그 위에서 확정 지점을 공유하는 과정을 비교한다.",
      mentions: ["최근 블록"],
    },
    {
      target: "blockchain/expected-consensus", node: ["기록 선택", "후보 묶음", "선택한 갈래"],
      title: "최근에 나온 두 묶음 중 어느 쪽을 따를까?", subtitle: "후보 묶음 → 선택한 갈래",
      takeaway: "**후보 묶음**을 나란히 놓고 현재 기준으로 삼은 갈래를 찾는다.",
      narration: "두 노드가 잠시 다른 묶음을 보고 있다고 하자. 새 블록을 받을 때마다 각 노드가 따르는 끝이 어디로 옮겨 가는지 표시한다.",
      mentions: ["후보 묶음"],
    },
    {
      target: "blockchain/filecoin-f3", node: ["빠른 확정", "선택한 기록", "확정한 지점"],
      title: "선택한 기록을 언제 확정할 수 있을까?", subtitle: "선택한 기록 → 확정한 지점",
      takeaway: "F3가 **확정한 지점**과 노드가 보는 최근 기록을 구별한다.",
      narration: "같은 줄에 두 표시를 놓는다. 새로운 블록을 받아 끝이 바뀌는 때와 참여자들이 앞선 구간을 확정한 때를 따로 읽는다.",
      mentions: ["확정한 지점"],
    },
  ], fromParent(["6권 파일 보관", "1부 보관 약속", "3장 확정 시점"], 3), "가장 최근에 본 블록"),
} satisfies ShortExplainerSpec;
