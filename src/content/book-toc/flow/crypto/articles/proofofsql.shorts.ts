// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 query-relation, 장면 5 row-space, 장면 6 statement, 장면 7 prove-path, 장면 8 proof-shape, 장면 9 verify-path, 장면 10 failure-boundaries, 장면 11 release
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
    zoom: { path: ["3권 프로그램", "2부 실행 사례", "16장 결과 보고"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "use45",
  tag: "조회 결과",
  question: "410과 4는 어떻게 확인할까?",
  scenes: [
    {
      label: "조건",
      title: "다섯 행에서 네 행을 더한 결과를 확인한다",
      subtitle: "b가 99인 행만 고른다",
      diagram: trace([["조회 조건", "b = 99"], ["원본 표", "5행"], ["조건 일치", "앞 4행"], ["반환값", "410과 4"], ["열 기록", "커밋먼트"], ["계획", "조건과 집계"], ["대조 결과", "계산 일치"]]),
      takeaway: "**반환값**은 원본 표와 계획을 함께 놓고 확인한다.",
      narration: "조회 조건에 맞는 앞 4행을 고른 뒤 반환값 410과 4가 맞는지 대조한다.",
      mentions: ["조회 조건", "앞 4행", "반환값", "410과 4"],
    },
    {
      label: "역할",
      title: "증명자와 검증자가 서로 다른 자료를 받는다",
      subtitle: "조건과 결과는 같다",
      diagram: trace([["조회 조건", "같은 쿼리"], ["증명자", "원본 열"], ["쿼리 실행", "합과 개수"], ["결과 전달", "410과 4"], ["증명", "함께 전송"], ["검증자", "열별 기록"], ["계획 검토", "같은 계획"]]),
      takeaway: "**증명자**가 원본 열을 읽으면 **검증자**는 받은 값과 기록을 대조한다.",
      narration: "증명자는 쿼리 실행 뒤 결과를 보낸다. 검증자는 확인하려던 계획과 맞는지 살핀다.",
      mentions: ["증명자", "쿼리 실행", "증명", "검증자"],
    },
    {
      label: "다섯 행",
      title: "마지막 행의 105는 왜 빠질까?",
      subtitle: "마지막 행만 b가 0이다",
      diagram: trace([["조회 조건", "b = 99"], ["첫째", "101"], ["둘째", "102"], ["셋째", "103"], ["넷째", "104"], ["다섯째", "105 제외"], ["합과 개수", "410과 4"]]),
      takeaway: "**다섯째**는 조건이 맞지 않아 합에도 개수에도 들어가지 않는다.",
      narration: "첫째부터 넷째까지의 값을 더하고 다섯째를 제외한다.",
      mentions: ["첫째", "넷째", "다섯째"],
    },
    {
      label: "표시",
      title: "합과 개수에 같은 선택 표시를 쓴다",
      subtitle: "선택하면 1을 쓴다",
      diagram: trace([["조회 조건", "행마다 확인"], ["앞 네 행", "모두 1"], ["마지막 행", "0"], ["선택 표시", "1 1 1 1 0"], ["곱의 합", "410"], ["표시의 합", "4"], ["결과", "두 값 대조"]]),
      takeaway: "**선택 표시**를 c에 곱하면 고른 행의 값만 남는다.",
      narration: "곱의 합은 410이고 표시의 합은 4다. 같은 선택 표시로 두 결과를 구한다.",
      mentions: ["선택 표시", "곱의 합", "410", "표시의 합"],
    },
    {
      label: "위치",
      title: "다섯 행을 놓으려면 주소가 세 비트 필요하다",
      subtitle: "끝 세 칸은 비워 둔다",
      diagram: trace([["조회 조건", "5행"], ["2비트", "4칸"], ["3비트", "8칸"], ["실제 행", "5칸"], ["빈자리", "3칸"], ["합 검사", "3라운드"]]),
      takeaway: "**빈자리**는 길이 표시를 보고 실제 행과 구분한다.",
      narration: "2비트로는 부족해서 3비트로 8칸을 표시한다. 실제 행은 5칸이다.",
      mentions: ["2비트", "3비트", "8칸", "실제 행"],
    },
    {
      label: "기록",
      title: "계획과 결과, 참조한 열을 순서대로 기록한다",
      subtitle: "같은 값을 다시 읽는다",
      diagram: trace([["조회 조건", "계획과 결과"], ["설정 해시", "공통 설정"], ["증명 계획", "집계 방식"], ["반환 표", "410과 4"], ["표 길이", "5행"], ["열별 값", "커밋먼트"], ["검증 기록", "메시지 추가"]]),
      takeaway: "**표 길이**와 **열별 값**도 계산을 확인하는 데 쓰인다.",
      narration: "증명 계획과 반환 표를 고정하고 표 길이와 열별 값을 검증 기록에 넣는다.",
      mentions: ["증명 계획", "반환 표", "표 길이", "열별 값"],
    },
    {
      label: "생성",
      title: "한 점에서 확인할 자료를 함께 만든다",
      subtitle: "증명자가 할 일이다",
      diagram: trace([["조회 조건", "조건 실행"], ["조회 결과", "410과 4"], ["첫 메시지", "중간 자료"], ["집계 관계", "차이의 합 0"], ["세 라운드", "점 r 선택"], ["평가값", "r에서 계산"], ["평가 증명", "한데 묶음"]]),
      takeaway: "**평가값**은 모두 같은 점 r에서 구한다.",
      narration: "조회 결과를 고정하고 집계 관계를 확인할 점 r을 정한 뒤 평가 증명을 만든다.",
      mentions: ["조회 결과", "집계 관계", "평가 증명"],
    },
    {
      label: "구현",
      title: "증명에서 열의 값을 확인할 부분을 찾는다",
      subtitle: "공통 인터페이스 CP",
      diagram: trace([["조회 조건", "증명 구조"], ["메시지", "처음과 끝"], ["합 검사", "세 라운드"], ["열의 값", "한 점에서"], ["마지막 필드", "CP"], ["방식 선택", "Dory 등"], ["다른 구현", "HyperKZG 등"]]),
      takeaway: "**마지막 필드**의 구현은 선택한 설정에 따라 달라진다.",
      narration: "열의 값을 확인하는 마지막 필드에는 Dory 등 여러 구현을 쓸 수 있다.",
      mentions: ["열의 값", "마지막 필드", "Dory 등"],
    },
    {
      label: "재현",
      title: "검증자가 같은 기록으로 세 값을 대조한다",
      subtitle: "같은 점 r에서 확인한다",
      diagram: trace([["조회 조건", "계획 확인"], ["기록 재현", "질문값 생성"], ["집계 계산", "점 r 사용"], ["결과 대조", "410과 4"], ["합 대조", "마지막 주장"], ["열 대조", "커밋먼트"], ["수용", "모두 일치"]]),
      takeaway: "**결과 대조**를 통과해도 합과 열을 더 확인한다.",
      narration: "결과 대조와 합 대조를 마친 뒤 열 대조까지 통과해야 수용한다.",
      mentions: ["결과 대조", "합 대조", "열 대조", "수용"],
    },
    {
      label: "시험",
      title: "실제로 확인한 것은 CPU 시험 세 개다",
      subtitle: "전체 집계 시험은 남았다",
      diagram: trace([["조회 조건", "공식 예제"], ["기댓값", "410과 4"], ["상태 구성", "통과"], ["합 검증", "통과"], ["단순 평가", "5행 통과"], ["통합 시험", "실행 못 함"], ["환경", "Linux 필요"]]),
      takeaway: "**통합 시험**은 세 가지 하위 시험과 구분해서 적는다.",
      narration: "상태 구성과 합 검증, 단순 평가는 통과했다. 통합 시험에는 다른 환경이 필요하다.",
      mentions: ["상태 구성", "통과", "합 검증", "통과"],
    },
    {
      label: "범위",
      title: "어느 시점의 어떤 표인지 정하고 결과를 읽는다",
      subtitle: "같은 조건에서 비교한다",
      diagram: trace([["조회 조건", "지원 문법"], ["자료 시점", "사본과 출처"], ["열 식별", "커밋먼트"], ["구현 설정", "CP와 버전"], ["비용", "시간과 크기"], ["비교 기준", "같은 장치"], ["결과 표", "410과 4"]]),
      takeaway: "**결과 표**를 읽을 때 어떤 자료와 설정을 사용했는지 함께 본다.",
      narration: "자료 시점과 구현 설정을 확인한 뒤 결과 표에서 410과 4를 읽는다.",
      mentions: ["자료 시점", "구현 설정", "결과 표", "410과 4"],
    },
  ],
};
