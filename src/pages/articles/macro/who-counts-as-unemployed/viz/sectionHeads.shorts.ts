import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "실업률", role: rule, tone: "base" },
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

export const THREE_TESTS: ShortExplainerSpec = {
  id: "ec-job-three",
  tag: "세 조건",
  question: "어느 조건에서 빠질까?",
  scenes: [
    {
      label: "일한 시간",
      title: "주말에 세 시간만 일했다면",
      subtitle: "조사 기준 주 (가정)",
      diagram: compare("첫 조건", "취업 여부",
        ["세 시간 근무", "주말에 일함"], ["한 시간 미만", "이 예의 미취업"],
        ["취업자로 셈", "다른 자리 찾아도"], ["다음 조건", "구직 여부 확인"]),
      takeaway: "주말에 **세 시간 근무**했다면 평일에 구직했어도 취업자로 센다",
      narration: "기준은 한 시간이다. 이 예에서 세 시간 근무한 사람은 취업자로 셈에 들어간다. 한 시간 미만인 쪽은 다음 조건을 본다.",
      mentions: ["세 시간 근무", "다음 조건"],
    },
    {
      label: "찾은 기간",
      title: "일하고 싶은 마음과 실제 활동을 구별한다",
      subtitle: "넉 주 또는 한 달",
      diagram: compare("둘째 조건", "최근 활동",
        ["구직 활동", "직접 지원함"], ["최근에 멈춤", "일하고 싶음"],
        ["활동 인정", "가능 여부 확인"], ["활동 없음", "실업자로 안 셈"]),
      takeaway: "실제로 한 **구직 활동**이 있어야 둘째 조건에 맞는다",
      narration: "최근에 직접 지원했다면 구직 활동으로 본다. 기준 기간 내내 활동 없음으로 답했다면 일하고 싶어도 이 조건에 맞지 않는다.",
      mentions: ["구직 활동", "활동 없음"],
    },
    {
      label: "가능 여부",
      title: "일자리가 생기면 언제 나갈 수 있을까?",
      subtitle: "구직자 12명 (가정)",
      diagram: compare("셋째 조건", "일할 준비",
        ["9명", "지금 가능"], ["3명", "당장은 어려움"],
        ["조건 충족", "실업자"], ["기준 밖", "이번에는 제외"]),
      takeaway: "**9명**이 지금 가능하고 나머지 3명은 기준 밖이다",
      narration: "이 예에서 9명은 세 조건을 다 채운다. 나머지 3명은 구직했지만 바로 일할 수는 없다. 나라 사정에 따라 기간을 최대 두 주까지 늘릴 수 있다.",
      mentions: ["9명", "3명"],
    },
  ],
};

export const DENOMINATOR: ShortExplainerSpec = {
  id: "ec-job-denom",
  tag: "노동력",
  question: "왜 69명으로 나눌까?",
  scenes: [
    {
      label: "합계",
      title: "취업자와 실업자를 더한다",
      subtitle: "100명 예시 (가정)",
      diagram: compare("사람을 센다", "서로 다른 집단",
        ["일하는 사람", "60명"], ["실업자", "9명"],
        ["노동력", "60 + 9"], ["합계 69명", "실업률 분모"]),
      takeaway: "**노동력**은 취업자와 실업자를 더한 합계 69명이다",
      narration: "일하는 사람과 실업자를 중복해서 세지 않는다. 두 집단을 합친 노동력만 분모로 쓴다.",
      mentions: ["일하는 사람", "노동력"],
    },
    {
      label: "분자",
      title: "실업자는 두 곳에 다 들어간다",
      subtitle: "같은 예 (가정)",
      diagram: compare("실업자의 위치", "분자와 분모",
        ["분자의 9명", "실업자만 셈"], ["분모의 69명", "실업자도 포함"],
        ["9 ÷ 69", "분수로 표시"], ["약 13.0%", "백분율로 표시"]),
      takeaway: "**9 ÷ 69**를 백분율로 나타내면 약 13.0%다",
      narration: "실업자 9명은 분모의 69명에도 포함된다. 그래서 9 ÷ 69에서 실업자가 구직을 멈추면 두 곳 모두 달라진다.",
      mentions: ["9 ÷ 69", "약 13.0%"],
    },
    {
      label: "구직 중단",
      title: "취업자는 그대로인데 비율이 내려간다",
      subtitle: "한 명만 구직을 멈춤 (가정)",
      diagram: compare("한 명 이동", "취업자 60명",
        ["중단 전", "실업자 9명"], ["중단 후", "실업자 8명"],
        ["9 ÷ 69", "약 13.0%"], ["8 ÷ 68", "약 11.8%"]),
      takeaway: "**중단 후**에는 분자와 분모가 각각 한 명 줄어든다",
      narration: "중단 전과 중단 후 모두 취업자는 60명이다. 처음보다 분자에서 빠지는 비중이 더 커 실업률은 내려간다.",
      mentions: ["중단 전", "중단 후"],
    },
  ],
};

