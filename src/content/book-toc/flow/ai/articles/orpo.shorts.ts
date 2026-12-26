// 장면 1 overview, 장면 2 pair-contract, 장면 3 orpo, 장면 4 evaluation
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/orpo. 장 층(chapter:alignment)의 "DPO" 칸에서 갈라진 곁가지다. 주인공 ‘응답 쌍’은 같은 질문의 chosen·rejected이고 숫자는 모두 글의 값(설명용 가정)이다.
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
  id: "flow-orpo",
  tag: "ORPO",
  question: "두 일을 한 번에 할까?",
  scenes: chain("응답 쌍", [
    ["개요", "모방과 분리를 한 번의 학습에 함께 둔다", "1절 · DPO 칸에서 갈라짐", "chosen·rejected", [["DPO", "쌍으로 바로"], ["ORPO", "모방도 함께"]], "**ORPO**는 **응답 쌍**으로 모방과 분리를 함께 한다", "13장 정렬 흐름의 DPO 칸에서 갈라진 글이다. 같은 응답 쌍을 쓰되 ORPO는 기준 정책 없이, chosen 모방과 rejected와의 분리를 한 번에 한다."],
    ["쌍 필요", "reference-free여도 쌍은 필요하다", "2절 · chosen과 rejected", "같은 질문의 두 답", [["두 신호", "모방과 odds"]], "**응답 쌍**에서 **두 신호**가 나온다", "ORPO의 한 예시에는 같은 질문의 chosen과 rejected가 모두 들어간다. 두 신호는 chosen 모방과 두 응답의 odds 비교다."],
    ["목적 함수", "odds 간격이 벌점이 되어 모방 항에 더해진다", "3절 · log odds 차이", "확률 0.20·0.10", [["합친 loss", "모방+λ 벌점"]], "**합친 loss** 하나로 두 일을 한다", "odds 비 2.25에 log를 씌운 차이가 벌점이 되고, 모방 항에 λ를 곱한 벌점을 더해 합친 loss가 된다(가정)."],
    ["평가", "아낀 비용과 품질을 함께 잰다", "4절 · 같은 조건에서 비교", "같은 base·pair", [["함께 측정", "메모리·품질"]], "reference forward가 없어도 **함께 측정**해야 한다", "memory와 step time뿐 아니라 chosen 품질, rejected 간격, 안전성 퇴보를 함께 측정해야 한다."],
  ], ZOOM),
};
