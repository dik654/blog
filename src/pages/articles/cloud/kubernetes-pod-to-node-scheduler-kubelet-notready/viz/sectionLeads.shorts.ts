import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 절 머리 그림. 기존 Viz가 절 전체를 보이지 못하거나 그림이 없던 절(#overview, #kubelet-watch, #taints-eviction,
 * #source-scheduler, #source-kubelet, #source-nlc, #boundary, #review-questions)에 둔다. 숫자는 모두 글에 있는 값이다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

const POD = (role: string, tone: Tone = "base") => N("pod", "Pod web-x", role, 0, 0, tone);
const W2 = (role: string, tone: Tone = "warn") => N("w2", "worker-2", role, 1, 0, tone);
const LEASE = (role: string, tone: Tone = "base") => N("lease", "Lease", role, 1, 1, tone);
const WAIT = (role: string, tone: Tone = "base") => N("wait", "toleration", role, 0, 1, tone);
const NEW = (role: string, tone: Tone = "accent") => N("new", "새 Pod", role, 0, 2, tone);

export const OVERVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-symptom",
  tag: "전원이 나간 뒤",
  question: "왜 6분이 걸릴까?",
  scenes: [
    {
      label: "정전",
      title: "worker-2는 꺼졌는데 Pod는 Running이다",
      subtitle: "마지막 보고가 남아 있다",
      diagram: { nodes: [POD("Running 표시"), W2("전원 꺼짐"), LEASE("10초마다 갱신", "muted")], edges: [{ from: "pod", to: "w2" }], highlight: ["w2"] },
      takeaway: "**worker-2**가 꺼져도 **Pod web-x**의 표시는 그대로다",
      narration: "세 노드 클러스터에서 worker-2의 전원이 나갔다. 그 노드의 Pod web-x는 한동안 Running으로 보인다.",
      mentions: ["worker-2", "Pod web-x"],
    },
    {
      label: "침묵",
      title: "알려 주는 신호는 없고 갱신만 멈춘다",
      subtitle: "10초마다 오던 Lease",
      diagram: { nodes: [POD("Running 표시"), W2("전원 꺼짐"), LEASE("50초 갱신 없음", "accent")], edges: [{ from: "pod", to: "w2" }, { from: "w2", to: "lease", dashed: true }], highlight: ["lease"] },
      takeaway: "**Lease** 갱신이 끊긴 것이 유일한 단서다",
      narration: "kubelet이 10초마다 갱신하던 Lease가 멈춘다. 50초가 지나면 컨트롤러가 Unknown을 적는다.",
      mentions: ["Lease"],
    },
    {
      label: "대기",
      title: "Unknown 뒤에도 300초를 더 기다린다",
      subtitle: "기본 toleration",
      diagram: { nodes: [POD("Running 표시"), W2("Unknown"), LEASE("50초 갱신 없음"), WAIT("300초", "accent")], edges: [{ from: "pod", to: "w2" }, { from: "w2", to: "lease", dashed: true }, { from: "pod", to: "wait" }], highlight: ["wait"] },
      takeaway: "**toleration** 300초가 끝나야 삭제가 시작된다",
      narration: "모든 Pod에는 unreachable taint를 참는 toleration 300초가 기본으로 들어 있다.",
      mentions: ["toleration", "300초"],
    },
    {
      label: "대체",
      title: "옮기는 것이 아니라 새 Pod를 만든다",
      subtitle: "ReplicaSet과 scheduler",
      diagram: { nodes: [POD("Terminating"), W2("Unknown"), LEASE("50초 갱신 없음"), WAIT("300초"), NEW("worker-1")], edges: [{ from: "pod", to: "w2" }, { from: "w2", to: "lease", dashed: true }, { from: "pod", to: "wait" }, { from: "wait", to: "new" }], highlight: ["new"] },
      takeaway: "**새 Pod**가 worker-1에 생기고 옛 Pod는 Terminating이다",
      narration: "삭제가 요청되면 ReplicaSet이 새 Pod를 만들고 scheduler가 worker-1에 바인딩한다.",
      mentions: ["새 Pod", "worker-1", "Terminating"],
    },
  ],
};

