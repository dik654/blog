import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 관측과 온콜 글의 절 머리 그림. 3절과 6절은 기존 Viz(CardinalityViz, NightTimelineViz)가 절 머리를 맡는다.
 * 숫자는 모두 본문에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const E = (from: string, to: string, dashed = false): ShortEdge => ({ from, to, dashed });

const app = (tone: Tone = "muted") => N("app", "Slack 서비스", "장애", C[0], R[0], tone);
const eye = (tone: Tone = "muted") => N("eye", "대시보드", "함께 내려감", C[1], R[0], tone);
const out = (tone: Tone = "muted") => N("out", "바깥 감시", "먼저 울림", C[0], R[1], tone);
const way = (tone: Tone = "muted") => N("way", "조사 접속", "회수되어 끊김", C[1], R[1], tone);

export const OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "oncall-overview",
  tag: "1절",
  question: "눈이 먼저 꺼지면?",
  scenes: [
    {
      label: "울림",
      title: "먼저 울린 것은 바깥의 감시였다",
      subtitle: "2021년 1월 4일",
      diagram: { nodes: [app("warn"), out("accent")], edges: [E("app", "out")], pulses: [{ from: "app", to: "out", kind: "request" }] },
      takeaway: "**바깥 감시**가 먼저 **Slack 서비스**의 이상을 알렸다",
      narration: "Slack 서비스에 문제가 생기자 회사의 바깥 감시가 먼저 울렸다.",
      mentions: ["Slack 서비스", "바깥 감시"],
    },
    {
      label: "화면",
      title: "원인을 볼 화면도 함께 내려갔다",
      subtitle: "대시보드와 알림 서비스",
      diagram: { nodes: [app("warn"), out(), eye("warn")], edges: [E("app", "out"), E("app", "eye")] },
      takeaway: "**대시보드**까지 **함께 내려감**",
      narration: "곧이어 대시보드와 알림 서비스가 함께 내려갔고, 새로 띄우는 시도도 실패했다.",
      mentions: ["대시보드", "함께 내려"],
    },
    {
      label: "접속",
      title: "조사하던 길도 끊겼다",
      subtitle: "자동 축소가 서버를 회수",
      diagram: { nodes: [app("warn"), out(), eye("warn"), way("warn")], edges: [E("app", "out"), E("app", "eye"), E("eye", "way")] },
      takeaway: "**조사 접속**이 끊기자 자동 축소부터 껐다",
      narration: "트래픽이 줄었다고 본 자동 축소가 서버를 회수해 조사 접속이 끊겼고, 끈 뒤에야 조사를 이어 갔다.",
      mentions: ["조사 접속"],
    },
  ],
};

const emit = (tone: Tone = "muted") => N("emit", "① 숫자 내기", "서비스", C[0], R[0], tone);
const keep = (tone: Tone = "muted") => N("keep", "② 저장소", "시간 순서", C[1], R[1], tone);
const judge = (tone: Tone = "muted") => N("judge", "③ 규칙 판정", "울릴지 정함", C[1], R[2], tone);
const send = (tone: Tone = "muted") => N("send", "④ 거름", "묶고 걸러", C[0], R[2], tone);
const page = (tone: Tone = "muted") => N("page", "⑤ 호출", "그 주 담당자", C[0], R[3], tone);
const lead = (tone: Tone = "muted") => N("lead", "⑥ 지휘", "선언하고 모음", C[1], R[3], tone);

