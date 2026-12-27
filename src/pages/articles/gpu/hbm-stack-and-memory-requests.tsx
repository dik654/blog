import ShortExplainer from "@/components/viz/ShortExplainer";
import { STACK, HEAT, PARTS, BYTES } from "./hbm-stack-and-memory-requests/viz/sectionHeads.shorts";
import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import NumericPath from "@/pages/articles/world-systems/NumericPath";
import ReviewPrompts from "@/pages/articles/world-systems/ReviewPrompts";
import SourceApplication from "@/pages/articles/world-systems/SourceApplication";
import { CodeSidebar, CodeViewButton, useCodeSidebar } from "@/components/code";
import { codeRefs, fileTrees } from "@/pages/articles/gpu/gpu-execution-sources/codeRefs";
import HbmPhysicalViz from "./gpu-execution-sources/HbmPhysicalViz";
import SectorCellsViz from "./hbm-stack-and-memory-requests/viz/SectorCellsViz";
import RowStateViz from "./hbm-stack-and-memory-requests/viz/RowStateViz";
import WidthRateViz from "./hbm-stack-and-memory-requests/viz/WidthRateViz";
import FlowVsFirstValueViz from "./hbm-stack-and-memory-requests/viz/FlowVsFirstValueViz";
import LayersWidthViz from "./hbm-stack-and-memory-requests/viz/LayersWidthViz";
import PointerChaseViz from "./hbm-stack-and-memory-requests/viz/PointerChaseViz";

