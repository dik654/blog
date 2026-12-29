// 장면 1 overview, 장면 2 store-contract, 장면 3 write-read, 장면 4 retention, 장면 5 failure-boundaries, 장면 6 paper-reth-blobstore
import type { ShortDiagram, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const points = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2]] as const;

function draw(cells: Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "slot" + i, x: C[points[i][0]], y: R[points[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const zoom = { path: ["3권 실행 노드", "3부 전파와 조립", "8장 블롭"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc59-main", tag: "첨부 보관", question: "S₀는 언제 지울까?",
  scenes: [
    {
      label: "블롭 자료", title: "거래 해시 H₀로 다시 찾는다", subtitle: "거래와 큰 자료를 어떻게 나눌까?",
      diagram: { ...draw([["맡긴 자료", "사이드카 S₀"], ["등록 거래", "T₀"], ["거래 해시", "H₀"], ["저장한 위치", "캐시와 파일"]]), zoom },
      takeaway: "저장한 위치는 두 곳이다",
      narration: "등록 거래 중 T₀ 한 건을 보자. 거래는 대기열에 두고 블롭이 든 사이드카 S₀는 분리한다. 저장한 위치는 이 노드의 캐시와 파일이다. 블록이 확정되면 파일을 정리할 수 있다.",
      mentions: ["사이드카 S₀", "등록 거래", "T₀", "저장한 위치", "캐시와 파일"],
    },
    {
      label: "검색 키", title: "같은 해시 H₀로 조회한다", subtitle: "블록 번호로 찾으면 안 될까?",
      diagram: { ...draw([["채택된 거래", "블록 N"], ["갈래 변경", "N에서 빠짐"], ["같은 해시", "H₀ 유지"], ["저장한 값", "S₀"]]), zoom },
      takeaway: "저장한 값이 있으면 재사용한다",
      narration: "갈래 변경으로 블록 N에 들어갔던 T₀를 다시 대기열에 넣어야 한다고 하자. 저장한 값 S₀에는 블롭과 검증에 쓰인 자료가 들어 있다. 별도 색인은 버전이 붙은 해시를 H₀에 연결한다.",
      mentions: ["블록 N", "갈래 변경", "저장한 값", "S₀"],
    },
    {
      label: "쓰기와 읽기", title: "디스크 기록은 그다음이다", subtitle: "파일은 언제 읽을까?",
      diagram: { ...draw([["입력 자료", "S₀"], ["메모리 갱신", "색인과 캐시"], ["디스크 기록", "H₀ 파일"], ["캐시 누락", "파일 조회"]]), zoom },
      takeaway: "캐시에 없으면 파일을 읽는다",
      narration: "S₀를 RLP 형식으로 바꾸고 메모리 갱신을 시작한다. 색인과 캐시를 먼저 바꾼다. 캐시 누락으로 S₀를 못 찾으면 파일을 읽는다. 내용을 해석해 S₀를 얻으면 캐시에도 다시 넣는다.",
      mentions: ["S₀", "메모리 갱신", "색인과 캐시", "캐시 누락"],
    },
    {
      label: "보관 기간", title: "삭제 대기 목록에 두 건이 든다", subtitle: "N까지 확정하면 무엇이 남을까?",
      diagram: { ...draw([["세 블록", "N−1, N, N+1"], ["확정 범위", "N 이하"], ["삭제 대기", "H₁과 H₀"], ["남는 파일", "H₂"]]), zoom },
      takeaway: "남는 파일은 H₂다",
      narration: "확정 범위의 끝이 N이다. N−1과 N의 블롭 거래를 추적한 해시 H₁과 H₀를 꺼낸다. 정리 뒤 남는 파일은 N+1의 H₂다. 이 블록은 확정되지 않아 체인이 바뀌면 자료를 다시 쓸 수 있다.",
      mentions: ["확정 범위", "H₁과 H₀", "남는 파일", "H₂"],
    },
    {
      label: "저장 실패", title: "첫 조회가 캐시에서 끝난다", subtitle: "조회에 성공하면 파일도 있을까?",
      diagram: { ...draw([["등록 결과", "T₀ 성공"], ["쓰기 실패", "파일 없음"], ["첫 조회", "S₀ 반환"], ["다음 조회", "None 가능"]]), zoom },
      takeaway: "다음 조회는 실패할 수 있다",
      narration: "파일 쓰기 실패를 가정한다. T₀는 이미 대기열에 들어갔고 S₀는 캐시에 있을 수 있다. 캐시에서 S₀가 밀려난 뒤 다음 조회에서 파일도 없으면 None을 받는다. 파일은 있는데 형식이 맞지 않을 때는 오류를 받는다.",
      mentions: ["쓰기 실패", "다음 조회"],
    },
    {
      label: "근거", title: "빈 디렉터리에서 다시 시작한다", subtitle: "다시 시작하면 복구될까?",
      diagram: { ...draw([["디스크 방식", "v2.8.1"], ["시작 함수", "open"], ["빈 디렉터리", "새로 생성"], ["보관 목적", "노드 내부"]]), zoom },
      takeaway: "보관 목적은 자료의 재사용이다",
      narration: "Reth v2.8.1의 디스크 저장소는 시작 함수에서 기존 블롭 디렉터리를 지운다. 이 노드의 보관 목적은 거래에 딸린 자료를 다시 쓰는 데 있다. 이를 네트워크 전체의 자료 보존 약속으로 볼 수 없다.",
      mentions: ["v2.8.1", "시작 함수", "보관 목적"],
    },
  ],
};
