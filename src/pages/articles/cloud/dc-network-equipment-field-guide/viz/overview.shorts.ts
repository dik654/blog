import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: overview. 견적서 한 줄(DCS-7050SX3-48YC8-F)에서 포트·바람·자리를 읽고, 본체 밖에서 벌어지는 값 세 곳을 더한다. */
const NODES: readonly ShortNode[] = [
  { id: "line", label: "견적서 한 줄", role: "7050SX3-48YC8-F", x: C[0], y: R[0], w: 284, tone: "accent" },
  { id: "port", label: "포트", role: "25G 48 + 100G 8", x: C[0], y: R[1] },
  { id: "wind", label: "바람", role: "앞에서 뒤로", x: C[1], y: R[1] },
  { id: "slot", label: "놓이는 칸", role: "일곱 칸", x: C[0], y: R[2] },
  { id: "nos", label: "NOS · 지원", role: "칩 위의 값", x: C[0], y: R[3], tone: "store" },
  { id: "optic", label: "광 모듈", role: "선 수에 비례", x: C[1], y: R[3], tone: "warn" },
  { id: "sub", label: "보안 구독", role: "해마다 청구", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "line", to: "port", dir: "none" },
  { from: "line", to: "wind", dir: "none" },
  { from: "port", to: "slot", dir: "none" },
];

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "dcnet-quote-line",
  tag: "네트워크 장비 · 견적 한 줄",
  question: "모델명에서 무엇이 읽힐까?",
  scenes: [
    {
      label: "한 줄",
      title: "견적서에 적힌 문자열 하나",
      subtitle: "서버 20대 랙이면 두 대",
      diagram: grow(NODES, EDGES, 1, { marks: [{ x: 144, y: 130, text: "서버 20대 랙 → 두 대 필요", anchor: "middle" }] }),
      takeaway: "**견적서 한 줄**만으로는 무엇을 사는지 안 보인다",
      narration: "견적서 한 줄에 DCS-7050SX3-48YC8-F라고 적혀 있고, 서버 20대 랙에는 이 장비가 두 대 필요하다.",
      mentions: ["견적서 한 줄", "20대", "두 대"],
    },
    {
      label: "해독",
      title: "문자열 안에 들어 있는 것",
      subtitle: "포트 수, 속도, 바람 방향",
      diagram: grow(NODES, EDGES, 3, {}),
      takeaway: "이름 안에 **포트**와 **바람** 방향이 들어 있다",
      narration: "이 문자열은 25G 48개와 100G 8개라는 포트 구성, 앞에서 뒤로 부는 바람을 담고 있다.",
      mentions: ["25G 48", "100G 8", "앞에서 뒤로"],
    },
    {
      label: "자리",
      title: "장비는 놓이는 칸으로 나뉜다",
      subtitle: "서버 NIC에서 광까지",
      diagram: grow(NODES, EDGES, 4, {}),
      takeaway: "장비를 **일곱 칸**으로 나눠 따라간다",
      narration: "데이터센터의 네트워크 장비를 일곱 칸으로 나누고, 칸마다 이름과 값을 읽는다.",
      mentions: ["일곱 칸"],
    },
    {
      label: "값",
      title: "값이 벌어지는 곳",
      subtitle: "본체 사양만 보면 빠진다",
      diagram: grow(NODES, EDGES, 6, { highlight: ["nos", "optic"] }),
      takeaway: "**NOS · 지원**과 **광 모듈**이 본체 밖의 값이다",
      narration: "칩 위에 얹힌 NOS · 지원 계약, 선 수에 비례해 늘어나는 광 모듈은 본체 사양에 안 보인다.",
      mentions: ["NOS · 지원", "광 모듈"],
    },
    {
      label: "구독",
      title: "해마다 청구되는 것도 있다",
      subtitle: "세 군데로 모인다",
      diagram: grow(NODES, EDGES, 7, {}),
      takeaway: "**보안 구독**까지 세 곳에서 값이 벌어진다",
      narration: "세 번째는 해마다 청구되는 보안 구독이고, 본체 사양만 견주면 셋이 통째로 빠진다.",
      mentions: ["보안 구독", "해마다"],
    },
  ],
};
