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

/** 같은 괄호를 인식하는 방법을 비교한다. 정규언어 예시를 문맥 자유 문법의 입력으로 넘기지 않는다. */
function chain(protagonist: string, scenes: readonly Scene[], zoom?: ShortDiagram["zoom"]) {
  return scenes.map(([label, title, subtitle, role, boxes, takeaway, narration]) => {
    const nodes: ShortNode[] = [{ id: "n0", label: protagonist, role, x: C[0], y: R[0], tone: "base" }];
    boxes.forEach(([boxLabel, boxRole], i) => {
      nodes.push({ id: `n${i + 1}`, label: boxLabel, role: boxRole, x: SLOTS[i][0], y: SLOTS[i][1], tone: i === boxes.length - 1 ? "accent" : "base" });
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
  question: "괄호의 깊이에 제한이 없다면 무엇을 기억해야 할까?",
  scenes: chain("괄호 (())", [
    ["개요", "열린 괄호가 몇 개 남았는지 기억한다", "1절 · 문법 칸에서 갈라짐", "두 겹 괄호", [["짝짓기 규칙", "다음 기호"], ["유한 상태", "번호가 유한"]], "**괄호 (())**의 깊이는 2다. 깊이에 상한이 없으면 유한 상태만으로는 부족하다", "괄호 (())를 왼쪽부터 읽으면 아직 닫지 않은 괄호의 수가 0에서 1, 2, 1, 0으로 바뀐다. 최대 깊이가 정해져 있으면 각 깊이에 상태를 하나씩 배정할 수 있다. 깊이에 제한이 없다면 유한 상태만으로는 모든 경우를 구별할 수 없다."],
    ["정규언어", "한 문자열을 확인하는 것과 깊이 제한 없이 짝을 맞추는 일은 다르다", "2절 · 유한 상태가 기억할 수 있는 범위", "고정된 문자열", [["유한 상태", "한 예는 인식"], ["정규언어", "다른 예 a*b*"]], "**정규언어**에는 깊이 제한 없이 괄호 짝을 맞춰야 하는 언어가 포함되지 않는다", "괄호 (()) 한 가지만 알아보는 일은 유한 상태로 충분하다. a*b*처럼 a가 끝난 뒤 b만 나오는 정규언어도 마찬가지다. 하지만 여는 괄호가 몇 개든 그만큼 닫아야 한다면 열린 수를 기억해야 한다."],
    ["CFG", "규칙이 자기를 다시 불러 중첩을 만든다", "3절 · S → ( S ) | ε", "만들 문자열", [["CFG", "S→(S)|ε"], ["전개", "(S)→((S))→(())"]], "**CFG**의 재귀가 **괄호 (())**를 만든다", "문맥 자유 문법(CFG)에서는 앞뒤에 무엇이 있든 기호 S 하나를 규칙에 따라 바꾼다. S에서 시작해 (S), ((S)) 순으로 펼치고 마지막 S를 빈 문자열 ε로 바꾸면 괄호 (())가 된다."],
    ["PDA", "열린 깊이를 세는 법과 문법 기호를 쌓는 법을 비교한다", "4절 · push와 pop", "깊이 0→2→0", [["PDA", "스택으로 판정"], ["통과 조건", "입력과 스택이 빔"]], "**PDA**의 이 예에서는 스택과 입력이 함께 비어야 통과한다", "괄호 (())에서 열린 수를 세면 최대 깊이는 2다. 이번에는 PDA의 스택에 문법 기호를 쌓아 보자. 시작 기호 S를 펼쳐 남은 입력과 맞춰 간다. 처음부터 빈 문자열 ε를 고르면 스택은 비어도 입력이 남아 실패한다."],
    ["LR·GLR", "다음 동작이 여러 개일 때 어떻게 할까?", "5절 · 하나의 스택과 여러 스택", "토큰을 읽음", [["다음 기호", "동작 선택"], ["LR·GLR", "충돌 처리 비교"]], "**LR·GLR**을 비교할 때는 다음 동작이 하나로 정해지는지 본다", "LR은 현재 상태와 다음 기호를 보고 동작 하나를 고른다. GLR은 가능한 동작이 충돌하면 스택을 나눠 여러 가능성을 따라간다."],
    ["구현", "JSON을 읽으려면 괄호 깊이 외에 무엇을 기억해야 할까?", "6절 · 상태 기계", "깊이만 추적", [["구현 상태", "다른 예 JSON"], ["문자열 안", "이스케이프 확인"]], "JSON의 **구현 상태**에는 문자열을 어디까지 읽었는지도 들어간다", "괄호 (()) 예에서는 열린 깊이를 셌다. JSON을 읽을 때는 문자열 안에서 이스케이프 문자를 만났는지, 숫자를 읽는 중인지, 쉼표나 객체의 키가 올 차례인지도 구현 상태에 담아야 한다."],
  ], ZOOM),
};
