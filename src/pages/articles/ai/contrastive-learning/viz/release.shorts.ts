// 본문 대응: contrastive-learning #release
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

export const RELEASE_SHORT: ShortExplainerSpec = {
  id: "contrast-next",
  tag: "4절 다음 선택",
  question: "어떤 loss로 갈까?",
  scenes: [
    {
      label: "먼저",
      title: "loss를 바꾸기 전에 관계를 확인한다",
      subtitle: "반례부터",
      diagram: {
        nodes: [
          {"id": "chk", "label": "관계 확인", "role": "반례와 근거", "x": 2, "y": 2, "tone": "accent"},
          {"id": "a", "label": "두 view", "role": "SimCLR", "x": 2, "y": 76, "tone": "muted"},
        ],
        edges: [{"from": "chk", "to": "a"}],
        pulses: [{ "from": "chk", "to": "a", "kind": "request" as const }],
        highlight: ["chk"],
      },
      takeaway: "**관계 확인**이 빠지면 틀린 뜻을 더 배운다",
      narration: "색 변화가 target을 망치는 반례, hidden positive, projection head를 잘못 배포한 경우를 관계 확인에서 먼저 거른다.",
      mentions: ["관계 확인"],
    },
    {
      label: "두 view",
      title: "원본 하나에서 짝이 나온다",
      subtitle: "augmentation pair",
      diagram: {
        nodes: [
          {"id": "chk", "label": "관계 확인", "role": "반례와 근거", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "두 view", "role": "SimCLR", "x": 2, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "chk", "to": "a"}],
        pulses: [{ "from": "chk", "to": "a", "kind": "payload" as const }],
        highlight: ["a"],
      },
      takeaway: "**두 view**가 짝이면 SimCLR로 간다",
      narration: "관계가 한 원본에서 나온 두 view라면 다음 글은 SimCLR과 NT-Xent다.",
      mentions: ["두 view", "SimCLR"],
    },
    {
      label: "세 점",
      title: "기준, 가까운 것, 먼 것",
      subtitle: "relative triplet",
      diagram: {
        nodes: [
          {"id": "chk", "label": "관계 확인", "role": "반례와 근거", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "두 view", "role": "SimCLR", "x": 2, "y": 76, "tone": "base"},
          {"id": "t", "label": "세 점", "role": "triplet margin", "x": 158, "y": 76, "tone": "accent"},
        ],
        edges: [{"from": "chk", "to": "a"}, {"from": "chk", "to": "t"}],
        pulses: [{ "from": "chk", "to": "t", "kind": "payload" as const }],
        highlight: ["t"],
      },
      takeaway: "기준과 두 후보가 있으면 **세 점**의 거리다",
      narration: "관계가 anchor, positive, negative의 세 점이면 margin과 mining을 다루는 글로 간다.",
      mentions: ["세 점"],
    },
    {
      label: "label",
      title: "같은 class가 여럿일 때",
      subtitle: "supervised",
      diagram: {
        nodes: [
          {"id": "chk", "label": "관계 확인", "role": "반례와 근거", "x": 2, "y": 2, "tone": "base"},
          {"id": "a", "label": "두 view", "role": "SimCLR", "x": 2, "y": 76, "tone": "base"},
          {"id": "t", "label": "세 점", "role": "triplet margin", "x": 158, "y": 76, "tone": "base"},
          {"id": "s", "label": "class label", "role": "여러 positive", "x": 158, "y": 2, "tone": "accent"},
        ],
        edges: [{"from": "chk", "to": "a"}, {"from": "chk", "to": "t"}, {"from": "chk", "to": "s"}],
        pulses: [{ "from": "chk", "to": "s", "kind": "payload" as const }],
        highlight: ["s"],
      },
      takeaway: "**class label**은 positive 집합을 만든다",
      narration: "anchor 하나에 같은 class label의 sample이 여럿이면 supervised contrastive를 고른다.",
      mentions: ["class label"],
    },
  ],
};
