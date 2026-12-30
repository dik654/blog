import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 6부 22장 ‘주파수와 연속 시간의 수학’ 흐름. 6부(필요할 때 읽는 주제)는 순서 없는 부라 장을 계열 칸으로 묶고, 22장은 계열 `수학` 칸 C1·R1 단독이다.
 * zoom.origin이 그 칸 가운데(222, 99)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 주파수와 연속 시간의 수학"이다.
 * 장면 i ↔ 본문 절: 22.1 math-complex-numbers-oscillations, 22.2 fft, 22.3 math-differential-equations-numerical-solvers (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 22.1은 (3,4)를 네 번 돌려 되돌아오기와 X₁=12+16i, 22.2는 1, 2, 3, 4의 결과 (10,0), (−2,2), (−2,0), (−2,−2),
 * 22.3은 1에서 0.5, 0.25와 네 번으로 나눈 끝값 0.31640625.
 * 세 글의 예시 값은 서로 다르다. 주인공 ‘신호 값’은 앞 장들의 분홍 원 점(숫자 묶음)을 이어받아 이 장의 구체물(점의 위치, 표본 네 개, 남은 양)로 이름만 바꾼 것이다.
 * 무대 틀: 신호 값 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1, C0·R1)에 처음부터 놓고, 미분방정식은 새로 주어진 양에서 출발한다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "주파수와 연속 시간의 수학"], origin: { x: 222, y: 99 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "signal", label: "신호 값", role, x: C[0], y: R[0], tone });
const ROT = (tone: ShortNode["tone"] = "muted", role = "돌리기를 곱셈으로"): ShortNode => ({ id: "rot", label: "복소수 회전", role, x: C[1], y: R[0], tone });
const FFT = (tone: ShortNode["tone"] = "muted", role = "회전별 합을 빠르게"): ShortNode => ({ id: "fft", label: "FFT", role, x: C[1], y: R[1], tone });
const ODE = (tone: ShortNode["tone"] = "muted", role = "변화율로 근사"): ShortNode => ({ id: "ode", label: "미분방정식", role, x: C[0], y: R[1], tone });

export const SIGNAL_MATH_FLOW_SHORT: ShortExplainerSpec = {
  id: "flow-signal-math",
  tag: "22장 신호",
  question: "변하는 값을 어떻게 계산할까?",
  scenes: [
    {
      label: "신호 값",
      title: "돌고 흔들리는 값을 계산으로 따라가는 세 갈래가 있다",
      subtitle: "장의 흐름: 회전, 주파수 분해, 연속 시간",
      diagram: { nodes: [BUNDLE("입력"), ROT(), FFT(), ODE()], zoom: ZOOM, highlight: ["signal"] },
      takeaway: "**신호 값**을 돌리고, 회전별로 나누고, 시간 따라 밀고 간다",
      narration: "앞 장들에서 쓰던 숫자 묶음이 이 장에서는 점의 위치, 일정한 간격으로 기록한 값, 시간에 따라 줄어드는 양이 된다. 복소수 회전이 돌리는 일을 곱셈으로 바꾸고, FFT가 그 회전별로 기록을 나누어 합을 구하고, 미분방정식 풀이가 변화율을 따라 한 걸음씩 값을 민다.",
      mentions: ["복소수", "FFT"],
    },
    {
      label: "복소수 회전",
      title: "점 (3,4)를 90도씩 네 번 돌리면 처음으로 돌아온다",
      subtitle: "22.1절 · 돌리는 일을 두 숫자의 계산으로 바꾸기",
      diagram: {
        nodes: [BUNDLE("점 (3,4)", "base"), ROT("accent", "X₁=12+16i"), FFT(), ODE()],
        edges: [{ from: "signal", to: "rot" }],
        pulses: [{ from: "signal", to: "rot", kind: "request" }],
        zoom: ZOOM,
        highlight: ["rot"],
      },
      takeaway: "**복소수 회전**은 점을 돌리는 일을 곱셈 하나로 적는다",
      narration: "점 (3,4)를 원점 주위로 반시계 방향으로 90도씩 돌리면 (−4,3), (−3,−4), (4,−3)을 지나 (3,4)로 돌아온다. 매번 복소수 i를 곱한 결과다. 원점까지의 길이는 5로 같다. 출발점부터 네 점의 방향을 처음에 맞춰 더하면 X₁=12+16i다.",
      mentions: ["복소수", "X₁=12+16i"],
    },
    {
      label: "FFT",
      title: "기록 1, 2, 3, 4가 회전별 합 네 개가 된다",
      subtitle: "22.2절 · 회전별 합을 두 묶음으로 나눠 구하기",
      diagram: {
        nodes: [BUNDLE("기록 1, 2, 3, 4", "base"), ROT(), FFT("accent", "(10,0), (−2,2)…"), ODE()],
        edges: [
          { from: "signal", to: "rot" },
          { from: "rot", to: "fft" },
        ],
        pulses: [{ from: "rot", to: "fft", kind: "request" }],
        zoom: ZOOM,
        highlight: ["fft"],
      },
      takeaway: "**FFT**는 짝수 위치와 홀수 위치에서 구한 중간값으로 여러 합을 구한다",
      narration: "이번에는 일정한 간격으로 얻은 네 값 1, 2, 3, 4를 쓴다. 그대로 더하면 (10,0)이다. 한 칸마다 시계 방향으로 각각 90도, 180도, 270도씩 돌려 더하면 (−2,2), (−2,0), (−2,−2)다. 네 출력으로 원래 네 값을 되찾을 수 있다. FFT는 짝수 위치와 홀수 위치의 변환을 따로 구해 합과 차에 함께 쓴다.",
      mentions: ["FFT", "(10,0)"],
    },
    {
      label: "미분방정식",
      title: "0.5초씩 두 번 계산하면 1초 뒤의 근삿값은 0.25다",
      subtitle: "22.3절 · 지금의 변화율로 조금 뒤의 값을 구하기",
      diagram: {
        nodes: [BUNDLE("남은 양 1", "base"), ROT(), FFT(), ODE("accent", "1 → 0.5 → 0.25")],
        edges: [{ from: "signal", to: "ode" }],
        pulses: [{ from: "signal", to: "ode", kind: "request" }],
        zoom: ZOOM,
        highlight: ["ode"],
      },
      takeaway: "**미분방정식**을 오일러 방법으로 풀 때는 각 구간의 첫 변화율을 쓴다",
      narration: "이제는 남은 양 1에서 출발한다. 초당 변화율이 현재 양에 마이너스를 붙인 값이라고 하자. 간격을 0.5초로 잡으면 1에서 0.5를 거쳐 0.25가 된다. 네 번으로 나누면 끝값이 약 0.3164로, 정확한 값 약 0.3679에 더 가깝다. 간격이 너무 크면 줄어들어야 할 값의 크기가 커지기도 한다.",
      mentions: ["미분방정식", "0.25"],
    },
  ],
};
