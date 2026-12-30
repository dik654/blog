import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * cloud/kubernetes-controllers-reconcile-deployment-job의 절 머리 흐름 그림.
 * 2~7절은 절을 보이는 기존 그림이 있어 여기서 만들지 않는다. 숫자는 해당 절 본문의 값만 쓴다.
 */
type Tone = ShortNode["tone"];
const N = (id: string, label: string, role: string, x: number, y: number, tone: Tone = "base"): ShortNode => ({ id, label, role, x, y, tone });

/* 1절 overview */
const O_DEL = N("del", "Pod 삭제", "kubectl delete", C[0], R[0], "warn");
const O_NEW = N("new", "새 Pod", "이름이 다름", C[1], R[0], "accent");
const O_THREE = N("three", "다시 3개", "몇 초 뒤", C[0], R[1]);
const O_IMG = N("img", "image v2", "롤아웃", C[0], R[2], "warn");
const O_FOUR = N("four", "Pod 4개", "잠깐 넷", C[1], R[2], "accent");
const O_DIFF = N("diff", "차이 하나", "Pod 수 − 목표", C[0], R[3], "store");
const O_SUR = N("sur", "surge 1", "25%를 올림", C[1], R[3], "store");

export const CTRL_OVERVIEW: ShortExplainerSpec = {
  id: "ctl-overview",
  tag: "1절 두 장면",
  question: "두 장면은 왜 생길까?",
  scenes: [
    {
      label: "삭제",
      title: "지운 Pod 자리에 다른 이름이 온다",
      subtitle: "(가정) replicas 3인 web",
      diagram: { nodes: [O_DEL, O_NEW, O_THREE], edges: [{ from: "del", to: "new" }], pulses: [{ from: "del", to: "new", kind: "request" }], highlight: ["del", "new"] },
      takeaway: "**Pod 삭제** 뒤에는 **새 Pod**가 생긴다",
      narration: "Pod 삭제 뒤 몇 초면 다시 셋이 되는데, 이름 끝 다섯 글자가 다른 새 Pod다.",
      mentions: ["Pod 삭제", "새 Pod"],
    },
    {
      label: "롤아웃",
      title: "이미지를 바꾸면 Pod가 잠시 네 개가 된다",
      subtitle: "ReplicaSet은 두 개",
      diagram: { nodes: [O_DEL, O_NEW, O_THREE, O_IMG, O_FOUR], edges: [{ from: "del", to: "new" }, { from: "img", to: "four" }], pulses: [{ from: "img", to: "four", kind: "request" }], highlight: ["img", "four"] },
      takeaway: "**image v2** 롤아웃 중에는 **Pod 4개**가 보인다",
      narration: "image v2로 바꾸면 Pod 4개가 잠깐 보였다가 셋이 되고, ReplicaSet은 두 개가 남는다.",
      mentions: ["image v2", "Pod 4개"],
    },
    {
      label: "까닭",
      title: "차이 하나와 올림 1이 두 장면을 만든다",
      subtitle: "Deployment는 Pod를 안 만든다",
      diagram: { nodes: [O_DEL, O_NEW, O_THREE, O_IMG, O_FOUR, O_DIFF, O_SUR], edges: [{ from: "del", to: "new" }, { from: "img", to: "four" }, { from: "four", to: "sur" }], highlight: ["diff", "sur"] },
      takeaway: "**차이 하나**가 만들고, **surge 1**이 상한을 정한다",
      narration: "ReplicaSet은 Pod 수에서 목표를 뺀 차이 하나만 본다. 잠깐 넷이 된 것은 25%를 올림한 surge 1 때문이다.",
      mentions: ["차이 하나", "surge 1"],
    },
  ],
};

/* 8절 source-replicaset */
const S_DIFF = N("diff", "diff 계산", "650행", C[0], R[0], "accent");
const S_NEG = N("neg", "음수면 생성", "최대 500", C[1], R[0]);
const S_IN = N("in", "Pod 2개", "replicas 3", C[0], R[1], "muted");
const S_EXP = N("exp", "기대값", "먼저 적음", C[1], R[1], "store");
const S_BATCH = N("batch", "slow start", "1·2·4·8", C[1], R[2]);
const S_POS = N("pos", "양수면 삭제", "순위대로", C[0], R[2], "warn");
const S_CLAIM = N("claim", "claimPods", "먼저 거침", C[0], R[3]);

