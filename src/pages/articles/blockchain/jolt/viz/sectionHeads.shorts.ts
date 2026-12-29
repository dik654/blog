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

const cells1 = [["실행 두 건", "같은 합 7"], ["첫째", "3과 4를 읽음"], ["둘째", "3과 4를 읽음"], ["덧셈", "둘 다 7"], ["쓴 자리", "어디인가"], ["주소 대조", "같은 칸인가"], ["판정", "기록이 필요함"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "use53-s1",
  tag: "비교",
  question: "답이 같으면 충분할까?",
  scenes: [
    {
      label: "덧셈",
      title: "덧셈 · 둘 다 7",
      subtitle: "덧셈 한 번을 비교한다",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**덧셈** · 둘 다 7",
      narration: "첫째와 둘째가 읽은 수는 3과 4로 같다. 덧셈 결과도 둘 다 7이다.",
      mentions: ["첫째", "둘째", "덧셈", "둘 다 7"],
    },
    {
      label: "주소 대조",
      title: "주소 대조 · 같은 칸인가",
      subtitle: "덧셈 한 번을 비교한다",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "**주소 대조** · 같은 칸인가",
      narration: "두 실행에서 쓴 자리를 대조해야 같은 칸에 7을 남겼는지 알 수 있다.",
      mentions: ["쓴 자리"],
    },
    {
      label: "판정",
      title: "판정 · 기록이 필요함",
      subtitle: "덧셈 한 번을 비교한다",
      diagram: trace(cells1),
      takeaway: "**판정** · 기록이 필요함",
      narration: "같은 합 7만 주어지면 어디에서 읽고 썼는지 판정할 기록이 더 필요하다.",
      mentions: ["같은 합 7", "판정"],
    },
  ],
};

const cells2 = [["실행 두 건", "각각 기록"], ["명령 위치", "어떤 코드인가"], ["읽은 값", "3과 4"], ["쓴 값", "합계 7"], ["보관", "다음 읽기까지"], ["공개값", "입력과 출력"], ["증거", "프로그램 대조"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "use53-s2",
  tag: "기록",
  question: "실행에 어떤 기록이 남을까?",
  scenes: [
    {
      label: "쓴 값",
      title: "쓴 값 · 합계 7",
      subtitle: "명령과 입출력을 맞춘다",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**쓴 값** · 합계 7",
      narration: "명령 위치를 먼저 확인하고 읽은 값과 쓴 값을 짝짓는다.",
      mentions: ["명령 위치", "읽은 값", "쓴 값"],
    },
    {
      label: "공개값",
      title: "공개값 · 입력과 출력",
      subtitle: "명령과 입출력을 맞춘다",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**공개값** · 입력과 출력",
      narration: "쓴 값을 다음에 읽을 때까지 보관했는지, 공개값과 이어지는지 확인한다.",
      mentions: ["쓴 값", "보관", "공개값"],
    },
    {
      label: "증거",
      title: "증거 · 프로그램 대조",
      subtitle: "명령과 입출력을 맞춘다",
      diagram: trace(cells2),
      takeaway: "**증거** · 프로그램 대조",
      narration: "증거를 받으면 프로그램을 정하고 공개값에 비추어 검사한다.",
      mentions: ["공개값", "증거"],
    },
  ],
};

const cells3 = [["실행 두 건", "첫 실행 확대"], ["위치 1", "저장한 3"], ["위치 2", "저장한 4"], ["위치 3", "기존값 0"], ["더하기", "3 + 4 = 7"], ["갱신", "0에서 7로"], ["네 칸", "[0,3,4,7]"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "use53-s3",
  tag: "저장",
  question: "어느 칸이 달라질까?",
  scenes: [
    {
      label: "위치 3",
      title: "위치 3 · 기존값 0",
      subtitle: "네 칸만 그린 예다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**위치 3** · 기존값 0",
      narration: "위치 1과 위치 2에 3과 4가 있다. 위치 3은 아직 0이다.",
      mentions: ["위치 1", "위치 2", "위치 3"],
    },
    {
      label: "갱신",
      title: "갱신 · 0에서 7로",
      subtitle: "네 칸만 그린 예다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**갱신** · 0에서 7로",
      narration: "더하기 결과를 쓰면 위치 3이 0에서 7로 바뀐다.",
      mentions: ["위치 3", "더하기", "0에서 7로"],
    },
    {
      label: "네 칸",
      title: "네 칸 · [0,3,4,7]",
      subtitle: "네 칸만 그린 예다",
      diagram: trace(cells3),
      takeaway: "**네 칸** · [0,3,4,7]",
      narration: "네 칸을 다시 읽으면 [0,3,4,7]이다. 두 입력은 그대로 남는다.",
      mentions: ["네 칸", "[0,3,4,7]"],
    },
  ],
};

const cells5 = [["실행 두 건", "바뀐 곳 찾기"], ["입력 폭", "64비트"], ["명령표", "모든 조합"], ["조회 규칙", "필요한 값만"], ["이전 값", "0"], ["변화량", "7"], ["복원", "0 + 7 = 7"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "use53-s5",
  tag: "규모",
  question: "무엇을 다시 계산할까?",
  scenes: [
    {
      label: "조회 규칙",
      title: "조회 규칙 · 필요한 값만",
      subtitle: "매번 복사할 필요가 없다",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "**조회 규칙** · 필요한 값만",
      narration: "입력 폭이 64비트라면 모든 조합을 담기 어렵다. 조회 규칙으로 필요한 값만 계산한다.",
      mentions: ["입력 폭", "64비트", "모든 조합", "조회 규칙"],
    },
    {
      label: "변화량",
      title: "변화량 · 7",
      subtitle: "매번 복사할 필요가 없다",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "**변화량** · 7",
      narration: "이전 값은 0이고 이 칸의 변화량은 7이다. 바뀐 칸만 추적한다.",
      mentions: ["이전 값", "변화량"],
    },
    {
      label: "복원",
      title: "복원 · 0 + 7 = 7",
      subtitle: "매번 복사할 필요가 없다",
      diagram: trace(cells5),
      takeaway: "**복원** · 0 + 7 = 7",
      narration: "이전 값에 변화량을 더하면 이 칸에 저장한 7을 복원할 수 있다.",
      mentions: ["이전 값", "변화량", "복원"],
    },
  ],
};

const cells6 = [["실행 두 건", "자료를 나눔"], ["고정한 표", "읽기 전용"], ["Shout", "표 조회"], ["저장 공간", "읽고 쓰기"], ["Twist", "한 칸씩 선택"], ["증감량", "0에서 7로"], ["Jolt", "두 검사 연결"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "use53-s6",
  tag: "구분",
  question: "두 검사는 왜 다를까?",
  scenes: [
    {
      label: "저장 공간",
      title: "저장 공간 · 읽고 쓰기",
      subtitle: "읽기와 쓰기를 구별한다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**저장 공간** · 읽고 쓰기",
      narration: "Shout은 고정한 표에서 값을 읽는다. 저장 공간에는 값을 새로 쓰기도 한다.",
      mentions: ["고정한 표", "Shout", "저장 공간"],
    },
    {
      label: "증감량",
      title: "증감량 · 0에서 7로",
      subtitle: "읽기와 쓰기를 구별한다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**증감량** · 0에서 7로",
      narration: "Twist는 읽거나 쓴 칸을 고르고 그 칸의 증감량도 확인한다.",
      mentions: ["Twist", "증감량"],
    },
    {
      label: "Jolt",
      title: "Jolt · 두 검사 연결",
      subtitle: "읽기와 쓰기를 구별한다",
      diagram: trace(cells6),
      takeaway: "**Jolt** · 두 검사 연결",
      narration: "Jolt는 표 조회와 읽고 쓰기를 각자 맡은 두 검사를 연결한다.",
      mentions: ["표 조회", "읽고 쓰기", "Jolt"],
    },
  ],
};

const cells8 = [["실행 두 건", "구현 확인"], ["두 입력", "3과 4"], ["명령 폭", "XLEN 64"], ["마스크", "3과 4 유지"], ["ADD", "합 7"], ["출력 폭", "64비트 유지"], ["반환값", "7"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "use53-s8",
  tag: "구현",
  question: "어느 비트까지 남길까?",
  scenes: [
    {
      label: "마스크",
      title: "마스크 · 3과 4 유지",
      subtitle: "64비트 덧셈을 쓴다",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**마스크** · 3과 4 유지",
      narration: "명령 폭이 64비트라면 두 입력 3과 4는 마스크를 씌워도 그대로다.",
      mentions: ["두 입력", "3과 4", "명령 폭", "마스크"],
    },
    {
      label: "출력 폭",
      title: "출력 폭 · 64비트 유지",
      subtitle: "64비트 덧셈을 쓴다",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**출력 폭** · 64비트 유지",
      narration: "ADD로 더한 뒤 출력 폭에 맞춰 64비트만 남긴다.",
      mentions: ["ADD", "출력 폭"],
    },
    {
      label: "반환값",
      title: "반환값 · 7",
      subtitle: "64비트 덧셈을 쓴다",
      diagram: trace(cells8),
      takeaway: "**반환값** · 7",
      narration: "이번 반환값은 7이다. 합이 담을 수 있는 범위를 넘으면 처음으로 돌아간다.",
      mentions: ["반환값"],
    },
  ],
};

const cells9 = [["실행 두 건", "같은 합인가"], ["세 값", "7과 3과 4"], ["첫 계산", "합 29"], ["주소와 시점", "위치를 확인"], ["다시 계산", "7 + 6 + 16"], ["일치", "합 29"], ["출력 기록", "바이트 7"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "use53-s9",
  tag: "공개",
  question: "대조한 뒤 무엇을 남길까?",
  scenes: [
    {
      label: "주소와 시점",
      title: "주소와 시점 · 위치를 확인",
      subtitle: "7을 공개한 경우다",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**주소와 시점** · 위치를 확인",
      narration: "세 값에 가중치를 곱한 합이 29다. 이제 주소와 시점을 확인한다.",
      mentions: ["세 값", "주소와 시점"],
    },
    {
      label: "일치",
      title: "일치 · 합 29",
      subtitle: "7을 공개한 경우다",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**일치** · 합 29",
      narration: "다시 계산한 합이 29라면 두 결과가 일치한다.",
      mentions: ["다시 계산", "일치"],
    },
    {
      label: "출력 기록",
      title: "출력 기록 · 바이트 7",
      subtitle: "7을 공개한 경우다",
      diagram: trace(cells9),
      takeaway: "**출력 기록** · 바이트 7",
      narration: "출력 기록에는 바이트 7이 들어간다. 검증자도 같은 공개 출력을 사용해야 한다.",
      mentions: ["출력 기록", "바이트 7"],
    },
  ],
};

const cells10 = [["실행 두 건", "조건 확인"], ["코드", "명령 집합"], ["시작 상태", "초기 메모리"], ["실행 순서", "읽기와 쓰기"], ["공개 자료", "입력과 출력"], ["실행 환경", "버전과 설정"], ["공통 항목", "같은 기준 대조"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "use53-s10",
  tag: "범위",
  question: "어떤 조건을 맞춰야 할까?",
  scenes: [
    {
      label: "실행 순서",
      title: "실행 순서 · 읽기와 쓰기",
      subtitle: "판정에 필요한 항목을 모은다",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**실행 순서** · 읽기와 쓰기",
      narration: "코드와 시작 상태를 정하고 읽고 쓴 실행 순서를 대조한다.",
      mentions: ["코드", "시작 상태", "실행 순서"],
    },
    {
      label: "실행 환경",
      title: "실행 환경 · 버전과 설정",
      subtitle: "판정에 필요한 항목을 모은다",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**실행 환경** · 버전과 설정",
      narration: "공개 자료를 대조한다. 실행 환경이 다르면 같은 프로그램의 시간도 달라질 수 있다.",
      mentions: ["공개 자료", "실행 환경"],
    },
    {
      label: "공통 항목",
      title: "공통 항목 · 같은 기준 대조",
      subtitle: "판정에 필요한 항목을 모은다",
      diagram: trace(cells10),
      takeaway: "**공통 항목** · 같은 기준 대조",
      narration: "두 기록의 공통 항목을 맞춘다. 덧셈 한 번의 속도로 전체 시간을 계산할 수는 없다.",
      mentions: ["공통 항목"],
    },
  ],
};
