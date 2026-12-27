// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["3권 모형과 가격", "할인과 검증", "조달 비용"], origin: { x: 222, y: 99 } },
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
  id: "fn-xva",
  tag: "조달 비용",
  question: "거래 가치에서 뭘 뺄까?",
  scenes: [
    {
      label: "가치",
      title: "어떤 금액을 더하고 뺄까?",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: compare("기준 가치 10", "신용과 자금", "세 조정 반영", "9.3", "증거금 비용 차감", "9.2"),
      takeaway: "상대방과 자기 신용, 무담보 자금 비용을 반영한 **9.3**에서 증거금 조달비용 0.1을 뺀다.",
      narration: "은행이 받을 금액에서 어떤 조정을 빼고 더하는지 살펴보자.",
      mentions: ["9.3"],
    },
    {
      label: "구분",
      title: "어느 쪽이 부도날까?",
      subtitle: "2.2 · 조달 비용",
      diagram: compare("신용 조정", "부도 주체", "상대방", "받을 돈과 CVA", "은행 자신", "줄 돈과 DVA"),
      takeaway: "**상대방**에게서 받을 돈과 은행이 줄 돈을 구분한다. 자금과 증거금의 조달비용은 따로 살핀다.",
      narration: "파생상품 가치에 반영하는 여러 조정을 묶어서 xVA라고 한다. 각 조정에 쓰는 자료는 무엇일까?",
      mentions: ["상대방"],
    },
    {
      label: "비용",
      title: "증거금을 묶어 두면 얼마일까?",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: compare("개시증거금", "5", "조달 스프레드", "연 2%", "1년 비용", "0.1"),
      takeaway: "**개시증거금** 5를 1년간 묶어 둘 때의 단순 비용은 5×0.02×1=0.1이다.",
      narration: "증거금을 마련할 때 드는 추가 비용을 연 2%로 가정한다.",
      mentions: ["개시증거금", "연 2%"],
    },
    {
      label: "충격",
      title: "둘 다 커지면 손실은 몇 배일까?",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: compare("손실률 60%", "기대손실", "노출 10과 2%", "0.12", "노출 18과 5%", "0.54"),
      takeaway: "부도 시 노출과 부도확률이 함께 오르면 **기대손실**이 0.12에서 0.54로 4.5배가 된다.",
      narration: "앞과 별도로 한 기간을 정하고 노출과 부도의 독립을 가정할 때와 같은 충격으로 위험이 커질 때를 비교한다.",
      mentions: ["기대손실", "0.12"],
    },
    {
      label: "현금",
      title: "담보를 받으면 안심할까?",
      subtitle: "2.2 · 조달 비용",
      diagram: compare("담보 교환", "시장 급변", "변동증거금 수취", "현재 노출 감소", "다른 거래의 납부", "현금 수요 증가"),
      takeaway: "**현재 노출 감소**와 현금 수요 증가는 동시에 일어날 수 있다. 담보 통화와 교환 비용도 살핀다.",
      narration: "담보를 주고받는 시점과 조달해야 할 금액을 살펴보자.",
      mentions: ["현재 노출 감소", "현금 수요 증가"],
    },
    {
      label: "조달",
      title: "비용은 어디서 생겼을까?",
      subtitle: "2.2 · 조달 비용",
      diagram: compare("조달 비용", "자금 용도", "거래 자금", "FVA", "개시증거금", "MVA"),
      takeaway: "**FVA**와 MVA에 같은 비용이 들어가지 않도록 구분한다. 상대방 노출이 커지는 위험도 따로 본다.",
      narration: "증거금을 마련하는 비용과 담보로 충당하지 못한 자금의 비용은 어디서 갈릴까?",
      mentions: ["FVA", "MVA"],
    },
    {
      label: "경로",
      title: "같은 위험을 두 번 셌을까?",
      subtitle: "2.2 · 조달 비용",
      diagram: compare("미래 경로", "상계와 담보", "신용 자료", "CVA와 DVA", "조달 자료", "FVA와 MVA"),
      takeaway: "**조달 자료**를 여러 조정에 썼다면 정의와 부호를 맞추고 같은 비용을 두 번 셌는지 살핀다.",
      narration: "시나리오별로 같은 자료를 두 번 반영하지 않았는지 확인하며 조정 가치 9.2를 구한다.",
      mentions: ["조달 자료"],
    },
    {
      label: "제도",
      title: "하한은 언제 달라질까?",
      subtitle: "2.2 · 조달 비용",
      diagram: compare("일별 증거금", "상계집합", "분기 중 5,000건", "초과 시 다음 분기", "비유동 담보", "즉시 20영업일"),
      takeaway: "분기 중 5,000건 초과 시 다음 분기에 20영업일 하한을 쓴다. **비유동 담보**는 즉시 적용한다.",
      narration: "바젤 내부모형의 일별 시가 평가 사례다. 오래 이어진 마진콜 분쟁이 반복되면 하한도 높아진다.",
      mentions: ["분기 중 5,000건", "초과 시 다음 분기"],
    },
    {
      label: "운영",
      title: "담보가 실제로 들어왔을까?",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: compare("모형상 담보 5", "장부 대조", "마진콜", "합의 또는 분쟁", "결제 실패", "노출 재검토"),
      takeaway: "**결제 실패**가 생기면 모형에서 가정한 담보와 실제로 쓸 수 있는 담보가 다를 수 있다.",
      narration: "모형에서 받았다고 가정한 담보가 실제로 제때 들어왔는지 확인해 보자.",
      mentions: ["결제 실패"],
    },
    {
      label: "한계",
      title: "9.2만 기록하면 될까?",
      subtitle: "2.2 · 조달 비용 (가정)",
      diagram: compare("조정 가치 9.2", "계산 조건", "DVA와 FVA", "중복 확인", "계약과 모형", "버전 확인"),
      takeaway: "**조정 가치 9.2**에 쓴 곡선과 민감도, 담보 결제 실패를 기록해야 결과를 검증할 수 있다.",
      narration: "기관이 가격을 정하는 목적에 따라 같은 이름의 조정도 부호와 계산법이 달라질 수 있다.",
      mentions: ["조정 가치 9.2"],
    },
  ],
};
