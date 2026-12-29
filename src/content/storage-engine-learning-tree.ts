export type StorageEngineTrack = "concept" | "practice" | "reference";

export interface StorageEngineAnchor {
  href: string;
  label: string;
}

export interface StorageEngineNode {
  id: "lsm-tree" | "lsm-engine-validation" | "bplus-tree" | "bplus-index-validation" | "mdbx-internals" | "mdbx-validation" | "reth-db" | "reth-db-validation" | "reth-provider" | "reth-provider-validation";
  href: string;
  shortTitle: string;
  track: StorageEngineTrack;
  mapLabel: string;
  question: string;
  parentHref: string;
  parentLabel: string;
  closure: string;
  anchors?: readonly StorageEngineAnchor[];
  paired?: StorageEngineAnchor;
}

export const STORAGE_ENGINE_NODES = [
  {
    id: "lsm-tree",
    href: "/cs/blockchain/lsm-tree#overview",
    shortTitle: "LSM",
    track: "concept",
    mapLabel: "기록을 모아 합치기",
    question: "A의 값을 7에서 9로 바꾸고 지웠을 때 시점별 답은 어떻게 남을까?",
    parentHref: "/cs/blockchain/reth#overview",
    parentLabel: "Reth의 검증·실행·저장 지도",
    closure: "LSM 트리는 복구 기록과 메모리 표에 들어간 변경을 정렬 파일로 옮긴다. 순번과 삭제 표시를 보고 조회 시점의 답을 찾는다. 그 답이 바뀌지 않도록 파일을 합친다. 정리가 입력을 따라가지 못하면 쓰기를 늦추거나 멈춘다.",
    paired: {
      href: "/cs/blockchain/lsm-engine-validation#overview",
      label: "LSM 엔진 검증",
    },
  },
  {
    id: "lsm-engine-validation",
    href: "/cs/blockchain/lsm-engine-validation#overview",
    shortTitle: "LSM 검증",
    track: "practice",
    mapLabel: "복구와 쓰기 지연 확인",
    question: "LSM 설정을 바꿔도 된다고 판단하려면 어떤 복구 증거와 측정값이 필요할까?",
    parentHref: "/cs/blockchain/lsm-tree#return-map",
    parentLabel: "LSM의 쓰기와 읽기, 병합",
    closure: "같은 자료와 장비로 두 설정을 시험한다. 장애 뒤 값과 삭제 내역, 같은 시점을 재현해 읽은 결과를 먼저 대조한다. 이어서 복구 기록과 정렬 파일, 병합에 쓴 바이트와 쓰기 지연, 오래 걸리는 요청의 응답 시간을 비교한다. 결정할 때는 소스와 설정, 자료, 결과와 되돌릴 대상까지 남긴다.",
    anchors: [
      { href: "/cs/blockchain/lsm-tree#write-path", label: "복구 기록과 응답 시점" },
      { href: "/cs/blockchain/lsm-tree#read-path", label: "순번과 삭제 표시" },
      { href: "/cs/blockchain/lsm-tree#compaction", label: "병합과 밀린 작업" },
    ],
  },
  {
    id: "bplus-tree",
    href: "/cs/blockchain/bplus-tree#overview",
    shortTitle: "B+ tree",
    track: "concept",
    mapLabel: "페이지를 둘로 나누기",
    question: "한 페이지에 여러 갈래를 두면 조회와 순서 탐색은 어떻게 달라질까?",
    parentHref: "/cs/blockchain/reth#overview",
    parentLabel: "Reth의 검증·실행·저장 지도",
    closure: "B+ 트리에서는 경곗값을 따라 잎까지 내려간다. 그다음 옆 잎으로 옮겨 가며 순서대로 읽는다. 삽입과 삭제 때는 부모에 적힌 경계와 이웃 연결도 고쳐 순서와 모든 잎의 깊이를 유지한다. 실제 제품의 삭제 규칙은 이 모형과 다를 수 있다.",
    paired: {
      href: "/cs/blockchain/bplus-index-validation#overview",
      label: "B+ tree 구현 검증",
    },
  },
  {
    id: "bplus-index-validation",
    href: "/cs/blockchain/bplus-index-validation#overview",
    shortTitle: "B+ 검증",
    track: "practice",
    mapLabel: "경계와 복구 확인",
    question: "페이지 형식이나 분할 방식을 바꾸려면 무엇을 먼저 확인해야 할까?",
    parentHref: "/cs/blockchain/bplus-tree#return-map",
    parentLabel: "B+ 트리의 페이지와 조회, 갱신",
    closure: "페이지 형식과 비교 규칙을 맞춘 뒤 용량의 앞뒤에 해당하는 입력과 중간 종료를 시험한다. 색인을 다시 연 뒤 키 하나와 범위를 읽은 답은 독립 대조표와 비교하고 페이지 연결도 확인한다. 복구가 정확할 때만 페이지 비용과 느린 요청의 응답 시간을 비교한다.",
    anchors: [
      { href: "/cs/blockchain/bplus-tree#page-layout", label: "한 쪽의 용량과 분기 수" },
      { href: "/cs/blockchain/bplus-tree#search-range", label: "단건 조회와 범위 조회" },
      { href: "/cs/blockchain/bplus-tree#updates", label: "분할과 삭제에서 지킬 조건" },
    ],
  },
  {
    id: "mdbx-internals",
    href: "/cs/blockchain/mdbx-internals#overview",
    shortTitle: "MDBX",
    track: "concept",
    mapLabel: "읽는 시점과 페이지 회수",
    question: "먼저 읽던 쪽이 예전 값을 보는 동안 바뀐 값을 어떻게 저장할까?",
    parentHref: "/cs/blockchain/reth#overview",
    parentLabel: "Reth의 검증·실행·저장 지도",
    closure: "MDBX는 파일의 위치를 가상 주소에 연결한다. 먼저 읽기 시작한 쪽은 기존 뿌리에서 출발한다. 쓰는 쪽은 바뀐 잎부터 뿌리까지 새 경로를 만든 뒤 시작점을 알린다. 예전 페이지를 읽는 작업이 끝나야 그 페이지를 다시 쓸 수 있다.",
    paired: {
      href: "/cs/blockchain/mdbx-validation#overview",
      label: "MDBX 운영 검증",
    },
  },
  {
    id: "mdbx-validation",
    href: "/cs/blockchain/mdbx-validation#overview",
    shortTitle: "MDBX 검증",
    track: "practice",
    mapLabel: "중단 뒤 기록 대조",
    question: "새 판본이나 동기화 방식으로 바꾸려면 중단 뒤에 어떤 기록이 남아야 할까?",
    parentHref: "/cs/blockchain/mdbx-internals#return-map",
    parentLabel: "MDBX에서 읽고 쓰는 시점",
    closure: "같은 소스와 설정, 파일 시스템과 장비에서 시험한다. 페이지 기록과 새 뿌리 공개, 동기화 전후에 시험 프로그램을 멈추고 다시 연다. 그때 고른 세대와 모든 행을 독립 대조표와 비교한다. 긴 읽기와 공간 부족, 중복 값의 순서까지 확인한 뒤에 비용을 비교한다.",
    anchors: [
      { href: "/cs/blockchain/mdbx-internals#page-map", label: "파일 연결과 페이지 폴트" },
      { href: "/cs/blockchain/mdbx-internals#transaction", label: "경로 복사와 새 뿌리 공개" },
      { href: "/cs/blockchain/mdbx-internals#reclaim", label: "읽는 시점과 페이지 회수" },
      { href: "/cs/blockchain/mdbx-internals#dupsort", label: "DUPSORT의 순서" },
    ],
  },
  {
    id: "reth-db",
    href: "/cs/blockchain/reth-db#overview",
    shortTitle: "Reth 저장",
    track: "concept",
    mapLabel: "세 저장소의 공개 지점",
    question: "세 곳에 나눠 쓴 블록을 한 시점의 값으로 읽으려면 무엇을 먼저 확정할까?",
    parentHref: "/cs/blockchain/reth#overview",
    parentLabel: "Reth의 검증·실행·저장 지도",
    closure: "Reth의 Storage V2는 정적 파일과 RocksDB에 먼저 쓴 뒤 MDBX에서 기록을 확정한다. 그때까지 디스크에서 공개하는 마지막 블록은 그대로다. 재시작하면 앞선 자료는 잘라 내고 모자란 색인은 다시 만든다. 한 번의 조회에서 서로 다른 시점의 결과가 섞이지 않게 한다.",
    paired: {
      href: "/cs/blockchain/reth-db-validation#overview",
      label: "Reth 저장 검증",
    },
  },
  {
    id: "reth-db-validation",
    href: "/cs/blockchain/reth-db-validation#overview",
    shortTitle: "Reth 검증",
    track: "practice",
    mapLabel: "이전과 중단, 복구",
    question: "V1에서 V2로 옮기다 멈췄을 때 같은 체인으로 돌아왔음을 어떻게 확인할까?",
    parentHref: "/cs/blockchain/reth-db#return-map",
    parentLabel: "Reth에서 세 저장소에 쓰고 읽는 순서",
    closure: "원본을 보존하고 사본을 옮기며 단계별로 중단한다. MDBX의 처리 지점과 정적 파일의 구간, RocksDB의 색인과 다시 연 뒤의 조회 결과를 대조한다. 실행 파일과 세 저장소를 함께 되돌릴 수 있어야 한다. 측정 전에는 제안으로 남긴다.",
    anchors: [
      { href: "/cs/blockchain/reth-db#routing", label: "V2의 저장 위치" },
      { href: "/cs/blockchain/reth-db#commit", label: "세 곳에서 기록을 확정하는 순서" },
      { href: "/cs/blockchain/reth-db#recovery", label: "공개 지점과 복구" },
      { href: "/cs/blockchain/reth-db#read", label: "한 시점의 조회" },
    ],
  },
  {
    id: "reth-provider",
    href: "/cs/blockchain/reth-provider#overview",
    shortTitle: "상태 조회",
    track: "concept",
    mapLabel: "한 블록의 상태 조회",
    question: "메모리와 디스크에 나뉜 잔액과 저장 칸을 어떻게 한 시점의 값으로 읽을까?",
    parentHref: "/cs/blockchain/reth-db#return-map",
    parentLabel: "Reth가 세 저장소에서 공개하는 지점",
    closure: "최신 상태와 과거 상태, 대기 중인 상태 중 하나를 고른다. 선택한 블록을 실행한 뒤의 변경분에서 값을 찾거나 삭제를 확인하면 거기서 끝낸다. 해당 기록이 없을 때만 이력이나 같은 시점에 맞춘 디스크의 값을 읽는다. 메모리부터 고정해야 디스크로 옮기는 도중에 빠지는 구간이 없다.",
    paired: {
      href: "/cs/blockchain/reth-provider-validation#overview",
      label: "Reth Provider 운영 검증",
    },
  },
  {
    id: "reth-provider-validation",
    href: "/cs/blockchain/reth-provider-validation#overview",
    shortTitle: "조회 검증",
    track: "practice",
    mapLabel: "저장과 체인 변경 뒤의 조회",
    question: "자료를 옮기거나 기준 체인이 바뀐 뒤 상태 조회 코드를 어떻게 점검할까?",
    parentHref: "/cs/blockchain/reth-provider#return-map",
    parentLabel: "Reth가 한 블록의 상태를 읽는 순서",
    closure: "같은 해시를 지정한 요청으로 자료 이동과 부분 저장, 기준 체인 변경과 이력 정리, 재시작 전후를 시험한다. 값과 상태 루트, 증명과 오류 종류가 기준 구현과 같은지 확인한다. 다른 시점이 섞이거나 이력이 없어 난 오류가 숨겨지면 기각한다. 정확성과 복구를 확인한 뒤에 응답 시간과 자원 사용량을 비교한다.",
    anchors: [
      { href: "/cs/blockchain/reth-provider#selector", label: "최신과 과거, 대기 중인 상태" },
      { href: "/cs/blockchain/reth-provider#snapshot", label: "메모리와 디스크를 읽는 순서" },
      { href: "/cs/blockchain/reth-provider#overlay", label: "변경 기록을 먼저 확인하는 이유" },
      { href: "/cs/blockchain/reth-provider#history", label: "이력과 현재 표를 찾는 경우" },
    ],
  },
] as const satisfies readonly StorageEngineNode[];

export type StorageEngineNodeId = (typeof STORAGE_ENGINE_NODES)[number]["id"];

export function getStorageEngineNode(id: StorageEngineNodeId): StorageEngineNode {
  const node = STORAGE_ENGINE_NODES.find((candidate) => candidate.id === id);
  if (!node) throw new Error(`Unknown storage-engine node: ${id}`);
  return node;
}

export function getStorageEngineTrackNodes(track: StorageEngineTrack) {
  return STORAGE_ENGINE_NODES.filter((node) => node.track === track);
}