const API = (role: string, tone: Tone = "base") => N("api", "API server", role, 0, 0, tone);
const KUB = (role: string, tone: Tone = "base") => N("kubelet", "kubelet", role, 1, 0, tone);
const RT = (role: string, tone: Tone = "base") => N("rt", "런타임", role, 1, 1, tone);
const STATUS = (role: string, tone: Tone = "store") => N("status", "status", role, 0, 1, tone);
const BEAT = (role: string, tone: Tone = "store") => N("beat", "Lease", role, 1, 2, tone);

export const KUBELET_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-watch",
  tag: "kubelet의 일",
  question: "읽고 무엇을 적을까?",
  scenes: [
    {
      label: "읽기",
      title: "자기 이름이 적힌 Pod만 읽는다",
      subtitle: "spec.nodeName watch",
      diagram: { nodes: [API("Pod 객체"), KUB("worker-2", "accent"), RT("아직 없음", "muted")], edges: [{ from: "api", to: "kubelet" }], pulses: [{ from: "api", to: "kubelet", kind: "payload" }], highlight: ["kubelet"] },
      takeaway: "**kubelet**은 watch로 web-x를 발견한다",
      narration: "kubelet은 API server에 자기 노드 이름이 적힌 Pod를 watch로 걸어 둔다. 지금 worker-2의 watch에 web-x가 나타난다.",
      mentions: ["kubelet", "API server", "worker-2"],
    },
    {
      label: "만들기",
      title: "런타임에 sandbox와 컨테이너를 맡긴다",
      subtitle: "CSI·CNI를 거친다",
      diagram: { nodes: [API("Pod 객체"), KUB("worker-2"), RT("컨테이너", "accent")], edges: [{ from: "api", to: "kubelet" }, { from: "kubelet", to: "rt" }], pulses: [{ from: "kubelet", to: "rt", kind: "request" }], highlight: ["rt"] },
      takeaway: "**런타임**이 실제 컨테이너를 만든다",
      narration: "볼륨이 붙은 뒤 런타임에 sandbox 생성을 요청하고, 네트워크가 붙으면 컨테이너를 시작한다.",
      mentions: ["런타임", "컨테이너"],
    },
    {
      label: "보고",
      title: "결과를 Pod의 status에 다시 적는다",
      subtitle: "기록과 실제가 같아진다",
      diagram: { nodes: [API("Pod 객체"), KUB("worker-2"), RT("컨테이너"), STATUS("Running", "accent")], edges: [{ from: "api", to: "kubelet" }, { from: "kubelet", to: "rt" }, { from: "api", to: "status" }], highlight: ["status"] },
      takeaway: "**status**는 kubelet이 남긴 보고다",
      narration: "kubelet은 결과를 status에 적는다. 노드가 죽으면 이 Running은 마지막 보고로 남는다.",
      mentions: ["status", "Running"],
    },
    {
      label: "심장박동",
      title: "노드 상태는 두 갈래로 따로 적는다",
      subtitle: "Lease 10초, 노드 status 5분",
      diagram: { nodes: [API("Pod 객체"), KUB("worker-2"), RT("컨테이너"), STATUS("Running"), BEAT("10초마다", "accent")], edges: [{ from: "api", to: "kubelet" }, { from: "kubelet", to: "rt" }, { from: "api", to: "status" }, { from: "rt", to: "beat", dir: "none", dashed: true }], highlight: ["beat"] },
      takeaway: "**Lease**는 10초마다 갱신하는 가벼운 심장박동이다",
      narration: "Lease의 renewTime은 10초마다 갱신한다. 노드의 status는 변화가 없으면 5분에 한 번만 쓴다.",
      mentions: ["Lease", "status", "10초마다"],
    },
  ],
};

