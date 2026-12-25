import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: overview(서류의 방향) · paper-trail(다섯 장의 서류) · load-rate(점수와 무관한 탈락).
 * 숫자는 ../../dc-grid-impact-assessment-korea.tsx 머리 주석의 공유 숫자. 100MW·3년·3개월·1년은 조문 값이고,
 * 변압기 100MW 환산·기존 부하 70MW·신청 40MW는 설명용 가정이다.
 * 요청·제어(분홍 원)와 실제로 옮겨지는 값(하늘색 네모)을 나눠 그린다.
 */

/* ---------- 10MW 넘는 전기는 어떻게 받나 ---------- */
const BIZ = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "biz", label: "사업자", role, x: C[0], y: R[0], tone });
const KEPCO = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "kepco", label: "한전", role, x: C[1], y: R[0], tone });
const REPORT = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "report", label: "평가서", role, x: C[1], y: R[1], tone });
const REVIEW = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "review", label: "심의", role, x: C[0], y: R[1], tone });
const SUBST = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "subst", label: "변전소", role, x: C[0], y: R[2], tone });
const NOTICE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "notice", label: "통보서", role, x: C[1], y: R[2], tone });
const LINE = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "line", label: "송전선", role, x: C[0], y: R[3], tone });
const POWER = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "power", label: "전기", role, x: C[0], y: R[3], tone });

