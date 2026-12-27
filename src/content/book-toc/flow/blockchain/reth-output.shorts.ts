import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_OUTPUT = {
  id: "bc-nav-reth-output", tag: "10장 조회 결과", question: "노드가 다시 따라잡은 기록을 다른 프로그램도 알 수 있을까?",
  scenes: follow([
    {
      target: null, node: ["조회 결과", "새 블록", "바뀐 조회값"],
      title: "동기화와 바깥의 조회", subtitle: "새 블록 → 바뀐 조회값",
      takeaway: "**새 블록**을 받은 뒤 그 결과가 조회 응답과 다른 프로그램에 반영된다.",
      narration: "새 블록까지 따라잡는 과정에서 조회 요청의 답과 변경 알림을 받은 프로그램의 기록을 비교한다.",
      mentions: ["새 블록"],
    },
    {
      target: "blockchain/reth-sync", node: ["동기화", "모르는 블록", "따라잡은 지점"],
      title: "처음 본 블록을 따라가려면 어디부터 읽을까?", subtitle: "모르는 블록 → 따라잡은 지점",
      takeaway: "**모르는 블록**에서 이미 아는 기록까지 거슬러 간다.",
      narration: "빠진 구간의 양 끝을 찾고 과거 자료를 가져온다. 다 채운 다음에는 새로 도착하는 블록을 바로 처리하는 시점을 표시한다.",
      mentions: ["모르는 블록"],
    },
    {
      target: "blockchain/reth-rpc", node: ["조회 입구", "외부 요청", "노드 응답"],
      title: "노드 한 대의 두 입구에는 누가 올까?", subtitle: "외부 요청 → 노드 응답",
      takeaway: "같은 노드가 받는 **외부 요청**을 목적별로 나눈다.",
      narration: "앱이 상태를 조회하는 경우와 합의 프로그램이 블록을 건네는 경우를 비교한다. 각 요청을 어느 쪽에서 받고 누가 응답을 읽는지 표시한다.",
      mentions: ["외부 요청"],
    },
    {
      target: "blockchain/reth-exex", node: ["파생 기록", "변경 알림", "따라 쓴 상태"],
      title: "원본이 바뀌면 복사해 만든 표는 어떻게 될까?", subtitle: "변경 알림 → 따라 쓴 상태",
      takeaway: "**변경 알림**을 읽은 프로그램이 바뀐 범위만큼 표를 고친다.",
      narration: "이미 읽어 둔 블록 하나가 교체됐다. 바뀌기 전 자료로 만든 결과를 어디까지 지우고 무엇을 새로 채우는지 따라간다.",
      mentions: ["변경 알림"],
    },
  ], fromParent(["3권 실행 노드", "3부 전파와 조립", "10장 조회 결과"], 4), "어제 읽은 블록이 바뀌었다"),
} satisfies ShortExplainerSpec;
