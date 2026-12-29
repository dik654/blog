import ShortExplainer from "@/components/viz/ShortExplainer";
import { LIMITS } from "./cutlass-gemm-hierarchy-and-cute-layouts/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import CutlassGemmHierarchyAndCuteLayoutsViz, {
  LayoutMappingViz,
  MainloopTraceViz,
  MmaCountViz,
  SwizzleBanksViz,
  TvPartitionViz,
} from "./cutlass-gemm-hierarchy-and-cute-layouts/viz/CutlassGemmHierarchyAndCuteLayoutsViz";
import ALayoutViz from "./cutlass-gemm-hierarchy-and-cute-layouts/viz/ALayoutViz";
import DivideTileViz from "./cutlass-gemm-hierarchy-and-cute-layouts/viz/DivideTileViz";
import LaneFragmentViz from "./cutlass-gemm-hierarchy-and-cute-layouts/viz/LaneFragmentViz";
import ThreadShareViz from "./cutlass-gemm-hierarchy-and-cute-layouts/viz/ThreadShareViz";

/**
 * CUTLASS GEMM 계층과 CuTe layout: tile·fragment·swizzle·copy atom
 *
 * Threadblock → warp → MMA tile 로 좁혀지는 GEMM 계층, mainloop 한 k-iteration 과 epilogue,
 * CuTe 의 layout 함수·algebra·thread-value partitioning·copy/MMA atom·swizzle 의 내부 mechanism 을 소유한다.
 * CUTLASS·CuTe·Triton 가운데 무엇을 고를지는 /gpu/cuda-kernel-fusion#kernel-stack 이,
 * collective·tile scheduler·Stream-K 는 /gpu/cutlass-collectives-and-tile-schedulers 가 소유한다.
 */
