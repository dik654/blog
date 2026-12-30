import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/augmentation-evaluation의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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
  const nodes: ShortNode[] = [{ id: "row", label: "자료 한 행", role: row, x: C[0], y: R[0], tone: "base" }];
  boxes.forEach(([l, role], i) => {
    nodes.push({ id: SLOTS[i].id, label: l, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === boxes.length - 1 ? "accent" : "base" });
  });
  const edges = boxes.map((_, i) => ({ from: i === 0 ? "row" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = edges[edges.length - 1];
  return {
    label,
    title,
    subtitle,
    diagram: { nodes, edges, pulses: [{ ...last, kind: "request" as const }], zoom, highlight: [last.to] },
    takeaway,
    narration,
    mentions,
  };
}

export const AE_CLEAN: ShortExplainerSpec = {
  id: "augeval-clean",
  tag: "2절 두 평가",
  question: "어느 점수를 믿나?",
  scenes: [
    scene("섞인 점수", "사진 변환을 매번 다시 뽑으면 점수가 달라진다", "seed와 난이도", "검증 사진", [["섞인 점수", "무작위 추첨"]], "**섞인 점수**는 원인을 가린다", "검증할 때마다 같은 사진에 다른 변환을 적용하면 난수 시드에 따라 문제가 더 어려워질 수도 있다. 그러면 섞인 점수만 보고는 모델이 얼마나 좋아졌는지 알기 어렵다.", ["섞인 점수"]),
    scene("clean", "원본 검증은 원래 task 품질", "학습 난수 없음", "검증 사진", [["섞인 점수", "무작위 추첨"], ["clean 점수", "원래 품질"]], "**clean 점수**는 기준선이다", "자료 한 행을 원본 preprocessing으로만 평가한 clean 점수는 원래 task의 품질을 답한다.", ["clean 점수"]),
    scene("slice", "고정 slice는 특정 shift를 답한다", "low-light·blur", "검증 사진", [["섞인 점수", "무작위 추첨"], ["clean 점수", "원래 품질"], ["고정 slice", "특정 shift"]], "**고정 slice**는 강건성을 답한다", "자료 한 행을 고정 slice로 만든 low-light·blur·crop 평가는 특정 shift에서의 robustness를 답한다.", ["고정 slice"]),
    scene("보고", "두 지표는 열을 나눠 구간과 보고", "confidence interval", "검증 사진", [["섞인 점수", "무작위 추첨"], ["clean 점수", "원래 품질"], ["고정 slice", "특정 shift"], ["따로 보고", "구간 함께"]], "**따로 보고**해야 비교된다", "자료 한 행의 두 결과는 column을 나눠 confidence interval과 함께 따로 보고한다.", ["따로 보고"]),
  ],
};

export const AE_RELEASE: ShortExplainerSpec = {
  id: "augeval-release",
  tag: "4절 ablation",
  question: "무엇을 바꿔 비교하나?",
  scenes: [
    scene("짝", "같은 조건의 run을 짝짓는다", "split·seed·예산", "검증 사진", [["짝지은 run", "같은 조건"]], "**짝지은 run**이 비교의 출발이다", "자료 한 행을 쓰는 baseline과 후보를 split·seed·training budget이 같은 짝지은 run으로 둔다.", ["짝지은 run"]),
    scene("하나", "후보에서는 family 하나만 바꾼다", "한 번에 하나", "검증 사진", [["짝지은 run", "같은 조건"], ["family 하나", "한 번에 하나"]], "**family 하나**만 바꿔야 원인을 안다", "자료 한 행에 쓰는 변환 중 family 하나만 후보에서 바꾼다.", ["family 하나"]),
    scene("비교", "품질과 비용을 항목별로 본다", "p95까지", "검증 사진", [["짝지은 run", "같은 조건"], ["family 하나", "한 번에 하나"], ["항목별 비교", "p95까지"]], "**항목별 비교**로 판단한다", "자료 한 행의 두 run은 clean·robustness·calibration·class slice·p95 latency를 항목별 비교한다.", ["항목별 비교"]),
    scene("재생", "실패 sample은 다시 돌릴 수 있게", "ID와 seed", "검증 사진", [["짝지은 run", "같은 조건"], ["family 하나", "한 번에 하나"], ["항목별 비교", "p95까지"], ["실패 재생", "ID·seed"]], "**실패 재생** 정보가 남아야 한다", "자료 한 행이 실패하면 source ID, policy revision, sampled parameter, seed를 남겨 실패 재생에 쓴다.", ["실패 재생"]),
    scene("중단", "금지 slice가 깨지면 내지 않는다", "rollout 중단", "검증 사진", [["짝지은 run", "같은 조건"], ["family 하나", "한 번에 하나"], ["항목별 비교", "p95까지"], ["실패 재생", "ID·seed"], ["배포 중단", "금지·지연"]], "**배포 중단**이 평균보다 앞선다", "자료 한 행의 결과에서 한 metric이 좋아도 forbidden slice나 latency budget이 깨지면 배포 중단이다.", ["배포 중단"]),
  ],
};
