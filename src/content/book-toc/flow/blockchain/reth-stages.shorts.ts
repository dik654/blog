import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_STAGES = {
  id: "bc-nav-reth-stages", tag: "5장 단계 실행", question: "블록 하나를 다시 처리할 때 어디부터 시작할까?",
  scenes: follow([
    {
      target: null, node: ["단계 실행", "마지막 기록", "다시 낸 결과"],
      title: "단계별 실행과 복구", subtitle: "마지막 기록 → 다시 낸 결과",
      takeaway: "단계마다 **마지막 기록**을 확인하면 다시 처리할 구간이 보인다.",
      narration: "마지막으로 끝낸 단계와 거래를 실행한 순서를 기록하고 중단 뒤 같은 결과가 나오는지 살핀다.",
      mentions: ["마지막 기록"],
    },
    {
      target: "blockchain/reth-pipeline", node: ["단계별 처리", "받은 자료", "단계별 진도"],
      title: "긴 작업을 어디에서 나눌까?", subtitle: "받은 자료 → 단계별 진도",
      takeaway: "처리 단계마다 마지막으로 마친 블록을 **단계별 진도**에 적는다.",
      narration: "같은 블록이 자료를 받는 단계와 실행하는 단계를 차례로 지난다. 다시 처리해야 한다면 어느 지점까지 돌아가는지 살핀다.",
      mentions: ["단계별 진도"],
    },
    {
      target: "blockchain/reth-pipeline-validation", node: ["중단 뒤 재개", "남은 진도", "재개할 단계"],
      title: "어느 단계부터 다시 시작할까?", subtitle: "남은 진도 → 재개할 단계",
      takeaway: "**남은 진도**를 읽어 다시 실행할 첫 단계를 찾는다.",
      narration: "두 단계 사이에서 멈춘 경우와 한 단계가 진행되는 도중에 멈춘 경우를 나란히 둔다. 다시 처리한 블록의 범위를 각각 표시한다.",
      mentions: ["남은 진도"],
    },
    {
      target: "blockchain/reth-block-execution", node: ["블록 실행", "정렬된 거래", "실행 결과"],
      title: "한 블록 안의 거래는 어떤 상태를 볼까?", subtitle: "정렬된 거래 → 실행 결과",
      takeaway: "**정렬된 거래**를 차례로 처리하며 다음 거래에 넘기는 값을 찾는다.",
      narration: "두 거래가 같은 계정을 쓰는 경우를 고른다. 첫 거래를 마친 뒤의 잔액에서 다음 거래를 시작하고 마지막에 블록의 결과를 기록한다.",
      mentions: ["정렬된 거래"],
    },
    {
      target: "blockchain/reth-block-execution-validation", node: ["실행 재검사", "같은 시작점", "대조한 결과"],
      title: "다시 실행해도 같은 값이 나올까?", subtitle: "같은 시작점 → 대조한 결과",
      takeaway: "**같은 시작점**에서 처리한 두 결과를 대조한다.",
      narration: "변경을 적용하기 전과 후에 같은 블록을 처리한다. 값이 갈라지는 지점을 표시하고 되돌린 뒤에도 같은 결과가 나오는지 확인한다.",
      mentions: ["같은 시작점"],
    },
  ], fromParent(["3권 실행 노드", "2부 블록 처리", "5장 단계 실행"], 2)),
} satisfies ShortExplainerSpec;
