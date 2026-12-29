import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "송전 한도", role: rule, tone: "base" },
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

export const FACTORY: ShortExplainerSpec = {
  id: "ec-grid-site",
  tag: "공장 입지",
  question: "전기를 제때 받을 수 있을까?",
  scenes: [
    {
      label: "입지",
      title: "공장을 돌리기 전에 두 가지를 묻는다",
      subtitle: "기계가 돌아갈 조건",
      diagram: compare("공장 위치 선택", "가격과 공급",
        ["가격", "얼마를 낼까"], ["공급", "언제부터 받을까"],
        ["비용 판단", "요금 확인"], ["가동 가능성", "접속일과 안정성"]),
      takeaway: "**가격**을 알아도 공급이 시작될 날은 따로 확인해야 한다",
      narration: "공장을 지을 때는 전기의 가격이 얼마인지 따진다. 공급을 언제부터 안정적으로 받을 수 있는지도 살펴야 한다. 원하는 날에 전기가 들어오지 않으면 기계를 돌리기 어렵다.",
      mentions: ["가격", "공급"],
    },
    {
      label: "경로",
      title: "발전소와 공장 사이가 좁다",
      subtitle: "먼 곳에서 보내는 경우",
      diagram: compare("한 시간의 거래", "두 곳의 차이",
        ["발전소", "생산할 여유"], ["공장", "받을 수 있는 양"],
        ["만들 수 있음", "생산에는 여유"], ["길이 막히면", "도착량이 모자람"]),
      takeaway: "**발전소**가 더 만들 수 있어도 공장까지 다 못 보낼 수 있다",
      narration: "발전소에 여유가 있다는 소식을 들었다. 그런데 공장까지 보내는 길이 좁으면 그만큼 받아 쓸 수 없다. 이때 어떤 선택이 가능할까?",
      mentions: ["발전소", "공장"],
    },
    {
      label: "대응",
      title: "전기가 부족한 시간에 어떻게 일할까?",
      subtitle: "생산 일정과 설비",
      diagram: compare("두 가지 조정", "누가 부담할까",
        ["설비 확충", "길을 넓힘"], ["시간 이동", "작업을 미룸"],
        ["공사비", "얼마가 필요할까"], ["추가 비용", "교대와 납기"]),
      takeaway: "**설비 확충**과 시간 이동은 서로 다른 비용을 낳는다",
      narration: "설비 확충으로 보낼 수 있는 양을 늘리려면 공사비가 든다. 시간 이동으로 혼잡을 피하려면 교대 인력과 납품 일정을 조정해야 한다. 어느 쪽을 누가 부담할지도 따져 본다.",
      mentions: ["설비 확충", "시간 이동"],
    },
  ],
};

export const PATH: ShortExplainerSpec = {
  id: "ec-grid-path",
  tag: "한 경로",
  question: "얼마까지 보낼 수 있을까?",
  scenes: [
    {
      label: "발전",
      title: "기계를 돌릴 한 시간에 수요가 100이다",
      subtitle: "단위 MWh (가정)",
      diagram: compare("공급 가능량", "수요와 비교",
        ["발전소", "최대 100"], ["공장", "필요량 100"],
        ["생산만 보면", "100까지 가능"], ["차이 없음", "두 값은 같음"]),
      takeaway: "**발전소**와 공장의 두 수치는 모두 100이다",
      narration: "발전소가 그 한 시간에 만들 수 있는 양은 100이다. 공장에서도 100을 원한다. 하지만 중간에 거칠 경로를 아직 보지 않았다.",
      mentions: ["발전소", "공장"],
    },
    {
      label: "비교",
      title: "송전 한도가 80이라면 어느 값을 고를까?",
      subtitle: "손실과 다른 이용자 생략 (가정)",
      diagram: compare("두 제약", "동시에 지킬 기준",
        ["생산 가능량", "100MWh"], ["통과 가능량", "80MWh"],
        ["먼 곳에서 조정", "출력을 미리 낮춤"], ["최대 80MWh", "작은 값이 한도"]),
      takeaway: "**생산 가능량**과 통과 가능량 중 작은 쪽을 고른다",
      narration: "생산 가능량 100MWh가 통과 가능량 80MWh보다 크다. 두 조건을 지키려면 도착할 수 있는 양은 80MWh까지다. 그에 맞춰 미리 생산을 줄일 수 있다.",
      mentions: ["생산 가능량", "통과 가능량"],
    },
    {
      label: "실제",
      title: "경로가 여럿이라면 무엇을 더 봐야 할까?",
      subtitle: "한 길로 단순화한 예의 한계",
      diagram: compare("실제 전력망", "흐름과 안전",
        ["여러 갈래", "어디로 얼마나 가나"], ["고장 발생", "어느 길이 남을까"],
        ["전력의 분배", "각 경로의 흐름"], ["안전 조건", "운전 한도 확인"]),
      takeaway: "**여러 갈래**로 흐르는 양과 고장 발생 때의 안전 조건을 확인한다",
      narration: "실제 전력망에는 여러 갈래가 있어 전기가 어디로 얼마나 흐르는지 계산해야 한다. 고장 발생 때도 안전하게 운영할 수 있는지 살핀다. 한 길의 두 숫자만으로는 알 수 없다.",
      mentions: ["여러 갈래", "고장 발생"],
    },
  ],
};

