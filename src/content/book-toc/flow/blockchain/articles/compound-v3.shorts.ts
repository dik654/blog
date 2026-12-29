// 장면 1 overview, 장면 2 comet-architecture, 장면 3 collateral-borrow, 장면 4 liquidation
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
    zoom: { path: ["7권 거래 결과", "2부 권리와 상환", "3장 대출 잔액"], origin: { x: 222, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc160",
  tag: "대출 기준",
  question: "차입이 막히면 바로 청산될까?",
  scenes: [
    {
      label: "시장",
      title: "기준 자산과 담보를 나눠 기록하다",
      subtitle: "Alice가 WETH를 맡기고 USDC를 빌리는 예다.",
      diagram: trace([["담보와 대출", "기준 자산"], ["공급과 차입", "USDC"], ["별도 담보", "WETH 1개"], ["담보 가치", "1000달러"], ["차입 한도", "750달러"], ["차입 원금", "음수로 기록"]]),
      takeaway: "이 시장에서는 **기준 자산에만** 대출 이자가 붙는다.",
      narration: "USDC로 공급과 차입을 기록한다. 별도 담보인 WETH 1개는 차입 한도를 정하는 데 쓰인다.",
      mentions: ["공급과 차입", "USDC", "별도 담보", "WETH 1개"],
    },
    {
      label: "금리",
      title: "원금의 부호를 보고 계수를 고르다",
      subtitle: "다른 계정의 예로 계수 배율을 1로 두고 부채를 구한다.",
      diagram: trace([["담보와 대출", "기준 자산"], ["원금 부호", "음수"], ["저장 원금", "−500"], ["차입 계수", "1.08"], ["현재 잔액", "−540"], ["사용률 예시", "90%"], ["공급 이율", "5.4%"], ["차입 이율", "16%"]]),
      takeaway: "같은 사용률에서도 **두 금리**를 따로 계산한다.",
      narration: "저장 원금이 음수면 차입 계수를 곱한다. 공급 이율과 차입 이율은 각각의 곡선에서 읽는다.",
      mentions: ["음수", "저장 원금", "차입 계수", "공급 이율"],
    },
    {
      label: "완충 구간",
      title: "추가 차입과 청산의 기준이 갈리다",
      subtitle: "담보 1000달러에 75%와 85%를 적용한다.",
      diagram: trace([["담보와 대출", "기준 자산"], ["현재 빚", "800달러"], ["차입 한도", "750달러"], ["추가 차입", "50달러 초과"], ["청산 기준", "850달러"], ["청산 여유", "50달러"]]),
      takeaway: "부채 800달러면 **추가 차입은 거절**해도 아직 청산 대상은 아니다.",
      narration: "현재 빚이 차입 한도를 넘지만 청산 기준에는 못 미친다. 청산 여유가 50달러다.",
      mentions: ["현재 빚", "차입 한도", "청산 기준", "청산 여유"],
    },
    {
      label: "청산",
      title: "프로토콜이 빚과 담보를 인수하다",
      subtitle: "이후 부채가 900달러가 됐다고 가정한다.",
      diagram: trace([["담보와 대출", "기준 자산"], ["현재 빚", "900달러"], ["청산 여유", "−50달러"], ["부채 정리", "준비금 사용"], ["담보별 기록", "WETH 인수"], ["판매 조건", "목표액 미만"], ["별도 구매", "준비금 회수"]]),
      takeaway: "청산 호출과 **담보 판매**는 별도 거래다.",
      narration: "청산 여유가 음수면 프로토콜이 부채를 정리하고 담보별 기록에 WETH를 남길 수 있다. 판매 조건이 맞아야 구매가 가능하다.",
      mentions: ["청산 여유", "담보별 기록", "판매 조건"],
    },
  ],
};