export const BLACKBOX_SHORT: ShortExplainerSpec = {
  id: "oncall-blackbox",
  tag: "2절",
  question: "알림은 어디를 거칠까?",
  scenes: [
    {
      label: "모으기",
      title: "서비스가 낸 숫자를 모아 둔다",
      subtitle: "①과 ②",
      diagram: { nodes: [emit("accent"), keep("accent")], edges: [E("emit", "keep")], pulses: [{ from: "emit", to: "keep", kind: "payload" }] },
      takeaway: "**① 숫자 내기** 다음은 **② 저장소**다",
      narration: "① 숫자 내기에서 요청 수와 오류 수가 나오고, ② 저장소가 시간 순서로 모은다.",
      mentions: ["① 숫자 내기", "② 저장소"],
    },
    {
      label: "판정",
      title: "규칙을 넘으면 울림이 생긴다",
      subtitle: "③과 ④",
      diagram: { nodes: [emit(), keep(), judge("accent"), send("accent")], edges: [E("emit", "keep"), E("keep", "judge"), E("judge", "send")], pulses: [{ from: "judge", to: "send", kind: "request" }] },
      takeaway: "**③ 규칙 판정**의 울림을 **④ 거름**이 줄인다",
      narration: "③ 규칙 판정에서 울림이 생기면 ④ 거름이 같은 것끼리 묶고 걸러 보낸다.",
      mentions: ["③ 규칙 판정", "④ 거름"],
    },
    {
      label: "사람",
      title: "전화를 받은 사람이 사람을 모은다",
      subtitle: "⑤와 ⑥",
      diagram: { nodes: [emit(), keep(), judge(), send(), page("accent"), lead("accent")], edges: [E("emit", "keep"), E("keep", "judge"), E("judge", "send"), E("send", "page"), E("page", "lead")], pulses: [{ from: "page", to: "lead", kind: "request" }] },
      takeaway: "**⑤ 호출**이 **⑥ 지휘**로 이어진다",
      narration: "⑤ 호출을 받은 담당자가 장애를 선언하면 ⑥ 지휘가 선다.",
      mentions: ["⑤ 호출", "⑥ 지휘"],
    },
    {
      label: "두 고장",
      title: "너무 많아도, 조용해도 망가진다",
      subtitle: "②나 ④가 죽으면 침묵",
      diagram: { nodes: [emit(), keep("warn"), judge(), send("warn"), page(), lead()], edges: [E("emit", "keep"), E("keep", "judge"), E("judge", "send"), E("send", "page"), E("page", "lead")] },
      takeaway: "**② 저장소**가 죽은 밤은 평온한 밤처럼 보인다",
      narration: "울림이 너무 많으면 무시되고, ② 저장소나 ④ 거름이 죽으면 아예 오지 않는다.",
      mentions: ["② 저장소", "④ 거름"],
    },
  ],
};

const alert = (tone: Tone = "muted") => N("alert", "알림", "규칙이 냄", C[0], R[0], tone);
const wake = (tone: Tone = "muted") => N("wake", "깨운다", "즉시 조치", C[1], R[0], tone);
const later = (tone: Tone = "muted") => N("later", "기다린다", "시간·티켓", C[1], R[1], tone);
const sev = (tone: Tone = "muted") => N("sev", "등급", "몇 명 부를지", C[0], R[1], tone);
const dead = (tone: Tone = "muted") => N("dead", "저장소 죽음", "알림 0건", C[0], R[2], tone);
const guard = (tone: Tone = "muted") => N("guard", "바깥 감시자", "신호를 셈", C[1], R[2], tone);

