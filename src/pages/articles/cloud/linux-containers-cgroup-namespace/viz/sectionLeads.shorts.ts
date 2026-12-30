import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 가운데 기존 Viz가 절 전체를 보이지 못하는 네 곳(#overview, #kubelet-translation, #boundary, #review-questions).
 * 숫자는 모두 글에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const APP = (role: string, tone: Tone = "base") => N("app", "API 컨테이너", role, C[0], R[0], tone);
const SIDE = (role: string, tone: Tone = "base") => N("side", "옆 컨테이너", role, C[1], R[1], tone);
const CG = (role: string, tone: Tone = "accent") => N("cg", "cgroup", role, C[1], R[0], tone);
const NS = (role: string, tone: Tone = "accent") => N("ns", "namespace", role, C[0], R[1], tone);
const CAP = (role: string, tone: Tone = "accent") => N("cap", "capability", role, C[0], R[2], tone);

export const OVERVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "ccg-symptom",
  tag: "증상과 원인",
  question: "네 증상은 어디서 올까?",
  scenes: [
    {
      label: "지연",
      title: "사용률 12%인데 요청은 100ms씩 튄다",
      subtitle: "첫째 증상(가정)",
      diagram: { nodes: [APP("100ms 지연", "warn"), SIDE("같은 노드")], highlight: ["app"] },
      takeaway: "**API 컨테이너**의 CPU limit은 500m이다",
      narration: "(가정) API 컨테이너의 CPU 사용률은 12%인데 p99에서 100ms 지연이 나타난다.",
      mentions: ["API 컨테이너", "100ms 지연"],
    },
    {
      label: "옆",
      title: "옆에서는 이름이 다르고 80번이 막힌다",
      subtitle: "나머지 세 증상",
      diagram: { nodes: [APP("100ms 지연", "warn"), SIDE("80번 거절", "warn")], highlight: ["side"] },
      takeaway: "**옆 컨테이너**는 hostname도 ps 목록도 다르다",
      narration: "옆 컨테이너는 hostname이 다르고 ps에는 자기 프로세스만 보이며, 80번 거절로 Permission denied를 받는다.",
      mentions: ["옆 컨테이너", "80번 거절"],
    },
    {
      label: "두 원인",
      title: "지연과 이름은 서로 다른 장치에서 온다",
      subtitle: "양과 보이는 것",
      diagram: {
        nodes: [APP("100ms 지연"), SIDE("80번 거절"), CG("지연의 원인"), NS("이름과 PID")],
        edges: [{ from: "app", to: "cg" }, { from: "side", to: "ns" }],
        highlight: ["cg", "ns"],
      },
      takeaway: "**cgroup**은 지연을, **namespace**는 이름과 PID를 만든다",
      narration: "지연의 원인은 cgroup의 양 제한이고, 이름과 PID의 차이는 namespace에서 온다.",
      mentions: ["cgroup", "namespace", "지연의 원인", "이름과 PID"],
    },
    {
      label: "권한",
      title: "80번 거절은 세 번째 장치의 결과다",
      subtitle: "권한",
      diagram: {
        nodes: [APP("100ms 지연"), SIDE("80번 거절"), CG("지연의 원인"), NS("이름과 PID"), CAP("bind 거절")],
        edges: [{ from: "app", to: "cg" }, { from: "side", to: "ns" }],
        highlight: ["cap"],
      },
      takeaway: "**capability**와 사용자 ID가 무엇을 할 수 있는지 정한다",
      narration: "bind 거절은 capability와 사용자 ID에서 온다.",
      mentions: ["capability", "bind 거절"],
    },
  ],
};

const SPEC = (role: string, tone: Tone = "base") => N("spec", "Pod spec", role, C[0], R[0], tone);
const SHARES = (role: string, tone: Tone = "base") => N("shares", "shares", role, C[1], R[0], tone);
const WEIGHT = (role: string, tone: Tone = "store") => N("weight", "cpu.weight", role, C[1], R[1], tone);
const MAX = (role: string, tone: Tone = "store") => N("max", "cpu.max", role, C[0], R[1], tone);
const KERNEL = (role: string, tone: Tone = "base") => N("kernel", "커널 저장값", role, C[1], R[2], tone);

