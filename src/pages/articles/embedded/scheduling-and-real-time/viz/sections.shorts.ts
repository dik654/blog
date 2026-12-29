import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림: embedded/scheduling-and-real-time. 주인공은 "센서 작업"이며 숫자는 모두 본문에 있는 값이다.
 * 본문 대응: #overview, #case, #why, #names, #tasks, #source-inherit, #limits
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string, extra: Partial<ShortEdge> = {}): ShortEdge => ({ from, to, ...extra });

export const SCHED_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "el-sch-overview",
  tag: "마감",
  question: "한가해도 왜 늦을까?",
  scenes: [
    {
      label: "일 셋",
      title: "장치 하나가 일 셋을 맡는다",
      subtitle: "제어·센서·기록",
      diagram: { nodes: [N("cpu", "CPU 하나", "한 번에 하나", 0, 1, "accent"), N("ctl", "제어", "신호 만들기", 0, 0), N("sen", "센서", "읽기", 1, 0), N("log", "기록", "저장", 1, 1)], edges: [go("ctl", "cpu")] },
      takeaway: "**CPU 하나**가 제어·센서·기록을 번갈아 한다",
      narration: "CPU 하나가 제어 신호를 만들고 센서를 읽고 기록을 저장한다.",
      mentions: ["CPU 하나", "제어", "센서", "기록"],
    },
    {
      label: "평균",
      title: "평균으로는 절반도 안 쓴다",
      subtitle: "평균 사용량",
      diagram: { nodes: [N("cpu", "CPU 하나", "평균 절반 미만", 0, 1), N("ctl", "제어", "신호 만들기", 0, 0), N("sen", "센서", "읽기", 1, 0), N("log", "기록", "저장", 1, 1), N("avg", "평균 사용량", "절반 미만", 0, 2, "store")], edges: [go("cpu", "avg")] },
      takeaway: "**평균 사용량**은 낮아 보인다",
      narration: "평균 사용량이 절반에 못 미쳐도 일이 한꺼번에 몰릴 수 있다.",
      mentions: ["평균 사용량"],
    },
    {
      label: "늦음",
      title: "몰린 순간에 센서 결과가 늦는다",
      subtitle: "필요한 시각",
      diagram: { nodes: [N("cpu", "CPU 하나", "순서가 문제", 0, 1), N("ctl", "제어", "먼저 실행", 0, 0, "accent"), N("sen", "센서", "뒤에서 대기", 1, 0, "warn"), N("log", "기록", "자원 보유", 1, 1), N("late", "필요한 시각", "넘길 수 있음", 1, 2, "warn")], edges: [go("sen", "cpu", { dashed: true })] },
      takeaway: "누가 먼저인지와 무엇을 기다리는지가 **필요한 시각**을 가른다",
      narration: "일이 몰리면 누가 먼저 실행되고 무엇을 기다리는지에 따라 센서 결과가 필요한 시각을 넘길 수 있다.",
      mentions: ["필요한 시각", "센서"],
    },
  ],
};

export const SCHED_CASE_SHORT: ShortExplainerSpec = {
  id: "el-sch-case",
  tag: "작은 사례",
  question: "센서는 언제 끝날까?",
  scenes: [
    {
      label: "0 ms",
      title: "셋이 0 ms에 함께 준비된다",
      subtitle: "가정",
      diagram: { nodes: [N("ctl", "제어", "1 ms 필요", 0, 0), N("sen", "센서", "2 ms 필요", 0, 1, "accent"), N("log", "로그", "3 ms 필요", 0, 2)] },
      takeaway: "**센서**는 2 ms만 일하면 된다",
      narration: "제어는 1 ms, 센서는 2 ms, 로그는 3 ms의 CPU 시간이 필요하다.",
      mentions: ["제어", "센서", "로그"],
    },
    {
      label: "1 ms",
      title: "제어가 먼저 0–1 ms를 쓴다",
      subtitle: "우선순위 순",
      diagram: { nodes: [N("ctl", "제어", "0–1 ms", 0, 0, "accent"), N("sen", "센서", "1 ms 기다림", 0, 1), N("log", "로그", "기다림", 0, 2, "muted")], edges: [go("ctl", "sen")] },
      takeaway: "**센서**는 제어가 끝날 때까지 기다린다",
      narration: "처리 순서는 제어·센서·로그라서 센서는 제어 뒤에 시작한다.",
      mentions: ["센서", "제어"],
    },
    {
      label: "3 ms",
      title: "센서는 3 ms에 끝난다",
      subtitle: "마감 4 ms",
      diagram: { nodes: [N("ctl", "제어", "0–1 ms", 0, 0), N("sen", "센서", "1–3 ms", 0, 1, "accent"), N("log", "로그", "기다림", 0, 2, "muted"), N("dl", "센서 마감", "4 ms", 1, 1, "warn")], edges: [go("sen", "dl")] },
      takeaway: "3 ms에 끝나 **센서 마감** 4 ms까지 1 ms가 남는다",
      narration: "센서가 1–3 ms에 일해 3 ms에 끝나므로 센서 마감 4 ms까지 1 ms가 남는다.",
      mentions: ["센서", "센서 마감"],
    },
  ],
};

