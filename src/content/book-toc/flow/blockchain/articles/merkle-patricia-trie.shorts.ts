// 장면 1 overview, 장면 2 path-encoding, 장면 3 root-proof, 장면 4 proof-failures, 장면 5 state-tries, 장면 6 evidence
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec, type ShortNode } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [label: string, role: string];
const positions = [[0, 0], [1, 0], [1, 1], [0, 1], [0, 2], [1, 2], [1, 3], [0, 3]] as const;

function trace(cells: readonly Cell[]): ShortDiagram {
  const nodes: ShortNode[] = cells.map(([label, role], i) => ({
    id: "step" + i, x: C[positions[i][0]], y: R[positions[i][1]], label, role,
    tone: i === 0 ? "accent" : i === cells.length - 1 ? "store" : "base",
  }));
  const edges = nodes.slice(1).map((node, i) => ({ from: nodes[i].id, to: node.id }));
  return {
    zoom: { path: ["2권 이더리움", "1부 실행 규칙", "1장 명령 실행"], origin: { x: 222, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc09",
  tag: "계정 위치",
  question: "이 주소의 잔액은 얼마일까?",
  scenes: [
    {
      label: "기준",
      title: "블록 헤더에서 출발한다",
      subtitle: "잔액 10을 확인할 자료를 모은다",
      diagram: trace([["명령과 주소", "찾을 주소"], ["블록 헤더", "루트 R"], ["계정 경로", "a7로 시작"], ["갈림길", "1번 칸"], ["마지막 잎", "355…"], ["읽은 잔액", "10"], ["참조 대조", "R과 일치"]]),
      takeaway: "**루트 R**에 이어지는 잎의 값이 10인지 확인한다.",
      narration: "블록 헤더의 루트 R을 기준으로 계정 경로를 따라간다. 갈림길에서 1번 칸을 골라 마지막 잎을 확인한다.",
      mentions: ["블록 헤더", "루트 R", "계정 경로", "갈림길"],
    },
    {
      label: "경로",
      title: "한 바이트를 두 칸으로 나눈다",
      subtitle: "경로를 줄여 적을 때는 표지를 붙인다",
      diagram: trace([["명령과 주소", "주소 해시"], ["32바이트", "니블 64개"], ["한 예", "0xab"], ["위 4비트", "a"], ["아래 4비트", "b"], ["연장 경로", "a 다음 b"], ["짝수 표지", "0과 채움 0"], ["두 바이트", "00 ab"]]),
      takeaway: "**연장 경로** a, b 앞에 00을 붙인다.",
      narration: "0xab를 나누면 위 4비트가 a이고 아래 4비트가 b다. 둘을 연장 경로로 묶으면 00 ab가 된다.",
      mentions: ["0xab", "위 4비트", "아래 4비트", "연장 경로"],
    },
    {
      label: "길이",
      title: "어떤 값을 상위 노드에 넣을까?",
      subtitle: "같은 형식으로 적은 뒤 바이트 수를 비교한다",
      diagram: trace([["명령과 주소", "하위 노드"], ["직렬화", "RLP"], ["첫 길이", "31바이트"], ["첫 참조", "원문 그대로"], ["둘째 길이", "32바이트"], ["둘째 참조", "해시 사용"], ["루트 계산", "항상 해시"], ["헤더와 대조", "R과 일치"]]),
      takeaway: "**32바이트**부터 해시를 사용한다. 루트는 길이와 무관하다.",
      narration: "첫 길이가 31바이트라면 원문 그대로 넣는다. 둘째 길이는 32바이트라 해시를 넣는다. 루트 계산에는 항상 해시를 쓴다.",
      mentions: ["첫 길이", "31바이트", "원문 그대로", "둘째 길이"],
    },
    {
      label: "부재",
      title: "같은 분기에서 다른 키를 찾는다",
      subtitle: "검증한 빈칸과 자료 누락을 가린다",
      diagram: trace([["명령과 주소", "찾을 경로"], ["a7 다음", "2번 칸"], ["분기 확인", "루트와 연결"], ["확인한 칸", "비어 있음"], ["판정", "계정 없음"], ["다른 경우", "분기 누락"], ["재판정", "증명 불완전"]]),
      takeaway: "**분기 누락**만으로는 부재를 확인할 수 없다.",
      narration: "a7 다음에 2번 칸이 비어 있음을 확인하면 계정이 없다. 분기 누락으로 그 칸을 보지 못했다면 판단을 보류한다.",
      mentions: ["a7 다음", "2번 칸", "비어 있음", "분기 누락"],
    },
    {
      label: "두 루트",
      title: "계약의 저장소를 확인한다",
      subtitle: "계정이 가리키는 두 번째 트라이를 따라간다",
      diagram: trace([["명령과 주소", "저장소 칸"], ["계약별 경로", "칸의 증명"], ["저장소 루트", "계정에 포함"], ["계정 경로", "계정의 증명"], ["전체 루트", "블록 헤더"], ["계정의 상태", "두 증명 확인"]]),
      takeaway: "**저장소 루트**는 계정 값 안에 담긴다.",
      narration: "칸의 증명이 저장소 루트와 맞아야 한다. 계정의 증명도 전체 루트까지 이어져야 블록 헤더에 연결된다.",
      mentions: ["칸의 증명", "저장소 루트", "계정의 증명", "전체 루트"],
    },
    {
      label: "근거",
      title: "잔액이 바뀐 뒤의 루트를 본다",
      subtitle: "문서에서 확인할 규칙과 코드에서 볼 동작을 가른다",
      diagram: trace([["명령과 주소", "기존 잔액"], ["바뀐 값", "10에서 11"], ["문서", "경로 규칙"], ["옐로 페이퍼", "상하이 판"], ["구현", "6bb0588"], ["변경된 잎", "다시 계산"], ["새 루트", "참조 갱신"], ["계정의 상태", "새 잔액 11"]]),
      takeaway: "**바뀐 값**이 있는 가지부터 위로 다시 계산한다.",
      narration: "문서와 옐로 페이퍼에서 경로 규칙과 계정 표현을 읽는다. 구현에서는 변경된 잎과 새 루트의 연결을 확인한다.",
      mentions: ["문서", "경로 규칙", "옐로 페이퍼", "구현"],
    },
  ],
};
