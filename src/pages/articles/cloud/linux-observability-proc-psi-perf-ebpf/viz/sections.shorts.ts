import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/linux-observability-proc-psi-perf-ebpf의 절 머리 흐름 그림. 절 전체를 보이는 그림이 없던 절에만 둔다.
 * 구체물은 글 머리 그림과 같은 (가정) 4 vCPU 서버와 요청 하나다. 숫자는 모두 해당 절 본문의 값이다.
 */
const N = (id: string, label: string, role: string, x: number, y: number, tone: ShortNode["tone"] = "base"): ShortNode => ({ id, label, role, x, y, tone });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

/* 1절 overview */
export const LO_OVERVIEW: ShortExplainerSpec = {
  id: "lobs-overview",
  tag: "1절 증상",
  question: "40%인데 왜 느릴까?",
  scenes: [
    {
      label: "증상",
      title: "그래프는 한가한데 요청은 느리다",
      subtitle: "(가정) 4 vCPU 서버",
      diagram: { nodes: [N("req", "요청 하나", "p99 2초 가까이", C[0], R[0], "warn"), N("util", "사용률", "평평한 40%", C[1], R[0])], marks: [{ x: 144, y: 100, text: "로그에는 오류가 없다", tone: "muted", anchor: "middle" }] },
      takeaway: "**사용률**만 보면 **요청 하나**의 지연을 모른다",
      narration: "요청 하나의 p99 지연이 180 ms에서 2초 가까이로 튀었지만 사용률은 40%에서 평평하고 로그에는 오류가 없다.",
      mentions: ["요청 하나", "사용률"],
    },
    {
      label: "대기",
      title: "커널은 기다린 시간을 따로 센다",
      subtitle: "/proc/pressure/cpu",
      diagram: {
        nodes: [N("req", "요청 하나", "줄을 선다", C[0], R[0], "warn"), N("util", "사용률", "바쁜 시간 평균", C[1], R[0]), N("psi", "PSI some", "대기 25%", C[0], R[1], "accent")],
        edges: [{ from: "req", to: "psi" }],
        pulses: [ask("req", "psi")],
        highlight: ["psi"],
      },
      takeaway: "**PSI some** 25%가 지연의 단서다",
      narration: "PSI some은 25%다. 최근 10초 가운데 네 번에 한 번꼴로 어떤 작업이 CPU를 받지 못해 서 있었다는 뜻이다.",
      mentions: ["PSI some", "25%"],
    },
    {
      label: "순서",
      title: "격자로 좁히고 코드와 이벤트를 찾는다",
      subtitle: "읽는 순서",
      diagram: {
        nodes: [N("req", "요청 하나", "줄을 선다", C[0], R[0]), N("util", "사용률", "40%", C[1], R[0]), N("psi", "PSI some", "대기 25%", C[0], R[1]), N("use", "USE 격자", "자원 고르기", C[1], R[1], "accent"), N("tool", "perf·bpftrace", "코드와 이벤트", C[1], R[2], "accent")],
        edges: [{ from: "psi", to: "use" }, { from: "use", to: "tool" }],
        pulses: [ask("psi", "use")],
        highlight: ["use", "tool"],
      },
      takeaway: "**USE 격자** 다음에 **perf·bpftrace**로 내려간다",
      narration: "USE 격자로 병목 자원을 고른 뒤 그 자원 안에서 perf·bpftrace로 어느 코드와 어떤 이벤트인지 찾는다.",
      mentions: ["USE 격자", "perf·bpftrace"],
    },
  ],
};

