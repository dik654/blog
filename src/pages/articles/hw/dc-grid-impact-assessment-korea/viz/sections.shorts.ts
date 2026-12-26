import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
// 격자 상수는 값이라 node 감사 스크립트도 읽을 수 있게 상대 경로(.ts)로 가져온다.
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 7개(paper-trail · where-10mw · pass-rate · supply-refusal · hoarding · transmission · year-2027).
 * overview는 grid.shorts.ts의 GRID_ASSESSMENT_SHORT, load-rate는 GRID_LOAD_RATE_SHORT, calendar는 CalendarViz가 맡는다.
 * 숫자는 본문의 값이고 새로 지어낸 값은 없다. 통과율 장면의 3·6·100건은 설명용 가정이다.
 */
type Tone = ShortNode["tone"];
/** 상자 하나: [id, 이름, 역할, 칸, 줄, 색] */
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({
  id,
  label,
  role,
  x: C[col],
  y: R[row],
  tone,
});

export const GRID_PAPER_TRAIL_SHORT: ShortExplainerSpec = {
  id: "dc-grid-papers",
  tag: "서류 다섯 장",
  question: "서류는 어떤 순서일까?",
  scenes: [
    {
      label: "요청",
      title: "한전에 공급 요청을 먼저 낸다",
      subtitle: "회신에는 기술검토 결과가 담긴다",
      diagram: {
        nodes: [box("ask", "공급 요청", "① 한전에", 0, 0, "accent"), box("reply", "검토 회신", "② 90일 안", 1, 0, "accent"), box("report", "평가서", "다음 장", 1, 1, "muted")],
        edges: [{ from: "ask", to: "reply" }],
        pulses: [{ from: "ask", to: "reply", kind: "request" }],
        highlight: ["ask", "reply"],
      },
      takeaway: "**공급 요청**에 한전이 **검토 회신**으로 답한다",
      narration: "첫 장은 한전에 내는 공급 요청이고, 한전은 접수한 날부터 90일 안에 검토 회신을 보낸다. 이 회신이 있어야 다음 장을 낼 수 있다.",
      mentions: ["공급 요청", "검토 회신", "90일 안"],
    },
    {
      label: "평가서",
      title: "회신을 붙여 평가서를 낸다",
      subtitle: "인허가 신청 3개월 전까지",
      diagram: {
        nodes: [box("ask", "공급 요청", "① 한전에", 0, 0), box("reply", "검토 회신", "② 90일 안", 1, 0), box("report", "평가서", "③ 장관에게", 1, 1, "accent")],
        edges: [{ from: "ask", to: "reply" }, { from: "reply", to: "report" }],
        pulses: [{ from: "reply", to: "report", kind: "payload" }],
        highlight: ["report"],
      },
      takeaway: "**평가서**는 **검토 회신**을 받은 뒤에 낸다",
      narration: "검토 회신을 붙여 평가서를 장관에게 낸다. 건축허가 같은 인허가를 신청하기 3개월 전까지 내야 한다.",
      mentions: ["검토 회신", "평가서", "장관"],
    },
    {
      label: "통보",
      title: "심의를 거쳐 통보서가 나온다",
      subtitle: "접수 뒤 3개월 안 통보",
      diagram: {
        nodes: [box("reply", "검토 회신", "② 90일 안", 1, 0), box("report", "평가서", "③ 장관에게", 1, 1), box("notice", "통보서", "④ 1년 유효", 0, 1, "accent")],
        edges: [{ from: "reply", to: "report" }, { from: "report", to: "notice" }],
        pulses: [{ from: "report", to: "notice", kind: "payload" }],
        highlight: ["notice"],
      },
      takeaway: "**평가서**를 심의하면 **통보서**가 나온다",
      narration: "평가서는 검토와 심의를 거치고, 접수 뒤 3개월 안에 결과가 통보서로 돌아온다. 통보서의 유효기간은 1년이다.",
      mentions: ["평가서", "통보서"],
    },
    {
      label: "신청",
      title: "통보서와 같은 내용으로 사용 신청",
      subtitle: "전압·용량·장소·예정일이 같아야",
      diagram: {
        nodes: [box("report", "평가서", "③ 장관에게", 1, 1), box("notice", "통보서", "④ 1년 유효", 0, 1), box("apply", "사용 신청", "⑤ 같은 값", 0, 2, "accent")],
        edges: [{ from: "report", to: "notice" }, { from: "notice", to: "apply" }],
        pulses: [{ from: "notice", to: "apply", kind: "payload" }],
        highlight: ["apply"],
      },
      takeaway: "**사용 신청**의 값은 **통보서**와 같아야 한다",
      narration: "마지막 사용 신청에 적는 전압·용량·장소·예정일은 통보서의 값과 일치해야 하고, 다르면 통보서가 무효가 될 수 있다.",
      mentions: ["사용 신청", "통보서"],
    },
  ],
};

