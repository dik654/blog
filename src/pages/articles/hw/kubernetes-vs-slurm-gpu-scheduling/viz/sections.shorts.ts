import type { ShortExplainerSpec, ShortNode } from "@/components/viz/short-explainer-types";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 본문 대응: 절 h2 바로 아래의 흐름 그림. case 절은 GangAllocationViz가 맡는다.
 * 숫자는 본문의 설명용 가정(16노드, 8노드 작업 넷)과 같다.
 */
type Tone = ShortNode["tone"];
const box = (id: string, label: string, role: string, col: 0 | 1, row: 0 | 1 | 2 | 3, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });

/* #overview */
const trainJobs = (role: string, tone: Tone = "base") => box("jobs", "학습 작업 넷", role, 0, 0, tone);
const held = (role: string, tone: Tone) => box("held", "노드 8대", role, 1, 0, tone);

export const SCHED_OVERVIEW_SHORT: ShortExplainerSpec = {
  id: "k8s-overview",
  tag: "배정 · 문제",
  question: "GPU는 있는데 왜 멈출까?",
  scenes: [
    {
      label: "요청",
      title: "8노드를 동시에 요구하는 작업 넷이 들어온다",
      subtitle: "16노드 클러스터(가정)",
      diagram: { nodes: [trainJobs("8노드씩 요구", "accent"), box("cl", "클러스터", "16노드", 0, 1)], edges: [{ from: "jobs", to: "cl" }], pulses: [{ from: "jobs", to: "cl", kind: "request" }], highlight: ["jobs"] },
      takeaway: "**학습 작업 넷**이 저마다 8노드를 요구한다",
      narration: "(가정) 16노드 클러스터에 학습 작업 넷이 들어왔고 저마다 8노드를 한꺼번에 원한다.",
      mentions: ["학습 작업 넷", "16노드"],
    },
    {
      label: "멈춤",
      title: "두 대씩 먼저 잡으면 8대가 잡힌 채 멈춘다",
      subtitle: "GPU 64개가 놀고 있다",
      diagram: { nodes: [trainJobs("2대씩 선점"), held("GPU 64개 대기", "warn"), box("cl", "클러스터", "16노드", 0, 1)], edges: [{ from: "jobs", to: "held" }], pulses: [{ from: "jobs", to: "held", kind: "request" }], highlight: ["held"] },
      takeaway: "**노드 8대**가 잡혀 있어도 시작한 작업은 없다",
      narration: "공평하게 나눈다며 작업마다 2대씩 선점하게 하면 노드 8대, GPU 64개 대기 상태로 모두 멈춘다.",
      mentions: ["노드 8대", "GPU 64개 대기", "2대씩 선점"],
    },
    {
      label: "서비스",
      title: "떠 있어야 하는 추론 API는 사정이 다르다",
      subtitle: "교체와 점진 배포",
      diagram: { nodes: [trainJobs("동시 시작"), box("api", "추론 API", "교체·점진 배포", 1, 1, "accent"), box("cl", "클러스터", "16노드", 0, 1)], edges: [{ from: "jobs", to: "cl" }, { from: "api", to: "cl" }], highlight: ["api"] },
      takeaway: "**추론 API**에는 **교체·점진 배포**가 먼저다",
      narration: "추론 API는 동시 시작보다 죽은 복제본 교체·점진 배포가 중요하다. GPU가 같다고 관리 방식까지 같을 수는 없다.",
      mentions: ["추론 API", "교체·점진 배포", "동시 시작"],
    },
  ],
};

/* #black-box */
const user = box("user", "사용자", "노드·GPU·시간", 0, 0, "base");
const manager = (tone: Tone = "base") => box("mgr", "관리 계층", "사용량·우선순위", 0, 1, tone);
const waiting = box("wait", "대기", "순서를 기다림", 1, 1, "muted");
const given = box("alloc", "할당", "자원을 받음", 1, 2, "accent");

