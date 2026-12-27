import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_PRYSM_QUERY = {
  id: "bc-nav-prysm-query", tag: "6장 상태 조회", question: "지난 슬롯의 상태를 묻는 요청은 어디로 갈까?",
  scenes: follow([
    {
      target: null, node: ["상태 조회", "조회 시점", "상태와 응답"],
      title: "저장한 값과 다시 계산한 값", subtitle: "조회 시점 → 상태와 응답",
      takeaway: "**조회 시점**에 따라 상태를 바로 읽기도 하고 다시 만들기도 한다.",
      narration: "저장소와 임시 기록에서 필요한 상태를 찾는다. 일반 조회 요청과 실행 노드에 전하는 요청을 구분한다.",
      mentions: ["조회 시점"],
    },
    {
      target: "blockchain/prysm-beacon-db", node: ["저장된 항목", "조회할 번호", "찾아낸 기록"],
      title: "오래된 블록은 어디서 꺼낼까?", subtitle: "조회할 번호 → 찾아낸 기록",
      takeaway: "**조회할 번호**로 저장소의 어느 항목을 찾는지 본다.",
      narration: "BeaconDB에 남은 내용을 블록과 상태, 다시 찾기 위한 색인으로 구분한다. 한 요청이 실제로 읽은 값을 찾아 표시한다.",
      mentions: ["조회할 번호"],
    },
    {
      target: "blockchain/prysm-state-cache", node: ["상태 재구성", "남겨 둔 상태", "요청한 상태"],
      title: "그 시점의 사본이 없다면 무엇부터 읽을까?", subtitle: "남겨 둔 상태 → 요청한 상태",
      takeaway: "**남겨 둔 상태**에서 다시 처리할 블록의 범위를 정한다.",
      narration: "조회할 슬롯을 먼저 고른다. 그 앞에서 시작할 수 있는 상태를 찾고 어느 블록까지 다시 반영해야 하는지 확인한다.",
      mentions: ["남겨 둔 상태"],
    },
    {
      target: "blockchain/prysm-beacon-api", node: ["상태 응답", "외부 조회", "돌려준 상태"],
      title: "앱이 지정한 시점은 어느 상태일까?", subtitle: "외부 조회 → 돌려준 상태",
      takeaway: "**외부 조회**에 붙은 이름과 실제 응답한 시점을 대조한다.",
      narration: "앱이 보낸 요청에서 원하는 자료의 이름을 읽는다. 노드가 저장된 값을 꺼냈는지 그 시점의 상태를 다시 만들었는지 구분한다.",
      mentions: ["외부 조회"],
    },
    {
      target: "blockchain/prysm-engine-api", node: ["실행 요청", "합의 쪽 요청", "실행 쪽 응답"],
      title: "어떤 질문을 실행 프로그램에 넘길까?", subtitle: "합의 쪽 요청 → 실행 쪽 응답",
      takeaway: "**합의 쪽 요청**과 실행 프로그램이 보낸 응답을 한 쌍으로 놓는다.",
      narration: "합의 프로그램이 새 블록을 받은 시점에서 출발한다. 실행 결과가 필요해지는 순간과 응답을 받은 뒤 이어지는 결정을 살핀다.",
      mentions: ["합의 쪽 요청"],
    },
  ], fromParent(["4권 합의 노드", "3부 저장과 조회", "6장 상태 조회"], 2)),
} satisfies ShortExplainerSpec;
