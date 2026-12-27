// 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 pressure-case, 장면 5 names, 장면 6 use-grid,
// 장면 7 psi-mechanism, 장면 8 kernel-source, 장면 9 tools-trace, 장면 10 node-exporter, 장면 11 boundary, 장면 12 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-observability-proc-psi-perf-ebpf. 장 흐름의 "관측" 칸(C1·R2)을 확대한 그림이다.
 * 주인공은 장과 같은 요청 하나(C0·R0)이고, (가정) 4 vCPU 서버의 숫자가 절을 지나며 한 칸씩 붙는다.
 * 숫자(40%, 2초, 4,000 tick, r 12, 25%, 990, 0.25)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_linux-kernel-basics_contract.md
 */
const ZOOM = { path: ["Cloud", "커널", "관측"], origin: { x: 222, y: 173 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const UTIL = (role: string, tone: Tone = "base", label = "사용률") => N("util", label, role, C[1], R[0], tone);
const RQ = (role: string, tone: Tone = "base") => N("rq", "run queue", role, C[0], R[1], tone);
const CNT = (role: string, tone: Tone = "store") => N("cnt", "누적 카운터", role, C[1], R[1], tone);
const PSI = (role: string, tone: Tone = "base") => N("psi", "PSI some", role, C[0], R[2], tone);
const USE = (role: string, tone: Tone = "base") => N("use", "USE 격자", role, C[1], R[2], tone);
const BPF = (role: string, tone: Tone = "base") => N("bpf", "bpftrace", role, C[0], R[3], tone);
const PERF = (role: string, tone: Tone = "base") => N("perf", "perf 표본", role, C[1], R[3], tone);

const E_UTIL: ShortEdge = { from: "cnt", to: "util" };
const E_RQ: ShortEdge = { from: "cnt", to: "rq" };
const E_PSI: ShortEdge = { from: "rq", to: "psi" };
const E_USE: ShortEdge = { from: "psi", to: "use" };
const E_PERF: ShortEdge = { from: "use", to: "perf" };
const E_BPF: ShortEdge = { from: "perf", to: "bpf" };
const ALL: readonly ShortEdge[] = [E_UTIL, E_RQ, E_PSI, E_USE, E_PERF, E_BPF];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-lobs",
  tag: "서버 관측",
  question: "40%인데 왜 느릴까?",
  scenes: [
    {
      label: "증상",
      title: "CPU 40%인데 p99는 2초 가까이로 튄다",
      subtitle: "1절 · 증상",
      diagram: { nodes: [REQ("p99 2초 가까이", "warn"), UTIL("평평한 40%")], marks: [{ x: 144, y: 100, text: "로그에는 오류가 없다", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["req", "util"] },
      takeaway: "**요청 하나**는 느린데 **사용률**은 평평하다",
      narration: "(가정) 4 vCPU 서버에서 요청 하나의 p99 지연이 180 ms에서 2초 가까이로 튀었는데 사용률은 40%에서 평평하다.",
      mentions: ["요청 하나", "사용률", "40%"],
    },
    {
      label: "카운터",
      title: "커널은 쌓고 도구는 두 번 읽어 뺀다",
      subtitle: "2절 · 관측의 층",
      diagram: {
        nodes: [REQ("느린 요청"), UTIL("두 값의 차"), CNT("/proc 파일", "accent")],
        edges: [E_UTIL],
        pulses: [ask("cnt", "util")],
        zoom: ZOOM,
        highlight: ["cnt"],
      },
      takeaway: "**누적 카운터**를 두 번 읽어 빼면 비율이 된다",
      narration: "커널은 누적 카운터를 /proc 파일로 내놓고, 명령은 그 파일을 두 번 읽어 뺀 값을 간격으로 나눠 사용률을 만든다.",
      mentions: ["누적 카운터", "/proc", "사용률"],
    },
    {
      label: "뺄셈",
      title: "10초 두 번 읽으면 1,600 ÷ 4,000 = 40%",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("느린 요청"), UTIL("1,600÷4,000"), CNT("10초 간격"), RQ("순간 12", "warn")],
        edges: [E_UTIL, E_RQ],
        pulses: [ask("cnt", "util")],
        zoom: ZOOM,
        highlight: ["rq"],
      },
      takeaway: "평균은 40%지만 **run queue**는 한때 12였다",
      narration: "10초 동안 늘어난 tick에서 1,600 ÷ 4,000 = 40%가 나오고, 순간값인 run queue는 4초마다 1초쯤 12를 찍는다.",
      mentions: ["1,600÷4,000", "run queue", "12"],
    },
    {
      label: "대기",
      title: "같은 10초에 25%가 기다렸다",
      subtitle: "4절 · PSI cpu",
      diagram: {
        nodes: [REQ("줄을 선다", "warn"), UTIL("40%"), CNT("10초 간격"), RQ("8개 대기"), PSI("기다림 25%", "accent")],
        edges: [E_UTIL, E_RQ, E_PSI],
        pulses: [ask("rq", "psi")],
        zoom: ZOOM,
        highlight: ["psi"],
      },
      takeaway: "**PSI some** 25%는 사용률 40%와 함께 성립한다",
      narration: "4초마다 1초씩 8개 스레드가 기다리므로 PSI some은 25%다. 그 1초에 들어온 요청 하나는 CPU를 받으려고 줄을 선다.",
      mentions: ["PSI some", "25%", "요청 하나"],
    },
    {
      label: "세 질문",
      title: "자원마다 사용률·포화·오류를 묻는다",
      subtitle: "5절 · 이름과 파일",
      diagram: {
        nodes: [REQ("줄을 선다"), UTIL("바쁜 비율"), CNT("counter"), RQ("gauge 포화"), PSI("포화"), USE("세 질문", "accent")],
        edges: [E_UTIL, E_RQ, E_PSI, E_USE],
        zoom: ZOOM,
        highlight: ["use"],
      },
      takeaway: "**USE 격자**는 사용률과 포화를 따로 본다",
      narration: "바빴던 비율이 사용률, 쌓인 일이 포화, 오류 이벤트 수가 오류다. USE 격자는 이 세 질문을 모든 자원에 던진다.",
      mentions: ["사용률", "포화", "USE 격자"],
    },
    {
      label: "격자",
      title: "열두 칸에서 빨간 칸은 CPU 포화뿐",
      subtitle: "6절 · USE 격자",
      diagram: {
        nodes: [REQ("줄을 선다"), UTIL("40% 조용"), CNT("counter"), RQ("12 > 4 CPU", "warn"), PSI("25% 빨강", "warn"), USE("CPU 포화", "accent")],
        edges: [E_UTIL, E_RQ, E_PSI, E_USE],
        pulses: [ask("psi", "use")],
        zoom: ZOOM,
        highlight: ["use"],
      },
      takeaway: "**USE 격자**가 병목을 **CPU 포화** 하나로 좁힌다",
      narration: "네 자원의 열두 칸을 다 채우면 메모리·디스크·네트워크는 조용하고 CPU 포화 칸만 빨갛다. USE 격자의 결론이다.",
      mentions: ["USE 격자", "CPU 포화"],
    },
    {
      label: "평균",
      title: "avg10은 2초 표본을 섞어 천천히 오른다",
      subtitle: "7절 · 지수 평균",
      diagram: {
        nodes: [REQ("줄을 선다"), UTIL("40%"), CNT("total µs"), RQ("12"), PSI("2초마다 섞음", "accent"), USE("CPU 포화")],
        edges: [E_UTIL, E_RQ, E_PSI, E_USE],
        pulses: [ask("rq", "psi")],
        zoom: ZOOM,
        highlight: ["psi", "cnt"],
      },
      takeaway: "**PSI some**의 avg 줄은 늦고 total은 늦지 않다",
      narration: "PSI some의 avg10은 2초마다 새 표본을 섞는 지수 평균이라 30초쯤 걸려 25% 근처에 닿는다. 빨리 보려면 total을 뺀다.",
      mentions: ["PSI some", "total"],
    },
    {
      label: "원문",
      title: "stat.c가 tick을 찍고 psi.c가 섞는다",
      subtitle: "8절 · 커널 원문",
      diagram: {
        nodes: [REQ("줄을 선다"), UTIL("40%"), CNT("stat.c 출력", "accent"), RQ("12"), PSI("psi.c 평균", "accent"), USE("CPU 포화")],
        edges: [E_UTIL, E_RQ, E_PSI, E_USE],
        zoom: ZOOM,
        highlight: ["cnt", "psi"],
      },
      takeaway: "두 숫자는 **stat.c**와 **psi.c**에서 따로 나온다",
      narration: "stat.c는 CPU마다 열 가지 시간을 더해 tick으로 찍고, psi.c는 멈춘 시간을 2초마다 평균에 섞는다.",
      mentions: ["stat.c", "psi.c"],
    },
    {
      label: "내려감",
      title: "perf가 코드를, bpftrace가 이벤트를 찾는다",
      subtitle: "9절 · 표본과 이벤트",
      diagram: {
        nodes: [REQ("줄을 선다"), UTIL("40%"), CNT("여기서 멈춤"), RQ("12"), PSI("25%"), USE("CPU 포화"), BPF("openat 세기", "accent"), PERF("report-gen", "accent")],
        edges: ALL,
        pulses: [ask("use", "perf"), { ...ask("perf", "bpf"), delay: 0.5 }],
        zoom: ZOOM,
        highlight: ["perf", "bpf"],
      },
      takeaway: "**perf 표본**은 report-gen, **bpftrace**는 파일 열기",
      narration: "(가정) perf 표본은 폭주하는 1초의 report-gen을 가리키고, bpftrace는 그 작업이 같은 CSV 파일을 다시 여는 것을 센다.",
      mentions: ["perf 표본", "report-gen", "bpftrace"],
    },
    {
      label: "대시보드",
      title: "대시보드도 같은 /proc 파일을 읽는다",
      subtitle: "10절 · node_exporter",
      diagram: {
        nodes: [REQ("줄을 선다"), UTIL("0.4와 0.25", "accent", "대시보드"), CNT("그대로 전달"), RQ("12"), PSI("total 전달"), USE("CPU 포화"), BPF("openat"), PERF("report-gen")],
        edges: ALL,
        pulses: [ask("cnt", "util")],
        zoom: ZOOM,
        highlight: ["util"],
      },
      takeaway: "**대시보드**의 뺄셈은 PromQL rate()가 한다",
      narration: "수집기는 누적 카운터를 그대로 넘기고 rate()가 뺀다. 대시보드에는 CPU 바쁨 0.4와 대기 0.25가 나온다.",
      mentions: ["누적 카운터", "대시보드"],
    },
    {
      label: "한계",
      title: "평균·늦은 avg·확률 표본을 알고 읽는다",
      subtitle: "11절 · 한계",
      diagram: {
        nodes: [REQ("늦음을 겪음"), UTIL("폭주를 숨김", "warn"), CNT("counter"), RQ("12"), PSI("avg는 늦음", "warn"), USE("CPU 포화"), BPF("root 필요"), PERF("확률", "warn")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["util", "perf"],
      },
      takeaway: "**사용률**은 평균이고 **perf 표본**은 확률이다",
      narration: "사용률은 폭주를 숨기고 PSI의 avg 줄은 늦으며 perf 표본은 확률이다. 호출은 요청 하나를 보낸 사용자의 지표에 건다.",
      mentions: ["사용률", "perf 표본", "요청 하나"],
    },
    {
      label: "예상",
      title: "배치 스레드가 6개라면 숫자는?",
      subtitle: "12절 · 직접 계산",
      diagram: {
        nodes: [REQ("같은 서버"), UTIL("몇 %?", "accent"), CNT("counter"), RQ("6개라면?", "accent"), PSI("몇 %?", "accent"), USE("CPU 포화"), BPF("openat"), PERF("report-gen")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["rq", "psi"],
      },
      takeaway: "**run queue**가 바뀌면 **PSI some**도 다시 센다",
      narration: "같은 서버에서 run queue에 들어오는 배치 스레드가 6개라면 PSI some은 얼마일지, 사용률은 바뀌는지 예상해 보자.",
      mentions: ["run queue", "PSI some", "사용률"],
    },
  ],
};