export const GRID_WHERE_10MW_SHORT: ShortExplainerSpec = {
  id: "dc-grid-scale",
  tag: "대상 규모",
  question: "10MW는 어디에 적혀 있나?",
  scenes: [
    {
      label: "법",
      title: "법 제23조는 숫자를 적지 않는다",
      subtitle: "규모는 대통령령에 맡겼다",
      diagram: {
        nodes: [box("law", "법 제23조", "규모는 위임", 0, 0, "accent"), box("user", "사업자", "평가 의무", 1, 0), box("decree", "시행령 25조", "다음 장", 0, 1, "muted")],
        edges: [{ from: "law", to: "user" }],
        pulses: [{ from: "law", to: "user", kind: "request" }],
        highlight: ["law"],
      },
      takeaway: "**법 제23조**는 규모를 대통령령에 **위임**한다",
      narration: "법 제23조는 대상 지역의 사업자에게 평가 의무를 지우면서도 규모는 대통령령으로 정하는 것에 위임한다고만 적는다.",
      mentions: ["법 제23조", "사업자", "위임"],
    },
    {
      label: "시행령",
      title: "시행령 제25조가 10MW 이상으로 못 박는다",
      subtitle: "평가 뒤 추가 10MW 이상도 대상",
      diagram: {
        nodes: [box("law", "법 제23조", "규모는 위임", 0, 0), box("user", "사업자", "평가 의무", 1, 0), box("decree", "시행령 25조", "10MW 이상", 0, 1, "accent")],
        edges: [{ from: "law", to: "user" }, { from: "law", to: "decree" }],
        pulses: [{ from: "law", to: "decree", kind: "payload" }],
        highlight: ["decree"],
      },
      takeaway: "**10MW 이상**은 **시행령 25조**에 있다",
      narration: "시행령 25조가 대상 규모를 10MW 이상으로 정했다. 평가를 받은 뒤 추가로 10MW 이상 쓰려 해도 다시 대상이다.",
      mentions: ["10MW 이상", "시행령 25조"],
    },
    {
      label: "예외",
      title: "제외 대상은 제26조에 따로 있다",
      subtitle: "국가첨단전략산업, 기반시설 등",
      diagram: {
        nodes: [box("law", "법 제23조", "규모는 위임", 0, 0), box("decree", "시행령 25조", "10MW 이상", 0, 1), box("ex", "제26조", "평가 제외", 1, 1, "warn")],
        edges: [{ from: "law", to: "decree" }, { from: "decree", to: "ex" }],
        pulses: [{ from: "decree", to: "ex", kind: "request" }],
        highlight: ["ex"],
      },
      takeaway: "**제26조**의 사업은 **평가 제외**다",
      narration: "국가첨단전략산업이나 기반시설 설치·운영 사업은 제26조가 평가에서 뺀다. 데이터센터가 여기 드는지는 조문에 이름이 없다.",
      mentions: ["제26조", "평가 제외"],
    },
  ],
};

