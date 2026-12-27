import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_KEEP_VOTE = {
  id: "bc-nav-keep-vote", tag: "7장 확정 저장", question: "결정한 블록을 다시 읽으려면 무엇이 남아야 할까?",
  scenes: follow([
    {
      target: null, node: ["확정 저장", "모은 표", "저장한 결정"],
      title: "표를 모은 뒤 남기는 기록", subtitle: "모은 표 → 저장한 결정",
      takeaway: "**모은 표**와 그 표를 근거로 확정한 기록은 쓰임이 다르다.",
      narration: "Simplex에서 최종 결정을 내리는 시점과 저장소에서 그 결과를 다시 확인하는 시점을 구별한다.",
      mentions: ["모은 표"],
    },
    {
      target: "blockchain/commonware-simplex", node: ["결정 기록", "블록과 응답", "확정한 블록"],
      title: "충분한 응답과 확정은 같을까?", subtitle: "블록과 응답 → 확정한 블록",
      takeaway: "Simplex에서 **확정한 블록**을 가리키는 기록을 찾는다.",
      narration: "블록을 확인한 표가 모이는 순간과 이후에 다른 결정을 내리지 않기로 한 순간을 구분한다.",
      mentions: ["확정한 블록"],
    },
    {
      target: "blockchain/commonware-storage", node: ["저장소", "확정한 블록", "다시 읽은 값"],
      title: "노드를 껐다 켠 뒤 무엇을 읽을까?", subtitle: "확정한 블록 → 다시 읽은 값",
      takeaway: "**저장소**에 남길 값은 과거 이력과 현재 상태 중 무엇을 묻느냐에 달렸다.",
      narration: "이전 기록의 순서를 확인하는 질문과 현재 값을 찾는 질문을 따로 놓는다. 두 질문에 답하기 위해 보관하는 자료를 대조한다.",
      mentions: ["저장소"],
    },
  ], fromParent(["1권 합의", "3부 구현 대조", "7장 확정 저장"], 2), "투표가 끝난 뒤 남긴 기록"),
} satisfies ShortExplainerSpec;
