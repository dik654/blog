// 장면 1 overview, 2 black-box, 3 allocatable, 4 scheduling-sum, 5 names, 6 cpu-throttle,
// 장면 7 memory-limit, 8 eviction-order, 9 admission, 10 source-trace, 11 boundary, 12 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-requests-limits-allocatable-qos. 장 흐름(배치와 자원)의 "자원 장부" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 장 흐름과 같은 Pod 하나(C0·R0)이고, 두 숫자를 읽는 쪽이 절마다 하나씩 열린다.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_k8s-place-and-size_contract.md
 */
const ZOOM = { path: ["Pod의 일생", "배치와 자원", "자원 장부"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const POD = (role: string, tone: Tone = "accent") => N("pod", "Pod 하나", role, C[0], R[0], tone);
const SCH = (role: string, tone: Tone = "base") => N("sch", "scheduler", role, C[1], R[0], tone);
const NODE = (role: string, tone: Tone = "base", label = "Allocatable") => N("node", label, role, C[0], R[1], tone);
const KUBE = (role: string, tone: Tone = "base") => N("kube", "kubelet", role, C[1], R[1], tone);
const QOS = (role: string, tone: Tone = "base") => N("qos", "QoS class", role, C[0], R[2], tone);
const CG = (role: string, tone: Tone = "base") => N("cg", "cgroup", role, C[1], R[2], tone);
const EV = (role: string, tone: Tone = "base") => N("ev", "eviction", role, C[0], R[3], tone);
const ADM = (role: string, tone: Tone = "base") => N("adm", "admission", role, C[1], R[3], tone);

const FIT: ShortEdge = { from: "pod", to: "sch" };
const SUM: ShortEdge = { from: "pod", to: "node" };
const BIND: ShortEdge = { from: "sch", to: "kube" };
const WRITE: ShortEdge = { from: "kube", to: "cg" };
const ALL = [FIT, SUM, BIND, WRITE];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8s-res",
  tag: "Pod의 자원 한도",
  question: "Pod는 얼마를 쓸까?",
  scenes: [
    {
      label: "증상",
      title: "CPU가 18%인 노드에서 Pod는 Pending이다",
      subtitle: "1절 · 증상(가정)",
      diagram: {
        nodes: [POD("Pending", "warn"), NODE("CPU 18% 사용", "base", "노드")],
        edges: [SUM],
        zoom: ZOOM,
        highlight: ["pod"],
      },
      takeaway: "**Pod 하나**가 못 들어가는 까닭은 사용률만 봐서는 모른다",
      narration: "(가정) Pod 하나는 Pending에서 움직이지 않는데, 노드의 CPU 18% 사용만 보면 자리가 남아 보인다.",
      mentions: ["Pod 하나", "Pending", "CPU 18% 사용"],
    },
    {
      label: "두 독자",
      title: "requests와 limits는 읽는 쪽이 다르다",
      subtitle: "2절 · 읽는 쪽",
      diagram: {
        nodes: [POD("두 숫자"), NODE("CPU 18% 사용", "base", "노드"), SCH("requests 읽음", "accent"), KUBE("limits 읽음", "accent")],
        edges: [FIT, SUM, BIND],
        pulses: [{ from: "pod", to: "sch", kind: "request" }],
        zoom: ZOOM,
        highlight: ["sch", "kube"],
      },
      takeaway: "**scheduler**는 자리를 고르고 **kubelet**은 한도를 적는다",
      narration: "scheduler는 requests 읽음으로 자리를 고르고, 그 뒤 kubelet은 limits 읽음으로 컨테이너의 한도를 적는다.",
      mentions: ["scheduler", "kubelet", "requests 읽음", "limits 읽음"],
    },
    {
      label: "노드 몫",
      title: "16 CPU 노드가 Pod에 내주는 것은 14.5다",
      subtitle: "3절 · Allocatable",
      diagram: {
        nodes: [POD("두 숫자"), NODE("14.5 CPU", "accent"), SCH("requests 읽음"), KUBE("limits 읽음")],
        edges: [FIT, SUM, BIND],
        marks: [{ x: 66, y: 136, text: "32Gi → 약 28.5Gi" }],
        zoom: ZOOM,
        highlight: ["node"],
      },
      takeaway: "**Allocatable**은 Capacity에서 예약과 하한을 뺀 값이다",
      narration: "공식 문서의 예에서 Allocatable은 14.5 CPU이고, 메모리는 32Gi → 약 28.5Gi로 줄어든다. 예약 3Gi와 하한 500Mi를 빼면 정확히 29,196Mi가 남는다.",
      mentions: ["Allocatable", "14.5 CPU", "32Gi → 약 28.5Gi"],
    },
    {
      label: "장부",
      title: "남은 500m에 1,000m Pod는 못 들어간다",
      subtitle: "4절 · requests 합(가정)",
      diagram: {
        nodes: [POD("1,000m 요청", "warn"), NODE("남은 500m", "accent"), SCH("합을 비교"), KUBE("limits 읽음")],
        edges: [FIT, SUM, BIND],
        pulses: [{ from: "pod", to: "node", kind: "request" }],
        zoom: ZOOM,
        highlight: ["node"],
      },
      takeaway: "**Allocatable**에서 뺄 것은 사용량이 아니라 requests 합이다",
      narration: "(가정) 배치된 requests 합이 14,000m이면 Allocatable에 남은 500m보다 1,000m 요청이 크다.",
      mentions: ["Allocatable", "남은 500m", "1,000m 요청"],
    },
    {
      label: "이름",
      title: "두 숫자를 적은 모양이 QoS class를 정한다",
      subtitle: "5절 · 표준 이름",
      diagram: {
        nodes: [POD("requests만"), NODE("남은 500m"), SCH("합을 비교"), KUBE("limits 읽음"), QOS("Burstable", "accent")],
        edges: [FIT, SUM, BIND],
        zoom: ZOOM,
        highlight: ["qos"],
      },
      takeaway: "**QoS class**는 requests와 limits의 조합이다",
      narration: "requests만 적은 Pod의 QoS class는 Burstable이다.",
      mentions: ["QoS class", "Burstable", "requests만"],
    },
    {
      label: "CPU",
      title: "500m 상한은 100ms마다 50ms다",
      subtitle: "6절 · CPU throttle",
      diagram: {
        nodes: [POD("500m 상한"), NODE("남은 500m"), SCH("합을 비교"), KUBE("quota 변환", "accent"), QOS("Burstable"), CG("50ms/100ms", "accent")],
        edges: ALL,
        pulses: [{ from: "kube", to: "cg", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["cg"],
      },
      takeaway: "**cgroup**의 몫이 바닥나면 다음 주기까지 멈춘다",
      narration: "kubelet의 quota 변환을 거치면 500m 상한은 cgroup의 50ms/100ms가 되고, 스레드 4개면 12.5ms 만에 다 쓴다.",
      mentions: ["cgroup", "kubelet", "quota 변환", "500m 상한", "50ms/100ms"],
      textOnly: ["12.5ms"],
    },
    {
      label: "메모리",
      title: "메모리 상한에 닿으면 회수 뒤에 죽인다",
      subtitle: "7절 · memory limit",
      diagram: {
        nodes: [POD("137로 종료", "warn"), NODE("남은 500m"), SCH("합을 비교"), KUBE("그대로 씀"), QOS("Burstable"), CG("memory.max", "accent")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["cg", "pod"],
      },
      takeaway: "**memory.max**는 멈추지 않고 커널의 OOM kill로 지킨다",
      narration: "kubelet이 그대로 씀으로 적은 memory.max에 닿고 회수할 것이 없으면 컨테이너는 137로 종료된다.",
      mentions: ["memory.max", "137로 종료", "그대로 씀"],
    },
    {
      label: "축출",
      title: "노드가 모자라면 약속을 넘긴 Pod부터다",
      subtitle: "8절 · eviction",
      diagram: {
        nodes: [POD("Evicted", "warn"), NODE("하한 아래"), SCH("합을 비교"), KUBE("Pod를 고름"), QOS("직접 기준 아님", "muted"), CG("memory.max"), EV("초과분 먼저", "accent")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["ev"],
      },
      takeaway: "**eviction** 순서에서 QoS class는 직접 기준 아님이 원칙이다",
      narration: "eviction은 requests를 넘겼는지, Priority, 초과량을 보고 고르므로 초과분 먼저이고 QoS class는 직접 기준 아님이다.",
      mentions: ["eviction", "초과분 먼저", "QoS class", "직접 기준 아님"],
    },
    {
      label: "입구",
      title: "문 앞에서 거절되면 Pod 객체가 없다",
      subtitle: "9절 · admission",
      diagram: {
        nodes: [POD("객체 없음", "warn"), NODE("Pod 몫"), SCH("볼 Pod 없음"), KUBE("Pod를 고름"), QOS("직접 기준 아님", "muted"), CG("memory.max"), EV("초과분 먼저"), ADM("403 거절", "accent")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["adm"],
      },
      takeaway: "**admission**의 403은 ReplicaSet event에 남는다",
      narration: "admission에서 LimitRange나 ResourceQuota가 403 거절을 하면 객체 없음 상태라 Pod event도 없다.",
      mentions: ["admission", "403 거절", "객체 없음"],
    },
    {
      label: "원문",
      title: "원문은 빼서 비교하고 μs로 바꾼다",
      subtitle: "10절 · v1.37.1 소스",
      diagram: {
        nodes: [POD("1,000m 요청"), NODE("14,500m"), SCH("fit.go 비교", "accent"), KUBE("μs로 변환", "accent"), QOS("직접 기준 아님", "muted"), CG("50000μs"), EV("기본 하한"), ADM("403 거절")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["sch", "kube"],
      },
      takeaway: "**fit.go 비교**와 **μs로 변환**은 코드에 그대로 있다",
      narration: "scheduler의 fit.go 비교는 남은 몫을 빼서 보고, kubelet의 μs로 변환은 500m을 50000μs로 바꾼다.",
      mentions: ["fit.go 비교", "μs로 변환", "50000μs"],
    },
    {
      label: "한계",
      title: "장부의 합은 사용량도 성능도 아니다",
      subtitle: "11절 · 적용 범위",
      diagram: {
        nodes: [POD("사용량 미상"), NODE("예약 장부", "accent"), SCH("예측 안 함"), KUBE("보장 안 함"), QOS("직접 기준 아님", "muted"), CG("cpu.stat", "accent"), EV("기본 하한"), ADM("403 거절")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["node", "cg"],
      },
      takeaway: "**예약 장부**만으로 적정 값은 계산할 수 없다",
      narration: "Allocatable의 예약 장부는 사용량을 예측하지 않는다. 실제 값은 cpu.stat 같은 기록을 다시 읽어야 한다.",
      mentions: ["Allocatable", "예약 장부", "cpu.stat"],
    },
    {
      label: "예상",
      title: "조건을 바꾸면 판정이 어떻게 달라질까?",
      subtitle: "12절 · 예상 문제",
      diagram: {
        nodes: [POD("limits만 2?", "warn"), NODE("하한 100Mi?"), SCH("예측 안 함"), KUBE("보장 안 함"), QOS("어느 등급?"), CG("스레드 8개?"), EV("기본 하한"), ADM("403 거절")],
        edges: ALL,
        zoom: ZOOM,
        highlight: ["pod", "cg"],
      },
      takeaway: "**Pod 하나**의 조건을 바꿔 몫과 시각을 예상한다",
      narration: "Pod 하나가 limits만 2? 예약을 바꿔 하한 100Mi? 컨테이너가 스레드 8개? 세 질문을 풀어 본다.",
      mentions: ["Pod 하나", "limits만 2", "하한 100Mi", "스레드 8개"],
    },
  ],
};
