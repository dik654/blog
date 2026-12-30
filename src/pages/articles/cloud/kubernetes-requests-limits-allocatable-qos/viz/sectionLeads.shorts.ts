import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림 가운데 기존 Viz가 절 전체를 보이지 못하는 곳
 * (#overview, #black-box, #names, #eviction-order, #source-trace, #boundary, #review-questions).
 * 숫자는 모두 글에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

const POD = (role: string, tone: Tone = "warn") => N("pod", "Pod 하나", role, C[0], R[0], tone);
const NODE = (role: string, tone: Tone = "base") => N("node", "노드", role, C[0], R[1], tone);
const SLOW = (role: string, tone: Tone = "warn") => N("slow", "컨테이너 B", role, C[1], R[0], tone);
const DEAD = (role: string, tone: Tone = "warn") => N("dead", "컨테이너 C", role, C[1], R[1], tone);
const TWO = (role: string, tone: Tone = "accent") => N("two", "두 숫자", role, C[0], R[2], tone);

export const OVERVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-symptom",
  tag: "세 가지 증상",
  question: "세 증상은 어디서 올까?",
  scenes: [
    {
      label: "배치",
      title: "CPU 18%인 노드에서 Pod가 기다린다",
      subtitle: "첫째 증상(가정)",
      diagram: { nodes: [POD("Pending"), NODE("CPU 18%")], edges: [{ from: "pod", to: "node" }], highlight: ["pod"] },
      takeaway: "**Pod 하나**가 Pending에서 움직이지 않는다",
      narration: "(가정) Pod 하나가 Pending인데 노드는 CPU 18%만 쓰고 있다.",
      mentions: ["Pod 하나", "Pending", "CPU 18%"],
    },
    {
      label: "지연",
      title: "CPU 50%인 컨테이너의 p99가 두 배다",
      subtitle: "둘째 증상",
      diagram: { nodes: [POD("Pending"), NODE("CPU 18%"), SLOW("p99 두 배")], edges: [{ from: "pod", to: "node" }], highlight: ["slow"] },
      takeaway: "**컨테이너 B**는 평균이 낮은데도 느리다",
      narration: "다른 팀의 컨테이너 B는 CPU 사용률 50%에서 p99 두 배를 겪었다.",
      mentions: ["컨테이너 B", "p99 두 배"],
    },
    {
      label: "종료",
      title: "또 하나는 로그 없이 다시 시작했다",
      subtitle: "셋째 증상",
      diagram: { nodes: [POD("Pending"), NODE("CPU 18%"), SLOW("p99 두 배"), DEAD("OOMKilled")], edges: [{ from: "pod", to: "node" }], highlight: ["dead"] },
      takeaway: "**컨테이너 C**는 OOMKilled로 끝났다",
      narration: "컨테이너 C는 아무 로그 없이 OOMKilled로 재시작했다.",
      mentions: ["컨테이너 C", "OOMKilled"],
    },
    {
      label: "열쇠",
      title: "세 사건은 두 숫자에서 갈라진다",
      subtitle: "requests와 limits",
      diagram: {
        nodes: [POD("Pending"), NODE("CPU 18%"), SLOW("p99 두 배"), DEAD("OOMKilled"), TWO("requests·limits")],
        edges: [{ from: "pod", to: "node" }],
        highlight: ["two"],
      },
      takeaway: "**두 숫자**를 누가 읽는지 알면 세 사건이 풀린다",
      narration: "두 숫자 requests·limits를 누가 어디서 읽는지가 세 사건의 설명이다.",
      mentions: ["두 숫자", "requests·limits"],
    },
  ],
};

const SPEC = (role: string, tone: Tone = "accent") => N("spec", "Pod spec", role, C[0], R[0], tone);
const SCH = (role: string, tone: Tone = "base") => N("sch", "scheduler", role, C[1], R[0], tone);
const API = (role: string, tone: Tone = "base") => N("api", "API 서버", role, C[0], R[1], tone);
const KUBE = (role: string, tone: Tone = "base") => N("kube", "kubelet", role, C[1], R[1], tone);
const KERN = (role: string, tone: Tone = "base") => N("kern", "커널", role, C[1], R[2], tone);

