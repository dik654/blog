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
  ["prev", "이전 상태", "x_{t-1}"],
  ["ab", "행렬 A와 B", "각각 곱함"],
  ["next", "새 상태", "x_t"],
  ["s4", "S4", "A·B·C 고정"],
  ["mamba", "Mamba", "Δ가 달라짐"],
  ["scan", "병렬 스캔", "GPU로 계산"],
  ["ssd", "SSD", "같은 행렬 곱"],
];

export const SSM_HEAD_SHORT: ShortExplainerSpec = {
  id: "las-head-ssm",
  tag: "상태 갱신",
  question: "S4와 Mamba는 토큰마다 같은 규칙으로 상태를 갱신할까?",
  scenes: [
    {
      label: "갱신",
      title: "이전 상태와 현재 입력에 각각 행렬을 곱한다",
      subtitle: "4절 · 행렬과 벡터의 곱",
      diagram: head(SSM_ALL.slice(0, 3), 2),
      takeaway: "**행렬 A와 B**를 각각 곱한 뒤 두 결과를 더해 **새 상태**를 구한다",
      narration: "이전 상태 x_{t-1}에 행렬 A를 곱하고 현재 입력에 행렬 B를 곱한다. 두 결과를 더해 새 상태 x_t를 얻는다. 여기에 행렬 C를 곱해 출력 y_t를 구한다. 선형 어텐션은 외적을 더했지만 상태 공간 모델은 행렬과 벡터의 곱으로 상태를 갱신한다.",
      mentions: ["이전 상태", "행렬 A와 B", "새 상태"],
    },
    {
      label: "S4",
      title: "S4는 추론할 때 A, B, C를 고정한다",
      subtitle: "4절 · 선형 시불변 모델",
      diagram: head(SSM_ALL.slice(0, 4), 1),
      takeaway: "**S4**는 같은 규칙을 쓰므로 합성곱 한 번으로 전체를 계산한다",
      narration: "S4는 행렬 A, B, C를 학습한 뒤 추론할 때 고정한다. 모든 위치에서 같은 규칙을 쓰므로 시퀀스 전체를 합성곱으로 한 번에 계산할 수 있다. 다만 토큰의 내용에 따라 갱신 규칙을 바꿀 수는 없다.",
      mentions: ["S4"],
    },
    {
      label: "Mamba",
      title: "Mamba에서는 입력에 따라 Δ가 달라진다",
      subtitle: "4절 · 선택적 상태 공간 모델",
      diagram: head(SSM_ALL.slice(0, 5), 1),
      takeaway: "**Mamba**는 토큰마다 새 정보를 얼마나 반영할지 조절한다",
      narration: "Mamba에서는 입력에 따라 B, C와 이산화 간격 Δ가 달라진다. 정보가 적은 토큰에서 Δ가 작으면 이전 상태를 거의 그대로 유지한다. 새 사실을 담은 토큰에서 Δ가 크면 새 입력을 더 많이 반영한다.",
      mentions: ["Mamba"],
    },
    {
      label: "스캔",
      title: "Mamba는 순환 계산을 병렬 스캔으로 처리한다",
      subtitle: "4절 · GPU에 맞춘 계산",
      diagram: head(SSM_ALL.slice(0, 6), 1),
      takeaway: "**병렬 스캔**을 쓰면 긴 시퀀스도 나눠서 계산할 수 있다",
      narration: "Mamba에서는 위치마다 갱신 규칙이 달라져 합성곱 한 번으로 계산할 수 없다. 대각 행렬 A를 쓰면 채널별로 상태를 독립적으로 갱신할 수 있다. GPU에 맞춘 병렬 스캔으로 긴 시퀀스를 빠르게 처리한다.",
      mentions: ["Mamba", "병렬 스캔"],
    },
    {
      label: "SSD",
      title: "선택적 SSM과 선형 어텐션은 어떤 계산을 공유할까?",
      subtitle: "4절 · 상태 공간 쌍대성",
      diagram: head(SSM_ALL, 1),
      takeaway: "**SSD**를 쓰면 두 방식을 같은 행렬 곱으로 나타낼 수 있다",
      narration: "상태 공간 쌍대성, 곧 SSD를 쓰면 선택적 상태 공간 모델과 선형 어텐션을 같은 준분리 행렬 곱으로 나타낼 수 있다. 이렇게 표현한 상태 공간 모델도 크기가 고정된 상태를 쓰고 전체 계산량은 O(n)이다.",
      mentions: ["SSD"],
    },
  ],
};

