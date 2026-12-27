import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_AGREE = {
  id: "bc-nav-agree", tag: "1권 합의", question: "컴퓨터마다 거래를 받은 순서가 다르면 어느 쪽을 따를까?",
  scenes: follow([
    {
      target: null, node: ["합의", "서로 다른 순서", "합의한 순서"],
      title: "거래를 처리하는 순서를 어떻게 맞출까?", subtitle: "같은 장부를 만드는 조건",
      takeaway: "컴퓨터가 받은 순서가 달라도 **합의한 순서**로 같은 장부를 만들 수 있다.",
      narration: "두 사람이 같은 잔액을 동시에 쓰려고 했다고 가정한다. 어느 쪽을 먼저 처리할지 정해야 하는 이유를 생각한다. 한 컴퓨터가 늦게 답하거나 아예 답하지 않는 경우를 두고 합의 방식마다 남겨 두는 기록을 비교한다.",
      mentions: ["합의한 순서"],
    },
    {
      target: "copies", node: ["거래 순서", "거래 두 건", "선택한 기록"],
      title: "거래 두 건이 반대로 도착한다면?", subtitle: "여러 복사본이 본 거래",
      takeaway: "컴퓨터에 따라 다른 **거래 순서**가 언제 하나로 정해지는지 찾는다.",
      narration: "두 거래의 순서가 뒤바뀌면 같은 명령을 처리한 장부의 결과도 달라질 수 있다.",
      mentions: ["거래 순서"],
    },
    {
      target: "decide", node: ["의견 모으기", "각자의 응답", "결정의 근거"],
      title: "응답이 다 오기 전에 결정해도 될까?", subtitle: "결정에 필요한 메시지",
      takeaway: "어떤 응답을 모았는지 알아야 **결정의 근거**를 확인할 수 있다.",
      narration: "한 참여자가 응답하지 않을 때 다른 참여자들이 모은 표와 남긴 기록을 비교한다.",
      mentions: ["결정의 근거"],
    },
    {
      target: "shared-node", node: ["구현 대조", "블록 원문", "확정 기록"],
      title: "장부의 결정을 코드에서는 어디에 남길까?", subtitle: "Commonware가 남긴 기록",
      takeaway: "표를 모으는 동안 **블록 원문**이 어디에 있었는지 찾아간다.",
      narration: "블록 한 건을 골라 원문이 오간 경로와 최종 결정을 저장한 위치를 찾아간다.",
      mentions: ["블록 원문"],
    },
  ], fromParent(["1권 합의"], 1), "세 컴퓨터에 도착한 두 거래"),
} satisfies ShortExplainerSpec;
