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

const cells2 = [["넣은 수량", "입력 1,000"], ["일반 토큰", "소수 18자리"], ["증폭 계수", "표시값 2000"], ["기본 수수료", "0.01%"], ["견적 읽기", "get_dy"], ["교환 실행", "최저 0"], ["잔액 증가분", "견적과 비교"], ["허용 차이", "1 wei 이하"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc158-s2",
  tag: "공식 예시",
  question: "실제 받은 양은 어떻게 잴까?",
  scenes: [
    {
      label: "기본 수수료",
      title: "두 토큰의 조건을 정하다",
      subtitle: "공식 테스트는 최저 수령량을 0으로 두고 결과를 비교한다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "일반 토큰 두 종류에 **같은 자릿수**를 쓴다.",
      narration: "일반 토큰의 소수 자릿수와 증폭 계수, 기본 수수료를 고정한다.",
      mentions: ["일반 토큰", "증폭 계수", "기본 수수료"],
    },
    {
      label: "교환 실행",
      title: "견적과 하한을 나누다",
      subtitle: "공식 테스트는 최저 수령량을 0으로 두고 결과를 비교한다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "견적을 따로 보관하고 **하한 0**으로 호출한다.",
      narration: "get_dy로 예상 출력을 기록한다. 교환 실행에 건 최저 조건은 0이다.",
      mentions: ["get_dy", "교환 실행"],
    },
    {
      label: "허용 차이",
      title: "잔액이 실제로 늘었는지 비교하다",
      subtitle: "공식 테스트는 최저 수령량을 0으로 두고 결과를 비교한다.",
      diagram: trace(cells2),
      takeaway: "이 시험에서는 차이가 **1 wei 이하**여야 한다.",
      narration: "잔액 증가분과 처음 읽은 견적을 비교한다. 허용 차이는 이 일반 토큰 조건에 적용한다.",
      mentions: ["일반 토큰", "잔액 증가분", "허용 차이"],
    },
  ],
};

const cells3 = [["넣은 수량", "입력 1,000"], ["토큰별 잔액", "최소 단위"], ["환산율 적용", "×1e18"], ["배율 복원", "÷1e18"], ["공통 잔액", "xp 각 150만"], ["실제 입금", "1,000개"], ["새 x", "1,501,000"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc158-s3",
  tag: "단위",
  question: "같은 단위로 어떻게 맞출까?",
  scenes: [
    {
      label: "배율 복원",
      title: "실제 정수 잔액을 읽다",
      subtitle: "토큰마다 소수 자릿수와 기초 자산의 환산값이 다를 수 있다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "토큰의 **최소 단위**로 쓴 값을 읽는다.",
      narration: "토큰별 잔액에 환산율을 곱하고 배율 복원 단계에서 1e18로 나눈다.",
      mentions: ["토큰별 잔액", "배율 복원"],
    },
    {
      label: "실제 입금",
      title: "실제 입금량을 확인하다",
      subtitle: "토큰마다 소수 자릿수와 기초 자산의 환산값이 다를 수 있다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "일반 토큰의 이 사례에서는 **1,000개**가 도착한다.",
      narration: "공통 잔액은 각각 150만 개다. 실제 입금도 같은 단위로 환산한다.",
      mentions: ["공통 잔액", "실제 입금"],
    },
    {
      label: "새 x",
      title: "입력 쪽 잔액을 갱신하다",
      subtitle: "토큰마다 소수 자릿수와 기초 자산의 환산값이 다를 수 있다.",
      diagram: trace(cells3),
      takeaway: "새 x는 **1,501,000**이다.",
      narration: "공통 잔액에 실제 입금을 더해 새 x를 만든다.",
      mentions: ["공통 잔액", "실제 입금", "새 x"],
    },
  ],
};

const cells4 = [["넣은 수량", "입력 1,000"], ["입금 뒤 x", "1,501,000"], ["기존 xp", "각 150만"], ["기준 D", "3,000,000"], ["남길 y", "8회 반복"], ["오차 조정", "1 wei 차감"], ["수수료 차감", "0.01%"], ["실수령량", "999.899666…"]] as const;

export const SECTION_4: ShortExplainerSpec = {
  id: "bc158-s4",
  tag: "계산",
  question: "수수료는 언제 뺄까?",
  scenes: [
    {
      label: "기준 D",
      title: "입금 전 잔액으로 기준을 구하다",
      subtitle: "표시값 A=2,000은 이 식에서는 A=1,000에 해당한다.",
      diagram: trace(cells4.slice(0, 4)),
      takeaway: "두 잔액이 같아 **D=3,000,000**이다.",
      narration: "입금 뒤 x와 별개로 기존 xp에서 기준 D를 구한다.",
      mentions: ["입금 뒤 x", "기존 xp", "기준 D"],
    },
    {
      label: "오차 조정",
      title: "새 잔액을 찾다",
      subtitle: "표시값 A=2,000은 이 식에서는 A=1,000에 해당한다.",
      diagram: trace(cells4.slice(0, 6)),
      takeaway: "정수 계산을 **8번** 반복해 남길 y를 정한다.",
      narration: "남길 y를 구하고 이전 잔액에서 뺀 다음 오차 조정으로 1 wei를 더 뺀다.",
      mentions: ["남길 y", "오차 조정"],
    },
    {
      label: "실수령량",
      title: "공제 후 수령량을 구하다",
      subtitle: "표시값 A=2,000은 이 식에서는 A=1,000에 해당한다.",
      diagram: trace(cells4),
      takeaway: "나머지에서 **0.01%**를 수수료로 뺀다.",
      narration: "수수료 차감 뒤의 실수령량은 약 999.899666개다.",
      mentions: ["수수료 차감", "실수령량"],
    },
  ],
};

const cells6 = [["넣은 수량", "입력 1,000"], ["실행 시점", "다시 계산"], ["계산한 dy", "수수료 반영"], ["최저 수령량", "dy+1 wei"], ["조건 미달", "한 단위 부족"], ["거래 취소", "부분 지급 없음"], ["입금도 취소", "기존 잔액"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc158-s6",
  tag: "거절",
  question: "1 wei가 모자라면?",
  scenes: [
    {
      label: "최저 수령량",
      title: "실행 시점의 수량을 구하다",
      subtitle: "공식 수량으로 조건을 바꿔 본 별도 실패 예다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "최저 수령량은 계산값보다 **1 wei** 크다고 하자.",
      narration: "실행 시점에 계산한 dy에 1 wei를 더해 최저 수령량으로 둔 사례다.",
      mentions: ["실행 시점", "계산한 dy", "최저 수령량"],
    },
    {
      label: "거래 취소",
      title: "전송 직전 검사하다",
      subtitle: "공식 수량으로 조건을 바꿔 본 별도 실패 예다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "조건에 못 미치면 **부분 지급도 없다**.",
      narration: "조건 미달이므로 출력 토큰을 보낼 수 없다. 거래 취소로 이어진다.",
      mentions: ["조건 미달", "거래 취소"],
    },
    {
      label: "입금도 취소",
      title: "입력도 원래대로 되돌리다",
      subtitle: "공식 수량으로 조건을 바꿔 본 별도 실패 예다.",
      diagram: trace(cells6),
      takeaway: "**입금도 취소**돼 거래 전 잔액이 남는다.",
      narration: "거래 취소 후에는 입금도 취소된다. 기존 잔액이 복원된다.",
      mentions: ["거래 취소", "입금도 취소", "기존 잔액"],
    },
  ],
};