export const SCHED_WHY_SHORT: ShortExplainerSpec = {
  id: "el-sch-why",
  tag: "총량과 창",
  question: "27 ms가 남는데 왜?",
  scenes: [
    {
      label: "총량",
      title: "50 ms에 CPU 일은 23 ms다",
      subtitle: "10+10+3",
      diagram: { nodes: [N("sum", "CPU 일", "23 ms", 0, 0, "accent"), N("idle", "남는 시간", "27 ms", 0, 1, "store")], edges: [go("sum", "idle")] },
      takeaway: "**남는 시간**은 27 ms다",
      narration: "제어 10회, 센서 5회, 로그 1회를 더한 CPU 일은 23 ms이고 남는 시간은 27 ms다.",
      mentions: ["CPU 일", "남는 시간"],
    },
    {
      label: "창",
      title: "센서의 창은 준비 뒤 4 ms뿐이다",
      subtitle: "한 번의 마감",
      diagram: { nodes: [N("sum", "CPU 일", "23 ms", 0, 0), N("idle", "남는 시간", "27 ms", 0, 1), N("win", "센서의 창", "준비 뒤 4 ms", 0, 2, "warn")], edges: [go("idle", "win", { dashed: true })] },
      takeaway: "남는 시간이 **센서의 창**에 모여 있지는 않다",
      narration: "남는 시간 27 ms가 센서의 창 4 ms 안에 모여 있다는 뜻은 아니다.",
      mentions: ["남는 시간", "센서의 창"],
    },
    {
      label: "대기",
      title: "창 안에서 다른 일을 기다린다",
      subtitle: "제어와 자원",
      diagram: { nodes: [N("sum", "CPU 일", "23 ms", 0, 0, "muted"), N("idle", "남는 시간", "27 ms", 0, 1, "muted"), N("win", "센서의 창", "4 ms", 0, 2, "warn"), N("ctl", "앞선 제어", "먼저 실행", 1, 2), N("res", "로그의 자원", "센서가 대기", 1, 3)], edges: [go("ctl", "win")] },
      takeaway: "**앞선 제어**와 **로그의 자원**이 창을 갉아먹는다",
      narration: "앞선 제어가 있고 센서에 필요한 것이 로그의 자원이면, 센서의 창 안에서 둘 다 기다려야 한다.",
      mentions: ["앞선 제어", "로그의 자원", "센서의 창"],
    },
    {
      label: "눈금",
      title: "지난 목표에서 다음 목표를 만든다",
      subtitle: "반복 작업",
      diagram: { nodes: [N("sum", "CPU 일", "23 ms", 0, 0, "muted"), N("idle", "남는 시간", "27 ms", 0, 1, "muted"), N("prev", "지난 목표", "원래 눈금", 1, 0), N("next", "다음 목표", "주기를 더함", 1, 1, "accent")], edges: [go("prev", "next")] },
      takeaway: "일 뒤에 쉬면 밀리므로 **지난 목표**에 주기를 더한다",
      narration: "일을 끝낸 뒤 일정 시간 쉬면 눈금이 밀린다. 지난 목표에서 다음 목표를 계산해야 원래 눈금을 따른다.",
      mentions: ["지난 목표", "다음 목표"],
    },
  ],
};

