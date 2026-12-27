import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import DdrArchitectureViz from "./viz/DdrArchitectureViz";
import CasCycleTimeViz from "./viz/CasCycleTimeViz";

export default function DDR() {
  return (
    <section id="ddr" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        DDR4와 DDR5의 대역폭과 지연 시간을 같은 단위로 비교한다
      </h2>
      <DdrArchitectureViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <div id="ddr5-subchannel-burst" className="scroll-mt-24">
          <p>
            DDR(Double Data Rate)은 클록 한 주기에 두 번 데이터를 전송한다. MT/s는 초당 전송 횟수를 백만 단위로 표시한 값이므로 클록 주파수의 단위인 MHz와 구분한다. DDR5 메모리 모듈은 보통 64비트의 데이터 통로를 각각 독립적으로 동작하는 32비트 하위 채널 둘로 나눈다. 한 명령으로 연속 전송하는 길이도 늘려 작은 요청을 서로 다른 뱅크로 나누기 쉬워진다. 모듈 하나의 데이터 폭은 여전히 64비트다.
          </p>
        </div>
        <div id="ddr-channel-bandwidth-latency" className="scroll-mt-24">
          <ExplainedFormula
            question="실제로 쓰는 채널 전체의 이론 대역폭은 얼마일까?"
            idea={
              <p>
                초당 전송 횟수에 한 번에 옮기는 바이트 수와 독립적으로 동작하는 채널 수를 곱한다.
              </p>
            }
            formula={
              "B_{\\mathrm{theory}}=r_{\\mathrm{MT/s}}\\times\\frac{w_{\\mathrm{bit}}}{8}\\times N_{\\mathrm{channel}}"
            }
            mobileFormula={String.raw`\begin{aligned}B_{\mathrm{theory}}&=r_{\mathrm{MT/s}}\times\frac{w_{\mathrm{bit}}}{8}\\&\quad\times N_{\mathrm{channel}}\end{aligned}`}
            annotatedFormula={String.raw`B_{\mathrm{theory}}=\underbrace{r_{\mathrm{MT/s}}}_{\text{초당 전송 수}}\times\underbrace{\frac{w_{\mathrm{bit}}}{8}}_{\text{회당 바이트}}\times\underbrace{N_{\mathrm{channel}}}_{\text{독립 채널 수}}`}
            operations={[
          { expression: String.raw`r_{\mathrm{MT/s}}\times\frac{w_{\mathrm{bit}}}{8}`, annotation: ["초당 전송 횟수 × 한 번에 옮길 바이트", "DDR5-6400의 64비트 채널 하나는", "초당 64억 회 × 8 B = 51.2 GB/s"] },
          { expression: String.raw`N_{\mathrm{channel}}`, annotation: ["독립 채널 수를 곱한 이론 상한이다", "8채널이면 409.6 GB/s다", "실제 프로그램에서는 이보다 낮을 수 있다"] },
        ]}
            terms={[
              {
                symbol: "r_{\\mathrm{MT/s}}",
                name: "전송률",
                description:
                  "백만 회 단위로 나타낸 초당 전송 횟수다. 식에 넣을 때는 100만을 곱해 초당 횟수로 바꾼다.",
              },
              {
                symbol: "w_{\\mathrm{bit}}",
                name: "채널의 데이터 폭",
                description:
                  "한 번에 옮기는 데이터의 비트 수다. 오류 검사에 쓰는 비트는 유효 데이터에 더하지 않는다.",
              },
              {
                symbol: "N_{\\mathrm{channel}}",
                name: "사용 중인 채널 수",
                description:
                  "같은 소켓에서 주소를 나눠 교대로 접근할 수 있는 채널 수다.",
              },
              {
                symbol: "B_{\\mathrm{theory}}",
                name: "이론 대역폭",
                description: "초당 바이트 단위로 나타낸 순차 전송량의 상한이다.",
              },
            ]}
            assumptions={[
              "모든 채널이 같은 속도와 폭으로 쉬지 않고 전송한다고 가정한다.",
              "메모리 셀 갱신, 명령 사이의 빈 시간, 읽기와 쓰기의 전환, 다른 행을 여는 시간과 제어기에서 기다리는 시간은 뺀다.",
              "GB/s는 십진 단위로 쓴다. BIOS가 초기 설정을 마친 뒤 실제로 선택한 전송률을 넣는다.",
            ]}
            interpretation="DDR5-6400의 64비트 채널 하나는 초당 64억 번씩 한 번에 8바이트를 옮겨 최대 51.2 GB/s를 낸다. 8채널이면 이론상 409.6 GB/s다. 프로그램이 매번 이 속도를 낸다는 뜻은 아니다."
          />
          <CasCycleTimeViz />
          <ExplainedFormula
            question="DDR5에서 CL이 크면 데이터가 나올 때까지 더 오래 걸릴까?"
            idea={
              <p>
                읽기 명령 후 데이터가 나오기 시작할 때까지 걸리는 클록 주기 수를 CL이라고 한다. 이 수에 한 주기의 시간을 곱하면 CAS 지연 시간을 구할 수 있다. DDR에서는 초당 전송 횟수가 클록 주파수의 두 배다.
              </p>
            }
            formula={"t_{\\mathrm{CAS}}=CL\\times\\frac{2}{r_{\\mathrm{MT/s}}}"}
            annotatedFormula={String.raw`t_{\mathrm{CAS}}=\underbrace{CL}_{\text{대기 주기 수}}\times\underbrace{\frac{2}{r_{\mathrm{MT/s}}}}_{\text{클록 한 주기}}`}
            operations={[
          { expression: String.raw`CL`, annotation: ["CL은 기다리는 클록 주기 수다"] },
          { expression: String.raw`\frac{2}{r_{\mathrm{MT/s}}}`, annotation: ["클록 주파수가 전송률의 절반이므로 2/r", "CL32에서 32 × 2 ÷ 64억 = 10 ns", "DDR4-3200 CL16도 10 ns다"] },
        ]}
            terms={[
              {
                symbol: "CL",
                name: "CAS 지연 주기 수",
                description:
                  "읽기(READ) 명령 뒤 데이터 전송이 시작되기까지 기다리는 클록 주기 수다.",
              },
              {
                symbol: "r_{\\mathrm{MT/s}}",
                name: "전송률",
                description:
                  "초당 전송 횟수다. DDR에서는 메모리 클록 주파수의 두 배다.",
              },
              {
                symbol: "t_{\\mathrm{CAS}}",
                name: "CAS 시간",
                description: "초 단위로 구한 뒤 보통 나노초(ns)로 바꾼다.",
              },
            ]}
            assumptions={[
              "두 규격 모두 클록 한 주기에 두 번 전송한다. MT/s를 초당 횟수로 환산한다.",
              "이미 열려 있는 행을 읽는 시간의 일부만 구한다. 제어기 대기, 행 열기와 NUMA 이동까지 포함한 전체 지연은 따로 잰다.",
              "BIOS가 실제로 선택한 세부 타이밍과 동작 속도를 확인한다.",
            ]}
            interpretation="DDR5-6400 CL32는 32×2 ÷ (6.4×10⁹) = 10 ns다. DDR4-3200 CL16도 16×2 ÷ (3.2×10⁹) = 10 ns다. CL만 비교하면 이 두 시간이 같다는 점을 놓친다."
          />
        </div>
        <p>
          모듈을 하나 더 꽂아 용량을 늘려도 채널당 두 모듈(2DPC)의 전기 신호 조건 때문에 전송률이 낮아질 수 있다. 스레드가 다른 NUMA 노드의 메모리를 읽으면 소켓 사이 통로도 거친다.</p>
        <p>CPU와 펌웨어가 같은 상태에서 채널별 모듈 배치, 실행할 NUMA 노드, 읽기와 쓰기 비율을 고정한다. STREAM 같은 시험으로 잰 순차 대역폭과 실제 프로그램의 실행 시간을 함께 비교한다.
        </p>
        <div id="paper-jedec-ddr5" className="scroll-mt-24">
          <CitationBlock
            source="JEDEC JESD79-5 — DDR5 SDRAM"
            citeKey={2}
            href="https://www.jedec.org/standards-documents/docs/jesd79-5c"
          >
            JEDEC 규격은 DDR5 장치의 명령과 타이밍, 연속 전송 길이와 채널 동작을 정의한다. 모듈을 꽂는 방법과 CPU가 지원하는 최고 전송률은 각 장비의 문서에서 확인해야 한다.
          </CitationBlock>
        </div>
      </div>
    </section>
  );
}