export const WHY_TWO_SHORT: ShortExplainerSpec = {
  id: "oncall-why-two",
  tag: "4절",
  question: "왜 둘로 나눌까?",
  scenes: [
    {
      label: "나누기",
      title: "깨울 것과 기다릴 것을 가른다",
      subtitle: "지금 조치할 수 있는가",
      diagram: { nodes: [alert(), wake("accent"), later("accent")], edges: [E("alert", "wake"), E("wake", "later")], pulses: [{ from: "alert", to: "wake", kind: "request" }] },
      takeaway: "**즉시 조치**할 것만 **깨운다**",
      narration: "알림 가운데 즉시 조치할 수 있는 것만 깨운다. 나머지는 업무 시간이나 티켓으로 기다린다.",
      mentions: ["알림", "즉시 조치", "깨운다", "티켓"],
    },
    {
      label: "등급",
      title: "깨운 다음에는 몇 명을 부를지 정한다",
      subtitle: "애매하면 높게",
      diagram: { nodes: [alert(), wake(), later(), sev("accent")], edges: [E("alert", "wake"), E("wake", "later"), E("alert", "sev")] },
      takeaway: "**등급**은 **몇 명 부를지** 정하는 스위치다",
      narration: "장애 중에 등급을 오래 따지지 않는다. 몇 명 부를지 정하는 것이 목적이라 애매하면 높게 잡는다.",
      mentions: ["등급", "몇 명 부를지"],
    },
    {
      label: "바깥",
      title: "알림 0건은 바깥에서 알아챈다",
      subtitle: "감시자를 감시 대상 밖에",
      diagram: { nodes: [alert(), wake(), later(), sev(), dead("warn"), guard("accent")], edges: [E("alert", "wake"), E("wake", "later"), E("alert", "sev"), E("dead", "guard", true)], pulses: [{ from: "dead", to: "guard", kind: "request" }] },
      takeaway: "**저장소 죽음**의 침묵은 **바깥 감시자**가 알아챈다",
      narration: "저장소 죽음 뒤에는 알림 0건만 남는다. 늘 오던 신호가 끊긴 것을 바깥 감시자가 세어 사람을 깨운다.",
      mentions: ["저장소 죽음", "알림 0건", "바깥 감시자"],
    },
  ],
};

const prom = (tone: Tone = "muted") => N("prom", "Prometheus", "저장·카디널리티", C[0], R[0], tone);
const am = (tone: Tone = "muted") => N("am", "Alertmanager", "묶기·억제·묵음", C[1], R[1], tone);
const dog = (tone: Tone = "muted") => N("dog", "Watchdog", "데드맨 스위치", C[0], R[1], tone);
const pager = (tone: Tone = "muted") => N("pager", "호출 서비스", "다음 사람에게", C[1], R[0], tone);
const commander = (tone: Tone = "muted") => N("ic", "IC", "지휘만 한다", C[1], R[2], tone);
const metric = (tone: Tone = "muted") => N("mttm", "MTTM·DTTM", "경보 길이", C[0], R[2], tone);

export const NAMES_SHORT: ShortExplainerSpec = {
  id: "oncall-names",
  tag: "5절",
  question: "칸의 이름은 뭘까?",
  scenes: [
    {
      label: "저장",
      title: "모으는 곳과 거르는 곳의 이름",
      subtitle: "저장소와 전달기",
      diagram: { nodes: [prom("accent"), am("accent")], edges: [E("prom", "am")], pulses: [{ from: "prom", to: "am", kind: "request" }] },
      takeaway: "**Prometheus**가 모으고 **Alertmanager**가 거른다",
      narration: "Prometheus는 시계열을 저장하고, Alertmanager는 울림을 묶고 억제하고 잠재운 뒤 보낸다.",
      mentions: ["Prometheus", "Alertmanager"],
    },
    {
      label: "감시",
      title: "침묵을 알리는 신호와 전화",
      subtitle: "Watchdog과 호출 서비스",
      diagram: { nodes: [prom(), am(), dog("accent"), pager("accent")], edges: [E("prom", "am"), E("am", "pager"), E("am", "dog")], pulses: [{ from: "am", to: "dog", kind: "request" }] },
      takeaway: "**Watchdog**이 끊기면 바깥에서 깨운다",
      narration: "항상 울리는 Watchdog이 끊기면 바깥이 알아챈다. 호출 서비스는 응답이 없으면 다음 사람에게 넘긴다.",
      mentions: ["Watchdog", "호출 서비스", "다음 사람에게"],
    },
    {
      label: "지휘",
      title: "지휘하는 사람과 경보를 재는 지표",
      subtitle: "IC, MTTM, DTTM",
      diagram: { nodes: [prom(), am(), dog(), pager(), commander("accent"), metric("accent")], edges: [E("prom", "am"), E("am", "pager"), E("am", "dog"), E("am", "ic"), E("ic", "mttm")] },
      takeaway: "**IC**는 고치지 않고, **MTTM·DTTM**은 경보를 잰다",
      narration: "IC는 직접 고치지 않고 지휘한다. MTTM·DTTM은 경보가 켜져 있던 길이를 두 가지로 잰다.",
      mentions: ["IC", "MTTM·DTTM"],
    },
  ],
};

