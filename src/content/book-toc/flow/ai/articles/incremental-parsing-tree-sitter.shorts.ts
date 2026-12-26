// 장면 1 overview, 장면 2 lexer-fsm-foundation, 장면 3 parse-tree-cst-ast, 장면 4 incremental-update, 장면 5 error-recovery, 장면 6 decoder-boundary
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/incremental-parsing-tree-sitter. 장 층(chapter:constrained-output)의 "문법" 칸에서 갈라진 곁가지다. 주인공은 글의 코드 const x = {a: 1} 한 줄이다.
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
  id: "flow-incremental",
  tag: "Tree-sitter",
  question: "고친 곳만 다시 볼까?",
  scenes: chain("코드 한 줄", [
    ["개요", "이미 쓴 코드를 tree로 바꾼다", "1절 · 문법 칸에서 갈라짐", "const x 한 줄", [["문법", "다음 기호"], ["syntax tree", "source의 구조"]], "**코드 한 줄**이 **syntax tree**가 된다", "14장 출력 형식 흐름의 문법 칸에서 갈라진 글이다. 거기서는 문법이 다음 기호를 정했지만, 여기서는 같은 문법으로 이미 쓴 코드 한 줄을 syntax tree로 바꾼다."],
    ["token", "문자를 token 여덟 개로 묶는다", "2절 · DFA와 NFA", "16글자", [["lexer", "token 8개"]], "**lexer**가 **코드 한 줄**을 token으로 끊는다", "lexer는 state 전이로 코드 한 줄의 16글자를 token 8개로 묶는다. 두 패턴만 그린 가정이다."],
    ["CST·AST", "CST는 괄호까지 남기고 AST는 지운다", "3절 · 1 + 2 * 3", "원문 위치 필요", [["CST", "원문 그대로"]], "**CST**가 원문 위치를 지킨다", "편집기는 원문 위치를 다시 가리켜야 하므로 코드 한 줄의 CST를 유지한다. 식 1 + 2 * 3은 AST라면 연산자와 피연산자만 남는다."],
    ["편집", "바뀐 곳과 그 조상을 다시 본다", "4절 · 1을 10으로", "1을 10으로", [["재사용", "옛 subtree"]], "**재사용**하면 전체를 다시 읽지 않는다", "코드 한 줄에서 1을 10으로 바꾸면 바뀐 숫자와 조상을 합친 여섯 node를 다시 보고 나머지는 재사용 후보가 된다."],
    ["오류", "깨진 구간만 ERROR로 감싼다", "5절 · 입력 중인 source", "{\"a\": 에서 끊김", [["ERROR node", "부분 tree"]], "**ERROR node**로 나머지를 살린다", "코드가 {\"a\": 에서 끊겨도 그 구간만 ERROR node로 두고 뒤를 계속 parsing한다."],
    ["decoder", "같은 문법이어도 입출력이 다르다", "6절 · mask와 tree", "이미 쓴 코드", [["decoder", "다음 token mask"]], "**decoder**는 아직 쓰지 않은 token을 막는다", "Tree-sitter는 코드 한 줄을 받아 tree를 주고, decoder matcher는 prefix를 받아 다음 token mask를 준다."],
  ], ZOOM),
};