export const SCHED_NAMES_SHORT: ShortExplainerSpec = {
  id: "el-sch-names",
  tag: "이름 붙이기",
  question: "네 값을 뭐라 부를까?",
  scenes: [
    {
      label: "주기",
      title: "새 일이 얼마마다 생기는가",
      subtitle: "주기 P",
      diagram: { nodes: [N("p", "주기 P", "10 ms", 0, 0, "accent"), N("c", "실행 C", "2 ms", 0, 1, "accent")] },
      takeaway: "센서는 **주기 P** 10 ms, **실행 C** 2 ms다",
      narration: "센서의 주기 P는 10 ms이고 한 번에 쓰는 CPU 시간인 실행 C는 2 ms다.",
      mentions: ["주기 P", "실행 C"],
    },
    {
      label: "마감과 응답",
      title: "언제까지와 실제 걸린 시간",
      subtitle: "D와 R",
      diagram: { nodes: [N("p", "주기 P", "10 ms", 0, 0), N("c", "실행 C", "2 ms", 0, 1), N("d", "마감 D", "4 ms", 1, 0, "warn"), N("r", "응답 R", "3 ms", 1, 1, "store")], edges: [go("r", "d")] },
      takeaway: "**응답 R** 3 ms를 **마감 D** 4 ms와 비교한다",
      narration: "준비된 뒤 끝낼 시한이 마감 D, 준비에서 완료까지가 응답 R이다. 대기가 없던 센서는 R이 3 ms다.",
      mentions: ["마감 D", "응답 R"],
    },
    {
      label: "순서",
      title: "먼저 할 순서와 가로채기",
      subtitle: "우선순위·선점",
      diagram: { nodes: [N("p", "주기 P", "10 ms", 0, 0, "muted"), N("c", "실행 C", "2 ms", 0, 1, "muted"), N("d", "마감 D", "4 ms", 1, 0, "muted"), N("r", "응답 R", "3 ms", 1, 1, "muted"), N("pri", "우선순위", "3·2·1", 0, 2, "accent"), N("pre", "선점", "실행을 가져감", 1, 2, "accent")], edges: [go("pri", "pre")] },
      takeaway: "**우선순위**가 높은 일이 실행을 가져가는 것이 **선점**이다",
      narration: "우선순위는 제어 3, 센서 2, 로그 1이다. 앞선 일이 실행을 잠시 가져가는 것이 선점이다.",
      mentions: ["우선순위", "선점"],
    },
    {
      label: "자원과 눈금",
      title: "자원 잠금과 시간 눈금",
      subtitle: "뮤텍스·tick",
      diagram: { nodes: [N("p", "주기 P", "10 ms", 0, 0, "muted"), N("c", "실행 C", "2 ms", 0, 1, "muted"), N("d", "마감 D", "4 ms", 1, 0, "muted"), N("r", "응답 R", "3 ms", 1, 1, "muted"), N("pri", "우선순위", "3·2·1", 0, 2), N("pre", "선점", "실행을 가져감", 1, 2), N("mtx", "뮤텍스", "한 작업만 가짐", 0, 3, "store"), N("tick", "tick", "커널의 눈금", 1, 3, "accent")] },
      takeaway: "**뮤텍스**는 자원을, **tick**은 시간을 센다",
      narration: "공유 자원을 한 작업만 잡게 하는 것이 뮤텍스이고, 커널이 시간을 세는 눈금이 tick이다.",
      mentions: ["뮤텍스", "tick"],
    },
  ],
};

