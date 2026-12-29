// 장면 1 overview, 장면 2 tick-math, 장면 3 swap-algorithm, 장면 4 position-nft, 장면 5 uniswap-v3-release-gate, 장면 6 paper-uniswap-v3-whitepaper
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
    zoom: { path: ["7권 거래 결과", "1부 교환 정산", "2장 교환 수량"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc156",
  tag: "가격 구간",
  question: "경계에서 누가 더 참여할까?",
  scenes: [
    {
      label: "참여자",
      title: "두 사람이 서로 다른 구간을 고르다",
      subtitle: "제곱근 가격 2에서 시작해 token1 40개를 넣는 예다.",
      diagram: trace([["넣은 수량", "token1 40개"], ["현재 가격", "√P 2"], ["Alice", "1부터 3"], ["처음 유동성", "60"], ["Bob", "2.5부터 3.5"], ["다음 구간", "100"]]),
      takeaway: "√P가 **2.5**에 닿을 때부터 Bob의 40도 쓰인다.",
      narration: "Alice의 구간에서 시작한다. Bob은 두 구간이 겹치는 2.5부터 참여한다.",
      mentions: ["Alice", "Bob"],
    },
    {
      label: "두 자산",
      title: "가격을 보고 보유량을 계산하다",
      subtitle: "Alice가 유동성 60을 공급한 구간의 보유량을 구한다.",
      diagram: trace([["넣은 수량", "token1 40개"], ["교환 전", "P 4"], ["제곱근 가격", "√P 2"], ["왼쪽 경계", "√P 1"], ["오른쪽 경계", "√P 3"], ["Alice 몫", "x 10·y 60"]]),
      takeaway: "현재 Alice의 몫은 **token0 10개와 token1 60개**다.",
      narration: "제곱근 가격이 2다. 오른쪽 경계까지의 역수 차이로 x를 구하고 왼쪽 경계에서 온 거리로 y를 구한다.",
      mentions: ["제곱근 가격", "왼쪽 경계", "오른쪽 경계"],
    },
    {
      label: "출력 합계",
      title: "남은 입력에 바뀐 유동성을 쓰다",
      subtitle: "수수료율 0.3%를 적용하고 반올림 전 연속값으로 계산한다.",
      diagram: trace([["넣은 수량", "token1 40개"], ["첫 유동성", "60"], ["첫 순입력", "30"], ["첫 출력", "6"], ["다음 구간", "유동성 100"], ["남은 순입력", "9.88"], ["추가 출력", "약 1.5207"], ["출력 합계", "약 7.5207"]]),
      takeaway: "첫 단계에서 **6개**, 다음 구간에서 **약 1.5207개**가 나온다.",
      narration: "첫 순입력 30으로 경계에 닿는다. 다음 구간은 유동성 100에 남은 순입력 9.88을 적용한다.",
      mentions: ["첫 순입력", "30", "다음 구간", "유동성 100"],
    },
    {
      label: "배분",
      title: "각 구간의 수수료를 나누다",
      subtitle: "프로토콜 수수료는 0이라고 가정한다.",
      diagram: trace([["넣은 수량", "token1 40개"], ["수수료 합계", "0.12"], ["첫 구간", "약 0.0903"], ["겹친 구간", "약 0.0297"], ["Alice 몫", "약 0.1081"], ["Bob 몫", "약 0.0119"]]),
      takeaway: "Bob은 **두 번째 구간**에서 생긴 수수료의 40%를 받는다.",
      narration: "첫 구간은 Alice가 전부 받고 겹친 구간에서는 두 사람이 60 대 40으로 나눈다.",
      mentions: ["첫 구간", "겹친 구간"],
    },
    {
      label: "대금",
      title: "콜백을 마친 뒤 잔액을 읽다",
      subtitle: "이 사례에서 풀이 받아야 할 대금은 token1 40개다.",
      diagram: trace([["넣은 수량", "token1 40개"], ["내줄 양", "약 7.5207"], ["먼저 전송", "token0"], ["콜백", "token1 지급"], ["잔액 증가", "40 미만"], ["대금 부족", "IIA 오류"], ["호출 취소", "전송 복원"], ["가격 복원", "√P 2"]]),
      takeaway: "대금이 모자라면 **출력과 가격 변화가 모두 취소된다**.",
      narration: "콜백 뒤 잔액 증가가 40에 못 미치면 IIA 오류로 이 호출에서 바뀐 값이 원상태로 돌아간다.",
      mentions: ["콜백", "잔액 증가", "IIA 오류"],
    },
    {
      label: "근거",
      title: "수식과 코드의 결과를 구분하다",
      subtitle: "기존 테스트는 버전을 고정한 계약을 검증한 기록이다.",
      diagram: trace([["넣은 수량", "token1 40개"], ["연속값 예시", "약 7.5207"], ["백서", "구간별 식"], ["고정 커밋", "e3589b1"], ["계약 컴파일", "62개"], ["기존 테스트", "283개 통과"], ["검증 범위", "정수 구현"], ["별도 확인", "실제 실행"]]),
      takeaway: "**연속값 7.5207**은 메인넷에서 측정한 값이 아니다.",
      narration: "백서에서 구간별 식을 확인하고 기존 테스트에서 정수 구현을 살핀다. 이 예시 그대로 실행한 결과는 별도로 확인해야 한다.",
      mentions: ["백서", "구간별 식", "기존 테스트", "정수 구현"],
    },
  ],
};
