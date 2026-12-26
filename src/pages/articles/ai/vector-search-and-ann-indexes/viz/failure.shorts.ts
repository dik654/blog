// 본문 대응: vector-search-and-ann-indexes #failure-boundary
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const FAILURE_SHORT: ShortExplainerSpec = {
  id: "ann-failure",
  tag: "8절 실패",
  question: "어디서 정답을 잃나?",
  scenes: [
    {
      label: "전수",
      title: "놓치지 않지만 비싸다",
      subtitle: "exact",
      diagram: {
        nodes: [
          {"id": "ex", "label": "전수 비교", "role": "비용 그대로", "x": 2, "y": 2, "tone": "accent"},
          {"id": "ivf", "label": "닫힌 구역", "role": "복구 못 함", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "ex", "to": "ivf"}],
        pulses: [{ "from": "ex", "to": "ivf", "kind": "request" as const }],
        highlight: ["ex"],
      },
      takeaway: "**전수 비교**는 비용을 줄이지 못한다",
      narration: "고른 거리 기준에서 최근접을 놓치지 않지만 N개를 모두 보는 비용은 남는다.",
      mentions: ["전수 비교"],
    },
    {
      label: "구역",
      title: "열지 않으면 없는 것이 된다",
      subtitle: "IVF",
      diagram: {
        nodes: [
          {"id": "ex", "label": "전수 비교", "role": "비용 그대로", "x": 2, "y": 2, "tone": "base"},
          {"id": "ivf", "label": "닫힌 구역", "role": "복구 못 함", "x": 2, "y": 76, "tone": "warn"},
        ],
        edges: [{"from": "ex", "to": "ivf"}],
        pulses: [{ "from": "ex", "to": "ivf", "kind": "payload" as const }],
        highlight: ["ivf"],
      },
      takeaway: "**닫힌 구역**의 정답은 되살릴 수 없다",
      narration: "IVF가 doc-104의 구역을 고르지 않으면 닫힌 구역에 남아 뒤에서 복구할 수 없다.",
      mentions: ["닫힌 구역"],
    },
    {
      label: "압축",
      title: "가까운 순서가 바뀔 수 있다",
      subtitle: "PQ",
      diagram: {
        nodes: [
          {"id": "ex", "label": "전수 비교", "role": "비용 그대로", "x": 2, "y": 2, "tone": "base"},
          {"id": "ivf", "label": "닫힌 구역", "role": "복구 못 함", "x": 2, "y": 76, "tone": "base"},
          {"id": "pq", "label": "근사 거리", "role": "순위 뒤바뀜", "x": 158, "y": 76, "tone": "warn"},
        ],
        edges: [{"from": "ex", "to": "ivf"}, {"from": "ex", "to": "pq"}],
        pulses: [{ "from": "ex", "to": "pq", "kind": "payload" as const }],
        highlight: ["pq"],
      },
      takeaway: "**근사 거리**는 순위를 바꿀 수 있다",
      narration: "PQ의 근사 거리는 후보 안에서도 가까운 두 문서의 순서를 뒤집을 수 있다.",
      mentions: ["근사 거리"],
    },
    {
      label: "측정",
      title: "계산만으로 속도를 말하지 않는다",
      subtitle: "같은 데이터",
      diagram: {
        nodes: [
          {"id": "ex", "label": "전수 비교", "role": "비용 그대로", "x": 2, "y": 2, "tone": "base"},
          {"id": "ivf", "label": "닫힌 구역", "role": "복구 못 함", "x": 2, "y": 76, "tone": "base"},
          {"id": "pq", "label": "근사 거리", "role": "순위 뒤바뀜", "x": 158, "y": 76, "tone": "base"},
          {"id": "m", "label": "직접 측정", "role": "재현율·지연", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "ex", "to": "ivf"}, {"from": "ex", "to": "pq"}, {"from": "pq", "to": "m"}],
        pulses: [{ "from": "pq", "to": "m", "kind": "payload" as const }],
        highlight: ["m"],
      },
      takeaway: "**직접 측정**해야 속도와 품질을 안다",
      narration: "90.9분의 1이나 384분의 1이라는 계산만으로는 빨라진 정도를 말할 수 없다. 직접 측정해야 한다.",
      mentions: ["직접 측정"],
    },
  ],
};
