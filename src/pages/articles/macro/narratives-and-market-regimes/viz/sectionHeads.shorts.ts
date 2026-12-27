import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "기대와 실적", role: rule, tone: "base" },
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

export const EXPECTED: ShortExplainerSpec = {
  id: "ec-expected",
  tag: "계획과 결과",
  question: "얼마를 남겼을까?",
  scenes: [
    {
      label: "계획",
      title: "한 회사의 새 기술이 알려졌다",
      subtitle: "설명용 사례 (가정)",
      diagram: compare("계획을 검토", "주주에게 갈 돈",
        ["처음 예상", "해마다 남길 돈"], ["새 예상", "기술이 잘되면"],
        ["연 100", "기존 전망"], ["연 150", "변경한 전망"]),
      takeaway: "전망이 **연 100**에서 연 150으로 높아졌다",
      narration: "예전에는 주주에게 연 100이 남을 거라고 봤다. 새 계획이 성공하면 연 150이 남을 거라는 기대가 생겼다. 공장을 지을 돈은 언제 필요할까?",
      mentions: ["연 100", "연 150"],
    },
    {
      label: "시간",
      title: "돈을 써야 할 때와 회수할 때가 다르다",
      subtitle: "공장을 짓는 경우",
      diagram: compare("공장 건설", "돈이 드는 때",
        ["공사할 때", "건설비부터 필요"], ["판매한 뒤", "고객이 대금 지급"],
        ["사업비", "먼저 마련"], ["제품 대금", "나중에 회수"]),
      takeaway: "**사업비**를 먼저 마련해야 제품 대금도 받을 수 있다",
      narration: "판매가 끝난 뒤에 제품 대금이 들어온다면 그 전에 사업비를 댈 사람이 있어야 한다. 누구에게서 받은 돈인지 나눠 보자.",
      mentions: ["사업비", "제품 대금"],
    },
    {
      label: "결과",
      title: "첫해에 얼마를 남겼을까?",
      subtitle: "두 금액의 출처 (가정)",
      diagram: compare("현금 확인", "실적과 조달",
        ["첫해 실적", "105"], ["새 지분 발행", "200"],
        ["전망과 비교", "150에는 못 미침"], ["별도로 기록", "투자자가 낸 돈"]),
      takeaway: "**첫해 실적**과 새 지분 발행 대금은 성격이 다르다",
      narration: "첫해 실적 105에 새 지분 발행으로 받은 200을 더하면 애초의 예상을 넘긴 듯 보인다. 예상했던 것은 주주에게 매년 남길 돈이다.",
      mentions: ["첫해 실적", "새 지분 발행"],
    },
  ],
};

export const STORY_ORDER: ShortExplainerSpec = {
  id: "ec-story-order",
  tag: "계획과 주문",
  question: "누가 돈을 냈을까?",
  scenes: [
    {
      label: "발표",
      title: "회사는 계획을, 정책 담당자는 지원 조건을 밝힌다",
      subtitle: "이야기가 퍼질 때",
      diagram: compare("계획을 들음", "공개된 내용",
        ["기업 발표", "생산 계획"], ["정책 발표", "지원 조건"],
        ["제품 전망", "무엇을 팔까"], ["지원 범위", "얼마를 쓸까"]),
      takeaway: "**기업 발표**와 정책 발표에서 각각 약속한 내용을 찾는다",
      narration: "기업 발표와 정책 발표가 널리 알려져도 투자자가 당장 돈을 냈다고 볼 수 없다. 누가 얼마에 사겠다고 했을까?",
      mentions: ["기업 발표", "정책 발표"],
    },
    {
      label: "주문",
      title: "같은 소식이 서로 다른 행동으로 이어진다",
      subtitle: "가격에 영향을 줄 조건",
      diagram: compare("계획을 믿음", "행동을 확인",
        ["이야기 전파", "언론과 대중"], ["투자자 판단", "살 가격을 정함"],
        ["관심 증가", "주문 여부 모름"], ["실제 주문", "가격 변화 가능"]),
      takeaway: "**관심 증가**와 실제 주문은 다른 기록으로 확인한다",
      narration: "소식이 자주 보인다면 관심 증가의 신호일 수 있다. 하지만 돈이 움직이는지 알려면 실제 주문과 거래를 살핀다.",
      mentions: ["관심 증가", "실제 주문"],
    },
    {
      label: "자금",
      title: "회사가 새 지분을 팔아 공장을 짓는다",
      subtitle: "자금을 마련한 사례",
      diagram: compare("지분 거래", "양쪽이 받은 것",
        ["돈을 댄 사람", "현금을 지불"], ["회사가 받은 돈", "사업비로 사용"],
        ["회사 지분", "주주가 됨"], ["공장 건설", "제품 생산"]),
      takeaway: "**회사 지분**을 팔아 공장 건설에 쓸 돈을 마련했다",
      narration: "투자자는 회사 지분을 받는다. 회사는 공장 건설과 생산에 돈을 쓴다. 제품을 팔아 얼마를 남겼는지에 따라 다음번 기대도 달라질 수 있다.",
      mentions: ["회사 지분", "공장 건설"],
    },
  ],
};

