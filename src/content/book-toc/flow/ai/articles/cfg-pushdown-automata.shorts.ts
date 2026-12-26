// 장면 1 overview, 장면 2 regular-cfg-hierarchy, 장면 3 cfg-recursion, 장면 4 pda-stack, 장면 5 lr-glr-parsing, 장면 6 implementation-boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/cfg-pushdown-automata. 장 층(chapter:constrained-output)의 "문법" 칸에서 갈라진 곁가지다. 주인공은 글의 괄호 문자열 (())이다.
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "출력 형식"], origin: { x: 222, y: 25 } } as const;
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
  id: "flow-cfg-pda",
  tag: "CFG와 PDA",
  question: "몇 겹인지 셀까?",
  scenes: chain("괄호 (())", [
    ["개요", "열린 괄호가 몇 겹인지 상한이 없다", "1절 · 문법 칸에서 갈라짐", "두 겹 괄호", [["문법", "다음 기호"], ["유한 상태", "번호가 유한"]], "**괄호 (())** 같은 중첩이 끝없이 깊어지면 **유한 상태**로 못 센다", "14장 출력 형식 흐름의 문법 칸에서 갈라진 글이다. 문법이 다음 기호를 정하려면 괄호 (())처럼 열린 깊이를 기억해야 하는데, 유한 상태의 번호는 정해져 있다."],
    ["정규언어", "정규표현식은 짝 맞추기를 못 한다", "2절 · 진부분집합", "짝이 맞아야 함", [["정규언어", "a*b*"]], "**정규언어**보다 문법이 더 넓다", "a*b* 같은 정규언어는 유한 상태로 판정되지만, 괄호 (())는 짝을 맞추는 재귀가 필요하다."],
    ["CFG", "규칙이 자기를 다시 불러 중첩을 만든다", "3절 · S → ( S ) | ε", "S에서 유도", [["CFG", "S→(S)|ε"]], "**CFG**의 재귀가 **괄호 (())**를 만든다", "CFG는 nonterminal 하나를 문맥과 상관없이 펼친다. S → ( S )를 두 번 쓰고 ε를 고르면 괄호 (())이 된다."],
    ["PDA", "스택에 쌓아 닫을 의무를 기억한다", "4절 · push와 pop", "깊이 0→2→0", [["PDA", "stack으로 판정"]], "**PDA**의 stack이 깊이를 대신한다", "PDA는 유한 상태에 stack을 더한다. 괄호 (())를 읽는 동안 깊이가 0에서 2까지 올랐다가 0으로 돌아오면 accept한다."],
    ["LR·GLR", "다음 규칙을 고르는 방식이 둘이다", "5절 · 하나의 stack과 여러 stack", "토큰을 읽음", [["LR·GLR", "lookahead와 fork"]], "**LR·GLR**은 PDA의 선택을 구현한다", "LR은 lookahead로 action을 하나 골라 stack 하나를 쓰고, GLR은 충돌하면 stack을 fork한다."],
    ["구현", "실제 parser는 괄호 말고도 더 든다", "6절 · 상태 기계", "JSON이면 더 복잡", [["구현 상태", "escape·key 등"]], "**구현 상태**는 괄호 깊이보다 많다", "JSON parser는 괄호 (())의 깊이 말고도 escape, number, comma, object key를 구현 상태로 추적한다."],
  ], ZOOM),
};
