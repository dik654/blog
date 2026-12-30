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
    ["되는 것", "a가 끝난 뒤 b만 나오는지는 유한 상태로 가릴 수 있다", "a와 b의 개수는 달라도 된다", "다른 문자열도", [["a*b*", "상태만으로 판정"], ["유한 상태", "번호가 유한"]], "**유한 상태**만으로도 a*b*에 속하는지 판정한다", "a*b*에서는 a와 b가 각각 0번 이상 나올 수 있다. b를 한 번이라도 읽은 뒤에 a가 나오는지만 확인하면 된다. 두 글자의 개수는 맞추지 않아도 된다."],
    ["안 되는 것", "깊이에 상한이 없는 괄호는 열린 수를 기억해야 한다", "유한 상태의 한계", "두 겹 괄호", [["짝 맞추기", "깊이를 세기"]], "열린 수에 제한이 없는 **짝 맞추기**는 유한 상태만으로 해결할 수 없다", "문자열 (()) 하나는 유한 상태로 확인할 수 있다. 문제는 깊이에 상한이 없는 짝 맞추기다. 여는 괄호가 아무리 많아도 나중에 정확히 그만큼 닫혔는지 알아야 한다."],
    ["계층", "모든 정규언어를 문맥 자유 문법으로 나타낼 수 있다", "Chomsky hierarchy", "깊이 제한 없음", [["포함 관계", "정규 ⊂ 문맥 자유"]], "정규언어와 문맥 자유 언어의 **포함 관계**는 한 방향이다", "문맥 자유 문법(CFG)으로 정규언어를 모두 표현할 수 있다. 여는 괄호를 몇 개든 쓴 뒤 그만큼 닫는 언어도 표현할 수 있다. 이 언어는 정규언어가 아니므로 포함 관계가 한쪽으로만 성립한다."],
  ]),
};

/* cfg-recursion */
export const CFG_RECURSION: ShortExplainerSpec = {
  id: "cfg-recursion",
  tag: "3절 재귀",
  question: "어떻게 겹칠까?",
  scenes: chain("문자열 (())", [
    ["규칙", "앞뒤 문맥에 상관없이 기호 S 하나를 바꾼다", "production", "S에서 시작", [["production", "S→(S)|ε"], ["S", "시작 기호"]], "**production**은 S를 (S)나 빈 문자열 ε로 바꾸는 규칙이다", "문자열 (())를 만드는 규칙을 보자. 생성 규칙(production) S → (S) | ε에서 왼쪽은 비단말 기호 S 하나다. S가 어디에 있든 오른쪽의 두 선택지 가운데 하나로 바꿀 수 있다."],
    ["되부름", "규칙이 서로를 다시 부른다", "value와 array", "S 안에 S", [["서로 되부름", "value↔array"]], "**서로 되부름**이 중첩을 만든다", "앞의 괄호 예는 S가 다시 S를 부른다. 배열 문법에서는 값 자리에 배열을 넣을 수 있고 그 배열 안에 다시 값 자리가 있다. 이런 서로 되부름으로도 중첩을 표현한다."],
    ["예", "배열 속 배열도 표현한다", "[[0],1]", "두 번 펼침", [["유도 예", "[[0],1]"]], "두 **유도 예**는 다른 기호를 쓰지만 모두 규칙을 반복해 중첩을 만든다", "배열 문법에서 바깥 배열의 첫 값에 [0]을 넣고 둘째 값에 1을 넣으면 [[0],1]이 된다. 괄호 문법의 유도 예는 S → (S) → ((S)) → (())다. 각각의 문법에서 규칙을 반복하는 횟수에 따라 깊이가 달라진다."],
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