export const THREE_BOOKS: ShortExplainerSpec = {
  id: "ec-three-books",
  tag: "평가와 배분",
  question: "누구에게 얼마나 갈까?",
  scenes: [
    {
      label: "현금",
      title: "주주 전체에게 매년 얼마를 남길까?",
      subtitle: "1년 뒤 첫 지급 (가정)",
      diagram: compare("현금 예상", "지급 시점",
        ["처음 계획", "1년 뒤 100"], ["바뀐 계획", "1년 뒤 150"],
        ["이후에도 100", "같은 금액 반복"], ["이후에도 150", "같은 금액 반복"]),
      takeaway: "**처음 계획**과 바뀐 계획 모두 같은 금액이 계속 남는다고 본다",
      narration: "처음 계획에서는 1년 뒤 100부터 받는다. 바뀐 계획에서는 150부터 받는다. 각각 같은 금액을 매년 끝없이 받는다고 가정한다.",
      mentions: ["처음 계획", "바뀐 계획"],
    },
    {
      label: "할인",
      title: "기다림과 위험의 대가도 바뀐다",
      subtitle: "영구 지급 (가정)",
      diagram: compare("오늘 가치 계산", "연 수익률",
        ["연 10% 요구", "100÷0.10"], ["연 8% 요구", "150÷0.08"],
        ["처음 평가", "가치 1000"], ["새 평가", "가치 1875"]),
      takeaway: "오늘 가치가 **1000**에서 1875로 늘었다",
      narration: "수익률을 낮추면 같은 현금도 오늘 더 가치 있게 본다. 1000과 1875를 견줄 때는 현금에 대한 기대도 바뀌었다는 점을 기억하자.",
      mentions: ["1000", "1875"],
    },
    {
      label: "지분",
      title: "기존 주주는 어떤 비율을 갖게 될까?",
      subtitle: "공정하게 200 조달 (가정)",
      diagram: compare("주주별로 배분", "기존 주주 몫",
        ["합계 1200", "1000에 200 추가"], ["합계 2075", "1875에 200 추가"],
        ["약 83.33%", "1000÷1200"], ["약 90.36%", "1875÷2075"]),
      takeaway: "기존 주주 전체는 각각 **약 83.33%**, 약 90.36%를 갖는다",
      narration: "새 주주에게 지분을 준 뒤 기존 주주 몫은 약 83.33%와 약 90.36%다. 한 주가 차지하는 몫과 회사 전체의 크기를 따로 확인한다.",
      mentions: ["약 83.33%", "약 90.36%"],
    },
  ],
};

export const STORY_TERMS: ShortExplainerSpec = {
  id: "ec-story-terms",
  tag: "시장 용어",
  question: "어느 숫자를 설명할까?",
  scenes: [
    {
      label: "서사",
      title: "미래에 대한 이야기와 오늘의 계산",
      subtitle: "회사를 평가하는 예 (가정)",
      diagram: compare("기술에 기대", "두 용어",
        ["시장 서사", "기술로 판매 증가"], ["할인율", "요구하는 수익률"],
        ["전망에 반영", "연 100→150"], ["계산에 반영", "연 10%→8%"]),
      takeaway: "**시장 서사**는 미래를 설명하고 할인율은 기다림과 위험을 반영한다",
      narration: "시장 서사를 믿으면 매년 남길 현금의 전망이 바뀔 수 있다. 할인율이 낮아지면 같은 돈을 받는다고 해도 오늘 가치는 높아진다.",
      mentions: ["시장 서사", "할인율"],
    },
    {
      label: "희석",
      title: "주식 발행 전후의 소유 비율",
      subtitle: "1000에 200 추가 (가정)",
      diagram: compare("지분 희석", "기존 주주 몫",
        ["발행 전", "기존 주주뿐"], ["발행 후", "새 주주도 참여"],
        ["전체 100%", "기존 주주가 보유"], ["약 83.33%", "1000÷1200"]),
      takeaway: "**발행 후** 기존 한 주가 차지하는 비율이 줄어드는 일이 희석이다",
      narration: "발행 전 주주가 가졌던 몫은 전체였다. 공정한 가격으로 200을 받으면 발행 후 기존 주주 전체의 비율은 약 83.33%가 된다.",
      mentions: ["발행 전", "발행 후"],
    },
    {
      label: "되먹임",
      title: "가격이 사업을 바꾸고 결과가 기대를 바꾼다",
      subtitle: "실제 자금이 오갈 때",
      diagram: compare("가격이 오름", "되먹임",
        ["처음 기대", "주문과 가격 변화"], ["실제 생산", "수요와 비교"],
        ["자금 마련", "새 지분을 발행"], ["기대 수정", "남은 현금을 확인"]),
      takeaway: "**자금 마련**과 실제 생산을 거쳐 처음 기대가 달라질 수 있다",
      narration: "가격이 오르면 자금 마련이 쉬워질 수 있다. 그 돈으로 늘린 실제 생산이 기대한 결과를 냈는지 보고 사람들은 다시 판단한다. 이런 과정을 되먹임이라고 한다.",
      mentions: ["자금 마련", "실제 생산"],
    },
  ],
};
