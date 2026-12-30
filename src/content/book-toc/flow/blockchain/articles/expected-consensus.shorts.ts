// 장면 1 overview, 장면 2 sortition, 장면 3 tipset-weight, 장면 4 release
import { SHORT_COL, SHORT_ROW, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { fromParent } from "../follow.ts";

const zoom = fromParent(["6권 파일 보관", "1부 보관 약속", "3장 확정 시점"], 1);

function transfer(steps: readonly [string, string][]): ShortDiagram {
  const cells = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]];
  const nodes: ShortNode[] = steps.map(([label, role], i) => ({
    id: "spot" + i, label, role, x: SHORT_COL[cells[i][0]], y: SHORT_ROW[cells[i][1]],
    tone: i === 0 ? "accent" : i === steps.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return { zoom, nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "payload" as const, delay: i * 0.2 })) };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-ec-head",
  tag: "기록 선택",
  question: "5 FIL 송금은 어디에 남을까?",
  scenes: [
    {
      label: "송금", title: "송금이 보이는 지점과 확정된 지점", subtitle: "Alice가 Bob에게 5 FIL을 보낸다 (가정)",
      diagram: transfer([["후보 묶음", "A와 B"], ["송금 M5", "A에 5 FIL"], ["검증과 실행", "T101"], ["현재 선택", "T101 포함"], ["확정 지점", "아직 T96"], ["송금 상태", "포함, 미확정"]]),
      takeaway: "**송금 M5**가 현재 기록에 있어도 확정 지점은 아직 T96이다",
      narration: "후보 묶음 안에서 송금 M5를 찾았다. 노드가 검증과 실행을 거쳐 T101을 선택해도 확정 지점이 T96이면 송금을 되돌릴 여지가 있다.",
      mentions: ["후보 묶음", "송금 M5", "확정 지점"],
    },
    {
      label: "선출", title: "누가 블록 A를 제안할까?", subtitle: "기여도 10%, 전체 기대 당첨 수 5",
      diagram: transfer([["저장 기여도", "전체의 10%"], ["기대 횟수", "5 × 10%"], ["평균 0.5회", "0회도 가능"], ["이번 추첨", "1회 당첨"], ["블록 A", "부모 T100"], ["송금 M5", "A에 포함"]]),
      takeaway: "이번에는 한 번 당첨돼 **블록 A**를 제안했다",
      narration: "저장 기여도가 10%이면 한 번 추첨할 때 평균 0.5회 당첨된다. 이번에는 한 번 당첨됐다고 하자. 제공자가 블록 A에 송금 M5를 넣었다.",
      mentions: ["저장 기여도", "평균 0.5회", "블록 A", "송금 M5"],
    },
    {
      label: "선택", title: "부모가 다른 C를 따로 둔다", subtitle: "높이 101에서 두 갈래를 비교한다",
      diagram: transfer([["후보 묶음", "A와 B, C"], ["부모 확인", "T100과 T100′"], ["두 갈래", "A·B와 C"], ["전체 검증", "각 블록 검사"], ["누적 무게", "유효한 쪽끼리"], ["현재 선택", "A·B가 든 X"]]),
      takeaway: "**두 갈래**를 각각 검증한 뒤 누적 무게가 더 큰 X를 고른다",
      narration: "부모 확인을 거치면 A와 B는 한 묶음이 되고 C는 따로 남는다. 두 갈래가 모두 유효하고 X의 누적 무게가 더 크면 노드는 X를 따른다.",
      mentions: ["부모 확인", "두 갈래", "누적 무게"],
    },
    {
      label: "변경", title: "Y로 옮겨 가면 송금이 사라질 수 있다", subtitle: "확정 전 갈래가 바뀌는 경우",
      diagram: transfer([["송금 M5", "X에만 포함"], ["갈래 Y", "T102′로 연장"], ["무게 역전", "Y가 더 무겁다"], ["X 취소", "공통 조상까지"], ["Y 적용", "M5가 빠진다"], ["확정 지점", "T98 → T102′"]]),
      takeaway: "**갈래 Y**를 따르면 송금이 빠진 기록이 확정될 수도 있다",
      narration: "송금 M5가 확정되기 전에 갈래 Y가 더 무거워졌다. 노드가 X를 취소하고 Y를 적용하면 M5가 빠진다. 이후 확정 지점이 T102′로 옮겨 가면 그 지점을 잇는 기록만 선택한다.",
      mentions: ["송금 M5", "갈래 Y", "확정 지점"],
    },
  ],
};
