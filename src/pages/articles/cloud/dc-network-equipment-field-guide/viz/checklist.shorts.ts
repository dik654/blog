import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "./grow.ts";

/** 본문 대응: checklist. 여섯 줄 중 비어 있는 칸의 값은 견적 밖에 남는다. */
const NODES: readonly ShortNode[] = [
  { id: "air", label: "냉각 방향", role: "찬 통로 쪽", x: C[0], y: R[0] },
  { id: "lic", label: "라이선스", role: "기능과 기간", x: C[1], y: R[0] },
  { id: "route", label: "경로 상한", role: "약 110만 초과", x: C[0], y: R[1] },
  { id: "comp", label: "호환 광", role: "지원 여부", x: C[1], y: R[1] },
  { id: "sup", label: "지원 계약", role: "대응·교체", x: C[0], y: R[2] },
  { id: "valid", label: "유효 기간", role: "며칠 안", x: C[1], y: R[2], tone: "warn" },
  { id: "done", label: "비교할 견적", role: "여섯 줄 다 참", x: C[0], y: R[3], tone: "accent" },
];
const EDGES: readonly ShortEdge[] = [
];

export const CHECKLIST_SHORT: ShortExplainerSpec = {
  id: "dcnet-quote-check",
  tag: "견적 · 여섯 가지",
  question: "견적서에서 무엇을 확인할까?",
  scenes: [
    {
      label: "바람·등급",
      title: "먼저 방향과 등급",
      subtitle: "3절과 5절",
      diagram: grow(NODES, EDGES, 2, { highlight: ["air", "lic"], marks: [{ x: 144, y: 130, text: "비면 그 값은 견적 밖", anchor: "middle" }] }),
      takeaway: "**냉각 방향**과 **라이선스** 등급을 먼저 본다",
      narration: "냉각 방향은 찬 통로에 맞는지, 라이선스는 쓸 기능이 든 등급인지와 영구·기간제를 묻는다.",
      mentions: ["냉각 방향", "라이선스"],
    },
    {
      label: "경로·광",
      title: "상한과 호환",
      subtitle: "6절과 10절",
      diagram: grow(NODES, EDGES, 4, { highlight: ["route", "comp"] }),
      takeaway: "**경로 상한**과 **호환 광** 지원을 확인한다",
      narration: "경로 상한은 하드웨어와 라이선스 둘 다 약 110만을 넘는지, 호환 광은 공급자가 지원하는지 본다.",
      mentions: ["경로 상한", "호환 광", "약 110만"],
    },
    {
      label: "지원",
      title: "지원 계약의 범위",
      subtitle: "7절과 11절",
      diagram: grow(NODES, EDGES, 5, {}),
      takeaway: "**지원 계약**의 시간과 햇수를 적게 한다",
      narration: "지원 계약은 24시간 대응과 교체 시간, 몇 년인지, 구독이 본체에 묶이는지를 확인한다.",
      mentions: ["지원 계약", "교체"],
    },
    {
      label: "기간",
      title: "언제까지 이 값인가",
      subtitle: "11절",
      diagram: grow(NODES, EDGES, 6, {}),
      takeaway: "**유효 기간**이 며칠인지 묻는다",
      narration: "메모리와 광 부품 때문에 견적 유효 기간이 짧아져, 며칠 안에 주문해야 하는지 묻는다.",
      mentions: ["유효 기간", "며칠 안"],
    },
    {
      label: "정리",
      title: "여섯 줄이 채워지면",
      subtitle: "비교가 가능해진다",
      diagram: grow(NODES, EDGES, 7, {}),
      takeaway: "여섯 줄이 다 차야 **비교할 견적**이 된다",
      narration: "한 칸이라도 비면 그 값은 견적 밖에 남고, 모두 채워져야 비교할 견적이 된다.",
      mentions: ["비교할 견적"],
    },
  ],
};
