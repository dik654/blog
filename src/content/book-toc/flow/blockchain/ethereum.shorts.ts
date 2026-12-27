import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_ETHEREUM = {
  id: "bc-nav-ethereum", tag: "2권 이더리움", question: "지갑에 표시된 잔액 한 줄을 어디까지 직접 확인할 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["이더리움", "지갑 요청", "확인한 상태"],
      title: "지갑에 뜬 값은 어느 때의 기록일까?", subtitle: "이더리움에서 한 요청을 읽는 법",
      takeaway: "**이더리움**에서 지갑에 보이는 값의 출처를 거슬러 간다.",
      narration: "한 계정에서 보낸 요청을 고른다. 어느 블록 상태를 기준으로 계산했는지 확인한다. 스스로 확인한 값과 다른 서버에서 받아들인 값을 구분한다. 새 기능은 제안과 실제 적용을 구분해 읽는다.",
      mentions: ["이더리움"],
    },
    {
      target: "execution", node: ["실행 규칙", "계정과 요청", "새로운 상태"],
      title: "어떤 계정에 어떤 명령을 적용할까?", subtitle: "노드가 요청을 처리하는 과정",
      takeaway: "같은 **실행 규칙**을 적용하려면 어느 시점의 요청인지 먼저 정해야 한다.",
      narration: "처음 접속한 노드에서 같은 계정을 읽고 어떤 규칙으로 잔액이 바뀌는지 살핀다.",
      mentions: ["실행 규칙"],
    },
    {
      target: "remote-view", node: ["외부 결과", "외부 응답", "대조한 결과"],
      title: "다른 컴퓨터가 돌려준 값은 믿어도 될까?", subtitle: "다른 곳에서 처리한 결과 확인",
      takeaway: "**외부 응답**이 가리키는 블록과 내가 확인한 자료를 대조한다.",
      narration: "처리 결과가 다른 체인이나 서버에서 왔다면 원본 자료와 대조할 수 있는 지점을 찾아낸다.",
      mentions: ["외부 응답"],
    },
    {
      target: "verify-message", node: ["증명 읽기", "검증할 내용", "확인한 범위"],
      title: "확인을 마쳤다는 표시에서 무엇을 알 수 있을까?", subtitle: "정보를 밝히는 범위와 확인할 기록",
      takeaway: "**확인한 범위**를 알아야 결과를 지갑에 표시한 내용과 대조할 수 있다.",
      narration: "직접 볼 수 있는 값과 증명으로 확인하는 내용을 구별하고 서로 다른 프로그램이 같은 자료를 읽는지 본다.",
      mentions: ["확인한 범위"],
    },
  ], fromParent(["2권 이더리움"], 2), "지갑에서 확인한 잔액"),
} satisfies ShortExplainerSpec;
