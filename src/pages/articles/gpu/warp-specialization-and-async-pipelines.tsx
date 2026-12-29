import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROOF } from "./warp-specialization-and-async-pipelines/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import WarpSpecializationAndAsyncPipelinesViz from "./warp-specialization-and-async-pipelines/viz/WarpSpecializationAndAsyncPipelinesViz";
import RegisterBudgetViz from "./warp-specialization-and-async-pipelines/viz/RegisterBudgetViz";
import AsyncCopyCountViz from "./warp-specialization-and-async-pipelines/viz/AsyncCopyCountViz";
import WgmmaTileViz from "./warp-specialization-and-async-pipelines/viz/WgmmaTileViz";
import StageTimelineViz from "./warp-specialization-and-async-pipelines/viz/StageTimelineViz";
import MbarrierPhaseViz from "./warp-specialization-and-async-pipelines/viz/MbarrierPhaseViz";
import PingPongViz from "./warp-specialization-and-async-pipelines/viz/PingPongViz";

function StageBudgetViz() {
  return (
    <NumericPath
      title="입력을 받는 1.2µs 동안 0.3µs짜리 계산을 몇 번 할까"
      steps={[
        {
          label: "입력 한 벌이 도착할 때까지",
          value: "1.2µs",
          detail: "HBM을 오가는 지연과 전송 시간을 합쳐 1.2µs로 가정한다.",
        },
        {
          label: "그동안 끝낼 수 있는 계산",
          value: "1.2 ÷ 0.3 = 4",
          detail: "시간끼리 나누면 단위가 사라진다. 한 벌을 기다리는 동안 네 번 계산할 수 있다.",
        },
        {
          label: "지금 계산 중인 한 칸 추가",
          value: "4 + 1 = 5칸",
          detail: "전송 중인 네 벌에 계산 중인 한 벌을 더한다.",
        },
        {
          label: "입력에 쓸 공유 메모리",
          value: "5 × 32KiB = 160KiB",
          detail: "한 칸에 A와 B를 16KiB씩 둔다.",
        },
      ]}
    />
  );
}

/**
 * Warp specialization 과 asynchronous pipeline: TMA, wgmma, stage ring
 *
 * 한 threadblock 의 warp 를 producer 와 consumer 로 나누고, producer 가 cp.async·TMA 로
 * shared memory stage 를 채우는 동안 consumer warpgroup 이 wgmma 를 내며, 둘 사이를 mbarrier 의
 * full·empty 쌍이 잇는 multi-stage pipeline 의 mechanism 을 소유한다.
 * Stage 수를 shared memory 예산에서 정하는 산수는 /gpu/cutlass-collectives-and-tile-schedulers#pipeline-stages 가,
 * Hopper 의 TMA·cluster 개요는 /gpu/gpu-arch-hopper#tma 가 소유한다.
 */
