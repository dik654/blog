import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * circuits/steady-state-and-impedance의 절 머리 흐름 그림. 절 안에 절 전체를 보이는 기존 그림이 없는 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 5 V 최대 정현파와 1 kΩ·1 µF 회로다. 숫자는 해당 절 본문의 (가정) 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
type Item = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];
type Step = readonly [label: string, title: string, subtitle: string, takeaway: string, narration: string, add: Item];
/** 첫 칸은 늘 같은 구체물(5 V 입력)이고, 더해지는 상자는 이웃 칸으로 차례로 놓인다. */
const SLOTS = [[C[0], R[1]], [C[1], R[1]], [C[1], R[2]], [C[0], R[2]]] as const;

/** 장면마다 상자 하나가 더해지고 앞 상자와 선으로 이어진다. */
function scenes(steps: readonly Step[]): ShortExplainerSpec["scenes"] {
  return steps.map(([label, title, subtitle, takeaway, narration], index) => {
    const items = steps.slice(0, index + 1).map((step) => step[5]);
    const nodes = [
      N("src", "5 V 입력", "최대 진폭", C[0], R[0], "muted"),
      ...items.map(([nid, l, role, tone], i) => N(nid, l, role, SLOTS[i][0], SLOTS[i][1], tone ?? (i === index ? "accent" : "base"))),
    ];
    const edges = items.map((item, i) => ({ from: i === 0 ? "src" : items[i - 1][0], to: item[0] }));
    return { label, title, subtitle, diagram: { nodes, edges, highlight: [items[index][0]] }, takeaway, narration, mentions: [items[index][1]] };
  });
}

/* 1절 overview */
export const SSI_OVERVIEW: ShortExplainerSpec = {
  id: "el-ssi-over",
  tag: "1절 두 숫자",
  question: "크기만 재면 될까?",
  scenes: scenes([
  ["입력", "5 V로 계속 오르내리는 입력을 건다", "초당 약 159번", "**입력 파형**의 최대는 5 V다", "입력 파형은 최대 5 V로 초당 약 159번 오르내린다(가정).", ["in", "입력 파형", "최대 5 V"]],
  ["크기", "출력은 3.54 V까지만 올라온다", "5 V를 따라오지 못한다", "**출력 크기**는 약 3.54 V다", "같은 부품을 지난 출력 크기는 약 3.54 V에서 멈춘다.", ["amp", "출력 크기", "3.54 V"]],
  ["시각", "봉우리도 약 0.785 ms 늦게 온다", "크기만 재면 놓친다", "**지연 시간**까지 두 숫자다", "가장 높은 곳에 닿는 지연 시간이 약 0.785 ms다. 크기만 재면 이 시차가 사라진다.", ["lag", "지연 시간", "0.785 ms"]],
  ]),
};

/* 3절 case */
export const SSI_CASE: ShortExplainerSpec = {
  id: "el-ssi-case",
  tag: "3절 작은 회로",
  question: "속도만 바꾸면?",
  scenes: scenes([
  ["부품", "저항 뒤에 축전기를 잇고 출력을 읽는다", "1 kΩ과 1 µF(가정)", "**RC 회로**는 앞 글의 그 연결이다", "RC 회로는 저항 1 kΩ과 축전기 1 µF를 이은 것이고 출력은 축전기 두 단자에서 읽는다.", ["rc", "RC 회로", "1 kΩ·1 µF"]],
  ["기준 속도", "한 번 왕복이 약 6.28 ms면 3.54 V다", "입력 최대 5 V", "**기준 속도**의 답은 3.54 V다", "기준 속도에서는 한 왕복이 약 6.28 ms이고 출력 최대 진폭이 약 3.54 V, 1/8주기 늦다.", ["mid", "기준 속도", "3.54 V"]],
  ["느리게", "열 배 느리면 약 4.98 V가 된다", "회로는 그대로", "**열 배 느림**이면 거의 따라온다", "열 배 느림에서는 출력이 약 4.98 V로 입력에 가깝다.", ["slow", "열 배 느림", "4.98 V"]],
  ["빠르게", "열 배 빠르면 약 0.50 V로 줄어든다", "출력 위치도 그대로", "**열 배 빠름**이면 거의 못 따라온다", "열 배 빠름에서는 출력이 약 0.50 V로 작아진다.", ["fast", "열 배 빠름", "0.50 V"]],
  ]),
};