export const GRID_PASS_RATE_SHORT: ShortExplainerSpec = {
  id: "dc-grid-pass",
  tag: "통과율",
  question: "33%와 3%는 왜 다를까?",
  scenes: [
    {
      label: "결과",
      title: "신청은 각 100건, 통과는 3건과 6건",
      subtitle: "설명용 가정",
      diagram: {
        nodes: [box("seoul", "수도권", "100건 중 3건", 0, 0, "accent"), box("other", "비수도권", "100건 중 6건", 1, 0, "accent"), box("share", "통과 구성", "아직", 0, 1, "muted")],
        highlight: ["seoul", "other"],
      },
      takeaway: "**수도권** 3건, **비수도권** 6건이 통과했다고 하자",
      narration: "수도권과 비수도권이 각각 100건을 신청해 3건과 6건이 통과했다고 가정해 본다. 같은 결과를 두 가지로 나눌 수 있다.",
      mentions: ["수도권", "비수도권"],
    },
    {
      label: "통과 분모",
      title: "통과한 9건 중 수도권은 33%",
      subtitle: "분모가 통과한 건",
      diagram: {
        nodes: [box("seoul", "수도권", "100건 중 3건", 0, 0), box("other", "비수도권", "100건 중 6건", 1, 0), box("share", "통과 구성", "3÷9 = 33%", 0, 1, "accent")],
        edges: [{ from: "seoul", to: "share" }],
        pulses: [{ from: "seoul", to: "share", kind: "payload" }],
        highlight: ["share"],
      },
      takeaway: "통과한 건을 분모로 하면 **33%**다",
      narration: "통과 구성으로 보면 통과한 건 가운데 수도권은 3을 3과 6의 합으로 나눈 33%다.",
      mentions: ["통과 구성", "수도권", "33%"],
    },
    {
      label: "신청 분모",
      title: "신청 100건 중 3건은 3%",
      subtitle: "분모가 신청한 건",
      diagram: {
        nodes: [box("seoul", "수도권", "100건 중 3건", 0, 0), box("share", "통과 구성", "3÷9 = 33%", 0, 1), box("rate", "신청 대비", "3÷100 = 3%", 0, 2, "accent")],
        edges: [{ from: "seoul", to: "share" }, { from: "share", to: "rate" }],
        pulses: [{ from: "share", to: "rate", kind: "payload" }],
        highlight: ["rate"],
      },
      takeaway: "신청을 분모로 하면 **3%**다",
      narration: "같은 3건을 신청 대비로 나누면 3%다. 숫자를 옮길 때는 분모가 무엇인지 함께 적어야 한다.",
      mentions: ["신청 대비", "3%"],
    },
  ],
};

export const GRID_SUPPLY_REFUSAL_SHORT: ShortExplainerSpec = {
  id: "dc-grid-refuse",
  tag: "공급 거부",
  question: "한전은 언제 거부할까?",
  scenes: [
    {
      label: "원칙",
      title: "정당한 사유 없이는 거부할 수 없다",
      subtitle: "전기사업법 제14조",
      diagram: {
        nodes: [box("kepco", "한전", "공급 의무", 0, 0, "accent"), box("user", "대량 사용자", "큰 센터", 1, 0), box("early", "제5호", "예외 사유", 1, 1, "muted")],
        edges: [{ from: "kepco", to: "user" }],
        pulses: [{ from: "kepco", to: "user", kind: "payload" }],
        highlight: ["kepco"],
      },
      takeaway: "**한전**은 정당한 사유가 있어야 거부한다",
      narration: "한전 같은 전기판매사업자는 대통령령이 정한 정당한 사유 없이 대량 사용자에게도 공급을 거부할 수 없다.",
      mentions: ["한전", "대량 사용자"],
    },
    {
      label: "제5호",
      title: "미리 요청하지 않으면 거부 사유",
      subtitle: "10MW 2년, 100MW 3년, 300MW 4년 전",
      diagram: {
        nodes: [box("kepco", "한전", "공급 의무", 0, 0), box("user", "대량 사용자", "큰 센터", 1, 0), box("early", "제5호", "사전 요청", 1, 1, "warn")],
        edges: [{ from: "kepco", to: "user" }, { from: "user", to: "early" }],
        pulses: [{ from: "user", to: "early", kind: "request" }],
        highlight: ["early"],
      },
      takeaway: "**사전 요청** 시한을 넘기면 **제5호**에 걸린다",
      narration: "제5호는 사전 요청 시한을 지키지 않은 경우다. 100MW라면 사용 3년 전까지 요청해야 한다.",
      mentions: ["제5호", "사전 요청"],
    },
    {
      label: "제5호의2",
      title: "시한을 지켜도 계통이 못 받치면",
      subtitle: "2023년 3월 신설",
      diagram: {
        nodes: [box("kepco", "한전", "공급 의무", 0, 0), box("early", "제5호", "사전 요청", 1, 1), box("grid", "제5호의2", "계통 기준", 0, 1, "warn")],
        edges: [{ from: "kepco", to: "grid" }, { from: "grid", to: "early" }],
        pulses: [{ from: "kepco", to: "grid", kind: "request" }],
        highlight: ["grid"],
      },
      takeaway: "**제5호의2**는 **계통 기준**을 못 지킬 때다",
      narration: "제5호의2는 공급하면 전기 품질이나 계통 신뢰도 기준, 곧 계통 기준을 지키기 어려운 경우다. 근거로 든 거부 건수는 찾지 못했다.",
      mentions: ["제5호의2", "계통 기준"],
    },
  ],
};