export const GRID_ASSESSMENT_SHORT: ShortExplainerSpec = {
  id: "dc-grid-assessment",
  tag: "전력계통영향평가",
  question: "10MW 넘는 전기는 어떻게 받나?",
  scenes: [
    {
      label: "신청",
      title: "큰 전기는 신청이 먼저",
      subtitle: "콘센트를 꽂는 일이 아닙니다",
      diagram: {
        nodes: [BIZ("100MW 필요", "accent"), KEPCO("공급자"), POWER("아직 없음", "muted")],
        edges: [{ from: "biz", to: "kepco" }],
        pulses: [{ from: "biz", to: "kepco", kind: "request" }],
        highlight: ["biz"],
      },
      takeaway: "먼저 **사업자**가 한전에 서류를 냅니다",
      narration: "100MW짜리 센터를 지으려는 사업자가 제일 먼저 하는 일은 전기를 받을 날을 정해 공급자인 한전에 서류로 요청하는 것이고, 전기는 아직 없는 채로 건물 공사는 그 서류가 길을 낸 다음에야 시작됩니다.",
      mentions: ["사업자", "한전", "100MW", "전기"],
    },
    {
      label: "3년 전",
      title: "100MW라면 쓰기 3년 전까지",
      subtitle: "전기사업법 시행령 제5조의5",
      diagram: {
        nodes: [BIZ("100MW 필요"), KEPCO("기술검토 90일", "accent"), POWER("아직 없음", "muted")],
        edges: [{ from: "biz", to: "kepco" }],
        pulses: [{ from: "biz", to: "kepco", kind: "request" }],
        marks: [{ x: 144, y: 62, text: "사용 3년 전", tone: "accent", anchor: "middle" }],
        highlight: ["kepco"],
      },
      takeaway: "100MW 이상은 **사용 3년 전**에 요청합니다",
      narration: "시행령은 사용 예정일 3년 전까지 요청하지 않은 대량 사용자에게 한전이 공급을 거부할 수 있다고 적었고, 한전은 기술검토를 접수한 날부터 90일 안에 회신해야 하며 그 회신이 있어야 다음 서류를 낼 수 있습니다.",
      mentions: ["한전", "사용 3년 전", "기술검토"],
    },
    {
      label: "평가서",
      title: "10MW 이상이면 평가서가 따라온다",
      subtitle: "회신을 받은 뒤에 제출합니다",
      diagram: {
        nodes: [KEPCO("기술검토 90일"), REPORT("10MW 이상", "accent"), REVIEW("전력정책심의회", "accent")],
        edges: [{ from: "kepco", to: "report" }, { from: "report", to: "review" }],
        pulses: [{ from: "report", to: "review", kind: "request" }],
        highlight: ["report", "review"],
      },
      takeaway: "**10MW 이상**이면 평가서를 내고 심의를 받습니다",
      narration: "10MW 이상이면 한전의 회신을 받아 평가서를 만들고, 이 평가서는 전력정책심의회의 심의를 거치는데 건축허가 같은 인허가를 신청하기 3개월 전에는 내야 합니다.",
      mentions: ["한전", "평가서", "10MW 이상", "심의"],
    },
    {
      label: "부하율",
      title: "변전소가 넘치면 점수는 소용없다",
      subtitle: "서류를 잘 써도 자리가 없으면 끝입니다",
      diagram: {
        nodes: [REPORT("10MW 이상"), REVIEW("전력정책심의회"), SUBST("부하율 100%?", "warn")],
        edges: [{ from: "report", to: "review" }, { from: "review", to: "subst" }],
        pulses: [{ from: "review", to: "subst", kind: "request" }],
        highlight: ["subst"],
      },
      takeaway: "변전소가 넘치면 **점수와 무관하게 탈락**합니다",
      narration: "심의는 점수만 세지 않고 공급할 변전소의 부하율도 따지는데, 고장이 났을 때 변압기가 100%를 넘으면 점수가 아무리 높아도 통과하지 못한 것으로 칩니다.",
      mentions: ["심의", "변전소", "부하율"],
    },
    {
      label: "통보서",
      title: "통과한 뒤에도 1년의 시한",
      subtitle: "양도할 수 없습니다",
      diagram: {
        nodes: [REVIEW("전력정책심의회"), SUBST("부하율 100%?"), NOTICE("1년 · 양도 금지", "accent")],
        edges: [{ from: "review", to: "subst" }, { from: "subst", to: "notice" }],
        pulses: [{ from: "subst", to: "notice", kind: "payload" }],
        highlight: ["notice"],
      },
      takeaway: "통보서는 **1년**이 지나면 효력이 끝납니다",
      narration: "통과하면 심의결과 통보서가 나오는데 유효기간이 1년이고 다른 곳에 넘길 수도 없으며, 사용 신청서에 적는 전압·용량·장소·예정일이 통보서와 같아야 합니다.",
      mentions: ["통보서", "1년"],
    },
    {
      label: "송전선",
      title: "선로를 새로 깔아야 한다면",
      subtitle: "345kV 이상은 평균 10년 안팎(보도 기준)",
      diagram: {
        nodes: [SUBST("부하율 100%?"), NOTICE("1년 · 양도 금지"), LINE("평균 10년", "warn")],
        edges: [{ from: "line", to: "subst" }, { from: "subst", to: "notice" }],
        pulses: [{ from: "line", to: "subst", kind: "payload" }],
        highlight: ["line"],
      },
      takeaway: "선로 보강은 **10년 단위**로 걸립니다",
      narration: "변전소에 자리가 없는 까닭이 송전선 부족이라면 서류로는 풀 수 없고 선로를 새로 지어야 하는데, 보도에 따르면 345kV 이상 설비는 짓는 데 평균 10년 안팎이 걸립니다.",
      mentions: ["송전선", "변전소", "평균 10년"],
    },
    {
      label: "전기",
      title: "서류가 끝나야 전기가 들어온다",
      subtitle: "건물이 먼저 서도 전기는 서류를 기다립니다",
      diagram: {
        nodes: [NOTICE("1년 · 양도 금지"), SUBST("부하율 100%?"), POWER("사용 개시", "accent")],
        edges: [{ from: "notice", to: "subst" }, { from: "subst", to: "power" }],
        pulses: [{ from: "subst", to: "power", kind: "payload" }],
        highlight: ["power"],
      },
      takeaway: "서류가 끝나야 **전기**가 들어옵니다",
      narration: "통보서와 같은 내용으로 사용을 신청하면 변전소에서 전기가 들어오기 시작하니, 건물을 90MW로 지었어도 통보서가 45MW만 인정했다면 들어오는 전기도 딱 그만큼입니다.",
      mentions: ["통보서", "변전소", "전기"],
    },
  ],
};

/* ---------- 부하율 숫자 예: 신청 MW가 변압기를 얼마나 채우나 ---------- */
const TA = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "ta", label: "변압기 A", role, x: C[0], y: R[0], tone });
const TB = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "tb", label: "변압기 B", role, x: C[1], y: R[0], tone });
const EXIST = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "exist", label: "기존 부하", role, x: C[0], y: R[1], tone });
const APPLY = (role: string, tone?: ShortNode["tone"]): ShortNode => ({ id: "apply", label: "신청", role, x: C[1], y: R[1], tone });

