import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 절 머리 흐름 그림. case 절은 PaygLedgerViz가 절 첫 그림을 맡는다. */
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

export const OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "hi-payg-over",
  tag: "1절 첫 장부",
  question: "12가 48이 되는 길은?",
  scenes: [
    {
      label: "걷기",
      title: "100명이 12씩 낸다",
      subtitle: "설명용 가정",
      diagram: { nodes: [N("one", "임금", "100으로 둔다", 0, 0, "accent"), N("w", "노동자 100명", "12씩 낸다", 0, 1, "accent")], edges: [{ from: "one", to: "w" }], pulses: [{ from: "one", to: "w", kind: "payload" }], highlight: ["one", "w"] },
      takeaway: "**노동자 100명**의 보험료는 1,200이다",
      narration: "(가정) 노동자 100명이 임금 100에서 12%씩 낸다.",
      mentions: ["노동자 100명"],
    },
    {
      label: "모으기",
      title: "재원 1,200이 모인다",
      subtitle: "한 해의 재원",
      diagram: { nodes: [N("one", "임금", "100으로 둔다", 0, 0), N("w", "노동자 100명", "12씩 낸다", 0, 1), N("f", "그해 재원", "1,200", 1, 1, "accent")], edges: [{ from: "one", to: "w" }, { from: "w", to: "f" }], pulses: [{ from: "w", to: "f", kind: "payload" }], highlight: ["f"] },
      takeaway: "**그해 재원**은 1,200이다",
      narration: "낸 돈이 모여 그해 재원 1,200이 된다.",
      mentions: ["그해 재원", "1,200"],
    },
    {
      label: "나누기",
      title: "25명에게 48씩",
      subtitle: "임금 100의 48%",
      diagram: { nodes: [N("one", "임금", "100으로 둔다", 0, 0), N("w", "노동자 100명", "12씩 낸다", 0, 1), N("f", "그해 재원", "1,200", 1, 1), N("r", "은퇴자 25명", "48씩 받는다", 1, 2, "accent")], edges: [{ from: "one", to: "w" }, { from: "w", to: "f" }, { from: "f", to: "r" }], pulses: [{ from: "f", to: "r", kind: "payload" }], highlight: ["r"] },
      takeaway: "**은퇴자 25명**이 48씩 받는다",
      narration: "1,200을 은퇴자 25명에게 똑같이 나누면 한 사람 48이다.",
      mentions: ["은퇴자 25명"],
    },
  ],
};

export const BLACK_BOX_SPEC: ShortExplainerSpec = {
  id: "hi-payg-box",
  tag: "2절 입력",
  question: "장부에 무엇이 들어갈까?",
  scenes: [
    {
      label: "내는 쪽",
      title: "보험료율과 임금",
      subtitle: "걷는 돈",
      diagram: { nodes: [N("book", "연금 장부", "한 해 분", 0, 0, "accent"), N("in", "보험료", "율과 임금", 0, 1, "accent")], edges: [{ from: "book", to: "in" }], pulses: [{ from: "book", to: "in", kind: "payload" }], highlight: ["book", "in"] },
      takeaway: "**보험료**는 율과 임금에서 나온다",
      narration: "보험료는 보험료율과 가입자 임금, 고용률, 징수와 상한에 따라 달라진다.",
      mentions: ["보험료"],
    },
    {
      label: "받는 쪽",
      title: "수급자 수와 급여 규칙",
      subtitle: "주는 돈",
      diagram: { nodes: [N("book", "연금 장부", "한 해 분", 0, 0), N("in", "보험료", "율과 임금", 0, 1), N("out", "급여", "수와 규칙", 1, 1, "accent")], edges: [{ from: "book", to: "in" }, { from: "in", to: "out" }], pulses: [{ from: "in", to: "out", kind: "payload" }], highlight: ["out"] },
      takeaway: "**급여**는 수급자 수와 규칙이 정한다",
      narration: "급여는 가입기간과 과거 소득, 최저보장, 연동 규칙으로 정해지고 수급자 수만큼 나간다.",
      mentions: ["급여"],
    },
    {
      label: "메우기",
      title: "모자라면 이전과 기금",
      subtitle: "별도 장부",
      diagram: { nodes: [N("book", "연금 장부", "한 해 분", 0, 0), N("in", "보험료", "율과 임금", 0, 1), N("out", "급여", "수와 규칙", 1, 1), N("gov", "정부 이전", "기금도 함께", 1, 2, "accent")], edges: [{ from: "book", to: "in" }, { from: "in", to: "out" }, { from: "out", to: "gov", dir: "none" as const }], highlight: ["gov"] },
      takeaway: "**정부 이전**의 부담은 따로 적는다",
      narration: "정부 이전이나 적립기금으로 부족을 메우면 세금과 자산 위험을 별도 장부에 남긴다.",
      mentions: ["정부 이전"],
    },
  ],
};

