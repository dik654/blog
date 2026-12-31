// 장면 1 overview, 장면 2 state-ownership, 장면 3 mask-invariant, 장면 4 runtime-receipt, 장면 5 release, 장면 6 rollback
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/pruning-recovery-deployment. 4권 7부 28장 곁가지이고 "가지치기"(ai/pruning) 칸에서 갈라진다.
 * 구체물은 지운 자리를 가진 가중치다. 상한 1.25배는 본문의 f=.4, 2배 예시다.
 */
const ZOOM = { path: ["모델 경량화", "가지치기", "복구·배포"], origin: { x: 222, y: 192 } } as const;

type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[1] },
  { x: C[1], y: R[1] },
  { x: C[1], y: R[2] },
  { x: C[0], y: R[2] },
  { x: C[0], y: R[3] },
  { x: C[1], y: R[3] },
] as const;
const BOXES: readonly Box[] = [["고정 mask", "0은 계속 0"], ["상태 소유", "쓰는 주체 분리"], ["지운 자리", "W·U 모두 0"], ["실행 기록", "상한 1.25배"], ["후보 비교", "목표 개선"], ["되돌리기", "트래픽 전환"]];

/** 첫 상자에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function diagram(count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role: "지운 자리 있음", x: C[0], y: R[0], tone: "base" }];
  BOXES.slice(0, count).forEach(([label, role], i) => nodes.push({ id: `s${i + 1}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: [{ ...last, kind: "payload" as const }], zoom: ZOOM, highlight: [`s${count}`] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-pr-recover",
  tag: "28.6 더 읽기",
  question: "지운 채로 배포하나?",
  scenes: [
    {
      label: "개요",
      title: "회복 중에도 지운 연결은 살리지 않는다",
      subtitle: "1절 · fixed mask",
      diagram: diagram(1),
      takeaway: "**고정 mask** 안에서 남은 연결만 다시 맞춘다",
      narration: "recovery 동안 고정 mask가 지운 가중치는 parameter와 optimizer state에서 계속 0이어야 한다.",
      mentions: ["고정 mask", "가중치"],
    },
    {
      label: "소유",
      title: "상태마다 쓰는 주체를 하나로 둔다",
      subtitle: "2절 · 다섯 가지 상태",
      diagram: diagram(2),
      takeaway: "**상태 소유**를 나눠 두 작업이 함께 고치지 않는다",
      narration: "checkpoint, mask, optimizer state, artifact, release는 상태 소유가 각각 다르고 읽는 쪽도 다르다.",
      mentions: ["상태 소유"],
    },
    {
      label: "불변식",
      title: "갱신 뒤 W와 U에서 지운 자리만 다시 0으로 만든다",
      subtitle: "3절 · mask 재적용",
      diagram: diagram(3),
      takeaway: "**지운 자리**를 다시 0으로 만들어야 모멘텀이 연결을 되살리지 못한다",
      narration: "갱신할 가중치 W와 상태 U를 계산한 뒤 둘에 같은 마스크를 곱한다. 지운 자리는 0이 되고 남은 자리는 갱신한 값을 유지한다.",
      mentions: ["지운 자리"],
    },
    {
      label: "실행 기록",
      title: "일부만 빨라지면 전체는 덜 빨라진다",
      subtitle: "4절 · f=.4, 2배",
      diagram: diagram(4),
      takeaway: "**실행 기록**으로 실제 선택된 tactic을 센다",
      narration: "적용 구간이 .4이고 2배 빨라도 전체는 1.25배가 상한이다. 그래서 실행 기록에 chosen tactic을 남긴다.",
      mentions: ["실행 기록"],
    },
    {
      label: "승인",
      title: "더 sparse한 쪽이 아니라 나은 쪽이다",
      subtitle: "5절 · 같은 조건",
      diagram: diagram(5),
      takeaway: "**후보 비교**에서 지배당한 후보를 뺀다",
      narration: "base와 workload를 맞춘 후보 비교에서 byte, 품질, memory, latency를 함께 본다.",
      mentions: ["후보 비교"],
    },
    {
      label: "롤백",
      title: "문제가 생기면 이전 artifact로 간다",
      subtitle: "6절 · revision",
      diagram: diagram(6),
      takeaway: "**되돌리기**는 weight 복원이 아니다",
      narration: "되돌리기는 router가 가리키는 revision을 직전 artifact로 바꾸는 일이고, 지운 weight를 되살리지 않는다.",
      mentions: ["되돌리기"],
    },
  ],
};
