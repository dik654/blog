import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_RUN = {
  id: "bc-nav-reth-run", tag: "2부 블록 처리", question: "같은 블록을 다시 계산하면 결과도 같을까?",
  scenes: follow([
    {
      target: null, node: ["블록 처리", "고정한 블록", "실행한 상태"],
      title: "하나의 블록에서 재현한 결과", subtitle: "고정한 블록 → 실행한 상태",
      takeaway: "**고정한 블록**의 상태와 거래 순서를 맞춰 실행 결과를 비교한다.",
      narration: "블록을 고정하고 실행 전후에 확인한 값을 비교한다. 중단한 뒤 어디에서 다시 시작할지도 찾는다.",
      mentions: ["고정한 블록"],
    },
    {
      target: "reth-state", node: ["상태 읽기", "블록 식별값", "조회한 상태"],
      title: "읽는 도중 기준 블록이 바뀌면 어떻게 될까?", subtitle: "같은 시점의 자료를 읽는 법",
      takeaway: "**블록 식별값**을 맞춰야 여러 응답을 같은 시점의 자료로 비교할 수 있다.",
      narration: "한 블록에서 조회한 계정의 값과 상태 전체를 나타내는 루트가 같은 시점을 가리키는지 확인한다.",
      mentions: ["블록 식별값"],
    },
    {
      target: "reth-stages", node: ["단계 실행", "마지막 기록", "다시 낸 결과"],
      title: "블록 하나를 다시 처리할 때 어디부터 시작할까?", subtitle: "단계별 실행과 복구",
      takeaway: "단계마다 **마지막 기록**을 확인하면 다시 처리할 구간이 보인다.",
      narration: "마지막으로 끝낸 단계와 거래를 실행한 순서를 기록하고 중단 뒤 같은 결과가 나오는지 살핀다.",
      mentions: ["마지막 기록"],
    },
    {
      target: "reth-price", node: ["비용 대조", "가스와 가격", "정산할 비용"],
      title: "같은 연산에 같은 금액을 낼까?", subtitle: "내장 연산과 가스 비용",
      takeaway: "**가스와 가격**을 따로 적어야 어떤 규칙을 써서 비용을 계산했는지 알 수 있다.",
      narration: "내장 연산이 요구하는 가스량과 블록마다 달라지는 단위 가격을 나눠서 확인한다.",
      mentions: ["가스와 가격"],
    },
  ], fromParent(["3권 실행 노드", "2부 블록 처리"], 2), "같은 블록을 두 번 실행"),
} satisfies ShortExplainerSpec;
