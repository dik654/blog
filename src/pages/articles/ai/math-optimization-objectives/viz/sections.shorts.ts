import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const OBJ_BLACKBOX: ShortExplainerSpec = {
  id: "obj-blackbox",
  tag: "목적함수 · 두 답",
  question: "장치는 무엇을 돌려줄까?",
  scenes: [
    {
      label: "선택",
      title: "설정값 하나를 고른다",
      subtitle: "2절 · 실수 하나",
      diagram: {
        nodes: [
          { id: "n0", label: "설정값 x", role: "실수 하나", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "고를 수 있는 것은 **설정값 x** 하나다",
      narration: "조절할 수 있는 설정값 x 하나를 고른다.",
      mentions: ["설정값 x"],
    },
    {
      label: "점수",
      title: "3에서 떨어진 거리를 제곱한다",
      subtitle: "2절 · 가정한 점수 식",
      diagram: {
        nodes: [
          { id: "n0", label: "설정값 x", role: "실수 하나", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "점수 식", role: "(x−3)²+2", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "3이면 2, 2면 3으로 **점수 식**이 값을 준다",
      narration: "점수 식은 3에서 떨어진 거리를 제곱하고 2를 더한다. 작을수록 좋다.",
      mentions: ["점수 식"],
    },
    {
      label: "규칙",
      title: "점수와 별개로 규칙을 확인한다",
      subtitle: "2절 · 0 이상 2 이하",
      diagram: {
        nodes: [
          { id: "n0", label: "설정값 x", role: "실수 하나", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "점수 식", role: "(x−3)²+2", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "허용 규칙", role: "0 ≤ x ≤ 2", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**허용 규칙**은 점수와 따로 판정한다",
      narration: "허용 규칙은 설정값이 0 이상 2 이하인지 본다.",
      mentions: ["허용 규칙"],
    },
    {
      label: "두 답",
      title: "장치는 답 두 개를 따로 돌려준다",
      subtitle: "2절 · 허용 여부와 점수",
      diagram: {
        nodes: [
          { id: "n0", label: "설정값 x", role: "실수 하나", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "점수 식", role: "(x−3)²+2", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "허용 규칙", role: "0 ≤ x ≤ 2", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "두 답", role: "허용·점수", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "x=3은 점수가 좋아도 쓸 수 없어 **두 답**이 따로 필요하다",
      narration: "그래서 장치는 두 답을 낸다. 허용되는지, 점수가 얼마인지다.",
      mentions: ["두 답"],
    },
  ],
};

export const OBJ_CASE: ShortExplainerSpec = {
  id: "obj-case",
  tag: "목적함수 · 네 후보",
  question: "점수가 낮으면 답일까?",
  scenes: [
    {
      label: "후보",
      title: "네 값의 점수를 적는다",
      subtitle: "3절 · 0, 1, 2, 3",
      diagram: {
        nodes: [
          { id: "n0", label: "네 후보", role: "0·1·2·3", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "점수", role: "11·6·3·2", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**점수**는 3에서 2로 가장 낮다",
      narration: "네 후보의 점수는 차례로 11, 6, 3, 2다.",
      mentions: ["네 후보", "점수"],
    },
    {
      label: "제약 없음",
      title: "모든 실수를 허용하면 3이다",
      subtitle: "3절 · 제곱은 음수가 아니다",
      diagram: {
        nodes: [
          { id: "n0", label: "네 후보", role: "0·1·2·3", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "점수", role: "11·6·3·2", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "제약 없음", role: "답 x=3", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "제곱항이 0인 곳은 **x=3**뿐이다",
      narration: "제약 없음이면 x=3이 답이고 점수 2보다 낮출 수 없다.",
      mentions: ["점수", "제약 없음"],
    },
    {
      label: "제약 있음",
      title: "0부터 2까지만 쓰면 2가 남는다",
      subtitle: "3절 · 가장 가까운 값",
      diagram: {
        nodes: [
          { id: "n0", label: "네 후보", role: "0·1·2·3", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "점수", role: "11·6·3·2", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "제약 없음", role: "답 x=3", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "범위 0~2", role: "3은 제외", x: C[0], y: R[1], tone: "accent" },
          { id: "n4", label: "답 2", role: "점수 3", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n3", "n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "구간 안에서는 **답 2**의 점수가 3이다",
      narration: "범위 0~2 안에서 3에 가장 가까운 값이 2라서 답 2가 남는다.",
      mentions: ["점수", "범위 0~2", "답 2"],
    },
  ],
};

export const OBJ_PICTURE: ShortExplainerSpec = {
  id: "obj-picture",
  tag: "목적함수 · 세 칸",
  question: "선택은 어떤 순서로 비교할까?",
  scenes: [
    {
      label: "선택",
      title: "바꿀 설정값을 정한다",
      subtitle: "4절 · 첫 칸",
      diagram: {
        nodes: [
          { id: "n0", label: "선택", role: "설정값", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "먼저 **선택**할 대상을 정한다",
      narration: "선택은 바꿀 설정값을 정하는 일이다.",
      mentions: ["선택"],
    },
    {
      label: "판정",
      title: "규칙을 확인하고 점수를 계산한다",
      subtitle: "4절 · 둘째 칸",
      diagram: {
        nodes: [
          { id: "n0", label: "선택", role: "설정값", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "허용·평가", role: "규칙과 점수", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**허용·평가**는 규칙과 점수를 함께 본다",
      narration: "허용·평가 칸에서 규칙을 통과한 값의 점수를 잰다.",
      mentions: ["허용·평가"],
    },
    {
      label: "기록",
      title: "고른 값과 점수를 따로 적는다",
      subtitle: "4절 · 셋째 칸",
      diagram: {
        nodes: [
          { id: "n0", label: "선택", role: "설정값", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "허용·평가", role: "규칙과 점수", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "결과", role: "값 2, 점수 3", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**결과**는 값 2와 점수 3 두 칸이다",
      narration: "결과에는 고른 값 2와 그 점수 3을 따로 적는다.",
      mentions: ["결과"],
    },
    {
      label: "바꾸기",
      title: "범위를 0~4로 넓히면 답이 바뀐다",
      subtitle: "4절 · 식은 그대로",
      diagram: {
        nodes: [
          { id: "n0", label: "선택", role: "설정값", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "허용·평가", role: "규칙과 점수", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "결과", role: "값 2, 점수 3", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "범위 0~4", role: "3이 허용", x: C[0], y: R[1], tone: "accent" },
          { id: "n4", label: "답 3", role: "점수 2", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n3", "n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**범위 0~4**에서는 점수 식 그대로 답 3이 된다",
      narration: "범위 0~4로 넓히면 점수 식은 그대로인데 답 3을 쓸 수 있다.",
      mentions: ["범위 0~4", "답 3"],
    },
  ],
};

export const OBJ_NEED: ShortExplainerSpec = {
  id: "obj-need",
  tag: "목적함수 · 두 질문",
  question: "48GiB는 점수일까 규칙일까?",
  scenes: [
    {
      label: "규칙",
      title: "48GiB는 써도 되는지를 판정한다",
      subtitle: "5절 · 가정 사례",
      diagram: {
        nodes: [
          { id: "n0", label: "메모리 상한", role: "48GiB 이하", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**메모리 상한**은 허용 여부를 정한다",
      narration: "메모리 상한 48GiB는 써도 되는 선택인지를 묻는다.",
      mentions: ["메모리 상한"],
    },
    {
      label: "점수",
      title: "오차는 남은 선택의 우열을 잰다",
      subtitle: "5절 · 비교 기준",
      diagram: {
        nodes: [
          { id: "n0", label: "메모리 상한", role: "48GiB 이하", x: C[0], y: R[0], h: 96, tone: "base" },
          { id: "n1", label: "오차", role: "낮을수록 좋음", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**오차**는 둘 다 쓸 수 있을 때 비교한다",
      narration: "오차는 어느 쪽이 나은지에 답한다.",
      mentions: ["오차"],
    },
    {
      label: "제외",
      title: "52GiB는 오차 0.1이어도 빠진다",
      subtitle: "5절 · 규칙이 먼저",
      diagram: {
        nodes: [
          { id: "n0", label: "메모리 상한", role: "48GiB 이하", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "오차", role: "낮을수록 좋음", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "52GiB", role: "오차 0.1", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "46GiB", role: "오차 0.2", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "남는 후보는 **46GiB** 쪽이다",
      narration: "52GiB 선택은 오차가 낮아도 제외되고 46GiB 선택은 후보로 남는다.",
      mentions: ["오차", "52GiB", "46GiB"],
    },
  ],
};

export const OBJ_NAMES: ShortExplainerSpec = {
  id: "obj-names",
  tag: "목적함수 · 이름",
  question: "역할마다 어떤 이름일까?",
  scenes: [
    {
      label: "변수",
      title: "바꾸는 것은 결정 변수다",
      subtitle: "6절 · 첫 이름",
      diagram: {
        nodes: [
          { id: "n0", label: "결정 변수", role: "x", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "목적함수", role: "f(x)", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**목적함수**는 결정 변수에 점수를 준다",
      narration: "결정 변수 x를 바꾸면 목적함수 f(x)가 점수를 낸다.",
      mentions: ["결정 변수", "목적함수"],
    },
    {
      label: "집합",
      title: "규칙을 지키는 값의 모음이다",
      subtitle: "6절 · 셋째 이름",
      diagram: {
        nodes: [
          { id: "n0", label: "결정 변수", role: "x", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "목적함수", role: "f(x)", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "제약", role: "0≤x≤2", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "가능 집합", role: "C=[0,2]", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**가능 집합** C는 제약을 모두 만족하는 값이다",
      narration: "제약 0≤x≤2를 지키는 값을 모은 것이 가능 집합이다.",
      mentions: ["제약", "가능 집합"],
    },
    {
      label: "두 값",
      title: "위치와 점수는 이름도 다르다",
      subtitle: "6절 · x*와 f*",
      diagram: {
        nodes: [
          { id: "n0", label: "결정 변수", role: "x", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "목적함수", role: "f(x)", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "제약", role: "0≤x≤2", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "가능 집합", role: "C=[0,2]", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "최소점 x*", role: "2", x: C[0], y: R[2], tone: "accent" },
          { id: "n5", label: "최솟값 f*", role: "3", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        highlight: ["n4", "n5"],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
      },
      takeaway: "**최소점**은 위치, 최솟값은 점수다",
      narration: "최소점 x*는 2, 최솟값 f*는 3이다. argmin과 min이 각각 이 둘이다.",
      mentions: ["최소점 x*", "최솟값 f*"],
    },
  ],
};

export const OBJ_MINIMIZER: ShortExplainerSpec = {
  id: "obj-minimizer",
  tag: "목적함수 · 두 범위",
  question: "범위가 바뀌면 답은?",
  scenes: [
    {
      label: "전체",
      title: "모든 실수에서 고른다",
      subtitle: "8절 · 제약 없음",
      diagram: {
        nodes: [
          { id: "n0", label: "전체 실수", role: "x*=3", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "최솟값 2", role: "f(3)", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**전체 실수**에서는 위치 3, 값 2다",
      narration: "전체 실수에서는 제곱항이 0인 3이 위치이고 최솟값 2가 된다.",
      mentions: ["전체 실수", "최솟값 2"],
    },
    {
      label: "구간",
      title: "[0,2]에서는 3이 밖에 있다",
      subtitle: "8절 · 하한부터",
      diagram: {
        nodes: [
          { id: "n0", label: "전체 실수", role: "x*=3", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "최솟값 2", role: "f(3)", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "[0,2]", role: "3−x ≥ 1", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "하한 3", role: "f(x) ≥ 3", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "구간 안 점수는 **하한 3** 아래로 못 간다",
      narration: "[0,2]에서는 3−x가 1 이상이라 하한 3이 생긴다.",
      mentions: ["[0,2]", "하한 3"],
    },
    {
      label: "달성",
      title: "x=2가 실제로 3을 만든다",
      subtitle: "8절 · 달성 위치",
      diagram: {
        nodes: [
          { id: "n0", label: "전체 실수", role: "x*=3", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "최솟값 2", role: "f(3)", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "[0,2]", role: "3−x ≥ 1", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "하한 3", role: "f(x) ≥ 3", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "x=2 달성", role: "f(2)=3", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "하한과 **달성** 위치를 둘 다 확인한다",
      narration: "x=2 달성이 확인되어 위치 2, 값 3이 답이다.",
      mentions: ["x=2 달성"],
    },
    {
      label: "여럿",
      title: "최소점이 둘인 함수도 있다",
      subtitle: "8절 · 다른 함수 q",
      diagram: {
        nodes: [
          { id: "n0", label: "전체 실수", role: "x*=3", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "최솟값 2", role: "f(3)", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "[0,2]", role: "3−x ≥ 1", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "하한 3", role: "f(x) ≥ 3", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "x=2 달성", role: "f(2)=3", x: C[0], y: R[2], tone: "base" },
          { id: "n5", label: "q(x)", role: "(x²−1)²", x: C[1], y: R[2], tone: "accent" },
          { id: "n6", label: "−1과 1", role: "점수 0", x: C[1], y: R[3], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }, { from: "n5", to: "n6" }],
        highlight: ["n5", "n6"],
        pulses: [{ from: "n5", to: "n6", kind: "payload" }],
      },
      takeaway: "위치는 둘이어도 **점수 0**은 하나다",
      narration: "q(x)는 −1과 1에서 같은 점수 0을 낸다. argmin은 집합이다.",
      mentions: ["q(x)", "−1과 1"],
    },
  ],
};
