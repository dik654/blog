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
const ZOOM = { path: ["1권 이론", "늘리고 바꾸기", "긴 문맥", "선형·SSM"], origin: { x: 222, y: 25 } } as const;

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

/** 토큰 기록(req)에서 시작해 s1→s2→…로 이어지는 같은 길. 마지막 상자가 이번 장면의 새 요소다. */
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
  question: "긴 기록을 어떻게 state로 줄일까?",
  scenes: [
    scene(
      "기록 대 state",
      "토큰 기록 32 MiB를 고정 state 64 KiB로 바꾼다",
      "1절 · 기록 대신 state",
      "64K 토큰",
      [["어텐션 KV", "32 MiB 자람", "muted"], ["고정 state", "64 KiB 고정"]],
      "길이와 무관한 **고정 state**가 KV 기록을 대신한다",
      "토큰 기록을 어텐션 KV로 그대로 남기면 d=128, 64K 토큰에서 32 MiB로 자란다. 같은 기록을 고정 state에 미리 눌러 담으면 64 KiB이고 문맥이 길어져도 변하지 않는다. 두 값의 비는 512배다.",
      ["토큰 기록", "어텐션 KV", "고정 state"],
    ),
    scene(
      "묶는 순서",
      "φ(K)ᵀV를 먼저 묶으면 O(n²)가 O(n)이 된다",
      "2절 · kernel feature map",
      "key·value",
      [["어텐션 KV", "32 MiB 자람", "muted"], ["고정 state", "64 KiB 고정", "muted"], ["φ(K)ᵀV", "128×128 묶음"]],
      "**φ(K)ᵀV**를 먼저 묶으면 query는 묶음 하나만 읽는다",
      "key와 value를 먼저 묶은 φ(K)ᵀV는 128×128, 곧 원소 16,384개다. query는 이 묶음 하나만 읽으면 되므로 비용이 O(n²)에서 O(n)으로 줄고, 토큰이 늘어도 묶음의 크기는 같다.",
      ["φ(K)ᵀV"],
    ),
    scene(
      "누적",
      "토큰마다 rank-1 항 하나를 더해 state를 갱신한다",
      "3절 · recurrent state",
      "토큰 하나씩",
      [["어텐션 KV", "32 MiB 자람", "muted"], ["고정 state", "64 KiB 고정", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함"]],
      "**rank-1 항**만 더하므로 state 크기가 그대로다",
      "토큰마다 rank-1 항 하나를 d×d state에 더해 누적하고, 현재 query로 그 state를 읽어 출력을 얻는다. state는 64 KiB로 그대로이고, 전체 시퀀스를 처리하는 시간은 토큰 수 n에 비례한다.",
      ["rank-1 항"],
    ),
    scene(
      "SSM",
      "SSM은 같은 recurrence를 행렬-벡터 곱으로 일반화한다",
      "4절 · S4와 Mamba",
      "입력 u_t",
      [["어텐션 KV", "32 MiB 자람", "muted"], ["고정 state", "64 KiB 고정", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["SSM·Mamba", "행렬-벡터 곱"]],
      "**SSM**은 갱신을 행렬과 벡터의 곱으로 일반화한다",
      "SSM·Mamba 계열은 같은 recurrence를 행렬과 벡터의 곱으로 일반화한다. S4는 A, B, C를 추론 중 고정해 convolution으로 계산하고, Mamba는 Δ를 입력의 함수로 만들어 중요한 토큰만 state에 강하게 반영한다.",
      ["SSM·Mamba"],
    ),
    scene(
      "용량",
      "사실이 용량 d를 넘으면 값이 겹쳐 써진다",
      "5절 · 검색과 압축의 교환",
      "사실이 많음",
      [["어텐션 KV", "32 MiB 자람", "muted"], ["고정 state", "64 KiB 고정", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["SSM·Mamba", "행렬-벡터 곱", "muted"], ["용량 d", "연관 약 128개", "warn"]],
      "**용량 d**를 넘는 사실은 서로 겹쳐 써진다",
      "d=128이면 간섭 없이 꺼낼 수 있는 연관은 대략 128개다. 16,384는 state가 담는 값의 개수이지 연관의 수가 아니다. 사실이 용량 d를 넘으면 값이 섞여 검색이 부정확해지고, full attention은 기록을 그대로 두어 이런 겹침이 없다.",
      ["용량 d"],
    ),
    scene(
      "hybrid",
      "32층 중 4층만 attention으로 남기면 KV가 약 8배 줄어든다",
      "6절 · 압축과 정확한 기록의 혼합",
      "32층",
      [["어텐션 KV", "32 MiB 자람", "muted"], ["고정 state", "64 KiB 고정", "muted"], ["φ(K)ᵀV", "128×128 묶음", "muted"], ["rank-1 항", "토큰마다 더함", "muted"], ["SSM·Mamba", "행렬-벡터 곱", "muted"], ["용량 d", "연관 약 128개", "muted"], ["hybrid", "32층 중 4층"]],
      "소수 층의 **hybrid**가 정확한 검색 통로를 남긴다",
      "대부분의 층을 압축하고 attention을 8분의 1인 4층만 남기면, 전부 attention일 때 1 GiB인 KV가 약 130 MiB로 약 8배 줄어든다. 남은 attention 층이 정확한 검색 통로를 맡고, 검색 성능이 얼마나 유지되는지는 이 글에서 측정하지 않았다.",
      ["hybrid"],
    ),
  ],
};
