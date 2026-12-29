import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 기존 그림이 절 전체를 보이지 않는 절의 머리 그림. 숫자는 모두 본문의 값이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

const PATCH = (role: string, tone: Tone = "base") => N("patch", "패치", role, C[0], R[0], tone);
const TIMER = (role: string, tone: Tone = "base") => N("timer", "노드 타이머", role, C[1], R[0], tone);
const FLEET = (role: string, tone: Tone = "base") => N("fleet", "전 지역 노드", role, C[1], R[1], tone);
const RULE = (role: string, tone: Tone = "accent") => N("rule", "운영 원칙", role, C[0], R[1], tone);

export const SRE_OVERVIEW_SPEC: ShortExplainerSpec = {
  id: "sre-incident",
  tag: "사건 개요",
  question: "왜 모두 같은 시각이었나?",
  scenes: [
    {
      label: "방아쇠",
      title: "systemd 보안 패치 하나가 올라왔다",
      subtitle: "2023년 3월",
      diagram: { nodes: [PATCH("systemd", "accent"), TIMER("기본값 켜짐"), FLEET("다섯 지역")], highlight: ["patch"] },
      takeaway: "**패치** 자체는 동시 적용의 이유가 아니었다",
      narration: "systemd 보안 패치 하나가 방아쇠였다. 그런데 노드마다 기본으로 켜진 노드 타이머가 따로 있었다.",
      mentions: ["패치", "노드 타이머"],
    },
    {
      label: "동시",
      title: "06:00에서 최대 60분, 그 안에 전부",
      subtitle: "같은 창",
      diagram: {
        nodes: [PATCH("systemd"), TIMER("06:00+60분", "warn"), FLEET("60% 이상 끊김", "warn")],
        edges: [{ from: "patch", to: "timer" }, { from: "timer", to: "fleet" }],
        pulses: [ask("timer", "fleet")],
        highlight: ["timer", "fleet"],
      },
      takeaway: "**노드 타이머**가 **전 지역 노드**를 한 시간에 바꿨다",
      narration: "노드 타이머의 시각은 06:00에 최대 60분을 더한 것이다. 지역 사이에 연결이 없는 전 지역 노드의 60% 이상이 같은 창에 끊겼다.",
      mentions: ["노드 타이머", "전 지역 노드", "06:00", "60%"],
    },
    {
      label: "세 원칙",
      title: "호출·변경·손일에 원칙 하나씩",
      subtitle: "이 글의 답",
      diagram: {
        nodes: [PATCH("systemd"), TIMER("06:00+60분"), FLEET("60% 이상 끊김"), RULE("증상·문·50%")],
        edges: [{ from: "patch", to: "timer" }, { from: "timer", to: "fleet" }, { from: "rule", to: "fleet" }],
        highlight: ["rule"],
      },
      takeaway: "**운영 원칙**은 증상 호출, 문 있는 변경, toil 상한이다",
      narration: "운영 원칙은 셋이다. 호출은 증상에 걸고, 변경은 문을 거쳐 한 경로로 넣고, 반복 손일은 50% 아래로 묶는다.",
      mentions: ["운영 원칙", "증상", "50%"],
    },
  ],
};

const BUDGET = (role: string, tone: Tone = "base") => N("budget", "오류 예산", role, C[0], R[0], tone);
const SLO = (role: string, tone: Tone = "base") => N("slo", "SLO", role, C[0], R[1], tone);
const NODE = (role: string, tone: Tone = "base") => N("node", "장애 노드", role, C[1], R[0], tone);
const RATE = (role: string, tone: Tone = "base") => N("rate", "오류율", role, C[1], R[1], tone);
const BURN = (role: string, tone: Tone = "base") => N("burn", "소진율", role, C[1], R[2], tone);
const SPENT = (role: string, tone: Tone = "base") => N("spent", "쓴 예산", role, C[0], R[2], tone);
const PAGE = (role: string, tone: Tone = "base") => N("page", "호출 임계", role, C[1], R[3], tone);

