import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "가맹 계약", role: rule, tone: "base" },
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

export const FEE: ShortExplainerSpec = {
  id: "ec-fr-sign",
  tag: "약속의 대가",
  question: "간판을 함께 쓰는 대가는?",
  scenes: [
    {
      label: "선택",
      title: "손님은 어느 가게를 고를까?",
      subtitle: "익숙한 이름이 보일 때",
      diagram: compare("손님의 선택", "가게에 들어가기 전",
        ["아는 간판", "예전에 본 이름"], ["기대할 품질", "다른 점포의 경험"],
        ["탐색 시간", "줄어들 수 있음"], ["점포 방문", "실제 서비스 확인"]),
      takeaway: "**아는 간판**으로 고른 뒤에는 점포 방문 때 실제 서비스를 확인한다",
      narration: "아는 간판이면 어느 가게로 갈지 정하는 시간이 짧아질 수 있다. 손님은 점포 방문 때 경험한 서비스를 기억한다.",
      mentions: ["아는 간판", "점포 방문"],
    },
    {
      label: "교환",
      title: "점주는 어떤 권리를 얻고 무엇을 약속할까?",
      subtitle: "가맹점 한 곳",
      diagram: compare("운영 방법", "함께 지킬 조건",
        ["본부의 지원", "상표와 운영 방법"], ["점주의 약속", "돈과 운영 조건"],
        ["이름을 쓸 권리", "간판을 건다"], ["제한되는 선택", "재료와 작업"]),
      takeaway: "**본부의 지원**과 점주의 약속을 한 계약에서 확인한다",
      narration: "본부의 지원으로 점주는 그 이름과 운영 방법을 쓴다. 점주의 약속에는 돈을 내는 일과 가게를 운영할 때 지켜야 할 조건이 모두 들어간다.",
      mentions: ["본부의 지원", "점주의 약속"],
    },
    {
      label: "시점",
      title: "간판을 걸 때만 돈을 낼까?",
      subtitle: "계약 전부터 확인",
      diagram: compare("계약기간", "언제 내는가",
        ["문을 열 때", "가맹비와 장비"], ["영업하는 달", "반복해서 지급"],
        ["초기 지출", "시작할 때 준비"], ["계속 낼 돈", "계약 기준 확인"]),
      takeaway: "**초기 지출**을 마쳐도 계속 낼 돈이 있다",
      narration: "가게를 열 때 필요한 초기 지출을 정리한다. 매달 계속 낼 돈과 계약을 끝낼 때 남을 책임까지 봐야 점주가 받는 대가와 부담을 비교할 수 있다.",
      mentions: ["초기 지출", "계속 낼 돈"],
    },
  ],
};

export const REPUTATION: ShortExplainerSpec = {
  id: "ec-fr-repute",
  tag: "같은 간판",
  question: "다른 점포에도 영향이 갈까?",
  scenes: [
    {
      label: "공통",
      title: "가게가 달라도 비슷한 맛을 기대한다",
      subtitle: "여러 지점에서",
      diagram: compare("본부의 지원", "점포의 역할",
        ["같은 이름", "브랜드를 알림"], ["운영 방법", "작업 지침"],
        ["손님이 찾는 곳", "익숙한 간판"], ["점주가 할 일", "직원과 공간 준비"]),
      takeaway: "**같은 이름**을 쓰는 점포는 운영 방법도 함께 배운다",
      narration: "본부는 같은 이름과 운영 방법을 제공한다. 점주는 사람과 공간을 마련해 손님이 기대하는 서비스를 준비한다.",
      mentions: ["같은 이름", "운영 방법"],
    },
    {
      label: "경험",
      title: "한 점포에서 겪은 일이 선택을 바꾼다",
      subtitle: "손님의 다음 방문",
      diagram: compare("실제 서비스", "기대와 비교",
        ["약속을 지킴", "기대한 품질"], ["약속을 못 지킴", "나쁜 경험"],
        ["다시 찾을 이유", "손님이 결정"], ["다른 지점", "평판 손상 우려"]),
      takeaway: "**나쁜 경험**을 한 손님이 다른 지점도 피할 수 있다",
      narration: "손님은 서비스를 겪은 뒤 다음에 다시 올지 정한다. 한 곳의 나쁜 경험 때문에 같은 간판을 단 다른 지점도 손해를 볼 수 있다.",
      mentions: ["나쁜 경험", "다른 지점"],
    },
    {
      label: "비용",
      title: "함께 쓰는 간판의 약속을 지키려면?",
      subtitle: "품질을 맞추는 예",
      diagram: compare("공통의 약속", "두 쪽의 부담",
        ["본부", "방법을 제공"], ["점포", "매일 운영"],
        ["지원 책임", "약속한 도움"], ["운영 비용", "재료와 인력"]),
      takeaway: "**지원 책임**과 운영 비용을 나누고 실제 한 달의 돈을 살펴본다",
      narration: "본부가 약속한 지원 책임과 점주가 부담할 운영 비용은 서로 다르다. 두 쪽이 약속한 대로 한 달 동안 돈을 주고받으면 얼마가 남을까?",
      mentions: ["지원 책임", "운영 비용"],
    },
  ],
};

