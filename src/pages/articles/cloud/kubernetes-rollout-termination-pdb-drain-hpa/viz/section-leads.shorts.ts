import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/** 기존 그림이 없는 절의 머리 그림. 숫자는 모두 본문의 값이다. */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });
const ask = (from: string, to: string) => ({ from, to, kind: "request" as const });

const PROBE = (role: string, tone: Tone = "base") => N("probe", "Ready 조건", role, C[0], R[1], tone);
const DEPLOY = (role: string, tone: Tone = "base") => N("deploy", "Deployment", role, C[1], R[0], tone);
const PDB = (role: string, tone: Tone = "base") => N("pdb", "PDB·drain", role, C[1], R[1], tone);
const SCALER = (role: string, tone: Tone = "base") => N("hpa", "HPA", role, C[1], R[2], tone);

export const SHARED_READY_SPEC: ShortExplainerSpec = {
  id: "roll-ready",
  tag: "공통 입력",
  question: "네 조절기는 뭘 읽나?",
  scenes: [
    {
      label: "교체",
      title: "Deployment는 새 Pod의 Ready를 본다",
      subtitle: "한 번에 움직일 개수",
      diagram: { nodes: [PROBE("Pod의 상태", "accent"), DEPLOY("옛 것을 줄임")], edges: [{ from: "probe", to: "deploy" }], pulses: [ask("probe", "deploy")], highlight: ["probe"] },
      takeaway: "**Ready 조건**이 늘어야 옛 Pod가 줄어든다",
      narration: "Deployment는 Ready 조건이 참이 된 새 Pod 수를 보고 옛 Pod를 줄인다.",
      mentions: ["Ready 조건", "Deployment"],
    },
    {
      label: "축출·확장",
      title: "PDB와 HPA도 같은 조건을 센다",
      subtitle: "건강 수와 평균",
      diagram: {
        nodes: [PROBE("Pod의 상태", "accent"), DEPLOY("옛 것을 줄임"), PDB("건강한 수"), SCALER("평균에 넣기")],
        edges: [{ from: "probe", to: "deploy" }, { from: "probe", to: "pdb" }, { from: "probe", to: "hpa" }],
        highlight: ["pdb", "hpa"],
      },
      takeaway: "**PDB·drain**과 **HPA**도 Ready만 센다",
      narration: "PDB는 Ready인 Pod만 건강하다고 세고, drain은 그 판정을 따른다. HPA도 Ready인 Pod의 지표만 평균에 넣는다.",
      mentions: ["PDB", "drain", "HPA"],
    },
    {
      label: "거짓말",
      title: "probe가 틀리면 함께 틀린다",
      subtitle: "너무 빨리, 또는 영원히",
      diagram: {
        nodes: [PROBE("거짓 판정", "warn"), DEPLOY("빨리 죽임", "warn"), PDB("영원히 멈춤", "warn"), SCALER("평균 왜곡")],
        edges: [{ from: "probe", to: "deploy" }, { from: "probe", to: "pdb" }, { from: "probe", to: "hpa" }],
        highlight: ["probe"],
      },
      takeaway: "**Ready 조건**이 거짓이면 조절기 모두가 틀린다",
      narration: "요청을 못 받는 Pod가 Ready면 rollout이 옛 Pod를 빨리 죽이고, 멀쩡한 Pod가 NotReady면 drain이 영원히 멈춘다.",
      mentions: ["Ready", "drain"],
    },
  ],
};

const SPEC_GRACE = (role: string, tone: Tone = "base") => N("grace", "예산 고르기", role, C[0], R[0], tone);
const PRESTOP = (role: string, tone: Tone = "base") => N("prestop", "preStop", role, C[0], R[1], tone);
const FLOOR = (role: string, tone: Tone = "base") => N("floor", "하한", role, C[0], R[2], tone);
const RUNTIME = (role: string, tone: Tone = "base") => N("runtime", "런타임", role, C[1], R[2], tone);

