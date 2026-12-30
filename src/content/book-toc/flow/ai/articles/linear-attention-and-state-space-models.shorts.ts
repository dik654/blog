// 장면 1 problem, 장면 2 kernel-trick, 장면 3 recurrent-state, 장면 4 ssm, 장면 5 tradeoff, 장면 6 hybrid
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/linear-attention-and-state-space-models(1권 5부 15장 15.1절). 장 층(chapter:long-context)의 "선형·SSM" 칸(C1·R0)을 확대한 그림이다.
 * 장면 i ↔ 본문 절(6개, 순서 그대로): 위 주석의 목록과 같다. paper-linear-attention·paper-s4·paper-mamba·paper-mamba2-ssd·paper-jamba는 절이 아니라 인용 블록이다.
 * 무대 틀: 주인공 "토큰 기록"(속이 빈 분홍 원)은 장 층과 같은 자리(C0·R0)에 있고, 첫 장면은 장 층의 해당 장면(선형·SSM 칸이 켜진 상태)과 같다.
 * 숫자는 모두 글에 있는 값이다: d=128, 64K 토큰에서 어텐션 KV 32 MiB와 고정 state 64 KiB(512배), φ(K)ᵀV는 128×128 원소 16,384개,
 * 간섭 없이 꺼낼 연관은 대략 d개(128 근처), 32층 중 4층만 attention이면 약 130 MiB로 전부 attention일 때 1 GiB보다 약 8배 작다.
 * 질문 하나: 과거 토큰 기록을 다시 훑지 않고 고정 크기 state 하나로 어떻게 이어갈까?
 */
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "긴 문맥", "선형·SSM"], origin: { x: 222, y: 99 } } as const;

type Spec = readonly [label: string, role: string, tone?: ShortNode["tone"]];
const SLOTS = [
  { id: "s1", x: C[1], y: R[0] },
  { id: "s2", x: C[1], y: R[1] },
  { id: "s3", x: C[0], y: R[1] },
  { id: "s4", x: C[0], y: R[2] },
  { id: "s5", x: C[1], y: R[2] },
  { id: "s6", x: C[1], y: R[3] },
  { id: "s7", x: C[0], y: R[3] },
] as const;

