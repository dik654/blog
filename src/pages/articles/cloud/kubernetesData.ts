import type { CloudCertificationArticleData } from "./CloudCertificationArticle";
import type { EngineeringDepthData } from "./EngineeringDepthBlocks";

const checkedAt = "2026-10-08";
const ckaCheckedAt = "2026-10-23";

const kubernetesCkaDepth: EngineeringDepthData = {
  ledgers: [
    {
      section: "mechanism",
      title: "Pod 한 개가 Ready가 될 때까지 확인할 담당자와 증거",
      question: "Pending이라는 한 단어를 보고 manifest부터 고치지 않고 첫 실패 경계를 찾을 수 있을까?",
      columns: ["전환", "이 전환의 소유자", "먼저 볼 증거", "성공 조건"],
      rows: [
        ["요청 → 저장된 의도", "API front door와 persistence", "kubectl 응답·object generation", "요청한 spec이 읽힘"],
        ["미배치 → node 선택", "placement loop", "PodScheduled condition·event", "spec.nodeName이 정해짐"],
        ["node 선택 → sandbox", "node agent·container runtime", "kubelet journal·runtime status", "Pod sandbox와 container 생성"],
        ["sandbox → network·volume", "network·storage plugin", "Pod IP·mount event·plugin log", "주소와 mount가 준비됨"],
        ["process → Ready", "application probe", "container log·readiness condition", "endpoint 후보로 게시됨"],
        ["Ready → client", "Service·DNS·Gateway data path", "EndpointSlice·DNS·request trace", "실제 요청이 SLO 안에서 성공"],
      ],
      conclusion: "상태 이름을 resource 종류별로 외우는 대신, 마지막으로 성공한 전환 다음의 owner와 evidence를 확인한다.",
    },
    {
      section: "comparison",
      title: "CKA 40시간 실습 배분표",
      question: "공식 비중을 읽기 시간이 아니라 복구할 장애와 남길 증거로 바꾸면 무엇이 달라질까?",
      columns: ["공식 영역", "설명용 시간", "반복할 장애", "남길 증거"],
      rows: [
        ["Troubleshooting 30%", "12시간", "NotReady node·component crash·Service timeout", "before/after status·event·journal"],
        ["Cluster Architecture 25%", "10시간", "kubeadm join·certificate·HA endpoint", "config·health·rollback"],
        ["Services & Networking 20%", "8시간", "selector·DNS·policy·Gateway 오류", "EndpointSlice·query·packet path"],
        ["Workloads & Scheduling 15%", "6시간", "rollout·probe·affinity·resource shortage", "revision·condition·event"],
        ["Storage 10%", "4시간", "PVC Pending·access mode·reclaim", "class·claim·mount·읽기·쓰기 시험"],
      ],
      conclusion: "40시간은 합격 예측치가 아니라 설명용 예산이다. 같은 장애를 문서 없이 1회, 공식 문서를 찾아 1회, 시간 제한을 두고 1회 반복한다.",
    },
  ],
  evidence: [
    {
      section: "mechanism",
      eyebrow: "실습 1 · context에서 첫 실패 전환까지",
      title: "cluster·namespace부터 고정하고 condition과 event 읽기",
      question: "checkout replica 하나가 Pending인 이유는 어느 명령에서 처음 확인할 수 있을까?",
      body: "명령은 넓은 상태에서 한 Pod로 좁혀 간다. 예시 출력은 실측이 아니며, 실제 실습에서는 원문 전체와 시각을 파일로 보관한다. Event는 보존 기간이 짧을 수 있으므로 장애 직후에 수집한다.",
      language: "shell",
      command: [
        "kubectl config current-context",
        "kubectl config view --minify --output 'jsonpath={..namespace}{\"\\n\"}'",
        "kubectl -n shop get deploy checkout",
        "kubectl -n shop get pods -l app=checkout -o wide",
        "kubectl -n shop get pod checkout-7d8f-abc -o jsonpath='{.status.conditions}'",
        "kubectl -n shop get events --field-selector involvedObject.name=checkout-7d8f-abc --sort-by=.metadata.creationTimestamp",
        "kubectl -n shop describe pod checkout-7d8f-abc",
      ].join("\n"),
      normal: {
        label: "정상 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nREADY 1/1  STATUS Running\nPodScheduled=True\nReady=True",
        reading: "배치와 실행, readiness가 모두 통과했다. 그래도 client 성공은 EndpointSlice와 실제 요청으로 따로 확인한다.",
      },
      failure: {
        label: "실패 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nREADY 0/1  STATUS Pending\nPodScheduled=False\nReason: Unschedulable\nMessage: 0/3 nodes are available: 3 Insufficient cpu.",
        reading: "Image·CNI·readiness보다 앞선 placement 단계에서 멈췄다. 이때 container log가 없는 것은 이상이 아니라, 아직 container가 만들어지지 않았기 때문이다.",
      },
      source: {
        label: "Kubernetes · Debug Pods",
        href: "https://kubernetes.io/docs/tasks/debug/debug-application/debug-pods/",
        location: "Pod state·describe·events 조사 순서",
      },
    },
    {
      section: "source",
      eyebrow: "실습 2 · node와 control plane",
      title: "Object가 아니라 node service에서 멈췄다면 host evidence로 내려간다",
      question: "Node가 NotReady일 때 API object와 host process는 어떻게 연결할까?",
      body: "API에서 node condition을 확인한 뒤 해당 host에서 kubelet과 runtime을 본다. 관리형 cluster는 host 접근과 control-plane 권한이 제한될 수 있으므로 provider의 진단 경로를 쓴다.",
      language: "shell",
      command: [
        "kubectl get nodes -o wide",
        "kubectl describe node worker-2",
        "kubectl get --raw='/readyz?verbose'",
        "sudo systemctl is-active kubelet containerd",
        "sudo journalctl -u kubelet --since '-10 min' --no-pager",
        "sudo crictl ps -a",
      ].join("\n"),
      normal: {
        label: "정상 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nworker-2 Ready\nreadyz check passed\nkubelet: active\ncontainerd: active",
        reading: "Control plane의 readiness와 node agent의 실행을 따로 확인했다. Application probe와 Service 경로는 아직 별도다.",
      },
      failure: {
        label: "실패 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nworker-2 NotReady\nkubelet: active\ncontainerd: failed\nCreatePodSandbox: rpc error: connection refused",
        reading: "kubelet process가 살아 있어도 runtime 호출이 실패한다. manifest를 바꾸기 전에 runtime service와 socket·disk pressure를 복구한다.",
      },
      source: {
        label: "Kubernetes · Troubleshooting Clusters",
        href: "https://kubernetes.io/docs/tasks/debug/debug-cluster/",
        location: "cluster·node·component troubleshooting",
      },
    },
    {
      section: "comparison",
      eyebrow: "실습 3 · 시험 작업과 production 변경의 경계",
      title: "etcd snapshot 명령이 성공해도 실제 복원은 따로 시험한다",
      question: "Snapshot 파일 하나가 있으면 control-plane 복구가 증명될까?",
      body: "시험 lab에서는 주어진 endpoint와 certificate로 snapshot을 만들고 status를 읽는 작업을 연습한다. Production에서는 encryption key·PKI·kubeadm config·external dependency와 restore runbook을 함께 보존하고 격리 환경에서 복구 시간을 잰다.",
      language: "shell",
      command: [
        "sudo ETCDCTL_API=3 etcdctl snapshot save /var/backups/etcd.db \\",
        "  --endpoints=https://127.0.0.1:2379 \\",
        "  --cacert=/etc/kubernetes/pki/etcd/ca.crt \\",
        "  --cert=/etc/kubernetes/pki/etcd/server.crt \\",
        "  --key=/etc/kubernetes/pki/etcd/server.key",
        "sudo ETCDCTL_API=3 etcdctl snapshot status /var/backups/etcd.db --write-out=table",
        "sudo kubeadm certs check-expiration",
      ].join("\n"),
      normal: {
        label: "정상 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nSnapshot saved at /var/backups/etcd.db\nTOTAL KEYS 1842  TOTAL SIZE 4.1 MB\napiserver certificate: 245d residual time",
        reading: "파일과 논리 상태, 인증서 만료 시점을 확인했다. 다음에는 격리한 cluster에서 복원하고 실제로 읽고 쓸 수 있는지 시험한다.",
      },
      failure: {
        label: "실패 판독 · 예시 출력",
        output: "(예시 출력 — 실측 아님)\nError: context deadline exceeded\nmember health: unhealthy\napiserver certificate: EXPIRED",
        reading: "명령 재시도부터 하지 않는다. endpoint health와 certificate를 분리하고, 변경 전에 현재 manifest·PKI·backup을 보존한다.",
      },
      source: {
        label: "Kubernetes · Backing up an etcd cluster",
        href: "https://kubernetes.io/docs/tasks/administer-cluster/configure-upgrade-etcd/",
        location: "snapshot·restore와 certificate options",
      },
    },
  ],
  sources: [
    { label: "Linux Foundation · CKA", href: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", claim: "v1.37, 2시간 performance-based exam과 다섯 영역 비중을 확인했다.", checkedAt: ckaCheckedAt },
    { label: "CNCF · Certification curriculum", href: "https://github.com/cncf/curriculum", claim: "공개 curriculum의 CKA v1.37 범위와 revision 경로를 확인했다.", checkedAt: ckaCheckedAt },
    { label: "Kubernetes · Components", href: "https://kubernetes.io/docs/concepts/overview/components/", claim: "control plane과 node component의 공식 책임을 확인했다.", checkedAt },
    { label: "Kubernetes · API concepts", href: "https://kubernetes.io/docs/reference/using-api/api-concepts/", claim: "resource·object·watch와 resourceVersion의 API 경계를 확인했다.", checkedAt },
    { label: "Kubernetes · Scheduler", href: "https://kubernetes.io/docs/concepts/scheduling-eviction/kube-scheduler/", claim: "미배치 Pod의 filtering·scoring·binding 경로를 확인했다.", checkedAt },
    { label: "Kubernetes · kubeadm cluster", href: "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/create-cluster-kubeadm/", claim: "cluster 생성·Pod network·join과 version-specific 절차를 확인했다.", checkedAt },
    { label: "Kubernetes · HA topology", href: "https://kubernetes.io/docs/setup/production-environment/tools/kubeadm/ha-topology/", claim: "stacked·external etcd topology와 load balancer 경계를 확인했다.", checkedAt },
    { label: "Kubernetes · Troubleshooting", href: "https://kubernetes.io/docs/tasks/debug/debug-cluster/", claim: "cluster·node·component log를 좁혀 가는 공식 조사 경로를 확인했다.", checkedAt },
    { label: "freeCodeCamp · Kubernetes 6-hour course", href: "https://www.youtube.com/watch?v=_4uQI4ihGVU", claim: "resource 목록을 빠진 질문을 찾는 discovery map으로만 썼다.", checkedAt },
    { label: "freeCodeCamp · CKA 2026 course", href: "https://www.youtube.com/watch?v=l57xKN6OBhY", claim: "kubeadm·HA·network·storage·troubleshooting lab 범위를 확인하고 현재 시험 사실은 공식 페이지로 재검증했다.", checkedAt },
    { label: "KodeKloud · CKA course notes", href: "https://github.com/kodekloudhub/certified-kubernetes-administrator-course", claim: "Core concepts에서 mock exam까지 이어지는 공개 노트의 학습 순서와 실습 항목을 확인했다. 시험 사실은 공식 문서로 재검증했다.", checkedAt },
  ],
};

export const kubernetesRequestPathAndCkaData: CloudCertificationArticleData = {
  engineeringDepth: kubernetesCkaDepth,
  sections: [
    { id: "overview", level: "S", title: "1. 세 개를 요청했는데 두 개만 준비되어 지연이 두 배로 뛰었다", bridge: "세 번째 Pod가 빠지면 용량이 얼마나 비는지부터 숫자로 잡아 보자.", paragraphs: [
      "(가정) checkout 서버를 세 개 띄우도록 Deployment를 바꾼 뒤 화면에는 3 desired, 2 ready가 보였다. 요청은 초당 90건 들어오는데 Pod 하나가 안정적으로 처리하는 양은 초당 35건이라, 두 개로는 초당 70건까지만 받는다. 남는 초당 20건이 큐에 쌓이면서 p95 지연이 900ms에서 2.1초로 늘었다.",
      "답부터 적으면, Kubernetes 장애는 화면의 상태 이름을 외워서 푸는 문제가 아니다. 요청 저장, 실행할 node 선택, container 시작, 준비 확인, 요청 대상 등록이 차례로 성공했는지 보고 마지막 초록불 바로 다음을 조사하면 된다. 준비되지 않은 세 번째 Pod 하나를 그 순서대로 따라가 보자.",
      "Pod 하나가 API에 저장되어 사용자 요청을 받기까지의 전체 경로는 [Kubernetes 개념 지도](/cs/cloud/kubernetes-concept-map#map)에 한 장으로 그려 두었다. 그 지도에서 Pending을 진단하는 전체 순서가 여기서 펼쳐진다.",
    ] },
    { id: "black-box", level: "B", title: "2. 원하는 개수는 여섯 전환을 거쳐 요청을 받는 Pod가 됩니다", bridge: "여섯 전환 가운데 하나가 멈추면 용량이 얼마나 비는지 숫자로 먼저 잡습니다.", paragraphs: [
      "replicas: 3이라는 요청을 보내면 첫 담당자가 형식과 권한을 검사해 저장합니다. 다음 담당자는 부족한 Pod를 만들고, 배치 담당자는 실행할 node를 고릅니다. 선택된 node의 담당자는 image를 받아 container를 만들며, 네트워크와 저장장치 담당자가 주소와 volume을 붙입니다.",
      "container가 시작됐다는 사실과 요청을 받을 준비가 됐다는 사실은 다릅니다. 준비 확인을 통과한 Pod 주소만 실제 요청 대상 목록에 들어갑니다. 따라서 각 전환에서 담당자, 성공 조건, 확인할 기록을 따로 봐야 합니다.",
    ] },
    { id: "case", level: "0", title: "3. 계획 105 req/s가 현실에서는 70 req/s", bridge: "용량이 빈 것은 알았다. 이제 세 번째 Pod가 요청 저장부터 요청 대상 등록까지 이어지는 전환(단계) 가운데 어디서 멈췄는지 찾는 순서를 정할 차례다.", paragraphs: [
      "(가정) 측정해 보니 Pod 하나가 초당 35건을 처리한다면, 세 개가 다 Ready일 때 계획 용량은 3×35=105건이다. Ready가 둘이면 2×35=70건이어서, 들어오는 90건 가운데 20건은 바로 처리되지 못하고 큐나 거절로 밀린다.",
      "이 셈은 요청이 고르게 나뉘고 세 Pod가 같다는 가정 위의 첫 점검일 뿐 대기열 모형은 아니다. 그래도 ‘두 개는 살아 있다’와 ‘현재 부하를 감당한다’가 다른 주장이라는 것은 이 세 줄로 충분히 드러난다.",
    ] },
    { id: "picture", level: "1", title: "4. 마지막 초록불 다음의 첫 빨간불은 어디일까?", bridge: "이제 세 번째 checkout Pod를 실제 명령으로 전환 하나씩 좁혀 가 보자.", paragraphs: [
      "Pod에 node 이름이 없으면 아직 실행할 자리를 고르지 못한 것이어서 container log를 볼 때가 아니다. node는 정해졌는데 container 실행 공간이 없다면 node 안의 실행 담당자를 보고, container는 도는데 준비 확인이 실패한다면 애플리케이션과 그 의존 서비스를 본다.",
      "Pod가 Ready인데 사용자 요청만 실패할 때는 요청 대상 목록, 이름 해석, Service 경로, 통신 허용 규칙을 차례로 확인한다. 모든 장애의 정답표는 아니고, 조사 범위를 먼저 줄이는 지도인 셈이다.",
    ] },
    { id: "need", level: "2", title: "5. 생성 명령 하나로 끝나지 않기 때문에 역할이 나뉩니다", bridge: "세 부품의 공식 정의와 서로 공유하지 않는 것을 확인해 둡니다.", paragraphs: [
      "원하는 상태는 계속 바뀌고 node도 사라집니다. 요청 저장, 빈자리 선택, 각 node의 container 유지를 서로 나누면 한 담당자가 잠시 멈춰도 이미 실행 중인 container가 곧바로 사라지지 않습니다.",
      "대신 상태가 한 번에 맞춰지지도 않습니다. 각 담당자는 저장된 현재 상태를 보며 원하는 상태와의 차이를 반복해서 줄입니다. 따라서 변경 직후 잠깐 어긋난 상태와 더 이상 진행되지 않는 실패를 상태 조건, event, 지난 시간으로 구분해야 합니다. ReplicaSet이 그 차이를 실제로 어떻게 세고 몇 개씩 만드는지는 [controller 복구 루프](/cs/cloud/kubernetes-controllers-reconcile-deployment-job#small-case)에서 숫자로 따라갑니다.",
    ] },
    { id: "names", level: "3", title: "6. API server·scheduler·kubelet이 각각 맡는 경계", bridge: "이제 세 번째 checkout Pod를 실제 명령으로 전환 하나씩 좁혀 갑니다.", paragraphs: [
      "API server는 사용자와 모든 component가 쓰는 HTTP API의 중심이고 object의 직렬화된 상태는 etcd에 저장됩니다. scheduler는 아직 node가 없는 Pod를 보고 조건에 맞는 node를 골라 binding을 기록합니다. kubelet은 각 node에서 PodSpec에 맞는 container가 실행되고 건강한지 유지하는 agent입니다.",
      "이 셋은 서로 메모리를 공유하지 않고 API object와 watch로만 조정합니다. 그래서 진단할 때도 내가 보낸 manifest보다 server가 저장해 돌려주는 object, condition과 event를 먼저 읽습니다.",
    ] },
    { id: "mechanism", level: "4", title: "7. Pending Pod 한 개를 client 성공까지 추적하기", bridge: "공식 문서는 각 component의 책임을 어디까지 적어 둘까? 같은 사건에 대입해 보자.", paragraphs: [
      "먼저 context와 namespace를 확인하고 Deployment·Pod condition·event를 읽는다. PodScheduled=False와 Insufficient cpu가 보이면 image나 network 문제가 아니라 scheduler가 node를 고르기 전에 막힌 것이어서, request나 node capacity를 고친 뒤 새 Pod에 node 이름이 생기는지 확인한다.",
      "이때 scheduler가 비교하는 것은 사용량이 아니라 requests 합과 Allocatable이며, 그 계산은 [requests와 limits 글](/cs/cloud/kubernetes-requests-limits-allocatable-qos#allocatable)에 있다. nodeName이 없는 Pending과 ContainerCreating에서 멈춘 Pending을 가르는 기준은 [Pod 상태와 Event 글](/cs/cloud/kubernetes-pod-states-crashloop-probes-events#pending-two-kinds)이 맡는다.",
      "node가 정해진 뒤에는 kubelet이 container runtime interface(CRI), network plugin(CNI), storage driver(CSI)를 통해 sandbox·주소·volume을 준비한다. 마지막으로 readiness가 통과해 EndpointSlice에 주소가 실리고, 실제 client 요청이 목표 지연 안에 성공해야 사건이 닫힌다.",
      "반대 방향에도 시계가 있다. Pod가 종료될 때 EndpointSlice에서 빠지는 시각과 SIGTERM이 닿는 시각이 어긋나는 경주는 [종료와 롤아웃 글](/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa#race-and-budget)에서 잰다.",
    ] },
    { id: "source", level: "5", title: "8. 공식 architecture를 같은 사건의 증거 위치에 대입하기", bridge: "같은 경로를 반복해서 고장 내고 고치는 연습은 CKA 범위와 어떻게 맞물릴까?", paragraphs: [
      "공식 Components 문서는 API server를 HTTP API의 중심, scheduler를 미배치 Pod의 node 선택자, kubelet을 node에서 Pod와 container를 유지하는 agent로 설명한다. 이 설명으로 전환마다 owner를 정하되, 특정 배포판의 process 위치와 log 경로까지 같다고 가정하지는 않는다.",
      "API server readiness가 통과해도 worker runtime과 application은 실패할 수 있고, 반대로 control plane이 잠시 중단돼도 이미 실행 중인 container가 곧바로 모두 종료되는 것은 아니다. 그래서 component health와 workload health는 분리해 기록한다.",
      "노드가 NotReady로 바뀐 뒤 그 위의 Pod가 다른 노드로 옮겨가기까지 50초와 300초가 어떻게 쌓이는지는 [Pod가 Node에 오르고 떨어지는 시계](/cs/cloud/kubernetes-pod-to-node-scheduler-kubelet-notready#notready-clock)에서 볼 수 있다.",
    ] },
    { id: "comparison", level: "6", title: "9. CKA v1.37 범위를 장애 lab 순서로", bridge: "끝으로, 시험에서 고친 cluster 하나와 현장 책임 사이의 경계를 정해 보자.", paragraphs: [
      "2026-10-23 Linux Foundation 공식 페이지 기준으로 CKA는 Kubernetes v1.37을 쓰는 2시간 performance-based 시험이다. 영역은 Troubleshooting 30%, Cluster Architecture·Installation·Configuration 25%, Services·Networking 20%, Workloads·Scheduling 15%, Storage 10%로 나뉜다.",
      "같은 다섯 영역을 운영 질문과 공개 장애 사례로 다시 묶은 색인은 [개념 지도의 공개 질문 색인](/cs/cloud/kubernetes-concept-map#interview-index)에 있다.",
      "입문 강의가 object와 application 전체 지도를 준다면, CKA 학습은 여기에 제한 시간 안에 상태를 확인하고 실제로 고치는 반복을 더한다. 연습할 때는 Service·CoreDNS·Gateway API를 client 경로에, kubeadm·HA·etcd를 control-plane lifecycle에, volume을 Pod 실행 경로의 storage 전환에 놓는다.",
    ] },
    { id: "limits", level: "7", title: "10. 시험에서 고친 cluster 하나는 production 운영 경력이 아니다", bridge: "남겨야 할 것은 상태 이름을 외우는 일이 아니라, 마지막 성공 전환 다음을 증거로 찾는 습관이다.", paragraphs: [
      "CKA는 명령줄에서 실제 작업을 푸는 좋은 검증이다. 하지만 조직의 change approval, 공급자 지원 경계, 장기 capacity, backup 보관, 보안 incident와 대규모 upgrade 경험까지 자동으로 증명하지는 않으므로, 시험 lab과 별도로 변경 전 증거, rollback, 사용자 acceptance를 남긴다.",
      "GPU cluster에서는 한 단계 더 내려간다. device plugin과 GPU Operator가 node software를 준비해도 multi-node collective, RDMA, topology-aware placement와 gang scheduling은 별도로 검증해야 한다. 이 범위는 Kubernetes·Slurm 선택 글과 AI cluster software compatibility 글로 이어진다.",
    ] },
  ],
  overviewFlow: { title: "원하는 개수에서 client 성공까지", steps: [
    { actor: "API server · etcd", movement: "세 개를 원한다는 요청을 검사해 저장한다.", receives: "읽을 수 있는 desired state" },
    { actor: "scheduler · kubelet", movement: "미배치 Pod에 node를 정하고 container·network·volume을 준비한다.", receives: "실행 중인 container" },
    { actor: "readiness · Service", movement: "probe를 통과한 주소만 EndpointSlice에 싣고 client 요청을 보낸다.", receives: "사용자 성공과 지연" },
  ] },
  numericCase: { title: "세 개 중 두 개만 준비된 용량 장부", steps: [
    { label: "계획 용량", value: "105 req/s", detail: "3개 × process당 35 req/s (가정)" },
    { label: "실제 용량", value: "70 req/s", detail: "Ready 2개 × 35 req/s (가정)" },
    { label: "입력과 차이", value: "20 req/s", detail: "90 - 70, queue·거절 후보 (가정)" },
  ] },
  decision: { title: "상태별 첫 조사 위치", question: "마지막으로 성공한 전환은 어디일까?", options: [
    { signal: "Pod가 Pending이고 nodeName이 없다.", choose: "배치 condition과 event", why: "resource·affinity·taint·volume binding 조건부터 본다." },
    { signal: "Node는 정해졌지만 ContainerCreating에서 멈췄다.", choose: "kubelet·runtime·network·volume", why: "sandbox, image, mount와 node plugin의 경계를 확인한다." },
    { signal: "Pod는 Running이지만 Ready가 아니거나 client만 실패한다.", choose: "probe → endpoint → DNS·route", why: "process가 실행되는지와 traffic을 받을 수 있는지를 분리한다." },
  ] },
  terms: { title: "세 책임 구간의 공식 이름", items: [
    { term: "API server", description: "사용자와 component의 요청을 받는 Kubernetes HTTP API의 중심입니다.", example: "Deployment 변경을 검증하고 저장된 object를 돌려줍니다.", boundary: "Node에서 container를 직접 시작하지 않습니다." },
    { term: "Scheduler", description: "아직 node가 없는 Pod를 조건에 맞는 node에 binding합니다.", example: "CPU request를 만족하지 못하면 PodScheduled=False로 남습니다.", boundary: "배치 뒤 container가 실제로 실행됐다는 뜻은 아닙니다." },
    { term: "Kubelet", description: "각 node에서 PodSpec에 맞는 container와 health를 유지하는 agent입니다.", example: "Runtime에 sandbox 생성을 요청하고 probe 결과를 status로 보고합니다.", boundary: "여러 node 중 어느 node를 고르는 기본 scheduler 역할과 다릅니다." },
  ] },
  algorithm: { title: "Pod에서 client까지 첫 실패 경계 찾기", input: ["cluster context", "namespace=shop", "workload=checkout", "증상=p95 2.1s"], steps: [
    { code: "context와 namespace를 먼저 출력한다", note: "다른 cluster를 고치는 실수를 막는다." },
    { code: "desired·current·ready replica를 비교한다", note: "control loop가 어느 개수에서 멈췄는지 보인다." },
    { code: "Pod condition과 event에서 첫 false를 찾는다", note: "Pending·Creating·NotReady를 owner 경계로 바꿔 읽는다." },
    { code: "node가 정해졌다면 kubelet·runtime·plugin evidence로 내려간다", note: "아직 실행되지 않은 container의 log부터 찾지 않는다." },
    { code: "Ready 뒤 EndpointSlice·DNS·route를 확인한다", note: "준비된 주소가 실제 client 경로에 실렸는지 볼 차례다." },
    { code: "실제 요청과 p95·error rate를 다시 측정한다", note: "object가 초록색인 것이 아니라 사용자 성공으로 닫는다." },
  ], output: "첫 실패 전환 + 원인 evidence + 수정 전후 acceptance", repeatUntil: "같은 manifest를 새 cluster에서도 재현하고, 장애를 주입한 뒤 시간 안에 복구할 때까지 반복한다." },
  examScope: { title: "CKA 공식 영역을 40시간 설명용 장부에 배치", asOf: "Linux Foundation · 2026년 10월 23일 · Kubernetes v1.37", domains: [
    { name: "Troubleshooting", weight: "30% · 12h", focus: "cluster·node·component·resource·service 장애를 before/after evidence를 남기며 복구한다." },
    { name: "Cluster Architecture", weight: "25% · 10h", focus: "kubeadm lifecycle, RBAC, HA control plane, Helm·Kustomize와 extension interface가 대상이다." },
    { name: "Services & Networking", weight: "20% · 8h", focus: "Pod 연결, Service·EndpointSlice, NetworkPolicy, Gateway·Ingress와 CoreDNS를 추적한다." },
    { name: "Workloads & Scheduling", weight: "15% · 6h", focus: "rollout·rollback, ConfigMap·Secret, autoscaling, admission·placement를 고치는 영역이다." },
    { name: "Storage", weight: "10% · 4h", focus: "StorageClass, dynamic provisioning, access mode·reclaim, PV·PVC lifecycle 연습." },
  ] },
  currentNotice: { label: "응시 전 재확인", body: "2026년 10월 23일 공식 시험 페이지에는 Kubernetes v1.37로 표시되어 있다. 시험 환경은 바뀔 수 있으므로 이 버전과 영역 비중은 확인일의 snapshot으로 보고, 응시 직전에 다시 확인한다.", href: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", linkLabel: "현재 CKA version과 curriculum 확인" },
  relatedArticles: { title: "GPU cluster에서는 이 두 경로를 이어서 본다", description: "일반 Kubernetes control loop를 이해했다면, node software 수렴과 batch scheduling이라는 다른 책임으로 넘어갈 차례다.", items: [
    { label: "Kubernetes와 Slurm의 GPU scheduling", href: "/cs/gpu/kubernetes-vs-slurm-gpu-scheduling", task: "service·batch·gang scheduling의 완료 조건을 비교한다.", evidence: "queue·allocation·PodGroup 또는 Job 상태" },
    { label: "AI cluster software compatibility", href: "/cs/gpu/ai-cluster-software-compatibility", task: "OS·driver·CUDA·NCCL·OFED·container 조합을 검증한다.", evidence: "버전 호환표·node 기초 시험·collective 결과" },
  ] },
  sources: [
    { source: "Kubernetes Components", excerpt: "control plane and one or more worker nodes", application: "세 component를 제품 목록이 아니라 저장·배치·node 실행의 owner 자리에 놓는다.", citation: "Kubernetes Documentation · Components", href: "https://kubernetes.io/docs/concepts/overview/components/", note: "API server·etcd·scheduler·controller와 kubelet·runtime·kube-proxy의 공식 책임을 설명하는 문서다." },
    { source: "Linux Foundation CKA", excerpt: "performance-based test", application: "공식 비중을 장애 lab 시간과 산출물로 바꾸되, 합격 문제 수로 해석하지는 않는다.", citation: "Linux Foundation · Certified Kubernetes Administrator", href: "https://training.linuxfoundation.org/certification/certified-kubernetes-administrator-cka/", note: "확인일 현재 v1.37, 2시간과 다섯 영역 비중을 밝히는 공식 시험 안내다." },
  ],
  review: [
    "Pod가 Pending이고 nodeName이 없을 때, container log보다 condition과 event를 먼저 확인해야 하는 이유는 무엇일까? (답: 3·4절)",
    "API server readiness가 통과해도 사용자 요청이 실패할 수 있는 이유를 경로로 설명해 보자. (답: 4·5절)",
    "CKA 30% Troubleshooting을 12시간 읽기로 끝내지 않는다면 어떤 증거를 남겨야 할까? (답: 6절)",
  ],
};

/** 이 글이 실제로 그리는 절만 남기고 번호를 다시 매긴다. 글 머리 큰 그림 감사도 이 목록을 절 순서로 읽는다. */
const requestPracticeSectionIds = new Set(["overview", "case", "picture", "mechanism", "source", "comparison", "limits"]);
export const kubernetesRequestPracticeData: CloudCertificationArticleData = {
  ...kubernetesRequestPathAndCkaData,
  sections: kubernetesRequestPathAndCkaData.sections
    .filter((section) => requestPracticeSectionIds.has(section.id))
    .map((section, index) => ({
      ...section,
      title: section.title.replace(/^\d+\./, `${index + 1}.`),
    })),
};
