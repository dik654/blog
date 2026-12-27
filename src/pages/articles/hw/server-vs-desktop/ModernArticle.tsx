import ShortExplainer from "@/components/viz/ShortExplainer";
import { MEMORY, UPTIME } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { PlatformPathViz, ServerDecisionViz } from "./viz/ModernServerPlatformViz";
import OutOfBandPathViz from "./viz/OutOfBandPathViz";

const REDFISH="https://www.dmtf.org/standards/redfish";
const ENERGY="https://www.energystar.gov/products/spec/energy_star_computer_servers_version_4_0_pd";

export default function ModernArticle(){return <article className="space-y-14">
  <section id="overview" className="space-y-6">
    <header className="space-y-3"><p className="text-sm font-semibold text-primary">서버와 데스크톱을 고르는 기준</p><h2 className="text-3xl font-bold tracking-tight">24시간 이어지는 작업에는 어떤 장비가 필요할까?</h2>
      <ServerDecisionViz />
    </header>
    <p className="text-lg leading-8 text-foreground/90">원본 데이터 8 TiB와 임시 공간 2 TiB를 쓰는 작업을 가정한다. 작업은 24시간 이어지고 가속기와 네트워크 카드, NVMe 저장 장치가 동시에 움직인다. 합계 10 TiB는 작업 예시에서 다루는 데이터와 임시 공간의 크기다. 이 숫자만으로 메모리 용량이나 구매할 제품을 정할 수는 없다.</p>
    <p>먼저 동시에 실행할 작업 수와 필요한 용량을 적는다. 허용할 지연과 가용성도 서비스 수준 목표(SLO, service-level objective)로 정한다. 그런 다음 CPU에서 PCIe 연결이 시작되는 지점인 루트 복합체부터 각 장치까지 레인과 메모리 경로를 그린다.</p>
    <p>끝으로 운영체제와 별도로 서버를 관리하는 제어기(BMC, baseboard management controller)가 필요한지 판단한다. 전원을 끄지 않고 부품을 바꾸는 핫스왑과 장애 복구 절차도 점검한다. 계산 방법은 <a href="/cs/gpu/hw-memory#memory-workload-capacity-path" className="text-primary hover:underline">작업에 필요한 메모리 용량</a>과 <a href="/cs/gpu/gpu-interconnects#pcie-transaction-bandwidth-latency" className="text-primary hover:underline">PCIe의 이론 대역폭과 실제 전송량</a>에서 다룬다.</p>
    <ContentBoundary article="hw-server-vs-desktop" />
  </section>

  <section id="workload-envelope" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">01 · 동시에 필요한 자원</p><h2 className="mt-2 text-2xl font-bold">가장 바쁜 순간에 필요한 메모리를 계산한다</h2>
      <ShortExplainer spec={MEMORY} />
    </header>
    <p><strong>동시에 필요한 자원의 범위</strong>에는 CPU 스레드, 작업 메모리, PCIe 장치와 레인 수, 저장 장치의 처리량과 용량, 네트워크 대역폭이 들어간다. 허용할 중단 시간도 적는다. 데이터와 메타데이터를 처리하는 시간이 겹칠 수 있다. 각 단계의 최댓값을 무조건 더하지 않고 실행 기록에서 두 단계가 겹치는 동안의 사용량을 읽는다.</p>
    <ExplainedFormula question="데이터 8 TiB를 다루는 데 메모리가 얼마나 필요할까?" idea={<>가장 바쁜 순간에 메모리에 남아 있어야 하는 데이터만 센다. 운영체제와 페이지 캐시, 동시에 실행하는 작업의 몫을 더한 뒤 성장 여유를 두고 실제 사용 가능한 용량과 비교한다.</>} formula={String.raw`M_{need}=(M_{work}+M_{OS}+C M_{job})(1+h)\le M_{usable}`}
    mobileFormula={String.raw`\begin{aligned}M_0&=M_{work}+M_{OS}\\&\quad+C M_{job}\\M_{need}&=M_0(1+h)\\M_{need}&\le M_{usable}\end{aligned}`}
annotatedFormula={String.raw`\begin{gathered}
M_0=\underbrace{M_{work}}_{\text{작업 데이터}}+\underbrace{M_{OS}}_{\text{운영체제와 캐시}}+\underbrace{C M_{job}}_{\text{동시 작업분}}\\
M_{need}=M_0\underbrace{(1+h)}_{\text{성장 여유}}\le \underbrace{M_{usable}}_{\text{실사용 가능 용량}}
\end{gathered}`}
operations={[
  { expression: String.raw`M_{work}+M_{OS}+C M_{job}`, annotation: ["자주 쓰는 데이터와 운영체제에", "동시 작업 두 개의 몫을 더한다", "40 + 8 + 2×12 = 72 GiB"] },
  { expression: String.raw`(1+h)`, annotation: ["사용량 변동과 증가에 대비한다", "h=0.25이면 72 × 1.25 = 90 GiB"] },
  { expression: String.raw`\le M_{usable}`, annotation: ["실제로 쓸 수 있는 용량과 비교한다", "대역폭과 지연은 따로 잰다"] },
]} terms={[
      {symbol:"M_{need}",name:"필요한 메모리",description:"가장 바쁜 순간에 메모리에 함께 두어야 하는 전체 용량이다."},
      {symbol:"M_{work}",name:"작업 데이터",description:"현재 계산에서 거듭 읽거나 쓰는 데이터의 크기다."},
      {symbol:"M_{OS}",name:"운영체제와 캐시",description:"커널, 상주 프로그램과 페이지 캐시에 배정한 용량이다."},
      {symbol:"C",name:"동시 작업 수",description:"같은 시점에 실행하는 작업의 개수다."},
      {symbol:"M_{job}",name:"작업당 메모리",description:"작업 하나가 버퍼, 대기열과 임시 계산에 쓰는 용량이다."},
      {symbol:"h",name:"여유 비율",description:"사용량 변동과 앞으로 늘어날 몫에 대비해 잡는 비율이다."},
      {symbol:"M_{usable}",name:"실제 사용 가능 용량",description:"펌웨어와 예약 영역을 빼고 쓸 수 있다고 확인한 용량이다."}
    ]} assumptions={["같은 작업 기록과 같은 NUMA 배치에서 최댓값을 잰다.", "공유 캐시처럼 작업 수에 비례하지 않는 항목은 실측한 관계식으로 바꾼다."]} interpretation="40 GiB에 운영체제와 캐시 8 GiB, 작업당 12 GiB씩 두 작업의 몫을 더하면 72 GiB다. 여기에 25%를 더해 90 GiB를 잡는다. 이 용량만으로 대역폭이나 지연이 목표를 충족하는지는 알 수 없다." />
  </section>

  <section id="platform-topology" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">02 · 슬롯과 메모리 연결</p><h2 className="mt-2 text-2xl font-bold">여러 장치가 어느 구간을 함께 쓰는지 확인한다</h2>
      <PlatformPathViz />
    </header>
    <p>
            데스크톱 보드로도 작업을 처리할 수 있다. 먼저 슬롯 간격과 레인 분할 기능, 메모리 용량을 확인한다. 최대 부하가 오래 이어져도 충분히 식힐 수 있는지는 직접 시험한다.
          </p>
    <p>
            서버는 메모리 채널과 레인, CPU 소켓 수를 더 넓은 범위에서 고를 수 있다. 소켓이 둘이면 다른 소켓에 달린 메모리를 쓸 때 비용이 늘 수 있다. 이런 구조를 불균일 메모리 접근(NUMA, non-uniform memory access)이라 부른다. 여러 장치가 스위치에서 CPU 쪽으로 이어지는 통로를 공유하면 그 방향의 총전송량은 이 통로의 한계를 넘을 수 없다.
          </p>
    <ExplainedFormula question="여러 장치를 함께 쓸 때도 필요한 만큼 전송할 수 있을까?" idea={<>각 장치가 실제로 연결한 레인 수와 공유하는 구간을 그린다. 구간마다 같은 방향의 동시 요구량을 더해 실측한 전송량과 비교한다.</>} formula={String.raw`\forall e:\quad \sum_{i\in users(e)} B_i\le B^{achieved}_e`}
    mobileFormula={String.raw`\begin{aligned}&\forall e:\\&\sum_{i\in users(e)} B_i\\&\quad\le B^{achieved}_e\end{aligned}`}
annotatedFormula={String.raw`\underbrace{\forall e}_{\text{모든 공유 구간}}:\quad \underbrace{\sum_{i\in users(e)} B_i}_{\text{그 구간 동시 요구 합}}\le \underbrace{B^{achieved}_e}_{\text{실측 경로 용량}}`}
operations={[
  { expression: String.raw`\sum_{i\in users(e)} B_i`, annotation: ["같은 상위 연결이나 루트를 쓰는 장치가", "동시에 요구하는 대역폭을 더한다"] },
  { expression: String.raw`B^{achieved}_e`, annotation: ["실제로 합의한 전송 폭에서 잰다", "x16 슬롯도 x4로 연결될 수 있다"] },
]} terms={[
      {symbol:"e",name:"공유 구간",description:"PCIe 연결, 스위치의 상위 연결이나 소켓 사이의 연결 한 구간이다."},
      {symbol:"users(e)",name:"구간을 쓰는 장치",description:"같은 구간을 동시에 지나는 장치들의 집합이다."},
      {symbol:"B_i",name:"장치별 요구량",description:"고정한 작업 기록에서 장치 i가 요구하는 초당 유효 데이터의 바이트 수다."},
      {symbol:"B^{achieved}_e",name:"실측 전송량",description:"같은 데이터 크기와 방향에서 잰 초당 유효 데이터 전송량이다."}
    ]} assumptions={["동시에 실행할 단계와 전송 방향을 고정한다.", "전송 규약을 처리하는 비용과 경합까지 반영한 값을 쓴다. 이론 전송률인 GT/s만으로는 비교할 수 없다."]} interpretation="x16 모양의 슬롯도 x4로 연결되거나 다른 장치와 상위 통로를 나눠 쓸 수 있다. 대역폭 조건을 만족해도 작은 입출력 요청 중 유독 오래 걸리는 요청은 따로 확인한다." />
  </section>

  <section id="serviceability" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">03 · 정비와 복구</p><h2 className="mt-2 text-2xl font-bold">운영체제가 멈췄을 때 어디까지 원격으로 고칠 수 있을까?</h2>
      <OutOfBandPathViz />
    </header>
    <p>관리 제어기인 BMC는 운영체제와 별도로 동작한다. Redfish는 전원과 센서, 장치 목록과 펌웨어를 관리하는 방식을 표준화한다. 이 경로가 살아 있으면 운영체제가 멈춰도 상태를 읽고 전원을 제어할 수 있다.</p>
    <p>전원 이중화, 데이터 보존과 자동 복구에는 별도의 준비가 필요하다. 현장에서 교체할 수 있는 부품(FRU, field-replaceable unit)을 정하고 표시등과 슬롯 번호로 찾을 수 있어야 한다. 예비 부품, 복구 절차서와 응용 프로그램의 복제본도 마련한다. 핫스왑으로 교체 시간을 줄여도 서비스가 계속 동작한다고 단정할 수 없다.</p>
    <div id="paper-redfish"><CitationBlock type="code" citeKey={1} source="DMTF Redfish DSP0266 1.25.0 · 2026-09-14" href={REDFISH}><p><strong>문제</strong> 제조사가 달라도 운영체제 밖에서 장비를 관리하는 방식을 일관되게 표현해야 한다.</p><p><strong>핵심 기여</strong> 시스템, 섀시, 전원, 온도와 업데이트를 HTTP로 다루는 자원으로 정의한다.</p><p><strong>중요 가정</strong> Redfish 버전과 제조사별 지원 범위, 인증 방식과 관리망 분리 조건을 고정한다.</p><p><strong>근거 범위</strong> 2026-11-02에 확인한 최신 표준인 DMTF DSP0266의 통신 규약을 다룬다.</p><p><strong>일반화 금지</strong> 관리 API를 지원해도 하드웨어 이중화, 서비스 가용성과 펌웨어 안전성은 따로 확인해야 한다.</p></CitationBlock></div>
  </section>

  <section id="release-gate" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">04 · 도입 전 시험</p><h2 className="mt-2 text-2xl font-bold">같은 장비에서 호환성과 성능, 장애 복구를 시험한다</h2>
      <ShortExplainer spec={UPTIME} />
    </header>
    <p>후보 장비마다 CPU와 보드, BIOS와 BMC 버전, 메모리 모듈(DIMM)의 배치, 슬롯 배선, 전원 공급 장치(PSU)와 냉각 장치까지 부품 명세를 고정한다.</p>
    <ol className="list-decimal space-y-2 pl-5">
          <li>전원을 끈 상태에서 부팅한 뒤 메모리 부하 시험을 한다.</li>
          <li>GPU, NVMe와 네트워크 카드에 동시에 부하를 걸고 연결 구조와 서비스 수준 목표를 확인한다.</li>
          <li>시험 환경에서 전원 공급 장치, 드라이브, 팬 또는 운영체제 중 하나가 멈추는 상황을 한 번에 하나씩 재현한다.</li>
          <li>장비가 남긴 기록과 작업에 미친 영향을 살핀다. 교체와 원격 복구, 데이터 검증에 걸린 시간을 기록한다.</li>
        </ol>
    <p>한 단계라도 실패하면 검증을 마친 이전 구성으로 되돌린다.</p>
    <ExplainedFormula question="관찰한 기간에 서비스를 쓸 수 있었던 시간은 몇 퍼센트일까?" idea={<>사용자가 작업을 끝내지 못한 시간이 관찰 시간에서 차지하는 비율을 구해 1에서 뺀다.</>} formula={String.raw`A_{obs}=1-\frac{T_{unavailable}}{T_{observed}}`}
    mobileFormula={String.raw`\begin{aligned}A_{obs}&=1-\\&\quad\frac{T_{unavailable}}{T_{observed}}\end{aligned}`}
annotatedFormula={String.raw`A_{obs}=1-\frac{\underbrace{T_{unavailable}}_{\text{작업 못 한 시간}}}{\underbrace{T_{observed}}_{\text{관찰 기간}}}`}
operations={[
  { expression: String.raw`1-\frac{T_{unavailable}}{T_{observed}}`, annotation: ["작업을 마칠 수 없던 시간의 비율을", "1에서 뺀다", "24시간 중 15분 → 약 98.96%"] },
]} terms={[
      {symbol:"A_{obs}",name:"관찰 가용성",description:"정해진 기간에 사용자가 서비스를 쓸 수 있었던 시간의 비율이다."},
      {symbol:"T_{unavailable}",name:"중단 시간",description:"서비스 수준 목표에 비춰 요청을 완료하지 못한 시간을 합한 값이다."},
      {symbol:"T_{observed}",name:"관찰 시간",description:"같은 작업을 실행하고 유효한 관측 기록을 얻은 전체 시간이다."}
    ]} assumptions={["사용자 관점에서 중단의 뜻과 계획 정비를 포함할지부터 정한다.", "충분히 긴 기간을 관찰하고 모든 장애에서 같은 기준으로 시간을 잰다."]} interpretation="24시간 중 15분 동안 작업을 끝내지 못했다면 가용성은 1−15/1,440으로 약 98.96%다. 이 짧은 관찰값으로 연간 고장 확률을 추정할 수는 없다." />
    <div id="paper-energy-star-server"><CitationBlock type="paper" citeKey={2} source="ENERGY STAR Computer Servers Version 4.0 · 2023-04-12" href={ENERGY}><p><strong>문제</strong> 서버의 분류와 에너지 사용량 보고 조건, 시험 조건을 일관되게 정한다.</p><p><strong>핵심 기여</strong> 서버의 종류와 가동·대기 상태별 보고 방법, SERT 시험이 적용되는 범위를 제시한다.</p><p><strong>중요 가정</strong> 버전 4.0의 적용 범위와 인증 대상 구성을 확인한다.</p><p><strong>근거 범위</strong> ENERGY STAR 인증과 측정에 쓰는 규격이다.</p><p><strong>일반화 금지</strong> 인증 결과만으로 이 작업의 처리량과 가용성, 장비의 적합성을 판단할 수 없다.</p></CitationBlock></div>
  </section>
</article>}