export const PICTURE_SPEC: ShortExplainerSpec = {
  id: "hi-payg-pic",
  tag: "4절 역사",
  question: "노후를 누가 맡았을까?",
  scenes: [
    {
      label: "산업화 전",
      title: "가족과 토지가 맡았다",
      subtitle: "산업화 전",
      diagram: { nodes: [N("age", "노후 생활", "누가 맡나", 0, 0, "accent"), N("fam", "가족·토지", "길드와 구제", 0, 1, "accent")], edges: [{ from: "age", to: "fam" }], pulses: [{ from: "age", to: "fam", kind: "payload" }], highlight: ["age", "fam"] },
      takeaway: "**가족·토지**가 노후를 나눠 맡았다",
      narration: "산업화 전에는 가족·토지와 길드, 빈민구제가 노후 생활을 나눠 맡았다.",
      mentions: ["가족·토지"],
    },
    {
      label: "사회보험",
      title: "1889년 독일의 노령 보험",
      subtitle: "19세기",
      diagram: { nodes: [N("age", "노후 생활", "누가 맡나", 0, 0), N("fam", "가족·토지", "길드와 구제", 0, 1), N("ins", "사회보험", "1889년 독일", 1, 1, "accent")], edges: [{ from: "age", to: "fam" }, { from: "fam", to: "ins" }], pulses: [{ from: "fam", to: "ins", kind: "payload" }], highlight: ["ins"] },
      takeaway: "**사회보험**은 보험료를 국가 급여에 연결했다",
      narration: "19세기 사회보험이 고용 기록과 보험료를 국가 급여에 연결했고, 독일은 1889년 노령 사회보험을 도입했다.",
      mentions: ["사회보험", "1889년"],
    },
    {
      label: "확대와 조정",
      title: "넓힌 뒤에 고치기 시작했다",
      subtitle: "전후와 고령화",
      diagram: { nodes: [N("age", "노후 생활", "누가 맡나", 0, 0), N("fam", "가족·토지", "길드와 구제", 0, 1), N("ins", "사회보험", "1889년 독일", 1, 1), N("wide", "전후 확대", "최저보장", 1, 2, "accent"), N("adj", "규칙 조정", "연령·연동", 0, 2, "accent")], edges: [{ from: "age", to: "fam" }, { from: "fam", to: "ins" }, { from: "ins", to: "wide" }, { from: "wide", to: "adj" }], pulses: [{ from: "ins", to: "wide", kind: "payload" }], highlight: ["wide", "adj"] },
      takeaway: "**전후 확대** 뒤에 **규칙 조정**이 이어졌다",
      narration: "전후 확대로 적용 인구와 최저보장이 넓어졌고, 고령화가 커지자 여러 나라가 규칙 조정에 나섰다.",
      mentions: ["전후 확대", "규칙 조정"],
    },
  ],
};

export const NEED_SPEC: ShortExplainerSpec = {
  id: "hi-payg-need",
  tag: "5절 충분성",
  question: "수지만 맞으면 될까?",
  scenes: [
    {
      label: "손보기",
      title: "보험료를 올리거나 급여를 줄인다",
      subtitle: "단기 수지",
      diagram: { nodes: [N("bal", "재정 장부", "한 해 수지", 0, 0, "accent"), N("fix", "수지 맞추기", "올리거나 줄임", 0, 1, "accent")], edges: [{ from: "bal", to: "fix" }], pulses: [{ from: "bal", to: "fix", kind: "payload" }], highlight: ["bal", "fix"] },
      takeaway: "**수지 맞추기**는 단기에는 될 수 있다",
      narration: "보험료를 올리거나 급여를 줄이면 단기에는 수지를 맞출 수 있다.",
      mentions: ["수지 맞추기"],
    },
    {
      label: "빈틈",
      title: "가입기간이 짧은 사람이 있다",
      subtitle: "저임금·돌봄 공백",
      diagram: { nodes: [N("bal", "재정 장부", "한 해 수지", 0, 0), N("fix", "수지 맞추기", "올리거나 줄임", 0, 1), N("short", "짧은 가입", "빈곤 위험", 1, 1, "accent")], edges: [{ from: "bal", to: "fix" }, { from: "fix", to: "short" }], pulses: [{ from: "fix", to: "short", kind: "payload" }], highlight: ["short"] },
      takeaway: "**짧은 가입**은 노후 빈곤 위험을 키운다",
      narration: "저임금이나 돌봄 공백 탓에 가입 기간이 짧은 데 그친 사람은 빈곤 위험이 커진다.",
      mentions: ["짧은 가입"],
    },
    {
      label: "확인",
      title: "분위별 급여까지 본다",
      subtitle: "함께 볼 것",
      diagram: { nodes: [N("bal", "재정 장부", "한 해 수지", 0, 0), N("fix", "수지 맞추기", "올리거나 줄임", 0, 1), N("short", "짧은 가입", "빈곤 위험", 1, 1), N("check", "함께 확인", "고용·건강·성별", 1, 2, "accent")], edges: [{ from: "bal", to: "fix" }, { from: "fix", to: "short" }, { from: "short", to: "check", dir: "none" as const }], highlight: ["check"] },
      takeaway: "**함께 확인**할 것은 재정 장부만이 아니다",
      narration: "고용·건강·성별·소득분위별 급여를 함께 확인해야 한다.",
      mentions: ["함께 확인"],
    },
  ],
};

