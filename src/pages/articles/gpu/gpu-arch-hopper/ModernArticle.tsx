import ShortExplainer from "@/components/viz/ShortExplainer";
import { SM, FP, TEST } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { ClusterScopeViz, HopperPipelineViz } from "./viz/ModernHopperViz";
import PipelineTimelineViz from "./viz/PipelineTimelineViz";
import ClusterDsmViz from "./viz/ClusterDsmViz";

const TUNING = "https://docs.nvidia.com/cuda/archive/12.8.1/hopper-tuning-guide/index.html";
const GUIDE = "https://docs.nvidia.com/cuda/archive/12.8.1/cuda-c-programming-guide/index.html";
const PTX = "https://docs.nvidia.com/cuda/archive/12.8.1/parallel-thread-execution/index.html#asynchronous-warpgroup-level-matrix-instructions";
const ARCHITECTURE = "https://developer.nvidia.com/blog/nvidia-hopper-architecture-in-depth/";

export default function ModernHopperArticle(){return <article className="space-y-14">
  <section id="overview" className="space-y-6">
    <header className="space-y-3"><p className="text-sm font-semibold text-primary">Hopper에서 행렬을 곱하는 과정</p><h2 className="text-3xl font-bold tracking-tight">다음 조각을 옮기는 동안 지금 조각을 계산한다</h2>
    <HopperPipelineViz />
    </header>
    <p className="text-lg leading-8 text-foreground/90">행렬 A와 B를 곱하려고 한다. 두 행렬이 고대역폭 메모리(HBM)에 있다. 이 예에서는 행렬 연산을 맡은 텐서 코어(Tensor Core)가 한 번에 쓸 작은 조각을 더 가까운 공유 메모리에 준비한다. 이렇게 나눈 조각을 타일(tile)이라고 부른다.</p>
    <p>GPU에서 계산을 맡는 단위를 스레드라고 한다. 여러 스레드가 원소마다 주소를 구해 조각을 옮기면 그만큼 계산에 쓸 자원이 줄어든다. 호퍼(Hopper) GPU에서는 한 스레드가 <strong>텐서 메모리 가속기(TMA)</strong>에 복사를 맡길 수 있다. 스레드 32개가 한 워프다. 타일이 도착하면 워프 네 개가 함께 계산한다.</p>
    <p>복사를 요청한 뒤 언제부터 값을 읽을 수 있을까? 계산이 끝나기 전에 다음 타일이 같은 칸을 덮어쓰지 않으려면 어떻게 해야 할까? 한 타일의 이동을 따라간 뒤 여러 블록이 협력하는 경우까지 살펴본다.</p>
    <p>스레드가 묶여 실행되는 구조와 메모리 계층은 <a className="text-primary hover:underline" href="/cs/gpu/gpu-architecture">GPU의 실행 구조</a>에서 다룬다. 여기서는 호퍼에서 복사와 계산을 겹치는 방법과 실제로 이 기능을 써도 되는 조건을 확인한다. 특정 H100 제품의 이론상 최고 속도를 모든 호퍼 제품이나 실제 커널에 그대로 적용할 수는 없다.</p>
    <aside className="rounded-lg border border-primary/25 bg-primary/5 p-5 text-sm leading-6"><strong>그림은 스레드 블록 하나의 예다.</strong> HBM에서 공유 메모리로 타일을 옮긴 뒤 행렬 연산 명령인 WGMMA로 읽는다. <strong>분산 공유 메모리(DSM)는 여러 블록이 협력할 때 선택할 수 있다.</strong> 이때는 클러스터 안에서 블록 번호로 다른 블록의 공유 메모리를 찾아가는 경로가 추가된다.</aside>
    <ContentBoundary article="gpu-arch-hopper" />
  </section>

  <section id="sm-structure" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">01 · SM 안의 대기</p><h2 className="mt-2 text-2xl font-bold">워프가 어떤 값을 기다리는지 확인한다</h2>
    <ShortExplainer spec={SM} />
    </header>
    <p><strong>SM(Streaming Multiprocessor)</strong>은 여러 워프의 명령을 실행하는 장치다. 함께 일하는 스레드를 블록으로 묶어 SM에 배치한다. 스레드 수와 레지스터, 공유 메모리와 블록 수의 한도가 함께 배치할 수 있는 일의 양을 정한다. 호퍼도 타일이 제때 도착하지 않으면 텐서 코어가 많아도 기다려야 한다.</p>
    <p>먼저 HBM이나 2차 캐시(L2)에서 공유 메모리로 누가 데이터를 옮기고 어느 지점에서 타일의 도착을 확인하는지 본다. 값을 받아 쓸 워프의 계산량과 다음 타일의 전송이 얼마나 겹치는지도 살핀다. <a className="text-primary hover:underline" href="/cs/gpu/gpu-architecture#gpu-latency-hiding-occupancy">점유율과 지연을 숨기는 조건</a>에서 본 것처럼 배치할 수 있는 워프 수와 실제로 줄어든 대기 시간은 따로 확인한다.</p>
  </section>

  <section id="tma" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">02 · TMA와 WGMMA</p><h2 className="mt-2 text-2xl font-bold">한 스레드가 복사를 맡기고 네 워프가 계산한다</h2>
    <PipelineTimelineViz />
    </header>
    <p>
            텐서 메모리 가속기(Tensor Memory Accelerator)는 전역 메모리와 공유 메모리 사이에서 큰 데이터 묶음이나 텐서 타일을 비동기로 옮긴다. 일차원 연속 복사와 달리 다차원 텐서 복사에는 호스트가 준비한 <strong>텐서 맵(tensor map)</strong>을 쓴다. 1~5차원의 크기와 주소 간격, 복사할 영역과 데이터 배치를 여기에 담는다.
          </p>
    <p>대표로 정한 한 스레드가 타일 좌표와 함께 복사를 요청한다. 하드웨어가 주소를 만들고 데이터를 옮긴다. 도착을 알리는 트랜잭션 배리어(transaction barrier)에서 요청한 바이트가 모두 도착했는지 확인한 뒤에야 공유 메모리의 타일을 읽는다.</p>
    <p><strong>WGMMA</strong>는 여러 워프가 함께 행렬을 곱하고 누적하는 호퍼의 명령이다.
    </p><p>첫 워프 번호가 4의 배수인 연속한 네 워프가 한 워프 그룹을 이룬다. 4 × 32 = 128개 스레드가 함께 <code>D = A × B + C</code>를 계산하는 비동기 명령을 낸다.</p>
    <p>B는 공유 메모리의 위치와 배치를 담은 디스크립터를 따라 읽는다. A는 공유 메모리나 레지스터에서 가져올 수 있다. 누적할 C와 결과 D는 참여 스레드의 레지스터에 나뉘어 있다.
    </p><p><strong>TMA가 공유 메모리에 타일을 준비하면 워프 그룹이 도착을 확인하고 WGMMA로 읽는다.</strong> 텐서 코어가 입력을 쓸 때까지 두 단계가 필요하다.</p>
    <ExplainedFormula question="복사와 계산을 겹치면 몇 마이크로초마다 타일 하나가 끝날까?" idea={<>일이 계속 이어질 때는 복사와 계산 중 더 긴 단계가 타일의 완료 간격을 정한다. 맨 처음 채우고 마지막에 비우는 시간도 따로 든다.</>} formula={String.raw`\begin{aligned}T_{stage}&=\max(T_{copy},T_{compute})\\[3pt]T_{pipe}&\approx T_{fill}+(L-1)T_{stage}+T_{drain}\end{aligned}`}
    mobileFormula={String.raw`\begin{aligned}T_{stage}&=\max(T_{copy},T_{compute})\\[3pt]T_{pipe}&\approx T_{fill}\\&\quad+(L-1)T_{stage}\\&\quad+T_{drain}\end{aligned}`}
    annotatedFormula={String.raw`\begin{aligned}T_{stage}&=\underbrace{\max(T_{copy},T_{compute})}_{\text{더 오래 걸리는 단계}}\\[3pt]T_{pipe}&\approx\underbrace{T_{fill}}_{\text{처음 채우기}}+\underbrace{(L-1)T_{stage}}_{\text{나머지 타일}}+\underbrace{T_{drain}}_{\text{마지막 비우기}}\end{aligned}`}
    operations={[
          { expression: String.raw`\max(T_{copy},T_{compute})`, annotation: ["복사와 계산을 겹치면", "더 오래 걸리는 단계가 간격을 정한다.", "복사 3 µs, 계산 5 µs라면 약 5 µs다."] },
          { expression: String.raw`(L-1)T_{stage}`, annotation: ["첫 타일 뒤로 L−1개가 이 간격으로 끝난다.", "처음과 끝의 시간까지 더해야 한다.", "겹치지 못하면 매번 두 시간의 합에 가까워진다."] },
        ]} terms={[
      {symbol:"L",name:"타일 수",description:"행렬곱의 공통 차원인 K축이나 일감의 순서에 따라 처리할 타일 개수다."},
      {symbol:"T_{pipe}",name:"전체 시간",description:"처음 채우기부터 마지막 작업이 끝날 때까지 타일 L개를 처리하는 데 걸리는 대략적인 시간이다."},
      {symbol:"T_{copy}",name:"타일 전송 시간",description:"TMA가 원본에서 공유 메모리나 DSM으로 옮기고 도착을 알리는 데 걸리는 시간이다."},
      {symbol:"T_{compute}",name:"타일 계산 시간",description:"타일을 받은 쪽이 행렬 연산이나 다른 계산을 수행하는 시간이다."},
      {symbol:"T_{stage}",name:"결과가 나오는 간격",description:"복사와 계산을 겹칠 때 더 긴 단계가 정하는 타일 사이의 간격이다."},
      {symbol:"T_{fill},T_{drain}",name:"처음과 끝의 시간",description:"첫 데이터를 준비하고 마지막 작업을 끝내는 구간은 다른 작업과 겹치지 못한다."},
    ]} assumptions={["버퍼를 따로 써서 현재 타일을 계산하는 동안 다음 타일을 옮길 수 있다고 가정한다.", "대역폭 경합과 디스크립터 준비, 배리어 대기와 마지막 일감의 불균형은 처음과 끝의 비용에 반영하거나 따로 측정한다."]} interpretation="복사 3 µs와 계산 5 µs를 겹치면 타일이 약 5 µs마다 끝난다. 타일 네 개라면 처음 3 µs와 마지막 5 µs를 더해 3 + 3 × 5 + 5 = 23 µs다. 전체가 4 × 5 = 20 µs는 아니다. 타일이 하나뿐이거나 앞 결과가 꼭 필요하면 타일당 시간은 두 단계의 합에 가까워진다." />
    <p>
            TMA에 복사를 맡겨도 두 작업이 저절로 겹치지는 않는다. 버퍼를 최소 두 벌 준비하고 배리어의 회차를 맞춘다. 이전 계산에서 다 읽기 전에는 같은 공유 영역을 덮어쓰지 않는다. 그림에서 2번 타일을 6 µs에 다 옮겼어도 3번을 복사하려면 1번 계산이 끝나는 8 µs까지 기다린다.
            </p><p>작거나 불규칙한 데이터를 옮길 때는 디스크립터 준비와 동기화 비용 탓에 일반 읽기보다 느릴 수 있다. 네 타일을 하나씩 복사하고 계산하면 4 × (3 + 5) = 32 µs다. 두 시간을 비교한 것은 가정한 모형에서의 계산이다.
          </p>
    <div id="paper-hopper-wgmma"><CitationBlock type="code" citeKey={2} source="NVIDIA PTX ISA 8.7 · CUDA 12.8.1 · Asynchronous Warpgroup-level Matrix Instructions" href={PTX}><p><strong>네 워프가 값을 읽는 조건</strong> 호퍼의 워프 그룹이 공유 메모리에서 피연산자를 읽고 레지스터에 결과를 누적하는 과정을 확인한다.</p><p><strong>비동기 행렬곱</strong> <code>wgmma.mma_async</code> 명령에 참여하는 128개 스레드와 피연산자의 위치, 디스크립터, 명령 순서와 완료 조건을 설명한다.</p><p><strong>적용 조건</strong> CUDA 12.8.1에 포함된 PTX ISA 8.7에서 이 명령을 지원하는 대상과 행렬 모양, 자료형과 정렬 제약을 따른다.</p><p><strong>확인할 범위</strong> 워프 그룹의 실행 범위와 입력 메모리, 누적값의 위치를 확인할 수 있다.</p><p><strong>한계</strong> 이 명령을 써도 TMA 전송이 항상 계산과 겹치거나 전체가 빨라지지는 않는다.</p></CitationBlock></div>
    <div id="paper-hopper-tuning"><CitationBlock type="code" citeKey={1} source="NVIDIA Hopper Tuning Guide · CUDA 12.8.1" href={TUNING}><p><strong>호퍼의 실행 자원</strong> 연산 능력 등급 9.0에서 비동기 작업과 TMA, 블록 클러스터를 활용할 조건을 살핀다.</p><p><strong>전송과 계산</strong> 호퍼에 맞춘 실행 및 메모리 기능과 프로그램을 작성할 때 고려할 사항을 다룬다.</p><p><strong>적용 조건</strong> CUDA 12.8.1과 등급 9.0을 대상으로 삼고 실제 장치의 속성을 확인한다.</p><p><strong>확인할 범위</strong> 호퍼에서 성능을 조정할 때 쓸 공식 지침을 제공한다.</p><p><strong>한계</strong> 모든 커널에서 속도가 향상된다고 보장할 수 없다. 이후 세대에서도 같은 규칙을 쓸 수 있는지는 따로 확인한다.</p></CitationBlock></div>
  </section>

  <section id="cluster" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">03 · 블록 클러스터와 DSM</p><h2 className="mt-2 text-2xl font-bold">여러 블록이 공유 메모리를 나눠 쓸 때는 범위가 정해져 있다</h2>
    <ClusterScopeViz />
    </header>
    <p>같은 GPU 처리 클러스터(GPC)에 여러 블록을 함께 배치하는 묶음이 <strong>스레드 블록 클러스터(thread block cluster)</strong>다. 필요에 따라 이 묶음을 정하면 그 안에서 블록 번호(rank)로 다른 블록의 공유 메모리 주소를 찾아갈 수 있다.</p>
    <p>이렇게 접근하는 주소 공간을 <strong>분산 공유 메모리(Distributed Shared Memory)</strong>라고 한다. 같은 클러스터에 속한 블록들이 함께 존재하는 동안만 쓸 수 있다. 다른 블록의 메모리에 접근하기 전에 모두 시작했는지, 블록이 끝나기 전에 원격 접근을 모두 마쳤는지 동기화로 확인한다.</p>
    <ClusterDsmViz />
    <p>
            예를 들어 히스토그램에서 값의 구간마다 빈도를 세는 칸을 16개 둔다. 한 블록에 네 칸만 들어가면 네 블록에 나눠 담을 수 있다. 0번 블록에서 9번 칸을 갱신하려면 그 칸을 맡은 2번 블록을 찾는다. 한 블록에 들어가지 않지만 여러 블록의 공유 메모리를 합치면 들어가는 일감이 이 방식의 후보다.
          </p>
    <p>다른 블록의 공유 메모리에 접근하고 클러스터에서 동기화하려면 자기 블록의 공유 메모리만 쓸 때보다 비용이 들 수 있다. 블록을 함께 배치하는 조건도 스케줄링을 제한한다. 같은 일을 전역 메모리로 수행할 때와 실제 전송량, 실행 중 대기와 점유율, 전체 시간을 비교한다.</p>
    <div id="paper-cuda-clusters"><CitationBlock type="code" citeKey={3} source="NVIDIA CUDA C++ Programming Guide 12.8.1 · Thread Block Clusters" href={GUIDE}><p><strong>클러스터의 범위</strong> 클러스터를 설정하고 동기화하는 방법과 분산 공유 메모리의 주소 범위를 확인한다.</p><p><strong>블록끼리의 협력</strong> 그리드와 블록 사이에 선택적으로 두는 클러스터와 그룹 연산을 설명한다.</p><p><strong>적용 조건</strong> 연산 능력 등급 9.0 이상을 대상으로 이식할 수 있는 클러스터 크기와 제품별 한도, 실행 API를 확인한다.</p><p><strong>확인할 범위</strong> CUDA 12.8.1의 프로그래밍 모형과 API가 보장하는 동작을 다룬다.</p><p><strong>한계</strong> 기능을 지원하는 장치마다 클러스터 크기와 원격 접근 지연이 같다고 단정할 수 없다.</p></CitationBlock></div>
  </section>

  <section id="transformer-engine" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">04 · 트랜스포머 엔진</p><h2 className="mt-2 text-2xl font-bold">FP8로 바꿀 때 수치 범위와 모델 품질을 함께 확인한다</h2>
    <ShortExplainer spec={FP} />
    </header>
    <p>호퍼의 트랜스포머 엔진(Transformer Engine)은 텐서 코어에서 행렬을 계산할 때 일감에 맞춰 8비트 부동소수점(FP8)과 더 높은 정밀도를 쓸 수 있도록 하드웨어와 소프트웨어를 함께 제공한다.
    </p><p>텐서마다 배율을 정하고 표현할 수 있는 범위를 넘거나 값이 너무 작아지는 오버플로와 언더플로를 관리한다. 중간 결과를 더할 때의 정밀도와 학습한 모델의 품질도 확인한다.</p>
    <p>
            텐서 코어의 이론상 최고 처리량은 밀집 행렬과 희소 행렬에서 다르다. 입력과 누산의 정밀도, 클록과 실제 명령 경로에 따라서도 상한이 달라진다.
          </p>
    <p>일반 CUDA 코어의 FP32 최고 처리량과 텐서 코어의 FP8 최고 처리량을 그대로 나눠서는 학습이 몇 배 빨라지는지 알 수 없다. 그 비율에는 데이터 이동과 행렬곱 이외의 계산, 장치 간 집합 통신, 최적화 알고리즘과 수렴의 차이가 빠져 있다.</p>
    <div id="paper-hopper-whitepaper"><CitationBlock citeKey={4} source="NVIDIA Hopper Architecture In-Depth" href={ARCHITECTURE}><p><strong>호퍼의 설계</strong> 텐서 코어와 트랜스포머 엔진, TMA와 클러스터, 시스템 연결을 설계한 이유를 설명한다.</p><p><strong>기능의 조합</strong> 인공지능과 고성능 계산에서 정밀도 선택, 데이터 이동과 여러 장치로의 확장을 함께 다룬다.</p><p><strong>적용 조건</strong> 공개한 호퍼 H100의 제품 구성과 해당 문서 판본의 최고 처리량 조건을 따른다.</p><p><strong>확인할 범위</strong> NVIDIA가 밝힌 아키텍처 기능과 명시한 성능 시험 조건까지 확인한다.</p><p><strong>한계</strong> 공개한 최고 처리량이나 한 시험의 속도 향상 폭을 임의의 응용 프로그램에 그대로 적용할 수 없다.</p></CitationBlock></div>
  </section>

  <section id="release-gate" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">05 · 호환성과 채택</p><h2 className="mt-2 text-2xl font-bold">지원하지 않는 장치의 대체 경로까지 확인한 뒤 채택한다</h2>
    <ShortExplainer spec={TEST} />
    </header>
    <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground"><strong className="text-foreground">먼저 실행 조건을 고정한다.</strong> GPU의 고유 식별자(UUID)와 연산 능력 등급, 컴파일 대상과 드라이버, 툴킷과 컴파일러를 기록한다. 실제로 선택된 커널과 데이터 형식, 배율을 정하는 규칙도 남긴다.</aside>
    <p>TMA와 WGMMA, 클러스터를 적용한 경로를 검사한다. 지원하지 않는 장치에서는 대체 경로가 동작해야 한다. 크기가 홀수이거나 경계에 걸친 입력도 기본 경로와 같은 결과를 내는지 먼저 확인한다.</p>
    <p>예열 뒤 같은 조건에서 기본 경로와 하나씩 짝지어 비교한다. 커널과 전체 실행 시간 각각의 중앙값과 95백분위수(p95), 실측 대역폭과 초당 부동소수점 연산 수(FLOP/s), 실제 전송량과 점유율, 대기와 품질 지표를 본다. 기능을 지원한다는 표시나 높은 이론상 처리량만으로는 채택하지 않는다.</p>
  </section>
</article>}
