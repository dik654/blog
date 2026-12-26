// 본문 대응: domain-finetuning #review
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const REVIEW_SHORT: ShortExplainerSpec = {
  id: "domain-review",
  tag: "8절 복습",
  question: "다음엔 무엇을 물을까?",
  scenes: [
    {
      label: "사실",
      title: "오늘 규정은 weight부터 아니다",
      subtitle: "질문 1",
      diagram: {
        nodes: [
          {"id": "q", "label": "다음 실패", "role": "상태부터", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "최신 사실", "role": "context?", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "a"}],
        pulses: [{ "from": "q", "to": "a", "kind": "payload" as const }],
        highlight: ["a"],
      },
      takeaway: "**최신 사실**은 문서를 넣는 것이 먼저다",
      narration: "다음 실패가 오늘 바뀐 규정이라면, 최신 사실을 문서 revision으로 넣는 것이 먼저다.",
      mentions: ["다음 실패", "최신 사실"],
    },
    {
      label: "방법",
      title: "SFT와 LoRA는 다른 질문",
      subtitle: "질문 2",
      diagram: {
        nodes: [
          {"id": "q", "label": "다음 실패", "role": "상태부터", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "최신 사실", "role": "context?", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "학습 방법", "role": "축이 둘", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "a"}, {"from": "q", "to": "b"}],
        pulses: [{ "from": "q", "to": "b", "kind": "payload" as const }],
        highlight: ["b"],
      },
      takeaway: "**학습 방법**은 신호와 범위를 함께 고른다",
      narration: "학습 방법을 고를 때는 배울 신호와 바꿀 parameter를 따로 정한다.",
      mentions: ["학습 방법"],
    },
    {
      label: "점수",
      title: "큰 gain이 먼저가 아니다",
      subtitle: "질문 3",
      diagram: {
        nodes: [
          {"id": "q", "label": "다음 실패", "role": "상태부터", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "최신 사실", "role": "context?", "x": 2, "y": 76, "tone": "base"},
          {"id": "b", "label": "학습 방법", "role": "축이 둘", "x": 158, "y": 76, "tone": "base"},
          {"id": "c", "label": "높은 점수", "role": "조건 먼저", "x": 2, "y": 150, "tone": "accent"},
        ],
        edges: [{"from": "q", "to": "a"}, {"from": "q", "to": "b"}, {"from": "a", "to": "c"}],
        pulses: [{ "from": "a", "to": "c", "kind": "payload" as const }],
        highlight: ["c"],
      },
      takeaway: "**높은 점수**보다 지킬 조건이 먼저다",
      narration: "target gain이 높은 점수라도 hard requirement를 못 맞추면 선택하지 않는다.",
      mentions: ["높은 점수"],
    },
  ],
};
