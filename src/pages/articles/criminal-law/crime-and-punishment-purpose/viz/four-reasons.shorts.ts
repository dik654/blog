// 본문 대응: #four-reasons — 유죄를 가정한 같은 H 사건을 네 목적이 차례로 묻는다.
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// H의 사건을 가운데 두고 네 모서리의 목적이 차례로 물음을 던진다. 아직 묻지 않은 목적은 흐리게 둔다.
const base = { id: "case", label: "H의 사건", role: "유죄 (가정)", tone: "accent", x: 80, y: R[1] } as const;
const boxes = [
  { id: "desert", label: "응보", role: "책임·중대성", x: C[0], y: R[0] },
  { id: "deter", label: "억제", role: "적발·부담", x: C[1], y: R[0] },
  { id: "incap", label: "무해화", role: "재범 기회", x: C[0], y: R[2] },
  { id: "rehab", label: "재활", role: "처우 내용", x: C[1], y: R[2] },
] as const;
const draw = (n: number) => {
  const link = { from: "case", to: boxes[n - 1].id };
  return {
    nodes: [base, ...boxes.map((box, i) => ({ ...box, tone: i < n ? ("base" as const) : ("muted" as const) }))],
    edges: [link],
    pulses: [{ ...link, kind: "request" as const }],
    highlight: [link.to],
  };
};

export const FOUR_REASONS_SHORT: ShortExplainerSpec = {
  id: "pl-cp-four",
  tag: "네 가지 목적",
  question: "같은 H를 왜 벌할까?",
  scenes: [
    {
      label: "응보",
      title: "한 일에 맞는 비난",
      subtitle: "책임이 형의 상한을 세운다",
      diagram: draw(1),
      takeaway: "**응보**는 H의 책임과 중대성에 형을 맞춘다.",
      narration: "H의 유죄를 가정하고 묻는다. 응보는 H의 책임과 행위의 중대성에 형을 맞추고, 미래 효과가 좋다는 것만으로 더 벌하지 못하게 한다.",
      mentions: ["응보", "책임", "중대성"],
    },
    {
      label: "억제",
      title: "앞으로 덜 일어나게",
      subtitle: "H와 다른 사람의 선택을 본다",
      diagram: draw(2),
      takeaway: "**억제**는 적발 가능성과 제재의 부담을 살핀다.",
      narration: "억제는 H 자신과 다른 사람이 같은 선택을 덜 하도록 적발 가능성과 제재 부담을 본다. 효과만 앞세우면 본보기 처벌의 위험이 생긴다.",
      mentions: ["억제", "적발"],
    },
    {
      label: "무해화",
      title: "다시 할 기회를 줄인다",
      subtitle: "구금·감독 기간에 초점",
      diagram: draw(3),
      takeaway: "**무해화**는 H의 재범 기회를 제한한다.",
      narration: "무해화는 구금이나 감독 기간에 같은 방식의 재범 기회가 줄어드는 데 초점을 둔다. 미래 행동 예측은 틀릴 수 있다.",
      mentions: ["무해화", "재범 기회"],
    },
    {
      label: "재활",
      title: "다시 하지 않을 조건",
      subtitle: "처우의 내용을 본다",
      diagram: draw(4),
      takeaway: "**재활**은 H의 행동을 바꾸는 처우 내용을 본다.",
      narration: "재활은 교육·치료·직업 지원 같은 처우에 초점을 둔다. 좋은 의도만으로 비례성과 권리 제한을 건너뛸 수는 없다.",
      mentions: ["재활", "처우"],
    },
  ],
};
