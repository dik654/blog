import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { GemmDataflowViz, GemmMeasurementViz, GemmReleaseViz, TileReuseViz } from "./viz/ModernGemmViz";
import NaiveRereadViz from "./viz/NaiveRereadViz";
import EdgeTileViz from "./viz/EdgeTileViz";

const GUIDE = "https://docs.nvidia.com/cuda/archive/13.4.2/cuda-programming-guide/02-basics/writing-cuda-kernels.html";
const PRACTICES = "https://docs.nvidia.com/cuda/archive/13.4.2/cuda-c-best-practices-guide/index.html";
const SAMPLE = "https://github.com/NVIDIA/cuda-samples/blob/v13.4/cpp/0_Introduction/matrixMul/matrixMul.cu";

export default function ModernCudaMatrixMultiplyArticle() {
  return (
    <article className="space-y-14">
      <section id="overview" className="space-y-6">
        <header className="space-y-3"><p className="text-sm font-semibold text-primary">행렬곱의 데이터 이동</p><h2 className="break-keep text-3xl font-bold tracking-tight [text-wrap:balance]">결과 한 칸을 채운 뒤 어디에 같은 수를 다시 쓸까?</h2>
        <GemmDataflowViz />
        </header>
        <p data-teach-level="S" className="text-lg leading-8 text-foreground/90">CUDA에서 두 행렬을 곱할 때 이웃한 결과를 계산하는 데 같은 수가 여러 번 쓰인다. <strong>전역 메모리에서 작은 조각을 한 번 가져와 여러 작업이 나눠 쓰면</strong> 곱셈 횟수는 그대로여도 같은 수를 다시 읽는 횟수는 줄어든다.</p>
        <p data-teach-level="B">4×4 행렬 두 개를 곱한다고 하자. 행과 열은 0번부터 센다. A의 1번 행 <code>[1,2,3,4]</code>와 B의 2번 열 <code>[5,6,7,8]</code>이 만나는 C[1,2]를 보자. 같은 순번끼리 곱해 더하면 <span className="tabular-nums">1×5 + 2×6 + 3×7 + 4×8 = 70</span>이다.</p>
        <p data-teach-level="0">여기서는 스레드 하나가 결과 한 칸을 맡는다. 모두 16개다. 같은 행을 맡은 네 스레드는 A의 같은 네 수가 필요하다. 같은 열을 맡은 네 스레드는 B에서 같은 값을 읽는다. 한 번 읽은 값을 몇 칸의 계산에 돌려 쓸 수 있는지가 중요하다.</p>
        <ContentBoundary article="cuda-matrix-multiply" />
      </section>

      <section id="naive" data-teach-level="1" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">01 · 한 칸의 계산</p><h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">스레드마다 한 칸씩 계산하면 같은 수를 몇 번 읽을까?</h2>
        <NaiveRereadViz />
        </header>
        <p>M×K 행렬 A와 K×N 행렬 B를 곱하면 결과 C는 M×N이다. 이 밀집 행렬곱을 여기서는 GEMM이라고 부른다. 2차원 스레드 번호로 행 <code>row</code>와 열 <code>col</code>을 구한다. 단순한 구현에서는 범위에 드는 스레드만 K개를 곱해 더한다. <a className="text-primary hover:underline" href="/cs/gpu/cuda-thread-hierarchy#indexing-2d">CUDA의 스레드 배치</a>에서 그리드와 블록 크기를 올림해 잡는 방법을 볼 수 있다.</p>
        <ExplainedFormula question="결과 한 칸과 행렬 전체에 연산이 몇 번 필요할까?" idea={<>A의 행과 B의 열에서 같은 순번 k에 놓인 두 수를 곱하고 합에 더한다. 이 곱셈과 덧셈을 묶은 한 번의 곱누산(MAC)을 두 연산으로 센다. 결과가 M × N칸이고 한 칸마다 K번 곱누산하므로 약 2MNK회다.</>} formula={String.raw`C_{ij}=\sum_{k=0}^{K-1}A_{ik}B_{kj},\qquad F\approx2MNK`}
        mobileFormula={String.raw`\begin{aligned}C_{ij}&=\sum_{k=0}^{K-1}A_{ik}B_{kj}\\[3pt]F&\approx2MNK\end{aligned}`}
        annotatedFormula={String.raw`C_{ij}=\underbrace{\sum_{k=0}^{K-1}A_{ik}B_{kj}}_{\text{K번 곱해 더한 합}},\qquad \underbrace{F\approx2MNK}_{\text{전체 연산 수}}`}
        operations={[
  { expression: String.raw`\sum_{k=0}^{K-1}A_{ik}B_{kj}`, annotation: ["A의 i번 행과 B의 j번 열에서", "같은 k끼리 곱해 합에 더한다.", "K가 4면 한 칸에 곱누산 네 번이다."] },
  { expression: String.raw`F\approx2MNK`, annotation: ["M × N칸마다 K번 곱누산한다.", "FMA를 두 연산으로 세면 2MNK회다.", "4×4 두 행렬은 16 × 4 × 2 = 128회다."] },
]} terms={[
          { symbol: "A,B", name: "입력 행렬", description: "A는 M×K, B는 K×N이다. A의 열 수와 B의 행 수가 같아야 한다." },
          { symbol: "C_{ij}", name: "결과 한 칸", description: "결과의 i번 행과 j번 열이 만나는 자리의 값이다." },
          { symbol: "i,j,k", name: "행과 열, 순번", description: "i와 j는 결과의 위치다. k는 서로 곱할 두 수를 고르는 순번이다." },
          { symbol: "M", name: "결과의 행 수", description: "A와 C의 행 수다." },
          { symbol: "N", name: "결과의 열 수", description: "B와 C의 열 수다." },
          { symbol: "K", name: "짝의 개수", description: "결과 한 칸에 필요한 곱누산 횟수다." },
          { symbol: "F", name: "부동소수 연산 수", description: "일반 밀집 행렬곱에서 곱하고 더하는 FMA 한 번을 2 FLOP으로 센 값이다." },
        ]} assumptions={["A와 B, C는 행을 따라 연속해서 저장한 밀집 행렬이다. 각각 M×K, K×N, M×N이다.", "FMA를 두 연산으로 센다. 빈칸 채우기와 마지막 결과 처리, 위치 계산은 뺐다."]} interpretation="M과 N, K가 모두 4면 16칸에 각각 곱누산을 네 번씩 해 128 FLOP이다. 실제로 발행한 명령 수와 텐서 코어의 처리량은 따로 확인한다." />
        <p>
            각 스레드가 전역 메모리에서 A의 행과 B의 열을 직접 읽는다고 하자. 수 하나를 네 번씩 요청하므로 32개를 읽는 요청은 모두 128번이다. 캐시가 중복을 일부 흡수하더라도 매번 같은 방식으로 재사용하리라는 보장은 없다.
            </p><p>한 스레드가 B의 열을 따라간다는 사실만으로 워프 전체의 접근 효율을 알 수는 없다. 같은 시점에 이웃 스레드가 어떤 주소를 읽는지, 값이 어떻게 배치됐는지를 봐야 한다. K가 커지면 요청량과 실제 전송 횟수가 모두 늘어날 수 있다.
          </p>
      </section>

      <section id="tiled" data-teach-level="2" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">02 · 공유 메모리 활용</p><h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">한 조각을 함께 읽고 다음 조각으로 넘어간다</h2>
        <TileReuseViz />
        </header>
        <p>블록이 맡을 작은 조각을 <strong>타일</strong>이라고 한다. 블록 안의 스레드들이 이웃 주소를 모아 읽어 A와 B의 타일을 공유 메모리로 옮긴다. 한 블록이 함께 쓰는 공간이다. 모두 값을 채우고 나서 읽도록 <code>__syncthreads()</code>로 기다린다.</p>
        <p>4×4 타일에서 A와 B를 한 번씩 읽으면 FP32 값 32개에 128바이트다. 이 값으로 곱누산 64번, 곧 128 FLOP을 계산한다.
        </p><p>각 스레드는 타일에서 같은 순번의 두 수를 골라 곱한 값을 합에 더한다. 현재 타일을 다 읽기 전에 다음 타일을 덮어쓰면 계산이 틀린다. 같은 공간을 쓰기 전에 한 번 더 기다린다. <a className="text-primary hover:underline" href="/cs/gpu/cuda-shared-memory">공유 메모리의 범위와 뱅크</a>와 <a className="text-primary hover:underline" href="/cs/gpu/cuda-sync-streams#overview">블록 동기화</a>에서 각각의 조건을 확인할 수 있다.</p>
        <ExplainedFormula question="전역 메모리에서 한 바이트를 읽어 몇 번 계산할 수 있을까?" idea={<>K 방향으로 한 조각씩 처리한다. A와 B에서 T²개씩 읽으면 T²개 스레드가 각자 T번 곱누산할 수 있다. T가 커지면 한 번 읽은 값으로 더 많이 계산하지만 필요한 자원도 늘어난다.</>} formula={String.raw`I_{tile}\approx\frac{2T^3\ \mathrm{FLOP}}{2T^2s\ \mathrm{byte}}=\frac{T}{s}\ \mathrm{FLOP/byte}`}
        mobileFormula={String.raw`\begin{aligned}I_{tile}&\approx\frac{2T^3}{2T^2s}\\[3pt]&=\frac{T}{s}\ \mathrm{FLOP/byte}\end{aligned}`}
        annotatedFormula={String.raw`I_{tile}\approx\frac{\overbrace{2T^3\ \mathrm{FLOP}}^{\text{곱누산 연산 수}}}{\underbrace{2T^2s\ \mathrm{byte}}_{\text{A와 B에서 읽은 양}}}=\underbrace{\frac{T}{s}\ \mathrm{FLOP/byte}}_{\text{바이트당 연산 수}}`}
        operations={[
  { expression: String.raw`2T^3\ \mathrm{FLOP}`, annotation: ["결과를 맡은 T²개 스레드가", "조각 하나당 T번씩 곱누산한다."] },
  { expression: String.raw`2T^2s\ \mathrm{byte}`, annotation: ["A와 B에서 각각 T²개를 읽는다.", "한 수가 차지하는 공간은 s바이트다."] },
  { expression: String.raw`\frac{T}{s}\ \mathrm{FLOP/byte}`, annotation: ["읽은 값 하나를 모두 T번 쓴다.", "FP32에서 T가 4면 1, 32면 8이다.", "실제 전송량으로도 다시 계산한다."] },
]} terms={[
          { symbol: "T", name: "타일 한 변의 길이", description: "여기서는 한 블록이 맡은 정사각형 조각의 행 수이자 열 수다." },
          { symbol: "s", name: "원소당 바이트 수", description: "FP32라면 한 원소가 4바이트다." },
          { symbol: "I_{tile}", name: "타일의 연산 집약도 추정값", description: "이 단계에서 전역 메모리에 읽기를 요청한 바이트 수로 연산량을 나눈 값이다." },
        ]} assumptions={["K 방향 한 단계에서 A와 B의 타일을 전역 메모리에서 한 번씩 읽는다. C에 쓰는 비용과 캐시, 가장자리 처리는 뺐다.", "가져온 값 하나를 블록 안에서 총 T번 유효하게 쓴다."]} interpretation="FP32에서는 T가 4일 때 약 1 FLOP/byte, 32일 때 약 8 FLOP/byte다. 캐시와 C의 읽기·쓰기, 덜 찬 타일과 자료형, 컴파일러의 명령 변환도 실제 전송량에 영향을 준다. 프로파일러의 전송량으로 다시 계산한다." />
        <EdgeTileViz />
        <p>행렬 크기가 T의 배수가 아니면 마지막 조각에 행렬 밖의 칸이 생긴다. 각 입력을 읽기 전에 범위를 확인하고, 없는 값의 공유 메모리 자리에는 0을 넣는다. 결과를 쓸 때는 <code>row&lt;M &amp;&amp; col&lt;N</code>을 만족하는지 확인한다.
        </p><p>예를 들어 10×10을 4×4씩 나누면 마지막 조각의 k = 10, 11은 범위 밖이다. 블록 전체를 건너뛰면 8, 9번 행과 열이 만나는 네 칸도 잃는다. 일부 스레드만 먼저 끝내지 말고 모두 필요한 동기화 지점에 도달하게 한다.</p>
        <div id="paper-cuda-programming-guide"><CitationBlock type="code" citeKey={1} source="NVIDIA CUDA Programming Guide 13.4.2" href={GUIDE}><p>블록에 일을 나눠 주는 실행 설정과 공유 메모리의 범위를 설명한다. 한 블록의 스레드가 <code>__syncthreads()</code>에서 만난 뒤에는 다른 스레드가 앞서 쓴 값을 읽을 수 있다.</p><p>CUDA 13.4.2 문서와 장치의 연산 능력 등급, 자원 한도를 함께 본다. 어느 타일 크기가 모든 GPU와 행렬에서 빠른지까지 정해 주지는 않는다.</p></CitationBlock></div>
      </section>

      <section id="performance" data-teach-level="3" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">03 · 실행 시간 측정</p><h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">답을 확인한 다음 같은 구간에서 시간과 전송량을 잰다</h2>
        <GemmMeasurementViz />
        </header>
        <p>먼저 결과를 기준값과 비교한다. 처음 실행할 때는 실행 환경을 초기화하고 모듈을 불러오며 비어 있던 캐시를 채우느라 시간이 더 들 수 있다. 예열용 실행은 측정할 반복에서 뺀다.</p>
        <p>커널 실행만 잴 때는 같은 스트림에 시작과 종료를 표시하는 CUDA 이벤트를 기록한다. 종료 이벤트가 끝날 때까지 기다린 뒤 경과 시간을 확인한다. 여러 번 반복해 시간의 분포를 살핀다.</p>
        <p>CPU 시계로 전체 시간을 재려면 측정을 시작할 때와 마칠 때 GPU의 어떤 작업까지 끝나야 하는지 정한다. 커널 실행을 요청한 함수가 돌아와도 GPU의 작업은 계속될 수 있다.</p>
        <ExplainedFormula question="연산 처리량과 유효 대역폭은 어떻게 구할까?" idea={<>유효한 계산량과 읽고 쓰기를 요청한 바이트 수를 같은 실행 시간으로 나눈다. 프로파일러가 보고한 실제 DRAM 전송량은 따로 기록한다. 그래야 이웃한 접근이 합쳐진 효과와 캐시의 영향을 요청량과 구분할 수 있다.</>} formula={String.raw`\begin{aligned}P_{ach}&=\frac{2MNK}{t}\\[3pt]B_{eff}&=\frac{B_{read}+B_{write}}{t}\end{aligned}`}
        mobileFormula={String.raw`\begin{aligned}P_{ach}&=\frac{2MNK}{t}\\[3pt]B_{eff}&=\frac{B_{read}+B_{write}}{t}\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}P_{ach}&=\frac{\underbrace{2MNK}_{\text{유효 연산 수}}}{\underbrace{t}_{\text{커널 시간}}}\\[3pt]B_{eff}&=\frac{\underbrace{B_{read}+B_{write}}_{\text{요청한 바이트 수}}}{t}\end{aligned}`}
        operations={[
  { expression: String.raw`\frac{2MNK}{t}`, annotation: ["유효한 연산 수를 CUDA 이벤트로 잰", "커널 시간으로 나눈다.", "2.147 GFLOP ÷ 0.20 ms ≈ 10.74 TFLOP/s"] },
  { expression: String.raw`\frac{B_{read}+B_{write}}{t}`, annotation: ["요청한 읽기와 쓰기 바이트 수를 더하고", "같은 시간으로 나눠 유효 대역폭을 구한다.", "실제 DRAM 전송량도 따로 기록한다."] },
]} terms={[
          { symbol: "M,N,K", name: "행렬의 크기", description: "결과의 행과 열 수, 입력에서 짝지을 수의 개수다. 비교할 때는 모두 같게 둔다." },
          { symbol: "t", name: "커널 실행 시간", description: "예열한 뒤 같은 스트림의 CUDA 이벤트로 잰 시간이다. 단위는 초다." },
          { symbol: "P_{ach}", name: "초당 연산 수", description: "FMA를 두 연산으로 센 유효 연산 수를 실행 시간으로 나눈 값이다." },
          { symbol: "B_{eff}", name: "유효 대역폭", description: "읽기와 쓰기를 요청한 바이트 수를 실행 시간으로 나눈 값이다." },
          { symbol: "B_{read},B_{write}", name: "요청한 바이트 수", description: "기본 구현과 타일 구현에서 같은 기준으로 센다. 프로파일러가 보고한 실제 전송량은 따로 센다." },
        ]} assumptions={["행렬 크기와 자료형, 결과 허용 오차, 컴파일러와 클록 상태를 맞춘다.", "측정 구간에 든 커널과 스트림을 명시한다. CPU와 GPU를 오가는 양방향 복사는 전체 시간에 포함해 따로 기록한다."]} interpretation="2MNK/t가 커져도 전체 시간은 길어질 수 있다. 유효 대역폭이 최대치보다 낮으면 메모리 접근 외에도 원인이 있는지 루프라인과 대기 원인, 점유율을 함께 살핀다." />
        <p>M과 N, K가 모두 1,024이고 자료형이 FP32라면 2 × 1,024³ = 2,147,483,648회, 약 2.15 GFLOP이다. 커널 실행 시간의 중앙값을 0.20ms로 가정하면 약 10.74 TFLOP/s다. 계산을 위한 예시다. 제품의 최대치와 비교하려면 정밀도와 희소성, 클록과 텐서 코어 사용 조건을 맞춰야 한다.</p>
        <div id="paper-cuda-best-practices"><CitationBlock type="code" citeKey={2} source="NVIDIA CUDA C++ Best Practices Guide 13.4" href={PRACTICES}><p>비동기로 실행한 커널을 CUDA 이벤트로 재고 기준 결과와 비교하는 방법을 설명한다. 유효 대역폭을 구하는 법과 공유 메모리로 행렬곱의 입력을 다시 쓰는 예도 실려 있다.</p><p>작업과 정밀도, GPU와 소프트웨어를 맞추고 시간과 바이트 수를 셀 구간을 정한다. 예제의 타일이 다른 장치와 행렬 크기에서도 가장 빠르다고 보장하지 않는다.</p></CitationBlock></div>
        <div id="paper-cuda-matrix-sample"><CitationBlock type="code" citeKey={3} source="NVIDIA cuda-samples v13.4 · matrixMul" href={SAMPLE}><p>공개 예제의 MatrixMulCUDA는 블록이 공유 메모리에 두 조각을 올리고, 모두 채운 뒤와 다 쓴 뒤에 동기화한다. v13.4의 입력 크기와 빌드 조건, 지원 장치 안에서 호출 방법과 정답 검사를 보여 준다.</p><p>이 예제를 모든 크기의 행렬 끝까지 처리하는 구현이나 cuBLAS보다 빠르다는 근거로 쓸 수 없다. 앞에서 든 범위 검사와 0 채우기는 끝이 남는 크기를 처리하기 위한 조건이다.</p></CitationBlock></div>
      </section>

      <section id="release-gate" data-teach-level="4" className="space-y-6">
        <header><p className="text-sm font-semibold text-primary">04 · 채택 기준</p><h2 className="mt-2 break-keep text-2xl font-bold [text-wrap:balance]">실제 입력에서 빠른 타일 크기를 고른다</h2>
        <GemmReleaseViz />
        </header>
        <ul className="space-y-3 pl-5 text-sm leading-7">
          <li>타일을 키우면 값을 여러 번 쓸 수 있다. 대신 블록당 스레드 수와 공유 메모리, 스레드당 레지스터 수가 늘어 함께 상주할 수 있는 블록이 줄어들 수 있다.</li>
          <li>아주 작은 행렬에서는 커널 실행을 준비하고 동기화하는 비용이 더 클 수 있다. K가 아주 길거나 한쪽 변이 짧은 행렬에는 정사각형 타일이 맞지 않을 수도 있다.</li>
          <li>cuBLAS는 텐서 코어와 단계별 실행, 계산 끝의 결과 처리를 더 잘 활용할 수 있다. 같은 연산 조건에서 반드시 비교한다.</li>
        </ul>
        <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><p><strong className="text-foreground">입력별로 결과를 확인한다.</strong> M과 N, K가 0, 1, 홀수이거나 타일 크기의 배수가 아닌 경우를 살핀다. 값의 크기도 바꿔 가며 CPU나 라이브러리의 기준 결과와 허용 오차 안에서 일치하는지 확인한다.</p><p>난수 시드와 자료형, GPU와 컴파일러, 드라이버와 클록을 맞춘다. 예열과 반복 횟수를 정하고 단순 구현과 타일 구현, cuBLAS의 커널 시간과 전체 시간에서 중앙값과 95백분위수(p95)를 비교한다.</p><p>연산 처리량과 유효 대역폭, 실제 DRAM 전송량, 점유율과 대기 원인도 기록한다. 결과가 맞고 목표 입력에서 시간이 줄어든 경우에만 채택한다. 다른 입력에서 느려지면 기존 구현을 쓴다.</p></aside>
      </section>
    </article>
  );
}
