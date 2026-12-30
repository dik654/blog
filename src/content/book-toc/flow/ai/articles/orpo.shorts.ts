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
  question: "선택 답을 모방하면서 두 답 사이의 차이를 어떻게 벌릴까?",
  scenes: chain("응답 쌍", [
    ["개요", "같은 질문에 나온 두 답으로 모방과 선호를 함께 학습한다", "1절 · DPO 칸에서 갈라짐", "선택 답·비선택 답", [["답 비교", "같은 질문"], ["ORPO", "모방도 함께"]], "**ORPO**는 **응답 쌍**으로 모방과 분리를 함께 한다", "DPO와 ORPO는 모두 같은 질문에 나온 응답 쌍을 쓴다. ORPO는 기준 정책 없이 선택 답을 따라 하는 학습과 두 답의 차이를 벌리는 학습을 함께 한다."],
    ["쌍 필요", "별도 기준 정책을 두지 않아도 응답 쌍은 필요하다", "2절 · 모방에는 선택 답을 쓰고 비교에는 두 답을 쓴다", "같은 질문의 두 답", [["두 신호", "모방과 오즈 비교"]], "**응답 쌍**에서 **두 신호**가 나온다", "한 질문에 대해 선택한 답과 선택하지 않은 답을 모은다. ORPO는 이 응답 쌍에서 두 신호를 얻는다. 선택 답을 얼마나 잘 따라 하는지, 두 답의 오즈가 얼마나 벌어졌는지다. 오즈는 그 답이 나올 확률을 다른 답이 나올 확률의 합으로 나눈 값이다."],
    ["목적 함수", "오즈 비가 2.25이면 모방 손실에 더할 벌점은 약 0.368이다", "3절 · 벌점에 λ를 곱한 뒤 모방 손실에 더한다", "확률 0.20·0.10", [["전체 손실", "모방+λ×벌점"]], "λ=0.1이라면 **전체 손실**은 약 1.646이다", "선택 답의 확률은 0.20, 비선택 답의 확률은 0.10으로 가정한다. 두 오즈는 1/4과 1/9이다. 비율 2.25에 자연로그를 취한 간격 Δ는 약 0.811이고, 벌점 −ln σ(Δ)는 약 0.368이다. 전체 손실은 모방 손실 −ln 0.20에 λ를 곱한 벌점을 더해 구한다."],
    ["평가", "아낀 비용과 품질을 함께 잰다", "4절 · 같은 조건에서 비교", "같은 모델과 자료", [["함께 측정", "메모리·품질"]], "기준 정책을 생략해도 비용과 응답 품질을 **함께 측정**한다", "같은 출발 모델과 응답 쌍을 쓰고 학습할 토큰 수를 맞춘다. 메모리와 한 단계에 걸리는 시간, 선택 답의 품질과 두 답의 간격을 함께 측정한다. 안전성도 따로 점검한다."],
  ], ZOOM),
};
