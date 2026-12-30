import ShortExplainer from "@/components/viz/ShortExplainer";
import { MOUNT, HEAT, TEST } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { NvmeBoundaryViz, NvmePathViz } from "./viz/ModernNvmeViz";
import LaneFunnelViz from "./viz/LaneFunnelViz";
import LittleLawViz from "./viz/LittleLawViz";
const NVME="https://nvmexpress.org/wp-content/uploads/NVM-Express-Base-Specification-Revision-2.4-Ratified-2026.07.31.pdf";
const E1S="https://members.snia.org/document/dl/26956";
export default function ModernArticle(){return <article className="space-y-14">
  <section id="overview" className="space-y-6">
    <header className="space-y-3"><p className="text-sm font-semibold text-primary">M.2, U.2와 U.3, E1.S의 장착 조건</p><h2 className="text-3xl font-bold tracking-tight">NVMe SSD를 이 서버에 꽂을 수 있을까?</h2>
      <NvmeBoundaryViz />
    </header>
    <p className="text-lg leading-8 text-foreground/90">
            NVMe라는 이름은 명령을 주고받는 방식을 알려 준다. 서버에 들어갈 크기인지는 따로 확인한다. 예를 들어 24시간 동안 원본 데이터 8 TiB와 임시 공간 2 TiB를 쓰면서 메타데이터를 여러 위치에서 읽고 쓰는 작업을 생각해 보자. 먼저 통신 규약과 전송 방식을 확인한다. 제어기에서 CPU의 PCIe 루트까지 레인 수를 표시한 뒤 실제 모델의 소비 전력과 공기 흐름, 가동 중 교체 조건을 확인한다.
          </p>
    <p>PCIe 레인의 비트와 바이트 환산, 유효 전송량 계산은 <a href="/cs/gpu/gpu-interconnects#pcie-transaction-bandwidth-latency" className="text-primary hover:underline">PCIe 대역폭 계산</a>에서 다룬다. 여기서는 M.2와 U.2, U.3, E1.S를 서버 안에 어떻게 장착하고 정비하는지 살펴본다.</p>
    <ContentBoundary article="hw-nvme-storage" />
  </section>
  <section id="protocol-form-factor" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">01 · 통신과 장착</p><h2 className="mt-2 text-2xl font-bold">같은 NVMe 명령도 장치의 크기와 연결 단자가 다를 수 있다</h2>
      <ShortExplainer spec={MOUNT} />
    </header>
    <p>
            NVMe 기본 규격은 컴퓨터의 소프트웨어와 비휘발성 저장 장치 사이에서 명령을 보내고 완료를 보고하는 방식, 대기열과 제어기의 동작을 정의한다. 명령을 PCIe, TCP 또는 RDMA로 어떻게 전달하는지는 전송 방식별 규격에서 다룬다.
          </p>
    <p>
            M.2는 작은 내부 모듈을 쓰기에 유리하다. 모듈을 바꿀 공간과 공기가 지날 통로는 섀시 안에 확보해야 한다. U.2와 U.3, 그리고 E1.S를 포함한 EDSFF 계열은 전면 장착 공간을 마련하고 가동 중에 장치를 교체하거나 열을 빼도록 설계하기 쉽다. 실제 지원 여부는 저장 장치와 후면 연결 기판, 펌웨어의 조합에 달려 있다.
          </p>
    <div id="paper-nvme-base"><CitationBlock type="paper" citeKey={1} source="NVM Express Base Specification 2.4 · 2026-07-31" href={NVME}><p><strong>문제</strong> 여러 전송 방식을 쓰는 비휘발성 저장 장치와 통신하려면 공통 규약이 필요하다.</p><p><strong>핵심 기여</strong> 제어기와 제출 및 완료 대기열, 명령과 상태의 동작을 전송 방식과 구분한다.</p><p><strong>중요 가정</strong> 기본 규격 2.4와 실제 장비가 쓰는 명령 집합 및 전송 규격의 버전을 함께 고정한다.</p><p><strong>근거 범위</strong> 2026-11-02에 확인한 NVMe 기본 규격이 정의한 동작을 다룬다.</p><p><strong>일반화 금지</strong> NVMe 규격을 따른다고 장착 형태와 지연, 내구성이나 가동 중 교체가 보장되지는 않는다.</p></CitationBlock></div>
  </section>
  <section id="path-budget" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">02 · 레인과 공유 구간</p><h2 className="mt-2 text-2xl font-bold">제어기에서 CPU까지 가장 좁은 통로를 찾는다</h2>
      <NvmePathViz />
    </header>
    <LaneFunnelViz />
    <ExplainedFormula question="여러 저장 장치를 동시에 쓸 때 전체 전송 속도는 어디에서 제한될까?" idea={<>저장 장치와 실제 연결, 후면 기판, 스위치의 상위 통로, CPU 루트에서 같은 방향으로 처리할 수 있는 양을 잰다. 그중 가장 작은 값이 전체 경로의 상한이다.</>} formula={String.raw`B_{end\text{-}to\text{-}end}\le\min(B_{device},B_{link},B_{backplane},B_{switch},B_{root})`}
    mobileFormula={String.raw`\begin{gathered}
B_1=\min(B_{device},B_{link})\\
B_2=\min(B_1,B_{backplane})\\
B_3=\min(B_2,B_{switch})\\
B_{end\text{-}to\text{-}end}\le\min(B_3,B_{root})
\end{gathered}`}
annotatedFormula={String.raw`\begin{gathered}
B_1=\min(B_{device},B_{link})\\
B_2=\min(B_{backplane},B_{switch})\\
B_{end\text{-}to\text{-}end}\le\underbrace{\min(B_1,B_2,B_{root})}_{\text{경로 중 가장 좁은 구간}}
\end{gathered}`}
operations={[
          { expression: String.raw`\min\left(\begin{gathered}B_{device},B_{link},\\[4pt]B_{backplane},\\[4pt]B_{switch},B_{root}\end{gathered}\right)`, annotation: ["입출력 구간마다 잰 전송량 중", "가장 작은 값이 전체 경로의 상한이다", "x4 장치 4개가 x8을 공유하면 x8이 한계다"] },
        ]} terms={[
      {symbol:"B_{end-to-end}",name:"전체 경로의 유효 전송량",description:"프로그램이 초당 전송을 끝낸 유효 데이터의 바이트 수다."},
      {symbol:"B_{device}",name:"저장 장치의 처리량",description:"대기열과 블록 크기, 읽기와 쓰기의 비율을 고정하고 장치가 지속해서 낸 속도다."},
      {symbol:"B_{link}",name:"실제 연결의 전송량",description:"실제 PCIe 세대와 폭, 통신 규약을 처리하는 비용을 반영한다."},
      {symbol:"B_{backplane}",name:"후면 기판의 전송량",description:"연결 단자와 신호를 정돈하는 리타이머, 케이블이 허용하는 전송량이다."},
      {symbol:"B_{switch}",name:"스위치의 상위 통로",description:"여러 저장 장치가 함께 쓰는 통로의 처리량이다."},
      {symbol:"B_{root}",name:"CPU 쪽 경로",description:"CPU 루트 복합체와 NUMA 노드의 메모리로 이어지는 경로에서 잰 처리량이다."}
    ]} assumptions={["같은 방향으로 동시에 전송하는 작업 단계를 비교한다.", "장시간 부하를 유지하면서 실측한 값을 쓴다. 장치 여러 개를 나란히 쓸 때는 각 구간에서 동시에 처리한 합계를 비교한다."]} interpretation="x4 장치 네 개가 x8 상위 통로를 공유하면 총전송량은 x8의 한계를 넘지 못한다. 이 값으로 작은 임의 입출력의 지연 시간 중 99백분위수를 알 수는 없다." />
  </section>
  <section id="thermal-serviceability" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">03 · 열과 정비</p><h2 className="mt-2 text-2xl font-bold">장치 두께와 장착 위치가 냉각과 교체에 미치는 영향</h2>
      <ShortExplainer spec={HEAT} />
    </header>
    <p>
            처음에는 빠른 장치도 제어기 온도나 NAND 플래시 상태에 따라 속도를 낮출 수 있다. 장치의 두께와 표면적, 장착 공간이 공기의 흐름에 영향을 준다. 실제 섀시에서 흡기 조건과 온도에 따른 팬 속도, 방열판과 인접 슬롯의 장착 상태를 고정하고 온도와 전력, 처리량을 함께 기록한다.
          </p>
    <p>
            가동 중 장치를 바꾸는 핫플러그에는 연결 단자 외에 더 필요한 것이 있다. 운영체제가 보는 논리 저장 영역인 네임스페이스가 어떤 슬롯과 표시등에 대응하는지 알아야 한다. 후면 기판의 지원 여부와 실제 교체 절차서도 확인한다.
          </p>
    <div id="paper-e1s"><CitationBlock type="paper" citeKey={2} source="SNIA SFF-TA-1006 Rev 2.0 · E1.S · 2025-12-19" href={E1S}><p><strong>문제</strong> 1U 서버에서 쓰는 짧은 장치의 물리 규격을 정한다.</p><p><strong>핵심 기여</strong> E1.S 장치가 허용하는 여러 두께와 장치 및 서버 양쪽의 기계적 기준을 제시한다.</p><p><strong>중요 가정</strong> 개정판 2.0을 기준으로 실제 두께와 연결 단자, 서버의 설계를 확인한다.</p><p><strong>근거 범위</strong> E1.S의 기계적 호환성을 다룬다.</p><p><strong>일반화 금지</strong> 특정 모델의 공급 여부와 성능, 전력, 내구성이나 섀시의 공기 흐름까지 보장하지는 않는다.</p></CitationBlock></div>
  </section>
  <section id="release-gate" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">04 · 도입 시험</p><h2 className="mt-2 text-2xl font-bold">오래 쓸 때의 성능과 장애 뒤의 데이터를 확인한다</h2>
      <ShortExplainer spec={TEST} />
    </header>
    <p>장치 펌웨어와 네임스페이스, 논리 블록 주소(LBA)의 형식을 고정한다. 슬롯과 후면 기판, 리타이머, BIOS와 운영체제 드라이버도 같은 구성으로 맞춘다.</p>
    <ol className="list-decimal space-y-2 pl-5">
          <li>격리한 시험용 장치를 안전 삭제 상태나 규격에서 정한 초기 상태로 준비한다.</li>
          <li>실제 작업과 같은 읽기와 쓰기 비율, 블록 크기와 대기열 조건으로 미리 부하를 건다.</li>
          <li>성능이 안정되면 초당 입출력 완료 건수(IOPS)와 전송량(GB/s), 지연의 중앙값과 99백분위수, 온도와 전력, 컴퓨터가 보고한 오류를 함께 잰다.</li>
          <li>시험 환경에서 가동 중 장치 분리, 갑작스러운 전원 상실, 용량이 가득 찬 상태, 열이 충분히 오른 상태와 재부팅을 재현한다.</li>
        </ol>
    <p>데이터 내용과 파일 시스템 상태가 모두 예상과 일치할 때만 이 구성을 채택한다. 실패하면 펌웨어와 저장 장치를 검증한 이전 부품 명세로 되돌린다.</p>
    <LittleLawViz />
    <ExplainedFormula question="처리 중인 요청 수와 평균 지연을 알면 초당 몇 건을 처리하는지 구할 수 있을까?" idea={<>한 요청이 끝나면 다음 요청을 넣는 방식으로 상태를 안정시킨다. 리틀의 법칙에 따르면 평균적으로 처리 중인 요청 수는 초당 완료 건수에 평균 체류 시간을 곱한 값이다.</>} formula={String.raw`N=\lambda W`}
    mobileFormula={String.raw`N=\lambda W`}
annotatedFormula={String.raw`\underbrace{N}_{\text{평균 요청 수}}=\underbrace{\lambda}_{\text{완료율(IOPS)}}\underbrace{W}_{\text{평균 체류 시간}}`}
operations={[
  { expression: String.raw`\lambda W`, annotation: ["안정 상태에서 평균 처리 중인 요청 수는", "초당 완료 건수와 평균 체류 시간의 곱이다", "32 = 128,000건/초 × 250 µs"] },
]} terms={[
      {symbol:"N",name:"평균 처리 중인 요청 수",description:"관찰하는 구간에서 대기하거나 실행 중인 요청 수의 평균이다."},
      {symbol:String.raw`\lambda`,name:"완료율",description:"초당 완료한 유효 입출력 요청의 수다."},
      {symbol:"W",name:"평균 체류 시간",description:"입출력 요청 하나를 제출한 뒤 완료할 때까지 걸린 평균 시간이다. 초 단위로 넣는다."}
    ]} assumptions={["장기간에 걸쳐 대기열이 안정돼 있고 같은 구간에서 관찰한다.", "평균 사이의 관계로는 지연의 99백분위수나 짧게 몰리는 요청을 직접 예측할 수 없다."]} interpretation="평균 32개 요청이 250 µs씩 머문다면 32를 0.00025초로 나눠 초당 128,000건을 얻는다. 대기열을 늘려도 장치의 처리 속도가 저절로 빨라지지는 않는다." />
  </section>
</article>}