export const SCHED_TASKS_SHORT: ShortExplainerSpec = {
  id: "el-sch-tasks",
  tag: "작업 표",
  question: "세 작업은 어떻게 다른가?",
  scenes: [
    {
      label: "제어",
      title: "제어는 5 ms마다 온다",
      subtitle: "우선순위 3",
      diagram: { nodes: [N("cpu", "CPU 하나", "차례로 실행", 1, 2, "muted"), N("ctl", "제어", "5·1·5 ms", 0, 0, "accent")] },
      takeaway: "**제어**는 주기 5, 실행 1, 마감 5 ms다",
      narration: "제어는 주기 5 ms, 실행 1 ms, 상대 마감 5 ms이고 우선순위가 가장 높다.",
      mentions: ["제어"],
    },
    {
      label: "센서",
      title: "센서는 마감이 주기보다 짧다",
      subtitle: "우선순위 2",
      diagram: { nodes: [N("cpu", "CPU 하나", "차례로 실행", 1, 2, "muted"), N("ctl", "제어", "5·1·5 ms", 0, 0), N("sen", "센서", "10·2·4 ms", 0, 1, "accent")], edges: [go("ctl", "sen")] },
      takeaway: "**센서**는 10 ms 주기에 마감이 4 ms다",
      narration: "센서는 주기 10 ms, 실행 2 ms, 상대 마감 4 ms이고 제어 다음 순위다.",
      mentions: ["센서", "제어"],
    },
    {
      label: "로그",
      title: "로그는 드물지만 오래 일한다",
      subtitle: "우선순위 1",
      diagram: { nodes: [N("cpu", "CPU 하나", "차례로 실행", 1, 2, "muted"), N("ctl", "제어", "5·1·5 ms", 0, 0), N("sen", "센서", "10·2·4 ms", 0, 1), N("log", "로그", "50·3·50 ms", 0, 2, "accent")], edges: [go("ctl", "sen"), go("sen", "log")] },
      takeaway: "**로그**는 주기 50, 실행 3, 마감 50 ms다",
      narration: "로그는 주기 50 ms, 실행 3 ms, 상대 마감 50 ms이고 우선순위가 가장 낮다.",
      mentions: ["로그"],
    },
    {
      label: "깨어남",
      title: "제어가 깨면 로그는 멈춘다",
      subtitle: "선점형 일정",
      diagram: { nodes: [N("cpu", "CPU 하나", "차례로 실행", 1, 2, "muted"), N("ctl", "제어", "깨어남", 0, 0, "accent"), N("sen", "센서", "10·2·4 ms", 0, 1, "muted"), N("log", "로그", "잠시 멈춤", 0, 2, "warn"), N("tgt", "목표 시각", "이전 목표 기준", 1, 0)], edges: [go("tgt", "ctl")] },
      takeaway: "**목표 시각**을 기준으로 잠들면 주기 눈금에 맞는다",
      narration: "높은 우선순위의 제어가 깨어나면 로그가 잠시 멈춘다. 주기 작업은 이전 목표 시각을 기준으로 잠든다.",
      mentions: ["제어", "로그", "목표 시각"],
    },
  ],
};

export const SCHED_INHERIT_SHORT: ShortExplainerSpec = {
  id: "el-sch-inherit",
  tag: "우선순위 상속",
  question: "올려 주면 빨라질까?",
  scenes: [
    {
      label: "요청",
      title: "센서가 로그의 뮤텍스를 요청한다",
      subtitle: "1 < 2",
      diagram: { nodes: [N("sen", "센서", "우선순위 2", 0, 0, "accent"), N("log", "로그", "우선순위 1", 1, 0), N("mtx", "뮤텍스", "로그가 보유", 1, 1, "store")], edges: [go("log", "mtx"), go("sen", "mtx", { dashed: true })] },
      takeaway: "**로그**가 뮤텍스를 쥐고 **센서**가 기다린다",
      narration: "센서가 뮤텍스를 요청할 때 가진 쪽은 로그다. 보유자의 우선순위 1이 요청자의 2보다 낮다.",
      mentions: ["센서", "로그", "뮤텍스"],
    },
    {
      label: "올림",
      title: "로그를 우선순위 2로 올린다",
      subtitle: "xTaskPriorityInherit",
      diagram: { nodes: [N("sen", "센서", "잠듦", 0, 0), N("log", "로그", "1 → 2", 1, 0, "accent"), N("mtx", "뮤텍스", "로그가 보유", 1, 1, "store"), N("list", "목록 2", "로그 이동", 0, 1)], edges: [go("log", "list"), go("log", "mtx")] },
      takeaway: "**로그**를 **목록 2**로 옮긴다",
      narration: "준비 목록에 있던 로그를 바뀐 우선순위의 목록 2로 옮긴다.",
      mentions: ["로그", "목록 2"],
    },
    {
      label: "남은 시간",
      title: "남은 2 ms는 그대로다",
      subtitle: "완료 5 ms",
      diagram: { nodes: [N("sen", "센서", "3–5 ms", 0, 0, "warn"), N("log", "로그", "1–3 ms", 1, 0), N("mtx", "뮤텍스", "2 ms 뒤 반환", 1, 1, "store"), N("ctl", "제어", "0–1 ms", 0, 1)], edges: [go("ctl", "log"), go("log", "sen")] },
      takeaway: "**뮤텍스** 반환에는 2 ms가 필요해 완료는 5 ms다",
      narration: "제어 1 ms와 로그의 남은 2 ms가 지나야 센서가 뮤텍스를 얻고, 2 ms를 써서 5 ms에 끝난다.",
      mentions: ["제어", "로그", "센서", "뮤텍스"],
    },
    {
      label: "한계",
      title: "제어는 여전히 끼어들 수 있다",
      subtitle: "3 > 2",
      diagram: { nodes: [N("sen", "센서", "우선순위 2", 0, 0), N("log", "로그", "상속 2", 1, 0), N("mtx", "뮤텍스", "여러 개면?", 1, 1, "muted"), N("ctl", "제어", "우선순위 3", 0, 1, "warn")], edges: [go("ctl", "log", { dashed: true })] },
      takeaway: "**제어**는 상속받은 2보다 높아 다시 끼어들 수 있다",
      narration: "제어의 3은 상속받은 2보다 높다. 이 분기 하나로 모든 실행의 상한을 보장할 수는 없다.",
      mentions: ["제어"],
    },
  ],
};