const label = (tone: Tone = "muted") => N("label", "라벨 문서", "조합마다 시계열", C[0], R[0], tone);
const book = (tone: Tone = "muted") => N("book", "Watchdog 런북", "항상 울려야 함", C[1], R[1], tone);
const mttm = (tone: Tone = "muted") => N("mttm", "네이버 2023", "10분 이상 경보", C[0], R[1], tone);
const base = (tone: Tone = "muted") => N("base", "네이버 2024", "지난 5주 중앙값", C[1], R[0], tone);
const tool = (tone: Tone = "muted") => N("tool", "도구 문서", "정해 준 규칙", C[0], R[2], tone);
const team = (tone: Tone = "muted") => N("team", "운영 팀", "재서 정한 값", C[1], R[2], tone);

export const SOURCE_SHORT: ShortExplainerSpec = {
  id: "oncall-source",
  tag: "7절",
  question: "원문에서 어디까지 확인할 수 있을까?",
  scenes: [
    {
      label: "도구",
      title: "라벨과 항상 울리는 신호",
      subtitle: "도구 문서 두 줄",
      diagram: { nodes: [label("accent"), book("accent")] },
      takeaway: "**라벨 문서**와 **Watchdog 런북**은 규칙을 말한다",
      narration: "라벨 문서는 조합마다 시계열이 생긴다고 하고, Watchdog 런북은 알림이 항상 울려야 한다고 적는다.",
      mentions: ["라벨 문서", "Watchdog 런북"],
    },
    {
      label: "기록",
      title: "경보를 세는 법과 평소의 기준",
      subtitle: "운영 기록 두 줄",
      diagram: { nodes: [label(), book(), mttm("accent"), base("accent")] },
      takeaway: "**10분 이상 경보**와 **지난 5주 중앙값**은 팀의 선택이다",
      narration: "네이버 2023은 10분 이상 경보로 대표값을 냈고, 네이버 2024는 지난 5주 중앙값과 견준다.",
      mentions: ["10분 이상 경보", "지난 5주 중앙값", "네이버 2023", "네이버 2024"],
    },
    {
      label: "경계",
      title: "정해 준 것과 재서 정한 것",
      subtitle: "남의 숫자와 내 숫자",
      diagram: { nodes: [label(), book(), mttm(), base(), tool("accent"), team("accent")], edges: [E("label", "mttm", true), E("book", "base", true), E("mttm", "tool"), E("book", "team")] },
      takeaway: "**운영 팀**이 **재서 정한 값**은 설정으로 지킨다",
      narration: "도구 문서가 정해 준 규칙과 달리, 운영 팀이 재서 정한 값은 매일의 설정으로만 지켜진다.",
      mentions: ["도구 문서", "운영 팀", "재서 정한 값"],
    },
  ],
};

const rule = (tone: Tone = "muted") => N("rule", "자기 감시", "줄 수 추세", C[0], R[0], tone);
const call = (tone: Tone = "muted") => N("call", "호출·티켓", "4시간 · 4일", C[1], R[1], tone);
const log = (tone: Tone = "muted") => N("log", "장애 기록", "증상→재발 방지", C[0], R[1], tone);
const shift = (tone: Tone = "muted") => N("shift", "교대 점검", "호출·접속 확인", C[1], R[0], tone);
const cost = (tone: Tone = "muted") => N("cost", "기준선·청구", "평소와 비교", C[0], R[2], tone);
const tidy = (tone: Tone = "muted") => N("tidy", "알림 정리", "1주 시험", C[1], R[2], tone);

