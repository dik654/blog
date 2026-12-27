// 장면 1 overview, 장면 2 fragment-shape, 장면 3 conflict, 장면 4 release
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/context-provenance-freshness. 11장 곁가지(더 읽기). 구체물은 휴가 규정 조각 v7이고 값은 본문의 예다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "문서 RAG", "출처·최신성"], origin: { x: 66, y: 173 } };

const BOXES = [
  { id: "frag", label: "휴가 조각", role: "v7 문장", x: C[0], y: R[0] },
  { id: "rec", label: "출처 기록", role: "URI·판·권한", x: C[1], y: R[1] },
  { id: "pack", label: "한 record", role: "글과 출처 함께", x: C[1], y: R[2] },
  { id: "pick", label: "정본 선택", role: "v6 빼고 v7", x: C[0], y: R[2] },
  { id: "test", label: "배포 전 점검", role: "거꾸로 따라가기", x: C[0], y: R[3] },
] as const;

/** n번째 상자까지 그리고 마지막 상자를 켠다. */
function diagram(n: number) {
  const nodes = BOXES.slice(0, n).map((box, i): ShortNode => ({ ...box, tone: i === n - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(1, n).map((box, i) => ({ from: BOXES[i].id, to: box.id }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom: ZOOM, highlight: [nodes[n - 1].id] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-prov-art",
  tag: "11장 더 읽기",
  question: "어느 조각을 믿을까?",
  scenes: [
    {
      label: "출처 기록",
      title: "검색해 온 문장에 출처 기록을 붙인다",
      subtitle: "1절 · receipt",
      diagram: diagram(2),
      takeaway: "**휴가 조각**은 출처 기록과 함께 온다",
      narration: "연차 승인 규칙을 물으면 검색이 휴가 조각을 가져온다. 여기에 원본 URI와 판, 권한을 적은 출처 기록이 따라붙는다.",
      mentions: ["휴가 조각", "출처 기록"],
    },
    {
      label: "한 record",
      title: "글과 출처를 한 record에 둔다",
      subtitle: "2절 · typed fragment",
      diagram: diagram(3),
      takeaway: "**한 record**면 순서가 바뀌어도 짝이 유지된다",
      narration: "글과 주소를 다른 배열에 두면 재정렬 뒤에 어긋날 수 있다. 한 record로 묶으면 둘이 함께 움직인다.",
      mentions: ["한 record"],
    },
    {
      label: "충돌",
      title: "더 비슷한 v6를 빼고 v7을 고른다",
      subtitle: "3절 · 권한·날짜·판",
      diagram: diagram(4),
      takeaway: "**정본 선택**은 유사도보다 유효 시점이 먼저다",
      narration: "8월 15일에는 v6의 유효기간이 끝났다. 권한과 날짜를 거른 뒤 정본 선택은 v7로 정해진다.",
      mentions: ["정본 선택"],
    },
    {
      label: "점검",
      title: "인용을 거슬러 가고 섞임을 검사한다",
      subtitle: "4절 · fixture",
      diagram: diagram(5),
      takeaway: "**배포 전 점검**을 통과해야 내보낸다",
      narration: "답의 인용에서 원문 판까지 닿는지, 옛 판이 함께 검색돼도 v7을 고르는지, 다른 tenant의 조각이 섞이지 않는지 배포 전 점검에서 확인한다.",
      mentions: ["배포 전 점검"],
    },
  ],
};