/** 기록을 그대로 두는 방법과 상태를 갱신하는 방법은 대안이다. 선형 어텐션과 SSM도 상태에서 갈라진다. */
function scene(
  label: string,
  title: string,
  subtitle: string,
  reqRole: string,
  steps: readonly Spec[],
  takeaway: string,
  narration: string,
  mentions: readonly string[],
) {
  const nodes: ShortNode[] = [{ id: "req", label: "토큰 기록", role: reqRole, x: C[0], y: R[0], tone: "accent" }];
  steps.forEach(([l, role, tone], i) => {
    const slot = SLOTS[i];
    nodes.push({ id: slot.id, label: l, role, x: slot.x, y: slot.y, tone: tone ?? (i === steps.length - 1 ? "accent" : "base") });
  });
  const parents = ["req", "req", "s2", "s3", "s2", "s4", "s6"];
  const edges = steps.map((_, i) => ({ from: parents[i], to: SLOTS[i].id }));
  const last = SLOTS[steps.length - 1].id;
  return {
    label,
    title,
    subtitle,
    diagram: {
      nodes,
      edges,
      pulses: (steps.length === 2 ? edges : edges.slice(-1)).map((edge) => ({ ...edge, kind: "payload" as const })),
      zoom: ZOOM,
      highlight: steps.length === 2 ? [SLOTS[0].id, last] : [last],
    },
    takeaway,
    narration,
    mentions,
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-linear-ssm",
  tag: "선형·SSM",
  question: "토큰이 늘어도 같은 공간에 담으려면?",
  scenes: [
    scene(
      "기록과 상태",
      "65,536개 토큰의 기록과 고정 크기의 상태를 비교한다",
      "1절 · 128차원 헤드 하나, 정규화 벡터 제외",
      "64K 토큰",
      [["어텐션 KV", "FP16 · 32 MiB", "muted"], ["상태 행렬", "FP32 · 64 KiB"]],
      "**어텐션 KV**는 32 MiB이고 **상태 행렬**은 64 KiB다",
      "토큰 기록 하나에 키와 값이 한 쌍씩 들어간다. 키와 값은 각각 128차원이다. FP16은 원소 하나에 2바이트를 쓴다. 토큰 65,536개의 어텐션 KV는 32 MiB다. 선형 어텐션의 상태 행렬은 128×128칸이고 FP32로 한 칸에 4바이트씩 쓰면 64 KiB다. 정규화 벡터를 빼고 비교하면 키와 값의 기록이 행렬의 512배다.",
      ["토큰 기록", "어텐션 KV", "상태 행렬"],
    ),
    scene(
      "묶는 순서",
      "φ(K)ᵀV를 먼저 구하면 토큰 수에 비례해 계산이 늘어난다",
      "2절 · 특징과 값의 차원을 고정한 경우",
      "키와 값",
      [["어텐션 KV", "FP16 · 32 MiB", "muted"], ["상태 행렬", "FP32 · 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 행렬"]],
      "모든 키를 볼 수 있다면 질의마다 같은 **φ(K)ᵀV**를 쓴다",
      "모든 위치의 키를 볼 수 있을 때는 키의 특징과 값을 먼저 묶어 φ(K)ᵀV를 만든다. 이 예에서 행렬의 크기는 128×128이고 원소는 16,384개다. 각 질의는 이 행렬을 읽는다. 특징과 값의 차원을 고정하면 길이 n의 전체 계산량이 일반적인 어텐션의 O(n²)에서 O(n)으로 줄어든다.",
      ["φ(K)ᵀV"],
    ),
    scene(
      "누적",
      "토큰마다 외적 하나를 더해 상태를 갱신한다",
      "3절 · 현재 위치까지 누적하는 순환 상태",
      "토큰 하나씩",
      [["어텐션 KV", "FP16 · 32 MiB", "muted"], ["상태 행렬", "FP32 · 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 행렬", "muted"], ["rank-1 항", "토큰마다 더함"]],
      "**rank-1 항**을 더해도 상태 행렬은 64 KiB 그대로다",
      "변환한 키와 원래 값의 외적이 rank-1 항이다. 토큰마다 이 항을 d×d 상태 행렬에 더한다. 정규화 벡터에는 변환한 키를 더한다. 갱신한 상태를 현재 질의로 읽고 정규화하면 출력 하나를 얻는다. 전체 처리 시간은 토큰 수 n에 비례한다.",
      ["rank-1 항"],
    ),
    scene(
      "SSM",
      "상태 공간 모델도 새 입력을 받아 이전 상태를 갱신한다",
      "4절 · S4와 Mamba",
      "입력 u_t",
      [["어텐션 KV", "FP16 · 32 MiB", "muted"], ["상태 행렬", "FP32 · 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 행렬", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["S4·Mamba", "행렬과 벡터의 곱"]],
      "**S4**는 갱신 규칙을 고정하고 **Mamba**는 입력에 맞춰 바꾼다",
      "선형 어텐션은 변환한 키와 원래 값의 외적을 더해 상태를 갱신했다. S4·Mamba와 같은 상태 공간 모델에서는 행렬과 벡터의 곱으로 상태를 갱신한다. S4는 추론할 때 A, B, C를 고정하므로 합성곱을 쓸 수 있다. Mamba는 입력에 따라 Δ가 달라져 새 정보를 얼마나 반영할지 조절할 수 있다.",
      ["S4·Mamba"],
    ),
    scene(
      "용량",
      "서로 다른 키가 많아지면 읽어 낸 값이 섞일 수 있다",
      "5절 · 압축할 때 생기는 간섭",
      "사실이 많음",
      [["어텐션 KV", "FP16 · 32 MiB", "muted"], ["상태 행렬", "FP32 · 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 행렬", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["S4·Mamba", "행렬과 벡터의 곱", "muted"], ["직교하는 키", "d=128, 약 128쌍", "warn"]],
      "서로 **직교하는 키**로 구분할 수 있는 쌍은 약 128개다",
      "d=128일 때 상태 행렬에 저장하는 숫자는 16,384개다. 서로 직교하는 키로 간섭 없이 구분할 수 있는 키와 값의 쌍은 대략 128개다. 이보다 많아지면 값이 섞여 검색이 부정확해질 수 있다. 전체 어텐션은 토큰별 기록을 따로 두어 이런 간섭을 피한다.",
      ["직교하는 키"],
    ),
    scene(
      "혼합 구조",
      "여덟 층 중 한 층만 KV를 남기면 32층 합계가 약 130 MiB다",
      "6절 · 토큰 65,536개, 층마다 헤드 하나",
      "8층씩 4묶음",
      [["어텐션 KV", "FP16 · 32 MiB", "muted"], ["상태 행렬", "FP32 · 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 행렬", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["S4·Mamba", "행렬과 벡터의 곱", "muted"], ["직교하는 키", "d=128, 약 128쌍", "muted"], ["혼합 구조", "KV 4층·상태 28층"]],
      "**혼합 구조**의 KV는 128 MiB, 상태 행렬은 1.75 MiB다",
      "각 층에서 헤드 하나씩만 비교하고 정규화 벡터는 뺀다. 32층 모두 키와 값을 남기면 1 GiB가 든다. 혼합 구조에서는 한 층에 기록을 남기고 일곱 층에 3절의 상태 행렬을 저장한다. 네 묶음에서 기록은 4×32 MiB이고 상태 행렬은 28×64 KiB다. 둘을 더한 129.75 MiB는 원래의 약 8분의 1이다. 네 층은 토큰별 기록을 다시 읽을 수 있다. 검색 성능은 여기서 측정하지 않았다.",
      ["혼합 구조"],
    ),
  ],
};
