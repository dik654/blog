import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "식품 손실", role: rule, tone: "base" },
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

export const FOOD: ShortExplainerSpec = {
  id: "ec-food-open",
  tag: "장바구니",
  question: "더 받은 돈은 이익일까?",
  scenes: [
    {
      label: "출하",
      title: "식탁에 오른 한 개를 밭까지 거슬러 간다",
      subtitle: "같은 품질과 수량 (가정)",
      diagram: compare("먹을거리의 가격", "두 곳의 기록",
        ["소비자", "200원을 냄"], ["농가", "100원을 받음"],
        ["구매액 200원", "가게에서 낸 돈"], ["출하액 100원", "밭에서 판 값"]),
      takeaway: "**소비자**가 낸 돈과 농가가 받은 돈 사이에 100원이 남는다",
      narration: "소비자가 낸 돈은 200원이고 농가가 받은 돈은 100원이다. 같은 품질의 식품 한 개를 놓고 비교한 값이다. 그사이 더해진 100원은 어디로 갔을까?",
      mentions: ["소비자", "농가"],
    },
    {
      label: "운송",
      title: "밭에서 나온 식품을 가게에 가져다 놓는다",
      subtitle: "판매까지 필요한 일",
      diagram: compare("중간의 비용", "더해지는 일",
        ["저장과 운송", "상하지 않게 옮김"], ["매장 운영", "팔릴 때까지 진열"],
        ["전기료와 운임", "보관과 운송 비용"], ["임금과 임차료", "가게를 여는 비용"]),
      takeaway: "**저장과 운송**, 매장 운영에 든 비용을 빼야 이익을 알 수 있다",
      narration: "저장과 운송에는 전기료와 운임이 든다. 매장 운영에도 임금과 임차료가 든다. 중간에 받은 돈 전부가 사업자에게 남는 것은 아니다.",
      mentions: ["저장과 운송", "매장 운영"],
    },
    {
      label: "판매",
      title: "팔리지 않은 물건은 어디로 갈까?",
      subtitle: "대금을 기다리는 동안",
      diagram: compare("남은 상품", "계약의 두 조건",
        ["반품 허용", "돌려보낼 수 있나"], ["대금 지급", "언제 돈이 들어오나"],
        ["손실의 몫", "누가 부담하나"], ["자금 부담", "얼마나 기다리나"]),
      takeaway: "**반품 허용** 여부와 대금 지급 시점도 거래 조건이다",
      narration: "반품 허용 여부에 따라 팔리지 않은 식품의 비용을 누가 부담하는지 달라진다. 대금 지급이 늦으면 누군가 먼저 돈을 내야 한다. 다음 거래를 기다릴 여유도 달라진다.",
      mentions: ["반품 허용", "대금 지급"],
    },
  ],
};

export const LOSS: ShortExplainerSpec = {
  id: "ec-food-loss",
  tag: "가격과 시간",
  question: "상하기 전에 팔 수 있을까?",
  scenes: [
    {
      label: "차이",
      title: "똑같은 수량을 기준으로 두 가격을 뺀다",
      subtitle: "식품 한 단위 (가정)",
      diagram: compare("가격 간격", "두 금액의 뜻",
        ["농가 출하", "한 개에 100원"], ["소매 판매", "같은 한 개 200원"],
        ["출발 가격", "농가의 생산비 포함"], ["차이 100원", "서비스 비용과 이익"]),
      takeaway: "**농가 출하**부터 소매 판매까지 가격이 100원 벌어졌다",
      narration: "농가 출하 단계에서 한 개에 100원이다. 소매 판매 때는 같은 한 개에 200원이다. 이 차이에는 중간에 추가한 서비스의 비용과 이익이 들어 있다.",
      mentions: ["농가 출하", "소매 판매"],
    },
    {
      label: "부패",
      title: "시간이 지나 물건이 상하면 분모가 작아진다",
      subtitle: "소매 전까지 1,500원 (가정)",
      diagram: compare("부패성", "팔 수 있는 양",
        ["처음 10개", "전부 팔 수 있음"], ["남은 8개", "2개를 버림"],
        ["개당 150원", "10개로 나눔"], ["개당 187.5원", "8개로 나눔"]),
      takeaway: "**처음 10개**를 사 오는 데 든 비용을 남은 8개로 나눈다",
      narration: "처음 10개 중 일부가 상하면 팔 수 있는 양이 줄어든다. 남은 8개로 같은 비용을 나누면 한 개당 비용이 커진다. 시간이 지날수록 판매량이나 품질이 떨어지는 성질을 부패성이라고 한다.",
      mentions: ["처음 10개", "남은 8개"],
    },
    {
      label: "협상",
      title: "거래를 거절하고 기다릴 여유가 있을까?",
      subtitle: "어느 쪽이 더 기다릴 수 있나",
      diagram: compare("협상력", "거래의 조건",
        ["보관 여유", "냉장할 수 있나"], ["구매자 수", "다른 곳도 사나"],
        ["시간 확보", "다음 기회를 기다림"], ["선택권", "지금 제안을 거절함"]),
      takeaway: "**보관 여유**와 구매자 수가 농가의 협상력을 바꾼다",
      narration: "보관 여유와 자금이 있으면 물건을 조금 더 두고 팔 수 있다. 구매자 수가 많으면 다른 제안을 들을 길도 생긴다. 거절하고 기다릴 수 있는 힘을 협상력이라고 한다.",
      mentions: ["보관 여유", "구매자 수"],
    },
  ],
};

