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
  question: "토큰이 늘어도 기록을 담는 공간을 일정하게 유지하려면?",
  scenes: [
    scene(
      "기록 대 state",
      "65,536개 토큰의 기록과 고정 크기의 상태를 비교한다",
      "1절 · 같은 128차원 헤드 하나를 기준으로",
      "64K 토큰",
      [["어텐션 KV", "16비트 32 MiB", "muted"], ["고정 state", "32비트 64 KiB"]],
      "**어텐션 KV**는 32 MiB이고 선형 어텐션의 **고정 state**는 64 KiB다",
      "토큰 기록을 키와 값으로 남길 때는 한 토큰에 128개씩 두 벌이 필요하다. 한 값에 2바이트를 쓰면 65,536개 토큰의 어텐션 KV는 32 MiB다. 선형 어텐션에서 갱신하는 고정 state는 128×128개에 각각 4바이트를 써서 64 KiB다. 이 예에서 두 저장량의 비는 512배다.",
      ["토큰 기록", "어텐션 KV", "고정 state"],
    ),
    scene(
      "묶는 순서",
      "φ(K)ᵀV를 먼저 구하면 토큰 수에 비례해 계산이 늘어난다",
      "2절 · 특징의 차원을 고정한 선형 어텐션",
      "key·value",
      [["어텐션 KV", "16비트 32 MiB", "muted"], ["고정 state", "32비트 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 묶음"]],
      "**φ(K)ᵀV**를 먼저 묶으면 query는 묶음 하나만 읽는다",
      "키의 특징과 값을 먼저 묶어 φ(K)ᵀV를 만든다. 이 예에서 행렬의 크기는 128×128이고 원소는 16,384개다. 각 질의는 이 행렬을 읽는다. 특징과 값의 차원을 고정하면 길이 n의 전체 계산량이 일반적인 어텐션의 O(n²)에서 O(n)으로 줄어든다.",
      ["φ(K)ᵀV"],
    ),
    scene(
      "누적",
      "토큰마다 rank-1 항 하나를 더해 state를 갱신한다",
      "3절 · recurrent state",
      "토큰 하나씩",
      [["어텐션 KV", "16비트 32 MiB", "muted"], ["고정 state", "32비트 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함"]],
      "**rank-1 항**만 더하므로 state 크기가 그대로다",
      "토큰마다 rank-1 항 하나를 d×d state에 더해 누적하고, 현재 query로 그 state를 읽어 출력을 얻는다. state는 64 KiB로 그대로이고, 전체 시퀀스를 처리하는 시간은 토큰 수 n에 비례한다.",
      ["rank-1 항"],
    ),
    scene(
      "SSM",
      "상태 공간 모델도 새 입력을 받아 이전 상태를 갱신한다",
      "4절 · S4와 Mamba",
      "입력 u_t",
      [["어텐션 KV", "16비트 32 MiB", "muted"], ["고정 state", "32비트 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["SSM·Mamba", "행렬-벡터 곱"]],
      "**SSM**은 이전 상태와 새 입력으로 다음 상태를 구한다",
      "앞에서는 키와 값의 곱을 더해 상태를 갱신했다. 이번에는 상태 공간 모델을 살펴본다. SSM·Mamba 계열에서는 행렬과 벡터의 곱으로 상태를 갱신한다. S4는 추론할 때 A, B, C가 고정돼 합성곱으로 계산할 수 있다. Mamba는 입력에 따라 Δ가 달라져 각 토큰을 상태에 반영하는 정도를 조절한다.",
      ["SSM·Mamba"],
    ),
    scene(
      "용량",
      "사실이 용량 d를 넘으면 값이 겹쳐 써진다",
      "5절 · 검색과 압축의 교환",
      "사실이 많음",
      [["어텐션 KV", "16비트 32 MiB", "muted"], ["고정 state", "32비트 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["SSM·Mamba", "행렬-벡터 곱", "muted"], ["용량 d", "연관 약 128개", "warn"]],
      "**용량 d**를 넘는 사실은 서로 겹쳐 써진다",
      "d=128이면 간섭 없이 꺼낼 수 있는 연관은 대략 128개다. 16,384는 state가 담는 값의 개수이지 연관의 수가 아니다. 사실이 용량 d를 넘으면 값이 섞여 검색이 부정확해지고, full attention은 기록을 그대로 두어 이런 겹침이 없다.",
      ["용량 d"],
    ),
    scene(
      "hybrid",
      "32층 가운데 4층에만 토큰별 기록을 남기면 총량이 약 130 MiB다",
      "6절 · 토큰별 기록과 고정 크기 상태를 합친다",
      "32층",
      [["어텐션 KV", "16비트 32 MiB", "muted"], ["고정 state", "32비트 64 KiB", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["SSM·Mamba", "행렬-벡터 곱", "muted"], ["용량 d", "연관 약 128개", "muted"], ["hybrid", "32층 중 4층"]],
      "**hybrid** 구성은 기록 128 MiB와 상태 1.75 MiB를 함께 쓴다",
      "각 층의 헤드 하나씩만 비교한다. 32층 모두 토큰별 기록을 남기면 1 GiB다. 4층에만 남기는 hybrid 구성의 기록은 4×32 MiB다. 나머지 28층에 드는 상태 28×64 KiB를 더하면 129.75 MiB다. 원래의 약 8분의 1이다. 남은 네 층은 토큰별 기록을 검색할 수 있다. 검색 성능이 얼마나 유지되는지는 이 예에서 측정하지 않았다.",
      ["hybrid"],
    ),
  ],
};
