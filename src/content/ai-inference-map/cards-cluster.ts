import type { MapCard } from "./types.ts";

/**
 * 칸: 클러스터 배치. 서버를 어느 노드에 띄우고 요청을 어느 복제본으로 보낼지 정하는 자리입니다.
 * 카드가 많아 다섯 부분(layers.ts의 parts)으로 나눕니다. 파일 안 순서도 부분 순서를 따르고, 부분마다 첫 카드는 실무입니다.
 * 근거: /cs/gpu/kubernetes-vs-slurm-gpu-scheduling, /cs/ai/llm-gateway-and-model-routing,
 *       /cs/ai/onprem-k8s-inference-platform, /cs/ai/disaggregated-prefill-decode-serving,
 *       /cs/ai/inference-failure-absorption, /cs/ai/region-agnostic-inference-routing,
 *       /cs/ai/rate-limiting-and-reliability-patterns, /cs/ai/llm-serving-ops, /cs/ai/own-vs-rent-inference-capacity.
 */
export const CLUSTER_CARDS: readonly MapCard[] = [
  // ── 라우팅·게이트웨이 ──
  {
    id: "replica-routing",
    layer: "cluster",
    part: "routing",
    kind: "실무",
    concept: "복제본 라우팅",
    question: "요청은 여러 복제본 가운데 어디로 갈까?",
    aliases: ["추론 라우팅은 무엇을 기준으로 고를까?", "prefix-aware routing은 뭐야?", "캐시가 있는 복제본이 늘 빠를까?", "같은 모델 복제본 여러 개 중 어디로 보낼지 무엇을 보고 정하나?", "묶음 안에서 서버 한 대는 어떤 계산으로 뽑히나?", "부하 분산기는 추론 서버가 바쁜지 어떻게 아나?"],
    prereq: ["prefix-cache"],
    deeper: [
      { label: "LLM gateway와 모델 라우팅", href: "/cs/ai/llm-gateway-and-model-routing" },
      { label: "온프레미스 Kubernetes 추론 플랫폼", href: "/cs/ai/onprem-k8s-inference-platform" },
      { label: "Prefill·decode 분리 서빙", href: "/cs/ai/disaggregated-prefill-decode-serving" },
    ],
    tiers: {
      basic: {
        text: "앞단 라우터가 복제본의 상태를 보고 고릅니다. 같은 앞부분을 이미 계산해 둔 복제본으로 보내면 프리픽스 캐시를 재사용하지만, 그 복제본의 줄이 길면 새로 계산하는 쪽이 더 빠를 수 있습니다.",
      },
      easy: {
        text: "보통의 순환 분배나 최소 요청 분배는 모델 서버 안에 몇 건이 밀려 있고 캐시 자리가 얼마나 남았는지 보지 못합니다. 그래서 모델 서버가 내보내는 대기 요청 수와 KV 캐시 사용률 같은 지표를 읽는 선택기를 요청 경로에 둡니다. 한가할 때는 점수가 비슷해 어디로 가도 차이가 작습니다.",
      },
      deep: {
        text: "작은 예로, A는 두 자리를 재사용하지만 3ms를 기다려 5ms에 준비되고, B는 네 자리를 새로 계산해도 0.5ms만 기다려 4.5ms에 준비됩니다(위치당 1ms 가정). 그래서 캐시 적중만이 아니라 대기열 길이도 함께 점수에 넣습니다.",
        figure: {
          kind: "compare",
          caption: "후보 두 곳의 준비 시각 (가정)",
          columns: [
            { title: "A: 캐시 있음", tone: "warn", items: ["재사용 2자리", "대기 3ms", "5ms에 준비"] },
            { title: "B: 캐시 없음", tone: "accent", items: ["새로 계산 4자리", "대기 0.5ms", "4.5ms에 준비"] },
          ],
        },
      },
    },
  },
  {
    id: "prefix-skew",
    layer: "cluster",
    part: "routing",
    kind: "실무",
    concept: "캐시 친화 라우팅의 쏠림",
    question: "프리픽스 캐시가 있는 복제본으로만 보냈더니 한 복제본에 요청이 몰린다. 왜인가?",
    aliases: ["앞부분 캐시가 있는 서버로만 보내면 왜 한 서버에 요청이 몰리나?", "캐시 인지 라우팅은 무조건 1순위인가?"],
    prereq: ["replica-routing", "prefix-cache"],
    deeper: [
      { label: "온프레미스 Kubernetes 추론 플랫폼", href: "/cs/ai/onprem-k8s-inference-platform#two-level-scheduling" },
      { label: "Prefix caching과 RadixAttention", href: "/cs/ai/prefix-caching-radix-attention" },
    ],
    tiers: {
      basic: {
        text: "캐시가 생긴 복제본이 같은 앞부분을 가진 다음 요청도 끌어가는 되먹임이라서입니다. 캐시 적중은 가장 먼저 따져 볼 후보로만 쓰고 대기열 길이와 함께 저울질해야, 줄이 긴 복제본을 피해 다른 복제본이 새로 계산하게 됩니다.",
      },
      deep: {
        text: "선택기가 보는 캐시는 대개 엔진의 실제 캐시가 아니라 자기가 보낸 요청으로 추정한 값입니다. 엔진이 블록을 내보낸 뒤에도 선택기는 적중을 기대할 수 있어 저울질의 근거가 흔들립니다. 추정 적중이 실제와 맞는지 엔진 쪽 캐시 지표와 대조합니다.",
      },
    },
  },
  {
    id: "config-verify",
    layer: "cluster",
    part: "routing",
    kind: "실무",
    concept: "설정 반영 확인",
    question: "라우팅 설정 상태는 '수락됨'인데 트래픽이 안 바뀌거나 요청이 실패한다. 어떻게 확인하나?",
    aliases: ["게이트웨이 규칙 상태는 수락됨인데 트래픽이 안 바뀐다. 어디부터 보나?", "설정 객체 상태가 수락됨인데 요청이 실패한다. 배포를 어떻게 검증하나?", "새 라우팅 규칙에 인증 정책을 붙이는 걸 잊었다. 성공 여부만 보는 점검으로 잡히나?", "여러 객체를 차례로 바꿔야 하는 라우팅 설정을 안전하게 배포하는 순서는?"],
    prereq: ["replica-routing"],
    deeper: [
      { label: "Kubernetes 컨트롤러: 차이만 메우는 루프", href: "/cs/cloud/kubernetes-controllers-reconcile-deployment-job" },
      { label: "온프레미스 Kubernetes 추론 플랫폼", href: "/cs/ai/onprem-k8s-inference-platform" },
    ],
    tiers: {
      basic: {
        text: "상태 표시는 컨트롤러가 객체를 읽었다는 뜻일 뿐, 프록시에 반영돼 요청이 그 길로 간다는 증거가 아닙니다. 바꾼 뒤에는 실제 요청을 보내 도착한 복제본과 응답 코드를 보고, 인증 없는 요청이 거절되는지처럼 안 되어야 하는 것도 함께 확인합니다.",
      },
      deep: {
        text: "선언형 설정은 필드 하나가 빠져도 오류 없이 그 기능만 꺼질 수 있습니다. 여러 객체를 바꿀 때는 인증 정책처럼 의존되는 것을 먼저 적용하고, 경로 연결은 그 뒤, 사용자가 쓰는 주소 전환은 실제 요청 검증이 끝난 뒤 마지막에 합니다. 순서가 반대면 잠깐이라도 인증 없는 경로가 열립니다.",
        figure: {
          kind: "flow",
          caption: "열쇠 먼저, 문은 나중",
          steps: [
            { label: "인증 정책", note: "의존되는 객체부터", tone: "store" },
            { label: "경로 연결", note: "새 경로는 아직 내부용" },
            { label: "실제 요청 검증", note: "되어야 할 것 + 안 되어야 할 것", tone: "warn" },
            { label: "주소 전환", note: "검증 뒤 마지막에", tone: "accent" },
          ],
        },
      },
    },
  },
  {
    id: "internal-gateway",
    layer: "cluster",
    part: "routing",
    kind: "원리",
    concept: "안쪽 게이트웨이와 목적지 헤더",
    question: "안쪽 게이트웨이를 밖에 노출하거나, 클라이언트가 '이 복제본으로 보내라'는 헤더를 직접 넣으면 무슨 일이 생기나?",
    aliases: ["내부 게이트웨이를 외부에 노출하면 안 되는 이유는?", "서버 안쪽 게이트웨이를 밖에 노출하면 무엇이 뚫리나?"],
    prereq: ["three-schedulers"],
    deeper: [
      { label: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다", href: "/cs/ai/region-agnostic-inference-routing#six-choices" },
      { label: "LLM gateway와 모델 라우팅", href: "/cs/ai/llm-gateway-and-model-routing" },
    ],
    tiers: {
      basic: {
        text: "안쪽 층은 바깥 층이 인증과 한도 확인을 끝냈다고 가정하므로, 바로 노출하면 그 확인을 건너뛴 요청이 들어옵니다. 목적지를 적는 헤더는 선택기가 채우는 출력이라, 바깥에서 들어온 같은 이름의 값은 받기 전에 지웁니다.",
      },
    },
  },
  {
    id: "three-schedulers",
    layer: "cluster",
    part: "routing",
    kind: "원리",
    concept: "세 층의 스케줄러",
    question: "Slurm·K8s, 추론 라우터, vLLM 스케줄러는 무엇이 다를까?",
    aliases: ["Slurm과 K8s 추론 라우팅과 vLLM 스케줄러는 뭐가 달라?", "스케줄러가 왜 여러 개야?", "라우터와 vLLM 스케줄러는 같은 일을 해?", "쿠버네티스는 요청을 어느 GPU 서버로 보낼지 정하나?", "배치를 정하는 컨트롤러가 죽으면 요청도 멈추나?", "추론 플랫폼에서 관리하는 쪽과 요청을 나르는 쪽은 어떻게 다른가?"],
    prereq: ["continuous-batching", "k8s-vs-slurm"],
    deeper: [
      { label: "Kubernetes와 Slurm", href: "/cs/gpu/kubernetes-vs-slurm-gpu-scheduling" },
      { label: "LLM gateway와 모델 라우팅", href: "/cs/ai/llm-gateway-and-model-routing" },
      { label: "vLLM Scheduler", href: "/cs/ai/vllm-scheduler" },
      { label: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다", href: "/cs/ai/region-agnostic-inference-routing#two-paths" },
    ],
    tiers: {
      basic: {
        text: "맡는 단위와 시간 규모가 다릅니다. Slurm·K8s는 작업이나 Pod를 어느 노드·GPU에 둘지, 추론 라우터는 요청 하나를 어느 복제본으로 보낼지, vLLM 스케줄러는 복제본 하나 안에서 스텝마다 어떤 요청을 몇 토큰 계산할지 정합니다.",
      },
      deep: {
        text: "Kubernetes는 Pod를 노드에 두고 서비스 주소를 관리할 뿐 요청 하나하나를 고르지 않습니다. 요청은 게이트웨이와 선택기를 지나고, 배치를 정하는 컨트롤러는 그 길에 설정을 밀어 넣기만 합니다. 그래서 컨트롤러가 죽어도 마지막 설정으로 요청은 계속 흐릅니다. 다만 잔액·한도처럼 낡은 값으로 버티면 손해가 쌓이는 상태는 따로 장애 정책을 둡니다.",
      },
      zoom: {
        text: "요청 하나가 GPU에 닿기 전에 세 번의 선택을 지납니다. 위의 선택은 드물게 바뀌고(서버를 띄울 때), 아래로 갈수록 자주 바뀝니다(요청마다, 스텝마다).",
        figure: {
          kind: "flow",
          caption: "바깥에서 안으로 세 번 고르기",
          steps: [
            { label: "Slurm·K8s", note: "서버를 어느 노드·GPU에 띄울까", tone: "base" },
            { label: "추론 라우터", note: "이 요청을 어느 복제본으로", tone: "accent" },
            { label: "vLLM 스케줄러", note: "이번 스텝에 어떤 요청을 몇 토큰", tone: "store" },
          ],
          links: ["복제본이 뜬 뒤", "복제본 안에서"],
        },
      },
    },
  },
  {
    id: "pd-disagg",
    layer: "cluster",
    part: "routing",
    kind: "원리",
    concept: "prefill·decode 분리",
    question: "prefill과 decode를 다른 GPU에 두면 무엇이 새로 생길까?",
    aliases: ["분리 서빙은 왜 해?", "disaggregated serving에서 KV는 어떻게 옮겨?", "GPU 사이 전용망은 언제 필요해지나?"],
    prereq: ["prefill-decode", "kv-size"],
    deeper: [
      { label: "Prefill·decode 분리 서빙", href: "/cs/ai/disaggregated-prefill-decode-serving" },
      { label: "Prefill과 decode의 간섭", href: "/cs/ai/prefill-decode-phase-dynamics" },
    ],
    tiers: {
      basic: {
        text: "두 단계가 같은 GPU에서 서로 방해하지 않게 나눌 수 있지만, prefill 쪽이 만든 KV 캐시를 decode 쪽으로 보내는 전송이 새로 생깁니다. 이 전송이 첫 토큰 전에 끝나야 하므로 링크 속도가 TTFT에 들어갑니다.",
        figure: {
          kind: "flow",
          caption: "분리하면 생기는 한 칸",
          steps: [
            { label: "prefill GPU", note: "질문을 계산해 KV 생성" },
            { label: "KV 전송", note: "링크 속도에 묶임", tone: "warn" },
            { label: "decode GPU", note: "받은 KV로 토큰 생성", tone: "accent" },
          ],
          links: ["층별 또는 한꺼번에", "도착 후 시작"],
        },
      },
    },
  },
  // ── 오토스케일·용량 ──
  {
    id: "autoscale-signal",
    layer: "cluster",
    part: "scale",
    kind: "실무",
    concept: "오토스케일 신호",
    question: "추론 서버를 오토스케일할 때 무엇을 신호로 삼나?",
    aliases: ["오토스케일 신호로 CPU·메모리를 쓰면 안 되는 이유는?", "HPA를 추론 서버에 그대로 걸어도 되나?"],
    prereq: ["max-num-seqs"],
    deeper: [
      { label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops" },
      { label: "Kubernetes 운영: rollout·PDB·drain·HPA", href: "/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa" },
    ],
    tiers: {
      basic: {
        text: "CPU·메모리 평균은 GPU에서 도는 생성 부하를 잘 보여 주지 못합니다. 대기 중인 요청 수와 대기 시간, KV 캐시 사용률, 거절 수처럼 포화를 먼저 드러내는 엔진 지표를 씁니다.",
      },
      deep: {
        text: "HPA는 준비(Ready)된 Pod의 지표 평균을 목표값으로 나눠 올림하고, 축소는 일정 창의 최댓값으로 늦춥니다. 대기열 같은 외부 지표를 넣어도 이 계산 틀은 같으므로, 목표값은 Pod 하나가 SLO를 지키며 감당하는 대기 수로 정합니다.",
      },
    },
  },
  {
    id: "n-minus-one",
    layer: "cluster",
    part: "scale",
    kind: "실무",
    concept: "한 대 빠진 용량",
    question: "노드 두 대짜리 클러스터에서 실제로 약속할 수 있는 용량은 얼마인가?",
    aliases: ["노드 두 대짜리 클러스터의 판매 가능 용량은 얼마로 잡나?", "웜 복제본 하나면 이중화인가?"],
    prereq: ["autoscale-signal"],
    deeper: [{ label: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다", href: "/cs/ai/inference-failure-absorption#fleet-size" }],
    tiers: {
      basic: {
        text: "전체 처리량이 아니라 한 대가 빠진 상태에서 SLO를 지키는 부하입니다. 두 대면 그 값은 절반입니다. 각 대를 60%로 돌리다 한 대를 잃으면 남은 한 대가 120%를 받아 넘치지만, 여덟 대면 남은 대가 약 68.6%를 받아 거의 표가 나지 않습니다.",
        figure: {
          kind: "compare",
          caption: "각 대 60%로 돌리다 한 대를 잃으면",
          columns: [
            { title: "2대", tone: "warn", items: ["남은 1대가 120%", "넘침"] },
            { title: "8대", tone: "accent", items: ["남은 7대가 약 68.6%", "버팀"] },
          ],
        },
      },
    },
  },
  {
    id: "scale-lag",
    layer: "cluster",
    part: "scale",
    kind: "원리",
    concept: "늘리는 데 걸리는 시간",
    question: "오토스케일이 갑자기 몰린 부하를 못 따라가는 구간은 어디이고, 큰 모델은 왜 0대까지 줄이지 않나?",
    aliases: ["큰 모델은 왜 0대까지 줄이지 않나?", "콜드 스타트에서 시간은 어디에 드나?"],
    prereq: ["autoscale-signal", "memory-preallocation"],
    deeper: [
      { label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops" },
      { label: "온프레미스 Kubernetes 추론 플랫폼", href: "/cs/ai/onprem-k8s-inference-platform#fixed-pool" },
    ],
    tiers: {
      basic: {
        text: "늘리겠다는 결정은 빠르지만 새 복제본이 요청을 받기까지 노드 확보, 가중치 적재, 예열이 걸립니다. 몰림이 이 준비 시간보다 짧으면 늘린 복제본은 몰림이 끝난 뒤에 준비됩니다. 그래서 큰 모델은 최소 복제본을 남기고 가중치를 노드에 미리 내려 둡니다.",
        figure: {
          kind: "flow",
          caption: "늘리기로 한 뒤 요청을 받기까지",
          steps: [
            { label: "늘리기 결정", note: "지표를 보고 바로" },
            { label: "노드·GPU 확보", note: "빈 자리가 있어야" },
            { label: "가중치 적재", note: "모델 크기에 비례", tone: "warn" },
            { label: "예열 후 준비", note: "그제야 요청을 받음", tone: "accent" },
          ],
        },
      },
    },
  },
  {
    id: "replica-owners",
    layer: "cluster",
    part: "scale",
    kind: "원리",
    concept: "복제본 수의 주인",
    question: "복제본 수를 여러 제어기가 함께 건드리면 무슨 일이 생기나?",
    aliases: ["레플리카 수를 여러 제어기가 건드리면 무슨 일이 생기나?", "GitOps로 배포한 Deployment에 HPA를 걸었더니 복제본 수가 오르내린다"],
    prereq: ["autoscale-signal"],
    deeper: [
      { label: "Kubernetes 컨트롤러: 차이만 메우는 루프", href: "/cs/cloud/kubernetes-controllers-reconcile-deployment-job" },
      { label: "Kubernetes 운영: rollout·PDB·drain·HPA", href: "/cs/cloud/kubernetes-rollout-termination-pdb-drain-hpa" },
    ],
    tiers: {
      basic: {
        text: "서로의 결정을 되돌리며 복제본 수가 오르내립니다. 필드마다 주인을 하나로 정합니다. 예를 들어 최소·최대 범위는 느린 배치 계획이, 범위 안의 실제 수는 빠른 오토스케일러가 정합니다.",
      },
      deep: {
        text: "흔한 예가 매니페스트에 replicas를 적어 둔 Deployment에 HPA를 거는 경우입니다. 다시 적용하거나 동기화할 때마다 적힌 값으로 돌아가므로, Kubernetes 문서는 HPA를 켠 뒤 매니페스트에서 spec.replicas를 빼라고 권합니다.",
        source: { label: "Kubernetes 문서: Horizontal Pod Autoscaling", href: "https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/#migrating-deployments-and-statefulsets-to-horizontal-autoscaling" },
      },
    },
  },
  {
    id: "gpu-fragmentation",
    layer: "cluster",
    part: "scale",
    kind: "실무",
    concept: "GPU 조각남",
    question: "빈 GPU가 16장인데 왜 8장짜리가 안 들어가나요?",
    aliases: ["GPU가 남는데 파드가 Pending이야", "8 GPU 파드가 자리가 없다고 하는 이유는?", "GPU 노드를 꽉 채워 배치하려면 스케줄러를 어떻게 바꾸나?", "줄일 때 어느 파드가 먼저 지워지나?"],
    prereq: ["k8s-vs-slurm"],
    deeper: [
      { label: "GPU 조각남: 합계가 아니라 노드마다 들어맞아야 합니다", href: "/cs/gpu/gpu-fragmentation-bin-packing-and-scale-in#why-fragments" },
      { label: "꽉 채우기 점수 설정", href: "/cs/gpu/gpu-fragmentation-bin-packing-and-scale-in#bin-packing-scoring" },
      { label: "줄일 때 삭제 순서", href: "/cs/gpu/gpu-fragmentation-bin-packing-and-scale-in#scale-in-order" },
    ],
    tiers: {
      basic: {
        text: "파드 하나는 노드 하나 안에서만 돌기 때문에 빈 GPU 합계가 아니라 노드마다 따로 들어맞아야 합니다. 스케줄러의 기본 점수(LeastAllocated)는 덜 쓴 노드를 고르므로 작은 파드가 노드마다 퍼져 8장짜리 자리가 사라집니다.",
      },
      easy: {
        text: "노드 4대(노드당 8장)에 2장짜리 파드 8개를 한가한 노드 순으로 올리면 노드마다 4장씩 비어 합계는 16장인데 8장 파드는 Pending입니다. 모아 채우면 노드 두 대가 8장씩 차고 빈 노드 둘이 남지만, 찬 노드 하나가 죽으면 파드 4개를 한꺼번에 잃습니다.",
      },
      deep: {
        text: "NodeResourcesFit 점수를 MostAllocated나 RequestedToCapacityRatio로 바꾸되, resources 목록에 GPU 이름과 가중치를 적어야 합니다. 줄일 때는 ReplicaSet이 가장 꽉 찬 노드의 파드부터 지워 모아 둔 노드를 다시 헐 수 있어, 줄이기 직전에 pod-deletion-cost를 매깁니다. 이 값은 최선 노력이고 이미 흩어진 배치는 고치지 못합니다.",
      },
    },
  },
  {
    id: "multi-cluster-dispatch",
    layer: "cluster",
    part: "scale",
    kind: "실무",
    concept: "클러스터가 둘일 때 Job 보내기",
    question: "클러스터가 둘이면 Job을 어디에 내나요?",
    aliases: ["MultiKueue는 Job을 어느 클러스터로 보내나?", "GPU 클러스터가 여러 개일 때 대기열을 하나로 쓸 수 있나?", "먼저 수락한 클러스터가 이긴다는 게 무슨 뜻이야?"],
    prereq: ["shared-pool", "k8s-vs-slurm"],
    deeper: [
      { label: "멀티 클러스터 GPU 대기열: 여섯 걸음 여정", href: "/cs/gpu/multi-cluster-gpu-queues#trace" },
      { label: "dispatcher 방식과 지연", href: "/cs/gpu/multi-cluster-gpu-queues#modes" },
      { label: "보내기 전에 데이터 위치", href: "/cs/gpu/multi-cluster-gpu-queues#data" },
    ],
    tiers: {
      basic: {
        text: "MultiKueue에서는 관리 클러스터에 Job을 한 번 내면, 할당량을 예약한 뒤 여러 작업 클러스터에 Workload 복사본을 보내고 먼저 수락한 곳이 이깁니다. 이긴 곳에서만 Job이 만들어져 GPU는 한 곳에서만 쓰이고 나머지 복사본은 지워집니다.",
      },
      easy: {
        text: "24장짜리 gang Job에 빈 GPU가 A 16장, B 28장, C 8장이라면, A를 골라 낸 사람은 3시간 뒤 8장이 더 빌 때까지 기다리지만 큐는 바로 받는 B에서 시작합니다. 다만 먼저 받은 곳이 가장 잘 맞는 곳은 아닙니다.",
      },
      deep: {
        text: "기본 AllAtOnce는 모든 작업 클러스터에 한꺼번에 복사해 복사본이 클러스터 수만큼 생깁니다. Incremental은 기본 3곳씩 지명하고 5분 안에 수락이 없으면 다음 묶음을 더해, 6곳 중 여섯 번째만 자리가 있으면 묶음 3은 5분, 묶음 1은 25분까지 늦어집니다. 큐는 데이터 위치를 보지 않아 옮기는 시간은 따로 따져야 합니다.",
      },
    },
  },
  // ── 장애 흡수 ──
  {
    id: "timeout-retry",
    layer: "cluster",
    part: "failure",
    kind: "실무",
    concept: "시간 제한 재시도의 중복 계산",
    question: "느려진 복제본을 요청별 시간 제한 뒤 재시도로 피하면 무슨 일이 생기나?",
    aliases: ["느린 서버를 요청별 시간 제한으로 피해 가면 안 되는 이유는?", "죽지는 않았는데 느려진 백엔드를 시도별 타임아웃 재시도로 피하면?"],
    prereq: ["replica-routing", "fast-reject"],
    deeper: [
      { label: "Rate limiting·backpressure·circuit breaker·failover", href: "/cs/ai/rate-limiting-and-reliability-patterns#retry-backoff" },
      { label: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다", href: "/cs/ai/inference-failure-absorption#saturation" },
    ],
    tiers: {
      basic: {
        text: "버린 시도가 원래 복제본에서 계속 생성되면 GPU를 두 번 씁니다. 취소가 엔진까지 전달되지 않는 한 재시도는 곧 중복 계산입니다. 그래서 느린 곳은 받기 전에 빨리 거절하게 하고, 위층은 그 거절을 보고 다른 곳으로 넘깁니다.",
      },
      deep: {
        text: "엔진은 보통 클라이언트 연결이 끊기면 그 요청을 중단합니다. 그런데 중간 프록시가 시간 제한으로 시도를 버려도 엔진 쪽 연결이 살아 있으면 그 요청은 최대 출력 길이까지 갑니다. 프록시의 시간 제한이 엔진 쪽 연결 종료로 이어지는지 직접 끊어 보며 확인합니다.",
      },
    },
  },
  {
    id: "retry-budget",
    layer: "cluster",
    part: "failure",
    kind: "실무",
    concept: "재시도 예산",
    question: "주 지역이 과부하일 때 예비 쪽으로 재시도만 걸어 두면 무슨 일이 생기나?",
    aliases: ["바쁨 응답에 대한 재시도에 상한이 없으면?", "retry budget은 무엇을 제한하나?"],
    prereq: ["timeout-retry"],
    deeper: [
      { label: "Rate limiting·backpressure·circuit breaker·failover", href: "/cs/ai/rate-limiting-and-reliability-patterns#graceful-degradation-and-failover" },
      { label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops#litellm-gateway" },
    ],
    tiers: {
      basic: {
        text: "거절된 요청 전부가 예비 쪽으로 몰려 예비까지 무너집니다. 재시도 총량을 진행 중 요청의 일정 비율로 묶는 재시도 예산을 두고, 예비 쪽도 자기 대기열 한도로 스스로 거절해야 장애가 옮겨 가지 않습니다.",
      },
      deep: {
        text: "Envoy의 재시도 예산은 동시에 진행 중인 재시도 수를 활성 요청 수에 대한 비율로 제한합니다. 비율 기본값은 20%이고 최소 동시 재시도 기본값은 3입니다. 비율이라서 부하가 늘어도 재시도가 원래 요청보다 커지지 않습니다.",
        source: { label: "Envoy 문서: CircuitBreakers.Thresholds.RetryBudget", href: "https://www.envoyproxy.io/docs/envoy/latest/api-v3/config/cluster/v3/circuit_breaker.proto" },
      },
    },
  },
  {
    id: "stream-idle",
    layer: "cluster",
    part: "failure",
    kind: "실무",
    concept: "스트리밍 유휴 제한",
    question: "모델이 오래 생각하느라 토큰이 안 나오는 동안 스트리밍 연결이 끊긴다. 어디를 의심하나?",
    aliases: ["추론 모델의 긴 생각 구간에서 연결이 끊긴다", "SSE 연결이 중간에 끊기는 이유는?"],
    prereq: ["autoregressive"],
    deeper: [{ label: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다", href: "/cs/ai/region-agnostic-inference-routing#commit-point" }],
    tiers: {
      basic: {
        text: "중간 로드밸런서나 프록시의 시간 제한입니다. 아무것도 오가지 않는 시간을 재는 유휴 제한이면 게이트웨이가 빈 구간에 SSE 주석을 주기적으로 보내 넘길 수 있지만, 요청 전체 시간 제한은 그것으로 풀리지 않아 따로 늘려야 합니다.",
      },
    },
  },
  {
    id: "retry-layers",
    layer: "cluster",
    part: "failure",
    kind: "원리",
    concept: "겹친 재시도",
    question: "재시도를 여러 층이 각자 걸면 무엇이 늘고, 무엇을 함께 넘겨야 하나?",
    aliases: ["재시도를 두 겹으로 걸면?", "재시도를 여러 계층이 각자 하면 무엇을 함께 넘겨야 하나?"],
    prereq: ["retry-budget"],
    deeper: [
      { label: "LLM gateway와 모델 라우팅", href: "/cs/ai/llm-gateway-and-model-routing" },
      { label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops#litellm-gateway" },
    ],
    tiers: {
      basic: {
        text: "층마다 최대 세 번 시도하게 두 겹을 걸면 마지막 서버는 최악에 아홉 번 받습니다. 그래서 전체 마감 시각, 남은 시도 횟수, 이미 거친 목적지를 다음 층에 함께 넘기고, 마감을 넘긴 시도는 하지 않습니다. 바깥에서 들어온 같은 값은 믿지 않고 입구에서 새로 정합니다.",
      },
    },
  },
  {
    id: "gpu-failure-triage",
    layer: "cluster",
    part: "failure",
    kind: "실무",
    concept: "GPU 고장 분류와 빠른 격리",
    question: "GPU가 죽으면 돌던 일은 어떻게 되나요?",
    aliases: ["학습 중 GPU 한 장이 사라지면 누가 무엇을 하나?", "Xid 번호는 무엇을 알려 주나?", "의심 노드를 원인 확인 전에 먼저 빼도 되나?"],
    prereq: ["k8s-vs-slurm"],
    deeper: [
      { label: "고장은 얼마나 눈에 띄느냐로 세 부류입니다", href: "/cs/gpu/gpu-node-failure-triage-and-ettr#failure-classes" },
      { label: "원인을 찾기 전에 먼저 격리합니다", href: "/cs/gpu/gpu-node-failure-triage-and-ettr#fast-isolation" },
    ],
    tiers: {
      basic: {
        text: "고장은 눈에 띄는 정도로 셋입니다. 오류 번호(Xid)를 남기는 명시적 고장, 오류 없이 모두가 기다리는 멈춤, 작업은 도는데 값이 틀리는 조용한 고장입니다. 큰 학습은 정확한 원인보다 의심 노드를 먼저 빼고 예비 노드로 이어 가는 쪽을 앞세웁니다.",
      },
      easy: {
        text: "노드 16대(128장) 중 7번 노드가 Xid 79(GPU가 버스에서 떨어짐)를 남기면 작업이 멈추고 나머지 127장이 놉니다. Xid 79는 조건 없이 노드를 비우는 번호라, 감시기가 이 표를 규칙으로 옮기면 사람 없이 노드를 빼고 다시 시작합니다. 복제본이 독립인 추론은 요청을 다른 복제본으로 돌립니다.",
      },
      deep: {
        text: "격리는 값싼 방법부터 올라가고, ByteDance 보고에서 상시 점검에 걸린 즉시 축출이 고장의 32.52%, 단순 재시도가 22.70%, 코드 되돌리기가 9.20%를 풀었습니다. 멈춤은 호출 스택을 묶어 소수 묶음의 노드를 의심하고, 끝내 모르면 16대를 4×4로 두 번 묶어 8번 시험으로 1대를 찾습니다. 대가는 멀쩡한 노드를 놀리는 과잉 축출이라 예비가 있어야 성립합니다.",
      },
    },
  },
  {
    id: "ettr",
    layer: "cluster",
    part: "failure",
    kind: "원리",
    concept: "ETTR",
    question: "GPU가 늘면 고장은 얼마나 잦아지고, 그 비용은 무엇이 정하나요?",
    aliases: ["ETTR은 무엇이야?", "큰 학습 작업은 몇 시간마다 끊기나?", "체크포인트 주기는 고장 비용에 어떻게 들어가나?"],
    prereq: ["gpu-failure-triage"],
    deeper: [
      { label: "ETTR로 읽기: GPU가 늘면 고장 간격이 줄고", href: "/cs/gpu/gpu-node-failure-triage-and-ettr#ettr-and-history" },
    ],
    tiers: {
      basic: {
        text: "ETTR은 작업이 쓸 수 있던 시계 시간 가운데 실제로 진도가 나간 비율입니다. 평균 고장 간격(MTTF)은 GPU 수에 반비례하고, 고장 한 번에 마지막 체크포인트 이후와 재시작 시간이 사라지므로 ETTR은 대략 MTTF ÷ (MTTF + 손실)입니다.",
      },
      easy: {
        text: "노드 1,000대에 하루 6.5건 고장(논문의 외삽에 맞춘 값)이면 GPU 16,384장(노드 2,048대)은 약 1.8시간마다 끊깁니다. 손실이 재시작 15분에 체크포인트 주기 60분의 반이면 0.75시간이라 ETTR 약 0.71이고, 재시작 5분에 주기 10분이면 0.167시간이라 약 0.92입니다.",
      },
      deep: {
        text: "같은 빠른 설정도 GPU가 131,072장이면 평균 간격이 0.23시간이라 ETTR이 약 0.58로 떨어져, 복구를 줄이는 것만으로는 한계가 옵니다. 손실은 고장 난 작업만이 아니라 다시 들어오며 밀려난 작업에서도 나와, Meta 분석에서 goodput 손실의 16%가 그쪽이었습니다. 그래서 같은 노드가 반복하는 고장은 이력으로 미리 뺍니다.",
      },
    },
  },
  // ── GPU 나눠 쓰기·격리 ──
  {
    id: "k8s-vs-slurm",
    layer: "cluster",
    part: "tenancy",
    kind: "실무",
    concept: "Kubernetes와 Slurm",
    question: "추론 API와 학습 작업을 띄울 때 Kubernetes와 Slurm 중 무엇을 먼저 검토할까?",
    aliases: ["Kubernetes와 Slurm은 각각 어떤 GPU 작업에 맞을까?", "추론 서버는 K8s, 학습은 Slurm이야?", "gang scheduling은 왜 필요해?", "Slurm allocation은 무엇이야?"],
    prereq: [],
    deeper: [{ label: "Kubernetes와 Slurm: GPU 작업을 어디에 맡길까", href: "/cs/gpu/kubernetes-vs-slurm-gpu-scheduling" }],
    tiers: {
      basic: {
        text: "끝나는 병렬 작업인지, 계속 떠 있는 서비스인지로 고릅니다. 여러 노드가 함께 시작해야 하는 대규모 학습은 Slurm의 자원 할당·대기열·공동 시작이 중심이고, 복제본이 계속 요청을 받는 추론 API는 Kubernetes의 자동 복구·점진 배포가 중심입니다.",
      },
      easy: {
        text: "16노드 클러스터에 8노드를 한꺼번에 요구하는 학습 작업 네 개가 오면 두 개가 돌고 두 개는 기다립니다. 공평하게 두 대씩 흩어 주면 어느 작업도 여덟 대를 못 채워 아무것도 시작하지 못할 수 있습니다. 묶음을 통째로 주는 공동 시작이 필요한 이유입니다.",
        figure: {
          kind: "compare",
          caption: "16노드, 8노드 작업 네 개 (가정)",
          columns: [
            { title: "묶음으로 할당", tone: "accent", items: ["A·B 실행", "C·D 대기"] },
            { title: "두 대씩 흩어 줌", tone: "warn", items: ["넷 다 8대를 못 채움", "8대가 잡힌 채 대기"] },
          ],
        },
      },
      deep: {
        text: "Kubernetes의 GPU Operator는 driver·device plugin 같은 노드 준비 상태를 관리하지만, 어떤 8노드를 함께 받을지와 우선순위는 정하지 않습니다. 둘을 같이 쓰면 같은 GPU를 두 control plane이 각각 빈 자원으로 보고 이중 예약하지 않도록 최종 소유자를 하나로 정합니다.",
      },
    },
  },
  {
    id: "gpu-slot-oom",
    layer: "cluster",
    part: "tenancy",
    kind: "실무",
    concept: "시분할 GPU 칸과 메모리",
    question: "Kubernetes가 'GPU 한 칸 비었다'고 했는데 새 Pod가 메모리 부족으로 죽는다. 왜인가?",
    aliases: ["쿠버네티스가 GPU 한 칸 비었다는데 새 파드가 OOM으로 죽는다", "time-slicing으로 GPU를 나누면 메모리도 나뉘나?"],
    prereq: ["k8s-vs-slurm", "memory-preallocation"],
    deeper: [{ label: "추론 비용과 용량은 측정한 처리량에서 함께 계산합니다", href: "/cs/ai/inference-cost-and-capacity-planning" }],
    tiers: {
      basic: {
        text: "시분할로 GPU 한 장을 여러 칸으로 알리면 스케줄러는 칸 수만 셉니다. 칸 사이에 메모리 격리가 없어 먼저 뜬 Pod가 메모리를 많이 잡았으면 새 Pod는 칸을 받고도 올라가지 못합니다.",
      },
      deep: {
        text: "메모리까지 나눠야 하면 MIG처럼 하드웨어로 자르는 방식을 쓰거나, 같은 GPU에 올라가는 엔진마다 쓸 메모리 비율을 정해 합이 넘지 않게 맞춥니다. 시분할은 시간을 나눌 뿐이라 서로의 지연도 침범합니다.",
      },
    },
  },
  {
    id: "shared-pool",
    layer: "cluster",
    part: "tenancy",
    kind: "원리",
    concept: "고정 총량 나눠 쓰기",
    question: "대화형 서빙과 배치 작업이 같은 GPU 묶음을 나눠 쓰면 누가 양보하나?",
    aliases: ["서비스별 GPU 보장분과 빌려주기·회수는 어떻게 동작하나?", "서빙 복제본을 빌린 할당량 위에 올려도 되나?", "총량이 고정이면 오토스케일은 무엇이 되나?"],
    prereq: ["k8s-vs-slurm", "scale-lag"],
    deeper: [
      { label: "온프레미스 Kubernetes 추론 플랫폼", href: "/cs/ai/onprem-k8s-inference-platform#fixed-pool" },
      { label: "배치 차선과 공유 풀: 보장분·빌린 몫·회수", href: "/cs/ai/batch-inference-lane-and-shared-pool#shared-pool" },
    ],
    tiers: {
      basic: {
        text: "GPU 총량이 고정이면 한쪽을 늘리는 일은 다른 쪽에서 뺏는 일입니다. 보통 대화형에 바닥 용량을 보장하고, 남는 자리를 배치 작업이 낮은 우선순위로 쓰다가 대화형이 늘면 물러납니다. 쫓겨난 쪽은 다시 뜰 때 가중치 적재와 예열을 다시 거칩니다.",
      },
      deep: {
        text: "Kueue에서는 같은 cohort에 묶인 ClusterQueue끼리 쓰지 않는 할당량을 빌려 쓰고, 빌린 쪽은 원래 주인이 필요해지면 선점으로 회수될 수 있습니다. 그래서 언제든 회수될 수 있는 빌린 할당량에는 지연을 약속한 서빙 복제본을 올리지 않고 중단돼도 되는 작업만 올립니다. 엔진 안의 KV 선점과는 다른 층의 선점입니다.",
        source: { label: "Kueue 문서: Cluster Queue", href: "https://kueue.sigs.k8s.io/docs/concepts/cluster_queue/" },
      },
    },
  },
  {
    id: "isolation-entry",
    layer: "cluster",
    part: "tenancy",
    kind: "원리",
    concept: "입구로 하는 격리",
    question: "특정 지역 밖으로 나가면 안 되는 요청은 라우팅 규칙으로 막나, 입구를 나눠 막나?",
    aliases: ["데이터 지역 제한을 라우팅 규칙으로 구현하면 왜 위험한가?", "규제 대상 요청이 다른 지역으로 새지 않게 하려면?", "필터의 실패 시 통과와 실패 시 차단은 무엇을 기준으로 고르나?"],
    prereq: ["internal-gateway"],
    deeper: [{ label: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다", href: "/cs/ai/region-agnostic-inference-routing#order-matters" }],
    tiers: {
      basic: {
        text: "입구를 나눕니다. 규칙은 허용 목록이라 새 조건을 한쪽에 빠뜨리면 일반 규칙으로 떨어져 밖으로 샙니다. 입구를 따로 두고 그 뒤에 허용된 목적지만 연결하면, 빠뜨렸을 때 새는 대신 목적지 없음으로 실패합니다.",
      },
      deep: {
        text: "안전 조건은 빠뜨리거나 죽었을 때 어느 쪽으로 실패하는지로 고릅니다. 규제를 지키는 필터는 죽으면 막는 쪽(fail-closed), 우선순위나 편의만 붙이는 필터는 죽어도 통과시키는 쪽(fail-open)에 둡니다. 설계 문서의 값과 실제 배포된 값이 같은지도 따로 확인합니다.",
      },
    },
  },
  {
    id: "pool-mixing",
    layer: "cluster",
    part: "tenancy",
    kind: "원리",
    concept: "약속이 다른 요청 섞기",
    question: "지연 약속이 다른 요청을 한 복제본 묶음에 섞으면 무슨 일이 생기나?",
    aliases: ["등급이 다른 요청을 한 서버 묶음에 섞으면?"],
    prereq: ["replica-routing"],
    deeper: [
      { label: "온프레미스 Kubernetes 추론 플랫폼", href: "/cs/ai/onprem-k8s-inference-platform#group-replica" },
      { label: "Rate limiting·backpressure·circuit breaker·failover", href: "/cs/ai/rate-limiting-and-reliability-patterns#load-shedding-and-admission" },
    ],
    tiers: {
      basic: {
        text: "선택기가 꽉 찼다를 묶음 단위로 판단하면, 한쪽 요청이 몰릴 때 다른 쪽 요청까지 받지 못합니다. 약속이 다른 요청은 묶음을 나누고 묶음마다 포화를 따로 셉니다. 대가는 묶음마다 선택기가 늘고 프리픽스 캐시 재사용이 묶음별로 쪼개진다는 것입니다.",
      },
    },
  },
  {
    id: "batch-lane",
    layer: "cluster",
    part: "tenancy",
    kind: "원리",
    concept: "배치 차선",
    question: "지금 당장 답이 필요 없는 요청은 왜 더 싼가요?",
    aliases: ["배치 API는 왜 반값인가?", "마감이 느슨한 일감은 어떻게 처리하나?", "대화형이 쉬는 시간의 GPU는 어떻게 쓰나?", "배치 작업이 선점되면 얼마나 손해인가?"],
    prereq: ["shared-pool"],
    deeper: [
      { label: "배치 API가 약속하는 것", href: "/cs/ai/batch-inference-lane-and-shared-pool#contract" },
      { label: "빈 GPU-시간 셈", href: "/cs/ai/batch-inference-lane-and-shared-pool#lane-math" },
      { label: "마감과 시간대", href: "/cs/ai/batch-inference-lane-and-shared-pool#deadline" },
      { label: "선점 비용은 조각 크기가 정합니다", href: "/cs/ai/batch-inference-lane-and-shared-pool#preempt-cost" },
    ],
    tiers: {
      basic: {
        text: "응답 대신 파일과 마감 시각을 받기로 하면, 대화형이 첨두에 맞춰 둔 풀에서 비는 시간에 일감을 넣을 수 있습니다. 공개 배치 API 둘은 24시간 안에 끝낸다는 약속으로 표준 가격의 50%를 받습니다.",
      },
      easy: {
        text: "GPU 16장 풀에서 대화형이 낮 10시간은 12장, 나머지 14시간은 4장을 쓰면 하루 384 GPU-시간 중 176만 쓰고 208이 빕니다. 하루 2억 token 일감은 한 장이 초당 1,000 token을 낸다고 가정하면 55.6 GPU-시간이라 빈 시간의 3.7배 안에 들어가고, 전용으로 사면 3장입니다.",
      },
      deep: {
        text: "빈 시간은 밤에 몰려 있어 마감을 시간대로 셉니다. 밤 12장이면 4.6시간, 낮의 빈 4장만 쓰면 13.9시간이 걸립니다. 선점 비용은 조각 크기가 정해서, 배치 8장이 회수될 때 조각이 10분이면 하루 일감의 2.2%, 6시간이면 44%를 잃습니다(가중치 적재 4분 가정).",
      },
    },
  },
  // ── 사용량·비용 판단 ──
  {
    id: "stream-usage",
    layer: "cluster",
    part: "cost",
    kind: "실무",
    concept: "끊긴 스트림의 토큰 수",
    question: "스트리밍이 도중에 끊긴 요청의 토큰 수는 어디서 세나?",
    aliases: ["스트리밍 도중 끊긴 요청의 토큰 수는 어디서 알 수 있나?", "게이트웨이 로그를 과금 원천으로 삼으면 어떤 누락이 생기나?", "엔진이 강제로 죽으면 그때의 생성량은 어떻게 남기나?", "엔진의 집계 지표로 과금하면 안 되는 이유는?"],
    prereq: ["autoregressive"],
    deeper: [
      { label: "Rate limiting·backpressure·circuit breaker·failover", href: "/cs/ai/rate-limiting-and-reliability-patterns#token-reservation" },
      { label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops" },
    ],
    tiers: {
      basic: {
        text: "OpenAI 호환 스트림에서 사용량은 맨 끝 조각에 붙어 오므로, 끊기면 중간 게이트웨이는 그 조각을 받지 못합니다. 생성한 양을 확실히 아는 곳은 엔진뿐이라 엔진 쪽 요청별 기록을 원천으로, 게이트웨이 기록은 대조용으로 둡니다.",
        source: { label: "OpenAI API 문서: stream_options.include_usage", href: "https://developers.openai.com/api/reference/resources/chat" },
      },
      deep: {
        text: "엔진이 강제로 죽으면 그 순간에는 기록하지 못하니, 살아 있는 동안 일정 토큰마다 누적량을 프로세스 밖에 적어 두고 오래 소식이 없는 시도를 유실로 확정합니다. 이렇게 남긴 값은 실제보다 작거나 같은 하한입니다. 엔진 전체의 집계 지표는 요청별로 나뉘지 않아 이 대조에 쓰지 못합니다.",
      },
    },
  },
  {
    id: "request-vs-attempt",
    layer: "cluster",
    part: "cost",
    kind: "원리",
    concept: "요청과 시도의 장부",
    question: "재시도로 두 곳을 거친 요청은 청구 몇 번, 원가 몇 번으로 적나?",
    aliases: ["청구 건수와 GPU 사용 횟수를 왜 다른 표로 적나?", "재시도로 두 지역을 거친 요청은 몇 번 과금하고 원가는 몇 번 잡나?"],
    prereq: ["request-id", "retry-budget"],
    deeper: [{ label: "LLM 서빙 운영: Gateway · GPU Fleet · 관측", href: "/cs/ai/llm-serving-ops#observability-aiops" }],
    tiers: {
      basic: {
        text: "청구는 사용자가 보낸 요청 단위로 한 번, 원가는 실제로 GPU를 쓴 시도마다 따로 적습니다. 요청 번호와 시도 번호를 나눠 두지 않으면 재시도나 장애 전환이 있을 때 청구와 원가 가운데 하나가 틀립니다.",
      },
    },
  },
  {
    id: "prepaid-reserve",
    layer: "cluster",
    part: "cost",
    kind: "원리",
    concept: "사전 예약 차감",
    question: "선불 한도를 응답이 끝난 뒤 차감하면 왜 뚫리나?",
    aliases: ["선불 예산은 왜 사후 차감이 아니라 사전 예약으로 막나?", "여러 지역에서 선불 잔액이 이중으로 쓰이지 않게 하려면?", "잔액 차감을 분석용 이벤트 파이프라인에서 하면 왜 안 되나?"],
    prereq: ["token-count"],
    deeper: [
      { label: "Rate limiting·backpressure·circuit breaker·failover", href: "/cs/ai/rate-limiting-and-reliability-patterns#token-reservation" },
      { label: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다", href: "/cs/ai/inference-failure-absorption#state-authority" },
    ],
    tiers: {
      basic: {
        text: "토큰 수는 응답이 끝나야 알므로, 동시에 들어온 긴 요청들은 모두 아직 한도 안으로 보여 한꺼번에 통과합니다. 요청 전에 입력 추정치와 출력 상한만큼 원자적으로 예약하고, 끝난 뒤 실제 사용량과의 차이를 돌려줍니다.",
      },
      deep: {
        text: "여러 지역이 같은 잔액을 쓰면 잔액을 지역마다 미리 나눠 배정해(합계 ≤ 잔액) 각 지역이 자기 몫만 깎습니다. 지역 사이가 끊겨도 합계가 잔액을 넘지 않는 대신 다른 지역 몫은 당장 못 씁니다. 돈은 트랜잭션 원장에서 깎고, 분석 저장소는 그 복제본으로만 씁니다.",
      },
    },
  },
  {
    id: "cost-last",
    layer: "cluster",
    part: "cost",
    kind: "원리",
    concept: "라우팅에서 원가의 순서",
    question: "이미 확보한 GPU끼리 요청을 나눌 때 원가는 몇 번째로 보나?",
    aliases: ["지역을 고를 때 원가는 몇 번째로 보나?", "이미 확보한 용량에 요청 하나를 더 보내는 비용은 무엇인가?"],
    prereq: ["replica-routing"],
    deeper: [{ label: "리전과 모델 버전을 숨기려면 여섯 번 고르게 됩니다", href: "/cs/ai/region-agnostic-inference-routing#order-matters" }],
    tiers: {
      basic: {
        text: "맨 마지막입니다. 강제 제약, SLO 적합, 대기 순으로 거르고 원가는 남은 후보 사이에서만 봅니다. 최근 처리량으로 나눈 평균 원가를 앞에 두면 몰린 곳이 싸 보여 더 몰립니다.",
      },
      deep: {
        text: "이미 확보한 용량에 요청 하나를 더 보내도 늘어나는 비용은 작아서, 확보된 용량끼리는 원가 차이가 라우팅을 좌우하지 않습니다. 원가가 결정을 실제로 바꾸는 자리는 임대 용량을 더 부르거나 외부로 넘기는 경계입니다.",
      },
    },
  },
  {
    id: "cost-compare",
    layer: "cluster",
    part: "cost",
    kind: "원리",
    concept: "원가 비교의 분모",
    question: "직접 계산한 토큰당 원가를 API 가격표와 바로 비교하면 왜 틀리나?",
    aliases: ["토큰당 원가 산식을 API 가격과 바로 비교하면 왜 틀리나?", "자체 서빙과 API 중 무엇이 싼지 어떻게 비교하나?"],
    prereq: ["throughput-latency"],
    deeper: [
      { label: "무엇이 싼지 묻기 전에 분모를 맞춰야 합니다", href: "/cs/ai/own-vs-rent-inference-capacity#denominator" },
      { label: "추론 비용과 용량은 측정한 처리량에서 함께 계산합니다", href: "/cs/ai/inference-cost-and-capacity-planning#cost" },
    ],
    tiers: {
      basic: {
        text: "분모가 다릅니다. 직접 계산한 토큰당 원가는 대개 출력 토큰 처리량으로 나눈 값이고, API는 입력·출력·캐시 적중 토큰 값을 따로 매깁니다. 같은 요청 집합을 정해 SLO를 지킨 요청 하나당 총비용으로 맞춰야 비교가 됩니다.",
      },
    },
  },
];
