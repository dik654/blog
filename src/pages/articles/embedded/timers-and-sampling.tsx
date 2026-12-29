import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import TimerSamplingViz from "./timers-and-sampling/viz/TimerSamplingViz";
import NumericPath from "../world-systems/NumericPath";
import TeachCode from "./timers-and-sampling/TeachCode";
import WaveOverlapViz from "./timers-and-sampling/viz/WaveOverlapViz";
import ScheduleDriftViz from "./timers-and-sampling/viz/ScheduleDriftViz";
import JitterRecordViz from "./timers-and-sampling/viz/JitterRecordViz";
import AliasFoldViz from "./timers-and-sampling/viz/AliasFoldViz";
import FilterOrderViz from "./timers-and-sampling/viz/FilterOrderViz";
import RescheduleBranchViz from "./timers-and-sampling/viz/RescheduleBranchViz";
import AdcReadyTimingViz from "./timers-and-sampling/viz/AdcReadyTimingViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { ADC_HEAD, ALIAS_HEAD, LIMITS_HEAD, MODEL_HEAD, NAMES_HEAD, OVERVIEW_HEAD, RATE_HEAD, TIMER_HEAD } from "./timers-and-sampling/viz/sectionHeads.shorts";

export default function TimersAndSamplingArticle(){
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">1. 시간표대로 남긴 값만으로는 원래 움직임을 다 알 수 없다</h2><ShortExplainer spec={OVERVIEW_HEAD} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">장치가 바깥 신호를 일정한 간격으로 읽어 숫자를 쌓아 둔다고 하자. 이 기록에서 원래 움직임을 알아내려면 실제로 언제 읽었는지, 그리고 읽는 사이에 신호가 얼마나 빨리 바뀔 수 있는지를 둘 다 알아야 한다.</p><p className="leading-7">10 ms마다 값을 남기는 사례 하나를 끝까지 따라가 보자. 서로 다른 두 신호가 왜 같은 숫자를 남기는지부터 확인한 다음, 실제 SDK가 다음 시각을 계산하는 코드와 한 번 읽는 함수에 이 시간표를 그대로 넣어 본다.</p></div></section>

<section id="outside" data-teach-level="B" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">2. 바뀌는 전압이 시각과 숫자의 목록이 되기까지</h2><NumericPath title="입력에서 기록까지" steps={[{"label": "바깥 입력", "value": "시간에 따라 변하는 전압", "detail": "신호는 장치가 읽지 않는 사이에도 바뀐다."}, {"label": "읽는 장치", "value": "10 ms마다 한 값", "detail": "읽기로 정한 시각과 실제로 읽은 시각은 따로 본다."}, {"label": "남은 기록", "value": "시각·숫자의 목록", "detail": "목록만으로 원래 입력을 가려낼 수 있을까?"}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">기록에 붙은 시간표는 가지런한데 실제로 읽은 시각은 들쭉날쭉할 수 있다. 간격을 정확히 지켰더라도 마음을 놓기는 이르다. 너무 빠른 신호는 다른 느린 신호와 똑같은 목록을 만들 수 있기 때문이다.</p></div></section>

<section id="case" data-teach-level="0" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">3. 10 ms 간격에서 두 신호가 똑같이 남기는 2.65·1.341·0.841 V</h2><WaveOverlapViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">입력은 1.65 V를 중심으로 1 V만큼 위아래로 오가는 부드러운 파형이라고 가정한다. 값의 범위는 0.65–2.65 V다. 한 신호는 1초에 30번, 다른 신호는 70번 반복하고 둘 다 가장 높은 값에서 출발한다. 전압과 연결, 반복 횟수는 설명용 <strong>가정</strong>이다.</p></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">0·10·20 ms에 이상적으로 읽으면 두 신호 모두 약 2.65·1.341·0.841 V를 남긴다. 입력은 전혀 다르게 움직였는데 기록은 같은 셈이다. 읽는 간격이 0.01초라 1초에 눈금이 100개 있고, 이 겹침은 뒤에서 식과 원문으로 다시 확인한다.</p><p className="leading-7">실제 RP2040에 연결하려면 디지털 입출력 전원과 입력 허용 범위도 맞아야 하는데, 이 예는 그 전원을 3.3 V로 가정한 수학적 입력이다. 실제 변환값에는 유한한 해상도와 잡음이 있으니 위 전압 목록을 보드 실측값으로 읽으면 안 된다.</p></div></section>

<section id="picture" data-teach-level="1" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">4. 목표 시각과 실제 읽기, 저장된 값 따로 보기</h2><NumericPath title="같은 10 ms 목표의 경로" steps={[{"label": "시간표", "value": "다음 목표 10000 µs", "detail": "읽어야 할 시각을 먼저 정한다."}, {"label": "처리 시작", "value": "늦게 깨어나면 10400 µs", "detail": "다른 작업 때문에 기다릴 수 있다."}, {"label": "값 잡기", "value": "입력에서 숫자 만들기", "detail": "준비와 변환이 끝나야 결과를 읽는다."}, {"label": "저장", "value": "실제 시각과 결과 함께 남기기", "detail": "고정 시간표만 붙여 지연을 숨기지 않는다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">위 그림에서 400 µs 늦었다는 것은 가정이다. 앞 절에서 두 신호가 정확히 겹친 계산은 실제로 읽은 시각도 0·10·20 ms라는 이상적인 조건 위에 있었다. 그 조건이 깨졌는지 나중에 확인할 수 있도록 실제 시각을 따로 남긴다.</p></div></section>

<section id="why" data-teach-level="2" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">5. 늦은 처리 시각에 다음 약속을 붙이면 어떻게 될까</h2><ScheduleDriftViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">10000 µs에 할 일을 10400 µs에 시작했다고 하자. 원래 간격을 지키려면 다음 목표는 20000 µs다. 늦게 깨어난 시각에서 매번 다시 10000 µs를 기다리면 20400 µs가 되어 지연이 다음 시간표에 쌓이고, 실제 처리 시간까지 더해지면 그만큼 더 밀린다.</p><p className="leading-7">간격을 관리하는 까닭은 같은 기록끼리 비교하기 위해서다. 그렇다고 간격만 맞추면 모든 신호를 가려낼 수 있는 것은 아니다. 앞의 30번·70번 반복처럼 눈금 사이의 움직임에 제한이 없으면 둘 다 같은 기록을 낳을 수 있다.</p></div></section>

<section id="names" data-teach-level="3" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">6. 시간표, 한 번 읽기, 겹침의 이름</h2><ShortExplainer spec={NAMES_HEAD} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">일정한 눈금을 세다가 목표 시각에 알려 주는 장치가 <strong>타이머</strong>다. 연속으로 변하는 전압은 <strong>ADC</strong>가 숫자로 바꾸고, 정한 시각에 값 하나를 얻는 동작은 <strong>샘플링</strong>이라고 부른다.</p></div><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th className="p-3">앞에서 본 역할</th><th className="p-3">이름과 이 사례</th></tr></thead><tbody><tr><td className="p-3">두 읽기 사이 간격</td><td className="p-3">샘플 주기 10 ms</td></tr><tr><td className="p-3">1초 동안 읽는 횟수</td><td className="p-3">샘플링 주파수 100 Hz</td></tr><tr><td className="p-3">실제 읽기 시각의 흔들림</td><td className="p-3">지터</td></tr><tr><td className="p-3">서로 다른 신호가 같은 기록을 만드는 겹침</td><td className="p-3">앨리어싱</td></tr><tr><td className="p-3">입력의 가장 높은 성분에 필요한 경계</td><td className="p-3">샘플링 주파수의 절반 50 Hz</td></tr></tbody></table></div></section>

<section id="timer" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">7. RP2040 타이머의 1 µs 눈금으로 10 ms는 10000칸</h2><ShortExplainer spec={TIMER_HEAD} /><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">RP2040의 시스템 타이머는 64비트 계수기를 1 µs마다 올리며, 비교 알람이 네 개 있다. 가상 주기 10 ms는 10000 µs라서 알람 목표는 0, 10000, 20000, 30000 µs로 이어진다.</p>

<p className="leading-7">비교 목표 시각에 처리 함수가 곧바로 들어가는 것은 아니다. 인터럽트 대기나 다른 작업이 끼면 CPU의 반응은 늦어진다.</p>
   <p className="leading-7">목표 10000 µs의 처리가 10400 µs에 시작해도 다음 목표를 20000 µs로 두면 원래 눈금에 맞는다. 처리한 시각에 매번 10000 µs를 더해 20400 µs로 잡으면 늦은 만큼 위상이 밀린다. 마감을 놓쳤을 때 건너뛸지 복구할지는 장치의 측정 목적에 맞춰 정해야 한다.</p>
   <p className="leading-7"><em>주기의 기준은 늦게 깨어난 시각이 아니라 이전 목표 시각이다.</em></p>
  </div><CitationBlock source="Raspberry Pi, RP2040 Datasheet, Timer, build 3184e62-clean · §4.6.1–4.6.3, 인쇄 534–535쪽" citeKey={1} href="https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf">공식 데이터시트는 1 µs 단위 64비트 타이머와 네 알람, 비교 인터럽트를 설명한다. 10 ms 주기와 400 µs 지연은 본문의 가상 일정이다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">공식 표를 보면 전체 계수기는 64비트지만 네 하드웨어 알람은 하위 32비트만 비교한다. 비교 목표 하나가 닿는 범위와 긴 시간을 기록하는 일을 혼동하지 말아야 한다. 여기서 쓰는 10000 µs 간격은 그 범위 안에 드는 짧은 시간표다.</p></div></section>

<section id="adc" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">8. 알람이 울려도 ADC가 값을 잡는 시간은 따로 든다</h2><ShortExplainer spec={ADC_HEAD} /><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">RP2040에서 ADC 입력 0은 GPIO26이다. ADC 클록을 48 MHz로 맞추면 공식 데이터시트의 단일 변환은 96주기, 약 2 µs가 걸린다.</p>

<p className="leading-7">이 2 µs는 ADC 변환 자체의 시간일 뿐이다. 알람 뒤 처리 함수가 시작되기까지의 지연, 입력 회로가 안정되는 시간, 소프트웨어가 결과를 읽어 저장하는 시간은 들어 있지 않다.</p>
  </div><JitterRecordViz /><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">가상 구현은 알람에서 일을 예약하고, ADC가 준비됐는지 확인한 뒤 한 번 변환해 결과를 적는다. 신호가 빨리 변한다면 <strong>알람 목표</strong>와 <strong>실제 샘플 시각</strong>을 함께 남겨야 시간 오차를 분석할 수 있다.</p>

<p className="leading-7">데이터 배열에 10 ms 간격의 시간표만 적으면 지터는 기록에서 사라진다.</p>
   <p className="leading-7"><em>타이머 눈금이 1 µs라는 말이 샘플 시각의 오차가 1 µs 이하라는 뜻은 아니다.</em></p>
  </div><CitationBlock source="Raspberry Pi, RP2040 Datasheet, SAR ADC, build 3184e62-clean · §4.9.2·§4.9.2.1, 인쇄 559쪽" citeKey={2} href="https://datasheets.raspberrypi.com/rp2040/rp2040-datasheet.pdf">공식 문서는 GPIO26/ADC0와 48 MHz ADC 클록에서 96주기, 약 2 µs가 걸리는 변환, 그리고 결과 레지스터를 설명한다. CPU 알람과 센서 회로까지 합친 전체 시간은 별도다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">데이터시트에 따르면 아날로그 입력의 허용 전압은 ADC 전원만으로 정해지지 않고 디지털 입출력 전원 IOVDD의 제한도 받는다. 앞의 0.65–2.65 V는 이 전원도 3.3 V로 둔 가정이다. 음수까지 오가는 코사인 수식을 그대로 핀에 넣으라는 뜻이 아니다.</p></div></section>

<section id="rate" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">9. 10 ms 간격은 초당 100개, 절반 경계는 50 Hz</h2><ShortExplainer spec={RATE_HEAD} /><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">샘플 간격이 T<sub>s</sub>=0.01 s면 샘플링 주파수는 f<sub>s</sub>=1/T<sub>s</sub>=100 Hz다. 대역이 제한된 이상적인 신호를 왜곡 없이 복원하려면 입력의 가장 높은 주파수가 그 절반인 50 Hz보다 낮아야 한다.</p>

<p className="leading-7">가상의 30 Hz 성분은 이 조건 안에 든다. 실제로는 경계에 걸친 신호와 필터의 완만한 전이 구간, 시각 지터를 따져 여유를 둔다.</p>
   <p className="leading-7">주파수 조건은 ADC의 변환 능력과 다른 이야기다. RP2040 ADC가 이 조건에서 값 하나를 2 µs에 바꿀 수 있어도 프로그램이 10 ms마다 하나만 남기면 최종 샘플링 주파수는 100 Hz다.</p>
   <p className="leading-7"><em>이 분석의 기준은 ADC의 최대 변환 속도가 아니라 실제로 저장한 값 사이의 간격이다.</em></p>
  </div></section>

<section id="alias" data-teach-level="4" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">10. 100 Hz 눈금에서 70 Hz 코사인이 30 Hz와 같아지는 이유</h2><ShortExplainer spec={ALIAS_HEAD} /><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">중심 전압을 빼고 1 V로 나눈 순수한 가상 코사인을 0, 0.01, 0.02 s…에 읽어 보자. 70 Hz의 n번째 값은 cos(2π·70n/100), 30 Hz는 cos(2π·30n/100)이다.</p>

<p className="leading-7">70=100−30이고 cos(2πn−θ)=cos θ이므로 정수 n에서 두 샘플은 완전히 같다. 디지털 값만 봐서는 원래가 30 Hz인지 70 Hz인지 알 길이 없다.</p>
  </div><FilterOrderViz /><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">그러니 70 Hz 성분은 ADC에 들어오기 전에 아날로그 저역 통과 필터로 충분히 줄여야 한다. 샘플링한 뒤에 디지털 필터를 걸어 봐야 이미 30 Hz로 겹친 두 원인은 갈라지지 않는다. 연속 입력이 코사인이고 정확히 100 Hz로 샘플된다는 가정 위의 사례다.</p>
   <p className="leading-7"><em>샘플이 서로 같은 두 파형은 나중에 계산을 아무리 늘려도 어느 쪽이 출처였는지 되찾을 수 없다.</em></p>
  </div><TimerSamplingViz /><AliasFoldViz /><ExplainedFormula question="100 Hz로 읽은 70 Hz 성분은 어떤 낮은 주파수로 보일까?" idea="샘플링 주파수와 입력 성분의 차이가 절반 경계 아래로 접혀 들어온다." formula={String.raw`f_a=|f_s-f|`} annotatedFormula={String.raw`\underbrace{f_a}_{\text{겹쳐 보이는 주파수}}=|f_s-f|`} operations={[{expression:String.raw`f_s=1/0.01=100\,\mathrm{Hz}`,annotation:"10 ms마다 하나를 남긴다."},{expression:String.raw`f_N=100/2=50\,\mathrm{Hz}`,annotation:"이상적인 절반 경계다."},{expression:String.raw`f_a=|100-70|=30\,\mathrm{Hz}`,annotation:"70 Hz가 30 Hz 샘플과 겹친다."}]} terms={[{symbol:"fₛ",name:"샘플링 주파수",description:"실제로 저장한 값은 초당 100개다."},{symbol:"f",name:"입력 성분",description:"가정한 70 Hz 코사인이다."},{symbol:"fₐ",name:"겹쳐 보이는 주파수",description:"이 사례에서는 30 Hz다."}]} assumptions={["등간격 100 Hz의 이상적인 점 샘플을 가정한다.","입력은 순수한 70 Hz 코사인 성분이다."]} interpretation="이 100 Hz 샘플 시각에서 70 Hz와 30 Hz 코사인은 같은 값을 남긴다." /><CitationBlock source="MIT OpenCourseWare RES.6-007, Lecture 16, ‘Sampling’ (2011), 원본 1–2쪽" citeKey={3} href="https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/8708ec068ebdea2c4ee2f38fad39fb83_MITRES_6_007S11_lec16.pdf">MIT 공식 강의는 샘플링 주파수의 절반을 넘는 입력 성분이 낮은 주파수로 겹쳐 보이는 앨리어싱을 설명한다. 100·70·30 Hz는 본문에서 만든 예제다.</CitationBlock></section>

<section id="source-clock" data-teach-level="5" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">11. 다음 목표의 기준은 지연의 부호가 고른다</h2><RescheduleBranchViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">Pico SDK 2.2.0, 고정 commit a1438dff의 time.c를 열어 보자. delay_us에 −10000을 넣어 등록하면 첫 목표는 현재 시각에 절댓값 10000을 더해 잡는다. 여기서는 등록 시각을 0으로 둔다.</p>

<p className="leading-7">반복 상태에는 부호 있는 지연이 남고, 콜백이 true를 반환하면 그 값이 다음 계산에 쓰인다. 반환값이 false라면 알람 등록에 실패한 것이므로 정상 시간표가 생겼다고 보면 안 된다.</p></div><TeachCode codeKey="register" label="반복 시간표를 등록하는 실제 원문" /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이전 목표 earliest_target=10000에 늦게 닿아 10400 µs부터 처리하고 20 µs를 쓴다고 가정하자. 음수 지연 분기는 next_time=earliest_target−delta라서 10000−(−10000)=20000이 된다.</p>

<p className="leading-7">양수 +10000 분기는 콜백이 끝난 뒤의 현재 시각 10420에 더하므로 20420이다. 지연의 크기가 같아도 어느 시각에서 재느냐에 따라 결과가 갈린다.</p></div><TeachCode codeKey="reschedule" label="이전 목표와 현재 시각을 나누는 원문" /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이 콜백은 알람 풀의 인터럽트 경로에서 돈다. 콜백 안에서 오래 기다리면 다른 알람까지 영향을 받는다. 실제 측정을 일반 작업에 넘겼다면 그 작업이 시작되기까지의 지연도 따로 세야 한다. 음수 지연으로 목표를 지켜도 놓친 과거 샘플이 되살아나지는 않는다.</p></div></section>

<section id="source-sample" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">12. adc_read는 시작 비트를 쓰고 완료를 기다린다</h2><AdcReadyTimingViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">ADC 하드웨어를 초기화하고 adc_gpio_init(26)으로 해당 핀의 디지털 출력·당김·입력 수신 기능을 끈 뒤, adc_select_input(0)으로 GPIO26에 연결된 채널을 골랐다고 가정한다.</p>

<p className="leading-7">실제 adc_read 원문은 CS.START_ONCE를 세우고 CS.READY가 다시 1이 될 때까지 기다렸다가 RESULT를 돌려준다. 입력을 새로 변환해 결과를 반환하는 함수인 셈이다.</p></div><TeachCode codeKey="read" label="한 번 변환을 시작하고 기다리는 실제 원문" /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">데이터시트 §4.9.2.1에 따르면 START_ONCE 뒤 READY는 낮아졌다가 ADC 클록 96주기 뒤에 높아진다. 48 MHz라면 96/48000000초=2 µs다.</p>

<p className="leading-7">CPU가 함수를 부르는 시간, 알람 대기, 결과 저장은 이 나눗셈 밖이다. 변환 전후에 찍은 소프트웨어 시각이 아날로그 입력을 잡은 순간과 저절로 같다고 볼 수도 없다.</p></div><CitationBlock source="Pico SDK 2.2.0 · a1438dff · time.c·time.h·adc.h" citeKey={4} href="https://github.com/raspberrypi/pico-sdk/blob/a1438dff1d38bd9c65dbd693f0e5db4b9ae91779/src/common/pico_time/time.c">전체 고정 원문과 라이선스를 보존하고, −10000 µs 일정과 ADC0의 한 번 읽기를 해당 함수에 대입했다. 보드에서 실행해 잰 결과는 아니다.</CitationBlock></section>

<section id="source-model" data-teach-level="6" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">13. 원문의 복원 조건에 100·30·70 Hz를 넣으면</h2><ShortExplainer spec={MODEL_HEAD} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT Sampling 강의의 첫 두 쪽은 샘플링 주파수가 입력의 가장 높은 주파수의 두 배를 넘어야 한다는 조건을 둔다. 같은 조건을 지키는 대역 안의 신호로 복원해야 원래 입력과 같아진다. 샘플에 맞는 파형이 하나뿐이라는 말은 입력 범위의 제한이 있을 때 성립한다.</p><p className="leading-7">이 사례에서 100&gt;2×30은 성립하지만 100&gt;2×70은 성립하지 않는다. 처음 여섯 정규화 값은 두 신호 모두 약 1, −0.309, −0.809, 0.809, 0.309, −1이다.</p>

<p className="leading-7">여기에 1.65 V를 더하는 같은 변환을 거치면 2.65, 1.341, 0.841, 2.459, 1.959, 0.65 V가 된다. 전압 기록이 똑같으니 디지털 계산만으로는 원인을 둘 중 하나로 못 박을 수 없다.</p><p className="leading-7">앞의 |100−70|=30은 이 두 성분이 접히는 자리를 계산한 식이다. 아무 높은 주파수나 한 번만 빼면 늘 0–50 Hz에 들어온다는 뜻은 아니다. 여기서는 고정한 두 코사인이 같은 시각에 같은 값을 갖는다는 것으로 겹침을 직접 보였다.</p></div></section>

<section id="limits" data-teach-level="7" className="scroll-mt-20"><h2 className="mb-6 text-2xl font-bold">14. 주기와 변환 시각, 입력 대역을 함께 확인하기</h2><ShortExplainer spec={LIMITS_HEAD} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">목표 시각을 이미 여러 번 놓쳤다면 콜백을 나중에 몇 번 더 불러도 그 사이의 실제 전압은 돌아오지 않는다. 건너뛴 횟수를 기록할지, 가장 최근 값만 쓸지, 다른 하드웨어 수집 경로를 둘지는 측정 목적이 정한다.</p>

<p className="leading-7">지터가 생긴 실제 시각 목록은 위의 정확한 등간격 증명과 따로 분석해야 한다.</p></div><div className="prose prose-neutral max-w-none dark:prose-invert">
   <p className="leading-7">타이머 목표 10 ms와 실제 ADC 시작 시각 사이의 흔들림이 주기 지터다. 클록의 정확도, 다른 ISR 때문에 생기는 대기, ADC 준비 시간, 입력 회로의 아날로그 필터를 함께 확인해야 한다. 신호의 높은 주파수 성분을 제한할 수 없다면 샘플링 주파수도 다시 정해야 한다.</p>
   <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 10 ms 주기는 몇 Hz일까? (답: 9절) 70 Hz가 30 Hz와 같게 보이는 까닭도 설명해 보자. (답: 10·13절) 10.4 ms에 늦게 깨어나도 다음 목표는 언제일까? (답: 7·11절)</p>
   <p className="leading-7"><Link to="/electronics/embedded/interrupts-and-latency-budget#budget">앞 글의 1 ms 처리 마감</Link>과 이번 10 ms 샘플 간격은 서로 다른 제약이다. 다음 글에서는 센서 값을 I²C로 읽고 로그를 UART로 내보낼 때 버스마다 어떤 비용이 드는지 본다.</p>
  </div></section>
</div>;
}
