import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/kubernetes-pod-states-crashloop-probes-events 글 머리 큰 그림. 장 흐름의 「상태 읽기」 칸(C1·R0)을 확대한다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 backoff-clock, 장면 4 pending-two-kinds, 장면 5 names,
 * 장면 6 backoff-mechanism, 장면 7 probes, 장면 8 restart-storm, 장면 9 events, 장면 10 source-trace,
 * 장면 11 boundary, 장면 12 review-questions.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_k8s-run-and-change_contract.md
 */
const ZOOM = { path: ["Kubernetes", "상태와 교체", "상태 읽기"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "Pod 하나", role, C[0], R[0], tone);
const WORD = (role: string, tone: Tone = "muted") => N("word", "STATUS 열", role, C[1], R[0], tone);
const PEND = (role: string, tone: Tone = "muted") => N("pend", "Pending", role, C[0], R[1], tone);
const CLOCK = (role: string, tone: Tone = "muted") => N("clock", "재시작 시계", role, C[1], R[1], tone);
const PROBE = (role: string, tone: Tone = "muted") => N("probe", "probe", role, C[0], R[2], tone);
const EVENT = (role: string, tone: Tone = "muted") => N("event", "Event", role, C[1], R[2], tone);
const FIX = (role: string, tone: Tone = "muted") => N("fix", "고칠 곳", role, C[0], R[3], tone);
const SRC = (role: string, tone: Tone = "muted") => N("src", "원문", role, C[1], R[3], tone);

const E_WORD = { from: "req", to: "word" };
const E_CLOCK = { from: "word", to: "clock" };
const E_PEND = { from: "req", to: "pend" };
const E_EVENT = { from: "probe", to: "event" };
const E_SRC = { from: "event", to: "src" };
const E_FIX = { from: "src", to: "fix" };

const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-podstate",
  tag: "Pod 상태 읽기",
  question: "Pod는 어디서 멈췄나?",
  scenes: [
    scene({
      label: "200번",
      title: "RESTARTS 200인 Pod는 지금 무엇을 할까",
      subtitle: "공식 문서의 예시 출력",
      diagram: { nodes: [REQ("RESTARTS 200"), WORD("CrashLoop", "accent")], edges: [E_WORD], pulses: [{ from: "req", to: "word", kind: "request" }], marks: [{ x: 144, y: 100, text: "READY 0/1 · AGE 2d9h", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["word"] },
      takeaway: "**Pod 하나**의 **STATUS 열**에 CrashLoopBackOff가 떴다",
      narration: "공식 문서 예시의 Pod 하나는 이틀 반 동안 200번 재시작했다. STATUS 열의 CrashLoop 표시는 대부분 다음 재시작을 기다리는 중이라는 뜻이다.",
      mentions: ["Pod 하나", "STATUS 열", "CrashLoop"],
    }),
    scene({
      label: "단어",
      title: "STATUS 단어는 phase와 다를 수 있다",
      subtitle: "reason을 꺼내 보인다",
      diagram: { nodes: [REQ("phase Running"), WORD("reason 표시", "accent")], edges: [E_WORD], marks: [{ x: 144, y: 100, text: "phase는 다섯 값", tone: "muted", anchor: "middle" }], zoom: ZOOM, highlight: ["word"] },
      takeaway: "**phase Running**이어도 **STATUS 열**은 reason을 보인다",
      narration: "phase Running인 Pod 하나도 컨테이너가 기다리는 중이면 STATUS 열에는 그 reason이 대신 나온다.",
      mentions: ["phase Running", "STATUS 열", "Pod 하나"],
    }),
    scene({
      label: "시계",
      title: "일곱 번 죽는 동안 14초 돌고 610초를 기다린다",
      subtitle: "(가정) 2초 만에 exit 1",
      diagram: { nodes: [REQ("14초 실행"), WORD("reason 표시"), CLOCK("610초 대기", "accent")], edges: [E_WORD, E_CLOCK], pulses: [{ from: "word", to: "clock", kind: "request" }], zoom: ZOOM, highlight: ["clock"] },
      takeaway: "**재시작 시계**는 대기를 300초까지 두 배로 늘린다",
      narration: "(가정) 뜨자마자 죽는 컨테이너에서 재시작 시계는 10초에서 300초까지 늘어나 14초 실행 사이에 610초 대기를 끼운다.",
      mentions: ["재시작 시계", "14초 실행", "610초 대기"],
    }),
    scene({
      label: "Pending",
      title: "Pending은 NODE 열로 둘로 갈린다",
      subtitle: "scheduler 쪽과 kubelet 쪽",
      diagram: { nodes: [REQ("phase Pending"), WORD("reason 표시"), PEND("NODE 열 확인", "accent"), CLOCK("610초 대기")], edges: [E_WORD, E_CLOCK, E_PEND], pulses: [{ from: "req", to: "pend", kind: "request" }], zoom: ZOOM, highlight: ["pend"] },
      takeaway: "**Pending**은 **NODE 열**이 비었는지부터 본다",
      narration: "아직 뜨지 못한 Pod 하나가 Pending이면 NODE 열을 본다. 비었으면 scheduler의 event를, 채워졌으면 그 노드 kubelet의 event를 읽는다.",
      mentions: ["Pending", "NODE 열", "Pod 하나"],
      // event는 이 장면에서 로그를 가리키는 말이고 상자는 9절 장면에서 처음 그린다
      textOnly: ["Event"],
    }),
    scene({
      label: "세 상태",
      title: "컨테이너 상태는 셋이고 단어는 reason이다",
      subtitle: "Waiting·Running·Terminated",
      diagram: { nodes: [REQ("state와 직전"), WORD("reason 표시", "accent"), PEND("NODE 열 확인"), CLOCK("610초 대기")], edges: [E_WORD, E_CLOCK, E_PEND], pulses: [{ from: "req", to: "word", kind: "payload" }], zoom: ZOOM, highlight: ["req", "word"] },
      takeaway: "**STATUS 열**은 state의 reason을 옮겨 보인다",
      narration: "Pod 하나의 컨테이너마다 state와 직전 상태가 적히고, STATUS 열은 그 reason을 꺼내 보여 준다.",
      mentions: ["STATUS 열", "state와 직전", "Pod 하나"],
    }),
    scene({
      label: "장부",
      title: "kubelet은 FinishedAt부터 대기를 잰다",
      subtitle: "재시작 직전에 두 배",
      diagram: { nodes: [REQ("FinishedAt"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("다음 대기 2배", "accent")], edges: [E_WORD, E_CLOCK, E_PEND], pulses: [{ from: "word", to: "clock", kind: "payload" }], zoom: ZOOM, highlight: ["clock"] },
      takeaway: "**재시작 시계**는 **FinishedAt**이 기준이다",
      narration: "재시작 시계의 장부에는 컨테이너마다 현재 대기가 적혀 있고, kubelet은 FinishedAt에서 그만큼 지나야 다시 띄우면서 다음 대기 2배를 적는다.",
      mentions: ["재시작 시계", "FinishedAt", "다음 대기 2배"],
    }),
    scene({
      label: "probe",
      title: "기본값 probe는 30초면 재시작을 만든다",
      subtitle: "1초·10초·3회",
      diagram: { nodes: [REQ("살아 있나 검사"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("다음 대기 2배"), PROBE("1초·10초·3회", "accent")], edges: [E_WORD, E_CLOCK, E_PEND], zoom: ZOOM, highlight: ["probe"] },
      takeaway: "**probe**가 세 번 연속 실패하면 **재시작**된다",
      narration: "컨테이너가 스스로 죽지 않아도 liveness probe가 1초 timeout을 세 번 연속 넘기면 kubelet이 재시작시킨다. 기본 주기는 10초다.",
      mentions: ["probe"],
    }),
    scene({
      label: "폭풍",
      title: "DB 30초 장애가 전체 재시작이 된다",
      subtitle: "(가정) replica 3개",
      diagram: { nodes: [REQ("replica 3개"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("다음 대기 2배"), PROBE("DB까지 확인", "warn")], edges: [E_WORD, E_CLOCK, E_PEND], marks: [{ x: 66, y: 212, text: "Ready 0/3", tone: "warn", anchor: "middle" }], zoom: ZOOM, highlight: ["probe"] },
      takeaway: "**DB까지 확인**하는 liveness는 **Ready 0/3**을 만든다",
      narration: "(가정) replica 3개의 liveness가 DB까지 확인하면 DB가 30초 멈출 때 셋 다 재시작되고 Ready 0/3이 된다.",
      mentions: ["DB까지 확인", "Ready 0/3", "replica 3개"],
    }),
    scene({
      label: "Event",
      title: "이유를 적는 Event는 오래 남지 않는다",
      subtitle: "1시간·묶음·5분에 하나",
      diagram: { nodes: [REQ("replica 3개"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("다음 대기 2배"), PROBE("Unhealthy"), EVENT("1시간 보존", "accent")], edges: [E_WORD, E_CLOCK, E_PEND, E_EVENT], pulses: [{ from: "probe", to: "event", kind: "payload" }], zoom: ZOOM, highlight: ["event"] },
      takeaway: "**Event**는 이유를 적지만 **1시간 보존**이 기본이다",
      narration: "probe의 Unhealthy 같은 이유는 Event에 남지만 1시간 보존이 기본이고, 반복되면 묶이거나 걸러진다.",
      mentions: ["Event", "1시간 보존", "Unhealthy"],
    }),
    scene({
      label: "원문",
      title: "시계는 상수·장부·확인 함수로 만든다",
      subtitle: "v1.37.1",
      diagram: { nodes: [REQ("replica 3개"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("다음 대기 2배"), PROBE("Unhealthy"), EVENT("1시간 보존"), SRC("v1.37.1", "accent")], edges: [E_WORD, E_CLOCK, E_PEND, E_EVENT, E_SRC], pulses: [{ from: "event", to: "src", kind: "request" }], zoom: ZOOM, highlight: ["src"] },
      takeaway: "**원문**의 상수와 함수에서 시계를 확인한다",
      narration: "v1.37.1 원문에는 상수 세 개, 장부 하나, 확인 함수 하나가 있고 6절의 순서가 그 함수 그대로다.",
      mentions: ["원문", "v1.37.1"],
    }),
    scene({
      label: "경계",
      title: "STATUS 한 단어로는 고칠 곳을 모른다",
      subtitle: "다른 증거가 필요하다",
      diagram: { nodes: [REQ("replica 3개"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("다음 대기 2배"), PROBE("Unhealthy"), EVENT("1시간 보존"), FIX("Last State", "accent"), SRC("v1.37.1")], edges: [E_WORD, E_CLOCK, E_PEND, E_EVENT, E_SRC, E_FIX], zoom: ZOOM, highlight: ["fix"] },
      takeaway: "**고칠 곳**은 NODE 열과 **Last State**로 좁힌다",
      narration: "고칠 곳을 고르려면 STATUS 열의 단어에 NODE 열, Last State와 이전 로그, Event 시간순을 더해 읽는다.",
      mentions: ["고칠 곳", "Last State", "STATUS 열"],
    }),
    scene({
      label: "예상",
      title: "상한을 100초로 두면 시계는 어떻게 될까",
      subtitle: "세 가지를 예상한다",
      diagram: { nodes: [REQ("같은 컨테이너"), WORD("reason 표시"), PEND("NODE 열 확인"), CLOCK("상한 100초?", "accent"), PROBE("5초·6회?"), EVENT("x37?"), FIX("Last State"), SRC("v1.37.1")], edges: [E_WORD, E_CLOCK, E_PEND, E_EVENT, E_SRC, E_FIX], zoom: ZOOM, highlight: ["clock"] },
      takeaway: "**재시작 시계**·**probe**·**Event**를 예상한다",
      narration: "같은 컨테이너로 재시작 시계의 상한을 100초로, probe를 5초·6회로 바꾼 경우와 Event가 x37로 보이는 까닭을 예상해 본다.",
      mentions: ["재시작 시계", "probe", "Event", "같은 컨테이너"],
    }),
  ],
};
