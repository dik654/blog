// 장면 1 overview, 장면 2 black-box, 장면 3 names, 장면 4 activation, 장면 5 forward, 장면 6 output-layer, 장면 7 mnist, 장면 8 real-code
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/neural-network(1권 2부 7장 7.2절). 장 층(chapter:neural-networks)의 "신경망" 칸(C1·R1)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(8개, 순서 그대로): 위 주석의 목록과 같다. 공통 끝 절 prediction-questions는 장면이 없다.
 * 무대 틀: 주인공 "층의 입력"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고 이 글의 값은 XOR 네 상태 (0,0)·(1,0)·(0,1)·(1,1)이다.
 * 첫 장면은 장 층의 해당 장면 상태("신경망" 칸이 켜짐)와 같다.
 * 숫자는 모두 글에 있는 값이다: 은닉 OR·NAND와 입력 (1,0)→(1,1), 결과 [0,1,1,0], z₁=2x−1·z₂=3z₁+2→6x−1과 ReLU(x≤0.5에서 2),
 * 4×2·2×2·2×1·4×1, 분산 약 100과 1/100, 로짓 [−2,2,2,−2]와 시그모이드 [0.119,0.881,0.881,0.119],
 * 784→128→10의 100,480+1,290=101,770, nn.Flatten·Linear·ReLU·CrossEntropyLoss.
 * 질문 하나: 층을 쌓으면 왜 직선의 한계를 넘을까?
 */
