import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "한 사람 몫", role: rule, tone: "base" },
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

export const TWO_RATES: ShortExplainerSpec = {
  id: "ec-island",
  tag: "두 규칙",
  question: "언제부터 모자랄까?",
  scenes: [
    {
      label: "25년",
      title: "처음에는 같은 결과가 나온다",
      subtitle: "시작 700만 (가정)",
      diagram: compare("25년 뒤", "먹일 수 있나",
        ["인구", "700만 × 2"], ["식량", "700만 + 700만"],
        ["1400만 명", "두 배로 증가"], ["1400만 명분", "처음만큼 추가"]),
      takeaway: "**인구**와 식량이 둘 다 두 배가 된다",
      narration: "인구와 식량을 각각 700만에서 시작한다. 두 배가 된 인구 1400만 명에게 한 명분씩 돌아간다.",
      mentions: ["인구", "식량"],
    },
    {
      label: "50년",
      title: "두 번째 25년에 차이가 보인다",
      subtitle: "같은 가정",
      diagram: compare("50년 뒤", "증가분이 다름",
        ["인구", "1400만 × 2"], ["식량", "1400만 + 700만"],
        ["2800만 명", "인구 두 배"], ["2100만 명분", "같은 양 추가"]),
      takeaway: "**2800만 명**이 2100만 명분을 나눠야 한다",
      narration: "인구는 2800만 명이 되고 식량은 2100만 명분이 된다. 인구는 직전 수에 두 배를 곱하지만 식량은 계속 700만 명분만 더한다.",
      mentions: ["2800만 명", "2100만 명분"],
    },
    {
      label: "100년",
      title: "마지막 25년의 증가분은 더 다르다",
      subtitle: "제약이 없을 때 (가정)",
      diagram: compare("75년 뒤", "100년까지",
        ["5600만 명", "다시 두 배"], ["2800만 명분", "식량 700만 추가"],
        ["1억 1200만 명", "5600만 명 증가"], ["3500만 명분", "같은 양 증가"]),
      takeaway: "**5600만 명**이 늘어나는 동안 식량은 700만 명분 늘어난다",
      narration: "75년 뒤 5600만 명이 100년 뒤에는 1억 1200만 명이 된다. 식량은 2800만 명분에서 3500만 명분이 된다.",
      mentions: ["5600만 명", "3500만 명분"],
    },
  ],
};

export const DIVIDE: ShortExplainerSpec = {
  id: "ec-per-capita",
  tag: "나눗셈",
  question: "몇 명분씩 돌아갈까?",
  scenes: [
    {
      label: "시작",
      title: "처음의 몫을 1로 놓자",
      subtitle: "맬서스의 예 (가정)",
      diagram: compare("식량 ÷ 인구", "처음과 비교",
        ["출발", "700만 ÷ 700만"], ["25년 뒤", "1400 ÷ 1400"],
        ["한 명분", "처음 1"], ["여전히 1", "두 수가 같다"]),
      takeaway: "**25년 뒤**에도 한 명분씩 먹을 수 있다",
      narration: "처음에는 식량이 700만 명분이고 인구가 700만 명이다. 25년 뒤 둘 다 두 배가 돼도 한 명분은 그대로다.",
      mentions: ["25년 뒤", "한 명분"],
    },
    {
      label: "중간",
      title: "50년 뒤부터 분모가 더 커진다",
      subtitle: "만 명분과 만 명 (가정)",
      diagram: compare("평균을 구함", "모두 같은 몫",
        ["50년 뒤", "2100 ÷ 2800"], ["75년 뒤", "2800 ÷ 5600"],
        ["0.75", "처음의 4분의 3"], ["0.5", "처음의 절반"]),
      takeaway: "한 사람 몫이 **0.75**에서 0.5로 줄어든다",
      narration: "50년 뒤에는 0.75명분, 75년 뒤에는 0.5명분씩 돌아간다. 수확량 자체는 계속 늘고 있다.",
      mentions: ["50년 뒤", "75년 뒤"],
    },
    {
      label: "100년",
      title: "100년 뒤의 비율을 두 방법으로 확인한다",
      subtitle: "같은 가정",
      diagram: compare("한 명의 몫", "같은 나눗셈",
        ["만 명 단위", "3500 ÷ 11200"], ["처음의 배수", "5 ÷ 16"],
        ["약 0.31", "평균으로 본 몫"], ["같은 비율", "분포는 모름"]),
      takeaway: "두 방법 모두 처음 한 사람 몫의 **약 0.31**이 나온다",
      narration: "만 명 단위로 나눠도 처음의 배수로 나눠도 약 0.31이다. 똑같이 나눈 평균만 알 수 있어 사람마다 실제로 얼마씩 얻었는지는 모른다.",
      mentions: ["만 명 단위", "약 0.31"],
    },
  ],
};

