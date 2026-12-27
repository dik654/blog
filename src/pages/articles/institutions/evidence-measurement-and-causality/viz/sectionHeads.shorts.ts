import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "효과 비교", role: rule, tone: "base" },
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

export const CHANGE: ShortExplainerSpec = {
  id: "ec-save-start",
  tag: "기록과 원인",
  question: "무엇 때문에 줄었을까?",
  scenes: [
    {
      label: "기록",
      title: "집에 전기를 아낀다는 장치를 달았다",
      subtitle: "가구당 하루 평균 (가정)",
      diagram: compare("전후 비교", "같은 단위로 기록",
        ["설치 전", "10kWh"], ["설치 후", "8kWh"],
        ["처음 사용량", "비교의 기준"], ["2kWh 감소", "실제로 잰 차이"]),
      takeaway: "**설치 전**과 설치 후를 비교하니 하루 평균 2kWh가 줄었다",
      narration: "설치 전에는 10kWh를 썼다. 설치 후에는 8kWh를 썼다. 두 기록을 비교하면 전기를 2kWh 덜 썼다는 것을 알 수 있다.",
      mentions: ["설치 전", "설치 후"],
    },
    {
      label: "이유",
      title: "같은 기간에 달라진 일이 또 있을까?",
      subtitle: "비교할 조건의 예",
      diagram: compare("다른 원인", "확인할 기록",
        ["날씨 변화", "계절이 달라짐"], ["생활 변화", "외출 시간 증가"],
        ["관측 기간", "같은 시기인가"], ["재실시간", "집에 머문 시간"]),
      takeaway: "**날씨 변화**와 생활 변화로도 전기를 덜 쓸 수 있다",
      narration: "날씨 변화는 사용량에 영향을 줄 수 있다. 집을 비운 시간이 늘어나는 생활 변화도 마찬가지다. 한 집의 전후 기록만으로 원인을 고르기 어렵다.",
      mentions: ["날씨 변화", "생활 변화"],
    },
    {
      label: "판단",
      title: "장치가 없던 집의 사용량도 확인한다",
      subtitle: "두 집단을 비교할 때",
      diagram: compare("대상과 계기", "계산하기 전에",
        ["장치를 단 집", "전기를 잰 방법"], ["달지 않은 집", "같은 기간의 기록"],
        ["측정 조건", "계기와 단위 확인"], ["비교 조건", "다른 원인 확인"]),
      takeaway: "**장치를 단 집**과 달지 않은 집의 기록을 같은 조건에서 비교한다",
      narration: "장치를 단 집에서 기록을 제대로 남겼는지 확인한다. 달지 않은 집의 기록을 보면 다른 이유로도 전기가 줄었는지 살필 수 있다. 결과를 적용할 범위는 별개의 질문이다.",
      mentions: ["장치를 단 집", "달지 않은 집"],
    },
  ],
};

