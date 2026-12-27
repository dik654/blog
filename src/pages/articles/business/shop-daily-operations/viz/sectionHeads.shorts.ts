import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "하루 마감", role: rule, tone: "base" },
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

export const OPEN_CLOSE: ShortExplainerSpec = {
  id: "ec-shop-before",
  tag: "영업 준비",
  question: "마감 전에 무엇을 적을까?",
  scenes: [
    {
      label: "준비",
      title: "오늘 몇 개까지 만들 수 있을까?",
      subtitle: "작은 가게의 예 (가정)",
      diagram: compare("아침의 재료", "수량 확인",
        ["어제 남은 수량", "10개"], ["새로 받은 수량", "15개"],
        ["시작 재고", "직접 확인"], ["입고 기록", "상태도 확인"]),
      takeaway: "**시작 재고**와 입고 기록에서 오늘 쓸 수 있는 재료를 센다",
      narration: "시작 재고 10개에 입고 기록의 15개를 더한다. 판매에 쓰기 전에 재료가 제대로 왔는지, 안전하게 보관할 수 있는지 확인한다.",
      mentions: ["시작 재고", "입고 기록"],
    },
    {
      label: "판매",
      title: "주문이 들어오면 무엇이 바뀔까?",
      subtitle: "같은 가게에서 20건 (가정)",
      diagram: compare("20건 판매", "한 건에 한 개",
        ["주방", "재료 사용"], ["계산대", "결제 기록"],
        ["20개 사용", "쓴 만큼 줄어듦"], ["16만 원", "나중에 받을 돈"]),
      takeaway: "**주방**에서는 재료가 줄고 계산대에는 판매 기록이 쌓인다",
      narration: "주방에서 음식을 만들 때마다 재료를 꺼낸다. 계산대에서는 카드 결제를 받은 주문을 적는다. 이때는 아직 은행에 돈이 들어오지 않았다.",
      mentions: ["주방", "계산대"],
    },
    {
      label: "마감",
      title: "집에 가기 전에 다시 확인할 장부",
      subtitle: "영업을 마친 날 (가정)",
      diagram: compare("하루의 기록", "판매액과 별도",
        ["재료 수량", "직접 센 4개"], ["일한 시간", "휴게는 별도"],
        ["폐기 1개", "차이가 난 이유"], ["근로 4시간", "급여의 근거"]),
      takeaway: "**재료 수량**과 일한 시간은 판매액만 보고 알 수 없다",
      narration: "재료 수량을 세어 보니 버린 몫까지 기록해야 장부가 맞는다. 일한 시간도 따로 적어야 나중에 지급할 돈을 계산할 수 있다.",
      mentions: ["재료 수량", "일한 시간"],
    },
  ],
};

export const RECORDS: ShortExplainerSpec = {
  id: "ec-shop-match",
  tag: "장부 대조",
  question: "세 장부는 무엇과 맞출까?",
  scenes: [
    {
      label: "실사",
      title: "계산한 수량과 직접 센 수량을 맞춘다",
      subtitle: "판매한 날 (가정)",
      diagram: compare("재고실사", "남은 수량",
        ["처음과 입고", "10개와 15개"], ["판매와 폐기", "20개와 1개"],
        ["모두 25개", "준비한 재료"], ["모두 21개", "재고에서 빠짐"]),
      takeaway: "**모두 25개** 중 팔거나 버린 몫이 모두 21개라면 4개가 남는다",
      narration: "처음 수량과 입고를 더하면 모두 25개다. 판매와 폐기로 빠진 몫은 모두 21개다. 남을 수량과 실제로 센 수량이 맞는지 확인하는 일이 재고실사다.",
      mentions: ["모두 25개", "모두 21개"],
    },
    {
      label: "정산",
      title: "은행에 얼마가 들어와야 할까?",
      subtitle: "이틀 뒤 (가정)",
      diagram: compare("매출 정산 대조", "수수료 3천200원",
        ["결제 기록", "16만 원"], ["실제 입금", "은행 내역"],
        ["입금 예정액", "15만6천800원"], ["입금 대조", "15만6천800원"]),
      takeaway: "**입금 예정액**과 실제 입금이 맞아야 이 거래의 정산을 확인할 수 있다",
      narration: "16만 원에서 수수료를 빼 입금 예정액을 구한다. 실제 입금이 같은 주문의 대금인지 확인한 뒤 두 금액을 대조한다.",
      mentions: ["입금 예정액", "실제 입금"],
    },
    {
      label: "급여",
      title: "급여일에는 어떤 숫자를 대조할까?",
      subtitle: "4시간 근무 (가정)",
      diagram: compare("급여 대조", "계약과 법 확인",
        ["근무 기록", "실제 근로 4시간"], ["수당과 공제", "적용할 항목"],
        ["받을 임금", "임금률로 계산"], ["실제 지급액", "명세서와 대조"]),
      takeaway: "**근무 기록**에서 계산한 돈에 수당과 공제를 반영해 실제 지급액과 맞춘다",
      narration: "근무 기록을 약정 임금률과 대조한다. 수당과 공제를 적용해 실제 지급액을 확인한다. 주문 수만으로 일한 시간을 정할 수 없다.",
      mentions: ["근무 기록", "실제 지급액"],
    },
  ],
};

