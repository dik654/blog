import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/**
 * 본문 대응: copper-ladder(그림 C, 길이로 고르는 DAC·AEC·AOC·모듈).
 * 공유 숫자(Cisco 400G 케이블): 수동 구리 0.5~3m, 한쪽 끝 최대 1.5W / AOC 1~30m, 한쪽 끝 최대 12W. 링크당 3W 대 24W, 링크 32개면 96W 대 768W.
 * AEC 2~5m는 판매 목록의 설명(공급자 문서 아님).
 */
const NODES: readonly ShortNode[] = [
  { id: "dac", label: "구리 DAC", role: "3m까지", x: C[0], y: R[0], tone: "store" },
  { id: "p1", label: "링크당 3W", role: "DAC 양끝", x: C[1], y: R[0] },
  { id: "aec", label: "AEC", role: "5m 안팎", x: C[0], y: R[1] },
  { id: "aoc", label: "AOC", role: "30m까지", x: C[0], y: R[2] },
  { id: "p2", label: "링크당 24W", role: "AOC 양끝", x: C[1], y: R[2], tone: "warn" },
  { id: "mod", label: "모듈 + 섬유", role: "100m 이상", x: C[0], y: R[3], tone: "accent" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "dac", to: "aec", label: "더 멀리" },
  { from: "aec", to: "aoc" },
  { from: "aoc", to: "mod" },
  { from: "p1", to: "dac", dir: "none", dashed: true },
  { from: "p2", to: "aoc", dir: "none", dashed: true },
];

export const LADDER_SHORT: ShortExplainerSpec = {
  id: "oc-ladder",
  tag: "케이블 · 길이로 고르기",
  question: "랙 사이 거리가 늘어날 때 어떤 선으로 바꿔 가야 할까?",
  scenes: [
    {
      label: "DAC",
      title: "3m 안이면 구리 DAC로 끝납니다",
      subtitle: "같은 랙과 옆 랙의 선",
      diagram: grow(NODES, EDGES, 2, { marks: [{ x: 144, y: 110, text: "같은 랙 · 옆 랙", anchor: "middle", tone: "muted" }, { x: 144, y: 190, text: "0.5~3m 수동 구리", anchor: "middle", tone: "muted" }] }),
      takeaway: "**구리 DAC**는 3m까지 가고 전력이 링크당 3W입니다",
      narration: "400G 수동 구리 케이블은 0.5m에서 3m까지 있어서 같은 랙이나 옆 랙의 선은 구리 DAC 하나로 끝나고, 양끝을 합해도 링크당 3W를 넘지 않습니다.",
      mentions: ["구리 DAC", "3m까지", "링크당 3W"],
    },
    {
      label: "AEC",
      title: "조금 더 멀면 신호를 되살리는 구리입니다",
      subtitle: "판매 목록의 설명, 2~5m",
      diagram: grow(NODES, EDGES, 3, { pulses: [{ from: "dac", to: "aec", kind: "payload" }] }),
      takeaway: "**AEC**는 구리 선 안에 신호 재생 칩을 둡니다",
      narration: "3m를 넘기면 구리선 안에 신호를 되살리는 칩을 넣은 AEC가 5m 안팎까지 이어 주는데, 이 길이는 판매 목록의 설명입니다.",
      mentions: ["AEC", "5m 안팎"],
    },
    {
      label: "AOC",
      title: "열 몇 m는 광 케이블이 양끝에 붙은 AOC입니다",
      subtitle: "Cisco 400G AOC는 1~30m",
      diagram: grow(NODES, EDGES, 5, { pulses: [{ from: "aec", to: "aoc", kind: "payload" }] }),
      takeaway: "**AOC**는 30m까지 가고 링크당 **24W**까지 씁니다",
      narration: "AOC는 광섬유 양끝에 모듈이 붙어 나오는 선이라 400G 제품이 1m에서 30m까지 있고, 양끝을 합하면 링크당 최대 24W까지 씁니다.",
      mentions: ["AOC", "30m까지", "링크당 24W"],
    },
    {
      label: "모듈",
      title: "그 위는 모듈과 광섬유를 따로 삽니다",
      subtitle: "패치 패널과 트렁크가 끼는 거리",
      diagram: grow(NODES, EDGES, 6, { pulses: [{ from: "aoc", to: "mod", kind: "payload" }] }),
      takeaway: "**모듈 + 섬유**부터는 거리를 손실 예산으로 따집니다",
      narration: "100m 이상이거나 패치 패널을 거쳐야 하면 모듈과 광섬유를 따로 사서 손실 예산으로 거리를 따집니다.",
      mentions: ["모듈 + 섬유", "100m 이상"],
    },
    {
      label: "전력",
      title: "길이가 같아도 전력은 8배 벌어집니다",
      subtitle: "공급자 표의 한쪽 끝 최대 전력",
      diagram: grow(NODES, EDGES, 6, { highlight: [], marks: [{ x: 222, y: 114, text: "96W 대 768W", anchor: "middle", tone: "muted" }, { x: 222, y: 134, text: "링크 32개", anchor: "middle", tone: "muted" }] }),
      takeaway: "링크가 서른둘이면 **96W 대 768W**입니다",
      narration: "구리 DAC는 한쪽 끝에 최대 1.5W, AOC는 12W여서 링크당 3W 대 24W이고 링크 32개면 96W 대 768W로 벌어집니다.",
      mentions: ["96W 대 768W", "링크 32개"],
    },
  ],
};
