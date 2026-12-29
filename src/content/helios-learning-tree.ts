export type HeliosTrack = "concept" | "practice" | "reference";

export type HeliosNodeId =
  | "helios"
  | "helios-bootstrap"
  | "helios-consensus"
  | "helios-update"
  | "helios-state"
  | "helios-execution"
  | "helios-types"
  | "helios-config";

export interface HeliosNode {
  id: HeliosNodeId;
  shortTitle: string;
  question: string;
  track: HeliosTrack;
  href: string;
  parentId: HeliosNodeId | null;
  parentLabel: string;
  parentHref: string;
  region: "whole" | "consensus" | "execution" | "evidence" | "operations";
  anchors?: readonly { href: string; label: string }[];
  curriculumPrevious?: { href: string; label: string };
  curriculumNext?: { href: string; label: string };
}

export const HELIOS_NODES: readonly HeliosNode[] = [
  {
    id: "helios",
    shortTitle: "전체 흐름",
    question: "외부 RPC가 돌려준 잔액이 내가 확인한 블록의 값인지 어떻게 알까?",
    track: "concept",
    href: "/cs/blockchain/helios#overview",
    parentId: null,
    parentLabel: "Helios가 처음 읽는 블록 · 장 목차",
    parentHref: "/cs/blockchain?vol=ethereum&ch=light-start",
    region: "whole",
    curriculumPrevious: {
      href: "/cs/blockchain/robinhood-chain-settlement#limits",
      label: "로빈후드 체인의 정산",
    },
    curriculumNext: { href: "/cs/blockchain/helios-bootstrap#overview", label: "첫 기준점" },
  },
  {
    id: "helios-bootstrap",
    shortTitle: "첫 기준점",
    question: "체크포인트 루트 하나에서 첫 저장 상태(LightClientStore)를 어떻게 만들까?",
    track: "concept",
    href: "/cs/blockchain/helios-bootstrap#overview",
    parentId: "helios",
    parentLabel: "헬리오스 · 신뢰할 기준점",
    parentHref: "/cs/blockchain/helios#trust-preparation",
    region: "consensus",
    curriculumPrevious: { href: "/cs/blockchain/helios#return-map", label: "전체 흐름" },
    curriculumNext: { href: "/cs/blockchain/helios-types#overview", label: "갱신 형식" },
  },
  {
    id: "helios-types",
    shortTitle: "갱신 형식",
    question: "비콘 API의 JSON 한 건을 해당 포크에 맞는 검증 입력으로 어떻게 바꿀까?",
    track: "concept",
    href: "/cs/blockchain/helios-types#overview",
    parentId: "helios",
    parentLabel: "헬리오스 · 증거 형식",
    parentHref: "/cs/blockchain/helios#evidence-boundary",
    region: "evidence",
    curriculumPrevious: { href: "/cs/blockchain/helios-bootstrap#return-map", label: "첫 기준점" },
    curriculumNext: { href: "/cs/blockchain/helios-consensus#overview", label: "합의 검증" },
  },
  {
    id: "helios-consensus",
    shortTitle: "합의 검증",
    question: "갱신 자료의 헤더와 위원회, 서명을 어떤 순서로 검증할까?",
    track: "concept",
    href: "/cs/blockchain/helios-consensus#overview",
    parentId: "helios",
    parentLabel: "헬리오스 · 합의 검증",
    parentHref: "/cs/blockchain/helios#trust-preparation",
    region: "consensus",
    curriculumPrevious: { href: "/cs/blockchain/helios-types#return-map", label: "갱신 형식" },
    curriculumNext: { href: "/cs/blockchain/helios-update#overview", label: "저장 반영" },
  },
  {
    id: "helios-update",
    shortTitle: "저장 반영",
    question: "검증을 마친 자료가 잠정 헤더와 확정 헤더, 위원회를 언제 바꿀까?",
    track: "concept",
    href: "/cs/blockchain/helios-update#overview",
    parentId: "helios-consensus",
    parentLabel: "합의 · 갱신 검사와 저장",
    parentHref: "/cs/blockchain/helios-consensus#sync-loop",
    region: "consensus",
    curriculumPrevious: { href: "/cs/blockchain/helios-consensus#return-map", label: "합의 검증" },
    curriculumNext: { href: "/cs/blockchain/helios-state#overview", label: "계정 조회" },
  },
  {
    id: "helios-state",
    shortTitle: "계정 조회",
    question: "계정과 저장소 값이 검증한 상태 루트에 속하는지 어떻게 확인할까?",
    track: "concept",
    href: "/cs/blockchain/helios-state#overview",
    parentId: "helios",
    parentLabel: "헬리오스 · 실행 상태의 증명",
    parentHref: "/cs/blockchain/helios#request-path",
    region: "execution",
    curriculumPrevious: { href: "/cs/blockchain/helios-update#return-map", label: "저장 반영" },
    curriculumNext: { href: "/cs/blockchain/helios-execution#overview", label: "실행 요청" },
  },
  {
    id: "helios-execution",
    shortTitle: "실행 요청",
    question: "검증한 블록과 증명으로 확인한 상태를 써서 JSON-RPC 요청을 어떻게 실행할까?",
    track: "concept",
    href: "/cs/blockchain/helios-execution#overview",
    parentId: "helios-state",
    parentLabel: "상태 증명 · 검증한 값으로 직접 실행",
    parentHref: "/cs/blockchain/helios-state#return-map",
    region: "execution",
    curriculumPrevious: { href: "/cs/blockchain/helios-state#return-map", label: "계정 조회" },
    curriculumNext: { href: "/cs/blockchain/helios-config#overview", label: "설정과 운영" },
  },
  {
    id: "helios-config",
    shortTitle: "설정과 운영",
    question: "네트워크와 체크포인트, 접속점과 캐시 설정을 어떤 순서로 적용하며 실패하면 어떻게 복구할까?",
    track: "practice",
    href: "/cs/blockchain/helios-config#overview",
    parentId: "helios",
    parentLabel: "헬리오스 · 신뢰하는 출처와 실행 환경",
    parentHref: "/cs/blockchain/helios#boundary",
    region: "operations",
    curriculumPrevious: { href: "/cs/blockchain/helios-execution#return-map", label: "실행 요청" },
    curriculumNext: { href: "/cs/blockchain/kohaku-provider#overview", label: "Kohaku Provider" },
    anchors: [
      { href: "/cs/blockchain/helios#trust-preparation", label: "합의와 실행을 잇는 블록" },
      { href: "/cs/blockchain/helios-bootstrap#overview", label: "체크포인트의 출처" },
      { href: "/cs/blockchain/helios-consensus#sync-loop", label: "동기화와 저장 상태" },
      { href: "/cs/blockchain/helios-state#overview", label: "증명으로 확인할 수 있는 범위" },
    ],
  },
] as const;

export function getHeliosNode(id: HeliosNodeId) {
  const node = HELIOS_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Helios 학습 노드를 찾을 수 없습니다: ${id}`);
  return node;
}

export function getHeliosTrackNodes(track: HeliosTrack) {
  return HELIOS_NODES.filter((node) => node.track === track);
}
