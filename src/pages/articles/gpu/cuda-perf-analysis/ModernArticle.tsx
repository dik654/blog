import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  BottleneckLedgerViz,
  MetricBoundaryViz,
  PerfLoopViz,
  PerfReleaseViz,
  ProfilerDecisionViz,
} from "./viz/ModernPerfViz";
import RooflinePointViz from "./viz/RooflinePointViz";
import ActiveElapsedViz from "./viz/ActiveElapsedViz";
import CounterPairViz from "./viz/CounterPairViz";

const PRACTICES =
  "https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html";
const NSYS =
  "https://docs.nvidia.com/nsight-systems/UserGuide/index.html";
const NCU =
  "https://docs.nvidia.com/nsight-compute/NsightCompute/index.html";
const TRIAGE =
  "https://docs.nvidia.com/nsight-compute/ComputeTriage/index.html";

export default function ModernCudaPerfAnalysisArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" data-teach-level="S" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            CUDA 성능 측정
          </p>
          <h2 className="break-keep text-balance text-3xl font-bold tracking-tight">
            커널 시간이 절반이 되면 100 ms짜리 요청은 얼마나 빨라질까?
          </h2>
          <PerfLoopViz />
        </header>
        <p className="text-lg leading-8 text-foreground/90">
          사용자가 기다린 시간에서 가장 긴 구간을 찾는다. 그 구간이 긴 이유를 하나 짚어 보고, 그 이유가 맞다면 어떤 수치가 달라질지 예상한다. 조건 하나만 바꿔 같은 구간을 다시 재면 예상과 결과를 비교할 수 있다.
        </p>
        <p>
          한 요청이 끝날 때까지 100 ms가 걸린다고 하자. 호스트가 준비하는 데 10 ms, 입력을 장치로 복사하는 데 10 ms, 실행을 요청하고 기다리는 데 15 ms, 커널에 60 ms, 결과를 받아 내보내는 데 5 ms가 든다. 커널의 시간만 30 ms로 줄여도 다른 구간에 40 ms가 남는다.
          </p>
          <p>
          이 커널은 유효 연산 120 GFLOP을 하고 L2 캐시에 200 GB를 요청한다고 하자. 요청의 20%를 L2에서 찾고 나머지가 모두 HBM으로 간다고 단순화하면 160 GB가 HBM으로 향한다. 시간과 데이터양은 계산을 설명하기 위해 정한 값이다. 실제 장치에서 측정한 결과와 구분해야 한다.
        </p>
        <div data-teach-level="B">
          <TermBreakdown
            title="어디에서 시계를 켜고 끌까?"
            description="세 구간을 구분하면 성능 분석 도구가 보여 주는 수치로 어느 부분을 바꿀지 판단할 수 있다."
            items={[
            {
              term: "전체 지연 시간(end-to-end latency)",
              description:
                "입력을 준비하기 시작한 순간부터 결과를 쓸 수 있을 때까지 사용자가 기다린다.",
              example:
                "입력 복사(H2D), 커널 실행, 결과 복사(D2H)와 필요한 동기화까지 포함한다.",
              boundary:
                "커널 시간이 줄어도 다른 구간에서 오래 기다리면 전체 시간은 거의 그대로일 수 있다.",
            },
            {
              term: "실행 요청(launch submission)",
              description:
                "CPU가 커널과 인자를 GPU의 실행 대기열에 넘기고 제어권을 돌려받을 때까지다.",
              example:
                "비동기 호출은 GPU가 계산을 끝내기 전에 돌아올 수 있다.",
              boundary:
                "CPU에서 호출에 걸린 시간만 재면 커널이 언제 끝나는지는 알 수 없다.",
            },
            {
              term: "커널 실행 시간(kernel elapsed time)",
              description:
                "같은 CUDA 스트림에서 시작과 끝을 표시하는 두 이벤트 사이에 GPU가 보낸 시간이다.",
              example:
                "예비 실행 뒤 입력과 모양을 고정해 여러 번 재고 중앙값과 95백분위수(p95)를 기록한다.",
              boundary:
                "입력 복사와 호스트 준비 시간이 빠질 수 있어 전체 지연 시간과 따로 기록한다.",
            },
            ]}
          />
        </div>
        <ContentBoundary article="cuda-perf-analysis" />
      </section>

      <section id="measurement-protocol" data-teach-level="0" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            01 · 측정 조건
          </p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            첫 실행을 분리하고 어디까지 기다릴지 정한다
          </h2>
          <MetricBoundaryViz />
        </header>
        <p>
          처음에는 CUDA 실행 환경을 만들고 모듈을 불러온다. 메모리 할당기와 캐시도 아직 준비되지 않았을 수 있다. 예비 실행을 끝낸 뒤 같은 스트림에 시작 이벤트와 커널, 종료 이벤트를 차례로 넣고 종료 이벤트가 끝날 때까지 기다린다. 전체 시간은 입력 준비부터 결과를 쓸 수 있을 때까지 호스트의 시계로 따로 잰다.
        </p>
        <p>
          GPU와 드라이버, Toolkit과 컴파일 옵션, 클록과 전력 모드, 입력 모양과 자료형을 적는다. 동시에 실행한 작업과 예비 실행 횟수, 측정 횟수도 남긴다. 대기열이나 온도가 가끔 달라져 생긴 지연을 보려면 중앙값과 p95 또는 원래 분포를 보존해야 한다. 평균만으로는 이런 지연을 놓치기 쉽다.
        </p>
        <div id="paper-cuda-performance-guide">
          <CitationBlock
            type="code"
            citeKey={1}
            source="NVIDIA CUDA C++ Best Practices Guide 13.4"
            href={PRACTICES}
          >
            <p>
              <strong>문제</strong>는 비동기 CUDA 프로그램의 시간과 대역폭, 규모에 따른 성능 변화의 측정 범위를 일정하게 정하는 일이다.
            </p>
            <p>
              <strong>절차</strong>는 평가와 병렬화, 최적화, 배포(APOD)다. CPU와 GPU의 타이머, 유효 대역폭과 기준값 비교 방법을 다룬다.
            </p>
            <p>
              <strong>비교 조건</strong>으로 CUDA 13.4를 기준으로 삼고 대상 장치와 작업, 정밀도와 측정 구간을 맞춘다.
            </p>
            <p>
              <strong>근거</strong>는 NVIDIA가 정리한 성능 측정 방법과 측정값의 의미다.
            </p>
            <p>
              <strong>한계</strong>가 있다. GPU나 입력 모양이 달라지면 예제의 속도 향상 폭과 대역폭을 그대로 적용할 수 없다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="throughput-ledger" data-teach-level="1" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            02 · 시간과 처리량
          </p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            60 ms가 30 ms로 줄어도 전체는 70 ms가 걸린다
          </h2>
          <BottleneckLedgerViz />
        </header>
        <p>
          암달의 법칙(Amdahl’s law)으로 바꿀 구간이 전체에서 차지하는 비중을 계산한다. 다음으로 가장 오래 걸린 커널에서 유효 연산 횟수와 실제 전송량을 같은 시간으로 나눈다. 이렇게 구한 연산 속도와 대역폭을 장치 사양에서 얻는 상한과 비교한다.
        </p>
        <ExplainedFormula
          question="전체 시간 중 비율 p인 구간만 r배로 빨라지면 전체 속도는 몇 배가 될까?"
          idea={
            <>
              그대로 둔 구간의 시간에 빨라진 구간의 시간을 더한다. 원래 시간을 1로 놓고 새 시간으로 나눈다.
            </>
          }
          formula={String.raw`S=\frac{1}{(1-p)+p/r}`}
          mobileFormula={String.raw`S=\frac{1}{(1-p)+p/r}`}          annotatedFormula={String.raw`S=\frac{\overbrace{1}^{\text{원래 시간}}}{\underbrace{(1-p)}_{\text{그대로 남는 시간}}+\underbrace{p/r}_{\text{바뀐 구간 시간}}}`}
          operations={[
            {
              expression: String.raw`1-p`,
              annotation: ["바꾸지 않은 구간은", "시간이 그대로 남는다"],
            },
            {
              expression: String.raw`p/r`,
              annotation: ["대상 구간의 시간 p를", "속도 향상 배수 r로 나눈다"],
            },
            {
              expression: String.raw`1/((1-p)+p/r)`,
              annotation: ["원래 시간 1을", "새 전체 시간으로 나눈다"],
            },
          ]}
          terms={[
            {
              symbol: "p",
              name: "개선 대상 비율",
              description:
                "원래 전체 시간에서 빨라지는 구간이 차지한 비율이다.",
            },
            {
              symbol: "r",
              name: "구간 속도 향상 배수",
              description:
                "바꾼 구간이 원래보다 몇 배로 빨라졌는지 나타낸다.",
            },
            {
              symbol: "S",
              name: "전체 속도 향상 배수",
              description:
                "원래 요청 전체에 걸린 시간을 바꾼 요청 전체에 걸린 시간으로 나눈 값이다.",
            },
          ]}
          assumptions={[
            "작업량을 맞추고 두 결과가 같은 정확도 기준을 만족하는지 확인한다.",
            "구간별 시간을 단순히 더할 수 있고 다른 구간의 겹침이나 자원 경쟁이 달라지지 않는다고 가정한다.",
          ]}
          interpretation="100 ms 중 60 ms를 바꾸니 p = 0.6이다. 이 구간이 2배 빨라지면 r = 2이고 원래 시간에 대한 비율은 0.4 + 0.6 ÷ 2 = 0.7이다. 커널은 60 ms에서 30 ms로, 전체는 100 ms에서 70 ms로 줄어든다. 전체 속도는 약 1.43배가 된다."
        />
        <RooflinePointViz />
        <ExplainedFormula
          question="메모리와 연산 성능 중 어느 쪽이 커널의 속도를 먼저 제한할까?"
          idea={
            <>
              옮긴 바이트당 유효 연산 횟수를 연산 집약도라고 한다. 연산 집약도에 메모리 대역폭을 곱한 값과 연산기가 낼 수 있는 최대 속도 중 작은 값이 성능의 상한이다. 이 관계를 그린 그래프가 루프라인(Roofline)이다.
            </>
          }
          formula={String.raw`\begin{aligned}I&=F/Q\\P&\le\min(P_{compute},I B_{memory})\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}I&=F/Q\\P&\le\min(P_{compute},\\&\qquad I B_{memory})\end{aligned}`}          annotatedFormula={String.raw`\begin{aligned}I&=\underbrace{F}_{\text{유효 연산량}}/\underbrace{Q}_{\text{전송량}}\\[3pt]P&\le\min\!\left(\underbrace{P_{compute}}_{\text{계산 상한}},\underbrace{I B_{memory}}_{\text{메모리 상한}}\right)\end{aligned}`}
          operations={[
            {
              expression: String.raw`F/Q`,
              annotation: ["실제로 옮긴 바이트당", "유효 연산 횟수를 구한다"],
            },
            {
              expression: String.raw`I B_{memory}`,
              annotation: [
                "그 집약도에서 대역폭이 허용하는",
                "초당 연산 횟수를 구한다",
              ],
            },
            {
              expression: String.raw`\min(P_{compute},I B_{memory})`,
              annotation: ["연산과 메모리의 상한 중", "더 낮은 쪽을 고른다"],
            },
          ]}
          terms={[
            {
              symbol: "F",
              name: "유효 연산량",
              description: "미리 정한 기준에 따라 센 유효 부동소수점 연산 횟수다.",
            },
            {
              symbol: "Q",
              name: "전송량",
              description:
                "같은 구간에서 성능 분석 도구로 관찰했거나 계산을 위해 정한 전송량이다.",
            },
            {
              symbol: "I",
              name: "연산 집약도",
              description: "메모리에서 옮긴 바이트당 유효 연산 횟수다.",
            },
            {
              symbol: "P",
              name: "연산 속도",
              description: "같은 구간의 경과 시간으로 계산한 초당 유효 연산 횟수다.",
            },
            {
              symbol: "P_{compute}",
              name: "연산 성능의 상한",
              description: "해당 정밀도와 명령 경로에서 가능한 최대 연산 속도다.",
            },
            {
              symbol: "B_{memory}",
              name: "메모리 대역폭의 상한",
              description:
                "같은 메모리 계층과 클록 조건에서 가능한 최대 대역폭이다.",
            },
          ]}
          assumptions={[
            "정밀도와 희소성, 실행하는 명령 경로가 같은 조건의 상한을 쓴다.",
            "연산량과 전송량, 경과 시간을 같은 구간에서 잰다.",
          ]}
          interpretation="120 GFLOP을 160 GB로 나누면 연산 집약도는 0.75 FLOP/B다. 대역폭의 상한이 3 TB/s이면 메모리가 허용하는 상한은 2.25 TFLOP/s다. 60 ms 동안 120 GFLOP을 처리하면 2 TFLOP/s가 나온다. 메모리 쪽 상한에 가까워도 무엇이 원인인지는 더 살펴야 한다."
        />
        <div id="throughput-vs-peak" data-teach-level="2" className="space-y-6 pt-4">
          <h3 className="break-keep text-balance text-xl font-bold">
            처리량 백분율의 분모는 장치 안의 각 부분마다 다르다
          </h3>
          <p>
            예제에서 HBM이 낸 대역폭은 약 2.67 TB/s다. 이를 같은 조건에서의 상한 3 TB/s로 나누면 약 89%다. Nsight Compute의 DRAM 처리량이 이런 비율을 나타낸다. L2와 L1/TEX, 공유 메모리와 각 연산 파이프라인도 저마다의 상한을 분모로 쓴다.
          </p>
          <p>
            상한에 가까운 부분이 전체 속도를 제한할 가능성이 크다. 하지만 100%에서 뺀 차이가 커도 그 부분에서 기다리는 시간은 길 수 있다. 연산과 메모리 양쪽 처리량이 모두 낮으면 명령 간 의존 관계나 실행 가능한 워프 부족, 작은 그리드 때문에 대기를 다른 작업으로 메우지 못하는지 살핀다.
          </p>
          <p>
            Speed Of Light의 Memory와 Compute에는 각각 하위 지표 중 가장 높은 값이 표시된다. 세부 내역을 펼쳐 실제로 어떤 부분의 사용률이 높은지 확인한다.
          </p>
          <ActiveElapsedViz />
          <p>
            같은 지표도 분모에 따라 달라진다. active는 해당 부분이 일한 사이클만 세고 elapsed는 커널 전체 사이클을 센다. 같은 처리량이 active 기준 90%, elapsed 기준 45%라면 일할 때는 바빴어도 전체 시간의 상당 부분에는 일을 받지 못한 셈이다.
          </p>
          <p>
            캐시 적중률은 요청한 섹터 중 그 캐시에서 찾은 비율이다. 찾지 못한 섹터만 다음 계층에 요청한다고 단순화하면 L2 적중률이 20%일 때 L2 요청량의 80%가 HBM으로 간다.
          </p>
          <TermBreakdown
            title="어느 부분의 상한과 비교할까?"
            description="지표 이름에서 측정 대상을 찾고 그 대상의 이론상 최대 처리량으로 나눈다. 100%에 가깝다면 그 부분이 병목인지 확인한다."
            items={[
              {
                term: "DRAM throughput",
                description: "HBM을 지난 바이트 수를 시간으로 나눈 뒤 최대 대역폭으로 나눈다.",
                example: "상한이 3 TB/s일 때 2.67 TB/s를 냈다면 약 89%다.",
                boundary: "수치가 높다면 요청량이 많은지, 재사용이 적은지, 인접한 주소를 모아 요청하지 못했는지 구분한다.",
              },
              {
                term: "L2 throughput · L2 hit rate",
                description: "L2가 처리한 섹터의 속도를 상한과 비교한 비율과 L2에서 요청한 섹터를 찾은 비율이다.",
                example: "L2 적중률이 20%라면 단순한 근사에서 L2 요청량의 80%를 DRAM으로 보낸다.",
                boundary: "적중률이 높아도 L2 처리량이 상한에 닿으면 L2가 병목일 수 있다.",
              },
              {
                term: "L1/TEX hit rate · L1 throughput",
                description: "L1에서 요청한 섹터를 찾은 비율과 L1 파이프라인의 처리량을 상한과 비교한 비율이다.",
                example: "주소를 모아 읽지 못하면 요청마다 섹터가 늘어 적중률이 높아도 처리량이 상한에 닿을 수 있다.",
                boundary: "공유 메모리와 L1이 용량을 나눠 쓰면 용량 배분 설정에 따라 적중률이 달라질 수 있다.",
              },
              {
                term: "Shared memory throughput",
                description: "공유 메모리 뱅크에서 처리한 요청의 속도를 상한과 비교한다.",
                example: "뱅크 충돌로 워프 한 번의 요청이 처리 단위인 웨이브프런트 네 개로 나뉘면 하나로 끝날 때보다 처리 단위를 네 배 쓴다.",
                boundary: "웨이브프런트가 늘어 처리량이 100%에 닿아도 유효 바이트가 늘었다고 볼 수 없다.",
              },
              {
                term: "Tensor Core throughput",
                description: "텐서 연산 파이프라인이 일한 클록 수를 기준으로 상한 대비 사용률을 구한다.",
                example: "행렬 곱셈(GEMM)에서 사용률이 80%라면 이 연산 경로가 속도를 제한하는지 확인한다.",
                boundary: "정밀도마다 상한이 다르다. FP16 커널의 속도를 FP8의 상한으로 나눌 수 없다.",
              },
            ]}
          />
          <div id="paper-nsight-compute-profiling-guide">
            <CitationBlock
              type="code"
              citeKey={4}
              source="NVIDIA Nsight Compute Profiling Guide · GPU Speed Of Light, Memory Workload Analysis, Metrics Reference"
              href="https://docs.nvidia.com/nsight-compute/ProfilingGuide/index.html"
            >
              <p>
                <strong>문제</strong>는 커널이 어느 부분의 상한에 가까운지 확인한 뒤 그 안에서 가장 바쁜 곳을 찾는 일이다.
              </p>
              <p>
                <strong>처리량</strong>은 관측한 속도를 지속 가능한 최대 속도로 나눈 백분율이다. active와 elapsed는 분모가 다르다. Speed Of Light는 하위 지표의 최댓값을 보여 준다.
              </p>
              <p>
                <strong>적중률</strong>은 섹터 단위로 적중 횟수를 적중과 실패의 합으로 나눈다. 태그 적중률과 구분한다.
              </p>
              <p>
                <strong>근거</strong>는 Profiling Guide가 정의한 지표의 의미다. 특정 커널을 측정한 수치는 여기서 얻을 수 없다.
              </p>
              <p>
                <strong>주의할 점</strong>은 어떤 부분의 사용률이 90%여도 그 부분의 일을 줄이면 전체 시간이 준다고 단정할 수 없다는 것이다.
              </p>
            </CitationBlock>
          </div>
        </div>
        <div id="counter-correlation" className="space-y-6 pt-4">
          <h3 className="break-keep text-balance text-xl font-bold">
            DRAM 처리량이 89%일 때 L2 적중률까지 보는 이유
          </h3>
          <CounterPairViz />
          <p>
            DRAM 처리량 89%에서 알 수 있는 것은 HBM이 바쁘다는 점이다. L2 적중률도 20%라면 많은 요청이 HBM까지 간다고 볼 수 있다. 처음에는 데이터를 충분히 다시 쓰지 못했다고 가정하고 타일 안에서 값을 재사용하도록 바꿔 본다.
          </p>
          <p>
            DRAM 처리량은 똑같이 높은데 L2 적중률이 85%라면 상황이 다르다. 대부분을 L2에서 찾는데도 HBM이 바쁘다면 처음 가져오는 데이터가 많은지, 쓰기 전송량이 큰지 확인한다.
          </p>
          <p>
            DRAM 처리량이 20%인데 long scoreboard 대기가 두드러진다면 메모리 응답을 기다리는 동안 다른 일을 하지 못했을 수 있다. 실행 가능한 워프와 서로 독립적으로 응답을 기다리는 요청을 확인한다. 자세한 순서는{" "}
            <a
              className="text-primary hover:underline"
              href="/cs/gpu/warp-stall-reasons-and-issue-utilization#reading-procedure"
            >
              워프가 멈추는 이유를 읽는 법
            </a>
            에서 다룬다.
          </p>
          <p>
            두 수치가 함께 달라져도 인과 관계가 입증되지는 않는다. 한 가지를 바꾸고 경과 시간과 관련 지표가 예상한 방향으로 함께 움직이는지 본다.
          </p>
          <ExplainedFormula
            question="L2 적중률로 DRAM 처리량을 어떻게 어림할까?"
            idea="L2에서 찾지 못한 섹터만 다음 계층으로 간다고 가정한다. L2 요청량에 실패 비율을 곱해서 DRAM 전송량을 어림한 뒤 같은 구간의 경과 시간과 최대 대역폭으로 나눈다."
            formula={String.raw`\begin{aligned}
Q_{\mathrm{DRAM}} &\approx (1-h_{L2})\,Q_{L2} \\
T_{\mathrm{DRAM}} &= \frac{Q_{\mathrm{DRAM}}}{t\,B_{\mathrm{peak}}}
\end{aligned}`}
            mobileFormula={String.raw`\begin{aligned}Q_{\rm DRAM}&\approx(1-h_{L2})Q_{L2}\\T_{\rm DRAM}&=\frac{Q_{\rm DRAM}}{t B_{\rm peak}}\end{aligned}`}            annotatedFormula={String.raw`\begin{aligned}
Q_{\mathrm{DRAM}} &\approx \underbrace{(1-h_{L2})}_{\text{L2 실패 비율}}\,\underbrace{Q_{L2}}_{\text{L2 요청량}} \\
T_{\mathrm{DRAM}} &= \underbrace{\frac{Q_{\mathrm{DRAM}}}{t\,B_{\mathrm{peak}}}}_{\text{관측값과 상한의 비}}
\end{aligned}`}
            operations={[
              {
                expression: String.raw`(1-h_{L2})\,Q_{L2}`,
                annotation: ["L2 요청량에 실패 비율을 곱해", "DRAM 전송량을 어림한다"],
              },
              {
                expression: String.raw`\frac{Q_{\mathrm{DRAM}}}{t\,B_{\mathrm{peak}}}`,
                annotation: ["전송량을 시간과 최대 대역폭으로 나눠", "DRAM 처리량의 비율을 구한다"],
              },
            ]}
            terms={[
              { symbol: String.raw`h_{L2}`, name: "L2 적중률", description: "L2에 요청한 섹터 중 그곳에서 찾은 비율이다." },
              { symbol: String.raw`Q_{L2}`, name: "L2 요청량", description: "L1에서 L2로 요청한 섹터의 전체 바이트 수다." },
              { symbol: String.raw`Q_{\mathrm{DRAM}}`, name: "DRAM 전송량", description: "이 단순한 식에서 HBM까지 갔다고 보는 바이트 수다." },
              { symbol: String.raw`t`, name: "커널 경과 시간", description: "같은 측정 범위에 속하는 커널 실행 시간이다." },
              { symbol: String.raw`B_{\mathrm{peak}}`, name: "DRAM 최대 대역폭", description: "루프라인에서 메모리 성능의 상한을 정하는 이론상 최대 대역폭이다." },
              { symbol: String.raw`T_{\mathrm{DRAM}}`, name: "DRAM 처리량 비율", description: "Nsight Compute는 이 비율을 백분율로 보여 준다." },
            ]}
            assumptions={[
              "L2에서 찾지 못한 요청은 모두 DRAM으로 간다고 가정한다. 쓰기 되돌림, 압축, 다른 장치와 시스템 쪽 전송은 제외한다.",
              "커널 전체 사이클을 기준으로 한다. 실제로 일한 사이클만 세는 active 기준과는 값이 다르다.",
            ]}
            interpretation="L2 요청량이 200 GB, 적중률이 0.2라면 DRAM 전송량은 약 160 GB다. 0.06초와 3 TB/s로 나누면 약 89%가 나온다. L2 요청량이 그대로이고 적중률만 0.8이 되면 전송량은 약 40 GB로 줄어든다. 실제 전송량과 시간은 다시 재야 한다."
          />
        </div>
      </section>

      <section id="profiling" data-teach-level="3" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            03 · 원인 좁히기
          </p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            가장 긴 구간을 찾고 그 안에서 무엇을 기다리는지 확인한다
          </h2>
          <ProfilerDecisionViz />
        </header>
        <div id="profiler-roles" className="space-y-6">
          <h3 className="break-keep text-balance text-xl font-bold">
            Nsight Systems로 구간을 고르고 Nsight Compute로 원인을 좁힌다
          </h3>
          <p>
            Nsight Systems는 CPU 스레드와 CUDA API 호출, GPU의 커널과 복사를 한 시간축에 놓는다. 전체 100 ms 중 커널의 60 ms가 가장 긴 구간이라는 점은 여기서 확인한다.
          </p>
          <p>
            CUDA API 기록에는 호스트가 호출을 시작한 시각과 돌아온 시각이 남는다. GPU 작업 기록에는 스트림별로 커널 실행과 메모리 작업이 남는다. 두 줄을 연결해 보면 호출이 돌아오기까지의 25 μs와 GPU가 계산한 60 ms를 구별할 수 있다.
          </p>
          <p>
            Nsight Compute는 고른 커널이나 실행 구간의 하드웨어 지표를 모은다. 여러 지표를 모으려고 같은 작업을 반복해서 실행하거나 캐시와 클록을 조절하고, 같이 돌아갈 작업을 차례로 실행하기도 한다. 분석 중에 나온 시간을 실제 배포 환경의 지연 시간으로 쓰기 어려운 이유다.
          </p>
          <p>
            2026년 Compute Triage Guide도 먼저 볼 커널이 불명확하면 Systems부터 쓰라고 권한다. 지표를 믿을 수 있는지, 그리드가 장치를 채우는지 확인한다. 그다음 지연 시간과 처리량 중 어느 쪽이 문제인지 구분한다. 가장 바쁜 연산 경로나 메모리 동작을 찾고 해당 소스 코드 줄까지 좁힌다.
          </p>
          <TermBreakdown
            title="시간축과 커널 지표로 무엇을 알 수 있을까?"
            description="같은 커널을 두고도 어디에서 기다리는지 찾을 때와 그 이유를 알아볼 때 쓰는 도구가 다르다."
            items={[
              {
                term: "Nsight Systems · timeline",
                description: "시스템 전체에서 CPU 스레드와 CUDA API, GPU의 커널과 복사를 한 시간축에 기록한다.",
                example: "커널 사이의 빈 구간, 복사와 계산이 겹친 구간, 동기화를 기다리는 호스트 스레드를 찾는다.",
                boundary: "커널 내부에서 워프가 기다리는 이유나 캐시 적중률은 이 기록만으로 알 수 없다.",
              },
              {
                term: "Nsight Compute · kernel counter",
                description: "커널이나 지정한 구간을 반복 실행하며 하드웨어 계수기 값과 워프 표본을 모은다.",
                example: "DRAM 처리량과 L2 적중률, 실행 가능한 워프 수와 대기 이유를 확인한다.",
                boundary: "반복 실행이 조건을 바꿀 수 있다. 이 기록만으로 커널이 전체에서 차지하는 비중은 알 수 없다.",
              },
              {
                term: "Kernel timeline",
                description: "스트림마다 API 호출이 돌아온 시점과 GPU가 실제로 일한 구간을 연결한다.",
                example: "호출이 돌아온 뒤 커널이 시작하기까지 빈 시간이 있다면 대기열에서 기다렸는지 살핀다.",
                boundary: "시간축에서 두 사건이 이어져도 원인은 따로 확인해야 한다. 지표를 대조하고 한 조건을 바꿔 가설을 시험한다.",
              },
            ]}
          />
        </div>
        <ol className="space-y-4 pl-5 text-sm leading-7">
          <li>
            <strong>1. 시간축을 본다.</strong> Nsight Systems에서 복사와 제출, 커널과 동기화 중 완료 시점을 결정하는 경로를 찾는다.
          </li>
          <li>
            <strong>2. 상한을 계산한다.</strong> 암달의 법칙과 관측한 처리량을 써서 얼마나 줄일 수 있을지 가늠한다. 메모리와 연산 중 어디에서 기다릴지 예상한다.
          </li>
          <li>
            <strong>3. 지표를 고른다.</strong> Nsight Compute에서 전송량과 실행 가능한 워프 수, 의존 관계나 장벽 때문에 기다린 정도 등 가설을 가르는 데 필요한 지표만 살핀다.
          </li>
          <li>
            <strong>4. 한 가지를 바꾼다.</strong> 데이터 배치나 타일 크기, 연산을 합칠 범위 중 하나를 바꿔 다시 잰다.
          </li>
        </ol>
        <p>
          지표를 모을 때 커널이 여러 번 실행되거나 시간이 더 걸릴 수 있다. 최종 지연 시간은 분석 도구를 끈 채 여러 번 잰다. 지표가 예상대로 바뀌고 실제 경과 시간도 줄었는지 확인한다.
        </p>
        <div id="paper-nsight-systems">
          <CitationBlock
            type="code"
            citeKey={2}
            source="NVIDIA Nsight Systems 2026.5.1 User Guide"
            href={NSYS}
          >
            <p>
              <strong>문제</strong>는 호스트의 API 호출과 복사, GPU 작업과 동기화가 얽힌 구간에서 전체 시간을 결정하는 경로를 찾는 일이다.
            </p>
            <p>
              <strong>방법</strong>은 시스템 전체 시간축에 CUDA 작업 기록을 맞춰 제출과 실행 사이의 간격을 보는 것이다.
            </p>
            <p>
              <strong>비교 조건</strong>으로 Nsight Systems 2026.5.1과 수집 옵션, 기록 시간을 고정한다.
            </p>
            <p>
              <strong>근거</strong>는 해당 버전에서 기록을 수집하고 분석하는 방식이다.
            </p>
            <p>
              <strong>한계</strong>가 있다. 시간축에서 두 사건이 맞물려도 커널 내부의 대기 원인까지 입증할 수는 없다.
            </p>
          </CitationBlock>
        </div>
        <div id="paper-nsight-compute">
          <CitationBlock
            type="code"
            citeKey={3}
            source="NVIDIA Nsight Compute 2026.3.1 User Guide"
            href={NCU}
          >
            <p>
              <strong>문제</strong>는 각 커널에서 실행 요청과 메모리, 명령 배치에 관한 지표를 가설에 맞게 고르는 일이다.
            </p>
            <p>
              <strong>방법</strong>은 지표 묶음을 고르고 같은 구간을 반복 실행해 결과를 비교하는 것이다.
            </p>
            <p>
              <strong>지원 조건</strong>은 GPU와 드라이버에 따라 다르니 필요한 지표를 수집할 수 있는지 확인한다.
            </p>
            <p>
              <strong>근거</strong>는 Nsight Compute 2026.3.1에서 지표를 얻고 해석하는 방식이다.
            </p>
            <p>
              <strong>주의할 점</strong>은 대기 지표 하나만으로 원인을 알 수 없으며 점유율을 최대로 높여도 속도가 보장되지 않는다는 것이다.
            </p>
          </CitationBlock>
        </div>
        <div id="paper-nsight-compute-triage">
          <CitationBlock
            type="code"
            citeKey={5}
            source="NVIDIA Nsight Compute 2026.3 Compute Triage Guide"
            href={TRIAGE}
          >
            <p>
              <strong>문제</strong>는 지표가 많을 때 무엇부터 보고 다음에는 어떤 항목을 확인할지 정하는 일이다.
            </p>
            <p>
              <strong>진단 순서</strong>는 지표의 신뢰성, 작업량이 충분한지, 지연 시간과 처리량 중 무엇이 제약인지 확인하는 데서 시작한다. 이어서 주된 연산 경로나 메모리 동작을 찾고 코드 위치를 좁힌다.
            </p>
            <p>
              <strong>조건</strong>은 수집 설정을 고정하고 대표 작업과 최적화한 빌드를 쓰는 것이다.
            </p>
            <p>
              <strong>근거</strong>는 2026.3에 추가된 공식 진단 절차와 실무에서 참고하는 기준값이다.
            </p>
            <p>
              <strong>기준값</strong>으로 제시한 60%와 80%를 모든 GPU와 알고리즘에 똑같이 적용할 수는 없다.
            </p>
          </CitationBlock>
        </div>
      </section>

      <section id="release-gate" data-teach-level="4" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            04 · 채택 기준
          </p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            같은 답을 냈는지 확인하고 전체 시간의 분포를 비교한다
          </h2>
          <PerfReleaseViz />
        </header>
        <p>
          바꾼 코드가 기준값과 일치하는지, 오차가 허용 범위 안인지 먼저 확인한다. 그다음 같은 작업 조건마다 두 구현을 짝지어 전체 시간의 중앙값과 p95, 커널 시간, 초당 유효 연산 횟수와 전송량을 비교한다. 관련 지표도 예상한 방향으로 움직였는지 살핀다. 특정 GPU와 입력 모양에서 얻은 결과는 그 조건에 한정하고 언제 이전 구현으로 돌아갈지 적는다.
        </p>
        <p>
          레지스터 사용량이 늘어 값이 메모리로 넘어가는 과정은{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/gpu/cuda-register-pressure"
          >
            레지스터 부족과 스필
          </a>
          에서 다룬다. 여러 단계를 합칠지 결정하는 기준은{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/gpu/cuda-kernel-fusion"
          >
            커널 융합과 메가커널
          </a>
          에서, 오래 실행하며 일을 받는 방식은{" "}
          <a
            className="text-primary hover:underline"
            href="/cs/gpu/cuda-persistent-kernels"
          >
            상주 커널
          </a>
          에서 살핀다.
        </p>
      </section>
    </article>
  );
}
