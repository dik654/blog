// 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need, 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits
import { SHORT_COL as C, SHORT_ROW as R, type ShortDiagram, type ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";

// 거래 한 건을 두 경우로 나눠 읽는다. 같은 줄에서 왼쪽 조건이 오른쪽 결과로 이어진다.
function compare(trade: string, test: string, a: string, first: string, b: string, second: string): ShortDiagram {
  return {
    zoom: { path: ["2권 계약과 위험", "지급과 헤지", "옵션 복제"], origin: { x: 222, y: 25 } },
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
  id: "fn-copy",
  tag: "옵션 복제",
  question: "콜을 어떻게 복제할까?",
  scenes: [
    {
      label: "지급",
      title: "콜은 만기에 얼마를 줄까?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("주가 100", "행사가 100", "주가 120", "20 수령", "주가 80", "0 수령"),
      takeaway: "주가 120이면 20을 받고 주가 80이면 **행사하지 않아 0**이다.",
      narration: "주가가 오를 때와 내릴 때를 나눠 만기에 받을 돈을 적어 보자.",
      mentions: ["주가 120", "주가 80"],
    },
    {
      label: "수량",
      title: "주식을 몇 주 살까?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("지급 차이 20", "주가 차이 40", "20÷40", "반 주 매수", "매수 비용 50", "40 차입"),
      takeaway: "지급 차이 20을 주가 차이 40으로 나눈 **반 주**를 산다. 40을 빌리면 내 돈은 10이 든다.",
      narration: "콜의 두 지급액만 알면 주식을 몇 주 사고 얼마를 빌려야 할지 계산할 수 있다.",
      mentions: ["지급 차이 20", "주가 차이 40"],
    },
    {
      label: "상환",
      title: "빚 40을 갚으면?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("주식 반 주", "빚 40", "상승 때 60", "20 남음", "하락 때 40", "0 남음"),
      takeaway: "주식 반 주에서 **빚 40**을 갚으면 상승 때 20, 하락 때 0이 남아 콜과 같다.",
      narration: "금리는 0이고 거래비용과 배당은 없다고 가정한다. 콜을 14에 팔고 복제에 10을 쓰면 오늘 4가 남는다.",
      mentions: ["주식 반 주", "빚 40"],
    },
    {
      label: "가중치",
      title: "0.5는 어디서 올까?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("주가 100", "가중평균", "120과 80", "각각 0.5", "20과 0", "평균 10"),
      takeaway: "주가를 맞춘 가중치로 **20과 0**을 평균하면 10이다. 실제 상승 확률은 모른다.",
      narration: "콜의 가격을 10으로 계산할 때 실제로 주가가 오를 확률을 넣지 않았다. 어떻게 가능했을까?",
      mentions: ["20과 0"],
    },
    {
      label: "주문",
      title: "콜이 더 비싸다면?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("같은 만기 지급", "가격 차이", "콜 매도", "14 받음", "복제 비용", "10 지급"),
      takeaway: "**콜 매도**로 14를 받고 복제에 10을 쓰면 4가 남는다. 계약 이행과 거래가 가능해야 한다.",
      narration: "두 거래가 같은 날 같은 금액을 지급한다면 가격 차이를 이용할 수 있다.",
      mentions: ["가격 차이", "콜 매도"],
    },
    {
      label: "등식",
      title: "두 묶음의 공통점은?",
      subtitle: "3.1 · 옵션 복제",
      diagram: compare("유럽형 옵션", "배당 없음", "콜과 현금", "큰 값 수령", "주식과 풋", "큰 값 수령"),
      takeaway: "**콜과 현금**이든 주식과 풋이든 만기에 주가와 행사가 중 큰 값을 받는다.",
      narration: "같은 주식을 대상으로 행사가와 만기가 같고 배당이 없을 때다. 현금은 만기에 행사가만큼 받도록 마련한다.",
      mentions: ["콜과 현금", "주식과 풋"],
    },
    {
      label: "역산",
      title: "여러 기간이면 어떻게 풀까?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("두 기간", "만기부터 역산", "만기 44·0·0", "앞 단계 22·0", "현재 주식 가치", "55−44=11"),
      takeaway: "만기 44·0·0에서 거꾸로 계산하면 한 단계 앞은 22·0, **오늘 콜 가격은 11**이다.",
      narration: "한 기간마다 주가가 1.2배나 0.8배가 된다는 가정이다. 오늘 주식 0.55주를 사고 44를 빌린다.",
      mentions: ["만기 44·0·0"],
    },
    {
      label: "모형",
      title: "두 값으로 충분할까?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("이항모형", "120과 80", "두 경우만", "복제 가능", "중간 급등락", "반영에 한계"),
      takeaway: "**이항모형**에서 두 값은 복제를 연습하기 위한 가정이다. 현실의 모든 급등락을 담지는 못한다.",
      narration: "옵션의 성질과 이항모형을 차례로 살펴야 블랙숄즈 모형에 어떤 가정이 더 필요한지 보인다.",
      mentions: ["이항모형"],
    },
    {
      label: "검산",
      title: "콜이 10이면 풋은?",
      subtitle: "3.1 · 옵션 복제 (가정)",
      diagram: compare("금리 0", "풋콜 등식", "콜 10", "현금 100", "주식 100", "풋 10"),
      takeaway: "금리 0이고 배당이 없을 때 **콜 10**에 100을 더한 값과 주식 100에 풋 10을 더한 값이 같다.",
      narration: "콜과 현금을 합친 금액이 주식과 풋을 합친 금액과 같은지 검산한다.",
      mentions: ["주식 100", "금리 0"],
    },
    {
      label: "제약",
      title: "실제로도 꼭 같을까?",
      subtitle: "3.1 · 옵션 복제",
      diagram: compare("실제 시장", "모형의 가정", "미국형 행사", "만기 전 가능", "매매 비용", "복제 비용 변화"),
      takeaway: "**미국형 행사**와 배당, 차입비용에 따라 등식의 적용이 달라진다. 모형 가격은 비교 기준이다.",
      narration: "자주 거래할 수 있다는 가정이나 변동성이 일정하다는 가정이 깨지면 어떤 위험이 남을까?",
      mentions: ["미국형 행사"],
    },
  ],
};
