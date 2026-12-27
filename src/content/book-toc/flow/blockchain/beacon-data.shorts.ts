import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_BEACON_DATA = {
  id: "bc-nav-beacon-data", tag: "3부 저장과 조회", question: "다른 노드에서 받아 둔 자료를 어떻게 찾을까?",
  scenes: follow([
    {
      target: null, node: ["저장과 조회", "받은 블록", "요청에 대한 답"],
      title: "네트워크에서 조회 화면까지", subtitle: "받은 블록 → 요청에 대한 답",
      takeaway: "**받은 블록**을 보관한 곳에서 조회를 처리하는 과정까지 거슬러 본다.",
      narration: "새로 합류한 노드가 블록을 따라잡고 다른 프로그램에 상태를 알려 주기까지 필요한 자료를 찾는다.",
      mentions: ["받은 블록"],
    },
    {
      target: "prysm-catch", node: ["동기화", "이웃의 소식", "따라잡은 기록"],
      title: "한동안 꺼 둔 노드는 어디부터 읽을까?", subtitle: "이웃과 연결하고 따라잡기",
      takeaway: "**이웃의 소식**에서 빠진 범위를 찾고 채운 뒤 현재 시점의 자료를 받는다.",
      narration: "연결할 이웃을 고르고 새 소식을 받는 과정과 비어 있는 과거 기록을 채우는 과정을 구분한다.",
      mentions: ["이웃의 소식"],
    },
    {
      target: "prysm-query", node: ["상태 조회", "조회 시점", "상태와 응답"],
      title: "지난 슬롯의 상태를 묻는 요청은 어디로 갈까?", subtitle: "저장한 값과 다시 계산한 값",
      takeaway: "**조회 시점**에 따라 상태를 바로 읽기도 하고 다시 만들기도 한다.",
      narration: "저장소와 임시 기록에서 필요한 상태를 찾는다. 일반 조회 요청과 실행 노드에 전하는 요청을 구분한다.",
      mentions: ["조회 시점"],
    },
  ], fromParent(["4권 합의 노드", "3부 저장과 조회"], 3), "한동안 꺼 두었던 노드"),
} satisfies ShortExplainerSpec;
