// 장면 1 overview, 장면 2 vault-debt-collateral, 장면 3 liquidation-peg-tools, 장면 4 dai-release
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
    zoom: { path: ["7권 거래 결과", "2부 권리와 상환", "4장 상환 청구"], origin: { x: 66, y: 99 } },
    nodes, edges, highlight: [nodes[nodes.length - 1].id],
    pulses: edges.map((edge, i) => ({ ...edge, kind: "request" as const, delay: i * 0.18 })),
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "bc163",
  tag: "담보 장부",
  question: "금고에 갚을 빚은 얼마일까?",
  scenes: [
    {
      label: "담보",
      title: "담보를 잠그고 100 DAI를 꺼낸다",
      subtitle: "오라클 가격으로 150달러인 담보를 가정한다.",
      diagram: trace([["보유한 토큰", "맡긴 자산"], ["오라클 평가", "150달러"], ["발행량", "100 DAI"], ["부채 기록", "100 DAI"], ["담보 비율", "150%"], ["청산 기준", "종류별 확인"]]),
      takeaway: "**150%**는 이 금고에서 계산한 비율이다.",
      narration: "발행량이 100 DAI라면 그만큼 빚도 생긴다. 담보 비율은 150%로 계산되지만 실제 청산 기준은 별도로 확인한다.",
      mentions: ["발행량", "100 DAI", "100 DAI", "담보 비율"],
    },
    {
      label: "수수료",
      title: "지갑에 100이 남아도 갚을 빚은 105다",
      subtitle: "담보 가격이 그대로인 동안 수수료만 쌓인다.",
      diagram: trace([["보유한 토큰", "담보 3개"], ["개당 가격", "50달러"], ["총평가액", "150달러"], ["부채 기준값", "art 100"], ["누적 계수", "rate 1.05"], ["현재 빚", "105 DAI"], ["새 비율", "142.86%"]]),
      takeaway: "**누적 계수**가 달라지면 같은 기준값으로 계산한 빚도 달라진다.",
      narration: "개당 가격 50달러는 그대로다. art 100에 누적 계수 1.05를 곱하니 현재 빚은 105 DAI가 된다.",
      mentions: ["개당 가격", "50달러", "art 100", "누적 계수"],
    },
    {
      label: "청산",
      title: "평가액 120달러가 빚 105를 웃돌아도 청산 대상이다",
      subtitle: "청산 비율을 130%로 가정한다.",
      diagram: trace([["보유한 토큰", "가격 하락"], ["새 평가액", "120달러"], ["기준 반영", "1.3으로 나눔"], ["조정 가치", "약 92.31"], ["비교할 빚", "105"], ["청산 판정", "92.31＜105"], ["경매 개시", "낙찰 대기"], ["회수 뒤", "남은 부채"]]),
      takeaway: "**경매 개시**와 채무 정리는 별개의 단계다.",
      narration: "조정 가치가 약 92.31로 빚 105보다 작다. 경매 개시 뒤에 낙찰과 회수 금액도 확인해야 한다. PSM을 통한 교환은 별개의 절차다.",
      mentions: ["조정 가치", "약 92.31", "105", "경매 개시"],
    },
    {
      label: "시점",
      title: "어떤 변경으로 금고의 여유가 줄었을까?",
      subtitle: "각 단계에서 같은 블록에 기록된 값과 설정을 대조한다.",
      diagram: trace([["보유한 토큰", "150달러"], ["최초 빚", "100 DAI"], ["수수료 누적", "rate 1.05"], ["늘어난 빚", "105 DAI"], ["가격 갱신", "120달러"], ["청산선 통과", "경매 지연"], ["별도 교환", "PSM 중지"], ["기록 대조", "블록과 버전"]]),
      takeaway: "**블록과 버전**을 맞춰야 그때 청산 조건을 다시 계산할 수 있다.",
      narration: "최초 빚이 100 DAI였을 때와 가격 갱신 뒤의 기록을 시간순으로 놓는다. 경매 지연과 PSM 중지는 따로 살핀다.",
      mentions: ["최초 빚", "100 DAI", "가격 갱신", "경매 지연"],
    },
  ],
};
