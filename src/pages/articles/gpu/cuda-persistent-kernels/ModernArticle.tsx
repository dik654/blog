import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROOF } from "./viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import {
  PersistentLifecycleViz,
  QueueBackpressureViz,
  ResidencyBudgetViz,
  ShutdownReleaseViz,
  WorkAssignmentViz,
} from "./viz/PersistentQueueViz";
import PublicationOrderViz from "./viz/PublicationOrderViz";
import TicketTimelineViz from "./viz/TicketTimelineViz";

const PERSISTENT_THREADS = "https://doi.org/10.1109/InPar.2012.6339596";
const PROGRAMMING =
  "https://docs.nvidia.com/cuda/archive/13.4.2/cuda-programming-guide/index.html";
const CUTLASS_GROUPED =
  "https://docs.nvidia.com/cutlass/4.8.0/media/docs/cpp/grouped_scheduler.html";
const CCCL_MEMORY =
  "https://nvidia.github.io/cccl/unstable/libcudacxx/extended_api/memory_model.html";

export default function ModernCudaPersistentKernelArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" data-teach-level="S" className="space-y-6">
        <header className="space-y-3">
          <p className="text-sm font-semibold text-primary">
            작업이 달라져도 남아 있는 블록
          </p>
          <h2 className="break-keep text-balance text-3xl font-bold tracking-tight">
            작업을 마친 블록이 대기열에서 다음 일을 받는다
          </h2>
          <PersistentLifecycleViz />
        </header>
        <p className="text-lg leading-8 text-foreground/90">
          짧은 작업이 들어올 때마다 GPU에 커널을 새로 띄우면 실행 요청도 그만큼 잦아진다. 커널을 한 번 띄워 두고 그 안의 스레드 블록이 대기열에서 다음 작업을 받아 처리하는 방법이 있다. 이런 커널을 상주 커널이라 한다.
        </p>
        <p>
          상주할 블록을 몇 개 둘까? 대기열이 차면 어떻게 할까? 같은 일을 두 블록이 가져가지 않게 하려면 무엇이 필요할까? 마지막에 모두 끝났다는 사실은 누가 확인할까? 실행 요청을 줄이려면 이 네 가지를 먼저 정해야 한다.
        </p>
        <p>
          예를 들어 연산을 맡는 SM이 네 개인 장치에 작업을 처리할 블록 네 개를 띄운다. 대기열은 16칸이다. 초당 평균 300건이 들어오고 한 블록이 초당 평균 100건을 처리한다.
          </p><p>작업 시간이 들쭉날쭉할 때는 [8, 1, 1, 1, 8, 1, 1, 1]ms가 걸리는 일 여덟 개를 나눠 본다. 모두 설명을 위해 정한 값이다.
        </p>
        <div data-teach-level="B">
          <TermBreakdown
            title="작업 내용과 작업을 맡을 권리, 완료 신호는 따로 둔다"
            description="작업 설명을 읽었다고 그 일을 맡은 것은 아니다. 또 맡은 작업이 끝나야 결과를 읽을 수 있다. 세 상태를 나누면 중복 실행과 이른 종료를 막기 쉽다."
            items={[
              {
                term: "작업 기술자",
                description:
                  "어떤 입력으로 무슨 연산을 해서 어디에 결과를 쓸지 정해진 크기 안에 적는다.",
                example:
                  "연산 종류와 텐서 주소, 모양, 완료 신호를 적을 위치를 담는다.",
                boundary:
                  "주소가 가리키는 값이 아직 유효한지, 쓰기를 끝내고 다른 블록에 공개했는지도 확인한다.",
              },
              {
                term: "작업 번호표",
                description:
                  "원자 연산으로 한 작업을 맡을 블록을 하나만 정한다.",
                example:
                  "대기열의 첫 위치를 한 번에 한 블록만 늘리게 해 두 블록이 같은 칸을 가져가지 않게 한다.",
                boundary:
                  "번호표를 받아도 성공 여부와 결과는 아직 알 수 없다.",
              },
              {
                term: "완료 상태",
                description:
                  "결과가 준비됐는지, 실패하거나 취소됐는지 기다리는 쪽에 알린다.",
                example:
                  "블록이 결과를 먼저 쓰고 release 방식으로 해당 작업의 완료 상태를 갱신한다.",
                boundary:
                  "걸리는 시간이 다르면 대기열에서 꺼낸 순서와 완료 순서가 달라질 수 있다.",
              },
            ]}
          />
        </div>
        <p>
          2012년 논문은 이 방식을 상주 스레드(Persistent Threads)라고 불렀다. 장치에 함께 머무를 수 있는 규모로 블록을 배치하고 일을 반복해서 나눠 준다.
          </p><p>지금도 CUDA 프로그램은 실행할 블록의 전체 집합인 격자의 크기와 작업 배분을 정한다. 어느 블록이 어느 SM에서 언제 실행될지는 하드웨어가 정한다. 프로그램의 정답이 특정 배치나 순서에 달려 있어서는 안 된다.
        </p>
        <ContentBoundary article="cuda-persistent-kernels" />
      </section>

      <section id="worker-residency" data-teach-level="0" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">
            01 · 상주할 블록 수
          </p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            최대 16개까지 올릴 수 있는데 왜 4개만 띄울까
          </h2>
          <ResidencyBudgetViz />
        </header>
        <p>
          대기열이 비어도 상주 블록은 레지스터와 공유 메모리를 차지할 수 있다. SM 하나가 감당할 수 있는 상한을 먼저 계산한다. 다른 커널과 통신도 제때 진행할 수 있도록 실제로 띄울 수는 더 작게 잡는다.
        </p>
        <ExplainedFormula
          question="동시에 머무를 수 있는 블록 수의 상한은 어떻게 구할까?"
          idea={<>각 SM의 레지스터와 공유 메모리로 몇 블록을 감당할 수 있는지 계산한다. 하드웨어의 블록 수 제한까지 세 값 가운데 가장 작은 값이 SM당 상한이다.</>}
          mobileFormula={"\\begin{aligned}B_R&=\\lfloor R_{SM}/R_b\\rfloor\\\\ B_S&=\\lfloor S_{SM}/S_b\\rfloor\\\\ B_{\\max}&=N_{SM}\\\\&\\cdot\\min(B_{hw},B_R,B_S)\\end{aligned}"}
          formula={"B_{\\max}=N_{SM}\\min\\!\\left(B_{hw},\\left\\lfloor\\frac{R_{SM}}{R_b}\\right\\rfloor,\\left\\lfloor\\frac{S_{SM}}{S_b}\\right\\rfloor\\right)"}
          annotatedFormula={"\\begin{aligned}B_R&=\\underbrace{\\lfloor65536/8192\\rfloor}_{\\text{레지스터}}=8,\\quad B_S=\\underbrace{\\lfloor64/16\\rfloor}_{\\text{공유 메모리}}=4\\\\[5pt] B_{\\max}&=\\underbrace{4}_{\\text{SM 수}}\\,\\min(\\underbrace{16}_{\\text{장치 한도}},B_R,B_S)=\\underbrace{16}_{\\text{상주 상한}}\\end{aligned}"}
          operations={[
            { expression: "65536/8192=8", annotation: ["SM이 가진 레지스터 65,536개를","한 블록에 필요한 8,192개로 나눈다."] },
            { expression: "64/16=4", annotation: ["SM의 공유 메모리 64KiB를","블록당 16KiB로 나눈다."] },
            { expression: "4\\min(16,8,4)=16", annotation: ["세 상한 중 가장 작은 4에","이 장치의 SM 수 4를 곱한다."] },
          ]}
          terms={[
            { symbol: "B_{max}", name: "상주 블록 수 상한", description: "동시에 장치에 머물 수 있는 블록 수의 계산 상한이다." },
            { symbol: "N_{SM}", name: "SM 수", description: "이 예에서 장치의 SM은 네 개다." },
            { symbol: "R_{SM},R_b", name: "레지스터 수", description: "SM 전체에 있는 수와 블록 하나가 필요로 하는 수다." },
            { symbol: "S_{SM},S_b", name: "공유 메모리 용량", description: "SM 전체의 용량과 블록 하나에 필요한 양이다." },
            { symbol: "B_{hw}", name: "하드웨어 한도", description: "장치가 허용하는 SM당 활성 블록 수의 상한이다." },
          ]}
          assumptions={[
            "SM당 레지스터 65,536개, 공유 메모리 64KiB, 하드웨어가 허용하는 블록 16개는 가정한 값이다.",
            "실제 점유율은 대상 장치의 자원 할당 단위와 스레드 수, 워프 수, 클러스터와 연산 능력 버전을 고려해 점유율 API로 확인한다.",
            "상한은 16개다. 이 예에서는 다른 일도 함께 할 수 있게 블록을 4개만 띄운다.",
          ]}
          interpretation="계산으로 얻은 상한은 16블록이다. 실제 비교는 4블록에서 시작해 오래 기다린 작업과 다른 스트림의 진행 상황을 함께 살핀다."
        />
        <div id="paper-cuda-occupancy">
          <CitationBlock type="code" citeKey={2} source="NVIDIA CUDA Programming Guide 13.4.2 · Kernel Launch and Occupancy" href={PROGRAMMING}>
            CUDA 안내서는 하드웨어가 블록을 SM에 배치하며 프로그램이 특정 배치와 순서를 정하거나 조회할 수 없다고 설명한다. CUDA 13.4.2를 기준으로 장치의 연산 능력 버전과 실행 설정을 고정한다. 이 문서로 점유율과 자원 상한을 확인할 수 있다. 최적의 상주 블록 수는 따로 찾아야 한다.
          </CitationBlock>
        </div>
      </section>

      <section id="queue-progress" data-teach-level="1" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">02 · 한꺼번에 들어오는 작업</p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            평균 처리율에 여유가 있어도 16칸이 넘칠 수 있다
          </h2>
          <QueueBackpressureViz />
        </header>
        <p>
          처리하는 속도보다 일이 들어오는 속도가 계속 빠르면 작업을 쌓아 둘 공간이 더 필요해진다. 입력 버퍼와 대기열 크기를 정해 두고 꽉 찼을 때의 처리 방법을 고른다. 요청한 쪽을 기다리게 할 수도 있고 요청을 거절하거나 일반 커널로 넘길 수도 있다.
        </p>
        <ExplainedFormula
          question="시간이 지나도 대기 중인 일이 계속 쌓이지 않으려면 어떤 조건이 필요할까?"
          idea={<>블록 하나의 평균 처리율에 실제로 일하는 블록 수를 곱한다. 이렇게 구한 처리 능력과 평균 도착률을 비교한다.</>}
          mobileFormula={"\\rho=\\frac{\\lambda}{C_{active}\\mu}<1"}
          formula={"\\rho=\\frac{\\lambda}{C_{active}\\mu}<1"}
          annotatedFormula={"\\rho=\\frac{\\underbrace{300}_{\\text{초당 도착}}}{\\underbrace{4}_{\\text{블록 수}}\\times\\underbrace{100}_{\\text{블록당 처리}}}=\\underbrace{0.75}_{\\text{평균 이용률}}<1"}
          operations={[
            { expression: "4\\times100=400", annotation: ["실제로 일하는 블록 수에","블록당 처리율을 곱한다."] },
            { expression: "300/400=0.75", annotation: ["평균 도착률을","초당 처리 가능한 건수로 나눈다."] },
          ]}
          terms={[
            { symbol: "\\lambda", name: "도착률", description: "대기열에 들어오는 작업 수다. 이 예에서는 초당 평균 300건이다." },
            { symbol: "C_{active}", name: "작업 블록 수", description: "실제로 작업을 처리하는 블록은 네 개다." },
            { symbol: "\\mu", name: "블록당 처리율", description: "블록 하나가 초당 평균 100건을 처리한다." },
            { symbol: "\\rho", name: "이용률", description: "처리 능력 대비 평균 도착률이다. 이 예에서는 75%다." },
          ]}
          assumptions={[
            "각 블록이 서로 영향을 받지 않고 초당 평균 100건을 처리한다고 가정한다.",
            "같은 값에 원자 연산이 몰리거나 작업 크기의 분포와 함께 실행하는 일이 바뀌면 처리율도 달라진다.",
            "이용률이 1보다 작아야 한다는 조건은 장기 평균을 기준으로 한다. 대기 시간의 95백분위수와 갑자기 몰린 요청, 대기열이 넘치는 횟수도 따로 봐야 한다.",
          ]}
          interpretation="초당 평균 100건을 더 처리할 여유가 있다. 그래도 16칸 중 12칸이 찼을 때 6건이 한꺼번에 오면 2건은 들어갈 수 없다. 가득 찼을 때 더 받지 않는 규칙을 미리 정해야 한다."
        />
      </section>

      <section id="work-assignment" data-teach-level="2" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">03 · 작업 배분</p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            같은 여덟 작업이 배분에 따라 16ms 또는 9ms 걸린다
          </h2>
          <WorkAssignmentViz />
        </header>
        <p>
          블록 수가 g일 때 <code className="mx-1">b</code>번 블록에 <code>b, b+g, b+2g</code> 순으로 미리 일을 준다. 고정 간격으로 나누면 대기열에 원자 연산을 거의 쓰지 않아도 된다. 하지만 긴 일 두 개가 한 블록에 몰릴 수 있다.
          </p><p>먼저 끝낸 블록이 원자 연산으로 다음 번호표를 가져가게 하면 어떨까? 일이 고르게 나뉠 수 있지만 매번 다음 일을 받는 비용이 든다.
        </p>
        <ExplainedFormula
          question="일이 한쪽에 몰리는 정도와 번호표 비용을 어떻게 비교할까?"
          idea={<>가장 늦게 끝난 블록과 블록당 평균 작업 시간을 비교한다. 번호표 한 번을 받는 시간은 짧은 작업과 긴 작업에서 각각 몇 퍼센트인지 계산한다.</>}
          mobileFormula={"\\begin{aligned}L_{static}&=\\frac{16}{5.5}\\approx2.91\\\\h_{short}&=\\frac{0.05}{1}=5\\%\\end{aligned}"}
          formula={"L_{static}=\\frac{16}{(16+2+2+2)/4}=2.91,\\qquad h_{short}=\\frac{0.05}{1}=5\\%"}
          annotatedFormula={"L_{static}=\\frac{\\underbrace{16\\text{ ms}}_{\\text{마지막 블록}}}{\\underbrace{5.5\\text{ ms}}_{\\text{블록 평균}}}=2.91,\\qquad h_{short}=\\frac{\\underbrace{0.05\\text{ ms}}_{\\text{번호표}}}{\\underbrace{1\\text{ ms}}_{\\text{짧은 작업}}}=5\\%"}
          operations={[
            { expression: "(16+2+2+2)/4=5.5", annotation: ["네 블록이 일한 시간을 더하고","블록 수인 4로 나눈다."] },
            { expression: "16/5.5=2.91", annotation: ["가장 늦게 끝난 블록의 작업 시간을","블록당 평균 작업 시간으로 나눈다."] },
            { expression: "0.05/1=0.05", annotation: ["번호표를 받는 데 든 0.05ms를","짧은 작업 시간인 1ms로 나눈다."] },
          ]}
          terms={[
            { symbol: "L_{static}", name: "작업 불균형 비율", description: "가장 늦게 끝난 블록의 작업 시간을 블록당 평균 작업 시간으로 나눈다. 1에 가까울수록 고르게 나뉜다." },
            { symbol: "h_{short}", name: "번호표 비용 비율", description: "1ms짜리 작업과 비교할 때 번호표를 받는 시간 0.05ms가 차지하는 비율이다." },
          ]}
          assumptions={[
            "작업 여덟 개의 시간은 [8, 1, 1, 1, 8, 1, 1, 1]ms, 번호표 한 번은 0.05ms로 가정했다.",
            "먼저 끝난 블록에 다음 일을 배정한 9ms는 작업 시간만 센 값이다. 원자 연산을 한 번씩 차례로 처리할 때의 대기는 뺐다.",
            "번호표 여덟 장에 든 시간의 합은 8 × 0.05 = 0.4ms다. 블록끼리 겹치거나 기다리는 정도를 재기 전에는 이 값을 전체 시간에 그대로 더할 수 없다.",
          ]}
          interpretation="고정 배분의 16ms에 비해 빈 블록부터 배정한 9ms가 짧다. 작업이 전부 1ms라면 번호표만으로 5%가 들어 여러 개씩 묶어 받거나 미리 배정하는 쪽이 유리할 수 있다."
        />
        <TicketTimelineViz />
        <p>
          원자 연산 한 번에 <code>k</code>개씩 묶어 받으면 번호표 수는 약 1/<code>k</code>로 준다. 대신 마지막에 한 블록에 최대 <code>k</code>개가 몰릴 수 있다.
          </p><p>블록마다 양쪽에서 꺼낼 수 있는 대기열을 두고 자기 일이 없을 때만 이웃 블록의 일을 가져오기도 한다. 공유 번호표를 두고 다투는 일은 준다. 어디서 가져올지 고르고 빈 곳을 반복해 확인하며 모든 작업이 끝났는지 함께 판단해야 한다.
        </p>
        <AlgorithmBlock
          title="작업 여덟 개를 네 가지 방법으로 나누는 의사 코드"
          input={[
            "T=8, g=4, durations=[8,1,1,1,8,1,1,1]ms",
            "next는 공용 번호표의 다음 번호이고 queue[b]는 각 블록의 양쪽 끝에서 꺼낼 수 있는 대기열이다.",
            "run(tile)은 해당 작업을 정확히 한 번 처리하고 완료를 기록한다.",
          ]}
          steps={[
            { code: "static: for (tile=b; tile<T; tile+=g) run(tile)", note: "0번 블록이 작업 0과 4를 맡아 16ms를 쓰고 나머지는 2ms씩 일한다." },
            { code: "dynamic: while ((tile=atomicAdd(&next,1))<T) run(tile)", note: "먼저 빈 블록이 다음 작업을 받는다. 이 예의 작업 시간만 더하면 가장 늦게 끝나는 블록이 9ms 걸린다." },
            { code: "chunk: base=atomicAdd(&next,k); for (i=0; i<k && base+i<T; ++i) run(base+i)", note: "번호표 수는 줄지만 마지막 묶음이 한 블록에 남을 수 있다. 끝 묶음에서는 전체 작업 수를 넘기지 않게 자른다." },
            { code: "steal: tile=pop_tail(queue[b]); if EMPTY, tile=steal_head(victim); if NOT_EMPTY, run(tile)", note: "내 일은 내 대기열에서 꺼낸다. 남의 대기열에서 가져올 일과 모두 끝났는지를 따로 확인해야 한다." },
            { code: "publish_completion(tile, status, release)", note: "어느 방법이든 결과를 쓴 뒤 성공과 실패, 취소 중 하나를 작업마다 공개한다." },
          ]}
          repeatUntil="고정 배정은 자기 몫을 끝내면 멈춘다. 동적 배정은 다음 번호와 범위를 확인한다. 여러 대기열을 쓰면 남은 일과 처리 중인 일을 함께 확인한다."
          output="각 작업의 최종 상태를 한 번씩 남긴다. 전체 소요 시간과 번호표 비용, 시간의 95백분위수를 기록한다."
        />
        <div id="paper-cutlass-persistent-scheduler">
          <CitationBlock type="code" citeKey={3} source="NVIDIA CUTLASS 4.8 · Grouped Kernel Schedulers" href={CUTLASS_GROUPED}>
            CUTLASS 4.8의 묶음 커널은 여러 행렬 곱셈의 출력 타일을 그보다 적은 상주 블록에 나눈다. 각 블록의 작업 순회기는 첫 번호 blockIdx.x에서 출발해 gridDim.x만큼씩 증가시킨다. 고정 간격으로 나누는 실제 예다. 작업 시간이 들쭉날쭉할 때 가장 고르게 나뉘거나 95백분위수가 낮아진다는 보장은 없다.
          </CitationBlock>
        </div>
      </section>

      <section id="shutdown" data-teach-level="3" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">04 · 결과와 종료 신호</p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            결과를 먼저 쓰고 마지막 블록까지 끝났는지 확인한다
          </h2>
          <PublicationOrderViz />
        </header>
        <p>
          번호표만으로는 다른 블록이 작업 설명과 결과를 어떤 순서로 볼지 정해지지 않는다. 작업을 넣는 쪽은 내용을 먼저 채우고 준비 신호나 대기열 끝 위치를 release 방식으로 저장한다. 받는 블록은 참여자가 모두 포함된 범위에서 acquire 방식으로 그 신호를 확인한 뒤 내용을 읽는다.
          </p><p>결과도 같은 순서를 따른다. 결과를 먼저 쓰고 완료 상태를 release로 알린다. 받는 쪽은 그 신호를 acquire로 확인한 뒤 결과를 읽는다.
        </p>
        <p>
          같은 GPU의 블록끼리만 대기열을 공유하면 장치 범위를 고려한다. CPU도 같은 원자 변수에 직접 접근한다면 시스템 범위가 필요하다. 통합 메모리나 호스트와 연결한 메모리의 종류, 장치의 지원 조건도 맞아야 한다. 그렇지 않으면 CPU가 CUDA 스트림이나 이벤트, 복사 API로 진행과 결과를 확인하도록 설계한다.
        </p>
        <ShutdownReleaseViz />
        <p>아래는 처리 순서를 보여 주는 의사 코드다. 실제 구현에서는 대기열에서 뺀 작업이 진행 건수에 반영되기 전이나, 다른 블록이 마지막 작업을 가져가는 도중에 종료를 선언하면 안 된다. 공유하는 상태와 계수는 참여자 모두에게 맞는 범위의 원자 연산이나 동기화로 보호한다.</p>
        <AlgorithmBlock
          title="입력을 닫고 남은 작업을 끝내는 순서"
          input={[
            "처음에는 closed=false이고 대기열 크기는 고정이다. in_flight와 exits는 0이다.",
            "작업마다 성공과 실패, 취소 중 하나를 최종 상태로 남긴다.",
            "ready와 completion에는 작업을 보내고 받는 쪽을 모두 포함하는 원자 연산 범위를 쓴다.",
          ]}
          steps={[
            { code: "producer: write_descriptor(slot); ready.store(true, release)", note: "작업 내용을 쓴 뒤에만 준비됐다고 알린다." },
            { code: "worker: if (ready.load(acquire)) claim_and_count_once()", note: "준비 신호를 확인하고 한 블록이 번호표를 얻어 작업을 맡는다. 대기열에서 빼고 진행 건수에 더하는 사이에 작업이 사라져 보이지 않아야 한다." },
            { code: "worker: run(); write_output(); completion.store(status, release); --in_flight", note: "결과를 다 쓴 뒤 최종 상태를 알리고 진행 건수를 줄인다." },
            { code: "shutdown: stop_new_publish(); wait_publishers(); closed.store(true, release)", note: "새 작업을 막고 이미 시작한 등록을 끝낸 다음 모든 블록이 볼 수 있게 입력을 닫는다." },
            { code: "worker: if (closed && queue_empty && in_flight==0) { ++exits; return; }", note: "대기열과 진행 중인 일이 모두 비었는지 함께 확인한다. 블록마다 한 번씩 종료를 알린다." },
          ]}
          repeatUntil="입력이 닫혀 있고 대기열과 진행 중인 작업이 모두 비고 종료한 블록이 네 개일 때까지 확인한다."
          output="작업마다 최종 상태가 하나씩 남는다. CPU가 제한된 시간 안에 커널 완료나 명시적인 오류를 확인한다."
        />
        <div id="paper-cuda-memory-model">
          <CitationBlock type="code" citeKey={4} source="NVIDIA CCCL libcu++ · CUDA C++ Memory Model" href={CCCL_MEMORY}>
            CUDA C++ 메모리 모형은 시스템과 장치, 클러스터와 블록 범위를 구분한다. 원자 변수와 메모리 종류가 해당 범위를 지원할 때 release와 acquire로 데이터와 신호를 주고받는 순서를 정한다. 이 순서만으로는 각 블록에 일이 공평하게 돌아가거나 대기 시간과 성능이 보장되지는 않는다.
          </CitationBlock>
        </div>
        <div id="paper-persistent-threads">
          <CitationBlock type="paper" citeKey={1} source="A Study of Persistent Threads Style GPU Programming for GPGPU Workloads" href={PERSISTENT_THREADS}>
            2012년 논문은 작업마다 커널을 새로 띄울 때와 블록을 상주시킬 때의 장단점을 비교했다. 상주 격자에서 일을 반복 배분하며 동기화와 작업 균형, 데이터 재사용을 다룬다. 논문의 실험은 당시 지포스 GTX 295 등에서 한 소규모 측정이다. 지금의 GPU나 서비스에서 속도 향상과 원자 연산 비용이 같다고 볼 수 없다.
          </CitationBlock>
        </div>
      </section>

      <section id="release-gate" data-teach-level="4" className="space-y-6">
        <header>
          <p className="text-sm font-semibold text-primary">05 · 도입 기준</p>
          <h2 className="mt-2 break-keep text-balance text-2xl font-bold">
            더 빨리 끝나더라도 빠진 작업이나 멈춘 블록이 있는지 본다
          </h2>
          <ShortExplainer spec={PROOF} />
        </header>
        <p>
          여러 번 띄우는 기존 커널과 상주 커널에 같은 순서로 작업을 보내고 결과를 같은 방식으로 검사한다. 출력이 일치하고 누락과 중복이 모두 0건이며 각 작업에 최종 상태가 있어야 한다.
          </p><p>그다음 전체 시간의 중앙값과 95백분위수, 대기 시간의 95백분위수와 최댓값을 비교한다. 대기열이 넘친 횟수와 다른 경로로 넘긴 횟수도 센다.
        </p>
        <p>
          작은 확인용 커널이나 집단 통신을 함께 실행해 다른 스트림도 계속 진행하는지 본다. 정상적으로 입력을 닫을 때, 대기열이 찼을 때, 장치 오류가 났을 때, CPU가 취소했을 때를 따로 시험한다.
          </p><p>네 블록이 모두 끝나거나 명시적인 오류가 제한 시간 안에 나와야 한다. 어느 경우든 멈춘 채로 끝나지 않으면 즉시 기존 실행 방식으로 되돌린다.
        </p>
        <p>
          짧은 작업이 반복돼 매번 커널을 띄우고 준비하는 시간이 크다면 상주 커널을 검토할 만하다. 크기를 정한 대기열에 꾸준히 일을 공급할 수 있어야 한다.
        </p>
        <p>
          작업 하나가 이미 길거나 드물게 온다면 번호표와 반복 확인, 자원을 계속 차지하는 비용이 실행 요청을 아낀 이득보다 클 수 있다. 이때는 일반 커널이나 CUDA 그래프가 더 단순하다. 여러 단계를 한 커널에 넣는 방법은{" "}
          <Link className="text-primary hover:underline" to="/cs/gpu/cuda-kernel-fusion">
            커널 융합과 거대 커널
          </Link>에서 이어진다.
        </p>
      </section>
    </article>
  );
}