export default function CutlassGemmHierarchyAndCuteLayoutsArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          512행 640열의 결과를 스레드 블록 20개에 나눠 준다
        </h2>
        <CutlassGemmHierarchyAndCuteLayoutsViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            큰 행렬 두 개를 곱할 때는 한 번 가져온 수를 가까이 두고 여러 번 쓰는 편이 유리하다. NVIDIA의 행렬 연산 라이브러리 CUTLASS는 같은 입력을 함께 쓸 범위에 맞춰 계산을 작은 조각인 타일로 나눈다.
          </p>
          <p>
            블록 안에서는 공유 메모리에 올린 입력을 여러 워프가 나눠 쓴다. 한 워프에서는 레지스터에 둔 입력을 여러 명령이 다시 쓴다. 마지막에는 텐서 코어 명령 한 번이 처리할 크기까지 나눈다. 이때 누가 어느 원소를 들고 있는지 좌표로 나타내는 도구가 CuTe의 레이아웃이다.
          </p>
          <p>
            이 글에서는 행렬곱(GEMM)의 결과가 M = 512행, N = 640열이고 한 칸마다 K = 256쌍을 곱해 더한다고 하자. 블록이 128×128칸씩 맡으면 세로로 4개, 가로로 5개다. 4 × 5 = 20개 블록이 필요하다.
            </p><p>블록은 K 방향으로 32개씩 여덟 번 진행한다. 블록의 타일은 128×128×32, 워프의 타일은 64×64×32다. 암페어에서 FP16 입력을 곱해 FP32로 더하는 <code>mma.sync.m16n8k16</code>을 따라가며 복사할 양과 한 스레드의 몫을 구한다.
          </p>
        </div>
        <div data-teach-level="B">
          <TermBreakdown
            title="계산할 조각과 저장할 위치"
            description="같은 값이 어디서 어디로 옮겨지고 몇 번 쓰이는지 살펴보면 타일을 나눈 이유가 보인다."
            items={[
              { term: "블록 타일", description: "전역 메모리에서 A와 B를 한 번 읽어 공유 메모리에서 여러 워프가 돌려 쓰는 범위다.", example: "128×128×32를 계산하는 한 단계에서 A와 B를 각각 8KiB씩 가져온다.", boundary: "크게 나누면 재사용은 늘지만 공유 메모리가 더 필요하고 가장자리에서 남는 칸도 많아질 수 있다." },
              { term: "워프 타일과 MMA 타일", description: "한 워프가 레지스터에 담아 돌려 쓰는 범위와 행렬을 곱해 더하는 명령(MMA) 한 번이 맡는 범위다.", example: "64×64×32를 계산하려면 m16n8k16 명령을 64번 낸다.", boundary: "명령이 맡는 크기와 스레드별 원소 배치는 장치와 자료형에 따라 정해진다." },
              { term: "CuTe 레이아웃", description: "각 축의 크기와 간격을 짝지어 논리 좌표를 저장 위치나 타일 안의 위치로 바꾼다.", example: "(4,8):(8,1)에 좌표 (2,3)을 넣으면 19다.", boundary: "위치를 계산하는 규칙이다. 그 배치로 더 빨라지는지는 따로 측정해야 한다." },
            ]}
          />
        </div>
        <ContentBoundary article="cutlass-gemm-hierarchy-and-cute-layouts" />
      </section>

      <section id="tile-hierarchy" data-teach-level="0" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한 블록의 일을 워프 네 개와 행렬 명령으로 나눈다
        </h2>
        <MmaCountViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            CUTLASS의 행렬곱 커널에서 한 스레드 블록이 맡는 결과 C의 조각을 블록 타일이라고 한다. 이 안에서 함께 명령을 실행하는 스레드 32개, 곧 워프 하나가 맡는 부분이 워프 타일이다. 텐서 코어 명령 한 번이 계산하는 부분은 MMA 타일이다.
          </p>
          <p>
            전역 메모리에서 가져온 A와 B의 타일을 공유 메모리에 올리면 여러 워프가 같은 수를 다시 읽을 수 있다. 워프가 공유 메모리에서 레지스터로 옮긴 수는 여러 MMA 명령에서 돌려 쓴다. <Link to="/cs/gpu/cuda-matrix-multiply#tiled">CUDA 행렬곱의 타일 재사용</Link>에서 입력을 읽는 양과 연산 수를 비교했다.
          </p>
          <p>
            한 블록의 128행과 128열을 워프 네 개가 가로세로 둘씩 나눠 맡는다. 워프 하나의 몫은 64행과 64열이고 K 방향의 깊이는 그대로 32다.
            </p><p>암페어의 FP16 명령 <code>mma.sync.m16n8k16</code>은 16행과 8열을 만들고 K 방향으로 16만큼 나아간다. 행은 64 ÷ 16 = 4번, 열은 64 ÷ 8 = 8번, 깊이는 32 ÷ 16 = 2번이다. 한 워프에서 모두 4 × 8 × 2 = 64번 명령을 내면 이 구간이 끝난다.
          </p>
          <p>
            한 워프가 만드는 결과는 64 × 64 = 4,096칸이다. 각 칸에서 곱한 값을 FP32로 더해 둔다. 이 누산값을 32개 스레드가 나눠 보관하면 한 스레드당 4,096 ÷ 32 = 128개다.
            </p><p>입력 A와 B의 값과 주소에도 레지스터가 필요하다. 이 예의 64×64 타일만 해도 여유가 작다. 더 키우면 일부 값을 메모리에 옮기는 <Link to="/cs/gpu/cuda-register-pressure#spill-path">스필</Link>이 생길 수 있고 더 줄이면 MMA 한 번당 공유 메모리에서 읽는 양이 늘 수 있다.
          </p>
          <p>
            한 명령에서 스레드가 나눠 갖는 원소 묶음을 프래그먼트(fragment)라고 한다. m16n8k16에서 A는 16×16이므로 FP16 값 256개를 스레드 32개가 8개씩 나눈다. B는 16×8이라 4개씩 나눈다. 16×8 결과 C의 FP32 값도 4개씩 나눈다.
          </p>
        </div>
        <LaneFragmentViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            워프 안의 스레드 번호를 레인(lane) 번호라고 한다. C의 배치를 보면 레인 번호를 4로 나눈 몫이 첫 행을 정하고 나머지가 열 두 개를 정한다. 5번은 몫과 나머지가 모두 1이다. 따라서 1번 행과 여기에 8을 더한 9번 행에서 각각 2, 3번 열을 맡는다. 뒤에서 CuTe로 이 규칙을 나타낸다.
          </p>
        </div>
        <TermBreakdown
          title="세 단계에서 옮기는 값과 필요한 저장 공간"
          description="전역 메모리에서 공유 메모리로, 다시 레지스터로 옮긴 값은 더 작은 단위의 계산에 쓰인다."
          items={[
            { term: "블록 타일", description: "블록이 맡은 C의 행과 열, 한 번에 진행할 K 방향의 폭 bK를 정한다. A와 B를 전역 메모리에서 공유 메모리로 가져온다.", example: "128×32와 32×128의 FP16 입력 두 개는 합해 16KiB다.", boundary: "공유 메모리 용량과 동시에 둘 단계 수가 bK와 타일 크기를 제한한다." },
            { term: "워프 타일", description: "한 블록의 타일을 워프들이 나누고 공유 메모리의 값을 레지스터에 올린다.", example: "워프 네 개를 2×2로 놓으면 한 워프가 64×64×32를 맡아 누산값 4,096개를 둔다.", boundary: "이 장치에서 스레드당 레지스터는 최대 255개다. 입력과 주소도 자리를 쓴다." },
            { term: "MMA 타일", description: "레지스터의 입력을 받아 텐서 코어 명령 한 번이 계산하는 행과 열, 깊이다.", example: "64×64×32를 덮는 데 m16n8k16 명령이 4 × 8 × 2 = 64번 든다.", boundary: "장치와 자료형에 따라 한 명령이 맡는 영역이 다르다. 호퍼의 wgmma에는 워프 네 개가 함께 참여한다." },
          ]}
        />
      </section>

      <section id="mainloop-epilogue" data-teach-level="1" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          입력을 여덟 번 나눠 더한 뒤 결과를 써 넣는다
        </h2>
        <MainloopTraceViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            본 반복문(mainloop)은 K를 bK씩 나눠 A와 B를 가져오고 곱한 값을 누산값에 더한다. K가 256이고 bK가 32라면 여덟 번 돈다. 반복이 끝나면 마무리 단계(epilogue)에서 결과를 쓴다.
            </p><p>기존 결과를 더하는 식을 D = αAB + βC로 나타낼 수 있다. 이때 C는 기존 값이고 D는 최종 결과다. 앞에서는 AB의 결과 칸을 간단히 C라고 불렀다. 마무리 단계에서 필요에 따라 편향을 더하고 활성화 함수도 적용한다.
          </p>
          <p>
            한 번 반복할 때 블록의 스레드 128개가 전역 메모리에서 공유 메모리로 A와 B를 옮긴다. 각각 8KiB씩 모두 16KiB다. 균등하게 나누면 한 스레드가 A와 B에서 각각 64바이트씩 복사한다. 한 번에 16바이트를 옮기면 A에 네 번, B에 네 번이다.
          </p>
          <p>
            그다음 각 워프가 ldmatrix 명령으로 공유 메모리의 조각을 레지스터에 올린다. 한 워프가 MMA 명령을 64번 내면서 곱한 값을 더해 간다.
          </p>
          <p>
            전역 메모리에서 읽는 일이 끝나야 계산을 시작한다면 기다리는 시간이 길어진다. 그래서 공유 메모리를 여러 단계로 나누고 다음 반복에 쓸 조각의 복사를 미리 요청한다. <Link to="/cs/gpu/cutlass-collectives-and-tile-schedulers#pipeline-stages">다음 글의 파이프라인 단계</Link>에서 복사와 계산을 얼마나 겹칠 수 있고 필요한 공간은 얼마인지 살핀다.
          </p>
          <p>
            5번 레인처럼 한 레인이 서로 다른 행의 누산값을 쥐고 있으면 전역 메모리에 쓸 주소도 여러 행에 걸쳐 흩어진다. CUTLASS 2.x의 대표적인 마무리 단계는 값을 공유 메모리에 잠시 놓았다가 행을 따라 다시 읽는다. 이웃한 주소로 한꺼번에 쓰기 위해서다.
          </p>
          <p>
            편향을 읽고 ReLU를 계산하고 결과를 저장하는 단계를 트리로 조립할 수도 있다. 각 연산을 맡은 노드가 같은 결과 조각을 차례로 처리한다. 이렇게 만든 에필로그 방문자 트리(EVT)를 쓰면 연산 조합마다 마무리 코드를 새로 쓸 필요가 줄어든다. ASPLOS 2024의 EVT 논문은 컴파일러가 이 트리를 만드는 방법도 다룬다.
          </p>
        </div>
        <AlgorithmBlock
          title="본 반복문에서 K 방향으로 32개를 처리하는 한 단계"
          input={["gA와 gB는 한 블록의 전역 메모리 입력으로 각각 128×K와 K×128이다.", "sA와 sB는 단계마다 128×32와 32×128씩 둔 공유 메모리 타일이다.", "tiled_copy_g2s는 16바이트 cp.async를 128개 스레드에 배치한다.", "tiled_copy_s2r은 ldmatrix를 한 워프의 32개 레인에 배치한다.", "tiled_mma는 m16n8k16을 2×2 워프에 배치한다.", "acc는 스레드마다 0으로 시작하는 FP32 누산값 128개다."]}
          steps={[
            { code: "copy(tiled_copy_g2s, tAgA(_,_,k_tile), tAsA(_,_,stage))", note: "각 스레드가 16바이트씩 네 번, 블록 전체에서 A의 8KiB를 공유 메모리로 옮긴다. cp.async는 복사 완료를 기다리지 않고 다음 명령으로 넘어간다." },
            { code: "copy(tiled_copy_g2s, tBgB(_,_,k_tile), tBsB(_,_,stage));  cp_async_fence()", note: "B의 8KiB도 같은 방식으로 옮긴다. fence가 이 단계에 속한 복사 묶음의 끝을 표시한다." },
            { code: "wait_for_oldest_ready_stage();  __syncthreads()", note: "먼저 요청한 단계의 복사가 끝나기를 기다리고 블록이 함께 확인한다. 겹쳐 둘 복사 묶음의 수는 실행 순서와 단계 수에 달려 있다." },
            { code: "for k_block in 0..1:  copy(tiled_copy_s2r, tCsA(_,_,k_block), tCrA(_,_,k_block))", note: "폭 32를 16씩 나눠 두 번 돈다. ldmatrix는 8×8 조각을 32개 레인에 나눠 준다." },
            { code: "  copy(tiled_copy_s2r, tCsB(_,_,k_block), tCrB(_,_,k_block))", note: "B도 레지스터로 올린다. 함께 읽는 값이 다른 뱅크에 놓이도록 공유 메모리의 배치를 바꿀 수 있다." },
            { code: "  gemm(tiled_mma, tCrA(_,_,k_block), tCrB(_,_,k_block), acc)", note: "한 워프가 깊이 16마다 M 방향 4번과 N 방향 8번을 곱해 m16n8k16 명령을 32번 낸다. acc의 (V,M,N) 배치는 명령의 결과 배치에 따른다." },
            { code: "__syncthreads();  stage = (stage+1) % STAGES;  다음 k_tile 복사 요청", note: "지금 쓰는 조각을 모두 읽은 뒤에야 그 자리에 다음 조각을 받을 수 있다." },
          ]}
          repeatUntil="K를 32씩 나눠 여덟 번 반복한다. 마무리 단계에서 acc에 배율과 기존 C의 기여분을 반영하고 필요한 추가 연산도 적용한다."
          output="이 블록이 맡은 128×128 결과를 전역 메모리의 D에 쓴다."
        />
      </section>

      <section id="cute-layout" data-teach-level="2" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          CuTe는 좌표와 간격을 곱해 저장 위치를 구한다
        </h2>
        <LayoutMappingViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            한 원소가 어디에 있는지 알려면 배열의 모양(shape)과 각 축의 간격(stride)이 필요하다. CuTe는 이 둘을 짝지은 레이아웃을 함수로 쓴다. 각 축의 좌표와 간격을 곱해서 더하면 시작점에서 몇 원소 떨어진 곳인지 나온다. 이 차이를 오프셋이라고 한다. 데이터의 시작 위치를 가리키는 포인터에 이 규칙을 붙이면 텐서로 다룰 수 있다.
          </p>
          <p>
            A의 배치를 살필 작은 예로 4×8칸을 빈틈없이 놓는다. 열을 따라 저장하면 행 번호가 바뀔 때 한 칸씩 움직이고 열 번호가 바뀔 때 네 칸씩 움직인다. 이를 <code>(4,8):(1,4)</code>로 쓴다. 좌표 (2,3)의 오프셋은 2 × 1 + 3 × 4 = 14다.
            </p><p>같은 모양을 행을 따라 저장하면 <code>(4,8):(8,1)</code>이다. (2,3)은 2 × 8 + 3 × 1 = 19로 옮겨 간다. 두 배치 모두 좌표와 간격을 곱해 더하는 규칙을 쓴다. 간격이 1인 축에서 이웃한 값이 메모리에서도 이웃한다.
          </p>
          <p>
            한 축을 더 잘게 나눌 수도 있다. <code>(2,(2,2)):(4,(2,1))</code>에서 좌표 (1,(0,1))은 4 + 0 + 1 = 5다. 두 안쪽 축을 묶으면 2×4로, 전부 한 줄로 세면 여덟 칸으로 볼 수 있다. 이처럼 중첩한 축 안에 타일 번호나 스레드 번호를 넣는다.
          </p>
          <p>
            좌표 대신 정수 하나를 넣으면 CuTe는 먼저 축의 크기를 따라 첫 축부터 좌표를 푼다. 모양이 (4,8)이면 14를 4로 나눈 나머지 2와 몫 3이 좌표가 된다. 이 좌표를 행 우선 배치에 넣으면 오프셋은 19다. 정수를 좌표로 푼 뒤 오프셋을 계산할 수 있어 두 레이아웃을 이어 쓸 수 있다.
          </p>
        </div>
        <ExplainedFormula
          question="좌표를 저장 위치로 바꾸는 규칙을 어떻게 이어 쓸까?"
          idea="모양은 좌표의 범위를 정하고 간격은 한 칸 움직일 때 오프셋이 얼마나 바뀌는지 정한다. 좌표와 간격의 내적으로 오프셋을 구한다. 안쪽 함수가 내놓은 정수를 바깥 함수의 입력으로 쓰면 두 함수를 합성할 수 있다."
          formula={String.raw`\begin{aligned}
L &= S{:}D = (s_0,\dots,s_{n-1}){:}(d_0,\dots,d_{n-1}) \\
L(c_0,\dots,c_{n-1}) &= \sum_{i=0}^{n-1} c_i\, d_i,\qquad 0\le c_i < s_i \\
(A\circ B)(c) &= A\big(B(c)\big)
\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}L&=S{:}D\\[2pt]L(c)&=\sum_{i=0}^{n-1} c_i d_i\\[2pt]&\quad 0\le c_i<s_i\\[2pt](A\circ B)(c)&=A(B(c))\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
L &= \underbrace{S}_{\text{각 축의 크기}}{:}\underbrace{D}_{\text{축별 간격}} \\
L(c) &= \underbrace{\sum_{i} c_i\, d_i}_{\text{좌표와 간격의 내적}},\qquad \underbrace{0\le c_i < s_i}_{\text{좌표 범위}} \\
(A\circ B)(c) &= \underbrace{A\big(B(c)\big)}_{\text{B의 결과를 A에 입력}}
\end{aligned}`}
          operations={[
            { expression: String.raw`\sum_{i} c_i\, d_i`, annotation: ["축별로 좌표와 간격을 곱해 더한다.", "(2,3)에 간격 (1,4)를 쓰면 2×1 + 3×4 = 14다."] },
            { expression: String.raw`0\le c_i < s_i`, annotation: ["각 축의 크기가 좌표 범위를 정한다.", "정수 하나를 받으면 축의 크기에 따라 좌표를 푼다."] },
            { expression: String.raw`A\big(B(c)\big)`, annotation: ["B의 결과를 A에 넣어 위치를 구한다.", "합성한 결과도 모양과 간격을 가진다."] },
          ]}
          terms={[
            { symbol: "S", name: "모양", description: "각 축의 크기다. 한 축을 괄호로 묶어 여러 갈래로 나눌 수 있다." },
            { symbol: "D", name: "간격", description: "좌표가 1 늘 때 오프셋이 몇 원소만큼 달라지는지 나타낸다. 간격이 1인 축에서는 원소가 이어진다." },
            { symbol: String.raw`c_i`, name: "좌표", description: "i번 축의 위치다. 정수 하나로 주면 첫 축이 먼저 바뀌는 열 우선 순서로 푼다." },
            { symbol: String.raw`A\circ B`, name: "합성", description: "B가 내놓은 위치를 A로 다시 읽는 레이아웃이다." },
          ]}
          assumptions={["간격은 정수다. 0인 축은 여러 좌표가 같은 오프셋을 가리켜 한 값을 여러 곳에 쓸 수 있다.", "여기서는 B의 출력이 A의 입력 범위에 들어가고 축을 필요한 크기로 나눌 수 있다고 둔다. CuTe는 정적으로 알려진 제약을 컴파일할 때 검사한다."]}
          interpretation="레이아웃을 함수로 표현하면 타일을 나누고 각 스레드가 맡은 값의 위치까지 한 식에 담을 수 있다. 주소를 계산할 수 있어도 접근 속도는 따로 확인해야 한다."
        />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            간격이 2인 스무 칸을 <code>20:2</code>로 쓴다. 이 함수에 <code>(5,4):(4,1)</code>을 먼저 적용한 결과를 넣으면 <code>(5,4):(8,2)</code>가 된다. 원래의 간격 2가 행과 열의 간격에 각각 곱해진다. 합성한 함수에도 다른 레이아웃을 연결할 수 있다.
          </p>
          <p>
            타일로 나누는 것도 합성을 쓰는 한 예다. <code>logical_divide</code>는 축마다 타일 안의 위치와 타일 번호를 구분한다. 이어 <code>zipped_divide</code>는 안쪽 위치끼리, 타일 번호끼리 묶어 두 축으로 정리한다.
          </p>
        </div>
        <DivideTileViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            열 우선 <code>(128,128):(1,128)</code>을 16×8칸씩 나눠 묶으면 <code>((16,8),(8,16)):((1,128),(16,1024))</code>다. 앞은 타일 안의 16×8칸, 뒤는 타일 8×16개의 번호다. 이때 메모리의 값을 옮기지 않고 같은 위치를 부르는 방법만 바꾼다.
          </p>
          <p>
            타일 번호를 (2,3)으로 고정하면 16×8칸만 남는다. 시작점은 2 × 16 + 3 × 1,024 = 3,104원소만큼 옮겨진다. 이렇게 한 축의 번호를 정해 일부만 고르는 일을 슬라이싱이라고 한다. <code>local_tile</code>로 한 블록의 몫을 고를 때도 이 원리를 쓴다.
          </p>
        </div>
