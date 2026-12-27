import ShortExplainer from "@/components/viz/ShortExplainer";
import { WEAR, RESULT } from "./viz/sectionHeads.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import { StorageStackViz, TierPlacementViz } from "./viz/ModernStorageViz";
import TransportTopologyViz from "./viz/TransportTopologyViz";
const SATA="https://sata-io.org/developers/sata-naming-guidelines";
const T10="https://t10.t10.org/";
const PTS="https://www.snia.org/solid-state-sss";
export default function ModernArticle(){return <article className="space-y-14">
  <section id="overview" className="space-y-6">
    <header className="space-y-3"><p className="text-sm font-semibold text-primary">SATA와 SAS, NVMe를 비교하는 기준</p><h2 className="text-3xl font-bold tracking-tight">자료를 잃었을 때 드는 비용에 따라 저장 위치를 정한다</h2>
      <StorageStackViz />
    </header>
    <p className="text-lg leading-8 text-foreground/90">24시간 동안 원본 데이터 8 TiB와 임시 공간 2 TiB, 작은 메타데이터와 로그를 함께 쓰는 작업을 가정한다. 임시 파일은 다시 만들 수 있다. 하지만 자료의 위치와 진행 상태를 담은 메타데이터를 잃으면 작업 전체가 무효가 될 수 있다. 저장소의 역할마다 입출력 요청의 크기와 패턴, 하루에 쓸 양, 복구 비용과 한 번의 고장으로 함께 잃을 수 있는 범위를 적는다.</p>
    <p>장착 규격과 레인 연결은 <a href="/cs/gpu/hw-nvme-storage" className="text-primary hover:underline">NVMe 저장 장치</a>에서, 초당 바이트 수로 환산하는 방법은 <a href="/cs/gpu/gpu-interconnects#pcie-transaction-bandwidth-latency" className="text-primary hover:underline">PCIe 대역폭 계산</a>에서 다룬다. 여기서는 SATA와 SAS, NVMe의 명령과 전송 방식, 장치 연결 구조를 비교해 각 작업에 알맞은 저장 위치를 찾는다.</p>
    <ContentBoundary article="hw-storage-comparison" />
  </section>
  <section id="io-path" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">01 · 명령과 전송</p><h2 className="mt-2 text-2xl font-bold">SATA와 SAS, NVMe는 명령을 어떤 경로로 보낼까?</h2>
      <TransportTopologyViz />
    </header>
    <div className="space-y-3"><p>SATA는 ATA 명령을 SATA 연결로 전달한다. 컴퓨터에서는 보통 AHCI(Advanced Host Controller Interface) 표준을 따르는 SATA 제어기가 포트별 대기열에 명령을 담아 보낸다. 여러 명령을 대기시킬 수 있는 기능이 NCQ(native command queuing)다. 일반적으로 제어기 포트 하나와 드라이브 하나를 케이블 한 개로 잇는다. 포트 하나로 드라이브 여러 개와 통신하려면 <a href="https://sata-io.org/node/108" className="text-primary hover:underline">SATA 포트 멀티플라이어</a>가 따로 필요하다.</p>
    <p>SAS는 SCSI 명령을 쓰며 서버에 이중 포트와 확장기 구성을 제공할 수 있다. <a href="https://www.t10.org/ftp/t10/document.08/08-273r1.pdf" className="text-primary hover:underline">T10의 SAS-1.1 초안 08-273r1 4.1.5절</a>에서 확장기는 외부 확장 포트가 두 개 이상이고 여러 SAS 장치의 통신을 중개하는 장치다. 이 확장기를 거치면 컴퓨터의 포트 하나에서 여러 드라이브에 접근할 수 있다.</p>
    <p>NVMe는 비휘발성 저장 장치를 위해 대기열 중심으로 설계한 통신 규약이다. PCIe로 직접 연결하거나 네트워크를 거쳐 원격 장치에 연결한다. 모두 SSD를 쓰더라도 명령과 전송 방식의 차이는 남는다.</p>
    </div><div id="paper-sata"><CitationBlock type="paper" citeKey={1} source="SATA-IO SATA Naming Guidelines · SATA Revision 3.x" href={SATA}><p><strong>문제</strong> SATA의 규격 버전과 전송률을 구별한다.</p><p><strong>핵심 기여</strong> 버전은 SATA Revision 3.x로, 전송률은 SATA 6Gb/s로 표시한다.</p><p><strong>중요 가정</strong> 컴퓨터와 장치가 실제로 연결한 속도와 지원 기능을 확인한다.</p><p><strong>근거 범위</strong> SATA-IO의 공식 명칭과 연결 속도 표기를 다룬다.</p><p><strong>일반화 금지</strong> 6 Gb/s를 단순히 8로 나누면 750 MB/s다. 인코딩과 통신 비용을 빼기 전의 값이므로 유효 전송량이나 SSD의 지속 처리량, 지연 시간을 뜻하지 않는다.</p></CitationBlock></div><div id="paper-sas-t10"><CitationBlock type="paper" citeKey={2} source="INCITS T10 SCSI Storage Interfaces · SAS projects" href={T10}><p><strong>문제</strong> SCSI 명령과 SAS(Serial Attached SCSI) 표준을 관리하는 조직을 확인한다.</p><p><strong>핵심 기여</strong> SAS의 통신 계층과 SCSI 구조를 설명하는 표준과 초안을 제공한다.</p><p><strong>중요 가정</strong> SAS, SPL, SPC의 정확한 개정판과 제조사의 구현을 고정한다.</p><p><strong>근거 범위</strong> T10이 관리하는 SCSI와 SAS 관련 규격을 다룬다.</p><p><strong>일반화 금지</strong> SAS라는 이름만으로 이중 포트와 다중 경로 지원 여부, 드라이브 등급과 실제 프로그램의 성능을 판단할 수 없다.</p></CitationBlock></div>
  </section>
  <section id="endurance-reserve" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">02 · 쓰기 내구성과 여유 공간</p><h2 className="mt-2 text-2xl font-bold">하루에 드라이브 용량의 몇 배를 쓸까?</h2>
      <ShortExplainer spec={WEAR} />
    </header>
    <p>DWPD(drive writes per day)는 보증 기간에 컴퓨터가 하루에 쓸 수 있는 양이 드라이브의 사용 가능 용량의 몇 배인지 나타낸다. 제품 사양표에서 보증 총 쓰기량(TBW, total bytes written), 시험한 작업의 특성과 섹터 크기, 보증 조건도 함께 읽는다.</p>
    <p>컴퓨터가 요청한 양보다 NAND 플래시에 더 많이 기록하는 현상을 쓰기 증폭이라 한다. 증폭 정도는 작업과 예비 공간에 따라 달라지므로 컴퓨터가 쓴 양만으로 NAND의 마모를 단정할 수 없다.</p>
    <ExplainedFormula question="하루 쓰기량이 제품의 내구성 범위에 들어갈까?" idea={<>컴퓨터가 하루에 쓴 바이트 수를 장치의 사용 가능 용량으로 나눈다. 보증 기간과 작업 조건이 같은 제품의 정격 DWPD와 비교한다.</>} formula={String.raw`DWPD_{req}=\frac{H_{day}}{C_{usable}}`}
    mobileFormula={String.raw`DWPD_{req}=\frac{H_{day}}{C_{usable}}`}
annotatedFormula={String.raw`DWPD_{req}=\frac{\underbrace{H_{day}}_{\text{하루 쓰기량}}}{\underbrace{C_{usable}}_{\text{사용 가능 용량}}}`}
operations={[
          { expression: String.raw`H_{day}`, annotation: ["하루 동안 장치에 요청한 쓰기량", "하루 1.92 TB를 쓴다고 가정한다"] },
          { expression: String.raw`C_{usable}`, annotation: ["사용 가능 용량으로 나눈 비율이다", "3.84 TB 장치라면 0.5 DWPD다", "같은 보증 조건의 정격과 비교한다"] },
        ]} terms={[
      {symbol:"DWPD_{req}",name:"필요한 DWPD",description:"하루에 쓴 양을 장치의 사용 가능 용량으로 나눈 값이다."},
      {symbol:"H_{day}",name:"하루 쓰기량",description:"프로그램과 파일 시스템이 장치에 써 달라고 요청한 바이트 수다."},
      {symbol:"C_{usable}",name:"사용 가능 용량",description:"제품 사양에 표시한 값 중 컴퓨터에서 실제로 사용할 수 있는 바이트 수다."}
    ]} assumptions={["보증 기간과 제조사가 명시한 작업 조건이 같을 때 비교한다.", "압축과 중복 제거, RAID와 쓰기 증폭을 반영하기 전과 후 중 어디에서 측정했는지 기록한다."]} interpretation="3.84 TB 장치에 하루 1.92 TB를 쓰면 1.92 ÷ 3.84 = 0.5 DWPD가 필요하다. 이 비율만으로 짧게 몰리는 쓰기 요청과 전원 상실 보호, 실제 NAND 마모 정도를 판단할 수는 없다." />
  </section>
  <section id="workload-placement" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">03 · 저장 위치와 장애 범위</p><h2 className="mt-2 text-2xl font-bold">다시 만들 임시 자료와 복구에 쓸 기록은 나눠 둔다</h2>
      <TierPlacementViz />
    </header>
    <ul className="list-disc space-y-2 pl-5">
          <li>순서대로 쓰고 읽는 임시 자료는 큰 블록의 처리량과 다시 만드는 시간을 우선한다.</li>
          <li>메타데이터와 로그는 fsync가 어디까지 기록을 보장하는지 확인한다. 지연 시간의 99백분위수(p99)와 전원 장애 뒤의 복구 결과도 본다.</li>
          <li>오래 보관할 자료는 검사값과 복제 방식, 재구축 대역폭과 복사본들이 서로 다른 장애 범위에 놓였는지를 확인한다.</li>
        </ul>
        <p>여러 드라이브를 묶는 RAID는 드라이브 하나가 고장 났을 때도 서비스를 이어 가는 데 도움이 될 수 있다. 제어기 결함, 삭제, 데이터 손상이나 시설 전체의 손실에 대비하려면 독립된 백업이 필요하다.</p>
    <ExplainedFormula question="드라이브 고장 뒤 데이터를 재구축하는 데 최소 얼마나 걸릴까?" idea={<>복구할 바이트 수를 재구축 작업에 계속 배정할 수 있는 유효 대역폭으로 나눈다.</>} formula={String.raw`T_{rebuild}\ge\frac{D_{recover}}{B_{rebuild,achieved}}`}
    mobileFormula={String.raw`T_{rebuild}\ge\frac{D_{recover}}{B_{rebuild,achieved}}`}
annotatedFormula={String.raw`T_{rebuild}\ge\frac{\underbrace{D_{recover}}_{\text{복구할 바이트 수}}}{\underbrace{B_{rebuild,achieved}}_{\text{재구축 대역폭}}}`}
operations={[
          { expression: String.raw`D_{recover}`, annotation: ["고장 뒤 다시 만들어야 하는 실제 데이터량", "여기서는 8 TB를 복구한다"] },
          { expression: String.raw`B_{rebuild,achieved}`, annotation: ["재구축에 계속 쓸 수 있는 유효 대역폭", "500 MB/s이면 최소 약 4.4시간이다", "추가 고장이나 무결성은 따로 확인한다"] },
        ]} terms={[
      {symbol:"T_{rebuild}",name:"재구축 시간",description:"교체한 장치를 포함해 목표한 이중화 수준으로 돌아갈 때까지 걸리는 시간이다."},
      {symbol:"D_{recover}",name:"복구할 데이터량",description:"읽고 재구성해 다시 써야 하는 실제 데이터의 바이트 수다."},
      {symbol:"B_{rebuild,achieved}",name:"유효 재구축 대역폭",description:"사용자의 작업과 오류 처리를 포함한 상태에서 지속해서 복구한 초당 바이트 수다."}
    ]} assumptions={["같은 양의 데이터를 같은 구간에서 측정하며 실제 사용자의 부하도 포함한다.", "재시도와 검사값 확인, 탐색과 네트워크 병목은 측정한 대역폭에 반영한다."]} interpretation="8 TB를 500 MB/s로 계속 전송해도 8,000,000 MB를 500으로 나눈 16,000초, 약 4.4시간이 걸린다. 계산한 하한은 추가 장애가 없다는 보장도, 복구한 데이터가 원본과 일치한다는 증거도 아니다." />
  </section>
  <section id="release-gate" className="space-y-6">
    <header><p className="text-sm font-semibold text-primary">04 · 도입 시험</p><h2 className="mt-2 text-2xl font-bold">성능이 안정된 뒤 지연 시간과 복구 결과를 확인한다</h2>
      <ShortExplainer spec={RESULT} />
    </header>
    <p>저장 장치 모델과 펌웨어, 호스트 버스 어댑터(HBA)와 제어기, 케이블과 후면 기판, 파일 시스템과 작업 기록을 고정한다.</p>
    <ol className="list-decimal space-y-2 pl-5">
          <li>블록 크기, 대기열 깊이, 읽기와 쓰기 비율, 압축 가능성과 데이터로 채운 비율을 기록한다.</li>
          <li>목표한 작업으로 부하를 미리 가한다. 속도가 안정되면 초당 입출력 건수(IOPS)와 전송량(GB/s), 지연의 중앙값과 p99, CPU 사용량, 전력과 온도를 측정한다.</li>
          <li>시험 환경에서 전원 중단과 용량 부족, 매체 오류, 가동 중 교체와 다중 경로 전환을 재현한다. 재구축이 진행되는 동안에도 사용자 요청의 서비스 수준 목표(SLO)를 확인한다.</li>
        </ol>
    <p>데이터 검사값과 응용 프로그램이 예상한 결과가 모두 맞아야 채택한다. 하나라도 어긋나면 이전 저장소 배치와 부품 명세로 되돌린다.</p>
    <div id="paper-snia-pts"><CitationBlock type="paper" citeKey={3} source="SNIA Solid State Storage Performance Test Specification 2.0.2 · 2020-10-01" href={PTS}><p><strong>문제</strong> SSD의 성능을 반복해서 측정하고 비교할 수 있게 장치별 시험 방법을 정한다.</p><p><strong>핵심 기여</strong> 기존 데이터 제거와 목표 작업별 사전 부하, 안정 상태에서 초당 완료 건수와 처리량, 지연 시간을 측정하는 범위를 제시한다.</p><p><strong>중요 가정</strong> PTS 2.0.2와 시험 장비, 목표 작업의 조건별 조합을 기록한다.</p><p><strong>근거 범위</strong> SNIA SSS PTS에서 정의한 장치 성능 측정 방법이다.</p><p><strong>일반화 금지</strong> 장치 시험 결과만으로 파일 시스템과 RAID의 동작, 프로그램의 데이터 보존이나 운영 중 느린 요청의 지연까지 예측할 수는 없다.</p></CitationBlock></div>
  </section>
</article>}
