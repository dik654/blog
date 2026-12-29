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

const cells2 = [["넣은 수량", "token0 100개"], ["교환 방향", "0에서 1로"], ["정렬한 쌍", "통화 두 개"], ["수수료 설정", "3000"], ["가격 눈금", "간격"], ["확장 계약", "훅 주소"], ["PoolKey", "다섯 값"], ["PoolId", "풀 하나"]] as const;

export const SECTION_2: ShortExplainerSpec = {
  id: "bc157-s2",
  tag: "풀 구분",
  question: "어느 풀의 상태를 찾을까?",
  scenes: [
    {
      label: "수수료 설정",
      title: "두 통화와 수수료를 고르다",
      subtitle: "한 관리 계약에서 어떤 풀의 상태를 읽을지 고른다.",
      diagram: trace(cells2.slice(0, 4)),
      takeaway: "공식 예시의 **수수료 설정은 3000**이다.",
      narration: "정렬한 쌍을 먼저 적고 수수료 설정도 함께 읽는다.",
      mentions: ["정렬한 쌍", "수수료 설정"],
    },
    {
      label: "확장 계약",
      title: "두 값을 더 확인하다",
      subtitle: "한 관리 계약에서 어떤 풀의 상태를 읽을지 고른다.",
      diagram: trace(cells2.slice(0, 6)),
      takeaway: "눈금 간격과 **훅 주소**도 필요하다.",
      narration: "가격 눈금 간격과 확장 계약의 주소가 같은지도 확인한다.",
      mentions: ["가격 눈금", "간격", "확장 계약"],
    },
    {
      label: "PoolId",
      title: "풀 하나를 지정하다",
      subtitle: "한 관리 계약에서 어떤 풀의 상태를 읽을지 고른다.",
      diagram: trace(cells2),
      takeaway: "다섯 값을 해시해 **PoolId**를 구한다.",
      narration: "PoolKey에서 훅 주소 하나만 달라져도 다른 풀을 가리킨다.",
      mentions: ["훅 주소", "PoolKey"],
    },
  ],
};

const cells3 = [["넣은 수량", "token0 100개"], ["라우터", "unlock"], ["관리 계약", "잠금 해제"], ["콜백 시작", "라우터 복귀"], ["교환 실행", "두 차액 발생"], ["지급과 인출", "차액 정산"], ["콜백 종료", "미정산 검사"], ["잔액 없음", "다시 잠금"]] as const;

export const SECTION_3: ShortExplainerSpec = {
  id: "bc157-s3",
  tag: "콜백",
  question: "누가 언제 잠금을 풀까?",
  scenes: [
    {
      label: "콜백 시작",
      title: "라우터가 호출을 시작하다",
      subtitle: "라우터가 요청하면 관리 계약이 라우터의 콜백을 부른다.",
      diagram: trace(cells3.slice(0, 4)),
      takeaway: "관리 계약이 잠금을 풀고 **라우터를 다시 부른다**.",
      narration: "라우터가 unlock을 부르면 관리 계약이 잠금을 푼 뒤 콜백을 실행한다.",
      mentions: ["라우터", "unlock", "관리 계약"],
    },
    {
      label: "지급과 인출",
      title: "지급과 인출을 마치다",
      subtitle: "라우터가 요청하면 관리 계약이 라우터의 콜백을 부른다.",
      diagram: trace(cells3.slice(0, 6)),
      takeaway: "교환과 정산은 **콜백 안**에서 이어진다.",
      narration: "교환 실행 뒤 라우터가 지급과 인출을 처리한다.",
      mentions: ["라우터", "교환 실행", "지급과 인출"],
    },
    {
      label: "잔액 없음",
      title: "장부를 확인하다",
      subtitle: "라우터가 요청하면 관리 계약이 라우터의 콜백을 부른다.",
      diagram: trace(cells3),
      takeaway: "**남은 차액이 없을 때** 다시 잠근다.",
      narration: "콜백 종료 때 관리 계약이 모든 통화의 미정산 항목 수를 확인한다.",
      mentions: ["관리 계약", "콜백 종료"],
    },
  ],
};

