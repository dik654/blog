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

const cells1 = [["넣은 수량", "A 100개"], ["교환 전 잔액", "각 1000개"], ["사용자", "A를 보냄"], ["보관 계약", "A가 늘어남"], ["계약이 지급", "B가 줄어듦"], ["두 잔액", "비율이 변함"], ["다음 교환", "B가 비싸짐"]] as const;

export const SECTION_1: ShortExplainerSpec = {
  id: "bc155-s1",
  tag: "풀",
  question: "왜 같은 A로 받는 B가 줄까?",
  scenes: [
    {
      label: "보관 계약",
      title: "계약에 A가 들어오다",
      subtitle: "주문 상대가 없어도 풀에 있는 B를 받을 수 있다.",
      diagram: trace(cells1.slice(0, 4)),
      takeaway: "상대 주문을 기다리지 않고 **계약**에 A를 보낸다.",
      narration: "교환 전 잔액이 각 1000개였는데 보관 계약으로 A가 더 들어온다.",
      mentions: ["교환 전 잔액", "각 1000개", "보관 계약"],
    },
    {
      label: "두 잔액",
      title: "B를 내주다",
      subtitle: "주문 상대가 없어도 풀에 있는 B를 받을 수 있다.",
      diagram: trace(cells1.slice(0, 6)),
      takeaway: "남은 두 자산의 **비율**이 달라진다.",
      narration: "계약이 지급한 만큼 B가 줄어들어 두 잔액의 비율이 바뀐다.",
      mentions: ["계약이 지급", "두 잔액"],
    },
    {
      label: "다음 교환",
      title: "다음 교환의 양이 달라지다",
      subtitle: "주문 상대가 없어도 풀에 있는 B를 받을 수 있다.",
      diagram: trace(cells1),
      takeaway: "같은 A를 넣어도 **B를 덜 받는다**.",
      narration: "다음 교환에서는 풀에 줄어든 B를 얻기 위해 더 많은 A가 필요하다.",
      mentions: ["다음 교환"],
    },
  ],
};

