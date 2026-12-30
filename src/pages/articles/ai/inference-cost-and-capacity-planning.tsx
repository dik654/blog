import FactorStructureViz from "@/components/articles/factor-structure-viz";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import InferenceCostAndCapacityPlanningViz from "./inference-cost-and-capacity-planning/viz/InferenceCostAndCapacityPlanningViz";
import TierMixFleetViz from "./inference-cost-and-capacity-planning/viz/TierMixFleetViz";
import GpuHeadroomStackViz from "./inference-cost-and-capacity-planning/viz/GpuHeadroomStackViz";
import TcoBuildupViz from "./inference-cost-and-capacity-planning/viz/TcoBuildupViz";
import Fp8WeightFitViz from "./inference-cost-and-capacity-planning/viz/Fp8WeightFitViz";
import ReservedOnDemandViz from "./inference-cost-and-capacity-planning/viz/ReservedOnDemandViz";
import CalculationWalkthrough from "@/components/articles/calculation-walkthrough";
import { ServingDecisionMapReturn, ServingDecisionSeriesLocator } from "./shared/ServingDecisionSeriesLocator";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  COST_SHORT,
  EFFICIENCY_SHORT,
  PROBLEM_SHORT,
  SCALING_SHORT,
} from "./inference-cost-and-capacity-planning/viz/sections.shorts";

/**
 * 측정한 처리 능력을 GPU 수·여유 용량·비용으로 바꾸는 과정을 설명한다.
 */
