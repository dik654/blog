import { WORKLOAD_CHECK } from "./viz/calculation.shorts";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GEFORCE, SERVER, WORK, PURCHASE } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { FitAxesViz, GpuChoiceFlowViz } from "./viz/ModernGpuComparisonViz";
import MemoryBudgetFitViz from "./viz/MemoryBudgetFitViz";

const RTX5090="https://www.nvidia.com/en-us/geforce/graphics-cards/50-series/rtx-5090/";
const RTX4090="https://www.nvidia.com/en-us/geforce/graphics-cards/40-series/rtx-4090/";
const A100="https://www.nvidia.com/en-us/data-center/a100/";
const H100="https://www.nvidia.com/en-us/data-center/h100/";

export default function ModernGpuComparisonArticle(){return <article className="space-y-14">
  <section id="overview" className="space-y-6">
    <header className="space-y-3"><p className="text-sm font-semibold text-primary">RTX 4090·5090과 A100·H100 비교</p><h2 className="text-3xl font-bold tracking-tight">같은 작업을 네 후보에 맡기려면 무엇부터 맞출까?</h2>
      <GpuChoiceFlowViz />
    </header>
    <div className="rounded-2xl border border-primary/25 bg-primary/5 p-5"><p className="text-xs font-black tracking-[0.15em] text-primary">비교 기준</p><p className="mt-2 text-lg font-bold leading-8">세부 모델(SKU)별로 메모리와 소프트웨어 조건을 확인한다. 조건을 충족한 후보에 같은 입력과 서비스 수준 목표(SLA)를 적용해 지연 시간과 처리량, 전력과 실패율을 비교한다.</p></div>
    <p className="text-lg leading-8 text-foreground/90">GeForce RTX 4090과 5090은 소비자용 그래픽 카드다. A100과 H100은 서버 플랫폼에 쓰는 데이터센터용 가속기다. 데이터센터 제품은 메모리의 오류 정정(ECC), 기업용 소프트웨어와 지원, 여러 GPU를 연결하는 통신망과 운영 기능을 함께 제공한다.</p>
    <p className="text-lg leading-8 text-foreground/90">연산 성능의 최대치(TFLOPS)만 보면 용량과 계산 정밀도, 장착 형태와 서버를 늘릴 때 드는 비용을 놓친다. 여기서는 네 제품을 예로 들어 후보를 좁히는 방법을 살펴본다. 현재 판매하는 모든 GPU의 순위를 매기지는 않는다.</p>
    <p>먼저 모델과 데이터셋, 한꺼번에 처리할 묶음의 크기와 정밀도를 정한다. 지연 시간 목표와 동시 요청 수도 같은 작업 조건표에 적는다.</p>
    <p>메모리와 소프트웨어 조건을 충족한 후보에서 같은 구현을 실행하고 실제 처리량과 지연 시간, 소비 전력을 잰다.</p>
    <p>연산과 메모리 대역폭으로 성능의 상한을 구하는 방법은 <a className="text-primary hover:underline" href="/cs/gpu/gpu-architecture#gpu-peak-achieved-boundary">GPU 구조와 루프라인</a>에서 다룬다. PCIe와 NVLink의 범위는 <a className="text-primary hover:underline" href="/cs/gpu/gpu-interconnects">GPU 연결</a>에서, GPU와 호스트 채널 어댑터(HCA)가 직접 통신하는 경로는 <a className="text-primary hover:underline" href="/cs/gpu/rdma-roce#gpudirect-topology">RDMA와 RoCE</a>에서 확인할 수 있다.</p>
    <ContentBoundary article="hw-gpu-comparison" />
  </section>

  <section id="workload-envelope" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">01 · 작업 조건</p><h2 className="mt-2 text-2xl font-bold">GPU 한 장에 동시 요청까지 들어갈까?</h2>
      <MemoryBudgetFitViz />
    </header>
    <p><strong>작업 범위</strong>에는 GPU가 처리할 입력의 크기와 운영 조건을 적는다. 대규모 언어 모델을 실행한다면 모델 버전과 가중치·키·값(KV)의 자료형, 문맥 길이와 입력 처리 및 출력 생성 길이를 맞춘다. 첫 토큰까지 걸리는 시간(TTFT)과 이후 토큰당 시간(TPOT)의 목표, 배치 크기와 동시 요청 수도 포함한다.</p>
    <p>CUDA 커널을 비교할 때는 행렬 크기 M, N, K나 입력 크기, 자료의 배치와 정밀도, 허용 오차를 고정한다. CPU와 GPU 사이의 전송 시간을 포함했는지도 적는다.</p>
    <p>
            가중치 22 GB가 24 GB 카드에 들어가도 작업 공간과 KV 캐시, 그래프 캡처에 쓸 공간이 더 필요하다. 메모리를 나눠 쓰다 생기는 자투리와 동시 요청의 변동도 감안한다. 학습과 추론에 필요한 메모리는 각각 계산해야 한다.
          </p>
    <ExplainedFormula
        operationExample={<ShortExplainer spec={WORKLOAD_CHECK} />}
        question="모든 요청에 필요한 메모리가 실제 사용 가능한 용량 안에 들어갈까?" idea={<>고정 가중치와 동시 요청에 필요한 기록, 실행 중 작업 공간과 여유분을 더한다. 이 값이 카드에서 실제로 쓸 수 있는 용량 이하여야 한다.</>} formula={String.raw`\begin{aligned}M_{need}&=M_{weight}+C\,M_{state}\\&\quad+M_{workspace}+M_{headroom}\\[3pt]M_{need}&\le M_{usable}\end{aligned}`}
    mobileFormula={String.raw`\begin{aligned}M_{need}&=M_{weight}\\&+C\,M_{state}\\&+M_{workspace}\\&+M_{headroom}\\M_{need}&\le M_{usable}\end{aligned}`}
    annotatedFormula={String.raw`\begin{aligned}M_{need}&=\underbrace{M_{weight}}_{\text{request 무관 고정분}}+\underbrace{C\,M_{state}}_{\text{동시 작업×state}}\\&\quad+\underbrace{M_{workspace}+M_{headroom}}_{\text{runtime·운영 여유}}\\[3pt]M_{need}&\le \underbrace{M_{usable}}_{\text{reserve 뺀 실사용분}}\end{aligned}`}
    operations={[
  { expression: String.raw`M_{weight}+C\,M_{state}`, annotation: ["가중치는 한 번만 센다.", "KV 캐시 같은 기록은 동시 요청 수 C만큼 더한다.", "24 GB에서 가중치 22 GB를 빼면 2 GB가 남는다."] },
  { expression: String.raw`M_{workspace}+M_{headroom}`, annotation: ["커널 작업 공간과 그래프 캡처 비용에", "메모리 단편화와 입력 변동에 대비한 여유분을 더한다."] },
  { expression: String.raw`M_{usable}`, annotation: ["표기 용량에서 실행 환경과 운영체제가 예약한 양을 뺀다.", "이 범위에 들어가도 지연 시간 목표는 따로 확인한다."] },
]} terms={[
      {symbol:"M_{need}",name:"필요한 메모리",description:"해당 작업을 실행하는 동안 동시에 메모리에 있어야 하는 자료의 크기를 더한 값이다."},
      {symbol:"M_{weight}",name:"고정 메모리",description:"모델 가중치와 상수표처럼 요청 수와 무관하게 차지하는 공간이다."},
      {symbol:"C",name:"동시 작업 수",description:"메모리에 동시에 머무르는 요청이나 배치 슬롯의 개수다."},
      {symbol:"M_{state}",name:"작업당 기록",description:"KV 캐시와 활성값, 임시 데이터처럼 동시 작업 수가 늘면 함께 커지는 공간이다."},
      {symbol:"M_{workspace}",name:"실행 중 작업 공간",description:"커널과 라이브러리가 임시로 쓰는 공간과 그래프를 캡처할 공간이다."},
      {symbol:"M_{headroom}",name:"운영 여유",description:"단편화와 입력 변동, 실행 환경의 추가 예약과 향후 증가분에 대비해 남긴다."},
      {symbol:"M_{usable}",name:"실제로 쓸 수 있는 용량",description:"표기 용량에서 실행 환경과 화면 표시, 운영체제 등이 미리 차지한 용량을 뺀 값이다."},
    ]} assumptions={["모델과 실행 환경의 버전을 맞추고 실제 메모리 할당 방식을 반영한다.", "기록의 크기가 길이나 배치에 비례하지 않거나 여러 요청이 공유한다면 작업별로 실제 할당한 양을 쓴다."]} interpretation="가중치가 들어가도 C가 늘어나면 메모리 부족(OOM)으로 멈출 수 있다. 용량 조건을 만족해도 지연 시간과 메모리 대역폭이 충분한지는 따로 확인한다." />
    <div className="rounded-xl border border-border bg-card p-5 text-sm leading-6"><strong>요청 두 개를 동시에 처리하는 예</strong> 앞에서 본 여덟 요청과 조건을 달리해 보자. 24 GB 카드와 32 GB 카드에서 실제로 쓸 수 있는 용량을 각각 23 GB와 31 GB로 가정한다. 가중치 22 GB와 요청당 기록 0.5 GB 두 개, 작업 공간 1 GB와 여유분 1 GB를 더하면 25 GB다. 첫 후보는 용량이 모자라고 둘째만 성능 시험으로 넘어간다. 실제 비교에서는 두 카드의 사용 가능 용량을 실행 환경에서 직접 잰다.</div>
    <FitAxesViz />
  </section>

  <section id="consumer" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">02 · RTX 4090과 RTX 5090</p><h2 className="mt-2 text-2xl font-bold">소비자용 카드를 쓸 수 있는 조건</h2>
      <ShortExplainer spec={GEFORCE} />
    </header>
    <p>NVIDIA의 공식 사양에서 RTX 4090은 에이다 러브레이스(Ada Lovelace) 기반의 24 GB GDDR6X, RTX 5090은 블랙웰(Blackwell) 기반의 32 GB GDDR7을 쓴다. 제품 페이지를 확인한 시점의 보드 사양이다. 제조사별 보드와 드라이버, 전력 한도에 따라 실제 동작은 달라질 수 있다.</p>
    <p>한 장으로 처리할 수 있고 GeForce의 소프트웨어와 지원 범위가 맞는다면 서버 한 대에서 시제품을 만들거나 화면을 렌더링하거나 로컬에서 추론할 때 후보가 된다.</p>
    <p>메모리가 부족해 텐서 병렬 처리가 필요하거나 랙에서 24시간 내내 주 7일 운영하려면 카드 가격 외에도 살필 점이 있다. 검증된 서버 플랫폼과 MIG 방식의 격리, 기업 지원이 필요한지 확인한다. 모니터를 연결한 워크스테이션과 화면이 없는 서버는 실제로 쓸 수 있는 메모리와 냉각, 전력 조건도 다르다.</p>
    <div id="paper-geforce-specs"><CitationBlock type="code" citeKey={1} source="NVIDIA GeForce RTX 5090 / RTX 4090 official specifications" href={RTX5090}><p><strong>문제</strong> 두 GeForce 제품의 구조와 메모리 구성, 대역폭과 카드 요구 사항을 공식 사양에서 확인한다.</p><p><strong>핵심 아이디어</strong> 같은 회사의 제품 페이지에서 세대와 메모리, 기능을 비교하고 실제 작업은 따로 측정한다.</p><p><strong>중요 가정</strong> NVIDIA 제품 페이지를 확인한 시점과 파운더스 에디션 또는 기준 설계의 사양을 기록한다. 함께 대조할 문서는 <a className="text-primary underline" href={RTX4090}>RTX 4090 공식 페이지</a>다.</p><p><strong>근거 범위</strong> 공개한 제품 사양과 명시한 기능 조건까지 다룬다.</p><p><strong>일반화 금지</strong> AI TOPS나 대역폭이 늘어난 비율을 임의 모델의 지연 시간이나 처리량에 그대로 적용할 수 없다.</p></CitationBlock></div>
  </section>

  <section id="datacenter" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">03 · A100과 H100</p><h2 className="mt-2 text-2xl font-bold">같은 모델명이라도 장착 형태와 연결 방식이 다르다</h2>
      <ShortExplainer spec={SERVER} />
    </header>
    <p>A100은 암페어(Ampere), H100은 호퍼(Hopper) 세대의 데이터센터 GPU다. 같은 이름 안에도 PCIe와 SXM, 메모리 용량과 전력이 다른 세부 모델이 있다. ‘H100 80 GB’라는 표기만으로 플랫폼을 고르기 어려운 이유다. H100의 TMA와 트랜스포머 엔진, 클러스터 기능을 사용하는 경로와 대체 경로는 <a className="text-primary hover:underline" href="/cs/gpu/gpu-arch-hopper">호퍼 글</a>에서 다룬다.</p>
    <p>여러 GPU로 학습하거나 큰 모델을 추론할 때는 GPU 한 장의 고대역폭 메모리(HBM) 외에도 살필 점이 있다. GPU 사이의 연결 구조와 호스트의 PCIe 루트, 집단 통신 라이브러리와 서버 사이의 네트워크가 계산 한 번이나 토큰 하나에 걸리는 시간을 좌우한다.</p>
    <p>NVLink의 최대 대역폭과 실제 프로그램의 전체 합산 통신(all-reduce) 대역폭은 다르다. 보낼 자료의 크기와 연결 구조, 집단 통신 알고리즘을 고정한 뒤 실제 버스 대역폭과 걸린 시간을 측정한다.</p>
    <div id="paper-a100-datasheet"><CitationBlock type="code" citeKey={2} source="NVIDIA A100 Tensor Core GPU official product material" href={A100}><p><strong>문제</strong> A100의 암페어 구조와 메모리, GPU 하나를 나눠 쓰는 MIG와 장착 형태별 기능을 확인한다.</p><p><strong>핵심 아이디어</strong> 연산 성능과 용량, 대역폭과 분할 방식, 서버에 장착하는 조건을 함께 제시한다.</p><p><strong>중요 가정</strong> 비교할 PCIe 또는 SXM 세부 모델과 공식 사양서의 개정판을 기록한다.</p><p><strong>근거 범위</strong> NVIDIA가 게시한 A100의 제품 사양과 기능을 다룬다.</p><p><strong>일반화 금지</strong> 텐서 연산의 최대치나 MIG 지원 표시만으로 서비스 처리량과 격리를 보장할 수 없다.</p></CitationBlock></div>
    <div id="paper-h100-datasheet"><CitationBlock type="code" citeKey={3} source="NVIDIA H100 Tensor Core GPU official product specifications" href={H100}><p><strong>문제</strong> H100의 세부 모델별 정밀도에 따른 최대 연산량과 HBM 용량 및 대역폭, 전력과 연결 방식을 확인한다.</p><p><strong>핵심 아이디어</strong> 호퍼 가속기와 통신망의 기능을 장착 형태에 따라 구분한다.</p><p><strong>중요 가정</strong> H100의 SXM, NVL, PCIe 구분과 희소성 표기, 정밀도와 시스템 구성을 고정한다.</p><p><strong>근거 범위</strong> NVIDIA의 H100 공식 제품 페이지에 명시한 사양과 성능 시험 조건까지 다룬다.</p><p><strong>일반화 금지</strong> FP8과 TF32의 최대치나 특정 학습에서 얻은 배수를 모델과 소프트웨어, 품질 조건이 다른 사례에 그대로 적용할 수 없다.</p></CitationBlock></div>
  </section>

  <section id="blockchain" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">04 · 작업별 실측</p><h2 className="mt-2 text-2xl font-bold">작업 한 건을 마치는 데 드는 비용을 비교한다</h2>
      <ShortExplainer spec={WORK} />
    </header>
    <ul className="list-disc space-y-2 pl-6 text-sm leading-6 text-muted-foreground">
      <li><strong className="text-foreground">여러 해시를 묶어 계산할 때</strong> 정수 연산과 비트 연산, 메모리 접근량을 본다.</li>
      <li><strong className="text-foreground">MSM과 NTT</strong> 버킷에 접근이 몰리는 정도와 합산 비용 또는 계산 순서별 동기화와 통신량을 본다.</li>
      <li><strong className="text-foreground">언어 모델</strong> 토큰을 생성할 때는 가중치와 KV 캐시의 이동량을 본다. 학습할 때는 행렬 연산량과 집단 통신, 최적화에 필요한 메모리를 본다.</li>
    </ul>
    <p>이렇게 작업마다 시간이 많이 드는 곳이 달라 한 시험에서 얻은 순위를 다른 작업에 옮겨 쓸 수 없다.</p>
    <ExplainedFormula question="유효한 결과 하나를 얻는 비용은 얼마일까?" idea={<>같은 서비스 목표와 품질 기준을 충족한 후보끼리 비교한다. 일정 기간의 장비 비용과 에너지 비용, 운영비를 그 기간에 완료한 유효 작업 수로 나눈다.</>} formula={String.raw`C_{work}=\frac{C_{hardware}+C_{energy}+C_{ops}}{N_{valid\ work}}`}
    mobileFormula={String.raw`\begin{aligned}C_{sum}&=C_{hardware}\\&+C_{energy}+C_{ops}\\C_{work}&=\frac{C_{sum}}{N_{valid\ work}}\end{aligned}`}
    annotatedFormula={String.raw`C_{work}=\frac{\underbrace{C_{hardware}+C_{energy}+C_{ops}}_{\text{기간 총비용}}}{\underbrace{N_{valid\ work}}_{\text{SLA 통과 output 수}}}`}
    operations={[
  { expression: String.raw`C_{hardware}+C_{energy}+C_{ops}`, annotation: ["같은 기간의 장비 환산 비용과 전기·냉각 비용에", "운영 중단으로 인한 손실과 담당자의 인건비를 더한다."] },
  { expression: String.raw`N_{valid\ work}`, annotation: ["정확성과 품질, 지연 시간 목표를 모두 충족한", "결과만 분모에 넣는다.", "메모리 부족이 잦거나 오래 멈추는 카드는 단가가 올라간다."] },
]} terms={[
      {symbol:"C_{work}",name:"유효 작업당 비용",description:"해당 기간에 서비스 목표와 품질 기준을 충족하는 결과 하나를 만드는 데 든 총비용이다."},
      {symbol:"C_{hardware}",name:"기간 환산 장비비",description:"구매나 임대, 감가상각과 서버 부품에 드는 비용을 해당 기간에 맞게 환산한다."},
      {symbol:"C_{energy}",name:"전력과 냉각 비용",description:"전원에서 잰 전력과 시설의 전력 사용 효율(PUE)을 어디까지 반영했는지 명시한다."},
      {symbol:"C_{ops}",name:"운영 비용",description:"지원 비용과 운영 중단으로 인한 손실, 인건비와 예비 용량을 포함한다."},
      {symbol:"N_{valid\\ work}",name:"유효 완료 작업 수",description:"정확성과 품질, 지연 시간 목표를 모두 충족한 결과의 수다."},
    ]} assumptions={["작업 기록과 품질 기준, 측정 기간과 가용성 목표를 같게 둔다.", "중고 가격과 지역 전기 요금, 세금처럼 변하는 값은 결정하는 시점에 다시 견적을 받는다."]} interpretation="싼 카드도 메모리 부족과 운영 중단, 서버 확장 비용 때문에 유효 처리량이 적으면 건당 비용이 높아질 수 있다. 한 사람이 쓰는 작업에서는 기업용 기능이 필요 없어 데이터센터 제품의 추가 비용을 회수하지 못할 수도 있다." />
  </section>

  <section id="release-gate" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">05 · 구매 전 점검</p><h2 className="mt-2 text-2xl font-bold">사양표로 좁힌 후보에 같은 작업을 맡겨 본다</h2>
      <ShortExplainer spec={PURCHASE} />
    </header>
    <aside className="rounded-lg border border-border bg-card p-5 text-sm leading-6 text-muted-foreground">
    <p><strong className="text-foreground">구매 전 점검</strong> 세부 모델과 카드, 시스템, 드라이버와 실행 환경, 전력 한도와 작업 기록을 고정한다. 용량과 메모리 부족 여부, 정확성과 품질, 소프트웨어와 지원 범위, 장착 형태를 먼저 확인한다.</p>
    <p>예열 시간과 동기화 시점을 맞춰 지연 시간의 중앙값과 p95, 처리량과 실제 대역폭 및 초당 부동소수점 연산량(FLOP/s)을 잰다. 점유율과 통신량, 전원에서 측정한 전력, GPU 수에 따른 성능과 장애 복구도 비교한다.</p>
    <p>견적 날짜와 전기 요금, 지원 비용을 반영한 유효 작업당 비용과 앞으로 더 필요한 여유 공간을 보고 결정한다.</p>
    </aside>
  </section>
</article>}
