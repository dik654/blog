import ShortExplainer from "@/components/viz/ShortExplainer";
import { CHOICE, PROOF } from "./triton-kernel-programming-and-compiler/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import TermBreakdown from "@/components/articles/term-breakdown";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import TritonKernelProgrammingAndCompilerViz from "./triton-kernel-programming-and-compiler/viz/TritonKernelProgrammingAndCompilerViz";
import TileShareViz from "./triton-kernel-programming-and-compiler/viz/TileShareViz";
import StageMemoryViz from "./triton-kernel-programming-and-compiler/viz/StageMemoryViz";
import MatmulTileViz from "./triton-kernel-programming-and-compiler/viz/MatmulTileViz";
import TwoLedgersViz from "./triton-kernel-programming-and-compiler/viz/TwoLedgersViz";
import LoweringStagesViz from "./triton-kernel-programming-and-compiler/viz/LoweringStagesViz";
import VectorizeLayoutViz from "./triton-kernel-programming-and-compiler/viz/VectorizeLayoutViz";

/**
 * Triton: block 프로그래밍 모델·autotune·MLIR 컴파일·specialization
 *
 * Triton kernel 이 무엇을 프로그래머에게 남기고 무엇을 compiler 에 넘기는지를 소유한다.
 * CUDA·CUTLASS·CuTe·Triton 의 층 구분은 /gpu/cuda-kernel-fusion#kernel-stack 이,
 * coalescing 과 shared memory 의 하드웨어 규칙은 /gpu/cuda-shared-memory 가 소유한다.
 */
