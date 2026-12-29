import type { ShortEdge, ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";
import { grow } from "../../dc-network-equipment-field-guide/viz/grow.ts";

/** 본문 대응: compat(동작과 지원을 따로 묻는 흐름). 지원 문장은 한 공급자 문서의 것이다. */
const NODES: readonly ShortNode[] = [
  { id: "mod", label: "호환 모듈", role: "몇 배 싸다", x: C[0], y: R[0], tone: "accent" },
  { id: "run", label: "동작?", role: "링크가 오르나", x: C[0], y: R[1] },
  { id: "sup", label: "지원?", role: "고장 때 누가", x: C[1], y: R[1], tone: "warn" },
  { id: "test", label: "한 대 시험", role: "며칠 지켜본다", x: C[0], y: R[2], tone: "store" },
  { id: "doc", label: "서면 확인", role: "모델·버전", x: C[1], y: R[2], tone: "store" },
];
const EDGES: readonly ShortEdge[] = [
  { from: "mod", to: "run" },
  { from: "run", to: "sup", dir: "none", dashed: true },
  { from: "run", to: "test" },
  { from: "sup", to: "doc" },
];

export const COMPAT_SHORT: ShortExplainerSpec = {
  id: "oc-compat",
  tag: "호환 광 · 두 질문",
  question: "호환 광, 써도 될까?",
  scenes: [
    {
      label: "동작",
      title: "먼저 스위치가 받아 링크를 올리는가",
      subtitle: "장비와 버전 조합마다 답이 다르다",
      diagram: grow(NODES, EDGES, 2, { pulses: [{ from: "mod", to: "run", kind: "request" }] }),
      takeaway: "**호환 모듈**의 첫 질문은 **동작?**이다",
      narration: "호환 모듈을 꽂을 때 첫 질문은 '동작?', 곧 링크가 오르는지다.",
      mentions: ["호환 모듈", "동작?"],
    },
    {
      label: "지원",
      title: "문제가 났을 때 봐 주는가는 다른 질문",
      subtitle: "한 공급자는 서드파티를 지원하지 않는다고 적었다",
      diagram: grow(NODES, EDGES, 3, {}),
      takeaway: "**지원?**은 동작과 따로 묻는다",
      narration: "두 번째 질문은 '지원?', 곧 고장 때 누가 책임지는가이고, 동작과 별개다.",
      mentions: ["지원?", "동작"],
    },
    {
      label: "시험",
      title: "동작은 한 대로 먼저 확인한다",
      subtitle: "링크 상태와 오류 카운터",
      diagram: grow(NODES, EDGES, 4, { pulses: [{ from: "run", to: "test", kind: "payload" }] }),
      takeaway: "동작은 **한 대 시험**으로 본다",
      narration: "대량 주문 전에 한 대 시험으로 링크 상태와 오류 카운터를 며칠 지켜본다.",
      mentions: ["한 대 시험"],
    },
    {
      label: "서면",
      title: "지원 범위는 서면으로 받는다",
      subtitle: "쓰려는 모델과 소프트웨어 버전 기준",
      diagram: grow(NODES, EDGES, 5, { pulses: [{ from: "sup", to: "doc", kind: "payload" }] }),
      takeaway: "지원은 **서면 확인**으로 남긴다",
      narration: "쓰려는 모델·버전에서 호환 모듈을 지원하는지 공급자나 판매자에게 서면 확인을 받는다.",
      mentions: ["서면 확인", "모델·버전"],
    },
  ],
};
