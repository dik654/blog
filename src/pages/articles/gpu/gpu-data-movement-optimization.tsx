import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROOF } from "./gpu-data-movement-optimization/viz/sectionHeads.shorts";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import GpuDataMovementOptimizationViz from "./gpu-data-movement-optimization/viz/GpuDataMovementOptimizationViz";
import TierTimeViz from "./gpu-data-movement-optimization/viz/TierTimeViz";
import StagingSplitViz from "./gpu-data-movement-optimization/viz/StagingSplitViz";
import LdmatrixLaneViz from "./gpu-data-movement-optimization/viz/LdmatrixLaneViz";
import BankConflictViz from "./gpu-data-movement-optimization/viz/BankConflictViz";
import RoundTripLedgerViz from "./gpu-data-movement-optimization/viz/RoundTripLedgerViz";
import PrefetchDistanceViz from "./gpu-data-movement-optimization/viz/PrefetchDistanceViz";
import PipelineGanttViz from "./gpu-data-movement-optimization/viz/PipelineGanttViz";
import KernelSumMaxViz from "./gpu-data-movement-optimization/viz/KernelSumMaxViz";
import StageRingViz from "./gpu-data-movement-optimization/viz/StageRingViz";

/**
 * Data movement 최적화: global→shared→register 경로와 overlap
 *
 * Global memory → shared memory → register 세 층 사이의 byte 이동을 단계별로 세고,
 * staging·fragment load·round trip 제거·prefetching·overlap 으로 그 byte 와 시간을 줄이는
 * mechanism 을 소유한다. Stage ring 과 barrier 손잡이는 /gpu/warp-specialization-and-async-pipelines 가,
 * cache·transaction·roofline 의 정의는 /gpu/gpu-memory-hierarchy-and-roofline 이,
 * fusion 의 범위 판단은 /gpu/cuda-kernel-fusion 이 소유한다.
 */
export default function GpuDataMovementOptimizationArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="data-movement" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          8KiB짜리 조각을 옮기는 데 얼마나 걸릴까
        </h2>
        <TierTimeViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg font-semibold leading-8">
            같은 값을 여러 번 읽는다면 한 번만 가져와 나눠 쓴다. 꼭 옮겨야 하는 값은 앞선 값을 계산하는 동안 가져온다. 이렇게 하면 옮기는 양과 기다리는 시간을 줄일 수 있다.
          </p>
          <p className="leading-7">
            행렬에서 한 번에 다룰 조각을 타일이라 한다. 여기서는 GPU의 전역 메모리에서 타일 하나를 가져와 블록의 공유 메모리에 둔다. 스레드마다 계산할 값을 레지스터에 올리고 계산이 끝나면 결과를 내보낸다.
          </p>
          <p>
            H100 SXM의 고대역폭 메모리(HBM3)는 칩 전체에 초당 최대 3.35TB를 공급한다. 공유 메모리는 접근이 서로 겹쳐 막히지 않으면 연산 장치인 SM 하나에 클록당 128바이트까지 공급한다. 레지스터에는 명령이 직접 쓸 값이 들어 있다. 여기서는 레지스터의 속도를 제품 사양의 초당 전송량으로 환산하지 않는다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 값이 2바이트인 FP16으로 128 × 32칸을 채우면 8KiB다. HBM의 대역폭을 SM 132개에 똑같이 나눠 준다고 가정하면 한 곳에 약 25.4GB/s가 돌아간다. 이 속도로 8KiB를 옮기면 약 0.32µs가 걸린다.
            </p><p>공유 메모리가 1.7GHz에서 클록당 128바이트를 계속 보낸다면 같은 양을 약 37.6ns에 옮긴다. 두 시간 모두 전송 속도의 상한으로 계산한 값이다. 실제로 어느 구간에서 오래 기다리는지는 따로 잰다.
          </p>
          <p>
            이 조건에서는 전역 메모리에서 읽는 양부터 줄이고, 공유 메모리에서 값을 읽는 명령 수를 줄인다. 남은 전송은 계산과 겹쳐 본다. 연산 집약도와 두 한계가 만나는 지점으로 병목을 찾는 방법은 <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline#roofline-bound">루프라인 모형</Link>에서 다룬다.
          </p>
          <p>
            타일이 공유 메모리와 레지스터를 지나는 동안 어디서 같은 값을 다시 쓰고 어느 왕복을 없앨 수 있을까? 남은 값까지 미리 요청하면 읽기와 계산, 쓰기를 얼마나 겹칠 수 있는지 시간으로 비교해 보자.
          </p>
        </div>
        <TermBreakdown
          title="128 × 32칸짜리 FP16 타일 한 장이 지나는 세 곳"
          description="8KiB를 옮기는 데 필요한 명령과 시간을 비교한다. 시간은 H100의 공개 사양과 예시 클록을 가정해 계산했다."
          items={[
            { term: "전역 메모리에서 공유 메모리로", description: "블록이 타일 한 장을 가져오면 여러 워프가 나눠 쓴다.", example: "스레드 128개가 cp.async로 16바이트씩 네 번 옮긴다. TMA로는 상자 하나를 한 번에 요청한다. SM별로 대역폭을 똑같이 나누면 약 0.32µs가 걸린다.", boundary: "3.35TB/s는 칩 전체의 상한이다. 각 SM의 몫은 정해져 있지 않으므로 실제 시간은 프로파일러로 잰다." },
            { term: "공유 메모리에서 레지스터로", description: "워프가 맡은 조각만 레지스터에 올린다.", example: "64 × 32칸짜리 4KiB는 ldmatrix.x4 여덟 번으로 읽는다. 클록당 128바이트를 보낼 수 있다면 타일 전체 8KiB에는 약 37.6ns가 든다.", boundary: "같은 뱅크에 요청이 몰리면 한 명령을 여러 번에 나눠 처리하므로 이 속도에 미치지 못한다." },
            { term: "같은 스레드의 레지스터 사이", description: "계산한 값을 바로 다음 연산에 넘긴다.", example: "wgmma의 누산값에 편향을 더하고 GELU를 적용한 뒤 한 번만 쓴다.", boundary: "레지스터 사용량이 늘면 점유율이 낮아질 수 있다. 컴파일러가 일부 값을 로컬 메모리로 밀어내면 메모리 전송도 늘어난다." },
          ]}
        />
        <GpuDataMovementOptimizationViz />
        <ContentBoundary article="gpu-data-movement-optimization" />
      </section>

      <section id="global-to-shared" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          공유 메모리에 한 번 옮겨 두면 여러 워프가 나눠 쓴다
        </h2>
        <StagingSplitViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            여러 워프가 같은 값을 전역 메모리에서 읽으면 워프마다 같은 요청을 낸다. 필요한 타일을 공유 메모리에 한 번 가져다 놓으면 워프들은 그 자리에서 다시 읽을 수 있다. 이렇게 미리 옮겨 두는 방식을 스테이징이라 한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            행렬 곱셈에서 스레드 블록 하나가 맡은 128 × 128칸을 워프 네 개가 2 × 2로 나눠 맡자. 가로로 이웃한 두 워프는 A의 같은 행 조각을 쓴다. 세로로 이웃한 두 워프는 B의 같은 열 조각을 쓴다.
            </p><p>공통 차원 K를 32칸씩 계산할 때 A와 B가 각각 8KiB다. 따로 읽으면 둘 다 두 번씩 요청해 32KiB가 든다. 공유 메모리에 한 번씩만 옮기면 16KiB다. 캐시가 같은 요청을 처리할 수 있으므로 HBM에서 실제로 가져온 양은 다를 수 있다.
          </p>
          <p>
            읽는 순서도 바꿀 수 있다. 예를 들어 워프의 32개 레인이 4바이트씩 읽을 때, 경계에 맞춰 연속한 128바이트를 읽으면 전송 횟수를 줄이기 좋다. 전역 메모리에서 <Link to="/cs/gpu/cuda-shared-memory#coalescing">연속된 접근을 묶어</Link> 읽고, 공유 메모리에서는 계산하기 편한 순서로 다시 읽는다.
          </p>
          <p>
            비동기 복사를 쓰면 값을 레지스터에 담았다가 옮기는 단계를 생략할 수 있다. 8KiB 타일이라면 스레드 128개가 <code>cp.async</code>로 16바이트씩 네 번 옮긴다. 호퍼의 텐서 메모리 가속기(TMA)는 32 × 128칸을 한 상자로 지정해 명령 한 번으로 옮긴다. 두 명령을 내리고 완료를 확인하는 방법은 <Link to="/cs/gpu/warp-specialization-and-async-pipelines#async-copy">비동기 복사</Link>에서 다룬다.
          </p>
          <p>
            모든 워프가 읽기 전에 타일이 도착했는지 동기화 지점에서 확인해야 한다. 여러 타일을 미리 받아 두면 그만큼 공유 메모리가 든다. 한 SM에 함께 올라갈 블록이 줄어들 수 있어 같은 값을 다시 쓰는 이득이 대기와 점유율 하락에 따른 비용보다 커야 한다.
          </p>
        </div>
      </section>

      <section id="shared-to-register" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          워프가 4KiB를 읽는 명령을 32번에서 8번으로 줄인다
        </h2>
        <LdmatrixLaneViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            워프가 텐서 코어에 한 번에 건넬 행렬 조각을 프래그먼트라 한다. 공유 메모리에서 레지스터로 조각을 읽을 때도 명령을 내보낼 자리가 필요하다. 같은 양을 더 적은 명령으로 읽고 뱅크 충돌도 피할 수 있는지 본다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>ldmatrix</code>는 워프의 32개 레인이 행 주소를 나눠 제공하고 결과를 함께 받는 명령이다. 8 × 8칸의 FP16 행렬 한 장은 행 주소가 8개이고 레인마다 값 두 개를 받는다.
            </p><p><code>.x4</code>를 붙이면 그런 행렬 네 장을 한 명령으로 읽는다. 4 × 8 × 8 × 2 = 512바이트다. 뒤따르는 <code>mma.sync</code>에 맞는 배치를 고르면 값을 다시 섞지 않아도 된다.
          </p>
          <p>
            A에서 한 워프가 맡은 64 × 32칸은 4KiB다. <code>ld.shared.b32</code>로 레인마다 4바이트씩 읽으면 4,096 ÷ (32 × 4) = 32번이 든다. <code>ldmatrix.x4</code>로는 4,096 ÷ 512 = 8번이면 된다. 두 경우 모두 한 레인에 FP16 값 64개가 들어가며 32비트 레지스터 32개를 쓴다.
          </p>
          <p>
            호퍼의 <code>wgmma</code>에는 두 입력 A와 B를 공유 메모리에서 곧바로 읽는 방식(SS)이 있다. 두 입력을 따로 레지스터로 옮기는 과정을 건너뛴다. B는 공유 메모리 위치와 배치를 담은 기술자로 지정한다. A는 명령 형태에 따라 기술자나 레지스터 조각으로 건넨다.
            </p><p>누산값 C와 D는 레지스터에 남는다. 공유 메모리의 실제 배치는 기술자에 적은 <Link to="/cs/gpu/cutlass-gemm-hierarchy-and-cute-layouts#swizzle">주소를 뒤섞는 규칙</Link>과 일치해야 한다.
          </p>
        </div>
        <NumericPath title="한 워프가 4KiB를 읽는 명령 수" steps={[{label:"행렬 한 장",value:"8 × 8 × 2바이트 = 128바이트"},{label:"한 번에 네 장",value:"4 × 128 = 512바이트"},{label:"명령 수",value:"4,096 ÷ 512 = 8번"}]} />
        <BankConflictViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>ldmatrix</code>가 읽는 여덟 행이 같은 뱅크 묶음에 몰리면 어떻게 될까? 한 번에 한 행씩 처리하는 예라면 한 명령을 끝내는 데 8클록이 걸려 명령 수를 줄인 이득이 사라질 수 있다. 이런 대기를 <Link to="/cs/gpu/cuda-shared-memory#bank-conflict">공유 메모리 뱅크 충돌</Link>이라 한다.
          </p>
        </div>
      </section>

      <section id="round-trip" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          행렬을 한 번만 쓰면 출력 전송량이 160MiB에서 32MiB로 준다
        </h2>
        <RoundTripLedgerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 커널이 전역 메모리에 결과를 쓰고 다음 커널이 다시 읽으면 중간값이 한 번 왕복한다. 값이 레지스터나 공유 메모리에 남아 있을 때 다음 연산을 이어서 하면 같은 계산을 하면서도 이 왕복을 없앨 수 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            행렬을 곱한 다음 편향을 더하고 GELU를 적용한다. 세 차원 M, N, K가 모두 4,096이고 자료형이 BF16이면 출력 C의 크기는 32MiB다. 행렬 곱셈이 이 결과를 쓴다. 편향을 더하는 커널과 GELU 커널은 각각 32MiB를 읽고 같은 양을 쓴다. 출력 쪽에서만 32 + 64 + 64 = 160MiB를 주고받는다.
          </p>
          <p>
            행렬 곱셈을 마무리할 때 레지스터에 남은 누산값에 편향을 더하고 GELU까지 적용하면 32MiB를 한 번만 쓴다. HBM의 최대 대역폭 3.35TB/s로 옮길 때 160MiB는 약 50.1µs, 32MiB는 약 10.0µs가 걸린다.
            </p><p>행렬 곱셈의 연산량 137.44GFLOP을 희소성을 쓰지 않는 BF16의 최대 처리량 989TFLOP/s로 나누면 약 139.0µs다. 어느 쪽이 더 오래 걸릴지 가늠하려는 계산이라 GELU 연산과 커널 실행 요청, 캐시 효과는 제외했다.
          </p>
          <p>
            이렇게 레지스터에 남은 중간값을 다음 연산이 그 자리에서 받는 경로를 레지스터 간 데이터 흐름이라 한다. 호퍼의 wgmma가 남긴 누산값에 바로 편향을 더하고 GELU를 계산하는 경우다.
          </p>
          <p>
            다른 스레드가 맡은 이웃 값까지 필요하면 공유 메모리로 값을 넘겨야 할 수 있다. 여러 블록의 부분합을 다시 모을 때는 전역 메모리를 거칠 수도 있다. <Link to="/cs/gpu/cuda-kernel-fusion#small-fusion">연산을 어디까지 묶을 수 있는지</Link>와 <Link to="/cs/gpu/cuda-kernel-fusion#release-gate">묶을 만한 이득이 있는지</Link>를 함께 확인한다.
          </p>
        </div>
        <TermBreakdown
          title="BF16 행렬 곱셈에 편향과 GELU를 더할 때 주고받는 출력량"
          description="세 차원이 모두 4,096이면 출력 C는 32MiB다. 두 경우에 공통인 A와 B 읽기는 빼고 출력만 센다. MiB와 TB/s의 단위를 먼저 맞춘다."
          items={[
            { term: "커널 세 개", description: "행렬 곱셈이 출력을 쓰면 편향과 GELU 커널이 각각 읽고 쓴다.", example: "32 + 64 + 64 = 160MiB는 167.77MB다. 3.35TB/s로 나누면 약 50.1µs다.", boundary: "커널 실행 요청과 L2 적중, 쓰기 때의 캐시 할당, 실제 대역폭은 고려하지 않았다." },
            { term: "마무리 연산에 합칠 때", description: "레지스터의 누산값에 편향과 GELU를 적용하고 한 번 쓴다.", example: "32MiB는 33.55MB다. 같은 최대 속도로 옮기면 약 10.0µs다.", boundary: "GELU 계산과 레지스터 사용 부담이 늘 수 있다. 전체 실행 시간도 40.1µs 줄어든다고 단정할 수 없다." },
          ]}
        />
      </section>

      <section id="prefetching" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          언제 쓸지 알면 먼저 요청할 수 있다
        </h2>
        <PrefetchDistanceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            다음 값을 쓸 때까지 기다리는 시간을 줄이려면 요청을 일찍 낸다. 이를 미리 읽기라고 한다. 옮길 양은 그대로다. 공유 메모리에 도착한 뒤 동기화 지점에서 확인할 수도 있고, 도착을 보장하지 않는 L2 캐시 힌트만 줄 수도 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            지금 타일을 계산하기 전에 다음 타일을 요청한다. 한 타일을 읽는 시간 L을 계산 시간 C로 가리려면 몇 타일 앞서야 할까? 여러 요청이 동시에 진행된다고 가정하면 L ÷ C의 올림인 ⌈L/C⌉개다.
            </p><p>암페어에서 행렬 조각을 레지스터에 번갈아 받으면 이중 버퍼가 된다. 여러 칸에 걸쳐 공유 메모리로 받는 방식이 <Link to="/cs/gpu/warp-specialization-and-async-pipelines#stage-pipeline">다단계 파이프라인</Link>이다.
          </p>
          <p>
            L2에 미리 읽어 두라는 힌트에는 결과를 받을 레지스터나 공유 메모리 위치가 없다. PTX의 <code>prefetch.global.L2</code>와 호퍼의 <code>cp.async.bulk.prefetch.tensor</code>가 이런 명령이다.
            </p><p>텐서 맵의 L2 승격 설정은 별개다. TMA가 읽을 때 64바이트와 128바이트, 256바이트 중 어느 크기로 더 가져오면 좋을지 알려 준다.
          </p>
          <p>
            여기서는 프로그램이 명시적으로 요청한다. 접근 패턴만 보고 장치가 알아서 다음 값을 요청한다고 가정하지 않는다. 캐시가 이 힌트를 따르지 않을 수도 있다. GPU는 <Link to="/cs/gpu/sm-warp-scheduling-and-issue#latency-hiding">여러 워프와 명령, 메모리 요청을 동시에 진행</Link>해 대기도 줄인다.
          </p>
          <p>
            너무 일찍 가져온 값은 쓰기 전에 캐시에서 밀려날 수 있다. 너무 늦게 요청하면 도착을 기다려야 한다. L2 캐시 50MB를 SM 132개로 나누면 한 곳에 약 379KB다. 캐시가 얼마나 붐빌지 가늠하는 값이고 각 SM에 이만큼씩 할당되지는 않는다. 실제로 쓸 때까지 값이 남는지는 프로파일러의 적중률로 확인한다.
          </p>
        </div>
        <ProgressiveDetail
          title="공유 메모리와 L2 캐시는 얼마나 앞서 읽을 수 있을까?"
          preview="공유 메모리에서는 미리 읽는 거리보다 한 칸이 더 필요하다. L2 힌트는 별도 칸을 쓰지 않지만 도착이나 잔류를 보장하지 않는다."
        >
          <p>
            공유 메모리의 S칸을 돌려 쓰면 다음 값을 가져오는 쪽이 값을 쓰는 쪽보다 S−1개 앞선다. 이 거리가 ⌈L/C⌉ 이상이어야 하므로 S ≥ ⌈L/C⌉ + 1이다. 한 칸을 늘릴 때마다 타일 한 벌을 더 담을 공유 메모리가 든다.
          </p>
          <p>
            L2에 미리 읽어 두면 공유 메모리를 차지하지 않아 더 멀리 앞서 요청할 수 있다. 도착을 기다리는 동기화 지점이 없어 실제로 읽을 때 캐시에 남아 있기를 기대할 뿐이다. CUTLASS에서는 다음 타일의 TMA 복사를 요청하기 전에 그다음 타일을 L2로 미리 읽게 하는 식으로 두 방법을 함께 쓴다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="overlap" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          타일 100개를 읽으며 계산하면 왜 120.8µs가 걸릴까
        </h2>
        <PipelineGanttViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 타일을 읽는 동안 다른 타일을 계산하고 그 앞 타일의 결과를 쓴다. 읽기와 계산에만 주목하면 차례로 할 때는 두 시간을 더한다. 완전히 겹칠 때는 더 오래 걸리는 쪽이 다음 타일을 처리하는 간격을 정한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            타일 하나를 읽는 데 1.2µs, 계산하는 데 0.8µs가 걸린다고 하자. 차례로 하면 한 타일에 2.0µs, 100개에 200µs다.
            </p><p>두 칸짜리 파이프라인에서 첫 타일을 읽는 1.2µs와 마지막 타일을 계산하는 0.8µs는 그대로 남는다. 가운데 99구간은 읽기와 계산을 겹쳐 한 구간이 max(1.2, 0.8) = 1.2µs다. 모두 더하면 1.2 + 99 × 1.2 + 0.8 = 120.8µs다.
          </p>
        </div>
        <KernelSumMaxViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            커널 전체에서도 루프라인 모형처럼 두 시간을 비교할 수 있다. 앞선 행렬 곱셈은 출력 160MiB를 옮기는 데 약 50.1µs, 계산에 약 139.0µs가 든다. 두 항만 보면 차례로 할 때는 약 189.1µs, 완전히 겹치면 약 139.0µs다. 출력을 32MiB로 줄여 10.0µs에 옮겨도 더 긴 계산 시간은 그대로다.
          </p>
          <p>
            GPU 사이 통신도 같은 원리로 겹칠 수 있다. 예를 들어 NCCL로 여러 GPU의 값을 모아 합치고 다시 나누는 동안 다음 층에서 독립적으로 할 계산을 진행한다. 복사 엔진과 커널을 겹치는 조건은 <Link to="/cs/gpu/cuda-sync-streams#streams">CUDA 스트림의 실행 순서</Link>에서 확인할 수 있다.
          </p>
          <p>
            충분히 겹치려면 이동과 계산이 서로 다른 자원을 써야 한다. TMA와 텐서 코어, 복사 엔진과 SM은 서로 다른 자원을 쓴다. 일반 읽기 명령은 워프가 계산 명령을 내보낼 자리를 함께 써서 그만큼 덜 겹친다. 앞의 세 층 그림은 처음 읽고, 계산과 이동을 겹치고, 마지막 계산을 마치는 시간을 차례로 보여 준다.
          </p>
        </div>
        <ExplainedFormula
          question="이동과 계산을 겹치면 커널 실행 시간이 얼마나 줄어들까?"
          idea="이동량을 대역폭으로 나누고 연산량을 최대 처리량으로 나눈다. 차례로 일할 때는 두 시간을 더한다. 서로 다른 자원이 동시에 일하면 두 시간 중 긴 쪽이 전체 시간을 좌우한다."
          mobileFormula={String.raw`\begin{aligned}T_{\text{serial}}&=\frac B{\mathrm{BW}}+\frac F P\\ T_{\text{overlap}}&\approx\max\!\left(\frac B{\mathrm{BW}},\frac F P\right)\\&\quad+T_{\text{fill}}\end{aligned}`}
          formula={String.raw`\begin{aligned}
T_{\text{serial}} &= \frac{B}{\mathrm{BW}} + \frac{F}{P} \\
T_{\text{overlap}} &\approx \max\!\left(\frac{B}{\mathrm{BW}},\ \frac{F}{P}\right) + T_{\text{fill}}
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
T_{\text{serial}} &= \underbrace{\frac{B}{\mathrm{BW}}}_{\text{이동 시간}} + \underbrace{\frac{F}{P}}_{\text{계산 시간}} \\
T_{\text{overlap}} &\approx \underbrace{\max\!\left(\frac{B}{\mathrm{BW}},\ \frac{F}{P}\right)}_{\text{두 시간 중 긴 쪽}} + \underbrace{T_{\text{fill}}}_{\text{첫 타일 읽기}}
\end{aligned}`}
          operations={[
            { expression: String.raw`\frac{B}{\mathrm{BW}}`, annotation: ["옮길 양과 대역폭의 단위를 맞춘다.", "160MiB는 167.77MB다. 3.35TB/s로 나누면 약 50.1µs다."] },
            { expression: String.raw`\frac{F}{P}`, annotation: ["연산량을 최대 처리량으로 나눈다.", "137.44GFLOP ÷ 989TFLOP/s ≈ 139.0µs다."] },
            { expression: String.raw`\max(\cdot,\cdot)`, annotation: ["겹치는 구간은 긴 쪽을 따른다.", "50.1과 139.0 중 큰 값은 139.0µs다. 더하면 189.1µs다."] },
            { expression: String.raw`T_{\text{fill}}`, annotation: ["첫 타일을 읽을 때는 아직 계산을 시작할 수 없다.", "타일 하나에 1.2µs라면 처음 1.2µs를 따로 센다."] },
          ]}
          terms={[
            { symbol: "B", name: "전송량", description: "커널이 전역 메모리와 주고받는 바이트 수다. 공유 메모리에 옮겨 두거나 커널을 합쳐 줄일 수 있다." },
            { symbol: String.raw`\mathrm{BW}`, name: "대역폭", description: "해당 메모리에서 실제로 낼 수 있는 전송률이다. 예시에는 HBM의 상한 3.35TB/s를 쓴다. 접근 순서에 따라 실제 속도는 낮아진다." },
            { symbol: "F", name: "부동소수점 연산 수", description: "커널이 실행하는 부동소수점 연산 수다. 행렬 곱셈이면 2MNK로 센다." },
            { symbol: "P", name: "최대 처리량", description: "해당 자료형에서 텐서 코어의 최대 처리량이다. 이 H100 예에서는 희소성을 쓰지 않는 BF16의 989TFLOP/s다." },
            { symbol: String.raw`T_{\text{fill}}`, name: "처음 채우는 시간", description: "첫 타일이 도착할 때까지 걸리는 시간이다. 타일 수가 많아지면 전체 시간에서 차지하는 비중이 작아진다." },
          ]}
          assumptions={["이동과 계산은 서로 다른 자원을 쓰고 명령을 내보낼 자리를 두고 다투지 않는다고 가정한다.", "예시의 대역폭과 처리량은 상한이다. 프로파일러로 실제 값을 따로 잰다. 처음 읽는 시간을 더한 식은 계산이 더 긴 경우에 맞춘 근사식이다. 읽기가 더 길면 첫 읽기와 마지막 계산을 따로 센다."]}
          interpretation="충분히 겹치면 두 항 중 큰 쪽을 줄여야 효과가 난다. B/BW가 크면 옮길 양을 줄이고 F/P가 크면 계산을 더 빨리 끝낼 방법을 찾는다."
        />
        <StageRingViz />
        <AlgorithmBlock
          title="타일 T개를 S칸에 돌려 받으며 읽기와 계산, 쓰기를 겹치는 순서"
          input={["tiles[0..T)는 전역 메모리의 입력 타일이다.", "smem[S]는 공유 메모리에서 돌려 쓰는 칸이다. 두 칸 이상을 쓰고 각 칸에 찼는지 비었는지 알리는 동기화 지점을 둔다.", "acc는 스레드마다 레지스터에 둔 누산값이다. out_frag는 다음에 쓸 조각이다.", "load(k, s)는 cp.async나 TMA로 타일 k를 s칸에 비동기로 옮긴다."]}
          steps={[
            { code: "for s = 0; s < min(S−1, T); s++:  load(s, s)", note: "먼저 S칸 가운데 S−1칸만 채운다. 한 칸을 비워야 첫 반복에서 다음 타일을 중복 없이 요청할 수 있다." },
            { code: "for k in 0..T:  wait(full[k % S])", note: "타일 k가 도착할 때까지 기다린다. 이미 받아 뒀다면 거의 멈추지 않는다." },
            { code: "  if k + S - 1 < T:  wait(empty[(k+S-1) % S]);  load(k+S-1, (k+S-1) % S)", note: "타일 k를 계산하기 전에 S−1개 뒤의 타일을 요청한다. 처음 S−1칸만 채웠으므로 k가 0이어도 같은 타일을 다시 받지 않는다." },
            { code: "  frag = ldmatrix(smem[k % S]);  acc = mma(frag, acc)", note: "공유 메모리에서 조각을 읽어 계산한다. 두 입력을 공유 메모리에 둔 wgmma라면 ldmatrix를 생략하고 기술자로 읽는다." },
            { code: "  arrive(empty[k % S])", note: "읽기를 끝낸 칸을 다음 타일을 가져올 쪽에 돌려준다. 이 신호가 늦으면 다음 읽기가 멈춘다." },
            { code: "  if tile k 가 출력 경계이면:  out_frag = epilogue(acc);  store_async(out_frag);  acc = 0", note: "레지스터에서 편향과 활성화 함수를 적용하고 비동기 쓰기를 요청한다. 다음 타일의 계산과 겹쳐 쓸 수 있다." },
          ]}
          repeatUntil="k가 T에 이르면 남은 쓰기가 끝날 때까지 기다린다. 파이프라인이 차면 타일 k+S−1을 읽고 k를 계산하며 앞서 끝낸 타일 k−1의 결과를 동시에 쓸 수 있다."
          output="출력 타일을 모두 얻는다. 매 타일에 읽기와 계산, 쓰기가 한 번씩 있고 자원이 독립이면 총시간은 세 시간의 합에 (T−1) × 세 시간 중 가장 긴 값을 더한 값에 가까워진다. 쓰기를 뺀 100개 예에서는 1.2 + 0.8 + 99 × 1.2 = 120.8µs다. 차례로 실행할 때의 T × 세 시간의 합에서 이 시간을 빼면 겹쳐서 아낀 시간이다."
        />
      </section>

      <section id="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          사양으로 계산한 시간과 실제 시간은 어떻게 다를까
        </h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            CUDA 모범 사례 안내서는 공유 메모리에서 같은 값을 여러 번 쓰고 순서를 바꾸는 예와 비동기 전송으로 계산과 이동을 겹치는 예를 든다. PTX 명령어 규격에는 ldmatrix의 8 × 8 행렬과 .x4 형식, L2를 대상으로 삼는 미리 읽기 명령이 나온다.
          </p>
          <p>
            H100 SXM 예의 상한은 전송률 3.35TB/s와 희소성을 쓰지 않는 BF16 연산의 989TFLOP/s다. 공유 메모리의 클록당 128바이트는 충돌이 없을 때 뱅크 32개가 4바이트씩 보낸다고 본 값이다. 0.32µs와 37.6ns, 50.1µs와 139.0µs는 이 조건으로 계산했다.
          </p>
          <p>
            행렬을 곱한 다음 편향을 더하고 GELU를 적용할 때의 160MiB와 32MiB는 자료형과 행렬 크기로 구했다. 실제로 옮긴 양과 줄어든 시간은 프로파일러로 확인해야 한다.
          </p>
        </div>
        <div id="paper-cuda-best-practices-staging" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · CUDA C++ Best Practices Guide · Shared Memory in Matrix Multiplication · Asynchronous and Overlapping Transfers with Computation"
            citeKey={1}
            href="https://docs.nvidia.com/cuda/cuda-c-best-practices-guide/index.html"
          >
            전역 메모리에서 한 번 읽은 값을 여러 스레드가 다시 쓰게 하고 접근 순서를 바꾸는 예를 설명한다. 비동기 전송과 스트림으로 이동과 계산을 겹치는 조건도 다룬다. 본문의 시간은 이 글에서 계산했다.
          </CitationBlock>
        </div>
        <div id="paper-ptx-ldmatrix-prefetch" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · PTX ISA · ldmatrix · wgmma.mma_async · prefetch · cp.async.bulk.prefetch.tensor"
            citeKey={2}
            href="https://docs.nvidia.com/cuda/parallel-thread-execution/index.html#warp-level-matrix-load-instruction-ldmatrix"
          >
            ldmatrix가 8 × 8칸의 16비트 행렬을 한 장과 두 장, 네 장씩 워프에 나눠 싣는 .x1과 .x2, .x4 형식을 확인했다. wgmma의 B는 공유 메모리 기술자, A는 명령 형태에 따라 기술자나 레지스터 조각을 쓴다. 누산값은 레지스터에 남는다. L2 미리 읽기는 도착을 보장하지 않는 힌트로만 다룬다.
          </CitationBlock>
        </div>
        <div id="paper-cuda-tma-tensor-copy" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · CUDA Driver API · cuTensorMapEncodeTiled · l2Promotion"
            citeKey={3}
            href="https://docs.nvidia.com/cuda/cuda-driver-api/group__CUDA__TENSOR__MEMORY.html"
          >
            다차원 텐서를 복사할 때 지정하는 상자와 보폭, TMA가 L2에 64바이트와 128바이트, 256바이트 단위로 읽도록 힌트를 주는 설정을 설명한다.
          </CitationBlock>
        </div>
        <div id="paper-h100-spec" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · H100 Tensor Core GPU 제품 사양 · Hopper Tuning Guide"
            citeKey={4}
            href="https://www.nvidia.com/en-us/data-center/h100/"
          >
            H100 SXM 예에서 HBM3의 최대 대역폭은 3.35TB/s다. FP16과 BF16의 최대 처리량은 희소성을 쓰지 않을 때 989TFLOP/s, 쓸 때 1,979TFLOP/s다. L2는 50MB이고 SM당 공유 메모리는 228KB다. SXM5 예의 SM 132개와 클록 1.7GHz를 적용해 단위를 맞춰 계산했다. 원문 확인일은 2026년 11월 2일이다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          <Link to="/cs/gpu/warp-specialization-and-async-pipelines">워프의 역할 분담과 비동기 파이프라인</Link>에서 앞선 타일을 받는 방법을 다룬다. 병목은 <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline#roofline-bound">루프라인 모형</Link>으로 판정하고 연산을 묶을 범위는 <Link to="/cs/gpu/cuda-kernel-fusion">커널 융합</Link>에서 살펴본다.
        </p>
      </section>
    </div>
  );
}
