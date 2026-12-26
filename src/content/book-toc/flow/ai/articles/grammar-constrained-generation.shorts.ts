// 장면 1 overview, 장면 2 string-language, 장면 3 derivation, 장면 4 grammar-constrained-decoding,
// 장면 5 structured-decoding-taxonomy, 장면 6 xgrammar, 장면 7 next
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const zoom = { path: ["1권 이론", "출력 형식", "문법"], origin: { x: 222, y: 25 } } as const;
const input = (role: string): ShortNode => ({ id: "input", label: "쓴 글자", role, x: C[0], y: R[0], tone: "accent" });
const rule = (label: string, role: string): ShortNode => ({ id: "rule", label, role, x: C[1], y: R[0] });
const path = { from: "input", to: "rule" } as const;
const travel = { ...path, kind: "request" } as const;
const prefix = input("접두사 [0");
const allowed = { id: "allow", label: "허용 문자", role: "] 또는 쉼표", x: C[1], y: R[1], tone: "store" } as const;
const descend = { from: "rule", to: "allow" } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-array-grammar",
  tag: "14.1 문법",
  question: "모델이 [0까지 썼다면 다음에 어떤 기호를 고를 수 있을까?",
  scenes: [
    {
      label: "기호",
      title: "같은 기호도 순서를 바꾸면 결과가 달라진다",
      subtitle: "두 대괄호와 0, 1, 쉼표를 쓴다.",
      diagram: {
        nodes: [input("배열의 시작 [0"), rule("문법", "] 또는 쉼표")],
        edges: [path], pulses: [travel], highlight: ["input"], zoom,
        marks: [
          { x: 144, y: 93, anchor: "middle", text: "쓸 기호     [    ]    0    1    ," },
          { x: 144, y: 124, anchor: "middle", text: "[    →    [0    →    [0]", tone: "accent" },
          { x: 144, y: 156, anchor: "middle", text: "기호 3개를 이은 문자열" },
        ],
      },
      takeaway: "기호를 순서대로 이으면 **문자열**이 된다.",
      narration: "쓴 글자는 배열의 시작 [0이다. 문법에 따라 닫는 괄호나 쉼표가 올 수 있다. 닫는 괄호를 이으면 길이가 3인 문자열 [0]이 된다.",
      mentions: ["쓴 글자", "문자열", "문법", "[0]"],
    },
    {
      label: "통과와 거부",
      title: "잘못된 기호를 하나라도 만나면 거부한다",
      subtitle: "배열의 각 원소는 한 자리 숫자다.",
      diagram: {
        nodes: [input("[0] · ][ · [01"), rule("문법", "배열 규칙"),
          { id: "fail", label: "거부", role: "][ · [01", x: C[0], y: R[1], tone: "warn" },
          { ...allowed, label: "통과", role: "[0] ∈ L" }],
        edges: [path, descend, { from: "input", to: "fail", dashed: true }],
        pulses: [{ ...descend, kind: "request" }], highlight: ["fail", "allow"], zoom,
        marks: [
          { x: 144, y: 158, anchor: "middle", text: "][  →  맨 앞에서 닫음" },
          { x: 144, y: 183, anchor: "middle", text: "[01  →  0 뒤에 바로 1" },
        ],
      },
      takeaway: "세 예시 중 **[0]**만 배열 규칙을 통과한다.",
      narration: "][는 첫 기호부터 닫으므로 거부한다. [01은 0과 1 사이에 쉼표가 없다. 문법을 통과한 [0]은 허용한 집합 L에 속한다.",
      mentions: ["거부", "통과", "배열 규칙", "[0]"],
    },
    {
      label: "유도",
      title: "이번에는 규칙으로 [0]을 만든다",
      subtitle: "array를 펼치면 가운데에 바꿀 자리가 남는다.",
      diagram: {
        nodes: [input("시작 기호 S"), rule("배열", "array"),
          { ...allowed, label: "값 자리", role: "[ value ]" },
          { id: "output", label: "완성", role: "[0]", x: C[0], y: R[1], tone: "accent" }],
        edges: [path, descend, { from: "allow", to: "output" }],
        pulses: [{ from: "allow", to: "output", kind: "request" }], highlight: ["output"], zoom,
        marks: [{ x: 144, y: 165, anchor: "middle", text: "value → 0" }],
      },
      takeaway: "값 자리를 **0**으로 바꾸면 [0]이 완성된다.",
      narration: "시작 기호 S를 배열을 뜻하는 array로 바꾸고 양쪽에 괄호를 놓는다. 가운데 값 자리에 있던 value를 0으로 바꾸면 문자열 [0]이 완성된다.",
      mentions: ["시작 기호 S", "배열", "값 자리", "완성", "[0]"],
    },
    {
      label: "다음 기호",
      title: "0 다음에는 무엇을 쓸 수 있을까?",
      subtitle: "지금까지 쓴 [0에서 후보 다섯 개를 검사한다.",
      diagram: {
        nodes: [prefix, rule("문법", "다음 기호 검사"), allowed,
          { id: "fail", label: "거부", role: "1   [   0", x: C[0], y: R[1], tone: "warn" }],
        edges: [path, descend, { from: "input", to: "fail", dashed: true }],
        pulses: [{ ...descend, kind: "request" }], highlight: ["allow", "fail"], zoom,
        marks: [
          { x: 144, y: 158, anchor: "middle", text: "후보 5개 → 허용 2개" },
          { x: 144, y: 186, anchor: "middle", text: "[0] 배열 완성  ·  [0, 계속" },
        ],
      },
      takeaway: "**허용 문자**는 닫는 괄호와 쉼표뿐이다.",
      narration: "접두사 [0 뒤에 1을 붙이면 문법에 어긋난다. 여는 괄호와 0도 거부한다. 허용 문자 둘 가운데 닫는 괄호를 고르면 배열을 닫고, 쉼표를 고르면 다음 값으로 이어진다.",
      mentions: ["접두사", "문법", "거부", "허용 문자", "쉼표"],
    },
    {
      label: "중첩",
      title: "배열 안에 배열을 넣을 때 달라지는 규칙",
      subtitle: "값 자리에 같은 배열 규칙을 다시 적용한다.",
      diagram: {
        nodes: [input("[0]"), rule("값 자리", "[ value ]"),
          { ...allowed, label: "배열", role: "value → array" },
          { id: "output", label: "중첩", role: "[[0]]", x: C[0], y: R[1], tone: "accent" }],
        edges: [path, descend, { from: "allow", to: "output" }],
        pulses: [{ from: "allow", to: "output", kind: "request" }], highlight: ["output"], zoom,
        marks: [
          { x: 144, y: 162, anchor: "middle", text: "정규표현식  ·  유한 상태" },
          { x: 144, y: 187, anchor: "middle", text: "CFG  ·  깊이 제한 없이 재귀" },
          { x: 144, y: 212, anchor: "middle", text: "JSON 스키마  ·  조건을 문법으로" },
        ],
      },
      takeaway: "**CFG**로 값 자리에 배열이 다시 오는 중첩을 표현한다.",
      narration: "한 자리 숫자만 넣는 패턴은 정규표현식으로 충분하다. 값 자리에 배열이 반복되면 CFG의 재귀 규칙으로 중첩을 표현한다. JSON 스키마에서 지원하는 조건도 문법으로 옮길 수 있다.",
      mentions: ["배열", "값 자리", "정규표현식", "CFG", "중첩", "JSON 스키마"],
    },
    {
      label: "미리 검사",
      title: "XGrammar가 같은 검사를 줄이는 법",
      subtitle: "어휘에 토큰이 40개 있다고 가정한다.",
      diagram: {
        nodes: [prefix, rule("XGrammar", "스택 맨 위"),
          { ...allowed, label: "미리 판정", role: "36칸" },
          { id: "check", label: "다시 검사", role: "4칸", x: C[0], y: R[1], tone: "accent" }],
        edges: [path, descend, { from: "input", to: "check" }],
        pulses: [travel], highlight: ["allow", "check"], zoom,
        marks: [
          { x: 144, y: 160, anchor: "middle", text: "40칸 중 4칸만 다시 검사" },
          { x: 144, y: 186, anchor: "middle", text: "검사량 예시(가정)" },
        ],
      },
      takeaway: "**스택 맨 위**만으로 판정할 수 있는 결과를 저장한다.",
      narration: "XGrammar는 스택 맨 위의 위치에 따라 미리 판정해 둔 결과를 꺼낸다. 그림에서는 40칸 중 36칸을 이렇게 처리하고 아래까지 봐야 하는 4칸만 다시 검사한다(가정).",
      mentions: ["XGrammar", "스택 맨 위", "미리 판정", "다시 검사", "4칸"],
    },
    {
      label: "토큰으로",
      title: "접두사와 허용 문자가 다음 검사의 출발점이다",
      subtitle: "한 토큰에 기호가 여러 개라면 끝까지 읽어야 한다.",
      diagram: {
        nodes: [prefix, rule("문법", "다음 기호 검사"), allowed,
          { id: "token", label: "토큰 마스크", role: "끝까지 확인", x: C[0], y: R[1], tone: "accent" }],
        edges: [path, descend, { from: "allow", to: "token" }],
        pulses: [{ from: "allow", to: "token", kind: "request" }], highlight: ["token"], zoom,
        marks: [
          { x: 144, y: 158, anchor: "middle", text: "[0]   →   배열 완성" },
          { x: 144, y: 185, anchor: "middle", text: "[0,   →   다음 값 필요" },
        ],
      },
      takeaway: "**토큰 마스크**를 만들려면 첫 문자 뒤까지 확인해야 한다.",
      narration: "현재 접두사 [0과 허용 문자 두 개를 다음 검사에 넘긴다. 닫는 괄호를 붙이면 배열이 완성되고 쉼표 뒤에는 값이 필요하다. 토큰 마스크는 토큰 전체를 이 규칙에 비춰 만든다.",
      mentions: ["접두사", "허용 문자", "배열", "완성", "토큰 마스크"],
    },
  ],
};
