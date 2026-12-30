import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 2개(ssm, hybrid 절). 나머지 절(problem, kernel-trick, recurrent-state, tradeoff)은 절 전체를 보이는 기존 Viz를 h2 바로 아래에 둔다.
 * 값은 모두 본문에 있는 것이다: x_t=Ax_{t-1}+Bu_t, y_t=Cx_t, S4는 A·B·C를 추론 중 고정(convolution), Mamba는 Δ를 입력의 함수로(scan),
 * state space duality, 32층·KV 32 MiB·state 64 KiB, 전부 attention 1 GiB, 4층 128 MiB, 28층 약 1.75 MiB, 합계 약 130 MiB(약 8배), Jamba 1:7.
 */
const SLOTS = [
  { x: C[0], y: R[0] },
  { x: C[1], y: R[0] },
  { x: C[1], y: R[1] },
  { x: C[0], y: R[1] },
  { x: C[0], y: R[2] },
  { x: C[1], y: R[2] },
  { x: C[1], y: R[3] },
  { x: C[0], y: R[3] },
] as const;

type Spec = readonly [id: string, label: string, role: string, tone?: ShortNode["tone"]];

/** 앞 장면의 상자는 그대로 두고 마지막 장면에서 새로 더한 상자들(새 요소)만 highlight한다. 상자는 SLOTS 순서의 한 길로 이어진다. */
function head(specs: readonly Spec[], fresh: number): ShortDiagram {
  const nodes: ShortNode[] = specs.map(([id, label, role, tone], i) => ({ id, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: tone ?? (i >= specs.length - fresh ? "accent" : "base") }));
  return {
    nodes,
    edges: specs.slice(1).map(([id], i) => ({ from: specs[i][0], to: id })),
    pulses: [{ from: specs[Math.max(0, specs.length - fresh - 1)][0], to: specs[specs.length - fresh][0], kind: "request" }],
    highlight: specs.slice(specs.length - fresh).map(([id]) => id),
  };
}

const SSM_ALL: readonly Spec[] = [
  ["prev", "이전 state", "x_{t-1}"],
  ["ab", "행렬 A·B", "고정 선형결합"],
  ["next", "새 state", "x_t"],
  ["s4", "S4", "A·B·C 고정"],
  ["mamba", "Mamba", "Δ가 입력 함수"],
  ["scan", "scan", "병렬 계산"],
  ["ssd", "SSD", "두 계열 동등"],
];

export const SSM_HEAD_SHORT: ShortExplainerSpec = {
  id: "las-head-ssm",
  tag: "SSM 한 step",
  question: "같은 recurrence에서 S4와 Mamba는 어디서 갈릴까?",
  scenes: [
    {
      label: "갱신",
      title: "이전 state와 입력을 행렬 A·B로 섞어 새 state를 만든다",
      subtitle: "4절 · 행렬과 벡터의 곱",
      diagram: head(SSM_ALL.slice(0, 3), 2),
      takeaway: "**행렬 A·B**가 이전 state와 입력을 섞어 **새 state**가 된다",
      narration: "이전 state x_{t-1}과 현재 입력을 고정 행렬 A·B로 선형결합하면 새 state x_t가 나온다. 행렬 C로 이 state에서 출력 y_t를 읽는다. Linear attention의 갱신이 outer product 하나였다면 SSM의 갱신은 행렬과 벡터의 곱이다.",
      mentions: ["이전 state", "행렬 A·B", "새 state"],
    },
    {
      label: "S4",
      title: "S4는 A, B, C를 추론 중 고정한다",
      subtitle: "4절 · linear time-invariant",
      diagram: head(SSM_ALL.slice(0, 4), 1),
      takeaway: "**S4**는 고정한 덕분에 convolution으로 한 번에 계산한다",
      narration: "S4는 A, B, C를 학습하되 추론 중에는 고정된 값으로 쓴다. 그래서 전체 sequence를 convolution으로 한 번에 계산할 수 있다. 대신 모든 token을 같은 강도로 기억하거나 잊을 뿐 내용에 따라 다르게 반응하지는 못한다.",
      mentions: ["S4"],
    },
    {
      label: "Mamba",
      title: "Mamba는 Δ를 입력의 함수로 만든다",
      subtitle: "4절 · selective SSM",
      diagram: head(SSM_ALL.slice(0, 5), 1),
      takeaway: "**Mamba**는 정보가 적은 token은 거의 흘리고 새 사실은 강하게 반영한다",
      narration: "Mamba는 A, B, C와 discretization 간격 Δ를 현재 입력의 함수로 만든다. 정보가 적은 token은 Δ를 작게 만들어 state를 거의 바꾸지 않고, 새로운 사실이 담긴 token은 Δ를 크게 만들어 state에 강하게 반영한다.",
      mentions: ["Mamba"],
    },
    {
      label: "scan",
      title: "입력마다 달라지는 recurrence는 scan으로 계산한다",
      subtitle: "4절 · hardware-aware scan",
      diagram: head(SSM_ALL.slice(0, 6), 1),
      takeaway: "convolution이 사라진 자리를 **scan** 알고리즘이 메운다",
      narration: "선택은 병렬화를 어렵게 만든다. 입력에 따라 달라지는 recurrence는 convolution으로 한 번에 계산할 수 없다. Mamba는 channel마다 독립인 대각 A를 두고 GPU에서 hardware-aware scan 알고리즘으로 계산해 긴 sequence 처리 속도를 얻는다.",
      mentions: ["Mamba", "scan"],
    },
    {
      label: "SSD",
      title: "selective SSM과 linear attention은 같은 계산의 두 표현이다",
      subtitle: "4절 · state space duality",
      diagram: head(SSM_ALL, 1),
      takeaway: "**SSD**가 두 계열의 성질을 하나로 이어 준다",
      narration: "Mamba 저자들은 selective SSM과 linear attention이 같은 semiseparable 행렬 계산의 두 표현이라는 state space duality(SSD)를 보였다. 그래서 고정 크기와 O(n) 전체 비용은 SSM 계열에도 그대로 옮겨진다.",
      mentions: ["SSD"],
    },
  ],
};

