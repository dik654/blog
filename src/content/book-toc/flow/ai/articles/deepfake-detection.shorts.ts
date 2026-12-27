// 장면 1 overview, 장면 2 source-groups, 장면 3 domain-risk, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/deepfake-detection. 4권 9장 "데이터 경계" 칸에서 갈라지는 사례다. 주인공은 설명용 원본 영상 clip-042이고 식별자와 loss는 본문의 가정이다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "데이터 경계", "평가 지도"], origin: { x: 222, y: 22 } } as const;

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
    { id: "parent", label: "데이터 경계", role: "장의 칸", x: C[0], y: R[0], tone: "muted" },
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
  id: "art-df-eval",
  tag: "9.1 사례",
  question: "점수는 어디까지 믿나?",
  scenes: [
    scene("원본", "파일이 늘어도 원본은 하나다", "데이터 경계에서 갈라진 사례", "person-C 등장", [], "**clip-042**의 파생본은 같은 원본이다", "데이터 경계 칸에서 갈라져 나온 사례다. clip-042에서 frame, crop, JPEG를 만들어 파일이 늘어도 사람과 배경이라는 증거는 같은 원본에서 온다.", ["clip-042", "데이터 경계"]),
    scene("묶음", "파생본을 묶어 한쪽에만 둔다", "1절 다음 · 원본 누수 막기", "파생본 여럿", [["평가 묶음", "group 042-C"], ["test 한쪽", "교집합 0"]], "**평가 묶음**을 통째로 **test 한쪽**에 둔다", "clip-042의 crop과 JPEG를 평가 묶음 하나로 되돌리고 통째로 test 한쪽에 두면 train과의 교집합이 0이 된다.", ["평가 묶음", "test 한쪽"]),
    scene("조건", "전체 평균 옆에 가장 취약한 조건", "원본 60·30·10개의 loss", "unseen·social", [["평가 묶음", "group 042-C"], ["test 한쪽", "교집합 0"], ["전체 평균", "loss 0.23"], ["최악 조건", "loss 0.80"]], "**전체 평균**은 **최악 조건**을 가린다", "전체 평균은 loss 0.23이지만 처음 보는 생성기를 social codec으로 저장한 최악 조건은 0.80이다.", ["전체 평균", "최악 조건"]),
    scene("주장", "측정한 범위까지만 말한다", "가린 축과 표본 수", "원본 10개 중", [["평가 묶음", "group 042-C"], ["test 한쪽", "교집합 0"], ["전체 평균", "loss 0.23"], ["최악 조건", "loss 0.80"], ["검증 문장", "미래는 미확인"]], "**검증 문장** 밖의 **미래** 조건은 모른다", "검증 문장에는 가린 사람·생성기·codec과 원본 10개, mean loss 0.80을 적고, 미래 생성기는 미확인으로 남긴다.", ["검증 문장", "미래"]),
  ],
};
