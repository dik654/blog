import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/** 본문 대응: checklist(주문 전 여덟 항목을 네 묶음으로). 2절 둘, 3절 하나 / 4절 둘 / 5·6절 둘 / 8절 하나 = 여덟. */
const NODES: readonly ShortNode[] = [
  { id: "line", label: "주문서", role: "선 한 줄", x: C[0], y: R[0], tone: "accent" },
  { id: "light", label: "빛의 조건", role: "코드·연마·손실", x: C[1], y: R[0] },
  { id: "len", label: "선의 조건", role: "길이·전력", x: C[1], y: R[1] },
  { id: "port", label: "포트 조건", role: "분기·호환 지원", x: C[1], y: R[2] },
  { id: "oob", label: "관리 길", role: "콘솔·승인", x: C[1], y: R[3] },
];
const EDGES: readonly ShortEdge[] = [
  { from: "line", to: "light" },
  { from: "light", to: "len" },
  { from: "len", to: "port" },
  { from: "port", to: "oob" },
];

export const CHECK_SHORT: ShortExplainerSpec = {
  id: "oc-check",
  tag: "주문 전 · 여덟 항목",
  question: "주문서에 뭐가 비었나?",
  scenes: [
    {
      label: "빛",
      title: "거리 코드, 커넥터, 손실 예산 셋",
      subtitle: "2절과 3절",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "line", to: "light", kind: "request" }], marks: [{ x: 144, y: 110, text: "여덟 항목 중 셋", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "거리 코드 · 연마 · 손실", anchor: "middle", tone: "muted" }] }),
      takeaway: "**주문서**의 첫 세 줄은 **빛의 조건**이다",
      narration: "주문서에서 먼저 볼 빛의 조건은 거리 코드와 광섬유, 커넥터와 연마, 손실 예산 셋이다.",
      mentions: ["주문서", "빛의 조건", "연마"],
    },
    {
      label: "선",
      title: "경로 길이와 전력 둘",
      subtitle: "4절",
      diagram: grow(NODES, EDGES, 3, {}),
      takeaway: "**선의 조건**은 길이와 전력 둘이다",
      narration: "선의 조건은 수직과 가로와 여유를 더한 경로 길이, 그리고 랙 열 전체의 전력이다.",
      mentions: ["선의 조건", "전력"],
    },
    {
      label: "포트",
      title: "분기와 호환 지원 둘",
      subtitle: "5절과 6절",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "**포트 조건**은 분기와 호환 지원이다",
      narration: "포트 조건은 분기를 지원하는 포트인지, 호환 모듈 지원을 서면으로 받았는지다.",
      mentions: ["포트 조건", "분기", "호환"],
    },
    {
      label: "관리",
      title: "마지막은 망이 죽었을 때의 길",
      subtitle: "8절, 셋 + 둘 + 둘 + 하나 = 여덟",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**관리 길**까지 채우면 여덟 항목이 끝난다",
      narration: "마지막 관리 길은 콘솔 포트 수, 관리망 이중화, 외부 길의 승인이다.",
      mentions: ["관리 길", "콘솔", "승인"],
    },
  ],
};
