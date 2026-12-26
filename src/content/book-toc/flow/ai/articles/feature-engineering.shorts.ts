// 장면 1 overview, 장면 2 numeric, 장면 3 categorical, 장면 4 interaction, 장면 5 aggregation, 장면 6 selection
import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 글 머리 큰 그림: ai/feature-engineering. 장 층의 '값 만들기' 칸을 확대한다. 구체물은 연체 예측 row 하나다. */
const ZOOM = { path: ["4권 만들기", "자료에서 모델", "입력 만들기", "값 만들기"], origin: { x: 222, y: 99 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { id: "s1", x: C[1], y: R[1] },
  { id: "s2", x: C[0], y: R[1] },
  { id: "s3", x: C[0], y: R[2] },
  { id: "s4", x: C[1], y: R[2] },
  { id: "s5", x: C[1], y: R[3] },
  { id: "s6", x: C[0], y: R[3] },
] as const;

/** 자료 한 행에서 시작해 상자를 하나씩 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(label: string, title: string, subtitle: string, row: string, boxes: readonly Box[], takeaway: string, narration: string, mentions: readonly string[], zoom?: ShortZoom) {
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: boxes.length ? "base" : "accent" }];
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
  id: "flow-feature-eng",
  tag: "값 만들기",
  question: "한 행에 무엇을 담나?",
  scenes: [
    scene("시간", "8월 1일 09:00 전에 도착한 것만 담는다", "1절 · 연체 예측", "C-1042의 연체", [["시간 경계", "09:00 cutoff"]], "**시간 경계** 뒤의 결과는 뺀다", "8월 1일 09:00에 고객 C-1042의 연체를 예측한다. 자료 한 행에는 시간 경계 전의 거래 12건과 7월 24일에 도착한 신용등급 B만 담고, 14:20의 처리 결과는 뺀다.", ["시간 경계"], ZOOM),
    scene("수치", "단위가 다른 수는 눈금을 맞춘다", "2절 · 수치형 변환", "소득 5,000만 원", [["시간 경계", "09:00 cutoff"], ["눈금 맞추기", "fold 안 평균"]], "**눈금 맞추기**는 training fold에서 배운다", "소득 5,000만 원과 연체 2회는 크기가 크게 다르다. 눈금 맞추기에 쓰는 평균과 표준편차는 training fold에서만 구해 validation에는 그대로 적용한다.", ["눈금 맞추기"], ZOOM),
    scene("범주", "이름을 숫자로 바꿀 때 자기 정답은 가린다", "3절 · 범주 인코딩", "범주 열도 있음", [["시간 경계", "09:00 cutoff"], ["눈금 맞추기", "fold 안 평균"], ["범주 바꾸기", "자기 label 제외"]], "**범주 바꾸기**에 자기 정답이 새면 안 된다", "지역 같은 이름은 1·2·3으로 바꾸면 가짜 거리가 생긴다. 범주 바꾸기에 target 평균을 쓸 때는 그 row가 속한 fold를 빼고 센다.", ["범주 바꾸기"], ZOOM),
    scene("조합", "둘이 함께일 때만 생기는 효과를 새 값으로", "4절 · interaction", "두 값이 있음", [["시간 경계", "09:00 cutoff"], ["눈금 맞추기", "fold 안 평균"], ["범주 바꾸기", "자기 label 제외"], ["두 값의 곱", "x₂에 따라 달라짐"]], "**두 값의 곱**은 가설이 있을 때만 넣는다", "광고 노출의 효과가 신규 고객과 기존 고객에게 다르다면 두 값의 곱을 새 좌표로 준다. 두 값이 같은 cutoff에서 쓸 수 있는지도 확인한다.", ["두 값의 곱"], ZOOM),
    scene("집계", "여러 건의 거래를 상태 한 줄로 압축한다", "5절 · window 집계", "거래 여러 건", [["시간 경계", "09:00 cutoff"], ["눈금 맞추기", "fold 안 평균"], ["범주 바꾸기", "자기 label 제외"], ["두 값의 곱", "x₂에 따라 달라짐"], ["window 집계", "cutoff 전 30일"]], "**window 집계**는 row마다 cutoff가 다르다", "window 집계는 거래 여러 건을 count, 평균, recency 같은 한 줄로 바꾼다. 전체 기간을 먼저 세어 붙이면 row마다의 cutoff가 사라진다.", ["window 집계"], ZOOM),
    scene("선택", "빼 보고 다시 학습해 확인한다", "6절 · selection과 parity", "피처가 여럿", [["시간 경계", "09:00 cutoff"], ["눈금 맞추기", "fold 안 평균"], ["범주 바꾸기", "자기 label 제외"], ["두 값의 곱", "x₂에 따라 달라짐"], ["window 집계", "cutoff 전 30일"], ["빼고 재학습", "online과 같게"]], "**빼고 재학습**한 결과가 결정을 내린다", "중요도는 후보만 고른다. 빼고 재학습해 품질과 비용을 비교하고, offline과 online이 같은 값을 만드는지도 확인한다.", ["빼고 재학습"], ZOOM),
  ],
};
