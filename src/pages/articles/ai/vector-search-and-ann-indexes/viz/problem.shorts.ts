// 본문 대응: vector-search-and-ann-indexes #problem
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const PROBLEM_SHORT: ShortExplainerSpec = {
  id: "ann-problem",
  tag: "2절 입출력",
  question: "무엇을 넣고 무엇을 받나?",
  scenes: [
    {
      label: "입력",
      title: "검색어 하나와 문서 더미",
      subtitle: "가정",
      diagram: {
        nodes: [
          {"id": "q", "label": "q-17", "role": "충전 오류", "x": 2, "y": 2, "tone": "accent"},
          {"id": "c", "label": "문서 100만 개", "role": "768차원", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "q", "to": "c"}],
        pulses: [{ "from": "q", "to": "c", "kind": "request" as const }],
        highlight: ["q"],
      },
      takeaway: "**q-17**에서 출발해 끝까지 따라간다",
      narration: "검색어 q-17은 배터리 충전 오류다. 문서 100만 개 가운데 가까운 것을 찾는다.",
      mentions: ["q-17", "충전 오류", "문서 100만 개"],
    },
    {
      label: "설정",
      title: "구역과 조각 수를 정한다",
      subtitle: "예시값",
      diagram: {
        nodes: [
          {"id": "q", "label": "q-17", "role": "충전 오류", "x": 2, "y": 2, "tone": "base"},
          {"id": "c", "label": "문서 100만 개", "role": "768차원", "x": 2, "y": 76, "tone": "base"},
          {"id": "i", "label": "구역 1,000개", "role": "10개 열기", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "c"}, {"from": "c", "to": "i"}],
        pulses: [{ "from": "c", "to": "i", "kind": "payload" as const }],
        highlight: ["i"],
      },
      takeaway: "**구역 1,000개** 중 10개만 연다",
      narration: "계산을 눈으로 보려고 구역 1,000개 가운데 10개를 열고 벡터를 8조각, 조각마다 256개 중심으로 둔다.",
      mentions: ["구역 1,000개"],
    },
    {
      label: "출력",
      title: "가까운 순서로 돌려준다",
      subtitle: "실서비스 권장값 아님",
      diagram: {
        nodes: [
          {"id": "q", "label": "q-17", "role": "충전 오류", "x": 2, "y": 2, "tone": "base"},
          {"id": "c", "label": "문서 100만 개", "role": "768차원", "x": 2, "y": 76, "tone": "base"},
          {"id": "i", "label": "구역 1,000개", "role": "10개 열기", "x": 158, "y": 76, "tone": "base"},
          {"id": "k", "label": "가까운 문서", "role": "top-k", "x": 158, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "c"}, {"from": "c", "to": "i"}, {"from": "i", "to": "k"}],
        pulses: [{ "from": "i", "to": "k", "kind": "payload" as const }],
        highlight: ["k"],
      },
      takeaway: "결과는 **가까운 문서** 몇 개다",
      narration: "출력은 가까운 문서 top-k다. 이 숫자들은 가정이며 특정 서비스의 권장 설정이 아니다.",
      mentions: ["가까운 문서", "top-k"],
    },
  ],
};
