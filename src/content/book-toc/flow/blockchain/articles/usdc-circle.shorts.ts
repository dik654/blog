// 장면 1 overview, 장면 2 issuance-redemption, 장면 3 cctp-burn-mint, 장면 4 reserve-release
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
    zoom: { path: ["7권 거래 결과", "2부 권리와 상환", "4장 상환 청구"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc162",
  tag: "발행과 회수",
  question: "100달러 중 40은 어디에?",
  scenes: [
    {
      label: "발행",
      title: "100달러를 입금하면 어디에 기록될까?",
      subtitle: "수수료는 0으로 두고 고객 한 명만 따라간다.",
      diagram: trace([["보유한 토큰", "입금한 달러"], ["은행 정산", "100달러"], ["발행 대기", "100"], ["이더리움", "100 USDC"], ["상환 자격", "계정·지역"], ["실제 체결가", "거래소 확인"]]),
      takeaway: "**토큰 잔액**만으로 직접 상환 자격이나 시장 가격을 읽을 수 없다.",
      narration: "100달러를 입금해 은행 정산을 마쳤다. 이더리움에 100 USDC가 발행된 뒤에도 상환 자격은 약관으로 확인해야 한다.",
      mentions: ["은행 정산", "100달러", "100", "이더리움"],
    },
    {
      label: "상환",
      title: "40을 소각하면 은행에는 언제 들어올까?",
      subtitle: "이동 전후 두 체인의 수량과 지급 상태를 연결한다.",
      diagram: trace([["보유한 토큰", "100달러"], ["이더리움", "100 USDC"], ["25 이동 완료", "75와 25"], ["40 소각", "35와 25"], ["남은 수량", "60 USDC"], ["지급 대기", "40달러"], ["은행 입금", "40달러"], ["지급 기록", "대기액 0"]]),
      takeaway: "**은행 입금**까지 확인해야 상환이 끝난다.",
      narration: "25 이동 완료 뒤 이더리움에서 40을 소각하면 두 체인에 35와 25가 남는다. 은행 입금 전까지는 40달러가 지급 대기 상태다.",
      mentions: ["이더리움", "25 이동 완료", "35와 25", "지급 대기"],
    },
    {
      label: "전송",
      title: "이동 중인 25를 어디에서 셀까?",
      subtitle: "두 체인에 남은 수량과 처리 중인 수량을 더한다.",
      diagram: trace([["보유한 토큰", "100 USDC"], ["출발지 소각", "25"], ["출발지 잔액", "75"], ["미처리 수량", "25"], ["메시지 서명", "Iris"], ["식별값 확인", "미사용 nonce"], ["베이스 발행", "25"], ["공급량 합", "100"]]),
      takeaway: "**미처리 수량**을 더하면 이동 중에도 합계는 100이다.",
      narration: "출발지 잔액이 75로 줄었을 때 미처리 수량은 25다. Iris의 서명을 확인하고 베이스 발행이 끝나면 두 체인의 합이 100으로 돌아온다.",
      mentions: ["25", "출발지 잔액", "75", "미처리 수량"],
    },
    {
      label: "공시",
      title: "지급이 끝난 뒤 어느 기록을 맞춰 볼까?",
      subtitle: "한 건의 거래와 발행자 전체의 공시를 구분한다.",
      diagram: trace([["보유한 토큰", "상환 직후"], ["이더리움 잔액", "35"], ["베이스 잔액", "25"], ["예시 합계", "60"], ["예시 준비금", "60달러"], ["전체 공시", "기준일 확인"], ["실제 유통량", "같은 시점"], ["비교 근거", "월간 인증"]]),
      takeaway: "**월간 인증**의 대상은 특정 기준일에 보고한 내용이다.",
      narration: "이더리움 잔액은 35, 베이스 잔액은 25다. 예시 합계 60을 실제 유통량으로 확대하지 않는다. 전체 공시는 같은 시점의 수량과 비교한다.",
      mentions: ["이더리움 잔액", "35", "베이스 잔액", "25"],
    },
  ],
};
