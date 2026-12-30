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

/** 각 절의 입력에서 시작한다. 편집 중 오류와 생성 중 후보 검사는 별도의 예다. */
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
  id: "flow-incremental",
  tag: "Tree-sitter",
  question: "고친 곳만 다시 볼까?",
  scenes: chain("코드 한 줄", [
    ["개요", "이미 쓴 코드에서 구문 트리를 만든다", "1절 · 문법으로 코드의 구조를 읽는다", "const x = {a: 1}", [["문법", "객체의 키와 값"], ["구문 트리", "코드의 구조"]], "**코드 한 줄**에서 키 a와 값 1이 어떻게 묶이는지 찾는다", "앞의 예에서는 문법으로 다음 기호를 제한했다. 이번에는 문법으로 이미 쓴 코드 한 줄을 분석한다. Tree-sitter는 코드에서 객체와 그 안의 키와 값을 찾아 구문 트리를 만든다."],
    ["token", "문자 16개를 토큰 8개로 묶는다", "2절 · 단어와 기호의 경계", "const x = {a: 1}", [["어휘 분석기", "상태를 바꿔 읽기"], ["토큰 8개", "공백은 건너뜀"]], "**어휘 분석기**는 const 다섯 글자를 토큰 하나로 묶는다", "코드 한 줄의 16글자에서 공백을 건너뛰면 const, x, =, {, a, :, 1, }로 나뉜다. 이 예의 어휘 분석기는 키워드와 식별자를 구별한다. 2절의 첫 그림은 두 패턴을 예로 든다."],
    ["CST·AST", "같은 식을 두 종류의 트리로 읽는다", "3절 · 식으로 바꿔 비교한다", "1 + 2 * 3", [["문법 규칙", "덧셈과 곱셈"], ["CST", "구문 트리와 위치"]], "편집기에서 원문 위치를 다시 찾을 때 **CST**를 쓴다", "이번 코드 한 줄은 1 + 2 * 3이다. 구체 구문 트리(CST)는 문법의 구조와 원문 위치를 남긴다. 추상 구문 트리(AST)는 +(1, *(2, 3))처럼 연산자와 피연산자의 관계를 보여 준다."],
    ["편집", "숫자 1을 10으로 바꾸면 구간 끝이 한 칸 늘어난다", "4절 · 첫 코드로 돌아간다", "1을 10으로", [["구간 수정", "[14,15)→[14,16)"], ["재사용 후보", "13개 중 7개"]], "숫자와 그 위 다섯 노드를 다시 살피고 남은 일곱 개를 **재사용 후보**로 본다", "코드 한 줄에서 1을 10으로 고친 위치를 옛 트리에 반영한다. 이 그림의 노드 13개 중 숫자 하나와 조상 다섯 개를 다시 살펴본다. 나머지 일곱 개는 재사용 후보다. 닫는 중괄호의 위치는 한 칸 뒤로 밀린다."],
    ["오류", "예시 파일에서 첫 줄만 쓰다 말았다", "5절 · 두 줄짜리 파일로 바꾼다", "첫 줄 끝은 {\"a\":", [["오류 표시", "깨진 구간"], ["둘째 줄", "const y = 2"]], "첫 줄에 **오류 표시**를 남겨도 둘째 줄은 분석할 수 있다", "이번에는 편집 중인 파일의 첫 줄이 객체의 키와 콜론에서 끊겨 있다. 이 예에서 파서는 깨진 구간을 ERROR 노드로 표시하고 온전한 둘째 줄의 구조를 남긴다."],
    ["decoder", "이미 쓴 코드를 분석할까, 다음 토큰을 고를까?", "6절 · 구문 트리와 토큰 마스크", "생성 중인 접두사", [["문법 검사기", "후보 검사"], ["토큰 마스크", "허용한 번호"]], "생성 중에는 **토큰 마스크**로 후보를 제한한다", "Tree-sitter는 이미 쓴 코드 한 줄의 구조를 분석한다. 생성 중인 접두사를 받은 문법 검사기는 다음에 쓸 토큰을 제한하는 토큰 마스크를 만든다."],
  ], ZOOM),
};
