import type { Article } from "../types";

export const vllmServingArticles: Article[] = [
  {
    slug: "vllm-serving",
    title: "vLLM 입문: Continuous Batching부터 GPU 실행까지",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 짧은 답이 먼저 끝나면 다음 요청을 시작해야 합니다"
  },
  {
    "id": "black-box",
    "title": "2. 받고 고르고 계산하고 결과를 돌려줍니다"
  },
  {
    "id": "small-case",
    "title": "3. 한 번에 4조각, 요청은 최대 2개를 처리합니다"
  },
  {
    "id": "inside-engine",
    "title": "4. 각 요청은 읽은 위치와 남겨 둔 기록이 다릅니다"
  },
  {
    "id": "why-engine",
    "title": "5. 처리할 양과 저장할 공간을 따로 제한해야 합니다"
  },
  {
    "id": "engine-loop",
    "title": "6. 요청 교체와 기록 저장을 서로 다른 역할로 봅니다"
  },
  {
    "id": "request-trace",
    "title": "7. B가 끝난 자리에 C가 들어옵니다"
  },
  {
    "id": "scheduler-source",
    "title": "8. 원문에서 남은 양을 자르고 저장 공간을 확인합니다"
  },
  {
    "id": "latency-accounting",
    "title": "9. A의 첫 출력 45ms와 전체 65ms를 나눠 읽습니다"
  },
  {
    "id": "serving-architecture",
    "title": "10. GPU 배치와 조건을 지킨 처리량을 따로 계산합니다"
  },
  {
    "id": "serving-limits",
    "title": "11. 가능한 배치가 좋은 지연을 보장하지는 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "12. 상한과 관측값을 바꾸면 무엇이 달라질까요"
  }
],
    component: () => import("@/pages/articles/ai/vllm-serving"),
  },
  {
    slug: "serving-latency-metrics-and-slo",
    title: "TTFT·TPOT·ITL 은 분포로 읽고 SLO 는 percentile 로 계약합니다",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 첫 응답의 기다림과 도중의 멈춤을 따로 봅니다"
  },
  {
    "id": "black-box",
    "title": "2. 시각을 남기고 간격을 계산한 뒤 약속과 비교합니다"
  },
  {
    "id": "small-case",
    "title": "3. 다섯 조각이 도착한 기록부터 계산합니다"
  },
  {
    "id": "inside-measurement",
    "title": "4. 시계와 응답 개수와 집계 범위가 모두 필요합니다"
  },
  {
    "id": "why-observations",
    "title": "5. 같은 평균이라도 멈춘 순간은 다를 수 있습니다"
  },
  {
    "id": "latency-terms",
    "title": "6. 첫 도착과 각 간격과 마지막 도착에 이름을 붙입니다"
  },
  {
    "id": "metrics",
    "title": "7. 1초와 327ms를 더하고 네 간격으로 나눕니다"
  },
  {
    "id": "throughput",
    "title": "8. 서버 전체의 400토큰과 한 사람의 간격을 구분합니다"
  },
  {
    "id": "distribution",
    "title": "9. 같은 100개를 순서대로 놓으면 느린 쪽이 보입니다"
  },
  {
    "id": "source-client-events",
    "title": "10. 실제 수신 코드는 토큰 대신 이벤트를 관측합니다"
  },
  {
    "id": "paper-vllm-bench",
    "title": "11. 같은 기록을 실제 평균과 처리량 코드에 넣습니다"
  },
  {
    "id": "slo",
    "title": "12. 하루 288구간에서 세 번째 실패는 허용범위를 넘습니다"
  },
  {
    "id": "slo-procedure",
    "title": "13. 관측이 빠진 구간을 통과한 구간으로 세지 않습니다"
  },
  {
    "id": "boundary",
    "title": "14. 지표 하나가 원인이나 용량을 자동으로 결정하지는 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "15. 표본과 분모를 바꿨을 때 결과를 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/serving-latency-metrics-and-slo"),
  },
  {
    slug: "serving-benchmark-methodology",
    title: "서빙 성능은 부하를 단계적으로 높여 정상 구간에서 비교합니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "problem", title: "같은 서버도 실행 조건에 따라 숫자가 달라지는 이유" },
      { id: "taxonomy", title: "측정 범위와 입력 분포" },
      { id: "protocol", title: "준비 구간·정상 구간·측정 흔들림" },
      { id: "load", title: "도착률·포화점·이용률–지연 곡선" },
      { id: "reproducibility", title: "기준 구성과 도착률 측정 절차" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-vllm-cli", title: "vLLM Benchmark CLI" },
          { id: "paper-aiperf-load", title: "AIPerf v0.13.0 부하 옵션" },
          { id: "paper-mlperf-rules", title: "MLPerf Inference Rules" },
          { id: "paper-queueing-text", title: "Queueing 교과서(M/M/1)" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/serving-benchmark-methodology"),
  },
  {
    slug: "agent-serving-slo-and-capacity",
    title: "에이전트 서빙 용량은 SLO를 지키는 동시 에이전트 수로 잽니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "초당 900토큰 서버에서 에이전트 하나가 받는 속도" },
      { id: "black-box", title: "호출 기록과 속도 약속을 넣는 측정 상자" },
      { id: "small-case", title: "같은 서버를 1개에서 64개 요청으로 나누기" },
      { id: "why-tail", title: "짧은 답을 연달아 받는 에이전트와 느린 쪽" },
      { id: "names", title: "P25 출력 속도·P95 TTFT·최대 동시 에이전트" },
      { id: "kv-residency", title: "KV 상주 상한과 context thrashing" },
      { id: "measure", title: "닫힌 루프 재생과 동시 수 탐색" },
      { id: "evidence", title: "AA-AgentPerf·MLPerf·논문 원문" },
      { id: "economics", title: "약속을 지키는 처리량과 장비 구입비 상한" },
      { id: "prediction-questions", title: "조건을 바꾼 예측 질문" },
    ],
    component: () => import("@/pages/articles/ai/agent-serving-slo-and-capacity"),
  },
  {
    slug: "inference-cost-and-capacity-planning",
    title: "추론 비용과 용량은 측정한 처리량에서 함께 계산합니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "problem", title: "GPU 수를 정하는 두 계산" },
      { id: "cost", title: "GPU 시간과 토큰·요청당 비용" },
      { id: "efficiency", title: "비용·전력 효율과 총소유비용" },
      { id: "capacity", title: "최대 수요·여유 용량·과소 및 과잉 배치" },
      { id: "scaling", title: "확보 방식·확장·자동 조절·자원 조각화" },
      {
        id: "sources",
        title: "근거 문서",
        subsections: [
          { id: "paper-hpa", title: "Kubernetes HPA" },
          { id: "paper-gpu-sharing", title: "NVIDIA GPU sharing·MIG" },
          { id: "paper-aws-pricing", title: "EC2 구매 옵션" },
          { id: "paper-mlperf-power", title: "MLPerf Power" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/inference-cost-and-capacity-planning"),
  },
  {
    slug: "batch-inference-lane-and-shared-pool",
    title: "급하지 않은 추론은 따로 받습니다: 배치 차선과 한 풀 나눠 쓰기",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 지금 당장 답이 필요 없는 요청은 왜 더 쌀 수 있을까요" },
      { id: "contract", title: "2. 공개 배치 API는 즉시 응답을 포기하는 대가로 반값을 받습니다" },
      { id: "lane-math", title: "3. 대화형이 남긴 빈 GPU-시간이 배치의 재료입니다" },
      { id: "deadline", title: "4. 빈 시간은 밤에 몰려 있으니 마감은 시간대로 셉니다" },
      { id: "shared-pool", title: "5. 한 풀을 나눠 쓰려면 보장분과 빌린 몫을 따로 적어 둡니다" },
      { id: "preempt-cost", title: "6. 선점이 싼지는 일감 조각의 크기가 정합니다" },
      { id: "limits", title: "7. 이 차선이 깨지는 곳" },
      { id: "sources", title: "8. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "9. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/batch-inference-lane-and-shared-pool"),
  },
  {
    slug: "inference-runtime-anatomy",
    title: "Inference runtime 은 첫 요청 전에 process 를 나누고 GPU memory 지도를 확정합니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "process-anatomy", title: "Frontend·driver·worker process 분리", subsections: [{ id: "paper-vllm-arch", title: "vLLM 설계 문서의 process 구조" }] },
      { id: "loading", title: "Weight loading 과 sharding 의 대역폭 하한" },
      { id: "memory-plan", title: "Pool·arena 위의 static memory planning", subsections: [{ id: "paper-pytorch-allocator", title: "PyTorch caching allocator 문서" }] },
      { id: "startup-procedure", title: "config 에서 ready 까지의 기동 절차" },
      { id: "warmup", title: "Warmup·cold start 와 eager·lazy 초기화", subsections: [{ id: "paper-sglang-args", title: "SGLang server arguments" }] },
      { id: "backend", title: "Backend 와 compatibility layer" },
    ],
    component: () => import("@/pages/articles/ai/inference-runtime-anatomy"),
  },
  {
    slug: "multimodal-serving-pipeline",
    title: "멀티모달 서빙: 사진 한 장이 서버 안에서 쓰는 계산과 메모리",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 같은 사진에 질문 네 개가 붙으면 서버는 무엇을 몇 번 계산할까요?" },
      { id: "black-box", title: "2. 서버 입구에서 사진은 문장 안의 빈자리가 됩니다" },
      { id: "image-tokens", title: "3. 1,024×1,024 사진 한 장은 1,369개의 자리가 됩니다" },
      { id: "kv-footprint", title: "4. 그 자리마다 text token 하나와 같은 KV를 씁니다" },
      { id: "why-parts", title: "5. 같은 사진을 알아볼 이름과 따로 세는 예산이 필요합니다" },
      { id: "names", title: "6. 저장소와 이름과 예산에 표준 용어를 붙입니다" },
      { id: "trace", title: "7. R2의 사진이 encoder를 건너뛰는 경로를 따라갑니다" },
      { id: "encoder-cache", title: "8. encoder cache는 사진마다 지금 쓰는 요청을 셉니다" },
      { id: "encoder-budget", title: "9. encoder 예산이 다 차면 그 사진 앞에서 멈춥니다" },
      { id: "prefix-key", title: "10. prefix cache 열쇠에는 사진 hash와 위치가 들어갑니다" },
      { id: "partial-hit", title: "11. hit이 사진 중간에서 끝나면 사진 전체를 다시 encode할 수 있습니다" },
      { id: "placement", title: "12. CPU 전처리 cache와 encoder 배치는 다른 손잡이입니다" },
      { id: "engines", title: "13. SGLang과 TensorRT-LLM도 같은 세 질문에 답합니다" },
      { id: "boundary", title: "14. 자리 수와 cache 크기는 모델과 설정마다 다시 셉니다" },
      { id: "review-questions", title: "15. 같은 사진으로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/multimodal-serving-pipeline"),
  },
  {
    slug: "realtime-world-model-serving",
    title: "프레임 하나에 40ms: 실시간 월드 모델 서빙은 LLM 서빙과 무엇이 다른가",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 늦은 토큰은 느린 것이고 늦은 프레임은 끊긴 것입니다" },
      { id: "workload", title: "2. 프레임 하나의 일의 양은 토큰 수 × 잡음 제거 횟수입니다" },
      { id: "steps", title: "3. 스텝을 줄이는 방법은 셋이고, 값은 논문마다 조건이 다릅니다" },
      { id: "chunk", title: "4. 묶음으로 만들면 처리량은 오르고 반응은 늦어집니다" },
      { id: "cache", title: "5. 캐시에는 끝난 프레임만 들어가고 지금 프레임은 매 스텝 다시 계산합니다" },
      { id: "context", title: "6. 맥락은 몇 초 만에 차고, 앞을 버리면 기억이 끊깁니다" },
      { id: "memory", title: "7. 기억을 캐시 밖에 두는 방식은 둘이고, 안 무너지는 것과 기억하는 것은 다릅니다" },
      { id: "session", title: "8. 사용자 한 명이 GPU를 계속 쥡니다: 묶음 처리와 세션 고정" },
      { id: "pipeline", title: "9. 잡음 제거가 끝나도 길이 남고, 부하가 걸리면 품질을 내줍니다" },
      { id: "robot", title: "10. 로봇 계획의 지연은 프레임이 아니라 행동 묶음 단위입니다" },
      { id: "compare", title: "11. LLM 서빙과 나란히 놓으면 어디가 같고 어디가 다른가" },
      { id: "sources", title: "12. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "13. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/realtime-world-model-serving"),
  },
  {
    slug: "vllm-scheduler",
    title: "vLLM Scheduler: Token Budget · Chunked Prefill · Preemption",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 긴 입력을 받더라도 이미 쓰던 답을 이어 가야 합니다"
  },
  {
    "id": "black-box",
    "title": "2. 진행 상태와 예산을 받아 이번 계산 목록을 만듭니다"
  },
  {
    "id": "small-case",
    "title": "3. 기존 요청에 1개씩 주면 새 입력에는 3개가 남습니다"
  },
  {
    "id": "inside-scheduler",
    "title": "4. 순서와 배정량, 저장 위치를 함께 기록합니다"
  },
  {
    "id": "why-scheduler",
    "title": "5. 처리 순서만 정해도 긴 작업의 독점은 남습니다"
  },
  {
    "id": "queue-batching",
    "title": "6. 언제 묶음을 바꾸는지와 누구를 먼저 보는지는 다릅니다"
  },
  {
    "id": "schedule-method",
    "title": "7. 5개 예산을 1·1·3으로 쓰고 결과로 위치를 바꿉니다"
  },
  {
    "id": "scheduler-source",
    "title": "8. 원문에서 12를 4로, 다시 3으로 줄이는 자리를 찾습니다"
  },
  {
    "id": "prefill-decode",
    "title": "9. 상한 4여도 12개 입력에 실제로 네 번이 필요합니다"
  },
  {
    "id": "priority-order",
    "title": "10. 작은 priority가 앞서도 공간 검사는 남습니다"
  },
  {
    "id": "scheduler-fairness",
    "title": "11. 요청 두 개와 입력 세 개가 같은 서비스를 뜻하지는 않습니다"
  },
  {
    "id": "preemption",
    "title": "12. 기록을 비운 뒤에는 실제 재사용한 양만 빼고 다시 계산합니다"
  },
  {
    "id": "scheduler-overhead",
    "title": "13. 겹친 5ms도 CPU 자원은 사용합니다"
  },
  {
    "id": "scheduler-limits",
    "title": "14. 평균 길이와 선점 횟수만으로 설정을 고르지 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "15. 남은 양과 시간의 의미를 먼저 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/vllm-scheduler"),
  },
  {
    slug: "continuous-batching-step-anatomy",
    title: "Scheduling step 해부: running 먼저, 남은 token budget 은 prefill chunk 로",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 답변을 이어 쓰면서 새 질문도 받아야 합니다"
  },
  {
    "id": "black-box",
    "title": "2. 남은 일을 보고 나눠 넣은 뒤 결과를 받습니다"
  },
  {
    "id": "small-case",
    "title": "3. 여덟 자리 중 두 자리를 쓰면 여섯 자리가 남습니다"
  },
  {
    "id": "inside-step",
    "title": "4. 요청의 위치와 남은 용량을 함께 적습니다"
  },
  {
    "id": "why-two-limits",
    "title": "5. 토큰이 남아도 새 요청의 자리가 없을 수 있습니다"
  },
  {
    "id": "step-unit",
    "title": "6. 한 번의 배정을 scheduling step이라고 부릅니다"
  },
  {
    "id": "token-budget",
    "title": "7. 같은 잔액에서 A와 B를 빼고 C에 배정합니다"
  },
  {
    "id": "batch-shape",
    "title": "8. 둘째 실행에는 C를 마치고 D를 받습니다"
  },
  {
    "id": "source-running",
    "title": "9. 진행 목록을 먼저 돈다는 말의 범위를 확인합니다"
  },
  {
    "id": "source-admission",
    "title": "10. 새 요청은 저장 공간을 받은 뒤에 들어옵니다"
  },
  {
    "id": "source-output",
    "title": "11. 배정한 입력 위치 수를 실행 기록에 담습니다"
  },
  {
    "id": "progress-and-result",
    "title": "12. 계산된 위치라는 필드도 갱신 시점을 읽어야 합니다"
  },
  {
    "id": "sequence-accounting",
    "title": "13. 응답 세 개를 요구하면 생성 경로도 세 개입니다"
  },
  {
    "id": "paper-orca-iteration",
    "title": "14. Orca는 실행 한 번마다 요청을 다시 고릅니다"
  },
  {
    "id": "paper-sarathi-serve",
    "title": "15. Sarathi는 남은 예산에 입력 조각을 넣습니다"
  },
  {
    "id": "boundary",
    "title": "16. 토큰 수가 같아도 단계와 시간은 다릅니다"
  },
  {
    "id": "prediction-questions",
    "title": "17. 다음 배정을 먼저 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/continuous-batching-step-anatomy"),
  },
  {
    slug: "prefill-decode-phase-dynamics",
    title: "Prefill과 decode의 간섭: 계산·메모리 장부에서 조각 크기까지",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 긴 새 입력이 기존 답변을 얼마나 늦출지 따져 봅니다"
  },
  {
    "id": "black-box",
    "title": "2. 이번에 할 양을 고르고 함께 실행한 뒤 진행을 기록합니다"
  },
  {
    "id": "small-case",
    "title": "3. A와 B에 한 칸씩 주고 C에 네 칸을 줍니다"
  },
  {
    "id": "inside-step",
    "title": "4. 계산할 횟수와 가져올 데이터는 다른 장부입니다"
  },
  {
    "id": "why-two-resources",
    "title": "5. 더 빨리 계산해도 기다리는 데이터가 남을 수 있습니다"
  },
  {
    "id": "phase-terms",
    "title": "6. 입력 읽기와 답변 이어 쓰기에 이름을 붙입니다"
  },
  {
    "id": "request-trace",
    "title": "7. C의 20위치를 다섯 번에 걸쳐 읽습니다"
  },
  {
    "id": "mixed-model",
    "title": "8. 조각 크기에 따라 두 시간을 비교합니다"
  },
  {
    "id": "arithmetic-intensity",
    "title": "9. byte마다 필요한 연산 수로 두 한도를 비교합니다"
  },
  {
    "id": "bound-not-measurement",
    "title": "10. 하한 1.8 ms는 2 ms 목표의 통과 증거가 아닙니다"
  },
  {
    "id": "paper-roofline",
    "title": "11. 원 논문의 roof는 속도의 상한입니다"
  },
  {
    "id": "source-progress",
    "title": "12. 실제 scheduler는 남은 위치 수에서 출발합니다"
  },
  {
    "id": "source-priority",
    "title": "13. 진행 목록 먼저가 모든 decode 먼저라는 뜻은 아닙니다"
  },
  {
    "id": "source-admission",
    "title": "14. 대기 중인 C도 조각과 저장 조건을 함께 통과합니다"
  },
  {
    "id": "paper-sarathi",
    "title": "15. Sarathi는 A와 B를 먼저 담는 절차를 명시합니다"
  },
  {
    "id": "large-case",
    "title": "16. 큰 dense 사례에서도 byte 단위를 먼저 맞춥니다"
  },
  {
    "id": "chunk-attention",
    "title": "17. 조각의 뒤쪽일수록 더 많은 앞 기록을 봅니다"
  },
  {
    "id": "chunk-size",
    "title": "18. 448은 다시 측정할 후보로 고릅니다"
  },
  {
    "id": "long-context",
    "title": "19. 긴 문맥에서는 앞 위치 쌍의 계산이 커집니다"
  },
  {
    "id": "prefix-rereads",
    "title": "20. 작게 나누면 같은 앞 기록을 다시 읽습니다"
  },
  {
    "id": "paper-distserve",
    "title": "21. 두 단계를 다른 장치로 보내면 KV 전달이 생깁니다"
  },
  {
    "id": "prefill-optimization",
    "title": "22. 바꿀 대상을 실행·배정·배치 위치로 나눕니다"
  },
  {
    "id": "boundary",
    "title": "23. 이 모형의 숫자로 말할 수 있는 범위를 확인합니다"
  },
  {
    "id": "prediction-questions",
    "title": "24. 조건을 바꿔 다음 결과를 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/prefill-decode-phase-dynamics"),
  },
  {
    slug: "disaggregated-prefill-decode-serving",
    title: "Prefill·decode 분리 서빙: KV 전달부터 두 풀의 용량까지",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 읽는 일과 이어 쓰는 일을 다른 장치에 맡깁니다"
  },
  {
    "id": "black-box",
    "title": "2. 목적지를 고르고 기록을 넘긴 뒤 출력을 보냅니다"
  },
  {
    "id": "small-case",
    "title": "3. 네 자리의 기록 128바이트를 옮기는 요청입니다"
  },
  {
    "id": "handoff-map",
    "title": "4. 복사 중에는 양쪽 자리가 함께 필요합니다"
  },
  {
    "id": "why-hold",
    "title": "5. 끝났다는 신호가 없으면 안전하게 자리를 돌려줄 수 없습니다"
  },
  {
    "id": "names",
    "title": "6. 서로 다른 GPU에서 두 단계를 실행하는 것이 분리 서빙입니다"
  },
  {
    "id": "request-trace",
    "title": "7. 요청 R은 4·6·8밀리초의 서로 다른 완료를 지납니다"
  },
  {
    "id": "proxy-request",
    "title": "8. 실제 프록시는 P에 한 토큰만 요청합니다"
  },
  {
    "id": "proxy-output",
    "title": "9. 첫 출력의 주인은 응답을 보내는 코드에서 확인합니다"
  },
  {
    "id": "source-allocation",
    "title": "10. 받을 공간을 잡고 비동기 읽기가 끝나기를 기다립니다"
  },
  {
    "id": "source-finish",
    "title": "11. P의 계산 완료와 원본 반환은 다른 사건입니다"
  },
  {
    "id": "cache-reuse",
    "title": "12. D의 캐시도 재사용할 수 있고 층별 전송은 별도입니다"
  },
  {
    "id": "routing-source",
    "title": "13. SGLang의 균형 판정은 두 조건을 함께 봅니다"
  },
  {
    "id": "routing-estimate",
    "title": "14. 캐시 이득보다 대기가 크면 다른 서버가 빠릅니다"
  },
  {
    "id": "transfer-bytes",
    "title": "15. 논리 기록 크기와 실제 전송량을 먼저 구분합니다"
  },
  {
    "id": "layer-overlap",
    "title": "16. 앞 층을 먼저 보내도 전송 대기열은 남습니다"
  },
  {
    "id": "transfer-budget",
    "title": "17. 한 요청의 시간과 초당 옮길 양은 다른 조건입니다"
  },
  {
    "id": "provisioning",
    "title": "18. GPU 시간의 평균 장부에서 후보 풀 크기를 구합니다"
  },
  {
    "id": "paper-distserve",
    "title": "19. DistServe는 평균 계산 뒤 배치 후보를 실제 부하 모형으로 비교합니다"
  },
  {
    "id": "paper-mooncake",
    "title": "20. Mooncake의 저장 계층과 평가 버전을 나누어 읽습니다"
  },
  {
    "id": "heterogeneous",
    "title": "21. GPU 종류와 두 대뿐인 배포도 같은 조건으로 비교합니다"
  },
  {
    "id": "failures",
    "title": "22. 전송 실패 뒤의 재시도도 한 요청의 일부입니다"
  },
  {
    "id": "boundary",
    "title": "23. 실제 코드의 범위와 가정한 시간을 구분합니다"
  },
  {
    "id": "prediction-questions",
    "title": "24. 조건을 바꾸어 다음 결과를 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/disaggregated-prefill-decode-serving"),
  },
  {
    slug: "inference-optimization-layers",
    title: "추론 최적화: 같은 요청의 시간과 비용을 구별하기",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 무엇을 줄였는지부터 확인합니다"
  },
  {
    "id": "black-box",
    "title": "2. 요청에서 결과와 청구까지 이어 봅니다"
  },
  {
    "id": "case",
    "title": "3. 100 ms에서 40 ms만 바꿔 봅니다"
  },
  {
    "id": "picture",
    "title": "4. 줄어든 칸과 남은 칸을 같은 축에 놓습니다"
  },
  {
    "id": "why",
    "title": "5. 분류표와 시간표는 서로 다른 일을 합니다"
  },
  {
    "id": "names",
    "title": "6. 바꾸는 위치와 측정값에 이름을 붙입니다"
  },
  {
    "id": "layers",
    "title": "7. 네 층은 변경 위치를 찾는 지도입니다"
  },
  {
    "id": "amdahl",
    "title": "8. 남겨 둔 60 ms가 전체 개선을 제한합니다"
  },
  {
    "id": "interactions",
    "title": "9. 두 개선을 더하려면 서로 바꾸는 조건을 봅니다"
  },
  {
    "id": "overlap",
    "title": "10. 동시에 한 일의 시간을 그대로 더하면 안 됩니다"
  },
  {
    "id": "work-and-cost",
    "title": "11. 요청 20개의 기다림과 한 번의 계산을 구별합니다"
  },
  {
    "id": "capacity",
    "title": "12. 복사본 수는 정수로 줄어듭니다"
  },
  {
    "id": "roi",
    "title": "13. 비용 회수는 실제로 줄어든 청구에서 계산합니다"
  },
  {
    "id": "source-amdahl",
    "title": "14. 원 논문은 남는 일의 한계를 지적합니다"
  },
  {
    "id": "source-profile",
    "title": "15. 측정 도구의 백분율도 분모부터 읽습니다"
  },
  {
    "id": "source-config",
    "title": "16. 설정 하나가 실제로 두 경로를 바꿉니다"
  },
  {
    "id": "source-metrics",
    "title": "17. 측정 함수는 요청을 세며 GPU 청구를 세지 않습니다"
  },
  {
    "id": "source-cost",
    "title": "18. 편익과 비용의 식에 같은 숫자를 넣습니다"
  },
  {
    "id": "regression-gate",
    "title": "19. 허용한 악화와 측정 불확실성을 따로 봅니다"
  },
  {
    "id": "limits",
    "title": "20. 한 조건의 성공을 모든 요청으로 넓히지 않습니다"
  },
  {
    "id": "decision",
    "title": "21. 다음 변경은 새 시간표에서 시작합니다"
  },
  {
    "id": "review",
    "title": "22. 같은 사례를 바꾸어 예측해 봅니다"
  }
  ],
    component: () => import("@/pages/articles/ai/inference-optimization-layers"),
  },
  {
    slug: "vllm-paged-attention",
    title: "vLLM PagedAttention: KV Block · Allocation · Prefix Cache",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 길이를 모르는 답의 기록을 조금씩 늘립니다"
  },
  {
    "id": "black-box",
    "title": "2. 위치 목록과 저장 공간과 계산기를 연결합니다"
  },
  {
    "id": "small-case",
    "title": "3. 35개 기록은 16칸짜리 공간 3개에 들어갑니다"
  },
  {
    "id": "inside-blocks",
    "title": "4. 순서표와 사용 중 표시를 따로 둡니다"
  },
  {
    "id": "why-blocks",
    "title": "5. 연속된 큰 빈자리와 중복 기록을 줄입니다"
  },
  {
    "id": "block-names",
    "title": "6. 기록과 주소와 소유권에 이름을 붙입니다"
  },
  {
    "id": "logical-physical-address",
    "title": "7. 38개로 늘어난 A의 위치 37을 찾아갑니다"
  },
  {
    "id": "fragmentation-kinds",
    "title": "8. 마지막 빈칸과 연속 공간 부족은 다릅니다"
  },
  {
    "id": "block-pool",
    "title": "9. A가 끝나도 B가 읽는 P7은 덮어쓰지 않습니다"
  },
  {
    "id": "sequence-forking",
    "title": "10. 공유한 마지막 block에 쓰기 전에 복사합니다"
  },
  {
    "id": "kv-cache-manager",
    "title": "11. 35에서 38은 추가 0개, 49는 추가 1개입니다"
  },
  {
    "id": "hybrid-cache-groups",
    "title": "12. 같은 16칸 계산으로 모든 모델을 재지 않습니다"
  },
  {
    "id": "prefix-caching",
    "title": "13. 같은 앞의 32 token을 다시 읽지 않습니다"
  },
  {
    "id": "prefix-sharing",
    "title": "14. 계산 생략과 저장 공간 절약을 각각 셉니다"
  },
  {
    "id": "cache-locality",
    "title": "15. 반복 입력이 같은 저장소에 남아 있어야 합니다"
  },
  {
    "id": "paper-pagedattention",
    "title": "16. 원 논문의 범위와 현재 구현을 연결합니다"
  },
  {
    "id": "memory-kernel-boundary",
    "title": "17. 주소가 맞아도 내용과 수명이 틀리면 실패합니다"
  },
  {
    "id": "prediction-questions",
    "title": "18. 같은 사례에서 다음 값을 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/vllm-paged-attention"),
  },
  {
    slug: "serving-memory-admission-and-preemption",
    title: "KV admission은 watermark 아래서만 받고 부족하면 recompute·swap으로 비웁니다",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 처음 들어갔던 요청도 나중에는 자리를 잃을 수 있습니다"
  },
  {
    "id": "black-box",
    "title": "2. 들어갈 공간을 확인하고 성장한 만큼 다시 확인합니다"
  },
  {
    "id": "small-case",
    "title": "3. 40칸 중 14칸이 비어 있고 C가 9칸을 원합니다"
  },
  {
    "id": "inside-admission",
    "title": "4. 공간 장부와 대기 목록이 서로 다른 일을 합니다"
  },
  {
    "id": "why-headroom",
    "title": "5. 남겨 둔 3칸은 다음 성장을 위한 여유입니다"
  },
  {
    "id": "memory-terms",
    "title": "6. 보관 공간과 수용 판정에 이름을 붙입니다"
  },
  {
    "id": "watermark-admission",
    "title": "7. C를 받으면 빈 공간이 14에서 5로 줄어듭니다"
  },
  {
    "id": "growth-pressure",
    "title": "8. 16번 더 이어 쓰면 다음 한 칸이 부족합니다"
  },
  {
    "id": "resume-trace",
    "title": "9. C는 10칸을 돌려줬지만 11칸이 있어야 돌아옵니다"
  },
  {
    "id": "footprint",
    "title": "10. 한 block의 2MiB는 모델의 저장 모양에서 나옵니다"
  },
  {
    "id": "source-v0-admission",
    "title": "11. 과거 코드의 세 판정에 C를 넣어 봅니다"
  },
  {
    "id": "pool-budget",
    "title": "12. 54GiB를 block 수로 바꾼 뒤 같은 판정을 합니다"
  },
  {
    "id": "source-v1-admission",
    "title": "13. 현재 코드는 전체 입력 검사와 조각 할당을 나눕니다"
  },
  {
    "id": "preemption-modes",
    "title": "14. 버리고 다시 계산할지 복사해 둘지 선택합니다"
  },
  {
    "id": "source-v1-preemption",
    "title": "15. C의 진행 상태를 0으로 되돌리는 코드를 읽습니다"
  },
  {
    "id": "source-v0-swap",
    "title": "16. CPU 공간 실패를 다른 방식으로 바꿔 읽지 않습니다"
  },
  {
    "id": "recovery-cost",
    "title": "17. 계산 시간과 왕복 전송 시간을 같은 요청으로 비교합니다"
  },
  {
    "id": "hybrid-fixed-state",
    "title": "18. 길이가 짧아도 처음부터 필요한 상태가 있습니다"
  },
  {
    "id": "paper-vllm",
    "title": "19. 논문의 복구 정책은 그 실험과 함께 읽습니다"
  },
  {
    "id": "engine-settings",
    "title": "20. SGLang은 수용의 보수성을 따로 조절합니다"
  },
  {
    "id": "engine-pool-sizing",
    "title": "21. 메모리 비율의 분모가 다르면 용량도 달라집니다"
  },
  {
    "id": "boundary",
    "title": "22. 수용에 성공해도 끝까지의 여유를 보장하지 않습니다"
  },
  {
    "id": "prediction-questions",
    "title": "23. 조건을 바꾸면 다음 판정은 어떻게 될까요"
  }
  ],
    component: () => import("@/pages/articles/ai/serving-memory-admission-and-preemption"),
  },
  {
    slug: "prefix-caching-radix-attention",
    title: "프리픽스 캐시: 같은 입력의 기록을 찾고 공유하는 과정",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 앞부분을 이미 읽었다면 어디서 이어 계산할까요?"
  },
  {
    "id": "black-box",
    "title": "2. 입력 번호와 저장된 기록을 연결합니다"
  },
  {
    "id": "small-case",
    "title": "3. 여덟 자리 중 앞 여섯 자리가 같습니다"
  },
  {
    "id": "inside-tree",
    "title": "4. 공통 여섯 자리와 서로 다른 끝을 나눕니다"
  },
  {
    "id": "why-split",
    "title": "5. 누가 읽는지 모르면 안전하게 지울 수 없습니다"
  },
  {
    "id": "names",
    "title": "6. 공통 앞부분과 기록을 찾는 구조에 이름을 붙입니다"
  },
  {
    "id": "request-trace",
    "title": "7. R2의 여섯 자리를 찾아 계산으로 넘깁니다"
  },
  {
    "id": "radix-source",
    "title": "8. 실제 match와 split에 같은 여덟 자리를 넣습니다"
  },
  {
    "id": "matching",
    "title": "9. radix도 페이지와 재사용 영역의 조건을 따릅니다"
  },
  {
    "id": "block-hash",
    "title": "10. 네 자리 묶음이면 R2는 앞 네 자리만 재사용합니다"
  },
  {
    "id": "full-hit-boundary",
    "title": "11. 입력 전체가 남아 있어도 마지막 계산은 남을 수 있습니다"
  },
  {
    "id": "cache-accounting",
    "title": "12. 재사용 비율과 저장한 위치 수를 따로 셉니다"
  },
  {
    "id": "eviction",
    "title": "13. 사용 잠금이 있는 길은 반환 후보에서 빠집니다"
  },
  {
    "id": "free-queue",
    "title": "14. vLLM은 tree 대신 참조 수와 free queue를 갱신합니다"
  },
  {
    "id": "scheduling",
    "title": "15. 순서를 바꾸려면 실행 뒤의 기록을 다시 보아야 합니다"
  },
  {
    "id": "schedule-source",
    "title": "16. 현재 LPM은 길이만으로 항상 정렬하지 않습니다"
  },
  {
    "id": "paper-sglang-radixattention",
    "title": "17. 논문의 offline 정리를 같은 작은 구조에 적용합니다"
  },
  {
    "id": "attention-metadata",
    "title": "18. 찾은 기록과 새 기록의 주소를 kernel에 넘깁니다"
  },
  {
    "id": "kernel-and-hybrid",
    "title": "19. 공유 길이 외에 backend와 group 조건을 확인합니다"
  },
  {
    "id": "fairness",
    "title": "20. 재사용 우선은 오래 기다린 요청의 목표와 충돌할 수 있습니다"
  },
  {
    "id": "boundary",
    "title": "21. 입력의 같음과 기록의 유효함을 함께 확인합니다"
  },
  {
    "id": "prediction-questions",
    "title": "22. 같은 입력에서 다음 경계를 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/prefix-caching-radix-attention"),
  },
  {
    slug: "kv-cache-tiering-offload-vs-recompute",
    title: "KV 캐시를 GPU 밖으로 내리기: 옮길까 다시 계산할까",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. GPU 자리가 차서 밀려난 KV를 버리면 같은 앞부분을 또 계산합니다" },
      { id: "tiers", title: "2. 내려 둘 곳은 GPU, CPU 메모리, 로컬 디스크, 다른 서버로 나뉩니다" },
      { id: "hit-rate", title: "3. 계층을 더하면 적중률이 작업 집합 대비 용량만큼 오릅니다" },
      { id: "break-even", title: "4. 옮길까 다시 계산할까는 대역폭 하나로 갈립니다: 3.3 GB/s" },
      { id: "piece-size", title: "5. 조각이 작으면 선로가 빨라도 실효 대역폭이 기준선 아래로 내려갑니다" },
      { id: "compression", title: "6. 느린 망은 KV를 줄여서 보내고, 그래도 느린 조각만 다시 계산합니다" },
      { id: "connector", title: "7. 엔진과 저장소 사이에는 연결부가 있고, 스케줄러와 워커가 일을 나눕니다" },
      { id: "network", title: "8. 노드 밖으로 나가는 순간 사본은 망 위의 한 줄이 됩니다" },
      { id: "limits", title: "9. 한계: 접두가 정확히 같아야 하고, 내리는 쪽의 복사도 선로를 씁니다" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/kv-cache-tiering-offload-vs-recompute"),
  },
  {
    slug: "sglang-runtime-anatomy",
    title: "SGLang 런타임: 한 토큰 칸 KV와 미리 세는 출력, 겹치는 스케줄러",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 같은 4,096칸에 3개를 받을지 20개를 받을지는 장부가 정합니다" },
      { id: "black-box", title: "2. 스케줄러는 매 step 세 가지를 정합니다" },
      { id: "small-case", title: "3. 입력 200, 상한 1,000, 실제 300인 요청을 넣어 봅니다" },
      { id: "picture", title: "4. 세 장부를 같은 막대 위에 그려 봅니다" },
      { id: "why", title: "5. 출력 길이를 모르니 세 장부 모두 무언가를 포기합니다" },
      { id: "names", title: "6. 칸, 표, 비율, 되돌리기, 겹치기에 이름을 붙입니다" },
      { id: "request-trace", title: "7. 요청 D 하나를 도착부터 반환까지 따라갑니다" },
      { id: "kv-pool", title: "8. 칸 번호 표와 층별 KV 배열을 원문에서 봅니다" },
      { id: "admission-source", title: "9. 새 요청은 1,201칸, 실행 중 요청은 남은 출력×비율로 셉니다" },
      { id: "ratio-decay", title: "10. 비율은 step마다 0.001003씩 내려가 0.098에서 멈춥니다" },
      { id: "retract", title: "11. 칸이 모자라면 출력이 가장 적은 요청부터 대기열로 돌려보냅니다" },
      { id: "overlap-loop", title: "12. CPU는 한 batch 앞서 고르고 결과는 한 step 늦게 읽습니다" },
      { id: "overlap-edges", title: "13. 길이로 끝날 요청은 미리 빼고, EOS로 끝날 요청은 한 token을 더 계산합니다" },
      { id: "backends", title: "14. attention 커널은 갈아 끼우는 부품이고 장부가 엔진의 성격입니다" },
      { id: "paper-sglang-v04", title: "15. SGLang 팀은 겹치기로 1.1배를 보고했습니다" },
      { id: "boundary", title: "16. 추정이 빗나가는 조건을 알고 세 장부 중 하나를 고릅니다" },
      { id: "prediction-questions", title: "17. 같은 요청으로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/sglang-runtime-anatomy"),
  },
  {
    slug: "vllm-spec-decode",
    title: "추측 디코딩 기본 원리와 vLLM 구현: 분포·첫 거부·KV·손익",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 결론부터: 후보를 한 번에 채점해 여러 토큰을 확정합니다" },
      { id: "black-box", title: "2. 왜 여러 토큰을 확정하면 큰 모델 실행이 줄어들까요?" },
      { id: "small-case", title: "3. 앞의 둘을 남기고 셋째를 A로 바꿉니다" },
      { id: "causal-stop", title: "4. 첫 거부 뒤의 후보는 다른 앞 문장을 가정했습니다" },
      { id: "why-components", title: "5. 출력 규칙과 다음 계산 기록을 함께 맞춰야 합니다" },
      { id: "names", title: "6. 네 동작에 이름을 붙입니다" },
      { id: "request-trace", title: "7. 후보 준비부터 다음 회차까지 한 요청을 추적합니다" },
      { id: "distribution-proof", title: "8. 수락 경로와 교체 경로를 더하면 기준 모델 분포가 됩니다" },
      { id: "state-commit", title: "9. 출력은 일곱 자리지만 유효 KV는 여섯 자리입니다" },
      { id: "acceptance-tail", title: "10. 평균 확정 수는 첫 거부가 어디서 나는지를 모두 더한 값입니다" },
      { id: "serving-break-even", title: "11. 평균 2.7731개를 확정해도 한 회차가 33ms면 느립니다" },
      { id: "boundary", title: "12. 후보 방식보다 먼저 분포·상태·전체 시간을 확인합니다" },
      { id: "prediction-questions", title: "13. 결론에서 생긴 세 질문에 답해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/vllm-spec-decode"),
  },
  {
    slug: "speculative-decoding-variants",
    title: "추측 디코딩 변형 비교: Medusa·LayerSkip·MTP·SuffixDecoding",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 결론부터: 큰 모델의 한 번 검증으로 여러 토큰을 확정합니다" },
      { id: "black-box", title: "2. 왜 여러 토큰을 확정하면 생성 횟수가 줄어들까요?" },
      { id: "small-case", title: "3. R·A·Y 세 토큰을 한 번의 큰 모델 실행으로 확인합니다" },
      { id: "structure", title: "4. 후보를 길게 쓸수록 첫 오답 뒤가 모두 버려집니다" },
      { id: "why-components", title: "5. 바꿀 수 있는 곳은 후보의 출처와 후보의 모양 두 곳입니다" },
      { id: "names", title: "6. 이 과정을 추측 디코딩이라고 부릅니다" },
      { id: "request-trace", title: "7. 일곱 후보에서 RAY 한 경로만 확정합니다" },
      { id: "variants", title: "8. 변형마다 어느 비용을 줄이고 무엇을 더 내는지 따로 봅니다" },
      { id: "layer-skip", title: "9. LayerSkip은 모델 두 벌 대신 같은 모델의 앞층과 뒷층을 나눉니다" },
      { id: "mtp", title: "10. MTP는 이미 고른 토큰과 앞 상태로 다음 후보를 만듭니다" },
      { id: "suffix", title: "11. SuffixDecoding은 과거 문장이 반복될 때 후보를 검색합니다" },
      { id: "cost", title: "12. 이득은 이름이 아니라 한 회차의 시간 장부로 결정됩니다" },
      { id: "correctness", title: "13. 빨라져도 원래 모델의 답을 바꾸면 괜찮을까요?" },
      { id: "boundary", title: "14. 결국 줄여야 하는 것은 큰 모델의 순차 실행 횟수입니다" },
      { id: "prediction-questions", title: "15. 결론에서 생긴 꼬리 질문에 답해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/speculative-decoding-variants"),
  },
  {
    slug: "speculation-length-adaptation",
    title: "추측 길이를 실행 중에 바꾸기: 요청마다 K가 다르면 누가 정하나",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 같은 서버에서 코드 요청은 빨라지는데 잡담은 그대로입니다" },
      { id: "fixed-k-ledger", title: "2. 고정한 K 하나는 쉬운 요청과 어려운 요청 중 한쪽을 손해 봅니다" },
      { id: "signal", title: "3. 미리 보는 신호는 약하고, 검증 뒤에 얻는 신호는 늦지만 안정을 알려 줍니다" },
      { id: "per-request", title: "4. 요청마다 최근의 출렁임으로 K를 깎아 정합니다" },
      { id: "batch-cap", title: "5. 요청별 길이를 그대로 쓰면 가장 긴 요청이 나머지를 붙잡습니다" },
      { id: "other-controls", title: "6. 길이를 정하는 신호는 하나가 아니라 여러 갈래입니다" },
      { id: "limits", title: "7. 이득은 최적 고정값에 가깝다는 것이고, 한 걸음 늦는 신호가 한계입니다" },
      { id: "sources", title: "8. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "9. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/speculation-length-adaptation"),
  },
  {
    slug: "multi-adapter-serving",
    title: "여러 adapter 서빙: 한 base 위에 고객별 LoRA와 soft prompt를 얹는 비용",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 고객 천 명의 미세조정 모델을 GPU 한 벌로 서빙할 수 있을까요?" },
      { id: "black-box", title: "2. 요청은 입력과 adapter 이름을 함께 가져옵니다" },
      { id: "small-case", title: "3. adapter 하나는 26 MiB, 천 개면 base보다 큽니다" },
      { id: "batch-picture", title: "4. 같은 adapter를 쓰는 token끼리 모으면 adapter를 한 번만 읽습니다" },
      { id: "why-three", title: "5. 한 batch에 섞는 순간 kernel, 메모리, 적재가 같이 문제가 됩니다" },
      { id: "names", title: "6. 줄이는 곱, 펼치는 곱, 공용 page, 두 층의 cache에 이름을 붙입니다" },
      { id: "request-trace", title: "7. 처음 보는 adapter C 요청 하나를 끝까지 따라갑니다" },
      { id: "kernel-source", title: "8. 실제 kernel은 정렬 표로 구간을 나누고 메모리 읽기에 묶입니다" },
      { id: "memory", title: "9. 고정 슬롯은 최대 rank만큼, Unified Paging은 실제 rank만큼 잡습니다" },
      { id: "loading", title: "10. GPU 슬롯과 CPU 보관을 다른 한도의 LRU로 관리합니다" },
      { id: "admission", title: "11. scheduler는 KV와 함께 adapter 자리도 세고 들입니다" },
      { id: "prompt-tuning", title: "12. prompt tuning은 가중치 대신 입력 앞에 학습된 token 20개를 붙입니다" },
      { id: "cache-key", title: "13. prefix cache의 key에 adapter와 가상 token의 정체가 들어가야 합니다" },
      { id: "boundary", title: "14. 수가 맞아도 지연, rank 차이, 품질은 따로 확인합니다" },
      { id: "review-questions", title: "15. 같은 사례로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/multi-adapter-serving"),
  },
  {
    slug: "kv-cache-fundamentals",
    title: "KV Cache 기초: Query · Key · Value와 GQA memory shape",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 앞에서 계산한 결과를 남겨 답변을 이어 씁니다"
  },
  {
    "id": "black-box",
    "title": "2. 새 위치 하나와 과거 기록을 받아 다음 계산으로 넘깁니다"
  },
  {
    "id": "small-case",
    "title": "3. 세 위치의 기록 48byte에 한 위치를 더합니다"
  },
  {
    "id": "inside-cache",
    "title": "4. 현재 질문과 남길 기록의 수명을 나눕니다"
  },
  {
    "id": "why-cache",
    "title": "5. 과거 질문은 다음 위치에서 다시 쓰지 않습니다"
  },
  {
    "id": "kv-shape",
    "title": "6. 조회와 기록에 Q·K·V라는 이름을 붙입니다"
  },
  {
    "id": "request-trace",
    "title": "7. 새 K와 V를 먼저 붙이고 네 위치를 읽습니다"
  },
  {
    "id": "attention-read",
    "title": "8. 같은 네 기록에서 출력 (2.5, 5)를 얻습니다"
  },
  {
    "id": "kv-shape-sharing",
    "title": "9. Q 4개를 유지하며 기록을 4·2·1벌로 나눕니다"
  },
  {
    "id": "shape-layout",
    "title": "10. 현재 Q의 길이 1과 저장 K/V의 길이 4를 구분합니다"
  },
  {
    "id": "source-repeat-kv",
    "title": "11. 실제 repeat_kv는 0·0·1·1 순서로 짝지웁니다"
  },
  {
    "id": "source-cache-update",
    "title": "12. 실제 DynamicLayer는 위치 축에 새 기록을 잇습니다"
  },
  {
    "id": "paper-mqa",
    "title": "13. MQA 원문은 K/V의 head 축을 없앱니다"
  },
  {
    "id": "paper-gqa",
    "title": "14. GQA 원문은 묶음별 평균 뒤 다시 학습합니다"
  },
  {
    "id": "kv-shape-formula",
    "title": "15. 같은 셈을 모든 층에 더해 토큰당 byte를 구합니다"
  },
  {
    "id": "model-configs",
    "title": "16. 실제 설정에서 KV를 남기는 층을 셉니다"
  },
  {
    "id": "kv-shape-runtime",
    "title": "17. Gemma는 local과 global의 폭을 따로 셉니다"
  },
  {
    "id": "cache-representation-design",
    "title": "18. 같은 기록을 더 작은 공통 숫자로 나타낼 수 있습니다"
  },
  {
    "id": "mla-vs-gqa",
    "title": "19. MLA는 매번 전체 K/V를 펼치지 않아도 됩니다"
  },
  {
    "id": "position-key",
    "title": "20. 위치 회전용 기록은 별도 경로에 남습니다"
  },
  {
    "id": "parallel-budget",
    "title": "21. GPU 한 장의 저장량과 모델 전체를 구분합니다"
  },
  {
    "id": "capacity-bandwidth",
    "title": "22. 저장량이 4분의 1이어도 전체 시간은 따로 계산합니다"
  },
  {
    "id": "boundary",
    "title": "23. 재사용 조건과 실제 할당을 확인합니다"
  },
  {
    "id": "prediction-questions",
    "title": "24. 값을 바꾸기 전에 다음 결과를 예상해 보세요"
  }
  ],
    component: () => import("@/pages/articles/ai/kv-cache-fundamentals"),
  },
  {
    slug: "llm-token-big-picture",
    title: "토큰 하나가 나오기까지: LLM 추론 큰 그림",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 질문 하나가 첫 글자로 돌아오기까지" },
      { id: "stopwatch", title: "2. 첫 글자까지의 시간은 클라이언트 스톱워치로 잽니다" },
      { id: "token-ids", title: "3. 글자는 정수 ID가 되고, ID는 표의 행 번호입니다" },
      { id: "layers", title: "4. 벡터는 32개 층을 지나며 갱신될 뿐 토큰이 되지 않습니다" },
      { id: "inside-layer", title: "5. 한 층 안에서 Q와 K로 채점하고 V를 섞습니다" },
      { id: "previous-tokens", title: "6. 이전 토큰을 본다는 말은 표의 모든 줄을 다시 채점한다는 뜻입니다" },
      { id: "kv-cache", title: "7. KV 캐시는 K와 V만 쌓고 Q는 버립니다" },
      { id: "kv-size", title: "8. 토큰 하나의 K·V는 128 KiB입니다" },
      { id: "batch", title: "9. KV 총량이 같아도 배치가 서버 출력을 네 배로 만듭니다" },
      { id: "moe", title: "10. MoE는 FFN 자리만 바꾸고 저장과 연산을 떼어 놓습니다" },
      { id: "moe-batch", title: "11. 같은 연산 수에서도 전문가 선택이 속도를 바꿉니다" },
      { id: "limits", title: "12. 이 지도가 일부러 그리지 않은 것" },
      { id: "prediction-questions", title: "13. 조건을 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/llm-token-big-picture"),
  },
  {
    slug: "kv-cache-quantization",
    title: "KV cache 양자화: 8비트로 쓰고 읽을 때 생기는 두 지점",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. KV를 8비트로 저장하면 무엇이 두 배가 되고 무엇이 새로 생기나요?" },
      { id: "black-box", title: "2. 쓰는 kernel과 읽는 kernel 사이에 scale 하나가 끼어듭니다" },
      { id: "small-case", title: "3. token 하나의 KV는 128KiB에서 64KiB가 됩니다" },
      { id: "round-trip", title: "4. 네 값을 나눴다 곱하면 큰 값 하나만 크게 틀어집니다" },
      { id: "why-scale", title: "5. FP8은 비율 없이도 저장되지만 448을 넘는 값은 잘립니다" },
      { id: "names", title: "6. 쓰기 양자화와 읽기 역양자화 사이의 비율을 scale이라고 부릅니다" },
      { id: "granularity", title: "7. scale을 잘게 둘수록 오차는 줄고 부가 저장량은 늘어납니다" },
      { id: "trace", title: "8. token 하나의 key는 보정, 쓰기, 읽기 세 번 scale을 만납니다" },
      { id: "scale-source", title: "9. vLLM은 첫 batch의 최댓값을 200 자리에 놓습니다" },
      { id: "write-kernel", title: "10. 쓰기 kernel은 주소 계산을 그대로 두고 값만 바꿉니다" },
      { id: "engines", title: "11. 엔진마다 scale을 두는 단위가 다릅니다" },
      { id: "kivi", title: "12. key와 value는 큰 값이 몰리는 방향이 달라 다르게 묶습니다" },
      { id: "boundary", title: "13. 두 배의 자리는 두 배의 처리량이나 같은 품질을 보장하지 않습니다" },
      { id: "review-questions", title: "14. 같은 사례로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/kv-cache-quantization"),
  },
  {
    slug: "flash-attention-io-aware-kernel",
    title: "FlashAttention: 점수를 저장하지 않고 같은 답을 구하는 과정",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1 · 같은 답을 더 적은 왕복으로 구한다"
  },
  {
    "id": "black-box",
    "title": "2 · 점수와 값을 받아 가중평균을 돌려준다"
  },
  {
    "id": "case",
    "title": "3 · 네 항을 한 번에 계산하면 7.376113이다"
  },
  {
    "id": "picture",
    "title": "4 · 조각을 버리고 기준값과 두 합만 남긴다"
  },
  {
    "id": "need",
    "title": "5 · 계산보다 중간 행렬의 왕복이 커질 수 있다"
  },
  {
    "id": "names",
    "title": "6 · FlashAttention은 attention 행렬의 저장을 피하는 구현이다"
  },
  {
    "id": "mechanism",
    "title": "7 · 옛 합의 기준을 옮기면 중간 행렬이 필요 없다"
  },
  {
    "id": "source",
    "title": "8 · 공식 코드의 row_scale에 e⁻²를 넣는다"
  },
  {
    "id": "comparison",
    "title": "9 · FA4는 지수 계산과 온칩 이동도 함께 겹친다"
  },
  {
    "id": "limits",
    "title": "10 · 같은 shape와 오차 기준으로 시간을 재야 한다"
  }
  ],
    component: () => import("@/pages/articles/ai/flash-attention-io-aware-kernel"),
  },
  {
    slug: "attention-kernel-anatomy-and-backends",
    title: "Attention 커널: 같은 답을 나눠 계산하고 구현을 고르는 과정",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1 · 여덟 위치의 값을 섞되 미래는 보지 않는다"
  },
  {
    "id": "black-box",
    "title": "2 · 허용한 위치와 입력 값이 출력의 계약을 정한다"
  },
  {
    "id": "case",
    "title": "3 · 같은 여덟 값을 둘씩 묶어 처리한다"
  },
  {
    "id": "picture",
    "title": "4 · 저장 공간, 작업 조각, 남길 상태를 나눈다"
  },
  {
    "id": "why",
    "title": "5 · 나누는 목적과 나눈 뒤의 비용을 함께 본다"
  },
  {
    "id": "names",
    "title": "6 · 이미 계산한 역할에 이름을 붙인다"
  },
  {
    "id": "anatomy",
    "title": "7 · 곱셈 두 번과 지수 호출을 별도로 센다"
  },
  {
    "id": "causal",
    "title": "8 · 10조각과 36개 연결을 원문 범위에 대입한다"
  },
  {
    "id": "split-merge",
    "title": "9 · 부분 평균에 그 부분의 비중을 곱해 합친다"
  },
  {
    "id": "split-source",
    "title": "10 · 실제 구현은 부분 결과를 쓰고 다른 커널로 합친다"
  },
  {
    "id": "regimes",
    "title": "11 · 배열의 크기와 실제로 이동한 바이트를 구별한다"
  },
  {
    "id": "large-ledger",
    "title": "12 · 큰 입력의 비율도 측정 조건과 함께 읽는다"
  },
  {
    "id": "generations",
    "title": "13 · 출력 행을 나누면 부분 출력을 합치는 일이 줄어든다"
  },
  {
    "id": "pipeline",
    "title": "14 · 한 조각의 의존성과 여러 조각의 겹치기를 나눈다"
  },
  {
    "id": "scheduling",
    "title": "15 · 긴 일감부터 놓는 설명은 배정 주체를 밝혀야 한다"
  },
  {
    "id": "backends",
    "title": "16 · 먼저 가능한 구현을 찾고 그 안의 설정을 고른다"
  },
  {
    "id": "backend-source",
    "title": "17 · vLLM은 명시한 부적합 구현을 예외로 처리한다"
  },
  {
    "id": "autotune-source",
    "title": "18 · Triton의 실제 후보는 36개에서 걸러진다"
  },
  {
    "id": "triton-trace",
    "title": "19 · 튜토리얼은 대각선과 그 아래를 다른 구간으로 처리한다"
  },
  {
    "id": "limits",
    "title": "20 · 새 구현의 이름보다 같은 입력의 결과를 비교한다"
  },
  {
    "id": "review",
    "title": "21 · 마지막 위치의 결과를 다시 예측한다"
  }
  ],
    component: () => import("@/pages/articles/ai/attention-kernel-anatomy-and-backends"),
  },
  {
    slug: "tensorrt-llm-kv-cache-and-kernels",
    title: "TensorRT-LLM과 vLLM: 같은 paged KV, 다른 예약·배치·kernel",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 같은 KV pool인데 한쪽은 4개, 다른 쪽은 10개를 받습니다" },
      { id: "black-box", title: "2. 엔진은 매 step 같은 네 가지를 정합니다" },
      { id: "small-case", title: "3. 프롬프트 200, 한도 1,000, 실제 300인 요청을 셉니다" },
      { id: "picture", title: "4. 미리 떼어 두면 칸이 남고, 나중에 받으면 내보낼 일이 생깁니다" },
      { id: "why", title: "5. 내보낸 요청은 지금까지의 KV를 다시 계산합니다" },
      { id: "names", title: "6. 끝까지 예약하는 정책을 GUARANTEED_NO_EVICT라고 부릅니다" },
      { id: "trace", title: "7. 다섯째 요청이 기다리는 이유를 한 step 안에서 따라갑니다" },
      { id: "reservation-source", title: "8. 실제 코드도 출력 한도까지 더해서 셉니다" },
      { id: "pool-layout", title: "9. block 하나가 모든 층을 담는지에 따라 복사 횟수가 달라집니다" },
      { id: "reuse", title: "10. 32칸 중 20칸만 같아도 복사해서 이어 씁니다" },
      { id: "retention", title: "11. 오래된 system prompt도 우선순위가 높으면 남습니다" },
      { id: "attention-op", title: "12. RoPE와 KV 쓰기를 attention 앞의 한 kernel에 합칩니다" },
      { id: "xqa", title: "13. 생성 단계는 KV head 하나를 query 8개가 함께 읽습니다" },
      { id: "shared-kernels", title: "14. kernel은 서로 빌려 쓰고 정책은 엔진에 남습니다" },
      { id: "prediction-questions", title: "15. 같은 요청에서 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/tensorrt-llm-kv-cache-and-kernels"),
  },
  {
    slug: "inference-engine-design-axes",
    title: "추론 엔진 비교: 같은 요청을 다섯 결정이 다르게 처리합니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 같은 요청을 넣어도 엔진마다 받는 수가 3개에서 19개까지 다릅니다" },
      { id: "black-box", title: "2. 네 엔진 모두 고르는 부품, 저장하는 부품, 계산하는 부품을 갖습니다" },
      { id: "small-case", title: "3. 입력 200, 상한 1,000, 실제 300인 요청을 4,096칸에 넣습니다" },
      { id: "kv-unit", title: "4. 저장 단위의 빈칸은 요청당 많아야 한 단위입니다" },
      { id: "reservation", title: "5. 아직 만들지 않은 출력을 얼마나 떼어 두는지가 받는 수를 정합니다" },
      { id: "names", title: "6. 다섯 결정에 엔진들이 쓰는 이름을 붙입니다" },
      { id: "reuse", title: "7. 같은 system prompt 1,000 token을 네 엔진이 다르게 찾아냅니다" },
      { id: "overlap", title: "8. 세 엔진은 CPU 준비를 GPU 계산 뒤로 숨기고 결과를 한 step 늦게 읽습니다" },
      { id: "kernels", title: "9. attention kernel은 엔진끼리 빌려 쓰는 부품이 되었습니다" },
      { id: "choice", title: "10. 작업의 출력 길이와 공유 앞부분, 기기 수가 고를 결정을 정합니다" },
      { id: "review", title: "11. 같은 요청으로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/inference-engine-design-axes"),
  },
  {
    slug: "hybrid-kv-cache-allocation",
    title: "Hybrid KV Cache: Local·Global layer와 block 회수",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "읽기 범위와 보관 범위는 다르다" },
      {
        id: "kv-cache",
        title: "Local layer가 KV 보존 길이를 줄이는 방식",
        subsections: [
          {
            id: "spec-vllm-hybrid",
            title: "vLLM hybrid allocator의 구현 경계",
          },
          {
            id: "paper-pagedattention",
            title: "PagedAttention의 block table",
          },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/hybrid-kv-cache-allocation"),
  },
  {
    slug: "sliding-window-kv-and-attention-sinks",
    title: "Sliding window KV와 attention sink: 창 밖 기록을 버릴 때 남겨야 할 것",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 창 밖 기록을 버릴 때 무엇은 남겨야 하나요?" },
      { id: "black-box", title: "2. 입력은 지금까지 계산한 token 수와 창 크기, 출력은 쥐고 있을 block입니다" },
      { id: "small-case", title: "3. 창 8, block 4라면 token 20개에서 block 2개만 쥡니다" },
      { id: "ring-buffer", title: "4. 고리 버퍼는 가장 오래된 처음 token부터 덮습니다" },
      { id: "why-sink", title: "5. softmax는 합이 1이라 볼 것이 없어도 어딘가에 무게를 둡니다" },
      { id: "names", title: "6. sink는 softmax 분모에 들어가는 항 하나로 볼 수 있습니다" },
      { id: "trace", title: "7. gpt-oss 요청 하나에서 창 층은 token마다 block 경계를 확인합니다" },
      { id: "vllm-source", title: "8. vLLM은 n − W + 1을 block 수로 내려 앞쪽을 null block으로 바꿉니다" },
      { id: "trt-source", title: "9. TensorRT-LLM은 창보다 block 하나 더 쌓일 때 맨 앞 block을 뗍니다" },
      { id: "streaming-llm", title: "10. StreamingLLM은 sink를 남기고 위치 번호를 cache 안에서 다시 매깁니다" },
      { id: "sink-variants", title: "11. 엔진 안의 sink는 세 가지 다른 물건입니다" },
      { id: "boundary", title: "12. sink를 남겨도 창 밖 내용을 기억하게 되지는 않습니다" },
      { id: "review-questions", title: "13. 같은 사례로 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/sliding-window-kv-and-attention-sinks"),
  },
  {
    slug: "llm-serving-capacity",
    title: "LLM Serving Capacity: KV pool · 로그 검산 · Admission",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "Memory 숫자를 사용자 수로 바로 부르지 않기" },
      {
        id: "capacity",
        title: "KV byte를 요청 수용량으로 바꾸기",
        subsections: [
          { id: "capacity-sliding", title: "Sliding-window 할당 계산" },
          { id: "capacity-logs", title: "vLLM 로그의 단위 검산" },
          { id: "capacity-admission", title: "요청 분포 기반 수용량" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/llm-serving-capacity"),
  },
  {
    slug: "qwen36-hybrid-architecture",
    title: "Qwen3.6-27B 아키텍처: Attention과 DeltaNet의 두 기억",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "3 DeltaNet + 1 Attention을 16번 반복" },
      {
        id: "attention-kv",
        title: "GQA와 token마다 커지는 KV cache",
        subsections: [
          { id: "kv-bytes", title: "BF16 token당 64 KiB 계산" },
          { id: "paper-qwen36-config", title: "Qwen3.6 공식 config 읽기" },
        ],
      },
      {
        id: "deltanet-state",
        title: "DeltaNet의 고정 recurrent state와 delta rule",
        subsections: [
          { id: "delta-update", title: "읽은 오차만 고쳐 쓰기" },
          { id: "state-bytes", title: "FP32 core state 144 MiB 계산" },
          { id: "paper-gated-deltanet", title: "Gated DeltaNet 원 논문" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/qwen36-hybrid-architecture"),
  },
  {
    slug: "qwen36-hybrid-runtime",
    title: "Qwen3.6 하이브리드 런타임: Prefill · Decode · State Commit",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "두 cache를 한 request state로 관리" },
      {
        id: "hybrid-runtime",
        title: "길이 비례 KV와 request당 고정 state",
        subsections: [{ id: "tp-split", title: "TP에서 state와 KV가 나뉘는 축" }],
      },
      {
        id: "prefix-transaction",
        title: "Prefill·decode·MTP의 prefix transaction",
        subsections: [
          { id: "state-commit", title: "두 cache를 같은 경계에 commit" },
          { id: "paper-vllm-hybrid", title: "vLLM hybrid cache 설계" },
          {
            id: "paper-transformers-runtime",
            title: "Transformers recurrent reference",
          },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/qwen36-hybrid-runtime"),
  },
  {
    slug: "qwen36-long-context-deployment",
    title: "Qwen3.6 Long Context: mRoPE · Multimodal · 48 GiB 배포",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "위치·memory·retrieval을 분리" },
      {
        id: "position-modal",
        title: "Partial multimodal RoPE와 visual token",
        subsections: [
          { id: "partial-rope", title: "256차원 중 64차원 rotary" },
          {
            id: "paper-qwen36-model-context",
            title: "Qwen 공식 context support",
          },
          {
            id: "paper-transformers-qwen35-context",
            title: "Transformers reference path",
          },
        ],
      },
      {
        id: "memory-profile",
        title: "48 GiB known floor와 미지수",
        subsections: [
          { id: "qwen-known-floor", title: "262K profile의 44.89 GiB 바닥" },
          {
            id: "paper-qwen36-weights-context",
            title: "공식 checkpoint payload 근거",
          },
        ],
      },
      {
        id: "release-check",
        title: "Architecture·memory·kernel·quality receipt",
      },
    ],
    component: () =>
      import("@/pages/articles/ai/qwen36-long-context-deployment"),
  },
  {
    slug: "qwen38-flash-next-architecture",
    title: "Qwen3.8-Flash-Next는 선형과 희소 attention을 층마다 나눠 씁니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "48층을 선형 36개와 희소 12개로 나눕니다" },
      {
        id: "qsa-index",
        title: "희소 attention은 블록을 먼저 고르고 원본을 읽습니다",
        subsections: [
          { id: "qsa-budget", title: "2048 토큰 예산이 자리 2051개를 잡는 이유" },
          { id: "paper-native-sparse-attention", title: "선행 논문이 물려준 아이디어" },
        ],
      },
      {
        id: "gated-residual",
        title: "층 사이를 잇는 통로가 네 갈래로 늘어납니다",
        subsections: [{ id: "paper-hyper-connections", title: "Hyper-Connections가 보인 것" }],
      },
      { id: "ple-ngram", title: "n-gram 임베딩은 한 층에만 붙고 표는 51B입니다" },
      { id: "param-classes", title: "125B와 51B와 6B는 서로 다른 회계입니다" },
      { id: "request-state", title: "요청 하나가 남기는 상태는 세 종류입니다" },
    ],
    component: () => import("@/pages/articles/ai/qwen38-flash-next-architecture"),
  },
  {
    slug: "model-vram-budgeting",
    title: "모델 VRAM 계산: 가중치 · KV Cache · Runtime Headroom",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "모델 이름에서 OOM 판정까지" },
      {
        id: "weight-residency",
        title: "Parameter와 dtype에서 weight floor 계산",
        subsections: [
          { id: "weight-estimate", title: "Mixed-dtype payload 공식" },
          { id: "dtype-ledger", title: "BF16·FP8 weight ledger Viz" },
        ],
      },
      {
        id: "runtime-state",
        title: "KV·recurrent state·workspace 분리",
        subsections: [
          { id: "kv-state", title: "Context와 concurrency의 성장축" },
          { id: "known-floor", title: "Known floor와 physical peak" },
        ],
      },
      {
        id: "moe-serving-boundary",
        title: "MoE total·active·request 세 장부",
        subsections: [
          { id: "paper-qwen3-next", title: "Qwen3-Next total/active 적용 예" },
          { id: "paper-nvfp4", title: "NVFP4 format과 artifact 경계" },
        ],
      },
      {
        id: "admission-logs",
        title: "Admission과 기동 로그 receipt",
        subsections: [
          { id: "paper-safetensors", title: "Safetensors metadata 경계" },
          { id: "paper-qwen-weights", title: "Qwen BF16 payload 적용 예" },
          { id: "paper-vllm-memory", title: "vLLM physical allocation 경계" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/model-vram-budgeting"),
  },
  {
    slug: "llama-cpp-local-inference",
    title: "llama.cpp: 한 대의 기기에 맞추는 KV cell 배열과 블록 양자화",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 작은 기기 한 대에 8B 모델과 네 대화를 맞춥니다" },
      { id: "black-box", title: "2. 입력은 token과 대화 번호, 출력은 다음 token 점수입니다" },
      { id: "small-case", title: "3. 16칸 배열에 두 대화를 적어 봅니다" },
      { id: "picture", title: "4. 칸마다 위치 하나와 대화 표시 묶음을 적습니다" },
      { id: "why-mask", title: "5. 주소 표 대신 지우기를 쓰면 표가 없어지고 읽을 칸이 늘어납니다" },
      { id: "names", title: "6. 칸·대화 표시·지우는 표에 이름을 붙입니다" },
      { id: "request-trace", title: "7. B의 decode 한 step을 cell 찾기부터 mask까지 따라갑니다" },
      { id: "cells-source", title: "8. 원문의 cell은 pos 배열과 bitset 배열 두 개입니다" },
      { id: "mask-source", title: "9. find_slot·get_n_kv·mask 세 함수가 7절의 단계입니다" },
      { id: "streams", title: "10. 배열을 slot마다 나눌지 하나로 둘지가 상한과 낭비를 정합니다" },
      { id: "k-quant-block", title: "11. Q4_K는 가중치 256개를 배율 16 byte와 4비트 값 128 byte에 담습니다" },
      { id: "integer-dot", title: "12. 활성값도 int8로 바꾸면 곱셈을 정수로 끝내고 배율은 마지막에 한 번 곱합니다" },
      { id: "layer-offload", title: "13. -ngl은 뒤쪽 층부터 GPU에 두고 앞쪽 층은 CPU가 계산합니다" },
      { id: "boundary", title: "14. 대화가 적고 기기가 하나일 때 맞는 설계이고, 그 밖에서는 비용이 드러납니다" },
      { id: "prediction-questions", title: "15. 같은 기기에서 다음 경계를 예상해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/llama-cpp-local-inference"),
  },
  {
    slug: "on-device-llm-constraints",
    title: "주머니 속 모델: 메모리 대역폭, 발열, 그리고 NPU",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "1. 15억 파라미터 모델이 폰에서 초당 몇 토큰을 낼까" },
      { id: "bandwidth", title: "2. 토큰 하나는 가중치 한 바퀴를 읽는 값" },
      { id: "cards", title: "3. 모델 카드의 속도 두 줄에서 읽히는 것" },
      { id: "npu", title: "4. NPU는 어디서 이기고 어디서 질까" },
      { id: "heat", title: "5. 오래 돌리면 느려지고, 전기도 먹는다" },
      { id: "reading", title: "6. 공급자의 속도 한 줄을 읽는 다섯 질문" },
      { id: "sources", title: "7. 직접 열어 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "8. 숫자를 바꾸면 결과를 예측해 보세요" },
    ],
    component: () => import("@/pages/articles/ai/on-device-llm-constraints"),
  },
  {
    slug: "expert-parallelism-moe-systems",
    title: "Expert parallelism은 all-to-all 통신량이 expert 계산 시간을 넘지 않게 설계합니다",
    subcategory: "ai-llm-serving",
    sections: [
      {
            "id": "overview",
            "title": "1 · 선택한 계산기가 다른 GPU에 있으면 입력을 옮겨야 한다"
      },
      {
            "id": "black-box",
            "title": "2 · 입력·expert 번호·가중치를 받아 결합 결과를 돌려준다"
      },
      {
            "id": "case",
            "title": "3 · token 37은 8192바이트를 두 곳에 보낸다"
      },
      {
            "id": "picture",
            "title": "4 · 입력을 보내고 결과를 원래 위치로 돌려놓는다"
      },
      {
            "id": "need",
            "title": "5 · weight를 나눈 절약과 token 이동을 함께 계산한다"
      },
      {
            "id": "names",
            "title": "6 · Expert parallelism은 expert의 배치 축을 나눈다"
      },
      {
            "id": "mechanism",
            "title": "7 · 평균 바이트와 가장 늦은 GPU를 함께 본다"
      },
      {
            "id": "source",
            "title": "8 · EPBuffer는 배정 결과와 유효 수신 범위를 함께 전달한다"
      },
      {
            "id": "comparison",
            "title": "9 · 전송 공유와 expert 복제는 서로 다른 비용을 바꾼다"
      },
      {
            "id": "limits",
            "title": "10 · 작은 decode에서는 고정 지연이 남는다"
      }
  ],
    component: () => import("@/pages/articles/ai/expert-parallelism-moe-systems"),
  },
  {
    slug: "tensor-and-pipeline-parallel-inference",
    title: "Tensor, pipeline, data, context parallel 은 나누는 축이 달라 통신도 다릅니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "axes", title: "네 parallel 축이 나누는 차원과 통신" },
      { id: "tensor-parallel", title: "TP 의 column·row 분할과 layer 당 all-reduce 두 번", subsections: [{ id: "paper-megatron", title: "Megatron-LM 의 분할 근거" }] },
      { id: "collectives", title: "All-reduce·reduce-scatter·all-gather 와 α + n/B", subsections: [{ id: "paper-nccl", title: "NCCL collective 정의" }] },
      { id: "pipeline-parallel", title: "PP 의 stage·microbatch·bubble 과 latency penalty", subsections: [{ id: "paper-gpipe", title: "GPipe 의 bubble 식" }] },
      { id: "data-parallel", title: "DP replica 와 throughput scaling" },
      { id: "sequence-context-parallel", title: "Sequence·context parallel 과 ring 조건", subsections: [{ id: "paper-ring-attention", title: "Ring Attention 의 c ≥ F/B" }] },
      { id: "decode-impact", title: "Decode 에서 통신 latency 가 TPOT 에 주는 영향" },
    ],
    component: () => import("@/pages/articles/ai/tensor-and-pipeline-parallel-inference"),
  },
  {
    slug: "parallelism-strategy-and-placement",
    title: "Parallelism 전략은 통신 대 계산 비율을 topology 안에서 최소화하는 배치입니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "strategy", title: "Mesh 와 degree 배정, hybrid parallelism" },
      { id: "fabric-tiers", title: "NVSwitch 도메인과 InfiniBand 의 두 계층", subsections: [{ id: "paper-nvlink", title: "NVIDIA NVLink 사양" }] },
      { id: "placement", title: "Topology-aware shard placement 와 세 mesh 후보" },
      { id: "scaling", title: "Strong·weak scaling efficiency", subsections: [{ id: "paper-megatron-scaling", title: "Megatron-LM scaling analysis" }] },
      { id: "overlap-bottleneck", title: "통신 대 계산 비율과 overlap" },
      { id: "procedure", title: "TP·PP·DP degree 선택 절차", subsections: [{ id: "paper-vllm-parallelism", title: "vLLM parallelism 권고" }] },
    ],
    component: () => import("@/pages/articles/ai/parallelism-strategy-and-placement"),
  },
  {
    slug: "mla-kv-replication-and-decode-context-parallel",
    title: "MLA KV는 GPU를 늘려도 줄지 않습니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "GPU 8장인데 긴 대화를 다 못 담는 이유" },
      { id: "black-box", title: "용량을 정하는 입력과 출력" },
      { id: "small-case", title: "층 1개·token 4개의 장당 byte" },
      { id: "why-replicated", title: "query head가 같은 576개를 읽는 이유", subsections: [{ id: "paper-deepseek-v2", title: "DeepSeek-V2 MLA" }] },
      { id: "split-and-merge", title: "token 나눔과 LSE 병합" },
      { id: "names", title: "TP 복제, DCP, LSE 병합, FP8 KV" },
      { id: "trace", title: "Kimi K2.5 200K 대화 추적" },
      { id: "vllm-source", title: "vLLM v0.33.0 원문" },
      { id: "field-report", title: "rtx6kpro 측정표", subsections: [{ id: "paper-rtx6kpro", title: "rtx6kpro kimi-k25.md" }] },
      { id: "costs", title: "속도·정확성·SM120 비용", subsections: [{ id: "paper-vllm-41623", title: "vLLM #41623" }] },
      { id: "agents", title: "긴 문맥 에이전트 상주 수", subsections: [{ id: "paper-agentic-workload", title: "Agentic AI Workload Characteristics" }] },
      { id: "other-architectures", title: "GQA·hybrid·sliding window 대비" },
      { id: "review-questions", title: "예측 질문과 다음 글" },
    ],
    component: () => import("@/pages/articles/ai/mla-kv-replication-and-decode-context-parallel"),
  },
  {
    slug: "serving-architecture-matrix",
    title: "모델 구조가 서빙 장비와 병렬화를 정합니다",
    subcategory: "ai-llm-serving",
    sections: [
      { id: "overview", title: "같은 8장에 긴 대화 1개와 140개" },
      { id: "black-box", title: "config와 GPU 사양이 만드는 다섯 숫자" },
      { id: "small-case", title: "Kimi K2.5 한 행 계산" },
      { id: "why-columns", title: "구조의 세 선택" },
      { id: "names-and-rules", title: "이름과 배치·네트워크 규칙" },
      { id: "node-case", title: "8×RTX PRO 6000 노드 대입" },
      { id: "limits", title: "kernel 지원과 측정 속도" },
    ],
    component: () => import("@/pages/articles/ai/serving-architecture-matrix"),
  },
  {
    slug: "cuda-graph-capture",
    title: "CUDA Graph: 같은 계산의 기록을 다시 실행하는 과정",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 같은 계산을 시키는 준비도 반복됩니다"
  },
  {
    "id": "black-box",
    "title": "2. 입력·작업 목록·실행 결과를 나누어 봅니다"
  },
  {
    "id": "case",
    "title": "3. 입력 3을 네 번 바꾸면 22가 됩니다"
  },
  {
    "id": "picture",
    "title": "4. 바뀌는 것은 계산 사이의 빈 시간입니다"
  },
  {
    "id": "why",
    "title": "5. 순서와 주소를 함께 남기는 이유"
  },
  {
    "id": "names",
    "title": "6. 기록과 재생에 이름을 붙입니다"
  },
  {
    "id": "trace",
    "title": "7. 같은 입력을 끝까지 추적합니다"
  },
  {
    "id": "timing",
    "title": "8. 겹치는 시간은 단순히 더하지 않습니다"
  },
  {
    "id": "mechanics",
    "title": "9. 새 값은 기록에 남은 자리에 넣습니다"
  },
  {
    "id": "graph-anatomy",
    "title": "10. 작업 목록과 실행 가능한 기록을 구별합니다"
  },
  {
    "id": "stream-capture",
    "title": "11. 캡처 중의 Python 실행과 GPU 기록은 다릅니다"
  },
  {
    "id": "wrapper",
    "title": "12. vLLM은 같은 실행 조건의 기록을 찾습니다"
  },
  {
    "id": "shape-padding",
    "title": "13. 다섯 토큰은 여덟 자리로 맞춥니다"
  },
  {
    "id": "implementation",
    "title": "14. 크기 외의 조건도 함께 맞춥니다"
  },
  {
    "id": "graph-compatibility",
    "title": "15. 일반 재생의 제약과 다른 기능을 구별합니다"
  },
  {
    "id": "memory-pool",
    "title": "16. 여러 기록이 같은 공간을 쓸 때의 조건"
  },
  {
    "id": "tradeoffs",
    "title": "17. 반복할수록 준비 비용을 나눠 냅니다"
  },
  {
    "id": "measurements",
    "title": "18. 측정된 시간에서 무엇을 빼도 되는가"
  },
  {
    "id": "research",
    "title": "19. 복사 비용과 다시 시작하는 비용도 연구 대상입니다"
  },
  {
    "id": "limits",
    "title": "20. 같은 답과 같은 측정 범위를 먼저 확인합니다"
  },
  {
    "id": "review",
    "title": "21. 조건을 바꾸어 예측해 봅니다"
  }
  ],
    component: () => import("@/pages/articles/ai/cuda-graph-capture"),
  },
  {
    slug: "launch-overhead-and-cpu-gpu-synchronization",
    title: "CPU 제출과 GPU 대기: 같은 계산의 두 시간표",
    subcategory: "ai-llm-serving",
    sections: [
  {
    "id": "overview",
    "title": "1. 계산이 빨라도 다음 일을 기다릴 수 있습니다"
  },
  {
    "id": "black-box",
    "title": "2. 전달한 일과 끝난 일을 따로 기록합니다"
  },
  {
    "id": "case",
    "title": "3. 같은 두 연산을 세 회 반복합니다"
  },
  {
    "id": "picture",
    "title": "4. 빈 구간을 보면 기다림의 위치가 보입니다"
  },
  {
    "id": "why",
    "title": "5. 두 시계를 맞추는 규칙이 필요합니다"
  },
  {
    "id": "names",
    "title": "6. 역할에 CPU와 GPU의 이름을 붙입니다"
  },
  {
    "id": "async-trace",
    "title": "7. 같은 세 회를 CPU와 GPU에서 추적합니다"
  },
  {
    "id": "waiting-trace",
    "title": "8. 값을 읽는 위치가 다음 준비를 늦춥니다"
  },
  {
    "id": "graph-comparison",
    "title": "9. 묶어서 제출해도 남는 비용을 셉니다"
  },
  {
    "id": "finite-and-steady",
    "title": "10. 첫 완료시간과 반복 간격은 다른 식입니다"
  },
  {
    "id": "measurement",
    "title": "11. 측정 시작과 끝을 먼저 표시합니다"
  },
  {
    "id": "source-item",
    "title": "12. 한 값을 읽는 호출은 어디서 기다릴까요?"
  },
  {
    "id": "source-scope",
    "title": "13. 기다리는 범위와 기다리는 주체를 나눕니다"
  },
  {
    "id": "source-events",
    "title": "14. wait와 synchronize는 다른 native 함수로 갑니다"
  },
  {
    "id": "source-numpy",
    "title": "15. CPU가 값을 읽는지 원문 분기로 확인합니다"
  },
  {
    "id": "copy-overlap",
    "title": "16. 복사를 예약한 것과 복사가 끝난 것은 다릅니다"
  },
  {
    "id": "source-observation",
    "title": "17. 원문 Python 호출이 어디로 내려가는지 관찰합니다"
  },
  {
    "id": "queue-capacity",
    "title": "18. 미완료 작업을 몇 회까지 남길지 정합니다"
  },
  {
    "id": "eos",
    "title": "19. 종료 판정을 늦추면 의미도 바뀔 수 있습니다"
  },
  {
    "id": "replay-diagnosis",
    "title": "20. 시간이 같아도 같은 경로라는 뜻은 아닙니다"
  },
  {
    "id": "limits",
    "title": "21. 빈 시간의 원인과 바꿀 비용을 연결합니다"
  },
  {
    "id": "review",
    "title": "22. 다음 실행을 예측해 봅니다"
  }
  ],
    component: () => import("@/pages/articles/ai/launch-overhead-and-cpu-gpu-synchronization"),
  },
];
