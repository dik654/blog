import ShortExplainer from "@/components/viz/ShortExplainer";
import { MO_QUEUE, MO_SAMPLING, MO_TOKENS } from "./llm-monitoring-observability-and-drift/viz/section-flows.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import DriftWhichChangedViz from "./llm-monitoring-observability-and-drift/viz/DriftWhichChangedViz";
import ErrorTriageViz from "./llm-monitoring-observability-and-drift/viz/ErrorTriageViz";
import GpuTimeMemoryViz from "./llm-monitoring-observability-and-drift/viz/GpuTimeMemoryViz";
import LlmMonitoringObservabilityAndDriftViz from "./llm-monitoring-observability-and-drift/viz/LlmMonitoringObservabilityAndDriftViz";
import MonitoringLayersViz from "./llm-monitoring-observability-and-drift/viz/MonitoringLayersViz";
import QueueDepthTimeViz from "./llm-monitoring-observability-and-drift/viz/QueueDepthTimeViz";
import SamplingMissViz from "./llm-monitoring-observability-and-drift/viz/SamplingMissViz";
import SpanTreeViz from "./llm-monitoring-observability-and-drift/viz/SpanTreeViz";
import TokenGapsViz from "./llm-monitoring-observability-and-drift/viz/TokenGapsViz";
import TwoClocksViz from "./llm-monitoring-observability-and-drift/viz/TwoClocksViz";
import {
  LlmOperationsPathLocator,
  LlmOperationsPathMapReturn,
} from "./shared/LlmOperationsPathLocator";

/**
 * LLM 운영 관측: trace·token/latency 분해·drift monitoring
 *
 * 작성 규칙은 docs/coverage-batch-playbook.md 를 따른다.
 */
