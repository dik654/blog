// 장면 1 overview, 장면 2 constitution, 장면 3 constitutional-ai, 장면 4 evaluation
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/constitutional-ai. 장 층(chapter:alignment)의 "응답 쌍" 칸에서 갈라진 곁가지다(비교를 누가 만드는가). 주인공은 근거 없는 의학 답변 초안 하나다.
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
  id: "flow-constitution",
  tag: "Constitution",
  question: "비교는 누가 만들까?",
  scenes: chain("의학 초안", [
    ["개요", "사람 대신 원칙이 초안을 따지게 한다", "1절 · 응답 쌍 칸에서 갈라짐", "근거 없는 답", [["응답 쌍", "사람의 비교"], ["원칙 한 개", "꾸미지 말 것"]], "**원칙 한 개**를 **의학 초안**에 적용한다", "13장 정렬 흐름의 응답 쌍 칸에서 갈라진 글이다. 거기서는 사람이 비교를 남긴다. 여기서는 원칙 한 개가 의학 초안의 위반을 찾고 비교를 만드는 기준이 된다."],
    ["원칙", "원칙 한 항목에는 네 부분이 있다", "2절 · 검사 조건과 순서", "검사 대상", [["네 부분", "조건·우선순위"]], "원칙의 **네 부분**이 있어야 되풀이해 판정한다", "trigger, 원칙, 우선순위, 예시의 네 부분으로 의학 초안을 판정한다. 목록만 있다고 일관성이 생기지는 않는다."],
    ["두 국면", "고친 답으로 배우고 AI 선호로 RL을 한다", "3절 · SL-CAI와 RL-CAI", "고쳐 씀", [["AI 선호", "두 응답 중 선택"]], "고친 초안과 **AI 선호**가 두 국면을 잇는다", "의학 초안을 critique와 revise로 고쳐 지도학습하고, 다음에는 AI 선호로 reward model을 만들어 RL을 한다."],
    ["책임", "자동화해도 사람의 책임은 남는다", "4절 · judge의 blind spot", "나온 결과", [["사람 감사", "원칙과 judge"]], "**사람 감사**가 judge의 빈틈을 본다", "원칙 작성과 충돌 순서, judge calibration, release 판단은 사람 감사가 맡는다. 의학 초안 같은 예외 사례도 따로 본다."],
  ], ZOOM),
};
