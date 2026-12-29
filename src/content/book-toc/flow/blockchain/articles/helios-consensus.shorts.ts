// 장면 1 overview, 장면 2 verify-trace, 장면 3 committee-lifecycle, 장면 4 sync-loop, 장면 5 self-check
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "4장 시작점"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc22",
  tag: "갱신 확인",
  question: "u-8193을 적용할까?",
  scenes: [
    {
      label: "시작",
      title: "T0에 새 자료가 도착했다",
      subtitle: "저장한 확정 슬롯은 8,191",
      diagram: trace([["기준 블록", "새 갱신 자료"], ["보관 상태", "T0"], ["확정 슬롯", "8,191"], ["현재 명단", "K0"], ["다음 명단", "K1"], ["도착 자료", "u-8193"], ["서명 슬롯", "8,193"], ["참여", "342칸"]]),
      takeaway: "**T0**에 보관한 명단으로 새 자료를 확인한다.",
      narration: "T0의 현재 명단은 K0이고 다음 명단은 K1이다. u-8193에는 342칸의 참여 기록이 있다.",
      mentions: ["T0", "현재 명단", "K0", "다음 명단"],
    },
    {
      label: "검사",
      title: "342칸으로 알 수 있는 범위는 어디까지일까?",
      subtitle: "현재 슬롯 8,200에서 확인",
      diagram: trace([["기준 블록", "새 갱신 자료"], ["시각 순서", "8,193"], ["지지와 확정", "8,192"], ["서명 기간", "1"], ["두 경로", "일치"], ["참여 키", "342칸"], ["집계 서명", "일치"], ["검증 결과", "적용 후보"]]),
      takeaway: "**342칸**이면 2/3 기준에 이른다. 경로와 서명도 확인한다.",
      narration: "두 경로를 대조하고 342칸의 참여 키로 집계 서명을 확인한다. 검증 결과가 맞아야 적용 후보가 된다.",
      mentions: ["두 경로", "참여 키", "342칸", "집계 서명"],
    },
    {
      label: "교체",
      title: "어느 명단으로 서명을 확인할까?",
      subtitle: "한 기간은 8,192슬롯",
      diagram: trace([["기준 블록", "새 갱신 자료"], ["기존 확정", "8,191"], ["기존 기간", "0"], ["서명 슬롯", "8,193"], ["서명 기간", "1"], ["확인 명단", "K1"], ["새 확정", "8,192"], ["다음 명단", "K2"]]),
      takeaway: "검증에는 **K1**을 쓰고 적용할 때 K2를 다음 자리에 놓는다.",
      narration: "서명 슬롯 8,193은 서명 기간 1에 속한다. K1으로 서명을 확인하고 적용 조건이 맞으면 다음 명단은 K2가 된다.",
      mentions: ["서명 슬롯", "8,193", "서명 기간", "K1"],
    },
    {
      label: "동기화",
      title: "한 건을 언제 더 요청할까?",
      subtitle: "처음 동기화를 끝낸 뒤",
      diagram: trace([["기준 블록", "새 갱신 자료"], ["후속 호출", "advance"], ["확정 기록", "먼저 반영"], ["다음 명단", "없음"], ["보충 요청", "한 건"], ["응답 검증", "통과"], ["적용 시도", "메모리"]]),
      takeaway: "**다음 명단**이 비어 있을 때만 한 건을 더 요청한다.",
      narration: "advance가 확정 기록을 반영한 뒤 다음 명단이 없으면 보충 요청을 한다. 검증을 거쳐 메모리에 적용한다.",
      mentions: ["advance", "확정 기록", "다음 명단", "보충 요청"],
    },
    {
      label: "결과",
      title: "실제로 움직인 값을 찾는다",
      subtitle: "u-8193을 적용한 사례",
      diagram: trace([["기준 블록", "새 갱신 자료"], ["참여 수", "342칸"], ["기준 비교", "1,026"], ["기준값", "1,024"], ["검사 결과", "통과"], ["헤더 갱신", "8,192"], ["두 명단", "K1과 K2"], ["검토 결과", "T1"]]),
      takeaway: "**T1**은 메모리의 새 상태다. 재시작 뒤의 복구는 별도 문제다.",
      narration: "참여 수 342칸을 세 배 하면 1,026이다. 검증을 통과하고 적용 조건이 맞아 두 명단과 헤더가 바뀐 결과가 T1이다.",
      mentions: ["참여 수", "342칸", "1,026", "통과"],
    },
  ],
};