export const KUBELET_LEAD_SHORT: ShortExplainerSpec = {
  id: "ccg-kubelet",
  tag: "kubelet의 번역",
  question: "500m은 어떤 숫자가 될까?",
  scenes: [
    {
      label: "비율",
      title: "requests는 shares로 먼저 바뀐다",
      subtitle: "1 CPU = 1024 shares",
      diagram: {
        nodes: [SPEC("requests 500m"), SHARES("512", "accent"), MAX("limit은?", "muted")],
        edges: [{ from: "spec", to: "shares" }],
        pulses: [{ from: "spec", to: "shares", kind: "payload" }],
        highlight: ["shares"],
      },
      takeaway: "**requests 500m**은 먼저 shares **512**가 된다",
      narration: "kubelet은 requests 500m을 1024를 곱해 1000으로 나눈 512로 바꾼다.",
      mentions: ["requests 500m", "512", "shares"],
    },
    {
      label: "weight",
      title: "shares를 cpu.weight의 범위에 맞춰 환산한다",
      subtitle: "범위 1~10000",
      diagram: {
        nodes: [SPEC("requests 500m"), SHARES("512"), MAX("limit은?", "muted"), WEIGHT("20", "accent")],
        edges: [{ from: "spec", to: "shares" }, { from: "shares", to: "weight" }],
        pulses: [{ from: "shares", to: "weight", kind: "payload" }],
        highlight: ["weight"],
      },
      takeaway: "**cpu.weight**는 상한이 아니라 경합 때의 비율이다",
      narration: "선형식을 거치면 512 shares는 cpu.weight 20이 된다.",
      mentions: ["cpu.weight", "shares"],
    },
    {
      label: "상한",
      title: "limits로 100ms마다 쓸 수 있는 CPU 시간을 정한다",
      subtitle: "500m은 50000µs",
      diagram: {
        nodes: [SPEC("limits 500m"), SHARES("512"), WEIGHT("20"), MAX("50000 100000", "accent")],
        edges: [{ from: "spec", to: "shares" }, { from: "shares", to: "weight" }, { from: "spec", to: "max" }],
        pulses: [{ from: "spec", to: "max", kind: "payload" }],
        highlight: ["max"],
      },
      takeaway: "**cpu.max**의 첫 숫자가 주기마다 쓸 수 있는 시간이다",
      narration: "limits 500m은 500에 100000을 곱해 1000으로 나눈 값이라 cpu.max에는 50000 100000이 쓰인다.",
      mentions: ["cpu.max", "limits 500m", "50000 100000"],
    },
    {
      label: "커널",
      title: "커널은 weight를 다시 shares로 적는다",
      subtitle: "weight 100 = shares 1024",
      diagram: {
        nodes: [SPEC("limits 500m"), SHARES("512"), WEIGHT("20"), MAX("50000 100000"), KERNEL("205", "accent")],
        edges: [{ from: "spec", to: "shares" }, { from: "shares", to: "weight" }, { from: "spec", to: "max" }, { from: "weight", to: "kernel" }],
        pulses: [{ from: "weight", to: "kernel", kind: "payload" }],
        highlight: ["kernel"],
      },
      takeaway: "**커널 저장값**은 달라도 Pod끼리의 비율은 남는다",
      narration: "weight 20은 커널 저장값 205가 된다. 500m·1000m·2000m의 1:2:4 비율은 두 번 바뀌어도 거의 그대로다.",
      mentions: ["커널 저장값"],
    },
  ],
};

const STAT = (role: string, tone: Tone = "base") => N("stat", "cpu.stat", role, C[0], R[0], tone);
const EVENTS = (role: string, tone: Tone = "base") => N("events", "memory.events", role, C[1], R[1], tone);
const PRESSURE = (role: string, tone: Tone = "base") => N("pressure", "pressure", role, C[0], R[1], tone);
const CPUFIX = (role: string, tone: Tone = "base") => N("cpufix", "CPU 처방", role, C[0], R[2], tone);
const MEMFIX = (role: string, tone: Tone = "base") => N("memfix", "메모리 처방", role, C[1], R[2], tone);
const PERM = (role: string, tone: Tone = "base") => N("perm", "권한 처방", role, C[1], R[3], tone);

