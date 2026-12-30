import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/kubernetes-pod-states-crashloop-probes-events의 절 머리 흐름 그림(1·10·11·12절).
 * 나머지 절은 절 전체를 보이는 기존 그림을 h2 바로 아래에 둔다.
 * 숫자는 해당 절 본문의 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
const O_POD = N("pod", "Pod 하나", "200번 재시작", C[0], R[0], "accent");
const O_WORD = N("word", "STATUS 열", "CrashLoop", C[1], R[0], "warn");
const O_WAIT = N("wait", "대기", "10→300초", C[1], R[1]);
const O_EVENT = N("event", "Event", "1시간 뒤 삭제", C[0], R[1]);

export const PODSTATE_OVERVIEW: ShortExplainerSpec = {
  id: "ps-overview",
  tag: "1절 한 줄 출력",
  question: "지금 무엇을 할까?",
  scenes: [
    {
      label: "출력",
      title: "READY 0/1, RESTARTS 200, AGE 2d9h",
      subtitle: "공식 문서의 예시",
      diagram: { nodes: [O_POD, O_WORD], edges: [{ from: "pod", to: "word" }], marks: [{ x: 144, y: 100, text: "READY 0/1 · AGE 2d9h", tone: "muted", anchor: "middle" }], highlight: ["pod", "word"] },
      takeaway: "**Pod 하나**의 **STATUS 열**에 CrashLoopBackOff가 있다",
      narration: "공식 문서 예시의 Pod 하나는 200번 재시작했고 STATUS 열에는 CrashLoop로 시작하는 단어가 있다.",
      mentions: ["Pod 하나", "STATUS 열", "CrashLoop"],
    },
    {
      label: "대기",
      title: "대부분은 다음 재시작을 기다리는 시간이다",
      subtitle: "10초부터 두 배",
      diagram: { nodes: [O_POD, O_WORD, O_WAIT], edges: [{ from: "pod", to: "word" }, { from: "word", to: "wait" }], pulses: [{ from: "word", to: "wait", kind: "request" }], highlight: ["wait"] },
      takeaway: "**대기**는 10초에서 300초까지 늘어난다",
      narration: "CrashLoopBackOff는 죽은 컨테이너의 대기가 10→300초로 늘어나는 중이라는 뜻이다.",
      mentions: ["대기", "10→300초"],
    },
    {
      label: "이유",
      title: "이유는 Event에 있지만 오래가지 않는다",
      subtitle: "1시간과 묶음",
      diagram: { nodes: [O_POD, O_WORD, O_WAIT, O_EVENT], edges: [{ from: "pod", to: "word" }, { from: "word", to: "wait" }, { from: "pod", to: "event" }], pulses: [{ from: "pod", to: "event", kind: "payload" }], highlight: ["event"] },
      takeaway: "**Event**는 이유를 적고 **1시간 뒤 삭제**된다",
      narration: "그 단어가 붙은 이유는 Event가 적는다. 다만 1시간 뒤 삭제되고 같은 내용은 묶인다.",
      mentions: ["Event", "1시간 뒤 삭제"],
    },
  ],
};

/* 10절 source-trace */
const S_CONST = N("const", "상수 셋", "300·10·300초", C[0], R[0], "muted");
const S_GATE = N("gate", "설정 함수", "gate 두 개", C[1], R[0]);
const S_BOOK = N("book", "backoff 장부", "만료 600초", C[1], R[1], "store");
const S_DO = N("do", "doBackOff", "창 안팎 판정", C[0], R[1], "accent");