export const CTRL_SRC_RS: ShortExplainerSpec = {
  id: "ctl-src-rs",
  tag: "8절 ReplicaSet 원문",
  question: "컨트롤러는 어떤 순서로 실행될까?",
  scenes: [
    {
      label: "계산",
      title: "diff가 음수면 만들 쪽으로 간다",
      subtitle: "manageReplicas",
      diagram: { nodes: [S_DIFF, S_NEG, S_IN], edges: [{ from: "in", to: "diff" }, { from: "diff", to: "neg" }], pulses: [{ from: "diff", to: "neg", kind: "request" }], highlight: ["diff", "neg"] },
      takeaway: "**diff 계산** 결과가 **음수면 생성**한다",
      narration: "650행의 diff 계산이 2 − 3 = −1을 내면 음수면 생성하는 쪽이며, 한 번에 최대 500개로 자른다.",
      mentions: ["diff 계산", "음수면 생성"],
    },
    {
      label: "생성",
      title: "기대값을 적고 1개부터 만든다",
      subtitle: "slowStartBatch",
      diagram: { nodes: [S_DIFF, S_NEG, S_IN, S_EXP, S_BATCH], edges: [{ from: "in", to: "diff" }, { from: "diff", to: "neg" }, { from: "neg", to: "exp" }, { from: "exp", to: "batch" }], pulses: [{ from: "exp", to: "batch", kind: "payload" }], highlight: ["exp", "batch"] },
      takeaway: "**기대값**을 적은 뒤 **slow start**로 만든다",
      narration: "만들 개수를 기대값에 먼저 적고, slow start가 1·2·4·8개로 늘리다가 오류가 나면 남은 배치를 건너뛴다.",
      mentions: ["기대값", "slow start"],
    },
    {
      label: "삭제·소유",
      title: "양수면 순위대로 지운다",
      subtitle: "그 앞에서 claimPods",
      diagram: { nodes: [S_DIFF, S_NEG, S_IN, S_EXP, S_BATCH, S_POS, S_CLAIM], edges: [{ from: "in", to: "diff" }, { from: "diff", to: "neg" }, { from: "neg", to: "exp" }, { from: "exp", to: "batch" }, { from: "batch", to: "pos" }], highlight: ["pos", "claim"] },
      takeaway: "**claimPods**가 먼저, **양수면 삭제**가 그 뒤다",
      narration: "이 계산에 앞서 claimPods가 내 Pod를 가르고, diff가 양수면 삭제 순위에 따라 지울 Pod를 고른다.",
      mentions: ["claimPods", "양수면 삭제"],
    },
  ],
};

/* 9절 source-deployment */
const D_HASH = N("hash", "해시", "collisionCount", C[0], R[0], "accent");
const D_NEW = N("new", "새 RS", "이름과 라벨", C[1], R[0]);
const D_TPL = N("tpl", "image v2", "template", C[0], R[1], "muted");
const D_ONE = N("one", "한 방향", "늘림 또는 줄임", C[1], R[1]);
const D_MAX = N("max", "올림·내림", "1과 0", C[0], R[2]);
const D_DONE = N("done", "옛 RS 정리", "10개 남김", C[0], R[3], "store");
const D_COND = N("cond", "조건 기록", "600초 뒤", C[1], R[2], "warn");

export const CTRL_SRC_DEPLOY: ShortExplainerSpec = {
  id: "ctl-src-deploy",
  tag: "9절 Deployment 원문",
  question: "이 코드는 어떤 일을 할까?",
  scenes: [
    {
      label: "세대",
      title: "template 해시가 새 RS를 가른다",
      subtitle: "sync.go",
      diagram: { nodes: [D_HASH, D_NEW, D_TPL], edges: [{ from: "tpl", to: "hash" }, { from: "hash", to: "new" }], pulses: [{ from: "hash", to: "new", kind: "payload" }], highlight: ["hash", "new"] },
      takeaway: "**해시**가 **새 RS**의 이름과 라벨에 들어간다",
      narration: "getNewReplicaSet은 template 해시를 라벨과 selector와 이름에 넣어 새 RS를 만든다.",
      mentions: ["해시", "새 RS"],
    },
    {
      label: "롤아웃",
      title: "한 reconcile은 한 방향만 움직인다",
      subtitle: "rolling.go",
      diagram: { nodes: [D_HASH, D_NEW, D_TPL, D_ONE, D_MAX], edges: [{ from: "tpl", to: "hash" }, { from: "hash", to: "new" }, { from: "new", to: "one" }, { from: "max", to: "one" }], highlight: ["one", "max"] },
      takeaway: "**한 방향**의 크기는 **올림·내림**이 정한다",
      narration: "rolloutRolling은 새 RS를 늘리거나 옛 것을 줄이는 한 방향만 택하고, 올림·내림으로 상한과 하한을 정한다.",
      mentions: ["한 방향", "올림·내림", "새 RS"],
    },
    {
      label: "마무리",
      title: "끝나면 정리하고 늦으면 조건을 적는다",
      subtitle: "cleanup과 progress",
      diagram: { nodes: [D_HASH, D_NEW, D_TPL, D_ONE, D_MAX, D_DONE, D_COND], edges: [{ from: "tpl", to: "hash" }, { from: "hash", to: "new" }, { from: "new", to: "one" }, { from: "max", to: "one" }, { from: "one", to: "cond" }, { from: "max", to: "done" }], highlight: ["done", "cond"] },
      takeaway: "**옛 RS 정리**와 **조건 기록**이 남은 두 일이다",
      narration: "롤아웃이 끝나면 옛 RS 정리로 10개만 남기고, 600초를 넘기면 조건 기록만 하며 롤백은 부르지 않는다.",
      mentions: ["옛 RS 정리", "조건 기록"],
    },
  ],
};

