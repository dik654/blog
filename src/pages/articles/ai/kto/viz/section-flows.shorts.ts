import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/kto의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
type Box = readonly [label: string, role: string];
type Scene = readonly [label: string, title: string, subtitle: string, protagonistRole: string, added: readonly Box[], takeaway: string, narration: string];
const SLOTS = [
  [C[1], R[0]], [C[1], R[1]], [C[0], R[1]], [C[0], R[2]], [C[1], R[2]], [C[1], R[3]], [C[0], R[3]],
] as const;
const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();

/** 주인공에서 시작하는 한 길. 장면마다 그 장면의 상자만 끝에 더한다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  const boxes: Box[] = [];
  return scenes.map(([label, title, subtitle, role, added, takeaway, narration]) => {
    boxes.push(...added);
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: added.length ? "base" : "accent" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      const fresh = i >= boxes.length - added.length;
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: fresh ? "accent" : "base" });
    });
    const edges = boxes.map((_, i) => ({ from: `n${i}`, to: `n${i + 1}` }));
    const last = edges[edges.length - 1];
    const text = norm(takeaway + narration);
    return {
      label,
      title,
      subtitle,
      diagram: {
        nodes,
        edges,
        pulses: last ? [{ ...last, kind: "request" as const }] : [],
        highlight: [nodes[nodes.length - 1].id],
        ...(zoom ? { zoom } : {}),
      },
      takeaway,
      narration,
      mentions: [protagonist, ...boxes.map(([boxLabel]) => boxLabel)].filter((m) => text.includes(norm(m))),
    };
  });
}

/* binary-feedback */
export const KTO_LOG: ShortExplainerSpec = {
  id: "kto-log",
  tag: "2절 로그",
  question: "무엇을 싫어할까?",
  scenes: chain("응답 하나", [
    ["노출", "먼저 보았는지부터 기록한다", "무응답의 원인", "로그 한 줄", [["노출 여부", "보았는가"], ["label", "좋음·싫음"]], "**노출 여부**가 없으면 판정이 아니다", "응답 하나가 화면에 노출됐는지, 노출 여부를 기록한다."],
    ["판정", "직접 누른 평가만 label로 쓴다", "장애는 뺀다", "thumbs-up·down", [["장애 분리", "timeout 제외"]], "**장애 분리**를 해야 label이 깨끗하다", "직접 누른 평가를 label로 쓰고, timeout이나 network error는 장애 분리로 뺀다."],
    ["균형", "개수가 치우치면 비중을 조절한다", "90:10 예시", "좋아요가 많음", [["class 비중", "raw·balanced"]], "**class 비중**은 편향을 고치지는 못한다", "90:10인 log에서는 class 비중을 조절하되 raw와 balanced 결과를 함께 본다."],
  ]),
};

/* evaluation */
export const KTO_EVAL: ShortExplainerSpec = {
  id: "kto-eval",
  tag: "4절 평가",
  question: "좋아지면 끝일까?",
  scenes: chain("응답 하나", [
    ["고정", "비교 기준을 time split에서 고정한다", "reference와 KL", "학습 데이터", [["고정 기준", "reference·KL"], ["KL 추정", "batch에서"]], "**고정 기준**이 흔들리면 비교할 수 없다", "reference revision과 KL estimate를 고정 기준으로 둔다."],
    ["기록", "사용자와 위치별 성향을 적는다", "propensity", "로그 성향", [["성향 기록", "user·위치"]], "**성향 기록**이 편향을 드러낸다", "user·surface·position별 성향 기록과 class balance를 남긴다."],
    ["확인", "사람 audit으로 실제 행동을 본다", "holdout", "offline 점수", [["사람 audit", "pairwise 비교"]], "**사람 audit**은 별도 holdout에서 한다", "offline utility가 올라도 사람 audit과 사실성, 거절, 능력 퇴보를 다시 본다."],
  ]),
};