</section>

      <section id="tv-partition" data-teach-level="3" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          스레드 번호와 값 번호로 한 스레드의 몫을 찾는다
        </h2>
        <ThreadShareViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            타일을 나눈 뒤에는 그 안의 값을 스레드에 나눠 준다. 값 배치(value layout)는 한 스레드가 한 번에 맡는 원소의 모양이다. 스레드 배치(thread layout)는 이 묶음을 누가 어디서 맡는지 정한다. 둘을 결합한 TV 레이아웃에 스레드 번호와 값 번호를 넣으면 타일 안의 위치가 나온다.
          </p>
          <p>
            A의 128×32 타일을 전역 메모리에서 공유 메모리로 옮겨 보자. 한 번에 16바이트를 복사하면 K 방향으로 이어진 FP16 값 8개를 읽는다. 값 배치는 (1,8)이다.
            </p><p>스레드 128개를 M 방향 32개, K 방향 4개로 놓으면 스레드 배치는 (32,4)다. 한 차례에 32행과 4 × 8 = 32열을 덮는다. M 방향으로 네 번 반복하면 128×32 전체를 복사한다.
          </p>
        </div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            TV 레이아웃에 따라 한 스레드의 몫을 떼어 내는 일을 분할이라고 한다. 해당 스레드가 <code>partition_S</code>로 원본에서 고른 부분은 한 번에 값 8개, M 방향 4번, K 방향 1번으로 모양이 (8,4,1)이다. 원래 전역 메모리의 간격을 따라 32개 원소를 16바이트씩 네 번 읽는다.
          </p>
          <p>
            MMA에서도 같은 원리를 적용한다. 한 명령의 C 배치는 스레드 32개에 값 4개씩을 나눠 16×8칸에 대응시킨다. 이 단위를 워프 2×2개에 걸쳐 펼친 TiledMMA가 <code>partition_C</code>로 누산값 중 한 스레드의 몫을 고른다.
          </p>
          <p>
            한 명령에서 값 4개, M 방향 4번, N 방향 8번이라 모양이 (4,4,8)이다. 4 × 4 × 8 = 128개다. 앞서 구한 스레드당 FP32 누산값 수와 같다.
          </p>
          <p>
            명령 한 번의 호출과 그 명령의 TV 레이아웃을 함께 묶은 단위를 아톰(atom)이라고 한다. 복사 아톰은 읽을 곳과 쓸 곳의 배치를 담고, MMA 아톰은 A와 B, C 각각의 배치를 담는다.
          </p>
          <p>
            아톰을 스레드 배치에 맞춰 펼치면 TiledCopy와 TiledMMA가 된다. 본 반복문에서 각각 <code>copy</code>와 <code>gemm</code> 호출에 쓰인다.
          </p>
        </div>
        <ALayoutViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            CuTe 소스의 m16n8k16 아톰에서 A의 레이아웃은 <code>((4,8),(2,2,2)):((32,1),(16,8,128))</code>이다. 스레드 축 (4,8)은 레인 번호를 4로 나눈 나머지와 몫으로 푼다. 열 우선인 16×16칸에서 간격 32는 두 열, 간격 1은 한 행이다.
          </p>
          <p>
            값 축에서 간격 16, 8, 128은 각각 한 열, 여덟 행, 여덟 열이다. 따라서 5번 레인은 A의 1, 9번 행과 2, 3, 10, 11번 열이 만나는 여덟 칸을 맡는다. 앞에서 본 C는 그중 2, 3번 열 위치 네 칸만 맡는다.
          </p>
        </div>
        <TvPartitionViz />
        <TermBreakdown
          title="원소를 나눌 때 필요한 네 가지 구분"
          description="한 번에 몇 개를 맡는지, 누가 맡는지, 어느 위치인지 구분한 뒤 명령과 연결한다."
          items={[
            { term: "값 배치", description: "한 스레드가 명령 한 번에 맡는 원소의 모양이다.", example: "16바이트 복사에서는 FP16 값이 (1,8)이고 m16n8k16의 A는 (2,2,2)라 여덟 개다.", boundary: "명령이 정한 원소의 수와 배치를 따라야 한다." },
            { term: "스레드 배치", description: "값 묶음을 맡을 스레드와 타일 안의 자리를 정한다.", example: "(32,4)는 M 방향 32개와 K 방향 4개로 스레드 128개를 놓는다.", boundary: "원소를 고르게 나눌 수 없다면 각 스레드가 읽고 쓸 범위를 검사한다." },
            { term: "TV 레이아웃", description: "스레드 번호와 값 번호의 쌍을 타일 좌표로 바꾼다.", example: "(32,4)와 (1,8)을 서로 엇갈려 결합하는 raked product로 32×32칸을 덮는다.", boundary: "타일 좌표에서 담당 스레드를 찾으려면 이 대응을 거꾸로 읽어야 한다." },
            { term: "아톰", description: "명령 하나를 그 명령의 TV 레이아웃과 묶은 단위다.", example: "복사에는 16바이트 cp.async와 ldmatrix, 행렬곱에는 mma.m16n8k16과 호퍼의 wgmma 등이 있다.", boundary: "명령 한 번의 범위는 아톰에, 타일 전체 배치는 TiledCopy와 TiledMMA에 담는다." },
          ]}
        />
      </section>

      <section id="swizzle" data-teach-level="4" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 열을 함께 읽는 여덟 행을 서로 다른 뱅크에 놓는다
        </h2>
        <SwizzleBanksViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            공유 메모리에서 여러 행의 같은 열을 함께 읽을 때 같은 뱅크로 요청이 몰릴 수 있다. 이때 논리 좌표는 그대로 두고 실제 저장 위치를 바꾸는 방법이 스위즐(swizzle)이다. 오프셋의 일부 비트를 다른 비트와 배타적 논리합(XOR)으로 조합한다. CuTe는 레이아웃 뒤에 <code>Swizzle&lt;B,M,S&gt;</code> 함수를 합성한다.
          </p>
          <p>
            K 방향으로 이어진 한 행에 FP16 값 64개가 있어 128바이트를 차지한다고 하자. 공유 메모리의 뱅크가 32개이고 한 뱅크의 폭이 4바이트면 128바이트마다 뱅크 번호가 반복된다. 첫 행이 0번 뱅크에서 시작하면 모든 행도 거기서 시작한다. <Link to="/cs/gpu/cuda-shared-memory#bank-conflict">공유 메모리 뱅크 충돌</Link>에서 이 배치를 확인할 수 있다.
          </p>
          <p>
            ldmatrix가 여덟 행에서 같은 위치의 16바이트씩을 읽는 경우를 보자. 여덟 행이 같은 뱅크 네 개에 몰린다. 이 접근을 한꺼번에 처리하려 하면 8중 충돌이 생겨 여덟 차례로 나눠야 한다. 이 숫자는 접근을 나누는 횟수다. 명령 전체의 클록 수는 별도로 확인한다.
          </p>
          <p>
            <code>Swizzle&lt;3,3,3&gt;</code>을 적용한다. FP16 원소 단위 오프셋의 3~5번 비트는 16바이트 묶음의 번호 0~7이다. 6~8번 비트는 행 번호의 아래 세 비트다. 두 번호를 XOR하면 행 r의 묶음 c는 물리적으로 <code>c ⊕ (r mod 8)</code>에 놓인다.
            </p><p>같은 묶음 c를 여덟 행에서 읽으면 c ⊕ 0부터 c ⊕ 7까지 서로 다른 번호가 나온다. 각 묶음이 네 뱅크씩 쓰므로 이 예에서는 32개 뱅크에 겹치지 않게 퍼진다.
          </p>
          <p>
            같은 행 번호로 이 변환을 두 번 적용하면 원래 묶음 번호로 돌아온다. 값을 쓸 때와 읽을 때 같은 규칙으로 위치를 정하면 된다. 전역 메모리에서 복사하는 쪽과 ldmatrix로 꺼내는 쪽이 같은 배치를 쓴다.
            </p><p>FP16 값 여덟 개가 16바이트라 묶음 안의 위치를 나타내는 아래 세 비트를 남긴다. 그래서 M = 3이다. 여덟 행을 흩어 놓으려면 세 비트를 바꿔야 하므로 B = 3이다.
          </p>
          <p>
            한 행이 FP16 값 32개면 64바이트다. 두 행이 128바이트를 나눠 쓰므로 같은 위치를 읽을 때 네 행씩 겹친다. 이때는 두 비트만 바꾸는 <code>Swizzle&lt;2,3,3&gt;</code>을 쓸 수 있다. 처음의 128×128×32 타일에서 K 방향으로 이어진 A의 한 행이 이 경우다.
          </p>
          <p>
            이 배치로 특정 접근의 충돌을 줄일 수 있어도 뱅크 자체의 대역폭은 그대로다. 호퍼에서 TMA로 복사할 때는 텐서 맵에 지정한 스위즐 방식과 값을 읽는 쪽의 배치가 맞아야 한다.
          </p>
        </div>
        <ProgressiveDetail
          title="레이아웃에 스위즐을 합성하면 어느 값이 바뀔까?"
          preview="좌표로 오프셋을 구하는 단계는 그대로 둔다. 마지막에 정수 오프셋을 다른 정수 오프셋으로 일대일 대응시켜 실제 저장 위치를 바꾼다."
        >
          <p>
            CuTe의 <code>Swizzle&lt;B,M,S&gt;::apply</code>에서 M은 그대로 둘 하위 비트 수, B는 XOR할 비트 수, S는 두 비트 묶음 사이의 거리다. S가 양수인 이 예의 계산은 <code>offset ^ ((offset &amp; yyy_mask) &gt;&gt; S)</code>로 풀어 쓸 수 있다. 실제 소스는 마스크를 yyy_msk로, 이동을 shiftr로 적는다. M이 3이면 FP16 원소 여덟 개가 한 묶음이다.
          </p>
          <p>
            <code>composition(Swizzle&lt;3,3,3&gt;{"{}"}, Layout&lt;Shape&lt;_8,_64&gt;, Stride&lt;_64,_1&gt;&gt;{"{}"})</code>
            처럼 쓰면 FP16 값이 K 방향으로 이어지는 공유 메모리 배치를 나타낼 수 있다.
          </p>
          <p>
            <code>tile_to_shape</code>로 이 8×64 단위를 128×64 타일에 반복하면 여덟 행마다 같은 규칙을 쓴다. 다음 글의 CollectiveMma에서 A의 공유 메모리 배치를 정하는 SmemLayoutAtomA가 이런 단위다.
          </p>
        </ProgressiveDetail>
