// 본문 대응: vector-search-and-ann-indexes #exact-vs-approximate-nn
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const EXACT_SHORT: ShortExplainerSpec = {
  id: "ann-exact",
  tag: "4절 전수와 근사",
  question: "전부 봐야 할까?",
  scenes: [
    {
      label: "전수",
      title: "모두 재면 놓치지 않는다",
      subtitle: "exact",
      diagram: {
        nodes: [
          {"id": "q", "label": "q-17", "role": "질의 벡터", "x": 2, "y": 2, "tone": "base"},
          {"id": "ex", "label": "전수 비교", "role": "100만 번", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "ex"}],
        pulses: [{ "from": "q", "to": "ex", "kind": "payload" as const }],
        highlight: ["ex"],
      },
      takeaway: "**전수 비교**는 고른 기준 안에서 놓치지 않는다",
      narration: "q-17과 문서 벡터 하나하나의 거리를 재는 전수 비교는 100만 번이다.",
      mentions: ["q-17", "전수 비교", "100만 번"],
    },
    {
      label: "근사",
      title: "후보만 다시 잰다",
      subtitle: "ANN",
      diagram: {
        nodes: [
          {"id": "q", "label": "q-17", "role": "질의 벡터", "x": 2, "y": 2, "tone": "base"},
          {"id": "ex", "label": "전수 비교", "role": "100만 번", "x": 2, "y": 76, "tone": "base"},
          {"id": "a", "label": "후보 줄이기", "role": "ANN", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "ex"}, {"from": "q", "to": "a"}],
        pulses: [{ "from": "q", "to": "a", "kind": "payload" as const }],
        highlight: ["a"],
      },
      takeaway: "**후보 줄이기**로 빠르고 작아진다",
      narration: "ANN은 후보를 먼저 줄여 그 안에서만 거리를 잰다. 진짜 최근접이 후보에 없으면 놓친다.",
      mentions: ["후보 줄이기", "ANN"],
    },
    {
      label: "손실",
      title: "찾은 정답의 비율을 잰다",
      subtitle: "recall",
      diagram: {
        nodes: [
          {"id": "q", "label": "q-17", "role": "질의 벡터", "x": 2, "y": 2, "tone": "base"},
          {"id": "ex", "label": "전수 비교", "role": "100만 번", "x": 2, "y": 76, "tone": "base"},
          {"id": "a", "label": "후보 줄이기", "role": "ANN", "x": 158, "y": 76, "tone": "base"},
          {"id": "r", "label": "재현율", "role": "찾은 비율", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "ex"}, {"from": "q", "to": "a"}, {"from": "a", "to": "r"}],
        pulses: [{ "from": "a", "to": "r", "kind": "payload" as const }],
        highlight: ["r"],
      },
      takeaway: "**재현율**로 잃은 정도를 확인한다",
      narration: "실제 정답 가운데 몇 개를 찾았는지 보는 것이 재현율이다. 비교 횟수만으로 지연 시간은 알 수 없다.",
      mentions: ["재현율"],
    },
  ],
};