const COND = (role: string, tone: Tone = "base") => N("cond", "NotReady", role, 0, 0, tone);
const FALSE = (role: string, tone: Tone = "base") => N("false", "False", role, 0, 1, tone);
const UNK = (role: string, tone: Tone = "base") => N("unk", "Unknown", role, 1, 1, tone);
const DUP = (role: string, tone: Tone = "warn") => N("dup", "두 곳 실행", role, 1, 2, tone);
const TAINT = (role: string, tone: Tone = "store") => N("taint", "taint 효과", role, 0, 2, tone);

export const TAINTS_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-notready",
  tag: "NotReady 뒤",
  question: "무엇이 막히고 남을까?",
  scenes: [
    {
      label: "두 갈래",
      title: "NotReady 안에 두 경우가 있다",
      subtitle: "누가 적었는가",
      diagram: { nodes: [COND("Ready≠True", "accent"), FALSE("kubelet 보고"), UNK("보고 끊김")], edges: [{ from: "cond", to: "false" }, { from: "cond", to: "unk" }], highlight: ["cond"] },
      takeaway: "**NotReady**는 **False**와 **Unknown**을 묶은 표시다",
      narration: "kubelet이 살아서 False를 보고한 경우와 보고가 끊겨 컨트롤러가 Unknown을 적은 경우가 있다.",
      mentions: ["False", "Unknown", "kubelet"],
    },
    {
      label: "분단",
      title: "끊긴 노드의 컨테이너는 계속 돌 수 있다",
      subtitle: "삭제 요청과 실제 정지",
      diagram: { nodes: [COND("Ready≠True"), FALSE("kubelet 보고"), UNK("보고 끊김"), DUP("같은 Pod")], edges: [{ from: "cond", to: "false" }, { from: "cond", to: "unk" }, { from: "unk", to: "dup" }], highlight: ["dup"] },
      takeaway: "**두 곳 실행** 구간이 생길 수 있다",
      narration: "네트워크만 갈라진 Unknown 노드에서는 300초 뒤에도 컨테이너가 돌아 같은 Pod가 두 곳 실행될 수 있다.",
      mentions: ["Unknown", "두 곳 실행"],
    },
    {
      label: "효과",
      title: "새 Pod는 막고, 있던 Pod는 기다린다",
      subtitle: "NoSchedule과 NoExecute",
      diagram: { nodes: [COND("Ready≠True"), FALSE("kubelet 보고"), UNK("보고 끊김"), DUP("같은 Pod"), TAINT("막기와 내쫓기", "accent")], edges: [{ from: "cond", to: "false" }, { from: "cond", to: "unk" }, { from: "unk", to: "dup" }, { from: "false", to: "taint" }], highlight: ["taint"] },
      takeaway: "**taint 효과**는 새 Pod와 있던 Pod를 다르게 다룬다",
      narration: "두 taint 효과를 나누면, NoSchedule은 새 Pod를 막고 NoExecute는 toleration에 따라 이미 있는 Pod를 내쫓는다.",
      mentions: ["taint 효과"],
    },
  ],
};

const SNAP = (role: string, tone: Tone = "base") => N("snap", "스냅샷", role, 0, 0, tone);
const FIL = (role: string, tone: Tone = "base") => N("filter", "Filter", role, 1, 0, tone);
const SCORE = (role: string, tone: Tone = "base") => N("score", "Score", role, 1, 1, tone);
const BIND = (role: string, tone: Tone = "store") => N("bind", "Binding", role, 0, 1, tone);

