import type { ShortExplainerSpec, ShortNode, ShortScene } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/kubernetes-controllers-reconcile-deployment-job 글 머리 큰 그림. 장 흐름의 「컨트롤러」 칸(C1·R0)을 확대한다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 small-case, 장면 4 rollout-steps, 장면 5 names, 장면 6 edit-pod,
 * 장면 7 job-backoff, 장면 8 source-replicaset, 장면 9 source-deployment, 장면 10 source-job,
 * 장면 11 boundary, 장면 12 review-questions.
 * 숫자는 모두 글에 있는 값이다. 계약: .ops-logs/flow_cloud_k8s-place-and-size_contract.md
 */
const ZOOM = { path: ["Kubernetes", "배치와 자원", "컨트롤러"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "muted"): ShortNode => ({ id, label, role, x, y, tone });
const REQ = (role: string, tone: Tone = "accent") => N("req", "Pod 하나", role, C[0], R[0], tone);
const CTL = (role: string, tone: Tone = "muted") => N("ctl", "컨트롤러", role, C[1], R[0], tone);
const RS = (role: string, tone: Tone = "muted") => N("rs", "ReplicaSet", role, C[0], R[1], tone);
const DEP = (role: string, tone: Tone = "muted") => N("dep", "Deployment", role, C[1], R[1], tone);
const NEWRS = (role: string, tone: Tone = "muted") => N("rs2", "새 RS", role, C[0], R[2], tone);
const BOUND = (role: string, tone: Tone = "muted") => N("bound", "상한과 하한", role, C[1], R[2], tone);
const QUEUE = (role: string, tone: Tone = "muted") => N("queue", "workqueue", role, C[0], R[3], tone);
const JOB = (role: string, tone: Tone = "muted") => N("job", "Job", role, C[1], R[3], tone);
const COND = (role: string, tone: Tone = "muted") => N("cond", "Condition", role, C[0], R[3], tone);

const E_CTL = { from: "ctl", to: "req" };
const E_DEP = { from: "dep", to: "rs" };
const E_RS = { from: "rs", to: "req" };
const E_BOUND = { from: "dep", to: "bound" };
const BASE = [E_CTL, E_DEP, E_RS];
const ALL = [...BASE, E_BOUND];

const scene = (s: ShortScene): ShortScene => s;

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "cl-a-controller",
  tag: "컨트롤러",
  question: "지운 Pod는 돌아올까?",
  scenes: [
    scene({
      label: "삭제",
      title: "지운 Pod 대신 새 이름의 Pod가 온다",
      subtitle: "(가정) replicas 3인 web",
      diagram: { nodes: [REQ("지우면 새 이름", "warn"), CTL("개수를 맞춤", "accent"), RS("Pod 셋")], edges: [E_CTL, E_RS], pulses: [{ from: "ctl", to: "req", kind: "request" }], zoom: ZOOM, highlight: ["req", "ctl"] },
      takeaway: "**Pod 하나**를 지우면 **컨트롤러**가 새로 만든다",
      narration: "Pod 하나를 지우면 몇 초 뒤 다시 셋이 되지만 이름 끝 다섯 글자가 다르다. 컨트롤러는 지운 Pod를 되살리지 않고 새로 만든다.",
      mentions: ["Pod 하나", "컨트롤러"],
    }),
    scene({
      label: "세 층",
      title: "층마다 맞추는 숫자가 하나씩이다",
      subtitle: "Deployment → ReplicaSet → Pod",
      diagram: { nodes: [REQ("셋 중 하나"), CTL("둘이 돈다"), RS("Pod 수를 맞춤", "accent"), DEP("RS 숫자만", "accent")], edges: BASE, pulses: [{ from: "dep", to: "rs", kind: "request" }], zoom: ZOOM, highlight: ["rs", "dep"] },
      takeaway: "**Deployment**는 Pod를 만들지 않고 **ReplicaSet**이 만든다",
      narration: "Deployment는 ReplicaSet의 replicas 숫자만 정한다. ReplicaSet은 자기가 소유한 Pod 수를 세어 그 숫자에 맞춘다.",
      mentions: ["Deployment", "ReplicaSet"],
    }),
    scene({
      label: "상한",
      title: "25%는 올림 1과 내림 0이 된다",
      subtitle: "전체 4개까지, 가용 3개부터",
      diagram: { nodes: [REQ("셋 중 하나"), CTL("둘이 돈다"), RS("replicas 3"), DEP("maxSurge 25%"), BOUND("4개와 3개", "accent")], edges: ALL, pulses: [{ from: "dep", to: "bound", kind: "payload" }], zoom: ZOOM, highlight: ["bound"] },
      takeaway: "**상한과 하한**은 Pod **4개**와 **3개**다",
      narration: "replicas 3에서 surge는 올려 1, unavailable은 내려 0이다. 그래서 상한과 하한은 전체 4개와 가용 3개다.",
      mentions: ["상한과 하한", "4개", "3개"],
    }),
    scene({
      label: "사다리",
      title: "새 RS를 늘리고 옛 RS를 줄인다",
      subtitle: "reconcile 한 번에 한 방향",
      diagram: { nodes: [REQ("v1에서 v2로"), CTL("한 방향씩"), RS("옛 3 → 0", "warn"), DEP("배분을 옮김"), NEWRS("0 → 3", "accent"), BOUND("4개와 3개")], edges: ALL, pulses: [{ from: "dep", to: "rs", kind: "request" }], zoom: ZOOM, highlight: ["rs", "rs2"] },
      takeaway: "**새 RS**는 0에서 3으로, **ReplicaSet** 옛것은 0으로 간다",
      narration: "image를 v2로 바꾸면 새 RS가 생긴다. 새 Pod가 Ready가 된 뒤에만 옛 ReplicaSet을 한 칸 줄여 3/0에서 0/3까지 내려간다.",
      mentions: ["새 RS", "ReplicaSet"],
    }),
    scene({
      label: "이름",
      title: "사건은 key만 넣고 현재를 다시 센다",
      subtitle: "level-triggered",
      diagram: { nodes: [REQ("캐시에 보임"), CTL("reconcile", "accent"), RS("replicas 3"), DEP("RS 숫자만"), NEWRS("v2 세대"), BOUND("4개와 3개"), QUEUE("key만 담음", "accent")], edges: ALL, pulses: [{ from: "ctl", to: "req", kind: "request" }], zoom: ZOOM, highlight: ["ctl", "queue"] },
      takeaway: "**reconcile**은 **workqueue**의 key를 꺼내 다시 센다",
      narration: "삭제 사건은 workqueue에 key만 넣는다. reconcile은 꺼낸 뒤 현재 상태를 다시 읽어 목표와의 차이를 줄인다.",
      mentions: ["workqueue", "reconcile"],
    }),
    scene({
      label: "라벨",
      title: "라벨을 빼면 Pod가 하나 더 생긴다",
      subtitle: "release와 adopt",
      diagram: { nodes: [REQ("라벨을 바꿈", "warn"), CTL("ClaimPods"), RS("release", "accent"), DEP("RS 숫자만"), NEWRS("v2 세대"), BOUND("4개와 3개"), QUEUE("key만 담음")], edges: ALL, pulses: [{ from: "rs", to: "req", kind: "request" }], zoom: ZOOM, highlight: ["rs", "req"] },
      takeaway: "**release**된 뒤 새 Pod가 생겨 **넷**이 된다",
      narration: "Pod 하나의 라벨이 selector에서 벗어나면 ReplicaSet이 release하고 새 Pod를 만든다. 클러스터의 Pod는 넷이 된다.",
      mentions: ["release", "Pod 하나", "ReplicaSet"],
      textOnly: ["넷"],
    }),
    scene({
      label: "Job",
      title: "Job은 Pod를 직접 만들고 늦춰 다시 만든다",
      subtitle: "기본 backoffLimit 6",
      diagram: { nodes: [REQ("실패하면 다시"), CTL("Job도 돈다"), RS("Pod 수를 맞춤"), DEP("RS 숫자만"), NEWRS("v2 세대"), BOUND("4개와 3개"), QUEUE("key만 담음"), JOB("10→320초", "accent")], edges: ALL, zoom: ZOOM, highlight: ["job"] },
      takeaway: "**Job**은 **7번째 실패**에 끝난다",
      narration: "Job은 실패마다 10초부터 두 배씩 기다려 320초까지 간다. 7번째 실패는 backoffLimit 6을 넘어 Job이 끝난다.",
      mentions: ["Job"],
      textOnly: ["7번째 실패"],
    }),
    scene({
      label: "원문 RS",
      title: "diff를 계산하고 1개부터 두 배씩 만든다",
      subtitle: "replica_set.go",
      diagram: { nodes: [REQ("diff = −1"), CTL("manageReplicas", "accent"), RS("1·2·4·8", "accent"), DEP("RS 숫자만"), NEWRS("v2 세대"), BOUND("4개와 3개"), QUEUE("기대값 기록"), JOB("10→320초")], edges: ALL, pulses: [{ from: "ctl", to: "req", kind: "payload" }], zoom: ZOOM, highlight: ["ctl", "rs"] },
      takeaway: "**manageReplicas**가 diff로 만들거나 지운다",
      narration: "manageReplicas는 활성 Pod 수에서 replicas를 뺀다. ReplicaSet은 생성을 1·2·4·8개 배치로 늘려 간다.",
      mentions: ["manageReplicas", "ReplicaSet"],
    }),
    scene({
      label: "원문 배포",
      title: "해시로 세대를 나누고 한 방향만 움직인다",
      subtitle: "sync.go · rolling.go",
      diagram: { nodes: [REQ("자기 세대 라벨"), CTL("rolling.go", "accent"), RS("옛 해시"), DEP("sync.go", "accent"), NEWRS("새 해시", "accent"), BOUND("버림과 올림"), QUEUE("key만 담음"), JOB("10→320초")], edges: ALL, pulses: [{ from: "dep", to: "rs", kind: "payload" }], zoom: ZOOM, highlight: ["dep", "rs2"] },
      takeaway: "**sync.go**가 새 해시의 **새 RS**를 만든다",
      narration: "sync.go는 template 해시를 라벨과 이름에 넣어 새 RS를 만든다. rolling.go는 한 번에 늘리거나 줄이기 가운데 하나만 한다.",
      mentions: ["sync.go", "rolling.go", "새 RS"],
    }),
    scene({
      label: "원문 Job",
      title: "두 지연을 따로 두고 한도를 넘으면 끝낸다",
      subtitle: "job_controller.go",
      diagram: { nodes: [REQ("Job의 Pod"), CTL("syncJob", "accent"), RS("Pod 수를 맞춤"), DEP("RS 숫자만"), NEWRS("v2 세대"), BOUND("4개와 3개"), QUEUE("API 재시도 1s"), JOB("failed > 6", "accent")], edges: ALL, zoom: ZOOM, highlight: ["job", "queue"] },
      takeaway: "**Job**은 failed가 한도를 **넘어야** 끝난다",
      narration: "syncJob은 failed > backoffLimit일 때 Job을 실패로 확정한다. workqueue의 API 재시도 1초는 Pod 재생성 지연과 다른 층이다.",
      mentions: ["Job", "syncJob", "workqueue"],
      textOnly: ["넘어야"],
    }),
    scene({
      label: "경계",
      title: "실패해도 되돌리지 않고 조건만 남긴다",
      subtitle: "progressDeadlineSeconds 600",
      diagram: { nodes: [REQ("Ready가 아님", "warn"), CTL("롤백 없음"), RS("그대로 둠"), DEP("조건만 적음", "accent"), NEWRS("Ready를 못 함"), BOUND("4개와 3개"), COND("600초 뒤", "accent"), JOB("Failed=True")], edges: ALL, zoom: ZOOM, highlight: ["cond", "dep"] },
      takeaway: "**Condition**은 기록일 뿐 **롤백**이 아니다",
      narration: "600초 동안 진전이 없으면 Deployment는 Progressing=False Condition을 적는다. 롤백은 운영자나 상위 도구가 한다.",
      mentions: ["Condition", "Deployment", "롤백"],
    }),
    scene({
      label: "예상",
      title: "같은 사례의 숫자를 바꿔 예상해 본다",
      subtitle: "replicas 10, image v3, backoff 10",
      diagram: { nodes: [REQ("v3으로 edit", "accent"), CTL("몇 번 생성?"), RS("몇 개 줄임?"), DEP("replicas 10", "accent"), NEWRS("첫 개수는?"), BOUND("3과 2?"), COND("600초 뒤"), JOB("limit 10", "accent")], edges: ALL, zoom: ZOOM, highlight: ["req", "dep", "job"] },
      takeaway: "**replicas 10**이면 **새 RS**는 몇 개부터일까?",
      narration: "replicas 10 롤아웃의 새 RS 개수, edit한 Pod를 지운 뒤의 image, backoffLimit 10인 Job의 대기 합계를 먼저 예상해 보자.",
      mentions: ["새 RS", "replicas 10", "Job"],
    }),
  ],
};
