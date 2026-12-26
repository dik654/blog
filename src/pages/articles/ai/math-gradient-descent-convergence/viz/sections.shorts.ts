import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

export const GD_PICTURE: ShortExplainerSpec = {
  id: "gd-picture",
  tag: "경사하강 · 한 바퀴",
  question: "한 번의 반복은 무엇일까?",
  scenes: [
    {
      label: "평가",
      title: "현재 위치에서 기울기를 구한다",
      subtitle: "4절 · 첫 칸",
      diagram: {
        nodes: [
          { id: "n0", label: "현재 x", role: "4", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "기울기", role: "4", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**현재 x**에서 기울기를 먼저 구한다",
      narration: "현재 x가 4이면 기울기도 4다.",
      mentions: ["현재 x", "기울기"],
    },
    {
      label: "이동",
      title: "수를 곱해 현재 위치에서 뺀다",
      subtitle: "4절 · 곱하는 수 0.5",
      diagram: {
        nodes: [
          { id: "n0", label: "현재 x", role: "4", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "기울기", role: "4", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "곱하는 수", role: "0.5", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "새 x", role: "2", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**곱하는 수** 0.5로 새 x는 2다",
      narration: "곱하는 수 0.5를 기울기에 곱해 빼면 새 x가 된다.",
      mentions: ["기울기", "곱하는 수", "새 x"],
    },
    {
      label: "다시",
      title: "새 위치에서 기울기를 다시 구한다",
      subtitle: "4절 · 반복",
      diagram: {
        nodes: [
          { id: "n0", label: "현재 x", role: "4", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "기울기", role: "4", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "곱하는 수", role: "0.5", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "새 x", role: "2", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "새 기울기", role: "2", x: C[0], y: R[2], tone: "accent" },
          { id: "n5", label: "다음 x", role: "1", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }, { from: "n4", to: "n5" }],
        highlight: ["n4", "n5"],
        pulses: [{ from: "n4", to: "n5", kind: "payload" }],
      },
      takeaway: "**새 기울기**를 써야 2에서 1로 간다",
      narration: "새 기울기는 2라서 다음 x는 1이다.",
      mentions: ["기울기", "새 기울기", "다음 x"],
    },
  ],
};

export const GD_NEED: ShortExplainerSpec = {
  id: "gd-need",
  tag: "경사하강 · 세 가지",
  question: "무엇을 함께 정해야 할까?",
  scenes: [
    {
      label: "방향",
      title: "기울기 반대 방향을 고른다",
      subtitle: "5절 · 첫째",
      diagram: {
        nodes: [
          { id: "n0", label: "방향", role: "기울기 반대", x: C[0], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [],
        highlight: ["n0"],
      },
      takeaway: "**방향**만으로는 감소가 보장되지 않는다",
      narration: "방향은 기울기의 반대다.",
      mentions: ["방향"],
    },
    {
      label: "크기",
      title: "곱하는 수가 이동량을 정한다",
      subtitle: "5절 · 둘째",
      diagram: {
        nodes: [
          { id: "n0", label: "방향", role: "기울기 반대", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "이동 계수", role: "0.000001", x: C[1], y: R[0], tone: "accent" },
          { id: "n2", label: "이동", role: "0.000004", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n1", "n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**이동 계수**가 너무 작으면 거의 안 움직인다",
      narration: "이동 계수가 작으면 이동은 0.000004뿐이다.",
      mentions: ["이동 계수", "이동"],
    },
    {
      label: "크기 조절",
      title: "점수를 100배 하면 이동도 100배다",
      subtitle: "5절 · 단위",
      diagram: {
        nodes: [
          { id: "n0", label: "방향", role: "기울기 반대", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "이동 계수", role: "0.000001", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "이동", role: "0.000004", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "점수 100배", role: "기울기 100배", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**점수 100배**면 같은 계수로도 이동이 다르다",
      narration: "점수 100배면 빼는 양이 100배다.",
      mentions: ["이동", "점수 100배"],
    },
    {
      label: "종료",
      title: "멈춘 이유를 따로 남긴다",
      subtitle: "5절 · 셋째",
      diagram: {
        nodes: [
          { id: "n0", label: "방향", role: "기울기 반대", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "이동 계수", role: "0.000001", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "이동", role: "0.000004", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "점수 100배", role: "기울기 100배", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "종료 조건", role: "횟수·기울기", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**종료 조건**은 어느 것이 켜졌는지 남긴다",
      narration: "종료 조건은 횟수, 기울기, 이동량이 서로 다르다.",
      mentions: ["이동", "종료 조건"],
    },
  ],
};

export const GD_NAMES: ShortExplainerSpec = {
  id: "gd-names",
  tag: "경사하강 · 이름",
  question: "보폭은 이동 거리일까?",
  scenes: [
    {
      label: "위치",
      title: "현재와 다음에 이름을 붙인다",
      subtitle: "6절 · xₜ",
      diagram: {
        nodes: [
          { id: "n0", label: "현재 위치", role: "xₜ", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "다음 위치", role: "xₜ₊₁", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**현재 위치**에서 다음 위치를 만든다",
      narration: "현재 위치 xₜ에서 다음 위치 xₜ₊₁을 만든다.",
      mentions: ["현재 위치", "다음 위치"],
    },
    {
      label: "보폭",
      title: "η는 곱하는 양수다",
      subtitle: "6절 · 거리와 구별",
      diagram: {
        nodes: [
          { id: "n0", label: "현재 위치", role: "xₜ", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "다음 위치", role: "xₜ₊₁", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "보폭", role: "η", x: C[1], y: R[1], tone: "accent" },
          { id: "n3", label: "이동 거리", role: "η‖∇f‖", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n2", "n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**보폭** η는 거리 자체가 아니다",
      narration: "보폭 η와 이동 거리 η‖∇f‖는 다르다.",
      mentions: ["보폭", "이동 거리"],
    },
    {
      label: "횟수",
      title: "t는 반복 횟수다",
      subtitle: "6절 · 수렴의 뜻",
      diagram: {
        nodes: [
          { id: "n0", label: "현재 위치", role: "xₜ", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "다음 위치", role: "xₜ₊₁", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "보폭", role: "η", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "이동 거리", role: "η‖∇f‖", x: C[0], y: R[1], tone: "base" },
          { id: "n4", label: "반복 횟수", role: "t", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }, { from: "n3", to: "n4" }],
        highlight: ["n4"],
        pulses: [{ from: "n3", to: "n4", kind: "payload" }],
      },
      takeaway: "**반복 횟수** t가 늘며 0에 가까워지는지 본다",
      narration: "반복 횟수 t와 수렴을 함께 본다.",
      mentions: ["반복 횟수"],
    },
  ],
};

export const GD_UPDATE: ShortExplainerSpec = {
  id: "gd-update",
  tag: "경사하강 · 배율",
  question: "왜 (1−η)x가 될까?",
  scenes: [
    {
      label: "식",
      title: "기울기는 x 자체다",
      subtitle: "7절 · f=x²/2",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기", role: "x", x: C[0], y: R[0], h: 96, tone: "accent" },
          { id: "n1", label: "새 값", role: "x − ηx", x: C[1], y: R[0], h: 96, tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }],
        highlight: ["n0", "n1"],
        pulses: [{ from: "n0", to: "n1", kind: "payload" }],
      },
      takeaway: "**기울기**가 x라 새 값은 x−ηx다",
      narration: "f=x²/2의 기울기는 x이므로 새 값은 x−ηx다.",
      mentions: ["기울기", "새 값"],
    },
    {
      label: "묶기",
      title: "x를 묶으면 배율이 남는다",
      subtitle: "7절 · 공통 인수",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기", role: "x", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "새 값", role: "x − ηx", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "묶은 식", role: "(1−η)x", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }],
        highlight: ["n2"],
        pulses: [{ from: "n1", to: "n2", kind: "payload" }],
      },
      takeaway: "**묶은 식**의 배율은 1−η다",
      narration: "묶은 식 (1−η)x의 배율이 1−η다.",
      mentions: ["묶은 식"],
    },
    {
      label: "숫자",
      title: "4에서 0.5면 2, 1, 0.5다",
      subtitle: "7절 · 원래 사례",
      diagram: {
        nodes: [
          { id: "n0", label: "기울기", role: "x", x: C[0], y: R[0], tone: "base" },
          { id: "n1", label: "새 값", role: "x − ηx", x: C[1], y: R[0], tone: "base" },
          { id: "n2", label: "묶은 식", role: "(1−η)x", x: C[1], y: R[1], tone: "base" },
          { id: "n3", label: "η=0.5", role: "4→2→1→.5", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "n0", to: "n1" }, { from: "n1", to: "n2" }, { from: "n2", to: "n3" }],
        highlight: ["n3"],
        pulses: [{ from: "n2", to: "n3", kind: "payload" }],
      },
      takeaway: "**η=0.5**면 배율 0.5로 절반씩 줄어든다",
      narration: "η=0.5에서 위치는 4→2→1→.5다.",
      mentions: ["η=0.5"],
    },
  ],
};
