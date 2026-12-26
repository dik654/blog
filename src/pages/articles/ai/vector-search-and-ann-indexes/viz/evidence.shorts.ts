// 본문 대응: vector-search-and-ann-indexes #evidence
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const EVIDENCE_SHORT: ShortExplainerSpec = {
  id: "ann-evidence",
  tag: "7절 근거",
  question: "어디까지 확인했나?",
  scenes: [
    {
      label: "논문",
      title: "방법을 제안한 원 연구",
      subtitle: "저자 보고",
      diagram: {
        nodes: [
          {"id": "p", "label": "IVFADC 논문", "role": "PQ와 IVF", "x": 2, "y": 2, "tone": "accent"},
          {"id": "s", "label": "FAISS v1.15.1", "role": "CPU 소스", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "p", "to": "s"}],
        pulses: [{ "from": "p", "to": "s", "kind": "request" as const }],
        highlight: ["p"],
      },
      takeaway: "**IVFADC 논문**의 수치는 저자 자료의 범위다",
      narration: "IVFADC 논문은 PQ, 비대칭 거리 계산, IVF 결합을 제안했다. 수치는 SIFT·GIST에서 저자가 보고한 것이다.",
      mentions: ["IVFADC 논문"],
    },
    {
      label: "소스",
      title: "릴리스를 고정해 읽는다",
      subtitle: "v1.15.1",
      diagram: {
        nodes: [
          {"id": "p", "label": "IVFADC 논문", "role": "PQ와 IVF", "x": 2, "y": 2, "tone": "base"},
          {"id": "s", "label": "FAISS v1.15.1", "role": "CPU 소스", "x": 2, "y": 76, "tone": "accent"},
          {"id": "o", "label": "확인한 것", "role": "필드와 code_size", "x": 158, "y": 76, "tone": "base"},
        ],
        edges: [{"from": "p", "to": "s"}, {"from": "s", "to": "o"}],
        pulses: [{ "from": "p", "to": "s", "kind": "payload" as const }],
        highlight: ["s"],
      },
      takeaway: "**확인한 것**은 필드와 code_size 계산이다",
      narration: "FAISS v1.15.1 CPU 소스에서 nlist·nprobe 필드, d%M 검사, code_size 계산을 확인한 것이 전부다.",
      mentions: ["FAISS v1.15.1", "CPU 소스", "확인한 것", "필드와 code_size"],
    },
    {
      label: "경계",
      title: "성능은 증명하지 않는다",
      subtitle: "범위",
      diagram: {
        nodes: [
          {"id": "p", "label": "IVFADC 논문", "role": "PQ와 IVF", "x": 2, "y": 2, "tone": "base"},
          {"id": "s", "label": "FAISS v1.15.1", "role": "CPU 소스", "x": 2, "y": 76, "tone": "base"},
          {"id": "o", "label": "확인한 것", "role": "필드와 code_size", "x": 158, "y": 76, "tone": "base"},
          {"id": "x", "label": "확인 안 함", "role": "GPU·성능", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "p", "to": "s"}, {"from": "s", "to": "o"}, {"from": "o", "to": "x"}],
        pulses: [{ "from": "o", "to": "x", "kind": "payload" as const }],
        highlight: ["x"],
      },
      takeaway: "**확인 안 함**을 따로 적어 둔다",
      narration: "다른 릴리스, GPU 경로, 하드웨어 성능과 최적 파라미터는 확인 안 함으로 남긴다.",
      mentions: ["확인 안 함"],
    },
  ],
};
