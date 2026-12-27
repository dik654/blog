import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_FILE_APP = {
  id: "bc-nav-file-app", tag: "7장 앱 실행", question: "저장망에서 요청을 계산하는 곳은 어디일까?",
  scenes: follow([
    {
      target: null, node: ["앱 실행", "실행할 규칙", "네트워크 기록"],
      title: "저장망의 앱과 별도 네트워크", subtitle: "실행할 규칙 → 네트워크 기록",
      takeaway: "**실행할 규칙**을 맡은 프로그램과 결과가 남는 망을 연결한다.",
      narration: "파일과 관련된 규칙을 실행하는 곳과 하위 네트워크의 기록을 구별한다.",
      mentions: ["실행할 규칙"],
    },
    {
      target: "blockchain/filecoin-fvm", node: ["앱의 실행", "호출 메시지", "계산한 상태"],
      title: "저장망에서 실행하는 앱도 기록을 바꿀까?", subtitle: "호출 메시지 → 계산한 상태",
      takeaway: "FVM이 **호출 메시지**를 받은 뒤 남긴 결과를 읽는다.",
      narration: "어떤 프로그램을 부른 것인지 먼저 적는다. 그 프로그램이 호출 전부터 갖고 있던 상태와 계산을 마친 뒤 남긴 상태를 비교한다.",
      mentions: ["호출 메시지"],
    },
    {
      target: "blockchain/filecoin-ipc", node: ["하위 망", "망 안의 요청", "넘겨준 기록"],
      title: "다른 망으로 전할 때 무엇을 남길까?", subtitle: "망 안의 요청 → 넘겨준 기록",
      takeaway: "**하위 망**에서 끝난 일과 상위 망으로 넘긴 기록을 구별한다.",
      narration: "두 망에 있는 프로그램을 하나씩 고른다. 하위 망에서 내용을 처리한 시점과 상대가 그 기록을 읽은 시점을 차례로 표시한다.",
      mentions: ["하위 망"],
    },
  ], fromParent(["6권 파일 보관", "3부 자료 이용", "7장 앱 실행"], 2), "한 요청을 처리한 두 망"),
} satisfies ShortExplainerSpec;