export const BLACK_BOX_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-readers",
  tag: "읽는 쪽",
  question: "두 숫자는 누가 읽을까?",
  scenes: [
    {
      label: "적기",
      title: "운영자가 Pod spec에 두 숫자를 적는다",
      subtitle: "API 서버가 받는다",
      diagram: { nodes: [SPEC("두 숫자"), API("받아 둠")], edges: [{ from: "spec", to: "api" }], highlight: ["spec", "api"] },
      takeaway: "**Pod spec**에 requests와 limits를 함께 적는다",
      narration: "Pod spec에 적은 두 숫자를 API 서버가 받아 둠으로써 흐름이 시작된다.",
      mentions: ["Pod spec", "두 숫자", "API 서버", "받아 둠"],
    },
    {
      label: "고르기",
      title: "스케줄러는 자원 요청량을 읽는다",
      subtitle: "노드 고르기",
      diagram: {
        nodes: [SPEC("두 숫자"), API("받아 둠"), SCH("requests만", "accent")],
        edges: [{ from: "spec", to: "api" }, { from: "spec", to: "sch" }],
        pulses: [{ from: "spec", to: "sch", kind: "request" }],
        highlight: ["sch"],
      },
      takeaway: "**scheduler**의 판정 재료는 requests다",
      narration: "scheduler는 requests만 보고 노드를 고른다.",
      mentions: ["scheduler", "requests만"],
    },
    {
      label: "적어 넣기",
      title: "고른 노드의 kubelet이 limits를 쓴다",
      subtitle: "cgroup에 기록",
      diagram: {
        nodes: [SPEC("두 숫자"), API("받아 둠"), SCH("requests만"), KUBE("limits 씀", "accent")],
        edges: [{ from: "spec", to: "api" }, { from: "spec", to: "sch" }, { from: "sch", to: "kube" }],
        pulses: [{ from: "sch", to: "kube", kind: "request" }],
        highlight: ["kube"],
      },
      takeaway: "**kubelet**은 limits를 컨테이너의 cgroup에 쓴다",
      narration: "고른 노드의 kubelet이 limits 씀 단계에서 컨테이너의 cgroup을 만든다.",
      mentions: ["kubelet", "limits 씀"],
    },
    {
      label: "집행",
      title: "그 뒤로는 리눅스 커널이 지킨다",
      subtitle: "한도 집행",
      diagram: {
        nodes: [SPEC("두 숫자"), API("받아 둠"), SCH("requests만"), KUBE("limits 씀"), KERN("한도 집행", "accent")],
        edges: [{ from: "spec", to: "api" }, { from: "spec", to: "sch" }, { from: "sch", to: "kube" }, { from: "kube", to: "kern" }],
        pulses: [{ from: "kube", to: "kern", kind: "payload" }],
        highlight: ["kern"],
      },
      takeaway: "**커널**이 cgroup의 한도를 집행한다",
      narration: "이때부터 한도 집행은 Kubernetes가 아니라 커널의 일이다.",
      mentions: ["커널", "한도 집행"],
    },
  ],
};

const REQS = (role: string, tone: Tone = "base") => N("reqs", "requests", role, C[0], R[0], tone);
const LIMS = (role: string, tone: Tone = "base") => N("lims", "limits", role, C[0], R[1], tone);
const ALC = (role: string, tone: Tone = "store") => N("alc", "Allocatable", role, C[1], R[0], tone);
const CLS = (role: string, tone: Tone = "accent") => N("cls", "QoS class", role, C[1], R[1], tone);

