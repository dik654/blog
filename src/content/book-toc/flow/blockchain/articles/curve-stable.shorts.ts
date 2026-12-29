// 장면 1 overview, 장면 2 official-fixture, 장면 3 normalize-state, 장면 4 solve-output, 장면 5 amplification-risk, 장면 6 failure-source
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
    zoom: { path: ["7권 거래 결과", "1부 교환 정산", "2장 교환 수량"], origin: { x: 66, y: 173 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc158",
  tag: "교환 견적",
  question: "1,000개를 넣으면 얼마일까?",
  scenes: [
    {
      label: "전체 경로",
      title: "잔액을 맞춰 교환량을 구하다",
      subtitle: "두 자산이 1,500,000개씩 있는 풀의 일반 토큰 예시다.",
      diagram: trace([["넣은 수량", "입력 1,000"], ["기존 잔액", "각 150만"], ["단위 환산", "같은 기준"], ["입금 확인", "1,000개"], ["출력 계산", "기준 D 유지"], ["수수료 차감", "0.01%"], ["실수령량", "999.899666…"]]),
      takeaway: "토큰을 보내려면 **수수료를 뺀 양**이 최소 조건을 만족해야 한다.",
      narration: "기존 잔액의 단위를 맞추고 입금 확인을 거친다. 수수료 차감 뒤의 양을 검사해 보낸다.",
      mentions: ["기존 잔액", "입금 확인", "수수료 차감"],
    },
    {
      label: "공식 예시",
      title: "예상 출력과 실제 증가분을 대조하다",
      subtitle: "공식 테스트는 최저 수령량을 0으로 두고 결과를 비교한다.",
      diagram: trace([["넣은 수량", "입력 1,000"], ["일반 토큰", "소수 18자리"], ["증폭 계수", "표시값 2000"], ["기본 수수료", "0.01%"], ["견적 읽기", "get_dy"], ["교환 실행", "최저 0"], ["잔액 증가분", "견적과 비교"], ["허용 차이", "1 wei 이하"]]),
      takeaway: "이 예에서 **1 wei**는 두 결과를 비교할 때의 허용 오차다.",
      narration: "일반 토큰으로 견적 읽기와 교환 실행을 마치고 잔액 증가분을 처음 견적과 비교한다.",
      mentions: ["일반 토큰", "견적 읽기", "교환 실행", "잔액 증가분"],
    },
    {
      label: "단위",
      title: "토큰별 환산율을 적용하다",
      subtitle: "토큰마다 소수 자릿수와 기초 자산의 환산값이 다를 수 있다.",
      diagram: trace([["넣은 수량", "입력 1,000"], ["토큰별 잔액", "최소 단위"], ["환산율 적용", "×1e18"], ["배율 복원", "÷1e18"], ["공통 잔액", "xp 각 150만"], ["실제 입금", "1,000개"], ["새 x", "1,501,000"]]),
      takeaway: "실제로 받은 **1,000개**를 공통 단위로 바꿔 더한다.",
      narration: "환산율 적용 뒤 배율을 되돌리면 이 예에서는 공통 잔액이 150만 개씩이다. 실제 입금만큼 x가 늘어난다.",
      mentions: ["환산율 적용", "공통 잔액", "실제 입금"],
    },
    {
      label: "계산",
      title: "기준 D를 지키는 잔액을 찾다",
      subtitle: "표시값 A=2,000은 이 식에서는 A=1,000에 해당한다.",
      diagram: trace([["넣은 수량", "입력 1,000"], ["입금 뒤 x", "1,501,000"], ["기존 xp", "각 150만"], ["기준 D", "3,000,000"], ["남길 y", "8회 반복"], ["오차 조정", "1 wei 차감"], ["수수료 차감", "0.01%"], ["실수령량", "999.899666…"]]),
      takeaway: "새 y를 구한 뒤 **1 wei와 수수료**를 차례로 뺀다.",
      narration: "기존 xp로 구한 기준 D를 고정한다. 입금 뒤 x를 대입해 남길 y를 계산하고 오차와 수수료를 반영한다.",
      mentions: ["입금 뒤 x", "기존 xp", "기준 D", "남길 y"],
    },
    {
      label: "가격 이탈",
      title: "한 자산의 외부 가치가 떨어지다",
      subtitle: "별도 가정으로 수수료 없이 거래가 계속되는 경우다.",
      diagram: trace([["넣은 수량", "입력 1,000"], ["평소 교환", "1 대 1 근처"], ["외부 가치", "1에서 0.8"], ["낮아진 자산", "유입 증가"], ["다른 자산", "유출 증가"], ["풀 안 비중", "98.4%"]]),
      takeaway: "평소 가격 변화가 작아도 **가치가 떨어진 자산**이 풀에 쏠릴 수 있다.",
      narration: "외부 가치가 0.8로 떨어진 자산이 계속 들어오면 이 곡선에서 풀 안 비중이 98.4%까지 높아질 수 있다.",
      mentions: ["외부 가치", "풀 안 비중", "98.4%"],
    },
    {
      label: "거절",
      title: "최저 수령량이 한 단위 더 크다",
      subtitle: "공식 수량으로 조건을 바꿔 본 별도 실패 예다.",
      diagram: trace([["넣은 수량", "입력 1,000"], ["실행 시점", "다시 계산"], ["계산한 dy", "수수료 반영"], ["최저 수령량", "dy+1 wei"], ["조건 미달", "한 단위 부족"], ["거래 취소", "부분 지급 없음"], ["입금도 취소", "기존 잔액"]]),
      takeaway: "최저 수령량에 **1 wei**만 모자라도 입금까지 취소된다.",
      narration: "계산한 dy가 최저 수령량에 못 미치면 거래 취소로 이전 잔액을 복원한다.",
      mentions: ["계산한 dy", "최저 수령량", "거래 취소"],
    },
  ],
};
