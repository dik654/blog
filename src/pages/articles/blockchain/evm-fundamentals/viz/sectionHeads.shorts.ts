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

const cells1 = [["명령과 주소", "스택 위 값"], ["두 정수", "2와 3"], ["공통 규칙", "덧셈"], ["첫 컴퓨터", "5"], ["둘째 컴퓨터", "5"], ["값 대조", "서로 일치"], ["기록 선택", "별도 판단"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc07-s1",
  tag: "같은 답",
  question: "같은 장부를 쓰려면?",
  scenes: [
    {
      label: "첫 컴퓨터",
      title: "첫 컴퓨터가 두 수를 더한다",
      subtitle: "2와 3을 더한 결과를 두 컴퓨터에서 대조한다",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "**두 정수**는 2와 3이다.",
      narration: "공통 규칙을 적용하면 첫 컴퓨터에서 5를 얻는다.",
      mentions: ["공통 규칙", "첫 컴퓨터"],
    },
    {
      label: "값 대조",
      title: "둘째 컴퓨터의 값을 대조한다",
      subtitle: "2와 3을 더한 결과를 두 컴퓨터에서 대조한다",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "한쪽이 6이었다면 **값 대조**에서 어긋난다.",
      narration: "둘째 컴퓨터도 5를 얻으므로 두 값이 서로 일치한다.",
      mentions: ["둘째 컴퓨터", "서로 일치"],
    },
    {
      label: "기록 선택",
      title: "계산 뒤에 남은 판단",
      subtitle: "2와 3을 더한 결과를 두 컴퓨터에서 대조한다",
      diagram: trace(cells1),
      takeaway: "**기록 선택**은 별도 절차를 거친다.",
      narration: "두 계산이 맞아도 기록 선택은 끝나지 않았다.",
      mentions: ["기록 선택"],
    },
  ],
};

const cells2 = [["명령과 주소", "호출 조건"], ["앞선 장부", "시작 상태"], ["호출자", "권한과 입력"], ["현재 위치", "0번"], ["첫 지시", "2 올리기"], ["비용 확인", "20 중 3"], ["임시 값", "2"], ["남은 예산", "17"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc07-s2",
  tag: "실행 순서",
  question: "첫 명령은 어떻게 읽을까?",
  scenes: [
    {
      label: "현재 위치",
      title: "출발 조건을 고정한다",
      subtitle: "누가 무엇을 실행하는지 먼저 정한다",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "**앞선 장부**와 호출 조건을 확인한다.",
      narration: "호출자와 입력을 정하고 현재 위치를 0번에 둔다.",
      mentions: ["호출자", "현재 위치", "0번"],
    },
    {
      label: "비용 확인",
      title: "첫 명령을 읽는다",
      subtitle: "누가 무엇을 실행하는지 먼저 정한다",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "**비용 확인**에 쓸 예산은 20이다.",
      narration: "첫 지시는 2 올리기다. 실행 비용은 3이다.",
      mentions: ["첫 지시", "2 올리기"],
    },
    {
      label: "남은 예산",
      title: "값과 예산이 바뀐다",
      subtitle: "누가 무엇을 실행하는지 먼저 정한다",
      diagram: trace(cells2),
      takeaway: "**임시 값**은 2이고 예산은 17이다.",
      narration: "2를 올리고 나면 남은 예산은 17이다.",
      mentions: ["남은 예산", "17"],
    },
  ],
};

const cells3 = [["명령과 주소", "값과 예산"], ["빈칸", "20"], ["2 올리기", "17"], ["3 올리기", "14"], ["두 수 꺼내기", "3과 2"], ["합 올리기", "5"], ["멈추기", "11 남음"], ["사용량", "합계 9"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc07-s3",
  tag: "예산 20",
  question: "예산 20에서 얼마를 쓸까?",
  scenes: [
    {
      label: "3 올리기",
      title: "숫자 두 개를 쌓는다",
      subtitle: "가정한 예산에서 명령별 비용을 뺀다",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "**3 올리기**까지 마치면 14가 남는다.",
      narration: "2 올리기 뒤 17이던 예산이 3 올리기 뒤에는 14가 된다.",
      mentions: ["2 올리기", "17", "3 올리기", "14"],
    },
    {
      label: "합 올리기",
      title: "두 수를 꺼내 합으로 바꾼다",
      subtitle: "가정한 예산에서 명령별 비용을 뺀다",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "**3과 2**를 더하면 5다.",
      narration: "합 올리기까지 마치면 두 칸이 한 칸으로 줄어든다.",
      mentions: ["합 올리기"],
    },
    {
      label: "사용량",
      title: "비용 없이 멈춘다",
      subtitle: "가정한 예산에서 명령별 비용을 뺀다",
      diagram: trace(cells3),
      takeaway: "**사용량**은 20에서 11을 뺀 9다.",
      narration: "멈추기에는 추가 비용이 들지 않는다. 11이 남는다.",
      mentions: ["멈추기"],
    },
  ],
};

const cells4 = [["명령과 주소", "더한 결과"], ["읽을 위치", "5번"], ["임시 칸", "숫자 5"], ["바이트 배열", "비어 있음"], ["장부 쓰기", "없음"], ["남은 예산", "11"], ["종료 뒤", "변경 없음"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc07-s4",
  tag: "보관 위치",
  question: "숫자 5를 어디에 뒀을까?",
  scenes: [
    {
      label: "바이트 배열",
      title: "같은 숫자가 두 번 나온다",
      subtitle: "계산 직후의 위치와 저장 여부를 구분한다",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "**읽을 위치**와 계산 결과는 용도가 다르다.",
      narration: "읽을 위치는 5번이다. 임시 칸에는 계산한 숫자 5가 남는다.",
      mentions: ["읽을 위치", "5번", "임시 칸", "숫자 5"],
    },
    {
      label: "남은 예산",
      title: "기록한 내용이 있는지 본다",
      subtitle: "계산 직후의 위치와 저장 여부를 구분한다",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "**장부 쓰기**는 한 번도 없었다.",
      narration: "장부 쓰기 없이 계산만 했다. 남은 예산은 11이다.",
      mentions: ["장부 쓰기", "남은 예산", "11"],
    },
    {
      label: "종료 뒤",
      title: "임시 값은 실행과 함께 사라진다",
      subtitle: "계산 직후의 위치와 저장 여부를 구분한다",
      diagram: trace(cells4),
      takeaway: "**종료 뒤**에도 장부는 같다.",
      narration: "종료 뒤에 확인할 변경은 없다. 임시 칸의 5는 자동으로 저장되지 않는다.",
      mentions: ["임시 칸", "종료 뒤"],
    },
  ],
};

const cells6 = [["명령과 주소", "호출 환경"], ["명령 위치", "pc 4"], ["명령 번호", "01"], ["실행할 일", "ADD"], ["스택", "[2, 3]"], ["메모리", "빈 배열"], ["저장소", "변경 없음"], ["가스", "14"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc07-s6",
  tag: "실행기",
  question: "ADD가 쓸 값은 어디에 있을까?",
  scenes: [
    {
      label: "실행할 일",
      title: "pc에서 명령을 읽는다",
      subtitle: "EVM이 덧셈을 시작하기 직전이다",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "**명령 번호** 01은 덧셈을 뜻한다.",
      narration: "명령 위치가 pc 4일 때 01을 읽으면 실행할 일은 ADD다.",
      mentions: ["명령 위치", "pc 4", "01", "실행할 일"],
    },
    {
      label: "메모리",
      title: "숫자를 꺼낼 곳을 찾는다",
      subtitle: "EVM이 덧셈을 시작하기 직전이다",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "**스택**의 맨 위에서부터 읽는다.",
      narration: "스택에는 2와 3이 있고 메모리는 아직 빈 배열이다.",
      mentions: ["스택", "메모리", "빈 배열"],
    },
    {
      label: "가스",
      title: "장부와 실행 예산을 확인한다",
      subtitle: "EVM이 덧셈을 시작하기 직전이다",
      diagram: trace(cells6),
      takeaway: "**가스**가 14 남아 있다.",
      narration: "저장소는 바뀌지 않았고 남은 가스는 14다.",
      mentions: ["저장소", "가스", "14"],
    },
  ],
};

const cells8 = [["명령과 주소", "두 정수"], ["첫 수", "2²⁵⁶−1"], ["둘째 수", "1"], ["수학적 합", "2²⁵⁶"], ["나눌 값", "2²⁵⁶"], ["나머지", "0"], ["새 맨 위", "0"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc07-s8",
  tag: "한 칸의 폭",
  question: "최댓값에 1을 더하면?",
  scenes: [
    {
      label: "수학적 합",
      title: "가장 큰 값에서 시작한다",
      subtitle: "256비트에 들어가는 부분만 남긴다",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "**첫 수**는 최댓값이고 둘째 수는 1이다.",
      narration: "첫 수에 1을 더한 수학적 합은 2²⁵⁶이다.",
      mentions: ["첫 수", "수학적 합", "2²⁵⁶"],
    },
    {
      label: "나머지",
      title: "표현 범위에 맞춘다",
      subtitle: "256비트에 들어가는 부분만 남긴다",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "**나머지**는 0이다.",
      narration: "나눌 값과 수학적 합이 같아서 나머지가 없다.",
      mentions: ["수학적 합", "나눌 값", "나머지"],
    },
    {
      label: "새 맨 위",
      title: "맨 위 한 칸을 채운다",
      subtitle: "256비트에 들어가는 부분만 남긴다",
      diagram: trace(cells8),
      takeaway: "**새 맨 위**에 0이 들어간다.",
      narration: "새 맨 위가 0이 되는 것은 ADD 규칙이다. 컴파일러가 넘침을 검사하면 실행 결과는 달라질 수 있다.",
      mentions: ["새 맨 위"],
    },
  ],
};

const cells9 = [["명령과 주소", "함수 입력"], ["실행 전", "pc 4"], ["두 값 꺼냄", "x 3, y 2"], ["비용 차감", "14에서 11"], ["덧셈 결과", "5"], ["다음 스택", "[5]"], ["실행 위치", "pc 5"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc07-s9",
  tag: "참조 코드",
  question: "add 한 번에 무엇이 바뀔까?",
  scenes: [
    {
      label: "비용 차감",
      title: "비용을 빼는 줄까지 본다",
      subtitle: "파이썬 구현의 35~48행을 따라간다",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "**실행 전**의 스택에서 3과 2를 꺼낸다.",
      narration: "두 값을 꺼낸 뒤 비용 차감으로 예산이 14에서 11로 줄어든다.",
      mentions: ["비용 차감", "14에서 11"],
    },
    {
      label: "다음 스택",
      title: "두 값을 합으로 바꾼다",
      subtitle: "파이썬 구현의 35~48행을 따라간다",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "**다음 스택**에는 5 하나만 있다.",
      narration: "덧셈 결과 5를 다음 스택에 넣는다.",
      mentions: ["덧셈 결과", "다음 스택"],
    },
    {
      label: "실행 위치",
      title: "마지막에 위치를 바꾼다",
      subtitle: "파이썬 구현의 35~48행을 따라간다",
      diagram: trace(cells9),
      takeaway: "**실행 위치**는 4에서 5로 간다.",
      narration: "실행 위치가 pc 5로 바뀌면 다음 명령은 멈추기다.",
      mentions: ["실행 위치", "pc 5"],
    },
  ],
};

const cells10 = [["명령과 주소", "예산 변경"], ["시작", "8"], ["첫 값 올림", "5 남음"], ["둘째 값 올림", "2 남음"], ["필요 비용", "3"], ["가스 부족", "예외 종료"], ["장부 변경", "취소"], ["남은 가스", "0"]] as const;

export const SECTION_10: ShortExplainerSpec = {
  id: "bc07-s10",
  tag: "예산 8",
  question: "예산이 8이면 어디서 멈출까?",
  scenes: [
    {
      label: "둘째 값 올림",
      title: "두 값을 올린다",
      subtitle: "시작 예산만 바꿔 본다",
      diagram: trace(cells10.slice(0, 4)),
      takeaway: "**시작** 예산 8에서 두 번 3을 뺀다.",
      narration: "첫 값 올림 뒤 5가 남고 두 번째 값까지 올리면 2가 남는다.",
      mentions: ["첫 값 올림"],
    },
    {
      label: "가스 부족",
      title: "덧셈 비용을 확인한다",
      subtitle: "시작 예산만 바꿔 본다",
      diagram: trace(cells10.slice(0, 6)),
      takeaway: "**가스 부족**으로 실행을 마칠 수 없다.",
      narration: "필요 비용은 3이다. 2로는 모자라서 예외 종료한다.",
      mentions: ["필요 비용", "예외 종료"],
    },
    {
      label: "남은 가스",
      title: "호출의 변경을 되돌린다",
      subtitle: "시작 예산만 바꿔 본다",
      diagram: trace(cells10),
      takeaway: "**장부 변경**은 취소한다.",
      narration: "장부 변경을 취소해도 남은 가스는 0이다. 시작 예산을 돌려주지는 않는다.",
      mentions: ["시작", "장부 변경", "취소", "남은 가스"],
    },
  ],
};