export const SRE_BUDGET_SPEC: ShortExplainerSpec = {
  id: "sre-budget",
  tag: "예산 계산",
  question: "40분 장애는 얼마를 썼나?",
  scenes: [
    {
      label: "몫",
      title: "30일 99.9%는 43.2분을 남긴다",
      subtitle: "(가정) 초당 1,000 요청",
      diagram: { nodes: [BUDGET("43.2분", "accent"), SLO("99.9%")], edges: [{ from: "slo", to: "budget" }], highlight: ["budget"] },
      takeaway: "**오류 예산**은 완전 중단 43.2분과 같은 크기다",
      narration: "SLO가 99.9%이면 실패는 0.1%까지 허용된다. 30일로 바꾼 오류 예산이 43.2분이다.",
      mentions: ["오류 예산", "43.2분"],
    },
    {
      label: "장애",
      title: "노드 하나가 요청 1%를 반쯤 실패시킨다",
      subtitle: "평소 오류 1% 포함",
      diagram: {
        nodes: [BUDGET("43.2분"), SLO("99.9%"), NODE("40분 재시작", "warn"), RATE("1.5%", "warn")],
        edges: [{ from: "slo", to: "budget" }, { from: "node", to: "rate" }],
        pulses: [ask("node", "rate")],
        highlight: ["node", "rate"],
      },
      takeaway: "**장애 노드**의 몫까지 합친 **오류율**은 1.5%다",
      narration: "장애 노드가 더한 실패 0.5%에 평소 1%가 얹혀 전체 오류율은 1.5%가 된다.",
      mentions: ["장애 노드", "오류율", "1.5%"],
    },
    {
      label: "속도",
      title: "허용치의 15배 속도로 깎인다",
      subtitle: "1.5% ÷ 0.1%",
      diagram: {
        nodes: [BUDGET("43.2분"), SLO("99.9%"), NODE("40분 재시작"), RATE("1.5%"), BURN("15", "accent"), PAGE("1시간 14.4")],
        edges: [{ from: "slo", to: "budget" }, { from: "node", to: "rate" }, { from: "rate", to: "burn" }],
        pulses: [ask("rate", "burn")],
        highlight: ["burn", "page"],
      },
      takeaway: "**소진율** 15여도 1시간 평균 13.33은 **호출 임계** 미달",
      narration: "오류율을 허용 0.1%로 나눈 소진율은 15다. 하지만 40분째 1시간 평균은 13.33이라 호출 임계 14.4에 못 미친다.",
      mentions: ["소진율", "호출 임계", "14.4"],
    },
    {
      label: "결과",
      title: "40분 동안 예산의 1.39%가 나갔다",
      subtitle: "36,000건",
      diagram: {
        nodes: [BUDGET("43.2분"), SLO("99.9%"), NODE("40분 재시작"), RATE("1.5%"), BURN("15"), SPENT("1.39%", "accent"), PAGE("1시간 14.4")],
        edges: [{ from: "slo", to: "budget" }, { from: "node", to: "rate" }, { from: "rate", to: "burn" }, { from: "burn", to: "spent" }],
        pulses: [ask("burn", "spent")],
        highlight: ["spent"],
      },
      takeaway: "**쓴 예산**은 1.39%, 시간으로 0.6분이다",
      narration: "15배로 40분을 보냈으니 쓴 예산은 1.39%다. 요청 수로는 36,000건, 시간으로는 0.6분이다.",
      mentions: ["쓴 예산", "1.39%"],
    },
  ],
};

const SYM = (role: string, tone: Tone = "base") => N("sym", "증상", role, C[0], R[0], tone);
const CHG = (role: string, tone: Tone = "base") => N("chg", "변경", role, C[0], R[2], tone);
const WORK = (role: string, tone: Tone = "base") => N("work", "노동", role, C[0], R[3], tone);
const SLI = (role: string, tone: Tone = "accent") => N("sli", "SLI·SLO", role, C[1], R[0], tone);
const BURNN = (role: string) => N("burnn", "소진율", role, C[1], R[1]);
const CAN = (role: string, tone: Tone = "accent") => N("can", "canary", role, C[1], R[2], tone);
const TOIL = (role: string, tone: Tone = "accent") => N("toil", "toil", role, C[1], R[3], tone);