export const SOURCE_SCHED_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-sched",
  tag: "schedulePod",
  question: "코드에서는 어떤 순서로 고를까?",
  scenes: [
    {
      label: "거르기",
      title: "노드가 없으면 끝, 있으면 Filter",
      subtitle: "577–592행",
      diagram: { nodes: [SNAP("노드 목록"), FIL("통과 목록", "accent"), SCORE("아직", "muted")], edges: [{ from: "snap", to: "filter" }], pulses: [{ from: "snap", to: "filter", kind: "payload" }], highlight: ["filter"] },
      takeaway: "**Filter**를 통과한 노드가 0이면 FitError다",
      narration: "스냅샷이 비면 ErrNoNodesAvailable이고, Filter에서 아무도 통과하지 못하면 Diagnosis를 담아 돌려준다.",
      mentions: ["Filter", "스냅샷"],
    },
    {
      label: "점수",
      title: "하나면 생략하고 여럿이면 점수를 매긴다",
      subtitle: "595–615행",
      diagram: { nodes: [SNAP("노드 목록"), FIL("통과 목록"), SCORE("여럿일 때만", "accent")], edges: [{ from: "snap", to: "filter" }, { from: "filter", to: "score" }], highlight: ["score"] },
      takeaway: "**Score**는 통과 노드가 여럿일 때만 돈다",
      narration: "통과 노드가 하나면 바로 쓰고, 여럿이면 Score 플러그인으로 정렬해 첫 노드를 고른다.",
      mentions: ["Score"],
    },
    {
      label: "기록",
      title: "결과는 Binding 하나를 POST해 적는다",
      subtitle: "1100–1111행",
      diagram: { nodes: [SNAP("노드 목록"), FIL("통과 목록"), SCORE("여럿일 때만"), BIND("Node 이름", "accent")], edges: [{ from: "snap", to: "filter" }, { from: "filter", to: "score" }, { from: "score", to: "bind" }], pulses: [{ from: "score", to: "bind", kind: "payload" }], highlight: ["bind"] },
      takeaway: "**Binding**이 scheduler와 kubelet을 잇는 한 줄이다",
      narration: "DefaultBinder가 Target Node 이름을 담은 Binding을 binding 하위 자원에 보낸다.",
      mentions: ["Binding", "Node 이름"],
    },
  ],
};

const SEL = (role: string, tone: Tone = "base") => N("sel", "selector", role, 0, 0, tone);
const DEF = (role: string, tone: Tone = "base") => N("def", "기본값", role, 1, 0, tone);
const CTL = (role: string, tone: Tone = "base") => N("ctl", "Lease 생성", role, 1, 1, tone);
const SYNC = (role: string, tone: Tone = "base") => N("sync", "sync 루프", role, 0, 1, tone);

export const SOURCE_KUBELET_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-kubesrc",
  tag: "kubelet 원문",
  question: "어떤 코드가 실행될까?",
  scenes: [
    {
      label: "받기",
      title: "selector 하나가 받을 Pod를 정한다",
      subtitle: "apiserver.go 37행",
      diagram: { nodes: [SEL("spec.nodeName", "accent"), DEF("10초·5분·40초"), CTL("다음 장면", "muted")], highlight: ["sel"] },
      takeaway: "**selector**를 통과한 Pod만 kubelet에 온다",
      narration: "selector는 모든 namespace에서 spec.nodeName이 자기 이름인 Pod를 거른다.",
      mentions: ["selector", "spec.nodeName"],
    },
    {
      label: "간격",
      title: "40초에 0.25를 곱해 10초마다 갱신한다",
      subtitle: "kubelet.go 1155–1166행",
      diagram: { nodes: [SEL("spec.nodeName"), DEF("10초·5분·40초"), CTL("40초×0.25", "accent")], edges: [{ from: "def", to: "ctl" }], highlight: ["ctl"] },
      takeaway: "**Lease 생성** 때 갱신 간격 10초가 정해진다",
      narration: "Lease 생성 코드가 40초×0.25로 간격을 만들고 노드 이름을 holder로 둔다.",
      mentions: ["Lease 생성", "40초×0.25"],
    },
    {
      label: "반복",
      title: "실패하면 다시 확보해 다섯 번까지 시도한다",
      subtitle: "controller.go 148–194행",
      diagram: { nodes: [SEL("spec.nodeName"), DEF("10초·5분·40초"), CTL("40초×0.25"), SYNC("jitter·재시도", "accent")], edges: [{ from: "def", to: "ctl" }, { from: "ctl", to: "sync" }], highlight: ["sync"] },
      takeaway: "**sync 루프**가 멈추면 갱신도 멈춘다",
      narration: "sync 루프는 4% jitter를 섞어 UPDATE를 보내고, 실패하면 Lease를 다시 확보해 최대 다섯 번 재시도한다.",
      mentions: ["sync 루프"],
    },
  ],
};