export const DATA: ShortExplainerSpec = {
  id: "ec-save-data",
  tag: "두 집단",
  question: "장치를 달지 않아도 줄었을까?",
  scenes: [
    {
      label: "처음",
      title: "20가구를 두 집단으로 나눴다",
      subtitle: "가구당 하루 평균 (가정)",
      diagram: compare("같은 관측 기간", "계기와 계절 기록",
        ["A 집단", "10가구"], ["B 집단", "10가구"],
        ["평균 10kWh", "설치 전 사용량"], ["평균 10kWh", "같은 기간 사용량"]),
      takeaway: "**A 집단**과 B 집단은 가구 수도 처음 평균도 같다",
      narration: "A 집단과 B 집단의 하루 평균 사용량은 각각 10kWh다. 가구 수도 10가구로 같다. 각 집의 사용량이 모두 같았는지는 알 수 없다.",
      mentions: ["A 집단", "B 집단"],
    },
    {
      label: "나중",
      title: "한쪽에만 장치를 설치했다",
      subtitle: "가구당 하루 평균 (가정)",
      diagram: compare("설치한 쪽 구분", "두 평균의 변화",
        ["장치가 있는 A", "10에서 8kWh"], ["장치가 없는 B", "10에서 9kWh"],
        ["2kWh 감소", "처음의 20%만큼"], ["1kWh 감소", "장치 없이 감소"]),
      takeaway: "**장치가 있는 A**에서 줄었고 장치가 없는 B에서도 줄었다",
      narration: "장치가 있는 A는 20% 줄었다. 장치가 없는 B도 1kWh 줄었다. 두 집단 모두에서 나타난 변화가 있다면 무엇 때문일까?",
      mentions: ["장치가 있는 A", "장치가 없는 B"],
    },
    {
      label: "차이",
      title: "먼저 사용량이 얼마나 줄었는지 구한다",
      subtitle: "단위는 kWh/가구·일 (가정)",
      diagram: compare("두 감소량", "큰 값에서 작은 값",
        ["A 감소량", "10 − 8 = 2"], ["B 감소량", "10 − 9 = 1"],
        ["2만큼 줄어듦", "가구당 하루 기준"], ["차이 1", "원인은 미정"]),
      takeaway: "**A 감소량**에서 B 감소량을 빼면 1이 남는다",
      narration: "A 감소량은 2이고 B 감소량은 1이다. 감소량의 차이는 1이다. 나중 값에서 처음 값을 빼면 각 변화에 음수가 붙는다.",
      mentions: ["A 감소량", "B 감소량"],
    },
  ],
};

export const CAUSE: ShortExplainerSpec = {
  id: "ec-save-check",
  tag: "동시 변화",
  question: "다른 원인은 없을까?",
  scenes: [
    {
      label: "계기",
      title: "여러 번 재도 똑같이 높게 나온다면",
      subtitle: "계기가 한쪽으로 치우친 예",
      diagram: compare("측정 방법", "같은 대상을 측정",
        ["반복 측정", "여러 번 비슷함"], ["기준 계기", "다른 기준과 비교"],
        ["가까운 값", "일관성 확인"], ["오차 확인", "높게 표시됐나"]),
      takeaway: "**반복 측정**에서 값이 가깝게 나와도 기준 계기와 비교해야 한다",
      narration: "반복 측정 때마다 계기가 똑같이 높은 값을 표시할 수 있다. 기준 계기와 대조해야 이런 오차가 보인다.",
      mentions: ["반복 측정", "기준 계기"],
    },
    {
      label: "대상",
      title: "누가 장치를 달고 싶어 했을까?",
      subtitle: "원하는 집만 A가 된 예",
      diagram: compare("대상의 선택", "처음부터 다른 점",
        ["절약에 적극적", "장치를 원함"], ["전기 사용 습관", "직접 아낄 수 있음"],
        ["A에 모임", "선택에 영향"], ["사용량도 바뀜", "원인이 뒤섞임"]),
      takeaway: "**절약에 적극적**인 집과 다른 집의 전기 사용 습관이 다를 수 있다",
      narration: "절약에 적극적인 집만 장치를 쓰고 싶어 했다면 A에 그 집들이 모인다. 원래부터 전기 사용 습관이 달랐다면 결과에도 그 영향이 섞인다.",
      mentions: ["절약에 적극적", "전기 사용 습관"],
    },
    {
      label: "동시",
      title: "실내 온도도 함께 바꿨다면",
      subtitle: "A에만 다른 변화가 있는 예",
      diagram: compare("함께 바뀐 조건", "같은 차이의 해석",
        ["장치 설치", "A에만 일어남"], ["온도 조절", "A에서 함께 바꿈"],
        ["사용량 변화", "둘의 영향이 섞임"], ["원인 미정", "B만 빼면 부족"]),
      takeaway: "**장치 설치**와 온도 조절을 함께 하면 장치의 몫을 나누기 어렵다",
      narration: "장치 설치와 같은 날 A만 온도 조절을 바꿨다. B의 변화를 빼도 온도의 영향은 남을 수 있다. 비용이 적고 계산이 쉬워도 비교가 알맞은지는 따로 살핀다.",
      mentions: ["장치 설치", "온도 조절"],
    },
  ],
};
