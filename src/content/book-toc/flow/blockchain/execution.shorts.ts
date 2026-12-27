import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_EXECUTION = {
  id: "bc-nav-execution", tag: "1부 실행 규칙", question: "어떤 계정에 어떤 명령을 적용할까?",
  scenes: follow([
    {
      target: null, node: ["실행 규칙", "계정과 요청", "새로운 상태"],
      title: "노드가 요청을 처리하는 과정", subtitle: "계정과 요청 → 새로운 상태",
      takeaway: "같은 **실행 규칙**을 적용하려면 어느 시점의 요청인지 먼저 정해야 한다.",
      narration: "처음 접속한 노드에서 같은 계정을 읽고 어떤 규칙으로 잔액이 바뀌는지 살핀다.",
      mentions: ["실행 규칙"],
    },
    {
      target: "evm-result", node: ["명령 실행", "명령과 주소", "상태 기록"],
      title: "요청을 실행한 뒤 계정의 변화를 어디에서 확인할까?", subtitle: "명령 실행과 계정 상태",
      takeaway: "**명령과 주소**를 정한 뒤 실행하면 어느 계정의 상태가 바뀌었는지 알 수 있다.",
      narration: "이웃 노드와 적용할 규칙을 맞추고 가상 머신이 실행한 결과를 계정 상태와 연결한다.",
      mentions: ["명령과 주소"],
    },
    {
      target: "account-change", node: ["규칙 변경", "변경 제안", "적용 단계"],
      title: "계정이나 블록의 규칙을 바꾸는 제안은 언제 적용될까?", subtitle: "계정과 블록 규칙의 변경",
      takeaway: "**변경 제안**에 담긴 규칙과 실제로 적용한 규칙을 구별한다.",
      narration: "계정이 거래를 승인하는 방법부터 블록을 조립하는 방식까지 변경 대상으로 삼은 부분과 적용 단계를 구분한다.",
      mentions: ["변경 제안"],
    },
  ], fromParent(["2권 이더리움", "1부 실행 규칙"], 1), "한 주소의 거래 전후 잔액"),
} satisfies ShortExplainerSpec;
