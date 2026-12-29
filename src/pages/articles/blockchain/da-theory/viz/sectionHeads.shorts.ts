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

const cells2 = [["거래 묶음", "원본 4개"], ["여분 4개", "새 자리"], ["여덟 조각", "전체 자료"], ["약속값", "대조 기준"], ["세 보관자", "나눠 맡김"], ["네 응답", "증거 확인"], ["원본 복원", "자리 대입"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc15-s2",
  tag: "다섯 단계",
  question: "원본은 어떻게 돌아올까?",
  scenes: [
    {
      label: "약속값",
      title: "대조할 값을 남긴다",
      subtitle: "검증자는 어느 값과 맞춰 볼까?",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "여덟 조각의 **약속값**을 공개한다.",
      narration: "원본 4개에 여분 4개를 더하고 약속값을 남긴다.",
      mentions: ["원본 4개", "여분 4개", "약속값"],
    },
    {
      label: "네 응답",
      title: "자료를 나눠 맡긴다",
      subtitle: "검증자는 어느 값과 맞춰 볼까?",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "여러 경로로 **네 응답**을 받는다.",
      narration: "세 보관자에게 나눠 맡긴 뒤 네 응답을 대조한다.",
      mentions: ["세 보관자", "네 응답"],
    },
    {
      label: "원본 복원",
      title: "빈자리를 메운다",
      subtitle: "검증자는 어느 값과 맞춰 볼까?",
      diagram: trace(cells2),
      takeaway: "서로 다른 **네 자리**로 원본을 구한다.",
      narration: "증거 확인 뒤 각 값을 해당 자리에 넣어 원본 복원을 시도한다.",
      mentions: ["증거 확인", "원본 복원"],
    },
  ],
};

const cells4 = [["거래 묶음", "D1 수신"], ["증거 확인", "약속과 대조"], ["통과", "한 자리"], ["나머지", "세 곳 필요"], ["경로 기록", "응답 시각"], ["부호 확인", "같은 규칙"], ["복원 시험", "원문 대조"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc15-s4",
  tag: "세 질문",
  question: "한 조각이면 충분할까?",
  scenes: [
    {
      label: "나머지",
      title: "검사한 자리를 센다",
      subtitle: "증거와 응답 시각을 나눠 기록한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "아직 **세 곳**이 더 필요하다.",
      narration: "D1 수신 뒤 증거 확인을 마쳐도 나머지 세 곳이 필요하다.",
      mentions: ["D1 수신", "증거 확인", "나머지"],
    },
    {
      label: "부호 확인",
      title: "경로와 규칙을 적는다",
      subtitle: "증거와 응답 시각을 나눠 기록한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "같은 **부호**인지 대조한다.",
      narration: "경로 기록에는 응답 시각을, 부호 확인에는 적용한 규칙을 적는다.",
      mentions: ["경로 기록", "응답 시각", "부호 확인"],
    },
    {
      label: "복원 시험",
      title: "실제 값을 대조한다",
      subtitle: "증거와 응답 시각을 나눠 기록한다.",
      diagram: trace(cells4),
      takeaway: "원문과 **복원 결과**를 맞춰 본다.",
      narration: "복원 시험을 거쳐 원문 대조까지 해야 빠진 값도 맞는지 알 수 있다.",
      mentions: ["복원 시험", "원문 대조"],
    },
  ],
};

const cells5 = [["거래 묶음", "표본 요청"], ["셀 대조", "진위 확인"], ["규칙 대조", "인코딩"], ["원본 계산", "복원 시험"], ["기한 확인", "제때 수신"], ["가용성", "충분한 조각"], ["실행 결과", "별도 확인"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc15-s5",
  tag: "용어",
  question: "가용성은 무엇을 뜻할까?",
  scenes: [
    {
      label: "원본 계산",
      title: "표본이 맞는지 본다",
      subtitle: "같은 자료에 붙는 세 가지 판정이다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "셀의 **진위**를 먼저 검사한다.",
      narration: "셀 대조로 진위를 확인하고 규칙 대조로 인코딩을 살핀다.",
      mentions: ["셀 대조", "규칙 대조", "인코딩"],
    },
    {
      label: "가용성",
      title: "마감 시각을 본다",
      subtitle: "같은 자료에 붙는 세 가지 판정이다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**기한 안에** 자료를 구할 수 있어야 한다.",
      narration: "복원 시험에 쓸 충분한 조각을 제때 수신했는지 확인한다.",
      mentions: ["복원 시험", "제때 수신", "충분한 조각"],
    },
    {
      label: "실행 결과",
      title: "자료로 계산한 결과를 본다",
      subtitle: "같은 자료에 붙는 세 가지 판정이다.",
      diagram: trace(cells5),
      takeaway: "실행 결과는 **따로** 검증한다.",
      narration: "가용성이 확인돼도 실행 결과 검사는 남는다.",
      mentions: ["가용성", "실행 결과"],
    },
  ],
};

const cells8 = [["거래 묶음", "받은 셀"], ["위치 확인", "셀 번호"], ["증명 대조", "약속값"], ["일치", "이 셀 확인"], ["다른 열", "보관자 미정"], ["응답 대기", "기한 확인"], ["복원 여부", "계속 검사"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc15-s8",
  tag: "증명 범위",
  question: "증명은 무엇을 확인할까?",
  scenes: [
    {
      label: "일치",
      title: "받은 셀을 검사한다",
      subtitle: "이미 받은 셀에 한정해 판단한다.",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "약속값에 **해당 위치**의 값을 대조한다.",
      narration: "셀 번호를 확인한 뒤 증명 대조로 받은 셀을 검사한다.",
      mentions: ["받은 셀", "셀 번호", "증명 대조"],
    },
    {
      label: "응답 대기",
      title: "나머지 자료를 요청한다",
      subtitle: "이미 받은 셀에 한정해 판단한다.",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "다른 열은 **응답**이 필요하다.",
      narration: "다른 열은 보관자 미정 상태다. 응답 대기 중에도 기한 확인이 필요하다.",
      mentions: ["다른 열", "보관자 미정", "응답 대기", "기한 확인"],
    },
    {
      label: "복원 여부",
      title: "복원 여부를 살핀다",
      subtitle: "이미 받은 셀에 한정해 판단한다.",
      diagram: trace(cells8),
      takeaway: "**자료의 양**을 따로 살핀다.",
      narration: "다른 열을 충분히 받았는지 살펴 복원 여부를 판정한다.",
      mentions: ["다른 열", "복원 여부"],
    },
  ],
};

const cells13 = [["거래 묶음", "응답 성공"], ["첫 검증자", "네 값 확보"], ["복원 성공", "자료 확인"], ["거래 실행", "따로 검사"], ["둘째 검증자", "경로 고립"], ["표본 응답", "받지 못함"], ["가용성", "판단 보류"]] as const;

export const SECTION_13: ShortExplainerSpec = {
  id: "bc15-s13",
  tag: "판단 한계",
  question: "복원에 성공하면 끝일까?",
  scenes: [
    {
      label: "거래 실행",
      title: "자료를 복원한다",
      subtitle: "검증자마다 연결한 노드가 다를 수 있다.",
      diagram: trace(cells13.slice(0, 4)),
      takeaway: "실행 결과는 **다음 검사**에 남는다.",
      narration: "첫 검증자는 복원 성공 뒤 거래 실행도 확인해야 한다.",
      mentions: ["첫 검증자", "복원 성공", "거래 실행"],
    },
    {
      label: "표본 응답",
      title: "다른 검증자를 살핀다",
      subtitle: "검증자마다 연결한 노드가 다를 수 있다.",
      diagram: trace(cells13.slice(0, 6)),
      takeaway: "경로가 막히면 **표본**도 못 받는다.",
      narration: "둘째 검증자는 경로 고립으로 표본 응답을 받지 못한다.",
      mentions: ["둘째 검증자", "경로 고립", "표본 응답"],
    },
    {
      label: "가용성",
      title: "판정할 범위를 정한다",
      subtitle: "검증자마다 연결한 노드가 다를 수 있다.",
      diagram: trace(cells13),
      takeaway: "모든 검증자의 **가용성**을 단정할 수 없다.",
      narration: "첫 검증자의 자료 확인만으로 둘째 검증자의 가용성을 판단할 수 없다.",
      mentions: ["첫 검증자", "자료 확인", "둘째 검증자", "가용성"],
    },
  ],
};

const cells14 = [["거래 묶음", "한 조각"], ["증명 통과", "진위 확인"], ["다른 조각", "미확인"], ["요청 단위", "열과 좌표"], ["응답 경로", "한 곳뿐"], ["독립성", "확인 못 함"], ["확률 계산", "판단 보류"]] as const;

export const SECTION_14: ShortExplainerSpec = {
  id: "bc15-s14",
  tag: "확인 질문",
  question: "어떤 조건을 물어볼까?",
  scenes: [
    {
      label: "요청 단위",
      title: "한 조각으로 알 수 있는 범위는 어디까지일까?",
      subtitle: "세 질문으로 표본의 의미를 다시 확인한다.",
      diagram: trace(cells14.slice(0, 4)),
      takeaway: "다른 조각은 **미확인**이다.",
      narration: "한 조각의 진위 확인으로는 다른 조각이 있는지 알 수 없다.",
      mentions: ["한 조각", "진위 확인", "다른 조각"],
    },
    {
      label: "독립성",
      title: "어떤 단위와 경로를 썼을까?",
      subtitle: "세 질문으로 표본의 의미를 다시 확인한다.",
      diagram: trace(cells14.slice(0, 6)),
      takeaway: "열과 좌표를 구분하고 **경로**를 살핀다.",
      narration: "열과 좌표 중 어느 단위로 요청했는지, 응답 경로는 한 곳뿐인지 살핀다.",
      mentions: ["열과 좌표", "응답 경로", "한 곳뿐"],
    },
    {
      label: "확률 계산",
      title: "놓칠 확률은 언제 계산할까?",
      subtitle: "세 질문으로 표본의 의미를 다시 확인한다.",
      diagram: trace(cells14),
      takeaway: "**독립성**을 확인한 뒤 계산한다.",
      narration: "독립성을 확인할 수 없으면 이 모형에 따른 확률 계산도 보류한다.",
      mentions: ["독립성", "확률 계산"],
    },
  ],
};