export const OPERATIONS_SHORT: ShortExplainerSpec = {
  id: "oncall-operate",
  tag: "8절",
  question: "매일 무엇을 지킬까?",
  scenes: [
    {
      label: "자기 감시",
      title: "저장소가 자기 줄 수를 본다",
      subtitle: "(가정) 추세로 호출과 티켓",
      diagram: { nodes: [rule("accent"), call("accent")], edges: [E("rule", "call")], pulses: [{ from: "rule", to: "call", kind: "request" }] },
      takeaway: "**줄 수 추세**가 **호출·티켓**을 가른다",
      narration: "줄 수 추세로 4시간 안에 메모리가 바닥나면 호출, 4일 안이면 티켓이다. 호출·티켓이 여기서 갈린다.",
      mentions: ["줄 수 추세", "호출·티켓"],
    },
    {
      label: "기록",
      title: "장애를 적고 교대를 점검한다",
      subtitle: "깨는 길이 막히지 않았는지",
      diagram: { nodes: [rule(), call(), log("accent"), shift("accent")], edges: [E("rule", "call"), E("rule", "log"), E("call", "shift")] },
      takeaway: "**장애 기록**과 **교대 점검**으로 빈틈을 막는다",
      narration: "장애 기록은 증상에서 재발 방지까지 잇고, 교대 점검은 호출 전화와 접속 경로를 미리 확인한다.",
      mentions: ["장애 기록", "교대 점검"],
    },
    {
      label: "평소",
      title: "평소의 모양, 청구서, 알림 정리",
      subtitle: "정기적으로 다시 본다",
      diagram: { nodes: [rule(), call(), log(), shift(), cost("accent"), tidy("accent")], edges: [E("rule", "call"), E("rule", "log"), E("call", "shift"), E("log", "cost"), E("call", "tidy")] },
      takeaway: "**알림 정리**는 새 알림의 **1주 시험**부터다",
      narration: "기준선·청구는 평소와 비교해 보고, 알림 정리에서는 새 알림을 1주 시험한 뒤에 호출에 잇는다.",
      mentions: ["기준선·청구", "알림 정리", "1주 시험"],
    },
  ],
};

const wait = (tone: Tone = "muted") => N("wait", "온콜 대기", "5분 응답", C[0], R[0], tone);
const law = (tone: Tone = "muted") => N("law", "법원의 눈", "얼마나 묶였나", C[1], R[1], tone);
const one = (tone: Tone = "muted") => N("one", "원격 지원", "1시간: 불인정", C[0], R[1], tone);
const two = (tone: Tone = "muted") => N("two", "출동 대기", "일부 인정", C[1], R[0], tone);
const next = (tone: Tone = "muted") => N("next", "다음 날", "반차 규칙", C[0], R[2], tone);
const bound = (tone: Tone = "muted") => N("bound", "숫자의 경계", "가정과 1심", C[1], R[2], tone);

