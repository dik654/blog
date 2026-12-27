// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "주문과 예치금", "계좌 손실"], origin: { x: 222, y: 99 } },
    nodes: [
      { id: "trade", x: C[0], y: R[0], label: "거래 한 건", role: trade, tone: "accent" },
      { id: "test", x: C[1], y: R[0], label: "확인할 것", role: test, tone: "base" },
      { id: "a", x: C[0], y: R[1], label: "한쪽", role: a, tone: "base" },
      { id: "first", x: C[1], y: R[1], label: "결과", role: first, tone: "store" },
      { id: "b", x: C[0], y: R[2], label: "다른 쪽", role: b, tone: "base" },
      { id: "second", x: C[1], y: R[2], label: "결과", role: second, tone: "store" },
    ],
    edges: [{ from: "trade", to: "test" }, { from: "a", to: "first" }, { from: "b", to: "second" }],
    pulses: [
      { from: "trade", to: "test", kind: "request" },
      { from: "a", to: "first", kind: "request", delay: 0.25 },
      { from: "b", to: "second", kind: "request", delay: 0.5 },
    ],
    highlight: ["first", "second"],
  };
}

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "fn-cfd",
  tag: "계좌 손실",
  question: "현금 100 중 얼마가 남을까?",
  scenes: [
    {
      label: "노출",
      title: "환율이 1% 하락하면?",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: compare("현금 100", "30배", "노출 3,000", "손실 30", "남은 자금", "70"),
      takeaway: "**노출 3,000**인 매수 계약에서 환율이 1% 내리면 비용을 빼기 전 자금은 70이다.",
      narration: "기초자산 가격이 조금만 움직여도 계좌 자금은 크게 줄 수 있다.",
      mentions: ["노출 3,000", "70"],
    },
    {
      label: "시점",
      title: "언제 어떤 보호를 받을까?",
      subtitle: "1.2 · 계좌 손실",
      diagram: compare("거래 전", "적정성 심사", "거래 중", "강제 청산", "청산 뒤", "잔액 보호"),
      takeaway: "**잔액 보호**는 손실이 해당 계좌 자금을 넘어 빚으로 남는 범위를 제한한다.",
      narration: "소매 고객을 보호하는 장치마다 작동하는 시점과 대상이 다르다.",
      mentions: ["잔액 보호"],
    },
    {
      label: "기준선",
      title: "자금 70이면 청산할까?",
      subtitle: "1.2 · 계좌 손실",
      diagram: compare("필요 증거금", "100", "청산 기준", "50%인 50", "자금 70", "기준선 위"),
      takeaway: "**자금 70**은 이 사례에서 청산선보다 20 많다. 다른 거래와 비용이 있으면 결과가 달라진다.",
      narration: "매수 포지션이 하나인 계좌를 가정해 손실과 강제 청산 기준을 계산한다.",
      mentions: ["청산 기준", "자금 70"],
    },
    {
      label: "가격 급변",
      title: "청산선을 지나서 거래되면?",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: compare("환율 4% 하락", "손실 120", "계좌 잔액", "−20", "보호 적용", "잔액 0"),
      takeaway: "**보호 적용** 뒤 빚은 남지 않지만 처음 넣은 100은 모두 잃는다.",
      narration: "처음부터 노출을 줄이는 경우와 손실이 커진 뒤 포지션을 정리하는 경우를 비교한다.",
      mentions: ["보호 적용"],
    },
    {
      label: "영구선물",
      title: "만기가 없으면 CFD일까?",
      subtitle: "1.2 · 계좌 손실",
      diagram: compare("영구선물", "계약 확인", "지급 구조", "가격차와 배율", "적용 여부", "국가별 조치"),
      takeaway: "**영구선물**도 레버리지를 적용한 가격 차이를 지급한다면 CFD 정의에 해당할 수 있다.",
      narration: "규제 대상인지 확인하려면 상품명과 함께 계약 내용을 읽어야 한다.",
      mentions: ["영구선물"],
    },
    {
      label: "대상",
      title: "누구를 보호하는 장치일까?",
      subtitle: "1.2 · 계좌 손실",
      diagram: compare("소매 고객", "지식과 경험", "판매 조건", "레버리지 한도", "계좌 자금", "손실 한도"),
      takeaway: "**소매 고객**의 상품 이해도와 거래 조건, 잔액에 따른 보호를 구분한다.",
      narration: "고객의 상품 이해도와 판매 조건, 손실에 따른 채무를 나눠 본다.",
      mentions: ["소매 고객", "판매 조건"],
    },
    {
      label: "기록",
      title: "어떤 기록이 증거가 될까?",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: compare("주문 전", "위험 경고", "환율 1% 하락", "손실 30", "청산 단계", "체결 가격"),
      takeaway: "**청산 단계**에서는 계좌 자금이 줄어든 과정과 실제 체결 가격을 기록한다.",
      narration: "한 계좌에 여러 보호 장치가 어떤 순서로 적용되는지 살핀다.",
      mentions: ["청산 단계", "체결 가격"],
    },
    {
      label: "제도",
      title: "EU의 안내는 어디까지일까?",
      subtitle: "1.2 · 계좌 손실",
      diagram: compare("영구계약", "법적 정의", "CFD에 해당", "보호 규칙", "비권유 거래", "적정성 심사"),
      takeaway: "**비권유 거래**에서도 복잡한 상품은 고객이 위험을 이해할 수 있는지 확인한다.",
      narration: "이름이 다른 상품에도 기존 CFD 보호 규칙이 적용될 수 있는 범위를 확인한다.",
      mentions: ["비권유 거래", "보호 규칙"],
    },
    {
      label: "규정",
      title: "영국에서 30배는 항상 될까?",
      subtitle: "1.2 · 계좌 손실",
      diagram: compare("영국 소매 CFD", "기초자산 확인", "배율 상한", "30배∼2배", "청산선", "필요액의 50%"),
      takeaway: "**청산선** 아래로 순자산이 떨어지면 시장 상황이 허용하는 즉시 포지션을 정리해야 한다.",
      narration: "EU에서 시작한 보호 장치가 영국에서 어떻게 작동하는지 본다.",
      mentions: ["청산선"],
    },
    {
      label: "손실",
      title: "원금도 보호될까?",
      subtitle: "1.2 · 계좌 손실 (가정)",
      diagram: compare("처음 넣은 돈", "100", "잔액 보호", "계좌 빚 제한", "남은 자금", "0일 수도 있음"),
      takeaway: "**잔액 보호**가 있어도 원금을 전부 잃을 수 있다. 거래 비용도 고려해야 한다.",
      narration: "계좌의 돈이 0에 가까워지는 것과 손실이 빚으로 남는 것을 구분한다.",
      mentions: ["잔액 보호"],
    },
  ],
};
