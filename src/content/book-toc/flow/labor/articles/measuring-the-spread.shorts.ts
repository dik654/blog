// 장면 1 overview, 장면 2 why-tables-fail, 장면 3 cumulate-and-draw, 장면 4 one-number, 장면 5 what-one-number-loses, 장면 6 where-the-spread-comes-from, 장면 7 handoff
import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  zoom: { path: ["2권 기업과 가게", "임금과 분배", "분배 곡선"], origin: { x: 222, y: 99 } },
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "분배 곡선", role: rule, tone: "base" },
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
  id: "ec-spread",
  tag: "분배 곡선",
  question: "어느 쪽이 더 고르게 나눴을까?",
  scenes: [
    {
      label: "두 분배",
      title: "열 사람이 같은 100달러를 나눈다",
      subtitle: "로렌츠의 218쪽 반례",
      diagram: compare("두 가지 방법", "양 끝 사람",
        ["첫째 분배", "최소 6달러"], ["둘째 분배", "최소 8달러"],
        ["최대 12달러", "가장 큰 몫"], ["최대 16달러", "가장 큰 몫"]),
      takeaway: "**둘째 분배**에서는 첫째 분배보다 양 끝 사람 모두 더 받는다",
      narration: "첫째 분배에서 가장 적게 받은 사람은 6달러를 받는다. 둘째 분배에서는 그 몫도 가장 큰 몫도 함께 늘어난다. 누구 몫이 줄었을까?",
      mentions: ["첫째 분배", "둘째 분배"],
    },
    {
      label: "인원",
      title: "높은 소득 구간의 사람이 줄면 더 고를까?",
      subtitle: "영국 1877년과 1886년",
      diagram: compare("소득 구간", "인원만 센 표",
        ["150~500", "파운드"], ["5,000 초과", "파운드"],
        ["21.4% 증가", "가운데 구간"], ["2.3% 감소", "가장 높은 구간"]),
      takeaway: "**2.3% 감소**와 21.4% 증가만으로 소득 몫은 알 수 없다",
      narration: "표의 2.3% 감소와 21.4% 증가는 인원 변화다. 높은 구간의 사람들이 오히려 소득을 더 많이 가져갔을 수도 있다.",
      mentions: ["2.3% 감소", "21.4% 증가"],
    },
    {
      label: "누적",
      title: "적게 받은 사람부터 소득을 더한다",
      subtitle: "프로이센의 첫 구간",
      diagram: compare("누적 비율", "인구와 소득",
        ["1892년", "하위 70.1%"], ["1901년", "하위 60.5%"],
        ["소득 41.2%", "가로 70.1"], ["소득 31.7%", "가로 60.5"]),
      takeaway: "**소득 41.2%**와 소득 31.7%는 서로 다른 인구 비율에서 읽은 값이다",
      narration: "첫 구간의 소득 41.2%와 소득 31.7%만 곧바로 견주기 어렵다. 나머지 점까지 이어서 같은 인구 비율에서 비교해 보자.",
      mentions: ["소득 41.2%", "소득 31.7%"],
    },
    {
      label: "넓이",
      title: "곡선 아래 넓이로 지니계수를 구한다",
      subtitle: "두 축을 0~100으로 표시",
      diagram: compare("삼각형 5,000", "1에서 비율을 뺌",
        ["약 3,213.5", "1892년 넓이"], ["약 3,032.4", "1901년 넓이"],
        ["0.357", "1892년 계수"], ["0.394", "1901년 계수"]),
      takeaway: "**0.357**에서 0.394로 커졌다",
      narration: "표의 각 구간을 직선으로 이었다. 곡선 아래 넓이가 작아지면서 지니계수는 0.357에서 0.394로 커졌다. 모든 구간에서 더 쏠렸을까?",
      mentions: ["0.357", "0.394"],
    },
    {
      label: "교차",
      title: "열 사람 중 몇 명까지 더하느냐에 따라 달라진다",
      subtitle: "첫째와 둘째의 누적액 비교",
      diagram: compare("다섯 명 40달러", "두 곡선이 만남",
        ["네 명까지", "30과 32"], ["여섯 명까지", "52와 48"],
        ["둘째가 2 더", "32−30"], ["첫째가 4 더", "52−48"]),
      takeaway: "**네 명까지**는 둘째, 여섯 명까지는 첫째가 더 받았다",
      narration: "네 명까지는 둘째에서 더 많이 나눠 받았다. 다섯 명이면 두 경우 모두 40이다. 여섯 명까지 보면 첫째 쪽이 더 많다. 이 차이가 한 숫자에 남을까?",
      mentions: ["네 명까지", "여섯 명까지"],
    },
    {
      label: "임금",
      title: "일을 더 하면 얼마를 벌고 얼마를 받을까?",
      subtitle: "앞 글의 가게를 돌아보면",
      diagram: compare("두 사람의 임금", "차이의 원인",
        ["추가 생산", "얼마나 더 팔까"], ["일자리 이동", "옮기기 쉬울까"],
        ["벌어 준 수입", "사람마다 다름"], ["임금과의 격차", "조건마다 다름"]),
      takeaway: "**추가 생산**과 일자리 이동의 영향은 곡선에 합쳐서 나타난다",
      narration: "추가 생산으로 벌어 준 수입이 같아도 일자리 이동이 어려우면 임금이 다를 수 있다. 분배 곡선만으로 각 원인의 크기는 알 수 없다.",
      mentions: ["추가 생산", "일자리 이동"],
    },
    {
      label: "정리",
      title: "가게의 선택에서 사람들의 몫으로",
      subtitle: "다섯 편의 연결",
      diagram: compare("거래와 생산", "임금과 분배",
        ["가게의 선택", "가격과 시급"], ["사람별 소득", "적은 순으로 정렬"],
        ["남는 돈", "수입에서 비용 뺌"], ["누적한 몫", "전체에서 차지한 양"]),
      takeaway: "**가게의 선택**을 살핀 뒤 사람별 소득을 모아 쏠림을 비교했다",
      narration: "가게의 선택이 사람별 소득에 영향을 준다. 다음 장에서는 가게가 물건을 판 날과 실제 돈을 받은 날이 어떻게 다른지 살펴본다.",
      mentions: ["가게의 선택", "사람별 소득"],
    },
  ],
};
