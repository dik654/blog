import type { ShortExplainerSpec, ShortNode, ShortZoom } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/cost-sensitive-thresholding의 절 머리 흐름 그림. 구체물은 글 머리 그림과 같은 자료 한 행이고, 숫자는 해당 절 본문의 값이다. */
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

export const TH_COST: ShortExplainerSpec = {
  id: "thresh-cost",
  tag: "2절 기대비용",
  question: "언제 알리는 게 싼가?",
  scenes: [
    scene("알림", "알렸는데 정상일 때의 비용", "(1−p)×1", "거래 후보", [["알림 비용", "(1−p)×1"]], "**알림 비용**은 정상일 때 생긴다", "자료 한 행에 알림을 보내면 알림 비용은 negative일 확률 1−p에 FP 비용 1을 곱한 값이다.", ["알림 비용"]),
    scene("놓침", "안 알렸는데 사기일 때의 비용", "p×9", "거래 후보", [["알림 비용", "(1−p)×1"], ["놓침 비용", "p×9"]], "**놓침 비용**은 사기일 때 생긴다", "자료 한 행을 그냥 두면 놓침 비용은 positive일 확률 p에 FN 비용 9를 곱한 값이다.", ["놓침 비용"]),
    scene("같은 곳", "두 비용이 같은 확률이 경계다", "p=.1", "거래 후보", [["알림 비용", "(1−p)×1"], ["놓침 비용", "p×9"], ["경계 .1", "두 비용 같음"]], "**경계 .1** 위에서 알린다", "자료 한 행의 두 비용이 같아지는 경계 .1보다 확률이 크면 알림이 더 싸다.", ["경계 .1"]),
    scene("움직임", "FN 비용이 커지면 경계가 내려간다", "분모 증가", "거래 후보", [["알림 비용", "(1−p)×1"], ["놓침 비용", "p×9"], ["경계 .1", "두 비용 같음"], ["경계 내려감", "FN 커짐"]], "**경계 내려감**은 알림을 늘린다", "자료 한 행의 놓침 비용이 커지면 분모가 커져 경계 내려감이 일어나고 더 많은 행을 알린다.", ["경계 내려감"]),
  ],
};

export const TH_RELEASE: ShortExplainerSpec = {
  id: "thresh-release",
  tag: "4절 receipt",
  question: "무엇을 남기나?",
  scenes: [
    scene("모델", "모델과 보정기를 고정한다", "digest", "임계 변경", [["모델 지문", "보정기 함께"]], "**모델 지문**부터 남긴다", "자료 한 행에 적용할 기준을 바꿀 때 model과 calibrator digest를 모델 지문으로 남긴다.", ["모델 지문"]),
    scene("조건", "검증 기간과 양성 비율을 기록한다", "validation", "임계 변경", [["모델 지문", "보정기 함께"], ["승인 조건", "window·비율"]], "**승인 조건**이 함께 남는다", "임계값을 승인할 때 쓴 검증 자료가 어느 기간에 걸쳐 있는지, 그중 실제 양성은 몇 퍼센트였는지 승인 조건에 함께 적는다.", ["승인 조건"]),
    scene("결정", "비용·용량·임계값을 기록한다", "결정 기록", "임계 변경", [["모델 지문", "보정기 함께"], ["승인 조건", "window·비율"], ["결정 기록", "비용·용량"]], "**결정 기록**이 이유를 말한다", "자료 한 행의 판정 근거인 cost matrix, capacity, 선택한 threshold를 결정 기록에 넣는다.", ["결정 기록"]),
    scene("복귀", "문제가 생기면 돌아갈 값을 남긴다", "관측 count", "임계 변경", [["모델 지문", "보정기 함께"], ["승인 조건", "window·비율"], ["결정 기록", "비용·용량"], ["복귀 기준", "이전 임계값"]], "**복귀 기준**이 있어야 되돌린다", "자료 한 행의 결과인 confusion counts와 slice interval, 돌아갈 threshold를 복귀 기준으로 보존한다.", ["복귀 기준"]),
    scene("drift", "비율·보정·알림량이 바뀌면 다시", "재검증", "임계 변경", [["모델 지문", "보정기 함께"], ["승인 조건", "window·비율"], ["결정 기록", "비용·용량"], ["복귀 기준", "이전 임계값"], ["drift 감시", "다시 검증"]], "**drift 감시**로 다시 검증한다", "자료 한 행의 분포에서 prevalence, calibration, alert volume 중 하나라도 drift 감시에 걸리면 policy를 다시 검증한다.", ["drift 감시"]),
  ],
};
