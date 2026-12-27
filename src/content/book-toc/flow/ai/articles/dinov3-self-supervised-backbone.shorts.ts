// 장면 1 overview, 장면 2 two-objectives, 장면 3 dense-collapse, 장면 4 gram-anchoring, 장면 5 post-hoc, 장면 6 use-boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/dinov3-self-supervised-backbone. 4권 9장 "백본 선택" 칸의 곁가지(더 읽기)이며 구체물은 잔디 위 개 사진 한 장이다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "이미지 분류", "백본 선택", "DINOv3"], origin: { x: 222, y: 250 } };

type Box = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;
const BOXES: readonly Box[] = [
  ["개 사진", "잔디 위, 라벨 없음"],
  ["크롭", "넓은 2·좁은 8"],
  ["EMA teacher", "목표 분포"],
  ["student", "한 장·패치 답"],
  ["패치 관계", "길게 배우면 흐림", "warn"],
  ["Gram 기준", "이른 teacher"],
  ["작은 계열", "21M~0.8B"],
  ["얼린 평가", "선형 head"],
];

/** 앞 장면까지의 상자 뒤에 새 상자를 잇는다. */
function scene(before: number, use: number, label: string, title: string, subtitle: string, takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = BOXES.slice(0, use).map(([l, role, tone], i) => ({ id: `n${i}`, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: tone ?? (i >= before ? "accent" : "base"), h: use === 2 ? 110 : undefined }));
  const edges = nodes.slice(1).map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], zoom: ZOOM, highlight: nodes.slice(before).map((n) => n.id) },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-dinov3",
  tag: "9장 더 읽기",
  question: "라벨 없이 어떻게 배울까?",
  scenes: [
    scene(0, 2, "크롭", "사진 한 장에서 장면 열 개를 만든다", "1절 · 학습 신호", "**개 사진**의 **크롭**이 라벨을 대신한다", "백본 선택의 자기지도 후보를 여는 글이다. 개 사진 한 장을 크롭해 넓은 장면 두 장과 좁은 장면 여덟 장을 만든다.", ["개 사진", "크롭", "백본 선택"]),
    scene(2, 4, "두 목표", "정답은 이전 시점의 자신이 낸다", "2절 · 두 목표", "**EMA teacher**의 분포를 **student**가 맞춘다", "EMA teacher가 크롭을 보고 분포를 내면 student가 이미지 한 장과 가린 패치 자리의 답을 맞힌다.", ["EMA teacher", "student"]),
    scene(4, 5, "붕괴", "오래 배우면 패치 구별이 흐려진다", "3절 · dense 붕괴", "무너지는 것은 **패치 관계**다", "학습이 길어지면 개와 잔디를 가르던 패치 관계가 흐려진다. 사전학습 손실은 계속 내려가도 그렇다.", ["패치 관계"]),
    scene(5, 6, "Gram", "값 말고 패치 사이 관계를 붙잡는다", "4절 · Gram anchoring", "**Gram 기준**이 관계를 붙든다", "Gram 기준은 dense 특성이 좋았던 이른 teacher의 패치 유사도 행렬이고, student가 그 관계를 맞춘다.", ["Gram 기준"]),
    scene(6, 7, "확장", "해상도와 크기는 뒤에서 넓힌다", "5절 · 적응과 증류", "**작은 계열**은 증류로 갈라진다", "사전학습을 다시 하지 않고 해상도 적응을 1만 스텝 붙이며, 7B를 teacher 삼아 작은 계열을 증류한다.", ["작은 계열"]),
    scene(7, 8, "평가", "얼린 채 얇은 head로 잰다", "6절 · 평가 조건", "**얼린 평가**가 표현을 잰다", "얼린 평가는 backbone을 고정하고 선형 head만 학습해, 개 사진의 패치 특징에 무엇이 담겼는지 잰다.", ["얼린 평가"]),
  ],
};