export const MORE_FOOD: ShortExplainerSpec = {
  id: "ec-more-food",
  tag: "생산 방법",
  question: "사람이 늘면 몫은 줄까?",
  scenes: [
    {
      label: "나눌 때",
      title: "수확량이 그대로라면",
      subtitle: "가정",
      diagram: compare("더 많은 인구", "둘을 견줌",
        ["수확량", "변화 없음"], ["인구", "늘어난다"],
        ["분자 고정", "식량은 같다"], ["분모 증가", "몫이 줄어듦"]),
      takeaway: "**분자 고정**과 분모 증가가 겹치면 한 사람 몫은 줄어든다",
      narration: "수확량은 그대로인데 인구가 늘었다. 분모 증가가 평균을 끌어내린다.",
      mentions: ["분자 고정", "분모 증가"],
    },
    {
      label: "만들 때",
      title: "사람이 늘고 주문도 는다면",
      subtitle: "추가 조건 (가정)",
      diagram: compare("인구 증가", "규모의 효과",
        ["준비 비용", "미리 들인 돈"], ["판매 수량", "더 많이 팔림"],
        ["비용 분산", "수량 증가"], ["다른 방법", "공정 변경 가능"]),
      takeaway: "**판매 수량**이 늘면 준비 비용을 더 많은 물건에 나눌 수 있다",
      narration: "준비 비용을 더 많은 수량으로 나눌 수 있다면 종전에는 쓰기 어려웠던 방법을 쓸 수도 있다. 인구만 늘었다고 판매 수량이 늘어난다는 보장은 없다.",
      mentions: ["준비 비용", "판매 수량"],
    },
    {
      label: "비교",
      title: "두 힘 중 무엇이 더 클까?",
      subtitle: "모형의 조건",
      diagram: compare("한 사람 몫", "두 힘의 크기",
        ["인구 쪽", "더 많은 사람"], ["생산 쪽", "더 많은 생산"],
        ["낮추는 힘", "분모 증가"], ["높이는 힘", "분자 증가"]),
      takeaway: "맬서스는 생산 방법을 바꿔 몫을 **높이는 힘**을 0으로 뒀다",
      narration: "인구가 늘면 몫을 낮추는 힘이 생긴다. 더 나은 생산 방법은 몫을 높이는 힘을 보탤 수 있다. 생산량이 인구보다 빨리 늘어야 한 사람 몫이 커진다.",
      mentions: ["낮추는 힘", "높이는 힘"],
    },
  ],
};

export const PER_OUT: ShortExplainerSpec = {
  id: "ec-per-out",
  tag: "합계 읽기",
  question: "무엇을 더 확인할까?",
  scenes: [
    {
      label: "물가",
      title: "두 해의 금액은 같은 기준일까?",
      subtitle: "합계의 기준",
      diagram: compare("금액이 커짐", "가격을 확인",
        ["더 많이 생산", "수량이 늘어남"], ["비싸게 판매", "가격이 오름"],
        ["생산량 증가", "금액 증가 가능"], ["수량 그대로", "금액 증가 가능"]),
      takeaway: "같은 금액 증가도 **가격**과 생산량을 나눠 봐야 한다",
      narration: "생산량 증가로 돈이 더 오갈 수도 있고 수량 그대로 가격만 오를 수도 있다. 두 해의 생산을 같은 기준으로 보려면 이 차이를 먼저 가린다.",
      mentions: ["생산량 증가", "수량 그대로"],
    },
    {
      label: "일자리",
      title: "사람을 세기 전에 기준부터 정한다",
      subtitle: "누구를 셀까?",
      diagram: compare("일자리 통계", "두 집단",
        ["일하는 사람", "어디까지 셀까"], ["일 없는 사람", "일을 찾았을까"],
        ["취업자", "조건을 확인"], ["실업자", "조건을 확인"]),
      takeaway: "**취업자**와 실업자를 구분하려면 먼저 기준을 정해야 한다",
      narration: "취업자와 실업자를 세는 기준이 달라지면 결과가 달라진다. 일자리가 없는 사람을 모두 실업자로 볼 수 있을까?",
      mentions: ["취업자", "실업자"],
    },
    {
      label: "교역",
      title: "무역으로 이득을 본 사람은 누구일까?",
      subtitle: "합계와 분포",
      diagram: compare("국경을 넘음", "국내의 변화",
        ["이득", "누가 더 얻었나"], ["손해", "누가 덜 얻었나"],
        ["전체 변화", "합쳐서 본 결과"], ["개인 변화", "사람마다 다름"]),
      takeaway: "**전체 변화** 하나로 개인 변화를 알 수 없다",
      narration: "나라 밖과의 거래를 전부 더하면 전체 변화가 보인다. 누가 이득을 보고 누가 손해를 보는지는 개인 변화를 따로 살펴야 한다.",
      mentions: ["전체 변화", "개인 변화"],
    },
  ],
};