export default function TritonKernelProgrammingAndCompilerArticle() {
  return (
    <div id="overview" className="space-y-16">
      <section id="block-program" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          원소 98,432개를 나누면 마지막 묶음에는 몇 개가 남을까
        </h2>
        <TritonKernelProgrammingAndCompilerViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            1,024개씩 나누면 96묶음이 꽉 차고 97번째에는 128개만 들어간다. 개발자는 한 묶음의 크기와 마지막 묶음에서 실제 값을 읽을 범위를 정한다. 각 원소를 어느 스레드에 맡길지는 컴파일러가 정한다. 트라이튼(Triton)에서는 이렇게 값의 묶음인 블록을 단위로 프로그램을 짠다.
          </p>
          <p>
            개발자는 블록 모양과 메모리를 읽는 순서, 유효한 위치를 가리는 마스크를 정한다. 워프 수와 미리 읽는 단계 수, 자동으로 비교할 설정도 고른다. 컴파일러는 블록을 워프와 스레드에 나눠 준다. 조건이 맞으면 이어진 주소의 접근을 묶고 여러 값을 한 명령으로 읽거나 읽기와 계산을 겹친다.
          </p>
          <p>
            CUDA에서는 스레드 하나가 원소 하나를 처리하는 예로 시작하는 경우가 많다. 트라이튼에서는 한 프로그램의 실행 단위인 인스턴스 하나가 <code>BLOCK_SIZE</code>개를 맡는다. 스레드별 번호를 적는 자리에 묶음 전체의 위치를 담은 텐서가 온다.
          </p>
          <p>
            트라이튼은 파이썬 문법으로 GPU 커널을 쓰는 전용 언어다. <code>@triton.jit</code>을 붙인 함수 본문은 컴파일러의 입력이 된다. 장치에서 쓸 코드에는 지원하는 파이썬 기본 연산과 <code>triton.language</code>의 내장 연산, 같은 방식으로 컴파일하는 다른 함수를 쓴다.
          </p>
          <p>
            커널 실행을 요청할 때 인스턴스를 몇 개 배치할지 격자 크기로 지정한다. 각 인스턴스는 <code>tl.program_id(axis)</code>로 자기 번호 pid를 얻는다. CUDA의 블록 번호와 비슷하다. 여기서는 스레드 번호를 따로 쓰지 않고 pid와 BLOCK_SIZE로 맡을 구간을 구한다.
          </p>
          <p>
            공식 벡터 덧셈 예는 원소 수 N을 98,432로, BLOCK_SIZE를 1,024로 둔다. 올림 나눗셈인 <code>triton.cdiv(98432, 1024)</code>의 결과는 97이다. 번호를 0부터 세면 마지막은 96이다. 96 × 1,024 = 98,304번에서 시작하면 실제 원소가 128개 남는다.
          </p>
          <p>
            나머지 896자리는 어떻게 건너뛸까? <code>mask = offsets &lt; N</code>으로 위치마다 참과 거짓을 표시하면 블록 모양의 마스크가 된다.
            </p><p><code>tl.load(ptr + offsets, mask=mask, other=0.0)</code>은 거짓인 자리를 읽지 않고 0.0을 채운다. <code>tl.store(ptr + offsets, y, mask=mask)</code>는 그 자리에 쓰지 않는다.
          </p>
          <p>
            CUDA에서 스레드별로 <code>if (i &lt; N)</code>을 검사하던 조건을 여기서는 한 묶음의 읽기와 쓰기에 인수로 넘긴다. 행렬 곱셈의 K축 끝이나 인과적 어텐션의 삼각형 범위도 이렇게 표시할 수 있다.
            </p><p>주소를 여럿 담은 텐서에는 읽기와 쓰기 마스크를 쓴다. 텐서 기술자를 쓴다면 모양과 빈자리를 채우는 규칙으로 경계를 나타낼 수도 있다.
          </p>
          <p>
            BLOCK_SIZE는 <code>tl.constexpr</code>로 선언한다. <code>tl.arange(0, BLOCK_SIZE)</code>의 길이가 텐서의 모양을 정하므로 컴파일할 때 알아야 한다. 여기서 길이는 2의 거듭제곱이다. 이 값이 달라지면 생성되는 코드와 자동으로 비교할 후보도 달라진다.
          </p>
        </div>
        <ExplainedFormula
          question="프로그램 하나가 맡을 구간과 마스크는 어떻게 정할까?"
          idea="묶음 번호 pid에 한 묶음의 크기 B를 곱하면 시작 위치다. 여기에 0부터 B−1까지 더해 모든 위치를 구한다. 각 위치가 N보다 작은지 검사한다."
          formula={String.raw`\begin{aligned}
\mathrm{offsets} &= \mathrm{pid}\cdot B + \mathrm{arange}(0, B) \\
\mathrm{mask} &= \mathrm{offsets} < N,\qquad G=\left\lceil N / B \right\rceil
\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}
\mathrm{offsets} &= \underbrace{\mathrm{pid}\cdot B}_{\text{묶음의 시작 위치}} + \underbrace{\mathrm{arange}(0, B)}_{\text{묶음 안 번호}} \\
\mathrm{mask} &= \underbrace{\mathrm{offsets} < N}_{\text{각 칸의 유효 여부}},\qquad \underbrace{G=\left\lceil N / B \right\rceil}_{\text{묶음 수}}
\end{aligned}`}
          mobileFormula={String.raw`\begin{aligned}
o &= pB+[0,\ldots,B-1] \\
m &= (o<N) \\
G &= \lceil N/B\rceil
\end{aligned}`}
          operations={[
            { expression: String.raw`\mathrm{pid}\cdot B`, annotation: ["pid가 96이고 B가 1,024이면 98,304다.", "마지막 인스턴스의 첫 위치다."] },
            { expression: String.raw`\mathrm{arange}(0, B)`, annotation: ["길이 B인 정수 텐서를 만든다.", "한 묶음의 모든 위치를 구한다."] },
            { expression: String.raw`\mathrm{offsets} < N`, annotation: ["위치마다 N보다 작은지 검사한다.", "읽기와 쓰기에 마스크로 넘긴다."] },
            { expression: String.raw`\left\lceil N / B \right\rceil`, annotation: ["98,432 ÷ 1,024 = 96.125를 올리면 97이다.", "마지막 묶음에 실제 원소 128개가 남는다."] },
          ]}
          terms={[
            { symbol: String.raw`\mathrm{pid}`, name: "인스턴스 번호", description: "tl.program_id(axis=0)이 돌려주는 인스턴스 번호다. 작은 화면의 식에서 p는 이 번호, o는 위치, m은 마스크다." },
            { symbol: String.raw`B`, name: "BLOCK_SIZE", description: "한 묶음의 원소 수다. 여기서는 tl.constexpr로 지정한 2의 거듭제곱이다." },
            { symbol: String.raw`N`, name: "원소 수", description: "실제 데이터의 길이다. 실행할 때 각 인스턴스가 같은 값을 받는다." },
            { symbol: String.raw`G`, name: "격자 크기", description: "실행할 인스턴스 수다. 격자 크기를 정하는 함수에 meta['BLOCK_SIZE']를 넣어 구한다." },
          ]}
          assumptions={["한 줄짜리 격자에서 한 줄씩 처리하는 예다. 행렬 곱셈에서는 pid를 (pid_m, pid_n)으로 나눠 행과 열의 위치를 2차원으로 펼친다.", "N이 B의 배수이면 모든 칸이 참이다. 컴파일러가 배수라는 조건을 확인할 수 없으면 마스크를 계산하는 명령이 남을 수 있다."]}
          interpretation="위치와 마스크를 같은 모양의 텐서로 나타내면 유효한 자리를 한꺼번에 지정할 수 있다. 컴파일러는 이어진 위치를 워프와 스레드에 배정해 메모리 접근을 묶을 수 있다."
        />
        <ContentBoundary article="triton-kernel-programming-and-compiler" />
      </section>

      <section id="launch-and-autotune" data-calculation-explained className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          워프 수와 미리 읽을 단계 수는 어떻게 고를까
        </h2>
        <TileShareViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            실행 설정인 <code>num_warps</code>로 한 인스턴스에 배정할 워프 수를 정한다. 여기서는 엔비디아 GPU의 한 워프가 32스레드이므로 전체 스레드 수는 32 × num_warps다. <code>num_stages</code>는 행렬 곱셈의 K 반복문처럼 미리 읽을 수 있는 일을 몇 단계에 나눠 겹칠지 정한다.
          </p>
</div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            행렬 곱셈의 타일을 128행, 128열, 깊이 32로 잡자. 출력은 128 × 128 = 16,384개다. 워프를 8개 쓰면 8 × 32 = 256스레드다. 고르게 나누면 워프 하나에 출력 2,048개, 스레드 하나에 FP32 누산값 64개가 돌아간다.
            </p><p>워프를 4개로 줄이면 스레드 128개로 나눠야 한다. 스레드마다 누산값이 128개가 돼 레지스터가 더 필요하다.
          </p>
</div>
        <StageMemoryViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            입력 타일을 세 벌 담는 예에서 한 벌은 A의 128 × 32칸과 B의 32 × 128칸이다. 두 입력이 각각 4,096개라 합치면 8,192개다. FP16이면 세 벌을 담는 데 3 × 8,192 × 2 = 49,152바이트, 곧 48KiB가 든다.
            </p><p>단계가 늘면 읽는 동안 다른 계산을 더 할 수 있다. 그만큼 <Link to="/cs/gpu/cuda-shared-memory#overview">공유 메모리</Link>를 더 써서 한 SM에 함께 올라갈 인스턴스가 줄 수도 있다.
          </p>
          <p>
            GPU와 입력 모양에 따라 빠른 설정이 다르다. <code>@triton.autotune(configs=[...], key=["M", "N", "K"])</code>에 <code>triton.Config</code> 목록을 주면 새로운 키 조합이 올 때 후보들의 실행 시간을 비교한다. 가장 빠른 설정을 해당 키에 기억한다.
          </p>
          <p>
            설정 하나에는 BLOCK_SIZE_M, BLOCK_SIZE_N, BLOCK_SIZE_K, GROUP_SIZE_M처럼 컴파일할 때 정할 값과 num_warps, num_stages가 들어간다. 한 조합이 커널 한 종류의 후보다. 자동 조정은 이 후보들 사이에서 고른다.
          </p>
          <p>
            여섯 후보를 서로 다른 (M, N, K) 두 조합으로 시험하면 후보를 여섯 개씩 두 번 평가한다. 평가 12건에 새 컴파일이 몇 번 필요할까? 두 입력에 같은 코드를 쓸 수 있다면 이미 만든 실행 파일을 다시 잰다. 입력에 맞춘 코드가 달라지면 새로 컴파일한다.
          </p>
          <p>
            후보 하나를 평가할 때도 예열하고 여러 번 실행한다. 평가 건수보다 실제 실행 횟수가 많아진다. 같은 키가 돌아오면 기억해 둔 설정을 쓴다. <code>cache_results=True</code>를 쓰면 측정 결과를 디스크에도 남길 수 있다. 첫 컴파일과 첫 설정 탐색, 준비가 끝난 뒤의 실행 시간은 따로 잰다.
          </p>
          <p>
            <code>prune_configs_by</code>로 성능 모형이 고른 상위 k개만 남기거나 입력 모양에 맞지 않는 후보를 제외하면 컴파일할 일이 준다. 출력에 결과를 누적하는 커널은 반복 측정 때 값이 섞이지 않도록 <code>reset_to_zero</code>로 0을 채우거나 <code>restore_value</code>로 원래 값을 돌려놓는다.
          </p>
        </div>
        <MatmulTileViz />
        <AlgorithmBlock
          title="행렬 곱셈에서 인스턴스 하나가 타일을 계산하는 순서"
          input={["실행할 때 주소 a_ptr, b_ptr, c_ptr와 크기 M, N, K, 보폭을 받는다.", "BLOCK_SIZE_M, BLOCK_SIZE_N, BLOCK_SIZE_K, GROUP_SIZE_M은 tl.constexpr로 정한다.", "실행 설정으로 num_warps와 num_stages를 준다."]}
          steps={[
            { code: "pid = tl.program_id(0);  num_pid_m = cdiv(M, BM);  num_pid_n = cdiv(N, BN)", note: "한 줄로 된 격자에 출력 타일 수인 num_pid_m × num_pid_n만큼 인스턴스를 배치한다." },
            { code: "group_id = pid // (GROUP_SIZE_M · num_pid_n);  pid_m, pid_n = grouped ordering(pid)", note: "GROUP_SIZE_M행씩 묶어 순서를 바꾸면 같은 A와 B 타일을 L2에서 다시 쓸 인스턴스가 이웃한다. 공식 예제에는 A100에서 이 변경으로 220TFLOP/s가 245TFLOP/s로 오른 사례가 있다." },
            { code: "offs_am = pid_m·BM + arange(BM);  offs_bn = pid_n·BN + arange(BN);  offs_k = arange(BK)", note: "한 줄짜리 arange를 [:, None]과 [None, :]으로 펼쳐 행과 열의 위치를 구한다." },
            { code: "acc = tl.zeros((BM, BN), float32)", note: "출력 타일의 모든 자리에 누산값을 둔다. num_warps개 워프가 나눠 레지스터에 담는다." },
            { code: "for k in range(cdiv(K, BK)):  a = tl.load(a_ptrs, mask=offs_k[None,:] < K − k·BK, other=0.0)", note: "K축 끝에서 범위를 벗어난 자리는 0으로 채운다. num_stages에 맞춰 다음 반복의 읽기를 앞당길 수 있다." },
            { code: "  b = tl.load(b_ptrs, mask=offs_k[:,None] < K − k·BK, other=0.0);  acc = tl.dot(a, b, acc)", note: "컴파일할 때 모양을 알면 행렬 곱셈 누산의 크기를 정할 수 있다. 지원하는 조건에서는 tl.dot을 텐서 코어 명령으로 바꾼다." },
            { code: "  a_ptrs += BK·stride_ak;  b_ptrs += BK·stride_bk", note: "주소 묶음을 K 방향으로 한 타일씩 옮긴다." },
            { code: "c = acc.to(float16);  c_mask = (offs_cm[:,None] < M) & (offs_cn[None,:] < N);  tl.store(c_ptrs, c, mask=c_mask)", note: "마지막에 편향을 더하거나 활성화 함수를 적용하면 별도 커널을 띄우지 않고 출력과 합칠 수 있다." },
          ]}
          output="출력 타일 하나를 C의 (pid_m, pid_n) 자리에 쓴다. 모든 인스턴스가 끝나면 C가 완성된다."
        />
      </section>

      <section id="jit-specialization" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          같은 설정으로 컴파일한 코드를 언제 다시 쓸 수 있을까
        </h2>
        <TwoLedgersViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <code>@triton.jit</code>을 붙인 함수는 보통 처음 호출할 때 컴파일한다. 실행 환경은 인수로 캐시 키를 만들고 같은 키에 해당하는 코드가 있으면 다시 컴파일하지 않고 실행한다. 어떤 항목이 달라지면 다른 코드를 찾게 될까?
          </p>
          <p>
            첫째는 입력의 자료형이다. FP16을 가리키는 주소와 FP32를 가리키는 주소는 다른 코드가 필요하다. 둘째는 <code>tl.constexpr</code>로 선언한 인수 자체의 값이다. BLOCK_SIZE가 1,024에서 512로 바뀌면 컴파일할 때 만드는 범위도 달라진다. 이렇게 조건에 맞춰 별도의 코드를 만드는 일을 특수화라 한다.
          </p>
          <p>
            셋째는 실행 인수에서 알아낸 속성이다. 장치용 코드를 만드는 백엔드가 정수의 성질이나 주소 정렬처럼 도움이 되는 정보를 골라 준다. 무엇을 고를지는 트라이튼 버전과 백엔드마다 다르다. 모든 정수를 언제나 16의 배수인지에 따라 구분한다고 볼 수 없다.
          </p>
          <p>
            주소가 잘 정렬돼 있고 길이가 16의 배수라는 사실이 전달된다고 하자. 한 스레드가 맡은 연속한 여러 값을 128비트 명령 하나로 읽을 수 있다. 보폭이 1인 것도 안다면 보폭을 곱하는 명령을 없앨 수 있다. 이러한 조건을 증명하지 못하면 최적화를 적용하기 어렵다.
          </p>
          <p>
            자료형이 같아도 실행 인수의 속성이나 블록 모양에 따라 다른 코드가 필요할 수 있다. 넷째인 실행 설정도 마찬가지다. num_warps가 달라지면 스레드 배치를 바꾼다.
            </p><p>만들어진 코드가 몇 종류인지 알려면 실제 JIT 캐시 키가 몇 가지인지 센다. 자동 조정에 쓴 키 개수와 후보 수만 곱하면 같은 코드를 여러 번 세기 쉽다.
          </p>
</div>
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            예를 들어 입력 모양 두 가지가 자동 조정에서는 다른 키가 된다고 하자. 자료형과 실행 인수의 속성이 같고 같은 설정 여섯 개를 시험하면 두 번째에 실행 파일 여섯 개를 다시 쓸 수 있다. 속성이 달라지면 일부나 전부를 새로 만들 수도 있다. 첫 요청에 드는 시간을 알려면 두 캐시를 따로 봐야 한다.
          </p>
          <p>
            <code>do_not_specialize</code>로 지정한 인수는 실행할 때 받은 값에 따라 코드를 나누지 않게 할 수 있다. <code>do_not_specialize_on_alignment</code>는 정렬 조건에 따른 구분을 끈다. 만들 코드가 줄어드는 대신 컴파일러가 활용할 정보도 줄 수 있다. 실제로 자주 들어오는 입력과 실행 시간을 보고 정한다.
          </p>
        </div>
        <TermBreakdown
          title="컴파일한 코드를 찾을 때 쓰는 네 가지 정보"
          description="키가 달라지면 해당 조건으로 만든 코드가 캐시에 있는지 다시 찾는다. 자동 조정은 별도 키로 실행 설정을 고른다."
          items={[
            { term: "입력 자료형", description: "주소가 가리키는 값의 자료형과 개별 인수의 자료형이다.", example: "x_ptr가 FP16 배열이면 *fp16, FP32 배열이면 *fp32다.", boundary: "자료형이 같으면 배열의 내용이나 길이가 달라도 이 부분은 같다." },
            { term: "컴파일할 때 정하는 값", description: "tl.constexpr 인수의 값은 코드를 만들 때 그대로 쓰인다.", example: "BLOCK_SIZE가 1,024일 때와 512일 때 arange의 길이가 달라진다.", boundary: "이 예에서는 텐서를 넘기지 않고 파이썬 상수를 준다." },
            { term: "인수의 속성", description: "백엔드가 골라낸 값의 성질이나 주소 정렬 정보다.", example: "자료형이 같아도 생성된 코드가 활용할 속성이 다르면 키가 달라질 수 있다.", boundary: "속성은 버전과 백엔드에 따라 달라진다. 값은 do_not_specialize로, 정렬은 do_not_specialize_on_alignment로 제어한다." },
            { term: "실행 설정", description: "num_warps, num_stages, num_ctas 같은 설정값이다.", example: "블록 크기가 같아도 워프 4개와 8개는 스레드 배치가 다르다.", boundary: "자동 조정은 이 설정과 컴파일할 때 정하는 상수를 묶어서 바꾼다." },
          ]}
        />
      </section>

      <section id="compiler-pipeline" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          한 묶음의 값을 어느 스레드가 읽을지 누가 정할까
        </h2>
        <LoweringStagesViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            트라이튼 컴파일러는 코드를 여러 단계로 바꾼다. 파이썬 구문 트리를 트라이튼 중간 표현(Triton IR, ttir)으로 바꾼다. GPU에 배치할 정보를 붙인 TritonGPU IR(ttgir)을 거쳐 LLVM IR이 된다. 엔비디아 장치에서는 이어서 PTX와 실행 파일인 cubin을 만든다. 블록을 워프와 스레드에 나누는 핵심 단계는 ttgir이다.
          </p>
          <p>
            트라이튼은 LLVM 프로젝트의 컴파일러 기반인 MLIR을 쓴다. MLIR에서는 특정 영역의 연산을 모아 방언이라는 단위로 정의한다. 한 방언을 장치에 더 가까운 표현으로 조금씩 바꾸는 컴파일 작업을 패스라 한다. 다른 컴파일러에서도 이 작업을 다시 쓸 수 있다.
          </p>
          <p>
            트라이튼은 tl.load와 tl.dot 같은 연산을 담을 방언을 정의하고 MLIR의 패스와 LLVM 백엔드를 쓴다. 2019년 논문은 LLVM 위에 트라이튼 중간 표현을 직접 구현했다. MLIR을 도입한 시점은 그 뒤다.
          </p>
          <p>
            ttir에는 블록 연산 사이의 데이터 흐름이 담긴다. 함수 본문을 호출 자리에 넣고, 같은 식을 한 번만 계산하며, 값을 여러 자리에 펼치는 순서를 바꾸고, 반복문을 풀기도 한다. 어느 스레드가 어느 원소를 들지는 아직 정하지 않았다.
          </p>
          <p>
            ttgir로 바꾸면서 텐서마다 배치 정보를 붙인다. num_warps로 지정한 워프들과 그 안의 스레드들에게 블록의 원소를 어떻게 나눠 줄지 적은 속성이다.
          </p>
          <p>
            coalesce는 이어진 주소를 묶어 읽는 배치를 고른다. accelerate-matmul은 tl.dot의 입력을 텐서 코어가 요구하는 모양에 맞춘다. remove-layout-conversions는 불필요한 배치 변환을 없앤다.
          </p>
          <p>
            pipeline 패스는 num_stages를 보고 K 반복문에서 읽기 요청을 앞당기고 공유 메모리에 여러 칸을 마련한다. 호퍼 이후의 일부 경로에서는 읽기와 계산을 서로 다른 워프에 맡기기도 한다. 커널을 쓸 때 적지 않은 구조를 컴파일러가 만들어 낸다.
          </p>
          <p>
            Halide나 TVM에서는 알고리즘과 별도로 타일 분할, 벡터화, 처리 순서를 지정할 수 있다. 트라이튼에서는 블록 크기와 워프 수 같은 조건을 주면 컴파일러가 데이터 흐름을 보고 나머지 배치와 순서를 정한다. 그 결정을 개발자가 일일이 바꾸기는 어렵다.
          </p>
</div>
        <VectorizeLayoutViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            자동 벡터화가 한 예다. 한 스레드에 연속한 원소가 여러 개 배정되고 주소 정렬과 길이 조건이 맞으면 LLVM IR로 변환할 때 여러 읽기를 128비트 명령 하나로 합칠 수 있다. 길이가 16의 배수라는 정보가 여기에 쓰일 수 있다. 워프 안에서도 스레드마다 이어진 주소를 받으면 <Link to="/cs/gpu/cuda-shared-memory#coalescing">메모리 접근을 묶을 수 있다</Link>.
          </p>
          <p>
            같은 코드에서 보폭이 커져 주소가 띄엄띄엄 떨어지면 여러 값을 연달아 읽을 수 없다. 컴파일에는 성공해도 벡터화가 사라져 실행 속도가 몇 배나 느려질 수 있다.
          </p>
        </div>
        <ProgressiveDetail
          title="엔비디아용 코드를 만드는 단계별 패스"
          preview="ttir에서 식을 정리하고 ttgir에서 값을 배치하며 읽기와 계산을 겹친다. llir에서 공유 메모리 주소를 정하면 PTX를 거쳐 ptxas가 장치 코드를 만든다. 장치 세대에 따라 적용하는 패스가 달라진다."
        >
          <p>
            make_ttir에서는 inliner를 거치고 SM90 미만에서는 텐서 기술자를 주소로 바꾼다. 이어 combine, reorder-broadcast, cse, symbol-dce, loop-unroll을 적용한다. 이 단계에서는 아직 num_warps와 num_stages에 따라 작업을 나누지 않는다.
          </p>
          <p>
            make_ttgir는 convert-to-ttgpuir로 배치를 지정한다. 이어 coalesce, f32-dot-tc, assign-cga-layouts, remove-layout-conversions, optimize-thread-locality, accelerate-matmul, optimize-dot-operands를 거친다.
          </p>
          <p>
            assign-latencies, schedule-loops, pipeline은 num_stages를 받는다. SM80과 SM90에서 쓰는 경로는 SM100 이후의 경로와 다르다. 호퍼의 워프 역할 분담과 블랙웰 이후의 warp-specialize, partition 패스도 같은 순서로 적용된다고 볼 수 없다.
          </p>
          <p>
            make_llir에서 allocate-shared-memory로 공유 메모리 위치를 정하고 to-llvmir로 LLVM IR을 만든다. make_ptx가 LLVM의 NVPTX 백엔드에서 PTX를 얻으면 make_cubin이 ptxas로 장치 명령인 SASS를 담은 cubin 파일을 만든다.
          </p>
          <p>
            패스 이름은 2026년 11월 2일 기준으로 원문이 지정한 main의 변경 이력 <code>19a5c66d023edacb12c0a64a4fb39c8e549bcd4b</code>를 따랐다. main은 계속 바뀐다. 실제 설치한 버전에서도 같은지 확인해야 한다.
          </p>
        </ProgressiveDetail>
      </section>

      <section id="tradeoff" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          트라이튼과 CUDA에서 개발자가 직접 정할 일은 무엇일까
        </h2>
        <ShortExplainer spec={CHOICE} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            소프트맥스를 한 커널로 합쳐 보자. 트라이튼에서는 한 행을 블록으로 읽고 최댓값과 지수, 합을 구하는 tl 연산을 쓴다. CUDA로 직접 짜면 워프 안에서 값을 모으고, 공유 메모리에 부분합을 두고, 끝에 걸친 스레드를 처리한다. 두 방식의 개발 비용은 레지스터와 공유 메모리 배치를 누가 검증하는지에 따라서도 달라진다.
          </p>
          <p>
            CUDA로는 읽기와 행렬 곱셈 누산을 맡을 워프를 직접 나눌 수 있다. <Link to="/cs/gpu/gpu-arch-hopper#tma">TMA</Link> 기술자를 지정하고 동기화 명령인 mbarrier도 직접 쓸 수 있다.
          </p>
          <p>
            트라이튼에서는 컴파일러가 커널의 구조를 알아봐야 이런 코드를 만들어 준다. 알아보지 못하면 개발자가 주로 바꿔 볼 값은 num_warps와 num_stages, 블록 크기다.
          </p>
          <p>
            공식 예제의 소프트맥스는 한 행이 SRAM에 들어가는 조건에서 여러 번 읽고 쓰는 파이토치 구현과 비교한다. 전송량만으로 기대한 이론적 속도 향상은 약 4배다. 행렬 곱셈에서는 저자가 cuBLAS와 비슷한 성능을 보고했다. GPU 세대와 자료형, 입력 모양이 달라지면 다시 잰다.
          </p>
          <p>
            실행 준비 시간도 고려한다. 미리 컴파일한 CUDA 커널은 빌드할 때 장치 코드를 만들 수 있다. 트라이튼은 보통 호출할 때 필요한 코드가 캐시에 없으면 새로 만든다. 입력 모양이 다양한 서비스라면 생성되는 코드의 가짓수에 따라 예열 시간과 캐시 크기가 달라진다.
          </p>
          <p>
            병목을 컴파일러가 처리할 수 있을까? 아직 컴파일러가 내지 못하는 명령을 직접 써야 할까? 팀이 CUDA 코드 검증에 드는 비용을 감당할 수 있을까? 세 조건이 모두 트라이튼에 유리하면 개발 비용을 줄일 수 있다. CUDA가 유리한 조건이 있으면 두 구현을 같은 입력 모양으로 재 본다.
          </p>
          <p>
            CUDA와 CUTLASS, CuTe, 트라이튼에서 개발자가 정하는 범위는 <Link to="/cs/gpu/cuda-kernel-fusion#kernel-stack">구현 도구를 고르는 절</Link>에서 비교한다. 같은 글의 마지막 절은 대상 환경마다 후보를 검증하는 순서를 다룬다.
          </p>
        </div>
        <TermBreakdown
          title="같은 소프트맥스를 한 커널로 구현할 때의 세 가지 기준"
          description="한 기준에서 유리해도 다른 기준에서 결과가 달라질 수 있다. 같은 작업과 같은 GPU에서 세 항목을 함께 비교한다."
          items={[
            { term: "개발 비용", description: "누가 배치와 동기화, 끝부분 처리를 검증할까?", example: "트라이튼에서는 마스크와 블록 연산을 쓴다. CUDA로는 워프 안의 축약과 공유 메모리의 부분합을 직접 처리한다.", boundary: "트라이튼에서도 워프 수와 블록 크기, 생성된 코드의 가짓수를 확인한다." },
            { term: "직접 제어할 범위", description: "워프의 역할을 나누고 TMA와 mbarrier를 직접 쓸 수 있을까?", example: "CUDA에서는 기술자를 직접 지정한다. 트라이튼은 컴파일러가 인식하는 구조에서 이를 만든다.", boundary: "지원 범위가 버전마다 달라지므로 확인한 날짜를 남긴다." },
            { term: "성능을 다시 확인할 조건", description: "어느 GPU와 자료형, 입력 모양에서 무엇과 비교했을까?", example: "소프트맥스의 약 4배는 한 행이 SRAM에 들어갈 때 연산을 합치지 않은 구현과 전송량으로 비교한 예상치다.", boundary: "다른 GPU나 입력 모양에서는 다시 잰다." },
          ]}
        />
      </section>

      <section id="evidence" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          2019년 논문과 지금의 구현은 어디서 달라졌을까
        </h2>
        <ShortExplainer spec={PROOF} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            값의 블록을 단위로 삼고 타일 분할과 메모리 접근 묶기, 공유 메모리 배치를 컴파일러에 맡기는 설계는 틸릿과 쿵, 콕스의 2019년 MAPL 논문에 나온다. 당시에는 C 계열의 Triton-C를 쓰고 LLVM 위에 직접 중간 표현을 만들었다. 파이썬 기반 전용 언어와 MLIR을 쓰는 컴파일 과정은 그 뒤에 도입됐다.
          </p>
          <p>
            원문은 2026년 11월 2일 기준 공식 문서와 main의 변경 이력 <code>19a5c66d023edacb12c0a64a4fb39c8e549bcd4b</code>에서 API 이름과 캐시 키, 패스를 확인했다. <code>python/triton/runtime/jit.py</code>와 <code>third_party/nvidia/backend/compiler.py</code>가 해당 파일이다. 특수화 규칙과 패스 목록은 실제 쓰는 버전과 대조한다.
          </p>
        </div>
        <div id="paper-triton-mapl" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Tillet, Kung, Cox · Triton: An Intermediate Language and Compiler for Tiled Neural Network Computations (MAPL 2019)"
            citeKey={1}
            href="https://www.eecs.harvard.edu/~htk/publication/2019-mapl-tillet-kung-cox.pdf"
          >
            타일을 언어가 직접 다루는 단위로 둔 Triton-C와 Triton-IR을 제안했다. Triton-JIT가 여러 단계의 타일 분할, 메모리 접근 묶기, 공유 메모리 할당, 동기화를 맡는다. cuBLAS 및 cuDNN과 비교한 성능은 저자가 당시 GPU에서 보고한 결과다.
          </CitationBlock>
        </div>
        <div id="doc-triton-programming-guide" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="Triton documentation · Programming guide chapter 1·2, tutorials 01 vector-add·03 matmul, triton.jit·triton.autotune·triton.Config API"
            citeKey={2}
            href="https://triton-lang.org/main/programming-guide/chapter-1/introduction.html"
          >
            한 묶음을 처리하는 프로그램과 스레드별 처리의 차이, 컴파일러의 자동 최적화, 다면체 모형 및 실행 순서를 지정하는 언어와의 차이를 설명한다. 벡터 덧셈의 원소 98,432개와 행렬 곱셈의 묶음 순서, 자동 조정 후보와 실행 설정은 공식 예제를 따랐다. 원문 확인일은 2026년 11월 2일이다.
          </CitationBlock>
        </div>
        <div id="source-triton-jit-runtime" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="triton-lang/triton · commit 19a5c66 · runtime/jit.py, runtime/autotuner.py, NVIDIA backend/compiler.py"
            citeKey={3}
            href="https://github.com/triton-lang/triton/blob/19a5c66d023edacb12c0a64a4fb39c8e549bcd4b/python/triton/runtime/jit.py"
            type="code"
          >
            JIT 캐시 키에 특수화 조건과 실행 설정이 들어가는 과정과 값 및 주소 정렬을 따로 제어하는 옵션을 확인했다. 자동 조정 결과와 컴파일한 코드를 별도로 보관한다. 엔비디아용으로 ttir, ttgir, llir, PTX, cubin을 만드는 순서와 패스도 확인했다.
          </CitationBlock>
        </div>
        <div id="doc-mlir" className="not-prose my-8 scroll-mt-24">
          <CitationBlock
            source="LLVM project · MLIR: Multi-Level Intermediate Representation"
            citeKey={4}
            href="https://mlir.llvm.org/"
          >
            방언으로 연산 집합을 정의하고 재사용할 수 있는 패스로 점차 LLVM IR까지 변환하는 기반이다. 트라이튼도 이 위에 방언과 패스를 둔다.
          </CitationBlock>
        </div>
        <p className="prose prose-neutral max-w-none dark:prose-invert">
          <Link to="/cs/gpu/cuda-kernel-fusion#kernel-stack">CUTLASS와 CuTe, 트라이튼의 선택 기준</Link>과 <Link to="/cs/gpu/cuda-matrix-multiply#tiled">CUDA 행렬 곱셈에서 직접 타일을 다시 쓰는 방법</Link>을 함께 살펴볼 수 있다.
        </p>
      </section>
    </div>
  );
}