export const SCHED_LIFECYCLE_SHORT: ShortExplainerSpec = {
  id: "k8s-lifecycle",
  tag: "배정 · 생애",
  question: "작업은 어떤 길을 갈까?",
  scenes: [
    {
      label: "요청",
      title: "사용자가 필요한 자원을 요청한다",
      subtitle: "노드·GPU·메모리·시간",
      diagram: { nodes: [user, manager("accent")], edges: [{ from: "user", to: "mgr" }], pulses: [{ from: "user", to: "mgr", kind: "request" }], highlight: ["user", "mgr"] },
      takeaway: "**관리 계층**이 **사용량·우선순위**를 본다",
      narration: "사용자가 필요한 것을 적어 내면 관리 계층이 지금 사용량·우선순위를 살핀다.",
      mentions: ["사용자", "관리 계층", "사용량·우선순위"],
    },
    {
      label: "결정",
      title: "기다리게 하거나 자원을 내준다",
      subtitle: "대기 또는 할당",
      diagram: { nodes: [user, manager(), waiting, given], edges: [{ from: "mgr", to: "wait" }, { from: "wait", to: "alloc" }], pulses: [{ from: "wait", to: "alloc", kind: "request" }], highlight: ["wait", "alloc"] },
      takeaway: "**대기**를 거치거나 바로 **할당**을 받는다",
      narration: "자원이 모자라거나 순서가 밀리면 대기에 서고, 차례가 오면 할당을 받는다.",
      mentions: ["대기", "할당"],
    },
    {
      label: "실행",
      title: "실행하면서 상태와 사용량을 남긴다",
      subtitle: "끝나면 회수한다",
      diagram: { nodes: [user, manager(), waiting, given, box("run", "실행", "상태·사용량", 0, 2, "accent"), box("back", "회수", "성공·실패·초과", 0, 3)], edges: [{ from: "alloc", to: "run" }, { from: "run", to: "back" }], pulses: [{ from: "run", to: "back", kind: "payload" }], highlight: ["run", "back"] },
      takeaway: "**실행**이 어떻게 끝나든 자원은 **회수**한다",
      narration: "실행 중에는 상태·사용량을 기록하고, 성공·실패·초과 어느 쪽이든 자원을 회수한다.",
      mentions: ["실행", "회수", "상태·사용량", "성공·실패·초과"],
    },
  ],
};

/* #picture */
const train = (tone: Tone = "base") => box("train", "대규모 학습", "몇 시간·며칠", 0, 0, tone);
const together = box("same", "여러 노드", "같은 시점 시작", 0, 1);
const ckpt = box("ckpt", "checkpoint", "재시작·회계", 1, 1);
const service = (tone: Tone = "base") => box("api", "추론 API", "계속 떠 있음", 0, 2, tone);
const replica = box("rep", "복제본", "요청 따라 증감", 1, 2);

export const SCHED_PICTURE_SHORT: ShortExplainerSpec = {
  id: "k8s-picture",
  tag: "배정 · 형태",
  question: "먼저 챙길 것은 무엇?",
  scenes: [
    {
      label: "학습",
      title: "학습은 여러 노드의 process를 한 시점에 띄운다",
      subtitle: "끝이 있는 작업",
      diagram: { nodes: [train("accent"), together], edges: [{ from: "train", to: "same" }], pulses: [{ from: "train", to: "same", kind: "request" }], highlight: ["train", "same"] },
      takeaway: "**대규모 학습**은 **여러 노드**가 함께 떠야 한다",
      narration: "대규모 학습은 몇 시간·며칠 뒤에 끝나며 여러 노드의 process를 같은 시점 시작으로 띄운다.",
      mentions: ["대규모 학습", "여러 노드"],
    },
    {
      label: "남길 것",
      title: "기다려도 묶음 전체와 재시작·회계가 필요하다",
      subtitle: "checkpoint와 기록",
      diagram: { nodes: [train(), together, ckpt], edges: [{ from: "train", to: "same" }, { from: "same", to: "ckpt" }], highlight: ["ckpt"] },
      takeaway: "**checkpoint**와 **재시작·회계**가 분명해야 한다",
      narration: "대기 시간이 생기더라도 묶음을 통째로 확보하고, checkpoint와 재시작·회계를 분명히 해 둔다.",
      mentions: ["checkpoint", "재시작·회계"],
    },
    {
      label: "서비스",
      title: "추론 API는 떠 있으면서 복제본 수가 바뀐다",
      subtitle: "죽으면 새로 만든다",
      diagram: { nodes: [train(), together, ckpt, service("accent"), replica], edges: [{ from: "api", to: "rep" }], pulses: [{ from: "api", to: "rep", kind: "request" }], highlight: ["api", "rep"] },
      takeaway: "**추론 API**의 **복제본**은 요청량을 따라 늘고 준다",
      narration: "추론 API는 계속 떠 있음이 전제이고, 복제본이 죽으면 새로 만든다. 주소·인증·비밀·관측도 애플리케이션 운영 방식에 맞춘다.",
      mentions: ["추론 API", "복제본", "계속 떠 있음"],
    },
  ],
};

