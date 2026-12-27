import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM_REQUEST = {
  id: "bc-nav-prysm-request", tag: "3장 검증자 업무", question: "검증자는 어떤 때에 제안하고 어떤 때에 표를 보낼까?",
  scenes: follow([
    {
      target: null, node: ["검증자 업무", "배정한 업무", "보낸 메시지"],
      title: "검증자가 맡은 한 번의 업무", subtitle: "배정한 업무 → 보낸 메시지",
      takeaway: "**배정한 업무**에 따라 제안하거나 다른 사람의 제안에 응답한다.",
      narration: "제안과 투표, 동기화 위원회 참여를 같은 시계 위에 놓고 각 메시지를 받을 사람이 무엇을 확인하는지 살핀다.",
      mentions: ["배정한 업무"],
    },
    {
      target: "blockchain/prysm-validator-client", node: ["검증자 일정", "배정받은 일", "처리한 기록"],
      title: "지금 어느 검증자가 나설 차례일까?", subtitle: "배정받은 일 → 처리한 기록",
      takeaway: "**배정받은 일**을 수행한 뒤 남은 기록을 확인한다.",
      narration: "검증자가 맡을 일 하나를 고른다. 어느 시점의 자료를 읽고 한 번 처리한 일을 어떻게 알아보는지 시간 순서대로 살핀다.",
      mentions: ["배정받은 일"],
    },
    {
      target: "blockchain/prysm-block-proposal", node: ["블록 제안", "제안할 차례", "조립한 블록"],
      title: "내가 제안할 차례에는 무엇을 모을까?", subtitle: "제안할 차례 → 조립한 블록",
      takeaway: "**제안할 차례**에 필요한 자료를 모아 하나의 블록에 담는다.",
      narration: "직전 블록을 정하고 실행 결과를 받아 오는 동안 준비할 자료를 표시한다. 이 자료가 한 제안에 합쳐져 이웃에게 가는 순서를 본다.",
      mentions: ["제안할 차례"],
    },
    {
      target: "blockchain/prysm-attestation", node: ["투표 전파", "내가 본 블록", "모인 표"],
      title: "다른 검증자에게 내 선택을 어떻게 알릴까?", subtitle: "내가 본 블록 → 모인 표",
      takeaway: "**내가 본 블록**에 대한 표가 어느 경로로 모이는지 따라간다.",
      narration: "검증자 한 명이 본 기록에서 출발한다. 처음 받은 이웃들과 그 뒤 여러 표를 모아 전달한 곳을 구별한다.",
      mentions: ["내가 본 블록"],
    },
    {
      target: "blockchain/prysm-sync-committee", node: ["위원회 응답", "대상 헤더", "참여한 위원"],
      title: "헤더를 읽은 사람은 누구의 응답을 볼까?", subtitle: "대상 헤더 → 참여한 위원",
      takeaway: "**대상 헤더**에 응답한 위원의 기록을 찾는다.",
      narration: "위원 한 명에게 배정된 시점을 표시한다. 그때 읽은 헤더와 다음 블록에 실린 참여 기록이 어떻게 이어지는지 살핀다.",
      mentions: ["대상 헤더"],
    },
  ], fromParent(["4권 합의 노드", "2부 제안과 표", "3장 검증자 업무"], 1)),
} satisfies ShortExplainerSpec;