export const BOUNDARY_LEAD_SHORT: ShortExplainerSpec = {
  id: "ccg-diagnose",
  tag: "진단과 처방",
  question: "어느 파일부터 볼까?",
  scenes: [
    {
      label: "세기",
      title: "멈춤과 선은 cgroup 파일에 남는다",
      subtitle: "cpu.stat과 memory.events",
      diagram: { nodes: [STAT("멈춘 횟수", "accent"), EVENTS("닿은 선", "accent")], highlight: ["stat", "events"] },
      takeaway: "사용률 그래프 대신 **cpu.stat**과 **memory.events**를 본다",
      narration: "cpu.stat은 멈춘 횟수를, memory.events는 high와 max 가운데 닿은 선을 보여 준다.",
      mentions: ["cpu.stat", "memory.events", "멈춘 횟수", "닿은 선"],
    },
    {
      label: "시간",
      title: "그 때문에 얼마나 멈췄는지 더 본다",
      subtitle: "pressure 파일",
      diagram: { nodes: [STAT("멈춘 횟수"), EVENTS("닿은 선"), PRESSURE("some·full", "accent")], highlight: ["pressure"] },
      takeaway: "**pressure** 파일이 멈춘 시간의 비율을 알려 준다",
      narration: "cpu.pressure와 memory.pressure의 some·full은 자원 때문에 멈춘 비율이며, 이 파일들이 pressure 축이다.",
      mentions: ["pressure", "some·full"],
    },
    {
      label: "처방",
      title: "증상에 맞는 한도와 권한을 고친다",
      subtitle: "CPU, 메모리, 권한",
      diagram: {
        nodes: [STAT("멈춘 횟수"), EVENTS("닿은 선"), PRESSURE("some·full"), CPUFIX("limit 조정", "accent"), MEMFIX("경보 설계", "accent")],
        edges: [{ from: "pressure", to: "cpufix" }],
        highlight: ["cpufix", "memfix"],
      },
      takeaway: "**CPU 처방**과 **메모리 처방**은 따로다",
      narration: "CPU 처방은 limit 조정이고, 메모리 처방은 경보 설계다.",
      mentions: ["CPU 처방", "메모리 처방", "limit 조정", "경보 설계"],
    },
    {
      label: "권한",
      title: "권한은 필요한 비트만 돌려준다",
      subtitle: "drop ALL에서 출발",
      diagram: {
        nodes: [STAT("멈춘 횟수"), EVENTS("닿은 선"), PRESSURE("some·full"), CPUFIX("limit 조정"), MEMFIX("경보 설계"), PERM("필요한 비트", "accent")],
        edges: [{ from: "pressure", to: "cpufix" }],
        highlight: ["perm"],
      },
      takeaway: "**권한 처방**은 한도 조정과 별개다",
      narration: "권한 처방은 drop ALL에서 출발해 필요한 비트만 돌려주는 것이다.",
      mentions: ["권한 처방", "필요한 비트"],
    },
  ],
};

const Q1 = (role: string, tone: Tone = "base") => N("q1", "스레드 둘", role, C[0], R[0], tone);
const Q2 = (role: string, tone: Tone = "base") => N("q2", "Pod 250m", role, C[0], R[1], tone);
const Q3 = (role: string, tone: Tone = "base") => N("q3", "route 추가", role, C[0], R[2], tone);
const A1 = (role: string, tone: Tone = "muted") => N("a1", "시각 두 개", role, C[1], R[0], tone);
const A2 = (role: string, tone: Tone = "muted") => N("a2", "숫자 두 개", role, C[1], R[1], tone);
const A3 = (role: string, tone: Tone = "muted") => N("a3", "성공 여부", role, C[1], R[2], tone);

export const REVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "ccg-review",
  tag: "예상해 보기",
  question: "조건을 바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "quota",
      title: "스레드를 둘로 줄이면 언제 바닥날까?",
      subtitle: "요청당 2 × 30ms",
      diagram: { nodes: [Q1("2 × 30ms", "accent"), A1("?"), Q2("다음 질문", "muted")], edges: [{ from: "q1", to: "a1" }], highlight: ["q1"] },
      takeaway: "**스레드 둘**일 때 바닥나는 시각과 끝나는 시각을 센다",
      narration: "quota 50ms는 그대로 두고 스레드 둘로 바꾼 뒤 시각 두 개를 예상한다.",
      mentions: ["스레드 둘", "시각 두 개"],
    },
    {
      label: "weight",
      title: "requests 250m은 어떤 비율이 될까?",
      subtitle: "weight와 커널 저장값",
      diagram: {
        nodes: [Q1("2 × 30ms"), A1("?"), Q2("requests", "accent"), A2("?")],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }],
        highlight: ["q2"],
      },
      takeaway: "**Pod 250m**의 weight와 shares를 계산한다",
      narration: "Pod 250m이 받는 cpu.weight와 커널이 저장하는 shares, 곧 숫자 두 개를 예상한다.",
      mentions: ["Pod 250m", "숫자 두 개"],
    },
    {
      label: "권한",
      title: "기본 컨테이너에서 route를 추가할 수 있을까?",
      subtitle: "CapEff 00000000a80425fb",
      diagram: {
        nodes: [Q1("2 × 30ms"), A1("?"), Q2("requests"), A2("?"), Q3("ip route add", "accent"), A3("?")],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }, { from: "q3", to: "a3" }],
        highlight: ["q3"],
      },
      takeaway: "**route 추가**를 결정하는 비트를 찾는다",
      narration: "route 추가에 필요한 비트를 bitmap에서 찾아 성공 여부를 예상한다.",
      mentions: ["route 추가", "성공 여부"],
    },
  ],
};