export const SCHED_LIMITS_SHORT: ShortExplainerSpec = {
  id: "el-sch-limits",
  tag: "확인할 것",
  question: "무엇을 재야 할까?",
  scenes: [
    {
      label: "CPU",
      title: "C는 CPU를 실제로 쓴 시간이다",
      subtitle: "실행 시간",
      diagram: { nodes: [N("res", "센서 결과", "완료까지 잼", 1, 3, "muted"), N("c", "실행 C", "2 ms", 0, 0, "accent")] },
      takeaway: "**실행 C**에는 기다린 시간을 섞지 않는다",
      narration: "실행 C 2 ms는 CPU를 실제로 사용한 시간이다.",
      mentions: ["실행 C"],
    },
    {
      label: "응답",
      title: "R에는 대기가 모두 들어간다",
      subtitle: "응답 시간",
      diagram: { nodes: [N("res", "센서 결과", "완료까지 잼", 1, 3, "muted"), N("c", "실행 C", "2 ms", 0, 0), N("r", "응답 R", "준비→완료", 1, 0, "accent"), N("wait", "버스 대기", "큐·IRQ 지연", 1, 1, "warn")], edges: [go("c", "r"), go("wait", "r")] },
      takeaway: "**응답 R**에는 **버스 대기**와 지연이 더해진다",
      narration: "준비부터 완료까지의 응답 R에는 버스 대기·큐·인터럽트 지연도 들어간다.",
      mentions: ["응답 R", "버스 대기"],
    },
    {
      label: "기록",
      title: "준비·시작·완료를 함께 기록한다",
      subtitle: "시험",
      diagram: { nodes: [N("res", "센서 결과", "완료까지 잼", 1, 3, "muted"), N("c", "실행 C", "2 ms", 0, 0, "muted"), N("r", "응답 R", "준비→완료", 1, 0), N("wait", "버스 대기", "큐·IRQ 지연", 1, 1, "muted"), N("rec", "세 시각", "준비·시작·완료", 0, 1, "accent")], edges: [go("rec", "r")] },
      takeaway: "**세 시각**과 tick을 함께 보고 불리한 겹침을 시험한다",
      narration: "준비·시작·완료 세 시각과 tick 해상도를 비교하며 가장 불리한 겹침 조건을 시험한다.",
      mentions: ["세 시각"],
    },
    {
      label: "보장",
      title: "본 최댓값은 보장이 아니다",
      subtitle: "상한",
      diagram: { nodes: [N("res", "센서 결과", "완료까지 잼", 1, 3, "muted"), N("c", "실행 C", "상한", 0, 0), N("r", "응답 R", "상한 합", 1, 0), N("wait", "버스 대기", "상한", 1, 1), N("max", "본 최댓값", "앞날 보증 아님", 0, 1, "warn")], edges: [go("max", "r", { dashed: true })] },
      takeaway: "**본 최댓값**이 최악 조건을 모두 덮지는 않는다",
      narration: "본 최댓값만으로는 부족하다. 실행 C와 버스 대기의 상한을 정당화하고 겹치는 경우까지 따져야 한다.",
      mentions: ["본 최댓값", "실행 C", "버스 대기"],
    },
  ],
};