const cells5 = [["넣은 수량", "token0 100개"], ["교환 직후", "−100과 +98"], ["미정산 수", "2건"], ["입금 확인", "−100+100"], ["남은 항목", "+98 한 건"], ["인출 완료", "+98−98"], ["남은 차액", "모두 0"]] as const;

export const SECTION_5: ShortExplainerSpec = {
  id: "bc157-s5",
  tag: "정산",
  question: "차액이 언제 없어질까?",
  scenes: [
    {
      label: "입금 확인",
      title: "입금이 들어오다",
      subtitle: "실제 토큰을 옮기면 미정산 항목 수가 줄어든다.",
      diagram: trace(cells5.slice(0, 4)),
      takeaway: "교환 뒤 두 항목 중 **낼 양부터** 정산한다.",
      narration: "입금 확인 단계에서 token0의 −100에 실제 받은 100을 더한다.",
      mentions: ["입금 확인"],
    },
    {
      label: "인출 완료",
      title: "받을 토큰을 꺼내다",
      subtitle: "실제 토큰을 옮기면 미정산 항목 수가 줄어든다.",
      diagram: trace(cells5.slice(0, 6)),
      takeaway: "남은 **+98**에서 인출량을 뺀다.",
      narration: "남은 항목은 token1의 +98이다. 인출 완료 뒤 이 값도 0이 된다.",
      mentions: ["남은 항목", "인출 완료"],
    },
    {
      label: "남은 차액",
      title: "정산을 끝내다",
      subtitle: "실제 토큰을 옮기면 미정산 항목 수가 줄어든다.",
      diagram: trace(cells5),
      takeaway: "두 값을 따로 확인해야 **미정산 0건**이 된다.",
      narration: "남은 차액은 두 통화 모두 0이다. 이때 콜백을 마칠 수 있다.",
      mentions: ["남은 차액", "모두 0"],
    },
  ],
};

const cells6 = [["넣은 수량", "token0 100개"], ["낼 양", "100개"], ["실제 입금", "99개"], ["남은 의무", "−1"], ["인출하더라도", "입금 부족"], ["콜백 종료", "미정산 한 건"], ["거래 취소", "가격 복원"], ["전송 복원", "기존 잔액"]] as const;

export const SECTION_6: ShortExplainerSpec = {
  id: "bc157-s6",
  tag: "취소",
  question: "99개만 입금되면 어떻게 될까?",
  scenes: [
    {
      label: "남은 의무",
      title: "한 개가 모자라다",
      subtitle: "공식 수량과 비교하기 위해 한 개를 덜 입금한다고 가정한다.",
      diagram: trace(cells6.slice(0, 4)),
      takeaway: "실제 입금이 99개면 **−1**이 남는다.",
      narration: "낼 양이 100개인데 실제 입금이 99개라면 한 개가 모자란다.",
      mentions: ["낼 양", "100개", "실제 입금", "99개"],
    },
    {
      label: "콜백 종료",
      title: "인출만 끝내다",
      subtitle: "공식 수량과 비교하기 위해 한 개를 덜 입금한다고 가정한다.",
      diagram: trace(cells6.slice(0, 6)),
      takeaway: "받을 양을 인출해도 **입금 부족**은 남는다.",
      narration: "콜백 종료 시점에 입금 부족으로 미정산 한 건이 남아 있다.",
      mentions: ["입금 부족", "콜백 종료", "미정산 한 건"],
    },
    {
      label: "전송 복원",
      title: "호출 전 상태로 돌아가다",
      subtitle: "공식 수량과 비교하기 위해 한 개를 덜 입금한다고 가정한다.",
      diagram: trace(cells6),
      takeaway: "거래가 취소되면 **가격과 전송**이 함께 복원된다.",
      narration: "거래 취소 후에는 토큰도 기존 잔액으로 돌아간다.",
      mentions: ["거래 취소", "기존 잔액"],
    },
  ],
};
