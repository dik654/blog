// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "감시와 증거", "자금 경로"], origin: { x: 222, y: 99 } },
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
  id: "fn-aml",
  tag: "자금 경로",
  question: "돈이 어디서 와서 어디로 갔을까?",
  scenes: [
    {
      label: "입출금",
      title: "손실만 보면 무엇을 놓칠까?",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: compare("입금 1,000", "돈의 출처", "거래 손실", "비용 포함 20", "출금 980", "해외 수취인"),
      takeaway: "**출금 980**을 누가 받았는지는 손익 기록만으로 알 수 없다.",
      narration: "서로 상쇄되는 파생상품 거래에서 계좌로 들어온 돈의 출처와 최종 수취인을 추적한다.",
      mentions: ["출금 980", "돈의 출처"],
    },
    {
      label: "고객확인",
      title: "처음에 뭘 확인할까?",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: compare("법인 계좌", "실소유자", "사업 내용", "거래 목적", "예상 규모", "월 100"),
      takeaway: "**법인 계좌**를 지배하는 사람과 사업 내용을 파악한다.",
      narration: "고객확인 때 파악한 거래 목적과 예상 규모가 감시의 기준이 된다.",
      mentions: ["법인 계좌", "사업 내용"],
    },
    {
      label: "차이",
      title: "무엇을 조사할까?",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: compare("예상 100", "입금 1,000", "금액 차이", "900", "확인 자료", "재고와 계약"),
      takeaway: "**금액 차이** 900의 이유를 확인하려면 실제 재고와 계약도 살핀다.",
      narration: "예상과 실제의 차이는 조사를 시작할 단서다.",
      mentions: ["재고와 계약", "금액 차이"],
    },
    {
      label: "시간순",
      title: "세 기록을 어떻게 이을까?",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: compare("고객 식별자", "시간순 정리", "입금과 거래", "1,000과 20", "출금 기록", "980의 수취인"),
      takeaway: "**고객 식별자**와 거래 시각을 대조해 세 기록을 하나로 묶는다.",
      narration: "각 시스템에서 따로 본 거래를 한데 모으면 자금이 어디서 와서 어디로 갔는지 드러난다.",
      mentions: ["고객 식별자"],
    },
    {
      label: "위험",
      title: "확인 범위를 어떻게 정할까?",
      subtitle: "4.2 · 자금 경로",
      diagram: compare("국경 간 거래", "자금 경로", "중개회사", "자료 분산", "실소유 구조", "확인 수준"),
      takeaway: "**국경 간 거래**의 위험 수준에 맞춰 조사 범위를 정한다.",
      narration: "위험이 큰 거래일수록 자금 경로를 더 자세히 확인한다.",
      mentions: ["국경 간 거래", "자금 경로"],
    },
    {
      label: "대조",
      title: "계약과 돈이 어떻게 이어질까?",
      subtitle: "4.2 · 자금 경로",
      diagram: compare("파생상품", "자금 이동", "계약 기록", "증거금·손익", "은행 기록", "최종 수취인"),
      takeaway: "**계약 기록**과 은행 기록을 비교해 실제 지급 목적을 확인한다.",
      narration: "시장위험이 작아도 자금세탁 위험이 남을 수 있다.",
      mentions: ["계약 기록", "은행 기록"],
    },
    {
      label: "책임",
      title: "경보 뒤에는 누가 판단할까?",
      subtitle: "4.2 · 자금 경로 (가정)",
      diagram: compare("입금 1,000", "감시 경보", "분석가", "사실 조사", "보고책임자", "보고 판단"),
      takeaway: "**분석가**가 조사한 근거를 보고책임자가 검토한다.",
      narration: "경보를 내는 시스템과 사건을 조사하는 분석가, 보고 여부를 판단하는 책임자의 역할을 구분한다.",
      mentions: ["보고책임자", "분석가"],
    },
    {
      label: "지침",
      title: "어느 상품에 적용할까?",
      subtitle: "4.2 · 자금 경로",
      diagram: compare("FATF 지침", "증권 부문", "선물·옵션", "위험 평가", "스왑·선도금리", "지속 감시"),
      takeaway: "**FATF 지침**은 파생상품의 위험에 맞춰 고객과 거래를 확인하도록 한다.",
      narration: "국제자금세탁방지기구(FATF)는 상품별 위험에 맞춰 고객과 거래를 확인하도록 한다.",
      mentions: ["FATF 지침"],
    },
    {
      label: "보고",
      title: "한국에서는 무엇을 보고할까?",
      subtitle: "4.2 · 자금 경로",
      diagram: compare("보고 제도", "판단 기준", "STR", "합당한 의심", "CTR", "고액 현금"),
      takeaway: "**STR**은 자금세탁 등을 의심할 합당한 근거가 있을 때 한다.",
      narration: "파생상품 영업에 필요한 자금세탁방지(AML) 업무를 살펴본다.",
      mentions: ["STR"],
    },
    {
      label: "기록",
      title: "조사 뒤 무엇을 남길까?",
      subtitle: "4.2 · 자금 경로",
      diagram: compare("조사 기록", "근거와 책임", "정상 헤지", "증빙 보관", "의심 근거", "결정자 기록"),
      takeaway: "**조사 기록**에는 판단의 근거와 결정자를 남기고 접근을 제한한다.",
      narration: "정상 거래를 잘못 의심하거나 중요한 징후를 놓치지 않으려면 판단 근거를 기록해야 한다.",
      mentions: ["조사 기록"],
    },
  ],
};
