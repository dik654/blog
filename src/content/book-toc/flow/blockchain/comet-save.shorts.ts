import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_COMET_SAVE = {
  id: "bc-nav-comet-save", tag: "3장 반영 시점", question: "프로그램을 다시 시작했을 때 무엇을 기준으로 이어 갈까?",
  scenes: follow([
    {
      target: null, node: ["반영 시점", "앱 호출", "저장한 상태"],
      title: "앱 호출과 저장한 결과", subtitle: "앱 호출 → 저장한 상태",
      takeaway: "**앱 호출**을 마친 때와 새 상태를 저장한 때를 구분한다.",
      narration: "앱과 합의 엔진이 주고받은 호출 기록에서 실행을 마친 시점과 값을 저장한 시점을 찾는다.",
      mentions: ["앱 호출"],
    },
    {
      target: "blockchain/cometbft-abci", node: ["앱 호출", "제안할 자료", "앱의 응답"],
      title: "제안할 때와 정한 뒤에 앱에 묻는 일은?", subtitle: "제안할 자료 → 앱의 응답",
      takeaway: "합의 과정에서 **앱 호출**의 목적이 달라진다.",
      narration: "제안을 준비해 달라는 요청을 먼저 둔다. 이미 정한 블록을 처리해 달라는 요청을 뒤에 놓고 두 응답에 든 항목을 대조한다.",
      mentions: ["앱 호출"],
    },
    {
      target: "blockchain/cometbft-execution", node: ["실행과 저장", "선택한 블록", "저장한 결과"],
      title: "처리한 직후에 멈춰도 결과가 남을까?", subtitle: "선택한 블록 → 저장한 결과",
      takeaway: "**실행과 저장**이 각자 어느 지점까지 끝났는지 본다.",
      narration: "블록을 처리한 기록과 값을 저장한 기록을 나란히 표시한다. 둘이 가리키는 마지막 지점이 다르면 다시 시작할 때 무엇을 읽는지 살핀다.",
      mentions: ["실행과 저장"],
    },
    {
      target: "blockchain/cometbft-state", node: ["기준 상태", "보관한 블록", "다음 시작점"],
      title: "다음 블록을 처리할 때 무엇을 기억할까?", subtitle: "보관한 블록 → 다음 시작점",
      takeaway: "**보관한 블록**과 다음 결정을 위해 남긴 상태를 구분한다.",
      narration: "가장 최근에 처리한 블록을 찾고 그 뒤에 사용할 검증자와 규칙을 살핀다. 이 값이 저장된 위치를 블록 원문과 나란히 놓는다.",
      mentions: ["보관한 블록"],
    },
  ], fromParent(["5권 앱과 합의", "1부 블록 전달", "3장 반영 시점"], 3), "실행 직후 멈춘 노드"),
} satisfies ShortExplainerSpec;