export const NAMES_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-names",
  tag: "표준 이름",
  question: "세 이름은 무엇일까?",
  scenes: [
    {
      label: "두 값",
      title: "예약은 requests, 상한은 limits다",
      subtitle: "컨테이너의 값",
      diagram: { nodes: [REQS("예약", "accent"), LIMS("상한", "accent")], highlight: ["reqs", "lims"] },
      takeaway: "**requests**는 장부에, **limits**는 cgroup에 쓰인다",
      narration: "컨테이너가 확보해 달라는 예약이 requests이고, 넘을 수 없는 상한이 limits다.",
      mentions: ["requests", "limits", "예약", "상한"],
    },
    {
      label: "노드 몫",
      title: "노드가 Pod에 내주는 몫에도 이름이 있다",
      subtitle: "Allocatable",
      diagram: {
        nodes: [REQS("예약"), LIMS("상한"), ALC("노드의 몫")],
        edges: [{ from: "reqs", to: "alc" }],
        highlight: ["alc"],
      },
      takeaway: "**Allocatable**은 requests 합이 넘지 못하는 선이다",
      narration: "Capacity에서 예약과 eviction 하한을 뺀 노드의 몫이 Allocatable이다.",
      mentions: ["Allocatable", "노드의 몫"],
    },
    {
      label: "등급",
      title: "두 값을 적은 모양이 등급이 된다",
      subtitle: "QoS class",
      diagram: {
        nodes: [REQS("예약"), LIMS("상한"), ALC("노드의 몫"), CLS("세 가지")],
        edges: [{ from: "reqs", to: "alc" }, { from: "lims", to: "cls" }],
        highlight: ["cls"],
      },
      takeaway: "**QoS class**는 Guaranteed·Burstable·BestEffort 세 가지다",
      narration: "requests와 limits의 조합으로 QoS class가 세 가지 가운데 하나로 정해진다.",
      mentions: ["QoS class", "세 가지", "requests", "limits"],
      textOnly: ["Guaranteed", "Burstable", "BestEffort"],
    },
  ],
};

const LOW = (role: string, tone: Tone = "warn") => N("low", "노드 메모리", role, C[0], R[0], tone);
const MGR = (role: string, tone: Tone = "accent") => N("mgr", "kubelet", role, C[0], R[1], tone);
const A = (role: string, tone: Tone = "base") => N("a", "Pod A", role, C[1], R[0], tone);
const B = (role: string, tone: Tone = "base") => N("b", "Pod B", role, C[1], R[1], tone);
const CC = (role: string, tone: Tone = "store") => N("c", "Pod C", role, C[0], R[2], tone);

export const EVICTION_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-evict",
  tag: "축출 순서",
  question: "누가 먼저 나갈까?",
  scenes: [
    {
      label: "모자람",
      title: "노드 메모리가 하한 아래로 내려간다",
      subtitle: "kubelet의 일",
      diagram: { nodes: [LOW("하한 아래"), MGR("Pod를 고름")], edges: [{ from: "low", to: "mgr" }], highlight: ["low", "mgr"] },
      takeaway: "**kubelet**이 Pod를 골라 내보낸다",
      narration: "노드 메모리의 남은 양이 하한 아래가 되면 kubelet이 Pod를 고름으로써 대응한다.",
      mentions: ["노드 메모리", "kubelet", "하한 아래", "Pod를 고름"],
    },
    {
      label: "초과",
      title: "요청을 넘긴 A와 B가 앞줄이다",
      subtitle: "초과량(가정)",
      diagram: {
        nodes: [LOW("하한 아래"), MGR("Pod를 고름"), A("+1Gi", "warn"), B("+0.5Gi", "warn")],
        edges: [{ from: "low", to: "mgr" }],
        highlight: ["a", "b"],
      },
      takeaway: "**Pod A**의 초과량이 **Pod B**보다 크다",
      narration: "(가정) Pod A는 request보다 +1Gi, request가 없는 Pod B는 +0.5Gi를 더 쓴다.",
      mentions: ["Pod A", "Pod B", "+1Gi", "+0.5Gi"],
    },
    {
      label: "순서",
      title: "request 안에 있는 C는 마지막이다",
      subtitle: "Priority가 같을 때",
      diagram: {
        nodes: [LOW("하한 아래"), MGR("Pod를 고름"), A("1번째", "warn"), B("2번째", "warn"), CC("마지막")],
        edges: [{ from: "low", to: "mgr" }],
        highlight: ["c"],
      },
      takeaway: "**Pod C**는 request 안이라 마지막에 남는다",
      narration: "Priority가 같으면 Pod A가 1번째, Pod B가 2번째이고 Pod C가 마지막이다. QoS 이름만으로 정한 순서가 아니다.",
      mentions: ["Pod A", "Pod B", "Pod C", "1번째", "2번째", "마지막"],
    },
  ],
};