export default function WarpSpecializationAndAsyncPipelinesArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="warp-specialization" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한쪽이 다음 입력을 가져오는 동안 다른 쪽이 계산한다
        </h2>
        <WarpSpecializationAndAsyncPipelinesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            행렬곱에 쓸 입력 한 벌을 가져오는 데 1.2µs, 계산하는 데 0.3µs가 걸린다고 가정한다. 같은 워프가 매번 도착을 기다린 뒤 계산하면 한 벌에 1.5µs가 걸린다. 이 중 텐서 코어가 계산하는 시간은 0.3µs뿐이다.
          </p>
          <p>
            다음 입력은 미리 요청해 두면 어떨까. 한쪽은 다음에 계산할 조각인 타일을 계속 가져오고 다른 쪽은 이미 도착한 타일로 계산한다. 공유 메모리에 여러 칸을 두면 한 칸을 읽는 동안 다른 칸을 채울 수 있다.
          </p>
          <p>
            이처럼 한 스레드 블록 안에서 워프마다 다른 일을 맡기는 방식을 <strong>워프 특화</strong>라고 한다. 데이터를 가져오는 쪽을 생산자, 계산하는 쪽을 소비자라고 부른다.
          </p>
          <p>
            호퍼용 CUTLASS의 핑퐁 행렬곱 커널은 블록 하나에 스레드 384개를 둔다. 128개씩 세 워프 그룹을 만든다. 0번이 입력을 준비하고 1번과 2번이 계산한다.
          </p>
          <p>
            0번 그룹 안에서도 워프마다 주 반복문의 입력 복사와 타일 배정, 마무리 단계인 에필로그의 입력 복사를 나눠 맡는다. 주 반복문에서 텐서 메모리 가속기(TMA)에 복사를 요청하는 명령은 대표로 뽑힌 레인 하나가 낸다.
          </p>
        </div>
        <RegisterBudgetViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            SM 하나의 레지스터 65,536개를 스레드 384개에 똑같이 나누면 하나에 약 170개가 돌아간다. 하지만 입력 복사를 맡은 쪽보다 부분합을 쌓는 쪽에 더 많은 자리가 필요하다.
          </p>
          <p>
            <code>setmaxnreg</code>로 스레드당 상한을 생산자 쪽은 40개, 소비자 쪽은 232개로 조정한다. 모두 합쳐 <code>40 × 128 + 232 × 256 = 64,512</code>개다. 65,536개 안에서 계산 쪽에 더 많은 자리를 줄 수 있다.
            </p><p>40개와 232개는 이 커널이 택한 값이다. 레지스터를 더 많이 쓰는 구성에서는 24개와 240개로 나눈다. 명령은 워프 그룹 전체가 함께 실행하고, 한쪽에서 돌려준 레지스터를 같은 블록의 다른 쪽이 받는다.
          </p>
          <p>
            <Link to="/cs/gpu/gpu-arch-hopper#tma">호퍼의 TMA</Link>에서 본 복사와 계산이 여기서 만난다. 생산자가 비동기로 복사하고 소비자가 wgmma로 계산할 때 둘은 같은 칸을 돌려 쓴다. 언제 읽고 언제 덮어쓸지는 mbarrier로 알린다.
          </p>
        </div>
        <TermBreakdown
          title="한 칸을 누가 채우고 누가 비울까"
          description="같은 커널에서 워프 그룹 번호에 따라 역할을 나눈다. 공유 메모리의 칸마다 mbarrier로 진행 상황을 알린다."
          items={[
            { term: "생산자 워프", description: "행렬곱 대신 전역 메모리의 A와 B를 공유 메모리의 빈 칸으로 옮기는 일을 맡는다.", example: "호퍼의 0번 그룹에서 스레드 하나가 TMA 명령 두 개를 내서 32KiB를 채운다.", boundary: "다 찼으면 빈 칸을 알리는 신호를 기다린다. 얼마나 앞서 요청할 수 있는지는 칸 수에 달렸다." },
            { term: "소비자 워프", description: "도착한 입력을 읽어 텐서 코어에 계산을 맡기고 누산값을 레지스터에 담는다.", example: "한 타일을 나눠 계산하는 예에서 1번과 2번 그룹은 64 × 128씩 맡아 스레드마다 FP32 값 64개를 담는다.", boundary: "입력이 다 왔다는 신호를 받은 다음 읽는다. 읽기를 끝냈다고 알려야 생산자가 그 칸을 다시 쓸 수 있다." },
            { term: "워프 특화 파이프라인", description: "한 칸에서 계산하는 동안 나머지 S−1칸에 입력을 미리 요청하는 방식이다.", example: "네 칸이면 생산자가 소비자보다 최대 세 벌 앞서 요청할 수 있다.", boundary: "K 방향의 타일이 칸 수보다 적으면 한 바퀴를 다 쓰지 못해 미리 채우는 이득이 줄어든다." },
          ]}
        />
        <ContentBoundary article="warp-specialization-and-async-pipelines" />
      </section>

      <section id="async-copy" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          cp.async와 TMA는 입력을 공유 메모리로 바로 옮긴다
        </h2>
        <AsyncCopyCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            보통은 전역 메모리에서 읽은 값을 레지스터에 받아 다시 공유 메모리에 쓴다. 비동기 복사를 쓰면 그 값을 레지스터에 따로 담을 필요가 없다. 스레드는 복사를 요청한 뒤 다음 명령으로 넘어가고 도착 여부는 나중에 확인한다.
          </p>
          <p>
            암페어부터 쓸 수 있는 <code>cp.async</code>는 한 스레드가 4바이트, 8바이트 또는 16바이트씩 옮긴다. <code>cp.async.commit_group</code>으로 요청을 묶고 <code>cp.async.wait_group N</code>으로 가장 최근 N개 이하의 묶음만 남을 때까지 기다린다.
            </p><p>스레드 128개가 16바이트씩 옮기면 한 번에 2KiB다. 32KiB를 다 채우려면 각자 16번 복사한다. 스레드별 발행 횟수를 더하면 2,048번이다. 각 스레드가 복사할 주소도 구한다.
          </p>
          <p>
            호퍼의 TMA는 주소 계산까지 맡는다. 호스트가 <code>cuTensorMapEncodeTiled</code>로 128바이트짜리 텐서 맵을 만든다. GPU의 스레드 하나가 <code>cp.async.bulk.tensor</code> 한 번으로 맵에 표시한 직사각형 구역 하나를 옮길 수 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            TMA 기술자인 텐서 맵은 원소 형식, 1~5개 축의 크기와 간격, 옮길 구역의 크기, 스위즐과 경계 밖을 채우는 방법을 담는다. 한 구역의 각 축 길이는 최대 256이다.
            </p><p>128 × 64개의 BF16 값은 16KiB다. A와 B를 각각 한 번씩 옮기면 두 번에 32KiB를 채운다. 스레드별 발행을 합친 2,048번에서 2번으로 약 천 분의 일로 줄어든다. 한 워프 안에서 대표 스레드 하나가 맡을 수 있다. 실행 시간도 같은 비율로 줄어든다는 뜻은 아니다.
          </p>
          <p>
            TMA는 비동기 프록시라는 별도 경로로 메모리에 접근한다. 일반 스레드가 쓴 값을 TMA가 읽을 때 두 접근 사이에 <code>fence.proxy.async</code>를 둬 순서를 정한다. 전역 메모리에서 공유 메모리로 복사한 뒤에는 mbarrier에 도착한 바이트 수를 알린다.
          </p>
          <p>
            TMA가 128바이트 스위즐로 위치를 섞었다면 wgmma가 읽을 때도 행렬 기술자에 같은 설정을 쓴다. 위치를 정하는 XOR 규칙은 <Link to="/cs/gpu/cutlass-gemm-hierarchy-and-cute-layouts#swizzle">공유 메모리의 스위즐</Link>에서 확인할 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="한 명령이 옮기는 양과 완료를 확인하는 방법"
          items={[
            { term: "cp.async", description: "암페어 이후 한 스레드가 전역 메모리에서 공유 메모리로 4바이트, 8바이트 또는 16바이트를 직접 옮긴다.", example: "32KiB를 옮길 때 스레드 128개가 16바이트씩 16번 요청한다. 각자 commit_group과 wait_group으로 완료를 확인한다.", boundary: "전송량에 따라 스레드가 낼 명령과 주소를 계산할 횟수가 늘어난다." },
            { term: "TMA와 cp.async.bulk.tensor", description: "호퍼에서는 스레드 하나가 텐서 맵의 구역 하나를 통째로 옮기도록 요청한다.", example: "128 × 64 BF16 조각 16KiB를 한 명령으로 가져온다. mbarrier의 expect_tx와 complete_tx로 바이트를 센다.", boundary: "호스트에서 만든 맵의 전송 구역은 축마다 최대 256개다. 이 예의 전역 주소와 행 간격은 16바이트 경계에 맞춘다." },
            { term: "텐서 맵", description: "자료형과 각 축의 크기와 간격, 전송 구역, 스위즐과 경계 밖 처리 방법을 담는 128바이트 객체다.", example: "4,096 × 4,096 BF16 행렬에 (64,128) 구역과 128바이트 스위즐을 적고 한 맵으로 주 반복문에서 A의 여러 조각을 옮긴다.", boundary: "커널에 __grid_constant__ 인자로 넘기거나 상수 메모리에 둔다. 전역 메모리에 두면 맵에 쓴 값이 보이도록 추가 동기화가 필요하다." },
          ]}
        />
      </section>

      <section id="warpgroup-wgmma" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          워프 네 개가 wgmma 명령 하나를 함께 실행한다
        </h2>
        <WgmmaTileViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            워프 그룹은 번호가 4의 배수인 워프에서 시작해 연속한 워프 네 개를 묶는다. 호퍼의 <code>wgmma.mma_async</code>에는 이 그룹의 스레드 128개가 함께 참여한다. 암페어의 <code>mma.sync</code> 예에서는 한 워프가 16 × 8을 계산했다. 여기서는 64 × N을 계산하며 N은 8에서 256까지 8씩 늘릴 수 있다.
          </p>
          <p>
            이 예에서는 wgmma가 A와 B를 공유 메모리에서 직접 읽는다. 행렬 기술자에 읽을 위치와 스위즐을 담고 결과를 누산할 레지스터를 지정한다. 입력이 도착하면 <code>ldmatrix</code>로 따로 읽어 들이지 않고 바로 계산할 수 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            이번에는 두 소비자 그룹이 같은 타일을 나눠 맡는다. 서로 다른 출력 타일을 번갈아 맡는 핑퐁 방식과 구별한다. 128 × 128 × 64에서 M 방향을 반씩 나누면 한 그룹이 64행 128열을 맡는다. <code>wgmma.m64n128k16</code>으로 K를 16씩 진행하므로 그룹마다 64 ÷ 16 = 4번 실행한다.
          </p>
          <p>
            한 그룹의 누산값은 64 × 128 = 8,192개다. 스레드 128개가 8,192 ÷ 128 = 64개씩 레지스터에 담는다. 블록이 맡은 출력을 128 × 256으로 키우면 각자 128개를 담는다. 앞의 예에서 상한 232개를 잡았을 때 누산값만으로 128개를 쓰는 셈이다.
          </p>
          <p>
            비동기 명령은 계산이 끝나기 전에 다음 명령을 낼 수 있다. <code>wgmma.fence</code>는 앞서 레지스터에 접근한 일과 wgmma가 같은 레지스터를 쓰는 일의 순서를 정한다. 공유 메모리를 준비할 때 쓰는 <code>fence.proxy.async</code>와 역할이 다르다.
            </p><p>여러 명령을 <code>wgmma.commit_group</code>으로 묶고 <code>wgmma.wait_group N</code>으로 최근 N개 이하만 남도록 기다린다. CUTLASS 예처럼 한 묶음을 남기면 앞의 계산을 끝내는 동안 다음 칸의 명령을 낼 수 있다.
          </p>
          <p>
            누산값은 여전히 스레드마다 정해진 자리에 나뉜다. <Link to="/cs/gpu/cutlass-gemm-hierarchy-and-cute-layouts#tile-hierarchy">MMA 명령이 결과를 나누는 규칙</Link>처럼 wgmma의 배치도 PTX ISA에서 정한다.
          </p>
        </div>
      </section>

      <section id="stage-pipeline" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          계산 한 번에 0.3µs가 걸리면 입력을 몇 벌 미리 가져올까
        </h2>
        <StageTimelineViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            공유 메모리에 같은 크기의 칸을 S개 둔다. 생산자가 0번부터 차례로 채워 S−1번을 지나면 다시 0번으로 돌아온다. 소비자도 같은 순서로 읽는다. 이렇게 돌려 쓰는 원형 버퍼가 두 칸이면 이중 버퍼, 세 칸이면 삼중 버퍼다. 칸 하나가 파이프라인의 한 단계에 해당한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 벌이 도착하기까지 걸리는 시간을 L, 한 벌을 계산하는 시간을 C라고 하자. C마다 다음 벌을 요청해서 그 간격으로 계속 받을 수 있다고 가정한다. 계산이 끊기지 않으려면 도착을 기다리는 입력이 적어도 ⌈L/C⌉벌 필요하다. 계산 중인 칸까지 더하면 <code>S ≥ ⌈L/C⌉ + 1</code>이다.
          </p>
          <p>
            128 × 128 × 64 타일의 연산량은 곱셈과 덧셈을 따로 세서 <code>2 × 128 × 128 × 64 ≈ 2.1 MFLOP</code>이다. H100 SXM의 BF16 밀집 연산 최고치 약 989 TFLOP/s를 SM 132개로 나누면 하나에 약 7.5 TFLOP/s다. 이 속도를 온전히 쓴다고 계산하면 한 벌에 약 0.28µs다.
            </p><p>앞에서 정한 예제의 계산 시간은 <strong>0.3µs</strong>이고 HBM을 오가며 전송하는 시간은 <strong>1.2µs</strong>다. 둘 다 측정값은 아니다. 1.2 ÷ 0.3 = 4이므로 입력 네 벌을 미리 요청하고 한 벌을 계산한다. 모두 다섯 칸에 <code>5 × 32KiB = 160KiB</code>를 쓴다.
            </p><p>필요한 칸 수는 나눗셈 뒤에 올림하므로 계산 시간을 반올림하면 결과가 달라질 수 있다. 0.28µs를 그대로 넣으면 1.2 ÷ 0.28이 4를 넘어 여섯 칸이 나온다.
          </p>
          <p>
            H100에서 한 블록의 공유 메모리는 최대 227KiB다. 입력만 따지면 32KiB씩 최대 일곱 벌이다. 에필로그와 배리어에 남길 공간에 따라 더 줄어든다. <Link to="/cs/gpu/cutlass-collectives-and-tile-schedulers#pipeline-stages">공유 메모리에 들어가는 입력의 수</Link>에서 StageCountAutoCarveout이 계산하는 방법을 다룬다.
          </p>
          <p>
            L이 C보다 짧으면 이 모형에서는 두 칸이면 된다. K 방향의 타일이 칸 수보다 적으면 한 바퀴를 다 돌지도 못한다. 첫 절에서 네 칸으로 보여 준 그림은 칸을 채우고 비우는 순서를 보이기 위한 예다.
          </p>
        </div>
        <StageBudgetViz />
        <ExplainedFormula
          question="계산이 끊기지 않으려면 공유 메모리가 얼마나 필요할까?"
          idea="한 벌을 계산할 때마다 다음 벌을 요청한다. 도착을 기다리는 벌 수를 올림해서 구하고 읽는 중인 칸을 하나 더한다."
          formula={String.raw`\begin{aligned}
S &\ge \left\lceil \frac{L}{C} \right\rceil + 1 \\
\text{smem} &= S \cdot (B_A + B_B)
\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}S&\ge\left\lceil L/C\right\rceil+1\\B_{\mathrm{smem}}&=S(B_A+B_B)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
S &\ge \underbrace{\left\lceil \frac{L}{C} \right\rceil}_{\text{전송 중인 벌 수}} + \underbrace{1}_{\text{계산 중인 한 칸}} \\
\text{smem} &= \underbrace{S}_{\text{칸 수}} \cdot \underbrace{(B_A + B_B)}_{\text{한 벌의 바이트 수}}
\end{aligned}`}
          operations={[
            { expression: String.raw`\left\lceil L / C \right\rceil`, annotation: ["도착 시간을 계산 시간으로 나눠 올림한다.", "1.2µs를 0.3µs로 나누면 4다."] },
            { expression: String.raw`+\,1`, annotation: ["읽고 있는 칸에는 덮어쓸 수 없다.", "계산 중인 한 칸을 더 센다."] },
            { expression: String.raw`S \cdot (B_A + B_B)`, annotation: ["한 칸에 A와 B 한 벌을 둔다.", "다섯 칸이면 5 × 32KiB = 160KiB다."] },
          ]}
          terms={[
            { symbol: "L", name: "도착 시간", description: "TMA나 cp.async를 요청하고 칸을 다 채우기까지 걸리는 시간이다. HBM을 오가는 지연과 전송 시간을 합친다." },
            { symbol: "C", name: "계산 시간", description: "소비자가 한 벌의 입력으로 wgmma를 모두 끝낼 때까지 걸리는 시간이다." },
            { symbol: "S", name: "버퍼 칸 수", description: "공유 메모리에서 돌려 쓰는 칸의 수다. 두 칸이면 이중 버퍼, 세 칸이면 삼중 버퍼다." },
            { symbol: String.raw`B_A, B_B`, name: "입력 크기", description: "한 칸에 담는 A와 B의 바이트 수다. 128 × 64개의 BF16 값은 16KiB다." },
          ]}
          assumptions={["입력마다 L과 C가 일정하고 생산자가 빈 칸을 얻어 제때 복사를 요청할 수 있다고 가정한다.", "HBM 대역폭이 포화되면 도착이 늦어져도 칸을 늘리는 것만으로는 해결되지 않는다. 옮기는 양을 줄여야 한다."]}
          interpretation="이 가정에서 대기를 가릴 수 있는 최소 칸 수를 구했다. 이미 입력이 제때 들어오면 버퍼를 더 늘려도 계산은 빨라지지 않는다. ⌈L/C⌉+1 근처에서 크기를 골라 타일을 키우거나 함께 실행할 블록을 늘릴 여유도 살핀다."
        />
      </section>

      <section id="mbarrier-handshake" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          입력이 다 왔을 때와 다 읽었을 때 한 번씩 알린다
        </h2>
        <MbarrierPhaseViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            공유 메모리의 각 칸에 64비트짜리 <code>mbarrier</code>를 두 개씩 둔다. <code>full</code>은 입력이 다 왔다고 소비자에게 알리고 <code>empty</code>는 다 읽었으니 같은 칸을 다시 써도 된다고 생산자에게 알린다. 정한 수만큼 참여자가 도착하고 남은 바이트 수도 0이 되면 다음 차례로 넘어간다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            생산자 쪽의 대표 스레드가 <code>arrive.expect_tx</code>로 도착을 알리면서 full에 32,768바이트를 기다리라고 적는다. 32KiB 한 벌에 해당하는 값이다. TMA가 A의 복사를 끝내면 <code>complete_tx</code>로 16,384바이트를 뺀다. B까지 오면 0이 된다.
          </p>
          <p>
            아직 도착하지 않은 참여자 수도 0이면 차례를 나타내는 비트가 바뀐다. <code>try_wait.parity</code>로 이번 차례가 끝났는지 확인한 소비자가 입력을 읽기 시작한다.
          </p>
          <p>
            한 바퀴 돌 때마다 같은 칸에서 기다리는 차례가 0과 1 사이를 오간다. 소비자가 2번 칸에 두 번째로 왔을 때도 0번 차례의 완료를 보면 지난번 신호를 이번 신호로 오해한다. CUTLASS가 칸 번호와 차례 비트를 함께 기록하는 이유다.
          </p>
          <p>
            <code>cp.async.mbarrier.arrive</code>는 해당 스레드가 앞서 요청한 cp.async가 모두 끝났을 때 도착을 알린다. 스레드 128개가 각자 낸 복사를 하나의 배리어로 모을 수 있다. 블록 전체를 맞추는 <code>__syncthreads</code>와 달리 여기서는 완료를 기다리는 쪽만 멈춘다. <Link to="/cs/gpu/cuda-sync-streams#overview">동기화 범위</Link>에 따라 참여자를 정한다.
          </p>
        </div>
        <AlgorithmBlock
          title="버퍼 S칸에서 K 방향으로 T벌을 처리하는 생산자와 소비자"
          input={["full과 empty를 칸마다 하나씩 둔다. full은 대표 한 명의 도착과 전송량을 센다. empty에는 소비자 워프마다 대표 한 명이 도착한다고 가정한다.", "호스트가 만든 TMA 기술자 tmap_A와 tmap_B, 칸마다 16KiB씩인 smem_A와 smem_B를 준비한다.", "배리어를 초기화하고 fence.proxy.async로 순서를 정한 뒤 참여자들이 초기화를 확인한다. write와 read는 0번 칸과 차례 0에서 시작한다.", "한 타일을 두 계산 그룹이 나눠 맡는 예시 의사코드다. 대표 스레드만 실행할 동작과 그룹이 함께 실행할 동작을 구별한다."]}
          steps={[
            { code: "producer group 0: setmaxnreg.dec 40", note: "0번 그룹의 모든 워프가 함께 상한을 낮춘다. 같은 블록에 돌려준 레지스터를 계산 쪽에서 쓴다." },
            { code: "  leader: for k in [0,T): wait(empty[write.stage], write.phase ^ 1)", note: "이제 대표 스레드가 복사를 요청한다. 처음에는 빈 칸이라 바로 통과한다. 한 바퀴 돌고 나면 소비자가 그 칸을 내놓을 때까지 기다린다." },
            { code: "    arrive.expect_tx(full[write.stage], 32768)", note: "생산자 한 명의 도착과 이 칸에 들어올 32,768바이트를 함께 기록한다." },
            { code: "    cp.async.bulk.tensor.2d smem_A[write.stage] ← tmap_A[k], full[write.stage]", note: "128 × 64 조각 16KiB의 복사가 끝나면 TMA가 complete_tx로 기다릴 바이트 수를 줄인다." },
            { code: "    cp.async.bulk.tensor.2d smem_B[write.stage] ← tmap_B[k], full[write.stage];  write++", note: "B도 16KiB다. write가 S−1을 지나면 0번 칸으로 돌아가고 차례 비트가 바뀐다." },
            { code: "consumer groups 1, 2: setmaxnreg.inc 232", note: "계산을 맡은 두 그룹도 그룹마다 모든 워프가 함께 실행한다. 그룹당 64 × 128개의 누산값과 다른 연산에 필요한 자리를 확보한다." },
            { code: "  for k in [0,T): wait(full[read.stage], read.phase)", note: "대표 한 명이 도착하고 32KiB를 모두 받아 차례 비트가 바뀔 때까지 기다린다." },
            { code: "    wgmma.fence;  4 × wgmma.m64n128k16 (smem_A[read.stage], smem_B[read.stage]) → acc;  wgmma.commit_group", note: "레지스터 접근 순서를 정하고 기술자로 공유 메모리를 읽는다. 명령을 낸 뒤 계산이 끝나기 전에 다음 일을 할 수 있다." },
            { code: "    wgmma.wait_group 1;  if k > 0: release(prev.stage)", note: "처음에는 돌려줄 칸이 없다. 이후에는 직전 칸에서 계산이 끝난 뒤 각 소비자 워프의 대표가 empty에 도착을 알린다. 방금 낸 묶음은 다음 반복과 겹친다." },
            { code: "    prev = read; read++", note: "이번 칸을 기록하고 다음 칸으로 간다. 한 바퀴를 마치면 차례도 바꾼다." },
            { code: "  wgmma.wait_group 0;  if T > 0: release(prev.stage)", note: "마지막 계산까지 마치고 남은 칸을 돌려준다." },
          ]}
          repeatUntil="T벌을 처리하면 소비자는 남은 계산을 끝내고 칸을 돌려준 뒤 에필로그로 간다. 생산자는 producer_tail에서 마지막 칸까지 소비자가 내놓는지 확인하고 끝난다."
          output="소비자 그룹마다 64 × 128개의 FP32 누산값을 얻는다. S−1칸에 요청한 입력이 제때 오면 소비자가 full에서 기다리는 시간을 줄일 수 있다."
        />
      </section>

      <section id="software-pipelining" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          입력을 처음 기다린 뒤에는 어떤 간격으로 계산할까
        </h2>
        <PingPongViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            i번째 입력을 가져오면서 i−1번째 입력으로 계산하는 방식이 소프트웨어 파이프라이닝이다. 컴파일러가 반복문의 순서를 바꾸기도 하고 GPU 커널에서 원형 버퍼와 배리어로 직접 짜기도 한다. 레지스터에 미리 받아 두거나 암페어의 cp.async와 호퍼의 TMA로 공유 메모리에 옮길 때 모두 이 원리를 쓸 수 있다.
          </p>
          <p>
            T벌을 차례로 처리하면 <code>T × (L + C)</code>가 걸린다. 64벌을 가져오는 데 한 벌당 1.2µs, 계산하는 데 0.3µs가 걸리면 <code>64 × 1.5 = 96µs</code>다.
            </p><p>다섯 칸을 쓰고 한 벌이 도착한 뒤 0.3µs마다 다음 벌을 받는다고 하자. 처음에만 1.2µs를 기다리면 <code>1.2 + 64 × 0.3 = 20.4µs</code>로 약 20µs다. 처음 기다린 시간을 64벌의 계산에 나눠 부담하는 셈이다.
            </p><p>한 벌이 오는 데 걸린 시간과 연속한 두 벌이 도착하는 간격은 다르다. 대역폭이 포화돼 다음 벌도 1.2µs마다 도착한다면 계산을 일찍 끝내고도 기다린다. 처음 기다린 시간에 64번 모두 긴 쪽의 간격을 잡는 보수적인 계산은 <code>1.2 + 64 × 1.2 = 78µs</code>다.
            </p><p>실제 도착 횟수에 맞춰 처음 도착을 따로 세면 이후 간격은 63번이다. 마지막 계산까지 <code>1.2 + 63 × 1.2 + 0.3 = 77.1µs</code>가 된다. 두 계산의 차이는 마지막에도 도착 간격 한 번을 통째로 잡았는지에 있다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            CUTLASS의 핑퐁 방식은 소비자 워프 그룹 두 개에 서로 다른 출력 타일을 맡긴다. 순서를 맞추는 배리어를 두어 한쪽이 주 반복문에서 wgmma를 실행할 때 다른 쪽은 에필로그에서 결과를 쓴다. 텐서 코어와 메모리에 쓰는 장치가 따로 있어 두 일을 겹칠 수 있다.
          </p>
          <p>
            플래시어텐션 3은 이 방법을 어텐션에 쓴다. 번호가 붙은 배리어로 첫 워프 그룹의 행렬곱을 먼저 실행하도록 순서를 정한다. 그동안 두 번째 그룹은 소프트맥스의 지수 함수를 계산한다.
          </p>
          <p>
            행렬곱에는 텐서 코어를 쓰고 지수 함수에는 다기능 연산 장치를 쓴다. 논문 저자들은 H100의 FP16 순전파에서 최고 740 TFLOP/s를 보고했다. 최고치 989 TFLOP/s의 약 75%다.
          </p>
          <p>
            계산과 전송을 겹쳐도 옮겨야 할 데이터의 총량은 그대로다. HBM이 포화돼 한 벌을 보내는 간격이 계산 시간보다 길면 칸을 더 둬도 그 간격이 남는다. 이때는 <Link to="/cs/gpu/gpu-data-movement-optimization">데이터 이동을 줄이는 방법</Link>을 살핀다.
          </p>
        </div>
        <TermBreakdown
          title="복사와 계산이 겹치려면 무엇이 필요할까"
          description="어떤 일을 함께 할지, 기다리는 시간이 얼마나 줄어드는지, 어느 워프가 맡을지 순서대로 본다."
          items={[
            { term: "소프트웨어 파이프라이닝", description: "i번째 입력을 옮기면서 i−1번째 입력으로 계산하도록 반복 순서를 바꾼다.", example: "암페어의 행렬곱은 다음 K 조각에 cp.async를 요청한 뒤 현재 조각에서 mma.sync를 실행한다.", boundary: "같은 워프에서 두 일을 맡으면 워프가 기다리는 동안 다음 계산 명령도 낼 수 없다." },
            { term: "처음 기다린 시간의 분산", description: "입력이 제때 도착하면 첫 한 벌을 기다린 뒤 계산을 이어 갈 수 있다.", example: "64벌을 다섯 칸으로 처리하면 64 × (1.2 + 0.3) = 96µs에서 1.2 + 64 × 0.3 = 20.4µs로 줄어든다.", boundary: "입력이 칸 수보다 적으면 처음 채우는 시간이 전체에서 큰 비중을 차지한다." },
            { term: "워프 특화", description: "복사와 계산을 맡는 워프를 나눠 한쪽이 기다리는 동안 다른 쪽이 일할 수 있게 한다.", example: "호퍼에서 0번 그룹이 TMA를, 1번과 2번이 wgmma를 맡는다. 핑퐁 방식에서는 두 소비자의 주 반복문과 에필로그도 엇갈린다.", boundary: "생산자가 쓰지 않는 레지스터를 돌려줘야 소비자가 누산에 쓸 여유를 늘릴 수 있다." },
          ]}
        />
        <ProgressiveDetail
          title="암페어의 cp.async와 호퍼의 TMA는 누가 완료를 확인할까?"
          preview="두 예 모두 공유 메모리를 S칸으로 나눠 돌려 쓴다. 암페어 예에서는 같은 스레드가 복사와 계산을 맡고 wait_group으로 확인한다. 호퍼 예에서는 워프의 역할을 나누고 mbarrier로 전송한 바이트 수를 확인한다."
        >
          <p>
            암페어용 CUTLASS 2.x 주 반복문의 예에서는 스레드 128개가 모두 cp.async를 낸다. 같은 스레드들이 <code>cp_async_wait&lt;S−2&gt;</code>와 <code>__syncthreads</code>를 거쳐 ldmatrix와 mma.sync를 낸다. 기다리는 워프는 새 계산 명령을 낼 수 없다. 이때 다른 블록에도 실행할 워프가 있으면 빈 시간을 메울 수 있다.
          </p>
          <p>
            호퍼용 3.x 주 반복문에서는 생산자가 TMA에 요청하고 소비자가 wgmma를 낸다. 생산자가 빈 칸을 기다려도 소비자는 이미 온 입력을 계산한다. 입력이 늦으면 소비자도 full에서 기다린다. 한 블록만 SM에 올라가도 두 역할을 나눌 수 있어 공유 메모리를 버퍼에 더 쓸 여지가 있다. 대신 mbarrier를 초기화하고 차례 비트를 관리해야 한다.
          </p>
          <p>
            두 경로는 각각 <code>sm80_mma_multistage.hpp</code>와 <code>sm90_mma_tma_gmma_ss_warpspecialized.hpp</code>에서 볼 수 있다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          명령 규격과 커널의 선택, 예제로 가정한 시간을 구분한다
        </h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            PTX ISA는 cp.async의 크기, cp.async.bulk.tensor의 차원과 발행 단위, 워프 그룹과 wgmma의 모양, mbarrier가 전송량과 차례를 세는 방식을 정의한다. setmaxnreg의 인자는 24부터 256까지 8의 배수다.
            </p><p>텐서 맵의 크기 128바이트와 구역의 축당 상한 256, 이 예의 16바이트 정렬은 CUDA 드라이버 API와 프로그래밍 안내서의 TMA 절에서 확인했다.
          </p>
          <p>
            생산자와 소비자의 역할, 레지스터 상한 40개와 232개, 핑퐁 방식에서 쓰는 순서 배리어는 CUTLASS의 <code>e13f5cd</code> 커밋을 기준으로 했다. H100의 공개 사양은 계산 시간의 규모를 가늠하는 데 썼다. 0.3µs와 1.2µs는 예제에 둔 가정이며 다섯 칸은 이 가정으로 구한 값이다.
          </p>
          <p>
            플래시어텐션 3의 740 TFLOP/s는 논문 저자들이 보고한 값이다. 여기서는 두 워프 그룹의 일을 엇갈리게 배치한 방법을 참고했다. 다른 커널의 성능은 따로 재야 한다.
          </p>
        </div>
        <div id="paper-ptx-isa-async" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · PTX ISA · cp.async, cp.async.bulk.tensor, wgmma.mma_async, mbarrier, setmaxnreg"
            citeKey={1}
            href="https://docs.nvidia.com/cuda/parallel-thread-execution/index.html"
          >
            cp.async가 4바이트, 8바이트, 16바이트씩 복사하는 규칙과 대량 복사의 비동기 프록시, mbarrier의 complete_tx를 확인했다. 워프 네 개가 한 그룹을 이루는 조건과 wgmma.m64nNk16의 N 범위 8~256, setmaxnreg의 인자 범위 24~256과 그룹 전체의 실행 조건도 확인했다.
          </CitationBlock>
        </div>
        <div id="paper-cuda-tma-guide" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · CUDA C++ Programming Guide · Asynchronous Data Copies using TMA · cuTensorMapEncodeTiled (Driver API)"
            citeKey={2}
            href="https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/async-copies.html"
          >
            대표 스레드가 대량 복사를 요청하고 expect_tx에 바이트 수를 적는 과정, fence.proxy.async가 필요한 이유, 1차원 대량 복사의 16바이트 배수 조건을 확인했다. 드라이버 API는 1~5차원과 전송 구역의 축당 최대 256개, 텐서 맵 객체의 요건을 정한다.
          </CitationBlock>
        </div>
        <div id="source-cutlass-warpspecialized" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA/cutlass · pingpong·warpspecialized mainloop · pipeline.md"
            citeKey={3}
            href="https://github.com/NVIDIA/cutlass/blob/e13f5cd4142c43efc37c2f6339923eb4a57afb99/include/cutlass/gemm/kernel/sm90_gemm_tma_warpspecialized_pingpong.hpp"
            type="code"
          >
            WarpGroupRole은 스레드 384개를 생산자 한 그룹과 소비자 두 그룹으로 나눈다. 레지스터 상한은 40개와 232개, 사용량이 많을 때는 24개와 240개다. OrderedSequenceBarrier로 차례를 맞추고 주 반복문에서 producer_acquire, TMA, consumer_wait, wgmma, consumer_release로 이어지는 순서를 확인했다.
          </CitationBlock>
        </div>
        <div id="paper-flashattention-3" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Shah, Bikshandi, Zhang, Thakkar, Ramani, Dao · FlashAttention-3: Fast and Accurate Attention with Asynchrony and Low-precision (arXiv 2407.08608, 2024)"
            citeKey={4}
            href="https://arxiv.org/abs/2407.08608"
          >
            생산자가 TMA로 입력을 받고 소비자가 wgmma로 계산한다. 두 소비자가 행렬곱과 소프트맥스를 번갈아 맡는 방법을 어텐션에 적용했다. 저자들이 H100의 FP16 연산에서 보고한 최고치는 740 TFLOP/s다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          <Link to="/cs/gpu/gpu-data-movement-optimization">데이터 이동 최적화</Link>에서 전역 메모리와 공유 메모리, 레지스터 사이의 이동을 줄이는 방법을 다룬다. 몇 칸이 들어가는지는 <Link to="/cs/gpu/cutlass-collectives-and-tile-schedulers#pipeline-stages">CUTLASS의 버퍼 단계 수 계산</Link>에서 확인할 수 있다.
        </p>
      </section>
    </div>
  );
}