export const LINE_MOVES: ShortExplainerSpec = {
  id: "ec-job-line",
  tag: "조건 변경",
  question: "어디까지 세어야 할까?",
  scenes: [
    {
      label: "근무 시간",
      title: "최소 근무 시간을 높였다고 가정하자",
      subtitle: "가상 기준으로 비교 (가정)",
      diagram: compare("취업 여부 변경", "한 명이 빠짐",
        ["구직과 준비", "두 조건 충족"], ["조건 미달", "노동력 밖으로"],
        ["10 ÷ 69", "약 14.5%"], ["9 ÷ 68", "약 13.2%"]),
      takeaway: "**조건 미달**이면 취업자 수만 줄고 실업자는 늘지 않는다",
      narration: "처음에는 실업자 9명과 취업자 60명이다. 한 명이 취업자에서 실업자로 옮기면 10 ÷ 69, 노동력 밖으로 가면 9 ÷ 68이다.",
      mentions: ["10 ÷ 69", "9 ÷ 68"],
    },
    {
      label: "구직 기간",
      title: "두 달 전에 한 번 지원했다면",
      subtitle: "나머지 조건은 충족 (가정)",
      diagram: compare("얼마나 최근일까", "기간을 바꿈",
        ["넉 주", "국제 기준의 예"], ["석 달", "비교용 가정"],
        ["기간 밖", "실업자에서 빠짐"], ["기간 안", "실업자에 포함"]),
      takeaway: "구직 기간을 **석 달**로 늘리면 분자와 분모에 한 사람이 더 들어간다",
      narration: "넉 주로 보면 두 달 전 지원은 기간 밖이다. 석 달은 조건을 바꿔 본 가정이다. 국제 기준의 구직 기간은 넉 주 또는 한 달이다.",
      mentions: ["넉 주", "석 달"],
    },
    {
      label: "가능한 때",
      title: "일을 시작할 수 있는 기간도 확인한다",
      subtitle: "국가별 기준 확인",
      diagram: compare("언제부터 가능", "기간의 범위",
        ["기준 주", "지금 시작 가능"], ["기간 연장", "최대 두 주"],
        ["기본 조건", "당장 가능"], ["연장한 조건", "더 들어올 수 있음"]),
      takeaway: "**기준 주**보다 길게 잡으면 포함되는 사람이 달라질 수 있다",
      narration: "기준 주에는 일을 시작하지 못해도 기간 연장으로 들어올 수 있다. 연장에 허용된 한도는 두 주다. 나라끼리 비교하기 전에 실제 기준을 확인한다.",
      mentions: ["기준 주", "기간 연장"],
    },
  ],
};

export const JOBS_OUT: ShortExplainerSpec = {
  id: "ec-job-out",
  tag: "통계 읽기",
  question: "어떤 기준을 썼을까?",
  scenes: [
    {
      label: "사람 수",
      title: "식량이 늘어도 한 사람 몫이 줄 수 있다",
      subtitle: "앞선 섬의 예 (가정)",
      diagram: compare("분모를 본다", "총량과 사람 수",
        ["수확량", "처음의 5배"], ["인구", "처음의 16배"],
        ["모두의 몫", "5배로 늘어남"], ["한 사람 몫", "약 0.31배"]),
      takeaway: "**수확량**과 인구가 다 늘어도 한 사람 몫은 줄었다",
      narration: "수확량을 인구로 나눠야 한 사람 몫을 알 수 있었다. 같은 변화를 두고도 합계만 보면 다른 결론이 나온다.",
      mentions: ["수확량", "인구"],
    },
    {
      label: "가격",
      title: "다른 해의 거래액을 견준다",
      subtitle: "피셔의 예 (가정)",
      diagram: compare("물가를 본다", "거래액의 두 부분",
        ["가격 변화", "두 배"], ["물량 변화", "그대로"],
        ["거래액", "두 배로 증가"], ["오간 수량", "그대로 유지"]),
      takeaway: "**거래액**이 두 배가 돼도 오간 수량이 같을 수 있다",
      narration: "가격 변화부터 걷어 내야 거래액이 늘어난 이유를 좁혀 볼 수 있다. 오간 수량은 따로 확인한다.",
      mentions: ["거래액", "오간 수량"],
    },
    {
      label: "누구를 셀까",
      title: "같은 사람을 두고도 비율은 다르다",
      subtitle: "100명 예시 (가정)",
      diagram: compare("분류를 본다", "포함한 범위",
        ["실업자만", "9명"], ["잠재 노동력도", "9명 + 8명"],
        ["LU1", "9 ÷ 69"], ["LU3", "17 ÷ 77"]),
      takeaway: "분자에 **잠재 노동력도** 넣는다면 분모도 넓혀야 한다",
      narration: "LU1에서는 노동력으로 나누고 LU3에서는 확장 노동력으로 나눈다. 다음 장에서는 교역의 이득을 계산할 때 어떤 가정을 썼는지 살펴본다.",
      mentions: ["LU1", "LU3"],
    },
  ],
};
