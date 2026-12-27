import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_LOTUS = {
  id: "bc-nav-lotus", tag: "1부 보관 약속", question: "파일을 보냈다는 내역에서 무엇을 더 확인할까?",
  scenes: follow([
    {
      target: null, node: ["보관 약속", "파일 요청", "보관 기록"],
      title: "파일을 맡길 때 남는 기록", subtitle: "파일 요청 → 보관 기록",
      takeaway: "**파일 요청**이 어느 저장 구역에 어떤 조건으로 남았는지 살핀다.",
      narration: "파일을 보내고 보관을 맡긴 사람이 읽을 수 있는 기록과 네트워크가 결정한 블록을 대조한다.",
      mentions: ["파일 요청"],
    },
    {
      target: "lotus-deal", node: ["파일과 계약", "전송한 파일", "맡긴 섹터"],
      title: "파일을 전송한 뒤 어디에서 보관할까?", subtitle: "파일 전송과 보관 계약",
      takeaway: "**전송한 파일**의 이름과 보관을 맡은 구역을 연결한다.",
      narration: "한 파일의 식별값과 보관을 약속한 계약, 실제 보관 단위인 섹터가 가리키는 대상을 구분한다.",
      mentions: ["전송한 파일"],
    },
    {
      target: "lotus-message", node: ["상태 변경", "대기한 요청", "바뀐 기록"],
      title: "요청을 전송한 뒤 언제부터 새 상태를 읽을 수 있을까?", subtitle: "메시지와 상태를 저장하는 노드",
      takeaway: "**대기한 요청**이 블록에 담기고 실행돼야 새 상태에서 결과를 읽을 수 있다.",
      narration: "대기 중인 메시지가 블록에 들어가고 노드가 블록을 따라잡은 뒤 바뀐 기록을 읽는다.",
      mentions: ["대기한 요청"],
    },
    {
      target: "lotus-agree", node: ["확정 시점", "최근 블록", "확정 위치"],
      title: "최근 블록과 확정된 기록의 차이를 어떻게 볼까?", subtitle: "블록 선택과 빠른 확정",
      takeaway: "**최근 블록**의 위치와 참여자들이 확정한 구간의 끝을 비교한다.",
      narration: "노드가 따라가는 체인을 정하는 과정과 그 위에서 확정 지점을 공유하는 과정을 비교한다.",
      mentions: ["최근 블록"],
    },
  ], fromParent(["6권 파일 보관", "1부 보관 약속"], 1), "파일을 보낸 쪽과 받은 쪽"),
} satisfies ShortExplainerSpec;
