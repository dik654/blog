import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_STATE = {
  id: "bc-nav-reth-state", tag: "4장 상태 읽기", question: "읽는 도중 기준 블록이 바뀌면 어떻게 될까?",
  scenes: follow([
    {
      target: null, node: ["상태 읽기", "블록 식별값", "조회한 상태"],
      title: "같은 시점의 자료를 읽는 법", subtitle: "블록 식별값 → 조회한 상태",
      takeaway: "**블록 식별값**을 맞춰야 여러 응답을 같은 시점의 자료로 비교할 수 있다.",
      narration: "한 블록에서 조회한 계정의 값과 상태 전체를 나타내는 루트가 같은 시점을 가리키는지 확인한다.",
      mentions: ["블록 식별값"],
    },
    {
      target: "blockchain/reth-provider", node: ["한 블록 고정", "조회 기준", "그때의 잔액"],
      title: "같은 시점의 값들을 어떻게 모을까?", subtitle: "조회 기준 → 그때의 잔액",
      takeaway: "**조회 기준**을 먼저 정하고 그 블록의 여러 값을 읽는다.",
      narration: "잔액을 먼저 읽고 저장소를 뒤이어 읽는 상황이다. 그 사이에 새 블록이 도착해도 두 값이 어느 시점에 속하는지 확인한다.",
      mentions: ["조회 기준"],
    },
    {
      target: "blockchain/reth-provider-validation", node: ["조회 일관성", "달라진 기록", "조회 가능 범위"],
      title: "기록을 옮기거나 정리한 뒤에도 읽을 수 있을까?", subtitle: "달라진 기록 → 조회 가능 범위",
      takeaway: "**조회 가능 범위**는 남아 있는 기록과 선택한 블록에 달려 있다.",
      narration: "자료를 디스크에 쓰거나 오래된 자료를 지운 뒤 같은 조회를 반복한다. 기준이 된 블록이 교체된 경우의 응답도 옆에 기록한다.",
      mentions: ["조회 가능 범위"],
    },
    {
      target: "blockchain/reth-trie", node: ["상태 요약", "바뀐 계정", "상태 루트"],
      title: "계정의 변화가 어느 블록에 반영됐을까?", subtitle: "바뀐 계정 → 상태 루트",
      takeaway: "**바뀐 계정**과 그 블록이 담은 상태 요약을 연결한다.",
      narration: "계정 한 곳이 달라진 앞뒤 블록을 펼친다. 개별 계정의 기록과 전체 상태를 가리키는 표시가 각각 어느 자리에 남는지 구분한다.",
      mentions: ["바뀐 계정"],
    },
  ], fromParent(["3권 실행 노드", "2부 블록 처리", "4장 상태 읽기"], 1), "잔액을 두 번 읽는 사이"),
} satisfies ShortExplainerSpec;
