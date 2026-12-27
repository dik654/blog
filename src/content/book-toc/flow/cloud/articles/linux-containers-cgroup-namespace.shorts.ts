// 장면 1 overview, 2 black-box, 3 small-case, 4 names, 5 kubelet-translation, 6 memory-high-max,
// 장면 7 psi, 8 namespaces, 9 capabilities, 10 kernel-source, 11 boundary, 12 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/linux-containers-cgroup-namespace. 장 흐름(커널과 자원)의 "격리·한도" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 요청 하나(C0·R0)이고, 요청이 도는 컨테이너에 씌운 세 겹(cgroup·namespace·capability)이 절마다 하나씩 열린다.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_linux-kernel-basics_contract.md
 */
const ZOOM = { path: ["Cloud", "커널", "격리·한도"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "요청 하나", role, C[0], R[0], tone);
const CTR = (role: string, tone: Tone = "base") => N("ctr", "컨테이너", role, C[1], R[0], tone);
const NS = (role: string, tone: Tone = "base") => N("ns", "namespace", role, C[0], R[1], tone);
const CG = (role: string, tone: Tone = "base") => N("cg", "cgroup", role, C[1], R[1], tone);
const CAP = (role: string, tone: Tone = "base") => N("cap", "capability", role, C[0], R[2], tone);
const KUBE = (role: string, tone: Tone = "base") => N("kube", "kubelet", role, C[1], R[2], tone);
const MEM = (role: string, tone: Tone = "base") => N("mem", "메모리 두 선", role, C[0], R[3], tone);
const PSI = (role: string, tone: Tone = "base") => N("psi", "PSI", role, C[1], R[3], tone);

const IN: ShortEdge = { from: "req", to: "ctr" };
const LIMIT: ShortEdge = { from: "ctr", to: "cg" };
const WRITE: ShortEdge = { from: "kube", to: "cg" };
const RUN = { from: "req", to: "ctr", kind: "request" as const };

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-ccg-box",
  tag: "컨테이너의 세 겹",
  question: "12%인데 왜 멈출까?",
  scenes: [
    {
      label: "증상",
      title: "CPU는 12%인데 요청은 100ms씩 멈춘다",
      subtitle: "1절 · 증상",
      diagram: {
        nodes: [REQ("p99가 튄다", "warn"), CTR("12% 사용"), CG("limit 500m")],
        edges: [IN, LIMIT],
        pulses: [RUN],
        zoom: ZOOM,
        highlight: ["req"],
      },
      takeaway: "**요청 하나**가 멈춘 까닭은 평균 사용률만 봐서는 모른다",
      narration: "(가정) limit 500m인 컨테이너에서 CPU 사용률은 12%인데, 요청 하나의 p99 지연은 100ms 단위로 튄다.",
      mentions: ["요청 하나", "컨테이너", "limit 500m"],
      textOnly: ["cgroup"],
    },
    {
      label: "세 겹",
      title: "컨테이너는 프로세스에 세 겹을 씌운 것이다",
      subtitle: "2절 · 세 가지 설정",
      diagram: {
        nodes: [REQ("프로세스 안"), CTR("프로세스 묶음"), NS("무엇이 보이나", "accent"), CG("얼마나 쓰나", "accent")],
        edges: [IN, LIMIT],
        zoom: ZOOM,
        highlight: ["ns", "cg"],
      },
      takeaway: "**cgroup**은 양을, **namespace**는 보이는 것을 정한다",
      narration: "런타임은 clone 플래그로 namespace를 나누고 디렉터리의 파일에 cgroup 한도를 쓴다. 세 번째 겹인 권한은 뒤에서 연다.",
      mentions: ["cgroup", "namespace"],
    },
    {
      label: "멈춤",
      title: "50ms를 12.5ms 만에 다 쓰고 87.5ms를 쉰다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [REQ("102.5ms 걸림", "warn"), CTR("4 스레드×15ms"), NS("무엇이 보이나"), CG("100ms 중 50ms", "accent")],
        edges: [IN, LIMIT],
        pulses: [{ from: "ctr", to: "cg", kind: "request" }],
        zoom: ZOOM,
        highlight: ["cg"],
      },
      takeaway: "**cgroup**의 몫이 바닥나면 다음 주기까지 멈춘다",
      narration: "(가정) 네 스레드가 15ms씩 일하면 cgroup의 100ms 중 50ms가 12.5ms 만에 사라지고, 요청은 102.5ms 걸린다.",
      mentions: ["cgroup", "100ms 중 50ms", "102.5ms"],
    },
    {
      label: "이름",
      title: "weight는 비율이고 max는 상한이다",
      subtitle: "4절 · cgroup v2 파일",
      diagram: {
        nodes: [REQ("상한에 걸림"), CTR("한 디렉터리"), NS("무엇이 보이나"), CG("weight·max", "accent")],
        edges: [IN, LIMIT],
        zoom: ZOOM,
        highlight: ["cg"],
      },
      takeaway: "**weight·max** 가운데 요청을 멈춘 것은 상한인 max다",
      narration: "cgroup 파일 weight·max는 역할이 다르다. cpu.weight는 CPU가 모자랄 때의 비율이고 cpu.max는 남아돌아도 걸리는 상한이다.",
      mentions: ["cgroup", "weight·max"],
    },
    {
      label: "번역",
      title: "requests는 weight로, limits는 max로 바뀐다",
      subtitle: "5절 · kubelet",
      diagram: {
        nodes: [REQ("500m 요청"), CTR("Pod spec"), NS("무엇이 보이나"), CG("20·50000"), KUBE("500m 번역", "accent")],
        edges: [IN, LIMIT, WRITE],
        pulses: [{ from: "kube", to: "cg", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["kube"],
      },
      takeaway: "**kubelet**이 500m을 weight 20과 quota 50000으로 적는다",
      narration: "kubelet은 requests.cpu 500m을 cpu.weight 20으로, limits.cpu 500m을 cpu.max의 50000으로 바꿔 cgroup에 쓴다.",
      mentions: ["kubelet", "cgroup", "500m"],
    },
    {
      label: "메모리",
      title: "첫 선을 넘으면 느려지고 둘째 선은 벽이다",
      subtitle: "6절 · high와 max(가정)",
      diagram: {
        nodes: [REQ("할당한다"), CTR("Pod spec"), NS("무엇이 보이나"), CG("파일 한도"), KUBE("high는 max"), MEM("1.8·2 GiB", "accent")],
        edges: [IN, LIMIT, WRITE],
        zoom: ZOOM,
        highlight: ["mem"],
      },
      takeaway: "**메모리 두 선** 가운데 high는 늦추고 max는 죽일 수 있다",
      narration: "(가정) 1.8·2 GiB로 두 선을 두면 메모리 두 선 사이에서 할당이 느려진다. 기본 kubelet은 high는 max로 적어 그 구간이 없다.",
      mentions: ["메모리 두 선", "1.8·2 GiB", "high는 max", "kubelet"],
    },
    {
      label: "압력",
      title: "쓴 양이 아니라 멈춘 시간을 센다",
      subtitle: "7절 · PSI",
      diagram: {
        nodes: [REQ("기다린다"), CTR("Pod spec"), NS("무엇이 보이나"), CG("파일 한도"), KUBE("파일 작성"), MEM("1.8·2 GiB"), PSI("some·full", "accent")],
        edges: [IN, LIMIT, WRITE],
        zoom: ZOOM,
        highlight: ["psi"],
      },
      takeaway: "**PSI**는 사용률이 말하지 않는 기다린 시간을 센다",
      narration: "PSI의 some·full은 자원 때문에 하나라도 멈춘 비율과 전부가 멈춘 비율이다.",
      mentions: ["PSI", "some·full"],
    },
    {
      label: "보이는 것",
      title: "여덟 가지 번호판은 바꿔도 양은 그대로다",
      subtitle: "8절 · namespace",
      diagram: {
        nodes: [REQ("localhost 공유"), CTR("각자 PID 1"), NS("여덟 종류", "accent"), CG("양은 여기"), KUBE("파일 작성"), MEM("1.8·2 GiB"), PSI("some·full")],
        edges: [IN, LIMIT, WRITE],
        zoom: ZOOM,
        highlight: ["ns"],
      },
      takeaway: "**namespace**는 보이는 것만 나누고 CPU·메모리 양은 못 나눈다",
      narration: "namespace는 여덟 종류다. 한 Pod의 컨테이너는 network를 함께 쓰고 PID는 따로 세지만, 양의 한도는 cgroup에만 있다.",
      mentions: ["namespace", "여덟 종류", "cgroup"],
    },
    {
      label: "권한",
      title: "root 권한은 41개 비트이고 기본은 14개다",
      subtitle: "9절 · capability",
      diagram: {
        nodes: [REQ("80번 bind"), CTR("uid 1000"), NS("여덟 종류"), CG("양은 여기"), CAP("41개 중 14개", "accent"), KUBE("파일 작성"), MEM("1.8·2 GiB"), PSI("some·full")],
        edges: [IN, LIMIT, WRITE],
        zoom: ZOOM,
        highlight: ["cap"],
      },
      takeaway: "**capability** 10번이 실효 집합에 없으면 80번 bind는 거절된다",
      narration: "세 번째 겹 capability는 41개 중 14개로 시작한다. uid 1000 컨테이너는 execve 때 그 비트가 비워져 80번 bind에 실패한다.",
      mentions: ["capability", "41개 중 14개", "80번 bind", "uid 1000"],
    },
    {
      label: "원문",
      title: "통에서 5ms씩 받고 못 받으면 줄에서 내린다",
      subtitle: "10절 · fair.c",
      diagram: {
        nodes: [REQ("줄에서 내림", "warn"), CTR("4 스레드"), NS("여덟 종류"), CG("5ms씩 배분", "accent"), CAP("41개 중 14개"), KUBE("파일 작성"), MEM("1.8·2 GiB"), PSI("some·full")],
        edges: [IN, LIMIT, WRITE],
        pulses: [{ from: "ctr", to: "cg", kind: "request" }],
        marks: [{ x: 66, y: 136, text: "100ms 뒤 refill" }],
        zoom: ZOOM,
        highlight: ["cg"],
      },
      takeaway: "**cgroup** 통이 비면 run queue가 **줄에서 내림**을 당한다",
      narration: "fair.c는 cgroup 공용 통에서 CPU마다 5ms씩 배분한다. 통이 비면 줄에서 내림이 일어나고, 100ms 뒤 refill이 다시 채운다.",
      mentions: ["cgroup", "줄에서 내림", "100ms 뒤 refill"],
    },
    {
      label: "진단",
      title: "볼 파일부터 보고 그다음 한도와 권한을 고친다",
      subtitle: "11절 · 진단과 처방",
      diagram: {
        nodes: [REQ("지연 진단"), CTR("cpu.stat", "accent"), NS("양은 안 나눔"), CG("limit 조정"), CAP("필요한 비트만"), KUBE("파일 작성"), MEM("events"), PSI("pressure", "accent")],
        edges: [IN, LIMIT, WRITE],
        zoom: ZOOM,
        highlight: ["ctr", "psi"],
      },
      takeaway: "멈춤은 **cpu.stat**과 **pressure**에서 먼저 확인한다",
      narration: "컨테이너 안의 cpu.stat, memory.events, pressure 파일을 차례로 본다. 고칠 곳은 limit 조정과 필요한 비트만 남기는 권한이다.",
      mentions: ["cpu.stat", "events", "pressure", "limit 조정", "필요한 비트만"],
    },
    {
      label: "예상",
      title: "조건을 하나 바꾸면 어디가 달라질까?",
      subtitle: "12절 · 연습",
      diagram: {
        nodes: [REQ("2 × 30ms?", "warn"), CTR("250m?"), NS("양은 안 나눔"), CG("50ms"), CAP("route 추가?"), KUBE("weight?"), MEM("1.8·2 GiB"), PSI("pressure")],
        edges: [IN, LIMIT, WRITE],
        zoom: ZOOM,
        highlight: ["req", "cap"],
      },
      takeaway: "**요청 하나**의 조건을 바꿔 시각과 비율, 권한을 예상한다",
      narration: "요청 하나를 2 × 30ms로 바꾸면? Pod의 request가 250m이면? 컨테이너에서 route 추가?",
      mentions: ["요청 하나", "2 × 30ms", "250m", "route 추가"],
    },
  ],
};
