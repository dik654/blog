import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/**
 * 본문 대응: silicon(그림 B, 같은 칩 다른 상표).
 * 공유 숫자: 48×25G + 8×100G = 2.0 Tbps, 칩 하나. 본체 표시가는 화이트박스 1 기준 브랜드 약 2.2~4.7배(구성 포함 범위가 달라 근삿값).
 * 분홍 원은 없다. 상자의 쌓임(NOS·지원)이 요점이다.
 */
const NODES: readonly ShortNode[] = [
  { id: "chip", label: "칩 하나", role: "48×25G+8×100G", x: C[0], y: R[0], tone: "accent" },
  { id: "a", label: "상표 A", role: "본체 약 2.2배", x: C[0], y: R[1] },
  { id: "b", label: "상표 B", role: "본체 약 4.7배", x: C[1], y: R[1] },
  { id: "wb", label: "화이트박스", role: "본체 1 (ONIE만)", x: C[0], y: R[2] },
  { id: "nos", label: "NOS · 지원", role: "상표가 얹어 판매", x: C[1], y: R[0], tone: "store" },
  { id: "ppl", label: "NOS · 사람", role: "산 쪽이 따로 마련", x: C[1], y: R[2], tone: "warn" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "chip", to: "a", dir: "none", label: "같은 칩" },
  { from: "a", to: "b", dir: "none", dashed: true },
  { from: "a", to: "wb", dir: "none", dashed: true },
  { from: "nos", to: "b", label: "얹힘" },
  { from: "wb", to: "ppl", dashed: true, label: "+ N" },
];

export const SILICON_SHORT: ShortExplainerSpec = {
  id: "dcnet-same-chip",
  tag: "머천트 실리콘 · 같은 칩, 다른 값",
  question: "포트 구성이 같은 스위치의 값이 왜 두세 배 벌어질까?",
  scenes: [
    {
      label: "한 칩",
      title: "포트 구성이 같으면 칩도 같은 급입니다",
      subtitle: "48×25G + 8×100G는 2.0 Tbps",
      diagram: grow(NODES, EDGES, 2, {}),
      takeaway: "**칩 하나**가 포트 구성과 처리 용량을 정합니다",
      narration: "48×25G와 8×100G를 합치면 2.0 Tbps이고, 같은 급 칩 하나가 이 포트 구성을 만들며 상표 A는 그 칩으로 만든 제품입니다.",
      mentions: ["칩 하나", "48×25G", "상표 A"],
    },
    {
      label: "세 갈래",
      title: "같은 급 칩이 세 가지 이름으로 팔립니다",
      subtitle: "상표 A, 상표 B, 화이트박스",
      diagram: grow(NODES, EDGES, 4, { highlight: ["b", "wb"] }),
      takeaway: "같은 칩이 **상표 A·B**와 화이트박스로 나뉩니다",
      narration: "같은 급 칩이 상표 A, 상표 B, 화이트박스 세 이름으로 나오는데, 본체 값은 화이트박스를 1로 볼 때 상표 쪽이 약 2.2배에서 4.7배입니다.",
      mentions: ["상표 A", "상표 B", "화이트박스"],
    },
    {
      label: "쌓임",
      title: "상표 쪽에는 층이 더 쌓여 있습니다",
      subtitle: "NOS와 지원 계약",
      diagram: grow(NODES, EDGES, 5, { highlight: ["nos"] }),
      takeaway: "상표 값에는 **NOS · 지원**이 포함됩니다",
      narration: "상표는 NOS와 지원 계약, 보증, 유통을 얹어 팔고, 화이트박스는 ONIE만 올린 본체를 팔아서 층이 하나 비어 있습니다.",
      mentions: ["NOS · 지원", "화이트박스"],
    },
    {
      label: "옮겨 감",
      title: "화이트박스는 차액이 사 온 쪽으로 옮겨 갑니다",
      subtitle: "NOS 값과 운영하는 사람",
      diagram: grow(NODES, EDGES, 6, { highlight: ["ppl"] }),
      takeaway: "차액은 **NOS · 사람**으로 옮겨 갑니다",
      narration: "화이트박스는 본체가 싼 대신 NOS와 지원을 사는 쪽이 마련해야 하니 그 값 N과 운영 인력이 NOS · 사람 칸으로 옮겨 가는데, N은 공개 자료에서 찾지 못했습니다.",
      mentions: ["화이트박스", "NOS · 사람"],
    },
    {
      label: "정리",
      title: "값의 차이는 칩 위에 쌓인 것에서 납니다",
      subtitle: "칩이 같다고 동작까지 같은 것은 아닙니다",
      diagram: grow(NODES, EDGES, 6, { highlight: [] }),
      takeaway: "값의 차이는 **칩 위에 쌓인 것**에서 납니다",
      narration: "상표 A와 B, 화이트박스가 같은 급 칩을 쓰더라도 값의 차이는 NOS와 지원, 그리고 NOS · 사람 쪽에 쌓입니다.",
      mentions: ["상표 A", "화이트박스", "NOS · 사람"],
    },
  ],
};
