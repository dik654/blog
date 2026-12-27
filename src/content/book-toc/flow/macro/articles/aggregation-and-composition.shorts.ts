// 장면 1 overview, 장면 2 spending-is-income, 장면 3 thrift, 장면 4 multiplier, 장면 5 aggregates-hide, 장면 6 boundary
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["1권 시장과 경제", "경제 지표", "절약과 소득"], origin: { x: 222, y: 25 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "절약과 소득", role: rule, tone: "base" },
    { id: "a", x: C[0], y: R[1], label: a[0], role: a[1], tone: "base" },
    { id: "b", x: C[1], y: R[1], label: b[0], role: b[1], tone: "base" },
    { id: "c", x: C[0], y: R[2], label: c[0], role: c[1], tone: "store" },
    { id: "d", x: C[1], y: R[2], label: d[0], role: d[1], tone: "store" },
  ],
  edges: [
    { from: "pick", to: "rule" },
    { from: "a", to: "c" }, { from: "b", to: "d" },
  ],
  pulses: [
    { from: "pick", to: "rule", kind: "request" },
    { from: "a", to: "c", kind: "payload", delay: 0.2 },
    { from: "b", to: "d", kind: "payload", delay: 0.2 },
  ],
  highlight: ["rule", "c", "d"],
});

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "ec-thrift",
  tag: "절약과 소득",
  question: "아끼면 더 남을까?",
  scenes: [
    {
      label: "빵값",
      title: "빵을 덜 사면 빵집에서 버는 돈도 준다",
      subtitle: "처음 지출 감소의 합 (가정)",
      diagram: compare("덜 사자", "지출과 소득",
        ["빵을 산 사람", "쓴 돈이 준다"], ["빵을 판 사람", "받은 돈이 준다"],
        ["처음 10", "지출 감소"], ["다음 8", "지출 감소"]),
      takeaway: "**처음 10**을 덜 쓰면 덜 번 사람이 다음에 8을 덜 쓴다",
      narration: "한 사람의 빵값이 다른 사람의 소득이다. 모두 합쳐 처음 10을 덜 지출한다. 소득이 1 줄 때 지출을 0.8 줄이면 다음 8이 빠진다.",
      mentions: ["처음 10", "다음 8"],
    },
    {
      label: "처음 소득",
      title: "아끼기 전 소득에서 소비를 뺀다",
      subtitle: "정부와 해외 거래 제외 (가정)",
      diagram: compare("한 해 소득", "양쪽에서 본다",
        ["소득 250", "소비 220을 뺌"], ["생산 250", "소비 220을 뺌"],
        ["저축 30", "소비하고 남은 돈"], ["투자 30", "새로 만드는 몫"]),
      takeaway: "전체에서 **저축 30**은 투자 30과 같다",
      narration: "소득 250에서 소비 220을 빼면 저축 30이다. 생산한 것 가운데 소비하지 않은 몫은 투자 30으로 잡힌다. 개인의 저축과 투자는 달라도 된다.",
      mentions: ["저축 30", "투자 30"],
    },
    {
      label: "줄어든 뒤",
      title: "소득도 소비도 50씩 줄었다",
      subtitle: "투자 30 고정 (가정)",
      diagram: compare("다 같이 절약", "달라진 금액",
        ["아끼기 전", "250 − 220"], ["아낀 뒤", "200 − 170"],
        ["남은 돈 30", "저축률 12%"], ["여전히 30", "저축률 15%"]),
      takeaway: "**남은 돈 30**은 그대로인데 저축률이 15%로 높아졌다",
      narration: "아끼기 전 소득은 250이었다. 아낀 뒤에는 소득 200 중 170을 쓴다. 소비와 소득이 함께 줄어서 둘의 차이는 여전히 30이다.",
      mentions: ["아끼기 전", "아낀 뒤"],
    },
    {
      label: "수입품",
      title: "지출을 10 늘리면 얼마나 돌아올까?",
      subtitle: "소득 증가분의 80% 소비 (가정)",
      diagram: compare("더 쓰는 경우", "국내에서 쓴 몫",
        ["전부 국내에", "0.8이 돈다"], ["수입품 20%", "0.64가 돈다"],
        ["소득 50 증가", "10 ÷ 0.2"], ["약 28 증가", "10 ÷ 0.36"]),
      takeaway: "같은 10이 **소득 50 증가**로 이어지려면 0.8이 국내에서 돌아야 한다",
      narration: "수입품 20%를 사면 국내에서 다시 쓰는 몫은 0.8에 0.8을 곱한 0.64다. 소득 50 증가와 달리 이때는 약 28 증가에 그친다.",
      mentions: ["수입품 20%", "약 28 증가"],
    },
    {
      label: "분포",
      title: "다섯 사람이 합쳐 100을 받는다면",
      subtitle: "10 초과분은 절반 소비 (가정)",
      diagram: compare("한 사람 몫", "나누는 방법",
        ["20씩 다섯", "가운데 20"], ["한쪽에 쏠림", "가운데 10"],
        ["소비 75", "15씩 다섯"], ["소비 70", "35부터 5까지"]),
      takeaway: "같은 100에서 **소비 75**와 소비 70이 갈린다",
      narration: "10까지 다 쓰고 나머지는 절반을 쓴다. 20씩 다섯 명에게 주면 소비 75다. 60, 20, 10, 5, 5로 나누면 소비 70이다. 합계만으로는 이 차이가 보이지 않는다.",
      mentions: ["소비 75", "소비 70"],
    },
    {
      label: "가정",
      title: "투자도 달라질 수 있다면",
      subtitle: "앞의 계산과 달라질 조건",
      diagram: compare("투자할까", "투자 기준",
        ["이자율 하락", "투자가 늘면"], ["소득 하락", "투자도 줄면"],
        ["30보다 큼", "저축도 증가"], ["30보다 작음", "저축도 감소"]),
      takeaway: "투자를 바꾸면 저축도 변하므로 **절약의 결과**를 단정할 수 없다",
      narration: "이자율 하락으로 투자가 늘면 줄어든 소득을 일부 만회할 수 있다. 소득 하락으로 투자도 줄면 소득이 더 줄어든다. 이 계산만으로 어느 쪽이 큰지는 알 수 없다.",
      mentions: ["이자율 하락", "소득 하락"],
    },
  ],
};
