// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "청산과 상계", "상계의 효력"], origin: { x: 222, y: 99 } },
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
  id: "fn-net",
  tag: "상계의 효력",
  question: "받을 돈은 3일까, 12일까?",
  scenes: [
    {
      label: "순액",
      title: "세 거래를 합치면 얼마일까?",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: compare("세 거래", "+12·−7·−2", "지급할 돈", "합계 9", "받을 순액", "3"),
      takeaway: "**세 거래**를 종료해 일괄상계할 수 있다면 12에서 지급할 돈 9를 뺀다.",
      narration: "계약을 종료하면서 한꺼번에 상계하면 받을 금액과 지급할 금액이 어떻게 바뀌는지 살핀다.",
      mentions: ["지급할 돈", "세 거래"],
    },
    {
      label: "준거법",
      title: "계약 문구만으로 충분할까?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("상계 묶음", "거래와 담보", "계약 당사자", "법인과 지점", "파산 절차", "적용 법률"),
      takeaway: "**파산 절차**에서 상계할 수 있는지와 계약 종료가 일시적으로 정지되는지를 확인한다.",
      narration: "순액을 실제로 청구하려면 어떤 법적 요건을 갖춰야 하는지 확인한다.",
      mentions: ["파산 절차"],
    },
    {
      label: "담보",
      title: "담보 4를 적용하면?",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: compare("담보 4", "전액 사용 가정", "순액 3", "미담보 0", "받을 총액 12", "미담보 8"),
      takeaway: "**받을 총액 12**에서 담보를 빼면 8이 남는다. 상계할 수 있다면 담보가 순액보다 크다.",
      narration: "같은 계약도 상계를 인정하는지에 따라 신용위험을 계산할 때 쓰는 금액이 달라진다.",
      mentions: ["받을 총액 12"],
    },
    {
      label: "종료",
      title: "부도 뒤에는 어떻게 합칠까?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("부도 발생", "종료 가능 확인", "같은 시점", "가치 평가", "같은 통화", "순액 결제"),
      takeaway: "**같은 통화**로 환산한 뒤 합친다. 종료 통지와 산정 기준은 약정과 현지법을 따른다.",
      narration: "계약을 종료하면서 상계하려면 계산에 앞서 계약과 법률이 정한 절차를 따라야 한다.",
      mentions: ["같은 통화"],
    },
    {
      label: "본점과 지점",
      title: "두 나라의 요건이 겹치면?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("본점과 지점", "증거금 규칙", "규제 상호인정", "중복 의무 조정", "상계 효력", "현지법 확인"),
      takeaway: "**규제 상호인정**을 받아도 파산관재인에게 상계를 주장할 수 있는지는 따로 확인한다.",
      narration: "서로 다른 국가가 상대국의 규칙을 인정하는 일과 계약의 법적 효력을 구분한다.",
      mentions: ["규제 상호인정"],
    },
    {
      label: "구분",
      title: "어떤 문서가 필요할까?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("법률의견", "대상 계약", "집행 가능성", "도산법 검토", "규제 인정", "감독기관 판단"),
      takeaway: "**법률의견**으로 상계가 가능한지 살피고 감독기관이 정한 증거금 요건을 별도로 확인한다.",
      narration: "계약을 집행할 권리와 감독기관의 협력은 별개다.",
      mentions: ["법률의견"],
    },
    {
      label: "재검토",
      title: "새 지점이 생기면?",
      subtitle: "2.2 · 상계의 효력 (가정)",
      diagram: compare("기존 상계", "순액 3", "지점 추가", "의견 범위 검토", "근거 불충분", "총액 12 점검"),
      takeaway: "**지점 추가**로 기존 의견을 쓸 수 없게 되면 총액을 기준으로 담보와 한도를 다시 계산한다.",
      narration: "거래 금액을 기록할 때 상계의 근거도 함께 보관하고 갱신한다.",
      mentions: ["지점 추가"],
    },
    {
      label: "국제 원칙",
      title: "국제 원칙만으로 집행할까?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("여러 거래", "한 순채무", "국제 원칙", "제도 설계", "실제 집행", "각국의 법"),
      takeaway: "**국제 원칙**은 여러 거래의 종료와 합산을 설명한다. 실제 집행에는 현지 법률과 계약이 중요하다.",
      narration: "국제 원칙이 설명하는 기능과 각국 법률의 역할을 구분한다.",
      mentions: ["여러 거래", "국제 원칙"],
    },
    {
      label: "감독",
      title: "본국은 현지 규칙을 인정할까?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("본국과 현지", "요건 대조", "결과가 유사", "현지 규칙 인정", "지점과 자회사", "적용 범위 확인"),
      takeaway: "**현지 규칙 인정** 여부와 담보의 소유권은 서로 다른 문제다.",
      narration: "한 계약에 여러 나라의 증거금 규칙이 적용될 때 감독기관이 어떻게 협력하는지 살핀다.",
      mentions: ["현지 규칙 인정"],
    },
    {
      label: "갱신",
      title: "법률의견은 언제 다시 볼까?",
      subtitle: "2.2 · 상계의 효력",
      diagram: compare("기존 의견", "당사자와 상품", "법 개정", "예외 재검토", "근거 변경", "담보와 한도"),
      takeaway: "**법 개정**뿐 아니라 법인과 상품이 달라졌을 때도 법률의견의 적용 범위를 다시 확인한다.",
      narration: "법률의견의 전제와 변경 사항을 거래별 위험 기록에 함께 남긴다.",
      mentions: ["법 개정"],
    },
  ],
};
