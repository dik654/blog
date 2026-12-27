import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LOTUS_MESSAGE = {
  id: "bc-nav-lotus-message", tag: "2장 상태 변경", question: "요청을 전송한 뒤 언제부터 새 상태를 읽을 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["상태 변경", "대기한 요청", "바뀐 기록"],
      title: "메시지와 상태를 저장하는 노드", subtitle: "대기한 요청 → 바뀐 기록",
      takeaway: "**대기한 요청**이 블록에 담기고 실행돼야 새 상태에서 결과를 읽을 수 있다.",
      narration: "대기 중인 메시지가 블록에 들어가고 노드가 블록을 따라잡은 뒤 바뀐 기록을 읽는다.",
      mentions: ["대기한 요청"],
    },
    {
      target: "blockchain/lotus-mpool", node: ["요청 대기", "보낸 메시지", "처리할 순서"],
      title: "먼저 보낸 요청이 바로 반영될까?", subtitle: "보낸 메시지 → 처리할 순서",
      takeaway: "**보낸 메시지**가 기다리는 동안 순번과 비용을 읽는다.",
      narration: "계정 하나의 요청 두 건을 골라 적는다. 대기 중인 요청을 블록에 넣을 때 어떤 순서와 비용을 확인하는지 살핀다.",
      mentions: ["보낸 메시지"],
    },
    {
      target: "blockchain/lotus-chain", node: ["블록 수신", "이웃의 블록", "확인한 기록"],
      title: "이웃이 보낸 블록은 어디에서 이어질까?", subtitle: "이웃의 블록 → 확인한 기록",
      takeaway: "**이웃의 블록**과 내 노드에 남은 기록이 만나는 곳을 찾는다.",
      narration: "노드가 마지막으로 읽은 지점을 그린다. 새로 받은 자료와 공통으로 갖고 있는 기록을 찾고 아직 채울 구간을 짚는다.",
      mentions: ["이웃의 블록"],
    },
    {
      target: "blockchain/lotus-state", node: ["상태 보관", "처리한 요청", "갱신한 항목"],
      title: "요청을 처리하면 어디에 변화가 남을까?", subtitle: "처리한 요청 → 갱신한 항목",
      takeaway: "**처리한 요청**의 결과를 담당 프로그램의 상태에서 읽는다.",
      narration: "주소 하나를 고정하고 두 시점의 기록을 꺼낸다. 메시지에 적힌 내용과 실행 뒤 달라진 항목을 나란히 놓는다.",
      mentions: ["처리한 요청"],
    },
  ], fromParent(["6권 파일 보관", "1부 보관 약속", "2장 상태 변경"], 2), "요청 두 건의 처리 순서"),
} satisfies ShortExplainerSpec;
