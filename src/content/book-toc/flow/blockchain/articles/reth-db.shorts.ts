// 장면 1 overview, 장면 2 routing, 장면 3 schema, 장면 4 commit, 장면 5 recovery, 장면 6 read, 장면 7 evidence, 장면 8 review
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

const zoom = { path: ["3권 실행 노드", "1부 노드 시작", "3장 저장 완료"], origin: { x: 66, y: 99 } };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc42-main", tag: "저장소 세 곳", question: "세 곳에 쓴 블록은 언제 보일까?",
  scenes: [
    {
      label: "시작", title: "공개 지점은 아직 999다", subtitle: "1,000번까지 읽어도 될까?",
      diagram: { ...draw([["나눠 쓴 자료", "블록 1,000"], ["파일", "1,000"], ["공개 지점", "999"], ["재시작", "999까지"]]), zoom },
      takeaway: "재시작 뒤 999에 맞춘다",
      narration: "블록 1,000의 영수증을 파일에 썼다. 과거 값을 찾을 색인도 갱신했다. 재시작하면 999까지 공개한다. 앞질러 쓴 1,000의 기록은 정리한다.",
      mentions: ["블록 1,000", "파일", "1,000", "999", "재시작", "999까지"],
    },
    {
      label: "분류", title: "과거 색인은 따로 만든다", subtitle: "같은 블록을 왜 나눠 쓸까?",
      diagram: { ...draw([["실행 결과", "1,000번"], ["정적 파일", "영수증"], ["과거 색인", "RocksDB"], ["지금 상태", "MDBX"]]), zoom },
      takeaway: "지금 상태도 갱신한다",
      narration: "정적 파일에 순서대로 읽을 영수증과 변경 내역을 쓴다. 지금 상태와 처리 지점을 MDBX에 기록한다. 자료마다 쓰고 읽는 방식이 다르다.",
      mentions: ["정적 파일", "영수증", "지금 상태", "MDBX"],
    },
    {
      label: "정렬", title: "높은 자리부터 쓰면 순서가 맞는다", subtitle: "256 다음에 255가 올까?",
      diagram: { ...draw([["세 키", "255·256·1000"], ["낮은 자리", "00 01"], ["높은 자리", "01 00"], ["시작 키", "256"]]), zoom },
      takeaway: "시작 키 뒤의 값을 본다",
      narration: "낮은 자리부터 쓰면 256은 00 01이 된다. FF 00인 255보다 앞에 온다. 시작 키 256부터 읽을 때 1000만 뒤따라야 한다. 255도 따라오면 범위 조회 결과가 틀린다.",
      mentions: ["낮은 자리", "00 01", "시작 키", "256"],
    },
    {
      label: "확정", title: "색인 반영 뒤에도 999다", subtitle: "순서는 왜 중요할까?",
      diagram: { ...draw([["처리 중", "1,000번"], ["먼저 확정", "정적 파일"], ["색인 반영", "RocksDB"], ["마지막", "MDBX"]]), zoom },
      takeaway: "마지막에 1,000이 보인다",
      narration: "영수증을 담은 부분을 먼저 확정한다. MDBX는 여전히 999를 가리킨다. 마지막으로 MDBX를 확정하면 1,000이 보인다. 되돌릴 때는 MDBX부터 999로 내린다.",
      mentions: ["먼저 확정", "마지막", "MDBX"],
    },
    {
      label: "복구", title: "뒤진 경우에는 다시 만든다", subtitle: "어느 쪽을 고쳐야 할까?",
      diagram: { ...draw([["확인할 곳", "RocksDB"], ["앞선 경우", "1,000 대 999"], ["뒤진 경우", "999 대 1,000"], ["재구성", "색인 복원"]]), zoom },
      takeaway: "재구성이 필요한 때를 구분한다",
      narration: "앞선 경우를 보자. 1,000까지 색인을 만들고 999까지만 공개했다면 넘친 부분을 지운다. 색인이 모자라면 처리 단계를 되돌려 재구성한다. 필요한 헤더까지 모자라면 해당 헤더를 확인하는 도중 오류가 난다.",
      mentions: ["앞선 경우", "재구성"],
    },
    {
      label: "읽기", title: "디스크에도 일부가 있다", subtitle: "옮기는 동안 읽으면 빠질까?",
      diagram: { ...draw([["메모리", "1,000부터"], ["먼저 고정", "1,000"], ["디스크", "1,001까지"], ["겹친 구간", "두 블록"]]), zoom },
      takeaway: "겹친 구간은 메모리를 따른다",
      narration: "메모리에 있는 1,000부터 1,002까지 먼저 고정한다. 겹친 구간인 1,000과 1,001은 메모리에서 읽는다. 999부터 1,002까지 비는 곳이 없다.",
      mentions: ["메모리", "1,000부터", "먼저 고정", "1,000", "겹친 구간"],
    },
    {
      label: "근거", title: "확정 함수를 따라간다", subtitle: "어디에서 순서를 확인할까?",
      diagram: { ...draw([["확인 판본", "v2.8.1"], ["저장 설정", "V2"], ["확정 함수", "commit"], ["복구 규칙", "진행 비교"]]), zoom },
      takeaway: "복구 규칙에서 방향을 찾는다",
      narration: "저장 설정의 base 함수를 보면 기본으로 V2를 고른다. 복구 규칙은 RocksDB가 얼마나 진행했는지 각 단계와 비교한다. 복구에 걸리는 시간은 직접 재야 한다.",
      mentions: ["저장 설정", "V2", "복구 규칙"],
    },
    {
      label: "복습", title: "마지막 기록은 999다", subtitle: "두 곳에만 썼다면?",
      diagram: { ...draw([["중간 종료", "블록 1,000"], ["두 저장소", "1,000"], ["마지막 기록", "999"], ["조정 결과", "세 곳 999"]]), zoom },
      takeaway: "조정 결과를 대조한다",
      narration: "두 저장소에 영수증과 색인을 1,000까지 기록했다. 1,000에 해당하는 부분을 정리했다. 조정 결과 세 곳에서 읽는 마지막 블록은 모두 999다.",
      mentions: ["두 저장소", "1,000", "999", "조정 결과"],
    },
  ],
};