export const GRID_LOAD_RATE_SHORT: ShortExplainerSpec = {
  id: "dc-grid-load-rate",
  tag: "전력계통영향평가",
  question: "신청한 MW는 변압기를 얼마나 채우나?",
  scenes: [
    {
      label: "변압기",
      title: "변압기 두 대짜리 변전소",
      subtitle: "설명용 가정: 한 대가 100MW를 감당",
      diagram: {
        nodes: [TA("100MW 환산", "accent"), TB("100MW 환산", "accent"), EXIST("이미 70MW 사용")],
        edges: [],
        highlight: ["ta", "tb"],
      },
      takeaway: "변압기 A와 B는 한 대가 **100MW**입니다",
      narration: "공급할 변전소에 같은 용량의 변압기 A와 변압기 B가 있고 한 대가 100MW를 감당한다고 가정해 보는데, 실제 변압기 용량은 MVA로 적으니 이 숫자는 설명하려고 단순하게 줄인 값입니다.",
      mentions: ["변압기 A", "변압기 B", "100MW"],
    },
    {
      label: "기존",
      title: "이미 쓰는 70MW",
      subtitle: "평소에는 두 대가 나눠 듭니다",
      diagram: {
        nodes: [TA("각 35MW = 35%"), TB("각 35MW = 35%"), EXIST("이미 70MW 사용", "accent")],
        edges: [{ from: "exist", to: "ta" }],
        pulses: [{ from: "exist", to: "ta", kind: "payload" }],
        highlight: ["exist"],
      },
      takeaway: "평소에는 한 대가 **35%**씩 듭니다",
      narration: "기존 부하 70MW를 두 대가 반씩 나눠 들면 각각 35MW라 부하율이 35%이고, 이 숫자만 보면 아직 한참 여유가 있어 보입니다.",
      mentions: ["기존 부하", "70MW", "35%"],
    },
    {
      label: "신청",
      title: "신청한 40MW를 다 쓴다고 치면",
      subtitle: "고시 제6조: 계약전력만큼 쓴다고 계산",
      diagram: {
        nodes: [TA("각 55MW = 55%"), TB("각 55MW = 55%"), EXIST("이미 70MW 사용"), APPLY("계약전력 40MW", "accent")],
        edges: [{ from: "exist", to: "ta" }, { from: "apply", to: "tb" }],
        pulses: [{ from: "apply", to: "tb", kind: "payload" }],
        highlight: ["apply"],
      },
      takeaway: "신청한 **40MW 전부**를 쓴다고 계산합니다",
      narration: "신청한 40MW의 절반만 쓸 계획이어도 평가는 계약전력을 전부 쓴다고 보기 때문에, 합계 110MW를 두 대가 나누면 각각 55MW, 곧 55%로 계산됩니다.",
      mentions: ["신청", "계약전력", "55%"],
    },
    {
      label: "고장",
      title: "한 대가 멈추면 남은 한 대가 전부",
      subtitle: "상정 고장: 평가가 가정하는 최악의 하루",
      diagram: {
        nodes: [TA("110MW = 110%", "warn"), TB("고장", "muted"), EXIST("이미 70MW 사용"), APPLY("계약전력 40MW")],
        edges: [{ from: "exist", to: "ta" }, { from: "apply", to: "tb" }],
        marks: [{ x: 144, y: 214, text: "100% 이상이면 탈락", tone: "warn", anchor: "middle" }],
        highlight: ["ta", "tb"],
      },
      takeaway: "남은 변압기 A가 **110%**라 탈락합니다",
      narration: "변압기 B가 고장 나면 110MW가 변압기 A 한 대에 몰려 부하율이 110%가 되고, 100% 이상은 통과하지 못한 것으로 보니 이 가정에서 40MW 신청은 탈락입니다.",
      mentions: ["변압기 A", "110%", "100% 이상"],
    },
    {
      label: "줄이면",
      title: "20MW로 줄여 신청하면",
      subtitle: "이 가정에서는 30MW 미만이어야 합니다",
      diagram: {
        nodes: [TA("90MW = 90%", "accent"), TB("고장", "muted"), EXIST("이미 70MW 사용"), APPLY("계약전력 20MW", "accent")],
        edges: [{ from: "exist", to: "ta" }, { from: "apply", to: "tb" }],
        marks: [{ x: 144, y: 214, text: "100 − 70 = 30MW 미만", tone: "accent", anchor: "middle" }],
        highlight: ["apply"],
      },
      takeaway: "**20MW**는 90%라 이 조건은 넘습니다",
      narration: "20MW로 줄여 신청하면 고장 때 남은 한 대가 90MW를 들어 부하율이 90%로 내려가는데, 100에서 70을 뺀 30MW 미만이어야 이 조건을 넘을 수 있고 다른 조건과 점수는 따로 따집니다.",
      mentions: ["20MW", "90%", "30MW 미만"],
    },
  ],
};
