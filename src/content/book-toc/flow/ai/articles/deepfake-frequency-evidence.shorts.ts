// 장면 1 overview, 장면 2 spectrum, 장면 3 corruption, 장면 4 joint-error
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/deepfake-frequency-evidence. 4권 9장 "백본 선택" 칸에서 갈라지는 사례다. 주인공은 설명용 원본 영상 clip-042의 00:04 얼굴 입력이고 배열·손상값·판정은 본문의 가정이다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "백본 선택", "주파수 단서"], origin: { x: 222, y: 250 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[2] },
  { id: "s2", x: C[1], y: R[3] },
  { id: "s3", x: C[0], y: R[3] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[0], y: R[1] },
] as const;

/** 장의 칸에서 원본 영상 clip-042로 갈라진 뒤 상자를 하나씩 잇는다. fresh는 이번 장면에서 새로 더한 상자 수다. */
function scene(label: string, title: string, subtitle: string, role: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "parent", label: "백본 선택", role: "장의 칸", x: C[0], y: R[0], tone: "muted" },
    { id: "clip", label: "clip-042", role, x: C[1], y: R[1], tone: boxes.length ? "base" : "accent" },
  ];
  boxes.forEach(([l, r], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role: r, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = [
    { from: "parent", to: "clip", dashed: true },
    ...boxes.map((_, i) => ({ from: i === 0 ? "clip" : SLOTS[i - 1].id, to: SLOTS[i].id, dashed: false })),
  ];
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ from: last.from, to: last.to, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-df-freq",
  tag: "9.6 사례",
  question: "주파수 단서는 남나?",
  scenes: [
    scene("입력", "같은 얼굴 입력을 세 눈으로 본다", "좌표·손상·오류", "00:04 얼굴", [], "**clip-042**의 입력 하나를 따라간다", "백본 선택 칸에서 갈라져 나온 사례다. clip-042의 00:04 얼굴 입력을 고정하고 주파수 좌표, 손상 조건, 분기의 오류를 차례로 본다.", ["clip-042", "백본 선택"]),
    scene("막대", "반복 무늬가 막대 하나로 모인다", "여덟 칸의 +1, −1", "밝기 8칸", [["k=4 막대", "크기 8"]], "**k=4 막대**는 판정이 아니다", "+1과 −1이 번갈아 나타나는 여덟 칸은 k=4 막대에서 크기 8로 모인다. 반복이 강하다는 뜻일 뿐이다.", ["k=4 막대"]),
    scene("손상", "손상을 주면 막대가 약해진다", "JPEG·크기 변경·흐림", "같은 원본", [["k=4 막대", "크기 8"], ["생성기 A", "0.84→0.11"], ["생성기 B", "원본 0.22"]], "**생성기 A**의 peak는 흐림에서 0.11이다", "생성기 A의 peak는 원본 0.84에서 흐림 0.11까지 줄고, 생성기 B는 원본부터 0.22라서 보편 서명이라 부를 수 없다.", ["생성기 A", "생성기 B"]),
    scene("겹침", "같은 샘플에서 함께 틀린 것을 센다", "RGB 3개, 주파수 4개", "샘플 10개", [["k=4 막대", "크기 8"], ["생성기 A", "0.84→0.11"], ["생성기 B", "원본 0.22"], ["공동 오류", "2/10=0.20"]], "**공동 오류**는 2/10이다", "같은 열 개 샘플에서 두 분기가 함께 틀린 것은 둘이라 공동 오류율은 0.20이다. 결합한 성능은 다시 재야 한다.", ["공동 오류"]),
  ],
};