const HYBRID_ALL: readonly Spec[] = [
  ["all", "32층 전부", "attention"],
  ["each", "층마다 KV", "32 MiB"],
  ["kv", "KV 합계", "1 GiB", "warn"],
  ["att", "attention 4층", "KV 128 MiB"],
  ["sta", "state 28층", "약 1.75 MiB"],
  ["sum", "합계", "약 130 MiB"],
  ["jamba", "Jamba", "attention 1 : 7"],
  ["limit", "검색 성능", "측정하지 않음", "warn"],
];

export const HYBRID_HEAD_SHORT: ShortExplainerSpec = {
  id: "las-head-hybrid",
  tag: "32층 hybrid",
  question: "32층 중 몇 층만 attention으로 남겨도 괜찮을까?",
  scenes: [
    {
      label: "전부",
      title: "32층이 모두 attention이면 KV가 1 GiB다",
      subtitle: "6절 · 기준이 되는 값",
      diagram: head(HYBRID_ALL.slice(0, 3), 2),
      takeaway: "층마다 KV 32 MiB를 남기면 **KV 합계**가 1 GiB다",
      narration: "이 글의 예로 layer가 32개라고 하자. 전부 attention이면 층마다 KV가 32 MiB이므로 합계는 32×32 MiB = 1 GiB다.",
      mentions: ["KV 합계"],
    },
    {
      label: "4층만",
      title: "8분의 1인 4층만 attention이면 KV는 128 MiB다",
      subtitle: "6절 · 나머지 28층은 state",
      diagram: head(HYBRID_ALL.slice(0, 5), 2),
      takeaway: "**attention 4층**이 정확한 기록을, **state 28층**이 압축을 맡는다",
      narration: "전체 32층 가운데 4층만 어텐션 KV를 남기면 4×32 MiB로 128 MiB를 쓴다. 나머지 28층은 고정 상태를 쓰므로 28×64 KiB로 1.75 MiB를 쓴다.",
      mentions: ["attention 4층", "state 28층"],
    },
    {
      label: "합계",
      title: "합치면 약 130 MiB로 약 8배 줄어든다",
      subtitle: "6절 · 1 GiB와 견주기",
      diagram: head(HYBRID_ALL.slice(0, 6), 1),
      takeaway: "**합계**는 전부 attention일 때보다 약 8배 작다",
      narration: "기록 128 MiB와 상태 1.75 MiB의 합계는 129.75 MiB다. 반올림하면 약 130 MiB다. 전부 어텐션으로 구성한 경우의 1 GiB와 비교하면 약 8분의 1이다.",
      mentions: ["합계"],
    },
    {
      label: "Jamba",
      title: "Jamba는 attention 1개당 Mamba 7개로 공개했다",
      subtitle: "6절 · 8개 layer마다 attention 1개",
      diagram: head(HYBRID_ALL.slice(0, 7), 1),
      takeaway: "**Jamba**의 비율이 4층이라는 예시의 근거다",
      narration: "Jamba는 attention을 Mamba 7개당 1개, 곧 8개 layer마다 1개만 두는 방식으로 공개했다. 이 글의 32-layer 예시는 그 비율을 적용한 계산이지 논문이 보고한 실제 layer 총수는 아니다.",
      mentions: ["Jamba"],
    },
    {
      label: "한계",
      title: "검색 성능이 얼마나 유지되는지는 측정하지 않았다",
      subtitle: "6절 · 구조적 근거와 측정은 다르다",
      diagram: head(HYBRID_ALL, 1),
      takeaway: "정확한 조회 통로는 남지만 **검색 성능**은 model과 과제마다 다르다",
      narration: "남은 attention layer는 여전히 token 전체를 정확히 조회할 수 있다. 다만 검색 성능이 실제로 얼마나 유지되는지는 이 글에서 측정하지 않았고 model과 과제마다 다르다. 나머지 7/8이 얻는 시간과 메모리 이득은 그대로 남는다.",
      mentions: ["검색 성능"],
    },
  ],
};
