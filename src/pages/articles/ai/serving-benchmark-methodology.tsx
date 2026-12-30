import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ExplainedFormula from "@/components/ui/explained-formula";
import ServingBenchmarkMethodologyViz from "./serving-benchmark-methodology/viz/ServingBenchmarkMethodologyViz";
import SteadyStateWindowViz from "./serving-benchmark-methodology/viz/SteadyStateWindowViz";
import QueueFillViz from "./serving-benchmark-methodology/viz/QueueFillViz";
import MeasureScopeViz from "./serving-benchmark-methodology/viz/MeasureScopeViz";
import LoadLoopViz from "./serving-benchmark-methodology/viz/LoadLoopViz";
import { SBM_PROBLEM, SBM_REPRO, SBM_SCOPE } from "./serving-benchmark-methodology/viz/section-flows.shorts";
import { ServingDecisionMapReturn, ServingDecisionSeriesLocator } from "./shared/ServingDecisionSeriesLocator";

/**
 * 서빙 성능은 입력 분포와 도착률, 준비 상태, 측정 구간을 함께 고정해 비교한다.
 */
export default function ServingBenchmarkMethodologyArticle() {
  return (
    <div id="overview" className="space-y-16">
      <ServingDecisionSeriesLocator current="measure" />
      <section id="problem" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 서버인데 왜 숫자가 다를까
        </h2>
        <ShortExplainer spec={SBM_PROBLEM} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            모델과 GPU 이름만 적어 두면 서빙 성능은 정해지지 않는다. 요청이 얼마나 길었고 얼마나 빠르게 보냈는지,
            첫 요청의 준비 시간을 표본에 넣었는지, 대기열이 계속 늘어나는 구간까지 셌는지에 따라 처리량도
            꼬리 지연도 달라진다.
          </p>
          <p>
            그래서 구성 하나를 골라 낮은 도착률부터 차례로 재 본다. 측정 범위와 입력 분포를 먼저 고정하고 준비
            구간과 정상 구간을 나눈 다음 같은 순서의 요청으로 되풀이한다. 끝으로 클라이언트가 보내려는 도착률을
            높여 가며 지연 목표를 처음 어기는 지점을 찾는다.
          </p>
          <p>
            지표의 정의(TTFT·ITL·TPOT·percentile)는{" "}
            <Link to="/cs/ai/serving-latency-metrics-and-slo#metrics">앞 글</Link>에서 읽었다고 보고,
            여기서 얻은 GPU당 처리 능력을 복사본 수와 여유 용량으로 바꾸는 일은 다음 글에서
            다룬다.
          </p>
        </div>
        <ContentBoundary article="serving-benchmark-methodology" />
      </section>

      <section id="taxonomy" data-teach-level="B" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          무엇까지 재고 무엇을 넣는가
        </h2>
        <ShortExplainer spec={SBM_SCOPE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            성능 측정은 정해진 작업을 시스템에 넣고 지연과 처리량을 재는 실험이다. 똑같이 ‘벤치마크’라고 불러도
            시간을 어느 경계부터 어느 경계까지 쟀는지는 저마다 다르다. 범위가 좁으면 원인을 찾기 쉽고, 넓으면
            사용자가 겪는 결과에 가까워진다.
          </p>
        </div>
        <MeasureScopeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Attention kernel의 실행 시간을 batch 32, sequence 2k에서 1.8 ms로 재는 식이다. 이렇게 kernel
            하나나 decode step 하나처럼 구성 요소 하나만 떼어 재면 microbenchmark가 된다. Scheduler도
            network도 들어 있지 않으니 병목이 어느 kernel인지 가릴 때 쓴다.
          </p>
          <p>
            Macrobenchmark는 engine 전체를 한 process 안에서 돌린다. vLLM의 throughput benchmark처럼
            요청 1,000개를 한꺼번에 넣고 다 끝날 때까지의 tokens/s를 재는데, network와 도착 간격이 없는
            만큼 scheduler와 KV cache가 만드는 상한에 가깝다.
          </p>
          <p>
            클라이언트가 HTTP로 요청을 보내고 스트리밍 응답을 받는 경로 전체를 재면 종단 간 측정이다. vLLM의
            서빙 벤치마크와 AIPerf가 이 층에 해당하고, 앞 글의 TTFT·ITL도 클라이언트가 기록한 시각에서 나온다.
            사용자에게 약속할 SLO는 이 층에서 검증한다.
          </p>
          <p>
            두 번째 축은 입력 분포다. Synthetic benchmark는 정해진 길이의 무작위 token을 만들어 넣고,
            Representative benchmark는 실제 trace나 ShareGPT 같은 대화 자료의 길이 분포를 그대로 쓴다.
          </p>
          <p>
            입력 1,024·출력 128로 고정한 synthetic 결과는 깔끔하다. 그런데 운영 trace의 입력이 200에서
            8,000 token까지 퍼져 있다면 prefill 혼합 비율이 전혀 달라서, 그 tokens/s는 운영을 대표하지
            못한다.
          </p>
          <p>
            그래서 결과 옆에는 입력 길이·출력 길이·도착 간격의 분포를 함께 적는다. AIPerf와 vLLM에는 입력
            자료·길이·도착 패턴을 정하는 옵션이 있다. 분포가 다른 두 결과는 같은 서버에서 나왔더라도 직접
            비교하지 않는다.
          </p>
        </div>
        <TermBreakdown
          title="성능 측정을 나누는 두 축"
          description="어디까지 재느냐와 무엇을 넣느냐는 따로 정하는 조건이다."
          items={[
            { term: "Microbenchmark", description: "Kernel·step 하나만 떼어 잰다.", example: "Attention kernel 1.8 ms at batch 32.", boundary: "Scheduler·network가 빠져 있어 사용자 latency는 말하지 못한다." },
            { term: "Macrobenchmark", description: "Engine 전체를 한 process에서 잰다.", example: "요청 1,000 개 일괄 투입 tokens/s.", boundary: "도착 간격이 없으니 queueing이 보이지 않는다." },
            { term: "End-to-end benchmark", description: "클라이언트에서 HTTP·스트리밍 경로 전체를 잰다.", example: "vLLM serving benchmark, AIPerf.", boundary: "원인을 나눠 보려면 micro 층도 함께 측정해야 한다." },
            { term: "Synthetic vs representative", description: "무작위 고정 길이 입력과 실제 trace 분포 입력의 대비다.", example: "입력 1,024·출력 128 고정 vs ShareGPT 분포.", boundary: "Synthetic은 재현이 쉽고 representative는 운영에 가깝지만, 자료가 바뀌면 결과도 바뀐다." },
          ]}
        />
      </section>

      <section id="protocol" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          준비 구간은 빼고 정상 구간만
        </h2>
        <SteadyStateWindowViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            프로세스가 막 뜬 뒤의 첫 요청에는 커널 준비, 메모리 확장, 빈 캐시의 비용이 한꺼번에 얹힐 수 있다.
            준비 요청 뒤의 값과 섞어 버리면 어느 비용이 달라진 것인지 알 길이 없으니, 첫 요청과 준비 뒤 요청은
            따로 기록한다.
          </p>
          <p>
            값이 벌어지는 까닭은{" "}
            <Link to="/cs/ai/inference-runtime-anatomy#warmup">runtime warmup</Link>이 하는 일에
            있다. 첫 요청은 kernel JIT compile, CUDA graph capture, allocator의 첫 확장, 빈 prefix
            cache를 모두 겪는다. 가령 graph capture를 lazy로 두면 첫 요청의 TTFT는 6.8 s인데 그다음부터는
            0.35 s인 식이다.
          </p>
          <p>
            준비 요청은 커널 준비와 메모리 확장을 측정 표본 밖에서 끝내 두려는 것이다. AIPerf는 준비 요청
            수와 준비 시간을 옵션으로 받고, MLPerf는 측정 전 준비 실행을 규칙으로 둔다. 운영에서는 준비 전
            값도 중요한데, 자동 확장으로 새 복사본이 뜨면 사용자가 그 값을 겪기 때문이다. 준비 전후는 모두
            재되 나눠서 보고한다.
          </p>
          <p>
            Warmup이 끝났다고 표본을 곧바로 세지는 않는다. 대기열 길이와 batch 크기가 더는 한 방향으로
            움직이지 않는 구간의 값이 steady-state performance다. Offered load를 켠 직후에는 대기열이
            0에서 차오르는 중이라 초반 요청의 TTFT가 정상 상태보다 낮고, 마지막 요청들은 새 도착이 끊겨
            batch가 작아지니 ITL이 정상 상태보다 빠르다.
          </p>
          <p>
            그래서 측정 window는 ramp-up 뒤에 열고, 마지막 요청들이 빠져나가는 drain 구간 전에 닫는다.
            MLPerf는 scenario마다 최소 600 s를 돌리며 percentile 추정에 필요한 최소 query 수를 신뢰
            구간으로 정한다. 요청 20개짜리 실행에서 나온 P99는 정상 상태가 아니라 ramp-up의 값이다.
          </p>
          <p>
            조건이 같아도 다시 돌리면 값은 흔들린다. GPU clock, 다른 tenant, network jitter, 무작위 입력
            sampling처럼 재는 사람이 통제하지 못한 요인이 만드는 이 흔들림이 measurement noise이고, 반복
            실행의 표준편차로 드러난 크기가 benchmark variance다.
          </p>
          <p>
            설정 A를 5회 실행한 P50 TTFT가 0.80, 0.83, 0.79, 0.84, 0.81초라면 평균은 0.814초, 표본
            표준편차는 약 0.021초다. 설정 B의 평균이 0.790초라고 해서 평균 차이 0.024초만으로 우위를
            확정하지는 않는다. 같은 요청 묶음과 실행 순서를 짝지어 차이의 구간을 계산하고, 미리 정한 허용
            악화와 필요한 개선 폭에 맞춰 판정한다.
          </p>
          <p>
            반복 횟수와 ‘표준편차 몇 배’만으로 모든 실험에 적용할 문턱을 만들지도 않는다. 연속된 측정 구간의
            지연과 처리량이 한 방향으로 변하지 않는지 확인하는 이유도 같다. 흔들림이 큰 조건이라면 반복을
            늘리거나, GPU 클록과 노드 공유처럼 통제할 수 있는 원인부터 줄인 뒤 다시 잰다.
          </p>
        </div>
        <AlgorithmBlock
          title="준비 구간·정상 구간·반복 표본을 나누는 측정 절차"
          input={["서버 endpoint 와 고정된 설정(model, dtype, max batch, graph capture)", "입력 분포 D(길이 분포·dataset)", "offered load λ 와 측정 길이 T (예: 600 s)", "warmup 요청 수 n_w, 반복 횟수 R (예: 5)"]}
          steps={[
            { code: "cold ← TTFT of first request after process start", note: "Cold 값은 따로 적는다. Autoscaling 때 사용자가 겪는 값이라 warm 표본에는 섞지 않는다." },
            { code: "send n_w warmup requests drawn from D; discard", note: "Kernel JIT·graph capture·allocator 확장·prefix cache 채움은 표본 밖에서 끝낸다." },
            { code: "for r in 1..R:", note: "반복마다 같은 seed와 요청 순서를 쓰면 입력 차이를 통제할 수 있다. 시간에 따른 시스템 변화는 실행 순서를 교차해 확인한다." },
            { code: "  start load at rate λ; observe the declared ramp window", note: "대기열·batch 크기·처리량을 시간축째 저장한다. 계속 늘어나기만 하면 정상 상태가 아니라 불안정한 부하로 표시한다." },
            { code: "  collect samples for T; stop before drain", note: "마지막 도착 뒤 batch가 작아지는 drain 구간은 ITL이 정상 상태보다 빠르니 뺀다." },
            { code: "  m_r ← metrics(samples)  // P50/P99 TTFT, tokens/s", note: "반복 하나의 값이다. Percentile 정의는 앞 글 그대로다." },
            { code: "report mean(m_r), std(m_r), cold, D, λ, T, R", note: "표준편차 없이 평균만 적은 결과로는 다른 설정과 비교할 수 없다." },
          ]}
          output="설정 하나의 warm steady-state 지표(평균 ± 표준편차) 와 cold TTFT, 그리고 그 값이 나온 조건 전체"
        />
        <ProgressiveDetail
          title="Cold에는 process cold 말고 어떤 종류가 더 있을까?"
          preview="Process cold(kernel·graph), cache cold(빈 prefix KV), autoscaling cold(replica가 traffic-ready가 되기까지)의 세 층이 있고, 걸리는 시간의 규모가 서로 다르다."
        >
          <p>
            Process cold는 kernel compile과 graph capture 때문에 수 초에서 수십 초가 걸린다. vLLM은 시작할 때
            profile run과 capture를 미리 해 두므로 그 비용이 첫 요청보다 시작 시간에 실린다. Cache cold는
            prefix cache가 비어 같은 system prompt도 다시 prefill하는 상태인데, 요청 몇 개만 지나가면 풀리는 cold인 셈이다.
          </p>
          <p>
            Autoscaling cold는 새 Pod가 weight를 내려받고 warmup을 마쳐 ready가 되기까지의 수 분이다.
            이 시간은{" "}
            <Link to="/cs/ai/llm-serving-ops#k8s-gpu-fleet">ready-capacity 경로</Link>가 소유한다.
            Benchmark 보고서에는 어느 층의 cold인지를 적어야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="load" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          도착률을 높이면 기다림이 먼저 꺾인다
        </h2>
        <ServingBenchmarkMethodologyViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Offered load는 client가 서버에 보내려는 요청의 도착률 λ로, 서버가 실제로 처리한 throughput과는
            다른 양이다. vLLM과 AIPerf의 request-rate 옵션이 이 값을 정한다. 동시성으로 부하를 거는 닫힌
            방식은 요청이 끝나야 다음 요청을 보내니 실제 도착률이 서버 속도에 묶인다.
          </p>
          <p>
            λ를 낮은 값부터 올리면 처리한 throughput은 λ를 그대로 따라 오르다가, 서버가 단위 시간에 처리할 수
            있는 상한 μ에 가까워지면 μ에서 멈춘다. Latency는 그보다 먼저 가파르게 오른다. Throughput이 더는
            늘지 않기 시작하는 λ가 saturation point이고, 그 너머의 요청은 대기열에 쌓이다 결국 timeout된다.
          </p>
          <p>
            포화하기도 전에 latency가 먼저 오르는 까닭은 queueing에 있다. 요청 하나의 체류 시간은 service
            time(서버가 그 요청을 실제로 처리한 시간, 평균 1/μ)과 queueing delay(앞 요청이 끝나기를 기다린
            시간)의 합이다. Utilization ρ = λ/μ가 오를수록 도착했을 때 서버가 바쁠 확률이 커지고 queueing
            delay도 자란다.
          </p>
          <p>
            가장 단순한 M/M/1 model(Poisson 도착, 지수 service time, 서버 1개)에서는 평균 체류 시간이
            W = 1/(μ − λ)다. μ = 10 req/s 서버에 λ = 5를 넣으면 W = 0.2 s로 service time 0.1 s의 두
            배이고, λ = 8이면 0.5 s, λ = 9.5면 2.0 s다. Utilization이 80 %에서 95 %로 15 %p 오르는 사이에
            latency는 네 배가 된다.
          </p>
          <p>
            이 관계를 이용률–지연 곡선으로 그리면 어디서부터 지연이 가파르게 느는지 보인다. 운영 상한은 ‘보통
            몇 퍼센트’라는 값으로 정하지 않고, 실제 요청 분포를 넣었을 때 정한 SLO를 마지막으로 만족하는 지점에서
            정한다. 그 조건을 지키며 처리한 양이 <Link to="/cs/ai/vllm-serving#serving-goodput">goodput</Link>이다.
          </p>
          <p>
            LLM serving은 M/M/1보다 복잡하다. Batch가 커지면 μ 자체가 오르고, service time은 출력 길이에
            비례해서 지수 분포를 따르지 않는다. KV cache가 차면 preemption 때문에 μ가 떨어지기도 한다.
          </p>
          <p>
            그러니 곡선은 식으로 구할 것이 아니라 λ를 sweep하며 재야 한다. MLPerf Server scenario가 Poisson
            도착에서 latency 조건을 만족하는 최대 λ를 이진 탐색하는 것이 바로 이 측정이다.
          </p>
        </div>
        <LoadLoopViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            에이전트 부하는 왜 독립 요청의 도착률로 나타내기 어려울까? 한 세션은 답을 받아 도구를 실행한 뒤에야 다음
            요청을 보내고, 같은 앞부분이 턴마다 다시 들어온다. 그래서 실제 세션 기록을 순서와 대기 시간까지
            재생하고, 결과는 λ_max 대신 약속을 지키며 동시에 돌릴 수 있는 에이전트 수로 낸다.
          </p>
          <p>
            독립 평가 AA-AgentPerf가 이 방식이다. 코딩 에이전트 세션을 재생하는데 요청 입력은 평균 약 27K
            토큰, 출력 중앙값은 약 150토큰이다. 요청별 출력 속도의 P25와 TTFT의 P95로 판정하며, 동시 에이전트
            수를 지수로 늘린 뒤 이진 탐색으로 경계를 찾는다.
          </p>
          <p>
            등급 1은 P25 20 tokens/s와 P95 TTFT 10 s, 등급 2는 60 tokens/s와 5 s다. 등급 1에서 H200
            8장은 에이전트 11개, B300 8장은 144개를 받았다. NVIDIA 블로그 표의 30/100/300은 AA 원문과
            결과 데이터의 20/60/180과 다른 오기다. 절차 전체는{" "}
            <Link to="/cs/ai/agent-serving-slo-and-capacity">에이전트 서빙의 SLO와 용량</Link>에서 본다.
          </p>
          <p>
            앞의 M/M/1 모형으로 돌아가 보자. 도착률 λ에 평균 체류 시간 W를 곱하면 처리 중인 요청과 기다리는 요청을 합친 평균 개수 L을 구할 수 있다.
            처리 중인 요청은 평균 ρ개다. 따라서 기다리는 요청은 평균 L − ρ개다. 아래 그림에서 도착률을 높여 두 값이 어떻게 변하는지 보자.
          </p>
        </div>
        <QueueFillViz />
        <ExplainedFormula
          question="Offered load λ가 처리율 μ에 가까워지면 평균 latency는 얼마나 커질까?"
          idea="M/M/1에서 λ < μ이면 요청이 도착했을 때 서버가 바쁠 확률은 ρ = λ/μ다. 그만큼 기다림이 쌓여 체류 시간은 1/(μ − λ)로 자란다."
          formula={String.raw`\rho=\frac{\lambda}{\mu},\qquad W=\frac{1}{\mu-\lambda}=\underbrace{\frac{1}{\mu}}_{\text{service}}+\underbrace{\frac{\rho}{\mu-\lambda}}_{\text{queueing}},\qquad L=\lambda W`}
          annotatedFormula={String.raw`\begin{gathered}\underbrace{\rho=\frac{\lambda}{\mu}}_{\text{utilization: 서버가 바쁜 시간 비율}}\\[13pt]W=\underbrace{\frac{1}{\mu}}_{\text{service time 평균}}+\underbrace{\frac{\rho}{\mu-\lambda}}_{\text{queueing delay 평균}}=\underbrace{\frac{1}{\mu-\lambda}}_{\text{평균 체류 시간}}\\[13pt]\underbrace{L=\lambda W}_{\text{Little's law: 평균 재실 요청 수}}\end{gathered}`}
          mobileFormula={String.raw`\begin{gathered}\underbrace{\rho=\frac{\lambda}{\mu}}_{\text{서버가 바쁜 시간 비율}}\\[12pt]W=\underbrace{\frac{1}{\mu}}_{\text{평균 처리 시간}}\\[7pt]{}+\underbrace{\frac{\rho}{\mu-\lambda}}_{\text{평균 대기 시간}}\\[12pt]=\underbrace{\frac{1}{\mu-\lambda}}_{\text{평균 체류 시간}}\\[12pt]\underbrace{L=\lambda W}_{\substack{\text{평균 요청 수}\\\text{(리틀의 법칙)}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\rho=\frac{\lambda}{\mu}`, annotation: ["도착률을 처리율로 나눠", "서버가 바쁜 시간 비율 산출"] },
            { expression: String.raw`\frac{\rho}{\mu-\lambda}`, annotation: ["바쁠 확률 ρ 를 남은 여유 μ−λ 로 나눠", "평균 queueing delay 산출"] },
            { expression: String.raw`\frac{1}{\mu-\lambda}`, annotation: ["service 와 queueing 을 더해", "λ→μ 에서 발산하는 평균 체류 시간"] },
            { expression: String.raw`L=\lambda W`, annotation: ["도착률에 체류 시간을 곱해", "처리 중인 요청을 포함한 평균 개수를 구한다"] },
          ]}
          terms={[
            { symbol: String.raw`\lambda`, name: "Offered load", description: "Client가 보내려는 평균 도착률(req/s)이다. 처리한 throughput과는 다르다." },
            { symbol: String.raw`\mu`, name: "Service rate", description: "서버가 쉬지 않을 때의 평균 처리율(req/s)로, service time 평균의 역수다." },
            { symbol: String.raw`\rho`, name: "Utilization", description: "λ/μ 값이다. 1에 가까울수록 queueing delay가 발산한다." },
            { symbol: "W", name: "평균 체류 시간", description: "도착부터 완료까지의 평균으로, serving의 E2E 평균에 대응한다." },
          ]}
          assumptions={["M/M/1: Poisson 도착, 지수 분포 service time, 서버 1개, 무한 대기열, λ < μ가 전제다. λ ≥ μ에서는 정상 상태가 없어 식이 성립하지 않는다.", "LLM serving은 batch가 μ를 바꾸고 service time이 출력 길이를 따른다. 이 식은 곡선의 모양(무릎)을 설명하는 직관일 뿐 예측식이 아니다."]}
          interpretation="이 단순 모형에서는 이용률이 1에 가까워질수록 평균 지연이 발산한다. 실제 서빙에서는 부하를 단계적으로 높여 SLO를 만족하는 최대 도착률을 재고, 그 값을 다음 글의 GPU당 처리 능력으로 쓴다."
        />
        <TermBreakdown
          title="Load 곡선을 읽을 때 구분해야 하는 네 양"
          items={[
            { term: "Offered load λ", description: "Client가 보내려는 도착률이다.", example: "request rate 8 req/s.", boundary: "Closed-loop concurrency 부하에서는 서버 속도에 묶여 독립 변수가 아니다." },
            { term: "Throughput", description: "서버가 실제로 완료한 비율이다.", example: "λ 8 에서 8 req/s, λ 12 에서 10 req/s.", boundary: "λ > μ이면 throughput은 μ에 머물고 대기열만 자란다." },
            { term: "Service time 1/μ", description: "서버가 요청 하나를 실제로 처리한 시간이다.", example: "μ = 10 이면 0.1 s.", boundary: "Batch와 출력 길이를 따라 변하니 LLM에서는 상수가 아니다." },
            { term: "Queueing delay", description: "앞 요청을 기다린 시간이다.", example: "λ 9.5 에서 평균 1.9 s.", boundary: "TTFT 안에서 prefill 시간과 섞이므로 queue time을 따로 계측해야 분리된다." },
          ]}
        />
      </section>

      <section id="reproducibility" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          기준 결과는 실행 조건과 함께
        </h2>
        <ShortExplainer spec={SBM_REPRO} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            적어 둔 조건대로 다시 만들었을 때 같은 분산 안의 값이 나오면 그 benchmark는 reproducibility를
            갖춘 것이다. 재현되지 않는 숫자로는 개선인지 noise인지 가릴 수 없으므로 결과보다 조건을 먼저
            기록한다. Model과 GPU 이름만 적어서는 조건의 절반도 안 된다.
          </p>
          <p>
            적을 것은 앞 절들에서 하나씩 드러났다. Benchmark 층과 도구 버전, 입력 분포와 seed, warmup 수와
            측정 길이, offered load와 부하 방식(open loop의 request rate인지 closed loop의 concurrency인지),
            그리고 engine 설정(dtype, max batch, KV block 수, graph capture)이다.
          </p>
          <p>
            그 조건으로 잰 기준 결과가 performance baseline이다. 이후의 모든 변경(kernel 교체, 설정 변경,
            engine 업그레이드)은 같은 조건으로 다시 재어 baseline과의 차이를 분산에 견줘 판정한다. Baseline이
            없으면 tokens/s가 12 % 올랐다는 주장은 견줄 대상이 없는 숫자다.
          </p>
          <p>
            드라이버나 엔진의 주요 버전이 바뀌면 새 조건으로 다시 측정한다. 이전 결과를 버리라는 것이 아니라
            두 조건의 차이를 명시하고, 가능하면 같은 노드에서 기준과 후보를 교차 실행한다. 서로 다른 시점의
            숫자만 견주면 코드 변화와 환경 변화가 섞일 수 있다.
          </p>
        </div>
        <AlgorithmBlock
          title="Offered load sweep으로 SLO 아래 capacity를 찾고 baseline으로 기록하기"
          input={["고정 조건 C(엔진 설정·입력 분포·준비 요청·측정 길이·반복 횟수)", "SLO 조건 S (예: P95 TTFT ≤ 1.5 s, P99 ITL ≤ 80 ms)", "도착률 후보 Λ = {λ_1 < λ_2 < …} (예: 1, 2, 4, 6, 8, 9, 9.5 req/s)"]}
          steps={[
            { code: "for λ in Λ ascending:", note: "낮은 부하부터 올린다. 점마다 앞 절 절차대로 warm·steady-state에서 R회 반복해 잰다." },
            { code: "  m(λ) ← mean ± std over R runs of {throughput, P95 TTFT, P99 ITL}", note: "점 하나에 값 하나로는 모자라고, 분산이 붙어야 다음 점과의 차이를 판정할 수 있다." },
            { code: "  stable(λ) ← queue and completion rate do not diverge during the window", note: "도착률보다 완료율이 낮고 대기열이 계속 늘면 그 점은 정상 상태 용량으로 쓰지 않는다." },
            { code: "  pass(λ) ← stable(λ) and predeclared SLO test passes", note: "평균만 보지 않고, 미리 정한 꼬리 지연·오류율과 불확실성 기준을 함께 적용한다." },
            { code: "λ_max ← largest measured λ with pass(λ)", note: "잰 후보 사이의 정확한 경계가 필요하면 그 구간을 더 촘촘하게 다시 잰다." },
            { code: "baseline ← {C, S, Λ, m(·), λ_max, saturation, tool versions, date}", note: "조건 전체를 결과와 한 묶음으로 저장한다. 결과만 남은 baseline은 재현되지 않는다." },
          ]}
          output="λ–throughput–latency 곡선, saturation point, SLO 아래 최대 offered load λ_max, 그리고 조건이 붙은 baseline"
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-sm text-muted-foreground">
            예시 S의 ITL 80 ms는 초당 12.5토큰(계산)으로 MLPerf DeepSeek-R1 Server 기준과 같다. 대화형
            예시로는 쓸 수 있지만 AA-AgentPerf 등급 1의 요청별 P25 20 tokens/s보다 느려서 코딩 에이전트의
            S로는 모자란다. 에이전트용 S를 정할 때는 load 절의 방식을 따르면 된다.
          </p>
        </div>
        <ProgressiveDetail
          title="Sweep은 open loop와 closed loop 중 어느 부하로 해야 할까?"
          preview="도착률 한계를 찾을 때는 요청률을 고정하는 열린 부하가 유리하다. 동시 사용자 경험까지 재현하려면 닫힌 부하도 따로 필요하다."
        >
          <p>
            Closed loop는 동시 요청 수 N을 고정하고 하나가 끝나야 다음을 보낸다. 서버가 포화하면 응답이 늦어져
            도착률이 스스로 낮아지니 대기열은 끝없이 자라지 않고, latency는 N에 비례해 완만하게 늘어난다.
            사용자 N명이 붙어 있는 상황을 흉내 내기에는 맞지만 saturation의 무릎은 보이지 않는다.
          </p>
          <p>
            열린 부하는 서버 상태와 상관없이 λ로 보낸다. vLLM의 request rate와 burstiness가 이 방식이다.
            λ가 처리 능력을 넘으면 대기열과 시간 초과가 늘어 용량 경계가 잘 보인다. 다만 실제 서비스에 사용자별
            다음 요청 대기나 동시성 제한이 있다면 닫힌 부하 결과도 함께 재야 하며, 어느 한쪽만 ‘정확하다’고
            부를 수는 없다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="sources" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          측정 절차와 대기열 곡선의 근거
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            도착률과 burstiness, 입력 자료와 ramp-up 옵션은 vLLM v0.27.0의 CLI 문서를 확인했다. NVIDIA 쪽
            도구는 AIPerf v0.13.0으로 고정해 요청률·도착 패턴·준비 구간 옵션을 확인했다. 결과에는 도구 이름만
            남기지 말고 사용한 버전과 실제 명령까지 저장해야 한다.
          </p>
          <p>
            Steady state를 위한 최소 실행 시간과 query 수, Server scenario의 Poisson 도착과 latency 조건
            아래 최대 throughput 탐색은 MLPerf Inference 규칙에서 왔다. M/M/1의 W = 1/(μ − λ)와
            Little&apos;s law는 Harchol-Balter의 교과서 유도를 따랐으며, LLM serving에 적용할 때의
            한계는 이 글의 해석이다.
          </p>
        </div>
        <div id="paper-vllm-cli" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="vLLM project · Benchmark CLI 문서 (docs/benchmarking/cli.md)"
            citeKey={1}
            href="https://docs.vllm.ai/en/v0.27.0/cli/bench/serve/"
            type="code"
          >
            Serving benchmark의 request-rate(inf면 일괄 투입), burstiness(Gamma shape, 1이
            Poisson), max-concurrency, num-prompts, dataset-name(sharegpt·random 등)과 linear·
            exponential ramp-up 옵션을 정의하고 TTFT·ITL·TPOT의 mean·median·P99와 request·token
            throughput을 보고한다.
          </CitationBlock>
        </div>
        <div id="paper-aiperf-load" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA AIPerf v0.13.0 · 명령행 옵션"
            citeKey={2}
            href="https://docs.nvidia.com/aiperf/v0.13.0/reference/command-line-options"
          >
            request-rate와 concurrency, constant·poisson·gamma 도착 패턴, warmup-request-count와
            warmup-duration, benchmark-duration과 request-count를 각각 지정한다. GenAI-Perf에서
            옮겨 가는 기능과 차이는 별도 이전 문서에 정리되어 있다.
          </CitationBlock>
        </div>
        <div id="paper-mlperf-rules" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="MLCommons · MLPerf Inference Rules (inference_rules.adoc)"
            citeKey={3}
            href="https://github.com/mlcommons/inference_policies/blob/master/inference_rules.adoc"
          >
            SingleStream·MultiStream·Server·Offline 네 scenario를 정의한다. Server는 Poisson
            도착에서 benchmark별 latency 조건(예: LLM의 TTFT/TPOT 상한)을 만족하는 최대
            throughput을 이진 탐색으로 찾는다. 최소 600 s 실행과 percentile 신뢰 구간에 따른
            최소 query 수를 요구한다.
          </CitationBlock>
        </div>
        <div id="paper-queueing-text" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Harchol-Balter · Performance Modeling and Design of Computer Systems (Cambridge 2013)"
            citeKey={4}
            href="https://doi.org/10.1017/CBO9781139226424"
          >
            Little&apos;s law, utilization ρ = λ/μ, M/M/1의 평균 체류 시간 1/(μ − λ)와
            대기 시간 ρ/(μ − λ)를 유도하고, utilization이 1에 가까울수록 latency가 발산하는
            이유를 open·closed system의 차이와 함께 설명한다. LLM의 batch 의존 service rate는
            다루지 않는다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          다음 글은 <Link to="/cs/ai/inference-cost-and-capacity-planning">추론 비용과 capacity planning</Link>으로,
          여기서 찾은 SLO 아래 최대 offered load를 GPU당 capacity로 두고 cost/token과 headroom을
          계산한다. Percentile과 SLO의 정의는{" "}
          <Link to="/cs/ai/serving-latency-metrics-and-slo#slo">앞 글</Link>에 있다.
        </p>
      </section>
      <ServingDecisionMapReturn current="measure" />
    </div>
  );
}