export const BOOKS: ShortExplainerSpec = {
  id: "ec-fr-account",
  tag: "두 장부",
  question: "누구에게는 수입인 돈일까?",
  scenes: [
    {
      label: "기준",
      title: "손님이 직접 돈을 내는 곳은?",
      subtitle: "한 점포의 한 달 (가정)",
      diagram: compare("손님이 결제", "부가세 제외",
        ["고객 지출", "구매한 상품"], ["점포 수입", "그달에 수령"],
        ["3천만 원", "손님이 낸 합계"], ["월매출", "3천만 원"]),
      takeaway: "**고객 지출** 중 이 점포에서 결제한 금액을 더하면 월매출이 된다",
      narration: "고객 지출 3천만 원을 이 점포의 월매출로 잡는다. 가맹계약에 따라 이 매출의 일부를 지급하면 얼마가 나갈까?",
      mentions: ["고객 지출", "월매출"],
    },
    {
      label: "지급",
      title: "5%를 지급하면 두 기록이 생긴다",
      subtitle: "매출 기준의 약정 (가정)",
      diagram: compare("월 3천만 원", "지급할 150만 원",
        ["점포", "약속한 5%를 냄"], ["본부", "같은 돈을 받음"],
        ["비용으로 기록", "150만 원"], ["수입으로 기록", "150만 원"]),
      takeaway: "점포는 **비용으로 기록**하고 본부는 수입으로 기록한다",
      narration: "같은 돈을 양쪽 장부에 적는다. 점포에서 비용으로 기록한 150만 원을 본부에서는 수입으로 기록한다. 이 기록으로 송금 순서까지 정해지지는 않는다.",
      mentions: ["비용으로 기록", "수입으로 기록"],
    },
    {
      label: "잔액",
      title: "점포의 다른 비용은 얼마나 될까?",
      subtitle: "그달에 모두 지급 (가정)",
      diagram: compare("매출 3천만 원", "로열티 150만 원",
        ["재료와 월세", "1천300만 원"], ["월매출", "비용 합계 차감"],
        ["세 항목 합계", "1천450만 원"], ["점포 잔액", "1천550만 원"]),
      takeaway: "**세 항목 합계**를 매출에서 뺀 점포 잔액으로 임금 등도 내야 한다",
      narration: "재료비와 월세에 로열티를 더해 세 항목 합계를 구한다. 점포 잔액은 1천550만 원이다. 아직 다른 운영비는 반영하지 않았다.",
      mentions: ["세 항목 합계", "점포 잔액"],
    },
  ],
};

export const SUPPLY: ShortExplainerSpec = {
  id: "ec-fr-source",
  tag: "필수품목",
  question: "본부에서 사는 소스의 가격은?",
  scenes: [
    {
      label: "권리",
      title: "이달에 150만 원을 내는 이유",
      subtitle: "매출의 5%를 내는 예 (가정)",
      diagram: compare("가맹계약", "상표와 운영 방법",
        ["이름을 쓸 권리", "계속 사용"], ["매출 기준", "3천만 원의 5%"],
        ["로열티", "사용의 대가"], ["150만 원", "한 달 지급액"]),
      takeaway: "**로열티**는 매출 기준으로 정하기도 하고 정액으로 정하기도 한다",
      narration: "본부의 이름과 운영 방법을 계속 쓰는 대가가 로열티다. 이 점포는 매출 기준으로 150만 원을 낸다. 계약에 따라 일정 금액을 낼 수도 있다.",
      mentions: ["로열티", "매출 기준"],
    },
    {
      label: "소스",
      title: "본부에서만 사야 하는 소스라면?",
      subtitle: "계약에서 읽을 두 항목",
      diagram: compare("거래를 강제할 때", "내용을 확인",
        ["대상 품목", "어떤 소스인지"], ["공급 가격", "계산하는 방법"],
        ["필수품목", "지정 공급자"], ["산정방식", "계약서에 표시"]),
      takeaway: "**필수품목**이 무엇인지와 가격 산정방식을 함께 확인한다",
      narration: "소스를 본부에서 사기로 했다면 필수품목 이름을 찾는다. 한국에서 거래 상대를 강제하는 계약은 공급 가격의 산정방식도 확인한다.",
      mentions: ["필수품목", "산정방식"],
    },
    {
      label: "이익",
      title: "재료비 1천만 원은 누구의 이익일까?",
      subtitle: "점포의 월 지출 (가정)",
      diagram: compare("지정한 공급자", "실제 거래 확인",
        ["점포의 지출", "1천만 원"], ["공급한 곳", "본부나 다른 회사"],
        ["재료비", "점포가 낸 돈"], ["매입과 배송", "비용을 더 확인"]),
      takeaway: "**재료비**가 얼마인지 알아도 매입과 배송 비용을 빼야 이익을 구할 수 있다",
      narration: "재료비 1천만 원은 점포에서 나간 돈이다. 누가 공급하고 매입과 배송에 얼마를 썼는지 모르면 본부에 남는 돈도 알 수 없다.",
      mentions: ["재료비", "매입과 배송"],
    },
  ],
};
