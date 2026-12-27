import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_DURABLE = {
  id: "bc-nav-reth-durable", tag: "3장 저장 완료", question: "쓰는 중에 노드가 멈추면 어떤 값이 보일까?",
  scenes: follow([
    {
      target: null, node: ["저장 완료", "저장할 변경", "복구한 시점"],
      title: "여러 저장소가 보여 주는 한 시점", subtitle: "저장할 변경 → 복구한 시점",
      takeaway: "**저장할 변경**이 여러 곳에 나뉘면 중단 뒤 함께 읽을 수 있는 지점을 찾는다.",
      narration: "한 데이터베이스에서 반영을 마친 시점과 여러 저장소에 걸쳐 같은 상태를 읽을 수 있는 시점을 나눠 본다.",
      mentions: ["저장할 변경"],
    },
    {
      target: "blockchain/mdbx-internals", node: ["읽기 시점", "기존 세대", "다음 세대"],
      title: "쓰는 동안 이미 읽던 값은 어떻게 될까?", subtitle: "기존 세대 → 다음 세대",
      takeaway: "**기존 세대**를 읽는 동안 새로 바뀐 쪽은 다른 자리에 놓인다.",
      narration: "MDBX의 같은 항목 앞에 읽는 사람과 쓰는 사람을 놓는다. 새 내용이 준비되기 전부터 읽던 사람에게 어느 쪽이 보이는지 짚는다.",
      mentions: ["기존 세대"],
    },
    {
      target: "blockchain/mdbx-validation", node: ["중단과 복구", "중단한 시점", "다시 연 세대"],
      title: "저장 도중 멈춘 뒤 어떤 값을 열까?", subtitle: "중단한 시점 → 다시 연 세대",
      takeaway: "**중단한 시점**을 옮겨 가며 다시 열리는 세대를 비교한다.",
      narration: "기록을 확정하기 직전과 직후에 각각 멈춘 경우를 본다. 다시 시작하고 나서 한 번에 읽힌 자료가 어느 세대에 속하는지 확인한다.",
      mentions: ["중단한 시점"],
    },
    {
      target: "blockchain/reth-db", node: ["저장소 세 곳", "나눠 쓴 자료", "함께 읽을 지점"],
      title: "여러 저장소에서 어디까지 함께 읽을까?", subtitle: "나눠 쓴 자료 → 함께 읽을 지점",
      takeaway: "**저장소 세 곳**에 남은 자료가 어느 블록까지 서로 맞는지 확인한다.",
      narration: "같은 블록에서 나온 자료도 저장되는 곳이 다를 수 있다. 각 저장소의 마지막 기록을 그려 공통으로 읽을 수 있는 지점을 정한다.",
      mentions: ["저장소 세 곳"],
    },
    {
      target: "blockchain/reth-db-validation", node: ["저장 방식 변경", "옮기던 자료", "복구한 지점"],
      title: "자료를 옮기는 중에 멈춘다면?", subtitle: "옮기던 자료 → 복구한 지점",
      takeaway: "**옮기던 자료**를 다시 열어 이전과 이후의 기록을 대조한다.",
      narration: "옛 형식으로 쓴 마지막 블록과 새 형식으로 읽을 수 있는 블록을 표시한다. 작업을 다시 시작하거나 원래 형식으로 돌아갈 지점을 짚는다.",
      mentions: ["옮기던 자료"],
    },
  ], fromParent(["3권 실행 노드", "1부 노드 시작", "3장 저장 완료"], 3)),
} satisfies ShortExplainerSpec;
