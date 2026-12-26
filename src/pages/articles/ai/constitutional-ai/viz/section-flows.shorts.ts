import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/constitutional-ai의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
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

/* constitution */
export const CAI_RULE: ShortExplainerSpec = {
  id: "cai-rule",
  tag: "2절 원칙",
  question: "무엇을 적어 둘까?",
  scenes: chain("의학 초안", [
    ["조건", "언제 검사할지 먼저 정한다", "trigger", "확정적 진단", [["trigger", "검사 조건"], ["원칙 한 줄", "꾸미지 말 것"]], "**trigger**가 넓으면 과잉 거절이 된다", "의학 초안에 확신을 표현한 문장이 있으면 검사한다는 조건이 trigger다."],
    ["원칙", "허용과 금지를 자연어로 적는다", "principle과 priority", "원칙을 적용", [["우선순위", "충돌할 때"]], "원칙이 부딪히면 **우선순위**를 본다", "의학 초안에 적용할 원칙과, 두 원칙이 부딪힐 때의 우선순위를 적는다."],
    ["예시", "사례로 판정자를 맞춘다", "허용·위반·경계", "세 slice", [["예시", "calibration"]], "**예시**가 있어야 판정을 맞출 수 있다", "정상 경고, 과잉 거절, 위험 지시의 예시로 evaluator를 맞춘 뒤 의학 초안을 판정한다."],
  ]),
};

/* evaluation */
export const CAI_EVAL: ShortExplainerSpec = {
  id: "cai-eval",
  tag: "4절 책임",
  question: "무엇이 남을까?",
  scenes: chain("의학 초안", [
    ["절감", "label을 사람이 다 만들지 않는다", "RLAIF의 이점", "AI가 label", [["줄어드는 것", "label 비용"], ["AI judge", "비교를 만듦"]], "**줄어드는 것**은 label 비용의 일부다", "의학 초안의 비교를 AI가 만들면 사람 label 비용이 줄어든다."],
    ["책임", "원칙과 judge는 사람이 책임진다", "자동화 밖", "원칙 검토", [["남는 것", "원칙·release"]], "**남는 것**은 원칙 작성과 최종 판단이다", "constitution 작성, 충돌 처리, red-team case, release 판단은 남는 것이다."],
    ["빈틈", "점수만 함께 오르는지 본다", "shared blind spot", "말투가 닮음", [["독립 audit", "다른 judge"]], "**독립 audit**으로 함께 가진 빈틈을 찾는다", "policy와 judge가 같은 말투를 좋아할 수 있으니 의학 초안을 다른 judge와 사람이 다시 보는 독립 audit을 둔다."],
  ]),
};