const PROBE = (role: string, tone: Tone = "base") => N("probe", "probe 시각", role, 0, 0, tone);
const CMP = (role: string, tone: Tone = "base") => N("cmp", "50초 비교", role, 1, 0, tone);
const SET = (role: string, tone: Tone = "warn") => N("set", "Unknown", role, 1, 1, tone);
const TBL = (role: string, tone: Tone = "store") => N("tbl", "taint 표", role, 0, 1, tone);

export const SOURCE_NLC_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-nlcsrc",
  tag: "컨트롤러 원문",
  question: "언제 Unknown일까?",
  scenes: [
    {
      label: "갱신",
      title: "새 renewTime을 보면 probe 시각을 당긴다",
      subtitle: "950–958행",
      diagram: { nodes: [PROBE("Lease로 갱신", "accent"), CMP("962행"), SET("아직", "muted")], edges: [{ from: "probe", to: "cmp" }], highlight: ["probe"] },
      takeaway: "**probe 시각**은 Lease만 갱신돼도 새로워진다",
      narration: "Lease의 renewTime이 더 새로우면 probe 시각을 지금으로 둔다.",
      mentions: ["probe 시각", "Lease"],
    },
    {
      label: "판정",
      title: "probe 시각 + 50초를 넘기면 Unknown이다",
      subtitle: "새 노드는 60초",
      diagram: { nodes: [PROBE("Lease로 갱신"), CMP("지금 > +50초", "accent"), SET("조건 4개")], edges: [{ from: "probe", to: "cmp" }, { from: "cmp", to: "set" }], pulses: [{ from: "cmp", to: "set", kind: "request" }], highlight: ["set"] },
      takeaway: "**50초 비교**가 참이면 조건을 **Unknown**으로 적는다",
      narration: "50초 비교가 참이면 Ready와 세 Pressure 조건이 Unknown이 된다.",
      mentions: ["50초 비교", "Unknown"],
    },
    {
      label: "taint",
      title: "Ready 값을 표에서 taint 이름으로 바꾼다",
      subtitle: "74–95행의 표",
      diagram: { nodes: [PROBE("Lease로 갱신"), CMP("지금 > +50초"), SET("조건 4개"), TBL("unreachable", "accent")], edges: [{ from: "probe", to: "cmp" }, { from: "cmp", to: "set" }, { from: "set", to: "tbl" }], highlight: ["tbl"] },
      takeaway: "**taint 표**는 Unknown을 unreachable로 옮긴다",
      narration: "taint 표는 False를 not-ready로, Unknown을 unreachable로 맞춘다.",
      mentions: ["taint 표", "unreachable", "Unknown"],
    },
  ],
};

const SEEN = (role: string, tone: Tone = "base") => N("seen", "renewTime", role, 0, 0, tone);
const UNSEEN = (role: string, tone: Tone = "warn") => N("unseen", "전원·네트워크", role, 1, 0, tone);
const SHORTEN = (role: string, tone: Tone = "base") => N("short", "시간 줄이기", role, 0, 1, tone);
const FORCE = (role: string, tone: Tone = "warn") => N("force", "강제 삭제", role, 1, 1, tone);

