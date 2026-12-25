import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: switch-specs(냉각 방향, 그림 G).
 * 포트가 랙 앞(찬 통로) 쪽에 있다고 가정한다. 포트 쪽 흡기 = Arista -F, Cisco PI, Juniper AFO, HPE FB.
 */
const NODES: readonly ShortNode[] = [
  { id: "cold", label: "찬 통로", role: "랙 앞", x: C[0], y: R[0], tone: "store" },
  { id: "sw", label: "스위치", role: "포트가 앞쪽", x: C[0], y: R[1], tone: "accent" },
  { id: "hot", label: "더운 통로", role: "랙 뒤", x: C[0], y: R[2], tone: "warn" },
  { id: "right", label: "포트 쪽 흡기", role: "F · PI · AFO · FB", x: C[1], y: R[1] },
  { id: "wrong", label: "반대로 주문", role: "더운 공기를 마심", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "cold", to: "sw", label: "찬 공기" },
  { from: "sw", to: "hot", label: "배기" },
  { from: "right", to: "sw", dir: "none", dashed: true },
  { from: "wrong", to: "hot", dir: "none", dashed: true },
];

export const AIRFLOW_SHORT: ShortExplainerSpec = {
  id: "dcnet-airflow-direction",
  tag: "스위치 · 냉각 방향",
  question: "포트가 랙 앞에 있을 때 바람 방향을 어떻게 주문해야 할까?",
  scenes: [
    {
      label: "통로",
      title: "랙 앞은 찬 통로, 뒤는 더운 통로",
      subtitle: "스위치는 그 사이에 있습니다",
      diagram: grow(NODES, EDGES, 3, { pulses: [{ from: "cold", to: "sw", kind: "payload" }] }),
      takeaway: "**찬 통로**의 공기가 스위치를 지나 뒤로 나갑니다",
      narration: "랙 앞의 찬 통로에서 들어온 공기가 스위치를 지나 랙 뒤의 더운 통로로 나가는 것이 정상 흐름입니다.",
      mentions: ["찬 통로", "스위치", "더운 통로"],
    },
    {
      label: "이름",
      title: "포트 쪽 흡기에 해당하는 이름들",
      subtitle: "공급자마다 글자가 다릅니다",
      diagram: grow(NODES, EDGES, 4, { highlight: ["right"] }),
      takeaway: "포트가 앞이면 **포트 쪽 흡기**를 주문합니다",
      narration: "포트가 랙 앞에 있다면 포트 쪽 흡기를 골라야 하고, 공급자마다 이 방향을 F, PI, AFO, FB처럼 다른 글자로 적습니다.",
      mentions: ["포트 쪽 흡기", "F", "PI"],
    },
    {
      label: "반대로",
      title: "반대로 주문하면 더운 공기를 마십니다",
      subtitle: "본체가 아니라 주문 번호에서 갈립니다",
      diagram: grow(NODES, EDGES, 5, { highlight: ["wrong"] }),
      takeaway: "방향을 틀리면 장비가 **더운 공기**를 마십니다",
      narration: "방향을 반대로 주문하면 스위치가 더운 통로의 공기를 마시게 되어 제대로 식지 못합니다.",
      mentions: ["반대로 주문", "더운 통로", "더운 공기"],
    },
  ],
};