/* 3절 small-case */
export const LO_STAT: ShortExplainerSpec = {
  id: "lobs-stat",
  tag: "3절 뺄셈",
  question: "40%는 어떻게 나올까?",
  scenes: [
    {
      label: "첫 읽기",
      title: "한 번 읽은 누적값으로는 알 수 없다",
      subtitle: "/proc/stat의 cpu 줄",
      diagram: { nodes: [N("a", "첫 읽기", "부팅 뒤 누적", C[0], R[0], "store")], marks: [{ x: 144, y: 100, text: "10초 뒤에 다시 읽는다", tone: "muted", anchor: "middle" }] },
      takeaway: "**첫 읽기**의 숫자는 부팅 뒤 합계다",
      narration: "cpu 줄의 열 개 숫자는 부팅 뒤 누적 tick이라 첫 읽기 한 번으로는 지금을 알 수 없다.",
      mentions: ["첫 읽기"],
    },
    {
      label: "둘째",
      title: "10초 뒤 다시 읽어 뺀다",
      subtitle: "4,000 tick 가운데",
      diagram: {
        nodes: [N("a", "첫 읽기", "부팅 뒤 누적", C[0], R[0], "store"), N("b", "둘째 읽기", "10초 뒤", C[1], R[0], "store"), N("d", "차이", "바쁨 1,600", C[0], R[1], "accent")],
        edges: [{ from: "a", to: "d" }],
        pulses: [ask("a", "d")],
        highlight: ["b", "d"],
      },
      takeaway: "**차이**에서 idle을 빼면 바쁜 tick이 남는다",
      narration: "둘째 읽기에서 첫 값을 뺀 차이는 idle 2,400, 나머지 바쁨 1,600 tick이다. 쓸 수 있는 tick은 4,000이다.",
      mentions: ["둘째 읽기", "차이", "1,600"],
    },
    {
      label: "비율",
      title: "1,600 ÷ 4,000 = 40%",
      subtitle: "사용률",
      diagram: {
        nodes: [N("a", "첫 읽기", "부팅 뒤 누적", C[0], R[0], "store"), N("b", "둘째 읽기", "10초 뒤", C[1], R[0], "store"), N("d", "차이", "바쁨 1,600", C[0], R[1]), N("u", "사용률", "40%", C[1], R[1], "accent")],
        edges: [{ from: "a", to: "d" }, { from: "d", to: "u" }],
        pulses: [ask("d", "u")],
        highlight: ["u"],
      },
      takeaway: "**사용률** 40%는 10초의 평균이다",
      narration: "바쁜 tick을 쓸 수 있는 tick으로 나눈 사용률은 40%다. 어느 순간이 바빴는지는 말하지 않는다.",
      mentions: ["사용률", "40%"],
    },
    {
      label: "순간값",
      title: "같은 파일의 run queue는 그대로 읽는다",
      subtitle: "procs_running",
      diagram: {
        nodes: [N("a", "첫 읽기", "부팅 뒤 누적", C[0], R[0], "store"), N("b", "둘째 읽기", "10초 뒤", C[1], R[0], "store"), N("d", "차이", "바쁨 1,600", C[0], R[1]), N("u", "사용률", "40%", C[1], R[1]), N("rq", "run queue", "한때 12", C[0], R[2], "warn")],
        edges: [{ from: "a", to: "d" }, { from: "d", to: "u" }],
        highlight: ["rq"],
      },
      takeaway: "**run queue** 12는 평균 속에 숨은 폭주다",
      narration: "procs_running은 순간값이다. 4초마다 1초쯤 12를 찍었다면 4개 CPU에 run queue가 그만큼 몰린 것이다.",
      mentions: ["run queue", "12"],
    },
  ],
};

