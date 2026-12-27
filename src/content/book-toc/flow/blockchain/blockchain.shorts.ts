import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow } from "./follow.ts";

export const BC_BLOCKCHAIN = {
  id: "bc-nav-blockchain", tag: "블록체인", question: "송금 버튼을 누른 뒤 무슨 일이 남을까?",
  scenes: follow([
    {
      target: null, node: ["기록 읽기", "거래 한 건", "남은 기록"],
      title: "지갑에 송금 알림이 왔다", subtitle: "거래 한 건 → 남은 기록",
      takeaway: "받은 순서가 다르던 **거래 한 건**이 각자의 장부에 같은 결과로 남기까지 따라간다.",
      narration: "송금 한 건이 여러 컴퓨터에 도착한 뒤 장부와 지갑에 남기까지 따라간다. 같은 방식으로 파일의 보관 기록과 거래 뒤에 남은 권리도 읽어 본다.",
      mentions: ["거래 한 건"],
    },
    {
      target: "agree", node: ["합의", "서로 다른 순서", "합의한 순서"],
      title: "거래를 처리하는 순서를 어떻게 맞출까?", subtitle: "같은 장부를 만드는 조건",
      takeaway: "컴퓨터가 받은 순서가 달라도 **합의한 순서**로 같은 장부를 만들 수 있다.",
      narration: "두 사람이 같은 잔액을 동시에 쓰려고 했다고 가정한다. 어느 쪽을 먼저 처리할지 정해야 하는 이유를 생각한다.",
      mentions: ["합의한 순서"],
    },
    {
      target: "ethereum", node: ["이더리움", "지갑 요청", "확인한 상태"],
      title: "지갑에 뜬 값은 어느 때의 기록일까?", subtitle: "이더리움에서 한 요청을 읽는 법",
      takeaway: "**이더리움**에서 지갑에 보이는 값의 출처를 거슬러 간다.",
      narration: "한 계정에서 보낸 요청을 고른다. 어느 블록 상태를 기준으로 계산했는지 확인한다.",
      mentions: ["이더리움"],
    },
    {
      target: "reth", node: ["실행 노드", "도착한 거래", "실행 결과"],
      title: "노드 한 대는 거래를 어디에 쓸까?", subtitle: "Reth에서 거래 한 건 추적하기",
      takeaway: "**실행 노드**가 요청을 접수하고 계산을 마친 뒤 자료를 저장한다.",
      narration: "블록 하나를 정하고 같은 블록 번호와 식별값을 여러 저장소에서 찾아본다.",
      mentions: ["실행 노드"],
    },
    {
      target: "prysm", node: ["합의 노드", "제안한 블록", "확정한 기록"],
      title: "다른 컴퓨터도 이 블록을 선택했을까?", subtitle: "Prysm에서 블록이 확정되기까지",
      takeaway: "**합의 노드**는 지금 선택한 블록과 이미 확정한 블록을 구별한다.",
      narration: "슬롯 하나를 골라 블록을 제안하는 사람과 그 블록을 본 사람이 각각 무엇을 보내는지 확인한다.",
      mentions: ["합의 노드"],
    },
    {
      target: "cosmos", node: ["앱과 합의", "거래 요청", "앱의 기록"],
      title: "같은 거래를 서로 다른 앱이 받으면?", subtitle: "Cosmos에서 합의와 앱이 만나는 곳",
      takeaway: "**앱과 합의** 엔진을 잇는 요청에서 누가 순서를 정하고 값을 바꾸는지 본다.",
      narration: "거래 한 건이 제안에 들어가기 전과 블록이 확정된 뒤를 나눠 보자. 어느 프로그램이 무엇을 저장했는지 표시한다.",
      mentions: ["앱과 합의"],
    },
    {
      target: "filecoin", node: ["파일 보관", "보관할 파일", "확인한 보관"],
      title: "올려 둔 파일을 다음 달에도 읽을 수 있을까?", subtitle: "파일 한 개를 맡기고 되찾는 과정",
      takeaway: "**파일 보관**을 약속하는 일과 파일을 다시 가져오는 일을 구별한다.",
      narration: "파일의 이름과 보관 계약, 저장 위치를 구분한다. 약속한 기간에 남긴 기록을 찾는다.",
      mentions: ["파일 보관"],
    },
    {
      target: "onchain", node: ["거래 결과", "보낸 자산", "남은 권리"],
      title: "보낸 자산은 지금 어떤 권리로 남았을까?", subtitle: "교환과 대출, 상환의 장부",
      takeaway: "**거래 결과**에서 바뀐 잔액과 나중에 돌려받을 권리를 찾는다.",
      narration: "수량이 달라지는 순간을 표시한다. 주문을 냈을 때와 체결 뒤 실제로 잔액이 변한 때를 구별한다.",
      mentions: ["거래 결과"],
    },
  ]),
} satisfies ShortExplainerSpec;
