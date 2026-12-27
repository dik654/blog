/** 본문 대응: #return-map 절 머리 흐름 그림. 값은 본문의 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 첫 상자에서 시작해 상자를 하나씩 잇는다. on은 이번 장면에서 강조할 상자 번호(0부터)이고, 생략하면 마지막 상자다. */
function flow(role: string, boxes: readonly Box[], on = boxes.length - 1) {
  const nodes: ShortNode[] = [{ id: "start", label: "원본 3개", role, x: C[0], y: R[0], tone: on < 0 ? "accent" : "base" }];
  boxes.forEach(([label, r], i) => nodes.push({ id: SLOTS[i].id, label, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === on ? "accent" : "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const active = on >= 0 ? edges[on] : undefined;
  return { nodes, edges, pulses: active ? [{ ...active, kind: "request" as const }] : [], highlight: [active ? active.to : "start"] };
}

export const SIMCLR_RETURN: ShortExplainerSpec = {
  id: "simclr-return",
  tag: "SimCLR 정리",
  question: "무엇이 남는가?",
  scenes: [
    {
      label: "입력",
      title: "원본 3개가 view 6개로 펼쳐진다",
      subtitle: "입력",
      diagram: flow("A·B·C", [["view 6개", "두 번씩 변환"]]),
      takeaway: "**view 6개**가 입력이다",
      narration: "원본 3개를 두 번씩 변환하면 view 6개가 encoder에 들어간다.",
      mentions: ["원본 3개", "view 6개"],
    },
    {
      label: "후보",
      title: "anchor마다 후보는 다섯이다",
      subtitle: "후보",
      diagram: flow("A·B·C", [["view 6개", "두 번씩 변환"], ["후보 5개", "자기 자신 제외"]]),
      takeaway: "**후보 5개** 중 하나가 정답이다",
      narration: "view 6개 각각은 자기 자신을 뺀 후보 5개를 갖는다.",
      mentions: ["view 6개", "후보 5개"],
    },
    {
      label: "목표",
      title: "positive 지수 점수를 Z로 나눈다",
      subtitle: "목표",
      diagram: flow("A·B·C", [["view 6개", "두 번씩 변환"], ["후보 5개", "자기 자신 제외"], ["exp ÷ Z", "positive 확률"]]),
      takeaway: "**exp ÷ Z**를 높이는 분류다",
      narration: "후보 5개의 지수 점수를 더한 Z로 positive의 점수를 나눈 exp ÷ Z가 맞힐 값이다.",
      mentions: ["후보 5개", "exp ÷ Z"],
    },
    {
      label: "경계",
      title: "온도와 중복 점검을 함께 본다",
      subtitle: "경계",
      diagram: flow("A·B·C", [["view 6개", "두 번씩 변환"], ["후보 5개", "자기 자신 제외"], ["exp ÷ Z", "positive 확률"], ["τ와 점검", "hidden positive"]]),
      takeaway: "**τ와 점검**이 함께 가야 한다",
      narration: "exp ÷ Z의 모양은 τ가 정하고, 후보에 hidden positive가 있는지는 τ와 점검을 같은 실험에 두어 확인한다.",
      mentions: ["τ와 점검", "hidden positive", "exp ÷ Z"],
    },
  ],
};
