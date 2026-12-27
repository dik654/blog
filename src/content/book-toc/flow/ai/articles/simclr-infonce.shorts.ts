// 장면 1 overview, 장면 2 batch, 장면 3 objective, 장면 4 temperature, 장면 5 return-map
/** 글 머리 큰 그림: ai/simclr-infonce. 10장 대조 학습 글의 곁가지다. 구체물은 요청 하나(원본 A의 view A₁)이고 수치는 본문의 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM: ShortZoom = { path: ["4권 만들기", "임베딩 검색", "대조 학습", "SimCLR"], origin: { x: 66, y: 80 } };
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
  const nodes: ShortNode[] = [{ id: "start", label: "요청 하나", role, x: C[0], y: R[0], tone: on < 0 ? "accent" : "base" }];
  boxes.forEach(([label, r], i) => nodes.push({ id: SLOTS[i].id, label, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === on ? "accent" : "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const active = on >= 0 ? edges[on] : undefined;
  return { nodes, edges, pulses: active ? [{ ...active, kind: "request" as const }] : [], highlight: [active ? active.to : "start"], zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-simclr-art",
  tag: "10.2 더 읽기",
  question: "정답 view를 어떻게 맞힐까?",
  scenes: [
    {
      label: "펼치기",
      title: "원본 3개가 view 6개가 된다",
      subtitle: "1절 · batch의 모양",
      diagram: flow("view A₁", [["view 6개", "원본 3개×2"]]),
      takeaway: "**view 6개**가 encoder에 들어간다",
      narration: "요청 하나인 view A₁은 원본 A에서 나온다. 원본 A·B·C를 두 번씩 변환하면 view 6개가 encoder 입력이 된다.",
      mentions: ["view A₁", "view 6개"],
    },
    {
      label: "분모",
      title: "자기를 뺀 다섯 후보가 분모에 남는다",
      subtitle: "2절 · anchor 방향",
      diagram: flow("view A₁", [["view 6개", "원본 3개×2"], ["후보 5개", "자기 자신 제외"]]),
      takeaway: "anchor마다 **후보 5개**를 따로 센다",
      narration: "view A₁을 anchor로 두면 자기 자신을 뺀 후보 5개가 남고, 그 가운데 A₂ 하나가 positive다. anchor가 바뀌면 분모도 바뀐다.",
      mentions: ["view A₁", "후보 5개"],
    },
    {
      label: "softmax",
      title: "A₁이 A₂를 고를 확률은 0.485다",
      subtitle: "3절 · NT-Xent",
      diagram: flow("view A₁", [["view 6개", "원본 3개×2"], ["후보 5개", "자기 자신 제외"], ["softmax", "A₂ 확률 0.485"]]),
      takeaway: "**softmax** loss는 0.724로 남는다",
      narration: "view A₁의 cosine을 τ=0.5로 나눠 softmax에 넣으면 A₂ 확률 0.485가 나오고, 이 방향의 loss는 0.724다.",
      mentions: ["view A₁", "softmax", "A₂ 확률 0.485"],
    },
    {
      label: "온도",
      title: "작은 τ는 잘못된 밀어내기도 키운다",
      subtitle: "4절 · temperature",
      diagram: flow("view A₁", [["view 6개", "원본 3개×2"], ["후보 5개", "자기 자신 제외"], ["softmax", "A₂ 확률 0.485"], ["온도 τ", "비 1.11→2.72"], ["중복 점검", "숨은 positive"]]),
      takeaway: "**온도 τ**를 낮추기 전에 후보를 점검한다",
      narration: "similarity가 0.1 벌어진 두 후보의 점수 비는 온도 τ를 1에서 0.1로 낮추면 1.11→2.72로 커진다. 숨은 positive가 섞였는지 중복 점검을 먼저 한다.",
      mentions: ["온도 τ", "중복 점검", "숨은 positive"],
    },
    {
      label: "되돌리기",
      title: "여섯 방향의 loss를 평균한다",
      subtitle: "5절 · 지도에 놓기",
      diagram: flow("view A₁", [["view 6개", "원본 3개×2"], ["후보 5개", "자기 자신 제외"], ["softmax", "A₂ 확률 0.485"], ["온도 τ", "비 1.11→2.72"], ["중복 점검", "숨은 positive"], ["평균 loss", "anchor 2N개"]]),
      takeaway: "**평균 loss**가 batch의 값이다",
      narration: "view A₁ 한 방향은 여섯 방향 중 하나다. 평균 loss는 anchor 2N개의 값을 평균한 것이다.",
      mentions: ["view A₁", "평균 loss", "anchor 2N개"],
    },
  ],
};
