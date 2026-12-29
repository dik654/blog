export type RethPipelineTrack = "concept" | "practice" | "reference";

export interface RethPipelineAnchor {
  href: string;
  label: string;
}

export interface RethPipelineNode {
  id: "reth-pipeline" | "reth-pipeline-validation";
  href: string;
  shortTitle: string;
  track: RethPipelineTrack;
  mapLabel: string;
  question: string;
  parentHref: string;
  parentLabel: string;
  closure: string;
  anchors?: readonly RethPipelineAnchor[];
  paired?: RethPipelineAnchor;
}

export const RETH_PIPELINE_NODES = [
  {
    id: "reth-pipeline",
    href: "/cs/blockchain/reth-pipeline#overview",
    shortTitle: "단계별 동기화",
    track: "concept",
    mapLabel: "저장 지점과 복구",
    question: "과거 블록을 채우다 멈춘 노드는 어디서 이어갈까?",
    parentHref: "/cs/blockchain/reth-sync#backfill-sync",
    parentLabel: "Reth가 과거 블록을 채우는 순서",
    closure: "Reth는 과거 블록을 단계별로 처리한다. 앞 단계가 저장한 자료를 받아 묶음 단위로 처리하고 결과와 진행 지점을 한꺼번에 저장한다. 공통 조상으로 돌아갈 때는 뒤 단계부터 되돌린다.",
    paired: {
      href: "/cs/blockchain/reth-pipeline-validation#overview",
      label: "저장 전후의 중단과 복구 시험",
    },
  },
  {
    id: "reth-pipeline-validation",
    href: "/cs/blockchain/reth-pipeline-validation#overview",
    shortTitle: "재시작 시험",
    track: "practice",
    mapLabel: "중단과 복구",
    question: "재시작한 노드에서 결과와 진행 지점이 일치하는지 어떻게 알까?",
    parentHref: "/cs/blockchain/reth-pipeline#return-map",
    parentLabel: "동기화 단계와 진행 지점",
    closure: "같은 사본에서 저장 전후의 중단과 잘못된 입력, 기준 체인 변경을 재현한다. 각 단계의 결과와 진행 지점, 상태 루트를 대조한다. 이전 판본으로 돌아갈 수 있어야 처리량과 복구 시간을 비교한다. 지금은 측정 전이라 제안 단계다.",
    anchors: [
      { href: "/cs/blockchain/reth-pipeline#order", label: "블록 본문을 227번까지 모았다면 보낸 사람은 어디까지 찾을까?" },
      { href: "/cs/blockchain/reth-pipeline#batch", label: "99번 다음부터 64개씩 처리하면 세 번째에는 23개가 남는다" },
      { href: "/cs/blockchain/reth-pipeline#commit", label: "처리 결과와 마지막 블록 번호를 함께 저장한다" },
      { href: "/cs/blockchain/reth-pipeline#unwind", label: "140번으로 돌아갈 때는 마지막 단계부터 거꾸로 처리한다" },
    ],
  },
] as const satisfies readonly RethPipelineNode[];

export type RethPipelineNodeId = (typeof RETH_PIPELINE_NODES)[number]["id"];

export function getRethPipelineNode(id: RethPipelineNodeId): RethPipelineNode {
  const node = RETH_PIPELINE_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Unknown Reth pipeline node: ${id}`);
  return node;
}

export function getRethPipelineTrackNodes(track: RethPipelineTrack) {
  return RETH_PIPELINE_NODES.filter((node) => node.track === track);
}
