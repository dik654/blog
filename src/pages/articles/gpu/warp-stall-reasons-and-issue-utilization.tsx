import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROOF } from "./warp-stall-reasons-and-issue-utilization/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import WarpStallReasonsAndIssueUtilizationViz from "./warp-stall-reasons-and-issue-utilization/viz/WarpStallReasonsAndIssueUtilizationViz";
import SamplingAddressViz from "./warp-stall-reasons-and-issue-utilization/viz/SamplingAddressViz";
import SampleSplitViz from "./warp-stall-reasons-and-issue-utilization/viz/SampleSplitViz";
import ScoreboardPathViz from "./warp-stall-reasons-and-issue-utilization/viz/ScoreboardPathViz";
import BarrierSamplesViz from "./warp-stall-reasons-and-issue-utilization/viz/BarrierSamplesViz";
import EligibleCycleViz from "./warp-stall-reasons-and-issue-utilization/viz/EligibleCycleViz";
import UtilizationProductViz from "./warp-stall-reasons-and-issue-utilization/viz/UtilizationProductViz";
import SmOccupancyViz from "./warp-stall-reasons-and-issue-utilization/viz/SmOccupancyViz";
import ReadingGateViz from "./warp-stall-reasons-and-issue-utilization/viz/ReadingGateViz";

const NCU = "https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html";
const TRIAGE = "https://docs.nvidia.com/nsight-compute/ComputeTriage/index.html";
const PRACTICES = "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html";

/**
 * Warp stall reason 읽기: scoreboard, barrier, not selected, issue slot
 *
 * Nsight Compute 가 warp 상태를 sampling 으로 세는 방식과, 그 표본을 stall 원인별로
 * 읽어 issue slot 이 왜 비는지를 판정하는 절차를 소유한다. Scoreboard 가 ready·stalled 를
 * 판정하는 mechanism 자체는 /gpu/sm-warp-scheduling-and-issue 가, timing 과 병목 가설
 * loop 의 전체 순서는 /gpu/cuda-perf-analysis 가, roofline 의 peak·achieved 경계는
 * /gpu/gpu-memory-hierarchy-and-roofline 이 소유한다.
 */
