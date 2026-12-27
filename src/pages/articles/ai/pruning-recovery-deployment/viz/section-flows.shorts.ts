import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 본문 절 머리의 작은 흐름 그림. 숫자는 그 절 본문에 있는 값만 쓴다. */
type Box = readonly [label: string, role: string];
const SLOTS = [
  { x: C[0], y: R[1] },
  { x: C[1], y: R[1] },
  { x: C[1], y: R[2] },
  { x: C[0], y: R[2] },
  { x: C[0], y: R[3] },
  { x: C[1], y: R[3] },
] as const;

/** 첫 상자에서 시작해 장면마다 상자 하나를 잇는다. */
function chain(start: Box, boxes: readonly Box[], count: number) {
  const nodes: ShortNode[] = [{ id: "w", label: start[0], role: start[1], x: C[0], y: R[0], tone: "base" }];
  boxes.slice(0, count).forEach(([label, role], i) => nodes.push({ id: `s${i + 1}`, label, role, x: SLOTS[i].x, y: SLOTS[i].y, tone: i === count - 1 ? "accent" : "base" }));
  const edges = boxes.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  return { nodes, edges, pulses: [{ ...edges[edges.length - 1], kind: "payload" as const }], highlight: [`s${count}`] };
}

const OWNER_FLOW_BOXES: readonly Box[] = [["mask", "pruning 작업"], ["optimizer", "recovery 작업"], ["artifact", "build 작업"], ["release", "배포 시스템"]];
export const OWNER_FLOW: ShortExplainerSpec = {
  id: "pr-owner",
  tag: "상태 다섯",
  question: "누가 무엇을 쓰나?",
  scenes: [
    {
      label: "mask",
      title: "지울 자리는 pruning 쪽이 쓴다",
      subtitle: "shape 다르면 거부",
      diagram: chain(["checkpoint", "registry가 기준"], OWNER_FLOW_BOXES, 1),
      takeaway: "**mask**가 없거나 shape가 다르면 build를 거부한다",
      narration: "base checkpoint는 바꾸지 않고, mask는 pruning pipeline만 쓴다.",
      mentions: ["mask", "checkpoint"],
    },
    {
      label: "optimizer",
      title: "회복 상태는 recovery만 고친다",
      subtitle: "recovery checkpoint",
      diagram: chain(["checkpoint", "registry가 기준"], OWNER_FLOW_BOXES, 2),
      takeaway: "**optimizer** 상태가 어긋나면 일관된 지점에서 재개한다",
      narration: "optimizer state는 recovery worker가 쓰고, 문제가 있으면 마지막 일관된 checkpoint에서 재개한다.",
      mentions: ["optimizer"],
    },
    {
      label: "artifact",
      title: "실행 파일은 build pipeline이 만든다",
      subtitle: "serving이 읽음",
      diagram: chain(["checkpoint", "registry가 기준"], OWNER_FLOW_BOXES, 3),
      takeaway: "fallback이 나면 **artifact** 승격을 보류한다",
      narration: "engine artifact는 build pipeline이 쓰고 serving runtime이 읽는다.",
      mentions: ["artifact"],
    },
    {
      label: "release",
      title: "켜 둔 버전은 배포 시스템이 정한다",
      subtitle: "router·replica가 읽음",
      diagram: chain(["checkpoint", "registry가 기준"], OWNER_FLOW_BOXES, 4),
      takeaway: "**release**가 어긋나면 직전 검증 revision을 둔다",
      narration: "active release는 배포 시스템만 바꾸고 router와 replica가 읽는다.",
      mentions: ["release"],
    },
  ],
};

const RELEASE_FLOW_BOXES: readonly Box[] = [["같은 조건", "batch·길이·동시성"], ["한 표 비교", "byte·품질·지연"], ["지배 후보 제외", "나은 축 없음"]];
export const RELEASE_FLOW: ShortExplainerSpec = {
  id: "pr-release",
  tag: "승인 기준",
  question: "어느 후보를 내나?",
  scenes: [
    {
      label: "조건",
      title: "base와 workload를 똑같이 맞춘다",
      subtitle: "batch·sequence·concurrency",
      diagram: chain(["dense base", "비교 기준"], RELEASE_FLOW_BOXES, 1),
      takeaway: "**같은 조건**이어야 숫자를 견줄 수 있다",
      narration: "dense base와 후보를 같은 조건, 곧 같은 batch와 sequence, concurrency로 잰다.",
      mentions: ["같은 조건", "dense base"],
    },
    {
      label: "한 표",
      title: "여러 축을 한 표에 놓는다",
      subtitle: "worst quality·p95·fallback",
      diagram: chain(["dense base", "비교 기준"], RELEASE_FLOW_BOXES, 2),
      takeaway: "**한 표 비교**에 byte부터 fallback까지 담는다",
      narration: "artifact byte, worst quality, peak memory, p50·p95, throughput, fallback을 한 표 비교에 넣는다.",
      mentions: ["한 표 비교"],
    },
    {
      label: "제외",
      title: "모든 축에서 밀리면 뺀다",
      subtitle: "frontier",
      diagram: chain(["dense base", "비교 기준"], RELEASE_FLOW_BOXES, 3),
      takeaway: "**지배 후보 제외** 뒤 남는 것이 frontier다",
      narration: "어느 축에서도 낫지 않고 어떤 축에서는 더 나쁜 후보는 지배 후보 제외로 frontier에서 뺀다.",
      mentions: ["지배 후보 제외"],
    },
  ],
};
