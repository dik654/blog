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

const cells2 = [["기준 블록", "출발점 C"], ["초기 자료", "네트워크"], ["갱신 자료", "경로와 서명"], ["기간 검사", "규칙 대조"], ["저장 상태", "잠정과 확정"], ["실행 자료", "루트 대조"], ["블록 H", "상태 루트 R"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc20-s2",
  tag: "블록 준비",
  question: "블록을 어떻게 준비할까?",
  scenes: [
    {
      label: "기간 검사",
      title: "시작점에 맞는 자료를 받는다",
      subtitle: "요청이 오기 전부터 합의 자료를 갱신한다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**출발점 C**를 정한 뒤 갱신한다.",
      narration: "초기 자료와 갱신 자료가 같은 네트워크와 기간 규칙을 따르는지 살핀다.",
      mentions: ["초기 자료", "네트워크", "갱신 자료"],
    },
    {
      label: "실행 자료",
      title: "검증한 헤더를 유지한다",
      subtitle: "요청이 오기 전부터 합의 자료를 갱신한다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "잠정과 **확정**을 구분한다.",
      narration: "저장 상태의 헤더와 실행 자료를 대조한다.",
      mentions: ["저장 상태", "실행 자료"],
    },
    {
      label: "블록 H",
      title: "요청 때 쓸 값 두 개를 읽는다",
      subtitle: "요청이 오기 전부터 합의 자료를 갱신한다.",
      diagram: trace(cells2),
      takeaway: "**H와 R**을 한 쌍으로 본다.",
      narration: "블록 H의 실행 자료에서 상태 루트 R을 읽는다.",
      mentions: ["실행 자료", "블록 H", "상태 루트 R"],
    },
  ],
};

const cells4 = [["기준 블록", "체크포인트 C"], ["합의 검사", "C에서 H"], ["첫 조건", "참"], ["상태 루트", "H의 R"], ["계정 검사", "A의 잔액 7"], ["둘째 조건", "참"], ["둘 다 참", "7 ETH 반환"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc20-s4",
  tag: "두 조건",
  question: "무엇이 모두 참이어야 할까?",
  scenes: [
    {
      label: "상태 루트",
      title: "합의 기록을 확인한다",
      subtitle: "잔액 7과 두 검사의 참값을 구분한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "첫 조건은 **C에서 H**까지의 연결이다.",
      narration: "합의 검사에 통과해 첫 조건이 참이 되면 H의 R을 읽는다.",
      mentions: ["합의 검사", "첫 조건", "H의 R"],
    },
    {
      label: "둘째 조건",
      title: "주소 A의 값을 확인한다",
      subtitle: "잔액 7과 두 검사의 참값을 구분한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "둘째 조건은 **계정 증명**이다.",
      narration: "계정 검사에서 A의 잔액 7을 확인하면 둘째 조건도 참이다.",
      mentions: ["계정 검사", "A의 잔액 7", "둘째 조건"],
    },
    {
      label: "둘 다 참",
      title: "같은 H의 결과 두 개를 모은다",
      subtitle: "잔액 7과 두 검사의 참값을 구분한다.",
      diagram: trace(cells4),
      takeaway: "두 조건을 **모두** 만족해야 한다.",
      narration: "둘 다 참일 때 요청에 7 ETH를 돌려준다.",
      mentions: ["둘 다 참"],
    },
  ],
};

const cells5 = [["기준 블록", "요청 q-7"], ["첫 사례", "루트 불일치"], ["무효", "응답 거절"], ["둘째 사례", "시간 초과"], ["응답 없음", "판정 보류"], ["셋째 사례", "기능 없음"], ["미지원", "검증 불가"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc20-s5",
  tag: "오류 분류",
  question: "결과가 없는 이유는 뭘까?",
  scenes: [
    {
      label: "둘째 사례",
      title: "틀린 응답을 받은 경우다",
      subtitle: "한 요청의 서로 다른 사례를 비교한다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "응답이 있어도 **무효**일 수 있다.",
      narration: "첫 사례는 루트 불일치로 응답을 거절했다. 둘째 사례는 시간 초과다.",
      mentions: ["첫 사례", "루트 불일치", "둘째 사례", "시간 초과"],
    },
    {
      label: "셋째 사례",
      title: "답을 못 받은 경우다",
      subtitle: "한 요청의 서로 다른 사례를 비교한다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "응답이 없으면 **판정**을 미룬다.",
      narration: "시간 초과는 응답 없음으로 적고 셋째 사례인 기능 없음과 구분한다.",
      mentions: ["시간 초과", "응답 없음", "셋째 사례", "기능 없음"],
    },
    {
      label: "미지원",
      title: "검증할 수단이 없는 경우다",
      subtitle: "한 요청의 서로 다른 사례를 비교한다.",
      diagram: trace(cells5),
      takeaway: "지원하지 않는 요청은 **미지원**이다.",
      narration: "기능 없음은 미지원으로 적어 검증 불가임을 밝힌다.",
      mentions: ["기능 없음", "미지원", "검증 불가"],
    },
  ],
};

const cells6 = [["기준 블록", "주소 A"], ["선택 기준", "체크포인트 C"], ["블록 해시", "H 고정"], ["루트", "R 대조"], ["증명 P", "검사 통과"], ["반환값", "7 ETH"], ["검증 기록", "H와 R 유지"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc20-s6",
  tag: "확인 질문",
  question: "다시 확인하려면 무엇이 필요할까?",
  scenes: [
    {
      label: "루트",
      title: "어느 블록을 골랐을까?",
      subtitle: "호출자가 받는 값과 검증용 기록을 나눈다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**블록 해시**를 남긴다.",
      narration: "선택 기준과 블록 해시를 살피고 R 대조가 맞는지 묻는다.",
      mentions: ["선택 기준", "블록 해시", "R 대조"],
    },
    {
      label: "반환값",
      title: "그 블록의 잔액은 얼마일까?",
      subtitle: "호출자가 받는 값과 검증용 기록을 나눈다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "검사한 **결과**를 읽는다.",
      narration: "증명 P가 검사 통과라면 반환값은 7 ETH다.",
      mentions: ["증명 P", "검사 통과", "반환값", "7 ETH"],
    },
    {
      label: "검증 기록",
      title: "어떤 근거를 적어 둘까?",
      subtitle: "호출자가 받는 값과 검증용 기록을 나눈다.",
      diagram: trace(cells6),
      takeaway: "검증 기록에 **같은 기준**을 남긴다.",
      narration: "반환값 외에 검증 기록에 H와 R을 유지한다.",
      mentions: ["반환값", "검증 기록"],
    },
  ],
};