export const SRE_NAMES_SPEC: ShortExplainerSpec = {
  id: "sre-names",
  tag: "이름표",
  question: "세 고리의 말은?",
  scenes: [
    {
      label: "증상",
      title: "잰 값, 목표, 깎는 속도",
      subtitle: "관측 고리",
      diagram: { nodes: [SYM("성공률·지연"), SLI("값과 목표"), BURNN("깎는 배수")], edges: [{ from: "sym", to: "sli" }, { from: "sli", to: "burnn" }], highlight: ["sli"] },
      takeaway: "**SLI·SLO**와 소진율은 **증상** 쪽 말이다",
      narration: "증상을 수치로 잰 것이 SLI, 목표가 SLO다. 허용 오류율의 몇 배로 깎는지가 소진율이다.",
      mentions: ["증상", "SLI·SLO", "소진율"],
    },
    {
      label: "변경",
      title: "먼저 바뀐 일부와 남은 나머지",
      subtitle: "변경 고리",
      diagram: {
        nodes: [SYM("성공률·지연"), SLI("값과 목표"), BURNN("깎는 배수"), CHG("control 대조"), CAN("drift 감시")],
        edges: [{ from: "sli", to: "burnn" }, { from: "sym", to: "sli" }, { from: "chg", to: "can" }],
        highlight: ["can"],
      },
      takeaway: "**canary**는 평가가 붙은 부분 배포다",
      narration: "변경 쪽에서는 먼저 바뀐 일부가 canary, 나머지가 control이다. 파이프라인 밖에서 어긋난 것은 drift라고 부른다.",
      mentions: ["canary", "control", "drift"],
    },
    {
      label: "노동",
      title: "손으로 반복하고 남지 않는 일",
      subtitle: "노동 고리",
      diagram: {
        nodes: [SYM("성공률·지연"), SLI("값과 목표"), BURNN("깎는 배수"), CHG("control 대조"), CAN("drift 감시"), WORK("손으로 반복"), TOIL("여섯 특성")],
        edges: [{ from: "sli", to: "burnn" }, { from: "sym", to: "sli" }, { from: "chg", to: "can" }, { from: "work", to: "toil" }],
        highlight: ["toil"],
      },
      takeaway: "**toil**은 여섯 특성을 많이 가질수록 가깝다",
      narration: "노동 쪽의 toil은 손으로 하고, 반복되고, 자동화할 수 있는 일 따위의 여섯 특성으로 정의한다.",
      mentions: ["노동", "toil", "여섯 특성"],
    },
  ],
};

const FILE = (role: string, tone: Tone = "base") => N("file", "타이머 원문", role, C[0], R[0], tone);
const WINDOW = (role: string, tone: Tone = "base") => N("win", "실행 창", role, C[1], R[0], tone);
const ALL = (role: string) => N("all", "모든 노드", role, C[1], R[1]);
const DOWN = (role: string, tone: Tone = "base") => N("down", "내려받기", role, C[0], R[1], tone);
const ORIGIN = (role: string, tone: Tone = "base") => N("origin", "허용 채널", role, C[0], R[2], tone);
const DNF = (role: string, tone: Tone = "base") => N("dnf", "RHEL dnf", role, C[1], R[2], tone);
const FIX = (role: string, tone: Tone = "base") => N("fix", "고칠 곳", role, C[0], R[3], tone);

