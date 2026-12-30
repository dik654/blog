// 장면 1 overview, 장면 2 positive-set, 장면 3 objective, 장면 4 log-placement, 장면 5 boundaries, 장면 6 return-map
/** 글 머리 큰 그림: ai/supervised-contrastive-learning. 10장 대조 학습 글의 곁가지다. 구체물은 변환 사진(신발 view A₁)이고 지수 점수는 본문의 설명용 가정이다. */
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM: ShortZoom = { path: ["4권 만들기", "임베딩 검색", "대조 학습", "지도 대조"], origin: { x: 66, y: 80 } };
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
  const nodes: ShortNode[] = [{ id: "start", label: "변환 사진", role, x: C[0], y: R[0], tone: on < 0 ? "accent" : "base" }];
  boxes.forEach(([label, r], i) => nodes.push({ id: SLOTS[i].id, label, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === on ? "accent" : "base" }));
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "start" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const active = on >= 0 ? edges[on] : undefined;
  return { nodes, edges, pulses: active ? [{ ...active, kind: "request" as const }] : [], highlight: [active ? active.to : "start"], zoom: ZOOM };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-supcon-art",
  tag: "10.2 더 읽기",
  question: "같은 class도 당길까?",
  scenes: [
    {
      label: "펼치기",
      title: "신발·가방 원본이 view 6개가 된다",
      subtitle: "1절 · label이 붙은 batch",
      diagram: flow("신발 view A₁", [["view 6개", "원본 3개×2"]]),
      takeaway: "**view 6개**에 원본 label이 복사된다",
      narration: "신발 view A₁은 원본에서 만든 변환 사진이다. 원본 3개를 두 번씩 변환한 view 6개가 label을 그대로 물려받는다.",
      mentions: ["신발 view A₁", "view 6개"],
    },
    {
      label: "표시",
      title: "자기를 지우면 positive 셋이 남는다",
      subtitle: "2절 · positive set",
      diagram: flow("신발 view A₁", [["view 6개", "원본 3개×2"], ["positive 3", "A₂·B₁·B₂"], ["negative 2", "C₁·C₂"]]),
      takeaway: "**positive 3**개와 negative 2개로 갈린다",
      narration: "신발 view A₁의 다섯 후보에서 A₂·B₁·B₂는 positive 3개가 되고 C₁·C₂는 negative 2개로 분모에 남는다.",
      mentions: ["신발 view A₁", "positive 3", "negative 2"],
    },
    {
      label: "평균",
      title: "positive마다 log를 구해 평균한다",
      subtitle: "3절 · loss",
      diagram: flow("신발 view A₁", [["view 6개", "원본 3개×2"], ["positive 3", "A₂·B₁·B₂"], ["negative 2", "C₁·C₂"], ["평균 loss", "약 1.386"]]),
      takeaway: "**평균 loss**는 약 1.386이다",
      narration: "지수 점수 8·4·2·1·1의 합은 16이다. positive 3개의 확률 8/16, 4/16, 2/16에 각각 −log를 적용하면 평균 loss는 약 1.386이다.",
      mentions: ["positive 3", "평균 loss", "약 1.386"],
    },
    {
      label: "log 위치",
      title: "확률을 먼저 평균하면 손실이 달라진다",
      subtitle: "4절 · 식 (2)와 (3)",
      diagram: flow("신발 view A₁", [["view 6개", "원본 3개×2"], ["positive 3", "A₂·B₁·B₂"], ["negative 2", "C₁·C₂"], ["평균 loss", "약 1.386"], ["확률 평균", "약 1.232"]]),
      takeaway: "**확률 평균**에 −log를 적용하면 약 1.232다",
      narration: "확률 평균은 (8+4+2)÷(16×3)이다. 이 값에 −log를 적용하면 약 1.232로, −log를 먼저 적용한 평균 loss 약 1.386과 다르다.",
      mentions: ["확률 평균", "평균 loss", "약 1.232"],
    },
    {
      label: "경계",
      title: "view가 하나뿐이면 P(i)가 빌 수 있다",
      subtitle: "5절 · 구성 변경",
      diagram: flow("신발 view A₁", [["view 6개", "원본 3개×2"], ["positive 3", "A₂·B₁·B₂"], ["negative 2", "C₁·C₂"], ["평균 loss", "약 1.386"], ["확률 평균", "약 1.232"], ["빈 P(i)", "one-view 변형"]]),
      takeaway: "**빈 P(i)**는 one-view 변형에서 생긴다",
      narration: "신발 view A₁이 속한 two-view batch에서는 비지 않지만, one-view 변형에서는 빈 P(i)가 생긴다.",
      mentions: ["신발 view A₁", "빈 P(i)", "one-view 변형"],
    },
    {
      label: "되돌리기",
      title: "입력, 관계, 계산, 경계를 모은다",
      subtitle: "6절 · 지도에 놓기",
      diagram: flow("신발 view A₁", [["view 6개", "원본 3개×2"], ["positive 3", "A₂·B₁·B₂"], ["negative 2", "C₁·C₂"], ["평균 loss", "약 1.386"], ["확률 평균", "약 1.232"], ["빈 P(i)", "one-view 변형"]], 3),
      takeaway: "**평균 loss**까지가 한 anchor의 계산이다",
      narration: "신발 view A₁의 관계 positive 3개를 평균 loss로 모으는 것이 이 글의 계산이고, label의 의미가 경계다.",
      mentions: ["신발 view A₁", "positive 3", "평균 loss"],
    },
  ],
};
