import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 절 머리 그림. 각 spec은 같은 이름의 절(#overview 등) 문단 앞에서 그 절의 흐름을 먼저 보인다.
 * 숫자와 조건은 모두 그 절(과 글의 다른 절)에 있는 값이다. #case·#picture·#need·#names·#mechanism·#source는 기존 Viz가 절 머리를 맡는다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const go = (from: string, to: string): ShortEdge => ({ from, to });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* #overview */
const ovReq = N("req", "요청 하나", "느리다는 신고", 0, 0, "accent");
const ovUp = N("up", "uptime", "30.02", 1, 0, "warn");
export const LMAP_OVERVIEW: ShortExplainerSpec = {
  id: "lmap-overview",
  tag: "1절 첫 명령",
  question: "30 다음에 무엇을 칠까?",
  scenes: [
    {
      label: "신고",
      title: "SSH로 들어가 uptime을 먼저 친다",
      subtitle: "세 값이 나온다",
      diagram: { nodes: [ovReq, ovUp, N("avg", "세 값", "26.43 · 19.02", 1, 1, "store")], edges: [go("req", "up"), go("up", "avg")], pulses: [ask("req", "up")], highlight: ["up", "avg"] },
      takeaway: "**uptime**이 30.02, 26.43, 19.02 **세 값**을 돌려준다",
      narration: "느리다는 신고를 받고 접속해 uptime을 치면 세 값이 30.02, 26.43, 19.02로 나온다.",
      mentions: ["uptime", "세 값"],
    },
    {
      label: "CPU 수",
      title: "같은 30도 CPU 수에 따라 다르게 읽는다",
      subtitle: "32개와 16개",
      diagram: { nodes: [ovReq, ovUp, N("avg", "세 값", "26.43 · 19.02", 1, 1, "store"), N("cpu", "CPU 수", "32개였다", 0, 1, "accent")], edges: [go("req", "up"), go("up", "avg"), go("cpu", "avg")], highlight: ["cpu"] },
      takeaway: "**CPU 수**를 알아도 30만으로는 원인을 정할 수 없다",
      narration: "이 서버의 CPU 수는 32개였다. 16개였다면 같은 30을 다르게 읽어야 하지만 CPU 수만으로 원인이 나오지는 않는다.",
      mentions: ["CPU 수"],
    },
    {
      label: "좁히기",
      title: "오류와 포화를 먼저 보고 자원 하나를 고른다",
      subtitle: "글의 답",
      diagram: {
        nodes: [ovReq, ovUp, N("avg", "세 값", "26.43 · 19.02", 1, 1, "store"), N("cpu", "CPU 수", "32개였다", 0, 1), N("two", "두 줄", "CPU·디스크", 1, 2, "accent"), N("one", "자원 하나", "좁히는 순서", 0, 2, "accent")],
        edges: [go("req", "up"), go("up", "avg"), go("cpu", "avg"), go("avg", "two"), go("two", "one")],
        pulses: [ask("two", "one")],
        highlight: ["two", "one"],
      },
      takeaway: "**두 줄**을 다른 도구로 가른 뒤 **자원 하나**로 좁힌다",
      narration: "30 같은 큰 값은 CPU를 기다리는 줄과 디스크를 기다리는 줄, 두 줄을 함께 센 수다. 다른 도구로 갈라 자원 하나를 고른다.",
      mentions: ["두 줄", "자원 하나"],
    },
  ],
};

/* #black-box */
const bbSrc = N("src", "자료 다섯 곳", "직접 열어 봄", 0, 0, "accent");
const bbTopic = N("topic", "공통 주제", "다섯 곳 모두", 1, 0, "store");
export const LMAP_SOURCES: ShortExplainerSpec = {
  id: "lmap-sources",
  tag: "2절 공개 자료",
  question: "무엇을 묻는가?",
  scenes: [
    {
      label: "다섯 곳",
      title: "성격이 다른 자료 다섯 곳의 주제를 센다",
      subtitle: "빈도 통계가 아니다",
      diagram: { nodes: [bbSrc, bbTopic, N("boot", "제3자·회사", "성격이 다름", 0, 1)], edges: [go("src", "topic"), go("src", "boot")], pulses: [ask("src", "topic")], highlight: ["src"] },
      takeaway: "**자료 다섯 곳**의 **공통 주제**만 세고 빈도는 말하지 않는다",
      narration: "집계한 통계는 찾지 못해, 직접 연 자료 다섯 곳에 어떤 공통 주제가 나오는지만 센다.",
      mentions: ["자료 다섯 곳", "공통 주제"],
    },
    {
      label: "상자",
      title: "겉모양은 달라도 다섯 자원을 고르는 문제다",
      subtitle: "3~5곳에 나온다",
      diagram: {
        nodes: [bbSrc, bbTopic, N("res", "다섯 자원", "어디가 막혔나", 1, 1, "accent"), N("boot", "부팅·systemd", "세 곳", 0, 1)],
        edges: [go("src", "topic"), go("topic", "res"), go("src", "boot")],
        highlight: ["res", "boot"],
      },
      takeaway: "프로세스·파일·네트워크·메모리·추적 순서는 **다섯 곳 모두**에 있다",
      narration: "질문은 결국 다섯 자원 중 어디가 막혔는지를 고르는 문제다. 다섯 곳 모두에 나오는 다섯 주제 밖에서 부팅·systemd는 세 곳에 나온다.",
      mentions: ["다섯 곳 모두", "다섯 자원", "부팅·systemd"],
    },
    {
      label: "기초",
      title: "다섯 상자 아래는 기초 글 여섯 편이 맡는다",
      subtitle: "막히면 내려간다",
      diagram: {
        nodes: [bbSrc, bbTopic, N("res", "다섯 자원", "어디가 막혔나", 1, 1), N("boot", "부팅·systemd", "세 곳", 0, 1), N("base", "기초 글", "여섯 편", 1, 2, "store")],
        edges: [go("src", "topic"), go("topic", "res"), go("src", "boot"), go("res", "base")],
        pulses: [ask("res", "base")],
        highlight: ["base"],
      },
      takeaway: "커널·cgroup·VFS·네트워크·관측·SRE는 **기초 글**에서 읽는다",
      narration: "다섯 자원이 서 있는 바닥은 기초 글 여섯 편이다. 사례 글에서 막히면 그 바닥으로 내려갔다 온다.",
      mentions: ["다섯 자원", "기초 글"],
    },
  ],
};

/* #interview */
const ivAsk = N("ask", "확인 질문", "누가·언제부터", 0, 0, "accent");
const ivCmd = N("cmd", "첫 명령", "바깥에서 안", 1, 0);
const ivHypo = N("hypo", "가설", "첫 실패 지점", 1, 1);
const ivFix = N("fix", "단기 조치", "영향 멈춤", 0, 1);
const ivLong = N("long", "장기 조치", "미리 잡기", 0, 2);
const ivChain: readonly ShortEdge[] = [go("ask", "cmd"), go("cmd", "hypo"), go("hypo", "fix"), go("fix", "long")];
export const LMAP_ANSWER: ShortExplainerSpec = {
  id: "lmap-answer",
  tag: "9절 푸는 순서",
  question: "장애를 어떻게 말할까?",
  scenes: [
    {
      label: "틀",
      title: "질문, 첫 명령, 가설, 조치 순서로 말한다",
      subtitle: "가정 예시",
      diagram: { nodes: [ivAsk, ivCmd, ivHypo, ivFix, ivLong], edges: ivChain, pulses: [ask("ask", "cmd")], highlight: ["ask", "cmd"] },
      takeaway: "명령보다 **확인 질문**에서 **장기 조치**까지의 순서가 먼저다",
      narration: "확인 질문으로 범위를 정하고 첫 명령, 가설, 단기 조치, 장기 조치로 이어 간다.",
      mentions: ["확인 질문", "첫 명령", "가설", "단기 조치", "장기 조치"],
    },
    {
      label: "SSH",
      title: "SSH 불가는 이름부터 인증 로그까지 좁힌다",
      subtitle: "첫 실패에서 멈춤",
      diagram: {
        nodes: [ivAsk, N("cmd", "네 관문", "이름→인증", 1, 0, "accent"), ivHypo, N("fix", "단기 조치", "규칙 하나", 0, 1), N("long", "장기 조치", "바깥 감시", 0, 2)],
        edges: ivChain,
        pulses: [ask("cmd", "hypo")],
        highlight: ["cmd", "long"],
      },
      takeaway: "실패한 **첫 실패 지점**만 고치고 그 관문을 바깥에서 감시한다",
      narration: "이름, 22번 포트, sshd, 인증 로그 네 관문을 차례로 보고 첫 실패 지점만 고친다. 장기 조치는 그 관문의 바깥 감시다.",
      mentions: ["네 관문", "첫 실패 지점", "장기 조치"],
    },
    {
      label: "지연",
      title: "CPU 50%에 지연 두 배면 코어별로 본다",
      subtitle: "평균에 속지 않는다",
      diagram: {
        nodes: [ivAsk, N("cmd", "mpstat", "CPU별 100%?", 1, 0, "accent"), N("hypo", "wa · b · st", "디스크·손님", 1, 1), N("fix", "retrans/s", "재전송", 0, 1), ivLong],
        edges: ivChain,
        pulses: [ask("cmd", "hypo"), { ...ask("hypo", "fix"), delay: 0.6 }],
        highlight: ["cmd", "fix"],
      },
      takeaway: "**mpstat**, **wa · b · st**, **retrans/s** 순서로 지운다",
      narration: "평균 50%는 CPU 16개가 놀 수도 있다는 뜻이라 mpstat로 CPU별로 본다. 그다음 wa · b · st, 마지막에 retrans/s를 본다.",
      mentions: ["mpstat", "wa · b · st", "retrans/s"],
    },
    {
      label: "배포",
      title: "배포 직후 오류는 먼저 되돌려 영향을 멈춘다",
      subtitle: "원인 확정 전에도",
      diagram: {
        nodes: [N("ask", "바뀐 것", "영향 범위", 0, 0, "accent"), N("cmd", "dmesg", "OOM·파일 한도", 1, 0), N("hypo", "가설", "원인 후보", 1, 1), N("fix", "되돌리기", "단기 조치", 0, 1, "accent"), N("long", "일부 배포", "장기 조치", 0, 2)],
        edges: ivChain,
        highlight: ["fix", "long"],
      },
      takeaway: "**되돌리기**로 먼저 멈추고 **일부 배포**로 다음을 막는다",
      narration: "바뀐 것과 영향 범위를 묻고 dmesg의 OOM kill과 파일 한도를 확인한다. 되돌리기가 단기 조치, 일부 배포가 장기 조치다.",
      mentions: ["바뀐 것", "영향 범위", "dmesg", "되돌리기", "일부 배포"],
    },
  ],
};

/* #limits */
const liLoad = N("load", "load", "방향만 알림", 0, 0, "accent");
export const LMAP_LIMITS: ShortExplainerSpec = {
  id: "lmap-limits",
  tag: "10절 남는 판단",
  question: "load로 어디까지 알까?",
  scenes: [
    {
      label: "한계",
      title: "load에는 섞이고 빠지고 늦는 것이 있다",
      subtitle: "추세로 읽는다",
      diagram: {
        nodes: [liLoad, N("mix", "CPU+디스크", "섞어서 셈", 1, 0, "warn"), N("idle", "TASK_IDLE", "빠짐", 1, 1, "warn"), N("late", "감쇠", "늦게 반응", 1, 2, "warn")],
        edges: [go("load", "mix"), go("mix", "idle"), go("idle", "late")],
        highlight: ["mix", "idle", "late"],
      },
      takeaway: "**load**는 **CPU+디스크**를 섞고 **TASK_IDLE**을 빼며 **감쇠**로 늦다",
      narration: "load는 CPU+디스크 대기를 섞고 TASK_IDLE은 빼며 감쇠 때문에 늦게 반응한다. container 안에서는 host 값이 보일 수도 있다.",
      mentions: ["load", "CPU+디스크", "TASK_IDLE", "감쇠"],
    },
    {
      label: "범위",
      title: "60초 점검은 자원을 고르는 데까지만 간다",
      subtitle: "그 안은 더 깊이",
      diagram: {
        nodes: [liLoad, N("mix", "자원 고르기", "60초 점검", 1, 0, "accent"), N("idle", "원인 찾기", "profile·추적", 1, 1), N("late", "커널 코드", "더 아래", 1, 2)],
        edges: [go("load", "mix"), go("mix", "idle"), go("idle", "late")],
        pulses: [ask("mix", "idle")],
        highlight: ["mix", "idle"],
      },
      takeaway: "**자원 고르기** 다음의 **원인 찾기**는 profile과 코드의 몫이다",
      narration: "열 명령의 60초 점검은 자원 고르기까지다. 원인 찾기는 profile, 추적, 커널 코드로 내려가야 한다.",
      mentions: ["자원 고르기", "원인 찾기", "커널 코드"],
    },
    {
      label: "다음 글",
      title: "그 아래 단계는 다섯 글이 나눠 맡는다",
      subtitle: "장애 하나씩",
      diagram: {
        nodes: [N("load", "메모리·OOM", "글 01", 0, 0), N("mix", "디스크", "글 02", 1, 0), N("idle", "프로세스", "글 03", 0, 1), N("late", "TCP 한도", "글 04", 1, 1), N("s", "systemd", "글 05", 0, 2), N("g", "다섯 글", "아래 목록", 1, 2, "accent")],
        highlight: ["g"],
      },
      takeaway: "**다섯 글**이 각각 장애 하나를 명령과 코드까지 따라간다",
      narration: "메모리·OOM, 디스크, 프로세스, TCP 한도, systemd의 다섯 글이 실제 장애와 작은 숫자로 시작해 내려간다.",
      mentions: ["다섯 글", "메모리·OOM", "디스크", "프로세스", "TCP 한도", "systemd"],
    },
  ],
};

/* #review-questions */
export const LMAP_REVIEW: ShortExplainerSpec = {
  id: "lmap-review",
  tag: "11절 연습",
  question: "다음 판단은 무엇일까?",
  scenes: [
    {
      label: "문제 1",
      title: "8 CPU 서버에 r 3, b 9가 나온다",
      subtitle: "3·4절로 답한다",
      diagram: {
        nodes: [N("a", "uptime", "12.0·11.8·4.1", 0, 0, "accent"), N("r", "r 3", "8 CPU", 1, 0), N("b", "b 9", "I/O 대기", 1, 1, "warn"), N("q", "다음 명령?", "근거까지", 0, 1)],
        edges: [go("a", "r"), go("a", "q"), go("q", "b")],
        highlight: ["q"],
      },
      takeaway: "**r 3**과 **b 9**를 8 CPU와 견줘 **다음 명령**을 고른다",
      narration: "uptime이 12.0, 11.8, 4.1이고 r 3, b 9라면 다음 명령은 무엇이고 디스크를 의심하는 근거는 무엇인지 답한다.",
      mentions: ["uptime", "r 3", "b 9", "다음 명령"],
    },
    {
      label: "문제 2",
      title: "스레드 두 개의 첫 표본 값을 계산한다",
      subtitle: "7절로 답한다",
      diagram: {
        nodes: [N("a", "유휴 서버", "load 0", 0, 0, "accent"), N("r", "스레드 2개", "동시에 시작", 1, 0), N("b", "첫 5초 표본", "정수 값?", 1, 1, "warn")],
        edges: [go("a", "r"), go("r", "b")],
        pulses: [ask("r", "b")],
        highlight: ["b"],
      },
      takeaway: "**스레드 2개**가 만드는 **첫 5초 표본**의 정수를 계산한다",
      narration: "유휴 서버에 스레드 2개를 띄우면 첫 5초 표본 뒤 1분 load의 정수 값은 얼마인지 계산한다.",
      mentions: ["유휴 서버", "스레드 2개", "첫 5초 표본"],
    },
    {
      label: "문제 3",
      title: "TASK_KILLABLE 잠은 load에 들어갈까?",
      subtitle: "8절로 답한다",
      diagram: {
        nodes: [N("a", "디스크 대기", "KILLABLE로 잠", 0, 0, "accent"), N("r", "비트 정의", "sched.h", 1, 0), N("b", "조건", "core.c", 1, 1), N("q", "load에 들까?", "판정", 0, 1, "warn")],
        edges: [go("a", "r"), go("r", "b"), go("b", "q")],
        highlight: ["q"],
      },
      takeaway: "**비트 정의**와 **조건**으로 **KILLABLE** 잠을 판정한다",
      narration: "디스크 응답을 KILLABLE 잠으로 기다리면 load에 들어갈까? sched.h의 비트 정의와 core.c의 조건으로 답한다.",
      mentions: ["KILLABLE", "비트 정의", "조건"],
    },
  ],
};
