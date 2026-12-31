// 장면 1 answer, 장면 2 lif-dynamics, 장면 3 names, 장면 4 surrogate-gradient, 장면 5 bptt, 장면 6 brain-boundary, 장면 7 hardware, 장면 8 real-code, 장면 9 decision
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/spiking-neural-networks. 장면 i ↔ 본문 절(위 주석, 순서 그대로).
 * 장 흐름 7장의 활성화 함수 칸(C0·R1, 66·99)에서 갈라지는 곁가지다. 주인공은 전압 1.18이다.
 */
const ZOOM = { path: ["1권 이론", "신경망과 역전파", "스파이킹"], origin: { x: 66, y: 196 } } as const;

const norm = (v: string) => v.replace(/\*\*/g, "").replace(/[\s·・]/g, "").toLowerCase();
type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
] as const;

function scene(label: string, title: string, subtitle: string, reqRole: string, steps: readonly Spec[], takeaway: string, narration: string, mentions: readonly string[], textOnly: readonly string[] = []) {
  const nodes: ShortNode[] = [{ id: "req", label: "전압 1.18", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const edges = steps.map((_, i) => ({ from: i === 0 ? "req" : SLOTS[i - 1].id, to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: [{ from: steps.length > 1 ? SLOTS[steps.length - 2].id : "req", to: last, kind: "payload" as const }],
      zoom: ZOOM,
      highlight: [last],
    },
    takeaway,
    narration,
    mentions: mentions.filter((m) => norm(takeaway + narration).includes(norm(m))),
    // 다른 장면의 상자 이름이 설명 문장에 낱말로만 나온 것(값을 말할 뿐 새 상자가 아니다).
    ...(textOnly.length ? { textOnly } : {}),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-spiking",
  tag: "스파이킹 신경망",
  question: "전압이 문턱을 넘으면?",
  scenes: [
    scene(
      "한 문장",
      "전압이 문턱을 넘을 때만 1을 보낸다",
      "첫 절 · 활성화 함수 칸의 곁가지",
      "문턱 1",
      [["전압 통장", "누적"], ["문턱 1", "비교"], ["발화", "0 또는 1"]],
      "**발화**는 **문턱 1**을 넘을 때만 1이다",
      "7장 흐름의 활성화 함수 칸에서 갈라진 곁가지다. 입력을 전압에 쌓고 문턱 1을 넘으면 발화 1을 보낸다.",
      ["문턱 1", "발화"],
      ["발화 1"],
    ),
    scene(
      "계산",
      "0.48에 0.7을 더해 1.18이 된다",
      "1절 · 첫 시점",
      "u₀=0.6",
      [["1.18", "리셋 전"], ["발화 1", "문턱 초과"], ["0.18", "다음 전압"]],
      "**발화 1** 뒤에는 **0.18**이 남는다",
      "0.6의 80%에 0.7을 더해 1.18이 되고, 발화 1 뒤 1을 빼 0.18이 남는다.",
      ["발화 1", "0.18"],
    ),
    scene(
      "이름",
      "이 뉴런이 LIF, 층으로 묶으면 SNN",
      "2절 · 이름과 부호화",
      "1,0,1,0,1",
      [["LIF", "누설·누적"], ["SNN", "층·연결"], ["발화율", "읽기 규칙"]],
      "**발화율**은 **SNN**의 발화열을 읽는 한 가지 방법이다",
      "LIF 뉴런을 층으로 묶으면 SNN이다. 첫 발화 시각을 읽을 수도 있다.",
      ["SNN", "발화율"],
    ),
    scene(
      "대체",
      "역방향에만 부드러운 기울기를 쓴다",
      "3절 · 대체 기울기(surrogate), α=5",
      "첫째 시점",
      [["순방향", "0/1 step"], ["역방향", "대체 기울기"], ["0.99", "다섯째 시점"]],
      "다섯째 시점의 **대체 기울기**는 약 **0.99**다",
      "순방향은 0/1이다. 역방향은 문턱과 가까운 다섯째가 약 0.99, 먼 둘째가 약 0.04다.",
      ["역방향", "0.99"],
    ),
    scene(
      "BPTT",
      "셋째 발화의 오차가 이전 시점으로 간다",
      "4절 · 시간 역전파",
      "목표 1,0,0,0,1",
      [["셋째 발화", "불필요"], ["이전 전압", "0.8·(1−σ′)"], ["W 합산", "시점별"]],
      "**이전 전압**으로 가서 **W 합산**에 모인다",
      "셋째 발화의 오차가 이전 전압을 거쳐 거꾸로 가고 W 합산으로 모인다.",
      ["이전 전압", "W 합산"],
    ),
    scene(
      "국소",
      "Hebbian 규칙은 오답인지 모른다",
      "5절 · 국소 학습",
      "0.5·0.8",
      [["앞뒤 활동", "0.4"], ["Δw=0.04", "강화"], ["오답 정보", "없음"]],
      "**Δw=0.04**에는 **오답 정보**가 없다",
      "앞뒤 활동 0.4에 0.1을 곱해 Δw=0.04를 얻지만 오답 정보는 담기지 않는다.",
      ["Δw=0.04", "오답 정보"],
    ),
    scene(
      "에너지",
      "발화가 드물어도 23pJ가 된다",
      "6절 · 비용 범위",
      "3회 발화",
      [["연결 3pJ", "발화"], ["상태 10pJ", "매 시점"], ["전달 10pJ", "입출력"]],
      "**상태 10pJ**와 **전달 10pJ**를 빼면 안 된다",
      "연결 3pJ에 상태 10pJ, 전달 10pJ를 더해 23pJ로 밀집 20pJ보다 크다.",
      ["상태 10pJ", "전달 10pJ"],
    ),
    scene(
      "코드",
      "snnTorch에서 리셋과 기울기를 고른다",
      "7절 · 실제 코드",
      "slope=5",
      [["Leaky", "상태"], ["reset_delay", "False"], ["spikes", "1,0,1,0,1"]],
      "**reset_delay**를 끄면 **spikes**가 같아진다",
      "reset_delay=False와 slope=5로 spikes가 1,0,1,0,1이 된다.",
      ["reset_delay", "spikes"],
    ),
    scene(
      "판단",
      "표현, 학습, 실행을 따로 비교한다",
      "8절 · 선택",
      "GPU·칩",
      [["표현", "ANN·SNN"], ["학습", "BPTT·국소"], ["실행", "같은 정확도"]],
      "**학습**과 **실행**은 다른 판단이다",
      "표현, 학습, 실행을 따로 비교하고 실행은 같은 정확도로 맞춘다.",
      ["학습", "실행"],
    ),
  ],
};
