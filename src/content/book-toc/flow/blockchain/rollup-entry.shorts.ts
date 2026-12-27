import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_ROLLUP_ENTRY = {
  id: "bc-nav-rollup-entry", tag: "3장 롤업", question: "묶음으로 처리한 거래의 자료는 어디에 남을까?",
  scenes: follow([
    {
      target: null, node: ["롤업", "거래 묶음", "정산 기록"],
      title: "롤업의 자료와 정산", subtitle: "거래 묶음 → 정산 기록",
      takeaway: "**거래 묶음**을 게시한 때와 자산을 인출할 수 있는 때는 다를 수 있다.",
      narration: "롤업이 남긴 자료의 복원 여부와 비용을 살핀 뒤 거래 확정과 인출 완료를 구분한다.",
      mentions: ["거래 묶음"],
    },
    {
      target: "blockchain/rollup-fundamentals", node: ["거래 묶음", "여러 거래", "게시한 결과"],
      title: "한꺼번에 처리한 결과를 어디서 확인할까?", subtitle: "여러 거래 → 게시한 결과",
      takeaway: "**거래 묶음**의 처리 결과를 확인하는 두 방식을 나란히 놓는다.",
      narration: "같은 거래 여러 건을 묶어 보냈다고 하자. 처리는 어디에서 하고 그 결과가 맞는지 확인할 자료는 어디에 남기는지 차례로 본다.",
      mentions: ["거래 묶음"],
    },
    {
      target: "blockchain/da-theory", node: ["자료 복원", "받은 조각", "되찾은 원문"],
      title: "게시한 자료를 다시 읽을 수 있을까?", subtitle: "받은 조각 → 되찾은 원문",
      takeaway: "**받은 조각**을 확인하는 단계와 원문을 복원하는 단계를 구별한다.",
      narration: "여러 곳에서 온 자료를 줄지어 놓는다. 조각 하나가 도착한 때부터 처음에 보낸 자료를 다시 읽을 수 있는 때까지를 살핀다.",
      mentions: ["받은 조각"],
    },
    {
      target: "blockchain/da-validation", node: ["복원 점검", "누락된 자료", "복구 기록"],
      title: "자료를 가져오지 못하면 어디까지 읽을까?", subtitle: "누락된 자료 → 복구 기록",
      takeaway: "**복구 기록**에서 마지막으로 확인한 지점과 다시 읽기 시작한 지점을 찾는다.",
      narration: "자료 일부가 오지 않았을 때 남은 상태를 본다. 다시 가져온 자료를 원래 기록과 대조하고 변경 전으로 돌아가는 경우도 분리한다.",
      mentions: ["복구 기록"],
    },
    {
      target: "blockchain/robinhood-chain-blob-demand", node: ["블롭 사용량", "기간별 기록", "묶음별 사용량"],
      title: "한 체인이 쓴 양은 어떻게 읽을까?", subtitle: "기간별 기록 → 묶음별 사용량",
      takeaway: "같은 기간의 전체 사용량과 **묶음별 사용량**을 구별한다.",
      narration: "평균치를 낼 때 어떤 기간과 단위를 썼는지 표시한다. 특정 체인이 올린 자료가 전체에서 차지하는 부분을 그 옆에 놓는다.",
      mentions: ["묶음별 사용량"],
    },
    {
      target: "blockchain/robinhood-chain-settlement", node: ["인출 시점", "보낸 자산", "인출 기록"],
      title: "화면에 전송이 뜨면 곧바로 찾을 수 있을까?", subtitle: "보낸 자산 → 인출 기록",
      takeaway: "**인출 기록**에서 목적지의 지급이 끝난 때를 따로 찾는다.",
      narration: "출발한 체인의 전송 내역을 먼저 확인한다. 브리지를 건너는 동안 화면에 보이는 수량과 받는 쪽의 처리 상태가 어떻게 다른지 살핀다.",
      mentions: ["인출 기록"],
    },
  ], fromParent(["2권 이더리움", "2부 외부 결과", "3장 롤업"], 1)),
} satisfies ShortExplainerSpec;