const ZOOM = { path: ["1권 이론", "신경망과 역전파", "신경망"], origin: { x: 66, y: 138 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

/** 층의 입력(req)에서 시작한다. XOR에서는 s1과 s3이 같은 입력을 받아 s2로 보낸다. 나머지는 순서대로 잇는다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
  parallel = false,
) {
  const nodes: ShortNode[] = [{ id: "req", label: "층의 입력", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    const output = parallel ? slot.id === "s2" : i === steps.length - 1;
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (output ? "accent" : "base") });
  });
  const edges = parallel
    ? [{ from: "req", to: "s1" }, { from: "req", to: "s3" }, { from: "s1", to: "s2" }, { from: "s3", to: "s2" }]
    : steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = parallel ? "s2" : SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: (parallel ? edges.slice(2) : edges.slice(-1)).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-neural-network",
  tag: "신경망",
  question: "층을 쌓으면 왜 직선의 한계를 넘을까?",
  scenes: [
    scene(
      "개요",
      "은닉층이 좌표를 바꾸면 직선 하나로 XOR이 갈린다",
      "1절 · 직선 하나로 못 가른 XOR",
      "XOR 네 상태",
      [["직선 하나", "XOR을 못 가름", "warn"], ["은닉층", "새 좌표로 옮김"], ["출력층", "직선으로 다시 가름"]],
      "**은닉층**이 좌표를 바꾸면 출력층의 직선이 통한다",
      "두 값이 서로 다를 때만 1을 내는 XOR을 살펴보자. 첫 층의 입력은 네 상태 (0,0)·(1,0)·(0,1)·(1,1)이다. 입력 그대로는 직선 하나로 가를 수 없지만, 은닉층이 새 좌표로 옮겨 놓으면 출력층이 그 좌표를 다시 직선으로 가른다.",
      ["층의 입력", "직선 하나", "은닉층", "출력층"],
    ),
    scene(
      "한 입력",
      "(1,0)은 OR·NAND 계산을 지나 답 1이 된다",
      "2절 · 은닉 둘이 만든 좌표",
      "입력 (1,0)",
      [["OR 계산", "하나 이상 켜져 1"], ["출력 계산", "둘 다 1이면 1"], ["NAND 계산", "하나 꺼져서 1"]],
      "(1,0)과 (0,1)은 같은 은닉 좌표 **(1,1)**로 모인다",
      "(가정) OR 계산은 입력 중 하나 이상이 1이면 1을, NAND 계산은 두 입력이 모두 1일 때만 0을 낸다. 첫 층의 입력이 (1,0)이면 두 결과가 (1,1)이어서 출력 계산이 답 1을 낸다. 같은 길로 네 결과는 [0,1,1,0]이 되고, 대각선의 두 점은 은닉 좌표 (1,1)에서 만난다.",
      ["층의 입력", "OR 계산", "NAND 계산", "출력 계산"],
      true,
    ),
    scene(
      "이름",
      "방금 본 계산에 아핀 층·활성화 함수·은닉 표현이라는 이름이 붙는다",
      "3절 · 점수, 활성화, 중간값",
      "입력 (1,0)",
      [["아핀 층", "곱하고 더함"], ["활성화 전 값", "점수 z"], ["활성화 함수", "점수를 값으로"], ["은닉 표현", "중간 좌표"]],
      "**아핀 층**이 점수를 만들고 **활성화 함수**가 값을 바꾼다",
      "입력에 가중치를 곱해 섞고 편향을 더하는 계산이 아핀 층이고, 그 직후의 점수가 활성화 전 값이다. 계단 함수나 ReLU처럼 점수를 다음 층에 넘길 값으로 바꾸는 규칙이 활성화 함수이며, 최종 답을 내기 전의 중간값을 은닉 표현이라 부른다.",
      ["아핀 층", "활성화 전 값", "활성화 함수", "은닉 표현"],
    ),
    scene(
      "합쳐짐",
      "활성화 함수가 없으면 아핀 층 두 개는 한 층으로 합쳐진다",
      "4절 · 사이에 비선형 계산이 필요하다",
      "입력 x",
      [["첫째 층", "z₁=2x−1"], ["둘째 층", "z₂=3z₁+2"], ["합친 식", "z₂=6x−1", "warn"], ["ReLU 넣기", "구간마다 다른 식"]],
      "두 층 사이에 **ReLU**를 넣으면 x≤0.5에서 값이 2로 고정되고 그 뒤부터 기울기가 6이다",
      "(가정) 첫째 층이 z₁=2x−1이고 둘째 층이 z₂=3z₁+2이면 대입해 z₂=6x−1 하나로 합칠 수 있다. 사이에 ReLU를 넣으면 x≤0.5에서는 2에 머물고 그보다 크면 기울기 6으로 늘어서 아핀 식 하나로는 합칠 수 없다.",
      ["첫째 층", "둘째 층", "합친 식", "ReLU"],
    ),
    scene(
      "행렬 모양",
      "네 상태를 행렬 하나로 묶으면 마지막 축만 바뀐다",
      "5절 · 4×2, 2×2, 2×1, 4×1",
      "네 상태",
      [["입력 X", "4×2"], ["첫 가중치", "2×2 → 은닉 4×2"], ["둘째 가중치", "2×1 → 점수 4×1"], ["다른 예", "입력 수 100"]],
      "자료 수 4는 그대로 남고 **마지막 축**만 바뀐다",
      "네 상태를 한 행에 하나씩 쌓으면 첫 층의 입력 X는 4×2다. 첫 가중치는 2×2, 둘째 가중치는 2×1이므로 마지막 점수는 4×1이다. 이제 입력이 100개인 다른 예를 보자. 입력과 가중치가 모두 독립이고 평균 0, 분산 1이면 곱한 값 100개를 더한 결과의 분산은 100이다. 가중치 분산을 1/100로 낮추면 합의 분산은 1이다.",
      ["층의 입력", "입력 X", "첫 가중치", "둘째 가중치", "초기 크기"],
    ),
    scene(
      "출력 읽기",
      "마지막 숫자는 예측하려는 사건에 맞춰 읽는다",
      "6절 · 로짓, 시그모이드, 소프트맥스",
      "은닉값 합",
      [["로짓", "[−2, 2, 2, −2]"], ["시그모이드", "0.119·0.881"], ["0.5 기준", "판정 [0,1,1,0]"], ["소프트맥스", "배타적인 K개"]],
      "**배타적인 답**이면 로짓 여러 개를 함께 비교한다",
      "(가정) 은닉값 합에 4를 곱하고 6을 빼면 로짓이 [−2,2,2,−2]이고, 시그모이드를 거친 약 [0.119,0.881,0.881,0.119]를 0.5 기준으로 판정하면 XOR 답과 같다. 답이 열 숫자 중 하나인 MNIST처럼 서로 배타적이면 로짓 열 개를 소프트맥스로 합이 1인 분포로 바꾼다.",
      ["로짓", "시그모이드", "0.5 기준", "소프트맥스"],
    ),
    scene(
      "MNIST",
      "같은 계산을 784→128→10으로 넓히면 손글씨 분류기가 된다",
      "7절 · 행렬 크기만 달라진다",
      "28×28 이미지",
      [["입력 784", "픽셀을 한 줄로"], ["은닉 128", "100,480개"], ["로짓 10", "1,290개"], ["매개변수 합계", "101,770개"]],
      "100,480개와 1,290개를 더한 **매개변수 합계**는 101,770개다",
      "28×28 흑백 이미지를 펴면 입력 784개이고, 은닉값 128개를 거쳐 숫자 0부터 9까지 로짓 10개를 낸다. 가중치와 편향은 784×128+128=100,480개와 128×10+10=1,290개를 더해 모두 101,770개이며 배치 크기는 이 수를 바꾸지 않는다.",
      ["입력 784", "은닉 128", "로짓 10", "매개변수 합계"],
    ),
    scene(
      "실제 코드",
      "PyTorch 코드가 같은 모양과 출력 약속을 그대로 쓴다",
      "8절 · Flatten, Linear, ReLU",
      "이미지 B장",
      [["Flatten", "B×784"], ["Linear·ReLU", "B×128"], ["Linear", "B×10 로짓"], ["손실 함수", "로짓을 그대로 받음"]],
      "softmax는 직접 붙이지 않고 **손실 함수**가 맡는다",
      "코드는 이미지를 784개 값으로 펴고 Linear와 ReLU를 거쳐 숫자별 로짓을 낸다. 마지막에 softmax를 직접 붙이지 않는 것은 CrossEntropyLoss가 원시 로짓을 받아 log-softmax와 정답 채점을 안정적으로 함께 처리하기 때문이다.",
      ["Flatten", "Linear", "손실 함수"],
    ),
  ],
};
