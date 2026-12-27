// 장면 1 overview, 장면 2 provenance, 장면 3 coverage, 장면 4 release
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/deepfake-dataset-governance. 4권 9장 "데이터 경계" 칸에서 갈라지는 사례다. 주인공은 설명용 원본 영상 clip-042이고 사용 범위·파일 수·최소 근거는 본문의 가정이다. */
const ZOOM = { path: ["4권 만들기", "이미지 분류", "데이터 경계", "자료 범위"], origin: { x: 222, y: 22 } } as const;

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
  id: "art-df-data",
  tag: "9.1 사례",
  question: "근거는 몇 개인가?",
  scenes: [
    scene("원본", "파일이 늘어도 근거는 그대로다", "clip-042 · person-C", "파일만 늘어남", [], "**clip-042**의 파생본은 새 근거가 아니다", "데이터 경계 칸에서 갈라져 나온 사례다. clip-042에서 조작 영상과 frame, crop을 만들어도 독립된 원본은 늘지 않는다.", ["clip-042", "데이터 경계"]),
    scene("사슬", "crop에서 원본과 권한까지 되짚는다", "parent ID를 따라간다", "group 042-C", [["출처 사슬", "crop→원본"], ["사용 범위", "r3 연결"]], "**출처 사슬**에 **사용 범위**를 잇는다", "crop-04-a1의 parent ID를 따라가면 원본에 닿는다. 출처 사슬에는 사용 범위 revision r3을 연결해 둔다.", ["출처 사슬", "사용 범위"]),
    scene("세기", "파일 60개가 원본 10개로 접힌다", "조건 칸마다 중복 제거", "group 042-C", [["출처 사슬", "crop→원본"], ["사용 범위", "r3 연결"], ["Z·social 칸", "원본 10개"]], "**Z·social 칸**의 근거는 원본 10개다", "generator-Z와 social codec 칸의 파일 60개를 source group으로 접으면 원본 10개다. Z·social 칸 밖의 빈 조건은 미확인이다.", ["Z·social 칸"]),
    scene("변경", "사용 범위가 바뀌면 주장도 줄어든다", "10개에서 9개로", "새 release 제외", [["출처 사슬", "crop→원본"], ["사용 범위", "r3 연결"], ["Z·social 칸", "원본 10개"], ["revision r4", "새 버전 제외"], ["수치 주장", "9개라 제외"]], "**revision r4** 뒤에는 **수치 주장**을 뺀다", "revision r4로 person-C를 새 버전에서 빼면 원본이 9개가 되어 최소 10개에 못 미치므로 수치 주장을 내보내지 않는다.", ["revision r4", "수치 주장"]),
  ],
};