const HYBRID_ALL: readonly Spec[] = [
  ["all", "32층 전부", "전체 어텐션"],
  ["each", "층마다 KV", "32 MiB"],
  ["kv", "KV 합계", "1 GiB", "warn"],
  ["att", "KV를 남긴 층", "4개 · 128 MiB"],
  ["sta", "상태를 쓴 층", "28개 · 1.75 MiB"],
  ["sum", "합계", "약 130 MiB"],
  ["jamba", "Jamba", "층 비율 1 : 7"],
  ["limit", "검색 성능", "측정하지 않음", "warn"],
];

export const HYBRID_HEAD_SHORT: ShortExplainerSpec = {
  id: "las-head-hybrid",
  tag: "32층 혼합 구조",
  question: "여덟 층 중 한 층만 KV를 남기면 32층의 저장량은 얼마일까?",
  scenes: [
    {
      label: "전부",
      title: "32층 모두 어텐션을 쓰면 KV에 1 GiB가 든다",
      subtitle: "6절 · 토큰 65,536개, 층마다 헤드 하나",
      diagram: head(HYBRID_ALL.slice(0, 3), 2),
      takeaway: "층마다 FP16으로 32 MiB씩 저장하면 **KV 합계**는 1 GiB다",
      narration: "토큰 65,536개를 처리할 때 각 층에서 128차원 헤드 하나씩만 비교한다. 32층 모두 키와 값을 FP16으로 저장하면 층마다 32 MiB가 든다. KV 합계는 32×32 MiB로 1 GiB다.",
      mentions: ["KV 합계"],
    },
    {
      label: "4층만",
      title: "여덟 층 중 한 층에만 KV를 남긴다",
      subtitle: "6절 · 한 층은 FP16 기록, 일곱 층은 FP32 상태",
      diagram: head(HYBRID_ALL.slice(0, 5), 2),
      takeaway: "네 묶음이면 **KV를 남긴 층**은 4개, **상태를 쓴 층**은 28개다",
      narration: "여덟 층 중 한 층에만 키와 값을 남긴다. 네 묶음이면 4×32 MiB로 128 MiB가 든다. 나머지 28층에서는 3절의 FP32 상태 행렬만 세고 정규화 벡터는 뺀다. 상태 행렬은 28×64 KiB로 1.75 MiB다.",
      mentions: ["KV를 남긴 층", "상태를 쓴 층"],
    },
    {
      label: "합계",
      title: "기록과 상태를 합치면 약 130 MiB다",
      subtitle: "6절 · 정규화 벡터를 뺀 저장량",
      diagram: head(HYBRID_ALL.slice(0, 6), 1),
      takeaway: "두 저장량의 **합계**는 1 GiB의 약 8분의 1이다",
      narration: "기록 128 MiB와 상태 행렬 1.75 MiB의 합계는 129.75 MiB다. 반올림하면 약 130 MiB다. 모든 층에 KV를 남길 때 드는 1 GiB의 약 8분의 1이다.",
      mentions: ["합계"],
    },
    {
      label: "Jamba",
      title: "Jamba는 어텐션 한 층에 Mamba 일곱 층을 쓴다",
      subtitle: "6절 · 여덟 층 중 한 층에만 KV 저장",
      diagram: head(HYBRID_ALL.slice(0, 7), 1),
      takeaway: "**Jamba**에서 가져온 값은 두 종류의 층을 섞는 비율이다",
      narration: "Jamba는 어텐션 한 층당 Mamba 일곱 층을 둔다. 이 글에서는 이 비율을 적용해 여덟 층씩 네 묶음을 계산했다. 계산을 위해 32층을 가정했다.",
      mentions: ["Jamba"],
    },
    {
      label: "한계",
      title: "기록을 남기면 검색 성능도 유지될까?",
      subtitle: "6절 · 저장량 계산의 한계",
      diagram: head(HYBRID_ALL, 1),
      takeaway: "기록은 다시 읽을 수 있다. **검색 성능**은 따로 측정하지 않았다",
      narration: "기록을 남긴 네 층은 토큰별 키와 값을 모두 조회할 수 있다. 전체의 7/8인 나머지 28층에서는 정보를 압축해 시간과 메모리를 아낀다. 검색 성능은 모델과 과제마다 다르다. 이 글에서는 검색 성능을 측정하지 않았다.",
      mentions: ["검색 성능"],
    },
  ],
};
