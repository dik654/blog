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
    ["개요", "좋아요 하나가 붙은 응답에서 출발한다", "1절 · DPO 칸에서 갈라짐", "좋아요 하나", [["DPO", "짝이 필요"], ["KTO", "짝 없이"]], "**KTO**는 **응답 하나**의 좋아요로도 배운다", "13장 정렬 흐름의 DPO 칸에서 갈라진 글이다. DPO는 같은 질문의 두 답이 필요하지만 KTO는 응답 하나에 붙은 좋아요나 싫어요에서 시작한다."],
    ["로그", "로그가 곧 품질 label은 아니다", "2절 · 노출과 무응답", "보았는가", [["노출 확인", "본 것만 판정"]], "**노출 확인**이 먼저다", "응답 하나를 사용자가 보았는지 노출 확인을 한다. 보지 않은 무응답이나 장애는 싫어요가 아니다."],
    ["기준점", "KL 기준점 위아래로 방향을 나눈다", "3절 · log-ratio와 z₀", "r=+0.5", [["기준점 z₀", "batch KL"]], "**기준점 z₀**의 위아래가 방향을 정한다", "응답 하나의 policy/reference log-ratio를 기준점 z₀와 견준다. 좋아요는 위로, 싫어요는 아래로 당긴다."],
    ["평가", "로그 편향과 실제 행동을 따로 확인한다", "4절 · 별도 holdout", "학습 뒤 모델", [["별도 검증", "사실성·거절"]], "**별도 검증**으로 행동을 다시 본다", "utility가 좋아져도 사실성, 과잉 거절, 기본 능력 퇴보는 별도 검증이 필요하다. 응답 하나의 label만으로는 알 수 없다."],
  ], ZOOM),
};