/* 5절 names */
export const LO_NAMES: ShortExplainerSpec = {
  id: "lobs-names",
  tag: "5절 세 질문",
  question: "무엇을 물어야 할까?",
  scenes: [
    {
      label: "세 질문",
      title: "바쁨, 쌓인 일, 오류를 묻는다",
      subtitle: "USE Method",
      diagram: { nodes: [N("u", "사용률", "바쁜 비율", C[0], R[0]), N("s", "포화", "쌓인 일", C[1], R[0])], marks: [{ x: 144, y: 100, text: "모든 자원에 묻는다", tone: "muted", anchor: "middle" }], highlight: ["u", "s"] },
      takeaway: "**사용률**과 **포화**는 다른 질문이다",
      narration: "바빴던 시간의 비율이 사용률이고, 처리하지 못해 쌓인 일의 양이 포화다.",
      mentions: ["사용률", "포화"],
    },
    {
      label: "오류",
      title: "세 번째 칸은 오류 이벤트 수다",
      subtitle: "세 질문",
      diagram: { nodes: [N("u", "사용률", "바쁜 비율", C[0], R[0]), N("s", "포화", "쌓인 일", C[1], R[0]), N("e", "오류", "이벤트 수", C[0], R[1], "accent")], highlight: ["e"] },
      takeaway: "**오류**까지 세 칸을 모든 자원에 둔다",
      narration: "셋째는 오류다. 그 자원에서 난 오류 이벤트를 센다. 세 질문을 모든 자원에 빠짐없이 던진다.",
      mentions: ["오류"],
    },
    {
      label: "파일",
      title: "자원마다 읽는 파일이 다르다",
      subtitle: "서버 전체와 프로세스",
      diagram: {
        nodes: [N("u", "사용률", "바쁜 비율", C[0], R[0]), N("s", "포화", "쌓인 일", C[1], R[0]), N("e", "오류", "이벤트 수", C[0], R[1]), N("f", "/proc 파일", "네 자원마다", C[1], R[1], "store"), N("p", "프로세스", "/proc/<pid>/", C[1], R[2], "store")],
        edges: [{ from: "f", to: "p" }],
        pulses: [ask("f", "p")],
        highlight: ["f", "p"],
      },
      takeaway: "**/proc 파일**은 **프로세스** 아래에도 같은 구조다",
      narration: "CPU·메모리·디스크·네트워크는 읽는 /proc 파일이 각각 다르고, 프로세스 하나의 디렉터리에서도 같은 구조가 반복된다.",
      mentions: ["/proc 파일", "프로세스"],
    },
    {
      label: "종류",
      title: "누적값은 빼고 순간값은 그대로 읽는다",
      subtitle: "counter와 gauge",
      diagram: {
        nodes: [N("u", "사용률", "바쁜 비율", C[0], R[0]), N("s", "포화", "쌓인 일", C[1], R[0]), N("e", "오류", "이벤트 수", C[0], R[1]), N("f", "/proc 파일", "네 자원마다", C[1], R[1], "store"), N("p", "프로세스", "/proc/<pid>/", C[1], R[2], "store"), N("k", "두 종류", "counter·gauge", C[0], R[2], "accent")],
        edges: [{ from: "f", to: "p" }],
        highlight: ["k"],
      },
      takeaway: "**두 종류**를 가려 counter만 두 번 읽는다",
      narration: "파일 값은 두 종류다. counter는 두 번 읽어 빼고 gauge는 읽은 순간의 값을 그대로 쓴다.",
      mentions: ["두 종류"],
    },
  ],
};

