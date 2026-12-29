import ShortExplainer from "@/components/viz/ShortExplainer";
import { PROOF } from "./cutlass-collectives-and-tile-schedulers/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import StreamKBalanceViz, {
  AutotuneViz,
  ClusterMulticastViz,
  CollectiveTraceViz,
  CutlassOverviewViz,
  StageBudgetViz,
  TileSchedulerViz,
} from "./cutlass-collectives-and-tile-schedulers/viz/CutlassCollectivesAndTileSchedulersViz";
import RasterSwizzleViz from "./cutlass-collectives-and-tile-schedulers/viz/RasterSwizzleViz";
import StreamKFixupViz from "./cutlass-collectives-and-tile-schedulers/viz/StreamKFixupViz";

/**
 * CUTLASS collective·tile scheduler·Stream-K·cluster
 *
 * CollectiveMma·CollectiveEpilogue 의 계약, pipeline stage 수와 shared memory 예산,
 * tile scheduler 와 persistent loop, wave quantization 과 Stream-K, cluster launch 와 TMA multicast,
 * CUTLASS profiler 기반 autotuning 을 소유한다. Tile 계층과 CuTe layout 은
 * /gpu/cutlass-gemm-hierarchy-and-cute-layouts 가, cluster·DSM 의 hardware 정의는 /gpu/gpu-arch-hopper 가,
 * persistent worker 의 queue·residency 계약은 /gpu/cuda-persistent-kernels 가 소유한다.
 */
