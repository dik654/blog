import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview·permit-chain(착공신고가 반려됐다 뒤집히는 길), emf-numbers(같은 숫자 두 잣대).
 * 날짜는 2024년 9~10월 보도(김포 2024-05 신고·07 반려·10 심판 인용, 고양 2024-06-12 신고·08-28 반려·10-30 허가 보도).
 * 전자파 숫자는 사업자 시뮬레이션 13.82mG(고양 덕이동, 2024-09 보도)와 보도된 기준 833mG이고, 주민 잣대 3mG는 설명용 가정이다.
 */

/* ---------- 허가받은 건물의 착공신고가 돌아왔다 ---------- */
const BIZ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "biz", label: "사업자", role, x: C[0], y: R[0], tone });
const CITY = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "city", label: "시청", role, x: C[1], y: R[0], tone });
const RES = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "res", label: "주민", role, x: C[1], y: R[1], tone });
const BOARD = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "board", label: "심판위", role, x: C[0], y: R[1], tone });
const SITE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "site", label: "건물", role, x: C[0], y: R[2], tone });

export const PERMIT_SHORT: ShortExplainerSpec = {
  id: "dc-permit",
  tag: "인허가",
  question: "허가받은 건물을 시는 왜 막고, 왜 풀렸나?",
  scenes: [
    {
      label: "허가",
      title: "건축허가는 이미 받았다",
      subtitle: "허가권자는 시장·군수·구청장",
      diagram: {
        nodes: [BIZ("건축허가 신청", "accent"), CITY("허가 내줌")],
        edges: [{ from: "biz", to: "city" }],
        pulses: [{ from: "biz", to: "city", kind: "request" }],
        marks: [{ x: 144, y: 120, text: "건축법 제11조", tone: "muted", anchor: "middle" }, { x: 144, y: 152, text: "허가권자: 시장·군수·구청장", tone: "accent", anchor: "middle" }],
        highlight: ["biz", "city"],
      },
      takeaway: "**건축허가**를 받으면 공사 준비가 시작됩니다",
      narration: "김포와 고양의 사업자는 먼저 시청에서 건축허가를 받았는데, 건축법 제11조는 허가권자를 시장·군수·구청장으로 정하고 있어서 이 단계에서 공사에 들어갈 자격을 얻은 셈입니다.",
      mentions: ["건축허가", "시청"],
    },
    {
      label: "착공신고",
      title: "공사를 시작하겠다는 신고",
      subtitle: "시는 3일 안에 통지해야 합니다",
      diagram: {
        nodes: [BIZ("착공신고", "accent"), CITY("3일 안 통지")],
        edges: [{ from: "biz", to: "city" }],
        pulses: [{ from: "biz", to: "city", kind: "request" }],
        marks: [{ x: 144, y: 62, text: "건축법 제21조", tone: "muted", anchor: "middle" }, { x: 144, y: 120, text: "3일 안에 통지 없으면", tone: "muted", anchor: "middle" }, { x: 144, y: 152, text: "다음 날 수리한 것으로 봄", tone: "accent", anchor: "middle" }],
        highlight: ["biz"],
      },
      takeaway: "**착공신고**를 받으면 시는 3일 안에 답합니다",
      narration: "허가를 받은 건축주가 공사를 시작하려면 공사계획을 신고해야 하고, 시는 받은 날부터 3일 안에 수리 여부나 처리기간 연장 여부를 알려야 하며 알리지 않으면 다음 날 수리한 것으로 칩니다.",
      mentions: ["착공신고", "3일"],
    },
    {
      label: "주민",
      title: "신고서 옆에는 민원이 쌓인다",
      subtitle: "전자파·소음·열이 걱정입니다",
      diagram: {
        nodes: [BIZ("착공신고"), CITY("3일 안 통지"), RES("전자파·소음", "warn")],
        edges: [{ from: "biz", to: "city" }, { from: "res", to: "city", label: "민원" }],
        pulses: [{ from: "res", to: "city", kind: "request" }],
        highlight: ["res"],
      },
      takeaway: "**주민**의 걱정은 허가 서류 안에 들어 있지 않습니다",
      narration: "아파트 단지와 학교가 가까운 곳에서는 주민이 전자파와 소음을 걱정해 시청에 민원을 내는데, 그 걱정을 심사하는 칸이 건축허가 서류에는 따로 없다는 점이 갈등의 출발입니다.",
      mentions: ["주민", "전자파", "소음"],
    },
    {
      label: "반려",
      title: "시가 신고서를 돌려보냈다",
      subtitle: "김포 2024-07, 고양 2024-08",
      diagram: {
        nodes: [BIZ("반려 받음", "warn"), CITY("보완 요구", "accent"), RES("전자파·소음")],
        edges: [{ from: "city", to: "biz" }, { from: "res", to: "city" }],
        pulses: [{ from: "city", to: "biz", kind: "payload" }],
        highlight: ["biz", "city"],
      },
      takeaway: "시는 **보완이 미흡하다**며 반려했습니다",
      narration: "김포시는 2024년 7월에, 고양시는 8월 28일에 주민과의 상생 대책이나 보완 사항이 미흡하다는 이유로 착공신고를 돌려보냈고, 허가를 받고도 공사를 못 시작하는 처지가 됐습니다.",
      mentions: ["반려", "보완"],
    },
    {
      label: "심판",
      title: "사업자가 행정심판을 청구했다",
      subtitle: "경기도 행정심판위원회",
      diagram: {
        nodes: [BIZ("청구 제기"), BOARD("도 행정심판", "accent"), CITY("보완 요구"), RES("전자파·소음")],
        edges: [{ from: "biz", to: "board" }, { from: "res", to: "city" }],
        pulses: [{ from: "biz", to: "board", kind: "request" }],
        highlight: ["board"],
      },
      takeaway: "반려가 맞는지 **행정심판**에서 다시 봅니다",
      narration: "사업자는 반려가 위법하다며 경기도 행정심판위원회에 청구했고, 같은 쟁점에서 용인 사건은 행정심판이 기각되어 법원까지 간 반면 김포와 고양은 심판 단계에서 결론이 났습니다.",
      mentions: ["행정심판", "청구"],
    },
    {
      label: "인용",
      title: "심판위가 반려를 취소했다",
      subtitle: "김포 2024-10-21 보도, 고양 10월",
      diagram: {
        nodes: [BIZ("착공신고", "accent"), BOARD("반려 취소", "accent"), CITY("처리해야 함", "warn"), RES("전자파·소음")],
        edges: [{ from: "board", to: "city" }, { from: "res", to: "city" }],
        pulses: [{ from: "board", to: "city", kind: "payload" }],
        highlight: ["city"],
      },
      takeaway: "반려가 **취소**되면 시는 신고를 처리해야 합니다",
      narration: "심판위가 청구를 받아들이자 고양시는 반려 이전 시점으로 돌아가 별도 신고 없이 기한 안에 처리해야 한다는 법률 검토에 따라 착공신고를 허가했고, 허가를 막는 길은 그렇게 닫혔습니다.",
      mentions: ["취소", "착공신고"],
    },
    {
      label: "그 뒤",
      title: "공사는 풀려도 갈등은 남는다",
      subtitle: "시가 사업자에게 주민 소통을 요청",
      diagram: {
        nodes: [BIZ("주민 소통?", "accent"), CITY("소통 요청"), RES("전자파·소음", "warn"), SITE("공사 가능", "accent")],
        edges: [{ from: "city", to: "biz" }, { from: "biz", to: "site" }],
        pulses: [{ from: "city", to: "biz", kind: "request" }],
        highlight: ["site"],
      },
      takeaway: "법의 길은 열려도 **소통**은 따로 남습니다",
      narration: "허가를 낸 고양시는 사업자에게 착공을 미루고 주민과 먼저 이야기하라고 요청했을 뿐이어서, 법적으로는 공사가 가능해졌어도 주민이 품은 걱정이 풀렸다고 볼 근거는 보도에 나오지 않습니다.",
      mentions: ["소통", "공사"],
    },
  ],
};

