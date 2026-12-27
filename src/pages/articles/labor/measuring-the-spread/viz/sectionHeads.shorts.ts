import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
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

export const COUNT_PEOPLE: ShortExplainerSpec = {
  id: "ec-income-count",
  tag: "인원과 소득",
  question: "어느 구간의 몫이 줄었을까?",
  scenes: [
    {
      label: "하단",
      title: "1877년과 1886년의 인원을 견준다",
      subtitle: "로렌츠 210쪽 영국 표",
      diagram: compare("영국 소득세", "소득 구간별 인원",
        ["150~500", "파운드"], ["500~1,000", "파운드"],
        ["21.4% 증가", "사람이 늘었음"], ["변화 없음", "인원이 같음"]),
      takeaway: "첫 구간의 **21.4% 증가**와 다음 구간의 변화 없음은 사람 수의 변화다",
      narration: "아래 두 구간에서는 각각 21.4% 증가와 변화 없음이 보인다. 더 높은 소득 구간의 사람 수는 어떻게 변했을까?",
      mentions: ["21.4% 증가", "변화 없음"],
    },
    {
      label: "상단",
      title: "높은 두 구간은 인원이 모두 줄었다",
      subtitle: "같은 표의 나머지 구간",
      diagram: compare("소득세 자료", "인원 변화",
        ["1,000~5,000", "파운드"], ["5,000 초과", "파운드"],
        ["2.5% 감소", "인원 변화"], ["2.3% 감소", "인원 변화"]),
      takeaway: "**2.5% 감소**와 2.3% 감소를 소득액이 준 비율로 읽을 수 없다",
      narration: "앞 구간의 2.5% 감소도 맨 위 구간의 2.3% 감소도 인원의 변화다. 높은 소득 구간의 사람들이 전체에서 차지하는 몫도 줄었을까?",
      mentions: ["2.5% 감소", "2.3% 감소"],
    },
    {
      label: "몫",
      title: "사람은 줄고 소득 비중은 늘 수 있다",
      subtitle: "같은 인원 변화의 두 가능성",
      diagram: compare("최고 구간", "표에 없는 숫자",
        ["소득 비중 증가", "더 큰 몫"], ["소득 비중 감소", "더 작은 몫"],
        ["사람은 줄어듦", "함께 가능"], ["사람은 줄어듦", "함께 가능"]),
      takeaway: "표만으로는 **소득 비중 증가**와 소득 비중 감소 중 어느 쪽인지 모른다",
      narration: "사람이 줄어도 남은 사람들의 몫에 따라 소득 비중 증가도 소득 비중 감소도 가능하다. 인원과 소득을 함께 보자.",
      mentions: ["소득 비중 증가", "소득 비중 감소"],
    },
  ],
};