export default function CutlassCollectivesAndTileSchedulersArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          타일 20개를 블록 8개에 어떻게 나눌까
        </h2>
        <CutlassOverviewViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            행렬곱의 결과를 직사각형 조각인 <strong>타일</strong> 20개로 나눈다. 블록 8개가 한 타일씩 두 차례 계산하면 16개가 끝난다. 마지막에는 타일이 4개만 남아 블록 절반이 쉰다.
          </p>
          <p>
            CUTLASS에서는 <strong>타일 스케줄러</strong>가 각 블록에 일을 배정한다. 받은 타일에서 입력을 옮기고 계산해 결과를 쓰는 절차는 <strong>컬렉티브</strong>가 맡는다. 이 둘을 구분하면 빈자리를 줄이는 방법과 복사 시간을 줄이는 방법을 따로 살필 수 있다.
          </p>
          <p>
            앞 글과 행렬 크기는 같다. <code>M=512, N=640, K=256</code>이다. 여기서는 BF16 입력을 쓰고 한 번에 처리할 깊이를 64로 바꿔 타일을 <code>128 × 128 × 64</code>로 잡는다. 출력은 <code>4 × 5 = 20</code>조각이고 각 조각에서 K를 따라 <code>256 ÷ 64 = 4</code>번 반복한다.
            </p><p>블록 8개가 계속 다음 일을 맡는다고 가정한다. K를 따라 일을 더 잘게 나눠 주면 네 블록이 쉬는 시간을 줄일 수 있다. 대신 두 블록이 같은 타일의 일부를 계산하면 두 부분합을 더하는 일이 생긴다.
          </p>
        </div>
        <div data-teach-level="B">
          <TermBreakdown
            title="한 타일을 처리할 때 누가 무엇을 정할까"
            description="계산 순서와 입력을 둘 자리, 다음 타일을 고르는 규칙을 구분한다."
            items={[
              { term: "컬렉티브(Collective)", description: "출력 타일 하나에 필요한 A와 B를 옮기고 행렬 곱셈과 누산(MMA)을 거쳐 D를 쓴다.", example: "타일 (0,0)에서 한 번에 A와 B를 각각 16KiB씩 올린다. K를 따라 네 번 계산한 뒤 D를 쓴다.", boundary: "다음 타일을 고르는 일은 스케줄러가 맡는다." },
              { term: "파이프라인 단계(Stage)", description: "공유 메모리에서 A와 B의 조각 한 벌을 담을 버퍼다.", example: "입력 한 벌은 16 + 16 = 32KiB다.", boundary: "버퍼를 많이 둔다고 항상 빨라지지는 않는다." },
              { term: "타일 스케줄러(Tile scheduler)", description: "계속 다음 일을 맡는 블록에 출력 타일이나 K의 반복 구간을 할당한다.", example: "정적으로 배정하면 0번 블록은 0번, 8번, 16번 타일을 차례로 맡는다.", boundary: "실제로 어느 SM에 블록을 올릴지는 GPU가 정한다." },
            ]}
          />
        </div>
        <ContentBoundary article="cutlass-collectives-and-tile-schedulers" />
      </section>

      <section id="collectives" data-teach-level="0" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          컬렉티브는 입력을 옮기고 부분합을 쌓아 결과를 쓴다
        </h2>
        <CollectiveTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            CUTLASS 3.x의 행렬곱 커널에는 주 반복문과 마무리 단계인 에필로그를 맡는 컬렉티브가 하나씩 있다. 타일 스케줄러가 스레드 블록이나 그 묶음인 클러스터에 일을 배정하면 두 컬렉티브가 그 일을 차례로 처리한다.
          </p>
          <p>
            <Link to="/cs/gpu/cutlass-gemm-hierarchy-and-cute-layouts#mainloop-epilogue">앞 글의 주 반복문</Link>에서는 한 번 돌 때마다 입력을 복사하고 ldmatrix로 읽은 뒤 mma로 계산했다. <code>CollectiveMma</code>는 K를 따라 도는 반복 전체를 템플릿 인자로 정하는 클래스다.
            </p><p>타일과 클러스터의 모양, 버퍼 단계 수, A와 B의 공유 메모리 배치와 복사를 정할 아톰, <code>TiledMMA</code>를 지정한다. 누산값의 자료형은 TiledMMA의 C 자료형을 따른다.
          </p>
          <p>
            첫 인자 <code>DispatchPolicy</code>가 주 반복문의 종류를 고른다. 호퍼에서 <code>MainloopSm90TmaGmmaWarpSpecialized&lt;Stages, ClusterShape, Schedule&gt;</code>를 쓰면 TMA가 입력을 옮기고 wgmma가 계산한다. 복사를 요청하는 워프와 계산하는 워프를 나눠 둔다.
          </p>
          <p>
            같은 정책이라도 버퍼 단계 수나 클러스터 모양을 바꾸면 다른 커널이 만들어진다.
          </p>
          <p>
            이렇게 워프마다 일을 나누는 방식을 워프 특화라고 한다. 복사를 맡은 워프 하나가 TMA 기술자로 다음 버퍼에 A와 B를 요청한다. 계산을 맡은 워프 그룹은 도착한 값으로 wgmma를 실행한다. 각 버퍼의 배리어가 어느 차례까지 끝났는지 알린다. <Link to="/cs/gpu/gpu-arch-hopper#tma">호퍼의 TMA 파이프라인</Link>에서 이 신호를 주고받는 장치를 다룬다.
          </p>
          <p>
            <code>CollectiveEpilogue</code>는 누산값을 넘겨받아 필요하면 기존 행렬 C도 읽고 최종 결과 D를 쓴다. 호퍼에서 워프 역할을 나눈 TMA 경로에서는 결과를 공유 메모리에 두었다가 TMA로 내보낸다. 방문자 트리로 편향을 더하거나 활성화 함수를 적용할 수도 있다.
          </p>
          <p>
            두 컬렉티브가 주고받는 누산 텐서의 모양과 실행 조건이 맞으면 주 반복문과 에필로그를 따로 바꿀 수 있다.
          </p>
        </div>
        <TermBreakdown
          title="CollectiveMma의 인자가 정하는 것"
          description="각 인자를 바꾸면 공유 메모리를 얼마나 쓰고 어느 순서로 일할지가 달라질 수 있다."
          items={[
            { term: "DispatchPolicy", description: "주 반복문 종류와 버퍼 단계 수, 클러스터 모양, 커널 실행 순서를 정한다.", example: "MainloopSm90TmaGmmaWarpSpecialized<4, Shape<_2,_1,_1>, KernelTmaWarpSpecializedCooperative>", boundary: "정책에서 지원하는 GPU 세대와 실행 방식의 조합만 컴파일할 수 있다." },
            { term: "TileShape", description: "한 번에 계산할 타일의 M과 N, K 크기다.", example: "Shape<_128,_128,_64>에 BF16 입력을 쓰면 한 단계에 A와 B가 각각 16KiB다.", boundary: "TiledMMA의 명령 크기와 참여 워프 수에 맞게 나눌 수 있어야 한다." },
            { term: "SmemLayoutAtom · CopyAtom", description: "공유 메모리에서 묶음 위치를 섞는 규칙과 전역 메모리에서 공유 메모리로, 다시 레지스터로 옮길 복사 단위를 정한다.", example: "Swizzle<3,3,3>의 8 × 64 아톰과 SM90_TMA_LOAD를 쓸 수 있다. wgmma는 기술자가 가리키는 공유 메모리를 직접 읽을 수 있다.", boundary: "TMA 기술자의 스위즐 설정과 배치 아톰의 규칙이 같아야 한다." },
            { term: "CollectiveBuilder", description: "GPU 세대, 자료형, 배치, 타일과 클러스터, 단계 수와 실행 방식을 받아 필요한 인자를 채운다.", example: "StageCountAuto와 KernelScheduleAuto를 주면 공유 메모리 용량을 기준으로 단계 수를 계산한다.", boundary: "자동 계산으로는 몇 벌이 들어가는지 알 수 있다. 가장 빠른 타일은 프로파일러로 비교한다." },
          ]}
        />
      </section>

      <section id="pipeline-stages" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          입력 한 벌이 32KiB라면 몇 벌을 미리 담을까
        </h2>
        <StageBudgetViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            파이프라인의 단계 수는 공유 메모리에 동시에 둘 A와 B 조각이 몇 벌인지를 뜻한다. 버퍼가 한 벌이면 다음 값을 덮어쓰기 전에 계산을 마쳐야 한다. S벌이면 한 벌을 계산하면서 최대 S−1벌까지 앞서 요청할 수 있다. <Link to="/cs/gpu/gpu-architecture#gpu-latency-hiding-occupancy">지연 시간과 점유율</Link>에서 다룬 것처럼 값을 기다리는 동안 다른 일을 한다.
          </p>
          <p>
            128 × 128 × 64 타일에 BF16을 쓰면 A가 128 × 64 × 2바이트로 16KiB다. B도 16KiB다. 한 벌은 32KiB, 세 벌은 96KiB, 네 벌은 128KiB다.
            </p><p>H100에서 블록 하나가 쓸 수 있는 공유 메모리는 최대 227KiB다. 에필로그와 배리어에 쓸 공간, 주소 정렬에 필요한 여유도 이 안에서 마련한다.
          </p>
          <p>
            <code>StageCountAutoCarveout</code>을 쓰면 먼저 전체에서 에필로그와 텐서 맵, 스케줄러에 남길 공간을 뺀다. 한 벌의 입력 크기를 정렬 단위로 올림한 뒤 각 단계의 배리어 크기를 더한다. 남은 공간을 이 값으로 나눈 몫이 단계 수다. <code>StageCount&lt;N&gt;</code>으로 직접 지정하면 N을 쓴다.
          </p>
          <p>
            한 블록이 공유 메모리를 많이 쓰면 같은 SM에 함께 머물 수 있는 블록 수가 줄어든다. 다른 블록의 일로 대기를 메울 기회도 줄어든다. 이 예에서는 K를 따라 네 번만 돈다. 버퍼 네 벌이 들어가도 처음 채우고 마지막에 비우는 시간까지 재야 세 벌보다 빠른지 알 수 있다.
          </p>
        </div>

        <ExplainedFormula
          question="공유 메모리에 입력을 몇 벌까지 둘 수 있을까?"
          idea="입력 한 벌의 크기를 정렬 단위로 올림하고 배리어가 차지하는 크기를 더한다. 다른 용도로 남긴 공간을 제외하고 이 크기로 나눈 몫을 쓴다."
          formula={String.raw`\begin{aligned}
B_A &= bM\cdot bK\cdot e_A,\qquad B_B = bN\cdot bK\cdot e_B \\
B_{stage} &= \mathrm{align}(B_A + B_B) + B_{bar} \\
S &= \Bigl\lfloor \frac{C_{smem} - C_{carve}}{B_{stage}} \Bigr\rfloor
\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}B_A&=bM\cdot bK\cdot e_A\\B_B&=bN\cdot bK\cdot e_B\\X&=\mathrm{align}(B_A+B_B)\\B_{stage}&=X+B_{bar}\\S&=\left\lfloor\frac{C_{smem}-C_{carve}}{B_{stage}}\right\rfloor\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
B_A &= \underbrace{bM\cdot bK\cdot e_A}_{\text{A의 바이트 수}} \\
B_B &= \underbrace{bN\cdot bK\cdot e_B}_{\text{B의 바이트 수}} \\
B_{stage} &= \mathrm{align}(B_A + B_B) + \underbrace{B_{bar}}_{\text{단계별 배리어}} \\
S &= \Bigl\lfloor \frac{\underbrace{C_{smem} - C_{carve}}_{\text{남은 용량}}}{B_{stage}} \Bigr\rfloor
\end{aligned}`}
          operations={[
            { expression: String.raw`bM\cdot bK\cdot e_A`, annotation: ["타일 크기에 원소당 바이트 수를 곱한다.", "A와 B에 128 × 64 × 2바이트씩 총 32KiB가 든다."] },
            { expression: String.raw`\mathrm{align}(B_A+B_B)+B_{bar}`, annotation: ["정렬 단위에 맞추고 배리어 크기를 더한다.", "입력 한 벌과 신호를 둘 공간이 나온다."] },
            { expression: String.raw`\left\lfloor \frac{C_{smem} - C_{carve}}{B_{stage}}\right\rfloor`, annotation: ["남은 용량을 한 벌의 크기로 나눈다.", "소수점 아래를 버린 몫이 단계 수다."] },
          ]}
          terms={[
            { symbol: String.raw`bM, bN, bK`, name: "타일 크기", description: "컬렉티브가 한 번에 처리하는 M과 N, K의 크기다." },
            { symbol: String.raw`e_A, e_B`, name: "원소 크기", description: "A와 B의 원소 한 개에 드는 바이트 수다. BF16은 2바이트다." },
            { symbol: String.raw`B_{bar}`, name: "배리어 크기", description: "복사와 계산을 맡은 쪽에서 단계마다 신호를 주고받는 mbarrier가 차지하는 공간이다." },
            { symbol: String.raw`C_{smem}, C_{carve}`, name: "용량과 예약분", description: "블록당 공유 메모리 상한과 에필로그, 텐서 맵, 스케줄러에 남겨 놓을 크기다. H100의 상한은 227KiB다." },
          ]}
          assumptions={["sm90_gmma_builder의 compute_stage_count_or_override를 단순화했다. 예약할 공간과 정렬 단위는 GPU 세대에 따라 다르다.", "이 예에서 K 방향의 반복은 네 번이다. 단계 수가 반복 수에 가까워질수록 버퍼를 채우고 비우는 시간도 함께 잰다."]}
          interpretation="타일이 커지면 같은 용량에 들어가는 벌 수가 줄어든다. 같은 수의 버퍼를 둬도 타일이 커지면 SM에 함께 올라가는 블록이 줄 수 있다. 가장 빠른 단계 수는 측정해야 알 수 있다."
        />
      </section>

      <section id="tile-scheduler" data-teach-level="2" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          블록 8개가 타일을 하나씩 맡으면 마지막에 네 자리가 빈다
        </h2>
        <TileSchedulerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            출력 타일은 <code>ceil(512/128) × ceil(640/128) = 4 × 5 = 20</code>개다. 가장 단순한 방식은 타일마다 스레드 블록 하나씩을 두고 GPU가 빈 SM에 차례로 올리게 하는 것이다.
          </p>
          <p>
            블록을 계속 쓰는 방식도 있다. 이 예에서는 블록을 8개만 띄운다. 타일 하나를 끝내면 자기 번호에 8을 더해 다음 타일을 찾는다. 0번 블록은 <code>0 → 8 → 16</code>, 1번은 <code>1 → 9 → 17</code>을 맡는다. 앱은 그리드와 배정 규칙을 정하고 GPU는 실제로 어느 SM에 언제 블록을 올릴지 정한다.
          </p>
          <p>
            블록이 오래 머물며 다음 일을 맡는 조건은 <Link to="/cs/gpu/cuda-persistent-kernels#overview">지속 실행 커널</Link>에서 다룬다.
          </p>
          <p>
            같은 블록이 계속 일하면 한 타일의 에필로그를 끝내면서 다음 타일의 주 반복문을 시작할 수 있다. 핑퐁 방식은 계산을 맡은 두 워프 그룹에 서로 다른 타일을 준다. 한쪽이 결과를 쓸 때 다른 쪽은 MMA를 실행한다. 타일마다 블록을 새로 띄우면 한 블록 안에서 두 타일의 일을 이렇게 겹칠 수 없다.
          </p>
        </div>
        <RasterSwizzleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            스케줄러는 타일 번호를 (m, n) 좌표로 푸는 순서도 정한다. N 방향을 따라가면 같은 A의 행 조각을 쓰는 타일이 연달아 나온다. 위치를 섞는 크기 k를 정하면 타일 번호를 k개씩 묶고 이차원 구역을 돌면서 L2에 남은 A와 B를 다시 쓸 기회를 늘린다.
            </p><p>이 순서를 바꾸는 일도 스위즐이라고 한다. 앞 글에서는 같은 이름으로 공유 메모리에 값을 놓는 위치를 바꿨다. 여기서는 타일을 방문하는 순서가 바뀐다.
          </p>
          <p>
            블록이 한 번씩 타일을 맡는 차례를 웨이브라고 한다. 20개를 8개씩 나누면 첫 두 차례는 꽉 차고 마지막에는 4개만 남는다. 이처럼 묶음 단위로 배정해 빈자리가 생기는 현상을 웨이브 양자화라고 한다.
            </p><p>세 차례에 걸쳐 <code>3 × 8 = 24</code>자리 중 20자리를 쓴다. 채운 비율은 <code>20 ÷ 24 ≈ 83.3%</code>, 비어 있는 비율은 약 <code>16.7%</code>다.
          </p>
          <p>
            타일 수가 블록 수의 배수를 조금만 넘어도 한 차례가 더 필요하다. 반대로 타일이 아주 많으면 마지막에 비는 자리가 전체에서 차지하는 비중은 작아진다.
          </p>
          <p>
            <code>idx += grid</code>는 호퍼에서 쓰는 정적 배정의 한 예다. 블랙웰의 클러스터 실행 제어(CLC)는 아직 실행하지 않은 블록이나 클러스터의 실행을 취소하고 그 번호의 일을 가져올 수 있다. 다른 커널과 자원을 나눠 쓸 때도 한쪽에 일이 몰리는 현상을 줄이려는 방식이다.
          </p>
        </div>
        <AlgorithmBlock
          title="호퍼에서 블록이 다음 타일을 찾는 순서"
          input={["행렬과 배치의 크기 problem_shape (M, N, K, L), 타일과 클러스터의 모양 TileShape와 ClusterShape", "그리드 크기는 타일 수와 동시 실행 가능한 클러스터 수에 클러스터 크기를 곱한 값 중 작은 쪽으로 잡는다.", "방문 방향 raster_order (AlongM 또는 AlongN)와 묶음 크기를 정할 log_swizzle_size", "클러스터에 맞춰 정렬한 블록 번호 blockIdx"]}
          steps={[
            { code: "tiles = ceil(M/bM) × ceil(N/bN) × L;  idx = linear block index", note: "타일은 4 × 5 × 1 = 20개다. 0번 블록은 idx가 0일 때 시작한다." },
            { code: "while idx < tiles:", note: "is_valid()가 참인 동안 블록이 다음 일을 맡는다." },
            { code: "  (m, n, l) = decode(idx, cluster_shape, raster_order, swizzle)", note: "클러스터 안의 순번을 먼저 구한다. 나머지 번호는 스위즐로 묶은 구역에서 방문 방향을 따라 좌표로 푼다." },
            { code: "  acc = mainloop(gA(m, _, l), gB(n, _, l), k_tiles)", note: "CollectiveMma가 K를 끝까지 돌면서 다음 입력을 미리 받고 부분합을 더한다." },
            { code: "  epilogue(acc, gC(m, n, l), gD(m, n, l))", note: "CollectiveEpilogue가 방문자의 연산을 적용하고 D를 쓴다. 핑퐁 방식에서는 다른 워프 그룹이 이때 주 반복문을 실행한다." },
            { code: "  idx += grid", note: "StaticPersistentTileScheduler의 current_work_linear_idx_에 한 번에 total_grid_size_만큼 더한다. 여기서는 8을 더하므로 0번 블록이 0번, 8번, 16번을 맡는다." },
          ]}
          repeatUntil="idx가 타일 수 이상이면 블록이 끝난다. 마지막에 타일을 못 받은 블록은 먼저 끝난다."
          output="모든 출력 타일에 D를 쓴다. 여기서는 블록을 8개로 정했다. 실제로는 점유율과 동시에 올릴 수 있는 클러스터 수에 맞춰 그리드를 정한다."
        />
      </section>

      <section id="stream-k" data-teach-level="3" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          Stream-K로 계산 80회를 나누면 블록마다 10회씩 맡는다
        </h2>
        <StreamKBalanceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            타일을 통째로 주는 대신 K를 따라 도는 반복을 모두 한 줄로 늘어놓는다. Stream-K는 이 줄을 블록 수에 맞춰 나누고 블록마다 연속한 구간을 준다. 한 블록이 어떤 타일은 전부 계산하고 다른 타일은 K의 일부만 맡을 수도 있다.
          </p>
          <p>
            타일 20개에 반복이 네 번씩이므로 총 <code>20 × 4 = 80</code>회다. 블록 8개가 10회씩 맡으면 남는 일이 없다. 타일을 통째로 맡길 때 가장 오래 걸리던 블록은 세 차례에 걸쳐 12회 계산했다. 한 번에 걸리는 시간이 같고 부분합을 합치는 비용을 빼면 걸리는 시간은 <code>(12−10) ÷ 12 ≈ 16.7%</code> 줄어든다.
          </p>
          <p>
            대신 한 타일의 K를 두 블록이 나눠 가질 때는 두 부분합을 더해야 한다.
          </p>
          <p>
            10은 4의 배수가 아니다. 첫 블록이 [0,10), 다음 블록이 [10,20)을 맡으면 0부터 센 8~11번 반복에 해당하는 2번 타일이 둘로 갈린다. 끝까지 세면 2번, 7번, 12번, 17번 타일에서 경계가 걸린다.
          </p>
        </div>
        <StreamKFixupViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            호퍼용 CUTLASS의 Stream-K에서 마지막 구간이 결과를 완성하는 경로를 보자. 앞 구간은 전역 메모리의 작업 공간에 부분합을 쓰고 배리어의 값을 자기가 처리한 K 반복 수만큼 올린다. 마지막 구간은 신호를 기다렸다가 앞의 부분합을 읽어 더하고 에필로그를 한 번만 실행한다.
            </p><p>여러 부분합을 모으는 일을 따로 배정하는 경로도 있다. 그때는 참여한 구간마다 배리어의 값을 1씩 올리고 별도 작업이 부분합을 합친다.
          </p>
          <p>
            처음 두 차례는 타일을 통째로 주고 마지막에만 Stream-K로 나누는 방법도 있다. 남은 타일 4개에 반복이 네 번씩이므로 16회를 블록 8개가 두 번씩 맡는다. 남은 네 타일이 모두 갈려서 합칠 타일 수는 여전히 4개다. 부분합을 쓰고 읽는 시간, 배리어 대기와 최종 덧셈 시간이 앞에서 아낀 16.7%보다 작은지 재야 한다.
          </p>
          <p>
            <Link to="/cs/ai/moe-decode-kernel-roofline#kernel">Split-K</Link>는 타일이 모자랄 때 모든 타일의 K를 같은 수로 나눠 블록 수를 늘린다. 합칠 조각 수도 함께 늘어난다. Stream-K는 블록 수를 그리드 크기로 고정하고 구간 경계에 걸린 타일만 자르므로 그 경계에서만 부분합을 합친다.
          </p>
        </div>
        <ExplainedFormula
          question="타일을 나눌 때와 K 반복을 나눌 때 각각 몇 자리가 빌까?"
          idea="타일을 통째로 주면 마지막 차례가 덜 찰 수 있다. Stream-K는 모든 타일의 K 반복을 합친 뒤 블록 수에 맞춰 나눈다."
          formula={String.raw`\begin{aligned}
T &= \lceil M/bM \rceil \, \lceil N/bN \rceil \\
\eta_{DP} &= \frac{T}{\lceil T/g \rceil\, g} \\
I &= T \cdot \lceil K/bK \rceil,\qquad I_{cta} = \lceil I/g \rceil \\
\eta_{SK} &= \frac{I}{I_{cta}\, g}
\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}T&=\lceil M/bM\rceil\lceil N/bN\rceil\\\eta_{DP}&=\frac{T}{\lceil T/g\rceil g}\\I&=T\cdot\lceil K/bK\rceil\\I_{cta}&=\lceil I/g\rceil\\\eta_{SK}&=\frac{I}{I_{cta}\,g}\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
T &= \underbrace{\lceil M/bM \rceil \, \lceil N/bN \rceil}_{\text{출력 타일 수}} \\
\eta_{DP} &= \frac{T}{\underbrace{\lceil T/g \rceil\, g}_{\text{차례}\times\text{블록 수}}} \\
I &= \underbrace{T \cdot \lceil K/bK \rceil}_{\text{전체 반복 수}} \\
I_{cta} &= \underbrace{\lceil I/g \rceil}_{\text{블록당 최대 반복 수}},\qquad \eta_{SK} = \frac{I}{I_{cta}\, g}
\end{aligned}`}
          operations={[
            { expression: String.raw`\lceil T/g \rceil\, g`, annotation: ["타일 수를 블록 수로 나누고 올림하면 세 차례다.", "여덟 자리씩 세 차례면 3 × 8 = 24자리다."] },
            { expression: String.raw`T / (\lceil T/g \rceil\, g)`, annotation: ["일한 자리 수를 전체 자리 수로 나눈다.", "20 ÷ 24로 약 83.3%가 차고 16.7%가 빈다."] },
            { expression: String.raw`\lceil I/g \rceil`, annotation: ["모든 반복을 블록 수로 나눈다.", "한 블록에 80 ÷ 8 = 10회씩 돌아간다."] },
            { expression: String.raw`I / (I_{cta}\, g)`, annotation: ["올림 때문에 생긴 빈자리만 센다.", "10 × 8 = 80자리를 전부 써서 100%다."] },
          ]}
          terms={[
            { symbol: "T", name: "출력 타일 수", description: "M과 N을 각 방향의 타일 크기로 나눠 올림한 다음 두 수를 곱한다." },
            { symbol: "g", name: "일을 나눌 블록 수", description: "여기서는 8개다. 실제 커널에서는 점유율과 동시에 실행할 수 있는 클러스터 수를 살핀다." },
            { symbol: "I", name: "전체 반복 수", description: "K를 bK로 나누고 올림한 반복 수에 타일 수 T를 곱한다." },
            { symbol: String.raw`\eta`, name: "자리를 채운 비율", description: "일한 자리를 배정한 자리로 나눈 값이다. 1에서 이 값을 빼면 빈자리 비율이 나온다." },
          ]}
          assumptions={["타일마다 계산 시간이 같고 블록마다 일하는 속도도 같다고 가정한다.", "Stream-K에서 나눠 맡은 타일 4개의 부분합을 쓰고 읽거나 배리어에서 기다리는 시간은 뺐다."]}
          interpretation="100%는 일을 배정할 때 빈자리가 없었다는 뜻이다. 계산을 12회에서 10회로 줄여 아낀 시간과 네 타일의 부분합을 합치는 데 걸린 시간을 비교한다."
        />
      </section>

      <section id="cluster-multicast" data-teach-level="4" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          이웃한 두 블록에 같은 B를 한 번에 보낸다
        </h2>
        <ClusterMulticastViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            클러스터는 여러 블록을 같은 GPU 처리 클러스터(GPC)에 함께 올리는 단위다. 커널에 <code>__cluster_dims__</code>를 붙이거나 <code>cudaLaunchKernelEx</code>에 클러스터 크기를 지정한다. 이식 가능한 상한은 블록 8개다. H100에서는 별도 설정으로 16개까지 허용한다. 자세한 구조는 <Link to="/cs/gpu/gpu-arch-hopper#cluster">호퍼의 클러스터와 분산 공유 메모리</Link>에서 살펴볼 수 있다.
          </p>
          <p>
            클러스터의 모양을 2 × 1로 두면 M 방향으로 이웃한 두 블록에 같은 B 타일이 필요하다. 각자 요청하면 같은 B를 두 번 가져온다.
          </p>
          <p>
            TMA의 멀티캐스트는 같은 값을 여러 블록에 보낸다. B 타일 하나를 한 번 전송하면 두 블록의 공유 메모리에 B가 한 벌씩 온전히 들어간다. A 타일은 서로 달라서 각자 가져온다.
          </p>
          <p>
            같은 클러스터에서는 분산 공유 메모리(DSM)도 쓸 수 있다. <code>cluster.map_shared_rank</code>로 이웃 블록의 공유 메모리 주소를 얻어 직접 읽고 쓴다.
          </p>
          <p>
            DSM으로 블록끼리 데이터를 주고받을 수 있어도 커널이 그 경로를 택했는지는 따로 확인해야 한다. 앞에서 살펴본 호퍼용 Stream-K는 전역 메모리의 작업 공간과 배리어로 부분합을 합친다.
          </p>
          <p>
            계속 일할 블록 수도 클러스터 단위로 정한다. 동시에 올릴 수 있는 클러스터 수에 클러스터당 블록 수를 곱한다. 타일 번호를 풀 때는 클러스터 안의 순번부터 구한다.
          </p>
          <p>
            SM 수를 클러스터 크기로 나눈 값만으로는 몇 개를 함께 올릴지 알 수 없다. GPC에 남은 자리와 레지스터, 공유 메모리 사용량도 영향을 준다. CUTLASS는 <code>cudaOccupancyMaxActiveClusters</code>로 가능한 수를 확인한다.
          </p>
        </div>
        <ProgressiveDetail
          title="클러스터를 키우면 무엇을 아끼고 어떤 제약이 생길까?"
          preview="같은 입력을 쓰는 블록이 많을수록 중복 전송을 더 줄일 수 있다. 대신 한 GPC에서 여러 블록을 함께 실행할 자리가 필요하고 마지막에 클러스터 단위로 빈자리가 생길 수 있다."
        >
          <p>
            타일이 꽉 찬 구간을 보자. 2 × 1에서는 B의 전송량이 절반으로 줄고 1 × 2에서는 A의 전송량이 절반으로 줄어든다. 2 × 2에서는 두 전송량이 모두 절반으로 줄어든다. 한 SM에 한 블록씩 올리는 예라면 2 × 2를 실행하려면 한 GPC 안에 SM 네 개의 여유가 필요하다.
            </p><p>출력 격자가 클러스터 크기로 나눠떨어지지 않으면 가장자리의 일부 블록은 빈 타일을 맡는다. CUTLASS 프로파일러가 타일 모양과 클러스터 모양을 함께 바꿔 보는 이유다.
          </p>
          <p>
            클러스터 안에서 <code>cluster.sync()</code>로 블록끼리 진행을 맞춘다. 이웃의 공유 메모리를 읽을 때는 그 블록이 먼저 끝나지 않도록 종료 전에도 동기화한다. 호퍼 안내서는 가능하면 DSM 접근을 32바이트 경계에 맞추고 이웃한 주소로 모으라고 권한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="autotuning" data-teach-level="5" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 크기의 행렬로 후보 커널을 비교한다
        </h2>
        <AutotuneViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            타일 모양과 버퍼 단계 수, 클러스터 모양, 커널 실행 순서를 바꾸면 걸리는 시간이 달라진다. 타일 방문 방향과 위치를 섞을 묶음 크기, Stream-K 사용 여부도 후보를 나누는 기준이다.
          </p>
          <p>
            버퍼를 세 벌 또는 네 벌, 클러스터를 1 × 1 또는 2 × 1로 고른다. 타일을 통째로 맡길지 Stream-K로 나눌지, M과 N 중 어느 방향으로 방문할지 고르면 <code>2 × 2 × 2 × 2 = 16</code>가지다. 이 중 프로파일러가 실행할 수 있는 후보는 빌드에 포함된 연산뿐이다.
          </p>
          <p>
            <code>--operation=Gemm --m=512 --n=640 --k=256</code>으로 문제를 지정한다. <code>--kernels</code>에 와일드카드를 써서 후보를 고르고 각 커널을 여러 번 실행해 초당 연산량(GFLOP/s)을 CSV로 남긴다.
          </p>
          <p>
            타일 크기는 <code>--cta_m --cta_n --cta_k</code>, 클러스터 모양은 <code>--cluster_m --cluster_n</code>으로 거른다. 단계 수는 <code>--stages</code>, 지원하는 커널의 방문 순서와 묶음 크기는 <code>--raster_order --swizzle_size</code>로 지정한다.
          </p>
          <p>
            빌드에 포함할 커널의 이름 패턴은 CMake의 <code>CUTLASS_LIBRARY_KERNELS</code>에 넣는다.
          </p>
          <p>
            허용 오차 안에 든 후보만 예열한 다음 반복해서 시간을 잰다. 중앙값인 p50과 95백분위인 p95를 함께 보고 해당 GPU와 컴파일러, 행렬 크기에 맞춰 선택한 커널을 표에 저장한다. 앞의 16가지는 설명용으로 고른 조합이다.
          </p>
          <p>
            트라이턴의 <Link to="/cs/gpu/triton-kernel-programming-and-compiler#launch-and-autotune">자동 조정</Link>은 실행할 때 키별로 후보를 재고 결과를 기억한다. 여기서는 CUTLASS로 미리 커널을 빌드하고 시간을 재서 실행할 커널 하나를 고른다. 입력 크기가 다양하면 크기 구간별로 선택표를 따로 관리한다.
          </p>
          <p>
            CUTLASS 프로파일러는 실행 시간과 GFLOP/s를 보고한다. 검증 여부, 예열 횟수와 반복 횟수를 지정할 수 있다. 한 줄에 적힌 평균으로는 p50과 p95를 구할 수 없다. 같은 조건에서 여러 번 잰 개별 표본을 CSV나 별도 측정 도구로 모아 계산한다.
          </p>
        </div>
      </section>

      <section id="evidence" data-teach-level="6" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          논문에서 잰 속도와 예제에서 센 빈자리를 구분한다
        </h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Osama 등의 Stream-K 논문(PPoPP 2023)은 SM 108개가 있는 A100에서 행렬 크기 32,824가지를 시험했다. FP16 입력에 FP32로 누산했을 때 cuBLAS 대비 최고 6.74배, 평균 1.13배였다고 저자들이 보고했다.
            </p><p>이 글에서 타일 20개를 블록 8개에 나눠 센 빈자리는 논문의 배정 방식을 익히기 위한 계산이다. 이 비율만으로 GPU에서 얼마나 빨라질지는 알 수 없다.
          </p>
          <p>
            컬렉티브의 템플릿 인자와 실행 정책 이름은 2026년 10월의 CUTLASS 4.8.1 행렬곱 API 문서를 따랐다.
          </p>
          <p>
            <code>idx += grid</code>로 다음 번호를 고르는 방식은 <code>static_tile_scheduler.hpp</code>에서 확인했다. 부분합 저장과 배리어 신호, 마지막 구간의 처리는 <code>sm90_tile_scheduler_stream_k.hpp</code>에서, 버퍼 단계 수는 <code>sm90_gmma_builder.inl</code>에서 확인했다.
          </p>
          <p>
            블랙웰에서 일을 동적으로 가져오는 조건은 CUDA 프로그래밍 안내서의 클러스터 실행 제어 절과 CUTLASS 문서에서 살폈다.
          </p>
          <p>
            호퍼 조정 안내서에서 클러스터의 상한 8개와 16개, 블록당 공유 메모리 상한 227KiB와 TMA의 전송 범위를 대조했다. 프로파일러 옵션은 CUTLASS 문서를 따랐다. 이 글에서는 후보별 속도를 실측하지 않았다.
          </p>
        </div>
        <div id="paper-stream-k" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Osama, Merrill, Cecka, Garland, Owens · Stream-K: Work-centric Parallel Decomposition for Dense Matrix-Matrix Multiplication on the GPU (PPoPP 2023)"
            citeKey={1}
            href="https://arxiv.org/abs/2301.03598"
          >
            전체 곱셈과 누산의 반복을 SM 수에 맞춘 그리드에 나눠 빈자리를 줄인다. 타일 경계에서 나뉜 부분합은 전역 메모리의 작업 공간과 완료 표시로 합친다. 논문은 SM 4개에 타일 9개를 배정하면 75%만 차는 예로 빈자리를 보인다. 이 글의 A100 실험 수치도 이 논문에서 가져왔다.
          </CitationBlock>
        </div>
        <div id="paper-cutlass-gemm-api" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUTLASS 4.8.1 · GEMM API 3.x"
            citeKey={2}
            href="https://docs.nvidia.com/cutlass/4.8.1/media/docs/cpp/gemm_api_3x.html"
          >
            장치와 커널, 컬렉티브, 타일 단위의 MMA와 복사, 아톰으로 나눈 다섯 층을 설명한다. CollectiveMma의 인자와 DispatchPolicy, KernelTmaWarpSpecialized 계열, CollectiveBuilder의 StageCountAuto와 KernelScheduleAuto를 확인했다.
          </CitationBlock>
        </div>
        <div id="source-cutlass-tile-scheduler" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA/cutlass · static_tile_scheduler.hpp, sm90_tile_scheduler_stream_k.hpp, sm90_gmma_builder.inl (gemm/kernel, collective/builders)"
            citeKey={3}
            href="https://github.com/NVIDIA/cutlass/blob/v4.8.1/include/cutlass/gemm/kernel/sm90_tile_scheduler_stream_k.hpp"
            type="code"
          >
            기본 간격으로 나아갈 때의 <code>current_work_linear_idx_ += total_grid_size_</code>와 Stream-K의 부분합 저장, 배리어 신호, 마지막 구간에서 에필로그를 실행하는 분기를 살폈다. <code>compute_stage_count_or_override</code>에서 예약분을 뺀 용량을 한 단계의 크기로 나누는 식도 확인했다.
          </CitationBlock>
        </div>
        <div id="paper-hopper-tuning-guide" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · Hopper Tuning Guide 13.x"
            citeKey={4}
            href="https://docs.nvidia.com/cuda/hopper-tuning-guide/index.html"
          >
            클러스터는 이식성을 지키려면 블록 8개까지, H100의 선택 설정으로는 16개까지 묶는다. SM당 228KiB와 블록당 227KiB의 공유 메모리, TMA의 전송 범위와 DSM의 접근 권고를 다룬다.
          </CitationBlock>
        </div>
        <div id="source-cutlass-profiler" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUTLASS 4.8 · CUTLASS Profiler"
            citeKey={5}
            href="https://docs.nvidia.com/cutlass/4.8.1/media/docs/cpp/profiler.html"
          >
            프로파일러가 빌드한 연산만 실행하는 조건을 확인했다. 검증과 예열, 반복 횟수 설정과 입력 크기를 고정한 성능 탐색 옵션도 설명한다.
          </CitationBlock>
        </div>
        <div id="source-blackwell-clc" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUDA Programming Guide · Work Stealing with Cluster Launch Control"
            citeKey={6}
            href="https://docs.nvidia.com/cuda/cuda-programming-guide/04-special-topics/cluster-launch-control.html"
          >
            블랙웰의 연산 능력 10.0에서 아직 시작하지 않은 블록이나 클러스터의 실행을 취소하고 그 번호의 일을 다른 블록이 가져오는 조건을 확인했다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          <Link to="/cs/gpu/cutlass-gemm-hierarchy-and-cute-layouts">앞 글</Link>에서 타일 한 조각을 워프와 스레드로 나누는 방법을 살펴봤다. <Link to="/cs/gpu/cuda-kernel-fusion#kernel-stack">커널을 구현하는 도구</Link>에서는 CUTLASS와 CuTe, 트라이턴을 언제 선택할지 다룬다.
        </p>
      </section>
    </article>
  );
}
