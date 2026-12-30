// 장면 1 overview, 장면 2 binary-feedback, 장면 3 kto, 장면 4 evaluation
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/kto. 장 층(chapter:alignment)의 "DPO" 칸에서 갈라진 곁가지다. 주인공은 좋아요·싫어요가 붙은 응답 하나이고 숫자는 모두 글의 값(설명용 가정)이다.
 */
const ZOOM = { path: ["1권 이론", "학습시키기", "정렬"], origin: { x: 222, y: 99 } } as const;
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

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-kto",
  tag: "KTO",
  question: "짝 없이도 배울까?",
  scenes: chain("응답 하나", [
    ["개요", "좋아요 하나가 붙은 응답에서 출발한다", "1절 · DPO 칸에서 갈라짐", "좋아요 하나", [["평가 기록", "좋아요·싫어요"], ["KTO", "짝 없이"]], "**KTO**는 **응답 하나**의 좋아요로도 배운다", "DPO는 같은 질문에 답한 두 응답을 비교한다. KTO는 응답 하나에 사용자가 좋아요나 싫어요를 표시한 기록을 쓴다. 두 방법은 무엇을 학습 자료로 모으는지부터 다르다."],
    ["로그", "로그가 곧 품질 label은 아니다", "2절 · 노출과 무응답", "보았는가", [["노출 확인", "본 것만 판정"]], "**노출 확인**이 먼저다", "응답 하나를 사용자가 보았는지 노출 확인을 한다. 보지 않은 무응답이나 장애는 싫어요가 아니다."],
    ["기준점", "평가에 따라 같은 응답을 더 자주 또는 덜 자주 내도록 배운다", "3절 · 로그 확률의 변화량에서 기준점 0.3을 뺀다", "r=+0.5", [["기준점 z₀", "0.5−0.3=0.2"]], "이 예에서는 **기준점 z₀**보다 0.2 높다. 어느 쪽으로 고칠지는 표시한 평가가 정한다", "응답 하나의 로그 확률이 기준 정책에서 −2.5, 현재 정책에서 −2.0이라고 하자. 변화량 0.5에서 기준점 z₀=0.3을 빼면 0.2가 남는다. 가중치와 β를 1로 둔 예에서 좋아요의 효용은 약 0.55이고 싫어요의 효용은 약 0.45다. 좋아요라면 변화량이 더 커질 때, 싫어요라면 작아질 때 효용이 커진다."],
    ["평가", "로그 편향과 실제 행동을 따로 확인한다", "4절 · 별도 holdout", "학습 뒤 모델", [["별도 검증", "사실성·거절"]], "**별도 검증**으로 행동을 다시 본다", "utility가 좋아져도 사실성, 과잉 거절, 기본 능력 퇴보는 별도 검증이 필요하다. 응답 하나의 label만으로는 알 수 없다."],
  ], ZOOM),
};
