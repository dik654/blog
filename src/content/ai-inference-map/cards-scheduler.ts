import type { MapCard } from "./types.ts";

/**
 * 칸: 스케줄러·배치. 서빙 엔진 한 개 안에서 스텝마다 계산할 요청과 토큰 수를 고르는 자리입니다.
 * 근거: /cs/ai/continuous-batching-step-anatomy(vLLM v0.27.1 고정 코드), /cs/ai/vllm-scheduler,
 *       /cs/ai/serving-memory-admission-and-preemption.
 */
export const SCHEDULER_CARDS: readonly MapCard[] = [
  {
    id: "max-num-seqs",
    layer: "scheduler",
    kind: "실무",
    concept: "동시 요청 상한",
    question: "--max-num-seqs 4에 30건이 오면?",
    aliases: ["max_num_seqs는 무엇을 제한할까?", "동시 요청 상한을 넘으면 어떻게 될까?", "상한을 넘은 요청은 거절돼?", "동시 처리 상한을 사용자 수보다 작게 두면 무엇이 느려지나?", "동시 요청을 늘려도 전체 처리량이 평평하다. 모델이 느린 건가, 설정 문제인가?", "동시 1명 제한은 무엇을 뜻하나?", "동시 요청을 늘릴수록 처리량이 포화하는데 포화점은 무엇이 정하나?"],
    prereq: ["continuous-batching"],
    deeper: [
      { label: "Scheduling step 해부 · 새 요청 수용", href: "/cs/ai/continuous-batching-step-anatomy#source-admission" },
      { label: "vLLM Scheduler · 조절 손잡이", href: "/cs/ai/vllm-scheduler#preemption" },
    ],
    tiers: {
      basic: {
        text: "동시에 진행하는(running) 요청은 최대 4개입니다. 나머지 26건은 거절되지 않고 waiting 줄에서 기다리다가, 한 요청이 끝나 자리가 나면 다음 스텝에 들어옵니다. 기다린 시간만큼 그 요청의 TTFT가 늘어납니다.",
        figure: {
          kind: "compare",
          caption: "상한 4, 요청 30건",
          columns: [
            { title: "running 4", tone: "accent", items: ["스텝마다 토큰을 받음", "하나가 끝나면 자리 1개"] },
            { title: "waiting 26", tone: "muted", items: ["줄에서 대기", "자리가 나면 다음 스텝에 투입"] },
          ],
        },
      },
      easy: {
        text: "테이블 4개짜리 식당에 손님 30팀이 온 상황입니다. 4팀이 앉고 26팀은 문 앞에 줄을 섭니다. 한 팀이 일어나면 다음 팀이 앉지만, 줄에서 보낸 시간은 주문(첫 토큰)까지의 시간에 그대로 들어갑니다.",
      },
      deep: {
        text: "자리가 나도 바로 들어온다는 보장은 없습니다. 새 요청은 남은 토큰 예산과 KV 블록 배정에 성공해야 running에 들어가고, 배정이 실패하면 waiting 순회를 멈춥니다. 응답 세 개를 요구하는 n=3 요청은 생성 경로 세 개로 세므로 자리 세 개를 씁니다.",
      },
    },
  },
  {
    id: "continuous-batching",
    layer: "scheduler",
    kind: "원리",
    concept: "continuous batching",
    question: "continuous batching은 무엇을 '연속'으로 할까?",
    aliases: ["iteration-level batching이 뭐야?", "배치는 언제 다시 짜일까?", "끝난 요청 자리는 언제 채워져?"],
    prereq: ["autoregressive"],
    deeper: [
      { label: "vLLM 입문 · 엔진 루프", href: "/cs/ai/vllm-serving#engine-loop" },
      { label: "Scheduling step 해부", href: "/cs/ai/continuous-batching-step-anatomy" },
    ],
    owners: ["iteration-level-continuous-batching"],
    tiers: {
      basic: {
        text: "배치 구성을 스텝(모델을 한 번 실행하는 단위)마다 다시 고릅니다. 끝난 요청은 바로 빠지고 새 요청은 다음 스텝에 들어오므로, 묶인 요청 가운데 가장 긴 것이 끝날 때까지 모두가 기다리지 않습니다.",
      },
      easy: {
        text: "한꺼번에 출발해 마지막 손님이 내릴 때까지 아무도 못 타는 버스가 아니라, 빈자리가 나면 다음 정거장에서 바로 사람이 타는 순환 버스에 가깝습니다. 정거장 하나가 모델 실행 한 번입니다.",
        figure: {
          kind: "compare",
          caption: "배치를 다시 짜는 시점",
          columns: [
            { title: "요청 단위 배치", tone: "muted", items: ["가장 긴 요청이 끝나야 교체", "끝난 자리는 빈 채로 대기"] },
            { title: "스텝 단위 배치", tone: "accent", items: ["스텝마다 구성 다시 고르기", "끝난 자리에 다음 스텝 바로 투입"] },
          ],
        },
      },
    },
  },
  {
    id: "token-budget",
    layer: "scheduler",
    kind: "원리",
    concept: "스텝 토큰 예산",
    question: "한 스텝의 토큰 예산은 누가 먼저 쓸까?",
    aliases: ["max_num_batched_tokens는 무엇을 제한할까?", "chunked prefill은 왜 프롬프트를 자를까?", "prefill과 decode를 한 스텝에 섞어?", "무거운 요청 한 건이 가벼운 요청을 얼마나 밀어내나?", "긴 입력을 여러 명이 동시에 넣으면 왜 한 명일 때보다 훨씬 더 느려지나?"],
    prereq: ["continuous-batching", "prefill-decode"],
    deeper: [
      { label: "Scheduling step 해부", href: "/cs/ai/continuous-batching-step-anatomy" },
      { label: "vLLM Scheduler · Chunked Prefill", href: "/cs/ai/vllm-scheduler#prefill-decode" },
    ],
    owners: ["chunked-prefill-interleaving"],
    tiers: {
      basic: {
        text: "running 요청이 목록 순서대로 먼저 쓰고, 남은 잔액이 새 요청의 prefill 조각 크기가 됩니다. 예산 8에서 decode 중인 A·B가 1씩 쓰면 잔액 6이고, 입력 10토큰인 C는 이번 스텝에 6토큰만 계산합니다.",
        figure: {
          kind: "flow",
          caption: "예산 8을 나누는 순서",
          steps: [
            { label: "예산 8", note: "max_num_batched_tokens" },
            { label: "A 1 · B 1", note: "running의 decode", tone: "accent" },
            { label: "C 6", note: "남은 잔액 = prefill 조각", tone: "store" },
          ],
          links: ["running 먼저", "잔액 6"],
        },
      },
      deep: {
        text: "'running 먼저'가 'decode 먼저'는 아닙니다. 목록이 입력 6토큰이 남은 P 다음 decode A이고 잔액이 4라면 P가 4를 다 쓰고 A는 이번 스텝에 빠집니다. 배정 합 8은 계산할 입력 위치 수이지 출력 토큰 수가 아니라서, 처리량을 셀 때 섞으면 단위가 틀립니다.",
      },
    },
  },
  {
    id: "preemption",
    layer: "scheduler",
    kind: "원리",
    concept: "preemption",
    question: "KV 자리가 모자라면 실행 중인 요청은 어떻게 될까?",
    aliases: ["preemption은 언제 일어날까?", "recompute preemption은 무엇을 다시 해?", "KV가 꽉 차면 요청이 죽어?", "우선순위(고객 등급)는 평소에도 효과가 있나?", "scheduling_policy를 priority로 두면 무엇이 바뀌나?"],
    prereq: ["continuous-batching", "paged-kv"],
    deeper: [
      { label: "KV admission과 preemption", href: "/cs/ai/serving-memory-admission-and-preemption" },
      { label: "vLLM Scheduler · Preemption", href: "/cs/ai/vllm-scheduler#preemption" },
    ],
    owners: ["kv-pressure-preemption"],
    tiers: {
      basic: {
        text: "스케줄러가 running 요청 하나를 골라 멈추고 그 KV 블록을 돌려받습니다(preemption). 요청이 버려지는 것은 아니고, recompute 방식이면 토큰 이력은 두고 KV만 버렸다가 다시 들어올 때 prefill로 새로 만듭니다.",
      },
      deep: {
        text: "되찾은 자리는 공짜가 아닙니다. 블록 10개를 돌려준 요청이 161토큰을 다시 처리해야 한다면 그만큼 GPU 계산이 더 들고, 그 요청의 다음 토큰은 그 시간만큼 늦게 나옵니다. 그래서 자주 일어나면 지연 분포의 꼬리가 길어집니다.",
      },
      zoom: {
        text: "누구를 비울지는 scheduling_policy가 정합니다. 기본 FCFS는 running 목록의 맨 뒤(가장 늦게 들어온 요청)를, priority는 우선순위 값이 가장 크고 늦게 온 요청을 비웁니다. 대기열에서 꺼내는 순서도 같은 정책을 따르므로, 자리가 남아 줄이 없을 때는 우선순위 차이가 드러나지 않습니다.",
        figure: {
          kind: "compare",
          caption: "KV가 모자라 하나를 비울 때",
          columns: [
            { title: "FCFS (기본)", tone: "base", items: ["running 맨 뒤", "가장 늦게 들어온 요청"] },
            { title: "priority", tone: "accent", items: ["우선순위 값이 가장 큰 요청", "같으면 늦게 온 요청"] },
          ],
        },
      },
    },
  },
  {
    id: "fast-reject",
    layer: "scheduler",
    kind: "원리",
    concept: "빠른 거절",
    question: "포화된 서버는 왜 오래 기다리게 하지 않고 빨리 거절하나?",
    aliases: ["포화된 풀은 왜 오래 대기시키지 않고 빨리 거절하나?", "대기열을 길게 두면 무엇이 나빠지나?"],
    prereq: ["max-num-seqs"],
    deeper: [
      { label: "Rate limiting·backpressure·circuit breaker·failover", href: "/cs/ai/rate-limiting-and-reliability-patterns#load-shedding-and-admission" },
      { label: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다", href: "/cs/ai/inference-failure-absorption#saturation" },
    ],
    tiers: {
      basic: {
        text: "거절이 빨라야 위층이 다른 곳을 시도할 시간이 남습니다. 대기열이 길면 요청은 마감 직전까지 기다리다 실패하고, 그동안 다른 복제본은 놀 수 있습니다. 동시 실행 상한과 짧은 대기열을 두고, 넘치면 바로 바쁨을 돌려줍니다.",
      },
    },
  },
  {
    id: "capacity-signal",
    layer: "scheduler",
    kind: "원리",
    concept: "준비 상태와 수용량",
    question: "KV 캐시가 꽉 찬 복제본을 '준비 안 됨'으로 표시해 빼면 왜 위험한가?",
    aliases: ["KV 캐시가 꽉 찬 서버를 준비 안 됨으로 표시하면 왜 위험한가?", "포화를 readiness probe로 표현해도 되나?", "시작이 오래 걸리는 추론 서버에 startup probe와 readiness probe를 왜 따로 두나?"],
    prereq: ["max-num-seqs", "preemption"],
    deeper: [
      { label: "같은 장애라도 요청이 어디까지 갔느냐에 따라 결과가 갈립니다", href: "/cs/ai/inference-failure-absorption#saturation" },
      { label: "Pending·CrashLoopBackOff·OOMKilled와 probe", href: "/cs/cloud/kubernetes-pod-states-crashloop-probes-events" },
    ],
    tiers: {
      basic: {
        text: "빠진 복제본의 몫이 이미 바쁜 나머지로 가서 차례로 같은 임계를 넘고, 하나씩 빠지다 전부 빠집니다. 살아 있음, 서빙 준비됨, 지금 더 받을 수 있음은 다른 상태입니다. 앞의 둘은 복제본을 넣고 빼는 신호이고, 셋째는 요청 단위 거절로 처리합니다.",
      },
      deep: {
        text: "모델 적재가 긴 서버는 시작 중에 살아 있음 검사가 실패해 재시작되지 않도록 시작 검사를 따로 두고, 적재가 끝난 뒤에만 준비 검사로 요청을 받습니다. 포화는 이 둘 어디에도 넣지 않고 엔진의 동시 상한과 대기열 거절에 맡깁니다.",
      },
    },
  },
];
