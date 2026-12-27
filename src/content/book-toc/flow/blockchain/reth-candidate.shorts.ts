import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_CANDIDATE = {
  id: "bc-nav-reth-candidate", tag: "9장 후보 조립", question: "어떤 거래 묶음을 다음 블록으로 제시할까?",
  scenes: follow([
    {
      target: null, node: ["후보 조립", "후보 요청", "제시한 블록"],
      title: "블록 후보를 조립하는 곳", subtitle: "후보 요청 → 제시한 블록",
      takeaway: "**후보 요청** 한 건에 대해 어떤 묶음이 기한 안에 준비됐는지 확인한다.",
      narration: "직접 만든 후보와 외부에서 받은 후보를 나란히 놓고 제때 도착하지 않으면 어떤 선택이 남는지 살핀다.",
      mentions: ["후보 요청"],
    },
    {
      target: "blockchain/reth-payload-builder", node: ["블록 조립", "조립 요청", "후보 블록"],
      title: "어떤 거래를 모아서 내보낼까?", subtitle: "조립 요청 → 후보 블록",
      takeaway: "**조립 요청** 하나를 따라 거래가 담긴 후보 블록까지 간다.",
      narration: "직전 블록의 상태에서 출발해 대기 중인 거래를 하나씩 검토한다. 묶음을 만드는 작업과 완성한 묶음을 요청자에게 건네는 작업을 구분한다.",
      mentions: ["조립 요청"],
    },
    {
      target: "blockchain/reth-payload-builder-validation", node: ["조립 중단", "작업 기한", "남은 후보"],
      title: "조립을 마치기 전에 기한이 오면?", subtitle: "작업 기한 → 남은 후보",
      takeaway: "**작업 기한**이 지난 순간까지 어떤 후보가 완성됐는지 살핀다.",
      narration: "마지막으로 마친 작업과 진행 중이던 작업을 표시한다. 요청이 끝난 뒤에도 쓸 수 있는 결과가 어디에 남았는지 대조한다.",
      mentions: ["작업 기한"],
    },
    {
      target: "blockchain/reth-mev", node: ["후보의 출처", "두 조립 경로", "비교할 후보"],
      title: "어느 곳에서 만든 블록일까?", subtitle: "두 조립 경로 → 비교할 후보",
      takeaway: "**두 조립 경로**가 각각 누구에게 어떤 자료를 건네는지 비교한다.",
      narration: "노드 안에서 만든 후보와 외부에서 제시한 후보를 두 줄에 놓는다. 선택하는 순간에 보이는 정보와 그 뒤 전달받는 내용을 구별한다.",
      mentions: ["두 조립 경로"],
    },
  ], fromParent(["3권 실행 노드", "3부 전파와 조립", "9장 후보 조립"], 3), "기한 전에 도착한 두 후보"),
} satisfies ShortExplainerSpec;