export const NAMES_SPEC: ShortExplainerSpec = {
  id: "hi-payg-name",
  tag: "6절 용어",
  question: "세 말은 무엇을 가리킬까?",
  scenes: [
    {
      label: "부과방식",
      title: "지금 걷어 지금 준다",
      subtitle: "첫째 이름",
      diagram: { nodes: [N("pen", "연금 제도", "이름 셋", 0, 0, "accent"), N("a", "부과방식", "걷어서 지급", 0, 1, "accent")], edges: [{ from: "pen", to: "a", dir: "none" as const }], highlight: ["pen", "a"] },
      takeaway: "**부과방식**은 현재 걷어 현재 지급한다",
      narration: "부과방식은 현재 가입자의 보험료와 세금으로 현재 급여를 지급한다.",
      mentions: ["부과방식"],
    },
    {
      label: "대체율",
      title: "소득의 얼마를 대신할까",
      subtitle: "둘째 이름",
      diagram: { nodes: [N("pen", "연금 제도", "이름 셋", 0, 0), N("a", "부과방식", "걷어서 지급", 0, 1), N("b", "대체율", "48÷100=48%", 1, 1, "accent")], edges: [{ from: "pen", to: "a", dir: "none" as const }, { from: "a", to: "b", dir: "none" as const }], highlight: ["b"] },
      takeaway: "**대체율**은 이 사례에서 48%다",
      narration: "대체율은 급여가 소득의 얼마를 대신하는지다. 임금 100에 급여 48이면 48%다.",
      mentions: ["대체율", "48%"],
    },
    {
      label: "자동조정",
      title: "식으로 정해 둔다",
      subtitle: "셋째 이름",
      diagram: { nodes: [N("pen", "연금 제도", "이름 셋", 0, 0), N("a", "부과방식", "걷어서 지급", 0, 1), N("b", "대체율", "48÷100=48%", 1, 1), N("c", "자동조정장치", "정한 식", 1, 2, "accent")], edges: [{ from: "pen", to: "a", dir: "none" as const }, { from: "a", to: "b", dir: "none" as const }, { from: "b", to: "c", dir: "none" as const }], highlight: ["c"] },
      takeaway: "**자동조정장치**도 정치 선택을 없애지는 않는다",
      narration: "자동조정장치는 지표가 바뀌면 미리 정한 식으로 보험료·급여·연령을 고친다.",
      mentions: ["자동조정장치"],
    },
  ],
};

