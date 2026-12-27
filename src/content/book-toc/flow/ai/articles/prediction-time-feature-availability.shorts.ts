// 장면 1 overview, 장면 2 lineage, 장면 3 fixture, 장면 4 boundary
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/prediction-time-feature-availability. 2장 곁가지(더 읽기). 구체물은 10:00에 내는 환자 p-17의 예측 한 행이고, 값은 본문의 설명용 가정이다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "첫 기준선", "정보 마감"], origin: { x: 222, y: 99 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 한 대상에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "예측 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: last ? [{ ...last, kind: "request" as const }] : [], zoom, highlight: [last ? last.to : "row"] },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-predtime-art",
  tag: "2장 더 읽기",
  question: "그때 알 수 있었나?",
  scenes: [
    scene("두 시각", "09:50 검사는 10:20에야 확정된다", "1절 · 사건과 도착", "마감 10:00", [["사건·도착 시각", "09:50과 10:20"]], "**사건·도착 시각**을 따로 적는다", "예측 한 행의 마감은 10:00이다. 검사 사건은 09:50이지만 결과가 10:20에 확정돼 사건·도착 시각을 따로 봐야 한다.", ["사건·도착 시각"], ZOOM),
    scene("추적", "입력값에서 원본 기록까지 거슬러 간다", "2절 · lineage", "recent_risk", [["사건·도착 시각", "09:50과 10:20"], ["원본 추적", "ID와 규칙 버전"]], "**원본 추적**이 빠진 이유를 설명한다", "예측 한 행의 recent_risk 숫자만으로는 이유를 모른다. 원본 추적에는 식별자, 두 시각, 결합·누락 대체 규칙의 버전이 필요하다.", ["원본 추적"], ZOOM),
    scene("판정", "가장 늦은 도착이 마감 안이어야 한다", "3절 · 10:20 > 10:00", "10:00 입력", [["사건·도착 시각", "09:50과 10:20"], ["원본 추적", "ID와 규칙 버전"], ["늦은 도착", "10:00과 비교"]], "**늦은 도착** 하나가 집계값을 늦춘다", "예측 한 행의 집계값은 늦은 도착을 따른다. 활력은 09:42, 검사는 10:20이라 둘 다 필요한 값의 완성 시각은 10:20이다.", ["늦은 도착"], ZOOM),
    scene("한계", "이 판정이 막지 못하는 누수가 남는다", "4절 · 다른 검사", "다른 경로", [["사건·도착 시각", "09:50과 10:20"], ["원본 추적", "ID와 규칙 버전"], ["늦은 도착", "10:00과 비교"], ["남는 누수", "검사를 따로"]], "**남는 누수**는 별도 검사가 잡는다", "예측 한 행의 도착 시각을 지켜도 전체 자료로 학습한 scaler, 미래 수정본, 다른 누락 대체 같은 남는 누수가 있다.", ["남는 누수"], ZOOM),
  ],
};
