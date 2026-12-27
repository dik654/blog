// 장면 1 overview, 장면 2 timestamps, 장면 3 duration, 장면 4 sampling-rate, 장면 5 aliasing, 장면 6 return-map
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/video-understanding. 4권 9장 곁가지(더 읽기). 구체물은 영상 글 네 편이 함께 쓰는 ‘영상 하나’(30fps 원본, stride 3으로 16장)다. */
const ZOOM: ShortZoom = { path: ["4권 만들기", "이미지 분류", "백본 선택", "영상 시간"], origin: { x: 222, y: 250 } };

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 9장의 "백본 선택" 칸에서 점선으로 갈라진 ‘영상 하나’에 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[]) {
  const nodes: ShortNode[] = [
    { id: "parent", label: "백본 선택", role: "9.6 본편", x: C[0], y: R[0], tone: "muted" },
    { id: "video", label: "영상 하나", role: "30fps 원본", x: C[1], y: R[0], tone: "base" },
  ];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const chain = boxes.map((_, i) => ({ from: i === 0 ? "video" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = chain[chain.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges: [{ from: "parent", to: "video", dashed: true }, ...chain], pulses: [{ ...last, kind: "request" as const }], zoom: ZOOM, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-video-time",
  tag: "9.6 더 읽기",
  question: "모델은 몇 초를 봤나?",
  scenes: [
    scene("16장", "16장만으로는 몇 초인지 모른다", "1절 · 관측점 고르기", [["관측점 16개", "index 0→45"]], "**영상 하나**에서 **관측점 16개**를 고른다", "영상 하나는 30fps 원본이고, source frame을 세 칸마다 골라 관측점 16개를 만든다. index는 0에서 45까지다.", ["영상 하나", "관측점 16개"]),
    scene("시각", "번호가 아니라 표시 시각을 읽는다", "2절 · PTS와 time base", [["관측점 16개", "index 0→45"], ["표시 시각", "0초→1.5초"]], "**표시 시각**은 0초와 1.5초다", "표시 시각은 PTS에 time base 1/90000초를 곱해 읽는다. PTS 0과 135000은 0초와 1.5초다.", ["표시 시각"]),
    scene("시간", "간격 15개가 1.5초를 만든다", "3절 · T−1 간격", [["관측점 16개", "index 0→45"], ["표시 시각", "0초→1.5초"], ["관측 시간", "15간격 1.5초"]], "**관측 시간**은 간격 수로 센다", "관측 시간은 간격 15개에 세 칸을 곱한 45 frames를 30 frames/s로 나눈 1.5초다.", ["관측 시간"]),
    scene("빈도", "1초에 열 번 본다", "4절 · stride 뒤 속도", [["관측점 16개", "index 0→45"], ["표시 시각", "0초→1.5초"], ["관측 시간", "15간격 1.5초"], ["초당 관측", "30÷3=10번"]], "**초당 관측**은 10번이다", "초당 관측 횟수는 source FPS 30을 stride 3으로 나눈 10번이다. 관측 시간과는 다른 값이다.", ["초당 관측"]),
    scene("겹침", "8Hz 회전이 거꾸로 보인다", "5절 · aliasing", [["관측점 16개", "index 0→45"], ["표시 시각", "0초→1.5초"], ["관측 시간", "15간격 1.5초"], ["초당 관측", "30÷3=10번"], ["겹쳐 보임", "+8→−2Hz"]], "**겹쳐 보임**은 5Hz 경계를 넘을 때 생긴다", "겹쳐 보임은 8Hz 회전을 초당 10번 볼 때 생긴다. +8Hz와 −2Hz가 같은 sample을 만든다.", ["겹쳐 보임"]),
    scene("확인", "세 값을 따로 말할 수 있나", "6절 · 확인", [["관측점 16개", "index 0→45"], ["표시 시각", "0초→1.5초"], ["관측 시간", "15간격 1.5초"], ["초당 관측", "30÷3=10번"], ["겹쳐 보임", "+8→−2Hz"], ["세 가지 확인", "15·10·−2"]], "**세 가지 확인**은 15, 10, −2를 묻는다", "세 가지 확인은 간격이 왜 15개인지, 1.5초만으로 왜 부족한지, 왜 −2Hz와 겹치는지를 묻는다.", ["세 가지 확인"]),
  ],
};
