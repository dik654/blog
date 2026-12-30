// 장면 1 overview, 장면 2 outside, 장면 3 case, 장면 4 picture, 장면 5 why, 장면 6 wave, 장면 7 trace,
// 장면 8 complex, 장면 9 divider, 장면 10 limits, 장면 11 handoff
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: circuits/steady-state-and-impedance(1권 2장 '시간과 신호'의 진폭과 위상).
 * 구체물은 5 V 최대 정현파가 1 kΩ·1 µF 회로를 지나 출력이 되는 한 장면이며, 숫자는 모두 글의 (가정) 값이다.
 */
type Box = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** 위 줄: 입력 → 회로, 둘째 줄 오른쪽: 출력. 장면의 새 상자 둘은 출력 옆과 그 아래에 놓는다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  input: string,
  circuit: string | null,
  output: string,
  extra: readonly Box[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  textOnly: readonly string[] = [],
) {
  const nodes: ShortNode[] = [{ id: "in", label: "입력 파형", role: input, x: C[0], y: R[0], tone: "accent" }];
  if (circuit) nodes.push({ id: "rc", label: "RC 회로", role: circuit, x: C[1], y: R[0] });
  nodes.push({ id: "out", label: "출력 파형", role: output, x: C[1], y: R[1] });
  const slots = [[C[0], R[1]], [C[0], R[2]]] as const;
  extra.forEach(([id, l, role, tone], i) => nodes.push({ id, label: l, role, x: slots[i][0], y: slots[i][1], tone: tone ?? "base" }));
  const edges = circuit ? [{ from: "in", to: "rc" }, { from: "rc", to: "out" }] : [{ from: "in", to: "out" }];
  if (extra.length) edges.push({ from: "out", to: extra[0][0] });
  if (extra.length > 1) edges.push({ from: extra[0][0], to: extra[1][0] });
  const last = extra.length ? extra[extra.length - 1][0] : "out";
  return { label, title, subtitle, diagram: { nodes, edges, highlight: [last] }, takeaway, narration, mentions, ...(textOnly.length ? { textOnly } : {}) };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "el-ssi-head",
  tag: "진폭과 위상",
  question: "출력은 얼마나 작고 늦나?",
  scenes: [
    scene("개요", "5 V를 넣었는데 3.54 V가 늦게 온다", "크기와 시각, 두 숫자", "최대 5 V", null, "3.54 V·늦음", [],
      "**출력 파형**은 작고 또 늦다",
      "입력 파형은 최대 5 V인데 출력 파형은 약 3.54 V까지만 올라오고 봉우리도 약 0.785 ms 늦다(가정).",
      ["입력 파형", "출력 파형"],
      // 0.785 ms 상자는 7절 장면에서 그린다. 첫 장면은 두 파형만 보인다.
      ["0.785 ms"]),
    scene("상자", "켠 직후가 지난 뒤 반복 부분을 본다", "2절 · 같은 속도로 비교", "일정한 반복", "잦아든 뒤", "크기·시각", [],
      "**RC 회로**의 처음 흔들림은 기다린다",
      "같은 입력 파형을 계속 넣고 처음 남은 전압의 영향이 줄어든 뒤, RC 회로가 내는 출력 파형의 크기와 도착 시각을 읽는다.",
      ["입력 파형", "RC 회로", "출력 파형"]),
    scene("사례", "한 왕복 6.28 ms, 출력은 3.54 V", "3절 · 속도만 바꾸는 작은 회로", "최대 5 V", "1 kΩ·1 µF", "3.54 V", [["p", "한 왕복", "6.28 ms"]],
      "**한 왕복**의 길이를 바꾸면 출력이 달라진다",
      "RC 회로는 저항 1 kΩ과 축전기 1 µF다(가정). 한 왕복이 약 6.28 ms면 출력 파형은 1/8주기 늦고, 열 배 느리면 약 4.98 V, 열 배 빠르면 약 0.50 V다.",
      ["RC 회로", "출력 파형", "한 왕복"]),
    scene("두 전압", "같은 전류인데 두 전압은 다른 때 커진다", "4절 · 저항과 축전기", "최대 5 V", "1 kΩ·1 µF", "축전기 양끝", [["vr", "저항 전압", "지금 전류"], ["vc", "축전기 전압", "쌓인 전하", "store"]],
      "**저항 전압**과 **축전기 전압**의 봉우리는 다르다",
      "저항 전압은 그 순간 전류에 비례하고 축전기 전압은 들어온 전하가 쌓인 상태를 따라서, 두 최대를 그대로 더하면 입력 파형과 맞지 않는다.",
      ["저항 전압", "축전기 전압", "입력 파형"]),
    scene("왜", "크기만 더하면 2000 Ω, 각도까지면 1414 Ω", "5절 · 시차를 잃는 계산", "최대 5 V", "1 kΩ·1 µF", "3.54 V", [["bad", "실수 덧셈", "2.5 mA", "warn"], ["good", "각도 포함", "3.54 mA"]],
      "**실수 덧셈**은 시차를 잃는다",
      "두 부품의 비를 실수 덧셈으로 이으면 전류가 2.5 mA가 되지만 각도 포함 계산의 올바른 값은 약 3.54 mA다.",
      ["실수 덧셈", "각도 포함"]),
    scene("이름", "3.54 V는 정상 상태의 최대 진폭이다", "6절 · 각주파수와 진폭", "1000 rad/s", "1 kΩ·1 µF", "진폭 3.54 V", [["tr", "과도 응답", "RC=1 ms", "muted"], ["ss", "정상 상태", "같은 빈도"]],
      "**과도 응답**이 사라진 **정상 상태**를 잰다",
      "입력 파형은 1000 rad/s, 곧 약 159 Hz다. 켠 직후의 과도 응답은 RC 1 ms에 따라 줄고, 남은 정상 상태의 출력 파형 높이가 최대 진폭 3.54 V다.",
      ["과도 응답", "정상 상태", "입력 파형", "출력 파형"]),
    scene("추적", "t=0에는 2.50 V, 0.785 ms 뒤에는 3.54 V", "7절 · 봉우리 따라가기", "t=0에 5 V", "1 kΩ·1 µF", "2.50 V", [["pk", "출력 봉우리", "3.54 V"], ["dt", "0.785 ms", "1/8주기"]],
      "**출력 봉우리**는 **0.785 ms** 뒤에 온다",
      "입력 파형이 t=0에 5 V일 때 출력 파형은 약 2.50 V이고, 0.785 ms 뒤 출력 봉우리에 닿는다. 다음 봉우리도 6.28 ms 주기로 같은 간격을 지킨다.",
      ["입력 파형", "출력 봉우리", "0.785 ms"]),
    scene("임피던스", "미분이 jω 곱셈이 되어 −j1000 Ω이 나온다", "8절 · 복소수의 쓸모", "1000 rad/s", "1 kΩ·1 µF", "곱셈으로", [["zr", "저항 Z", "1000 Ω"], ["zc", "축전기 Z", "−j1000 Ω"]],
      "**축전기 Z**는 크기와 각도를 함께 담는다",
      "저항 Z는 1000 Ω이라는 크기만 있고, 축전기 Z는 1/(jωC)=−j1000 Ω이라 −90° 방향을 가진다.",
      ["저항 Z", "축전기 Z"]),
    scene("분배", "합 길이 1414 Ω, 출력 몫은 0.707·−45°", "9절 · 전압 나누기", "최대 5 V", "1000−j1000", "3.54 V", [["sum", "직렬 합", "1414 Ω"], ["h", "출력 몫", "0.707·−45°"]],
      "**출력 몫**이 크기와 지연을 한번에 준다",
      "직렬 합 1000−j1000 Ω의 길이는 약 1414 Ω이고, 출력 몫 1/(1+j)은 크기 0.707, 각도 −45°라서 5 V가 3.54 V가 된다.",
      ["직렬 합", "출력 몫"]),
    scene("범위", "느리면 4.98 V, 빠르면 0.50 V", "10절 · 한 주파수의 경계", "속도 바꿈", "이상 RC", "한 주파수", [["sl", "느린 쪽", "4.98 V"], ["fs", "빠른 쪽", "0.50 V"]],
      "**느린 쪽**과 **빠른 쪽**의 답이 갈린다",
      "느린 쪽 ω=100 rad/s는 약 4.98 V, 빠른 쪽 ω=10000 rad/s는 약 0.50 V다. 스위치나 펄스, 비선형 소자는 이 한 주파수 식만으로 정할 수 없다.",
      ["느린 쪽", "빠른 쪽"]),
    scene("예측", "주파수를 바꾸면 어떤 신호가 남을까?", "11절 · 먼저 맞혀 보기", "진폭 5 V", "1 kΩ·1 µF", "진폭·위상", [["q", "예측 질문", "j와 3.54 V"], ["nx", "다음 글", "주파수 지도"]],
      "막 켠 순간에도 **출력 파형**의 진폭이 약 3.54 V일까?",
      "예측 질문의 단서는 j의 뜻과 출력 진폭이 약 3.54 V가 되는 조건이다. 다음 글에서는 입력 진폭을 5 V로 고정한다. 주파수를 바꾸면 출력 파형의 진폭과 위상이 어떻게 달라질까?",
      ["예측 질문", "다음 글", "출력 파형"]),
  ],
};