/* #need */
const first = (role: string, tone: Tone = "base") => box("first", "뜬 rank", role, 0, 0, tone);
const late = (role: string, tone: Tone = "base") => box("late", "남은 rank", role, 0, 1, tone);

export const SCHED_NEED_SHORT: ShortExplainerSpec = {
  id: "k8s-need",
  tag: "배정 · 묶음",
  question: "개수만 맞으면 될까?",
  scenes: [
    {
      label: "일부",
      title: "일부만 실행되면 먼저 뜬 process도 기다린다",
      subtitle: "같은 communicator",
      diagram: { nodes: [first("상대를 기다림", "warn"), late("아직 대기", "muted")], edges: [{ from: "first", to: "late", dir: "none", dashed: true }], highlight: ["first"] },
      takeaway: "**뜬 rank**는 **남은 rank**가 올 때까지 멈춘다",
      narration: "분산 학습에서는 뜬 rank와 남은 rank가 같은 communicator에 참여하므로 한쪽만으로는 나아가지 못한다.",
      mentions: ["뜬 rank", "남은 rank"],
    },
    {
      label: "gang",
      title: "함께 시작해야 한다는 요구가 gang scheduling이다",
      subtitle: "모두 준비되면 시작",
      diagram: { nodes: [first("함께 시작", "accent"), late("함께 시작", "accent"), box("gang", "gang 조건", "모두 준비될 때", 1, 0, "accent")], edges: [{ from: "gang", to: "first" }], pulses: [{ from: "gang", to: "first", kind: "request" }], highlight: ["gang"] },
      takeaway: "**gang 조건**은 **함께 시작**을 요구한다",
      narration: "이 요구를 gang scheduling이라고 부르며, gang 조건은 모두 준비될 때 함께 시작하게 한다.",
      mentions: ["gang 조건", "함께 시작", "모두 준비될 때"],
    },
    {
      label: "배치",
      title: "노드 수가 맞아도 fabric과 rail이 어긋날 수 있다",
      subtitle: "topology까지 본다",
      diagram: { nodes: [first("함께 시작"), late("함께 시작"), box("gang", "gang 조건", "모두 준비될 때", 1, 0), box("fab", "같은 fabric", "GPU·NIC rail", 1, 1, "accent"), box("label", "틀린 label", "성능이 안 남", 1, 2, "warn")], edges: [{ from: "gang", to: "fab" }, { from: "fab", to: "label", dir: "none", dashed: true }], highlight: ["fab", "label"] },
      takeaway: "**같은 fabric**을 모르면 할당돼도 **성능이 안 남**",
      narration: "고른 노드는 같은 fabric에 있고 GPU·NIC rail이 맞아야 한다. scheduler가 틀린 label을 믿으면 자원은 받아도 성능이 안 남는다.",
      mentions: ["같은 fabric", "GPU·NIC rail", "틀린 label"],
    },
  ],
};

