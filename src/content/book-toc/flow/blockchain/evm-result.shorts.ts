import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_EVM_RESULT = {
  id: "bc-nav-evm-result", tag: "1장 명령 실행", question: "요청을 실행한 뒤 계정의 변화를 어디에서 확인할까?",
  scenes: follow([
    {
      target: null, node: ["명령 실행", "명령과 주소", "상태 기록"],
      title: "명령 실행과 계정 상태", subtitle: "명령과 주소 → 상태 기록",
      takeaway: "**명령과 주소**를 정한 뒤 실행하면 어느 계정의 상태가 바뀌었는지 알 수 있다.",
      narration: "이웃 노드와 적용할 규칙을 맞추고 가상 머신이 실행한 결과를 계정 상태와 연결한다.",
      mentions: ["명령과 주소"],
    },
    {
      target: "blockchain/node-architecture", node: ["노드 한 대", "받은 블록", "처리한 블록"],
      title: "어떤 블록을 실행하고 어느 기록을 따를까?", subtitle: "받은 블록 → 처리한 블록",
      takeaway: "**노드 한 대**에서 실행과 기록 선택을 맡은 두 프로그램이 만난다.",
      narration: "받은 블록을 누가 실행하고 그 결과를 누구에게 알려 주는지 살핀다. 두 프로그램 사이에 오간 응답을 한 줄에 놓는다.",
      mentions: ["노드 한 대"],
    },
    {
      target: "blockchain/fork-id", node: ["규칙 대조", "이웃의 표시", "연결 판단"],
      title: "이웃도 같은 규칙을 적용하고 있을까?", subtitle: "이웃의 표시 → 연결 판단",
      takeaway: "연결할 때 받은 **이웃의 표시**를 내 노드의 변경 이력과 대조한다.",
      narration: "서로 다른 시점에 규칙을 바꾼 두 노드가 만났다. 어느 변경까지 반영했는지 표시하고 연결에 앞서 비교하는 정보를 읽는다.",
      mentions: ["이웃의 표시"],
    },
    {
      target: "blockchain/evm-fundamentals", node: ["명령 한 줄", "스택 위 값", "다음 스택"],
      title: "가상 머신이 명령 하나를 처리하면?", subtitle: "스택 위 값 → 다음 스택",
      takeaway: "명령이 끝난 뒤 **스택 위 값**이 어떻게 바뀌는지 본다.",
      narration: "계산에 쓸 숫자부터 올려놓는다. 명령을 한 줄만 실행하고 사라진 항목과 새로 올라온 항목을 세어 본다.",
      mentions: ["스택 위 값"],
    },
    {
      target: "blockchain/evm-advanced", node: ["호출 범위", "호출한 코드", "쓸 수 있는 곳"],
      title: "다른 코드를 부르면 어디에 기록할까?", subtitle: "호출한 코드 → 쓸 수 있는 곳",
      takeaway: "**호출 범위**를 그려 실행할 코드와 바꿀 수 있는 저장소를 표시한다.",
      narration: "새 계약을 만드는 경우와 이미 있는 코드를 부르는 경우를 나누어 본다. 읽기만 허용한 호출에서도 가능한 일이 무엇인지 정리한다.",
      mentions: ["호출 범위"],
    },
    {
      target: "blockchain/merkle-patricia-trie", node: ["계정 위치", "찾을 주소", "계정의 상태"],
      title: "실행 결과가 남은 계정은 어디에 있을까?", subtitle: "찾을 주소 → 계정의 상태",
      takeaway: "**찾을 주소**를 기준으로 해당 블록의 계정 기록을 읽는다.",
      narration: "한 주소에 남은 잔액과 저장소 정보를 찾는다. 같은 주소라도 기준으로 삼은 블록이 다르면 어떤 값이 보일지 비교한다.",
      mentions: ["찾을 주소"],
    },
  ], fromParent(["2권 이더리움", "1부 실행 규칙", "1장 명령 실행"], 1)),
} satisfies ShortExplainerSpec;
