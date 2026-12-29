import type { ShortDiagram, ShortExplainerSpec } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

type Cell = readonly [name: string, value: string];

// 한 번의 선택에서 출발한다. 두 경우를 비교할 때는 왼쪽과 오른쪽을 각각 아래로 읽는다.
const compare = (topic: string, rule: string, a: Cell, b: Cell, c: Cell, d: Cell): ShortDiagram => ({
  nodes: [
    { id: "pick", x: C[0], y: R[0], label: "한 번의 선택", role: topic, tone: "accent" },
    { id: "rule", x: C[1], y: R[0], label: "통근 시간", role: rule, tone: "base" },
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

export const STATION: ShortExplainerSpec = {
  id: "ec-route-station",
  tag: "새 역",
  question: "역이 생기면 뭐가 달라질까?",
  scenes: [
    {
      label: "통근",
      title: "가까운 곳에 역이 생겼다",
      subtitle: "이전과 이후",
      diagram: compare("하루의 시간", "직장까지 걸린 시간",
        ["이전", "편도 60분"], ["이후", "편도 35분"],
        ["왕복 120분", "출퇴근 합계"], ["왕복 70분", "50분 절약"]),
      takeaway: "**이전**보다 이후에 하루 왕복 시간이 50분 줄었다",
      narration: "개통 이전에는 한 번 오가는 데 120분이 걸렸다고 하자. 개통 이후에는 70분이면 된다. 올 때와 갈 때 같은 시간이 걸린다고 가정했다.",
      mentions: ["이전", "이후"],
    },
    {
      label: "기회",
      title: "같은 시간으로 더 멀리 갈 수 있다면",
      subtitle: "도착 범위의 변화",
      diagram: compare("역 주변의 생활", "새로운 선택지",
        ["구직", "더 먼 회사까지"], ["의료", "다른 병원까지"],
        ["일자리 선택", "지원할 수 있음"], ["서비스 이용", "병원 선택 가능"]),
      takeaway: "**구직**과 의료에 쓸 수 있는 선택지가 늘어날 수 있다",
      narration: "구직 중인 사람은 전에는 너무 멀었던 직장에 지원할 수 있다. 의료 서비스가 필요할 때 찾아갈 수 있는 병원도 달라진다.",
      mentions: ["구직", "의료"],
    },
    {
      label: "위치",
      title: "역 주변에 살려는 사람이 늘면",
      subtitle: "같은 위치의 변화",
      diagram: compare("시간과 현금", "두 사람의 몫",
        ["통근자", "통근 시간이 줄어듦"], ["집주인", "월세가 오르면"],
        ["시간 절약", "쓸 수 있는 시간"], ["수입 증가", "추가 월세를 받음"]),
      takeaway: "**통근자**가 아낀 시간의 가치가 집주인이 받는 월세에도 반영될 수 있다",
      narration: "통근자는 같은 집에서 회사까지 더 빨리 갈 수 있다. 역 근처에 살려는 사람이 늘어 월세가 오른다면 집주인도 이익을 얻는다.",
      mentions: ["통근자", "집주인"],
    },
  ],
};

export const BUS: ShortExplainerSpec = {
  id: "ec-route-service",
  tag: "길과 차량",
  question: "역을 지은 뒤에도 비용이 들까?",
  scenes: [
    {
      label: "건설",
      title: "도로와 정류장을 만든다",
      subtitle: "처음 들어가는 돈",
      diagram: compare("공사비 부담", "정부와 사업자",
        ["도로", "차가 다닐 길"], ["정류장", "승객이 내릴 곳"],
        ["시설 확보", "공사가 필요함"], ["이용 준비", "차량도 있어야 함"]),
      takeaway: "**도로**와 정류장을 만든 뒤 차를 운행할 준비도 해야 한다",
      narration: "정부나 사업자가 돈을 들여 도로와 정류장을 만든다. 시설을 마련하고도 차량과 인력이 있어야 승객을 태울 수 있다.",
      mentions: ["도로", "정류장"],
    },
    {
      label: "운영",
      title: "차를 운행하고 승객이 요금을 낸다",
      subtitle: "서비스를 유지하는 비용",
      diagram: compare("운행비 조달", "두 가지 지출",
        ["운영자", "차량과 인력 투입"], ["승객", "타고 요금을 냄"],
        ["운행 비용", "계속 드는 돈"], ["요금 수입", "운영자에게 돌아감"]),
      takeaway: "**운영자**가 운행에 돈을 쓰고 승객이 요금을 낸다",
      narration: "운영자는 차량을 마련하고 인력을 배치한다. 승객은 요금을 내고 목적지까지 간다. 운행비를 계속 부담할 사람이 처음에 공사비를 댄 사람과 같을 필요는 없다.",
      mentions: ["운영자", "승객"],
    },
    {
      label: "주변",
      title: "길 옆의 집과 가게는 옮기지 않았다",
      subtitle: "위치의 이익",
      diagram: compare("교통 여건 변화", "누가 누리나",
        ["집", "출퇴근이 쉬워짐"], ["가게", "찾아오기 편해짐"],
        ["주거의 이점", "같은 곳의 가치"], ["상점의 이점", "고객이 올 기회"]),
      takeaway: "**집**과 가게가 제자리에 있어도 길이 생기면 이점이 달라진다",
      narration: "집에서 회사로 오가기가 쉬워질 수 있다. 손님이 가게까지 찾아올 기회도 늘 수 있다. 이익이 생기는 곳이 공사비를 낸 곳과 일치한다고 볼 수는 없다.",
      mentions: ["집", "가게"],
    },
  ],
};

export const SCHEDULE: ShortExplainerSpec = {
  id: "ec-route-schedule",
  tag: "운행 조건",
  question: "열차가 빠르면 충분할까?",
  scenes: [
    {
      label: "대기",
      title: "열차 한 대를 놓쳤다",
      subtitle: "배차에 따른 차이",
      diagram: compare("플랫폼의 승객", "다음 열차까지",
        ["잦은 운행", "다음 열차가 곧 옴"], ["긴 배차 간격", "대기가 길어짐"],
        ["짧은 대기", "빨리 다시 탈 기회"], ["긴 대기", "전체 시간이 길어짐"]),
      takeaway: "**잦은 운행**과 긴 배차 간격의 차이는 열차를 놓쳤을 때 드러난다",
      narration: "잦은 운행 덕분에 다음 열차를 빨리 탈 수 있는 곳이 있다. 긴 배차 간격 때문에 열차가 빨라도 기다리는 시간이 길어지는 곳도 있다.",
      mentions: ["잦은 운행", "긴 배차 간격"],
    },
    {
      label: "연결",
      title: "역에 도착하는 길부터 살핀다",
      subtitle: "실제 타기까지",
      diagram: compare("이용 조건", "다른 두 장벽",
        ["보행로", "안전한 길인가"], ["막차 시각", "퇴근 뒤에도 있나"],
        ["접근 제한", "역에 가기 어려움"], ["귀가 제한", "늦으면 탈 수 없음"]),
      takeaway: "**보행로**와 막차 시각은 누가 탈 수 있는지에 영향을 준다",
      narration: "보행로가 안전하지 않으면 역까지 가기 어렵다. 막차 시각이 이르면 야간에 일하는 사람은 그 열차를 타고 퇴근하지 못할 수 있다.",
      mentions: ["보행로", "막차 시각"],
    },
    {
      label: "혼잡",
      title: "붐비는 길에 차가 한 대 더 들어온다",
      subtitle: "운전자와 주변 사람",
      diagram: compare("추가 차량", "누구의 시간인가",
        ["새 운전자", "들어온 차 한 대"], ["다른 이용자", "기존 통행자"],
        ["개인 비용", "자기 시간과 요금"], ["지연 비용", "더 걸리는 시간"]),
      takeaway: "**새 운전자**의 시간만 세면 다른 이용자가 지는 비용이 빠진다",
      narration: "새 운전자가 혼잡한 길로 들어오면 다른 이용자가 늦어질 수 있다. 한 사람이 낸 요금과 쓴 시간에만 주목하면 이 지연을 놓친다.",
      mentions: ["새 운전자", "다른 이용자"],
    },
  ],
};

export const CITY: ShortExplainerSpec = {
  id: "ec-route-city",
  tag: "도시 접근성",
  question: "어디서 어디까지 재야 할까?",
  scenes: [
    {
      label: "대상",
      title: "노선별 속도보다 실제 이동 경로를 살핀다",
      subtitle: "세계은행 도시 교통 교육",
      diagram: compare("출퇴근 사례", "두 가지 기준",
        ["차량 속도", "차를 탄 동안"], ["전체 시간", "집에서 회사까지"],
        ["차내 이동", "노선의 변화"], ["생활 속 절약", "60분에서 35분"]),
      takeaway: "**차량 속도**가 바뀌면 전체 시간도 같은 만큼 줄어들까?",
      narration: "차량 속도는 노선에서 어떻게 움직이는지를 알려 준다. 전체 시간은 집을 나서 회사에 도착할 때까지 잰다. 이 사례에서는 두 장소 사이의 시간이 25분 줄었다.",
      mentions: ["차량 속도", "전체 시간"],
    },
    {
      label: "목적",
      title: "회사가 가까워져도 다른 곳은 어떨까?",
      subtitle: "같은 노선의 다른 쓰임",
      diagram: compare("도착할 곳", "목적에 맞는가",
        ["학교", "수업 전에 닿을까"], ["병원", "진료 시간에 갈까"],
        ["통학 가능성", "학교까지 연결 확인"], ["의료 접근성", "병원까지 경로 확인"]),
      takeaway: "**학교**와 병원까지 갈 때도 이 노선이 도움이 되는지 살핀다",
      narration: "학교가 어디 있는지 보고 수업 시간에 맞춰 갈 수 있는지 살핀다. 병원에 갈 때도 이용할 수 있는 경로인지 확인한다. 도시마다 필요한 연결이 다를 수 있다.",
      mentions: ["학교", "병원"],
    },
    {
      label: "사람",
      title: "한 사람의 절약을 주민 모두에게 적용할 수 있을까?",
      subtitle: "월 20일 왕복 (가정)",
      diagram: compare("이용 여건", "누구의 기록인가",
        ["한 통근자", "월 1,000분 절약"], ["다른 이용자", "야간 노동자 등"],
        ["개인의 변화", "출퇴근길을 측정"], ["추가 확인", "배차와 실제 접근"]),
      takeaway: "**한 통근자**가 아낀 시간을 다른 이용자에게 그대로 적용하지 않는다",
      narration: "한 통근자가 20일 동안 왕복하며 아낀 시간은 1,000분이다. 다른 이용자도 같은 노선을 쓸 수 있는지 확인한다. 장애인과 야간 노동자에게 필요한 여건은 다를 수 있다.",
      mentions: ["한 통근자", "다른 이용자"],
    },
  ],
};
