import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/** 본문 대응: overview(선 한 줄의 후보 셋과 고르는 순서). 숫자(400G, 두 랙, 3m, 30m)는 본문 값이다. */
const NODES: readonly ShortNode[] = [
  { id: "line", label: "선 한 줄", role: "400G · 두 랙", x: C[0], y: R[0], tone: "accent" },
  { id: "dac", label: "구리 DAC", role: "3m까지", x: C[1], y: R[0], tone: "store" },
  { id: "aoc", label: "AOC", role: "30m까지", x: C[1], y: R[1], tone: "store" },
  { id: "mod", label: "모듈 + 섬유", role: "따로 산다", x: C[1], y: R[2], tone: "store" },
  { id: "order", label: "고르는 순서", role: "거리·손실·길이", x: C[0], y: R[2] },
];
const EDGES: readonly ShortEdge[] = [
  { from: "line", to: "dac", dashed: true },
  { from: "dac", to: "aoc", dir: "none", dashed: true },
  { from: "aoc", to: "mod", dir: "none", dashed: true },
  { from: "order", to: "mod", dir: "none" },
];

export const ORDER_SHORT: ShortExplainerSpec = {
  id: "oc-order",
  tag: "선 한 줄의 후보",
  question: "어떤 선을 주문할까?",
  scenes: [
    {
      label: "구리",
      title: "400G 선 한 줄, 첫 후보는 구리다",
      subtitle: "리프에서 두 랙 건너 서버까지",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "line", to: "dac", kind: "request" }], marks: [{ x: 144, y: 110, text: "리프에서 서버까지", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "후보는 셋", anchor: "middle", tone: "muted" }] }),
      takeaway: "**선 한 줄**의 첫 후보는 **구리 DAC**다",
      narration: "선 한 줄을 주문할 때 가장 단순한 후보는 구리 DAC다.",
      mentions: ["선 한 줄", "구리 DAC"],
    },
    {
      label: "AOC",
      title: "양끝에 모듈이 붙은 광 케이블도 후보다",
      subtitle: "모듈과 섬유가 한 몸",
      diagram: grow(NODES, EDGES, 3, {}),
      takeaway: "**AOC**는 모듈과 광섬유가 한 몸인 선이다",
      narration: "AOC는 광섬유 양끝에 모듈이 붙어 나오는 선이다.",
      mentions: ["AOC"],
    },
    {
      label: "모듈",
      title: "모듈 둘과 광섬유를 따로 살 수도 있다",
      subtitle: "세 후보의 값은 여러 배까지 벌어진다",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "**모듈 + 섬유**까지 후보가 셋이다",
      narration: "세 번째 후보는 모듈 + 섬유를 따로 사는 방식이다.",
      mentions: ["모듈 + 섬유"],
    },
    {
      label: "순서",
      title: "거리, 손실, 길이 순으로 좁힌다",
      subtitle: "그다음이 분기, 호환, 값, 콘솔",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**고르는 순서**를 정해 두고 따라간다",
      narration: "고르는 순서는 이름에서 거리를 읽고, 손실 예산으로 닿는지 확인한 다음, 선 길이로 종류를 가리는 흐름이다.",
      mentions: ["고르는 순서", "손실"],
    },
  ],
};
