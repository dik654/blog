// 장면 1 overview, 장면 2 ec-f3-boundary, 장면 3 cert-sync, 장면 4 release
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
    zoom: { path: ["6권 파일 보관", "1부 보관 약속", "3장 확정 시점"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc-filecoin-f3",
  tag: "빠른 확정",
  question: "송금 M5는 어디까지 확정됐을까?",
  scenes: [
    {
      label: "송금",
      title: "송금이 든 T101을 후보로 올린다",
      subtitle: "앨리스가 밥에게 보낸 송금 M5",
      diagram: trace([["빠른 확정", "후보 T101"], ["송금 M5", "T101에 포함"], ["기준점 T98", "이미 확정"], ["42회차", "T101 결정"], ["인증서 C42", "T101 확정"]]),
      takeaway: "후보 T101에 들어간 **송금 M5**를 인증서 C42로 확인한다.",
      narration: "앨리스의 송금 M5가 T101에 들어가도 처음에는 후보일 뿐이다. 기준점 T98을 이은 후보가 42회차에 채택되면 인증서 C42로 T101까지 확정됐는지 확인할 수 있다.",
      mentions: ["송금 M5", "기준점 T98", "인증서 C42"],
    },
    {
      label: "투표권",
      title: "전체 120 중 79와 80의 차이를 본다",
      subtitle: "42회차에 정한 투표권 표",
      diagram: trace([["빠른 확정", "후보 T101"], ["기준점 T98", "T100 경유"], ["투표권 표", "PT42"], ["전체 120", "문턱 80"], ["합계 79", "정족수 미달"], ["합계 80", "정족수 충족"]]),
      takeaway: "**전체 120**에서 유효한 서명자의 투표권이 80이면 문턱에 닿는다.",
      narration: "후보 T101이 기준점 T98을 잇는지 확인한다. 이 회차의 투표권 표 PT42에서 서명자의 투표권을 중복 없이 더한다. 합계 79로는 부족하고 합계 80이면 강한 정족수를 채운다.",
      mentions: ["PT42", "합계 79", "합계 80"],
    },
    {
      label: "동기화",
      title: "C42를 확인한 다음 C43을 읽는다",
      subtitle: "투표권 표도 한 회차씩 갱신",
      diagram: trace([["빠른 확정", "후보 T101"], ["인증서 C42", "T101 확정"], ["투표권 표", "PT43"], ["인증서 C43", "84 / 120"], ["변경분 Δ43", "PT44 확인"], ["확정 지점", "T104"], ["체인 선택", "T104 유지"]]),
      takeaway: "PT43으로 **인증서 C43**을 검증한 뒤 변경분 Δ43을 적용한다.",
      narration: "인증서 C42와 PT43에서 시작한다. 다음 인증서 C43이 T101을 잇는지, 서명자의 투표권 84가 정족수를 채우는지 확인한다. 변경분 Δ43을 적용한 PT44의 식별값도 맞으면 T104까지 확정한 기록을 저장한다. 이후에는 T104를 잇는 갈래만 고른다.",
      mentions: ["인증서 C42", "PT43", "인증서 C43", "PT44"],
    },
    {
      label: "확인",
      title: "T104를 보고 있어도 확정은 T101에서 멈출 수 있다",
      subtitle: "인증서가 늦게 도착하는 경우",
      diagram: trace([["빠른 확정", "후보 T101"], ["EC 헤드", "T104"], ["인증서 C42", "최근 기록"], ["확정 지점", "T101"], ["송금 M5", "영수증 대조"], ["외부 처리", "둘 다 확인"]]),
      takeaway: "**확정 지점**과 송금 실행 결과를 따로 확인한다.",
      narration: "EC 헤드는 T104까지 나아갔다. 마지막으로 검증한 기록이 인증서 C42라면 확정 지점은 아직 T101이다. 송금 M5의 실행 결과는 영수증에서 확인한다. 두 기록이 모두 맞을 때만 외부 처리를 허용한다.",
      mentions: ["EC 헤드", "확정 지점", "송금 M5"],
    },
  ],
};