export const WAGE_GAP: ShortExplainerSpec = {
  id: "ec-wage-gap",
  tag: "임금 차이",
  question: "같은 일인데 시급이 다르다면?",
  scenes: [
    {
      label: "수입",
      title: "한 시간을 더 맡길 때 벌어들이는 돈",
      subtitle: "앞 글의 조건 (가정)",
      diagram: compare("생산의 차이", "상품가격 고정",
        ["추가 생산 많음", "더 많이 판매"], ["추가 생산 적음", "더 적게 판매"],
        ["많이 번다", "생산량에 비례"], ["적게 번다", "생산량에 비례"]),
      takeaway: "더 많이 만들면 **많이 번다**. 적게 만들면 그만큼 적게 번다",
      narration: "같은 가격에 팔 수 있다면 더 많이 만든 쪽이 많이 번다. 덜 만들면 적게 번다. 벌어들이는 돈이 같다면 시급도 같을까?",
      mentions: ["많이 번다", "적게 번다"],
    },
    {
      label: "이동",
      title: "같은 수입을 벌어 줘도 옮길 수 있는 곳이 다르다",
      subtitle: "두 사람의 예 (가정)",
      diagram: compare("같은 추가 수입", "일자리 선택",
        ["여러 곳에서", "자격을 인정"], ["한 공장에서", "기술을 사용"],
        ["옮길 곳이 많음", "다른 제안 가능"], ["옮길 곳이 적음", "제안이 제한됨"]),
      takeaway: "**여러 곳에서** 인정받는 자격이 있으면 한 공장에서 쓸 기술만 있을 때보다 옮기기 쉽다",
      narration: "여러 곳에서 자격을 인정받는 사람과 한 공장에서만 기술을 쓸 수 있는 사람은 시급 변화에 다르게 반응할 수 있다.",
      mentions: ["여러 곳에서", "한 공장에서"],
    },
    {
      label: "측정",
      title: "곡선에 남는 것은 각자 받은 소득이다",
      subtitle: "인원과 몫을 누적",
      diagram: compare("결과와 원인", "관측할 수 있는 값",
        ["받은 소득", "순서대로 더함"], ["임금의 원인", "생산과 교섭"],
        ["곡선에서 읽음", "누적 비율"], ["추가 자료 필요", "각 원인의 크기"]),
      takeaway: "**받은 소득**을 정리한 곡선만으로 임금의 원인을 가려내기 어렵다",
      narration: "받은 소득을 더해 그린 그림에서는 누적 비율을 읽는다. 임금의 원인을 따로 알려면 생산과 일자리 선택에 관한 자료가 더 필요하다.",
      mentions: ["받은 소득", "임금의 원인"],
    },
  ],
};

export const SPREAD_EXIT: ShortExplainerSpec = {
  id: "ec-spread-exit",
  tag: "기업과 사람",
  question: "다섯 편의 질문은 어떻게 이을까?",
  scenes: [
    {
      label: "조직",
      title: "가게가 거래를 맡기는 방식부터 고른다",
      subtitle: "1장의 두 가지 비용",
      diagram: compare("일을 나누는 법", "생산량을 확인",
        ["밖에 맡길 때", "거래비용"], ["안에서 할 때", "조직 비용"],
        ["탐색과 확인", "계약 상대"], ["지시와 조정", "일을 나눔"]),
      takeaway: "**밖에 맡길 때**와 안에서 할 때 드는 비용이 다르다",
      narration: "밖에 맡길 때와 안에서 할 때의 비용을 견주면 어디까지 회사가 맡을지 알 수 있다. 생산량이 커지면 다른 생산 방식도 가능해진다.",
      mentions: ["밖에 맡길 때", "안에서 할 때"],
    },
    {
      label: "가격",
      title: "하나 더 팔거나 한 시간 더 일할 때",
      subtitle: "1장과 2장의 사례 (가정)",
      diagram: compare("같은 기간", "다른 단위의 몫",
        ["판매량 증가", "3개에서 4개"], ["근무시간 증가", "3시간에서 4시간"],
        ["매출 6 증가", "새 값 9와 차이"], ["임금 10 증가", "새 시급 7과 차이"]),
      takeaway: "**매출 6 증가**와 임금 10 증가는 다른 세 단위의 변화까지 센 결과다",
      narration: "판매량이 늘 때 가격을 내리면 매출 6 증가에 그친다. 모든 시간의 시급을 올린 가게에서는 임금 10 증가가 나타났다.",
      mentions: ["매출 6 증가", "임금 10 증가"],
    },
    {
      label: "분배",
      title: "열 사람의 소득을 두 방법으로 읽는다",
      subtitle: "총액은 모두 100달러",
      diagram: compare("지니계수 비교", "네 사람의 몫",
        ["첫째 0.120", "넓이 비가 작음"], ["둘째 0.144", "넓이 비가 큼"],
        ["누적 30달러", "적게 받은 네 명"], ["누적 32달러", "적게 받은 네 명"]),
      takeaway: "**첫째 0.120**과 둘째 0.144만 보면 하위 네 명의 차이를 놓친다",
      narration: "지니계수는 첫째 0.120, 둘째 0.144다. 네 명의 누적액은 둘째가 더 크다. 어떤 숫자를 비교해야 하는지는 질문에 달려 있다.",
      mentions: ["첫째 0.120", "둘째 0.144"],
    },
  ],
};