/* 5절 why */
export const SSI_WHY: ShortExplainerSpec = {
  id: "el-ssi-why",
  tag: "5절 잘못된 합",
  question: "그냥 더하면?",
  scenes: scenes([
  ["크기", "두 부품의 비는 크기가 각각 1000 Ω이다", "한 주파수에서", "**두 1000 Ω**은 크기만 같다", "두 1000 Ω은 전압과 전류 비의 크기만 말한 것이다.", ["two", "두 1000 Ω", "저항·축전기"]],
  ["잘못", "실수로 더하면 2.5 mA가 나온다", "5 V ÷ 2000 Ω", "**실수 덧셈**은 틀린다", "실수 덧셈 1000+1000은 전류 2.5 mA를 내놓는다.", ["wrong", "실수 덧셈", "2.5 mA", "warn"]],
  ["바른", "시차를 함께 세면 약 3.54 mA다", "각도는 45°가 1/8주기", "**각도 포함**이 바른 값을 준다", "각도 포함 계산에서는 전류가 약 3.54 mA다. 두 전압이 함께 커지지 않기 때문이다.", ["right", "각도 포함", "3.54 mA"]],
  ]),
};

/* 6절 wave */
export const SSI_WAVE: ShortExplainerSpec = {
  id: "el-ssi-wave",
  tag: "6절 이름",
  question: "무엇을 부르나?",
  scenes: scenes([
  ["속도", "ω=1000 rad/s는 약 159 Hz다", "한 왕복 약 6.28 ms", "**각주파수**는 흔드는 각도의 빠르기다", "각주파수 1000 rad/s는 약 159 Hz에 해당한다.", ["w", "각주파수", "1000 rad/s"]],
  ["크기", "3.54 V는 순간 값이 아니라 진폭이다", "위아래로 흔드는 높이", "**최대 진폭**이 3.54 V다", "최대 진폭 3.54 V는 순간 전압이 아니다.", ["a", "최대 진폭", "3.54 V"]],
  ["켠 직후", "켠 직후의 영향은 RC=1 ms로 줄어든다", "과도 응답", "**과도 응답**은 기다려야 사라진다", "과도 응답은 남아 있던 전압의 영향이며 RC 1 ms에 따라 줄어든다.", ["tr", "과도 응답", "RC=1 ms", "muted"]],
  ["남는 것", "남은 같은 박자의 흔들림을 다룬다", "지금부터의 식", "**정상 상태**만 두 숫자로 적는다", "정상 상태는 과도가 사라진 뒤 입력과 같은 빈도로 흔들리는 부분이다.", ["ss", "정상 상태", "같은 빈도"]],
  ]),
};

/* 7절 trace */
export const SSI_TRACE: ShortExplainerSpec = {
  id: "el-ssi-trace",
  tag: "7절 봉우리",
  question: "언제 가장 큰가?",
  scenes: scenes([
  ["t=0", "입력이 5 V로 가장 큰 순간이다", "안정된 뒤", "**입력 5 V**에서 시작한다", "t=0에 입력 5 V가 되며 이것이 봉우리다.", ["p0", "입력 5 V", "t=0"]],
  ["그 순간", "그때 출력은 약 2.50 V다", "최댓값이 아니다", "**출력 2.50 V**는 아직 오르는 중이다", "같은 순간 출력 2.50 V가 관찰된다.", ["o0", "출력 2.50 V", "같은 순간"]],
  ["0.785 ms 뒤", "출력이 3.54 V로 가장 커진다", "1/8주기 뒤", "**출력 3.54 V**가 늦게 온다", "약 0.785 ms 뒤에 출력 3.54 V가 봉우리가 되고 그때 입력도 약 3.54 V다.", ["o1", "출력 3.54 V", "0.785 ms"]],
  ["다음", "6.28 ms 뒤에 다음 봉우리가 온다", "매번 1/8주기 뒤", "**다음 봉우리**도 같은 간격이다", "다음 봉우리는 약 6.28 ms 뒤이며 출력은 다시 1/8주기 뒤를 따른다.", ["nx", "다음 봉우리", "6.28 ms"]],
  ]),
};

