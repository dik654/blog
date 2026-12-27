import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_PRICE = {
  id: "bc-nav-reth-price", tag: "6장 비용 대조", question: "같은 연산에 같은 금액을 낼까?",
  scenes: follow([
    {
      target: null, node: ["비용 대조", "가스와 가격", "정산할 비용"],
      title: "내장 연산과 가스 비용", subtitle: "가스와 가격 → 정산할 비용",
      takeaway: "**가스와 가격**을 따로 적어야 어떤 규칙을 써서 비용을 계산했는지 알 수 있다.",
      narration: "내장 연산이 요구하는 가스량과 블록마다 달라지는 단위 가격을 나눠서 확인한다.",
      mentions: ["가스와 가격"],
    },
    {
      target: "blockchain/reth-precompiles", node: ["내장 연산", "호출 주소", "필요한 가스"],
      title: "이 호출에는 어느 규칙을 쓸까?", subtitle: "호출 주소 → 필요한 가스",
      takeaway: "**호출 주소**와 블록에 적용할 규칙을 함께 확인한다.",
      narration: "같은 주소를 두 시점의 목록에서 찾아본다. 노드가 어느 연산을 선택하고 언제 필요한 가스를 확인하는지 순서대로 읽는다.",
      mentions: ["호출 주소"],
    },
    {
      target: "blockchain/reth-precompiles-validation", node: ["경로 대조", "같은 입력", "두 실행의 값"],
      title: "같은 호출을 두 경로로 처리하면?", subtitle: "같은 입력 → 두 실행의 값",
      takeaway: "**같은 입력**을 보낸 뒤 고른 연산과 청구한 가스를 비교한다.",
      narration: "한 호출의 입력을 고정하고 실행 기록 두 개를 나란히 둔다. 연산에 들어가기 전의 판단과 연산을 마친 결과를 구분한다.",
      mentions: ["같은 입력"],
    },
    {
      target: "blockchain/reth-eip1559", node: ["수수료 분배", "블록 사용량", "다음 기본료"],
      title: "지금 쓴 가스가 다음 블록에 미치는 영향은?", subtitle: "블록 사용량 → 다음 기본료",
      takeaway: "**블록 사용량**에서 다음 블록의 기본료로 이어지는 부분을 찾는다.",
      narration: "현재 거래에서 떼어 간 금액을 먼저 나눠 본다. 이번 블록의 기록으로 다음에 적용할 가격을 정하는 과정은 그 옆에 놓는다.",
      mentions: ["블록 사용량"],
    },
    {
      target: "blockchain/reth-eip1559-validation", node: ["정수 계산", "정수 단위", "대조한 기본료"],
      title: "값이 한 단위 달라지면 어디를 볼까?", subtitle: "정수 단위 → 대조한 기본료",
      takeaway: "**정수 단위**로 기록한 중간값을 따라가며 차이가 생긴 자리를 찾는다.",
      narration: "같은 블록에서 시작한 두 경로가 다음 기본료를 어떻게 기록했는지 본다. 다시 연 기록에서도 이 금액을 읽을 수 있는지 확인한다.",
      mentions: ["정수 단위"],
    },
  ], fromParent(["3권 실행 노드", "2부 블록 처리", "6장 비용 대조"], 3)),
} satisfies ShortExplainerSpec;
