import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** ai/cfg-pushdown-automata의 절 머리 흐름 그림. 절 안의 기존 그림이 절 전체를 보이지 않는 절에만 둔다. */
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

/* regular-cfg-hierarchy */
export const CFG_REGULAR: ShortExplainerSpec = {
  id: "cfg-regular",
  tag: "2절 계층",
  question: "어디까지 될까?",
  scenes: chain("문자열 (())", [
    ["되는 것", "a*b*는 유한 상태로 판정한다", "개수를 안 맞춤", "다른 문자열도", [["a*b*", "상태만으로 판정"], ["유한 상태", "번호가 유한"]], "**a*b***는 개수를 맞출 필요가 없다", "a*b*는 a 뒤에 b만 오면 되므로 상태만으로 판정한다."],
    ["안 되는 것", "짝 맞추기는 상한 없는 깊이를 센다", "유한 상태의 한계", "두 겹 괄호", [["짝 맞추기", "깊이를 세기"]], "**짝 맞추기**는 정규표현식 밖이다", "문자열 (())처럼 열린 만큼 닫아야 하는 짝 맞추기는 깊이를 세야 한다."],
    ["계층", "정규언어는 CFG 언어의 일부다", "Chomsky hierarchy", "CFG가 필요", [["포함 관계", "정규 ⊂ CFG"]], "**포함 관계**는 한 방향이다", "정규언어는 CFG가 만드는 언어의 진부분집합이라는 포함 관계다. 거꾸로는 성립하지 않는다."],
  ]),
};

/* cfg-recursion */
export const CFG_RECURSION: ShortExplainerSpec = {
  id: "cfg-recursion",
  tag: "3절 재귀",
  question: "어떻게 겹칠까?",
  scenes: chain("문자열 (())", [
    ["규칙", "왼쪽에는 nonterminal 하나가 온다", "production", "S에서 시작", [["production", "S→(S)|ε"], ["S", "시작 기호"]], "**production**의 왼쪽은 문맥과 무관하다", "S → ( S ) | ε라는 production 하나로 시작한다."],
    ["되부름", "규칙이 서로를 다시 부른다", "value와 array", "S 안에 S", [["서로 되부름", "value↔array"]], "**서로 되부름**이 중첩을 만든다", "value → array, array → [values]처럼 서로 되부름이 있으면 깊이를 정하지 않아도 된다."],
    ["예", "배열 속 배열도 표현한다", "[[0],1]", "두 번 펼침", [["유도 예", "[[0],1]"]], "**유도 예**는 깊이를 미리 정하지 않았다", "같은 규칙을 반복해 [[0],1] 같은 유도 예를 만든다. 문자열 (())도 같은 방식이다."],
  ]),
};

/* implementation-boundary */
export const CFG_IMPL: ShortExplainerSpec = {
  id: "cfg-impl",
  tag: "6절 구현",
  question: "무엇이 더 들까?",
  scenes: chain("문자열 (())", [
    ["원리", "PDA는 왜 stack이 필요한지 설명한다", "이론 모델", "원리의 예", [["PDA", "이론 모델"], ["stack", "깊이를 기억"]], "**PDA**는 구현 그 자체가 아니다", "문자열 (())을 판정하는 이유는 PDA가 설명한다."],
    ["추가 상태", "parser는 더 많은 상태를 든다", "JSON parser", "JSON이면", [["추가 상태", "escape·number"]], "**추가 상태**가 실제 parser를 키운다", "JSON parser는 괄호 깊이 말고도 escape와 number, comma, key를 추가 상태로 든다."],
    ["갱신", "바뀐 범위만 다시 parsing한다", "다음 글", "코드 편집", [["상태 기계", "다음 글"]], "**상태 기계**를 처음부터 돌리지 않는다", "LR·GLR의 상태 기계를 편집마다 처음부터 돌리지 않는 것이 다음 글의 tree-sitter다."],
  ]),
};