export const MECHANISM_SPEC: ShortExplainerSpec = {
  id: "hi-payg-mech",
  tag: "7절 돈과 기록",
  question: "12는 어디로 갈까?",
  scenes: [
    {
      label: "신고",
      title: "임금과 가입기간을 신고한다",
      subtitle: "고용주와 노동자",
      diagram: { nodes: [N("emp", "고용주", "임금 신고", 0, 0, "accent"), N("pay", "월급", "보험료 12", 0, 1, "accent")], edges: [{ from: "emp", to: "pay" }], pulses: [{ from: "emp", to: "pay", kind: "payload" }], highlight: ["emp", "pay"] },
      takeaway: "**월급**에서 보험료가 빠진다",
      narration: "고용주가 임금과 가입기간을 신고하고, 월급에서 보험료가 빠진다.",
      mentions: ["월급"],
    },
    {
      label: "지급",
      title: "급여를 주고 권리를 적는다",
      subtitle: "연금기관",
      diagram: { nodes: [N("emp", "고용주", "임금 신고", 0, 0), N("pay", "월급", "보험료 12", 0, 1), N("off", "연금기관", "지급과 기록", 1, 1, "accent")], edges: [{ from: "emp", to: "pay" }, { from: "pay", to: "off" }], pulses: [{ from: "pay", to: "off", kind: "payload" }], highlight: ["off"] },
      takeaway: "**연금기관**은 지급하면서 권리를 적는다",
      narration: "연금기관은 현재 급여를 지급하고 개인별 가입 기록과 미래 권리를 갱신한다.",
      mentions: ["연금기관"],
    },
    {
      label: "다시 계산",
      title: "어긋나면 전망을 고친다",
      subtitle: "장기 전망",
      diagram: { nodes: [N("emp", "고용주", "임금 신고", 0, 0), N("pay", "월급", "보험료 12", 0, 1), N("off", "연금기관", "지급과 기록", 1, 1), N("re", "전망 재계산", "수단을 고름", 1, 2, "accent")], edges: [{ from: "emp", to: "pay" }, { from: "pay", to: "off" }, { from: "off", to: "re" }], pulses: [{ from: "off", to: "re", kind: "payload" }], highlight: ["re"] },
      takeaway: "**전망 재계산** 뒤에 어느 수단을 쓸지 정한다",
      narration: "임금·고용·출생이 예상과 어긋나면 전망을 다시 계산하고 보험료율, 급여식, 연령 가운데 조정할 것을 정한다.",
      mentions: ["전망 재계산"],
    },
  ],
};

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "hi-payg-src",
  tag: "8절 OECD",
  question: "52.0%는 누구의 값일까?",
  scenes: [
    {
      label: "기준",
      title: "누구를 놓고 계산했나",
      subtitle: "OECD의 가정",
      diagram: { nodes: [N("goal", "총대체율", "의무연금", 0, 0, "accent"), N("who", "완전 경력", "평균임금", 0, 1, "accent")], edges: [{ from: "goal", to: "who" }], pulses: [{ from: "goal", to: "who", kind: "payload" }], highlight: ["goal", "who"] },
      takeaway: "**완전 경력**의 평균임금 노동자를 놓는다",
      narration: "22세부터 정상 은퇴연령까지 완전 경력인 평균임금 노동자를 기준으로 삼는다.",
      mentions: ["완전 경력"],
    },
    {
      label: "값",
      title: "2025년 보고서의 평균",
      subtitle: "미래 총대체율",
      diagram: { nodes: [N("goal", "총대체율", "의무연금", 0, 0), N("who", "완전 경력", "평균임금", 0, 1), N("avg", "OECD 평균", "남 52.0%", 1, 1, "accent")], edges: [{ from: "goal", to: "who" }, { from: "who", to: "avg" }], pulses: [{ from: "who", to: "avg", kind: "payload" }], highlight: ["avg"] },
      takeaway: "**OECD 평균**은 남성 52.0%, 여성 51.4%다",
      narration: "OECD 평균은 남성 52.0%, 여성 51.4%이고 나라별 차이가 크다.",
      mentions: ["OECD 평균", "52.0%"],
    },
    {
      label: "구분",
      title: "본문의 48%와는 다르다",
      subtitle: "비교의 조건",
      diagram: { nodes: [N("goal", "총대체율", "의무연금", 0, 0), N("who", "완전 경력", "평균임금", 0, 1), N("avg", "OECD 평균", "남 52.0%", 1, 1), N("ours", "본문 48%", "설명용 가정", 1, 2, "accent")], edges: [{ from: "goal", to: "who" }, { from: "who", to: "avg" }, { from: "avg", to: "ours", dir: "none" as const }], highlight: ["ours"] },
      takeaway: "**본문 48%**는 OECD의 통계가 아니다",
      narration: "본문 48%는 설명용 가정에서 나온 수다. 가정을 맞춰야 견줄 수 있다.",
      mentions: ["본문 48%"],
    },
  ],
};