export const LIMITS_SHORT: ShortExplainerSpec = {
  id: "oncall-limits",
  tag: "9절",
  question: "대기는 일한 시간?",
  scenes: [
    {
      label: "대기",
      title: "응답 시한이 생활 반경을 정한다",
      subtitle: "법원은 실제 구속을 본다",
      diagram: { nodes: [wait("warn"), law("accent")], edges: [E("wait", "law")], pulses: [{ from: "wait", to: "law", kind: "request" }] },
      takeaway: "**온콜 대기**는 **얼마나 묶였나**로 따진다",
      narration: "온콜 대기가 근로시간인지는 이름이 아니라 실제로 얼마나 묶였나에 달렸다.",
      mentions: ["온콜 대기", "얼마나 묶였나"],
    },
    {
      label: "두 판결",
      title: "묶인 정도에 따라 갈렸다",
      subtitle: "하급심 두 건, 보도로 확인",
      diagram: { nodes: [wait(), law(), one("accent"), two("accent")], edges: [E("wait", "law"), E("law", "two"), E("wait", "one")] },
      takeaway: "**원격 지원**은 불인정, **출동 대기**는 일부 인정",
      narration: "원격 지원 대기는 불인정됐다. 출동 대기는 소정근로시간 중의 자택 대기와 이동만 일부 인정됐다.",
      mentions: ["원격 지원", "출동 대기", "일부 인정"],
    },
    {
      label: "경계",
      title: "다음 날의 근무 규칙과 적용 범위",
      subtitle: "(가정)과 1심을 함께 본다",
      diagram: { nodes: [wait(), law(), one(), two(), next("accent"), bound("warn")], edges: [E("wait", "law"), E("law", "two"), E("wait", "one"), E("one", "next"), E("law", "bound")] },
      takeaway: "**다음 날** 규칙은 미리, **숫자의 경계**는 분명히",
      narration: "밤에 깬 다음 날 규칙은 미리 정한다. 숫자의 경계는 가정과 1심 판단까지 함께 적어 둔다.",
      mentions: ["다음 날", "숫자의 경계", "1심"],
    },
  ],
};

const q1 = (tone: Tone = "muted") => N("q1", "라벨 바꾸기", "값 4개", C[0], R[0], tone);
const a1 = (tone: Tone = "muted") => N("a1", "시계열 수", "3·7절", C[1], R[1], tone);
const q2 = (tone: Tone = "muted") => N("q2", "감시자 위치", "같은 계정", C[0], R[2], tone);
const a2 = (tone: Tone = "muted") => N("a2", "알아채는 때", "4·6절", C[1], R[2], tone);
const q3 = (tone: Tone = "muted") => N("q3", "응답 시한", "5분→1시간", C[0], R[3], tone);
const a3 = (tone: Tone = "muted") => N("a3", "복구·법 판단", "6·9절", C[1], R[3], tone);

export const REVIEW_SHORT: ShortExplainerSpec = {
  id: "oncall-review",
  tag: "10절",
  question: "바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "라벨",
      title: "값이 4개뿐인 라벨을 더한다면",
      subtitle: "답은 3절과 7절",
      diagram: { nodes: [q1("accent"), a1()], edges: [E("q1", "a1")], pulses: [{ from: "q1", to: "a1", kind: "request" }] },
      takeaway: "**라벨 바꾸기**는 **시계열 수**를 다시 곱하는 문제다",
      narration: "라벨 바꾸기에서 값 4개를 더하면 시계열 수가 어떻게 되는지 먼저 맞혀 본다.",
      mentions: ["라벨 바꾸기", "시계열 수", "값 4개"],
    },
    {
      label: "위치",
      title: "감시자가 같은 계정에 있다면",
      subtitle: "답은 4절과 6절",
      diagram: { nodes: [q1(), a1(), q2("accent"), a2()], edges: [E("q1", "a1"), E("q2", "a2")], pulses: [{ from: "q2", to: "a2", kind: "request" }] },
      takeaway: "**감시자 위치**가 **알아채는 때**를 정한다",
      narration: "감시자 위치가 같은 계정 안이고 자격 증명이 만료됐다면 알아채는 때는 언제일까.",
      mentions: ["감시자 위치", "같은 계정", "알아채는 때"],
    },
    {
      label: "시한",
      title: "응답 시한을 1시간으로 늘린다면",
      subtitle: "답은 6절과 9절",
      diagram: { nodes: [q1(), a1(), q2(), a2(), q3("accent"), a3()], edges: [E("q1", "a1"), E("q2", "a2"), E("q3", "a3")], pulses: [{ from: "q3", to: "a3", kind: "request" }] },
      takeaway: "**응답 시한**은 **복구·법 판단**을 함께 움직인다",
      narration: "응답 시한을 늘리고 거절을 평가에서 빼면 복구·법 판단이 각각 어느 쪽으로 갈지 따져 본다.",
      mentions: ["응답 시한", "복구·법 판단"],
    },
  ],
};
