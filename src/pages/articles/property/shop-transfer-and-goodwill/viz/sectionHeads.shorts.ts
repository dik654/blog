import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "가게 인수", role: rule, tone: "base" },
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

export const SHOP: ShortExplainerSpec = {
  id: "ec-shop",
  tag: "인수 대상",
  question: "냉장고를 사면 장사할 수 있을까?",
  scenes: [
    {
      label: "물건",
      title: "매장 안에 냉장고가 있다",
      subtitle: "눈에 보이는 것부터 확인",
      diagram: compare("장비 인수", "소유와 작동",
        ["장비 번호", "목록과 대조"], ["작동 시험", "현재 상태 확인"],
        ["소유자 확인", "빌린 물건인가"], ["수리 이력", "고장 기록은 있나"]),
      takeaway: "**장비 번호**를 맞추고 작동 시험도 해 본다",
      narration: "가게에 있는 물건이 기존 점주 소유인지 확인하려면 장비 번호와 계약을 대조한다. 작동 시험을 해도 소유자는 따로 확인해야 한다.",
      mentions: ["장비 번호", "작동 시험"],
    },
    {
      label: "장소",
      title: "장비를 다 받아도 공간을 못 쓴다면",
      subtitle: "장사를 계속할 조건",
      diagram: compare("가게의 위치", "서로 다른 거래",
        ["물건 인수", "냉장고를 받음"], ["장소 사용", "임대인과 확인"],
        ["설비는 있음", "매장 안에 설치"], ["계약이 필요", "양도나 새 계약"]),
      takeaway: "**물건 인수**가 끝나도 장소 사용 조건을 갖춰야 장사를 계속할 수 있다",
      narration: "물건 인수를 마친 새 점주가 같은 곳에서 장사하려 한다. 장소 사용 조건에 합의하지 못하면 손님을 그 자리에서 맞기 어렵다.",
      mentions: ["물건 인수", "장소 사용"],
    },
    {
      label: "대금",
      title: "두 점주가 모두 확인해야 하는 것",
      subtitle: "양도계약을 맺을 때",
      diagram: compare("가격 합의 외에", "각자 남은 질문",
        ["넘기는 쪽", "기존 점주"], ["이어받는 쪽", "새 점주"],
        ["남은 책임", "언제 끝나는가"], ["영업 계속", "조건을 갖췄나"]),
      takeaway: "**넘기는 쪽**과 이어받는 쪽은 가격 외에 확인할 것이 다르다",
      narration: "넘기는 쪽은 돈을 받은 뒤에도 남을 책임이 중요하다. 이어받는 쪽은 합의한 대금을 내면 영업을 계속할 수 있는지를 따진다.",
      mentions: ["넘기는 쪽", "이어받는 쪽"],
    },
  ],
};

export const PEOPLE: ShortExplainerSpec = {
  id: "ec-shop-people",
  tag: "양도 조건",
  question: "누구의 동의가 더 필요할까?",
  scenes: [
    {
      label: "목록",
      title: "두 점주가 자료를 놓고 맞춰 본다",
      subtitle: "인수할 물건과 영업 자료",
      diagram: compare("확인할 대상", "점주별 역할",
        ["기존 점주", "목록 제시"], ["새 점주", "실제 상태 대조"],
        ["장비와 재고", "소유 자료 제시"], ["매출과 비용", "수익 검토"]),
      takeaway: "**기존 점주**가 보여 준 목록을 새 점주가 확인한다",
      narration: "기존 점주가 소유 자료와 매출 기록을 내놓는다. 새 점주는 직접 물건을 보고 신고한 매출도 다른 자료에 맞춰 본다.",
      mentions: ["기존 점주", "새 점주"],
    },
    {
      label: "자격",
      title: "장소와 업종의 조건은 어디서 확인할까?",
      subtitle: "계속 영업할 조건",
      diagram: compare("계약 내용 확인", "그 밖의 당사자",
        ["공간 소유자", "사용 계약"], ["허가 기관", "업종별 절차"],
        ["동의나 새 계약", "장소 사용 가능성"], ["승계와 신고", "영업 가능성"]),
      takeaway: "**공간 소유자**와 허가 기관이 확인하는 내용은 다르다",
      narration: "공간 소유자와 장소 사용 조건을 확인한다. 영업과 관련해서는 허가 기관이 어떤 절차를 요구하는지 따로 살펴야 한다.",
      mentions: ["공간 소유자", "허가 기관"],
    },
    {
      label: "약속",
      title: "가게를 넘긴 날에도 남은 일이 있다",
      subtitle: "인수 전의 관계",
      diagram: compare("책임을 확인", "거래 뒤에 남는 일",
        ["손님", "미사용 선불권"], ["직원", "기존 고용관계"],
        ["서비스나 환불", "누가 맡을까"], ["정산과 동의", "승계 여부 확인"]),
      takeaway: "가게를 넘겨도 **손님**과 직원에게 한 약속을 따로 확인한다",
      narration: "손님이 미리 낸 돈에 어떤 책임이 남는지 살핀다. 직원과 맺은 고용관계도 실제 영업을 어떻게 넘기는지에 따라 따로 따져야 한다.",
      mentions: ["손님", "직원"],
    },
  ],
};

