// 장면 1 overview, 2 black-box, 3 small-case, 4 termination-flow, 5 race-and-budget, 6 kubelet-source,
// 장면 7 rollout-progress, 8 pdb-drain, 9 hpa, 10 boundary, 11 review-questions
import type { ShortEdge, ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: cloud/kubernetes-rollout-termination-pdb-drain-hpa. 장 흐름의 "교체 조절" 칸(C0·R1)을 확대한 그림이다.
 * 주인공은 장 그림과 같은 Pod 하나(C0·R0)다. 숫자(4, 3, 5, 30초, 5초, 3초, 12초, 13초, 2초, 600초, 429, 7)는 모두 글에 있는 값이다.
 * 계약: .ops-logs/flow_cloud_k8s-run-and-change_contract.md
 */
const ZOOM = { path: ["Kubernetes", "상태와 교체", "교체 조절"], origin: { x: 66, y: 99 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const POD = (role: string, tone: Tone = "accent") => N("pod", "Pod 하나", role, C[0], R[0], tone);
const READY = (role: string, tone: Tone = "base") => N("ready", "Ready 수", role, C[1], R[0], tone);
const KUBELET = (role: string, tone: Tone = "base") => N("kubelet", "kubelet", role, C[0], R[1], tone);
const PLANE = (role: string, tone: Tone = "base") => N("plane", "EndpointSlice", role, C[1], R[1], tone);
const ROLL = (role: string, tone: Tone = "base") => N("roll", "rollout·PDB", role, C[0], R[2], tone);
const DRAIN = (role: string, tone: Tone = "base") => N("drain", "drain", role, C[1], R[2], tone);
const BUDGET = (role: string, tone: Tone = "base") => N("budget", "종료 예산", role, C[0], R[3], tone);
const HPA = (role: string, tone: Tone = "base") => N("hpa", "HPA", role, C[1], R[3], tone);

const CLOCKS: readonly ShortEdge[] = [
  { from: "pod", to: "kubelet" },
  { from: "ready", to: "plane" },
];
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "flow-k8s-replace",
  tag: "교체 조절",
  question: "Pod를 바꿔도 괜찮을까?",
  scenes: [
    {
      label: "사건",
      title: "Pod 하나를 바꿀 때 5xx가 튄다",
      subtitle: "1절 · 배포와 노드 교체",
      diagram: {
        nodes: [POD("삭제될 차례"), READY("4개"), N("sym", "5xx·멈춤", "배포·drain", C[0], R[1], "warn")],
        edges: [{ from: "pod", to: "ready" }],
        zoom: ZOOM,
        highlight: ["pod"],
      },
      takeaway: "**Pod 하나**가 사라져도 **Ready 수**는 지켜야 한다",
      narration: "(가정) replicas 4인 checkout은 배포 때 5xx가 튀고 노드 교체 때 drain이 멈춘다. Pod 하나가 사라질 때 트래픽과 Ready 수를 누가 지키는지가 질문이다.",
      mentions: ["Pod 하나", "Ready 수"],
    },
    {
      label: "네 조절기",
      title: "네 조절기가 같은 Ready 수를 읽는다",
      subtitle: "2절 · 공통 입력",
      diagram: {
        nodes: [POD("삭제될 차례"), READY("공통 입력", "accent"), ROLL("개수 제한"), HPA("15초마다")],
        edges: [{ from: "pod", to: "ready" }, { from: "ready", to: "hpa" }],
        pulses: [ask("ready", "hpa")],
        zoom: ZOOM,
        highlight: ["ready"],
      },
      takeaway: "**Ready 수**가 틀리면 조절기가 함께 틀린다",
      narration: "Deployment의 rollout과 PDB, drain, HPA는 모두 Ready 수를 읽는다. readiness probe가 거짓말을 하면 넷이 함께 어긋난다.",
      mentions: ["rollout", "PDB", "HPA", "Ready 수"],
      textOnly: ["drain"],
    },
    {
      label: "25%",
      title: "replicas 4면 Ready 3 이상, Pod는 5 이하",
      subtitle: "3절 · 작은 사례(가정)",
      diagram: {
        nodes: [POD("옛 Pod"), READY("3개 이상", "accent"), ROLL("최대 5개", "accent"), HPA("15초마다")],
        edges: [{ from: "roll", to: "ready" }],
        zoom: ZOOM,
        highlight: ["ready", "roll"],
      },
      takeaway: "**rollout·PDB** 칸의 상한과 하한은 25%에서 나온다",
      narration: "maxSurge 25%는 올림, maxUnavailable 25%는 내림이다. replicas 4면 rollout·PDB 칸의 rollout은 최대 5개를 띄우고 Ready 수는 3개 아래로 내려가지 않는다.",
      mentions: ["rollout·PDB", "rollout", "Ready 수", "5개"],
    },
    {
      label: "두 시계",
      title: "삭제 한 번이 두 시계를 함께 켠다",
      subtitle: "4절 · 종료 흐름",
      diagram: {
        nodes: [POD("deletion 기록"), READY("3개 이상"), KUBELET("SIGTERM", "accent"), PLANE("ready=false", "accent"), ROLL("최대 5개"), HPA("15초마다")],
        edges: [...CLOCKS],
        pulses: [ask("pod", "kubelet"), ask("ready", "plane")],
        zoom: ZOOM,
        highlight: ["kubelet", "plane"],
      },
      takeaway: "**kubelet**과 **EndpointSlice**는 동시에 출발한다",
      narration: "Pod 하나에 삭제 요청이 오면 kubelet은 preStop과 SIGTERM 순서를 밟고, 같은 순간 EndpointSlice의 ready가 false로 바뀌어 각 노드로 퍼진다.",
      mentions: ["Pod 하나", "kubelet", "EndpointSlice", "ready", "SIGTERM"],
      textOnly: ["preStop"],
    },
    {
      label: "예산",
      title: "preStop 5초만큼 SIGTERM 뒤가 짧아진다",
      subtitle: "5절 · 30초 나누기(가정)",
      diagram: {
        nodes: [POD("요청 12초"), READY("3개 이상"), KUBELET("preStop 5초", "accent"), PLANE("전파 3초"), ROLL("최대 5개"), BUDGET("5+12+13초", "accent"), HPA("15초마다")],
        edges: [...CLOCKS, { from: "kubelet", to: "plane", dashed: true, dir: "none" }],
        zoom: ZOOM,
        highlight: ["budget"],
      },
      takeaway: "**종료 예산** 30초는 preStop부터 센다",
      narration: "(가정) 전파 3초를 덮으려고 preStop 5초를 두면, 종료 예산 30초 가운데 25초가 남고 요청 12초를 끝낸 뒤 13초가 여유다.",
      mentions: ["preStop 5초", "종료 예산", "전파 3초", "요청 12초"],
    },
    {
      label: "원문",
      title: "원문은 예산에서 빼고 2초는 남긴다",
      subtitle: "6절 · killContainer",
      diagram: {
        nodes: [POD("요청 12초"), READY("3개 이상"), KUBELET("killContainer", "accent"), PLANE("세 조건"), ROLL("최대 5개"), BUDGET("최소 2초", "warn"), HPA("15초마다")],
        edges: [...CLOCKS],
        zoom: ZOOM,
        highlight: ["budget", "kubelet"],
      },
      takeaway: "**kubelet**이 남긴 **최소 2초**가 바닥이다",
      narration: "kubelet의 killContainer는 예산을 고르고 preStop에 쓴 초를 뺀 뒤, 남은 값이 최소 2초보다 작으면 2로 올려 런타임에 넘긴다.",
      mentions: ["kubelet", "killContainer", "최소 2초"],
    },
    {
      label: "정체",
      title: "600초를 멈춰도 되돌아가지 않는다",
      subtitle: "7절 · 진행 조건",
      diagram: {
        nodes: [POD("새 Pod 실패", "warn"), READY("옛 3개"), KUBELET("재시작 대기"), PLANE("세 조건"), ROLL("600초 정체", "warn"), BUDGET("30초"), HPA("15초마다")],
        edges: [{ from: "pod", to: "kubelet" }],
        zoom: ZOOM,
        highlight: ["roll"],
      },
      takeaway: "**rollout·PDB** 칸에서 rollout은 조건만 단다",
      narration: "replicas 4에서 새 2개가 실패하면 옛 3개로 75%가 돈다. 600초 정체면 rollout은 Progressing=False 조건만 달고, 롤백은 사람이 한다.",
      mentions: ["rollout", "rollout·PDB", "600초 정체", "옛 3개"],
    },
    {
      label: "축출",
      title: "PDB가 0이면 drain은 429를 받는다",
      subtitle: "8절 · Eviction API",
      diagram: {
        nodes: [POD("축출 요청"), READY("3 − 3 = 0", "warn"), KUBELET("SIGTERM"), PLANE("ready=false"), ROLL("허용 0", "warn"), DRAIN("429·5초", "accent"), BUDGET("30초"), HPA("15초마다")],
        edges: [{ from: "drain", to: "roll" }],
        pulses: [ask("drain", "roll")],
        zoom: ZOOM,
        highlight: ["drain", "roll"],
      },
      takeaway: "**drain**은 **Ready 수**가 돌아올 때까지 다시 묻는다",
      narration: "PDB가 minAvailable 3이면 Pod 하나를 축출하는 동안 Ready 수는 3이라 허용이 0이다. drain은 429를 받고 5초 뒤 다시 묻는다.",
      mentions: ["PDB", "drain", "429", "5초", "Ready 수"],
    },
    {
      label: "확장",
      title: "HPA는 4 × 1.6을 올림해 7로 늘린다",
      subtitle: "9절 · 복제 수(가정)",
      diagram: {
        nodes: [POD("CPU 80%"), READY("ready 4개"), KUBELET("SIGTERM"), PLANE("ready=false"), ROLL("최대 5개"), DRAIN("429·5초"), BUDGET("30초"), HPA("7개로", "accent")],
        zoom: ZOOM,
        highlight: ["hpa"],
      },
      takeaway: "**HPA**는 ready Pod의 평균만 읽고 축소는 늦춘다",
      narration: "(가정) 목표 50%에 네 Pod가 80%를 쓰면 ratio 1.6이라 HPA는 7개로 정한다. 줄일 때는 최근 5분 권고의 최댓값을 쓴다.",
      mentions: ["HPA", "80%", "7개"],
    },
    {
      label: "한계",
      title: "같은 Ready를 읽어도 서로 못 지킨다",
      subtitle: "10절 · 경계",
      diagram: {
        nodes: [POD("직접 삭제", "warn"), READY("공통 입력"), KUBELET("진행 중 요청"), PLANE("전파 지연"), ROLL("Eviction만", "warn"), DRAIN("429·5초"), BUDGET("30초"), HPA("request 필요", "warn")],
        edges: [...CLOCKS],
        zoom: ZOOM,
        highlight: ["roll", "hpa"],
      },
      takeaway: "**PDB**는 Eviction만 막고 **HPA**는 request가 필요하다",
      narration: "PDB는 직접 삭제를 못 막고, maxUnavailable은 전파 지연 경쟁을 없애지 못하며, HPA는 request가 없으면 계산하지 못한다.",
      mentions: ["PDB", "HPA", "직접 삭제", "전파 지연", "request"],
    },
    {
      label: "예상",
      title: "숫자를 바꾸면 결과는 어떻게 될까?",
      subtitle: "11절 · 직접 풀기",
      diagram: {
        nodes: [POD("sleep 20?", "accent"), READY("90% 셋?"), KUBELET("SIGTERM"), PLANE("ready=false"), ROLL("두 노드?", "accent"), DRAIN("429?"), BUDGET("몇 초 남나", "accent"), HPA("더 늘릴까?")],
        edges: [...CLOCKS],
        zoom: ZOOM,
        highlight: ["budget", "roll"],
      },
      takeaway: "**종료 예산**과 **PDB**부터 다시 계산한다",
      narration: "preStop을 sleep 20으로 늘리면 종료 예산은 얼마 남을까, 두 노드를 함께 drain하면 PDB는 몇 개를 허용할까, HPA는 왜 더 늘리지 않을까를 예상해 보자.",
      mentions: ["sleep 20", "종료 예산", "PDB", "drain", "HPA"],
    },
  ],
};