export const SOURCE_SPEC: ShortExplainerSpec = {
  id: "roll-source",
  tag: "원문 순서",
  question: "kubelet은 무엇부터 할까?",
  scenes: [
    {
      label: "고르기",
      title: "삭제 요청, probe, spec 순으로 고른다",
      subtitle: "882행 · 1423~1442행",
      diagram: { nodes: [SPEC_GRACE("spec 30초", "accent"), PRESTOP("걸린 초", "muted"), FLOOR("최소값", "muted")], highlight: ["grace"] },
      takeaway: "**예산 고르기**에서 checkout은 30을 받는다",
      narration: "kubelet은 예산 고르기에서 삭제 요청의 grace, probe의 값, spec의 값 순으로 본다. checkout은 spec 30초다.",
      mentions: ["예산 고르기", "spec 30초"],
    },
    {
      label: "빼기",
      title: "preStop에 걸린 5초를 뺀다",
      subtitle: "896~898행",
      diagram: { nodes: [SPEC_GRACE("spec 30초"), PRESTOP("30 − 5 = 25", "accent")], edges: [{ from: "grace", to: "prestop" }], pulses: [ask("grace", "prestop")], highlight: ["prestop"] },
      takeaway: "**preStop**은 실제로 흐른 초만 뺀다",
      narration: "preStop 훅을 돌린 뒤 걸린 초를 뺀다. sleep 5면 25가 남는다.",
      mentions: ["preStop", "25"],
    },
    {
      label: "넘기기",
      title: "2초를 보장하고 SIGTERM을 보낸다",
      subtitle: "908~915행",
      diagram: {
        nodes: [SPEC_GRACE("spec 30초"), PRESTOP("30 − 5 = 25"), FLOOR("최소 2초", "warn"), RUNTIME("TERM 뒤 KILL", "accent")],
        edges: [{ from: "grace", to: "prestop" }, { from: "prestop", to: "floor" }, { from: "floor", to: "runtime" }],
        pulses: [ask("floor", "runtime")],
        highlight: ["floor", "runtime"],
      },
      takeaway: "**하한**을 거친 값이 **런타임**의 대기 시간이다",
      narration: "하한은 남은 값이 2보다 작을 때 2로 올린다. 런타임은 PID 1에 TERM을 보내고 그 초만큼 기다린 뒤 KILL한다.",
      mentions: ["하한", "런타임", "TERM", "KILL"],
    },
  ],
};

const NEW = (role: string, tone: Tone = "base") => N("newp", "새 Pod", role, C[0], R[0], tone);
const OLD = (role: string, tone: Tone = "base") => N("old", "옛 Pod", role, C[1], R[0], tone);
const COND = (role: string, tone: Tone = "base") => N("cond", "Progressing", role, C[0], R[1], tone);
const HUMAN = (role: string, tone: Tone = "base") => N("human", "롤백", role, C[1], R[1], tone);

export const ROLLOUT_STALL_SPEC: ShortExplainerSpec = {
  id: "roll-stall",
  tag: "진행 정체",
  question: "멈추면 누가 되돌리나?",
  scenes: [
    {
      label: "실패",
      title: "새 2개가 실패하고 옛 3개가 남는다",
      subtitle: "replicas 4(가정)",
      diagram: { nodes: [NEW("2개 실패", "warn"), OLD("3개 유지"), COND("감시 중", "muted")], highlight: ["newp"] },
      takeaway: "**옛 Pod** 3개가 75%로 서비스를 받친다",
      narration: "새 Pod 2개가 Ready가 못 되면 옛 Pod는 maxUnavailable만큼만 줄어 3개가 남는다.",
      mentions: ["새 Pod", "옛 Pod", "3개"],
    },
    {
      label: "600초",
      title: "600초가 지나면 조건만 붙는다",
      subtitle: "progressDeadlineSeconds",
      diagram: { nodes: [NEW("2개 실패"), OLD("3개 유지"), COND("600초 False", "accent")], edges: [{ from: "newp", to: "cond" }], pulses: [ask("newp", "cond")], highlight: ["cond"] },
      takeaway: "**Progressing** 조건이 False가 될 뿐이다",
      narration: "진전이 600초 동안 없으면 Progressing 조건이 False가 되고 ProgressDeadlineExceeded 이유가 붙는다.",
      mentions: ["Progressing", "False", "600초"],
    },
    {
      label: "되돌리기",
      title: "되돌리는 것은 사람이나 상위 도구다",
      subtitle: "rollout undo",
      diagram: {
        nodes: [NEW("2개 실패"), OLD("3개 유지"), COND("600초 False"), HUMAN("undo 실행", "accent")],
        edges: [{ from: "cond", to: "human" }],
        highlight: ["human"],
      },
      takeaway: "**롤백**은 kubectl rollout undo로 직접 한다",
      narration: "롤백은 자동으로 일어나지 않는다. 사람이나 상위 도구가 undo를 실행하며, revisionHistoryLimit이 0이면 되돌아갈 revision이 없다.",
      mentions: ["롤백", "undo"],
    },
  ],
};

const ROLL = (role: string, tone: Tone = "base") => N("roll", "rollout", role, C[0], R[0], tone);
const EVICT = (role: string, tone: Tone = "base") => N("evict", "PDB", role, C[0], R[1], tone);
const SCALE = (role: string, tone: Tone = "base") => N("hpa", "HPA", role, C[0], R[2], tone);
const GAP_R = (role: string, tone: Tone = "warn") => N("gr", "못 지킴", role, C[1], R[0], tone);
const GAP_P = (role: string, tone: Tone = "warn") => N("gp", "못 막음", role, C[1], R[1], tone);
const GAP_H = (role: string, tone: Tone = "warn") => N("gh", "못 셈", role, C[1], R[2], tone);

