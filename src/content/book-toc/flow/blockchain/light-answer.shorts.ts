import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LIGHT_ANSWER = {
  id: "bc-nav-light-answer", tag: "5장 응답 확인", question: "원격에서 받은 값과 직접 계산한 값은 어떻게 다를까?",
  scenes: follow([
    {
      target: null, node: ["응답 확인", "조회할 값", "검토한 응답"],
      title: "원격 조회와 호출 결과", subtitle: "조회할 값 → 검토한 응답",
      takeaway: "**조회할 값**이 계정에 남은 값인지 호출로 계산할 값인지 먼저 가른다.",
      narration: "계정 조회와 코드 호출을 나란히 놓고 각 요청이 참조한 상태와 설정을 확인한다.",
      mentions: ["조회할 값"],
    },
    {
      target: "blockchain/helios-state", node: ["계정 조회", "주소와 블록", "확인한 값"],
      title: "원격에서 읽은 잔액이 어느 때의 값일까?", subtitle: "주소와 블록 → 확인한 값",
      takeaway: "**주소와 블록**을 한 쌍으로 정하고 응답의 기준을 확인한다.",
      narration: "두 번 조회한 잔액을 비교하려면 먼저 어느 블록을 기준으로 했는지 살핀다. 원격에서 받은 자료와 노드가 이미 확인한 기록이 만나는 곳을 짚는다.",
      mentions: ["주소와 블록"],
    },
    {
      target: "blockchain/helios-execution", node: ["호출 결과", "코드 호출", "계산한 결과"],
      title: "계약에 물은 값은 누가 계산할까?", subtitle: "코드 호출 → 계산한 결과",
      takeaway: "**코드 호출**에 필요한 자료와 호출을 마친 뒤 나온 값을 나눠 본다.",
      narration: "한 계정의 값을 읽는 경우에서 더 나아가 계약을 불러 본다. 어느 자료를 가져왔고 어떤 부분을 이 컴퓨터에서 계산했는지 구별한다.",
      mentions: ["코드 호출"],
    },
    {
      target: "blockchain/helios-config", node: ["조회 설정", "요청한 주소", "응답 출처"],
      title: "같은 조회를 반복할 때 어디에서 값을 읽을까?", subtitle: "요청한 주소 → 응답 출처",
      takeaway: "**조회 설정**을 따라 저장해 둔 값과 새로 가져온 값을 찾는다.",
      narration: "사용 중인 네트워크와 연결할 서버를 적는다. 같은 요청을 두 번 보냈을 때 두 번째 응답이 어디서 왔는지 기록한다.",
      mentions: ["조회 설정"],
    },
  ], fromParent(["2권 이더리움", "2부 외부 결과", "5장 응답 확인"], 3), "잔액 조회와 계약 호출"),
} satisfies ShortExplainerSpec;