export const GRID_HOARDING_SHORT: ShortExplainerSpec = {
  id: "dc-grid-hoard",
  tag: "자리 선점",
  question: "빈 신청은 어떻게 막나?",
  scenes: [
    {
      label: "선점",
      title: "일단 신청해 자리를 잡는다",
      subtitle: "1,001건 중 678건 (보도 기준)",
      diagram: {
        nodes: [box("req", "예정통지", "1,001건", 0, 0), box("fake", "실수요 아님", "678건", 1, 0, "warn"), box("notice", "통보서", "대응", 1, 1, "muted")],
        edges: [{ from: "req", to: "fake" }],
        pulses: [{ from: "req", to: "fake", kind: "request" }],
        highlight: ["fake"],
      },
      takeaway: "보도 기준 **678건**이 **실수요 아님**이었다",
      narration: "보도에 따르면 예정통지 1,001건 가운데 678건이 실수요 아님으로 분류됐다. 감사보고서 원문은 열지 못했다.",
      mentions: ["예정통지", "실수요 아님", "678건"],
    },
    {
      label: "양도 금지",
      title: "통보서는 넘길 수 없고 1년짜리다",
      subtitle: "고시 제24조",
      diagram: {
        nodes: [box("req", "예정통지", "1,001건", 0, 0), box("fake", "실수요 아님", "678건", 1, 0), box("notice", "통보서", "양도 불가", 1, 1, "accent")],
        edges: [{ from: "req", to: "fake" }, { from: "fake", to: "notice" }],
        pulses: [{ from: "fake", to: "notice", kind: "request" }],
        highlight: ["notice"],
      },
      takeaway: "**통보서**는 **양도 불가**에 유효기간 1년이다",
      narration: "통보서는 받은 사람에게만 효력이 있어 양도 불가이고, 유효기간이 1년(불가피한 사유면 한 번 연장)이다.",
      mentions: ["통보서", "양도 불가"],
    },
    {
      label: "착공",
      title: "착공이 늦거나 커지면 다시 낸다",
      subtitle: "시행령 제30조",
      diagram: {
        nodes: [box("fake", "실수요 아님", "678건", 1, 0), box("notice", "통보서", "양도 불가", 1, 1), box("redo", "평가 변경", "3년 안 착공", 0, 1, "accent")],
        edges: [{ from: "fake", to: "notice" }, { from: "notice", to: "redo" }],
        pulses: [{ from: "notice", to: "redo", kind: "request" }],
        highlight: ["redo"],
      },
      takeaway: "**3년 안 착공**하지 않으면 **평가 변경** 대상이다",
      narration: "통보 뒤 3년 안 착공이 없거나 용량이 30% 또는 10MW 이상 늘면 평가서를 바꿔 다시 내는 평가 변경을 해야 한다.",
      mentions: ["3년 안 착공", "평가 변경"],
    },
  ],
};