const FIT = (role: string, tone: Tone = "base") => N("fit", "fit.go", role, C[0], R[0], tone);
const HELP = (role: string, tone: Tone = "base") => N("help", "helpers 파일", role, C[1], R[0], tone);
const MGRF = (role: string, tone: Tone = "base") => N("cgm", "cgroup 관리", role, C[1], R[1], tone);
const DEF = (role: string, tone: Tone = "base") => N("def", "defaults 파일", role, C[0], R[2], tone);
const SUM = (role: string, tone: Tone = "base") => N("sum", "nodeInfo", role, C[0], R[1], tone);

export const SOURCE_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-source",
  tag: "v1.37.1 원문",
  question: "계산은 어느 파일에 있을까?",
  scenes: [
    {
      label: "비교",
      title: "fit.go가 남은 몫과 요청을 비교한다",
      subtitle: "scheduler",
      diagram: { nodes: [FIT("남은 몫 비교", "accent"), SUM("requests 합")], edges: [{ from: "sum", to: "fit" }], highlight: ["fit", "sum"] },
      takeaway: "**fit.go**는 Allocatable에서 requests 합을 뺀다",
      narration: "scheduler 쪽 fit.go의 남은 몫 비교가 4절의 판정이고, nodeInfo의 requests 합을 읽는다.",
      mentions: ["fit.go", "남은 몫 비교", "nodeInfo", "requests 합"],
    },
    {
      label: "변환",
      title: "limit은 μs로, request는 shares로 바뀐다",
      subtitle: "kubelet",
      diagram: {
        nodes: [FIT("남은 몫 비교"), SUM("requests 합"), HELP("quota·shares", "accent")],
        edges: [{ from: "sum", to: "fit" }],
        highlight: ["help"],
      },
      takeaway: "**helpers 파일**이 quota와 shares를 만든다",
      narration: "kubelet의 helpers 파일 helpers_linux.go에 quota·shares 식이 있다.",
      mentions: ["helpers 파일", "quota·shares"],
    },
    {
      label: "비율",
      title: "cgroup v2에서는 shares가 weight가 된다",
      subtitle: "getCPUWeight",
      diagram: {
        nodes: [FIT("남은 몫 비교"), SUM("requests 합"), HELP("quota·shares"), MGRF("weight 변환", "accent")],
        edges: [{ from: "sum", to: "fit" }, { from: "help", to: "cgm" }],
        highlight: ["cgm"],
      },
      takeaway: "**cgroup 관리** 코드가 shares를 weight로 옮긴다",
      narration: "cgroup 관리 코드 cgroup_manager_linux.go의 weight 변환이 그 뒤를 잇는다.",
      mentions: ["cgroup 관리", "weight 변환"],
    },
    {
      label: "기본값",
      title: "적지 않아도 정해져 있는 값이 있다",
      subtitle: "주기와 하한",
      diagram: {
        nodes: [FIT("남은 몫 비교"), SUM("requests 합"), HELP("quota·shares"), MGRF("weight 변환"), DEF("100ms·100Mi", "accent")],
        edges: [{ from: "sum", to: "fit" }, { from: "help", to: "cgm" }],
        highlight: ["def"],
      },
      takeaway: "**defaults 파일**에 주기와 eviction 하한이 있다",
      narration: "두 defaults 파일은 CFS 주기와 메모리 eviction 하한의 기본값 100ms·100Mi를 둔다.",
      mentions: ["defaults 파일", "100ms·100Mi"],
    },
  ],
};

const BOOK = (role: string, tone: Tone = "store") => N("book", "requests 장부", role, C[0], R[0], tone);
const USE = (role: string, tone: Tone = "warn") => N("use", "실제 사용량", role, C[0], R[1], tone);
const CFS = (role: string, tone: Tone = "base") => N("cfs", "CPU 상한", role, C[1], R[0], tone);
const MEASURE = (role: string, tone: Tone = "accent") => N("meas", "실측 기록", role, C[1], R[1], tone);

