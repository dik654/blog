import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "진료비 분담", role: rule, tone: "base" },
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

export const VISIT: ShortExplainerSpec = {
  id: "ec-health-visit",
  tag: "진료 한 번",
  question: "병원은 모두 얼마를 받을까?",
  scenes: [
    {
      label: "창구",
      title: "창구 영수증에서 내가 낸 돈을 찾았다",
      subtitle: "환자가 2만 원을 낸 예 (가정)",
      diagram: compare("진료 직후", "보이는 금액",
        ["내가 낸 돈", "창구에서 2만 원"], ["병원이 받는 돈", "미리 낸 돈도 합산"],
        ["본인부담", "직접 낸 몫"], ["총액 확인", "나머지 지급 확인"]),
      takeaway: "**내가 낸 돈**만으로는 병원이 받는 돈을 알 수 없다",
      narration: "내가 낸 돈은 2만 원이다. 그런데 병원이 받는 돈에는 미리 낸 돈에서 지급하는 몫도 있다. 그 금액은 얼마일까?",
      mentions: ["내가 낸 돈", "병원이 받는 돈"],
    },
    {
      label: "출처",
      title: "나머지 8만 원은 어디서 나올까?",
      subtitle: "보장하는 진료인 경우 (가정)",
      diagram: compare("진료받기 전", "진료를 받은 뒤",
        ["미리 낸 돈", "보험료와 세금 등"], ["진료 청구", "보장 여부 확인"],
        ["공동 재원", "여럿의 돈을 모음"], ["8만 원 지급", "병원으로 보냄"]),
      takeaway: "진료 청구를 확인한 뒤 **미리 낸 돈**에서 8만 원을 보낸다",
      narration: "건강할 때부터 미리 낸 돈이 모여 공동 재원이 된다. 진료 청구를 확인한 뒤 여기서 병원으로 8만 원을 보낸다.",
      mentions: ["미리 낸 돈", "진료 청구"],
    },
    {
      label: "합계",
      title: "병원이 받은 돈을 한 번씩 더한다",
      subtitle: "특정 국가의 비율 아님 (가정)",
      diagram: compare("공동 재원과 개인", "두 곳의 지급",
        ["환자", "2만 원"], ["지급자", "8만 원"],
        ["창구에서 지급", "개인 몫"], ["합계 10만 원", "병원 총수입"]),
      takeaway: "**환자**와 지급자가 나눠 낸 금액이 병원 수입 10만 원이다",
      narration: "환자가 직접 2만 원을 내고 지급자가 8만 원을 보냈다. 병원은 한 번의 진료로 10만 원을 받았다. 두 금액의 비율은 설명을 위해 정했다.",
      mentions: ["환자", "지급자"],
    },
  ],
};

export const POOL: ShortExplainerSpec = {
  id: "ec-health-pool",
  tag: "위험 공유",
  question: "의료비 위험은 누가 나눌까?",
  scenes: [
    {
      label: "준비",
      title: "건강할 때부터 모아 둔다",
      subtitle: "WHO의 위험 공유 설명",
      diagram: compare("의료비 위험", "소득과 지출 변화",
        ["건강할 때", "여럿이 낸 돈"], ["아플 때", "지출이 늘 수 있음"],
        ["공동 재원", "미리 모아 관리"], ["비용 부담 분담", "소득도 줄 수 있음"]),
      takeaway: "**건강할 때**부터 여럿이 돈을 모아 아플 때 필요한 의료비를 나눈다",
      narration: "건강할 때 미리 돈을 모으는 이유가 있다. 아플 때 치료비가 들면서 일을 못 해 소득도 줄 수 있다. 넓은 범위에서 부담을 나누면 혼자 감당할 몫을 줄일 수 있다.",
      mentions: ["건강할 때", "아플 때"],
    },
    {
      label: "지급",
      title: "미리 낸 돈은 진료비에 어떻게 반영될까?",
      subtitle: "병원이 10만 원을 받는 예 (가정)",
      diagram: compare("지급의 출처", "시점에 따라 구분",
        ["보험료", "미리 모은 돈"], ["공동 지급", "진료 뒤 8만 원"],
        ["재원 조달", "돈이 들어올 때"], ["서비스 구매", "병원으로 나갈 때"]),
      takeaway: "**보험료**에서 나온 돈을 공동 지급에 이미 반영했다",
      narration: "보험료로 모은 돈에서 8만 원을 지급한다. 이 공동 지급과 환자가 낸 2만 원을 합하면 10만 원이다. 처음 모은 돈을 한 번 더 보태지 않는다.",
      mentions: ["보험료", "공동 지급"],
    },
    {
      label: "구성",
      title: "여러 곳에서 따로 관리한다면",
      subtitle: "위험을 나누는 목적",
      diagram: compare("한 곳과 여러 곳", "살펴볼 조건",
        ["보장 범위", "누가 함께 묶이나"], ["풀 사이 연결", "어떻게 이어지나"],
        ["분담하는 사람", "구성 확인"], ["제도 설계", "연결 방식 확인"]),
      takeaway: "**보장 범위**와 풀 사이 연결을 확인해야 실제 분담 방식을 알 수 있다",
      narration: "위험을 나누려고 모든 나라가 한 기관만 써야 하는 것은 아니다. 보장 범위와 풀 사이 연결을 어떻게 정했는지가 중요하다.",
      mentions: ["보장 범위", "풀 사이 연결"],
    },
  ],
};
