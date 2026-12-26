import type { ShortEdge, ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

function node(
  id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3,
  tone: ShortNode["tone"] = "base",
): ShortNode {
  return { id, label, role, x: C[col], y: R[row], tone };
}

function scene(
  label: string, title: string, subtitle: string, nodes: ShortNode[],
  paths: string[][], takeaway: string, narration: string, mentions: string[],
): ShortScene {
  const edges: ShortEdge[] = paths.flatMap((path) =>
    path.slice(1).map((to, i) => ({ from: path[i], to })),
  );
  return {
    label, title, subtitle, takeaway, narration, mentions,
    diagram: {
      nodes, edges,
      pulses: edges.map(({ from, to }, i) => ({ from, to, kind: "request", delay: i * 0.3 })),
      highlight: nodes.filter(({ tone }) => tone === "accent" || tone === "warn").map(({ id }) => id),
    },
  };
}

export const FIRST_MOVES: ShortExplainerSpec = {
  id: "momentum-moves",
  tag: "기울기 1, 1, −1",
  question: "세 번째에도 같은 쪽으로 움직일까?",
  scenes: [
    scene("첫째", "3에서 0.1을 뺀다", "처음 기록은 0 (가정)", [
      node("value", "현재 값", "3", 0, 0),
      node("slope", "첫 기울기", "+1", 1, 0),
      node("memory", "방향 기록", "0 + 1 = 1", 1, 1, "store"),
      node("result", "다음 값", "3 → 2.9", 0, 1, "accent"),
    ], [["value", "slope", "memory", "result"]],
    "첫 기울기 1이 그대로 남아 **3에서 2.9**로 줄어든다",
    "처음에는 방향 기록이 비어 있다. 첫 기울기 1을 더하고 그 0.1배를 현재 값 3에서 빼면 다음 값은 2.9다(가정).",
    ["첫 기울기", "현재 값", "방향 기록", "다음 값"]),

    scene("둘째", "이번에도 1인데 더 멀리 간다", "직전 기록의 90%를 남긴다", [
      node("value", "현재 값", "2.9", 0, 0),
      node("slope", "둘째 기울기", "+1", 1, 0),
      node("memory", "방향 기록", "0.9 + 1 = 1.9", 1, 1, "store"),
      node("result", "다음 값", "2.9 → 2.71", 0, 1, "accent"),
    ], [["value", "slope", "memory", "result"]],
    "지난 몫 0.9에 1을 더하니 뺄 값도 **0.19**로 늘어난다",
    "둘째 기울기도 1이다. 이번에는 남겨 둔 0.9가 있어 방향 기록이 1.9다. 현재 값 2.9에서 0.19를 빼니 다음 값은 2.71이다.",
    ["둘째 기울기", "방향 기록", "현재 값", "다음 값"]),

    scene("셋째", "기울기가 −1이어도 0.071을 뺀다", "앞의 두 번이 남긴 몫은 1.71", [
      node("value", "현재 값", "2.71", 0, 0),
      node("slope", "셋째 기울기", "−1", 1, 0, "warn"),
      node("memory", "방향 기록", "1.71 − 1 = 0.71", 1, 1, "store"),
      node("result", "다음 값", "2.71 → 2.639", 0, 1, "accent"),
    ], [["value", "slope", "memory", "result"]],
    "셋째 기울기는 음수여도 **방향 기록은 0.71**이다",
    "1.9의 90%가 남아 셋째 기울기 −1을 더해도 방향 기록은 양수다. 현재 값에서 0.071을 더 빼니 다음 값은 2.639다.",
    ["셋째 기울기", "방향 기록", "현재 값", "다음 값"]),
  ],
};

const restart = [
  node("pause", "중단한 값", "2.71", 0, 0),
  node("saved", "직전 기록", "1.9", 1, 0, "store"),
];
const withRecord = [
  node("kept", "기록 복원", "1.9 × 0.9 − 1", 1, 1),
  node("normal", "계속 감소", "2.71 → 2.639", 1, 2, "accent"),
];

export const RESUME: ShortExplainerSpec = {
  id: "momentum-resume",
  tag: "중단과 재개",
  question: "같은 2.71에서 어떻게 반대쪽으로 갈까?",
  scenes: [
    scene("중단", "두 번째 계산을 마친 자리", "기울기 1을 두 번 더한 뒤 (가정)", [
      ...restart, node("g", "다음 기울기", "−1", 0, 1),
    ], [["pause", "saved"], ["pause", "g"]],
    "중단한 값 **2.71**과 직전 기록 **1.9**가 한 쌍이다",
    "다음 기울기는 −1이라고 하자. 중단한 값이 2.71이라는 정보만으로는 직전 기록 1.9를 알아낼 수 없다.",
    ["중단한 값", "직전 기록"]),

    scene("함께 복원", "1.9를 불러오면 0.71이 남는다", "같은 기울기 −1", [
      ...restart, ...withRecord,
    ], [["pause", "saved", "kept", "normal"]],
    "직전 기록을 되살리면 **2.639**까지 계속 감소한다",
    "직전 기록 1.9에 0.9를 곱하고 −1을 더하면 0.71이다. 이 값의 0.1배를 빼니 2.639로 줄어든다.",
    ["직전 기록", "계속 감소", "2.639"]),

    scene("기록 누락", "기록이 없으면 0부터 다시 쌓는다", "왼쪽은 값만, 오른쪽은 둘 다 복원", [
      ...restart, ...withRecord,
      node("lost", "기록 누락", "0 × 0.9 − 1", 0, 1),
      node("reversed", "반대로 증가", "2.71 → 2.81", 0, 2, "warn"),
    ], [["pause", "saved", "kept", "normal"], ["pause", "lost", "reversed"]],
    "직전 기록이 빠지면 새 기록이 **−1**이라 2.81로 올라간다",
    "왼쪽은 직전 기록을 0으로 놓아 −1만 남는다. 음수를 빼니 중단한 값 2.71보다 커진다. 오른쪽은 1.9에서 이어 가므로 2.639로 줄어든다.",
    ["직전 기록", "중단한 값", "2.81", "2.639"]),
  ],
};

const keep = [
  node("old", "직전 버퍼", "v = 1.9", 0, 0),
  node("decay", "감쇠율 β", "0.9배 남기기", 1, 0, "accent"),
  node("left", "남긴 몫", "1.71", 1, 1, "store"),
];
const combine = [
  node("slope", "기울기 g", "−1", 0, 1),
  node("new", "새 버퍼", "v = 0.71", 1, 2, "store"),
];

export const BUFFER_AND_RATE: ShortExplainerSpec = {
  id: "momentum-rate",
  tag: "버퍼와 학습률",
  question: "0.9와 0.1은 각각 어디에 곱할까?",
  scenes: [
    scene("감쇠율", "지난 기록에 0.9를 곱한다", "세 번째 갱신 직전 (가정)", keep, [["old", "decay", "left"]],
    "직전 버퍼에서 **감쇠율 β**만큼 남긴다",
    "직전 버퍼 1.9에 감쇠율 β를 곱한다. β가 0.9라서 남긴 몫은 1.71이다.",
    ["직전 버퍼", "감쇠율 β", "남긴 몫"]),

    scene("버퍼", "기울기 −1을 더한다", "기록에 담을 값", [...keep, ...combine],
    [["old", "decay", "left", "new"], ["slope", "new"]],
    "남긴 몫에 기울기 g를 더한 **새 버퍼**는 0.71이다",
    "기울기 g는 지금 위치에서 잰 오차 변화율이다. 남긴 몫 1.71에 이번 기울기 −1을 더하면 새 버퍼에 0.71이 들어간다.",
    ["기울기 g", "남긴 몫", "새 버퍼"]),

    scene("학습률", "이번 버퍼에 0.1을 곱한다", "매개변수에서 뺄 값", [
      ...keep, ...combine,
      node("rate", "학습률 η", "0.1 × 0.71", 0, 2, "accent"),
      node("result", "매개변수 θ", "2.71 → 2.639", 0, 3, "accent"),
    ], [["old", "decay", "left", "new", "rate", "result"], ["slope", "new"]],
    "매개변수 θ에서 뺄 값은 **0.071**이다",
    "새 버퍼에 학습률 η를 곱해 실제로 얼마나 움직일지 정한다. 매개변수 θ가 2.71일 때 0.071을 빼면 2.639다.",
    ["학습률 η", "새 버퍼", "매개변수 θ"]),
  ],
};

// 한 열은 매개변수, 다른 열은 버퍼다. 같은 행의 두 수를 함께 저장한다.
function pairs(count: number): ShortNode[] {
  return [
    ["3", "0"], ["2.9", "1"], ["2.71", "1.9"], ["2.639", "0.71"],
  ].slice(0, count + 1).flatMap(([theta, v], index) => {
    const row = index as 0 | 1 | 2 | 3;
    const current = index === count;
    return [
      node("t" + index, "매개변수 θ", theta, 0, row, current ? "accent" : "base"),
      node("v" + index, "버퍼 v", v, 1, row, current ? "store" : "base"),
    ];
  });
}

export const PAIRS: ShortExplainerSpec = {
  id: "momentum-pairs",
  tag: "세 번의 갱신",
  question: "같은 줄의 θ와 v는 어떻게 바뀔까?",
  scenes: [
    scene("첫째 쌍", "버퍼가 1이면 0.1만큼 움직인다", "첫 기울기 1 (가정)", pairs(1),
    [["t0", "t1"], ["v0", "v1", "t1"]],
    "첫 계산 뒤에 남는 한 쌍은 **(2.9, 1)**이다",
    "오른쪽 버퍼 v를 먼저 바꾼다. 0에 1을 더하고 그 0.1배를 왼쪽 매개변수 θ에서 빼면 2.9가 남는다.",
    ["버퍼 v", "매개변수 θ", "2.9"]),

    scene("둘째 쌍", "버퍼가 1.9까지 커진다", "둘째 기울기 1", pairs(2),
    [["t0", "t1", "t2"], ["v0", "v1", "v2", "t2"]],
    "두 번째 줄에서 한 번 더 계산하면 **(2.71, 1.9)**다",
    "버퍼 v에 0.9를 남기고 1을 더한다. 매개변수 θ에서 1.9의 0.1배를 빼면 2.71이 된다.",
    ["버퍼 v", "매개변수 θ", "2.71"]),

    scene("셋째 쌍", "버퍼가 줄어도 부호는 그대로다", "셋째 기울기 −1", pairs(3),
    [["t0", "t1", "t2", "t3"], ["v0", "v1", "v2", "v3", "t3"]],
    "다음 계산으로 넘길 값은 **(2.639, 0.71)**이다",
    "버퍼 v의 90%에 −1을 더하니 0.71이 남는다. 매개변수 θ가 2.639로 줄어든 뒤에도 이 두 수가 한 쌍으로 이어진다.",
    ["버퍼 v", "매개변수 θ", "2.639", "0.71"]),
  ],
};

const sourceStart = [
  node("first", "첫 기울기", "grad = 1", 0, 0),
  node("clone", "358행 복사", "buf = 1", 1, 0, "store"),
];
const sourceBuffer = [
  node("second", "361행 둘째", "buf = 1.9", 1, 1),
  node("third", "361행 셋째", "buf = 0.71", 0, 1, "store"),
];

export const SOURCE: ShortExplainerSpec = {
  id: "momentum-torch",
  tag: "PyTorch v2.8.0",
  question: "코드에서 grad는 언제 −1에서 0.71로 바뀔까?",
  scenes: [
    scene("처음 복사", "버퍼가 비었을 때만 복사한다", "기울기 1, 1, −1 (가정)", [
      ...sourceStart, node("theta", "첫 갱신", "3 → 2.9", 1, 1, "accent"),
    ], [["first", "clone", "theta"]],
    "첫 기울기 **1**이 그대로 buf에 들어간다",
    "첫 기울기를 읽었을 때는 아직 buf가 없다. 358행에서 grad를 복사해 buf를 1로 채우므로 첫 갱신에서 3이 2.9가 된다.",
    ["첫 기울기", "grad", "358행", "buf"]),

    scene("버퍼 갱신", "다음부터는 같은 버퍼를 고친다", "dampening = 0", [...sourceStart, ...sourceBuffer],
    [["first", "clone", "second", "third"]],
    "361행에서 buf가 **1 → 1.9 → 0.71**로 바뀐다",
    "둘째부터는 361행에서 buf에 0.9를 곱하고 grad를 더한다. 셋째에는 1.9의 90%에 −1을 더해 0.71이 남는다.",
    ["361행", "buf", "grad", "1.9"]),

    scene("값에 적용", "버퍼를 읽고 매개변수를 고친다", "nesterov = False", [
      ...sourceStart, ...sourceBuffer,
      node("read", "366행 대입", "grad = 0.71", 0, 2, "accent"),
      node("write", "375행 저장", "2.71 → 2.639", 1, 2, "accent"),
    ], [["first", "clone", "second", "third", "read", "write"]],
    "366행에서 grad에 **0.71**을 넣고 375행에서 0.071을 뺀다",
    "366행에서 grad가 가리키는 값이 −1에서 buf에 든 0.71로 바뀐다. 375행에서 그 값에 학습률 0.1을 곱해 2.71에서 뺀다.",
    ["366행", "grad", "375행", "buf", "2.71"]),
  ],
};