/** teach-system S→B→0…7. Same 64-element trace; official source snapshots pinned. */
export default function Article() {
  const sidebar = useCodeSidebar();
  return <div className="space-y-16">
    <section id="overview" data-teach-level="S" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">1 · 메모리 칩을 높이 쌓으면 덧셈이 빨라질까?</h2>
      <ShortExplainer spec={STACK} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">계산에 쓸 값이 아직 도착하지 않으면 연산 장치는 기다린다. 메모리를 계산 칩 가까이 두고 둘 사이의 통로를 넓히면 한꺼번에 많은 데이터를 옮길 수 있다. 그렇다면 값 하나가 처음 도착하는 시간도 짧아질까?</p>
        <p className="leading-8">두 배열의 원소를 64번 더하는 데 필요한 데이터가 어떤 길을 거치는지 따라가 보자. 얇은 메모리 칩을 쌓은 구조에서 출발해 주소를 받아 요청 순서를 정하는 제어기와 메모리 내부의 읽기 동작을 살핀다. 코드에서 주소를 바꾸면 요청이 어떻게 달라지는지도 계산한다.</p>
      </div>
      <p data-stage-bridge="overview" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">같은 양을 옮기더라도 필요한 값을 어떤 순서로 요청하느냐에 따라 기다리는 시간이 다르다.</p>
    </section>
    <section id="black-box" data-teach-level="B" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2 · 계산 장치가 주소를 보내면 메모리에서 값이 돌아온다</h2>
      <NumericPath title="주소를 보내고 값을 받는 과정" steps={[{"label": "계산부", "value": "주소 요청"}, {"label": "메모리 제어기", "value": "순서와 통로"}, {"label": "큰 저장 장치", "value": "데이터 반환"}]} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">계산 장치가 필요한 값의 주소를 보낸다. 가까운 저장소에서 값을 찾지 못하면 더 큰 메모리로 요청이 간다. 메모리 제어기가 요청을 여러 통로에 나누고 순서를 정한 뒤 읽어 온 값을 전달한다.</p>
        <p className="leading-8">프로그램이 쓰는 연속된 원소 번호와 실제 메모리 칩 안의 행과 열은 주소를 표현하는 방식이 다르다. 칩의 구조를 알아도 주소를 통로에 배정하는 규칙까지 알아야 각 원소가 어느 통로를 거칠지 알 수 있다.</p>
      </div>
      <p data-stage-bridge="black-box" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">먼저 프로그램에서 주소를 정하는 방식을 바꿔 보자.</p>
    </section>
    <section id="case" data-teach-level="0" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3 · 128바이트를 읽는데 왜 네 조각 또는 32조각이 필요할까?</h2>
      <SectorCellsViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">4바이트 원소가 64개씩 든 두 배열을 더한다고 하자. 입력으로 512바이트를 읽고 덧셈 64번을 한 뒤 결과로 256바이트를 쓴다. 이 중 첫 작업 32개가 한쪽 입력을 읽는 경우만 살핀다.</p>
      </div>
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">NVIDIA의 32바이트 요청 단위를 쓰고 시작 주소가 128바이트 경계에 맞는다고 하자. 원소 32개를 연속해서 읽으면 128바이트가 네 조각에 들어간다. 원소 번호를 8씩 늘려 읽으면 주소가 32바이트씩 떨어져 32조각에 걸친다. 필요한 값은 두 경우 모두 128바이트다.</p>
        <p className="leading-8">두 번째 경우에는 별도의 긴 배열을 쓴다. 0번부터 원소 번호를 8씩 늘리면 마지막은 31 × 8 = 248번이다. 따라서 입력에 원소가 최소 249개 필요하다. 원래의 64개짜리 배열은 이 범위를 담을 수 없다.</p>
      </div>
      <NumericPath title="여덟 칸씩 띄우려면 원소가 몇 개 필요할까?" steps={[{label:"작업 번호",value:"0번부터 31번까지"},{label:"마지막 원소",value:"31 × 8 = 248번"},{label:"최소 길이",value:"248 + 1 = 249개"}]} />
      <p data-stage-bridge="case" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">네 조각과 32조각은 프로그램의 요청을 센 수다. 실제 메모리 안에서 일어나는 동작은 따로 살펴야 한다.</p>
    </section>
    <section id="picture" data-teach-level="1" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4 · 쌓인 칩을 세로로 잇고 계산 칩과 가로로 연결한다</h2>
      <HbmPhysicalViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">얇은 메모리 칩을 여러 장 쌓으면 작은 바닥 면적에 더 많은 데이터를 담을 수 있다. 층을 관통하는 전기 연결이 각 층을 아래쪽 인터페이스에 잇는다. 쌓인 메모리와 계산 칩은 넓은 연결판 위에서 가까이 마주한다.</p>
        <p className="leading-8">그림의 네 층은 연결 원리를 보여 주는 예다. 실제 층 수와 용량은 제품마다 다르다. 층을 두 배로 쌓아도 밖으로 이어지는 통로의 폭과 신호 속도가 저절로 두 배가 되지는 않는다.</p>
      </div>
      <p data-stage-bridge="picture" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            통로를 넓히려면 어떤 비용을 더 치러야 할까?
          </p>
    </section>
    <section id="need" data-teach-level="2" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5 · 통로를 넓히려면 열과 조립 비용도 따져야 한다</h2>
      <ShortExplainer spec={HEAT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">좁은 통로에서 신호 속도만 높이면 전력 소모와 신호 품질에 부담이 생긴다. 가까운 거리에서 여러 선을 함께 쓰면 선 하나의 속도에만 의존하지 않고 전체 전송량을 늘릴 수 있다.</p>
        <p className="leading-8">그 대신 층 사이 연결의 품질과 쌓은 칩의 수율, 열을 빼내는 경로와 패키지 조립 비용을 관리해야 한다. 저장 셀의 전하는 시간이 지나면 새므로 값을 주기적으로 되살려야 한다. 이 작업도 데이터를 옮길 때 쓰는 통로와 시간을 차지한다.</p>
        <p className="leading-8">셀이 전하를 저장하고 시간이 지나면 잃는 원리는 <Link to="/electronics/circuits/storage-elements-and-transients#capacitor">축전기의 전압과 저장 전하</Link>에서 살핀다. 실제 DRAM 셀에서는 이상적인 축전기 모형에 더해 크기와 누설, 전하를 감지하는 회로의 조건도 따져야 한다.</p>
      </div>
      <p data-stage-bridge="need" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이제 층을 잇는 부품과 데이터를 보내는 통로, 저장한 값을 읽는 동작에 이름을 붙여 보자.</p>
    </section>
    <section id="names" data-teach-level="3" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">6 · 층을 연결하는 부품과 값을 읽는 통로를 구별한다</h2>
      <ShortExplainer spec={PARTS} />
      <div className="overflow-x-auto rounded-xl border border-neutral-200 dark:border-neutral-800">
        <table data-role-name-table className="w-full table-fixed text-left text-sm leading-7">
          <caption className="sr-only">메모리의 부품과 동작</caption>
          <thead className="hidden bg-neutral-50 sm:table-header-group dark:bg-neutral-900"><tr><th scope="col" className="w-[30%] p-3 align-top">앞에서 본 역할</th><th scope="col" className="p-3 align-top">이름과 이 사례에서의 뜻</th></tr></thead>
          <tbody>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">칩을 쌓고 넓은 통로를 쓰는 메모리</th><td className="block break-words p-3 align-top sm:table-cell">고대역폭 메모리(High Bandwidth Memory)를 줄여 HBM이라고 한다. 메모리 칩을 쌓고 인터페이스를 넓혀 높은 대역폭을 얻는 계열이다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">층 사이와 칩 사이의 연결</th><td className="block break-words p-3 align-top sm:table-cell">층을 세로로 관통하는 전기 연결이 실리콘 관통 전극(TSV)이다. 쌓은 메모리 한 묶음인 스택을 계산 칩과 가로로 잇는 중간 배선판은 인터포저(interposer)다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">명령과 데이터를 나눠 보내는 통로</th><td className="block break-words p-3 align-top sm:table-cell">독립된 통로를 채널이라고 한다. HBM3의 채널 16개는 각각 폭이 64비트로 총 1,024비트다. 각 채널을 32비트 의사 채널(pseudo-channel) 두 개로 다룰 수 있다. 전원과 제어용 연결도 필요하므로 데이터 폭이 전체 TSV 개수와 같지는 않다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">메모리 안의 작업 구역</th><td className="block break-words p-3 align-top sm:table-cell">뱅크(bank)에서는 행을 열어 감지한 값을 행 버퍼(row buffer)에 잠시 둔다. 열린 행에서 필요한 열을 골라 읽는다. 다른 행을 읽으려면 먼저 열린 행을 닫고 새 행을 열어야 할 수 있다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">저장한 값을 유지하는 동작</th><td className="block break-words p-3 align-top sm:table-cell">셀의 값을 주기적으로 되살리는 일을 리프레시(refresh)라고 한다.</td></tr>
            <tr className="block border-t border-neutral-200 sm:table-row dark:border-neutral-800"><th scope="row" className="block break-words px-3 pb-0 pt-3 align-top font-medium sm:table-cell sm:pb-3">주소에 맞춰 명령을 배치하는 장치</th><td className="block break-words p-3 align-top sm:table-cell">GPU의 메모리 제어기(memory controller)는 주소를 채널과 뱅크, 행과 열에 연결한다. 명령 순서와 동작 사이에 필요한 시간을 관리한다. 프로그램 주소의 특정 비트를 곧바로 채널 번호로 볼 수는 없다.</td></tr>
          </tbody>
        </table>
      </div>
      <p data-stage-bridge="names" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">덧셈 64번에 필요한 두 입력 중 하나가 행 버퍼를 거쳐 돌아오는 과정을 살핀다.</p>
    </section>
    <section id="mechanism" data-teach-level="4" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">7 · 읽을 행이 이미 열렸는지에 따라 기다리는 시간이 다르다</h2>
      <RowStateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">64번 더하려면 입력 512바이트를 읽고 결과 256바이트를 쓴다. 먼저 작업별 주소를 모으고 캐시를 조회한다. 캐시에 값이 없으면 메모리 제어기가 물리 주소를 해석해 해당 채널과 뱅크의 대기열에 요청을 넣는다.</p>
        <p className="leading-8">필요한 행이 열려 있으면 그 행에서 열을 골라 읽는다. 같은 뱅크에 다른 행이 열려 있으면 기존 행을 닫는 프리차지(precharge)와 새 행을 여는 활성화(activate)가 필요하다. 읽기 명령이 나가면 데이터가 통로를 지나 돌아온다.</p>
        <p className="leading-8">리프레시가 필요한 구역에서는 정해진 동작 간격을 지켜야 한다. 다른 뱅크에서 일어나는 작업과 얼마나 겹칠 수 있는지는 제품과 제어기에 따라 다르다.</p>
        <p className="leading-8">Synopsys는 공개한 HBM3 제어기 기능에 “Autonomous per-bank/all-bank refresh”를 적었다. 제어기가 한 뱅크만 또는 모든 뱅크를 함께 리프레시할 수 있다는 뜻이다. 어느 방식을 언제 고르고 그동안 몇 요청이 기다리는지는 공개 페이지에 없다. 10절에서 다룰 측정 항목이다.</p>
        <p className="leading-8">연산 능력 등급 6.0 이상인 NVIDIA GPU에서 32바이트 요청 단위인 섹터를 세어 보자. 시작 주소가 128바이트 경계에 맞으면 4바이트 원소 32개를 연속으로 읽을 때 섹터 네 개에 걸친다. 주소가 32바이트씩 떨어지면 섹터 32개에 걸친다.</p>
        <p className="leading-8">연속된 주소는 한 요청으로 묶기 좋다. 그래도 섹터 네 개가 곧 HBM 명령 네 개라는 뜻은 아니다. 캐시 적중과 요청 병합, 한 번에 연달아 전송하는 양인 버스트 크기와 쓰기 정책에 따라 실제 전송량이 달라진다.</p>
        <p className="leading-8">0번부터 세면 37번 원소는 시작점에서 37 × 4 = 148바이트 떨어져 있다. 이 계산으로 알 수 있는 것은 논리 주소의 차이까지다. 채널과 뱅크를 알아내려면 GPU별 주소 변환 규칙이 필요하다.</p>
        <p className="leading-8">규칙이 공개되지 않았다면 어느 채널에 놓일지는 미정으로 둔다. 접근 간격이 크다고 항상 한 채널에 몰리지는 않는다. 간격을 바꾸면서 지연과 실제 DRAM 전송량을 측정한다.</p>
      </div>
      <p data-stage-bridge="mechanism" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">37번의 채널을 몰라도 외부 통로의 폭과 신호 속도로 대역폭 상한은 계산할 수 있다.</p>
    </section>
    <section id="source" data-calculation-explained data-teach-level="5" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">8 · 폭 1,024비트에 선당 8 Gb/s를 곱하면 얼마일까?</h2>
      <WidthRateViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">Synopsys의 HBM3 물리 계층(PHY) 설명에는 64비트 채널 16개와 32비트 의사 채널 32개가 나온다. 두 방식으로 세어도 총 데이터 폭은 1,024비트다. 데이터 선 하나당 전송 속도를 초당 8기가비트로 가정하자.</p>
        <p className="leading-8">선당 8 Gb/s는 여기서 정한 가정이면서 실제 제품에도 쓰이는 값이다. AMD CDNA4 백서 11쪽은 MI350 계열을 설명하며 “The HBM3E memory interfaces operate at 8 Gbps”라고 적었다. MI355X의 선당 속도가 이 예와 같다.</p>
        <p className="leading-8">Synopsys의 HBM3 물리 계층 회로는 “data rates up to 9600 Mbps”, 곧 선당 최대 9.6 Gb/s를 지원한다. HBM4용 회로의 상한은 선당 12 Gb/s다. 특정 GPU에서 실제로 쓰는 속도는 해당 제품의 자료로 확인해야 한다.</p>
        <p className="leading-8">데이터 선 1,024개에 선마다 8 Gb/s를 곱하면 총 8,192 Gb/s다. 1바이트가 8비트이므로 8로 나누면 스택 하나당 1,024 GB/s, 곧 1.024 TB/s다. 스택 8개가 동시에 이 속도를 내면 8.192 TB/s다.</p>
        <p className="leading-8">이 값은 외부 폭과 신호 속도로 계산한 이론상 상한이다. 리프레시와 명령 대기, 읽기와 쓰기 사이의 전환, 접근이 한쪽에 몰려 생기는 비용은 반영하지 않았다.</p>
      </div>
      <FlowVsFirstValueViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">64번의 덧셈에 필요한 768바이트를 1.024 TB/s로 나누면 0.75 ns다. 이는 통로를 가득 채워 꾸준히 데이터를 옮길 때 768바이트가 차지하는 몫이다. 커널이 끝나거나 첫 응답이 도착하기까지는 요청과 주소 해석, 행 동작과 왕복 대기에 시간이 더 든다.</p>
      </div>
      <SourceApplication source="Synopsys HBM3 PHY ·interface features" excerpt="16 independent 64-bit memory channels" application="16 × 64 = 1,024비트다. 선마다 8 Gb/s를 가정하면 한 스택의 상한은 1.024 TB/s다. 768바이트를 이 값으로 나눈 0.75 ns에는 첫 응답을 기다리는 시간이 빠져 있다." /><CitationBlock source="Synopsys HBM3 PHY ·interface features" citeKey={1} href="https://www.synopsys.com/designware-ip/interface-ip/hbm/hbm3-phy.html">64비트 채널 16개와 32비트 의사 채널 32개가 같은 데이터 폭을 가리킨다.</CitationBlock>
      <p data-stage-bridge="source" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">이번에는 코드에서 센 바이트로 계산한 값과 제품 자료에 적힌 값을 비교한다.</p>
    </section>
    <section id="comparison" data-teach-level="6" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">9 · 배열에서 읽고 쓴 양은 HBM 전송량과 같을까?</h2>
      <ShortExplainer spec={BYTES} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">NVIDIA의 vectorAdd는 원소마다 입력 두 개를 읽고 출력 하나를 쓴다. 원소 64개의 유효 데이터는 64 × (4 + 4 + 4) = 768바이트다. 컴파일러가 0.0f를 더하는 연산을 없앴다고 가정하면 64번 더하므로 연산 집약도는 64 ÷ 768 = 1/12 FLOP/B다. 캐시에서 입력을 재사용하면 실제 HBM 전송량으로 구한 비율은 달라질 수 있다.</p>
        <p className="leading-8">원본 코드는 연속해서 읽는다. 원소를 여덟 칸씩 띄우는 것은 접근 규칙만 바꿔 본 예다. 32개가 읽는 유효량은 여전히 128바이트지만 섹터 32개에 흩어진다. 이 예를 구현하려면 입력 길이를 늘리고 경계를 검사한다. 어느 계층에서 전송이 늘어 연산 집약도가 낮아졌는지는 그 계층의 측정 지표로 확인한다.</p>
        <p className="leading-8">HBM3E는 HBM3보다 속도를 높인 제품군이다. 실제 속도와 층 수, 용량은 제품마다 다르다. AMD의 CDNA4 백서에 나온 288 GB와 8 TB/s는 MI350X와 MI355X의 구성에 해당한다. 앞에서 계산한 8.192 TB/s는 이들 제품의 실제 대역폭을 보장하지 않는다.</p>
        <p className="leading-8">백서 11쪽의 “8 stacks”에 스택당 36 GB를 곱하면 36 × 8 = 288 GB다. 앞에서 계산한 스택당 1.024 TB/s를 8개에 적용하면 8.192 TB/s다. 백서는 같은 선당 8 Gb/s에서 “8TB/s of peak theoretical memory bandwidth”라고 적었다. 둘 다 이론상 최댓값이다. 소수점 아래를 어떻게 처리했는지는 백서에 나와 있지 않다.</p>
        <p className="leading-8">루프라인에서는 같은 경계에서 센 전송량과 해당 연산의 처리량 상한을 짝지어 비교한다. 상세 계산은 <Link to="/cs/gpu/gpu-memory-hierarchy-and-roofline#roofline-bound">덧셈 64번의 루프라인</Link>에서 다룬다. 메모리 용량은 한 번에 담을 수 있는 양이고 대역폭은 시간당 옮기는 양이다.</p>
        <p className="leading-8">공개된 HBM4 회로는 64비트 채널 32개를 제공해 폭이 총 2,048비트다. 똑같이 선당 8 Gb/s를 가정하면 2,048 × 8 ÷ 8 = 2,048 GB/s, 곧 2.048 TB/s다. 폭이 HBM3의 두 배라서 나온 값이다. 응답 지연이 절반이 된다거나 특정 GPU의 출하와 성능을 확인했다는 뜻은 아니다.</p>
      </div>
      <CodeViewButton label="vectorAdd에서 읽기 두 번과 쓰기 한 번" onClick={() => sidebar.open("cuda-kernel", codeRefs["cuda-kernel"])} /><SourceApplication source="NVIDIA vectorAdd · 3f1c509 · 52행" excerpt="C[i] = A[i] + B[i] + 0.0f;" application="64개를 더할 때 읽기 512바이트와 쓰기 256바이트를 더하면 유효 데이터는 768바이트다. 컴파일러가 0.0f를 더하는 연산을 없애 원소마다 한 번만 더한다고 보면 64 FLOP다." /><CitationBlock source="NVIDIA vectorAdd · 3f1c509 · 52행" citeKey={2} href="https://github.com/NVIDIA/cuda-samples/blob/3f1c50965017932fc81e6d94a3fc9e04c105b312/Samples/0_Introduction/vectorAdd/vectorAdd.cu">52행에서 배열 두 개를 읽고 더한 값을 세 번째 배열에 저장한다.</CitationBlock><CitationBlock source="Synopsys HBM3 Controller ·command scheduling" citeKey={3} href="https://www.synopsys.com/designware-ip/interface-ip/hbm/hbm3-controller.html">제어기가 관리하는 채널과 뱅크, 명령 범위와 자동 리프레시 기능(“Autonomous per-bank/all-bank refresh”)을 확인했다(2026-10-09).</CitationBlock><CitationBlock source="AMD CDNA4 Architecture 2258402-C ·11쪽" citeKey={4} href="https://www.amd.com/content/dam/amd/en/documents/instinct-tech-docs/white-papers/amd-cdna-4-architecture-whitepaper.pdf">선당 8 Gb/s, 36 GB 스택 8개와 이론상 대역폭 8 TB/s는 백서에 나온 MI350 계열의 구성에 해당한다.</CitationBlock><CitationBlock source="Synopsys HBM4 PHY ·2026-10-04 확인" citeKey={5} href="https://www.synopsys.com/designware-ip/interface-ip/hbm/hbm4-phy.html">HBM4 회로의 데이터 폭은 2,048비트이고 32비트 의사 채널이 64개다.</CitationBlock>
      <NumericPath title="유효 데이터 1바이트당 얼마나 계산할까?" steps={[{label:"원소당 입출력",value:"4 + 4 + 4 = 12 B"},{label:"원소 64개",value:"64 × 12 = 768 B"},{label:"덧셈 64번",value:"64 ÷ 768 = 1/12 FLOP/B"}]} />
      <p data-stage-bridge="comparison" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">인터페이스의 상한을 구한 뒤에도 측정해야 알 수 있는 값이 남는다.</p>
    </section>
    <section id="limits" data-teach-level="7" className="scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">10 · 층 수와 대역폭, 응답 지연을 따로 확인한다</h2>
      <LayersWidthViz />
      <PointerChaseViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">층 수가 늘면 주로 용량과 패키지 구성이 바뀐다. 외부 폭과 선당 속도가 그대로라면 층 수에 비례해 대역폭이 늘지 않는다. 포인터를 따라가는 작은 작업처럼 다음 주소가 앞서 읽은 값에 달려 있으면 통로를 다 채우지 못해 지연이 성능을 제한할 수 있다.</p>
        <p className="leading-8">HBM3의 1,024비트와 채널 16개라는 조건을 HBM4의 2,048비트 구조에 그대로 적용할 수 없다. 공개 표준과 물리 계층 회로의 지원 여부, 메모리 제품의 생산과 GPU 출하는 따로 확인한다. 실제 부품의 제조사 부품 번호와 개정판, 지원하는 제어기도 함께 기록한다.</p>
        <p className="leading-8">채널 간 균형과 리프레시에 드는 비용을 측정할 때는 설정과 온도, 주소 변환, 접근 패턴을 고정한다. 여기서 실제 대역폭은 측정하지 않았다. 공개되지 않은 주소 배정 규칙과 제어기의 정확한 명령 선택 정책은 확인할 수 없다.</p>
      </div>
      <p data-stage-bridge="limits" className="mt-5 text-sm leading-7 text-neutral-600 dark:text-neutral-400">메모리 칩을 쌓은 높이만으로는 프로그램이 값을 받기까지 얼마나 기다릴지 알 수 없다.</p>
    </section>
    <ReviewPrompts questions={["768바이트를 1.024 TB/s로 나누면 0.75 ns다. 첫 값도 그 안에 도착할까? (8절)", "작업 32개가 여덟 칸씩 띄워 읽어 섹터 32개에 걸치면 HBM 명령도 꼭 32개일까? (7절)", "칩을 쌓은 높이가 두 배가 되면 대역폭도 두 배가 될까? (4절과 10절)"]} />
    <CodeSidebar codeRefKey={sidebar.codeRefKey} codeRef={sidebar.codeRef} onClose={sidebar.close} onNavigate={sidebar.navigate} codeRefs={codeRefs} fileTrees={fileTrees} projectMetas={{ cuda: { id: "cuda", label: "NVIDIA cuda-samples · v13.0", badgeClass: "bg-sky-50 border-sky-300 text-sky-800" }, hip: { id: "hip", label: "ROCm HIP-Examples · pinned source", badgeClass: "bg-amber-50 border-amber-300 text-amber-800" } }} />
  </div>;
}