export default function WarpStallReasonsAndIssueUtilizationArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="sampling" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          워프가 8개인데 왜 명령을 내보내지 못할까?
        </h2>
        <SamplingAddressViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            GPU 연산 장치(SM)의 한 구획에 워프가 8개 있다. 워프는 함께 명령을 실행하는 스레드 묶음이다. 스케줄러가 명령을 내보내는 일을 발행이라고 한다. 이 스케줄러는 발행 기회의 40%만 썼다고 하자.
          </p>
          <p>
            그 순간 다음 명령을 낼 준비가 된 워프는 몇 개였을까? 준비를 마치지 못한 워프가 무엇을 기다렸는지는 워프 상태 표본에 남는다. 그 기다림이 실행을 얼마나 늦췄는지 알아보려면 발행률과 처리량도 살펴야 한다.
          </p>
          <p>
            성능 분석 도구는 하드웨어 카운터로 발행한 명령 수와 DRAM을 오간 바이트 수를 센다. 카운터만으로도 스케줄러가 활동한 1,000클록 동안 명령을 몇 개 냈는지 알 수 있다. 하지만 명령을 쉬는 동안 어느 워프가 무엇을 기다렸는지까지 알기는 어렵다.
          </p>
          <p>
            Nsight Compute는 SM마다 일정한 간격으로 활동 중인 워프 하나를 무작위로 뽑는다. 간격은 작은 장치에서 32클록, 큰 장치에서 2,048클록일 수 있다. 이렇게 뽑은 워프의 명령 주소(프로그램 카운터)와 스케줄러 상태를 기록한다. 주소별 집계에는 관측 시각이 남지 않는다.
          </p>
          <p>
            표본 100개 중 60개가 메모리에서 읽은 값을 기다렸다면 관측 비율은 60%다. 표본이 전체를 잘 대표할 때 워프가 그 상태에 머무는 비율을 추정할 수 있다. 60클록을 기다렸다고 단정할 수는 없다. 빨리 끝나는 커널은 표본이 적어 비율이 크게 흔들린다.
          </p>
          <p>
            하드웨어 카운터 수도 한정돼 있다. 지표가 많으면 Nsight Compute가 같은 커널을 여러 번 실행해 나눠 모은다. 이때 측정한 경과 시간은 평소와 다를 수 있다. <Link to="/cs/gpu/cuda-perf-analysis#measurement-protocol">CUDA 성능 분석</Link>에서는 실행 시간을 잴 구간을 정하는 법을 다룬다.
          </p>
        </div>
        <ContentBoundary article="warp-stall-reasons-and-issue-utilization" />
      </section>

      <section id="stall-taxonomy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표본 100개를 워프가 기다린 대상에 따라 나눈다
        </h2>
        <SampleSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            스케줄러가 명령을 내보낼 수 있는 워프를 발행 후보(eligible)라고 한다. 후보 중 뽑힌 워프가 명령을 냈다면 selected다. 준비를 마쳤으나 다른 워프에 차례를 내줬다면 not selected다. 두 상태 모두 명령을 낼 수 있었다.
          </p>
          <p>
            준비를 끝내지 못한 워프는 어디서 막혔을까? Nsight Compute는 워프 상태를 스무 가지 안팎으로 구분한다. 메모리나 특수 함수의 결과를 기다리면 경로에 따라 long scoreboard 또는 short scoreboard로 기록한다. 같은 블록의 다른 워프가 동기화 지점에 오기를 기다리면 barrier다.
          </p>
          <p>
            산술 명령이 끝날 때까지 정해진 시간을 기다리면 wait다. 계산에 쓸 실행 파이프가 가득 찼다면 math pipe throttle이다. 명령을 담을 대기열이 가득 찼을 때는 경로에 따라 MIO 또는 LG throttle로 분류한다. 명령을 가져오거나 분기를 결정하는 동안, 메모리 장벽에 막혔을 때도 기다린다.
          </p>
          <p>
            한 스케줄러에서 얻은 표본 100개를 보자. long scoreboard 60개, short scoreboard 15개, barrier 10개에 not selected 10개와 selected 5개가 남았다. selected 표본 1개당 전체 표본은 100 ÷ 5 = 20개, 그중 long scoreboard 표본은 60 ÷ 5 = 12개다.
          </p>
          <p>
            이렇게 얻은 20과 12는 표본 수의 비다. 표본을 뽑은 클록에도 스케줄러는 다른 워프의 명령을 낼 수 있고 여러 워프가 동시에 기다리기도 한다. HBM에서 100클록 중 60클록을 썼다는 결론은 나오지 않는다.
          </p>
          <p>
            먼저 Scheduler Statistics에서 명령 발행 기회를 자주 놓쳤는지 확인한다. 그런 다음 소스 화면에서 표본이 어느 명령에 몰렸는지 본다. 읽어 온 값을 쓸 명령에 표본이 남았다면 그 값을 읽어 온 명령까지 거슬러 올라간다. 자주 보이는 여섯 상태를 아래에 모았다.
          </p>
        </div>
        <WarpStallReasonsAndIssueUtilizationViz />
        <TermBreakdown
          title="워프 상태 여섯 가지와 다음에 확인할 항목"
          description="Nsight Compute의 Warp Stall Reasons 표에서 고른 항목이다. 표본은 스케줄러가 관측한 상태를 뜻한다. 실제 원인은 명령과 처리량을 함께 봐야 알 수 있다."
          items={[
            { term: "Long scoreboard", description: "전역·로컬·표면·텍스처 메모리에 접근하는 L1TEX 경로의 결과를 기다린다.", example: "L2에 값이 없어 HBM까지 다녀오는 데 수백 클록이 걸리면 그동안 이 상태가 나타날 수 있다.", boundary: "주소가 흩어졌는지, 캐시에서 값을 얼마나 찾았는지 살핀다. 워프를 늘려도 전송량은 줄지 않는다." },
            { term: "Short scoreboard", description: "공유 메모리와 특수 함수 장치(MUFU), 동적 분기를 처리하는 MIO 경로의 결과를 기다린다.", example: "뱅크 충돌로 공유 메모리를 여러 번 읽으면 대기 표본이 늘 수 있다.", boundary: "수십 클록을 기다리는 동안 다른 워프가 준비돼 있다면 그 사이 명령을 낼 수 있다." },
            { term: "Barrier", description: "같은 블록의 다른 워프가 동기화 지점에 도착하기를 기다린다.", example: "워프 8개 중 하나만 긴 분기를 지나면 나머지 7개가 기다린다.", boundary: "블록을 줄이면 함께 기다리는 워프도 줄어든다. 다만 블록마다 쓰는 공유 메모리가 SM에 들어갈 워프 수를 제한할 수 있다." },
            { term: "Not selected", description: "준비를 마친 다른 워프가 그 클록에 먼저 명령을 냈다.", example: "매번 워프가 8개고 표본을 고르게 뽑았다면 이 비율이 30%일 때 선택받지 못한 후보는 클록당 평균 약 2.4개다. 0.3에 8을 곱한 값이다.", boundary: "이 비율이 높으면 대개 발행 후보가 충분하다. 대기 시간 때문에 명령을 내지 못한 경우와 구분한다." },
            { term: "Wait", description: "산술 명령의 결과가 나올 때까지 정해진 시간을 기다린다.", example: "한 FFMA가 앞선 FFMA의 결과를 바로 쓰면 약 4클록씩 걸리는 예가 있다.", boundary: "대개 비중이 작다. 다른 지연을 이미 많이 줄인 커널에서는 상위 원인으로 나타날 수 있다." },
            { term: "Math pipe throttle", description: "계산에 쓸 실행 파이프가 가득 찼다.", example: "모든 워프가 FP64 파이프만 쓰면 그 파이프의 처리량이 한계가 된다.", boundary: "같은 종류의 명령만 더 넣으면 대기가 이어진다. 다른 파이프를 쓰는 명령을 섞을 수 있는지 살핀다." },
          ]}
        />
      </section>

      <section id="scoreboard-barrier" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          읽은 값을 기다릴 때와 다른 워프를 기다릴 때
        </h2>
        <ScoreboardPathViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            스코어보드는 아직 나오지 않은 값을 표시해 둔다. 기다리는 값이 L1TEX 경로를 거치면 long scoreboard다. 전역·로컬·표면·텍스처 메모리를 읽을 때 이 경로를 쓴다.
          </p>
          <p>
            공유 메모리와 특수 함수, 동적 분기 등 MIO 경로의 결과를 기다리면 short scoreboard다. 두 이름에는 보통 걸리는 시간이 반영돼 있다. 분류 기준은 어느 경로를 거쳤는지다. 일정 클록을 넘겼다고 short가 long으로 바뀌지는 않는다.
          </p>
          <p>
            읽기 명령을 내보내면 스코어보드에 결과를 받을 레지스터를 표시하고 값이 오면 지운다. <Link to="/cs/gpu/sm-warp-scheduling-and-issue#issue-scoreboard">SM이 다음 워프를 고르는 과정</Link>에서 이 표시의 쓰임을 살펴볼 수 있다. 여기서는 어느 경로의 결과를 기다리다 표본에 자주 잡혔는지 본다.
          </p>
          <p>
            long scoreboard가 많으면 값을 읽는 명령부터 찾는다. 이웃 스레드가 연속된 주소를 읽도록 해 접근할 섹터 수를 줄이거나 자주 쓸 데이터를 공유 메모리로 옮긴다. short scoreboard가 많으면 공유 메모리의 <Link to="/cs/gpu/cuda-shared-memory#bank-conflict">뱅크 충돌</Link>이 있는지 보고, 한 번에 더 넓게 읽어 횟수를 줄일 수 있는지도 살핀다.
          </p>
          <p>
            같은 블록 안에서 <code>__syncthreads()</code>에 먼저 도착한 워프는 다른 워프가 올 때까지 그다음 명령을 낼 수 없다. 그때 이 워프를 표본으로 뽑으면 barrier로 기록한다.
          </p>
          <BarrierSamplesViz />
          <p>
            256개 스레드가 있는 블록에는 워프가 8개다. 한 워프만 예외 경로를 거쳐 100클록 늦게 도착한다고 하자. 그동안 워프 7개가 기다린다. 모든 워프를 매 클록 센다면 총 800워프·클록 중 700워프·클록이 대기다. 실제로 뽑은 표본 수와는 다르다.
          </p>
          <p>
            동기화 지점 앞에서 워프마다 맡은 일의 양을 고르게 나눈다. 스레드가 512개 이상인 블록은 줄여 볼 만하다. 함께 기다리는 워프가 줄면 발행 후보가 늘 수 있다. 다만 블록별로 공유 메모리를 따로 쓰면 그 용량이 동시에 상주할 수 있는 워프 수를 제한할 수 있다.
          </p>
        </div>
        <ProgressiveDetail
          title="long scoreboard 표본이 많고 DRAM 처리량도 높으면 무엇을 살필까?"
          preview="대역폭을 거의 다 썼는지 본다. 이미 한계에 가깝다면 워프를 늘리기보다 메모리를 오가는 바이트 수를 줄이는 편이 낫다."
        >
          <p>
            long scoreboard는 워프가 값을 기다렸다는 사실을 알려 준다. 동시에 보낸 요청이 너무 적어 기다리는 동안 할 일이 없었을 수도 있고, 요청이 너무 많아 DRAM이 처리 한계에 이르렀을 수도 있다. Memory Workload Analysis에서 DRAM 처리량을 본다.
          </p>
          <p>
            예를 들어 DRAM 처리량이 최대치의 80% 이상이면 대역폭 한계를 의심하고 데이터를 재사용해 HBM 전송량을 줄여 본다. 20% 미만이면 동시에 처리 중인 요청이 적은지 확인한다. 이때는 한 워프가 서로 독립인 읽기 요청을 여러 개 보내도록 메모리 수준 병렬성(MLP)을 높여 본다. 두 수치는 예시 기준이다. <Link to="/cs/gpu/cuda-perf-analysis#counter-correlation">여러 카운터를 함께 읽는 예</Link>도 참고할 수 있다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="eligible-issue-slot" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          발행 후보가 평균 한 개여도 절반의 클록이 빌 수 있다
        </h2>
        <EligibleCycleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Scheduler Statistics의 Eligible Warps Per Scheduler는 스케줄러 하나가 활동하는 동안 매 클록 몇 개의 워프가 명령을 낼 수 있었는지 보여 주는 평균값이다.
          </p>
          <p>
            <code>smsp__issue_active.avg.per_cycle_active</code>는 활동한 클록당 발행 활동을 보여 준다. 장치의 최대 발행 능력을 기준으로 환산한 백분율 지표도 있다. 클록당 발행한 명령 수(IPC)를 살필 때는 한 번에 명령을 몇 개 낼 수 있는지도 확인한다.
          </p>
          <p>
            스케줄러는 후보 중 워프 하나를 고른다. 뽑힌 워프에서 명령을 하나 이상 내보낼 수 있다. 후보가 없으면 그 클록에는 발행 기회가 빈다. 후보가 평균 몇 개였는지만 알아서는 언제 발행 기회가 비었는지 알기 어렵다.
          </p>
          <p>
            후보가 있으면 클록당 꼭 한 번 명령을 낸다고 하자. 후보가 평균 0.8개면 발행한 클록의 비율은 80% 이하다. 후보가 2개인 클록과 0개인 클록이 번갈아 오면 평균은 1개지만 발행한 클록의 비율은 50%다.
          </p>
          <p>
            후보가 2개 이상인 클록에는 적어도 한 워프가 차례를 양보한다. not selected 표본이 많으면 후보가 충분할 가능성이 크다. 이때는 활동하는 워프 수를 조금 줄여 같은 데이터를 캐시에서 더 자주 꺼내 쓸 수 있는지 본다.
          </p>
          <p>
            Warp State Statistics에서 한 워프가 명령을 내는 간격이 평균 20클록이라고 하자. 매 클록을 채우려면 같은 속도의 워프가 최소 20개 필요하다. 스케줄러당 상주 한도가 이보다 낮으면 워프 수만 늘려서는 빈틈을 메울 수 없다. long scoreboard가 많이 보인다면 읽어 온 값을 기다리는 시간을 줄여야 한다.
          </p>
          <p>
            지연을 가리는 데 필요한 워프 수는 <Link to="/cs/gpu/sm-warp-scheduling-and-issue#latency-hiding">스레드·명령·메모리 수준 병렬성</Link>에서 리틀의 법칙으로 계산한다. 여기서는 그 수와 프로파일러의 관측값을 비교한다.
          </p>
        </div>
        <ExplainedFormula
          question="평균 후보 수로 발행한 클록의 비율에 어떤 상한을 둘 수 있을까?"
          idea="발행한 클록마다 후보가 적어도 하나 필요하다. 한 클록에 후보가 여럿 몰려도 이 모형에서 발행 기회는 한 번뿐이다."
          formula={String.raw`\begin{aligned}
R_{\mathrm{issue\ cycle}} &= \frac{C_{\mathrm{issued\ cycle}}}{C_{\mathrm{active}}} = \Pr[E \ge 1] \\
\Pr[E \ge 1] &\le \min(1,\ \bar{E})
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
R_{\mathrm{issue\ cycle}} &= \underbrace{\frac{C_{\mathrm{issued\ cycle}}}{C_{\mathrm{active}}}}_{\text{발행한 클록의 비율}} \\
&= \underbrace{\Pr[E \ge 1]}_{\text{후보가 있을 확률}} \\
\Pr[E \ge 1] &\le \underbrace{\min(1,\ \bar{E})}_{\text{평균 후보 수로 정한 상한}}
\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}R_{\mathrm{issue\ cycle}} &= \frac{C_{\mathrm{issued\ cycle}}}{C_{\mathrm{active}}}\\[3pt]&=\Pr[E\ge1]\\&\le\min(1,\bar E)\end{aligned}`}
          operations={[
            { expression: String.raw`\frac{C_{\mathrm{issued\ cycle}}}{C_{\mathrm{active}}}`, annotation: ["한 번이라도 명령을 낸 클록 수를", "스케줄러가 활동한 클록 수로 나눈다."] },
            { expression: String.raw`\Pr[E \ge 1]`, annotation: ["단순 모형에서 후보가 하나라도 있으면", "그 클록에 명령을 낸다고 본다."] },
            { expression: String.raw`\min(1,\ \bar{E})`, annotation: ["마르코프 부등식을 쓰면 평균 후보 수는", "후보가 있는 클록 비율의 상한이다."] },
          ]}
          terms={[
            { symbol: String.raw`C_{\mathrm{issued\ cycle}}`, name: "발행한 클록 수", description: "스케줄러가 명령을 하나 이상 내보낸 클록 수다." },
            { symbol: String.raw`C_{\mathrm{active}}`, name: "활동한 클록 수", description: "스케줄러에 상주하는 워프가 적어도 하나 있었던 클록 수다." },
            { symbol: String.raw`E`, name: "클록당 후보 수", description: "그 클록에 필요한 값과 동기화, 파이프 조건을 갖춘 워프 수다." },
            { symbol: String.raw`\bar{E}`, name: "평균 후보 수", description: "Nsight Compute에서 Eligible Warps Per Scheduler로 확인한다." },
          ]}
          assumptions={["후보가 있으면 스케줄러가 그 클록에 한 번 명령을 낸다고 가정한다.", "실제 장치에서는 명령 전달이 막히거나 한 번에 명령을 여럿 낼 수도 있다. 최대 IPC를 기준으로 한 백분율과 이 식의 확률을 구분한다.", "후보 수가 시간에 따라 달라지면 평균만으로는 발행률의 상한만 구할 수 있다."]}
          interpretation="평균 후보 수가 0.8개면 이 모형에서 발행률은 80% 이하다. 반대로 not selected가 많으면 후보가 2개 이상인 클록이 많았을 수 있다. 워프를 더 넣기 전에 smsp__issue_active와 실행 파이프 처리량을 확인한다."
        />
      </section>

      <section id="sm-utilization" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          SM에서 일한 시간과 명령을 낸 시간을 구분한다
        </h2>
        <UtilizationProductViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            커널이 실행되는 동안 SM에 워프가 하나라도 있던 클록의 비율을 여기서는 SM 이용률이라고 한다. 그중 스케줄러가 명령을 낸 클록의 비율이 단순 모형의 발행률이다. 실행 파이프가 최대 처리량에 얼마나 가까워졌는지는 SM 처리량으로 따로 확인한다.
          </p>
          <p>
            같은 구간과 같은 활동 클록을 기준으로 앞의 두 비율을 곱할 수 있다. SM이 전체 시간의 50% 동안 활동하고 그중 80%에서 명령을 냈다면, 전체 시간 중 명령을 낸 비율은 50% × 80% = 40%다. Nsight Compute에서도 활동 시간 기준과 전체 시간 기준을 구분한다.
          </p>
          <SmOccupancyViz />
          <p>
            SM이 132개인데 한꺼번에 실행할 블록은 66개뿐이면 적어도 절반의 SM이 빈다. 블록을 여러 차례에 걸쳐 실행할 때도 마지막 차례에 일부 SM만 일하는 꼬리 구간이 생길 수 있다. 이 경우 일하는 SM의 발행률이 높아도 칩 전체를 다 쓰기 어렵다.
          </p>
          <p>
            반대로 SM 이용률이 98%인데 발행률이 40%라면 활동한 클록의 60%에서 명령을 내지 못했다. 그때 발행 후보와 워프의 대기 표본을 살핀다. SM이 거의 늘 활동했다는 사실만으로 상주할 워프가 가득 찼다고 볼 수는 없다.
          </p>
          <p>
            발행률과 SM 처리량이 모두 높으면 계산 성능이 한계인지 루프라인으로 확인한다. 발행률은 높은데 유효 처리량이 낮다면 분기 때문에 쉬는 스레드가 많거나 같은 일을 하는 데 명령이 너무 많이 들었는지 살핀다.
          </p>
        </div>
        <TermBreakdown
          title="세 가지 지표의 분모와 수치가 낮을 때 확인할 항목"
          description="Nsight Compute의 GPU Speed Of Light, Scheduler Statistics, Compute Workload Analysis에서 확인할 수 있다."
          items={[
            { term: "SM 이용률 (active / elapsed)", description: "전체 클록 중 SM에 워프가 하나라도 상주한 클록의 비율이다.", example: "SM 132개에 블록 66개면 SM 이용률은 50%를 넘을 수 없다.", boundary: "그리드 크기와 마지막 차례에 남은 블록 수를 본다. 여러 커널을 잰 구간이라면 실행 사이 간격도 살핀다." },
            { term: "발행률 (issued / active)", description: "단순 모형에서 활동한 클록 중 명령을 내보낸 클록의 비율이다.", example: "1,000클록 동안 400번 발행하면 발행률은 40%다. 후보가 있으면 늘 발행한다고 두면 60%의 클록에 후보가 없었다.", boundary: "발행 기회가 자주 빌 때 대기 표본에서 원인을 찾는다." },
            { term: "SM 처리량 (pipe % of peak)", description: "가장 바쁜 실행 파이프가 최대 처리량에 얼마나 가까워졌는지 본다.", example: "FMA 파이프가 90%라면 계산 성능이 한계인지 살핀다. 텐서 파이프가 0%라면 그 파이프를 쓸 수 있는 계산인지부터 확인한다.", boundary: "최대치와 실측값을 비교하는 법은 GPU 메모리 계층과 루프라인에서 다룬다." },
          ]}
        />
      </section>

      <section id="reading-procedure" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          발행 기회가 빈 까닭을 찾고 명령 하나를 바꿔 다시 잰다
        </h2>
        <ReadingGateViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            SM에 일이 있었는지, 스케줄러가 명령을 냈는지, 발행 후보가 남았는지 차례로 확인한다. 발행 기회가 자주 비고 준비된 워프도 적을 때 대기 표본이 가장 많이 몰린 명령을 찾는다.
          </p>
          <p>
            발행률이 95%라면 long scoreboard가 표본의 60%여도 메모리 접근을 바꿔 얻을 시간이 크지 않을 수 있다. 마지막 차례에 SM 절반이 비었다면 워프의 대기를 줄여도 빈 SM에 일이 생기지는 않는다.
          </p>
          <p>
            한 번에 한 가지만 바꾼다. 대기 비율이 줄고 발행률이 올랐을 때 실행 시간도 짧아졌는지 본다. 실행 시간이 그대로라면 그 대기를 줄여 빨라졌다는 근거가 없다. <Link to="/cs/gpu/cuda-perf-analysis#profiling">병목 가설을 검증하는 과정</Link>에서 전체 순서를 다룬다. 아래의 0.8과 0.9는 판단 과정을 보이기 위한 예시 기준이다.
          </p>
        </div>
        <AlgorithmBlock
          title="Nsight Compute에서 확인한 대기를 실행 시간과 대조하는 순서"
          input={["SpeedOfLight의 SM 활동 비율과 SM·메모리 처리량", "SchedulerStats의 스케줄러당 발행 후보 수, 발행률과 후보가 없던 클록의 비율", "WarpStateStats와 Source의 상태별 표본과 명령 주소", "Launch와 Occupancy의 블록 수, 상주 워프 수와 상주 한도를 정한 자원"]}
          steps={[
            { code: "SM 활동 비율 < 0.8 → 그리드 크기와 꼬리 구간, 실행 간격 확인 후 종료", note: "SM이 비는 까닭부터 살핀다. 블록 수와 실행 차례를 확인할 때다." },
            { code: "발행률 ≥ 0.9 → 명령 수와 파이프의 처리 한계를 루프라인에서 확인", note: "스케줄러가 거의 매 클록 발행했다면 대기 표본을 줄이는 일은 뒤로 미룬다." },
            { code: "not selected가 많음 → 워프 수를 줄였을 때 캐시 재사용 여부 확인", note: "후보가 여러 개였을 가능성이 크다. 상주 워프부터 늘릴 이유는 약하다." },
            { code: "가장 흔한 대기 상태 → 표본이 몰린 명령 주소 → 기다린 값을 만든 명령", note: "명령 주소별 표본을 따라가 읽기나 동기화 지점을 찾는다." },
            { code: "long scoreboard → DRAM 처리량 확인 → 전송량 또는 읽기 방식 조정", note: "대역폭 한계라면 바이트 수를 줄인다. 처리량이 낮으면 연속 접근과 독립 요청, 공유 메모리 재사용을 살핀다." },
            { code: "short scoreboard → 뱅크 충돌과 MUFU 확인, barrier → 일 재분배와 블록 축소", note: "블록을 줄이면 공유 메모리 한도를 다시 확인한다. wait라면 루프를 풀어 독립 명령을 늘리고, 실행 파이프가 붐비면 명령 구성을 바꿔 본다." },
            { code: "한 가지 변경 → 프로파일러 없이 시간 측정 → 대기 비율과 발행률, 실행 시간 비교", note: "표본 비율만 줄었다면 실행 시간을 줄일 다른 원인을 찾는다." },
          ]}
          repeatUntil="발행률이 목표에 닿거나 남은 대기를 커널의 의존 관계로 설명할 수 있을 때까지 반복한다."
          output="병목으로 의심한 원인 하나와 바꿀 명령 하나, 다시 쟀을 때 예상한 카운터의 변화"
        />
      </section>

      <section id="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          표본을 수집하는 방법과 예제에 둔 가정
        </h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Nsight Compute Profiling Guide의 Warp Sampling 절은 SM마다 워프 하나를 골라 명령 주소와 상태를 기록하는 방법을 설명한다. 장치별 간격으로 32클록과 2,048클록을 예로 든다. 워프 표본으로 사건의 시간 순서를 복원할 수는 없다.
          </p>
          <p>
            같은 문서의 Warp Stall Reasons 표에서 L1TEX와 MIO 경로, 블록 동기화(CTA barrier)의 대기 대상을 확인할 수 있다. not selected가 많을 때 후보가 충분하다고 보는 근거와 명령을 매 클록 낼 때 대기 분석의 우선순위를 낮추는 이유도 함께 살핀다.
          </p>
          <p>
            표본 100개의 분포, 평균 후보 수 0.8개, SM 132개와 블록 66개는 계산을 보이기 위해 정한 값이다. 스케줄러 수와 최대 IPC, 상주 워프 수의 한도는 Nsight Compute의 장치 속성이나 해당 GPU 사양으로 확인한다.
          </p>
          <p>
            CUDA C++ Best Practices Guide는 시간을 많이 쓰는 구간을 먼저 찾고 유효 대역폭을 재도록 권한다. 여기서는 그 구간을 찾은 뒤 프로파일러가 보여 주는 수치를 어떤 순서로 읽을지 살폈다.
          </p>
        </div>
        <div id="paper-nsight-compute-warp-sampling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · Nsight Compute Profiling Guide · Warp Sampling, Warp Stall Reasons, Scheduler Statistics, Warp State Statistics"
            citeKey={1}
            href={NCU}
            type="code"
          >
            SM마다 일정한 간격으로 활성 워프 하나의 명령 주소와 상태를 수집한다. 이 문서는 활동한 워프와 후보, 명령을 낸 워프를 구분하고 후보가 없을 때 발행 기회가 빈다고 설명한다. long·short scoreboard, barrier, not selected, wait, math pipe throttle의 정의와 확인할 항목도 제시한다. 표본 비율만으로 원인을 확정할 수 없다. 원문 확인일은 2026-11-02다.
          </CitationBlock>
        </div>
        <div id="paper-nsight-compute-triage" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · Nsight Compute Compute Triage Guide · latency- versus throughput-limited, issue activity"
            citeKey={2}
            href={TRIAGE}
            type="code"
          >
            발행 기회를 얼마나 썼는지 먼저 보고 대기 원인을 좁히는 절차를 다룬다. 발행률이 낮을 때 준비된 워프 수와 처리량을 함께 살피는 근거다. 원문 확인일은 2026-11-02다.
          </CitationBlock>
        </div>
        <div id="paper-cuda-best-practices-profiling" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · CUDA C++ Best Practices Guide · Profile, Understanding Scaling, Effective Bandwidth"
            citeKey={3}
            href={PRACTICES}
            type="code"
          >
            프로파일링으로 시간이 많이 드는 구간을 찾고 암달의 법칙으로 고정된 크기의 문제에서 속도 향상의 상한을 구하는 법을 설명한다. 유효 대역폭을 성능 지표로 쓰도록 권한다. V100의 대역폭은 해당 GPU의 예다. 원문 확인일은 2026-11-02다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          이어서 <Link to="/cs/gpu/cuda-register-pressure#residency">레지스터 때문에 상주 워프 수가 줄어드는 과정</Link>과 <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline#roofline-bound">루프라인에서 계산과 메모리 중 어느 쪽이 한계인지 가리는 법</Link>을 함께 볼 수 있다.
        </p>
      </section>
    </div>
  );
}
