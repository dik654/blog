import type { ShortExplainerSpec } from "../../../../components/viz/short-explainer-types.ts";
import { follow, fromParent } from "./follow.ts";

export const BC_RETH_PAGES = {
  id: "bc-nav-reth-pages", tag: "2장 저장 구조", question: "같은 값 하나를 고칠 때 어디까지 다시 쓸까?",
  scenes: follow([
    {
      target: null, node: ["저장 구조", "값 한 건", "읽고 쓴 양"],
      title: "기록을 모아 쓰거나 나누어 찾기", subtitle: "값 한 건 → 읽고 쓴 양",
      takeaway: "**값 한 건**을 바꾸더라도 읽고 쓰는 자료의 양은 저장 방식에 따라 달라진다.",
      narration: "같은 읽기와 쓰기 작업을 두 구조에 적용하고 복구한 뒤에 읽은 파일과 페이지 수를 비교한다.",
      mentions: ["값 한 건"],
    },
    {
      target: "blockchain/lsm-tree", node: ["여러 층의 표", "바뀐 항목", "합쳐진 기록"],
      title: "같은 항목을 두 번 쓰면 어느 쪽을 읽을까?", subtitle: "바뀐 항목 → 합쳐진 기록",
      takeaway: "**바뀐 항목**을 새 표에 쓴 뒤 오래된 표와 합치는 과정을 따라간다.",
      narration: "메모리에서 찾은 항목과 파일에 남은 항목을 구분한다. 같은 이름에 두 값이 있으면 읽을 때 어느 값을 돌려주는지 찾아본다.",
      mentions: ["바뀐 항목"],
    },
    {
      target: "blockchain/lsm-engine-validation", node: ["합친 뒤 비용", "복구한 기록", "읽고 쓴 양"],
      title: "다시 열어도 같은 값을 읽을 수 있을까?", subtitle: "복구한 기록 → 읽고 쓴 양",
      takeaway: "**복구한 기록**을 확인한 다음 파일을 얼마나 읽고 썼는지 비교한다.",
      narration: "표를 합치기 전과 후에 같은 항목을 요청한다. 값이 맞는지 확인한 두 실행에서 실제로 드나든 바이트 수를 따로 모은다.",
      mentions: ["복구한 기록"],
    },
    {
      target: "blockchain/bplus-tree", node: ["쪽 나누기", "추가할 항목", "나뉜 두 쪽"],
      title: "한 쪽에 더 쓸 자리가 없으면?", subtitle: "추가할 항목 → 나뉜 두 쪽",
      takeaway: "**추가할 항목**이 들어갈 쪽을 찾고 자리가 모자라면 둘로 나눈다.",
      narration: "B+ 트리의 위쪽에서 자료가 든 쪽까지 내려간다. 새 항목을 넣은 다음 같은 길로 내려가면 어디에서 갈라지는지 확인한다.",
      mentions: ["추가할 항목"],
    },
    {
      target: "blockchain/bplus-index-validation", node: ["다시 연 쪽", "저장한 쪽", "조회한 쪽 수"],
      title: "다시 열었을 때도 같은 곳에 도착할까?", subtitle: "저장한 쪽 → 조회한 쪽 수",
      takeaway: "**저장한 쪽**을 다시 읽고 한 번의 조회에 거친 쪽을 센다.",
      narration: "분할한 뒤 다시 연 트리에서 원래의 키를 찾는다. 결과가 같은 두 경우라도 실제로 읽고 쓴 쪽 수가 다른지 대조한다.",
      mentions: ["저장한 쪽"],
    },
  ], fromParent(["3권 실행 노드", "1부 노드 시작", "2장 저장 구조"], 2)),
} satisfies ShortExplainerSpec;
