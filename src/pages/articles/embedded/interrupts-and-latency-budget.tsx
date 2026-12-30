import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ExplainedFormula from "@/components/ui/explained-formula";
import DoubleClearViz from "./interrupts-and-latency-budget/viz/DoubleClearViz";
import EventBitMapViz from "./interrupts-and-latency-budget/viz/EventBitMapViz";
import InterruptLatencyViz from "./interrupts-and-latency-budget/viz/InterruptLatencyViz";
import LatencyWaterfallViz from "./interrupts-and-latency-budget/viz/LatencyWaterfallViz";
import MergedEdgesViz from "./interrupts-and-latency-budget/viz/MergedEdgesViz";
import ShortIsrViz from "./interrupts-and-latency-budget/viz/ShortIsrViz";
import TwoRecordsViz from "./interrupts-and-latency-budget/viz/TwoRecordsViz";
import { INT_DISPATCH, INT_ENABLE, INT_HANDLER, INT_NAMES, INT_OVERVIEW, INT_ROUTE, INT_STRESS } from "./interrupts-and-latency-budget/viz/section-flows.shorts";

import NumericPath from "../world-systems/NumericPath";
import TeachCode from "./mcu-memory-map-and-registers/TeachCode";

export default function InterruptsAndLatencyBudgetArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 센서의 알림에서 쓸 수 있는 값까지</h2>
<ShortExplainer spec={INT_OVERVIEW} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">센서가 새 값을 준비했다는 신호를 보냈는데, 프로그램은 그 순간 다른 일을 하고 있을 수 있다. 칩이 변화를 기록하고 처리할 일을 알려 주게 하면 입력만 계속 읽지 않아도 되니 그 사이에 다른 작업도 진행할 수 있다.</p><p className="leading-7">하지만 알림 기능이 있다고 일이 제시간에 끝나는 것은 아니다. 그래서 신호가 들어온 뒤 접수하고, 센서에서 실제 값을 읽어 계산할 때까지 같은 사건 하나를 따라가 보려 한다. 뒤에서는 실제 SDK가 상태를 지우고 콜백을 부르는 순서도 확인한다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 마감 전에 끝나야 하는 입력 변화</h2>
<NumericPath title="한 번의 데이터 준비 신호" steps={[{"label": "입력", "value": "GPIO2가 낮음에서 높음으로", "detail": "가상의 센서가 준비를 알린다."}, {"label": "처리", "value": "접수하고 읽을 작업을 깨우기", "detail": "입력 변화를 기록하는 일과 센서를 실제로 읽는 일은 서로 다르다."}, {"label": "출력", "value": "센서 값을 읽어 계산 완료", "detail": "입력 이후 1 ms 안에 사용할 수 있어야 한다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이 예는 사건 하나가 지나는 경로다. 센서는 값을 읽어 갈 때까지 보관하고, 겹치는 사건은 별도 규칙으로 관리한다고 가정한다. 사건이 아주 자주 들어올 때 모두 셀 수 있는지는 마지막에 따로 확인한다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 일곱 구간의 합, 493 µs</h2>
<LatencyWaterfallViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">시간은 전부 설명용 <strong>가정</strong>이다. 입력 변화를 검출하는 데 5 µs, 다른 일 때문에 기다리는 데 40 µs, 처리 함수로 진입하는 데 8 µs, 사건을 접수하는 데 20 µs가 들어서 여기까지가 처음 신호에서 73 µs 뒤다.</p><p className="leading-7">읽을 작업을 깨우는 데 40 µs를 더 쓰고, 센서와의 트랜잭션에 300 µs, 받은 값의 계산에 80 µs를 쓰면 493 µs에 끝난다. 1 ms=1000 µs의 마감까지는 507 µs가 남는데, 이 계산은 일곱 구간을 겹치지 않는 시간 구간의 상한으로 가정한 것이다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 사건 기록과 대기 기록은 왜 따로일까</h2>
<NumericPath title="같은 입력을 두 기록으로 넘기기" steps={[{"label": "핀 쪽", "value": "변화가 있었다는 비트", "detail": "입력이 다시 낮아져도 사건은 남을 수 있다."}, {"label": "처리 순서를 고르는 쪽", "value": "처리할 요청이 있음", "detail": "허용·우선순위를 보고 실행 차례를 고른다."}, {"label": "짧은 접수 함수", "value": "원인 확인과 작업 전달", "detail": "원래 사건 상태를 소거하고 읽을 일을 남긴다."}, {"label": "일반 작업", "value": "실제 읽기와 계산", "detail": "긴 트랜잭션을 마친 뒤에야 결과를 쓸 수 있다."}]} /><TwoRecordsViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">
            두 기록은 다른 위치에 있어서, 처리 함수에 들어왔다는 사실만으로 핀 쪽의 기록이 지워지지는 않는다. 핀 쪽의 원인이 계속 남으면 처리할 요청이 다시 생길 수 있다.
          </p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 짧은 접수, 긴 읽기</h2>
<ShortIsrViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">처리 함수 안에서 300 µs의 센서 트랜잭션까지 기다리면 낮은 우선순위의 다른 사건이 더 오래 기다릴 수 있으므로, 여기서는 20 µs 안에 접수하고 일반 작업으로 넘긴다. 넘겼다고 끝난 것은 아니어서 뒤의 40·300·80 µs도 마감 계산에 넣는다.</p><p className="leading-7">사건 비트를 지우는 주체도 하나로 정해야 한다. 라이브러리가 이미 지운 비트를 사용자 코드가 또 지우면 그 사이에 들어온 새 사건까지 지울 수 있다. 어디까지 직접 처리할지는 실제 함수의 호출 순서를 확인해야 정할 수 있다.</p></div>
</section>

<section id="names" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 기록·대기·접수의 실제 이름</h2>
<ShortExplainer spec={INT_NAMES} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">입력 전압이 낮음에서 높음으로 바뀌는 순간을 <strong>상승 에지</strong>라고 하며, RP2040은 이 사건을 GPIO 이벤트 비트에 남긴다. 프로세서가 처리할 요청을 고르는 블록은 <strong>NVIC</strong>이고, 요청이 아직 처리 차례를 기다리는 상태가 <strong>pending</strong>이다.</p></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th className="p-3">앞 그림의 역할</th><th className="p-3">실제 이름</th></tr></thead><tbody><tr><td className="p-3">핀 쪽 사건 비트</td><td className="p-3">GPIO INTR의 에지 상태</td></tr><tr><td className="p-3">코어로 보낼 요청</td><td className="p-3">IO_IRQ_BANK0 → NVIC</td></tr><tr><td className="p-3">짧은 접수 경로</td><td className="p-3">인터럽트 처리 함수 ISR</td></tr><tr><td className="p-3">센서의 실제 값 읽기</td><td className="p-3">이 예에서는 I²C 트랜잭션</td></tr></tbody></table></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">프로그램이 핀을 계속 읽어 변화를 찾는 방식은 폴링이고, 이번 경로는 하드웨어가 사건을 기록해 인터럽트 요청을 보내는 방식이다. 둘 다 바깥 신호를 확인하지만 누가 언제 입력을 확인하고 기록하는지가 다르다.</p></div>
</section>

<section id="route" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. GPIO2 에지에서 코어의 대기 요청까지</h2>
<ShortExplainer spec={INT_ROUTE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">RP2040의 GPIO 입력 에지는 IO_BANK0의 이벤트 상태에 기록되고, 선택한 GPIO 에지를 해당 코어의 인터럽트로 허용해 두면 IO_IRQ_BANK0 신호가 NVIC에 간다.</p>
   <p className="leading-7">NVIC는 이 요청을 <strong>pending</strong>으로 두었다가 우선순위와 마스킹 상태가 허락할 때 처리 함수로 진입한다. 핀의 이벤트 상태와 NVIC의 pending 상태는 같은 레지스터가 아니다.</p>
   <p className="leading-7">예제에서는 GPIO2 상승 에지만 허용하고 이벤트 원인을 확인한 뒤 해당 플래그를 지우는데, 원인을 그대로 두면 처리 함수가 끝나자마자 다시 들어올 수 있기 때문이다. 에지 상태 비트는 사건마다 늘어나는 카운터가 아니다. 빠른 에지 여러 개를 모두 세어야 한다면 별도 카운터·타임스탬프·하드웨어 경로가 필요하다.</p>
   <p className="leading-7"><em>NVIC가 처리 함수를 호출했다는 사실만으로 주변 장치의 사건 비트가 지워지지는 않는다.</em></p>
  </div><CitationBlock source="Raspberry Pi, RP2040 Datasheet, IRQ 표와 GPIO interrupt 설명, build 3184e62-clean, §2.3.2·§2.19.3·§2.19.5" citeKey={1} href="https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf">RP2040 공식 문서는 IO_IRQ_BANK0 번호 13, GPIO 에지 상태의 래치·소거, 코어별 허용 상태와 SDK 콜백 예를 설명한다. GPIO2 센서와 본문 시간값은 가상이다.</CitationBlock>
</section>

<section id="handler" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. ISR은 20 µs, 읽기 300 µs는 바깥에서</h2>
<ShortExplainer spec={INT_HANDLER} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">입력 이벤트를 받은 처리 함수, 곧 ISR 경로에서는 GPIO2 원인을 확인하고 에지 상태를 소거한 뒤 ‘읽을 일이 생겼다’는 표시나 짧은 큐 항목을 남긴다. 기본 Pico SDK 콜백을 쓰면 SDK가 콜백을 부르기 전에 에지 상태를 지우므로, 원시 처리기를 직접 등록한 경우에만 자신이 그 소거를 맡는다.</p>
   <p className="leading-7">센서와의 I²C 트랜잭션은 이후 일반 작업 문맥에서 수행한다. 예제의 가정은 ISR 자체가 20 µs, 센서 트랜잭션이 300 µs다. 300 µs를 ISR 안에 넣으면 그동안 낮은 우선순위의 다른 일을 오래 막을 수 있다.</p>
   <p className="leading-7">더 높은 우선순위의 처리 함수가 돌거나 인터럽트가 잠시 가려져 있으면 NVIC 요청은 pending 상태에서 기다릴 수 있다. 우선순위를 높인다고 모든 지연이 0이 되지는 않으며, ISR 하나가 너무 길면 오히려 다른 사건의 최악 대기 시간이 늘어난다.</p>
   <p className="leading-7"><em>ISR은 사건을 빠르게 접수하고, 시간이 드는 일은 일정이 잡힌 작업으로 넘긴다.</em></p>
  </div><CitationBlock source="Arm, Cortex-M0+ Devices Generic User Guide, NVIC priority·pending 설명, DUI 0662A, §4.2.5–§4.2.7 (인쇄 4-5–4-7쪽)" citeKey={2} href="https://documentation-service.arm.com/static/5f04aadfdbdee951c1cdc957">Arm 공식 문서는 pending, enable, priority와 주변 장치 요청이 계속 유지될 때 재진입하는 조건을 설명한다. 본문의 마이크로초 값은 Arm의 보증 수치가 아니다.</CitationBlock>
</section>

<section id="source-enable" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 콜백 등록이 먼저, 사건 허용은 나중</h2>
<ShortExplainer spec={INT_ENABLE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">Pico SDK 2.2.0의 고정 commit a1438dff에서 gpio_set_irq_enabled_with_callback의 198–203행을 보자. GPIO2와 상승 에지, enabled=true를 넣으면 현재 코어의 콜백부터 정하고, 다음에 핀의 사건 허용을 켠 뒤 마지막으로 IO_IRQ_BANK0를 켠다.</p></div><TeachCode codeKey="irqEnable" label="콜백 등록과 사건 허용의 실제 순서" /><EventBitMapViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">
            GPIO2의 상승 에지 값은 8이고 GPIO 사건 표는 핀마다 네 비트씩 배정하므로, 이 핀의 상승 에지는 INTR[0]의 4×2+3=11번 비트, 마스크 0x800이다. 반면 NVIC로 가는 IO_IRQ_BANK0의 IRQ 번호는 13이다. 핀 번호 2·사건 비트 11·IRQ 번호 13은 서로 다른 위치를 고른다.
          </p><p className="leading-7">허용을 켜는 내부 함수는 이전에 남은 에지 상태부터 지우기 때문에 “이미 기록된 모든 사건을 이어 받아 처리한다”는 동작으로 가정하면 안 된다. 초기화 시점에 센서가 사건을 내보내도 되는지도 함께 정해야 한다.</p></div>
</section>

<section id="source-dispatch" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 소거 다음에 오는 사용자 콜백</h2>
<ShortExplainer spec={INT_DISPATCH} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">원문의 기본 처리기는 현재 코어에 허용된 사건 상태를 읽는다. 핀마다 네 비트씩 꺼내다가 GPIO2에서 events=8을 얻으면 gpio_acknowledge_irq(2,8)을 실행한 다음 callback(2,8)을 부르므로, 사용자가 등록한 콜백은 이미 접수된 사건을 건네받는다.</p></div><TeachCode codeKey="irqDispatch" label="상태 읽기·소거·콜백 호출 원문" /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">
            실제 소거 함수에 두 값을 넣으면 정수 나눗셈 gpio/8의 몫은 0이고 event_mask&lt;&lt;(4×(gpio%8))은 8&lt;&lt;8=0x800이며, 이 값을 INTR[0]에 쓴다. 해당 에지 비트는 1을 써야 지워지는 방식이라, 상태를 0으로 만들겠다고 0을 쓰는 것과는 다르다.
          </p></div><TeachCode codeKey="irqAck" label="GPIO2 에지 비트를 지우는 실제 쓰기" /><CitationBlock source="Pico SDK 2.2.0 · gpio.c 153–170행, gpio.h 573–576행" citeKey={3} href="https://github.com/raspberrypi/pico-sdk/blob/a1438dff1d38bd9c65dbd693f0e5db4b9ae91779/src/rp2_common/hardware_gpio/gpio.c#L153-L170">고정 원문의 기본 처리기와 acknowledge 함수에 gpio=2,event=8을 대입한다. 원시 처리기의 소거 책임은 기본 콜백과 구별한다.</CitationBlock><DoubleClearViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">기본 콜백 안에서는 같은 에지 비트를 무조건 다시 지우지 않는다. 첫 소거 이후에 새 에지가 들어왔다면 두 번째 소거가 그 새 기록을 없앨 수 있기 때문이다.</p><p className="leading-7">반대로 원시 처리기를 직접 등록한 경로에서는 SDK 기본 처리기 대신 자신이 원인 확인과 소거를 맡으므로, 어느 경로를 쓰는지부터 고정해야 한다.</p></div>
</section>

<section id="budget" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 완료 시각 493 µs, 남는 시간 507 µs</h2>
<InterruptLatencyViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">
가정한 지연 상한을 순서대로 더해 보자. 입력 검출·동기화 5 µs, 높은 우선순위나 마스킹 때문에 기다리는 시간 40 µs, NVIC 진입 8 µs, ISR의 확인·소거·큐 등록 20 µs까지가 73 µs다. 여기에 작업 깨우기 40 µs를 더한 113 µs에 실제 센서 읽기가 시작된다.
          </p>
   <p className="leading-7">이후 I²C 트랜잭션 300 µs와 계산 80 µs를 더하면 총 493 µs이므로 가상 마감 1000 µs에서 507 µs가 남는다. 일곱 값은 서로 겹치지 않는 구간이라고 가정했고, 실제 설계에서는 계측과 실행 조건 분석으로 각 상한의 근거를 세우면서 중복 계산이 없는지 확인해야 한다.</p>
   <p className="leading-7"><em>반응 시간은 ISR 진입 시각에서 끊지 않고 센서 값을 사용할 수 있는 시각까지 센다.</em></p>
  </div><ExplainedFormula question="센서 값 처리를 끝내고 1 ms 마감까지 남는 시간은?" idea="사건 뒤 차례로 지나는 구간을 더한 뒤 마감에서 뺀다." formula={String.raw`S=D-\sum_i t_i`} annotatedFormula={String.raw`\underbrace{S}_{\text{남는 시간}}=D-T`} operations={[{expression:String.raw`\begin{gathered}T_{\mathrm{irq}}=5+40+8+20\\[4pt]=73\,\mu s\end{gathered}`,annotation:"ISR 접수까지의 네 구간이다."},{expression:String.raw`\begin{gathered}T=73+40+300+80\\[4pt]=493\,\mu s\end{gathered}`,annotation:"작업 깨우기, 읽기, 계산을 더한다."},{expression:String.raw`S=1000-493=507\,\mu s`,annotation:"마감에서 전체 경로를 뺀다."}]} terms={[{symbol:"D",name:"사건 이후 마감",description:"이 예제에서는 1000 µs다."},{symbol:"T",name:"전체 처리 경로",description:"가정한 일곱 구간의 합 493 µs다."},{symbol:"S",name:"여유 시간",description:"양수면 이 가상 예산 안에 든다."}]} assumptions={["각 구간은 서로 겹치지 않고 최악값이라고 가정했다.","실제 지연·센서 동작·I²C 속도는 측정해야 한다."]} interpretation="가상 지연 합은 493 µs이고 여유는 507 µs다. 실측으로 보장한 값은 아니다." />
</section>

<section id="stress" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">12. 같은 코드가 마감을 놓치는 때</h2>
<ShortExplainer spec={INT_STRESS} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
   <p className="leading-7">다른 작업 때문에 인터럽트 대기만 40→600 µs로 늘었다고 가정하자. 나머지 구간이 그대로라면 총 지연은 493−40+600=1053 µs라서 마감보다 53 µs 늦는다. 이 대기가 어디서 왔는지 모르는 채 I²C만 빠르게 해서는 다시 실패할 수 있다.</p>
   <p className="leading-7">측정할 때는 사건 에지, ISR 진입·종료, 작업 시작·끝에 타임스탬프나 테스트 핀을 두고, 부하가 높고 다른 인터럽트가 겹친 조건을 본다. pending 플래그가 1이라는 사실만으로는 에지가 몇 번 왔는지 알 수 없으므로 사건 빈도도 따로 확인해야 한다.</p>

   <p className="leading-7"><Link to="/electronics/embedded/mcu-memory-map-and-registers#readback">앞 글의 핀 상태</Link>가 변하는 사건을 이번에는 시간 경로로 읽었다. 다음 글에서는 10 ms마다 측정할 때 타이머와 샘플링 간격을 맞춘다.</p>
  </div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">13. 에지 비트 하나가 증명하지 못하는 것</h2>
<MergedEdgesViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">
첫 에지 비트가 1인 동안 같은 에지가 여러 번 더 들어와도 상태는 여전히 1일 수 있고, ISR에서 횟수를 하나 올린다고 그 전에 합쳐진 사건까지 복원되지는 않는다. 모든 사건이 중요하다면 센서가 보관하는 순번·FIFO나 별도 하드웨어 계수·캡처를 고려해야 한다. 단순한 “읽을 일 있음” 표시는 새 값 하나가 필요하다는 뜻으로만 쓰는 경우가 있다.</p><p className="leading-7">ISR과 일반 작업이 같은 표시나 큐를 만지면 전달 자체에도 동시 접근 규칙이 필요하다. 큐가 가득 찼을 때 버릴지 재시도할지, 센서 데이터가 덮이는지, 누가 상태를 지우는지는 인터럽트 허용 비트를 켠다고 저절로 정해지지 않는다.</p><p className="leading-7">Arm 안내서 §4.2.6은 주변 장치가 요청을 계속 유지하면 처리 뒤 다시 pending이 될 수 있다고 설명하고, §4.2.7은 인터럽트를 비활성화해도 pending 상태 자체는 생길 수 있음을 구별한다. 따라서 원래 사건 소거, NVIC의 대기 상태, 실행 허용은 같은 동작이 아니다.</p><p className="leading-7">
493 µs는 본문에서 가정한 상한들을 더한 값이다. 계측에서 본 가장 긴 시간은 시험한 조건에서의 최댓값일 뿐이라 시험하지 않은 부하까지 자동으로 보증하지는 않는다. 측정 지점과 최대 마스킹 시간, 높은 우선순위 작업, 실제 트랜잭션 실패·재시도 조건을 함께 확인해야 한다.</p></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> ISR이 끝나는 시점은? (답: 11절) 대기만 600 µs면 몇 µs 늦을까? (답: 12절) GPIO 이벤트 플래그는 왜 지워야 할까? (답: 7·10절)</p></div>
</section>
</div>;
}