export const GRID_TRANSMISSION_SHORT: ShortExplainerSpec = {
  id: "dc-grid-line",
  tag: "송전망",
  question: "선로는 왜 오래 걸릴까?",
  scenes: [
    {
      label: "선로",
      title: "변전소의 여유는 송전선에서 온다",
      subtitle: "345kV 북당진-신탕정 선로",
      diagram: {
        nodes: [box("sub", "변전소", "여유 없음", 0, 0, "warn"), box("line", "송전선", "2003 착수", 1, 0, "accent"), box("run", "운전 시작", "아직", 1, 1, "muted")],
        edges: [{ from: "line", to: "sub" }],
        pulses: [{ from: "line", to: "sub", kind: "payload" }],
        highlight: ["line"],
      },
      takeaway: "**변전소** 여유를 만들려면 **송전선**이 필요하다",
      narration: "변전소에 자리가 없는 까닭을 따라가면 송전선에 닿는다. 북당진-신탕정 선로는 2003년에 사업을 시작했다.",
      mentions: ["변전소", "송전선"],
    },
    {
      label: "21년",
      title: "착수에서 운전까지 21년",
      subtitle: "입지 선정만 2003~2014년",
      diagram: {
        nodes: [box("sub", "변전소", "여유 없음", 0, 0), box("line", "송전선", "2003 착수", 1, 0), box("run", "운전 시작", "2024년 11월", 1, 1, "accent")],
        edges: [{ from: "line", to: "sub" }, { from: "line", to: "run" }],
        pulses: [{ from: "line", to: "run", kind: "request" }],
        marks: [{ x: 72, y: 100, text: "21년", tone: "warn", anchor: "middle" }],
        highlight: ["run"],
      },
      takeaway: "**운전 시작**까지 **21년**이 걸렸다",
      narration: "이 선로는 2024년 11월에야 운전 시작에 이르러 21년이 걸렸다. 입지 선정과 긴 인허가가 지연 요인이었다.",
      mentions: ["21년", "운전 시작"],
    },
    {
      label: "특별법",
      title: "특별법의 대상에 센터용은 없다",
      subtitle: "345kV 이상, 세 용도로 한정",
      diagram: {
        nodes: [box("sub", "변전소", "여유 없음", 0, 0), box("line", "송전선", "2003 착수", 1, 0), box("act", "전력망 특별법", "센터용 없음", 0, 1, "warn")],
        edges: [{ from: "line", to: "sub" }, { from: "act", to: "line", dashed: true }],
        pulses: [{ from: "act", to: "line", kind: "request" }],
        highlight: ["act"],
      },
      takeaway: "**전력망 특별법**에는 **센터용** 유형이 없다",
      narration: "전력망 특별법은 345kV 이상에서 국가첨단전략산업 특화단지, 재생에너지, 원자력 공급용만 다루고 데이터센터 공급용인 센터용 유형은 없다.",
      mentions: ["전력망 특별법", "센터용"],
    },
  ],
};

export const GRID_YEAR_2027_SHORT: ShortExplainerSpec = {
  id: "dc-grid-year",
  tag: "2027년 3월",
  question: "2027년에 무엇이 바뀌나?",
  scenes: [
    {
      label: "특별법",
      title: "AI 데이터센터 특별법이 시행된다",
      subtitle: "2027년 3월 10일, 아직 시행 전",
      diagram: {
        nodes: [box("act", "AI 특별법", "2027년 3월", 0, 0, "accent"), box("center", "AI 센터", "신축·확장", 1, 0), box("free", "비수도권", "다음 장", 1, 1, "muted")],
        edges: [{ from: "act", to: "center" }],
        pulses: [{ from: "act", to: "center", kind: "request" }],
        highlight: ["act"],
      },
      takeaway: "**AI 특별법**은 2027년 3월부터 적용된다",
      narration: "AI 특별법은 2027년 3월 10일에 시행되므로 지금은 AI 센터에 적용되는 현행 규칙이 아니다.",
      mentions: ["AI 특별법", "AI 센터"],
    },
    {
      label: "비수도권",
      title: "비수도권은 평가 대상에서 빠진다",
      subtitle: "면제 용량은 시행령 미정",
      diagram: {
        nodes: [box("act", "AI 특별법", "2027년 3월", 0, 0), box("center", "AI 센터", "신축·확장", 1, 0), box("free", "비수도권", "평가 면제", 1, 1, "accent")],
        edges: [{ from: "act", to: "center" }, { from: "center", to: "free" }],
        pulses: [{ from: "center", to: "free", kind: "payload" }],
        highlight: ["free"],
      },
      takeaway: "**비수도권**은 **평가 면제**, 용량은 미정이다",
      narration: "제19조는 비수도권의 AI 센터를 평가 대상이 아닌 것으로 보는 평가 면제다. 면제 용량은 시행령이 정해야 알 수 있다.",
      mentions: ["비수도권", "평가 면제"],
    },
    {
      label: "수도권",
      title: "수도권에는 일괄처리가 남는다",
      subtitle: "계통영향평가 기한 150일",
      diagram: {
        nodes: [box("act", "AI 특별법", "2027년 3월", 0, 0), box("free", "비수도권", "평가 면제", 1, 1), box("one", "수도권", "일괄처리", 0, 1, "accent")],
        edges: [{ from: "act", to: "one" }, { from: "one", to: "free", dir: "none", dashed: true }],
        pulses: [{ from: "act", to: "one", kind: "request" }],
        highlight: ["one"],
      },
      takeaway: "**수도권**은 **일괄처리** 기한 안에 답을 받는다",
      narration: "수도권은 제18조 일괄처리로 계통영향평가 150일 같은 기한 안에 결과를 받는다. 3개월 통보와 어떻게 겹치는지는 아직 모른다.",
      mentions: ["수도권", "일괄처리"],
    },
  ],
};
