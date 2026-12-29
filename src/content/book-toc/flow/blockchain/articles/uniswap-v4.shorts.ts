// 장면 1 overview, 장면 2 singleton-pool-key, 장면 3 unlock-callback, 장면 4 hook-permission-boundary, 장면 5 flash-accounting-settlement, 장면 6 failure-source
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
    zoom: { path: ["7권 거래 결과", "1부 교환 정산", "2장 교환 수량"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc157",
  tag: "차액 정산",
  question: "어떤 차액이 0이어야 할까?",
  scenes: [
    {
      label: "두 차액",
      title: "두 통화의 약속을 따로 적다",
      subtitle: "공식 테스트에서는 token0 100개를 넣고 token1 98개를 받는다.",
      diagram: trace([["넣은 수량", "token0 100개"], ["거래별 증감", "라우터 관점"], ["낼 양", "token0 −100"], ["받을 양", "token1 +98"], ["남은 차액", "두 항목"]]),
      takeaway: "토큰이 다르면 **각자 따로** 정산한다.",
      narration: "라우터 관점에서 낼 양은 음수, 받을 양은 양수로 적는다. 토큰이 달라 두 항목을 서로 더하지 않는다.",
      mentions: ["라우터 관점", "낼 양", "받을 양", "두 항목"],
    },
    {
      label: "풀 구분",
      title: "같은 두 토큰을 쓰는 풀을 구별하다",
      subtitle: "한 관리 계약에서 어떤 풀의 상태를 읽을지 고른다.",
      diagram: trace([["넣은 수량", "token0 100개"], ["교환 방향", "0에서 1로"], ["정렬한 쌍", "통화 두 개"], ["수수료 설정", "3000"], ["가격 눈금", "간격"], ["확장 계약", "훅 주소"], ["PoolKey", "다섯 값"], ["PoolId", "풀 하나"]]),
      takeaway: "**PoolKey의 다섯 값**을 함께 읽어 상태를 찾는다.",
      narration: "정렬한 쌍과 수수료 설정, 가격 눈금 간격, 훅 주소가 PoolKey에 들어간다.",
      mentions: ["정렬한 쌍", "수수료 설정", "가격 눈금", "간격"],
    },
    {
      label: "콜백",
      title: "교환과 정산을 한 호출 안에 묶다",
      subtitle: "라우터가 요청하면 관리 계약이 라우터의 콜백을 부른다.",
      diagram: trace([["넣은 수량", "token0 100개"], ["라우터", "unlock"], ["관리 계약", "잠금 해제"], ["콜백 시작", "라우터 복귀"], ["교환 실행", "두 차액 발생"], ["지급과 인출", "차액 정산"], ["콜백 종료", "미정산 검사"], ["잔액 없음", "다시 잠금"]]),
      takeaway: "콜백을 마치면 **미정산 항목 수**가 0이어야 한다.",
      narration: "관리 계약이 잠금을 풀면 라우터는 콜백 안에서 교환과 정산을 마친다. 콜백 종료 때 미정산 항목을 검사한다.",
      mentions: ["라우터", "관리 계약", "콜백 종료"],
    },
    {
      label: "훅",
      title: "주소 끝에서 어떤 권한을 읽을까?",
      subtitle: "권한의 조합을 읽는 가상의 예다.",
      diagram: trace([["넣은 수량", "token0 100개"], ["훅 주소", "하위 14비트"], ["호출 시점", "비트 7과 6"], ["교환 전후", "콜백 허용"], ["차액 반환", "권한 꺼짐"]]),
      takeaway: "호출 시점을 알아도 **정책의 안전성**은 따로 확인해야 한다.",
      narration: "비트 7과 6만 켜졌다면 교환 전후 호출은 가능하지만 차액 반환 권한은 없다.",
      mentions: ["비트 7과 6", "교환 전후", "차액 반환"],
    },
    {
      label: "정산",
      title: "낸 양과 받은 양을 반영하다",
      subtitle: "실제 토큰을 옮기면 미정산 항목 수가 줄어든다.",
      diagram: trace([["넣은 수량", "token0 100개"], ["교환 직후", "−100과 +98"], ["미정산 수", "2건"], ["입금 확인", "−100+100"], ["남은 항목", "+98 한 건"], ["인출 완료", "+98−98"], ["남은 차액", "모두 0"]]),
      takeaway: "입금과 인출을 마치면 **두 통화 모두 0**이 된다.",
      narration: "입금 확인 뒤 남은 항목은 한 건이다. 98개를 인출하면 남은 차액은 모두 0이다.",
      mentions: ["입금 확인", "남은 항목", "남은 차액", "모두 0"],
    },
    {
      label: "취소",
      title: "한 개가 모자라면 호출을 되돌리다",
      subtitle: "공식 수량과 비교하기 위해 한 개를 덜 입금한다고 가정한다.",
      diagram: trace([["넣은 수량", "token0 100개"], ["낼 양", "100개"], ["실제 입금", "99개"], ["남은 의무", "−1"], ["인출하더라도", "입금 부족"], ["콜백 종료", "미정산 한 건"], ["거래 취소", "가격 복원"], ["전송 복원", "기존 잔액"]]),
      takeaway: "**−1**은 아직 token0 한 개를 내야 한다는 뜻이다.",
      narration: "실제 입금이 99개면 남은 의무는 −1이다. 콜백 종료 때 이 한 건이 남아 거래가 취소된다.",
      mentions: ["실제 입금", "99개", "남은 의무", "−1"],
    },
  ],
};