/* ---------- 같은 숫자를 두 잣대로 읽는다 ---------- */
const LINE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "line", label: "인입선", role, x: C[0], y: R[0], tone });
const SPOT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "spot", label: "측정점", role, x: C[1], y: R[0], tone });
const SIM = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "sim", label: "시뮬레이션", role, x: C[0], y: R[1], tone });
const STD = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "std", label: "보호기준", role, x: C[1], y: R[1], tone });
const OWN = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "own", label: "주민 잣대", role, x: C[0], y: R[2], tone });

export const EMF_SHORT: ShortExplainerSpec = {
  id: "dc-emf",
  tag: "전자파",
  question: "13.82mG는 큰 숫자일까 작은 숫자일까?",
  scenes: [
    {
      label: "자기장",
      title: "전류가 흐르는 선 주변의 자기장",
      subtitle: "60Hz, 거리가 멀어지면 약해집니다",
      diagram: {
        nodes: [LINE("전류가 흐름", "accent"), SPOT("선에서 먼 곳")],
        edges: [{ from: "line", to: "spot" }],
        pulses: [{ from: "line", to: "spot", kind: "payload" }],
        marks: [{ x: 144, y: 120, text: "자기장은 거리에 따라", tone: "muted", anchor: "middle" }, { x: 144, y: 152, text: "급격히 약해짐", tone: "accent", anchor: "middle" }],
        highlight: ["line", "spot"],
      },
      takeaway: "선에서 **멀어질수록** 자기장은 약해집니다",
      narration: "데이터센터가 24시간 전기를 쓰면 인입선에 전류가 계속 흐르고, 그 주변에는 초당 60번 방향이 바뀌는 자기장이 생기며 선에서 멀어질수록 급격히 약해지니 어디서 재느냐가 숫자를 좌우합니다.",
      mentions: ["인입선", "자기장"],
    },
    {
      label: "단위",
      title: "mG와 μT는 10배 차이",
      subtitle: "1μT = 10mG",
      diagram: {
        nodes: [LINE("전류가 흐름"), SPOT("선에서 먼 곳")],
        edges: [{ from: "line", to: "spot" }],
        marks: [{ x: 144, y: 140, text: "1μT = 10mG", tone: "accent", anchor: "middle" }, { x: 144, y: 166, text: "83.3μT = 833mG", tone: "muted", anchor: "middle" }],
        highlight: [],
      },
      takeaway: "**833mG**와 83.3μT는 같은 값입니다",
      narration: "기사마다 밀리가우스와 마이크로테슬라가 섞여 나오는데 1마이크로테슬라가 10밀리가우스라서 833밀리가우스는 83.3마이크로테슬라와 같고, 이 글은 보도에 많이 나온 밀리가우스로 통일합니다.",
      mentions: ["mG", "μT", "833mG"],
    },
    {
      label: "시뮬",
      title: "사업자가 낸 최대값 13.82mG",
      subtitle: "고양 덕이동, 전력 인입로 기준(2024-09 보도)",
      diagram: {
        nodes: [LINE("전류가 흐름"), SPOT("선에서 먼 곳"), SIM("13.82mG", "accent")],
        edges: [{ from: "line", to: "spot" }, { from: "line", to: "sim" }],
        pulses: [{ from: "line", to: "sim", kind: "payload" }],
        highlight: ["sim"],
      },
      takeaway: "사업자 시뮬레이션의 인입로 최대값은 **13.82mG**입니다",
      narration: "고양 덕이동 사업자가 전문 기관에 맡긴 시뮬레이션은 부지 주변 최대 5.90mG, 전력 인입로 최대 13.82mG라는 값을 냈고 이는 계산한 값이어서 실제 측정과 다를 수 있습니다.",
      mentions: ["13.82mG", "시뮬레이션"],
    },
    {
      label: "기준",
      title: "보도된 인체보호기준 833mG",
      subtitle: "13.82 ÷ 833 = 1.7%",
      diagram: {
        nodes: [SIM("13.82mG"), STD("833mG", "accent")],
        edges: [{ from: "sim", to: "std" }],
        pulses: [{ from: "sim", to: "std", kind: "payload" }],
        marks: [{ x: 144, y: 140, text: "1.7%", tone: "accent", anchor: "middle" }, { x: 144, y: 200, text: "13.82 ÷ 833", tone: "muted", anchor: "middle" }],
        highlight: ["std"],
      },
      takeaway: "**833mG**에 견주면 **1.7%**입니다",
      narration: "보도에 나온 인체보호기준 833밀리가우스로 13.82를 나누면 약 1.7%이고, 정부가 데이터센터 여섯 곳을 측정해 발표한 결과도 기준의 1% 안팎이어서 사업자와 정부는 같은 방향으로 말합니다.",
      mentions: ["보호기준", "833mG", "1.7%"],
    },
    {
      label: "주민",
      title: "주민이 쓰는 다른 잣대",
      subtitle: "(가정) 장기 노출 문턱을 3mG로 두면",
      diagram: {
        nodes: [SIM("13.82mG"), STD("833mG"), OWN("(가정) 3mG", "warn")],
        edges: [{ from: "sim", to: "std" }, { from: "sim", to: "own" }],
        pulses: [{ from: "sim", to: "own", kind: "payload" }],
        marks: [{ x: 144, y: 214, text: "13.82 ÷ 3 = 4.6배", tone: "warn", anchor: "middle" }],
        highlight: ["own"],
      },
      takeaway: "문턱을 3mG로 두면 **4.6배**가 됩니다",
      narration: "주민 쪽은 단기 노출 기준이 아니라 오래 노출될 때의 문턱을 묻는데, 그 문턱을 설명용으로 3밀리가우스라고 가정하면 같은 13.82가 4.6배로 읽혀 같은 숫자가 정반대 근거로 쓰입니다.",
      mentions: ["3mG", "4.6배"],
    },
    {
      label: "위치",
      title: "어디서 쟀는지가 빠져 있다",
      subtitle: "부지 경계인지 선 바로 위인지",
      diagram: {
        nodes: [LINE("전류가 흐름"), SPOT("어디서 쟀나?", "warn"), SIM("13.82mG"), OWN("(가정) 3mG")],
        edges: [{ from: "line", to: "spot" }, { from: "line", to: "sim" }],
        highlight: ["spot"],
      },
      takeaway: "숫자만큼 **측정점**의 위치가 중요합니다",
      narration: "정부 발표와 사업자 자료 모두 부지 경계에서 쟀는지 지중선로 바로 위에서 쟀는지 기사에 나오지 않아서, 두 잣대 중 어느 쪽이 맞는지를 가리려면 숫자보다 먼저 측정 위치를 공개해야 합니다.",
      mentions: ["측정점"],
    },
  ],
};