export const BOUNDARY_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-limits",
  tag: "알 수 없는 것",
  question: "어디까지 확인할까?",
  scenes: [
    {
      label: "본 것",
      title: "컨트롤러가 보는 것은 갱신 시각뿐이다",
      subtitle: "전원 상태는 모른다",
      diagram: { nodes: [SEEN("보이는 값", "accent"), UNSEEN("구별 못 함"), SHORTEN("다음에 본다", "muted")], edges: [{ from: "seen", to: "unseen", dir: "none", dashed: true }], highlight: ["seen"] },
      takeaway: "**renewTime**이 멈춰도 원인은 알 수 없다",
      narration: "renewTime이 끊겼다고 전원·네트워크 가운데 어느 쪽이 문제인지 알 수는 없다.",
      mentions: ["renewTime", "전원·네트워크"],
    },
    {
      label: "단축",
      title: "시간을 줄여도 정지 보장은 생기지 않는다",
      subtitle: "tolerationSeconds",
      diagram: { nodes: [SEEN("보이는 값"), UNSEEN("구별 못 함"), SHORTEN("중복 위험", "accent")], edges: [{ from: "seen", to: "unseen", dir: "none", dashed: true }, { from: "seen", to: "short" }], highlight: ["short"] },
      takeaway: "**시간 줄이기**는 복구를 당기고 중복 위험도 키운다",
      narration: "tolerationSeconds로 하는 시간 줄이기는 대체 Pod를 앞당기지만 옛 컨테이너가 멈췄다는 보장은 없다.",
      mentions: ["시간 줄이기", "중복 위험"],
    },
    {
      label: "강제",
      title: "강제 삭제 전에 바깥 증거가 필요하다",
      subtitle: "같은 identity",
      diagram: { nodes: [SEEN("보이는 값"), UNSEEN("구별 못 함"), SHORTEN("중복 위험"), FORCE("증거 먼저", "accent")], edges: [{ from: "seen", to: "unseen", dir: "none", dashed: true }, { from: "seen", to: "short" }, { from: "unseen", to: "force" }], highlight: ["force"] },
      takeaway: "**강제 삭제**는 노드가 꺼졌다는 증거가 있어야 한다",
      narration: "증거 없이 강제 삭제하면 같은 identity의 프로세스가 두 곳에서 돌 수 있다.",
      mentions: ["강제 삭제", "증거"],
    },
  ],
};

const Q1 = (role: string, tone: Tone = "base") => N("q1", "문제 1", role, 0, 0, tone);
const Q2 = (role: string, tone: Tone = "base") => N("q2", "문제 2", role, 0, 1, tone);
const Q3 = (role: string, tone: Tone = "base") => N("q3", "문제 3", role, 0, 2, tone);
const CASE = (role: string, tone: Tone = "muted") => N("case", "같은 클러스터", role, 1, 1, tone);

export const REVIEW_LEAD_SHORT: ShortExplainerSpec = {
  id: "k8sn-review",
  tag: "예상해 보기",
  question: "조건이 바뀌면?",
  scenes: [
    {
      label: "시간",
      title: "toleration을 30초로 줄이면",
      subtitle: "문제 1",
      diagram: { nodes: [Q1("삭제 시각?", "accent"), CASE("worker 셋")], edges: [{ from: "case", to: "q1" }], highlight: ["q1"] },
      takeaway: "**문제 1**은 삭제가 시작되는 시각을 묻는다",
      narration: "같은 클러스터에서 Pod의 tolerationSeconds만 30으로 바꿔 시각을 다시 계산한다.",
      mentions: ["문제 1", "같은 클러스터"],
    },
    {
      label: "여러 대",
      title: "둘이나 셋이 함께 꺼지면",
      subtitle: "문제 2",
      diagram: { nodes: [Q1("삭제 시각?"), Q2("축출 속도?", "accent"), CASE("worker 셋")], edges: [{ from: "case", to: "q1" }, { from: "case", to: "q2" }], highlight: ["q2"] },
      takeaway: "**문제 2**는 축출 속도 조건을 묻는다",
      narration: "노드 여럿이 함께 꺼질 때의 조건을 세 값으로 설명한다.",
      mentions: ["문제 2", "축출 속도"],
    },
    {
      label: "엇갈림",
      title: "상태 보고는 끊기고 Lease만 갱신된다면",
      subtitle: "문제 3",
      diagram: { nodes: [Q1("삭제 시각?"), Q2("축출 속도?"), Q3("Ready는?", "accent"), CASE("worker 셋")], edges: [{ from: "case", to: "q1" }, { from: "case", to: "q2" }, { from: "case", to: "q3" }], highlight: ["q3"] },
      takeaway: "**문제 3**은 Ready 값과 스케줄 가능 여부를 묻는다",
      narration: "Lease 갱신은 계속되는데 Node status가 멈춘 경우를 생각해 본다.",
      mentions: ["문제 3", "Ready"],
    },
  ],
};