export const PROOF: ShortExplainerSpec = {
  id: "ec-transfer-proof",
  tag: "실사 자료",
  question: "무엇을 어떻게 확인할까?",
  scenes: [
    {
      label: "장비",
      title: "가격표에는 있지만 팔 수 없는 물건",
      subtitle: "시설 2천만 원 중 일부 (가정)",
      diagram: compare("공급계약 대조", "장비 소유 여부",
        ["소유한 물건", "기존 점주 소유"], ["빌린 물건", "다른 소유자"],
        ["상태 확인", "수리 기록도 대조"], ["승인 여부 확인", "판매 권한 확인"]),
      takeaway: "**소유한 물건**과 빌린 물건을 구별해야 같은 장비를 두 번 사는 일을 막을 수 있다",
      narration: "장비 번호를 보고 소유한 물건인지 빌린 물건인지 구별한다. 다른 소유자가 있으면 기존 점주가 자기 물건처럼 팔 수 없다.",
      mentions: ["소유한 물건", "빌린 물건"],
    },
    {
      label: "단골",
      title: "손님 명단은 물건 목록과 다르다",
      subtitle: "영업 자료에 포함된 정보",
      diagram: compare("넘길 수 있는지", "두 가지 확인",
        ["개인정보", "어떤 목적으로 받나"], ["온라인 계정", "이전할 수 있나"],
        ["법률 확인", "통지와 이용 범위"], ["약관 확인", "서비스별 제한"]),
      takeaway: "**개인정보**와 온라인 계정은 따로 확인할 법률과 약관이 있다",
      narration: "개인정보가 든 명단은 가격에 넣었다는 이유만으로 자유롭게 쓸 수 없다. 온라인 계정에 적용되는 서비스 약관도 확인한다.",
      mentions: ["개인정보", "온라인 계정"],
    },
    {
      label: "수익",
      title: "같은 매출을 올려도 남는 돈이 달라진다",
      subtitle: "새 점주의 운영 비용",
      diagram: compare("기존 매출 확인", "앞으로 들 비용",
        ["주문 매출", "환불과 광고비"], ["점주의 노동", "가족의 노동 포함"],
        ["비용 반영", "남을 금액 계산"], ["대체 임금", "새로 들 인건비"]),
      takeaway: "**주문 매출**에서 비용을 빼고 점주의 노동을 대신할 임금도 반영한다",
      narration: "주문 매출을 그대로 수익으로 잡으면 환불과 광고비를 빠뜨린다. 점주의 노동과 가족의 일을 다른 사람이 맡을 때 지급할 임금도 뺀다.",
      mentions: ["주문 매출", "점주의 노동"],
    },
  ],
};

export const WORDS: ShortExplainerSpec = {
  id: "ec-shop-words",
  tag: "가게 계약",
  question: "돈과 권리는 어떻게 구분할까?",
  scenes: [
    {
      label: "가치",
      title: "시설과 단골에 붙인 값은 무엇일까?",
      subtitle: "한국 상가건물 임대차보호법",
      diagram: compare("유형과 무형", "제10조의3",
        ["영업상 가치", "시설과 거래처 등"], ["공간 사용", "임대인과의 약속"],
        ["권리금", "이점에 붙인 값"], ["보증금과 차임", "따로 계산"]),
      takeaway: "**영업상 가치**의 대가와 공간 사용을 위한 보증금·차임을 구분한다",
      narration: "기계처럼 보이는 물건과 거래처 같은 관계에 영업상 가치가 있다. 공간 사용을 위해 지급하는 보증금과 월세는 따로 본다.",
      mentions: ["영업상 가치", "공간 사용"],
    },
    {
      label: "확인",
      title: "실사는 받은 자료를 다른 자료와 맞추는 일이다",
      subtitle: "인수일 전후",
      diagram: compare("실제 거래 확인", "남은 채무도 확인",
        ["시설 목록", "장비를 돌려 봄"], ["신고 매출", "카드와 배달 기록"],
        ["물건의 상태", "기록과 대조"], ["정산 내역", "입금과 대조"]),
      takeaway: "**시설 목록**과 신고 매출은 실사에서 확인할 자료다",
      narration: "시설 목록에 있는 장비가 실제로 작동하는지 확인한다. 신고 매출은 카드와 배달 정산액, 통장에 들어온 돈과 맞춰 본다.",
      mentions: ["시설 목록", "신고 매출"],
    },
    {
      label: "자리",
      title: "새 점주는 어떤 계약으로 공간을 쓸까?",
      subtitle: "임대인과의 문서 확인",
      diagram: compare("장소 사용 조건", "두 가지 방식",
        ["임차권 양도", "기존 계약 지위"], ["새 임대차", "새 조건에 합의"],
        ["지위를 넘김", "필요한 동의 확인"], ["계약을 체결", "사용 조건 확인"]),
      takeaway: "**임차권 양도**와 새 임대차는 별도 방식이므로 어떤 문서를 썼는지 확인한다",
      narration: "임차권 양도는 기존의 임차인 지위를 넘기는 방식이다. 새 임대차를 맺을 수도 있다. 가게 시설을 산 계약만으로는 어느 쪽인지 알 수 없다.",
      mentions: ["임차권 양도", "새 임대차"],
    },
  ],
};
