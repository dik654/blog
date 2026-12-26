import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const CVX_BLACKBOX: ShortExplainerSpec = {
  id: "cvx-blackbox",
  tag: "볼록성 · 두 값",
  question: "한 점에서 무엇을 읽을까?",
  scenes: [
    {
      label: "점수",
      title: "수를 제곱해 점수로 돌려준다",
      subtitle: "2절 · 가정한 규칙",
      diagram: {
        nodes: [
          { id: "n0", label: "점수 f(x)", role: "x²", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**점수 f(x)**는 0, 1, 4처럼 커진다",
      narration: "점수 f(x)는 수를 제곱한다. 0은 0, 1은 1, 2는 4다.",
      mentions: ["점수 f(x)"],
    },
    {
      label: "변화율",
      title: "변화율은 입력의 두 배다",
      subtitle: "2절 · 위치마다 다름",
      diagram: {
        nodes: [
          { id: "n0", label: "점수 f(x)", role: "x²", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "변화율", role: "2x", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "입력 1의 **변화율**은 2다",
      narration: "변화율은 입력의 두 배라서 1.1에서는 2.2다.",
      mentions: ["변화율"],
    },
    {
      label: "예측",
      title: "지금 위치의 비율로 다음을 예측한다",
      subtitle: "2절 · 1에서 1.1로",
      diagram: {
        nodes: [
          { id: "n0", label: "점수 f(x)", role: "x²", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "변화율", role: "2x", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "예측", role: "1.2", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "실제", role: "1.21", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**예측** 1.2와 실제 1.21은 다르다",
      narration: "예측은 지금 비율로 셈하고 실제 값은 1.1²이다.",
      mentions: ["예측", "실제"],
    },
  ],
};

export const CVX_CASE: ShortExplainerSpec = {
  id: "cvx-case",
  tag: "볼록성 · 두 비교",
  question: "직선은 얼마나 틀릴까?",
  scenes: [
    {
      label: "현",
      title: "0과 2를 이은 선의 중간은 2다",
      subtitle: "3절 · 첫 비교",
      diagram: {
        nodes: [
          { id: "n0", label: "현의 중간", role: "높이 2", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "실제 점수", role: "1", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "곡선은 **현의 중간**보다 1 낮다",
      narration: "현의 중간 높이 2와 실제 점수 1을 비교한다.",
      mentions: ["현의 중간", "실제 점수"],
    },
    {
      label: "접선",
      title: "1에서 0.1 움직이면 0.01 어긋난다",
      subtitle: "3절 · 둘째 비교",
      diagram: {
        nodes: [
          { id: "n0", label: "현의 중간", role: "높이 2", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "실제 점수", role: "1", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "접선 예측", role: "1.2", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "새 점수", role: "1.21", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**접선 예측**보다 0.01 높다",
      narration: "접선 예측 1.2와 새 점수 1.21의 차이는 0.01이다.",
      mentions: ["접선 예측", "새 점수"],
    },
    {
      label: "간격",
      title: "간격을 10분의 1로 줄인다",
      subtitle: "3절 · 오차는 100분의 1",
      diagram: {
        nodes: [
          { id: "n0", label: "현의 중간", role: "높이 2", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "실제 점수", role: "1", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "접선 예측", role: "1.2", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "새 점수", role: "1.21", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "간격 0.01", role: "오차 0.0001", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**간격 0.01**에서 오차는 0.0001이다",
      narration: "간격 0.01이면 예상 1.02와 실제 1.0201의 차이가 0.0001이다.",
      mentions: ["간격 0.01"],
    },
  ],
};

export const CVX_PICTURE: ShortExplainerSpec = {
  id: "cvx-picture",
  tag: "볼록성 · 두 선",
  question: "두 선은 무슨 일을 할까?",
  scenes: [
    {
      label: "곡선",
      title: "같은 제곱 곡선을 둔다",
      subtitle: "4절 · f=x²",
      diagram: {
        nodes: [
          { id: "n0", label: "곡선", role: "x²", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**곡선** 하나를 두 가지로 비교한다",
      narration: "곡선 x²은 그대로 둔다.",
      mentions: ["곡선"],
    },
    {
      label: "현",
      title: "두 끝을 잇는 선은 사이를 비교한다",
      subtitle: "4절 · 위쪽 선",
      diagram: {
        nodes: [
          { id: "n0", label: "곡선", role: "x²", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "현", role: "사이의 높이", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**현**은 두 점 사이의 높이를 잰다",
      narration: "현은 두 끝을 잇는 직선이다.",
      mentions: ["현"],
    },
    {
      label: "접선",
      title: "한 점의 선은 주변을 예측한다",
      subtitle: "4절 · 아래쪽 선",
      diagram: {
        nodes: [
          { id: "n0", label: "곡선", role: "x²", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "현", role: "사이의 높이", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "접선", role: "주변 예측", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**접선**은 한 점 주변의 변화를 예측한다",
      narration: "접선은 한 점에서 기울기를 맞춘 선이다.",
      mentions: ["접선"],
    },
    {
      label: "모든 쌍",
      title: "두 점 하나로는 모자라다",
      subtitle: "4절 · 전체의 성질",
      diagram: {
        nodes: [
          { id: "n0", label: "곡선", role: "x²", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "현", role: "사이의 높이", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "접선", role: "주변 예측", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "모든 두 점", role: "비율도 전부", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**모든 두 점**에서 성립해야 곡선의 성질이다",
      narration: "한 쌍만 보면 안 되고 모든 두 점과 비율에서 확인한다.",
      mentions: ["곡선", "모든 두 점"],
    },
  ],
};

export const CVX_NEED: ShortExplainerSpec = {
  id: "cvx-need",
  tag: "볼록성 · 두 조건",
  question: "기울기 0이면 끝일까?",
  scenes: [
    {
      label: "함정",
      title: "기울기 0은 최저라는 뜻이 아니다",
      subtitle: "5절 · −x²",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 0", role: "x=0", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "−x²", role: "주변이 더 낮음", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**−x²**은 0에서 평평해도 더 낮은 곳이 있다",
      narration: "−x²은 x=0에서 기울기 0이지만 주변 점수가 더 낮다.",
      mentions: ["기울기 0", "−x²"],
    },
    {
      label: "아래 경계",
      title: "접선이 늘 아래면 기울기 0이 최저다",
      subtitle: "5절 · 모양의 조건",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 0", role: "x=0", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "−x²", role: "주변이 더 낮음", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "볼록 조건", role: "접선이 아래", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**볼록 조건**이 있으면 평평한 점이 최저다",
      narration: "볼록 조건은 접선이 함수 아래라는 것이다.",
      mentions: ["볼록 조건"],
    },
    {
      label: "변화 상한",
      title: "기울기가 바뀌는 속도를 본다",
      subtitle: "5절 · 다음 이동의 조건",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기 0", role: "x=0", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "−x²", role: "주변이 더 낮음", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "볼록 조건", role: "접선이 아래", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "변화 상한", role: "0.2÷0.1=2", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**변화 상한**이 있어야 오차를 막는다",
      narration: "거리 0.1에 기울기가 0.2 바뀌니 변화 상한은 2다.",
      mentions: ["변화 상한"],
    },
  ],
};

export const CVX_NAMES: ShortExplainerSpec = {
  id: "cvx-names",
  tag: "볼록성 · 이름",
  question: "L과 μ는 무엇일까?",
  scenes: [
    {
      label: "현·접선",
      title: "비교에 쓴 두 선의 이름이다",
      subtitle: "6절 · chord와 tangent",
      diagram: {
        nodes: [
          { id: "n0", label: "현", role: "두 점 잇기", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "접선", role: "한 점 맞춤", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**현**과 접선은 역할이 다르다",
      narration: "현은 두 점을 잇고 접선은 한 점을 맞춘다.",
      mentions: ["현", "접선"],
    },
    {
      label: "위 조건",
      title: "L은 굽음의 위쪽 규모다",
      subtitle: "6절 · 매끄러움",
      diagram: {
        nodes: [
          { id: "n0", label: "현", role: "두 점 잇기", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "접선", role: "한 점 맞춤", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "L", role: "기울기 변화 상한", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**L**은 기울기 차이를 위에서 막는다",
      narration: "L은 기울기 변화 상한이고 x²에서 2다.",
      mentions: ["L"],
    },
    {
      label: "아래 조건",
      title: "μ는 굽음의 아래쪽 규모다",
      subtitle: "6절 · 강한 볼록성",
      diagram: {
        nodes: [
          { id: "n0", label: "현", role: "두 점 잇기", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "접선", role: "한 점 맞춤", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "L", role: "기울기 변화 상한", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "μ", role: "아래 굽음 하한", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**μ**는 접선 위에 남는 여유를 정한다",
      narration: "μ는 아래 굽음 하한이고 x²에서 2다.",
      mentions: ["접선", "μ"],
    },
  ],
};

export const CVX_SOURCE: ShortExplainerSpec = {
  id: "cvx-source",
  tag: "볼록성 · 원문 대조",
  question: "원문의 기호는 무엇에 대응하나?",
  scenes: [
    {
      label: "첫 식",
      title: "현은 곡선 위에 놓인다",
      subtitle: "10절 · f = x²",
      diagram: {
        nodes: [
          { id: "n0", label: "식 (3.1)", role: "θ는 λ", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "x=0, y=2", role: "θ=1/2", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "1 ≤ 2", role: "현이 위", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**식 (3.1)** 은 첫 비교와 같다",
      narration: "식 (3.1)에 0과 2를 반씩 넣으면 왼쪽 1, 오른쪽 2가 된다.",
      mentions: ["식 (3.1)"],
    },
    {
      label: "위아래",
      title: "m과 M이 여유의 아래와 위를 정한다",
      subtitle: "10절 · f = x²",
      diagram: {
        nodes: [
          { id: "n0", label: "x=1 → 1.1", role: "이동 0.1", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "접선 예측", role: "1.2", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "여유 0.01", role: "m=M=2", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "f(1.1)=1.21", role: "경계가 만남", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "아래와 위 **여유 0.01** 이 만난다",
      narration: "접선 예측 1.2에 여유 0.01을 더하면 실제 값 1.21이 된다.",
      mentions: ["여유 0.01", "접선 예측"],
    },
    {
      label: "비율",
      title: "M/m은 조건수의 상한이 된다",
      subtitle: "10절 · 원문 식 (9.15)",
      diagram: {
        nodes: [
          { id: "n0", label: "m과 M", role: "굽음의 아래·위", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "f = x²", role: "M/m = 1", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "q 예시", role: "100/1", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "κ = 100", role: "같은 비율", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**κ = 100** 은 두 굽음의 비율이다",
      narration: "원문은 M/m을 조건수의 상한으로 본다. f = x²는 1이고 두 입력 q 예시는 100/1이라 κ = 100이다.",
      mentions: ["κ = 100", "M/m", "f = x²"],
    },
  ],
};

export const CVX_BOUNDS: ShortExplainerSpec = {
  id: "cvx-bounds",
  tag: "볼록성 · 적용 경계",
  question: "어디까지 보장할 수 있나?",
  scenes: [
    {
      label: "영역",
      title: "x⁴은 영역을 정해야 상한이 있다",
      subtitle: "11절 · 조건 먼저",
      diagram: {
        nodes: [
          { id: "n0", label: "f = x⁴", role: "기울기 4x³", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "|x| ≤ R", role: "12R² 상한", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**|x| ≤ R** 안에서만 상한을 얻는다",
      narration: "x⁴은 전체 실수에서 유한한 L이 없고, |x| ≤ R 안에서는 상한이 있다.",
      mentions: ["|x| ≤ R"],
    },
    {
      label: "신경망",
      title: "같은 출력을 내는 가중치가 여럿이다",
      subtitle: "11절 · 조건 먼저",
      diagram: {
        nodes: [
          { id: "n0", label: "(a, b)", role: "한 가중치", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "(ca, b/c)", role: "같은 출력", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "강한 볼록", role: "주장 못 함", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "전체 공간의 **강한 볼록** 은 말할 수 없다",
      narration: "두 가중치의 곱은 (a, b)와 (ca, b/c)가 같은 출력을 내므로 전체 공간의 강한 볼록성을 주장할 수 없다.",
      mentions: ["강한 볼록", "(ca, b/c)"],
    },
    {
      label: "구분",
      title: "엄격한 볼록과 강한 볼록은 다르다",
      subtitle: "11절 · x⁴의 원점",
      diagram: {
        nodes: [
          { id: "n0", label: "f = x⁴", role: "엄격하게 볼록", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "원점 근처", role: "굽음이 0으로", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "강한 볼록", role: "양수 μ 없음", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "x⁴에는 전체에서 통하는 **강한 볼록** 상수가 없다",
      narration: "f = x⁴은 엄격하게 볼록하지만 원점 근처에서 굽음이 0으로 줄어 전체 실수에서 강한 볼록이 아니다.",
      mentions: ["강한 볼록", "f = x⁴", "원점 근처"],
    },
  ],
};