export const BOUNDARY_SPEC: ShortExplainerSpec = {
  id: "roll-limit",
  tag: "남는 빈틈",
  question: "무엇은 안 지켜지나?",
  scenes: [
    {
      label: "개수",
      title: "maxUnavailable은 개수만 제한한다",
      subtitle: "종료 경쟁은 남는다",
      diagram: { nodes: [ROLL("개수 제한"), GAP_R("전파 경쟁"), EVICT("축출 제한", "muted"), SCALE("확장 계산", "muted")], edges: [{ from: "roll", to: "gr" }], highlight: ["gr"] },
      takeaway: "**rollout**은 연결이 끊기는 경쟁을 막지 않는다",
      narration: "rollout의 maxUnavailable은 동시에 줄어드는 Pod 수만 제한한다. 전파 경쟁과 진행 중 요청은 보장 밖이다.",
      mentions: ["rollout", "전파 경쟁"],
    },
    {
      label: "축출",
      title: "PDB는 Eviction 길만 지킨다",
      subtitle: "직접 삭제는 통과",
      diagram: { nodes: [ROLL("개수 제한"), GAP_R("전파 경쟁"), EVICT("Eviction만"), GAP_P("직접 삭제")], edges: [{ from: "roll", to: "gr" }, { from: "evict", to: "gp" }], highlight: ["gp"] },
      takeaway: "**PDB**는 노드 장애와 직접 삭제를 못 막는다",
      narration: "PDB는 Eviction API의 자발적 중단만 제한한다. 노드 장애, 직접 삭제, 롤링 업데이트는 지나간다.",
      mentions: ["PDB", "직접 삭제"],
    },
    {
      label: "계산",
      title: "request가 없으면 HPA는 못 센다",
      subtitle: "분모가 필요",
      diagram: {
        nodes: [ROLL("개수 제한"), GAP_R("전파 경쟁"), EVICT("Eviction만"), GAP_P("직접 삭제"), SCALE("비율 계산"), GAP_H("request 없음")],
        edges: [{ from: "roll", to: "gr" }, { from: "evict", to: "gp" }, { from: "hpa", to: "gh" }],
        highlight: ["gh"],
      },
      takeaway: "**HPA**의 비율은 CPU request가 분모다",
      narration: "HPA는 CPU request가 없으면 utilization을 계산하지 못하고, request가 부하와 어긋나면 비율도 틀어진다.",
      mentions: ["HPA", "request"],
    },
  ],
};

const Q = (id: string, label: string, role: string, y: number, tone: Tone = "accent") => N(id, label, role, C[0], y, tone);
const A = (id: string, label: string, role: string, y: number) => N(id, label, role, C[1], y);

export const REVIEW_SPEC: ShortExplainerSpec = {
  id: "roll-review",
  tag: "직접 풀기",
  question: "세 값을 바꾸면?",
  scenes: [
    {
      label: "예산",
      title: "preStop이 20초면 무엇이 남나",
      subtitle: "예산 30초 그대로",
      diagram: { nodes: [Q("q1", "sleep 20", "예산 30초", R[0]), A("a1", "남는 시간?", "요청 12초", R[0]), Q("q2", "drain 둘", "Pod 2개씩", R[1], "muted")], edges: [{ from: "q1", to: "a1" }], highlight: ["q1"] },
      takeaway: "**남는 시간**을 요청 12초와 견준다",
      narration: "sleep 20을 넣은 뒤 남는 시간을 계산하고, 요청 12초가 그 안에 끝나는지 따져 보자.",
      mentions: ["sleep 20", "남는 시간", "요청 12초"],
    },
    {
      label: "두 노드",
      title: "두 노드를 함께 비우면 몇 개가 통과하나",
      subtitle: "minAvailable 3",
      diagram: {
        nodes: [Q("q1", "sleep 20", "예산 30초", R[0], "base"), A("a1", "남는 시간?", "요청 12초", R[0]), Q("q2", "drain 둘", "Pod 2개씩", R[1]), A("a2", "허용 몇 개?", "나머지 응답", R[1])],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }],
        highlight: ["q2", "a2"],
      },
      takeaway: "**허용 몇 개?**는 Ready 수에서 3을 빼서 센다",
      narration: "drain 둘이 함께 시작하면 '허용 몇 개?'부터 따지고, 나머지 요청이 받는 응답을 예상해 보자.",
      mentions: ["drain 둘", "허용 몇 개?"],
    },
    {
      label: "확장",
      title: "새 Pod 둘이 아직 뜨지 않았다면",
      subtitle: "replicas 3 → 5",
      diagram: {
        nodes: [Q("q1", "sleep 20", "예산 30초", R[0], "base"), A("a1", "남는 시간?", "요청 12초", R[0]), Q("q2", "drain 둘", "Pod 2개씩", R[1], "base"), A("a2", "허용 몇 개?", "나머지 응답", R[1]), Q("q3", "ratio 1.8", "ready 셋", R[2]), A("a3", "왜 멈출까?", "unready 둘", R[2])],
        edges: [{ from: "q1", to: "a1" }, { from: "q2", to: "a2" }, { from: "q3", to: "a3" }],
        highlight: ["q3", "a3"],
      },
      takeaway: "**ratio 1.8**도 unready를 넣으면 달라진다",
      narration: "ready 셋이 90%라 ratio 1.8인데도 늘리지 않는 까닭을, unready 둘을 0%로 넣어 계산해 보자.",
      mentions: ["ratio 1.8", "ready 셋", "unready 둘"],
    },
  ],
};