export const DOLLAR: ShortExplainerSpec = {
  id: "ec-food-dollar",
  tag: "통계 단위",
  question: "농가가 절반을 번 걸까?",
  scenes: [
    {
      label: "정의",
      title: "식품에 쓴 1달러를 어디에 썼을까?",
      subtitle: "미국 ERS의 Food Dollar",
      diagram: compare("미국산 식품", "지출이 간 곳",
        ["농가 몫", "출하할 때 받은 돈"], ["그 뒤의 몫", "유통 등 다른 단계"],
        ["판매액 기준", "생산비를 포함"], ["비용과 이익", "원가 확인 필요"]),
      takeaway: "**농가 몫**과 그 뒤의 몫은 소비자가 낸 돈의 행선지를 보여 준다",
      narration: "미국에서 생산한 식품에 쓴 돈 중 농가 몫이 얼마인지 살핀다. 그 뒤의 몫도 같은 지출을 나눈 값이다. 농가의 순이익을 구하려면 생산비가 얼마인지도 알아야 한다.",
      mentions: ["농가 몫", "그 뒤의 몫"],
    },
    {
      label: "계산",
      title: "사례의 200원을 1원으로 나눠 읽는다",
      subtitle: "미국 통계와 별도 (가정)",
      diagram: compare("같은 분모로 환산", "소비자 지출 200원",
        ["출하 100원", "100 ÷ 200"], ["추가 100원", "100 ÷ 200"],
        ["0.5원", "50%가 농가로"], ["나머지 0.5원", "다른 단계로"]),
      takeaway: "**출하 100원**과 추가 100원이 각각 1원의 절반을 차지한다",
      narration: "출하 100원과 추가 100원을 각각 소비자 지출 200원으로 나누면 0.5씩이다. 이 비중은 예시 금액에서 나왔다. 실제 미국 통계에서 읽은 값과는 다르다.",
      mentions: ["출하 100원", "추가 100원"],
    },
    {
      label: "범위",
      title: "연도와 나라가 다르면 무엇부터 맞춰야 할까?",
      subtitle: "ERS 안내 2026-10-04 확인",
      diagram: compare("통계의 범위", "직접 비교 가능성",
        ["2026년 개편", "예전 자료와 차이"], ["나라별 범위", "품목과 외식 포함"],
        ["방법 확인", "직접 비교 어려움"], ["거래 조건 대조", "원산지와 환율 등"]),
      takeaway: "**2026년 개편**과 나라별 범위 차이를 확인하고 비교한다",
      narration: "ERS 안내에 따르면 2026년 개편 전후의 자료를 직접 비교하기 어렵다. 나라별 범위도 다를 수 있다. 수입과 수출을 비교하려면 원산지와 환율, 운임과 물량을 맞춘다.",
      mentions: ["2026년 개편", "나라별 범위"],
    },
  ],
};