export default function LlmMonitoringObservabilityAndDriftArticle() {
  return (
    <div id="overview" className="space-y-16">
      <LlmOperationsPathLocator current="observability" />
      <section id="problem" data-teach-level="big-picture" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          1,680ms 걸린 요청에서 시간을 가장 많이 쓴 것은 마지막 generation 900ms였다
        </h2>
        <LlmMonitoringObservabilityAndDriftViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            요청 하나가 retrieval 80ms, 첫 generation 220ms, tool 480ms, 마지막 generation 900ms를 차례로 거쳐 네 span의 합이 1,680ms였다. 마지막 generation은 0.9초 동안 output token 96개를 만들었으니 약 107 token/s였다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>네 구간을 모두 더하면 요청 latency는 1,680ms일까?</li>
            <li>가장 큰 지연의 원인은 480ms짜리 tool span일까?</li>
            <li>마지막 generation의 throughput은 96÷0.9≈107 token/s일까?</li>
          </ol>
          <p>
            답은 <strong>예, 아니요, 예</strong>다. Span tree가 있으면 “전체가 느리다”는 말을 어느 작업이 얼마를 썼는지로 쪼갤 수 있다. 여기서는 마지막 generation이 전체 시간의 절반을 넘으므로 가장 먼저 조사할 구간이다.
          </p>
        </div>
        <ContentBoundary article="llm-monitoring-observability-and-drift" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Production monitoring은 model, system, input, output 층의 신호를 모으고, observability는 trace로 요청 하나의 경로를 다시 그린다. 시간에 따른 변화는 data·concept·performance drift로 한 번 더 나눈다.{" "} 이 신호를 보고 언제 사람을 부를지는 <Link to="/cs/ai/llm-serving-ops#observability-aiops">LLM 서빙 운영</Link>의 몫이다.
          </p>
        </div>
      </section>

      <section id="monitoring-layers" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          관측 대상은 production 아래의 좁은 층 넷으로 갈린다
        </h2>
        <MonitoringLayersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            배포한 서비스가 실제 traffic 아래서 어떻게 움직이는지 보는 가장 넓은 우산이 production monitoring이고, 그 안에 좁은 층 넷이 들어간다.
          </p>
          <p>
            Model monitoring은 모델이 내놓는 output의 품질과 분포를, system monitoring은 GPU·queue·network 같은 infra 자원을 본다. 들어오는 prompt와 context의 분포는 input monitoring의 몫이고, 나가는 completion의 분포와 형식은 output monitoring이 본다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            층을 나누는 것은 증상이 같아도 층마다 원인이 다르기 때문이다. p95 latency가 늘었을 때 system monitoring은 GPU utilization과 queue depth를 보고, input monitoring은 prompt 길이 분포가 길어졌는지를 본다. 둘 다 “느려졌다”는 똑같은 production 증상을 만들지만 고치는 방법은 다르다.
          </p>
          <p>
            Output monitoring은 특히 LLM에서 중요하다. Completion의 길이·형식·거부율·toxicity score 분포가 바뀌면 모델은 그대로여도 사용자가 받는 답이 달라지고, 이 신호가 다음 절의 drift 판정에 들어간다.
          </p>
        </div>
        <TermBreakdown
          title="관측 대상을 나누는 다섯 층"
          description="넓은 production monitoring 아래에 좁은 층 넷이 있고, 층마다 지표와 원인이 다르다."
          items={[
            { term: "Production Monitoring", description: "배포한 서비스 전체를 실제 traffic 아래서 지켜보는 가장 넓은 층.", example: "요청 성공률, p50/p95 latency, 초당 요청 수.", boundary: "이 층만 봐서는 latency가 는 까닭이 GPU 부족인지 길어진 prompt인지 가릴 수 없다." },
            { term: "Model Monitoring", description: "모델이 만드는 output의 품질·분포로 관측 대상을 좁힌 층.", example: "응답의 정답률, hallucination rate, 거부(refusal) 비율.", boundary: "모델 checkpoint를 바꾸지 않아도 input이 바뀌면 이 지표가 따라 움직인다." },
            { term: "System Monitoring", description: "GPU·network·storage 같은 infra 자원 사용으로 관측 대상을 좁힌 층.", example: "GPU utilization, queue depth, KV cache 사용량.", boundary: "Infra가 멀쩡해도 model output의 품질 문제는 이 층에 보이지 않는다." },
            { term: "Input Monitoring", description: "들어오는 prompt·context의 길이·주제·언어 분포로 관측 대상을 좁힌 층.", example: "이번 주 평균 prompt token 수가 지난주보다 3배로 늘어남.", boundary: "Input 분포가 바뀐 것만으로 output 품질이 떨어졌다는 증거는 되지 않는다." },
            { term: "Output Monitoring", description: "나가는 completion의 길이·형식·유효성 분포로 관측 대상을 좁힌 층.", example: "JSON 형식 응답 중 parsing 실패 비율이 0.2%에서 4%로 증가.", boundary: "Output 분포가 바뀌었다는 사실만으로는 원인이 input 변화인지 model 문제인지 알 수 없다." },
          ]}
        />
      </section>

      <section id="drift-taxonomy" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          세 drift는 입력, 관계, 결과 가운데 무엇이 변했느냐로 갈린다
        </h2>
        <DriftWhichChangedViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            세 drift는 “시간이 지나며 뭔가 달라졌다”는 같은 증상을 서로 다른 자리에서 가리킨다. 입력 분포 P(X)가 바뀌면 data drift, 입력과 정답의 관계 P(y|X)가 바뀌면 concept drift, 실제로 잰 model quality metric이 떨어지면 performance drift다. 앞의 둘은 원인 쪽 분포이고 마지막은 결과 쪽 관측이다.
          </p>
          <p>
            Gama 등의 concept drift survey는 이 구분을 결합분포 p(X,y)를 시점마다 비교하는 식으로 정리한다. p(X)만 바뀌고 p(y|X)가 그대로면 virtual drift(이 글의 data drift에 해당), p(y|X)가 바뀌면 real concept drift다. LLM에 옮겨 보면 X는 prompt·context이고, y는 사용자가 만족할 정답이나 그 정답을 판정하는 기준이다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지난달 평균 200 token이던 prompt가 이번 달 600 token으로 늘었다면 data drift다. 질문 형식은 같은데 사용자가 기대하는 답이 “한 문장 요약”에서 “단계별 설명”으로 바뀌었다면 concept drift다.
          </p>
          <p>
            두 drift가 전혀 없어도 evaluator 자체의 noise나 계절에 따른 사용 패턴만으로 정답률이 흔들릴 수 있다. 그래서 performance drift는 앞 둘의 결과이면서도 model quality metric으로 따로 재야 한다.
          </p>
        </div>
        <ExplainedFormula
          question="입력·출력 분포가 변했다는 관측 하나를 서로 다른 두 원인으로 어떻게 나눠 볼까?"
          idea="한 시점의 결합분포는 입력 분포와 조건부 관계의 곱으로 쓸 수 있으니, 두 시점을 놓고 어느 항이 바뀌었는지로 drift의 종류를 가른다."
          formula={String.raw`p_t(X,y)=p_t(X)\,p_t(y\mid X)`}
          annotatedFormula={String.raw`p_t(X,y)=\underbrace{p_t(X)}_{\text{입력 분포 · data drift 대상}}\;\underbrace{p_t(y\mid X)}_{\text{입력-출력 관계 · concept drift 대상}}`} mobileFormula={String.raw`\begin{gathered}p_t(X,y)\\[8pt]=\underbrace{p_t(X)}_{\substack{\text{입력 분포 ·}\\[2pt]\text{data drift 대상}}}\;\underbrace{p_t(y\mid X)}_{\substack{\text{입력-출력 관계 ·}\\[2pt]\text{concept drift 대상}}}\end{gathered}`}
          operations={[
            { expression: String.raw`p_t(X)`, annotation: ["시점 t의 prompt·context 분포로", "이 항만 시점마다 달라지면 data drift다."] },
            { expression: String.raw`p_t(y\mid X)`, annotation: ["같은 입력 X에서 기대되는 정답·판정 기준의 분포로", "이 항이 달라지면 concept drift다."] },
          ]}
          terms={[
            { symbol: "X", name: "입력", description: "prompt, 덧붙인 context, 도구 결과처럼 모델이 받는 조건." },
            { symbol: "y", name: "출력·판정", description: "사용자가 기대하는 응답, 또는 그 응답을 맞다고 볼 기준." },
            { symbol: "p_t(X)", name: "입력 분포", description: "시점 t에서 관측되는 입력의 분포." },
            { symbol: "p_t(y\\mid X)", name: "조건부 관계", description: "같은 입력에 무엇을 정답으로 볼지 정하는 분포." },
          ]}
          assumptions={[
            "p(X)와 p(y|X)는 embedding 분포·output 분포처럼 관측할 수 있는 proxy로 근사한다고 가정한다.",
            "실제 정답 y는 늦게 오거나 끝내 관측되지 않을 수 있어(delayed label), concept drift는 proxy 판정 기준으로 대신 재는 일이 많다.",
          ]}
          interpretation="p(X)만 바뀐다고 성능이 늘 나빠지지는 않는다. 모델이 넓은 입력 범위를 이미 잘 처리한다면 data drift가 있어도 performance drift는 나타나지 않을 수 있고, 거꾸로 둘 다 안정적이어도 evaluator noise만으로 model quality metric이 흔들릴 수 있다."
        />
        <div id="paper-concept-drift-survey" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Gama, Žliobaitė, Bifet, Pechenizkiy, Bouchachia · A Survey on Concept Drift Adaptation (ACM Computing Surveys, 2014)"
            citeKey={1}
            href="https://doi.org/10.1145/2523813"
          >
            온라인 지도학습에서 입력과 목표 변수의 관계가 시간에 따라 변하는 현상을 concept drift로 정식화하고, 결합분포 p(X,y)를 비교해 입력 분포만 바뀌는 virtual drift(이 글의 data drift)와 조건부 관계가 바뀌는 real concept drift를 구분한다. 적응 전략의 분류와 평가 방법론을 다루지만, 특정 model·데이터셋에서 drift가 일어나는지까지 보장하지는 않는다.
          </CitationBlock>
        </div>
      </section>

      <section id="trace-tree" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          요청은 겹겹이 포개진 trace span tree로 남고, 이것이 LLM observability다
        </h2>
        <SpanTreeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            요청 하나가 여러 component를 거치는 경로를{" "} <span className="whitespace-nowrap">trace id</span>로 묶어 남기는 방법이 distributed tracing이고, 그 경로의 작업 단위 하나하나가 trace span이다. Span들은 trace id를 함께 쓰면서 parent span id로 부모-자식 관계를 적기 때문에, trace 하나는 납작한 목록이 아니라 루트 span 아래 자식 span이 포개진 tree다.
          </p>
          <p>
            LLM observability는 이 distributed tracing을 LLM 요청의 구조에 맞춰 구체화한 것이다. 사용자 요청 하나는 request trace라는 루트 span에서 시작한다.
          </p>
          <p>
            그 아래에는 retrieval trace(문서 검색), generation trace(모델 forward 호출), tool trace(외부 API나 함수 호출), agent trace(여러 generation·tool 호출을 묶는 상위 루프)로 나뉜 자식 span이 붙는다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            “이 코드의 버그를 찾아줘”라는 요청이라면 request span 아래에 retrieval span(관련 파일 검색) → generation span(원인 분석 생성) → tool span(테스트 실행) → 다시 generation span(결과 요약)이 차례로 매달린다. 이 tree가 있어야 “전체가 8초 걸렸다”에 그치지 않고 “테스트 실행에 5초를 썼다”까지 알 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="한 trace tree를 이루는 span 종류"
          items={[
            { term: "Distributed Tracing", description: "요청 하나가 여러 component를 거치는 경로를 trace id로 묶어 남기는 방법.", example: "gateway → runtime → GPU worker를 지나는 요청 전체를 하나의 trace id로 연결.", boundary: "Trace id만으로는 구간마다 얼마나 걸렸는지 알 수 없고 span이 있어야 한다." },
            { term: "Trace Span", description: "trace 안에서 시작·종료 시각과 parent span id를 가진 작업 단위 하나.", example: "retrieval 호출 한 번이 120ms짜리 span 하나로 기록된다.", boundary: "Span 하나만 봐서는 그 작업이 전체 요청의 latency에 얼마나 보탰는지 알 수 없고 tree 구조를 봐야 한다." },
            { term: "LLM Observability", description: "request/retrieval/generation/tool/agent trace를 trace tree 하나로 엮어 LLM 애플리케이션의 실행을 다시 그리는 관측 방식.", example: "Langfuse·Arize Phoenix 같은 도구가 이 tree를 UI로 보여 준다.", boundary: "Tree를 남겨도 원인이 저절로 분류되지는 않아 다음 절의 error classification이 따로 필요하다." },
            { term: "Request Trace", description: "사용자 요청 하나 전체를 감싸는 루트 span.", example: "채팅 메시지 하나가 도착한 순간 시작한다.", boundary: "루트 span의 총 시간은 자식 span 시간을 그냥 더한 값이 아니라 병렬 구간을 뺀 wall time이다." },
            { term: "Generation Trace", description: "모델 forward 호출 한 번을 감싸는 span.", example: "TTFT와 그 뒤의 token 생성 구간이 이 span 안에 들어간다.", boundary: "Generation span은 tool span 사이사이에 여러 번 나타날 수 있다." },
            { term: "Agent Trace", description: "여러 generation·tool 호출을 묶는 상위 루프를 감싸는 span.", example: "코드 수정 agent가 5번 generation과 3번 tool 호출을 반복하는 구간 전체.", boundary: "Agent span은 하위 span의 부모일 뿐 자기 계산 시간은 거의 없을 때가 많다." },
            { term: "Tool Trace", description: "외부 API·함수 호출 한 번을 감싸는 span.", example: "테스트 실행 명령이 끝날 때까지의 5초 구간.", boundary: "Tool span의 지연은 모델과 상관없는 외부 시스템 탓일 수 있어 latency breakdown에서 따로 떼어야 한다." },
            { term: "Retrieval Trace", description: "문서·context 검색 호출 한 번을 감싸는 span.", example: "vector search 호출이 80ms 걸린 구간.", boundary: "Retrieval span이 빠르다고 검색한 문서의 품질(정확도)까지 보장되지는 않는다." },
          ]}
        />
        <AlgorithmBlock
          title="요청 처리와 주기적 drift 점검을 함께 도는 절차"
          input={["incoming request", "trace collector", "reference window (기준 분포)", "sampling rate r"]}
          steps={[
            { code: "root_span ← start_span(request_id)  # request trace 시작", note: "trace id 하나를 이 요청 전체에 붙인다." },
            { code: "for stage in [retrieval, generation, tool, ...]:", note: "요청이 실제로 거치는 구간만 자식 span으로 남긴다." },
            { code: "    child ← start_span(parent=root_span, kind=stage)", note: "parent span id로 tree에서의 자리를 고정한다." },
            { code: "    run(stage); child.end()  # duration·token count·status 기록", note: "span마다 latency와 error status를 함께 남긴다." },
            { code: "root_span.end()", note: "루트 span이 끝나는 시각이 사용자가 느끼는 전체 latency의 끝이다." },
            { code: "if sample(r): export(root_span, all_children)", note: "sampling rate r로 export할 trace만 고른다(다음 절)." },
            { code: "buffer.append(root_span.output_features)  # input/output 분포용 feature", note: "monitoring layer가 쓰는 input/output 분포 feature를 쌓는다." },
            { code: "every window_interval: compare(buffer, reference_window)", note: "input monitoring·output monitoring 신호로 data/concept drift가 있는지 주기적으로 비교한다." },
          ]}
          output="요청별 trace tree(디버깅용) + 주기적 drift 신호(운영 판단용)"
          repeatUntil="window_interval마다 buffer를 비우고 되풀이한다."
        />
        <div id="paper-opentelemetry-traces" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="OpenTelemetry · Traces (공식 문서)"
            citeKey={2}
            href="https://opentelemetry.io/docs/concepts/signals/traces/"
          >
            요청이 애플리케이션을 지나는 경로를 trace로, 그 경로를 이루는 작업 단위를 span으로 정의한다. 여러 span이 같은 trace id를 함께 쓰면서 parent span id로 부모-자식 관계를 맺어 tree를 이루고, span마다 이름·timestamp·attribute·event·status를 갖는다. Vendor-neutral한 계측 표준이며 어떤 span 구조가 “올바른” LLM trace인지는 정하지 않는다.
          </CitationBlock>
        </div>
        <div id="paper-langfuse-observability" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Langfuse · Observability Data Model (공식 문서)"
            citeKey={3}
            href="https://langfuse.com/docs/observability/data-model"
          >
            Trace를 “하나의 요청이나 작업을 나타내며 같은 trace id를 공유하는 모든 observation의 논리적 그룹”으로 정의하고, LLM 호출·tool 호출·retrieval 단계 같은 observation이 애플리케이션 구조를 따라 중첩될 수 있다고 설명한다. 이 글의 request/generation/tool/retrieval trace라는 이름은 Langfuse의 정확한 API 이름이 아니라 그 중첩 구조를 일반화한 표현이다.
          </CitationBlock>
        </div>
      </section>

      <section id="token-latency-breakdown" data-teach-level="mechanism" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Token throughput과 latency breakdown은 수와 시간을 갈라서 본다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={MO_TOKENS} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            요청 하나가 쓰고 만든 token 수 전체가 token usage다. 이는 input token count(prompt·context가 차지한 token 수)와 output token count(만든 completion의 token 수)로 나뉘며, 비용과 latency 예산을 정하는 가장 기본 단위가 이 둘이다.
          </p>
          <p>
            <Link to="/cs/ai/vllm-serving#prefill-decode">vLLM 서빙</Link> 글은 이미 TTFT·ITL·TPOT로 latency를 시간 축에서 나눠 놓았다. 여기서 더하는 것은 <em>누구의 시계로 재느냐</em>라는 축이다.
          </p>
        </div>
        <TwoClocksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Model latency breakdown은 GPU forward 계산(prefill 계산 + decode 계산)만 잰다. Application latency breakdown은 여기에 gateway routing, queue 대기, network 전송까지 더해 사용자가 느끼는 전체 시간을 잰다. 그래서 같은 요청이라도 두 시계는 서로 다른 숫자를 가리키게 된다.
          </p>
          <p>
            이 시간과 token 수를 비율 하나로 묶은 것이 token throughput이다. Output token 256개를 만드는 데 generation 구간이 3.2초 걸렸다면 throughput은 초당 80 token이다. 같은 모델이라도 batch 크기나 KV cache 압박에 따라 이 값은 달라진다.
          </p>
        </div>
        <TokenGapsViz />
        <ExplainedFormula
          question="TTFT와 output token 수를 알면 전체 latency와 token throughput은 어떻게 계산할까?"
          idea="전체 latency는 첫 token까지의 TTFT에 남은 token 사이 간격(ITL)을 더한 값이고, throughput은 실제로 만든 output token 수를 그 생성 구간의 시간으로 나눈 비율이다."
          formula={String.raw`T_{\mathrm{total}}=T_{\mathrm{TTFT}}+(N_{\mathrm{out}}-1)\,T_{\mathrm{ITL}},\quad R_{\mathrm{tok}}=\dfrac{N_{\mathrm{out}}}{T_{\mathrm{total}}-T_{\mathrm{TTFT}}}`}
          annotatedFormula={String.raw`T_{\mathrm{total}}=\underbrace{T_{\mathrm{TTFT}}}_{\text{첫 token까지}}+\underbrace{(N_{\mathrm{out}}-1)\,T_{\mathrm{ITL}}}_{\text{이후 token 생성 구간}},\quad R_{\mathrm{tok}}=\underbrace{\dfrac{N_{\mathrm{out}}}{T_{\mathrm{total}}-T_{\mathrm{TTFT}}}}_{\text{token throughput}}`} mobileFormula={String.raw`\begin{gathered}T_{\mathrm{total}}=\underbrace{T_{\mathrm{TTFT}}}_{\text{첫 token까지}}\\[8pt]{}+\underbrace{(N_{\mathrm{out}}-1)\,T_{\mathrm{ITL}}}_{\text{이후 token 생성 구간}},\\[8pt]R_{\mathrm{tok}}=\underbrace{\dfrac{N_{\mathrm{out}}}{T_{\mathrm{total}}-T_{\mathrm{TTFT}}}}_{\text{token throughput}}\end{gathered}`}
          operations={[
            { expression: String.raw`T_{\mathrm{TTFT}}`, annotation: ["queue·prefill을 포함해 첫 token이 나올 때까지의 시간을", "전체 latency의 앞부분으로 고정한다."] },
            { expression: String.raw`(N_{\mathrm{out}}-1)\,T_{\mathrm{ITL}}`, annotation: ["첫 token 이후 나머지 token 사이 평균 간격을", "만든 token 수만큼 쌓는다."] },
            { expression: String.raw`\dfrac{N_{\mathrm{out}}}{T_{\mathrm{total}}-T_{\mathrm{TTFT}}}`, annotation: ["생성 구간에서 만든 output token 수를", "그 구간의 wall time으로 나눠 처리율을 얻는다."] },
          ]}
          terms={[
            { symbol: "T_{\\mathrm{TTFT}}", name: "Time to first token", description: "요청이 도착해 첫 output token이 나올 때까지의 시간." },
            { symbol: "T_{\\mathrm{ITL}}", name: "Inter-token latency", description: "이어지는 output token 두 개 사이의 평균 간격." },
            { symbol: "N_{\\mathrm{out}}", name: "Output token count", description: "이번 요청이 만든 output token 수." },
            { symbol: "R_{\\mathrm{tok}}", name: "Token throughput", description: "생성 구간에서 초당 만들어 낸 output token 수." },
          ]}
          assumptions={[
            "T_ITL은 요청 하나 안에서 token마다 크게 다르지 않다고 가정한 평균값이다.",
            "R_tok의 분자는 token 수 N_out인데 생성 구간 안의 간격은 N_out−1개라서 R_tok은 1/T_ITL과 정확히 같지 않다. 예시에서 1/T_ITL은 255/3.2≈79.7이고 R_tok은 256/3.2=80이며, N_out이 클수록 차이는 무시할 만해진다.",
            "Model latency breakdown은 이 식에서 queue·network를 뺀 GPU 계산 시간만을 가리키므로 같은 요청에서도 application latency breakdown과 값이 다르다.",
          ]}
          interpretation="Output 256 token, TTFT 0.4초, 전체 3.6초라면 생성 구간은 3.2초이고 throughput은 초당 80 token이다. 이 숫자가 내려갔는데 model latency breakdown이 그대로라면 원인은 GPU가 아니라 생성 구간 안의 network 쪽 application 오버헤드에 있다. Queue 대기는 TTFT에 들어가므로 이 분모에는 없다."
        />
        <ProgressiveDetail
          title="Input token count는 왜 latency보다 비용·context budget에 먼저 영향을 줄까"
          preview="Input token count는 prefill 계산량을 늘리지만, 사용자가 느끼는 지연에는 output token 생성 구간만큼 직접적이지 않다."
        >
          <p>
            Input token count가 늘면 prefill 연산량이 늘어 TTFT도 함께 늘 수 있지만 얼마나 느는지는 architecture와 batch 상황에 따라 다르다. 반면 context window budget과 비용은 input token count에 거의 선형으로 비례하므로, latency SLO가 같더라도 input token count의 상한은 따로 관리해야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="gpu-queue-monitoring" data-teach-level="boundary" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          GPU 자원 신호와 queue 신호가 system monitoring 층의 두 축이다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={MO_QUEUE} /></div>
        <GpuTimeMemoryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            GPU utilization monitoring은 GPU가 실제로 연산하는 시간의 비율을, GPU memory monitoring은 KV cache·weight·activation이 차지한 메모리 양을 잰다. 같은 GPU에서 나오는 신호여도 가리키는 병목은 다르다. Utilization이 낮은데 memory가 가득 찼다면 batch를 키우지 못해 GPU를 놀리고 있다는 뜻이다.
          </p>
        </div>
        <QueueDepthTimeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금 처리를 기다리는 요청 수가 queue depth이고, 한 요청이 그 줄에서 실제로 기다린 시간이 queue time이다. Queue depth가 늘어도 처리 속도가 함께 빨라지면 queue time은 늘지 않을 수 있으니, 두 지표를 같이 봐야 “밀리고 있다”고 말할 수 있다.
          </p>
          <p>
            네 신호는 system monitoring 층에 속하지만 앞 절의 trace span과도 이어진다. Queue time은 request span의 시작 구간에, GPU utilization은 generation span이 도는 동안의 배경 상태에 해당한다.
          </p>
        </div>
        <TermBreakdown
          title="System monitoring을 이루는 GPU·queue 네 지표"
          items={[
            { term: "GPU Utilization Monitoring", description: "GPU가 실제로 연산하는 시간의 비율을 재는 관측.", example: "1초 중 780ms 동안 kernel이 실행되면 78%.", boundary: "Utilization이 높다고 그 연산이 쓸모 있는 batch를 처리하는 중이라는 뜻은 아니다(idle spin 등)." },
            { term: "GPU Memory Monitoring", description: "KV cache·weight·activation이 차지한 GPU memory 양을 재는 관측.", example: "80GB 중 KV cache가 52GB를 사용.", boundary: "메모리에 여유가 있는데도 utilization이 낮으면 batch 크기 자체가 아니라 scheduling 탓일 수 있다." },
            { term: "Queue Depth", description: "지금 처리를 기다리는 요청 수.", example: "동시에 40개 요청이 대기 중.", boundary: "Queue depth만 봐서는 그 요청들이 얼마나 오래 기다렸는지 알 수 없다." },
            { term: "Queue Time", description: "한 요청이 실제로 대기열에서 기다린 시간.", example: "평균 대기 120ms, p99 대기 900ms.", boundary: "Queue time은 request trace의 앞부분(TTFT 이전 구간)에 이미 들어 있으므로 latency breakdown에서 두 번 세지 않아야 한다." },
          ]}
        />
      </section>

      <section id="error-sampling-debugging" data-teach-level="failure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Trace sampling은 비용을, error classification은 원인을 가른다
        </h2>
        <div className="not-prose my-6"><ShortExplainer spec={MO_SAMPLING} /></div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모든 요청의 trace를 그대로 저장하면 저장·전송 비용이 traffic을 따라 커진다. 그래서 일부 요청(예: 1~10%)만 골라 전체 span을 export하고 나머지는 요약 지표만 남기는 절충이 trace sampling이다. Sampling rate를 낮추면 비용은 줄지만 드문 실패를 잡을 확률도 같이 줄어든다.
          </p>
        </div>
        <ErrorTriageViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Error classification은 실패한 요청을 timeout, invalid output, tool failure, upstream 5xx 같은 원인별 범주로 나누는 절차다. “실패율 2%”가 같아도 timeout이 대부분이면 queue·GPU 문제이고 invalid output이 대부분이면 model이나 prompt 문제다.
          </p>
          <p>
            이 분류와 trace tree를 실제 사고 조사에 쓰는 활동이 production debugging이다. Error 분류로 “어떤 종류가 늘었는지”를 먼저 좁히고, 그 종류의 sampled trace를 열어 “그 요청의 어느 span이 실패를 냈는지”를 확인한다.
          </p>
        </div>
        <SamplingMissViz />
        <ExplainedFormula
          question="Sampling rate를 낮추면 드문 실패를 놓칠 위험은 얼마나 커질까?"
          idea="실패율이 낮은 사건일수록 표본에 한 번도 걸리지 않을 확률이 크다. 요청 N개를 sampling rate r로 뽑을 때, 발생률 p인 실패가 표본에 한 번도 안 걸릴 확률은 기하급수로 줄어든다."
          formula={String.raw`P(\text{놓침})=(1-p\,r)^{N}`}
          annotatedFormula={String.raw`P(\text{놓침})=\underbrace{(1-\underbrace{p\,r}_{\text{한 요청이 실패이면서 표본에 걸릴 확률}})^{N}}_{\text{N개 요청 모두에서 놓칠 확률}}`} mobileFormula={String.raw`\begin{gathered}P(\text{놓침})\\[8pt]=\underbrace{(1-\underbrace{p\,r}_{\substack{\text{한 요청이 실패이면서}\\[2pt]\text{표본에 걸릴 확률}}})^{N}}_{\text{N개 요청 모두에서 놓칠 확률}}\end{gathered}`}
          operations={[
            { expression: String.raw`p\,r`, annotation: ["실패 발생률 p와 sampling rate r을 곱해", "한 요청이 표본에 걸리는 실패일 확률을 만든다."] },
            { expression: String.raw`(1-p\,r)^{N}`, annotation: ["한 번도 안 걸릴 확률을", "N개 요청에 걸쳐 거듭 곱한다."] },
          ]}
          terms={[
            { symbol: "p", name: "실패 발생률", description: "전체 요청 가운데 문제의 실패가 실제로 일어나는 비율." },
            { symbol: "r", name: "Trace sampling rate", description: "요청 가운데 전체 span을 export하는 비율(예: 0.05)." },
            { symbol: "N", name: "관측 기간의 요청 수", description: "같은 기간에 들어온 전체 요청 수." },
          ]}
          assumptions={[
            "요청마다 실패 여부와 sampling 선택이 서로 독립이라고 가정한다.",
            "실제 sampling은 균일 무작위가 아니라 error·latency를 보는 tail sampling을 섞는 일이 많다. 그래서 이 식은 균일 sampling일 때의 놓침 확률이며, tail sampling이 섞이면 실제 놓침 확률은 이보다 낮으니 상한으로 읽어야 한다.",
          ]}
          interpretation="실패율 0.1%, sampling rate 5%, 요청 2,000건이면 그 실패를 한 번도 못 볼 확률은 약 90%다. 드문 실패를 확실히 잡으려면 균일 sampling만으로는 모자라서, error가 나면 100% 강제로 export하는 tail sampling을 함께 둬야 한다."
        />
        <AlgorithmBlock
          title="Error classification으로 production debugging 범위를 좁히는 절차"
          input={["실패한 요청 집합", "원인 범주 목록(timeout, invalid output, tool failure, upstream error)", "sampled trace store"]}
          steps={[
            { code: "for r in failed_requests: r.category ← classify(r.status, r.span_tree)", note: "trace tree의 어느 span이 실패 status를 냈는지로 범주를 정한다." },
            { code: "counts ← group_by(category)", note: "범주별 건수를 세어 어떤 원인이 늘었는지 비교한다." },
            { code: "top ← argmax(counts)", note: "가장 많이 늘어난 범주부터 조사한다." },
            { code: "sample ← pick_traces(top, force_exported=True)", note: "해당 범주의 실패는 sampling rate와 상관없이 반드시 열어 볼 수 있어야 한다." },
            { code: "root_cause ← inspect(sample.span_tree)  # 어느 span, 몇 ms, 어떤 error", note: "trace tree를 열어 실패를 낸 구체적인 span과 시점을 확인한다." },
          ]}
          output="원인 범주별 우선순위와, 그 범주를 설명하는 구체적 trace 근거"
        />
        <TermBreakdown
          title="실패를 좁혀 가는 세 개념"
          description="세 개념은 앞 절의 trace tree·drift 신호를 실제 조사에 쓰는 마지막 단계다."
          items={[
            { term: "Trace Sampling", description: "일부 요청만 전체 span을 export하고 나머지는 요약 지표만 남기는 비용·커버리지의 절충.", example: "평시 5% sampling, error 발생 시 100% 강제 export.", boundary: "Sampling rate가 낮으면 드문 실패를 통계적으로 놓칠 확률이 커진다(위 식 참고)." },
            { term: "Error Classification", description: "실패 요청을 원인 범주로 나누는 절차.", example: "timeout 62%, invalid output 21%, tool failure 17%.", boundary: "범주 정의가 성기면 다른 원인이 한 범주에 뒤섞인다." },
            { term: "Production Debugging", description: "error classification과 trace tree를 함께 써서 실제 사고의 원인 span을 찾는 활동.", example: "timeout 급증 원인이 queue time 증가임을 trace로 확인.", boundary: <>여기서 다루는 것은 원인을 찾는 관측 구조까지이며, 자동 rollback·scale 같은 대응은 <Link to="/cs/ai/llm-serving-ops#observability-aiops">LLM 서빙 운영</Link> 글의 몫이다.</> },
          ]}
        />
      </section>
      <LlmOperationsPathMapReturn current="observability" />
    </div>
  );
}
