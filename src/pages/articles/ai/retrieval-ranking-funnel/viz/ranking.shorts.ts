// 본문 대응: retrieval-ranking-funnel #ranking-evaluation
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RANKING_SHORT: ShortExplainerSpec = {
  id: "funnel-ranking",
  tag: "4절 평가 지표",
  question: "상위 결과는 어떤가?",
  scenes: [
    {
      label: "창",
      title: "같은 결과를 두 번 본다",
      subtitle: "precision",
      diagram: {
        nodes: [
          {"id": "list", "label": "상위 결과", "role": "top-5", "x": 2, "y": 2, "tone": "accent"},
          {"id": "p", "label": "Precision@5", "role": "3/5=0.6", "x": 2, "y": 76, "tone": "accent"},
          {"id": "r", "label": "Recall@5", "role": "3/4=0.75", "x": 158, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "list", "to": "p"}, {"from": "list", "to": "r"}],
        pulses: [{ "from": "list", "to": "p", "kind": "payload" as const }],
        highlight: ["list", "p"],
      },
      takeaway: "**Precision@5**는 보이는 칸의 정답 비율이다",
      narration: "상위 결과 5개 가운데 3개가 정답이면 Precision@5는 0.6이다. 사용자가 보는 범위의 잡음을 묻는다.",
      mentions: ["상위 결과", "Precision@5"],
    },
    {
      label: "분모",
      title: "전체 정답에 견준다",
      subtitle: "recall",
      diagram: {
        nodes: [
          {"id": "list", "label": "상위 결과", "role": "top-5", "x": 2, "y": 2, "tone": "base"},
          {"id": "p", "label": "Precision@5", "role": "3/5=0.6", "x": 2, "y": 76, "tone": "base"},
          {"id": "r", "label": "Recall@5", "role": "3/4=0.75", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "list", "to": "p"}, {"from": "list", "to": "r"}],
        pulses: [{ "from": "list", "to": "r", "kind": "payload" as const }],
        highlight: ["r"],
      },
      takeaway: "**Recall@5**는 분모가 정답 전체다",
      narration: "정답이 모두 4개면 같은 3개라도 Recall@5는 0.75다. 찾아야 할 것 가운데 얼마나 찾았는지를 본다.",
      mentions: ["Recall@5"],
    },
    {
      label: "첫 정답",
      title: "얼마나 앞에 나왔나",
      subtitle: "MRR",
      diagram: {
        nodes: [
          {"id": "list", "label": "상위 결과", "role": "top-5", "x": 2, "y": 2, "tone": "base"},
          {"id": "p", "label": "Precision@5", "role": "3/5=0.6", "x": 2, "y": 76, "tone": "muted"},
          {"id": "r", "label": "Recall@5", "role": "3/4=0.75", "x": 158, "y": 76, "tone": "muted"},
          {"id": "m", "label": "MRR", "role": "첫 정답 순위", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "list", "to": "p"}, {"from": "list", "to": "r"}, {"from": "p", "to": "m"}],
        pulses: [{ "from": "p", "to": "m", "kind": "payload" as const }],
        highlight: ["m"],
      },
      takeaway: "**MRR**은 첫 정답의 자리만 본다",
      narration: "질의마다 첫 정답 순위를 뒤집어 평균한 값이 MRR이다. 2위, 1위, 없음이면 0.5다.",
      mentions: ["MRR", "첫 정답 순위"],
    },
  ],
};
