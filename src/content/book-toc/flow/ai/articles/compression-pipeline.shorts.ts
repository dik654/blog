// 장면 1 overview, 장면 2 budget, 장면 3 order, 장면 4 benchmark
import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: ai/compression-pipeline(4권 7부 28장). 장 그림의 "함께 비교" 칸(C0·R3)을 확대한 그림이다.
 * 주인공 "가중치"는 24GB 장치에 올리는 weight다. 값은 글의 설명용 예시와 산수다.
 */
const ZOOM = { path: ["줄이고 짜기", "모델 경량화", "함께 비교"], origin: { x: 222, y: 250 } } as const;
type Box = readonly [label: string, role: string, x: number, y: number, tone?: ShortNode["tone"]];
const BOXES: readonly Box[] = [
  ["배포 기준", "p95·메모리 한도", C[0], R[1]],
  ["메모리 예산", "8GB→요청 8개", C[0], R[2]],
  ["단계 순서", "A→B·B→A", C[0], R[3], "warn"],
  ["같은 조건 비교", "145<150", C[1], R[3], "store"],
];

/** 가중치 상자(C0·R0)에서 시작해 절마다 상자 하나를 잇는다. 마지막 상자가 이번 장면의 새 요소다. */
function scene(count: number, role: string) {
  const nodes: ShortNode[] = [{ id: "w", label: "가중치", role, x: C[0], y: R[0], tone: "accent" }];
  BOXES.slice(0, count).forEach(([label, sub, x, y, tone], i) => nodes.push({ id: `s${i + 1}`, label, role: sub, x, y, tone: tone ?? (i === count - 1 ? "accent" : "base") }));
  const edges = BOXES.slice(0, count).map((_, i) => ({ from: i === 0 ? "w" : `s${i}`, to: `s${i + 1}` }));
  const last = edges[edges.length - 1];
  return { nodes, edges, pulses: last ? [{ ...last, kind: "payload" as const }] : [], zoom: ZOOM, highlight: [count ? `s${count}` : "w"] };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-comppipe",
  tag: "함께 비교",
  question: "무엇을 골라 승인하나?",
  scenes: [
    {
      label: "개요",
      title: "배포 기준부터 못 박고 후보를 비교한다",
      subtitle: "1절 · 기준과 baseline",
      diagram: scene(1, "배포 후보"),
      takeaway: "**배포 기준**을 먼저 정하고 후보를 만든다",
      narration: "가중치를 줄이기 전에 품질, 메모리, p95의 배포 기준을 정하고 dense baseline을 같은 환경에서 잰다. 통과한 후보만 승인한다.",
      mentions: ["가중치", "배포 기준"],
    },
    {
      label: "예산",
      title: "고정분을 빼고 남은 자리로 요청을 센다",
      subtitle: "2절 · 24GB 중 고정 16GB",
      diagram: scene(2, "weight 12GB"),
      takeaway: "**메모리 예산**의 8GB가 요청 8개가 된다",
      narration: "24GB에서 weight 12GB, 작업 공간 2GB, 여유 2GB를 빼면 8GB가 남고 요청당 1GB면 메모리 예산의 상한은 8개다.",
      mentions: ["메모리 예산", "8개"],
    },
    {
      label: "순서",
      title: "바꾸는 순서가 결과를 바꿀 수 있다",
      subtitle: "3절 · A→B와 B→A",
      diagram: scene(3, "순서 정하기"),
      takeaway: "**단계 순서**를 작은 pilot으로 비교한다",
      narration: "구조를 바꾸면 activation 통계가 달라진다. 그래서 단계 순서를 바꿔 A→B와 B→A의 결과를 같은 예산으로 비교한다.",
      mentions: ["단계 순서"],
    },
    {
      label: "비교",
      title: "같은 조건에서 결합 후보까지 함께 잰다",
      subtitle: "4절 · baseline·A·B·A+B",
      diagram: scene(4, "A+B까지"),
      takeaway: "**같은 조건 비교**에서 결합 이득이 합보다 작을 수 있다",
      narration: "설명용 예에서 A는 100→130, B는 100→120인데 A+B는 145라서 합으로 기대한 150보다 5가 적다. 같은 조건 비교에서만 이런 차이가 보인다.",
      mentions: ["같은 조건 비교"],
    },
  ],
};
