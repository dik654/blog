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
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

const cells2 = [["조회 조건", "같은 쿼리"], ["증명자", "원본 열"], ["쿼리 실행", "합과 개수"], ["결과 전달", "410과 4"], ["증명", "함께 전송"], ["검증자", "열별 기록"], ["계획 검토", "같은 계획"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "use45-s2",
  tag: "역할",
  question: "둘은 어떤 자료를 받을까?",
  scenes: [
    {
      label: "결과 전달",
      title: "결과 전달 · 410과 4",
      subtitle: "조건과 결과는 같다",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**결과 전달** · 410과 4",
      narration: "증명자가 원본 열을 읽고 쿼리 실행을 마치면 410과 4를 얻는다.",
      mentions: ["증명자", "원본 열", "쿼리 실행", "410과 4"],
    },
    {
      label: "검증자",
      title: "검증자 · 열별 기록",
      subtitle: "조건과 결과는 같다",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**검증자** · 열별 기록",
      narration: "결과 전달 때 증명도 보낸다. 검증자는 신뢰할 수 있는 열별 기록을 준비한다.",
      mentions: ["결과 전달", "증명", "검증자", "열별 기록"],
    },
    {
      label: "계획 검토",
      title: "계획 검토 · 같은 계획",
      subtitle: "조건과 결과는 같다",
      diagram: trace(cells2),
      takeaway: "**계획 검토** · 같은 계획",
      narration: "검증자는 같은 계획과 설정을 사용해 반환한 두 값이 맞는지 확인한다.",
      mentions: ["검증자", "같은 계획"],
    },
  ],
};

const cells3 = [["조회 조건", "b = 99"], ["첫째", "101"], ["둘째", "102"], ["셋째", "103"], ["넷째", "104"], ["다섯째", "105 제외"], ["합과 개수", "410과 4"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "use45-s3",
  tag: "다섯 행",
  question: "어느 행을 더할까?",
  scenes: [
    {
      label: "셋째",
      title: "셋째 · 103",
      subtitle: "마지막 행만 b가 0이다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**셋째** · 103",
      narration: "첫째부터 셋째까지 조건에 맞는다. 더할 값은 101, 102, 103이다.",
      mentions: ["첫째", "101", "102", "셋째"],
    },
    {
      label: "다섯째",
      title: "다섯째 · 105 제외",
      subtitle: "마지막 행만 b가 0이다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**다섯째** · 105 제외",
      narration: "넷째의 104도 더한다. 다섯째의 105는 b가 0이어서 빠진다.",
      mentions: ["넷째", "104", "다섯째"],
    },
    {
      label: "합과 개수",
      title: "합과 개수 · 410과 4",
      subtitle: "마지막 행만 b가 0이다",
      diagram: trace(cells3),
      takeaway: "**합과 개수** · 410과 4",
      narration: "합과 개수는 각각 410과 4다. 다섯째는 두 계산에서 모두 빠진다.",
      mentions: ["다섯째", "합과 개수", "410과 4"],
    },
  ],
};

const cells4 = [["조회 조건", "행마다 확인"], ["앞 네 행", "모두 1"], ["마지막 행", "0"], ["선택 표시", "1 1 1 1 0"], ["곱의 합", "410"], ["표시의 합", "4"], ["결과", "두 값 대조"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "use45-s4",
  tag: "표시",
  question: "한 표시로 무엇을 구할까?",
  scenes: [
    {
      label: "선택 표시",
      title: "선택 표시 · 1 1 1 1 0",
      subtitle: "선택하면 1을 쓴다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**선택 표시** · 1 1 1 1 0",
      narration: "앞 네 행은 1, 마지막 행은 0으로 표시해 한 줄의 선택 표시를 만든다.",
      mentions: ["앞 네 행", "마지막 행", "선택 표시"],
    },
    {
      label: "표시의 합",
      title: "표시의 합 · 4",
      subtitle: "선택하면 1을 쓴다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**표시의 합** · 4",
      narration: "선택 표시와 각 값의 곱을 더해 410을 얻고 표시의 합으로 4를 얻는다.",
      mentions: ["선택 표시", "410", "표시의 합"],
    },
    {
      label: "결과",
      title: "결과 · 두 값 대조",
      subtitle: "선택하면 1을 쓴다",
      diagram: trace(cells4),
      takeaway: "**결과** · 두 값 대조",
      narration: "같은 선택 표시로 두 결과를 구하면 한쪽이 달라졌을 때 확인할 수 있다.",
      mentions: ["선택 표시", "결과"],
    },
  ],
};

const cells6 = [["조회 조건", "계획과 결과"], ["설정 해시", "공통 설정"], ["증명 계획", "집계 방식"], ["반환 표", "410과 4"], ["표 길이", "5행"], ["열별 값", "커밋먼트"], ["검증 기록", "메시지 추가"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "use45-s6",
  tag: "기록",
  question: "어떤 순서로 기록할까?",
  scenes: [
    {
      label: "반환 표",
      title: "반환 표 · 410과 4",
      subtitle: "같은 값을 다시 읽는다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**반환 표** · 410과 4",
      narration: "설정 해시와 증명 계획, 반환 표를 먼저 기록한다.",
      mentions: ["설정 해시", "증명 계획", "반환 표"],
    },
    {
      label: "열별 값",
      title: "열별 값 · 커밋먼트",
      subtitle: "같은 값을 다시 읽는다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**열별 값** · 커밋먼트",
      narration: "표 길이는 5행이다. 참조한 열별 값도 순서대로 더한다.",
      mentions: ["표 길이", "5행", "열별 값"],
    },
    {
      label: "검증 기록",
      title: "검증 기록 · 메시지 추가",
      subtitle: "같은 값을 다시 읽는다",
      diagram: trace(cells6),
      takeaway: "**검증 기록** · 메시지 추가",
      narration: "검증 기록에는 뒤이어 시작 행과 메시지도 들어간다. 양쪽이 같은 순서를 쓴다.",
      mentions: ["검증 기록"],
    },
  ],
};

const cells7 = [["조회 조건", "조건 실행"], ["조회 결과", "410과 4"], ["첫 메시지", "중간 자료"], ["집계 관계", "차이의 합 0"], ["세 라운드", "점 r 선택"], ["평가값", "r에서 계산"], ["평가 증명", "한데 묶음"]] as const;

export const SECTION_7: ShortExplainerSpec = {
  id: "use45-s7",
  tag: "생성",
  question: "평가값은 어디서 구할까?",
  scenes: [
    {
      label: "집계 관계",
      title: "집계 관계 · 차이의 합 0",
      subtitle: "증명자가 할 일이다",
      diagram: trace(cells7.slice(0, 4)),
      takeaway: "**집계 관계** · 차이의 합 0",
      narration: "조회 결과와 첫 메시지를 고정하고 입력과 출력의 차이로 집계 관계를 정한다.",
      mentions: ["조회 결과", "첫 메시지", "집계 관계"],
    },
    {
      label: "평가값",
      title: "평가값 · r에서 계산",
      subtitle: "증명자가 할 일이다",
      diagram: trace(cells7.slice(0, 6)),
      takeaway: "**평가값** · r에서 계산",
      narration: "세 라운드를 거쳐 점 r을 정한다. 필요한 평가값을 같은 r에서 계산한다.",
      mentions: ["세 라운드", "평가값", "r에서 계산"],
    },
    {
      label: "평가 증명",
      title: "평가 증명 · 한데 묶음",
      subtitle: "증명자가 할 일이다",
      diagram: trace(cells7),
      takeaway: "**평가 증명** · 한데 묶음",
      narration: "여러 평가값을 모아 하나의 평가 증명을 만든다.",
      mentions: ["평가값", "평가 증명"],
    },
  ],
};

const cells8 = [["조회 조건", "증명 구조"], ["메시지", "처음과 끝"], ["합 검사", "세 라운드"], ["열의 값", "한 점에서"], ["마지막 필드", "CP"], ["방식 선택", "Dory 등"], ["다른 구현", "HyperKZG 등"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "use45-s8",
  tag: "구현",
  question: "마지막 필드는 무엇일까?",
  scenes: [
    {
      label: "열의 값",
      title: "열의 값 · 한 점에서",
      subtitle: "공통 인터페이스 CP",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**열의 값** · 한 점에서",
      narration: "메시지와 합 검사 증명, 한 점에서 구한 열의 값이 들어 있다.",
      mentions: ["메시지", "합 검사", "열의 값", "한 점에서"],
    },
    {
      label: "방식 선택",
      title: "방식 선택 · Dory 등",
      subtitle: "공통 인터페이스 CP",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**방식 선택** · Dory 등",
      narration: "마지막 필드의 CP는 선택한 방식에 따라 달라진다. Dory 등을 쓸 수 있다.",
      mentions: ["마지막 필드", "CP", "Dory 등"],
    },
    {
      label: "다른 구현",
      title: "다른 구현 · HyperKZG 등",
      subtitle: "공통 인터페이스 CP",
      diagram: trace(cells8),
      takeaway: "**다른 구현** · HyperKZG 등",
      narration: "다른 구현에는 HyperKZG도 있다. 실제로 무엇을 썼는지는 설정으로 확인한다.",
      mentions: ["다른 구현"],
    },
  ],
};

const cells9 = [["조회 조건", "계획 확인"], ["기록 재현", "질문값 생성"], ["집계 계산", "점 r 사용"], ["결과 대조", "410과 4"], ["합 대조", "마지막 주장"], ["열 대조", "커밋먼트"], ["수용", "모두 일치"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "use45-s9",
  tag: "재현",
  question: "무엇을 대조할까?",
  scenes: [
    {
      label: "결과 대조",
      title: "결과 대조 · 410과 4",
      subtitle: "같은 점 r에서 확인한다",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**결과 대조** · 410과 4",
      narration: "기록 재현으로 같은 질문값을 얻는다. 점 r에서 계산한 값으로 결과 대조를 시작한다.",
      mentions: ["기록 재현", "결과 대조"],
    },
    {
      label: "열 대조",
      title: "열 대조 · 커밋먼트",
      subtitle: "같은 점 r에서 확인한다",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**열 대조** · 커밋먼트",
      narration: "합 대조에서는 마지막 주장을, 열 대조에서는 커밋먼트를 확인한다.",
      mentions: ["합 대조", "마지막 주장", "열 대조", "커밋먼트"],
    },
    {
      label: "수용",
      title: "수용 · 모두 일치",
      subtitle: "같은 점 r에서 확인한다",
      diagram: trace(cells9),
      takeaway: "**수용** · 모두 일치",
      narration: "세 단계가 모두 일치해야 쿼리 응답을 수용한다.",
      mentions: ["수용", "모두 일치"],
    },
  ],
};

const cells10 = [["조회 조건", "공식 예제"], ["기댓값", "410과 4"], ["상태 구성", "통과"], ["합 검증", "통과"], ["단순 평가", "5행 통과"], ["통합 시험", "실행 못 함"], ["환경", "Linux 필요"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "use45-s10",
  tag: "시험",
  question: "통과한 시험은 어디까지일까?",
  scenes: [
    {
      label: "합 검증",
      title: "합 검증 · 통과",
      subtitle: "전체 집계 시험은 남았다",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**합 검증** · 통과",
      narration: "기댓값은 410과 4다. 합 검사를 위한 상태 구성과 합 검증은 통과했다.",
      mentions: ["기댓값", "410과 4", "상태 구성", "통과"],
    },
    {
      label: "통합 시험",
      title: "통합 시험 · 실행 못 함",
      subtitle: "전체 집계 시험은 남았다",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**통합 시험** · 실행 못 함",
      narration: "5행을 쓴 단순 평가도 통과했다. 전체 통합 시험은 진행하지 못했다.",
      mentions: ["통과", "통과", "단순 평가", "통합 시험"],
    },
    {
      label: "환경",
      title: "환경 · Linux 필요",
      subtitle: "전체 집계 시험은 남았다",
      diagram: trace(cells10),
      takeaway: "**환경** · Linux 필요",
      narration: "리눅스 환경에서 blitzar 기능을 켜야 통합 시험을 실행할 수 있다.",
      mentions: ["통합 시험", "환경"],
    },
  ],
};

const cells11 = [["조회 조건", "지원 문법"], ["자료 시점", "사본과 출처"], ["열 식별", "커밋먼트"], ["구현 설정", "CP와 버전"], ["비용", "시간과 크기"], ["비교 기준", "같은 장치"], ["결과 표", "410과 4"]] as const;

export const SECTION_11: ShortExplainerSpec = {
  id: "use45-s11",
  tag: "범위",
  question: "결과와 함께 무엇을 볼까?",
  scenes: [
    {
      label: "구현 설정",
      title: "구현 설정 · CP와 버전",
      subtitle: "같은 조건에서 비교한다",
      diagram: trace(cells11.slice(0, 4)),
      takeaway: "**구현 설정** · CP와 버전",
      narration: "자료 시점을 고르고 열 식별에 쓸 커밋먼트와 구현 설정을 정한다.",
      mentions: ["자료 시점", "열 식별", "커밋먼트", "구현 설정"],
    },
    {
      label: "비교 기준",
      title: "비교 기준 · 같은 장치",
      subtitle: "같은 조건에서 비교한다",
      diagram: trace(cells11.slice(0, 6)),
      takeaway: "**비교 기준** · 같은 장치",
      narration: "비용은 같은 작업과 장치를 비교 기준으로 삼아 단계별로 측정한다.",
      mentions: ["비용", "비교 기준"],
    },
    {
      label: "결과 표",
      title: "결과 표 · 410과 4",
      subtitle: "같은 조건에서 비교한다",
      diagram: trace(cells11),
      takeaway: "**결과 표** · 410과 4",
      narration: "확인한 자료 시점과 구현 설정을 전제로 결과 표의 두 값 410과 4를 읽는다.",
      mentions: ["자료 시점", "구현 설정", "결과 표", "410과 4"],
    },
  ],
};
