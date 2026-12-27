// 장면 1 overview, 2 black-box, 3 small-case, 4 kubelet-watch, 5 names, 6 notready-clock,
// 장면 7 taints-eviction, 8 source-scheduler, 9 source-kubelet, 10 source-nlc, 11 boundary, 12 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-pod-to-node-scheduler-kubelet-notready. 장 흐름(배치와 자원)의 "scheduler" 칸(C1·R1)을 확대한 그림이다.
 * 주인공은 Pod 하나(C0·R0). Node가 적히고, kubelet이 읽고, 보고가 끊긴 뒤 시간이 흘러 대체 Pod가 생긴다.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_k8s-place-and-size_contract.md
 */
const ZOOM = { path: ["Kubernetes", "배치와 자원", "scheduler"], origin: { x: 222, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const POD = (role: string, tone: Tone = "accent") => N("pod", "Pod 하나", role, 0, 0, tone);
const SCH = (role: string, tone: Tone = "base") => N("sched", "scheduler", role, 1, 0, tone);
const API = (role: string, tone: Tone = "base") => N("api", "API server", role, 0, 1, tone);
const KUB = (role: string, tone: Tone = "base") => N("kubelet", "kubelet", role, 1, 1, tone);
const NLC = (role: string, tone: Tone = "base") => N("nlc", "감시 컨트롤러", role, 0, 2, tone);
const LEASE = (role: string, tone: Tone = "base") => N("lease", "Lease", role, 1, 2, tone);
const TOL = (role: string, tone: Tone = "base") => N("tol", "toleration", role, 0, 3, tone);
const NEW = (role: string, tone: Tone = "base") => N("new", "새 Pod", role, 1, 3, tone);

const WRITE: ShortEdge = { from: "sched", to: "pod" };
const HOLD: ShortEdge = { from: "api", to: "pod" };
const WATCH: ShortEdge = { from: "api", to: "kubelet" };
const JUDGE: ShortEdge = { from: "nlc", to: "api" };
const BEAT: ShortEdge = { from: "kubelet", to: "lease" };
const WAIT: ShortEdge = { from: "nlc", to: "tol" };
const REPLACE: ShortEdge = { from: "tol", to: "new" };

const ALL_EDGES = [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT];

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8sn",
  tag: "Pod의 배치와 이탈",
  question: "Pod는 언제 옮겨 갈까?",
  scenes: [
    {
      label: "정전",
      title: "Node가 꺼져도 Pod는 한동안 Running이다",
      subtitle: "1절 · 증상",
      diagram: { nodes: [POD("Running 표시", "warn"), API("객체만 보관"), KUB("worker-2 꺼짐", "warn")], edges: [HOLD, WATCH], zoom: ZOOM, highlight: ["pod"] },
      takeaway: "**Pod 하나**의 표시가 6분 가까이 바뀌지 않는다",
      narration: "worker-2의 전원이 나갔는데 그 노드의 kubelet이 돌리던 Pod 하나는 한동안 Running으로 남는다.",
      mentions: ["Pod 하나", "kubelet", "worker-2"],
    },
    {
      label: "네 참여자",
      title: "서로 말하지 않고 객체만 읽고 쓴다",
      subtitle: "2절 · 네 참여자",
      diagram: { nodes: [POD("객체"), SCH("이름 적기", "accent"), API("객체만 보관"), KUB("읽고 상태 적기"), NLC("Ready 판단", "accent")], edges: [HOLD, WRITE, WATCH, JUDGE], zoom: ZOOM, highlight: ["sched", "nlc"] },
      takeaway: "모두 **API server**의 객체를 사이에 둔다",
      narration: "scheduler, kubelet, 감시 컨트롤러는 직접 말하지 않고 API server의 객체를 읽고 쓴다.",
      mentions: ["API server", "scheduler", "kubelet", "감시 컨트롤러"],
    },
    {
      label: "선택",
      title: "두 Node를 거르고 남은 하나를 적는다",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: { nodes: [POD("nodeName 채움"), SCH("worker-2 선택", "accent"), API("객체만 보관"), KUB("읽고 상태 적기"), NLC("Ready 판단")], edges: [HOLD, WRITE, WATCH, JUDGE], pulses: [{ from: "sched", to: "pod", kind: "request" }], zoom: ZOOM, highlight: ["sched"] },
      takeaway: "**scheduler**는 통과 1개면 점수를 생략한다",
      narration: "(가정) 세 Node 가운데 둘이 걸러지면 scheduler는 worker-2를 Pod 하나의 nodeName에 적는다.",
      mentions: ["scheduler", "worker-2", "Pod 하나"],
    },
    {
      label: "읽기",
      title: "kubelet이 자기 이름을 보고 컨테이너를 만든다",
      subtitle: "4절 · watch와 status",
      diagram: { nodes: [POD("status 기록"), SCH("worker-2 선택"), API("객체만 보관"), KUB("자기 Pod만", "accent"), NLC("Ready 판단")], edges: [HOLD, WRITE, WATCH, JUDGE], pulses: [{ from: "api", to: "kubelet", kind: "payload" }], zoom: ZOOM, highlight: ["kubelet"] },
      takeaway: "**kubelet**은 watch로 읽고 status에 적는다",
      narration: "kubelet은 spec.nodeName이 자기 이름인 Pod만 골라 읽고, 컨테이너를 만든 뒤 status를 다시 적는다.",
      mentions: ["kubelet", "status"],
    },
    {
      label: "숫자",
      title: "갱신 10초, 유효 40초, 판정 50초, 대기 300초",
      subtitle: "5절 · 누가 정하나",
      diagram: { nodes: [POD("status 기록"), SCH("worker-2 선택"), API("객체만 보관"), KUB("10초마다"), NLC("50초"), LEASE("40초 유효", "accent"), TOL("300초", "accent")], edges: ALL_EDGES, zoom: ZOOM, highlight: ["lease", "tol"] },
      takeaway: "**Lease**와 **toleration**의 숫자는 주인이 다르다",
      narration: "kubelet이 Lease를 10초마다 갱신하고, 감시 컨트롤러는 50초를 보고, API server는 toleration 300초를 넣는다.",
      mentions: ["Lease", "toleration", "kubelet", "감시 컨트롤러", "API server"],
    },
    {
      label: "시계",
      title: "50초에 Unknown, 300초 뒤 삭제와 새 Pod",
      subtitle: "6절 · 계산",
      diagram: { nodes: [POD("Terminating", "warn"), SCH("worker-1 선택"), API("객체만 보관"), KUB("멈춤", "warn"), NLC("Unknown", "warn"), LEASE("갱신 없음", "warn"), TOL("약 350초에 끝"), NEW("worker-1", "accent")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["new"] },
      takeaway: "**새 Pod**는 약 350초 뒤에야 만들어진다",
      narration: "Lease가 끊기고 50초 뒤 Unknown, 그 뒤 toleration 300초가 끝나면 Pod 하나는 Terminating이 되고 새 Pod가 worker-1에 생긴다.",
      mentions: ["Lease", "Unknown", "toleration", "새 Pod", "Terminating"],
    },
    {
      label: "갈래",
      title: "NotReady는 두 경우이고 분단이면 중복된다",
      subtitle: "7절 · taint와 진단",
      diagram: { nodes: [POD("Terminating", "warn"), SCH("새 Pod는 피함"), API("객체만 보관"), KUB("분단이면 실행", "warn"), NLC("taint 부착", "accent"), LEASE("갱신 없음"), TOL("NoExecute"), NEW("worker-1")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["nlc"] },
      takeaway: "**taint 부착**은 Unknown이면 unreachable이다",
      narration: "taint 부착 뒤에도 분단된 노드의 kubelet은 컨테이너를 계속 돌릴 수 있어 새 Pod와 겹칠 수 있다.",
      mentions: ["taint 부착", "kubelet", "새 Pod"],
    },
    {
      label: "원문 S",
      title: "schedulePod는 네 분기로 노드를 고른다",
      subtitle: "8절 · scheduler 원문",
      diagram: { nodes: [POD("Binding 대상"), SCH("schedulePod", "accent"), API("binding 수신"), KUB("worker-2"), NLC("taint 부착"), LEASE("갱신 없음"), TOL("NoExecute"), NEW("worker-1")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["sched"] },
      takeaway: "**schedulePod**의 결과는 Binding 하나로 남는다",
      narration: "schedulePod는 노드 0개·통과 0개·1개·여럿을 가르고 고른 이름을 API server의 binding 하위 자원에 POST한다.",
      mentions: ["schedulePod", "API server"],
    },
    {
      label: "원문 K",
      title: "kubelet은 selector 하나와 Lease 루프를 가진다",
      subtitle: "9절 · kubelet 원문",
      diagram: { nodes: [POD("selector 통과"), SCH("schedulePod"), API("binding 수신"), KUB("selector", "accent"), NLC("taint 부착"), LEASE("10초 루프", "accent"), TOL("NoExecute"), NEW("worker-1")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["kubelet", "lease"] },
      takeaway: "**selector** 밖의 Pod는 kubelet에 오지 않는다",
      narration: "kubelet은 spec.nodeName selector로 Pod를 받고, Lease를 10초 루프로 갱신한다.",
      mentions: ["selector", "Lease", "10초"],
    },
    {
      label: "원문 C",
      title: "probe 시각 + 50초를 비교해 Unknown을 적는다",
      subtitle: "10절 · 컨트롤러 원문",
      diagram: { nodes: [POD("Terminating"), SCH("schedulePod"), API("binding 수신"), KUB("selector"), NLC("probe+50초", "accent"), LEASE("10초 루프"), TOL("300초"), NEW("worker-1")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["nlc"] },
      takeaway: "**감시 컨트롤러**의 판정은 probe+50초 비교다",
      narration: "감시 컨트롤러는 Lease로 probe 시각을 갱신하다가 probe+50초를 넘기면 Unknown을 적고 taint를 고른다.",
      mentions: ["감시 컨트롤러", "Lease", "probe+50초"],
    },
    {
      label: "한계",
      title: "전원과 중복 실행은 확인할 수 없다",
      subtitle: "11절 · 경계",
      diagram: { nodes: [POD("Terminating"), SCH("schedulePod"), API("보고 두절만", "warn"), KUB("전원? 분단?", "warn"), NLC("probe+50초"), LEASE("renewTime"), TOL("300초"), NEW("중복 가능", "warn")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["api"] },
      takeaway: "**API server**는 끊긴 까닭까지는 모른다",
      narration: "renewTime이 멈추면 API server는 전원인지 분단인지 모르고, 새 Pod는 옛 컨테이너와 중복 가능하다.",
      mentions: ["renewTime", "API server", "중복 가능"],
    },
    {
      label: "예상",
      title: "조건을 바꿔 시각을 다시 계산한다",
      subtitle: "12절 · 연습",
      diagram: { nodes: [POD("Terminating"), SCH("schedulePod"), API("보고 두절만"), KUB("전원? 분단?"), NLC("Lease만 온다면?", "accent"), LEASE("renewTime"), TOL("30초라면?", "accent"), NEW("2대·3대면?", "accent")], edges: [HOLD, WRITE, WATCH, JUDGE, BEAT, WAIT, REPLACE], zoom: ZOOM, highlight: ["nlc", "tol", "new"] },
      takeaway: "**toleration** 30초, Node 여러 대, Lease만 오는 경우를 푼다",
      narration: "toleration을 30초로 바꾼 시각, Node 여러 대가 꺼진 속도, Lease만 오는 경우를 차례로 풀어 본다.",
      mentions: ["toleration", "30초", "Lease"],
    },
  ],
};