export const GRID: ShortExplainerSpec = {
  id: "ec-grid-iea",
  tag: "망 접속",
  question: "발전소만 늘리면 해결될까?",
  scenes: [
    {
      label: "연결",
      title: "전기를 만들고 쓸 설비를 연결한다",
      subtitle: "IEA의 전력망 분석",
      diagram: compare("접속의 문제", "망 양쪽의 설비",
        ["발전소", "전기를 생산"], ["공장과 저장소", "사용하거나 저장"],
        ["송전망 연결", "전기를 보낼 준비"], ["접속 검토", "받을 수 있는 양"]),
      takeaway: "**발전소**를 늘려도 공장과 저장소를 연결할 전력망이 필요하다",
      narration: "발전소가 전기를 생산해도 공장과 저장소에 이를 보내려면 전력망에 연결해야 한다. IEA는 이 연결을 기다리는 문제가 생길 수 있다고 설명한다.",
      mentions: ["발전소", "공장과 저장소"],
    },
    {
      label: "적용",
      title: "먼 곳에서 올 전기가 20MWh 모자란다",
      subtitle: "오후 한 시간 (가정)",
      diagram: compare("혼잡한 경로", "생산과 도착",
        ["가능한 양", "100MWh"], ["도착하는 양", "80MWh"],
        ["필요량과 같음", "발전 설비는 충분"], ["20MWh 부족", "대체 공급이나 감축"]),
      takeaway: "**가능한 양**과 도착하는 양이 다른 까닭은 이 경로의 한도다",
      narration: "생산 가능한 양은 필요한 100MWh와 같다. 그런데 도착하는 양은 80MWh가 한도다. 20MWh를 다른 곳에서 받거나 사용을 줄여야 한다.",
      mentions: ["가능한 양", "도착하는 양"],
    },
    {
      label: "문서",
      title: "이 공장에는 실제로 언제부터 얼마나 보낼까?",
      subtitle: "현장에서 확인할 조건",
      diagram: compare("공급 계약", "한도와 일정",
        ["접속 검토", "망사업자의 문서"], ["보강 공사", "어디까지 고치나"],
        ["연결 용량", "허용되는 범위"], ["공급 개시일", "전기가 들어올 날"]),
      takeaway: "**접속 검토** 결과와 보강 공사 일정을 함께 살핀다",
      narration: "접속 검토 문서에서 이 공장에 얼마나 공급할 수 있는지 찾는다. 보강 공사 범위와 공급 개시일도 확인한다. 국제 보고서에 개별 공장의 접속 조건이 다 나오지는 않는다.",
      mentions: ["접속 검토", "보강 공사"],
    },
  ],
};

export const REGIONS: ShortExplainerSpec = {
  id: "ec-grid-region",
  tag: "지역 계약",
  question: "요금 하나로 비교할 수 있을까?",
  scenes: [
    {
      label: "운영",
      title: "미국에서도 누가 맡느냐가 다르다",
      subtitle: "FERC 시장 안내",
      diagram: compare("두 지역 비교", "역할의 차이",
        ["독립 운영자", "도매시장을 운영"], ["통합 전력회사", "발전부터 송배전"],
        ["시장 규칙", "도매가격 확인"], ["담당 범위", "한 회사가 맡은 일"]),
      takeaway: "**독립 운영자**와 통합 전력회사가 맡은 역할부터 확인한다",
      narration: "독립 운영자가 도매시장을 여는 지역이 있다. 통합 전력회사가 발전과 송전, 배전을 함께 맡는 지역도 있다. 한 나라 안에서도 전력을 거래하는 방식이 다를 수 있다.",
      mentions: ["독립 운영자", "통합 전력회사"],
    },
    {
      label: "청구",
      title: "같은 100MWh에도 계약이 다를 수 있다",
      subtitle: "조달비 600만 원 (가정)",
      diagram: compare("추가 항목", "계약별로 확인",
        ["망 요금", "전기를 보내는 비용"], ["소매 계약", "수요 감축 약정"],
        ["별도 부담", "조달비 외의 비용"], ["지급액 차이", "계약 조건 대조"]),
      takeaway: "**망 요금**과 소매 계약을 확인해야 최종 지급액을 알 수 있다",
      narration: "한 시간의 에너지 조달비가 600만 원이어도 망 요금이 더 들 수 있다. 소매 계약에 수요를 줄여 달라는 약정이 있는지도 확인한다.",
      mentions: ["망 요금", "소매 계약"],
    },
    {
      label: "담당",
      title: "다른 나라의 전력망을 읽는 질문",
      subtitle: "허가와 운영",
      diagram: compare("같은 공급 과정", "결정하는 곳",
        ["접속 허가", "연결 허가 담당"], ["계통 운영", "누가 수급을 맞추나"],
        ["계약상 권리", "실제 연결 조건"], ["요금 승인", "누가 가격을 정하나"]),
      takeaway: "**접속 허가**와 계통 운영, 요금 승인을 누가 맡는지 확인한다",
      narration: "접속 허가를 맡은 곳과 계통 운영을 맡은 곳이 같은지 살핀다. 요금을 승인하는 곳도 따로 확인한다. 기관의 이름만으로 역할이 정해지지는 않는다.",
      mentions: ["접속 허가", "계통 운영"],
    },
  ],
};
