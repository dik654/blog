import type { ShortExplainerSpec, ShortNode } from "../../../../../components/viz/short-explainer-types.ts";
import { SHORT_COL as C, SHORT_ROW as R } from "../../../../../components/viz/short-explainer-types.ts";

/**
 * 글 머리 큰 그림: gpu/kubernetes-vs-slurm-gpu-scheduling. 11장 흐름의 "스케줄러" 칸(222, 25) 확대다.
 * 장면 1 overview, 장면 2 black-box, 장면 3 case, 장면 4 picture, 장면 5 need,
 * 장면 6 names, 장면 7 mechanism, 장면 8 source, 장면 9 comparison, 장면 10 limits.
 * 16노드·8노드 작업 네 개는 본문의 설명용 가정 값이다. 도입(두 대씩)과 case(한 대씩)는 섞지 않는다.
 * 왼쪽 열은 서비스 쪽, 오른쪽 열은 학습 대기열 쪽이다.
 */
const ZOOM = { path: ["클러스터", "고르기", "스케줄러"], origin: { x: 222, y: 25 } } as const;
type Tone = ShortNode["tone"];
const box = (id: string, label: string, col: 0 | 1, row: 0 | 1 | 2 | 3) => (role: string, tone: Tone = "base"): ShortNode => ({ id, label, role, x: C[col], y: R[row], tone });
const REQ = box("req", "GPU 작업", 0, 0);
const SCHED = box("sched", "스케줄러", 1, 0);
const NODES = box("nodes", "노드 16대", 0, 1);
const QUEUE = box("queue", "대기열", 1, 1);
const API = box("api", "추론 API", 0, 2);
const GANG = box("gang", "공동 시작", 1, 2);
const K8S = box("k8s", "Kubernetes", 0, 3);
const SLURM = box("slurm", "Slurm", 1, 3);

