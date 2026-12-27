import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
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

export const SPEND_INCOME: ShortExplainerSpec = {
  id: "ec-spending",
  tag: "지출과 소득",
  question: "누가 쓴 돈을 누가 벌까?",
  scenes: [
    {
      label: "빵집",
      title: "거래 하나를 양쪽에서 본다",
      subtitle: "빵을 사는 경우",
      diagram: compare("빵을 산다", "돈을 따라감",
        ["손님", "빵을 산다"], ["빵집", "빵을 판다"],
        ["지출", "손님이 낸 돈"], ["수입", "빵집이 받은 돈"]),
      takeaway: "손님의 **지출**과 빵집의 수입은 같은 거래에서 나온다",
      narration: "빵집은 손님에게 돈을 받는다. 손님의 지출이 줄면 그만큼 빵집의 수입도 준다. 이런 거래를 전부 더하면 어떻게 될까?",
      mentions: ["지출", "수입"],
    },
    {
      label: "합계",
      title: "소비와 투자를 더해 본다",
      subtitle: "정부와 나라 밖 거래 제외 (가정)",
      diagram: compare("한 해 전체", "지출의 합",
        ["소비 220", "물건을 사서 씀"], ["투자 30", "새로 만드는 데 씀"],
        ["더한 값 250", "220 + 30"], ["총소득 250", "다른 쪽이 받은 돈"]),
      takeaway: "**소비 220**에 투자 30을 더한 금액이 한 해 소득이다",
      narration: "소비 220과 투자 30이 전체 지출이다. 그 돈을 받은 쪽에서 똑같은 거래를 합치면 총소득 250이 된다.",
      mentions: ["투자 30", "총소득 250"],
    },
    {
      label: "남은 돈",
      title: "소득에서 소비를 빼면",
      subtitle: "같은 거래의 합 (가정)",
      diagram: compare("얼마를 남길까", "저축과 투자",
        ["전체", "250 − 220"], ["개인", "소득에서 소비를 뺌"],
        ["저축 30", "투자 30과 같음"], ["내 저축", "투자와 별개"]),
      takeaway: "**저축 30**과 투자 30이 같은 것은 전체를 더했을 때다",
      narration: "내 저축은 내가 투자한 금액과 다를 수 있다. 전체를 합치면 소득에서 소비를 뺀 저축 30이 앞서 소비에 더했던 투자 30과 같다.",
      mentions: ["저축 30", "내 저축"],
    },
  ],
};

export const THRIFT_ROUNDS: ShortExplainerSpec = {
  id: "ec-cuts",
  tag: "절약의 역설",
  question: "저축이 얼마나 늘었을까?",
  scenes: [
    {
      label: "결정",
      title: "처음에 지출을 10 줄인다",
      subtitle: "투자 30 고정 (가정)",
      diagram: compare("앞날이 걱정됨", "소득과 무관한 돈",
        ["처음 계획", "20을 씀"], ["새 계획", "10을 씀"],
        ["지출 감소", "모두 합쳐 10"], ["소득 감소", "처음에는 10"]),
      takeaway: "**새 계획**에 따라 지출이 줄면 그 돈을 받을 사람의 소득도 줄어든다",
      narration: "소득과 무관하게 쓸 돈이 처음 계획에서는 20이었다. 새 계획에서는 10이다. 처음 줄인 돈 10을 다른 사람이 받지 못한다.",
      mentions: ["처음 계획", "새 계획"],
    },
    {
      label: "반복",
      title: "이후에는 매번 직전의 0.8배씩 줄어든다",
      subtitle: "소득 1 줄면 소비 0.8 감소 (가정)",
      diagram: compare("10을 덜 번다", "다음 사람",
        ["첫 감소 10", "다음은 8"], ["이후 6.4", "그다음 5.12"],
        ["계속 줄어듦", "이전의 0.8배"], ["끝까지 합산", "50"]),
      takeaway: "**첫 감소 10**부터 끝까지 합산하면 소득이 50 줄어든다",
      narration: "첫 감소 10에 8과 6.4, 5.12를 더한다. 다음에도 직전 금액의 0.8배씩 줄어든다. 끝까지 합산하면 10을 0.2로 나눈 50이다.",
      mentions: ["첫 감소 10", "끝까지 합산"],
    },
    {
      label: "저축률",
      title: "같은 금액을 더 작은 소득으로 나눈다",
      subtitle: "소득과 소비가 50씩 감소 (가정)",
      diagram: compare("남은 돈", "두 시점의 저축률",
        ["소득 250", "소비 220"], ["소득 200", "소비 170"],
        ["30 ÷ 250", "12%"], ["30 ÷ 200", "15%"]),
      takeaway: "**소득 200**에서 저축한 30의 비중이 더 크다",
      narration: "소득 250일 때도 소득 200일 때도 투자액은 30에 고정돼 있다. 저축도 30으로 같다. 다만 저축률의 분모가 작아져 12퍼센트가 15퍼센트로 올랐다.",
      mentions: ["소득 250", "소득 200"],
    },
  ],
};

export const THRIFT_OUT: ShortExplainerSpec = {
  id: "ec-thrift-out",
  tag: "계산의 한계",
  question: "절약은 늘 나쁠까?",
  scenes: [
    {
      label: "기준",
      title: "앞의 계산에서 고정한 값",
      subtitle: "지출 10 감소 (가정)",
      diagram: compare("함께 아끼자", "무엇이 고정됐나",
        ["가격과 이자율", "변화 없음"], ["투자액", "30 고정"],
        ["소득 변화", "50 감소"], ["저축 변화", "0"]),
      takeaway: "**투자액**이 고정돼 이 모형에서 저축은 늘지 않는다",
      narration: "가격과 이자율을 그대로 두고 투자액도 30으로 정했다. 그래서 소득이 50 줄어도 저축은 같은 30이다.",
      mentions: ["가격과 이자율", "투자액"],
    },
    {
      label: "반대 방향",
      title: "가격과 투자도 함께 바뀌면",
      subtitle: "가능한 두 경우",
      diagram: compare("다시 계산", "달라질 조건",
        ["가격 하락", "더 살 수 있다"], ["소득 감소", "투자도 줄 수 있다"],
        ["감소 폭 축소", "구매력 회복"], ["감소 폭 확대", "추가 지출 감소"]),
      takeaway: "**가격 하락**과 투자 감소는 원래 결과를 다른 방향으로 바꿀 수 있다",
      narration: "가격 하락으로 같은 돈으로 더 산다면 일부를 만회한다. 소득 감소로 투자가 줄면 소득은 또 줄어든다. 이자율이 떨어지면 투자가 늘 수도 있다.",
      mentions: ["가격 하락", "소득 감소"],
    },
    {
      label: "질문",
      title: "더한 뒤 다시 확인할 두 가지",
      subtitle: "총액으로 알 수 없는 것",
      diagram: compare("무엇을 볼까", "앞으로 볼 수",
        ["누가 받는지", "분포를 확인"], ["몇 명인지", "사람 수 확인"],
        ["소비할 몫", "소득별로 다름"], ["한 사람 몫", "총액을 나눔"]),
      takeaway: "**한 사람 몫**을 보려면 합계에 사람 수를 함께 놓는다",
      narration: "누가 받는지에 따라 다시 쓸 돈이 달라진다. 몇 명인지도 살펴야 한다. 다음 글에서는 생산한 것을 인구로 나눠 한 사람 몫을 계산한다.",
      mentions: ["누가 받는지", "한 사람 몫"],
    },
  ],
};
