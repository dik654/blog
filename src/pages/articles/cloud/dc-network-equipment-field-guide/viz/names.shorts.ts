import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R, SHORT_COL3 as C3, SHORT_COL3_W as W3 } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: model-names(그림 C, 모델명 해독).
 * 공유 숫자: 7050SX3-48YC8-F = 25G 48개 + 100G 8개(48 + 8). Cisco 93180 = 48×25 + 6×100 = 1,800G(포트 표와 맞춘 추정).
 * 글자 규칙: Y 25G, C 100G, D 400G.
 */
const NODES: readonly ShortNode[] = [
  { id: "name", label: "7050SX3-48YC8-F", role: "Arista 주문 번호", x: C[0], y: R[0], w: 284, tone: "accent" },
  { id: "fam", label: "7050", role: "리프 계열", x: C3[0], y: R[1], w: W3 },
  { id: "sfp", label: "SX3", role: "SFP·세대", x: C3[1], y: R[1], w: W3 },
  { id: "p25", label: "48Y", role: "25G 48개", x: C3[2], y: R[1], w: W3, tone: "store" },
  { id: "p100", label: "C8", role: "100G 8개", x: C3[0], y: R[2], w: W3, tone: "store" },
  { id: "air", label: "F", role: "앞→뒤 바람", x: C3[1], y: R[2], w: W3, tone: "warn" },
  { id: "cis", label: "93180YC", role: "Cisco 25G 하향", x: C[0], y: R[3], tone: "muted" },
  { id: "jun", label: "5120-48Y", role: "Juniper 25G 48", x: C[1], y: R[3], tone: "muted" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "name", to: "fam", dir: "none" },
  { from: "name", to: "sfp", dir: "none" },
  { from: "name", to: "p25", dir: "none" },
  { from: "p25", to: "p100", dir: "none", dashed: true },
  { from: "p100", to: "air", dir: "none" },
  { from: "p100", to: "cis", dir: "none", dashed: true },
  { from: "cis", to: "jun", dir: "none", dashed: true },
];

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "dcnet-model-decode",
  tag: "모델명 · 해독",
  question: "낯선 스위치 주문 번호에서 포트 구성을 어떻게 읽을까?",
  scenes: [
    {
      label: "번호",
      title: "긴 번호는 조각의 이어붙임입니다",
      subtitle: "Arista 주문 번호 한 줄",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 144, y: 110, text: "계열 · 세대 · 포트 · 바람", anchor: "middle" }, { x: 144, y: 150, text: "하이픈이 조각의 경계입니다", anchor: "middle", tone: "muted" }] }),
      takeaway: "주문 번호는 **조각**을 이어붙인 것입니다",
      narration: "7050SX3-48YC8-F처럼 긴 번호도 하이픈과 글자 묶음으로 끊어 보면 조각 몇 개를 이어 붙인 것일 뿐입니다.",
      mentions: ["7050SX3-48YC8-F"],
    },
    {
      label: "계열",
      title: "앞조각은 계열과 세대입니다",
      subtitle: "리프 계열 7050, SFP, 세대 X3",
      diagram: grow(NODES, EDGES, 3, { highlight: ["fam", "sfp"] }),
      takeaway: "**7050**은 리프 계열, SX3는 포트 종류와 세대",
      narration: "앞쪽에서 7050은 리프 계열을 가리키고, 그 뒤의 S는 SFP 포트, X3는 세대를 말해 줍니다.",
      mentions: ["7050", "SX3", "리프 계열"],
    },
    {
      label: "포트",
      title: "뒷조각이 포트 구성입니다",
      subtitle: "48Y는 25G 48개, C8은 100G 8개",
      diagram: grow(NODES, EDGES, 5, { highlight: ["p25", "p100"] }),
      takeaway: "**48Y**는 25G 48개, **C8**은 100G 8개입니다",
      narration: "뒤쪽 48Y는 25G 포트 48개, C8은 100G 포트 8개라서 48 더하기 8이 곧 이 장비의 포트 구성입니다.",
      mentions: ["48Y", "C8", "25G 48개", "100G 8개"],
    },
    {
      label: "바람",
      title: "마지막 글자는 바람 방향입니다",
      subtitle: "주문할 때 가장 놓치기 쉬운 조각",
      diagram: grow(NODES, EDGES, 6, { highlight: ["air"] }),
      takeaway: "끝의 **F**는 앞→뒤 바람, 주문 때 고릅니다",
      narration: "맨 끝의 F는 포트 쪽에서 공기를 들이마셔 앞에서 뒤로 보내는 방향이니, 랙의 찬 통로가 어디인지 보고 골라야 합니다.",
      mentions: ["F", "앞→뒤 바람"],
    },
    {
      label: "다른 곳",
      title: "다른 공급자도 같은 글자를 씁니다",
      subtitle: "Y는 25G, C는 100G",
      diagram: grow(NODES, EDGES, 8, { highlight: ["cis", "jun"] }),
      takeaway: "포트 글자 **Y는 25G, C는 100G, D는 400G**",
      narration: "Cisco의 93180YC나 Juniper의 5120-48Y도 25G 하향과 100G 상향을 같은 글자로 적기 때문에, 공급자가 달라도 글자만 알면 읽힙니다.",
      mentions: ["93180YC", "5120-48Y", "25G"],
    },
  ],
};
