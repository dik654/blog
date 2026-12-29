// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 order-lifecycle, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 risk-checklist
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
    zoom: { path: ["7권 거래 결과", "1부 교환 정산", "1장 주문 처리"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc154",
  tag: "체결과 잔액",
  question: "체결 뒤 잔액은 얼마일까?",
  scenes: [
    {
      label: "주문",
      title: "같은 주문에 기록이 여럿 남는다",
      subtitle: "BTC 무기한 계약 예시",
      diagram: trace([["보낸 주문", "승인한 주문"], ["신청량", "0.1개"], ["첫 체결", "0.04개"], ["대기", "0.06개"], ["이후 체결", "0.06개"], ["포지션", "0.1개"], ["잔액", "998.65"]]),
      takeaway: "**계정의 변화**는 두 체결과 비용을 함께 봐야 보인다",
      narration: "승인한 주문은 0.1개다. 첫 체결은 0.04개뿐이다. 나머지 0.06개까지 같은 가격에 체결되면 수수료를 뺀 잔액은 998.65가 된다.",
      mentions: ["승인한 주문", "0.1개", "첫 체결", "0.04개"],
    },
    {
      label: "기록",
      title: "서명부터 조회 화면까지 따라간다",
      subtitle: "가격과 수량은 가정",
      diagram: trace([["보낸 주문", "승인한 주문"], ["한도 가격", "50,000"], ["서명", "0.1개"], ["상대 주문", "0.04개"], ["처리 순서", "합의"], ["조회 화면", "0.06개 대기"]]),
      takeaway: "**서명**한 수량 전부가 바로 체결되지는 않는다",
      narration: "한도 가격과 0.1개에 서명한 뒤 상대 주문 0.04개와 맞는다. 처리 순서를 합의한 결과를 조회 화면에서 읽는다.",
      mentions: ["한도 가격", "서명", "0.1개", "상대 주문"],
    },
    {
      label: "비용",
      title: "두 체결의 수수료를 더한다",
      subtitle: "0등급 일반 시장 가정 · USDC",
      diagram: trace([["보낸 주문", "0.1개"], ["첫 체결", "2,000"], ["0.045%", "0.90"], ["다음 체결", "3,000"], ["0.015%", "0.45"], ["수수료 합", "1.35"], ["잔액", "998.65"]]),
      takeaway: "수수료 **1.35**를 1,000에서 뺀다",
      narration: "첫 체결에는 0.90, 다음 체결에는 0.45가 든다. 둘을 더한 1.35를 빼면 손익과 펀딩 전 잔액은 998.65다.",
      mentions: ["첫 체결", "0.90", "다음 체결", "0.45"],
    },
    {
      label: "조회",
      title: "응답이 없어도 체결될 수 있다",
      subtitle: "기존 주문 번호로 확인한 가정",
      diagram: trace([["보낸 주문", "0.1개"], ["응답 없음", "결과 모름"], ["주문 번호", "기존 건 조회"], ["받은 물량", "0.04개"], ["남은 양", "0.06개"]]),
      takeaway: "**응답 없음**만으로 주문 결과를 알 수 없다",
      narration: "주문 번호로 기존 건을 조회한다. 0.04개가 체결됐고 남은 양은 0.06개다. 취소 요청도 어느 순서로 처리됐는지 확인한다.",
      mentions: ["주문 번호", "0.04개", "남은 양", "0.06개"],
    },
    {
      label: "중복",
      title: "같은 요청이 두 건으로 남았다",
      subtitle: "둘 다 체결된 가정",
      diagram: trace([["보낸 주문", "0.1개"], ["연결 중단", "첫 주문 유효"], ["새 번호", "0.1개 추가"], ["첫 체결", "0.1개"], ["다음 체결", "0.1개"], ["합계", "0.2개"], ["계약 금액", "10,000달러"]]),
      takeaway: "두 주문이 모두 체결되면 **0.2개**가 된다",
      narration: "연결 중단 뒤에도 첫 주문이 유효하다고 하자. 새 번호로 같은 양을 다시 보내 두 건이 체결되면 합계가 0.2개가 된다.",
      mentions: ["연결 중단", "새 번호", "합계", "0.2개"],
    },
    {
      label: "분담",
      title: "주문을 처리하는 곳과 순서를 정하는 곳",
      subtitle: "한 주문의 기록",
      diagram: trace([["보낸 주문", "승인한 주문"], ["API", "요청 접수"], ["HyperCore", "주문과 담보"], ["HyperBFT", "순서에 합의"], ["체결 이력", "0.04개"], ["대기 주문", "0.06개"], ["주문 번호", "oid"]]),
      takeaway: "**HyperCore**가 처리한 결과를 따로 읽는다",
      narration: "API로 접수한 주문과 담보는 HyperCore가 처리한다. HyperBFT로 순서에 합의하면 체결 이력과 대기 주문을 대조할 수 있다.",
      mentions: ["API", "HyperCore", "주문과 담보", "HyperBFT"],
    },
    {
      label: "청산",
      title: "수수료와 손실을 뺀 뒤 두 기준을 본다",
      subtitle: "USDC로 표시한 가정",
      diagram: trace([["보낸 주문", "담보 1,000"], ["수수료 차감", "998.65"], ["손실", "−700"], ["펀딩 순액", "−20"], ["계정 가치", "278.65"], ["유지액 300", "21.35 부족"], ["인수선 200", "아직 위"]]),
      takeaway: "**278.65**는 300보다 작고 200보다 크다",
      narration: "계정 가치는 278.65로 유지액 300에 못 미친다. 주문장 정리가 실패하고 계정 가치가 200 아래까지 내려가야 별도 인수 절차가 시작된다.",
      mentions: ["계정 가치", "278.65", "유지액 300"],
    },
    {
      label: "조회값",
      title: "SDK 응답 뒤에 무엇이 남을까?",
      subtitle: "EVM을 통한 요청도 별도 확인",
      diagram: trace([["보낸 주문", "승인한 주문"], ["SDK 응답", "요청 결과"], ["Core 조회", "체결 이력"], ["체결 내역", "0.04와 0.06"], ["포지션", "0.1개"], ["계정 잔액", "998.65"]]),
      takeaway: "**체결 이력**과 잔액을 따로 대조한다",
      narration: "SDK 응답을 본 뒤 체결 이력과 포지션을 조회한다. EVM에서 온 주문도 영수증만으로 0.1개 전부가 체결됐다고 볼 수 없다.",
      mentions: ["SDK 응답", "체결 이력", "포지션", "0.1개"],
    },
    {
      label: "지급",
      title: "같은 1,000으로 다른 계약을 비교한다",
      subtitle: "HIP-4의 이진 정산 가정",
      diagram: trace([["보낸 주문", "Yes 100개"], ["사용액", "60"], ["남은 돈", "940"], ["Yes 정산", "100 수령"], ["순손익", "+40"], ["다른 결과", "No 정산"], ["순손익", "−60"]]),
      takeaway: "**940**은 이 계약에 쓰지 않은 돈이다",
      narration: "Yes 100개에 60을 써서 940이 남는다. Yes 정산이면 손익이 +40이고 No 정산이면 −60이다. 수수료는 뺀 예다.",
      mentions: ["Yes 100개", "60", "940", "Yes 정산"],
    },
    {
      label: "회수",
      title: "잔액을 읽고 출금 기록까지 따라간다",
      subtitle: "별도 출금이 필요한 경우",
      diagram: trace([["보낸 주문", "계정의 변화"], ["화면 잔액", "기록 확인"], ["출금 요청", "처리 대기"], ["발행자", "인증 확인"], ["도착지", "반영 확인"], ["회수 결과", "별도 판단"], ["최종 확인", "실제 수령"]]),
      takeaway: "**화면 잔액**만 보고 돈을 회수했다고 할 수 없다",
      narration: "거래가 끝나 화면 잔액이 바뀌어도 출금 요청과 발행자 인증, 도착지 처리가 남는다. 이를 모두 확인해야 회수 결과를 판단할 수 있다.",
      mentions: ["화면 잔액", "출금 요청", "발행자", "도착지"],
    },
  ],
};