export const SRE_SOURCE_SPEC: ShortExplainerSpec = {
  id: "sre-source",
  tag: "원문 읽기",
  question: "기본값은 무엇을 정하나?",
  scenes: [
    {
      label: "세 줄",
      title: "06:00과 60분이 실행 창을 만든다",
      subtitle: "apt 타이머",
      diagram: { nodes: [FILE("06:00·60분", "accent"), WINDOW("한 시간"), ALL("같은 창")], edges: [{ from: "file", to: "win" }, { from: "win", to: "all" }], highlight: ["file"] },
      takeaway: "**타이머 원문**의 지연은 **실행 창** 안에서만 흩는다",
      narration: "타이머 원문에는 06:00 시각과 60분 무작위 지연이 적혀 있다. 모든 노드의 실행 창은 한 시간이다.",
      mentions: ["타이머 원문", "실행 창", "06:00", "60분"],
    },
    {
      label: "받기",
      title: "내려받기는 하루 두 번 흩어진다",
      subtitle: "18:50 앞뒤",
      diagram: {
        nodes: [FILE("06:00·60분"), WINDOW("한 시간"), ALL("같은 창"), DOWN("최대 12시간", "accent"), ORIGIN("-security")],
        edges: [{ from: "file", to: "win" }, { from: "win", to: "all" }],
        highlight: ["down", "origin"],
      },
      takeaway: "먼저 받은 노드는 설치할 것이 없었고 **허용 채널**은 좁다",
      narration: "내려받기는 최대 12시간 지연이라 새 패키지가 올라오기 전에 끝낸 노드가 있었다. Ubuntu의 허용 채널은 release와 -security다.",
      mentions: ["내려받기", "허용 채널", "12시간", "-security"],
    },
    {
      label: "dnf",
      title: "RHEL 계열은 기본이 설치 안 함",
      subtitle: "같은 06:00 창",
      diagram: {
        nodes: [FILE("06:00·60분"), WINDOW("한 시간"), ALL("같은 창"), DOWN("최대 12시간"), ORIGIN("-security"), DNF("apply=no", "accent")],
        edges: [{ from: "file", to: "win" }, { from: "win", to: "all" }],
        highlight: ["dnf"],
      },
      takeaway: "**RHEL dnf**는 내려받기만 하고 적용은 하지 않는다",
      narration: "RHEL dnf 자동 타이머는 같은 창에서 돌지만 apply_updates가 no다. 그래서 설치는 일어나지 않는다.",
      mentions: ["RHEL dnf", "내려받기"],
    },
    {
      label: "고치기",
      title: "끄거나, 좁히거나, 빼 둔다",
      subtitle: "선택 셋",
      diagram: {
        nodes: [FILE("06:00·60분"), WINDOW("한 시간"), ALL("같은 창"), DOWN("최대 12시간"), ORIGIN("-security"), DNF("apply=no"), FIX("셋 중 하나", "accent")],
        edges: [{ from: "file", to: "win" }, { from: "win", to: "all" }],
        highlight: ["fix"],
      },
      takeaway: "**고칠 곳**을 정하면 원하는 상태에 적어 둔다",
      narration: "고칠 곳은 타이머 끄기, 채널과 시각 좁히기, 재시작 패키지 빼기 가운데 하나다. 정한 것은 drift 검사 대상이 된다.",
      mentions: ["고칠 곳", "타이머"],
    },
  ],
};

const HAND = (role: string, tone: Tone = "base") => N("hand", "손 패치", role, C[0], R[0], tone);
const AUTO = (role: string, tone: Tone = "base") => N("auto", "자동화", role, C[1], R[0], tone);
const CAP = (role: string, tone: Tone = "base") => N("cap", "시간 상한", role, C[0], R[1], tone);
const GATE = (role: string, tone: Tone = "base") => N("gate", "변경의 문", role, C[1], R[1], tone);