export const EVIDENCE: ShortExplainerSpec = {
  id: "ec-shop-proof",
  tag: "비용과 입금",
  question: "어떤 자료로 확인할까?",
  scenes: [
    {
      label: "재고",
      title: "재료 1개를 버리면 원가는 어디에 남을까?",
      subtitle: "IAS 2를 읽는 예 (가정)",
      diagram: compare("재료 한 개", "2천 원씩",
        ["판매한 20개", "음식에 사용"], ["버린 1개", "폐기 사유 기록"],
        ["판매 원가", "4만 원"], ["폐기 손실", "2천 원"]),
      takeaway: "**판매 원가**와 폐기 손실은 둘 다 재고에서 빠지지만 이유는 다르다",
      narration: "판매 원가와 폐기 손실을 나눠 기록하는 이유를 읽는다. 모든 소상공인에게 이 회계기준을 의무로 적용한다는 뜻은 아니다.",
      mentions: ["판매 원가", "폐기 손실"],
    },
    {
      label: "송금",
      title: "한 번 들어온 돈에 주문 몇 건이 들어 있을까?",
      subtitle: "자동 송금의 예 (가정)",
      diagram: compare("카드 20건", "송금 한 건",
        ["판매 내역", "주문별 금액"], ["은행 입금", "한 번에 도착"],
        ["수수료 차감", "3천200원"], ["정산 대조", "15만6천800원"]),
      takeaway: "**판매 내역**을 정산표에서 찾아 은행 입금과 연결한다",
      narration: "한 번의 은행 입금에 포함된 판매 내역을 모은다. 수수료 차감 외에 환불이나 분쟁 등 조정이 있으면 그 금액도 확인한다.",
      mentions: ["판매 내역", "은행 입금"],
    },
    {
      label: "방식",
      title: "같은 보고서로 모든 송금을 맞출 수 있을까?",
      subtitle: "Stripe 문서에서 확인",
      diagram: compare("송금 형태", "자동 송금과 비교",
        ["일반 수동 송금", "어떤 보고서로"], ["즉시 송금", "어떤 기록으로"],
        ["잔액 보고서", "송금 내역 찾기"], ["거래 이력", "별도로 대조"]),
      takeaway: "**일반 수동 송금**과 즉시 송금은 확인하는 기록이 다르다",
      narration: "일반 수동 송금에는 잔액 보고서를 쓴다. 즉시 송금은 거래 이력과 별도로 맞춘다. 이 글의 수수료율과 이틀이라는 기간은 설명을 위한 가정이다.",
      mentions: ["일반 수동 송금", "즉시 송금"],
    },
  ],
};

export const PAY_RULES: ShortExplainerSpec = {
  id: "ec-shop-wage",
  tag: "근무와 급여",
  question: "다른 나라에서도 같을까?",
  scenes: [
    {
      label: "기록",
      title: "손님이 적은 날에도 일한 시간은 남는다",
      subtitle: "하루 주문 20건 (가정)",
      diagram: compare("매출과 근무", "기록하는 단위",
        ["주문 수", "20건"], ["실제 근로", "4시간"],
        ["판매 기록", "받을 돈"], ["근무 기록", "직원에게 줄 돈"]),
      takeaway: "**주문 수**가 적어도 실제 근로를 줄여 적지 않는다",
      narration: "주문 수는 고객이 몇 건을 샀는지 보여 준다. 실제 근로는 손님을 기다린 시간도 근무에 해당하는지 확인해 따로 기록한다.",
      mentions: ["주문 수", "실제 근로"],
    },
    {
      label: "호주",
      title: "같은 4시간을 호주에서 일했다면?",
      subtitle: "해당 노동법이 적용되는 예",
      diagram: compare("지급액 계산", "현지 규정",
        ["직종 규정", "고용형태 확인"], ["일한 시간대", "수당 확인"],
        ["임금 조건", "계약과 대조"], ["연금 부담", "별도 확인"]),
      takeaway: "**직종 규정**과 일한 시간대가 적용할 임금 조건에 영향을 줄 수 있다",
      narration: "호주에서 직종 규정이 해당 고용형태에 어떻게 적용되는지 확인한다. 일한 시간대에 따른 수당과 연금 부담, 직원에게 줄 명세서도 살핀다.",
      mentions: ["직종 규정", "일한 시간대"],
    },
    {
      label: "보관",
      title: "급여를 보낸 뒤 어떤 자료를 남길까?",
      subtitle: "현지 규정과 대조",
      diagram: compare("지급한 돈", "기록을 보관",
        ["한국 사례", "고용과 급여 신고"], ["미국 사례", "여러 관할 확인"],
        ["임금대장", "명세서와 연결"], ["적용 대상", "연방과 주 및 지방"]),
      takeaway: "**한국 사례**와 미국 사례 모두 기록을 남기는 기간을 현지 규정에서 찾는다",
      narration: "한국 사례에서는 근로계약과 임금대장, 명세서가 맞는지 확인한다. 미국 사례에서는 연방과 주, 지방 규칙을 살핀다. 자료를 보관할 기간과 명세서를 줄 시점은 따로 확인한다.",
      mentions: ["한국 사례", "미국 사례"],
    },
  ],
};