/* 10절 source-job */
const J_API = N("api", "API 실패", "1초 ~ 1분", C[0], R[0], "muted");
const J_POD = N("pod", "Pod 실패", "10초 ~ 10분", C[1], R[0], "warn");
const J_Q = N("q", "workqueue", "같은 Job key", C[0], R[1], "muted");
const J_CALC = N("calc", "남은 대기", "흐른 시간 뺌", C[1], R[1], "accent");
const J_CHECK = N("check", "한도 판정", "failed > 6", C[1], R[2], "accent");
const J_END = N("end", "Job 실패", "조건을 붙임", C[0], R[2], "warn");

export const CTRL_SRC_JOB: ShortExplainerSpec = {
  id: "ctl-src-job",
  tag: "10절 Job 원문",
  question: "지연은 몇 가지일까?",
  scenes: [
    {
      label: "두 층",
      title: "API 재시도와 Pod 재생성은 다른 지연이다",
      subtitle: "job_controller.go",
      diagram: { nodes: [J_API, J_POD, J_Q], edges: [{ from: "api", to: "q" }], highlight: ["api", "pod"] },
      takeaway: "**API 실패**와 **Pod 실패**의 지연은 따로다",
      narration: "API 실패는 workqueue가 1초에서 1분 간격으로 다시 꺼내고, Pod 실패는 10초에서 10분까지 따로 기다린다.",
      mentions: ["API 실패", "Pod 실패"],
    },
    {
      label: "계산",
      title: "10초를 두 배씩 늘리고 흐른 시간을 뺀다",
      subtitle: "backoff_utils.go",
      diagram: { nodes: [J_API, J_POD, J_Q, J_CALC], edges: [{ from: "api", to: "q" }, { from: "pod", to: "calc" }], pulses: [{ from: "pod", to: "calc", kind: "payload" }], highlight: ["calc"] },
      takeaway: "**남은 대기**는 지수 지연에서 흐른 시간을 뺀 값",
      narration: "Pod 실패 수에 따라 10초를 두 배씩 늘려 10분에서 멈추고, 남은 대기는 흐른 시간을 뺀 값이다.",
      mentions: ["남은 대기", "Pod 실패"],
    },
    {
      label: "판정",
      title: "failed가 6보다 커지면 Job이 끝난다",
      subtitle: "syncJob 1068행",
      diagram: { nodes: [J_API, J_POD, J_Q, J_CALC, J_CHECK, J_END], edges: [{ from: "api", to: "q" }, { from: "pod", to: "calc" }, { from: "calc", to: "check" }, { from: "check", to: "end" }], pulses: [{ from: "check", to: "end", kind: "request" }], highlight: ["check", "end"] },
      takeaway: "**한도 판정**에는 등호가 없어 **Job 실패**는 7번째",
      narration: "한도 판정은 failed > backoffLimit이라 6개까지 재시도하고 7번째에 Job 실패 조건이 붙는다.",
      mentions: ["한도 판정", "Job 실패"],
    },
  ],
};

/* 11절 boundary */
const B_STUCK = N("stuck", "새 Pod", "Ready가 안 됨", C[0], R[0], "warn");
const B_WAIT = N("wait", "그대로 대기", "롤백 없음", C[1], R[0]);
const B_COND = N("cond", "Condition", "600초 뒤 기록", C[1], R[1], "accent");
const B_OLD = N("old", "옛 RS", "줄이지 못함", C[0], R[1], "muted");
const B_EVENT = N("event", "RS Event", "FailedCreate", C[0], R[2], "accent");
const B_JOB = N("job", "Job Failed", "생성 중단", C[0], R[3], "store");
const B_OPS = N("ops", "운영자", "rollout undo", C[1], R[2]);