/* #names */
const slurm = (tone: Tone = "base") => box("slurm", "Slurm", "allocation", 1, 0, tone);
const step = (tone: Tone = "base") => box("step", "job step", "srun이 시작", 1, 1, tone);
const part = box("part", "partition", "정책별 대기열", 1, 2);
const kube = (tone: Tone = "base") => box("k8s", "Kubernetes", "Pod·Job", 0, 0, tone);

export const SCHED_NAMES_SHORT: ShortExplainerSpec = {
  id: "k8s-names",
  tag: "배정 · 이름",
  question: "같은 일, 다른 이름은?",
  scenes: [
    {
      label: "Slurm",
      title: "Slurm은 allocation을 주고 그 안에서 step을 돌린다",
      subtitle: "sbatch와 srun",
      diagram: { nodes: [slurm("accent"), step("accent")], edges: [{ from: "slurm", to: "step" }], pulses: [{ from: "slurm", to: "step", kind: "request" }], highlight: ["slurm", "step"] },
      takeaway: "**allocation** 안에서 **job step**이 실행된다",
      narration: "Slurm은 일정 시간 노드를 쓸 권리를 allocation으로 준다. sbatch가 script를 넣고, job step은 srun이 시작한다.",
      mentions: ["Slurm", "allocation", "job step"],
    },
    {
      label: "경계",
      title: "partition은 노드를 정책별로 묶은 대기열이다",
      subtitle: "대기열 경계",
      diagram: { nodes: [slurm(), step(), part], edges: [{ from: "slurm", to: "step" }, { from: "step", to: "part", dir: "none", dashed: true }], highlight: ["part"] },
      takeaway: "**partition**은 **정책별 대기열**을 가른다",
      narration: "partition은 allocation이나 job step과 달리 노드를 정책별 대기열로 나누는 경계다.",
      mentions: ["partition", "정책별 대기열", "allocation"],
    },
    {
      label: "Pod",
      title: "Kubernetes는 Pod를 묶음으로, Job을 완료까지로 본다",
      subtitle: "서비스는 Deployment",
      diagram: { nodes: [slurm(), step(), part, kube("accent"), box("dep", "Deployment", "계속 서비스", 0, 1, "accent")], edges: [{ from: "k8s", to: "dep" }, { from: "slurm", to: "step" }], highlight: ["k8s", "dep"] },
      takeaway: "**Pod·Job**과 **Deployment**는 쓰임이 다르다",
      narration: "Kubernetes의 Pod·Job은 함께 배치되는 container 묶음과 완료까지의 재실행을 뜻한다. 계속 서비스할 때는 Deployment 같은 controller를 쓴다.",
      mentions: ["Kubernetes", "Pod·Job", "Deployment", "계속 서비스"],
    },
    {
      label: "Operator",
      title: "GPU Operator는 노드의 GPU 소프트웨어를 맞춘다",
      subtitle: "driver와 toolkit",
      diagram: { nodes: [slurm(), step(), part, kube(), box("dep", "Deployment", "계속 서비스", 0, 1), box("op", "GPU Operator", "driver·toolkit", 0, 2, "accent")], edges: [{ from: "k8s", to: "dep" }, { from: "slurm", to: "step" }, { from: "dep", to: "op", dir: "none", dashed: true }], highlight: ["op"] },
      takeaway: "**GPU Operator**는 설치와 생애를 자동화한다",
      narration: "GPU Operator는 driver·toolkit과 device plugin, monitoring 구성요소의 설치와 생애를 자동으로 챙긴다.",
      mentions: ["GPU Operator", "driver·toolkit"],
    },
  ],
};

/* #mechanism */
const q1 = (tone: Tone = "base") => box("q1", "첫째 질문", "batch? service?", 0, 0, tone);
const q2 = (tone: Tone = "base") => box("q2", "둘째 질문", "함께 시작?", 0, 1, tone);
const q3 = (tone: Tone = "base") => box("q3", "셋째 질문", "서비스 API?", 0, 2, tone);