/* 8절 kernel-source */
export const LO_SOURCE: ShortExplainerSpec = {
  id: "lobs-source",
  tag: "8절 커널 원문",
  question: "원문은 무엇을 할까?",
  scenes: [
    {
      label: "stat.c",
      title: "CPU마다 열 가지 시간을 더한다",
      subtitle: "show_stat",
      diagram: { nodes: [N("sum", "열 시간 합", "CPU마다 더함", C[0], R[0], "store"), N("out", "tick 출력", "USER_HZ", C[1], R[0], "accent")], edges: [{ from: "sum", to: "out" }], pulses: [ask("sum", "out")], marks: [{ x: 144, y: 100, text: "fs/proc/stat.c", tone: "muted", anchor: "middle" }] },
      takeaway: "**열 시간 합**이 **tick 출력**이 된다",
      narration: "show_stat은 CPU마다 열 시간 합을 구해 나노초를 tick 출력으로 바꿔 cpu 줄에 쓴다.",
      mentions: ["열 시간 합", "tick 출력"],
    },
    {
      label: "표본",
      title: "멈춘 시간은 2초마다 비율이 된다",
      subtitle: "psi.c calc_avgs",
      diagram: {
        nodes: [N("sum", "열 시간 합", "CPU마다 더함", C[0], R[0], "store"), N("out", "tick 출력", "USER_HZ", C[1], R[0]), N("stall", "멈춘 시간", "2초 주기", C[0], R[1], "store"), N("avg", "평균에 섞기", "세 창", C[1], R[1], "accent")],
        edges: [{ from: "sum", to: "out" }, { from: "stall", to: "avg" }],
        pulses: [ask("stall", "avg")],
        highlight: ["stall", "avg"],
      },
      takeaway: "**멈춘 시간**은 **평균에 섞기**로 들어간다",
      narration: "psi.c는 멈춘 시간을 2초 주기의 백분율로 만들어 평균에 섞기를 세 창에 각각 한다.",
      mentions: ["멈춘 시간", "평균에 섞기"],
    },
    {
      label: "지각",
      title: "늦은 주기는 0을 넣고 남는 시간은 넘긴다",
      subtitle: "update_averages",
      diagram: {
        nodes: [N("sum", "열 시간 합", "CPU마다 더함", C[0], R[0], "store"), N("out", "tick 출력", "USER_HZ", C[1], R[0]), N("stall", "멈춘 시간", "2초 주기", C[0], R[1], "store"), N("avg", "평균에 섞기", "세 창", C[1], R[1]), N("cap", "주기로 자름", "초과분 이월", C[0], R[2], "accent")],
        edges: [{ from: "sum", to: "out" }, { from: "stall", to: "avg" }, { from: "stall", to: "cap" }],
        highlight: ["cap"],
      },
      takeaway: "**주기로 자름**으로 100%를 넘기지 않는다",
      narration: "놓친 주기에는 0을 넣고, 표본이 주기보다 크면 주기로 자름 뒤 초과분을 다음 주기로 넘긴다.",
      mentions: ["주기로 자름"],
    },
    {
      label: "trigger",
      title: "임계와 창은 쓰는 순간 검사한다",
      subtitle: "psi_trigger_create",
      diagram: {
        nodes: [N("sum", "열 시간 합", "CPU마다 더함", C[0], R[0], "store"), N("out", "tick 출력", "USER_HZ", C[1], R[0]), N("stall", "멈춘 시간", "2초 주기", C[0], R[1], "store"), N("avg", "평균에 섞기", "세 창", C[1], R[1]), N("cap", "주기로 자름", "초과분 이월", C[0], R[2]), N("trg", "trigger", "창 10초 이하", C[1], R[2], "warn")],
        edges: [{ from: "sum", to: "out" }, { from: "stall", to: "avg" }, { from: "stall", to: "cap" }],
        highlight: ["trg"],
      },
      takeaway: "**trigger**는 창과 임계를 차례로 검사한다",
      narration: "trigger 문자열은 창이 10초 이하인지, 권한 없는 사용자의 창이 2초 배수인지, 임계가 창보다 작은지 차례로 검사한다.",
      mentions: ["trigger", "10초"],
    },
  ],
};

/* 11절 boundary */
export const LO_LIMITS: ShortExplainerSpec = {
  id: "lobs-limits",
  tag: "11절 한계",
  question: "어디까지 믿을까?",
  scenes: [
    {
      label: "경보",
      title: "사용률 경보에 포화 지표를 더한다",
      subtitle: "대시보드에 둘 것",
      diagram: { nodes: [N("util", "사용률", "평균의 한계", C[0], R[0], "warn"), N("sat", "포화 지표", "0.2 초과", C[1], R[0], "accent")], marks: [{ x: 144, y: 100, text: "몇 분 이어지는지 본다", tone: "muted", anchor: "middle" }], highlight: ["sat"] },
      takeaway: "**사용률**에 **포화 지표**를 더한다",
      narration: "CPU 대기 비율이 0.2를 넘거나 procs_running이 CPU 수의 두 배를 넘는 포화 지표를 사용률 옆에 둔다.",
      mentions: ["사용률", "포화 지표", "0.2"],
    },
    {
      label: "호출",
      title: "사람을 깨우는 경보는 사용자 지표에",
      subtitle: "원인 지표는 화면에",
      diagram: {
        nodes: [N("util", "사용률", "평균의 한계", C[0], R[0]), N("sat", "포화 지표", "대시보드", C[1], R[0]), N("page", "호출", "사용자 지표", C[0], R[1], "accent")],
        highlight: ["page"],
      },
      takeaway: "**호출**은 사용자 지표에 건다",
      narration: "호출은 사용자 지표에 걸고 사용률과 포화 지표는 대시보드에 두는 것이 원칙이다.",
      mentions: ["호출", "포화 지표"],
    },
    {
      label: "도구",
      title: "표본은 확률이고 추적은 비용이 있다",
      subtitle: "perf와 bpftrace",
      diagram: {
        nodes: [N("util", "사용률", "평균의 한계", C[0], R[0]), N("sat", "포화 지표", "대시보드", C[1], R[0]), N("page", "호출", "사용자 지표", C[0], R[1]), N("perf", "perf", "확률 표본", C[0], R[2], "warn"), N("bpf", "bpftrace", "root·BTF", C[1], R[2], "warn")],
        highlight: ["perf", "bpf"],
      },
      takeaway: "**perf**는 드문 함수를, **bpftrace**는 부하를 조심한다",
      narration: "perf는 99 Hz 표본이라 짧은 폭주를 놓칠 수 있고, bpftrace는 root 권한이 필요하며 이벤트마다 printf를 걸면 부하가 된다.",
      mentions: ["perf", "bpftrace"],
    },
    {
      label: "가정",
      title: "이 글의 숫자는 손으로 계산한 값이다",
      subtitle: "실제 서버는 직접 읽는다",
      diagram: {
        nodes: [N("util", "사용률", "평균의 한계", C[0], R[0]), N("sat", "포화 지표", "대시보드", C[1], R[0]), N("page", "호출", "사용자 지표", C[0], R[1]), N("perf", "perf", "확률 표본", C[0], R[2]), N("bpf", "bpftrace", "root·BTF", C[1], R[2]), N("real", "실제 서버", "직접 두 번 읽기", C[1], R[3], "accent")],
        highlight: ["real"],
      },
      takeaway: "**실제 서버**에서는 파일을 직접 읽는다",
      narration: "가정한 서버를 커널 식으로 계산했을 뿐 잰 값이 아니다. 실제 서버에서는 직접 두 번 읽어 확인한다.",
      mentions: ["실제 서버"],
    },
  ],
};