</section>

      <section id="evidence" data-teach-level="5" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          명령 규격과 예제에 둔 수치를 구분한다
        </h2>
        <ShortExplainer spec={LIMITS} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            CUTLASS의 Efficient GEMM 문서는 블록과 워프, 명령의 세 단계로 일을 나누는 법과 공유 메모리, 레지스터에 버퍼를 둘씩 두는 구조를 설명한다. 행렬 크기와 타일 크기는 이 구조에 암페어의 FP16 명령을 대입하기 위해 고른 값이다. 최적 크기는 장치에서 직접 확인해야 한다.
          </p>
          <p>
            기준은 2026년 10월에 공개된 CUTLASS 4.8.1이다. 여기서 다룬 암페어의 mma.sync에 쓰는 레인 배치를 호퍼의 wgmma나 블랙웰의 tcgen05에 그대로 적용할 수 없다.
          </p>
          <p>
            레이아웃과 합성, 분할은 CuTe의 Layouts와 Layout Algebra를 따른다. m16n8k16에서 레인이 맡는 값의 규칙은 PTX 명령어 규격에 있다. CuTe의 mma_traits_sm80.hpp는 그 규칙을 A와 B, C의 모양과 간격으로 표현한다.
          </p>
          <p>
            EVT 논문에서는 각 연산이 결과 조각을 방문하는 구조를 가져왔다. 속도는 저자들이 특정 모델과 GPU에서 측정한 결과라 여기서 든 예에 옮기지 않았다.
          </p>
        </div>
        <div id="paper-cutlass-efficient-gemm" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUTLASS 4.8.1 · Efficient GEMM in CUDA"
            citeKey={1}
            href="https://docs.nvidia.com/cutlass/4.8.1/media/docs/cpp/efficient_gemm.html"
          >
            블록과 워프, 명령으로 계산을 나누고 공유 메모리와 레지스터에서 버퍼를 둘씩 쓰는 방법을 설명한다. 결과를 쓰기 전에 공유 메모리로 위치를 바꿔 이웃 주소의 쓰기를 모으는 이유도 다룬다. 타일의 구체적인 수치는 이 글에서 계산했다.
          </CitationBlock>
        </div>
        <div id="paper-cute-layout-docs" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA CUTLASS 4.8.1 · CuTe Layouts · Layout Algebra"
            citeKey={2}
            href="https://docs.nvidia.com/cutlass/4.8.1/media/docs/cpp/cute/02_layout_algebra.html"
          >
            축의 크기와 간격으로 함수를 정의한 뒤 축 합치기와 합성, 보완(complement), 논리 분할과 곱을 설명한다. 20:2 ∘ (5,4):(4,1) = (5,4):(8,2) 예와 local_tile, local_partition이 나눈 타일의 일부를 고르는 과정을 확인한다.
          </CitationBlock>
        </div>
        <div id="source-cute-mma-traits" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA/cutlass · include/cute/atom/mma_traits_sm80.hpp · include/cute/swizzle.hpp"
            citeKey={3}
            href="https://github.com/NVIDIA/cutlass/blob/v4.8.1/include/cute/atom/mma_traits_sm80.hpp"
            type="code"
          >
            SM80_16x8x16_F32F16F16F32_TN이 쓰는 ALayout, BLayout, CLayout을 대조했다. 같은 버전의 swizzle.hpp에서 Swizzle&lt;B,M,S&gt;::apply가 오프셋의 두 비트 묶음을 조합하는 방식을 확인했다.
          </CitationBlock>
        </div>
        <div id="source-ptx-mma-fragment" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="NVIDIA · PTX ISA 9.4 · mma.m16n8k16 floating-point fragments"
            citeKey={4}
            href="https://docs.nvidia.com/cuda/archive/13.4.2/parallel-thread-execution/index.html"
          >
            groupID = laneid &gt;&gt; 2와 threadID_in_group = laneid % 4를 구해 C의 행과 열을 정한다. 5번 레인이 맡은 네 좌표는 이 식에 번호를 대입한 결과다.
          </CitationBlock>
        </div>
        <div id="paper-evt" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Chen et al. · EVT: Accelerating Deep Learning Training with Epilogue Visitor Tree (ASPLOS 2024)"
            citeKey={5}
            href="https://dl.acm.org/doi/10.1145/3620666.3651369"
          >
            행렬곱의 결과에 원소별 연산과 축을 따라 값을 모으는 연산, 한 값을 여러 곳에 쓰는 연산을 연결한다. 컴파일러가 방문자 트리를 만드는 과정을 다룬다. 논문의 성능 수치는 저자들의 모델과 GPU에 한정해 읽는다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          이어서 <Link to="/cs/gpu/cutlass-collectives-and-tile-schedulers">CUTLASS에서 블록에 타일을 배분하는 방법과 Stream-K, 클러스터</Link>를 살핀다. 구현 방식은 <Link to="/cs/gpu/cuda-kernel-fusion#kernel-stack">CUTLASS와 CuTe, 트라이튼을 고르는 기준</Link>에서 비교할 수 있다.
        </p>
</section>
    </article>
  );
}