export const SCHED_CHOICE_SHORT: ShortExplainerSpec = {
  id: "k8s-choice",
  tag: "배정 · 선택",
  question: "어떤 순서로 고를까?",
  scenes: [
    {
      label: "형태",
      title: "끝나는 batch인지 계속 받는 service인지 묻는다",
      subtitle: "첫째 질문",
      diagram: { nodes: [q1("accent"), box("kind", "작업 형태", "끝남 또는 지속", 0, 1)], edges: [{ from: "q1", to: "kind" }], pulses: [{ from: "q1", to: "kind", kind: "request" }], highlight: ["q1"] },
      takeaway: "**첫째 질문**은 **작업 형태**를 가른다",
      narration: "첫째 질문은 결과를 내고 끝나는지 요청을 계속 받는지, 즉 작업 형태를 묻는다.",
      mentions: ["첫째 질문", "작업 형태"],
    },
    {
      label: "묶음",
      title: "공동 시작과 MPI·NCCL, queue fairness를 확인한다",
      subtitle: "이어서 서비스 API",
      diagram: { nodes: [q1(), box("kind", "작업 형태", "끝남 또는 지속", 1, 0), q2("accent"), q3("accent")], edges: [{ from: "q1", to: "q2" }, { from: "q2", to: "q3" }], highlight: ["q2", "q3"] },
      takeaway: "**둘째 질문**은 묶음, **셋째 질문**은 서비스를 본다",
      narration: "둘째 질문은 여러 노드의 동시 시작과 MPI·NCCL, queue fairness를 본다. 셋째 질문은 service discovery, autoscaling, rolling update, tenant API를 본다.",
      mentions: ["둘째 질문", "셋째 질문"],
    },
    {
      label: "후보",
      title: "답에 따라 Slurm과 Kubernetes가 갈린다",
      subtitle: "섞이면 나눈다",
      diagram: { nodes: [q1(), q2(), q3(), box("slurm", "Slurm", "학습 queue 중심", 1, 1, "accent"), box("k8s", "Kubernetes", "서비스 중심", 1, 2, "accent")], edges: [{ from: "q2", to: "slurm" }, { from: "q3", to: "k8s" }], pulses: [{ from: "q2", to: "slurm", kind: "request" }, { from: "q3", to: "k8s", kind: "request" }], highlight: ["slurm", "k8s"] },
      takeaway: "**학습 queue 중심**은 Slurm, **서비스 중심**은 Kubernetes",
      narration: "학습 queue 중심이면 Slurm, 서비스 중심이면 Kubernetes가 기본 후보다. 혼합이면 cluster·node pool·시간대를 나눠 한 GPU의 주인을 하나로 둔다.",
      mentions: ["학습 queue 중심", "서비스 중심", "Slurm", "Kubernetes"],
    },
  ],
};

/* #source */
const core = box("core", "Slurm", "세 가지 기능", 0, 0, "accent");
const give = (tone: Tone = "base") => box("give", "접근 할당", "자원을 내줌", 1, 0, tone);
const exec = (tone: Tone = "base") => box("exec", "병렬 실행", "시작·관측", 1, 1, tone);
const race = (tone: Tone = "base") => box("race", "경쟁 조정", "대기 작업", 1, 2, tone);