export const ARTICLE_FLOW_SPEC: ShortExplainerSpec = {
  id: "art-k8s-slurm",
  tag: "배정 · 큰 그림",
  question: "GPU 작업은 누가 배정하나?",
  scenes: [
    {
      label: "멈춤",
      title: "두 대씩 먼저 잡게 했더니 아무 작업도 시작하지 못한다",
      subtitle: "8대가 잡힌 채 기다린다",
      diagram: {
        nodes: [REQ("8노드씩 4개", "accent"), SCHED("두 대씩 먼저"), NODES("8대 잡고 대기", "warn")],
        edges: [{ from: "req", to: "sched" }, { from: "sched", to: "nodes" }],
        pulses: [{ from: "sched", to: "nodes", kind: "request" }],
        zoom: ZOOM,
        highlight: ["nodes"],
      },
      takeaway: "**노드 16대** 중 8대를 두 대씩 나눠 주면 네 작업이 모두 기다린다",
      narration: "노드가 8대씩 필요한 GPU 작업 4개가 한꺼번에 들어온다고 하자. 스케줄러가 작업마다 두 대씩 먼저 배정하면 노드 16대 중 8대가 묶이고 네 작업이 모두 기다린다.",
      mentions: ["GPU 작업", "스케줄러", "노드 16대"],
    },
    {
      label: "생애",
      title: "작업은 요청, 대기, 할당, 실행, 회수를 거친다",
      subtitle: "어느 도구든 지나는 길",
      diagram: {
        nodes: [REQ("자원을 요청", "base"), SCHED("사용량·우선순위", "accent"), NODES("실행 뒤 회수"), QUEUE("기다리는 자리", "accent")],
        edges: [{ from: "req", to: "sched" }, { from: "sched", to: "queue" }],
        pulses: [{ from: "sched", to: "queue", kind: "request" }],
        zoom: ZOOM,
        highlight: ["queue"],
      },
      takeaway: "**스케줄러**는 기다리게 하거나 내주고, 끝나면 거둔다",
      narration: "스케줄러가 사용량·우선순위를 보고 대기열에 세우거나 노드를 내준다. 성공하든 실패하든 시간이 넘든 실행 뒤 회수한다.",
      mentions: ["스케줄러", "대기열", "실행 뒤 회수"],
    },
    {
      label: "8노드씩",
      title: "A·B가 8대씩 받고 C·D는 기다린다",
      subtitle: "A·B는 8시간 실행",
      diagram: {
        nodes: [REQ("A·B·C·D"), SCHED("묶음째 할당", "accent"), NODES("A 8대 · B 8대", "accent"), QUEUE("C·D 대기")],
        edges: [{ from: "req", to: "sched" }, { from: "sched", to: "nodes" }, { from: "sched", to: "queue" }],
        pulses: [{ from: "sched", to: "nodes", kind: "request" }],
        zoom: ZOOM,
        highlight: ["nodes"],
      },
      takeaway: "**묶음째 할당**하면 동시에 도는 작업은 둘이다",
      narration: "노드를 한 대씩 나눠 주면 어느 작업도 8대를 채우지 못할 수 있다. 스케줄러가 노드를 묶음째 할당하면 A와 B가 8대씩 8시간 동안 쓰고 C와 D는 대기열에서 기다린다.",
      mentions: ["스케줄러", "묶음째 할당", "대기열"],
    },
    {
      label: "두 종류",
      title: "끝나는 학습과 떠 있는 서비스는 챙길 것이 다르다",
      subtitle: "학습과 추론 API",
      diagram: {
        nodes: [REQ("작업 형태"), SCHED("무엇부터?"), NODES("GPU를 함께 씀"), QUEUE("끝나는 학습", "accent"), API("계속 떠 있음", "accent")],
        edges: [{ from: "req", to: "sched" }, { from: "sched", to: "queue" }, { from: "nodes", to: "api" }],
        zoom: ZOOM,
        highlight: ["api"],
      },
      takeaway: "**추론 API**는 복제본 교체, **끝나는 학습**은 묶음 확보가 먼저다",
      narration: "대규모 학습은 끝나는 학습이라 묶음 전체와 재시작이 중요하다. 추론 API는 계속 떠 있음이 전제라 죽은 복제본을 새로 만든다.",
      mentions: ["끝나는 학습", "추론 API", "계속 떠 있음"],
    },
    {
      label: "함께",
      title: "rank가 일부만 뜨면 먼저 뜬 쪽도 기다린다",
      subtitle: "gang scheduling",
      diagram: {
        nodes: [REQ("작업 형태"), SCHED("묶음과 배치"), NODES("같은 fabric", "accent"), QUEUE("끝나는 학습"), API("계속 떠 있음"), GANG("rank가 함께", "accent")],
        edges: [{ from: "req", to: "sched" }, { from: "sched", to: "queue" }, { from: "queue", to: "gang" }],
        zoom: ZOOM,
        highlight: ["gang", "nodes"],
      },
      takeaway: "**공동 시작**에 더해 **같은 fabric**까지 맞아야 한다",
      narration: "rank들은 한 communicator에 참여하니 공동 시작이 필요하다. 노드 수만 맞추지 말고 같은 fabric에 있고 GPU·NIC 배치가 rail과 맞아야 성능이 나온다.",
      mentions: ["공동 시작", "같은 fabric"],
    },
    {
      label: "이름",
      title: "두 도구는 작업 단위를 다른 이름으로 부른다",
      subtitle: "allocation과 Pod·Job",
      diagram: {
        nodes: [REQ("작업 형태"), SCHED("이름 구분"), NODES("같은 fabric"), QUEUE("partition"), API("계속 떠 있음"), GANG("rank가 함께"), K8S("Pod와 Job", "accent"), SLURM("allocation", "accent")],
        edges: [{ from: "queue", to: "gang" }, { from: "gang", to: "slurm" }, { from: "api", to: "k8s" }],
        zoom: ZOOM,
        highlight: ["k8s", "slurm"],
      },
      takeaway: "**Slurm**은 **allocation**, **Kubernetes**는 **Pod와 Job**이다",
      narration: "Slurm은 노드 사용권을 allocation으로 주고 partition이 대기열 경계다. Kubernetes는 Pod와 Job으로 다루며, 계속 서비스할 때는 Deployment 같은 controller를 쓴다.",
      mentions: ["Slurm", "allocation", "Kubernetes", "Pod와 Job", "partition"],
    },
    {
      label: "선택",
      title: "학습 queue가 중심이면 Slurm, 서비스가 중심이면 Kubernetes",
      subtitle: "기본 후보를 고른다",
      diagram: {
        nodes: [REQ("질문 셋"), SCHED("순서대로 묻기"), NODES("주인은 하나"), QUEUE("학습 queue", "accent"), API("서비스 생애", "accent"), GANG("MPI·NCCL"), K8S("서비스 후보", "accent"), SLURM("학습 후보", "accent")],
        edges: [{ from: "queue", to: "gang" }, { from: "gang", to: "slurm" }, { from: "api", to: "k8s" }],
        pulses: [{ from: "api", to: "k8s", kind: "request" }, { from: "gang", to: "slurm", kind: "request" }],
        zoom: ZOOM,
        highlight: ["k8s", "slurm"],
      },
      takeaway: "**학습 queue**는 **Slurm**, **서비스 생애**는 **Kubernetes**",
      narration: "batch인지 service인지, 함께 시작해야 하는지, rolling update 같은 API가 필요한지를 차례로 묻는다. 학습 queue가 중심이면 Slurm, 서비스 생애가 중심이면 Kubernetes가 기본 후보다.",
      mentions: ["학습 queue", "Slurm", "서비스 생애", "Kubernetes"],
    },
    {
      label: "Slurm",
      title: "Slurm은 A와 B에 노드를 8대씩 배정하고 C와 D는 대기열에 둔다",
      subtitle: "16노드 사례에 대입",
      diagram: {
        nodes: [REQ("A·B·C·D"), SCHED("경쟁 조정"), NODES("A·B에 8대씩", "accent"), QUEUE("C·D 대기", "accent"), API("계속 떠 있음", "muted"), GANG("A·B 실행"), K8S("서비스 후보", "muted"), SLURM("8대씩 할당", "accent")],
        edges: [{ from: "sched", to: "queue" }, { from: "slurm", to: "gang" }],
        pulses: [{ from: "slurm", to: "gang", kind: "payload" }],
        zoom: ZOOM,
        highlight: ["slurm", "queue"],
      },
      takeaway: "**Slurm**이 노드를 **8대씩 할당**한 A와 B만 실행한다",
      narration: "Slurm은 A와 B에 노드를 8대씩 할당한다. 각 작업은 할당받은 자원(allocation) 안에서 실행 단계(job step)를 시작한다. 대기열(pending queue)에 남은 C와 D의 대기 사유(reason)가 Resources인지 Priority인지 구분해 본다.",
      mentions: ["Slurm", "8대씩 할당", "대기열"],
    },
    {
      label: "Job",
      title: "Job과 GPU Operator는 배정 순서를 정하지 않는다",
      subtitle: "장치 준비는 다른 책임",
      diagram: {
        nodes: [REQ("A·B·C·D"), SCHED("누가 먼저"), NODES("8대 묶음"), QUEUE("gang은 알파"), { ...API("장치 준비", "accent"), id: "op", label: "GPU Operator" }, GANG("PodGroup 확인"), K8S("Job 완료 관리", "accent"), SLURM("batch queue", "muted")],
        edges: [{ from: "queue", to: "gang" }, { from: "k8s", to: "op" }],
        pulses: [{ from: "k8s", to: "op", kind: "request" }],
        zoom: ZOOM,
        highlight: ["op"],
      },
      takeaway: "**GPU Operator**는 **장치 준비**, 누가 먼저인지는 따로 정한다",
      narration: "Kubernetes의 Job 완료 관리는 Pod를 성공까지 돌본다. 함께 시작하는 gang은 알파 기능이라 PodGroup 확인이 필요하고, GPU Operator의 장치 준비는 스케줄링과 다르다.",
      mentions: ["Job 완료 관리", "PodGroup 확인", "GPU Operator", "장치 준비"],
    },
    {
      label: "소유",
      title: "같은 GPU를 둘이 내주면 이중 예약이 된다",
      subtitle: "최종 소유자를 하나로",
      diagram: {
        nodes: [
          REQ("혼합 운영"), SCHED("경계 문서"), NODES("이중 예약 금지", "warn"),
          { id: "owner", label: "자원 소유자", role: "하나만", x: C[0], y: R[2], tone: "accent" },
          { ...SLURM("요청하는 쪽"), y: R[2] }, K8S("요청하는 쪽"),
        ],
        edges: [{ from: "slurm", to: "owner" }, { from: "k8s", to: "owner" }, { from: "owner", to: "nodes" }],
        pulses: [{ from: "owner", to: "nodes", kind: "request" }],
        zoom: ZOOM,
        highlight: ["owner"],
      },
      takeaway: "**자원 소유자**를 정해 **이중 예약 금지**를 지킨다",
      narration: "두 scheduler가 같은 GPU를 빈 자원으로 보면 겹쳐 내준다. 자원 소유자와 accounting 원장, drain 권한을 정해 이중 예약 금지를 지킨다.",
      mentions: ["자원 소유자", "이중 예약 금지"],
    },
  ],
};
