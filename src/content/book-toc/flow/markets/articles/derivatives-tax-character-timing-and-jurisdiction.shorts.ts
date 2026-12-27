// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["4권 계좌와 심사", "이자와 장부", "손익 시점"], origin: { x: 66, y: 99 } },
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
  id: "fn-tax",
  tag: "손익 시점",
  question: "이익 12에서 손실 5를 뺄까?",
  scenes: [
    {
      label: "세전",
      title: "세전 순손익은 얼마일까?",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: compare("한 과세기간", "두 계약", "거래 이익", "12", "거래 손실", "5"),
      takeaway: "**거래 이익**에서 손실을 빼면 7이다. 과세소득을 구할 때도 두 계약을 합칠 수 있는지는 따로 본다.",
      narration: "한 해 동안 이익 12와 손실 5가 났을 때 두 나라 제도에서 각각 무엇을 확인해야 할까?",
      mentions: ["거래 이익", "두 계약"],
    },
    {
      label: "순서",
      title: "세율보다 먼저 볼 것은?",
      subtitle: "3.3 · 손익 시점",
      diagram: compare("납세자", "거주지와 유형", "계약 분류", "소득의 성격", "인식 시점", "통산 가능 범위"),
      takeaway: "**인식 시점**이 다르면 두 계약의 이익과 손실이 서로 다른 해에 반영될 수 있다.",
      narration: "어떤 거래가 과세대상인지 정한 뒤에야 세율을 적용할 수 있다.",
      mentions: ["인식 시점"],
    },
    {
      label: "통산",
      title: "두 거래를 합칠 수 있다면?",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: compare("과세 범위", "같은 기간", "이익 12", "손실 5 차감", "세전 순손익", "7"),
      takeaway: "**세전 순손익**과 최종 세액은 다르다. 적용할 공제와 세율을 확인해야 한다.",
      narration: "단순히 이익에서 손실을 뺀 금액과 세금을 매길 소득을 구분한다.",
      mentions: ["세전 순손익"],
    },
    {
      label: "신고",
      title: "계좌 손익을 그대로 적을까?",
      subtitle: "3.3 · 손익 시점",
      diagram: compare("거래 내역", "수수료와 정산", "연말 보유", "시가평가 확인", "외화계약", "환율 근거"),
      takeaway: "**거래 내역**에 세법상 분류와 환산 기준을 표시한 뒤 신고액을 계산한다.",
      narration: "중개회사의 연간 거래 내역에 나온 금액이 곧바로 과세소득이 되지는 않는다.",
      mentions: ["거래 내역"],
    },
    {
      label: "헤지",
      title: "현물과 선물의 손익이 상쇄되면?",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: compare("재고 손실 10", "선물 이익 10", "경제적 순손익", "0", "기간이 다르면", "이익 +10 인식"),
      takeaway: "**경제적 순손익**은 없어도 선물 이익을 먼저 인식하면 그 기간에 소득이 남을 수 있다.",
      narration: "현물과 파생상품의 손익이 상쇄돼도 세법에서 인식하는 시점은 다를 수 있다.",
      mentions: ["경제적 순손익"],
    },
    {
      label: "구분",
      title: "세금은 무엇에 달렸을까?",
      subtitle: "3.3 · 손익 시점",
      diagram: compare("소득 성격", "자본이득 등", "인식 시점", "실현과 평가", "과세 관할", "거주지와 원천"),
      takeaway: "**과세 관할**은 거주지 외에 소득의 원천과 조세조약의 영향도 받는다.",
      narration: "세금을 계산하려면 손익의 종류와 귀속 시기, 국가별 과세 근거를 확인한다.",
      mentions: ["과세 관할"],
    },
    {
      label: "자료",
      title: "어떤 증빙을 보관할까?",
      subtitle: "3.3 · 손익 시점",
      diagram: compare("거래 전", "계좌 명의", "보유 중", "정산과 비용", "신고 때", "환율과 분류"),
      takeaway: "**신고 때**는 계약 식별자별로 증빙과 신고서의 금액을 연결해 둔다.",
      narration: "계약을 맺기 전부터 신고할 때까지 단계별로 어떤 정보를 남길지 살핀다.",
      mentions: ["신고 때"],
    },
    {
      label: "한국",
      title: "순손익이 700만 원이라면?",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: compare("순손익 700만 원", "공제 250만 원", "과세표준 450만", "국세 45만 원", "지방세 4.5만 원", "합계 49.5만 원"),
      takeaway: "**합계 49.5만 원**은 한국의 거주 개인에게 해당 공제와 탄력세율을 적용한 사례다.",
      narration: "국세청이 안내한 대상과 신고 시점을 확인한 뒤 가상의 금액으로 계산한다.",
      mentions: ["합계 49.5만 원"],
    },
    {
      label: "미국",
      title: "과세연도 말에 팔지 않았다면?",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: compare("적격 계약", "순이익 10", "장기 60%", "6", "단기 40%", "4"),
      takeaway: "미국 Section 1256 **적격 계약**의 원칙이다. 계약 유형과 예외를 확인해야 한다.",
      narration: "같은 이익도 손익을 언제 인식하고 어떻게 분류할지에 따라 과세 방식이 달라진다.",
      mentions: ["적격 계약", "6"],
    },
    {
      label: "한계",
      title: "같은 순이익이면 세액도 같을까?",
      subtitle: "3.3 · 손익 시점 (가정)",
      diagram: compare("순이익 7", "거래연도", "통산 범위", "차감 가능 손실", "개인과 법인", "적용 규정"),
      takeaway: "**순이익 7**만으로 세액을 정할 수 없다. 해당 연도의 법령과 계약 조건을 함께 살핀다.",
      narration: "계약마다 달라지는 조건과 해당 연도에 적용되는 규칙을 다시 확인한다.",
      mentions: ["순이익 7"],
    },
  ],
};
