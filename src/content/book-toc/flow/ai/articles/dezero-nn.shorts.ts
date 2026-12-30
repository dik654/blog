// 장면 1 overview, 장면 2 linear, 장면 3 activation, 장면 4 optimizer, 장면 5 training
import type { ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

const ZOOM = { path: ["줄이고 짜기", "학습 엔진", "학습 루프"], origin: { x: 222, y: 99 } } as const;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-dz-nn",
  tag: "학습 루프",
  question: "가중치와 편향을 합친 매개변수 9개를 어떻게 갱신할까?",
  scenes: [
    {
      label: "등록",
      title: "모델의 가중치와 편향을 빠짐없이 한 번씩 센다",
      subtitle: "1절 · 4×2 입력, 4×3 출력",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "9개 중 하나", x: C[0], y: R[0], tone: "base" },
          { id: "reg", label: "파라미터 목록", role: "중복 없이 9개", x: C[1], y: R[0], tone: "accent" },
        ],
        edges: [{ from: "w", to: "reg" }],
        pulses: [{ from: "w", to: "reg", kind: "request" }],
        marks: [{ x: C[1] + 64, y: R[1] + 24, text: "먼저 목록부터", anchor: "middle", tone: "muted" }],
        highlight: ["reg"],
        zoom: ZOOM,
      },
      takeaway: "**파라미터 목록**이 갱신 대상을 정한다",
      narration: "가중치 하나를 두 번 갱신하지 않도록 같은 매개변수는 한 번만 등록한다. 파라미터 목록에는 가중치 6개와 편향 3개를 합쳐 9개가 들어간다.",
      mentions: ["가중치 하나", "파라미터 목록"],
    },
    {
      label: "층",
      title: "표본 4개에서 각각 2개씩 읽고 3개씩 출력한다",
      subtitle: "2절 · 2×3 weight",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "9개 중 하나", x: C[0], y: R[0], tone: "base" },
          { id: "reg", label: "파라미터 목록", role: "중복 없이 9개", x: C[1], y: R[0], tone: "base" },
          { id: "lin", label: "Linear 층", role: "4×2 → 4×3", x: C[1], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "reg" }, { from: "reg", to: "lin" }],
        pulses: [{ from: "reg", to: "lin", kind: "request" }],
        highlight: ["lin"],
        zoom: ZOOM,
      },
      takeaway: "**Linear 층**의 gradient는 모양부터 맞아야 한다",
      narration: "Linear 층은 4×2 입력에 2×3 weight를 곱하고 길이 3의 bias를 더해 4×3 출력을 낸다. 거꾸로 올 때 weight의 gradient는 2×3, bias는 길이 3이다.",
      mentions: ["Linear 층"],
    },
    {
      label: "활성화",
      title: "층 사이를 꺾어야 겹치는 의미가 생긴다",
      subtitle: "3절 · ReLU부터 GELU",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "9개 중 하나", x: C[0], y: R[0], tone: "base" },
          { id: "reg", label: "파라미터 목록", role: "중복 없이 9개", x: C[1], y: R[0], tone: "base" },
          { id: "lin", label: "Linear 층", role: "4×2 → 4×3", x: C[1], y: R[1], tone: "base" },
          { id: "act", label: "활성화", role: "비선형 경계", x: C[0], y: R[1], tone: "accent" },
        ],
        edges: [{ from: "w", to: "reg" }, { from: "reg", to: "lin" }, { from: "lin", to: "act" }],
        pulses: [{ from: "lin", to: "act", kind: "request" }],
        highlight: ["act"],
        zoom: ZOOM,
      },
      takeaway: "**활성화**가 없으면 층을 쌓아도 선형 하나다",
      narration: "선형 변환만 이어 붙이면 하나의 선형 변환과 같다. 활성화를 사이에 두어 비선형 경계를 만들고, forward에 맞는 미분을 함께 구현한다.",
      mentions: ["활성화"],
    },
    {
      label: "갱신",
      title: "gradient와 상태를 규칙으로 묶어 한 걸음 옮긴다",
      subtitle: "4절 · θ=2, η=0.1, g=0.5",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "9개 중 하나", x: C[0], y: R[0], tone: "base" },
          { id: "reg", label: "파라미터 목록", role: "중복 없이 9개", x: C[1], y: R[0], tone: "base" },
          { id: "lin", label: "Linear 층", role: "4×2 → 4×3", x: C[1], y: R[1], tone: "base" },
          { id: "act", label: "활성화", role: "비선형 경계", x: C[0], y: R[1], tone: "base" },
          { id: "opt", label: "갱신 규칙", role: "2 → 1.95", x: C[0], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "reg" }, { from: "reg", to: "lin" }, { from: "lin", to: "act" }, { from: "act", to: "opt" }],
        pulses: [{ from: "act", to: "opt", kind: "request" }],
        highlight: ["opt"],
        zoom: ZOOM,
      },
      takeaway: "**갱신 규칙**의 상태는 파라미터 신원에 묶는다",
      narration: "가정한 값 θ=2, gradient 0.5, 학습률 0.1이면 SGD는 1.95로 옮긴다. Adam 같은 갱신 규칙은 파라미터마다 상태를 따로 갖는다.",
      mentions: ["갱신 규칙"],
    },
    {
      label: "루프",
      title: "한 step을 순서대로 돌리고 재개까지 맞춘다",
      subtitle: "5절 · 연속 20 step 비교",
      diagram: {
        nodes: [
          { id: "w", label: "가중치 하나", role: "9개 중 하나", x: C[0], y: R[0], tone: "base" },
          { id: "reg", label: "파라미터 목록", role: "중복 없이 9개", x: C[1], y: R[0], tone: "base" },
          { id: "lin", label: "Linear 층", role: "4×2 → 4×3", x: C[1], y: R[1], tone: "base" },
          { id: "act", label: "활성화", role: "비선형 경계", x: C[0], y: R[1], tone: "base" },
          { id: "opt", label: "갱신 규칙", role: "SGD · Adam", x: C[0], y: R[2], tone: "base" },
          { id: "loop", label: "학습 루프", role: "12+8 step 재개", x: C[1], y: R[2], tone: "accent" },
        ],
        edges: [{ from: "w", to: "reg" }, { from: "reg", to: "lin" }, { from: "lin", to: "act" }, { from: "act", to: "opt" }, { from: "opt", to: "loop" }],
        pulses: [{ from: "opt", to: "loop", kind: "request" }],
        highlight: ["loop"],
        zoom: ZOOM,
      },
      takeaway: "**학습 루프**는 step마다 한 번만 갱신한다",
      narration: "학습 루프는 예측, loss, 기울기 비우기, backward, 갱신을 차례로 돈다. 20 step 연속 실행과 12 step 뒤 저장해 8 step을 잇는 실행을 견준다.",
      mentions: ["학습 루프"],
    },
  ],
};
