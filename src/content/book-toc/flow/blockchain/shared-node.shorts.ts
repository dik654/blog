import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_SHARED_NODE = {
  id: "bc-nav-shared-node", tag: "3부 구현 대조", question: "장부의 결정을 코드에서는 어디에 남길까?",
  scenes: follow([
    {
      target: null, node: ["구현 대조", "블록 원문", "확정 기록"],
      title: "Commonware가 남긴 기록", subtitle: "블록 원문 → 확정 기록",
      takeaway: "표를 모으는 동안 **블록 원문**이 어디에 있었는지 찾아간다.",
      narration: "블록 한 건을 골라 원문이 오간 경로와 최종 결정을 저장한 위치를 찾아간다.",
      mentions: ["블록 원문"],
    },
    {
      target: "carry-block", node: ["원문 전파", "받은 블록", "원문 위치"],
      title: "블록을 받았다는 기록만으로 원문도 찾을 수 있을까?", subtitle: "블록 원문을 전하는 경로",
      takeaway: "**받은 블록**을 다른 사람이 읽을 수 있도록 원문이 남은 곳을 찾는다.",
      narration: "연결한 상대를 확인한 뒤 블록 원문과 그 식별값이 어디에서 다시 만나는지 살핀다.",
      mentions: ["받은 블록"],
    },
    {
      target: "keep-vote", node: ["확정 저장", "모은 표", "저장한 결정"],
      title: "결정한 블록을 다시 읽으려면 무엇이 남아야 할까?", subtitle: "표를 모은 뒤 남기는 기록",
      takeaway: "**모은 표**와 그 표를 근거로 확정한 기록은 쓰임이 다르다.",
      narration: "Simplex에서 최종 결정을 내리는 시점과 저장소에서 그 결과를 다시 확인하는 시점을 구별한다.",
      mentions: ["모은 표"],
    },
  ], fromParent(["1권 합의", "3부 구현 대조"], 3), "Commonware의 블록 하나"),
} satisfies ShortExplainerSpec;