export const PODSTATE_SOURCE: ShortExplainerSpec = {
  id: "ps-source",
  tag: "10절 원문",
  question: "시계는 어느 코드일까?",
  scenes: [
    {
      label: "상수",
      title: "상수 세 개가 시작과 상한을 정한다",
      subtitle: "kubelet.go",
      diagram: { nodes: [S_CONST], marks: [{ x: 222, y: 100, text: "165~180행", tone: "muted", anchor: "middle" }], highlight: ["const"] },
      takeaway: "**상수 셋**은 300초·10초·300초다",
      narration: "CrashLoopBackOff 상한 300초와 시작 10초, 이미지 backoff 상한 300초가 상수 셋이다.",
      mentions: ["상수 셋"],
    },
    {
      label: "장부",
      title: "설정을 읽어 대기 시간을 기록한다",
      subtitle: "만료를 600초로 덮음",
      diagram: { nodes: [S_CONST, S_GATE, S_BOOK], edges: [{ from: "const", to: "gate" }, { from: "gate", to: "book" }], pulses: [{ from: "gate", to: "book", kind: "request" }], highlight: ["gate", "book"] },
      takeaway: "**설정 함수**가 고른 값으로 **backoff 장부**를 만든다",
      narration: "설정 함수는 feature gate 두 개와 kubelet 설정을 읽어 값을 고르고, backoff 장부의 만료는 600초로 덮어쓴다.",
      mentions: ["설정 함수", "backoff 장부"],
    },
    {
      label: "판정",
      title: "doBackOff는 대기 기록에 따라 재시작 여부를 정한다",
      subtitle: "kuberuntime_manager.go",
      diagram: { nodes: [S_CONST, S_GATE, S_BOOK, S_DO], edges: [{ from: "const", to: "gate" }, { from: "gate", to: "book" }, { from: "book", to: "do" }], pulses: [{ from: "book", to: "do", kind: "payload" }], highlight: ["do"] },
      takeaway: "**doBackOff**는 FinishedAt부터 창 안인지 본다",
      narration: "doBackOff는 마지막 종료 시각부터 장부의 대기가 지났는지 보고, 지났으면 다음 대기를 적은 뒤 띄운다.",
      mentions: ["doBackOff"],
    },
  ],
};

/* 11절 boundary */
const B_WORD = N("word", "STATUS 열", "한 단어", C[0], R[0], "accent");
const B_NODE = N("node", "NODE 열", "어느 루프", C[1], R[0]);
const B_LAST = N("last", "Last State", "Exit Code·로그", C[1], R[1]);
const B_EVENT = N("event", "Event", "이력이 빠짐", C[0], R[1], "warn");
const B_SLO = N("slo", "서비스 기준", "지연·실패 기준", C[0], R[2], "muted");

export const PODSTATE_BOUNDARY: ShortExplainerSpec = {
  id: "ps-boundary",
  tag: "11절 한계",
  question: "한 단어로 알 수 있나?",
  scenes: [
    {
      label: "Pending",
      title: "NODE 열을 봐야 멈춘 루프를 안다",
      subtitle: "scheduler 또는 kubelet",
      diagram: { nodes: [B_WORD, B_NODE], edges: [{ from: "word", to: "node" }], pulses: [{ from: "word", to: "node", kind: "request" }], marks: [{ x: 144, y: 100, text: "phase Pending", tone: "muted", anchor: "middle" }], highlight: ["node"] },
      takeaway: "**STATUS 열**만으로는 **어느 루프**인지 모른다",
      narration: "STATUS 열의 Pending에는 두 경우가 섞여 있다. NODE 열을 확인해야 어느 루프가 멈췄는지 안다.",
      mentions: ["STATUS 열", "NODE 열", "어느 루프"],
    },
    {
      label: "원인",
      title: "종료 이유는 직전 기록에 있다",
      subtitle: "Last State와 이전 로그",
      diagram: { nodes: [B_WORD, B_NODE, B_LAST], edges: [{ from: "word", to: "node" }, { from: "node", to: "last" }], highlight: ["last"] },
      takeaway: "**Last State**의 **Exit Code·로그**가 종료 이유다",
      narration: "CrashLoopBackOff는 원인이 아니다. 직전 컨테이너의 Last State에서 Exit Code·로그를 본다.",
      mentions: ["Last State", "Exit Code·로그"],
    },
    {
      label: "이력",
      title: "Event가 없어도 실패가 없었던 것은 아니다",
      subtitle: "합치고, 제한하고, 지운다",
      diagram: { nodes: [B_WORD, B_NODE, B_LAST, B_EVENT], edges: [{ from: "word", to: "node" }, { from: "node", to: "last" }, { from: "word", to: "event" }], highlight: ["event"] },
      takeaway: "**Event**는 완전한 **이력이 빠짐** 없는 기록이 아니다",
      narration: "Event는 같은 사건을 합치고 속도를 제한하며 기본 1시간 뒤 지워 이력이 빠짐을 전제로 읽는다.",
      mentions: ["Event", "이력이 빠짐"],
    },
    {
      label: "선택",
      title: "probe 값은 서비스 기준이 있어야 고른다",
      subtitle: "메커니즘만으로는 부족",
      diagram: { nodes: [B_WORD, B_NODE, B_LAST, B_EVENT, B_SLO], edges: [{ from: "word", to: "node" }, { from: "node", to: "last" }, { from: "word", to: "event" }, { from: "event", to: "slo" }], highlight: ["slo"] },
      takeaway: "값의 선택에는 **서비스 기준**이 필요하다",
      narration: "probe 값이나 backoff 상한을 바꾸면 감지 시간과 전파 범위가 함께 바뀌어, 서비스 기준 없이는 고를 수 없다.",
      mentions: ["서비스 기준"],
    },
  ],
};

