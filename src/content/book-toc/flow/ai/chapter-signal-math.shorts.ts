import type { ShortExplainerSpec, ShortNode } from "../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../components/viz/short-explainer-types.ts";

/**
 * 6부 22장 ‘주파수와 연속 시간의 수학’ 흐름. 6부(필요할 때 읽는 주제)는 순서 없는 부라 장을 계열 칸으로 묶고, 22장은 계열 `수학` 칸 C1·R1 단독이다.
 * zoom.origin이 그 칸 가운데(222, 99)이고 경로는 "1권 이론 › 필요할 때 읽는 주제 › 주파수와 연속 시간의 수학"이다.
 * 장면 i ↔ 본문 절: 22.1 math-complex-numbers-oscillations, 22.2 fft, 22.3 math-differential-equations-numerical-solvers (맨 앞 장면은 도입, target null).
 * 숫자는 모두 해당 글에 있는 값이다: 22.1은 (3,4)를 네 번 돌려 되돌아오기와 X₁=12+16i, 22.2는 1, 2, 3, 4의 결과 (10,0), (−2,2), (−2,0), (−2,−2),
 * 22.3은 1에서 0.5, 0.25와 네 번으로 나눈 끝값 0.31640625.
 * 세 글의 예시 값은 서로 다르다. 주인공 ‘신호 값’은 앞 장들의 분홍 원 점(숫자 묶음)을 이어받아 이 장의 구체물(점의 위치, 표본 네 개, 남은 양)로 이름만 바꾼 것이다.
 * 무대 틀: 신호 값 C0·R0, 절 상자는 시계 방향으로 굽는 같은 길(C1·R0, C1·R1, C0·R1)에 처음부터 놓고, 켜진 칸만 accent로 남기며 이어진 선만 늘어난다.
 */
const ZOOM = { path: ["1권 이론", "필요할 때 읽는 주제", "주파수와 연속 시간의 수학"], origin: { x: 222, y: 99 } } as const;
const BUNDLE = (role: string, tone: ShortNode["tone"] = "accent"): ShortNode => ({ id: "signal", label: "신호 값", role, x: C[0], y: R[0], tone });
const ROT = (tone: ShortNode["tone"] = "muted", role = "돌리기를 곱셈으로"): ShortNode => ({ id: "rot", label: "복소수 회전", role, x: C[1], y: R[0], tone });
const FFT = (tone: ShortNode["tone"] = "muted", role = "회전별 합을 빠르게"): ShortNode => ({ id: "fft", label: "FFT", role, x: C[1], y: R[1], tone });
const ODE = (tone: ShortNode["tone"] = "muted", role = "변화율로 한 걸음씩"): ShortNode => ({ id: "ode", label: "미분방정식", role, x: C[0], y: R[1], tone });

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
      title: "점 (3,4)를 네 번 돌리면 처음으로 돌아온다",
      subtitle: "22.1절 · 돌리는 일을 두 숫자의 계산으로 바꾸기",
      diagram: {
        nodes: [BUNDLE("점 (3,4)", "base"), ROT("accent", "X₁=12+16i"), FFT(), ODE()],
        edges: [{ from: "signal", to: "rot" }],
        pulses: [{ from: "signal", to: "rot", kind: "request" }],
        zoom: ZOOM,
        highlight: ["rot"],
      },
      takeaway: "**복소수 회전**은 점을 돌리는 일을 곱셈 하나로 적는다",
      narration: "원점에서 오른쪽으로 3, 위로 4인 점을 한 바퀴의 1/4씩 돌리면 (−4,3), (−3,−4), (4,−3)을 지나 네 번째에 (3,4)로 돌아온다. 원점까지 길이 5는 그대로다. 이 돌리기가 i를 곱하는 계산이고, 네 방향 규칙을 되감아 더하면 어느 회전이 얼마나 들어 있는지 X₁=12+16i처럼 골라낼 수 있다.",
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
      takeaway: "**FFT**는 같은 회전별 합을 짝수·홀수 두 묶음으로 나눠 덜 계산한다",
      narration: "일정한 간격으로 기록한 네 값 1, 2, 3, 4에 아무것도 안 돌리는 규칙과 한 칸마다 90도, 180도, 270도 돌리는 규칙을 적용하면 (10,0), (−2,2), (−2,0), (−2,−2)가 나오고, 이 네 출력으로 원래 네 값을 되찾는다. 짝수 위치와 홀수 위치의 작은 변환 둘을 먼저 만들어 합과 차이로 합치면 같은 답을 더 적은 계산으로 얻는다.",
      mentions: ["FFT", "(10,0)"],
    },
    {
      label: "미분방정식",
      title: "1에서 한 걸음씩 가면 0.5를 지나 0.25가 된다",
      subtitle: "22.3절 · 지금의 변화율로 조금 뒤의 값을 구하기",
      diagram: {
        nodes: [BUNDLE("남은 양 1", "base"), ROT(), FFT(), ODE("accent", "1 → 0.5 → 0.25")],
        edges: [
          { from: "signal", to: "rot" },
          { from: "rot", to: "fft" },
          { from: "fft", to: "ode" },
        ],
        pulses: [{ from: "fft", to: "ode", kind: "request" }],
        zoom: ZOOM,
        highlight: ["ode"],
      },
      takeaway: "**미분방정식 풀이**는 변화율에 간격을 곱해 값에 더하는 걸음의 반복이다",
      narration: "남은 양 1이 현재 양만큼의 속도로 줄어든다면, 0.5초 간격으로 한 걸음 가면 1에서 0.5가 되고 한 걸음 더 가면 0.25다. 1초를 네 걸음으로 나누면 끝값이 연속된 기준에 더 가까워진다. 간격이 너무 크면 줄어들어야 할 값이 오히려 커질 수 있어서 간격도 함께 정해야 한다.",
      mentions: ["미분방정식", "0.25"],
    },
  ],
};