export const CTRL_BOUNDARY: ShortExplainerSpec = {
  id: "ctl-limit",
  tag: "11절 실패의 흔적",
  question: "실패하면 무엇이 남나?",
  scenes: [
    {
      label: "멈춤",
      title: "새 Pod가 Ready가 안 되면 기다린다",
      subtitle: "자동으로 되돌리지 않음",
      diagram: { nodes: [B_STUCK, B_WAIT, B_OLD], edges: [{ from: "stuck", to: "wait" }, { from: "old", to: "wait" }], highlight: ["stuck", "wait"] },
      takeaway: "**새 Pod**가 막혀도 **그대로 대기**한다",
      narration: "새 Pod가 Ready가 되지 않아도 컨트롤러는 되돌리지 않고 그대로 대기한다.",
      mentions: ["새 Pod", "그대로 대기"],
    },
    {
      label: "기록",
      title: "조건과 Event가 남는 자리가 다르다",
      subtitle: "Deployment와 ReplicaSet",
      diagram: { nodes: [B_STUCK, B_WAIT, B_OLD, B_COND, B_EVENT], edges: [{ from: "old", to: "wait" }, { from: "stuck", to: "wait" }, { from: "wait", to: "cond" }], pulses: [{ from: "wait", to: "cond", kind: "payload" }], highlight: ["cond", "event"] },
      takeaway: "**Condition**과 **RS Event**를 함께 본다",
      narration: "600초를 넘기면 Deployment에 Condition이 적히고, Pod 생성이 거절되면 그 흔적은 RS Event에 남는다.",
      mentions: ["Condition", "RS Event"],
    },
    {
      label: "결정",
      title: "되돌릴지는 사람이 정한다",
      subtitle: "Job은 Failed로 멈춤",
      diagram: { nodes: [B_STUCK, B_WAIT, B_OLD, B_COND, B_EVENT, B_JOB, B_OPS], edges: [{ from: "old", to: "wait" }, { from: "stuck", to: "wait" }, { from: "wait", to: "cond" }, { from: "cond", to: "ops" }], pulses: [{ from: "cond", to: "ops", kind: "request" }], highlight: ["ops", "job"] },
      takeaway: "**운영자**가 결정하고 **Job Failed**는 생성을 멈춘다",
      narration: "Condition을 읽은 운영자나 상위 도구가 되돌릴지를 정한다. Job Failed가 되면 새 Pod를 더 만들지 않는다.",
      mentions: ["운영자", "Job Failed", "Condition"],
    },
  ],
};

/* 12절 review-questions */
const R_ROLL = N("roll", "replicas 10", "25% 롤아웃", C[0], R[0], "accent");
const R_HOW = N("how", "새 RS 개수?", "옛 RS 몇 개?", C[1], R[0]);
const R_NOT = N("not", "새 Pod", "Ready 0개", C[0], R[1], "warn");
const R_EDIT = N("edit", "image v3", "edit 뒤 삭제", C[0], R[2], "accent");
const R_IMG = N("img", "image는?", "생성 몇 번?", C[1], R[2]);
const R_JOB = N("job", "limit 10", "계속 실패", C[0], R[3], "accent");
const R_SUM = N("sum", "대기 합계?", "몇 회부터?", C[1], R[3]);

export const CTRL_REVIEW: ShortExplainerSpec = {
  id: "ctl-review",
  tag: "12절 예상해 보기",
  question: "다음 숫자는 얼마일까?",
  scenes: [
    {
      label: "롤아웃",
      title: "replicas를 10으로 바꿔 본다",
      subtitle: "3절과 4절",
      diagram: { nodes: [R_ROLL, R_HOW, R_NOT], edges: [{ from: "roll", to: "how" }], highlight: ["roll", "how"] },
      takeaway: "**replicas 10**이면 **새 RS 개수?**",
      narration: "replicas 10이면 첫 reconcile 뒤 새 RS 개수? 옛 것은 몇 개까지 줄일 수 있을까?",
      mentions: ["replicas 10", "새 RS 개수?"],
    },
    {
      label: "edit",
      title: "소유된 Pod의 image를 고치고 지운다",
      subtitle: "6절",
      diagram: { nodes: [R_ROLL, R_HOW, R_NOT, R_EDIT, R_IMG], edges: [{ from: "roll", to: "how" }, { from: "edit", to: "img" }], highlight: ["edit", "img"] },
      takeaway: "**image v3**로 고친 Pod를 지우면 **image는?**",
      narration: "image v3으로 edit한 Pod를 지우면 새 Pod의 image는? 그 사이 ReplicaSet은 몇 번 만들까?",
      mentions: ["image v3", "image는?"],
    },
    {
      label: "Job",
      title: "backoffLimit을 10으로 올려 본다",
      subtitle: "7절",
      diagram: { nodes: [R_ROLL, R_HOW, R_NOT, R_EDIT, R_IMG, R_JOB, R_SUM], edges: [{ from: "roll", to: "how" }, { from: "edit", to: "img" }, { from: "job", to: "sum" }], highlight: ["job", "sum"] },
      takeaway: "**limit 10**이면 **대기 합계?**",
      narration: "Job의 limit 10에서는 몇 번째부터 10분씩 기다리고 대기 합계? 앞 절의 식으로 계산해 보자.",
      mentions: ["limit 10", "대기 합계?"],
    },
  ],
};