export const COMPARISON_SPEC: ShortExplainerSpec = {
  id: "hi-payg-cmp",
  tag: "9절 자동조정",
  question: "비율이 나빠지면?",
  scenes: [
    {
      label: "비율",
      title: "수급자 대비 가입자",
      subtitle: "지표",
      diagram: { nodes: [N("adj", "자동조정", "지표로 고침", 0, 0, "accent"), N("ratio", "인원 비율", "80 대 32", 0, 1, "accent")], edges: [{ from: "adj", to: "ratio" }], pulses: [{ from: "adj", to: "ratio", kind: "payload" }], highlight: ["adj", "ratio"] },
      takeaway: "**인원 비율**이 제도의 입력이 된다",
      narration: "(가정) 가입자 80명과 수급자 32명의 인원 비율이 입력이다.",
      mentions: ["인원 비율"],
    },
    {
      label: "식",
      title: "비율에서 보험료율이 나온다",
      subtitle: "순수 부과식",
      diagram: { nodes: [N("adj", "자동조정", "지표로 고침", 0, 0), N("ratio", "인원 비율", "80 대 32", 0, 1), N("eq", "항등식", "19.2%", 1, 1, "accent")], edges: [{ from: "adj", to: "ratio" }, { from: "ratio", to: "eq" }], pulses: [{ from: "ratio", to: "eq", kind: "payload" }], highlight: ["eq"] },
      takeaway: "**항등식**에 넣으면 19.2%다",
      narration: "48% × 32 ÷ 80이라는 항등식의 값은 19.2%다.",
      mentions: ["항등식", "19.2%"],
    },
    {
      label: "연결",
      title: "급여 쪽을 움직이는 설계도 있다",
      subtitle: "독일의 계수",
      diagram: { nodes: [N("adj", "자동조정", "지표로 고침", 0, 0), N("ratio", "인원 비율", "80 대 32", 0, 1), N("eq", "항등식", "19.2%", 1, 1), N("link", "급여 연동", "임금 반영 낮춤", 1, 2, "accent")], edges: [{ from: "adj", to: "ratio" }, { from: "ratio", to: "eq" }, { from: "eq", to: "link", dir: "none" as const }], highlight: ["link"] },
      takeaway: "독일은 **급여 연동**의 임금 반영을 낮춘다",
      narration: "독일의 지속가능성 계수는 비율이 나빠지면 급여 연동에서 임금 상승 반영을 낮춘다.",
      mentions: ["급여 연동"],
    },
  ],
};

export const LIMITS_SPEC: ShortExplainerSpec = {
  id: "hi-payg-lim",
  tag: "10절 경계",
  question: "노인 수만 보면 될까?",
  scenes: [
    {
      label: "인구",
      title: "보이는 것은 사람 수",
      subtitle: "한 가지 숫자",
      diagram: { nodes: [N("ask", "파산 시점", "묻는 것", 0, 0, "accent"), N("old", "노인 수", "늘어난다", 0, 1, "accent")], edges: [{ from: "ask", to: "old", dir: "none" as const }], highlight: ["ask", "old"] },
      takeaway: "**노인 수**는 한 가지 입력일 뿐이다",
      narration: "노인 수가 늘었다는 기록만으로는 파산 시점을 말할 수 없다.",
      mentions: ["노인 수"],
    },
    {
      label: "바탕",
      title: "보험료를 매길 바탕도 바뀐다",
      subtitle: "고용과 임금",
      diagram: { nodes: [N("ask", "파산 시점", "묻는 것", 0, 0), N("old", "노인 수", "늘어난다", 0, 1), N("base", "보험료 바탕", "고용·임금", 1, 1, "accent")], edges: [{ from: "ask", to: "old", dir: "none" as const }, { from: "old", to: "base", dir: "none" as const }], highlight: ["base"] },
      takeaway: "**보험료 바탕**은 고용과 임금에 달렸다",
      narration: "이주, 고용, 생산성과 실질임금, 징수율이 보험료 바탕을 바꾼다.",
      mentions: ["보험료 바탕"],
    },
    {
      label: "추계",
      title: "공식 추계로 확인한다",
      subtitle: "실제 개혁",
      diagram: { nodes: [N("ask", "파산 시점", "묻는 것", 0, 0), N("old", "노인 수", "늘어난다", 0, 1), N("base", "보험료 바탕", "고용·임금", 1, 1), N("est", "공식 추계", "순부담·빈곤율", 1, 2, "accent")], edges: [{ from: "ask", to: "old", dir: "none" as const }, { from: "old", to: "base", dir: "none" as const }, { from: "base", to: "est", dir: "none" as const }], highlight: ["est"] },
      takeaway: "실제 판단은 **공식 추계**가 필요하다",
      narration: "세대별 순부담과 빈곤율, 재정, 전환기간을 공식 추계로 확인해야 한다.",
      mentions: ["공식 추계"],
    },
  ],
};