const cells2 = [["넣은 수량", "A 100개"], ["입력 준비", "보낼 수량"], ["수령 조건", "최소 수량"], ["출력 전송", "B를 받음"], ["실제 잔액", "A와 B"], ["수수료 반영", "곱을 확인"], ["검사 성공", "잔액 저장"], ["실패하면", "호출 취소"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc155-s2",
  tag: "순서",
  question: "언제 잔액을 검사할까?",
  scenes: [
    {
      label: "출력 전송",
      title: "사용자가 수령 조건을 정하다",
      subtitle: "거래 뒤 잔액으로 교환 규칙을 충족했는지 확인한다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "거래 전에 받을 **최소 수량**을 정한다.",
      narration: "입력 준비를 마치고 수령 조건이 맞으면 B를 보낸다.",
      mentions: ["입력 준비", "수령 조건"],
    },
    {
      label: "수수료 반영",
      title: "전송 뒤에 두 자산을 세다",
      subtitle: "거래 뒤 잔액으로 교환 규칙을 충족했는지 확인한다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "실제로 남은 **두 잔액**을 읽는다.",
      narration: "실제 잔액을 읽고 수수료를 반영해 곱을 구한다.",
      mentions: ["실제 잔액"],
    },
    {
      label: "실패하면",
      title: "결과를 저장할지 결정하다",
      subtitle: "거래 뒤 잔액으로 교환 규칙을 충족했는지 확인한다.",
      diagram: trace(cells2),
      takeaway: "**검사를 통과한 뒤** 새 잔액을 저장한다.",
      narration: "검사 성공 시 새 잔액을 기록하고 실패하면 해당 호출을 취소한다.",
      mentions: ["검사 성공", "실패하면"],
    },
  ],
};

const cells3 = [["넣은 수량", "A 100개"], ["입력 수수료", "0.3%"], ["수수료 몫", "A 0.3개"], ["유효 입력", "A 99.7개"], ["받는 양", "B 약 90.661"], ["남은 A", "1100개"], ["남은 B", "약 909.339"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc155-s3",
  tag: "견적",
  question: "99.7개와 100개의 차이는?",
  scenes: [
    {
      label: "유효 입력",
      title: "수수료 몫을 계산하다",
      subtitle: "두 자산의 잔액이 각각 1000개라고 가정한다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "100개의 0.3%는 **0.3개**다.",
      narration: "입력 수수료를 반영한 유효 입력은 A 99.7개다.",
      mentions: ["입력 수수료", "유효 입력", "A 99.7개"],
    },
    {
      label: "남은 A",
      title: "풀에는 A 100개가 더해지다",
      subtitle: "두 자산의 잔액이 각각 1000개라고 가정한다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "실제로 남은 A는 **1100개**다.",
      narration: "A는 100개가 더 들어와 남은 A는 1100개다. 받는 양은 B 약 90.661개다.",
      mentions: ["받는 양", "B 약 90.661", "남은 A", "1100개"],
    },
    {
      label: "남은 B",
      title: "내준 B를 빼다",
      subtitle: "두 자산의 잔액이 각각 1000개라고 가정한다.",
      diagram: trace(cells3),
      takeaway: "남은 B는 **약 909.339개**다.",
      narration: "처음 B 1000개에서 받는 양을 빼면 남은 B가 나온다.",
      mentions: ["받는 양", "남은 B"],
    },
  ],
};

const cells4 = [["넣은 수량", "A 100개"], ["사용자 지정", "수신 주소"], ["수령 조건", "최저 수량"], ["경로 안내", "예상 출력"], ["자산 보관", "A를 받음"], ["B를 지급", "수신 주소"], ["교환 뒤", "잔액 확인"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc155-s4",
  tag: "계약",
  question: "누가 잔액을 검사할까?",
  scenes: [
    {
      label: "경로 안내",
      title: "예상 수량을 구하다",
      subtitle: "경로를 정하는 계약과 자산을 보관하는 계약이 각각 계산한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "경로 안내 계약이 **예상 출력**을 구한다.",
      narration: "경로 안내 계약이 계산한 예상 출력을 사용자가 정한 최저 수량과 비교한다.",
      mentions: ["최저 수량", "경로 안내", "예상 출력"],
    },
    {
      label: "B를 지급",
      title: "자산이 오가다",
      subtitle: "경로를 정하는 계약과 자산을 보관하는 계약이 각각 계산한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "자산을 맡은 계약이 **수신 주소**로 B를 보낸다.",
      narration: "자산 보관 계약이 A를 받고 지정한 수신 주소로 B를 내준다.",
      mentions: ["수신 주소", "자산 보관", "수신 주소"],
    },
    {
      label: "교환 뒤",
      title: "두 자산을 다시 세다",
      subtitle: "경로를 정하는 계약과 자산을 보관하는 계약이 각각 계산한다.",
      diagram: trace(cells4),
      takeaway: "교환 뒤에는 **실제 잔액**을 검사한다.",
      narration: "교환 뒤 두 자산이 규칙에 맞게 남았는지 확인하는 쪽도 자산 보관 계약이다.",
      mentions: ["자산 보관", "교환 뒤"],
    },
  ],
};

const cells5 = [["넣은 수량", "A 100개"], ["기존 잔액", "A 1000개"], ["전송 수수료", "A 1개"], ["실제 도착", "A 99개"], ["현재 잔액", "A 1099개"], ["차이 계산", "1099−1000"], ["입력 인정", "A 99개"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc155-s5",
  tag: "입금",
  question: "풀에 얼마가 도착했을까?",
  scenes: [
    {
      label: "실제 도착",
      title: "전송 중 한 개를 떼다",
      subtitle: "토큰이 전송할 때 수수료를 떼는 별도 예다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "사용자는 **100개**를 보냈다.",
      narration: "전송 수수료로 1개를 떼면 실제 도착 수량은 99개다.",
      mentions: ["전송 수수료", "실제 도착"],
    },
    {
      label: "차이 계산",
      title: "이전 잔액과 비교하다",
      subtitle: "토큰이 전송할 때 수수료를 떼는 별도 예다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "현재 1099개에서 **기존 1000개**를 뺀다.",
      narration: "현재 잔액과 기존 잔액의 차이를 구한다.",
      mentions: ["기존 잔액", "현재 잔액"],
    },
    {
      label: "입력 인정",
      title: "실제 증가분을 쓰다",
      subtitle: "토큰이 전송할 때 수수료를 떼는 별도 예다.",
      diagram: trace(cells5),
      takeaway: "입력은 **99개**로 계산한다.",
      narration: "전송 수수료가 있는 이 예에서는 입력 인정 수량이 A 99개다.",
      mentions: ["전송 수수료", "A 99개", "입력 인정", "A 99개"],
    },
  ],
};

const cells8 = [["넣은 수량", "A 100개"], ["유효 입력", "A 99.7개"], ["기존 A", "1000개"], ["합한 A", "1099.7개"], ["기존 B", "1000개"], ["분자 계산", "99.7×1000"], ["분모로 나눔", "÷1099.7"], ["최대 B", "약 90.661"]] as const;

export const SECTION_8: ShortExplainerSpec = {
  id: "bc155-s8",
  tag: "계산식",
  question: "분모는 어느 잔액일까?",
  scenes: [
    {
      label: "합한 A",
      title: "계산에 쓸 A를 모으다",
      subtitle: "이전 잔액의 곱을 지키면서 최대로 받을 B를 구한다.",
      diagram: trace(cells8.slice(0, 4)),
      takeaway: "기존 A와 유효 입력의 합은 **1099.7개**다.",
      narration: "기존 A에 유효 입력을 더해 1099.7개를 얻는다.",
      mentions: ["유효 입력", "기존 A", "1099.7개"],
    },
    {
      label: "분자 계산",
      title: "분자를 만들다",
      subtitle: "이전 잔액의 곱을 지키면서 최대로 받을 B를 구한다.",
      diagram: trace(cells8.slice(0, 6)),
      takeaway: "기존 B에 **99.7**을 곱한다.",
      narration: "분자 계산에는 유효 입력 99.7개와 기존 B 1000개를 쓴다.",
      mentions: ["유효 입력", "1000개", "기존 B", "1000개"],
    },
    {
      label: "최대 B",
      title: "최대 출력을 구하다",
      subtitle: "이전 잔액의 곱을 지키면서 최대로 받을 B를 구한다.",
      diagram: trace(cells8),
      takeaway: "분자를 **1099.7**로 나눈다.",
      narration: "분모 1099.7로 나누면 최대 B 수량은 약 90.661개다.",
      mentions: ["최대 B", "약 90.661"],
    },
  ],
};

const cells9 = [["넣은 수량", "A 100개"], ["자릿수 변환", "×1000000"], ["정수 입력", "100000000"], ["보유량 기준", "1000000000"], ["수수료 계수", "997/1000"], ["정수 나눗셈", "내림"], ["정수 출력", "90661089"], ["B로 환산", "90.661089"]] as const;

export const SECTION_9: ShortExplainerSpec = {
  id: "bc155-s9",
  tag: "정수",
  question: "90661089는 몇 개일까?",
  scenes: [
    {
      label: "보유량 기준",
      title: "정수 단위로 바꾸다",
      subtitle: "A와 B의 소수 자릿수를 각각 6으로 가정한다.",
      diagram: trace(cells9.slice(0, 4)),
      takeaway: "100개는 **100000000단위**다.",
      narration: "토큰 하나를 백만 단위로 나누면 정수 입력은 100000000이다.",
      mentions: ["정수 입력", "100000000"],
    },
    {
      label: "정수 나눗셈",
      title: "수수료를 반영해 나누다",
      subtitle: "A와 B의 소수 자릿수를 각각 6으로 가정한다.",
      diagram: trace(cells9.slice(0, 6)),
      takeaway: "계수는 **997/1000**이다.",
      narration: "수수료 계수를 적용한 뒤 정수 나눗셈에서 나머지를 버린다.",
      mentions: ["수수료 계수", "정수 나눗셈"],
    },
    {
      label: "B로 환산",
      title: "표시 단위로 되돌리다",
      subtitle: "A와 B의 소수 자릿수를 각각 6으로 가정한다.",
      diagram: trace(cells9),
      takeaway: "**90661089단위**는 90.661089개다.",
      narration: "정수 출력 90661089를 백만으로 나누면 수신자가 받는 B의 개수가 나온다.",
      mentions: ["정수 출력", "90661089"],
    },
  ],
};

const cells16 = [["넣은 수량", "A 100개"], ["버전 고정", "계약과 토큰"], ["지급 사례", "B 90.661089"], ["교환 후 잔액", "A 1100"], ["남은 B", "909.338911"], ["검사 통과", "조정한 곱"], ["반대 사례", "B 100개"], ["검사 실패", "거래 거절"]] as const;

export const SECTION_16: ShortExplainerSpec = {
  id: "bc155-s16",
  tag: "대조",
  question: "검사 결과는 어디서 갈릴까?",
  scenes: [
    {
      label: "교환 후 잔액",
      title: "지급할 수량을 정하다",
      subtitle: "예시의 산술과 원문을 대조한 범위를 확인한다.",
      diagram: trace(cells16.slice(0, 4)),
      takeaway: "먼저 **코드 버전과 토큰**을 고정한다.",
      narration: "지급 사례에서는 B 90.661089개를 보낸 뒤 A가 1100개 남는다.",
      mentions: ["지급 사례", "B 90.661089"],
    },
    {
      label: "검사 통과",
      title: "남은 B를 확인하다",
      subtitle: "예시의 산술과 원문을 대조한 범위를 확인한다.",
      diagram: trace(cells16.slice(0, 6)),
      takeaway: "실제 잔액으로 **조정한 곱**을 계산한다.",
      narration: "남은 B 909.338911개를 대입하면 조정한 곱이 기준 이상이다.",
      mentions: ["남은 B", "909.338911", "조정한 곱"],
    },
    {
      label: "검사 실패",
      title: "과한 수량을 요청하다",
      subtitle: "예시의 산술과 원문을 대조한 범위를 확인한다.",
      diagram: trace(cells16),
      takeaway: "같은 입력으로 B 100개를 요구하면 **검사에 실패한다**.",
      narration: "반대 사례에서는 B가 900개만 남는다. 조정한 곱이 기준보다 작아 거래를 거절한다.",
      mentions: ["조정한 곱", "반대 사례"],
    },
  ],
};