export const BOUNDARY_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-limit",
  tag: "적용 범위",
  question: "두 숫자가 못 하는 것은?",
  scenes: [
    {
      label: "장부",
      title: "요청량이 한도에 닿아도 CPU 사용률은 낮을 수 있다",
      subtitle: "예약과 사용",
      diagram: { nodes: [BOOK("가득 참"), USE("낮을 수 있음")], highlight: ["book", "use"] },
      takeaway: "**requests 장부**는 **실제 사용량**이 아니다",
      narration: "requests 장부가 가득 참이어도 실제 사용량은 낮을 수 있음을 4절에서 봤다.",
      mentions: ["requests 장부", "실제 사용량", "가득 참", "낮을 수 있음"],
    },
    {
      label: "평균",
      title: "평균이 낮아도 주기 안에서 멈춘다",
      subtitle: "CPU limit",
      diagram: { nodes: [BOOK("가득 참"), USE("평균 50%"), CFS("주기마다 제한", "accent")], highlight: ["cfs"] },
      takeaway: "**CPU 상한**은 평균 사용률이 아니라 주기 안 시간을 막는다",
      narration: "CPU 상한은 주기마다 제한이라 평균 50%에서도 지연이 늘 수 있다.",
      mentions: ["CPU 상한", "주기마다 제한", "평균 50%"],
    },
    {
      label: "확인",
      title: "적정 값은 돌려 보고 정해야 한다",
      subtitle: "실측",
      diagram: {
        nodes: [BOOK("가득 참"), USE("평균 50%"), CFS("주기마다 제한"), MEASURE("cpu.stat 등")],
        edges: [{ from: "use", to: "meas" }],
        highlight: ["meas"],
      },
      takeaway: "**실측 기록**과 허용 지연이 있어야 값을 정한다",
      narration: "이 글의 숫자는 손계산이다. 실측 기록은 cpu.stat 등에서 다시 읽는다.",
      mentions: ["실측 기록", "cpu.stat 등"],
    },
  ],
};

const Q1 = (role: string, tone: Tone = "accent") => N("q1", "노드 몫", role, C[0], R[0], tone);
const Q2 = (role: string, tone: Tone = "accent") => N("q2", "새 Pod", role, C[1], R[0], tone);
const A1 = (role: string) => N("a1", "Allocatable", role, C[0], R[1]);
const A2 = (role: string) => N("a2", "판정과 등급", role, C[1], R[1]);
const A3 = (role: string) => N("a3", "quota 소진", role, C[1], R[2]);
const Q3 = (role: string, tone: Tone = "accent") => N("q3", "스레드 8개", role, C[0], R[2], tone);

export const REVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8r-quiz",
  tag: "예상 문제",
  question: "하나를 바꾸면 어떻게 될까?",
  scenes: [
    {
      label: "예약",
      title: "예약 설정을 바꾸면 노드 몫은?",
      subtitle: "첫째 질문",
      diagram: { nodes: [Q1("하한 100Mi?"), A1("얼마?")], edges: [{ from: "q1", to: "a1" }], highlight: ["q1", "a1"] },
      takeaway: "**노드 몫**을 다시 빼 본다",
      narration: "evictionHard를 기본값인 하한 100Mi로 되돌리고 systemReserved를 지우면 노드 몫은?",
      mentions: ["노드 몫", "하한 100Mi"],
      textOnly: ["evictionHard", "systemReserved"],
    },
    {
      label: "Pod",
      title: "limits만 적은 Pod는 어떻게 판정될까?",
      subtitle: "둘째 질문",
      diagram: {
        nodes: [Q1("하한 100Mi?"), A1("얼마?"), Q2("limits cpu 2"), A2("무엇?")],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }],
        highlight: ["q2", "a2"],
      },
      takeaway: "**새 Pod**의 판정과 cgroup 값을 예상한다",
      narration: "새 Pod가 limits cpu 2만 적었다면 판정, 등급, cpu.max, cpu.weight는?",
      mentions: ["새 Pod", "limits cpu 2"],
    },
    {
      label: "주기",
      title: "스레드가 8개면 언제 멈출까?",
      subtitle: "셋째 질문",
      diagram: {
        nodes: [Q1("하한 100Mi?"), A1("얼마?"), Q2("limits cpu 2"), A2("무엇?"), Q3("limit 2 CPU"), A3("몇 ms?")],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }, { from: "q3", to: "a3" }],
        highlight: ["q3", "a3"],
      },
      takeaway: "**스레드 8개**의 소진 시각과 멈춤을 계산한다",
      narration: "limit 2 CPU에서 스레드 8개가 돌면 몇 ms에 quota가 끝날까?",
      mentions: ["스레드 8개", "limit 2 CPU"],
    },
  ],
};