/* 8절 complex */
export const SSI_COMPLEX: ShortExplainerSpec = {
  id: "el-ssi-cpx",
  tag: "8절 임피던스",
  question: "미분은 어디로?",
  scenes: scenes([
  ["원래 식", "전류는 전압이 바뀌는 빠르기를 따른다", "i=C·dv/dt", "**미분 관계**에서 시작한다", "미분 관계 i=C·dv/dt가 축전기의 규칙이다.", ["d", "미분 관계", "i=C·dv/dt"]],
  ["곱셈", "정현파에서는 jω 곱셈이 된다", "j²=−1", "**jω 곱셈**은 90° 앞으로 돌린다", "jω 곱셈은 크기에 ω를 곱하고 각도를 90° 앞당긴다.", ["jw", "jω 곱셈", "90° 앞"]],
  ["축전기", "축전기는 −j1000 Ω이 된다", "ω=1000, C=1 µF", "**축전기 Z**는 −j1000 Ω이다", "축전기 Z는 1/(jωC)라서 −j1000 Ω이다.", ["zc", "축전기 Z", "−j1000 Ω"]],
  ["인덕터", "1 H 인덕터는 +j1000 Ω이다", "각도가 반대", "**인덕터 Z**는 방향만 반대다", "인덕터 Z는 jωL이라 +j1000 Ω이며 크기는 같다.", ["zl", "인덕터 Z", "+j1000 Ω"]],
  ]),
};

/* 10절 limits */
export const SSI_LIMITS: ShortExplainerSpec = {
  id: "el-ssi-lim",
  tag: "10절 범위",
  question: "어디까지 맞나?",
  scenes: scenes([
  ["0 근처", "느려질수록 출력은 입력에 가까워진다", "전류는 0 근처", "**ω→0**이면 전류가 사라진다", "이상 모델의 ω→0에서는 출력이 입력에 가깝고 전류는 0에 가까워진다.", ["lo", "ω→0", "출력≈입력"]],
  ["아주 빠름", "빠를수록 출력은 0에 가까워진다", "전류는 5 mA 쪽", "**ω→∞**이면 전류는 5 mA 쪽이다", "ω→∞에서는 출력이 0에 가깝고 전류 최대 진폭은 5 mA에 가까워진다. 실제 부품의 기생 성분은 따로 봐야 한다.", ["hi", "ω→∞", "출력≈0"]],
  ["제한", "한 주파수 식이 못 정하는 입력이 있다", "스위치·펄스·비선형", "**다른 입력**은 식 하나로 끝나지 않는다", "다른 입력, 곧 스위치나 급한 펄스, 포화되는 인덕터는 시작 상태와 소자 한계를 함께 본다.", ["ex", "다른 입력", "시작·한계", "warn"]],
  ]),
};

/* 11절 handoff */
export const SSI_HANDOFF: ShortExplainerSpec = {
  id: "el-ssi-next",
  tag: "11절 예측",
  question: "무엇을 맞혀 볼까?",
  scenes: scenes([
  ["j", "첫 물음은 j가 뜻하는 것이다", "답은 8절", "**j의 뜻**을 먼저 떠올린다", "j의 뜻은 8절에서 다뤘다.", ["q1", "j의 뜻", "−j1000 Ω"]],
  ["3.54 V", "둘째는 3.54 V가 나온 까닭이다", "답은 9절", "**3.54 V 이유**를 말해 본다", "3.54 V 이유는 9절의 전압 분배에 있다.", ["q2", "3.54 V 이유", "5 V 입력"]],
  ["켠 순간", "셋째는 켠 직후에도 같은지다", "답은 6·10절", "**켠 직후**는 별도로 본다", "켠 직후에도 3.54 V가 보장되는지는 6절과 10절에서 따졌다.", ["q3", "켠 직후", "보장되나?"]],
  ["다음 글", "다음 글은 속도를 넓게 바꾼다", "진폭과 위상 그리기", "**속도 범위**를 넓히면 무엇이 남을까", "다음 글은 속도 범위를 넓혀 어느 신호를 남길지 읽는다.", ["nx", "속도 범위", "다음 글"]],
  ]),
};
