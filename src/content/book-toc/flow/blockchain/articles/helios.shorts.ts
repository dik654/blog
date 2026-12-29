// 장면 1 overview, 장면 2 trust-preparation, 장면 3 request-path, 장면 4 evidence-boundary, 장면 5 boundary, 장면 6 self-check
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
    zoom: { path: ["2권 이더리움", "2부 외부 결과", "4장 시작점"], origin: { x: 222, y: 25 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc20",
  tag: "가벼운 노드",
  question: "7 ETH를 믿어도 될까?",
  scenes: [
    {
      label: "잔액 요청",
      title: "주소 A의 잔액을 어떤 블록에서 읽었을까?",
      subtitle: "설명용 요청 q-7로 두 검사를 따라간다.",
      diagram: trace([["기준 블록", "기준 블록"], ["체크포인트", "C에서 출발"], ["합의 확인", "블록 H"], ["상태 루트", "R을 기록"], ["잔액 요청", "주소 A"], ["계정 증명", "P를 대조"], ["로컬 응답", "7 ETH"]]),
      takeaway: "합의와 계정을 **같은 블록**에서 확인한다.",
      narration: "체크포인트 C에서 블록 H까지 합의를 확인한다. 상태 루트 R에 계정 증명을 대조한 뒤 7 ETH를 돌려준다.",
      mentions: ["체크포인트", "블록 H", "상태 루트", "계정 증명"],
    },
    {
      label: "블록 준비",
      title: "검사에 통과한 블록을 조회 기준으로 삼는다",
      subtitle: "요청이 오기 전부터 합의 자료를 갱신한다.",
      diagram: trace([["기준 블록", "출발점 C"], ["초기 자료", "네트워크"], ["갱신 자료", "경로와 서명"], ["기간 검사", "규칙 대조"], ["저장 상태", "잠정과 확정"], ["실행 자료", "루트 대조"], ["블록 H", "상태 루트 R"]]),
      takeaway: "검증한 헤더와 **실행 자료**의 연결도 확인한다.",
      narration: "출발점 C에서 초기 자료와 갱신 자료를 받는다. 기간 검사 뒤 저장 상태를 바꾸고 블록 H와 상태 루트 R을 확인한다.",
      mentions: ["출발점 C", "초기 자료", "갱신 자료", "기간 검사"],
    },
    {
      label: "최신 블록",
      title: "조회 도중 새 블록이 생기면 어떻게 할까?",
      subtitle: "두 호출 사이에 최신 블록이 H에서 H′로 바뀐다고 하자.",
      diagram: trace([["기준 블록", "첫 조회"], ["최신 지정", "경과 시간"], ["블록 읽기", "해시 H 고정"], ["새 블록", "H′ 도착"], ["증명 요청", "여전히 H"], ["같은 루트", "R로 확인"]]),
      takeaway: "**해시 H**를 고정하면 두 호출의 기준이 같다.",
      narration: "첫 조회에서 해시 H를 고정한다. 새 블록이 도착해도 증명 요청은 여전히 H를 가리킨다.",
      mentions: ["첫 조회", "새 블록", "증명 요청", "여전히 H"],
    },
    {
      label: "두 조건",
      title: "하나라도 맞지 않으면 잔액을 보류한다",
      subtitle: "잔액 7과 두 검사의 참값을 구분한다.",
      diagram: trace([["기준 블록", "체크포인트 C"], ["합의 검사", "C에서 H"], ["첫 조건", "참"], ["상태 루트", "H의 R"], ["계정 검사", "A의 잔액 7"], ["둘째 조건", "참"], ["둘 다 참", "7 ETH 반환"]]),
      takeaway: "같은 H에서 **둘 다 참**이어야 한다.",
      narration: "합의 검사에서 첫 조건이 참이어도 계정 검사가 남는다. 둘 다 참일 때만 7 ETH를 돌려준다.",
      mentions: ["합의 검사", "첫 조건", "계정 검사", "둘 다 참"],
    },
    {
      label: "오류 분류",
      title: "답이 없을 때와 틀릴 때를 구분한다",
      subtitle: "한 요청의 서로 다른 사례를 비교한다.",
      diagram: trace([["기준 블록", "요청 q-7"], ["첫 사례", "루트 불일치"], ["무효", "응답 거절"], ["둘째 사례", "시간 초과"], ["응답 없음", "판정 보류"], ["셋째 사례", "기능 없음"], ["미지원", "검증 불가"]]),
      takeaway: "**응답 없음**과 틀린 값은 다른 결과다.",
      narration: "첫 사례의 루트 불일치는 무효다. 둘째 사례인 시간 초과와 셋째 사례인 미지원은 별도 기록으로 남긴다.",
      mentions: ["첫 사례", "루트 불일치", "무효", "둘째 사례"],
    },
    {
      label: "확인 질문",
      title: "7이라는 숫자에 어떤 기록을 붙일까?",
      subtitle: "호출자가 받는 값과 검증용 기록을 나눈다.",
      diagram: trace([["기준 블록", "주소 A"], ["선택 기준", "체크포인트 C"], ["블록 해시", "H 고정"], ["루트", "R 대조"], ["증명 P", "검사 통과"], ["반환값", "7 ETH"], ["검증 기록", "H와 R 유지"]]),
      takeaway: "재현하려면 **검증 기록**도 있어야 한다.",
      narration: "주소 A의 반환값은 7 ETH다. 블록 해시 H와 루트 R, 증명 P의 검사 결과는 검증 기록에 남긴다.",
      mentions: ["주소 A", "블록 해시", "루트", "증명 P"],
    },
  ],
};
