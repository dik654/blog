// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 parts, 장면 5 why-memory, 장면 6 names, 장면 7 ema, 장면 8 trace, 장면 9 velocity, 장면 10 nesterov, 장면 11 damping-boundary
import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

// 장 그림에서 모멘텀 칸을 확대한다. 첫 칸은 늘 같은 매개변수와 기울기가 들어오는 자리다.
const zoom = { path: ["1권 이론", "최적화", "모멘텀"], origin: { x: 222, y: 173 } } as const;
type Slot = "theta" | "history" | "buffer" | "next" | "alternative" | "other";
const slots = {
  theta: [C[0], R[0]], history: [C[1], R[0]],
  next: [C[0], R[1]], buffer: [C[1], R[1]],
  other: [C[0], R[2]], alternative: [C[1], R[2]],
} as const;

function node(id: Slot, label: string, role: string, tone: ShortNode["tone"] = "base"): ShortNode {
  const [x, y] = slots[id];
  return { id, label, role, x, y, tone };
}

function scene(
  label: string, title: string, subtitle: string, input: string, nodes: ShortNode[],
  takeaway: string, narration: string, mentions: string[],
): ShortScene {
  const edges: ShortEdge[] = [
    { from: "theta", to: "history" },
    { from: "history", to: "buffer" },
    { from: "buffer", to: "next" },
  ];
  // 비교할 때는 두 갈래 모두 같은 입력에서 출발해 각자의 결과로 이어진다.
  if (nodes.some(({ id }) => id === "alternative")) {
    nodes = nodes.map((n) => {
      if (n.id === "buffer") return { ...n, x: C[0] };
      if (n.id === "next") return { ...n, y: R[2] };
      if (n.id === "alternative") return { ...n, y: R[1] };
      if (n.id === "other") return { ...n, x: C[1] };
      return n;
    });
    edges.push({ from: "history", to: "alternative" }, { from: "alternative", to: "other" });
  }
  return {
    label, title, subtitle, takeaway, narration, mentions,
    diagram: {
      zoom,
      nodes: [node("theta", "매개변수 θ", input), ...nodes],
      edges,
      pulses: edges.map(({ from, to }, i) => ({ from, to, kind: "request", delay: i * 0.3 })),
      highlight: nodes.filter(({ tone }) => tone === "accent" || tone === "warn").map(({ id }) => id),
    },
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-momentum",
  tag: "모멘텀",
  question: "기울기가 −1로 바뀌었는데 왜 θ는 더 작아질까?",
  scenes: [
    scene("세 번의 이동", "3에서 출발해 세 번 모두 줄어든다", "1절 · 기울기 1, 1, −1 (가정)", "3에서 출발", [
      node("history", "기울기", "1, 1, −1"),
      node("buffer", "방향 기록", "1 → 1.9 → 0.71", "store"),
      node("next", "세 번째 θ", "2.71 → 2.639", "accent"),
    ], "마지막 기울기는 −1인데 **방향 기록은 여전히 양수**다",
    "매개변수 θ를 3에서 시작해 기울기 1, 1, −1을 차례로 넣는다(가정). 앞선 두 번의 기울기가 방향 기록에 남아 세 번째 θ도 2.71에서 2.639로 줄어든다.",
    ["매개변수 θ", "기울기", "방향 기록", "세 번째 θ"]),

    scene("90% 보존", "1.9에서 얼마를 남길까?", "2절 · 세 번째 계산을 확대하면", "2.71 · 기울기 −1", [
      node("history", "직전 기록", "1.9 × 0.9", "store"),
      node("buffer", "새 기록", "1.71 − 1 = 0.71", "accent"),
      node("next", "다음 θ", "2.71 − 0.071"),
    ], "**1.71**이 남아 기울기 −1을 더해도 **0.71**이다",
    "직전 기록 1.9의 90%만 남긴 뒤 기울기 −1을 더한다. 새 기록 0.71에 0.1을 곱한 0.071만큼 매개변수 θ를 줄이면 다음 θ가 나온다.",
    ["매개변수 θ", "기울기", "직전 기록", "새 기록", "다음 θ"]),

    scene("두 경로", "세 번째에 방향이 갈린다", "3절 · 같은 기울기를 넣은 비교 (가정)", "3에서 출발", [
      node("history", "기울기", "1, 1, −1"),
      node("buffer", "기록 사용", "마지막 0.71", "store"),
      node("next", "계속 감소", "2.71 → 2.639", "accent"),
      node("alternative", "기울기만", "마지막 −1"),
      node("other", "다시 증가", "2.8 → 2.9", "warn"),
    ], "같은 기울기 −1에서 한쪽은 **2.639**, 다른 쪽은 **2.9**가 된다",
    "같은 세 기울기를 두 규칙에 넣어 본다(가정). 기록을 쓰면 2.71에서 더 내려가지만 새 기울기만 쓰면 2.8에서 2.9로 되돌아온다. 실제로는 두 경로에서 같은 기울기가 나온다고 볼 수 없다.",
    ["기울기", "기울기만", "2.639", "2.9"]),

    scene("학습 재개", "2.71만 저장하면 어떻게 될까?", "4절 · 다시 시작할 때 필요한 값", "2.71 · 기울기 −1", [
      node("history", "직전 기록", "1.9", "store"),
      node("buffer", "기록 복원", "1.9 → 0.71"),
      node("next", "다음 θ", "2.639", "accent"),
      node("alternative", "기록 누락", "0 → −1"),
      node("other", "다음 θ", "2.81", "warn"),
    ], "θ와 기록을 **함께 저장**해야 2.639로 이어진다",
    "다시 시작할 때 직전 기록 1.9까지 불러오면 다음 θ는 2.639다. 기록을 0으로 놓으면 기울기 −1만 남아 같은 2.71에서 출발해도 2.81로 올라간다.",
    ["직전 기록", "다음 θ", "기울기", "2.81"]),

    scene("부호 전환", "오래 기억할수록 뒤늦게 방향을 튼다", "5절 · 직전 기록 1.9에서 남길 몫", "2.71 · 기울기 −1", [
      node("history", "직전 기록", "1.9", "store"),
      node("buffer", "90% 보존", "1.71 − 1", "store"),
      node("next", "θ 감소", "기록 0.71", "accent"),
      node("alternative", "0% 보존", "0 − 1"),
      node("other", "θ 증가", "기록 −1", "warn"),
    ], "과거를 기억하면 흔들림은 줄어도 **방향 전환이 늦을 수 있다**",
    "직전 기록에서 남길 비율을 0으로 바꾸면 이번 기울기 −1이 그대로 남는다. 0.9를 쓰면 앞선 두 번의 영향이 남아 기록이 0.71이 되므로 θ가 계속 줄어든다.",
    ["직전 기록", "기울기", "0.71"]),

    scene("기록과 이동", "0.71을 그대로 빼면 될까?", "6절 · 기록과 실제 이동 거리", "2.71 · 기울기 −1", [
      node("history", "감쇠율 β", "0.9만큼 남김", "store"),
      node("buffer", "버퍼 v", "1.71 − 1 = 0.71"),
      node("next", "학습률 η", "0.1로 0.071을 뺌", "accent"),
    ], "**버퍼 v**는 0.71이고 θ에서 뺄 값은 **0.071**이다",
    "감쇠율 β는 0.9다. 전에 저장한 1.9의 90%인 1.71에 이번 기울기 −1을 더하면 버퍼 v는 0.71이다. 학습률 η는 0.1이므로 매개변수 θ에서 0.071을 빼면 된다.",
    ["매개변수 θ", "감쇠율 β", "기울기", "버퍼 v", "학습률 η"]),

    scene("평균과 합", "새 기울기에도 0.1을 곱한다면?", "7절 · β는 0.9로 고정하고 둘 다 0에서 시작", "3에서 출발", [
      node("history", "기울기", "1, 1, −1"),
      node("buffer", "버퍼 v", "1 → 1.9 → 0.71", "store"),
      node("next", "학습률 0.1", "0.071을 뺌"),
      node("alternative", "평균 m", "0.19 → 0.071", "accent"),
      node("other", "학습률 1", "0.071을 뺌", "accent"),
    ], "평균 m은 **버퍼 v의 10분의 1**이라 학습률을 10배로 키운다",
    "새 기울기에 0.1을 곱해 더하면 세 번째 평균 m은 0.071이다. 버퍼 v에 학습률 0.1을 곱했을 때와 같은 거리를 가려면 이 평균에 학습률 1을 곱한다.",
    ["기울기", "평균 m", "버퍼 v", "학습률 0.1", "학습률 1"]),

    scene("두 값 추적", "매번 θ와 v를 함께 기록한다", "8절 · θ는 3, v는 0에서 출발", "3 · 기울기 g", [
      node("history", "첫째 g = 1", "θ 2.9, v 1"),
      node("buffer", "둘째 g = 1", "θ 2.71, v 1.9", "store"),
      node("next", "셋째 g = −1", "θ 2.639, v 0.71", "accent"),
    ], "**θ와 v**를 한 쌍으로 읽으면 세 번째 이동도 설명된다",
    "처음 두 번은 기울기 1이 이어져 v가 1에서 1.9로 커진다. 그다음 기울기 −1을 더하면 v는 0.71로 작아지지만 양수라 매개변수 θ는 계속 줄어든다.",
    ["매개변수 θ", "기울기", "1.9", "0.71"]),

    scene("실제 코드", "PyTorch가 2.639를 저장하는 순서", "9절 · 일반 모멘텀에서 쓰는 변수", "2.71 · 기울기 −1", [
      node("history", "361행", "buf 1.9 → 0.71", "store"),
      node("buffer", "366행", "grad ← buf"),
      node("next", "375행", "param 2.639", "accent"),
    ], "이번 기울기 −1을 더한 뒤 **buf 0.71**을 이동에 쓴다",
    "361행에서 기울기 −1을 더해 buf를 0.71로 바꾼다. 366행에서 grad에 이 값을 담고, 375행에서 param을 2.71에서 2.639로 줄인다.",
    ["기울기", "361행", "366행", "375행", "param"]),

    scene("분기 비교", "같은 0.71에서 이동 방향이 갈린다", "10절 · 세 번째 계산 직전만 같게 둔 비교 (가정)", "2.71 · 기울기 −1", [
      node("history", "361행", "buf 1.9 → 0.71", "store"),
      node("buffer", "일반 모멘텀", "방향 0.71"),
      node("next", "다음 θ", "2.639"),
      node("alternative", "Nesterov", "방향 −0.361", "accent"),
      node("other", "다음 θ", "2.7461", "accent"),
    ], "**Nesterov**에서는 −0.361에 0.1을 곱해 빼므로 θ가 커진다",
    "일반 모멘텀에서는 다음 θ가 2.639다. Nesterov에서는 기울기 −1에 0.9×0.71을 더해 방향을 정하므로 2.7461로 올라간다. 이 값을 처음부터 세 번 모두 Nesterov로 계산한 결과로 보면 안 된다.",
    ["일반 모멘텀", "기울기", "다음 θ", "Nesterov"]),

    scene("최솟값", "남은 거리보다 더 멀리 가면?", "11절 · 다른 예로 본 f(θ) = θ²/2 (가정)", "0.1 · 기울기 0.1", [
      node("history", "직전 기록", "2 × 0.9 = 1.8", "store"),
      node("buffer", "새 기록", "1.8 + 0.1 = 1.9"),
      node("next", "다음 θ", "0.1 → −0.09", "warn"),
    ], "0까지 0.1 남았는데 **0.19를 움직여 −0.09**에 닿는다",
    "오차가 가장 작은 자리가 0인 예를 보자(가정). 직전 기록 2에 0.9를 곱하고 기울기 0.1을 더하면 새 기록은 1.9다. 다음 θ는 0을 지나 −0.09가 된다. 한 번의 이동만으로 학습이 더 나아졌는지는 알 수 없다.",
    ["직전 기록", "기울기", "새 기록", "다음 θ"]),
  ],
};