/* 12절 review-questions */
export const LO_REVIEW: ShortExplainerSpec = {
  id: "lobs-review",
  tag: "12절 예상",
  question: "조건을 바꾸면?",
  scenes: [
    {
      label: "스레드",
      title: "배치 스레드를 6개로 줄인다면",
      subtitle: "4절의 식",
      diagram: { nodes: [N("t", "배치 스레드", "12 → 6", C[0], R[0], "accent"), N("some", "SOME", "수렴값은?", C[1], R[0])], edges: [{ from: "t", to: "some" }], pulses: [ask("t", "some")], marks: [{ x: 144, y: 100, text: "4초마다 1초 폭주", tone: "muted", anchor: "middle" }] },
      takeaway: "**배치 스레드**가 줄면 **SOME**은?",
      narration: "배치 스레드가 12개에서 6개로 줄면 폭주 1초의 SOME과 수렴값은 어떻게 될까?",
      mentions: ["배치 스레드", "SOME"],
    },
    {
      label: "주기",
      title: "폭주 주기를 2초로 바꾼다면",
      subtitle: "7절의 식",
      diagram: { nodes: [N("t", "배치 스레드", "12 → 6", C[0], R[0]), N("some", "SOME", "몇 %?", C[1], R[0]), N("per", "폭주 주기", "4초 → 2초", C[0], R[1], "accent"), N("avg", "avg10", "진동할까?", C[1], R[1])], edges: [{ from: "t", to: "some" }, { from: "per", to: "avg" }], pulses: [ask("per", "avg")], highlight: ["per", "avg"] },
      takeaway: "**폭주 주기**가 바뀌면 2초 표본이 달라진다",
      narration: "1초 폭주와 1초 한가함이 번갈아 오는 폭주 주기라면 2초 표본과 avg10은 어떻게 움직일까?",
      mentions: ["폭주 주기", "avg10"],
    },
    {
      label: "창",
      title: "대시보드 창이 5분이라면",
      subtitle: "10절의 뺄셈",
      diagram: { nodes: [N("t", "배치 스레드", "12 → 6", C[0], R[0]), N("some", "SOME", "몇 %?", C[1], R[0]), N("per", "폭주 주기", "4초 → 2초", C[0], R[1]), N("avg", "avg10", "진동할까?", C[1], R[1]), N("win", "rate 5분 창", "폭주가 보일까?", C[1], R[2], "accent")], edges: [{ from: "t", to: "some" }, { from: "per", to: "avg" }], highlight: ["win"] },
      takeaway: "**rate 5분 창**과 mpstat 1초를 견줘 본다",
      narration: "rate 5분 창으로 그린 패널은 mpstat 1과 비교해 4초 주기의 폭주를 어떻게 보여 줄까?",
      mentions: ["rate 5분 창"],
    },
  ],
};