export const SCHED_SLURM_SHORT: ShortExplainerSpec = {
  id: "k8s-slurm-def",
  tag: "배정 · Slurm",
  question: "Slurm은 무엇을 하나?",
  scenes: [
    {
      label: "세 기능",
      title: "할당하고, 실행하고, 경쟁을 조정한다",
      subtitle: "SchedMD의 설명",
      diagram: { nodes: [core, give("accent"), exec(), race()], edges: [{ from: "core", to: "give" }], pulses: [{ from: "core", to: "give", kind: "request" }], highlight: ["give"] },
      takeaway: "**접근 할당**, **병렬 실행**, **경쟁 조정**이 셋이다",
      narration: "SchedMD는 Slurm의 기능을 접근 할당, 할당된 노드에서의 병렬 실행, 대기 작업끼리의 경쟁 조정으로 설명한다.",
      mentions: ["Slurm", "접근 할당", "병렬 실행", "경쟁 조정"],
    },
    {
      label: "16노드",
      title: "A·B에 8노드씩 주고 C·D는 pending에 둔다",
      subtitle: "이 사례의 기본 동작",
      diagram: { nodes: [core, give(), exec(), race(), box("ab", "A·B", "8노드씩", 0, 1, "accent"), box("cd", "C·D", "pending", 0, 2, "muted")], edges: [{ from: "core", to: "ab" }, { from: "ab", to: "cd", dir: "none", dashed: true }], pulses: [{ from: "core", to: "ab", kind: "payload" }], highlight: ["ab", "cd"] },
      takeaway: "**A·B**는 받고 **C·D**는 **pending**이다",
      narration: "이 사례라면 A·B가 8노드씩 allocation을 받고 C·D는 pending queue에서 기다린다.",
      mentions: ["A·B", "C·D", "pending"],
    },
    {
      label: "기록",
      title: "sacct로 사용량을, squeue로 대기 이유를 본다",
      subtitle: "Resources와 Priority",
      diagram: { nodes: [core, box("ab", "A·B", "8노드씩", 0, 1), box("cd", "C·D", "pending", 0, 2), box("acct", "sacct", "실제 사용량", 1, 1, "accent"), box("why", "squeue", "대기 이유", 1, 2, "accent")], edges: [{ from: "ab", to: "acct" }, { from: "cd", to: "why" }], highlight: ["acct", "why"] },
      takeaway: "**squeue**의 이유가 용량 부족과 순서를 가른다",
      narration: "끝난 작업은 sacct로 실제 사용량을 남긴다. 기다리는 작업은 squeue의 대기 이유가 Resources인지 Priority인지 구분해야 사용자가 사정을 안다.",
      mentions: ["sacct", "squeue", "실제 사용량", "대기 이유"],
    },
  ],
};

/* #comparison */
const job = (tone: Tone = "base") => box("job", "Job", "성공 수까지", 0, 0, tone);
const pods = (role: string, tone: Tone = "base") => box("pods", "Pod", role, 0, 1, tone);
const group = box("group", "PodGroup", "gang 의도", 1, 1, "accent");

export const SCHED_JOB_SHORT: ShortExplainerSpec = {
  id: "k8s-job",
  tag: "배정 · Job",
  question: "Job이면 함께 시작할까?",
  scenes: [
    {
      label: "기본",
      title: "아무 설정 없는 Job은 Pod를 하나씩 배치한다",
      subtitle: "Basic 정책",
      diagram: { nodes: [job("accent"), pods("하나씩 배치", "warn")], edges: [{ from: "job", to: "pods" }], pulses: [{ from: "job", to: "pods", kind: "request" }], highlight: ["pods"] },
      takeaway: "**Job**은 성공 수를 채우되 **하나씩 배치**할 수 있다",
      narration: "Kubernetes Job은 지정한 수의 Pod가 성공하도록 관리한다. 설정이 없으면 Pod는 하나씩 배치된다.",
      mentions: ["Job", "Pod", "하나씩 배치"],
    },
    {
      label: "알파",
      title: "v1.36의 WorkloadWithJob은 기본 비활성 알파다",
      subtitle: "gang 의도를 적는다",
      diagram: { nodes: [job(), pods("함께 배치 의도"), group, box("gate", "feature gate", "기본 꺼짐", 1, 0, "warn")], edges: [{ from: "gate", to: "group" }, { from: "pods", to: "group" }], highlight: ["group", "gate"] },
      takeaway: "**PodGroup**은 **feature gate**를 켜야 생긴다",
      narration: "알파 기능의 feature gate를 켜고 spec.scheduling을 적으면 gang 의도가 Workload와 PodGroup이 된다. 실제 상태를 확인해야 한다.",
      mentions: ["PodGroup", "feature gate", "gang 의도"],
    },
    {
      label: "Operator",
      title: "GPU Operator는 노드 상태를 선언대로 되돌린다",
      subtitle: "배정은 다른 책임",
      diagram: { nodes: [job(), pods("배정 대상"), group, box("op", "GPU Operator", "장치 준비", 0, 2, "accent"), box("sch", "배정 결정", "누구에게 언제", 1, 2)], edges: [{ from: "op", to: "sch", dir: "none", dashed: true }, { from: "group", to: "sch" }], highlight: ["op", "sch"] },
      takeaway: "**장치 준비**와 **배정 결정**은 다른 책임이다",
      narration: "GPU Operator는 driver와 device plugin의 장치 준비를 맡는 controller다. 어느 작업이 8노드를 먼저 받을지는 따로 내리는 배정 결정이다.",
      mentions: ["GPU Operator", "장치 준비", "배정 결정"],
    },
  ],
};