export const SRE_TOIL_SPEC: ShortExplainerSpec = {
  id: "sre-toil",
  tag: "손일 줄이기",
  question: "자동화하면 끝일까?",
  scenes: [
    {
      label: "손일",
      title: "100대에 10분이면 1,000대에 100분",
      subtitle: "서버 수에 비례",
      diagram: { nodes: [HAND("100대 10분", "warn"), CAP("50% 아래", "accent")], highlight: ["cap"] },
      takeaway: "**손 패치** 같은 일에는 **시간 상한**을 둔다",
      narration: "손 패치는 서버 수만큼 늘어난다. Google SRE는 그런 일의 시간 상한을 50% 아래로 둔다.",
      mentions: ["손 패치", "시간 상한", "50%"],
    },
    {
      label: "자동화",
      title: "손은 줄고 시차가 사라진다",
      subtitle: "unattended-upgrades",
      diagram: {
        nodes: [HAND("100대 10분"), AUTO("한 시간 창", "warn"), CAP("50% 아래")],
        edges: [{ from: "hand", to: "auto" }],
        pulses: [ask("hand", "auto")],
        highlight: ["auto"],
      },
      takeaway: "**자동화**는 손일을 없애고 상관관계를 키울 수 있다",
      narration: "자동화는 패치의 손일을 없앴지만 서버마다 있던 시차를 한 시간 창으로 압축했다. 문은 없었다.",
      mentions: ["자동화", "한 시간 창"],
    },
    {
      label: "문",
      title: "자동화도 변경이라 문을 거친다",
      subtitle: "바깥에서 점진 적용",
      diagram: {
        nodes: [HAND("100대 10분"), AUTO("파이프라인"), CAP("50% 아래"), GATE("비교 후 넓힘", "accent")],
        edges: [{ from: "hand", to: "auto" }, { from: "auto", to: "gate" }],
        pulses: [ask("auto", "gate")],
        highlight: ["gate"],
      },
      takeaway: "**자동화**를 파이프라인에 넣고 **변경의 문**을 거친다",
      narration: "자동화는 노드 안 타이머가 아니라 파이프라인이 실행한다. 변경의 문에서 비교한 뒤에만 넓힌다.",
      mentions: ["자동화", "파이프라인", "변경의 문"],
    },
  ],
};

const ALARM = (role: string, tone: Tone = "base") => N("alarm", "경보", role, C[0], R[0], tone);
const ALARM_GAP = (role: string, tone: Tone = "warn") => N("agap", "저트래픽", role, C[1], R[0], tone);
const TICKET = (role: string) => N("ticket", "ticket", role, C[0], R[1]);
const PATH = (role: string, tone: Tone = "base") => N("path", "변경 경로", role, C[0], R[2], tone);
const URGENT = (role: string, tone: Tone = "warn") => N("urgent", "급한 패치", role, C[1], R[2], tone);
const CHECK = (role: string, tone: Tone = "base") => N("check", "drift 감지", role, C[0], R[3], tone);
const BLIND = (role: string, tone: Tone = "warn") => N("blind", "안 적은 값", role, C[1], R[3], tone);

export const SRE_LIMIT_SPEC: ShortExplainerSpec = {
  id: "sre-limits",
  tag: "원칙과 한계",
  question: "원칙은 어디서 새나?",
  scenes: [
    {
      label: "경보",
      title: "호출은 소진율에, 여유 있는 임계는 ticket",
      subtitle: "요청이 적으면 튄다",
      diagram: { nodes: [ALARM("소진율", "accent"), ALARM_GAP("몇 건에 튐"), TICKET("여유 있을 때")], edges: [{ from: "agap", to: "alarm" }, { from: "alarm", to: "ticket" }], highlight: ["alarm"] },
      takeaway: "**경보**의 소진율은 **저트래픽**에서 몇 건에도 튄다",
      narration: "경보 호출은 소진율에 건다. 임계 경보는 조치할 여유가 있으면 ticket, 없으면 선제 호출이다. 저트래픽 서비스는 몇 건의 실패로도 소진율이 튀어 최소 요청 수 조건이 필요하다.",
      mentions: ["경보", "소진율", "저트래픽"],
    },
    {
      label: "경로",
      title: "경로는 하나, 급해도 문은 남긴다",
      subtitle: "bake를 줄인다",
      diagram: {
        nodes: [ALARM("소진율"), ALARM_GAP("몇 건에 튐"), TICKET("임계 경보"), PATH("한 곳", "accent"), URGENT("분 단위")],
        edges: [{ from: "agap", to: "alarm" }, { from: "urgent", to: "path" }],
        highlight: ["path"],
      },
      takeaway: "**급한 패치**도 문은 없애지 않고 bake만 줄인다",
      narration: "변경 경로는 한 곳으로 모은다. 급한 패치는 공격이 진행 중이면 bake를 분 단위로 줄인다.",
      mentions: ["변경 경로", "급한 패치", "분 단위"],
    },
    {
      label: "표류",
      title: "적지 않은 값은 재부팅 뒤에야 보인다",
      subtitle: "감지의 빈틈",
      diagram: {
        nodes: [ALARM("소진율"), ALARM_GAP("몇 건에 튐"), TICKET("임계 경보"), PATH("한 곳"), URGENT("분 단위"), CHECK("적은 것만"), BLIND("sysctl")],
        edges: [{ from: "agap", to: "alarm" }, { from: "urgent", to: "path" }, { from: "blind", to: "check" }],
        highlight: ["blind"],
      },
      takeaway: "**drift 감지**는 **안 적은 값**을 비교하지 못한다",
      narration: "drift 감지는 적어 둔 것만 견준다. 메모리의 sysctl처럼 안 적은 값은 재부팅 뒤에야 드러난다.",
      mentions: ["drift 감지", "안 적은 값", "sysctl"],
    },
  ],
};