/* 12절 review-questions */
const Q_CAP = N("cap", "상한 100초", "대기와 만료는?", C[0], R[0], "accent");
const Q_PROBE = N("probe", "5초 · 6회", "몇 초 만에?", C[0], R[1], "accent");
const Q_EVENT = N("event", "x37 over 2h", "왜 적게?", C[0], R[2], "accent");
const Q_A = N("a", "답의 절", "3·6·10절", C[1], R[0], "muted");
const Q_B = N("b", "답의 절", "7절", C[1], R[1], "muted");
const Q_C = N("c", "답의 절", "9절", C[1], R[2], "muted");

export const PODSTATE_REVIEW: ShortExplainerSpec = {
  id: "ps-review",
  tag: "12절 예상",
  question: "값을 바꾸면?",
  scenes: [
    {
      label: "상한",
      title: "maxContainerRestartPeriod를 100초로 둔다",
      subtitle: "첫째 물음",
      diagram: { nodes: [Q_CAP, Q_A], edges: [{ from: "cap", to: "a" }], marks: [{ x: 144, y: 100, text: "(답은 본문 절에서)", tone: "muted", anchor: "middle" }], highlight: ["cap"] },
      takeaway: "**상한 100초**의 대기 수열을 먼저 적어 본다",
      narration: "상한 100초로 바꾸면 대기 수열과 총 대기, 만료 600초가 어떻게 되는지 예상한다. 확인은 3·6·10절에서 한다.",
      mentions: ["상한 100초", "3·6·10절"],
    },
    {
      label: "probe",
      title: "periodSeconds 5, failureThreshold 6",
      subtitle: "둘째 물음",
      diagram: { nodes: [Q_CAP, Q_A, Q_PROBE, Q_B], edges: [{ from: "cap", to: "a" }, { from: "probe", to: "b" }], highlight: ["probe"] },
      takeaway: "**5초 · 6회**는 기본값과 무엇이 다를까",
      narration: "주기 5초 · 6회로 바꾼 liveness가 최대 몇 초 만에 재시작하는지 세어 본다. 확인은 7절이다.",
      mentions: ["5초 · 6회", "7절"],
    },
    {
      label: "Event",
      title: "두 시간째인데 x37로만 보인다",
      subtitle: "셋째 물음",
      diagram: { nodes: [Q_CAP, Q_A, Q_PROBE, Q_B, Q_EVENT, Q_C], edges: [{ from: "cap", to: "a" }, { from: "probe", to: "b" }, { from: "event", to: "c" }], highlight: ["event"] },
      takeaway: "**x37 over 2h**와 재시작 횟수가 다른 까닭을 찾는다",
      narration: "x37 over 2h가 재시작 횟수보다 적게 보이는 까닭과 어제 원인을 볼 곳을 생각한다. 확인은 9절이다.",
      mentions: ["x37 over 2h", "9절"],
    },
  ],
};
