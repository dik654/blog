// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "조건과 가격", "지급 상한"], origin: { x: 66, y: 99 } },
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
  id: "fn-note",
  tag: "지급 상한",
  question: "추가 지급은 얼마일까?",
  scenes: [
    {
      label: "배분",
      title: "100을 어디에 쓸까?",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: compare("투자금 100", "1년 만기", "채권 92", "만기 100", "옵션 8", "지수 연동"),
      takeaway: "투자금 100을 **채권 92**와 옵션 8로 나눈다. 발행자가 약속을 지킬 때 만기 원금 100을 받는다.",
      narration: "약속한 원금과 지수가 오를 때 받을 돈은 각각 어디에서 나올까?",
      mentions: ["투자금 100", "채권 92"],
    },
    {
      label: "매각",
      title: "중간에 팔면 얼마일까?",
      subtitle: "4.3 · 지급 상한",
      diagram: compare("구조화채권", "매각 시점", "발행 비용", "매입가에 반영", "신용과 유동성", "매각가에 영향"),
      takeaway: "**신용과 유동성**이 바뀌면 옵션의 만기 지급이 그대로여도 중간에 팔 수 있는 가격이 달라진다.",
      narration: "만기 때 받을 돈을 알아도 오늘 팔아서 얼마를 받을지는 따로 계산해야 한다.",
      mentions: ["신용과 유동성"],
    },
    {
      label: "상한",
      title: "지수가 130이라면?",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: compare("콜스프레드", "행사가 100·120", "만기 110", "10 추가", "만기 130", "20 추가"),
      takeaway: "**만기 130**이어도 추가 지급은 20에 그친다. 장벽이 있는 다른 계약은 하락 때 원금을 잃을 수 있다.",
      narration: "행사가격 100과 120을 쓴 콜스프레드와 장벽 70을 둔 별도 계약을 비교한다.",
      mentions: ["만기 130", "콜스프레드"],
    },
    {
      label: "전략",
      title: "어떤 조건에서 지급할까?",
      subtitle: "4.3 · 지급 상한",
      diagram: compare("옵션 조합", "지급 조건", "콜스프레드", "상승분에 상한", "스트래들", "양방향 변동"),
      takeaway: "**스트래들** 매수자는 위아래 어느 쪽이든 가격이 충분히 움직여 옵션 비용을 넘겨야 이익이 난다.",
      narration: "같은 콜이라도 어떤 옵션과 함께 사고파는지에 따라 손익이 달라진다.",
      mentions: ["스트래들"],
    },
    {
      label: "쿠폰",
      title: "높은 쿠폰의 대가는?",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: compare("장벽 70", "연 쿠폰 8", "장벽 아래", "지급식 변경", "만기 60", "원금 60 가능"),
      takeaway: "**장벽 70** 아래로 떨어진 뒤 만기 60이면 원금이 60이 될 수 있다. 연 쿠폰 8도 함께 계산한다.",
      narration: "쿠폰으로 들어온 돈과 전체 재산이 얼마나 달라졌는지를 함께 따져 보자.",
      mentions: ["연 쿠폰 8", "장벽 70"],
    },
    {
      label: "경로",
      title: "종가가 같아도 다를까?",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: compare("같은 종가 85", "중간 경로", "70 미접촉", "기존 지급식", "70 접촉", "다른 지급 가능"),
      takeaway: "**같은 종가 85**에서 끝나도 계약 기간에 70을 건드렸다면 지급액이 달라질 수 있다.",
      narration: "직접 사고파는 옵션과 채권 안에 들어간 옵션에서 누가 위험을 맡는지 살펴본다.",
      mentions: ["같은 종가 85"],
    },
    {
      label: "상쇄",
      title: "산 콜과 판 콜을 더하면?",
      subtitle: "4.3 · 지급 상한 (가정)",
      diagram: compare("만기 130", "콜 두 개", "100 콜 매수", "30 수취", "120 콜 매도", "10 지급"),
      takeaway: "**100 콜 매수**로 30을 받고 120 콜 매도로 10을 내면 20만 남는다. 이는 옵션 비용을 빼기 전이다.",
      narration: "행사가가 100과 120인 두 콜을 결합해 만기 지수를 세 구간으로 나눈다.",
      mentions: ["100 콜 매수", "120 콜 매도"],
    },
    {
      label: "한도",
      title: "위험과 보상은 어디까지일까?",
      subtitle: "4.3 · 지급 상한",
      diagram: compare("OIC 안내", "콜스프레드", "낮은 행사가", "콜 매수", "높은 행사가", "콜 매도"),
      takeaway: "**콜스프레드**는 이익과 손실의 범위가 제한된다. 실제 채권의 참여율과 세금은 별도로 봐야 한다.",
      narration: "어느 콜이 상승분을 주고 어느 콜이 그 상승분에 상한을 두는지 보자.",
      mentions: ["콜스프레드"],
    },
    {
      label: "신용",
      title: "원금을 꼭 돌려받을까?",
      subtitle: "4.3 · 지급 상한",
      diagram: compare("SEC 자료", "발행자 신용", "계약 이행", "원금 지급 가능", "발행자 부도", "원금 손실 가능"),
      takeaway: "원금보호 조건이 있어도 **발행자 부도** 때는 돈을 다 받지 못할 수 있다.",
      narration: "옵션 지급액을 정확히 구하더라도 채권을 판 곳이 약속을 지키지 못하면 어떻게 될까?",
      mentions: ["발행자 부도"],
    },
    {
      label: "경계",
      title: "평소 쿠폰만 보면 될까?",
      subtitle: "4.3 · 지급 상한",
      diagram: compare("여러 기초자산", "급락 경로", "잦은 조기상환", "과거의 결과", "한 종목 급락", "장벽 접촉 가능"),
      takeaway: "**한 종목 급락**만으로도 장벽을 건드리는 계약이라면 여러 차례 받은 쿠폰보다 더 많이 잃을 수 있다.",
      narration: "가격이 급락하는 경로와 발행자가 돈을 갚지 못하는 경우까지 금액으로 비교한다.",
      mentions: ["한 종목 급락"],
    },
  ],
};