export default function InferenceCostAndCapacityPlanningArticle() {
  return (
    <div id="overview" className="space-y-16">
      <ServingDecisionSeriesLocator current="capacity" />
      <section id="problem" data-teach-level="S" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          측정한 처리량이 GPU 9장이 되기까지
        </h2>
        <ShortExplainer spec={PROBLEM_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            설명용 요청부터 하나 정하자. 가장 바쁜 시간에는 초당 20건이 들어오고 한 건이 평균 토큰
            300개를 처리한다. 앞 글의 동일 조건 측정에서 GPU 한 장이 SLO를 지키며 초당 토큰 1,000개를
            냈는데, 계획할 때는 그 값의 70%까지만 쓴다고 가정한다. 실제 장비에서 잰 값도, 널리 권하는
            이용률도 아니다.
          </p>
          <p className="font-semibold">그림을 넘기기 전에 세 가지를 예측해 보자.</p>
          <ol>
            <li>GPU 6장이면 raw 처리량이 6,000 tokens/s인데, 계획상으로도 충분할까?</li>
            <li>목표 utilization .7을 적용하면 GPU 수는 9장일까?</li>
            <li>그래프의 raw headroom 50%도 planning margin 5%처럼 SLO 구간에서 쓸 수 있는 여유일까?</li>
          </ol>
          <p>
            이 가정에서 답은 차례로 <strong>아니요, 예, 아니요</strong>다. 9장이 목표 구간에서 내는 용량은
            6,300 tokens/s라 peak보다 5% 남는다. Raw 상한 9,000을 peak와 견주면 50%가 남지만, 남는 3,000 tokens/s
            가운데 2,700은 latency가 급등하기 전에 비워 둔 몫(raw 상한의 30%)이다.
          </p>
        </div>
        <ContentBoundary article="inference-cost-and-capacity-planning" />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            추론 비용은 GPU를 확보한 시간에 든 돈을 그 시간에 성공적으로 처리한 업무량으로 나눠 본다. 필요한 GPU 수는 다르게 구하는데, 가장 바쁜 시간의 수요를 SLO 아래 GPU당 처리량으로 나눈 다음 장애·예측 오차·배포를 흡수할 여유를 더한다.
          </p>
          <p>
            GPU당 처리량은 앞 글의{" "}
            <Link to="/cs/ai/serving-benchmark-methodology#reproducibility">λ sweep</Link>에서
            잰 값을 쓴다. 이 글의 $2/GPU-h 같은 가격은 계산용 가정일 뿐 실제 시세가 아니다.
          </p>
        </div>
      </section>

      <section id="cost" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          토큰 하나에 얼마가 들까
        </h2>
        <ShortExplainer spec={COST_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            GPU는 시간 단위로 빌리든 사든 비용이 시간에 비례한다. 이렇게 model이 응답을 만드는 데 든 자원 비용 전체가 inference cost인데, 그 시간에 서버가 낸 token 수는 benchmark의 tokens/s가 정하므로 비용을 token으로 나누면 두 값의 비가 된다.
          </p>
          <p>
            8장을 3시간 쓰면 24 GPU-h다. GPU-hour는 GPU 한 장을 한 시간 쓴 양이라 clock이나 utilization과 무관하게 점유한 시간만 센다. GPU가 놀아도 GPU-hour는 그대로 나가니, 논 만큼 cost/token이 오른다.
          </p>
          <p>
            GPU-h 단가를 $2로 가정하고 서버 한 장이 SLO 아래에서 1,000 tokens/s를 낸다고 해 보자. 한 시간에 3,600,000 token이 나오므로 cost/token은 2 / 3,600,000 ≈ $0.00000056이다. 숫자가 너무 작아 보통 백만 token당 비용으로 바꿔 부르며, 이 예에서는 $0.56 per million tokens다.
          </p>
          <p>
            같은 model을 GPU 2장에 tensor parallel로 올려 1,800 tokens/s가 나오면 시간당 비용은 $4, token은 6,480,000개라 $0.62/M이 된다. 처리량은 1.8배인데 비용은 2배라서 cost/token은 오히려 10% 올랐다.
          </p>
          <p>
            tokens/s를 GPU 수로 나눈 token per GPU-second(1,000 → 900)를 보면 이 차이가 바로 드러난다.
          </p>
          <p>
            같은 비용을 완료 요청 수로 나누면 cost per request다. Benchmark의 RPS가 3이면 시간당 10,800 요청이므로 2 / 10,800 ≈ $0.000185, 요청 1,000건에 약 $0.19가 든다. 요청당 token 수가 다른 workload끼리는 cost/token이, 같은 API의 가격을 정할 때는 cost/request가 읽기 쉽다.
          </p>
          <p>
            이 식에 넣는 tokens/s는 어떤 조건에서 잰 값인지가 중요하다. Batch를 무한히 키운 상한 tokens/s로 계산한 cost/token은 SLO를 어기며 낸 값이므로, 실제 비용은{" "}
            <Link to="/cs/ai/vllm-serving#serving-goodput">goodput</Link>을 기준으로 잡아야 한다.
          </p>
          <p>
            입력 token도 prefill에 GPU 시간을 쓰기 때문에 tokens/s에는 늘 입력·출력 분포가 붙어 다닌다.
          </p>
        </div>
        <ExplainedFormula
          question="GPU 시간당 가격과 처리량에서 token 하나의 비용은 어떻게 나올까?"
          idea="비용(GPU 수 × 시간당 단가)도 token 수(tokens/s × 초)도 시간에 비례하니, 둘을 나누면 시간과 무관한 상수 cost/token만 남는다."
          formula={String.raw`c_{\text{tok}}=\frac{p\cdot G}{r\cdot 3600},\qquad c_{\text{M}}=c_{\text{tok}}\cdot 10^{6},\qquad c_{\text{req}}=\frac{p\cdot G}{\mathrm{RPS}\cdot 3600}`}
          annotatedFormula={String.raw`c_{\text{tok}}=\frac{\overbrace{p\cdot G}^{\text{시간당 비용 (\$/h)}}}{\underbrace{r\cdot 3600}_{\text{시간당 token 수}}},\qquad \underbrace{c_{\text{M}}=c_{\text{tok}}\cdot 10^{6}}_{\text{백만 token 당 비용}},\qquad c_{\text{req}}=\frac{p\cdot G}{\underbrace{\mathrm{RPS}\cdot 3600}_{\text{시간당 완료 요청 수}}}`} mobileFormula={String.raw`\begin{gathered}c_{\text{tok}}=\frac{\overbrace{p\cdot G}^{\text{시간당 비용 (\$/h)}}}{\underbrace{r\cdot 3600}_{\text{시간당 token 수}}},\\[13pt]\underbrace{c_{\text{M}}=c_{\text{tok}}\cdot 10^{6}}_{\text{백만 token 당 비용}},\\[13pt]c_{\text{req}}=\frac{p\cdot G}{\underbrace{\mathrm{RPS}\cdot 3600}_{\text{시간당 완료 요청 수}}}\end{gathered}`}
          operations={[
            { expression: String.raw`p\cdot G`, annotation: ["GPU-h 단가에 GPU 수를 곱해", "replica 하나의 시간당 비용 산출"] },
            { expression: String.raw`r\cdot 3600`, annotation: ["SLO 아래 tokens/s 에 3600 을 곱해", "한 시간에 낸 token 수 산출"] },
            { expression: String.raw`\frac{p\cdot G}{r\cdot 3600}`, annotation: ["시간당 비용을 시간당 token 으로 나눠", "시간과 무관한 token 당 비용"] },
            { expression: String.raw`\frac{p\cdot G}{\mathrm{RPS}\cdot 3600}`, annotation: ["같은 비용을 시간당 완료 요청 수로 나눠", "요청 당 비용 산출"] },
          ]}
          terms={[
            { symbol: "p", name: "GPU-hour 단가", description: "GPU 한 장을 한 시간 쓰는 가격(예: $2/GPU-h 가정)이다. 소유 장비라면 TCO에서 유도한 시간당 환산값을 넣는다." },
            { symbol: "G", name: "GPU 수", description: "Replica 하나가 점유하는 GPU 수(tensor parallel 도)다." },
            { symbol: "r", name: "tokens/s", description: "SLO를 지키는 offered load에서 잰 goodput 기준 output token throughput이다." },
            { symbol: String.raw`\mathrm{RPS}`, name: "완료 요청 수/s", description: "같은 benchmark의 request throughput이다." },
          ]}
          assumptions={["GPU가 측정 조건의 부하로 계속 차 있다는 전제다. 평균 utilization이 50%면 실제 cost/token은 두 배가 된다.", "r은 입력·출력 길이 분포가 붙은 값이라 분포가 바뀌면 cost/token도 바뀐다."]}
          interpretation="cost/token을 줄이는 길은 p를 낮추거나 r을 올리는 것뿐인데, r은 SLO가 허용하는 batch 상한에 묶여 있다. 처리량이 1.8배 올라도 GPU가 2배면 cost/token은 오른다."
        />
        <TermBreakdown
          title="비용을 세는 네 단위"
          items={[
            { term: "GPU-hour", description: "GPU 한 장의 한 시간 점유다.", example: "8 장 × 3 h = 24 GPU-h.", boundary: "놀아도 센다. Utilization은 따로 봐야 한다." },
            { term: "Token per GPU-second", description: "tokens/s를 GPU 수로 나눈 GPU 한 장의 처리량이다.", example: "2 장 1,800 tokens/s → 900.", boundary: "TP로 묶은 GPU는 통신 때문에 장당 값이 떨어진다." },
            { term: "Cost per million tokens", description: "cost/token × 10⁶이다.", example: "$2/GPU-h, 1,000 tokens/s → $0.56/M.", boundary: "입력·출력 token을 같은 단가로 세면 prefill 비용이 가려진다." },
            { term: "Cost per request", description: "시간당 비용을 시간당 완료 요청으로 나눈 값이다.", example: "3 RPS → 요청 1,000 건에 $0.19.", boundary: "요청당 token 수가 다른 workload끼리는 비교하지 않는다." },
          ]}
        />
      </section>

      <section id="efficiency" data-calculation-explained data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          서버 후보를 돈과 전력으로 견주기
        </h2>
        <ShortExplainer spec={EFFICIENCY_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Resource efficiency는 쓴 자원에 견줘 유효한 일을 얼마나 냈는지를 말한다. Serving에서는 자원을 돈과 전력 두 축으로 재서 각각 throughput per dollar와 performance per watt라 부르는데, 두 값이 높을수록 같은 token을 더 싸게, 더 적은 전력으로 낸다.
          </p>
          <p>
            $2/GPU-h에서 1,000 tokens/s면 500 (tokens/s)/($/h), 바꿔 말해 $1에 1,800,000 token이다. tokens/s를 시간당 비용으로 나눈 이 값이 throughput per dollar다. $3/GPU-h인 더 큰 GPU가 1,800 tokens/s를 낸다면 600이 나오니, 장당 가격은 비싸도 효율은 20% 높다.
          </p>
          <p>
            Performance per watt는 tokens/s를 소비 전력 W로 나눈 값이다. 700 W에서 1,000 tokens/s면 1.43 tokens/J인데, 여기의 W는 명판의 TDP가 아니라 부하를 건 채 실제로 잰 wall power여야 한다. MLPerf가 power를 잴 때 system 전체의 AC 전력을 벽에서 재는 것도 그래서다.
          </p>
          <p>
            총소유비용(TCO)은 장비를 가지고 있는 동안 드는 비용을 모두 더한 값이라 구매가뿐 아니라 전력·냉각·공간·운영 인력까지 들어간다. GPU 8장 서버를 $250,000에 사서 4년 내내 쓴다고 가정해 보자.
          </p>
        </div>
        <TcoBuildupViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            쓸 수 있는 시간은 모두 4년 × 해마다 8,760시간 × 서버마다 GPU 8장 = 280,320 GPU-h다. 장비비는 $250,000 ÷ 280,320 GPU-h ≈ $0.89/GPU-h가 된다.
          </p>
          <p>
            GPU마다 700W를 쓰면 서버 전력은 5.6kW이고, PUE 1.3을 곱한 시설 전체 전력은 7.28kW다. 전기 요금이 $0.12/kWh라면 서버 전력비는 약 $0.87/h, GPU 한 장당 약 $0.11/GPU-h.
          </p>
          <p>
            이렇게 나온 $1/GPU-h는 GPU가 4년 내내 차 있을 때의 값이다. 평균 utilization이 40%면 token당 실제 비용은 2.5배가 되어, 쓰는 시간에만 값을 내는 $2/GPU-h 임대(가정)와 비슷해진다. 결국 소유와 임대를 가르는 것은 단가가 아니라 utilization을 얼마나 높게 유지할 수 있느냐다.
          </p>
        </div>
        <TermBreakdown
          title="효율 지표와 TCO 의 분모"
          items={[
            { term: "Throughput per dollar", description: "tokens/s ÷ $/h다.", example: "1,000 / 2 = 500, 1,800 / 3 = 600.", boundary: "SLO를 어긴 tokens/s로 계산하면 goodput 기준보다 부풀려진다." },
            { term: "Performance per watt", description: "tokens/s ÷ W다.", example: "1,000 / 700 = 1.43 tokens/J.", boundary: "TDP가 아니라 부하 중 wall power로 재야 한다." },
            { term: "TCO", description: "구매·전력·냉각·공간·운영을 수명 전체로 더한 비용이다.", example: "$250k 서버 4 년 → 장비 $0.89/GPU-h 가정.", boundary: "Utilization이 낮으면 시간당 환산값이 그만큼 배수로 오른다." },
          ]}
        />
        <ProgressiveDetail
          title="입력 token과 출력 token의 비용을 따로 매겨야 할까?"
          preview="입력 처리와 생성은 연산·메모리 접근의 비중이 다를 수 있다. 한 단가로만 합치면 요청 분포에 따른 비용 차이가 가려지기도 한다."
        >
          <p>
            긴 입력을 처리하는 단계와 토큰을 하나씩 생성하는 단계는 실행 모양이 다르다. 어느 쪽이 연산에 막히고 어느 쪽이 메모리에 막히는지는 모델·GPU·묶음 크기를 정해 놓고 재야 안다.
          </p>
          <p>
            API 가격표의 입력·출력 단가가 다르다는 사실만으로 내부 원가 비율을 역산하지는 않는다. 내부 비용은 실제 입력·출력 길이 분포를 넣은 측정 결과에서 계산한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="capacity" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          가장 바쁜 시간에 GPU는 몇 장 필요할까
        </h2>
        <GpuHeadroomStackViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            Capacity planning은 예상 트래픽을 SLO 안에서 받아 내려면 자원이 얼마나 필요한지, 그 자원을 어떻게 확보할지를 정하는 일이다. 시간대별 트래픽 예측과 benchmark가 준 GPU당 처리량을 넣으면, GPU 수와 그것을 언제 어떻게 늘리고 줄일지의 정책이 나온다.
          </p>
          <p>
            Peak capacity는 하루 중 가장 바쁜 구간의 요청량을 받아 내는 데 필요한 용량이다. Peak가 20 RPS, 요청당 300 token이면 6,000 tokens/s가 필요하니, SLO 아래에서 1,000 tokens/s를 내는 GPU라면 6장이 딱 맞는다. 그런데 이 6장은 앞 글의 곡선에서 utilization 100%, 곧 latency가 발산하는 점이다.
          </p>
          <p>
            여기서 1,000은 장비가 낼 수 있는 최대 합계가 아니라 요청마다 SLO를 지키는 동시성에서 잰 합계여야 한다.
          </p>
          <p>
            RTX PRO 6000 8장에서 Kimi K2.5가 냈다는 900 tokens/s는 동시 100개에서 나온 값이어서 요청당으로는 약 9 tokens/s에 그친다. 코딩 에이전트 기준인 요청당 20 tokens/s를 지키는 합계는 아직 측정된 적이 없다.
          </p>
          <p>
            이런 분모를 재는 방법은{" "}
            <Link to="/cs/ai/agent-serving-slo-and-capacity">에이전트 서빙의 SLO와 용량</Link>에서 다룬다. 아래 계산의 1,000도 그런 조건에서 잰 값이라고 가정한다.
          </p>
          <p>
            목표 이용률을 0.7로 가정하면 6,000 / (1,000 × 0.7) = 8.57이 나오고, 정수로 올려 9장을 계획한다. 0.7은 관례도 권장값도 아니다. 실제 계획에서는 앞 글의 부하 곡선에서 지연·오류 SLO를 마지막까지 안정적으로 지킨 구간과 장애 시나리오를 보고 정한다.
          </p>
          <p>
            이때 원시 처리 상한은 초당 토큰 9,000개라 수요보다 50% 크고, 가정한 계획 구간의 용량은 초당 토큰 6,300개라 5%가 남는다.
          </p>
          <p>
            Headroom을 peak의 2배로 잡으면 12장이다. $2/GPU-h 가정에서 더해지는 3장은 한 달에 3 × 2 × 720 = $4,320이 든다. 평균 트래픽이 8 RPS(2,400 tokens/s)라면 9장의 평균 utilization은 27%이고, 그 시간대의 cost/token은 만차 기준 $0.56/M이 아니라 $2.08/M이다.
          </p>
          <p>
            이렇게 용량이 트래픽보다 많아 GPU-hour가 비어 나가고 cost/token이 오르는 상태가 overprovisioning이다. 거꾸로 용량이 peak보다 적으면 underprovisioning인데, 그 구간에서는 offered load가 capacity를 넘어 대기열이 쌓이고 SLO를 어기다가 결국 요청이 timeout된다.
          </p>
          <p>
            두 상태는 GPU 수가 같아도 시간대에 따라 번갈아 나타난다. 낮의 peak에 맞춘 9장은 새벽에 남고 새벽에 맞춘 3장은 낮에 모자라니, 고정 용량으로는 둘 중 하나를 고를 수밖에 없다. 그 간격을 메우는 것이 다음 절의 reserved·on-demand 분배와 autoscaling이다.
          </p>
        </div>
        <InferenceCostAndCapacityPlanningViz />
<FactorStructureViz
  eyebrow="Headroom의 월 비용"
  title="9장에서 12장으로 늘릴 때는 새로 빌리는 세 장만 비용에 더한다"
  description="파란 칸 세 개가 추가 GPU 세 장이다. 같은 추가분에 장당 시간 가격과 한 달 720시간을 곱한다."
  factors={[
    {label:"추가 GPU",value:"3장",detail:"12장에서 기존 9장을 뺀 값이다.",marks:3,accent:true},
    {label:"장당 시간 가격",value:"$2/GPU-h",detail:"설명용 가격 가정이다.",marks:2},
    {label:"한 달 가동",value:"720h",detail:"30일×24시간이다.",marks:6},
  ]}
  equation="추가 3 GPU × $2/GPU-h × 720h"
  result="$4,320 / month"
  note="12장 전체 비용이 아니라 9장 계획에 견준 추가 비용이다. 평균 트래픽의 cost/token은 실제 쓴 token을 분모로 다시 계산한다."
/>

        <ExplainedFormula
          question="Peak 트래픽과 GPU당 처리량을 알 때 GPU는 몇 장 두어야 할까?"
          idea="Peak 요청량을 token으로 바꾼 뒤 GPU당 SLO 처리량 × 목표 utilization으로 나누면 무릎 앞에서 운영할 GPU 수가 나온다. Raw headroom과 목표 구간의 planning margin은 따로 센다."
          formula={String.raw`G=\left\lceil\frac{d}{r_{\text{gpu}}u}\right\rceil,\qquad h_{\text{raw}}=\frac{Gr_{\text{gpu}}}{d}-1,\qquad m_{\text{plan}}=\frac{Gr_{\text{gpu}}u}{d}-1`}
          annotatedFormula={String.raw`\begin{gathered}G=\left\lceil\frac{\overbrace{d}^{\mathrm{RPS}_{\text{peak}}n_{\text{req}}}}{\underbrace{r_{\text{gpu}}u}_{\text{목표 구간의 GPU당 처리량}}}\right\rceil,\\[16pt]h_{\text{raw}}=\underbrace{\frac{Gr_{\text{gpu}}}{d}-1}_{\text{raw 상한의 여유}},\\[16pt]m_{\text{plan}}=\underbrace{\frac{Gr_{\text{gpu}}u}{d}-1}_{\text{목표 utilization 안의 여유}}\end{gathered}`} mobileFormula={String.raw`\begin{gathered}G=\left\lceil\frac{\overbrace{d}^{\mathrm{RPS}_{\text{peak}}n_{\text{req}}}}{\underbrace{r_{\text{gpu}}u}_{\substack{\text{목표 구간의}\\[2pt]\text{GPU당 처리량}}}}\right\rceil,\\[14pt]h_{\text{raw}}=\underbrace{\frac{Gr_{\text{gpu}}}{d}-1}_{\text{raw 상한의 여유}},\\[14pt]m_{\text{plan}}=\underbrace{\frac{Gr_{\text{gpu}}u}{d}-1}_{\substack{\text{목표 utilization}\\[2pt]\text{안의 여유}}}\end{gathered}`}
          operations={[
            { expression: String.raw`\mathrm{RPS}_{\text{peak}}\cdot n_{\text{req}}`, annotation: ["peak 요청률에 요청당 token 수를 곱해", "peak 에 필요한 tokens/s 산출"] },
            { expression: String.raw`r_{\text{gpu}}\cdot u`, annotation: ["GPU 당 SLO 처리량에 목표 utilization 을 곱해", "무릎 앞에서 장당 쓸 수 있는 처리량"] },
            { expression: String.raw`\left\lceil\cdot\right\rceil`, annotation: ["나눈 값을 올림해", "정수 GPU 수 결정"] },
            { expression: String.raw`\frac{Gr_{\text{gpu}}}{d}-1`, annotation: ["raw 총 용량을 peak 필요량으로 나누고 1을 빼", "장애 흡수에 쓸 raw headroom 산출"] },
            { expression: String.raw`\frac{Gr_{\text{gpu}}u}{d}-1`, annotation: ["목표 utilization을 적용한 용량으로 같은 계산을 해", "SLO 구간 안의 planning margin 산출"] },
          ]}
          terms={[
            { symbol: String.raw`\mathrm{RPS}_{\text{peak}}`, name: "Peak 요청률", description: "예측 트래픽 곡선의 최댓값(예: 20 req/s)이다." },
            { symbol: String.raw`n_{\text{req}}`, name: "요청당 token 수", description: "입력·출력을 benchmark와 같은 분포로 센 요청당 token(예: 300)이다." },
            { symbol: String.raw`r_{\text{gpu}}`, name: "GPU 당 SLO 처리량", description: "앞 글의 λ sweep에서 SLO를 만족한 마지막 점의 tokens/s(예: 1,000)다." },
            { symbol: "u", name: "계획 이용률", description: "실제 부하 곡선에서 SLO를 안정적으로 만족한 구간을 보고 정한다. 0.7은 이 글의 가정이다." },
            { symbol: "d", name: "Peak token 수요", description: "Peak RPS × 요청당 token 수이며, 이 예에서는 6,000 tokens/s다." },
          ]}
          assumptions={["r_gpu가 planning의 트래픽 분포에서 잰 값이라는 전제라, 분포가 다르면 다시 재야 한다.", "u는 M/M/1 직관의 무릎이고 실제 무릎은 실측 곡선에서 읽는다. 요청 간 상관(burst)이 크면 u를 더 낮춘다."]}
          interpretation="이 예에서는 h_raw=9,000/6,000−1=50%, m_plan=6,300/6,000−1=5%다. 앞 값의 3,000 tokens/s 가운데 2,700은 latency를 위해 비운 몫(raw 상한의 30%)이니, 목표 구간 안에서 예측 오차를 버틸 실제 여유는 뒤 값이다."
        />
        <TermBreakdown
          title="Capacity 계획에서 구분하는 상태"
          items={[
            { term: "Peak capacity", description: "가장 바쁜 구간을 받아 내는 용량이다.", example: "20 RPS × 300 token = 6,000 tokens/s.", boundary: "Peak 자체가 예측이라 오차까지 headroom에 넣어야 한다." },
            { term: "Raw headroom", description: "Peak에 견줘 장비의 raw 상한이 남는 비율이다.", example: "9 장 9,000 대 6,000 → 50%.", boundary: "목표 utilization을 적용하면 SLO 구간의 planning margin은 5%뿐이다." },
            { term: "Overprovisioning", description: "용량이 트래픽보다 많아 GPU-hour가 비는 상태다.", example: "평균 8 RPS 에 9 장 → utilization 27 %.", boundary: "SLO는 안전해도 cost/token이 배수로 오른다." },
            { term: "Underprovisioning", description: "용량이 peak보다 적어 대기열이 쌓이는 상태다.", example: "peak 20 RPS 에 6 장 → ρ = 1.", boundary: "곡선의 발산 구간이라 위반에 그치지 않고 timeout으로 끝난다." },
          ]}
        />
        <ProgressiveDetail
          title="계획 이용률 0.7 안에 GPU 클럭 저하도 들어 있을까?"
          preview="아니다. 0.7은 이 사례에서 대기 증가에 대비해 둔 가정이다. 클럭이 떨어지면 GPU당 처리량 자체가 줄어드니 다시 재야 한다."
        >
          <p>
            GPU는 전력 한도나 온도 한도에 닿으면 스스로 clock을 낮추고, NVIDIA 관리 library(NVML)는 그 이유를 따로 기록한다. 설정된 전력 한도를 넘지 않게 clock을 맞춘 경우와, GPU나 memory 온도가 최대 동작 온도를 넘지 않게 맞춘 경우가 각각의 사유다.
          </p>
          <p>
            온도가 너무 높거나 전원 장치가 제동 신호를 보내면 core clock을 절반 이하로 내리는 hardware slowdown도 있다.
          </p>
          <p>
            짧은 benchmark는 GPU가 식은 동안 끝나 버려 이런 저하를 놓칠 수 있다. 같은 부하를 온도가 더 오르지 않을 때까지 오래 걸고, 그동안 <code>nvidia-smi -q -d PERFORMANCE</code>의 clock 사유를 함께 남기면서 r_gpu를 다시 읽는다.
          </p>
          <p>
            예를 들어 지속 부하에서 r_gpu가 1,000에서 800 tokens/s로 내려가면 6,000 / (800 × 0.7) = 10.7이라 9장이 아니라 11장이 필요하다. 800은 설명용 가정이며, 저하가 처리량에 얼마나 옮겨 가는지는 workload가 계산과 memory 중 어디에 묶였는지에 달렸다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="tier-mix" data-calculation-explained data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          큰 모델 하나가 GPU 대부분을 가져간다
        </h2>
        <TierMixFleetViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            앞 절에서는 모델 하나에 필요한 GPU를 셌지만, 실제 서비스는 작은 모델과 중간 모델, 큰 모델을
            함께 두고 요청마다 하나를 고른다. 등급마다 replica 하나가 쓰는 GPU 수와 내는 token 수가
            다르니, 트래픽을 셋으로 똑같이 나눠도 GPU는 똑같이 나뉘지 않는다.
          </p>
          <p>
            계산을 위해 세 등급을 두자. 8B는 GPU 1장짜리 replica가 5,000 tokens/s를 내고, 70B는 앞 절처럼 TP 2로 2장에 올려 1,800 tokens/s를 낸다고 가정한다.
          </p>
          <p>
            405B는 매개변수당 2byte인 BF16 weight가 H100 8장 서버 한 대에 들어가지 않아 Llama 3 논문이 두 서버의 16장에 나눠 올렸다. 이 replica는 1,000 tokens/s를 낸다고 둔다. 세 처리량은 모두 가정이므로 실제로는{" "}
            <Link to="/cs/ai/serving-benchmark-methodology#reproducibility">λ sweep</Link>으로 다시 재야 한다.
          </p>
          <p>
            등급마다 peak 100,000 tokens/s를 받고 목표 utilization은 0.7로 둔다. 앞 절의 식으로 replica 수를 구한 다음 replica당 GPU 수를 곱하면 된다.
          </p>
          <p>
            8B는 100,000 / (5,000 × 0.7) = 28.6이라 29 replica, 29장이다. 70B는 100,000 / (1,800 × 0.7) = 79.4여서 80 replica × 2장 = 160장이 되고, 405B는 100,000 / (1,000 × 0.7) = 142.9라 143 replica × 16장 = 2,288장이나 된다.
          </p>
          <p>
            합은 2,477장인데 그중 92.4%가 405B다. 트래픽은 3분의 1을 맡았을 뿐인데 GPU는 열에 아홉을 가져간다.
          </p>
          <p>
            두 배수가 같은 방향으로 겹치기 때문이다. 405B replica는 8B보다 GPU를 16배 쓰면서 token은 5분의 1만 내니, token 하나에 드는 GPU-시간이 16 × 5 = 80배다.
          </p>
        </div>
        <CalculationWalkthrough
          title="등급별 GPU 수"
          question="세 등급이 100,000 tokens/s씩 받으면 GPU는 몇 장씩 필요할까?"
          scope="Peak 수요와 replica 처리량만 센다. 장애 여유, 배포 여유, KV cache 용량 한계는 이 장부에 넣지 않았다."
          steps={[
            { label: "목표 구간 처리량", expression: "replica 처리량 × 0.7", result: "3,500 · 1,260 · 700 tokens/s", reason: "무릎 앞에서 replica 하나가 실제로 맡을 몫이며, u는 앞 절과 같다." },
            { label: "replica 수", expression: "⌈100,000 ÷ 목표 구간 처리량⌉", result: "29 · 80 · 143", reason: "replica는 쪼갤 수 없으니 올림한다." },
            { label: "GPU 수", expression: "replica 수 × replica당 GPU", result: "29 · 160 · 2,288장", reason: "8B는 1장, 70B는 TP 2, 405B는 BF16 두 서버 16장이다." },
            { label: "전체와 비중", expression: "29 + 160 + 2,288", result: "2,477장, 405B 92.4%", reason: "같은 token 수요라면 token당 GPU-시간이 80배인 등급이 합을 좌우한다." },
          ]}
          conclusion="GPU를 줄이려면 405B replica 수를 줄이는 손잡이부터 찾아야 한다."
          caveats={["처리량 세 값은 설명용 가정이다.", "실제 replica 수는 KV cache에 들어가는 동시 요청 수에 막힐 수도 있다."]}
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            첫 번째 손잡이는 요청을 어느 등급에 보낼지 정하는 routing이다. 전체 300,000 tokens/s의 10%인 30,000을 405B에서 70B로 옮겨 보자.
          </p>
          <p>
            그러면 70B는 130,000 / 1,260 = 103.2라 104 replica, 208장이 되고 405B는 70,000 / 700 = 100 replica, 1,600장이 된다. 합이 1,837장이니 640장, 26%가 줄어든다. $2/GPU-h 가정이면 한 달에 640 × 2 × 720 = $921,600이다.
          </p>
          <p>
            같은 405B의 처리량을 kernel 개선으로 10% 올리는 길도 있는데, 100,000 / 770 = 129.9라 130 replica가 되어 208장이 줄어든다. 이 예에서는 트래픽 10%를 옮기는 쪽이 처리량 10%를 올리는 쪽보다 세 배 많이 줄이는 셈이다.
          </p>
          <p>
            다만 옮긴 요청이 70B에서도 품질 기준을 넘어야 이 절감이 실제가 된다. 어떤 요청을 옮길지 고르는 규칙은{" "}
            <Link to="/cs/ai/llm-gateway-and-model-routing#model-cascade">model cascade</Link>가 다룬다. 옮긴 요청에서 늘어난 오답의 비용이 GPU 절감보다 크면 옮기지 않는다.
          </p>
          <p>
            두 번째 손잡이는 같은 모델의 숫자 형식이다. Llama 3 논문은 FFN 매개변수와 activation 대부분을 FP8로 바꿔 추론하면서 self-attention 매개변수와 첫·마지막 layer는 BF16으로 남겼고, 두 서버 BF16과 비교해 prefill 처리량이 최대 50% 올랐다고 보고한다.
          </p>
        </div>
        <Fp8WeightFitViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            이 혼합 정밀도 weight가 서버 한 대에 들어가는지는 논문 Table 3의 405B 숫자로 직접 셀 수 있다. Model dimension 16,384, attention head 128개, KV head 8개, FFN dimension 53,248이면 layer마다 attention 매개변수가 약 5.7억 개, FFN이 약 26.2억 개라 FFN이 82%를 차지한다.
          </p>
          <p>
            126층 가운데 첫·마지막을 뺀 124층의 FFN만 1 byte로 두고 나머지를 2 byte로 두면 약 487GB다. BF16 전체의 약 812GB와 달리 H100 8장의 640GB 안에 들어간다. 이 GB는 논문에 적힌 값이 아니라 이 글이 직접 센 값이고, 남는 공간이 KV cache 자리다.
          </p>
          <p>
            Replica가 8장이 되고 처리량은 BF16과 같다는 보수적 가정만 둬도 405B 등급은 143 replica × 8장 = 1,144장, 절반이 된다. 논문은 FP8 쪽 처리량이 더 높다고 보고했으니 절감을 적게 잡은 계산이다.
          </p>
          <p>
            대가는 품질 확인이다. 같은 논문은 표준 benchmark에서는 FP8 추론이 BF16과 비슷해 보여도 그 benchmark가 FP8의 영향을 제대로 드러내지 못한다고 적는다.
          </p>
          <p>
            Scaling factor에 상한을 두지 않았더니 benchmark 점수는 좋은데 응답이 가끔 망가졌던 것이다. 그래서 응답 100,000개의 reward 점수 분포를 BF16과 견줬다. 정밀도를 낮춘 경로는 이런 분포 비교를 통과한 뒤에 내보내며, 배포 쪽 절차는{" "}
            <Link to="/cs/ai/quantized-model-deployment#runtime-release">양자화 모델 배포</Link>에서 이어진다.
          </p>
          <p>
            정밀도를 가격 등급으로 나눠 판 사례도 있다. Together AI는 2024년 7월 FP16 Reference, FP8 Turbo, INT4 양자화를 포함한 Lite endpoint를 함께 내놓았다.
          </p>
          <p>
            회사는 Turbo가 H100 4장에서 Reference의 8장 대비 decode 처리량 8% 안을 낸다며 비용을 절반으로 줄였다고 밝혔는데, 직접 잰 값이므로 자기 workload에서 다시 재야 한다.
          </p>
          <p>
            순서를 정리하면, 먼저 등급별 GPU 비중을 본 다음 품질 기준 안에서 낮은 등급으로 옮길 요청을 고르고, 마지막으로 큰 등급의 정밀도를 낮추는 길을 응답 분포 비교로 검증한다. 셋 다 막히면 앞 절의 headroom과 다음 절의 확보 방식으로 돌아간다.
          </p>
        </div>
      </section>

      <section id="scaling" data-calculation-explained data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          늘 켜 둘 몫과 낮에만 빌릴 몫
        </h2>
        <ShortExplainer spec={SCALING_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            약정 용량은 일정 기간 쓰겠다고 약속하고 할인받는 방식이고, 온디맨드 용량은 장기 약정 없이 시간 단위로 빌리는 방식이다. 클라우드의 할인 상품과 온프레미스 구매 비용은 계약이 서로 다르지만, 계속 필요한 기본 용량과 일부 시간에만 필요한 추가 용량을 나눠 계산하는 원리는 같다.
          </p>
        </div>
        <ReservedOnDemandViz />
        <div className="prose prose-neutral mt-8 max-w-none dark:prose-invert">
          <p>
            그래서 하루 종일 필요한 기본 부하는 약정 용량으로, 낮에만 필요한 최대 부하는 온디맨드 용량으로 채운다. 기본 부하는 GPU 6장 × $1.2/GPU-h × 720시간 = $5,184다. 최대 부하용 GPU 6장은 하루 6시간씩 30일, 모두 180시간을 쓰니 6장 × $2/GPU-h × 180시간 = $2,160이 든다.
          </p>
          <p>
            둘을 더하면 한 달에 $7,344인데, GPU 12장을 모두 온디맨드로 한 달 내내 두면 12장 × $2/GPU-h × 720시간 = $17,280이다. 설명용 가격 가정일 뿐 실제 계약 가격을 뜻하지 않는다.
          </p>
          <p>
            늘리는 방향은 둘이다. Scale-up은 replica 하나를 더 큰 GPU나 더 많은 GPU(tensor parallel)로 키우고, scale-out은 같은 replica를 여러 개 복제한다. 70B 모델의 fp16 weight 140 GB는 80 GB GPU 한 장에 들어가지 않으므로 최소 TP 2의 scale-up이 먼저이고, 그다음 수요는 scale-out으로 받는다.
          </p>
          <p>
            두 방식은 비용 구조가 다르다. 규모 확대는 복사본 하나에 GPU를 더 붙이는데, TP를 쓰면 GPU 사이 통신이 생긴다. 장당 처리량이 1,000에서 900으로 줄었다는 가정도 따로 재서 확인해야 한다.
          </p>
          <p>
            수평 확대는 같은 복사본을 늘리는 방식이라 복사본 사이의 모델 통신은 줄지만 게이트웨이·CPU·네트워크·스토리지를 함께 쓴다. 그러니 전체 처리량이 언제나 복사본 수에 비례한다고 가정하지 않는다. 복사본마다 가중치 사본과 KV 공간을 따로 가지며, 앞단에는 요청 분배가 있어야 한다.
          </p>
          <p>
            자동 확장은 복사본 수를 측정값에 따라 바꾸는 제어다. Kubernetes HPA의 기본 동기화 주기는 15초, 기본 허용 오차는 10%, 축소 안정화 창은 5분이며 모두 클러스터 설정이나 동작 정책으로 바뀔 수 있다. 원하는 복사본 수는 ceil(current × metric/target) 관계로 계산하고, 이 제어 과정은{" "}
            <Link to="/cs/ai/llm-serving-ops#serving-deployment">HPA control loop</Link>가 맡는다.
          </p>
          <p>
            확장 정책에는 서비스 대기와 준비 시간이 드러나는 지표가 필요하다. CPU 사용률만으로 충분할까? 대기열 길이, KV 사용량, 첫 토큰까지 걸린 시간(TTFT) 가운데 무엇이 SLO 위반을 먼저 알리는지는 부하 시험으로 확인한다.
          </p>
          <p>
            새 복사본이 가중치를 읽고 준비를 마치기까지 실측 시간이 길다면 반응형 확장만으로는 늦을 수 있으므로, 예상 수요보다 먼저 늘리는 정책도 함께 검토한다.
          </p>
          <p>
            마지막으로 따질 것이 GPU fragmentation이다. 여러 model이나 job이 GPU를 쪼개 쓸 때 남는 조각이 어느 요청에도 맞지 않아 버려지는 상태로,{" "}
            <Link to="/cs/ai/vllm-paged-attention#fragmentation-kinds">KV cache fragmentation</Link>
            과는 다른 층의 이야기다.
          </p>
          <p>
            MIG로 80 GB GPU를 3g.40gb와 2g.20gb로 나누면 남는 slice는 1g.10gb 두 개(20 GB)뿐이어서, 대기 중인 요청이 4g.40gb뿐이라면 이 20 GB는 어느 요청에도 맞지 않아 버려진다.
          </p>
          <p>
            Cluster 층에서도 같은 일이 생긴다. 8장 node 두 대에 각각 2장씩 비어 있으면 합은 4장이지만, TP 4 replica는 한 node에 4장이 붙어 있어야 해서 뜨지 못한다. Time-slicing은 memory 격리 없이 시간만 나누므로 조각은 없는 대신 서로의 latency를 침범한다. 결국 fragmentation을 줄이는 배치가 utilization을 올린다.
          </p>
        </div>
        <AlgorithmBlock
          title="트래픽 예측에서 GPU 수·분배·autoscaling 정책까지"
          input={["시간대별 트래픽 예측 T(h) (RPS) 와 요청당 token n_req", "SLO S 와 앞 글의 λ sweep 이 준 GPU 당 처리량 r_gpu", "목표 utilization u, headroom 최소치 h_min, replica 준비 시간 d", "GPU-h 단가 p_res(약정)·p_od(on-demand)"]}
          steps={[
            { code: "need(h) ← T(h) · n_req / (r_gpu · u)", note: "시간대마다 무릎 앞에서 필요한 GPU 수다. 앞 글의 곡선에서 r_gpu를 다시 재지 않으면 이 줄부터 틀린다." },
            { code: "G_peak ← ceil(max_h need(h) · (1 + h_min))", note: "Peak에 headroom을 더한 상한이다. 장애로 replica 하나를 잃어도 SLO를 지키려면 h_min에 1/G를 더한다." },
            { code: "G_base ← ceil(min_h need(h))  // reserved", note: "하루 내내 있는 기본 부하는 약정 단가로 잡는다. 안 써도 비용이 나가는 부분이라 최소치로 둔다." },
            { code: "G_od(h) ← clamp(need(h) − G_base, 0, G_peak − G_base)", note: "시간대별 추가분으로, on-demand나 autoscaling이 채운다." },
            { code: "policy: scale when metric ratio ∉ [1−tol, 1+tol]; lead time d", note: "대기열 길이·KV utilization을 metric으로 두고, 준비 시간 d만큼 앞서 늘리도록 예측 곡선을 겹친다." },
            { code: "cost ← Σ_h [G_base · p_res + G_od(h) · p_od]", note: "월 비용 추정이다. 같은 SLO를 지키는 (u, h_min, G_base) 후보 조합 가운데 가장 싼 것을 고른다." },
            { code: "place replicas to avoid fragmentation (TP group on one node)", note: "TP replica는 한 node의 연속 GPU에, 작은 model은 MIG profile이 맞는 slice에 배치해 조각을 줄인다." },
          ]}
          output="G_base(reserved)·G_peak, 시간대별 G_od(h), autoscaling metric·tolerance·lead time, 월 비용 추정과 배치 제약"
        />
        <TermBreakdown
          title="용량을 늘리는 방식의 비용 구조"
          items={[
            { term: "Reserved vs on-demand", description: "약정 할인과 무약정 시간제다.", example: "기본 6 장 약정 + peak 6 장 on-demand → $7,344/월 (가정).", boundary: "약정분은 트래픽이 줄어도 비용이 나간다." },
            { term: "Scale-up", description: "복사본 하나를 더 큰 GPU나 더 많은 GPU로 구성한다.", example: "70B FP16 가중치만 약 140GB라 80GB GPU 한 장에는 들어가지 않는다.", boundary: "TP 통신과 KV·작업 공간까지 넣은 실제 메모리와 처리량을 다시 측정한다." },
            { term: "Scale-out", description: "같은 복사본을 여러 개 둔다.", example: "복사본 1개와 3개의 처리량을 같은 부하에서 비교한다.", boundary: "공유 게이트웨이·CPU·네트워크가 막히면 세 배로 늘지 않고, 가중치 사본과 요청 분배도 필요하다." },
            { term: "GPU fragmentation", description: "쪼개 쓴 GPU의 남는 조각이 어느 요청에도 맞지 않는 상태다.", example: "3g + 2g를 배치한 뒤에는 4g 요청을 받지 못한다.", boundary: "KV cache의 block fragmentation과는 다른 층이다." },
          ]}
        />
        <ProgressiveDetail
          title="Autoscaling이 있으면 headroom을 0으로 둬도 될까?"
          preview="안 된다. 새 복사본이 요청을 받을 수 있게 되기까지, 실측한 준비 시간 동안 늘어난 수요를 받아 낼 여유가 필요하다."
        >
          <p>
            HPA가 기본 주기로 계산해도 GPU 복사본은 배치, 가중치 읽기, 준비 실행을 지나야 traffic-ready가 되는데, 그 경로는{" "}
            <Link to="/cs/ai/llm-serving-ops#k8s-gpu-fleet">ready-capacity path</Link>가 다룬다. 준비 시간 d가 5분이고 트래픽이 5분에 30% 오를 수 있다면, 그 사이 SLO를 지키려면 headroom이 최소 30%는 되어야 한다.
          </p>
          <p>
            줄이는 쪽도 마찬가지다. 5분 안정화 창 없이 줄이면 트래픽이 잠깐 내려갔다 돌아올 때 cold replica를 다시 띄우게 되고, 그 사이 사용자는 cold TTFT를 겪는다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="sources" data-teach-level="7" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          공식 문서에서 온 규칙, 가정으로 둔 단가
        </h2>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Reserved·on-demand·spot의 구분은 AWS EC2 가격 문서의 구매 옵션에서, HPA의 계산식과 기본값은 Kubernetes 문서에서 가져왔다. MIG profile과 time-slicing의 격리 차이는 NVIDIA 문서를, wall power 기준의 전력 측정은 MLPerf Power 설명을 따랐다.
          </p>
          <p>
            본문의 $2/GPU-h, 40 % 약정 할인, $250,000 서버, 1,000 tokens/s 같은 숫자는 모두 계산을 보이려고 둔 가정값이다. 실제 시세와 처리량은 시점과 model에 따라 달라지므로 독자의 benchmark와 견적으로 바꿔 넣어야 한다.
          </p>
          <p>
            등급 계산의 405B 배치와 FP8 품질 관문은 Llama 3 논문에서, 정밀도 등급의 판매 사례는 Together AI 발표에서, clock 저하의 사유는 NVML header에서 확인했다. 등급별 처리량 5,000·1,800·1,000 tokens/s와 혼합 정밀도 weight 487GB는 이 글의 가정과 직접 계산이다.
          </p>
        </div>
        <div id="paper-hpa" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Kubernetes · Horizontal Pod Autoscaling 문서"
            citeKey={1}
            href="https://kubernetes.io/docs/tasks/run-application/horizontal-pod-autoscale/"
          >
            desiredReplicas = ceil(currentReplicas × currentMetric / desiredMetric) 계산식, 기본
            sync 주기 15 초, tolerance 0.1, scale-down 안정화 창 5 분과 custom·external metric의
            비율 계산 방식을 정의한다. GPU replica의 준비 시간은 다루지 않는다.
          </CitationBlock>
        </div>
        <div id="paper-gpu-sharing" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · GPU Operator GPU sharing 문서 · MIG User Guide supported profiles"
            citeKey={2}
            href="https://docs.nvidia.com/datacenter/cloud-native/gpu-operator/latest/gpu-sharing.html"
          >
            Time-slicing은 MIG와 달리 replica 사이에 memory·fault 격리가 없고 시간을 균등하게
            나눌 뿐이라고 명시한다. MIG User Guide는 A100·H100 80 GB에서 1g.10gb 7 개,
            2g.20gb 3 개, 3g.40gb 2 개, 4g.40gb 1 개, 7g.80gb 1 개의 profile을 정의한다.
          </CitationBlock>
        </div>
        <div id="paper-aws-pricing" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="AWS · Amazon EC2 pricing (구매 옵션)"
            citeKey={3}
            href="https://aws.amazon.com/ec2/pricing/"
          >
            무약정 시간제 On-Demand, 사용량 약정으로 할인받는 Savings Plans·Reserved, 남는
            용량을 싸게 파는 Spot, 특정 zone의 용량을 미리 잡는 Capacity Reservations와 ML용
            Capacity Blocks를 구분한다. 본문의 할인율은 이 문서의 상한이 아니라 가정값이다.
          </CitationBlock>
        </div>
        <div id="paper-mlperf-power" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="MLCommons · MLPerf Inference Datacenter (Power 측정 설명)"
            citeKey={4}
            href="https://mlcommons.org/benchmarks/inference-datacenter/"
          >
            Server·Offline은 system power를, SingleStream·MultiStream은 stream당 energy를
            보고하며, 전력은 benchmark 실행 동안 system 전체의 AC 전력을 벽에서 잰 값이라고
            정의한다. TDP 명판값이 아니라 실측 전력으로 performance per watt를 세는 근거다.
          </CitationBlock>
        </div>
        <div id="paper-llama3-inference" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Llama Team, AI @ Meta · The Llama 3 Herd of Models (arXiv 2407.21783) · Table 3, §6.1, §6.2"
            citeKey={5}
            href="https://arxiv.org/abs/2407.21783"
          >
            <q>
              When using a BF16 number representation for the model parameters, Llama 3 405B does not fit in the GPU
              memory of a single machine with 8 Nvidia H100 GPUs.
            </q>{" "}
            Table 3는 405B의 126층, model dimension 16,384, attention head 128개, KV head 8개를 적는다. §6.2는 FFN 대부분만
            FP8로 바꾸고, 표준 benchmark 대신 응답 100,000개의 reward 분포로 품질을 비교했다고 설명한다. 487GB는 논문 값이
            아니라 본문이 Table 3로 직접 센 값이다.
          </CitationBlock>
        </div>
        <div id="paper-together-turbo" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Together AI · Announcing Together Inference Engine 2.0 with new Turbo and Lite endpoints (2024-07-18)"
            citeKey={6}
            href="https://www.together.ai/blog/together-inference-engine-2"
          >
            FP8 Turbo, INT4 양자화를 포함한 Lite, FP16 Reference endpoint를 함께 내놓으며, H100 4장의 Turbo가 8장의
            Reference 대비 decode 처리량 8% 안이라 비용이 절반이라고 밝힌다. 회사가 직접 잰 값이며 다른 workload의 결과를
            보장하지 않는다.
          </CitationBlock>
        </div>
        <div id="paper-nvml-clock-reasons" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · NVML nvml.h · Clocks event reasons (NVIDIA/nvidia-settings df684ed9, 2026-09-09)"
            citeKey={7}
            href="https://github.com/NVIDIA/nvidia-settings/blob/main/src/nvml.h"
          >
            Software power cap은 설정된 전력 한도를 넘지 않게 clock을 맞춘 상태이고, software thermal slowdown은 GPU와
            memory 온도가 최대 동작 온도를 넘지 않게 맞춘 상태다. Hardware slowdown과 hardware thermal slowdown은 core
            clock을 절반 이하로 내리며 원인으로 높은 온도와 외부 power brake를 든다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          앞 글: GPU당 처리량 r_gpu를 SLO 아래에서 재는{" "}
          <Link to="/cs/ai/serving-benchmark-methodology#load">serving benchmark 방법론</Link>.
          Replica가 traffic-ready가 되는 경로와 HPA의 상태는{" "}
          <Link to="/cs/ai/llm-serving-ops#k8s-gpu-fleet">LLM serving 운영</Link>에 있다.
        </p>
      </section>
      <ServingDecisionMapReturn current="capacity" />
    </div>
  );
}
