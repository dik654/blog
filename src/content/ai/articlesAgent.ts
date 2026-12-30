import type { Article } from "../types";

export const agentArticles: Article[] = [
  /* ── 1. 프롬프트 기초 ── */
  {
    slug: "prompt-engineering",
    title: "프롬프트 요청 계약: 목표·근거·검증·회귀 평가",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "요청의 조건과 출력 형식 설계하기" },
      { id: "instruction-following", title: "모델은 지시를 따르는 능력도 학습할까?" },
      { id: "instruction-evidence", title: "프롬프트에서 지시와 자료를 구분하는 법" },
      { id: "prompt-layer", title: "여러 층 중 프롬프트가 맡는 역할" },
      { id: "anti-patterns", title: "안티패턴 & 트러블슈팅" },
      { id: "prompt-sensitivity", title: "프롬프트의 표현만 바꿔도 답변이 달라질까?" },
      { id: "prompt-versioning", title: "프롬프트와 모델 설정을 함께 버전 관리하는 법" },
    ],
    component: () => import("@/pages/articles/ai/prompt-engineering"),
  },
  {
    slug: "prompt-reasoning",
    title: "Reasoning prompting: CoT·Self-consistency·Verifier",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Reasoning·answer·verifier 경계" },
      { id: "chain-of-thought", title: "Reasoning path와 외부 검증" },
      { id: "paper-chain-of-thought", title: "Chain-of-Thought 원 논문" },
      { id: "self-consistency", title: "Self-consistency의 답 집계" },
      { id: "paper-self-consistency", title: "Self-consistency 원 논문" },
      { id: "faithfulness", title: "설명의 faithfulness 측정" },
      { id: "paper-cot-faithfulness", title: "Faithfulness 경계" },
    ],
    component: () => import("@/pages/articles/ai/prompt-reasoning"),
  },
  {
    slug: "prompt-few-shot",
    title: "Few-shot prompting: Demonstration·순서·Context 비용",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Demonstration 한 개의 형태" },
      { id: "prompt-roles", title: "시스템 프롬프트와 사용자 프롬프트의 역할" },
      { id: "prompt-template", title: "프롬프트 템플릿의 빈칸을 채우는 법" },
      { id: "few-shot", title: "Few-shot 예시가 다루는 경계 사례와 순서" },
      { id: "example-selection", title: "예시를 무작위로 뽑을까, 비슷한 예시를 고를까?" },
      { id: "example-order", title: "예시 순서와 라벨 비율을 바꿔 비교하기" },
      { id: "example-cost", title: "요청마다 예시를 넣는 비용과 대안" },
      { id: "paper-gpt3-few-shot", title: "GPT-3 few-shot 원 논문" },
      { id: "paper-calibrate-before-use", title: "순서·label bias 보정" },
    ],
    component: () => import("@/pages/articles/ai/prompt-few-shot"),
  },
  {
    slug: "prompt-structured-output",
    title: "Structured output: Parse·Schema·Domain·Fallback",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "문자열에서 record로" },
      { id: "structured-output", title: "Output record와 네 단계 validator" },
      { id: "output-paths", title: "Prompt·constraint·repair 경로" },
      { id: "json-mode-boundary", title: "JSON mode의 보장 범위" },
      { id: "output-measurement", title: "실패율·tail latency 측정" },
      { id: "output-release", title: "Bounded fallback과 release" },
    ],
    component: () => import("@/pages/articles/ai/prompt-structured-output"),
  },
  {
    slug: "evaluation-datasets-and-pipelines",
    title: "평가는 golden set을 채우고 offline·shadow·A/B를 통과해야 믿을 수 있다",
    subcategory: "ai-agents",
    sections: [
      { id: "problem", title: "Golden set 하나로 평가가 끝나지 않는 이유" },
      { id: "golden-set", title: "Golden dataset, evaluation example, coverage" },
      { id: "edge-case", title: "Edge case, adversarial example, OOD, distribution shift" },
      { id: "slice-analysis", title: "Slice-based evaluation, failure slice, regression test" },
      { id: "pipeline", title: "Evaluation harness와 automated pipeline, continuous evaluation" },
      { id: "deployment", title: "Offline, online, shadow, A/B, feedback loop" },
      {
        id: "pipeline-references",
        title: "근거 문서",
        subsections: [
          { id: "paper-helm", title: "HELM" },
          { id: "paper-openai-evals", title: "OpenAI Evals" },
          { id: "paper-checklist", title: "CheckList" },
          { id: "paper-wilds", title: "WILDS" },
          { id: "paper-ml-test-score", title: "The ML Test Score" },
          { id: "paper-kohavi", title: "Online RCTs at Scale" },
        ],
      },
    ],
    component: () => import("@/pages/articles/ai/evaluation-datasets-and-pipelines"),
  },
  {
    slug: "llm-evaluation-criteria-and-methods",
    title: "LLM 평가는 criteria·metric·비교 방식 세 층으로 나뉜다",
    subcategory: "ai-agents",
    sections: [
      { id: "problem", title: "세 층의 질문: criteria·metric·비교 단위" },
      {
        id: "criteria-metric",
        title: "Criteria 는 잴 대상, Metric 은 숫자로 바꾸는 함수",
        subsections: [{ id: "paper-helm", title: "HELM 논문의 문제와 기여" }],
      },
      {
        id: "functional-vs-semantic",
        title: "Functional correctness 대 semantic similarity",
        subsections: [
          { id: "paper-bertscore", title: "BERTScore 논문의 문제와 기여" },
          { id: "paper-codex", title: "Codex pass@k 정의와 수치" },
        ],
      },
      {
        id: "reference-based-vs-free",
        title: "Reference-based 대 reference-free, exact match",
        subsections: [{ id: "paper-big-bench", title: "BIG-bench 논문의 문제와 기여" }],
      },
      { id: "pointwise-pairwise-ranking", title: "Pointwise·pairwise·ranking 비교와 집계" },
    ],
    component: () => import("@/pages/articles/ai/llm-evaluation-criteria-and-methods"),
  },
  {
    slug: "llm-as-a-judge",
    title: "LLM-as-a-judge 는 rubric 과 순서로 판정이 갈린다",
    subcategory: "ai-agents",
    sections: [
      { id: "problem", title: "Human evaluation 을 대체하는 judge model" },
      {
        id: "rubric",
        title: "Evaluation rubric 의 설계와 효과",
        subsections: [{ id: "paper-geval", title: "G-Eval 논문의 문제와 기여" }],
      },
      {
        id: "position-bias",
        title: "Judge bias 와 position bias 실측치",
        subsections: [{ id: "paper-mtbench", title: "MT-Bench 논문의 문제와 기여" }],
      },
      { id: "verbosity-self-preference", title: "Verbosity bias 와 self-preference bias" },
      { id: "calibration", title: "Judge calibration: 세 조각의 조합" },
    ],
    component: () => import("@/pages/articles/ai/llm-as-a-judge"),
  },
  {
    slug: "xml-prompting",
    title: "XML 프롬프팅: 역할 경계·파싱·보안",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "XML 태그가 해결하는 문제와 한계" },
      { id: "basic-tags", title: "Root·중첩·escaping부터 시작하기" },
      { id: "advanced-tags", title: "여러 문서·예시와 runtime 경계" },
      { id: "parsing", title: "Parser·schema·의미 검증" },
      { id: "best-practices", title: "형식 비교와 배포 전 평가" },
    ],
    component: () => import("@/pages/articles/ai/xml-prompting"),
  },

  /* ── 2. 컨텍스트 & 도구 연결 ── */
  {
    slug: "context-engineering",
    title: "긴 작업에서 창이 차오른다: 지우기·압축·식별자·큰 창",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 테스트를 40턴 동안 고치고 나니 다음 입력이 6만 토큰을 넘었다" },
      { id: "black-box", title: "2. 창은 요청에 실린 전부이며 매 턴 통째로 다시 보낸다" },
      { id: "small-case", title: "3. 40턴 뒤의 장부에서 창의 79%는 도구 결과다" },
      { id: "clearing", title: "4. 가장 가벼운 수단은 오래된 도구 결과의 내용만 지우는 것이다" },
      { id: "compaction", title: "5. 지우기로 모자라면 대화 전체를 요약으로 바꾼다" },
      { id: "what-compaction-loses", title: "6. 압축은 연속성을 주되 깨끗한 시작은 주지 않는다" },
      { id: "just-in-time", title: "7. 내용 대신 식별자만 들고 있다가 필요할 때 읽는다" },
      { id: "curation", title: "8. 덜어 내는 수단 셋은 크기도 잃는 것도 서로 다르다" },
      { id: "big-window", title: "9. 창이 100만 토큰이어도 관리가 필요한 이유는 넘침이 아니다" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과가 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/context-engineering"),
  },
  {
    slug: "agent-prompt-cache-and-cost",
    title: "같은 앞부분을 다시 내지 않는다: 프롬프트 캐시와 비용",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 40턴짜리 작업의 청구서를 뜯어 보니 입력이 출력의 약 106배였다" },
      { id: "black-box", title: "2. 캐시는 앞부분이 한 글자도 다르지 않을 때만 재사용된다" },
      { id: "small-case", title: "3. 입력 1,268,160토큰에 캐시를 쓰면 기본 단가로 약 196,913토큰을 보낸 만큼 든다" },
      { id: "breakeven", title: "4. 5분 수명은 한 번만 읽혀도 이득이고, 1시간 수명은 두 번이 필요하다" },
      { id: "lifetime", title: "5. 수명은 쓰고 읽을 때마다 갱신되지만 5분을 넘는 간격은 캐시를 비운다" },
      { id: "what-breaks", title: "6. 캐시를 깨는 변경은 바꾼 자리에 따라 잃는 범위가 다르다" },
      { id: "layout", title: "7. 그래서 창은 바뀌지 않는 것에서 바뀌는 것 순서로 놓는다" },
      { id: "provider-differences", title: "8. OpenAI는 기본으로 켜져 있고 수명과 배수의 값이 다르다" },
      { id: "model-tiers", title: "9. 캐시 말고도 값을 정하는 손잡이: 모델 계층 섞기와 effort" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과가 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/agent-prompt-cache-and-cost"),
  },
  {
    slug: "context-instruction-boundaries",
    title: "Context 권한 경계: Instruction · Data · Runtime",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 읽은 문장이 실행 권한이 되면 안 된다"
  },
  {
    "id": "black-box",
    "title": "2. 문서는 분석으로, 행동 제안은 권한 검사로"
  },
  {
    "id": "small-case",
    "title": "3. 이메일 한 통과 고객 정보 100건"
  },
  {
    "id": "inside-boundary",
    "title": "4. 모양·권한·현재 조건은 따로 묻는다"
  },
  {
    "id": "why-boundary",
    "title": "5. 문장을 잘 따르는 능력만으로는 전송을 막지 못한다"
  },
  {
    "id": "three-layers",
    "title": "6. 지시·외부 자료·실행 검사의 역할 차이"
  },
  {
    "id": "request-trace",
    "title": "7. 형식이 맞아도 권한이 없으면 100건은 나가지 않는다"
  },
  {
    "id": "attack-path",
    "title": "8. 실행 조건: 독립된 세 검사를 모두 통과하기"
  },
  {
    "id": "release",
    "title": "9. 재시도와 다른 실행 경로에도 같은 검사를"
  },
  {
    "id": "prediction-questions",
    "title": "10. 어느 값이 실행을 막을까"
  }
],
    component: () =>
      import("@/pages/articles/ai/context-instruction-boundaries"),
  },
  {
    slug: "context-provenance-freshness",
    title: "Context provenance: Source · Revision · Freshness",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Fragment receipt 정의" },
      { id: "fragment-shape", title: "Typed fragment 형태" },
      { id: "conflict", title: "Version conflict 해결" },
      { id: "release", title: "Reverse trace와 stale fixture" },
    ],
    component: () => import("@/pages/articles/ai/context-provenance-freshness"),
  },
  {
    slug: "agent-memory-lifecycle",
    title: "세션이 끝나도 남는 것: 메모리와 지시 파일",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 어제 알아낸 것을 오늘 새 세션은 모른다" },
      { id: "memo", title: "2. 메모 파일 한 줄이면 같은 실패를 한 번 덜 겪는다" },
      { id: "layers", title: "3. 기록, 메모, 정리된 표현, 주입되는 색인의 네 층" },
      { id: "injection-budget", title: "4. 매 세션에 싣는 층은 작아야 한다: 120,000 token과 3,050 token" },
      { id: "lifecycle", title: "5. 층 사이는 세션 밖의 오프라인 정리가 옮긴다" },
      { id: "single-writer", title: "6. 한 문서에는 쓰는 주체를 하나만 둔다" },
      { id: "wrong-note", title: "7. 틀린 메모 하나는 모든 세션에 번진다" },
      { id: "instruction-files", title: "8. 지시 파일은 사람이 쓰는 주입 층이므로 짧은 지도로 둔다" },
      { id: "compaction", title: "9. 압축은 메모리가 아니고, 검색은 기록 층의 수단이다" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸고 결과를 예측해 보자" },
    ],
    component: () => import("@/pages/articles/ai/agent-memory-lifecycle"),
  },
  {
    slug: "context-window-optimization",
    title: "Context window: Token budget · Position · Cache",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Capacity와 utilization 구분" },
      { id: "budget", title: "Source별 token 장부" },
      { id: "relevance", title: "긴 문맥에서 자료의 관련성이 정확도에 미치는 영향" },
      { id: "position", title: "Position evaluation" },
      { id: "cache", title: "Stable prefix cache" },
      { id: "compression", title: "근거를 요약하고 프롬프트의 토큰 수 줄이기" },
    ],
    component: () => import("@/pages/articles/ai/context-window-optimization"),
  },
  {
    slug: "mcp-protocol",
    title: "MCP 기초: Host · Client · Server와 Stateless Core",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "MCP가 맞추는 것은 연결 규칙" },
      { id: "roles", title: "연결을 나눠 맡는 세 역할" },
      { id: "request-envelope", title: "요청은 어떻게 자신을 설명할까" },
      { id: "next-map", title: "다음에 볼 것: 기능과 운반" },
    ],
    component: () => import("@/pages/articles/ai/mcp-protocol"),
  },
  {
    slug: "mcp-primitives",
    title: "MCP Primitives: Tool · Resource · Prompt",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Primitive를 control 방식으로 구분" },
      { id: "three-primitives", title: "Tool · Resource · Prompt의 형태" },
      { id: "tool-contract", title: "Schema · result · input required" },
      { id: "list-cache", title: "목록 cache와 실행 권한 분리" },
    ],
    component: () => import("@/pages/articles/ai/mcp-primitives"),
  },
  {
    slug: "mcp-transports",
    title: "MCP Transports: stdio · Streamable HTTP",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Message와 운반 경로 분리" },
      { id: "stdio", title: "Local child process와 pipe" },
      { id: "streamable-http", title: "Remote endpoint와 routing" },
      { id: "lifetimes", title: "Response · cancel · subscription 수명" },
    ],
    component: () => import("@/pages/articles/ai/mcp-transports"),
  },
  {
    slug: "mcp-server-operations",
    title: "MCP Server 운영: Authorization · Retry · Receipt",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Proposal에서 effect까지" },
      { id: "authorization", title: "네 단계 trust gate" },
      { id: "retry-receipt", title: "Operation ID와 effect receipt" },
      { id: "release", title: "Extension · failure · rollback" },
    ],
    component: () => import("@/pages/articles/ai/mcp-server-operations"),
  },

  /* ── 3. 에이전트 패턴 & 하네스 ── */
  {
    slug: "agent-loop-foundations",
    title: "에이전트 루프: 도구 하나를 쥔 모델을 돌려 본다",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 테스트 하나를 고쳐 달라는 요청이 네 번의 모델 호출이 된다" },
      { id: "black-box", title: "2. 모델 호출 한 번과 에이전트는 무엇이 다른가" },
      { id: "small-case", title: "3. 네 번의 응답을 하나씩 본다" },
      { id: "inside-loop", title: "4. 매번 가는 요청에는 도구 설명과 지금까지의 기록이 전부 들어 있다" },
      { id: "why-runtime", title: "5. 모델은 요청만 내고, 루프의 주인은 내 코드다" },
      { id: "agent-definition", title: "6. 다음 행동을 모델이 정하면 에이전트, 한 바퀴는 한 스텝" },
      { id: "request-trace", title: "7. 루프의 정체는 stop_reason을 보며 도는 반복문 하나" },
      { id: "transition", title: "8. 결과가 다음 판단의 입력이라서 실패와 빈 결과를 다르게 적어야 한다" },
      { id: "stop-reasons", title: "9. 멈춘 이유마다 내 코드가 할 일이 다르다" },
      { id: "exit-states", title: "10. 루프는 스스로 멈추지 않는다: 상한과 예산은 내 코드 몫" },
      { id: "workflow-next", title: "11. 경로가 정해진 일이면 루프 대신 워크플로" },
      { id: "prediction-questions", title: "12. 조건을 바꾸면 결과가 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/agent-loop-foundations"),
  },
  {
    slug: "tool-calling-lifecycle-and-costs",
    title: "도구 정의와 호출의 계약: 스키마·병렬 호출·오류 결과·입력 비용",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 도구를 넷으로 늘렸더니 인자를 빠뜨리고 엉뚱한 도구를 골랐다" },
      { id: "black-box", title: "2. 도구 정의는 이름·설명·스키마 세 칸" },
      { id: "small-case", title: "3. 틀린 호출 세 가지는 서로 다른 자리에서 잡힌다" },
      { id: "selection-and-routing", title: "4. 도구는 세 자리 중 한 곳에서 실행된다" },
      { id: "argument-generation-and-invocation", title: "5. strict는 입력의 모양을 고정할 뿐 값이 옳다는 뜻은 아니다" },
      { id: "tool-use-loop", title: "6. 읽기 둘이 한 응답에 오면 결과도 한 메시지로 돌려준다" },
      { id: "error-handling-and-retry", title: "7. 실패는 예외가 아니라 다음 행동이 적힌 결과다" },
      { id: "description-prompt", title: "8. 도구 설명도 프롬프트다: 묶는 단위와 응답 길이가 성능을 좌우한다" },
      { id: "context-cost", title: "9. 도구 정의는 요청마다 입력 토큰을 차지한다" },
      { id: "sources", title: "10. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "11. 조건을 바꾸면 결과가 어떻게 될까" },
    ],
    component: () => import("@/pages/articles/ai/tool-calling-lifecycle-and-costs"),
  },
  {
    slug: "agent-plan-replanning",
    title: "Agent Plan: Artifact · Replanning · Reflection",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 작업 중 전제가 바뀌면 어디부터 다시 할까"
  },
  {
    "id": "black-box",
    "title": "2. 입력이 결과로 넘어가는 연결 보관하기"
  },
  {
    "id": "small-case",
    "title": "3. 네 작업 중 세 작업만 새 자료에 의존한다"
  },
  {
    "id": "inside-plan",
    "title": "4. 작업마다 입력·담당·결과·완료 근거"
  },
  {
    "id": "why-plan",
    "title": "5. 끝났다는 표시가 낡은 근거를 숨기지 않게"
  },
  {
    "id": "planning-and-plan-mode",
    "title": "6. 계획·분해·재계획은 무엇이 다를까"
  },
  {
    "id": "executable-plan",
    "title": "7. 버전 3을 4로 바꾸면 연결된 결과만 다시 연다"
  },
  {
    "id": "reflection",
    "title": "8. 실패 설명을 다음 시도의 입력으로"
  },
  {
    "id": "plan-boundaries",
    "title": "9. 계획의 연결이 틀리면 재계획도 틀린다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 어느 작업을 다시 열어야 할까"
  }
],
    component: () => import("@/pages/articles/ai/agent-plan-replanning"),
  },
  {
    slug: "search-based-reasoning-and-test-time-compute",
    title: "Test-time compute 는 후보 여러 개를 만들고 검증·탐색으로 고른다",
    subcategory: "ai-agents",
    sections: [
      { id: "problem", title: "Search-based reasoning: 후보를 만들고 검증·탐색으로 답을 고름" },
      { id: "best-of-n", title: "Best-of-N 의 기대 정답률: pass@N 과 verifier 정확도", subsections: [{ id: "paper-lets-verify-step-by-step", title: "Lightman 외 PRM 논문의 문제와 기여" }] },
      { id: "tree-search", title: "Tree search 의 평가 후보 수: branching·유지 폭·depth", subsections: [{ id: "paper-tree-of-thoughts", title: "Tree of Thoughts 논문의 문제와 기여" }] },
      {
        id: "self-correction",
        title: "Self-correction 의 경계: 외부 신호 없이는 개선이 불확실",
        subsections: [
          { id: "paper-self-refine", title: "Self-Refine 논문의 문제와 기여" },
          { id: "paper-self-correction-limits", title: "Huang 외 self-correction 한계 논문의 문제와 기여" },
        ],
      },
      { id: "boundary", title: "세 전략의 verifier 의존도와 선택 기준" },
    ],
    component: () => import("@/pages/articles/ai/search-based-reasoning-and-test-time-compute"),
  },
  {
    slug: "agent-delegation-contracts",
    title: "Agent Delegation: Artifact · Manager · Handoff",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 여러 작업자가 만든 결과를 어떻게 믿고 합칠까"
  },
  {
    "id": "black-box",
    "title": "2. 나눠 읽고 따로 낸 뒤 한곳에서 합친다"
  },
  {
    "id": "small-case",
    "title": "3. 두 문서의 3건과 2건 합치기"
  },
  {
    "id": "inside-delegation",
    "title": "4. 입력·쓰기·합치기·대화의 책임 나누기"
  },
  {
    "id": "why-delegation",
    "title": "5. 같은 결과를 두 번 받거나 다른 판본을 읽는 경우"
  },
  {
    "id": "delegation-contract",
    "title": "6. 일을 맡기는 요청에도 입력과 반환 조건이 있다"
  },
  {
    "id": "manager-handoff",
    "title": "7. 제출 식별자로 중복을 빼고 네 문제를 남긴다"
  },
  {
    "id": "parallel-merge",
    "title": "8. 공식 위임 구조를 제출물에 대어 보기"
  },
  {
    "id": "delegation-boundaries",
    "title": "9. 병렬 실행에 남는 비용과 상관된 오류"
  },
  {
    "id": "prediction-questions",
    "title": "10. 도착 순서가 달라져도 결과가 같을까"
  }
],
    component: () => import("@/pages/articles/ai/agent-delegation-contracts"),
  },
  {
    slug: "agent-extension-boundaries",
    title: "Agent 확장 경계: Hook · Skill · Guardrail · Verifier",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "운영 DB 변경 사례" },
      { id: "predict", title: "실행 전 세 예측" },
      { id: "map", title: "네 decision owner" },
      { id: "hook", title: "Event callback 경계" },
      { id: "skill", title: "작업 지식과 점진 공개" },
      { id: "guardrail", title: "정책과 실행 허용" },
      { id: "verifier", title: "결과 상태의 합격 판정" },
      { id: "trace", title: "세 실행 경로 추적" },
      { id: "code", title: "실행한 TypeScript" },
      { id: "failure-matrix", title: "책임 혼합의 실패" },
      { id: "official-docs", title: "공식 원문 적용" },
      { id: "limits", title: "보장하지 않는 범위" },
      { id: "prediction-questions", title: "예측 답 확인" },
    ],
    component: () => import("@/pages/articles/ai/agent-extension-boundaries"),
  },
  {
    slug: "llm-harness",
    title: "LLM harness: model proposal과 runtime enforcement",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 답을 잘 만드는 것과 일을 끝내는 것"
  },
  {
    "id": "black-box",
    "title": "2. 목표를 읽고, 실행을 통제하고, 결과를 확인한다"
  },
  {
    "id": "small-case",
    "title": "3. PING을 정확히 32번 출력하기"
  },
  {
    "id": "inside-harness",
    "title": "4. 판단·권한·실행·기록은 서로 다른 자리다"
  },
  {
    "id": "why-harness",
    "title": "5. 계산이 맞아도 입력 사실은 틀릴 수 있다"
  },
  {
    "id": "agent-scaffold",
    "title": "6. 모델 밖에서 실행을 잇는 하네스"
  },
  {
    "id": "proposal-runtime",
    "title": "7. 32개가 정해졌을 때만 고르는 고정 출력 경로"
  },
  {
    "id": "artifact-repair",
    "title": "8. 독립 검사에서 실패한 부분만 고치기"
  },
  {
    "id": "model-change",
    "title": "9. 측정 하나로는 모델 전체를 평가할 수 없다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 고정 규칙은 어디까지 맡을 수 있을까?"
  }
],
    component: () => import("@/pages/articles/ai/llm-harness"),
  },
  {
    slug: "agent-run-contract",
    title: "Agent run contract: context·capability·artifact·recovery",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 무엇을 보면 끝났다고 할 수 있을까"
  },
  {
    "id": "black-box",
    "title": "2. 요청에서 실행 조건으로, 다시 결과 확인으로"
  },
  {
    "id": "small-case",
    "title": "3. 두 화면에서 넘침이 없어야 끝"
  },
  {
    "id": "inside-contract",
    "title": "4. 목표와 검사 대상은 같은 변경을 가리켜야 한다"
  },
  {
    "id": "why-contract",
    "title": "5. 기록이 비면 이어받은 작업은 추측한다"
  },
  {
    "id": "contract",
    "title": "6. 목표·권한·증거를 한 작업에 묶기"
  },
  {
    "id": "context-capability",
    "title": "7. 같은 파일을 고치고 두 폭에서 검사해 넘기기"
  },
  {
    "id": "artifact-continuity",
    "title": "8. 완료 문장과 실제 환경의 결과는 다르다"
  },
  {
    "id": "recovery-handoff",
    "title": "9. 시간 초과만으로는 다시 실행하지 않는다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 기록에서 빠진 항목 찾기"
  }
],
    component: () => import("@/pages/articles/ai/agent-run-contract"),
  },
  {
    slug: "agent-verification",
    title: "Agent verification: artifact·trajectory·effect gate",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 잘했다는 말과 실제 성공은 다르다"
  },
  {
    "id": "black-box",
    "title": "2. 결과와 실행 기록은 서로 다른 검사로"
  },
  {
    "id": "small-case",
    "title": "3. 27개 검사 가운데 1개가 실패했을 때"
  },
  {
    "id": "inside-verification",
    "title": "4. 무엇을 사실로 읽고 무엇을 평가할까?"
  },
  {
    "id": "why-verification",
    "title": "5. 같은 오류를 또 믿지 않으려면 확인 경로를 달리한다"
  },
  {
    "id": "layers",
    "title": "6. 검사 방식과 진실의 출처에 붙는 이름"
  },
  {
    "id": "plan-execute-verify",
    "title": "7. 실패 1개를 고친 뒤, 같은 27개를 다시"
  },
  {
    "id": "trajectory-effect",
    "title": "8. 필수 실패는 다른 점수로 상쇄되지 않는다"
  },
  {
    "id": "release",
    "title": "9. 평가도 바뀌고 틀릴 수 있다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 어떤 성공이 다른 실패를 가리지 못할까?"
  }
],
    component: () => import("@/pages/articles/ai/agent-verification"),
  },
  {
    slug: "agent-failure-modes-and-recovery",
    title: "복구는 idempotent 여부에 따라 retry나 escalation으로 갈린다",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 응답을 못 받았다고 실행이 없었던 것은 아니다"
  },
  {
    "id": "black-box",
    "title": "2. 감지하고 확인한 뒤, 다시 할지 멈출지"
  },
  {
    "id": "small-case",
    "title": "3. 1만 원 청구 뒤 응답이 끊겼다"
  },
  {
    "id": "inside-recovery",
    "title": "4. 요청의 뜻과 실행 결과를 함께 보관하기"
  },
  {
    "id": "why-recovery",
    "title": "5. 잘못된 목적과 불확실한 결과, 서로 다른 복구법"
  },
  {
    "id": "failure-taxonomy",
    "title": "6. 실패의 모습과 복구 수단에 붙는 이름"
  },
  {
    "id": "retry-idempotent",
    "title": "7. 같은 pay-42의 실제 결과부터 확인한다"
  },
  {
    "id": "recovery-checkpointing",
    "title": "8. 서버의 반복 요청 계약은 그대로 따져야 한다"
  },
  {
    "id": "side-effect-control",
    "title": "9. 복원할 수 있는 상태, 복원할 수 없는 효과"
  },
  {
    "id": "human-in-the-loop-escalation",
    "title": "10. 확인할 수 없는 결과는 근거와 함께 넘긴다"
  },
  {
    "id": "prediction-questions",
    "title": "11. 재시도 전에 무엇을 알아야 할까?"
  }
  ],
    component: () => import("@/pages/articles/ai/agent-failure-modes-and-recovery"),
  },
  {
    slug: "harness-failure-ablation",
    title: "Harness failure ablation: 고장 난 layer 찾기",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 잘못된 자료를 읽는다면 무엇을 바꿔야 할까"
  },
  {
    "id": "black-box",
    "title": "2. 같은 작업을 다시 실행해 달라진 곳을 비교한다"
  },
  {
    "id": "small-case",
    "title": "3. 성공은 3개에서 9개로 늘었는데 새 실패가 생겼다"
  },
  {
    "id": "inside-experiment",
    "title": "4. 입력, 변경점, 판정 결과는 따로 보관한다"
  },
  {
    "id": "classify",
    "title": "5. 자료 없음과 접근 거부는 고칠 곳이 다르다"
  },
  {
    "id": "ablation-terms",
    "title": "6. 변경 하나의 기여를 확인하는 일에 이름을 붙인다"
  },
  {
    "id": "ablation",
    "title": "7. 50%p 개선과 5% 회귀를 따로 계산한다"
  },
  {
    "id": "paper-harness-ablation",
    "title": "8. 원문의 ‘한 요소씩 제거’ 절차를 가져다 쓴다"
  },
  {
    "id": "boundary",
    "title": "9. 한 번의 재생으로 모든 부하의 기여가 증명되지는 않는다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 개선과 채택을 따로 판정할 수 있을까"
  }
],
    component: () => import("@/pages/articles/ai/harness-failure-ablation"),
  },
  {
    slug: "agent-control-boundaries",
    title: "Agent control boundary: workflow·loop·checkpoint",
    subcategory: "ai-agents",
    sections: [
  {
    "id": "overview",
    "title": "1. 어디까지 스스로 고르게 할까"
  },
  {
    "id": "black-box",
    "title": "2. 탐색한 결과를 정해진 검사에 넘긴다"
  },
  {
    "id": "small-case",
    "title": "3. 20개 파일을 살펴보고 1곳에만 반영하기"
  },
  {
    "id": "inside-control",
    "title": "4. 다음 경로와 허용 여부는 따로 정한다"
  },
  {
    "id": "why-control",
    "title": "5. 잘 찾았다고 권한이 넓어지지는 않는다"
  },
  {
    "id": "workflow-agent",
    "title": "6. 미리 정한 경로와 관측을 보고 하는 선택"
  },
  {
    "id": "selection",
    "title": "7. 6회 탐색과 2개 검사 뒤의 대상 1개 확인"
  },
  {
    "id": "paper-loop-control",
    "title": "8. 공식 설명의 구분을 이 작업에 대 보기"
  },
  {
    "id": "loop-authority",
    "title": "9. 한 번의 성공으로 전체 운영 규칙을 바꾸지 않는다"
  },
  {
    "id": "prediction-questions",
    "title": "10. 경계를 바꾸면 무엇이 달라질까"
  }
],
    component: () => import("@/pages/articles/ai/agent-control-boundaries"),
  },
  {
    slug: "llm-guardrails-and-output-validation",
    title: "가드레일은 요청·응답·실행을 따로 검사한다",
    subcategory: "ai-agents",
    sections: [
      { id: "problem", title: "요청부터 실행까지 출력을 언제 다시 검사할까?" },
      { id: "rule-vs-model", title: "규칙과 모델" },
      { id: "fp-fn-tradeoff", title: "잘못 막기와 놓치기" },
      { id: "validation-methods", title: "구조·의미·실행" },
      { id: "human-approval-gate", title: "사람 승인" },
    ],
    component: () => import("@/pages/articles/ai/llm-guardrails-and-output-validation"),
  },
  {
    slug: "prompt-injection-poisoning-and-data-protection",
    title: "주입은 지시 경로를, 오염은 학습 시점을 바꾼다",
    subcategory: "ai-agents",
    sections: [
      { id: "injection-vectors", title: "지시는 어디서 들어올까?" },
      { id: "tool-retrieval-injection", title: "검색·도구 결과" },
      { id: "data-poisoning", title: "학습 데이터 오염" },
      { id: "secret-leakage", title: "비밀과 권한" },
      { id: "pii-detection", title: "개인정보 최소화" },
    ],
    component: () => import("@/pages/articles/ai/prompt-injection-poisoning-and-data-protection"),
  },
  {
    slug: "agent-code-mode",
    title: "도구가 백 개가 되면: 찾아서 싣고, 코드로 부른다",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 저장소 도구 서버 다섯 개를 붙였더니 첫 요청의 입력이 954에서 9,954 token이 됐다" },
      { id: "tool-discovery", title: "2. 기존 도구 넷에 검색 도구를 더하고 필요한 정의만 찾아 싣는다" },
      { id: "search-and-cache", title: "3. 검색은 앞부분을 건드리지 않으니 캐시와 함께 쓸 수 있다" },
      { id: "result-passes", title: "4. 큰 결과는 모델을 두 번 지나고 그 뒤로도 기록에 남는다" },
      { id: "code-mode-definition", title: "5. 모델이 프로그램을 쓰면 도구 호출과 결과 거르기가 실행 환경 안에서 돈다" },
      { id: "code-mode-cost", title: "6. 같은 일의 모델 통과는 231,000 token에서 400으로 줄지만, 틀리면 다시 쓴다" },
      { id: "requirements", title: "7. 코드를 돌리려면 샌드박스와 호출자 구분이 필요하고, 쓰기는 직접 호출로 남긴다" },
      { id: "decision", title: "8. 어느 길로 부를까: 정의의 수, 결과의 크기, 쓰기 여부로 정한다" },
      { id: "sources", title: "9. 확인한 것과 확인하지 못한 것" },
      { id: "prediction-questions", title: "10. 조건을 바꾸고 결과를 예측해 보자" },
    ],
    component: () => import("@/pages/articles/ai/agent-code-mode"),
  },
  {
    slug: "code-mode-runtime-contracts",
    title: "Code Mode Runtime: Capability·Result·Effect 계약",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "같은 코드를 실행해도 결과가 달라지는 이유" },
      { id: "capability", title: "Capability Binding" },
      { id: "result-contract", title: "Result Disclosure" },
      { id: "effects", title: "Partial Effect와 Retry" },
      { id: "execution-loop", title: "코드 오류를 반복해서 고칠 때의 한도" },
    ],
    component: () => import("@/pages/articles/ai/code-mode-runtime-contracts"),
  },
  {
    slug: "agent-sandbox-security",
    title: "Container 보안 기초: Process · Namespace · Cgroup · Attack Path",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Container보다 먼저 Process" },
      { id: "namespace", title: "보이는 자원: Namespace" },
      { id: "cgroup", title: "쓸 수 있는 양: Cgroup" },
      { id: "attack-path", title: "Signal에서 Impact까지" },
      { id: "container-root", title: "Container Root 경계" },
    ],
    component: () => import("@/pages/articles/ai/agent-sandbox-security"),
  },
  {
    slug: "sandbox-runtime-isolation",
    title: "런타임 격리: 같은 시스템 호출의 세 경로",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "같은 openat() 호출" },
      { id: "seccomp", title: "Seccomp 필터" },
      { id: "application-kernel", title: "gVisor Sentry" },
      { id: "guest-kernel", title: "Kata 게스트 커널" },
      { id: "runtime-spectrum", title: "경계와 호환 조건" },
    ],
    component: () => import("@/pages/articles/ai/sandbox-runtime-isolation"),
  },
  {
    slug: "sandbox-gpu-isolation",
    title: "GPU 격리: ioctl 중개와 VFIO 할당",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "GPU 장치 경로" },
      { id: "ioctl-proxy", title: "nvproxy 중개" },
      { id: "vfio", title: "VFIO와 IOMMU" },
      { id: "compatibility", title: "한 조합의 근거" },
    ],
    component: () => import("@/pages/articles/ai/sandbox-gpu-isolation"),
  },
  {
    slug: "sandbox-deployment-controls",
    title: "배포 통제: 신원·통신·저장 수명",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "남은 효과" },
      {
        id: "service-account-token",
        title: "토큰 주입",
        subsections: [
          { id: "rbac", title: "API 권한" },
        ],
      },
      { id: "egress", title: "외부 전송" },
      { id: "writable-surface", title: "쓰기 공간과 수명" },
      { id: "control-matrix", title: "상태 소유권" },
    ],
    component: () => import("@/pages/articles/ai/sandbox-deployment-controls"),
  },
  {
    slug: "agent-approval-and-sandbox",
    title: "에이전트 승인과 샌드박스는 서로를 대신하지 못한다",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "1. 허락한 npm test가 자료를 밖으로 보낼 수도 있다" },
      { id: "black-box", title: "2. 명령이 효과를 남기기까지 두 번의 관문" },
      { id: "small-case", title: "3. 명령 5개를 넣으면 관문마다 남는 피해가 다르다" },
      { id: "why-two", title: "4. 심사는 문자열을, 벽은 실제 동작을 본다" },
      { id: "names", title: "5. 두 관문과 그 사이 요청의 이름" },
      { id: "trace", title: "6. Codex 기본 설정에서 남는 삭제 한 건" },
      { id: "source", title: "7. 문서들도 두 관문을 따로 설명한다" },
      { id: "comparison", title: "8. 아홉 구현의 기본값, 벽을 언제 켜느냐" },
      { id: "limits", title: "9. 둘을 다 켜도 남는 빈틈과 고르는 기준" },
      { id: "prediction-questions", title: "10. 설정을 바꾸면 결과는 어떻게 달라질까?" },
    ],
    component: () => import("@/pages/articles/ai/agent-approval-and-sandbox"),
  },
  {
    slug: "skills-anatomy",
    title: "Agent Skill: 선택부터 실행까지",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "한 요청의 전체 경로" },
      { id: "format", title: "파일 구조" },
      { id: "loading", title: "선택과 로딩" },
      { id: "execution", title: "실행과 검증" },
      { id: "registry", title: "버전과 배포" },
    ],
    component: () => import("@/pages/articles/ai/skills-anatomy"),
  },

  /* ── 4. 프레임워크 & 실제 구현체 ── */
  {
    slug: "agent-frameworks",
    title: "Agent Runtime: 상태·중단·재개",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "환불 한 건" },
      { id: "direct-loop", title: "직접 구현" },
      { id: "recovery-contract", title: "복구 계약" },
      { id: "langchain", title: "상태와 재개" },
      { id: "graph-state", title: "State·Node·Edge" },
      { id: "checkpoint", title: "Checkpoint" },
      { id: "replay", title: "Replay와 멱등성" },
    ],
    component: () => import("@/pages/articles/ai/agent-frameworks"),
  },
  {
    slug: "agent-runtime-selection",
    title: "Agent Runtime 선택: 상태 소유권·실험·롤백",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "선택 질문" },
      { id: "comparison", title: "A-104 후보 비교" },
      { id: "paper-llamaindex-agents", title: "LlamaIndex 근거" },
      { id: "paper-autogen-agentchat", title: "AutoGen 근거" },
      { id: "paper-crewai-crews", title: "Crew 근거" },
      { id: "paper-crewai-flows", title: "Flow 근거" },
      { id: "experiment", title: "같은 조건 실험" },
      { id: "versioning", title: "버전 고정" },
    ],
    component: () => import("@/pages/articles/ai/agent-runtime-selection"),
  },
  {
    slug: "claude-code",
    title: "Claude Code 기초: Model과 Workspace Harness",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Model과 Harness 경계" },
      { id: "agent-loop", title: "Gather · Act · Verify" },
      { id: "tool-effect", title: "Tool과 Effect 분류" },
      { id: "paper-how-claude-code-works", title: "공식 동작 범위" },
    ],
    component: () => import("@/pages/articles/ai/claude-code"),
  },
  {
    slug: "claude-code-instructions-memory",
    title: "Claude Code Context: CLAUDE.md · Rules · Auto Memory",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Instruction과 Memory" },
      { id: "load-order", title: "Scope와 Load Order" },
      { id: "memory-compaction", title: "Memory · Compaction 경계" },
      { id: "paper-claude-memory", title: "공식 Context 계약" },
    ],
    component: () =>
      import("@/pages/articles/ai/claude-code-instructions-memory"),
  },
  {
    slug: "claude-code-subagents",
    title: "Claude Code Subagents: Context · Handoff · Verification",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "별도 Context" },
      { id: "handoff-contract", title: "Typed Handoff" },
      { id: "merge-boundary", title: "Parallel Merge 경계" },
      { id: "paper-claude-subagents", title: "공식 Subagent 계약" },
    ],
    component: () => import("@/pages/articles/ai/claude-code-subagents"),
  },
  {
    slug: "claude-code-permissions",
    title: "Claude Code Permissions: Deny · Ask · Allow",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Registry와 Permission" },
      { id: "precedence", title: "Deny → Ask → Allow" },
      { id: "sandbox-boundary", title: "Sandbox와의 경계" },
      { id: "paper-claude-permissions", title: "공식 Permission 계약" },
    ],
    component: () => import("@/pages/articles/ai/claude-code-permissions"),
  },
  {
    slug: "claude-code-hooks",
    title: "Claude Code Hooks: Event · Matcher · Handler",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "Hook Event 계약" },
      { id: "resolution", title: "Matcher · If · Handler" },
      { id: "security", title: "Hook Code 신뢰 경계" },
      { id: "paper-claude-hooks", title: "공식 Hook 계약" },
    ],
    component: () => import("@/pages/articles/ai/claude-code-hooks"),
  },
  {
    slug: "claude-code-checkpointing",
    title: "Claude Code Checkpoints: File Snapshot과 Effect 경계",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "File Snapshot" },
      { id: "coverage", title: "Recoverable Set" },
      { id: "recovery-plan", title: "Effect별 Rollback" },
      { id: "paper-claude-checkpointing", title: "공식 복구 범위" },
    ],
    component: () => import("@/pages/articles/ai/claude-code-checkpointing"),
  },
  {
    slug: "qwen-korean-consistency",
    title: "Qwen 한국어 일관성: 현상 진단에서 배포 개입 선택까지",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "언어 혼용을 먼저 진단하기" },
      { id: "prompt-level", title: "프롬프트로 정한 규칙의 효과와 한계" },
      {
        id: "smoothie-qwen",
        title: "출력층을 바꾸는 실험",
      },
      { id: "rl-approach", title: "학습으로 응답을 바꾸는 실험" },
      { id: "runtime-guard", title: "규칙 검사와 모델 판정, 재시도 한도" },
      { id: "decision-matrix", title: "같은 사례로 비교한 뒤 배포 결정하기" },
    ],
    component: () => import("@/pages/articles/ai/qwen-korean-consistency"),
  },
  {
    slug: "smoothie-qwen-weight-editing",
    title: "Smoothie-Qwen: Token Risk에서 lm_head Weight Editing까지",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "학습이 끝난 뒤 출력층을 바꾸는 범위" },
      { id: "smoothie-qwen", title: "Smoothie 점수를 Qwen 출력층의 배율로 바꾸기" },
      { id: "risk-scale", title: "토큰 위험 점수가 0에서 1로 오를 때의 배율" },
      { id: "risk-tokens", title: "위험 점수를 매기는 세 가지 토큰 유형" },
      { id: "renormalize", title: "행의 값을 줄인 뒤 어휘 전체의 확률 다시 구하기" },
      { id: "paired-eval", title: "같은 사례로 출력층 수정 전후 비교하기" },
    ],
    component: () => import("@/pages/articles/ai/smoothie-qwen-weight-editing"),
  },
  {
    slug: "qwen-korean-reasoning-posttraining",
    title: "Qwen 한국어 Reasoning Post-Training: SFT·Dr.GRPO·Oracle Reward",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "정책을 갱신한 뒤 평가할 범위" },
      { id: "rl-approach", title: "SFT와 Dr.GRPO의 보상 기준" },
      { id: "sft-start", title: "SFT로 한국어 풀이의 초기 분포 만들기" },
      { id: "reward-mix", title: "여러 학습 목표를 하나의 보상으로 묶기" },
      { id: "group-advantage", title: "그룹 평균을 기준으로 후보 12개 비교하기" },
      { id: "dr-grpo", title: "Dr.GRPO가 제외한 두 정규화 항" },
      { id: "oracle-judge", title: "정답을 참고하는 판정기의 결과 검증하기" },
      { id: "results", title: "한국어 추론 실험의 결과와 해석 범위" },
    ],
    component: () => import("@/pages/articles/ai/qwen-korean-reasoning-posttraining"),
  },
  {
    slug: "openclaw-assistant",
    title: "OpenClaw 실행 경로",
    subcategory: "ai-agents",
    sections: [
      { id: "overview", title: "한 메시지의 전체 경로" },
      { id: "routing-sessions", title: "Agent와 대화 선택" },
      { id: "runtime-resources", title: "접수와 Runtime 실행" },
      { id: "security-reply", title: "Tool 효과와 답장 전달" },
      { id: "boundary", title: "네 경로" },
    ],
    component: () => import("@/pages/articles/ai/openclaw-assistant"),
  },
];