const Q1 = (role: string, tone: Tone = "base") => N("q1", "목표 올리기", role, C[0], R[0], tone);
const Q2 = (role: string, tone: Tone = "base") => N("q2", "첫 비율", role, C[0], R[2], tone);
const Q3 = (role: string, tone: Tone = "base") => N("q3", "dnf 설치만", role, C[0], R[3], tone);
const SAME = (role: string) => N("same", "같은 장애", role, C[0], R[1]);
const A1 = (role: string) => N("a1", "예산·호출", role, C[1], R[0]);
const A2 = (role: string) => N("a2", "오류·소진", role, C[1], R[2]);
const A3 = (role: string) => N("a3", "설치 여부", role, C[1], R[3]);

export const SRE_REVIEW_SPEC: ShortExplainerSpec = {
  id: "sre-review",
  tag: "직접 풀기",
  question: "숫자를 바꾸면?",
  scenes: [
    {
      label: "목표",
      title: "SLO를 99.95%로 올린다면",
      subtitle: "3절의 계산",
      diagram: { nodes: [Q1("99.95%", "accent"), A1("몇 분? 몇 %?"), SAME("40분")], edges: [{ from: "q1", to: "a1" }], highlight: ["q1"] },
      takeaway: "**목표 올리기**는 허용 오류율부터 바꾼다",
      narration: "목표 올리기로 SLO를 99.95%로 두면 예산·호출은 어떻게 될까? 같은 40분 장애로 다시 센다.",
      mentions: ["목표 올리기", "99.95%", "예산·호출"],
    },
    {
      label: "비율",
      title: "첫 비율을 5%로 시작한다면",
      subtitle: "7절의 배포",
      diagram: {
        nodes: [Q1("99.95%"), A1("몇 분? 몇 %?"), SAME("40분"), Q2("5%가 끊김", "accent"), A2("1시간이면?")],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }],
        highlight: ["q2"],
      },
      takeaway: "**첫 비율**이 커지면 영향도 함께 커진다",
      narration: "첫 비율 5%의 노드가 모두 끊기면 오류·소진은 얼마일까? 1%로 시작했을 때와 견준다.",
      mentions: ["첫 비율", "5%", "오류·소진"],
    },
    {
      label: "설정",
      title: "dnf-automatic을 설치만 했다면",
      subtitle: "9절의 원문",
      diagram: {
        nodes: [Q1("99.95%"), A1("몇 분? 몇 %?"), SAME("40분"), Q2("5%가 끊김"), A2("1시간이면?"), Q3("설정 그대로", "accent"), A3("어느 한 줄?")],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }, { from: "q3", to: "a3" }],
        highlight: ["q3"],
      },
      takeaway: "**설치 여부**를 정하는 설정 한 줄을 찾아보자",
      narration: "RHEL 계열에서 dnf-automatic을 dnf 설치만 하고 설정을 그대로 두면, 패키지 설치 여부는 어느 한 줄이 정할까?",
      mentions: ["dnf 설치만", "설치 여부"],
    },
  ],
};