/* #limits */
const gpu = (role: string, tone: Tone) => box("gpu", "같은 GPU", role, 0, 0, tone);
const bySlurm = (role: string) => box("slurm", "Slurm", role, 1, 0);
const byKube = (role: string) => box("k8s", "Kubernetes", role, 0, 1);
const owner = (role: string, tone: Tone = "base") => box("own", "최종 소유자", role, 1, 1, tone);

export const SCHED_OWNER_SHORT: ShortExplainerSpec = {
  id: "k8s-owner",
  tag: "배정 · 소유",
  question: "둘을 함께 쓰려면?",
  scenes: [
    {
      label: "충돌",
      title: "둘이 같은 GPU를 빈 자원으로 보면 겹쳐 내준다",
      subtitle: "이중 예약",
      diagram: { nodes: [gpu("이중 예약", "warn"), bySlurm("비었다고 봄"), byKube("비었다고 봄")], edges: [{ from: "slurm", to: "gpu" }, { from: "k8s", to: "gpu" }], pulses: [{ from: "slurm", to: "gpu", kind: "request" }, { from: "k8s", to: "gpu", kind: "request" }], highlight: ["gpu"] },
      takeaway: "**같은 GPU**에 **이중 예약**이 생긴다",
      narration: "Slurm과 Kubernetes가 저마다 비었다고 보고 같은 GPU를 내주면 이중 예약이 생긴다.",
      mentions: ["같은 GPU", "이중 예약"],
    },
    {
      label: "주인",
      title: "소유자, 원장, 권한, 복구 주체를 하나로 정한다",
      subtitle: "bridge를 써도 같다",
      diagram: { nodes: [gpu("주인 하나", "accent"), bySlurm("요청하는 쪽"), byKube("요청하는 쪽"), owner("한 곳", "accent"), box("acct", "accounting", "원장 하나", 1, 2)], edges: [{ from: "k8s", to: "gpu" }, { from: "slurm", to: "gpu" }, { from: "own", to: "acct" }], highlight: ["own", "acct"] },
      takeaway: "**최종 소유자**를 비롯한 경계를 하나로 못 박는다",
      narration: "bridge나 operator를 쓰더라도 최종 소유자, accounting 원장, drain·maintenance 권한, 장애 때의 복구 주체는 하나로 정해야 한다.",
      mentions: ["최종 소유자", "accounting"],
    },
    {
      label: "설명",
      title: "고른 근거와 남는 통합 비용까지 말한다",
      subtitle: "표로 놓고 비교",
      diagram: { nodes: [gpu("주인 하나", "base"), bySlurm("요청하는 쪽"), byKube("요청하는 쪽"), owner("한 곳"), box("acct", "accounting", "원장 하나", 1, 2), box("why", "선택 근거", "통합 비용 포함", 0, 2, "accent")], edges: [{ from: "k8s", to: "gpu" }, { from: "slurm", to: "gpu" }, { from: "own", to: "acct" }], highlight: ["why"] },
      takeaway: "**선택 근거**에는 남는 **통합 비용**도 넣는다",
      narration: "대표 workload 두세 개와 운영팀 역량, multi-tenancy·queue·service 요구를 표로 놓고 선택 근거와 통합 비용을 함께 설명한다.",
      mentions: ["선택 근거", "통합 비용"],
    },
  ],
};
