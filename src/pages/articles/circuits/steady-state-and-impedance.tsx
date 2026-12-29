import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ImpedanceViz from "./steady-state-and-impedance/viz/ImpedanceViz";
import PartsSumViz from "./steady-state-and-impedance/viz/PartsSumViz";
import PhasorViz from "./steady-state-and-impedance/viz/PhasorViz";

import ShortExplainer from "@/components/viz/ShortExplainer";

import NumericPath from "../world-systems/NumericPath";
import {
  SSI_CASE,
  SSI_COMPLEX,
  SSI_HANDOFF,
  SSI_LIMITS,
  SSI_OVERVIEW,
  SSI_TRACE,
  SSI_WAVE,
  SSI_WHY,
} from "./steady-state-and-impedance/viz/section-flows.shorts";

export default function SteadyStateAndImpedanceArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 흔들리는 출력은 크기와 늦는 정도로 본다</h2>
<ShortExplainer spec={SSI_OVERVIEW} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">같은 부품에 최대 5 V로 오르내리는 입력을 걸어도 출력이 언제나 5 V까지 따라오지는 않는다. 초당 약 159번 흔들면 약 3.54 V까지만 올라오고, 가장 높은 곳에 도착하는 시각도 약 0.785 ms 늦다(가정). 크기만 재서는 이 시차를 놓친다.</p><p className="leading-7">그래서 반복이 안정된 뒤의 파형을 크기와 상대적인 시각, 두 숫자로 묶는다. 반복 속도가 같은 부품끼리는 이 두 숫자를 계산하는 방식 그대로 전압을 나눌 수 있는데, 마지막에는 실제 시간 파형으로 돌아와 처음의 3.54 V와 지연을 확인한다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 켠 직후가 지나간 뒤의 상자</h2>
<NumericPath title="같은 반복 속도의 입력과 출력 비교" steps={[{"label": "입력", "value": "크기 5 V · 일정한 반복", "detail": "최댓값과 한 번 왕복하는 시간이 주어진다."}, {"label": "회로", "value": "처음 흔들림은 충분히 기다림", "detail": "같은 입력을 계속 유지한다."}, {"label": "출력", "value": "크기와 도착 시각", "detail": "입력과 얼마나 다르고 늦는지 읽는다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">지금의 상자가 받는 것은 일정한 간격으로 계속 반복되는 입력이다. 처음 연결한 순간에는 내부에 남아 있던 전압도 출력에 끼어들기 때문에, 그 영향이 충분히 줄어든 뒤에야 반복되는 부분만 두 숫자로 요약할 수 있다.</p><p className="leading-7">출력이 늦다는 말은 아무 전압도 안 나오다가 한참 뒤에 켜진다는 뜻이 아니다. 계속 움직이는 파형의 봉우리가 입력의 봉우리보다 뒤에 온다는 뜻인데, 어떤 두 지점을 비교하는지는 작은 회로에서 정한다.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 1 ms에 반응하던 회로를 계속 흔들면</h2>
<ShortExplainer spec={SSI_CASE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">부품은 <strong>가정한</strong> 저항 1 kΩ과 축전기 1 µF다. 저항을 먼저 지나 축전기로 이어지며 출력은 축전기의 두 단자 사이에서 읽는다. 앞 글에서 한 번 켰을 때 변화의 기준 시간이 1 ms였던 바로 그 연결이다.</p><p className="leading-7">입력은 0 V를 중심으로 −5 V에서 +5 V까지 매끈하게 오르내린다. 이 글의 5 V는 <strong>최대 진폭</strong>이지 실효값이 아니며, 한 번 왕복하는 시간은 약 6.28 ms로 잡아 보자. 답부터 말하면 출력 최대 진폭은 약 3.54 V이고, 입력보다 1/8주기 늦게 따라온다.</p><p className="leading-7">회로와 출력 위치는 그대로 두고 반복 속도만 바꾸면, 열 배 느릴 때 약 4.98 V, 열 배 빠를 때 약 0.50 V가 된다. 같은 부품인데 왜 결과가 이렇게 갈리는지 계산해 보자.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 같은 전류, 다른 순간에 커지는 두 전압</h2>
<NumericPath title="두 부품 중 저장하는 쪽의 차이 읽기" steps={[{"label": "입력 양끝", "value": "최대 5 V", "detail": "한 주기는 약 6.28 ms다."}, {"label": "저항", "value": "현재 전류에 비례", "detail": "같은 순간의 흐름을 바로 반영한다."}, {"label": "축전기", "value": "쌓인 전하를 반영", "detail": "전하가 들어온 이력이 전압에 남는다."}, {"label": "출력 읽기", "value": "축전기 양끝", "detail": "크기와 봉우리 시각을 비교한다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">두 부품은 한 길에 놓여 같은 전류가 흐른다. 그런데 저항의 전압은 그 순간의 전류에 비례하고 축전기의 전압은 들어온 전하가 쌓인 상태를 따르므로, 전류가 가장 클 때 축전기 전압도 가장 크다고 둘 수 없다.</p></div><PartsSumViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">순간 전압의 합은 언제나 입력과 맞아야 한다. 다만 두 부품이 각자 가장 커지는 순간은 다를 수 있어서 각 부품의 최대 진폭을 그대로 더하면 입력의 최대 진폭과 어긋나니, 늦고 빠른 정도를 같이 보관해야 한다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 5 V를 크기만으로 나누면 왜 틀릴까</h2>
<ShortExplainer spec={SSI_WHY} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">한 주파수에서 두 부품의 전압과 전류 비가 크기로는 모두 1000 Ω이더라도, 둘을 실수 1000+1000으로 더해서는 안 된다. 두 전압이 함께 가장 커지지 않기 때문인데, 이렇게 잘못 더하면 전류가 2.5 mA로 나오지만 올바른 값은 약 3.54 mA다.</p><p className="leading-7">매 순간의 파형을 일일이 계산하면 시차는 보존된다. 반복이 일정하다면 크기와 각도를 한 묶음으로 계산해도 같은 정보가 남는다. 여기서 각도란 한 왕복을 360°로 적은 시각 표현이어서, 45°가 늦다면 1/8주기 늦는 셈이다.</p><p className="leading-7">이 표현을 쓰면 전압을 더할 때 방향까지 함께 더하게 된다. 먼저 반복 속도·크기·정상 상태에 이름을 붙이고 나서 같은 파형을 따라가 보자.</p></div>
</section>

<section id="wave" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 반복 속도와 진폭, 정상 상태</h2>
<ShortExplainer spec={SSI_WAVE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">입력이 5 cos(ωt) V라면 ω는 1초 동안 흔들리는 각도, 곧 <strong>각주파수</strong>이고 단위는 rad/s다. ω=1000 rad/s는 ω/(2π)≈159 Hz이며 한 왕복에 약 6.28 ms가 걸린다. 출력 3.54 V는 순간 전압이 아니라 위아래로 흔들리는 <strong>최대 진폭</strong>이고, 출력이 45° 늦으면 한 주기의 45/360=1/8, 약 0.785 ms 늦는다.</p>
          <p className="leading-7">스위치를 막 켰을 때 남아 있던 초기 전압의 영향은 앞 글의 RC=1 ms에 따라 줄어든다. 그 자연스러운 과도 응답이 충분히 사라진 뒤 입력과 같은 빈도로 계속 흔들리는 부분을 <strong>정현파 정상 상태</strong>라고 부른다. 지금부터의 진폭·각도 식은 이 상태만 다루며, 켠 직후의 전체 파형을 이 숫자 하나로 대신하지는 않는다.</p>
          <p className="leading-7"><em>반복 입력의 결과를 알려면 ‘얼마나 큰가’와 ‘얼마나 늦는가’ 두 숫자가 필요하다.</em></p>
        </div>
</section>

<section id="trace" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 입력의 봉우리에서 출력의 봉우리까지</h2>
<ShortExplainer spec={SSI_TRACE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">입력을 5 cos(1000t) V로 쓰고 안정된 반복 부분만 본다. t=0에서 입력은 +5 V로 가장 큰데, 출력은 3.54 cos(1000t−π/4) V이므로 그 순간에는 약 2.50 V다. 출력의 3.54 V는 모든 순간의 값이 아니라 나중에 도달할 최댓값이다.</p><p className="leading-7">약 0.785 ms가 흐르면 출력 괄호 속 각도가 0이 되어 출력이 약 3.54 V로 가장 커지고, 그때 입력은 약 3.54 V다. 두 값이 가장 커지는 순간이 어긋난다는 것을 한 파형에서 확인한 셈이다.</p><p className="leading-7">입력의 다음 봉우리는 약 6.28 ms 뒤에 온다. 출력도 주기가 같아서 매번 1/8주기 뒤를 따르는데, 크기는 왜 3.54가 되고 각도는 왜 −45°가 될까? 부품 식을 열어 보자.</p></div>
</section>

<section id="complex" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 원문에서 미분은 크기와 각도의 곱셈이 된다</h2>
<ShortExplainer spec={SSI_COMPLEX} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 6.002 Lecture 17의 6쪽은 <code>iC=C·dvC/dt</code>에 반복 입력을 넣어 <code>VC=IC/(jωC)</code>로 옮긴다. 원래 시간 파형의 미분 관계가 같은 주파수의 복소 진폭 사이 나눗셈으로 바뀐 것인데, 아래에서 ω=1000 rad/s, C=1 µF를 실제로 넣는다.</p></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">축전기에는 전압이 바뀌는 빠르기에 따라 i=C·dv/dt의 전류가 흐른다. 코사인을 미분하면 크기에 ω가 곱해지고 각도는 90° 앞으로 움직이므로, 크기와 각도를 한 쌍으로 계산하려고 <strong>복소수</strong>의 j를 쓴다. j를 곱하면 평면에서 90° 앞선 방향이 되고 j²=−1이다. 실제 전압과 전류가 허수라는 뜻은 아니어서, 계산이 끝나면 다시 실수 파형을 읽는다.</p>
          <p className="leading-7">전압 진폭을 전류 진폭으로 나눈 값에 각도 차이까지 담은 것이 <strong>임피던스 Z</strong>다. 저항은 Z<sub>R</sub>=R로 크기만 있고, 축전기는 Z<sub>C</sub>=1/(jωC), 인덕터는 Z<sub>L</sub>=jωL이다. ω=1000 rad/s, C=1 µF이면 축전기는 −j1000 Ω이고 같은 ω에서 L=1 H인 인덕터는 +j1000 Ω이어서, 크기는 같아도 각도 방향이 반대다. 앞 글에서 하나는 전압을, 다른 하나는 전류를 이어 갔던 차이가 여기서도 드러난다.</p>
          <p className="leading-7"><em>임피던스는 반복 입력에서 ‘전압÷전류’를 크기와 위상까지 담아 적은 계산 값이다.</em></p>
        </div>
        <ExplainedFormula
          question="초당 1000 rad로 흔들 때 1 µF의 임피던스는 얼마일까?"
          idea="i=C dv/dt의 정현파 미분을 jω 곱셈으로 바꾼 뒤 전압 진폭을 전류 진폭으로 나눈다."
          formula={String.raw`Z_C=\frac{1}{j\omega C}`}
          annotatedFormula={String.raw`\underbrace{Z_C}_{\text{축전기 임피던스}}=\frac{1}{j\omega C}`}
          operations={[
            { expression: String.raw`\omega C=10^{-3}\,\mathrm{S}`, annotation: "1000 rad/s×1 µF이며 단위는 1/Ω다." },
            { expression: String.raw`Z_C=-j1000\,\Omega`, annotation: "1/j=−j이므로 각도는 −90°다." },
            { expression: String.raw`Z_L=j1000\,\Omega`, annotation: "같은 속도에서 가정한 1 H는 각도가 반대다." },
          ]}
          terms={[
            { symbol: "Z_C", name: "축전기 임피던스", description: "반복 입력의 전압·전류 크기 비와 각도 차이를 Ω로 나타낸다." },
            { symbol: "j", name: "허수 단위", description: "j²=−1이며 곱하면 위상을 90° 앞당기는 계산 표시다." },
            { symbol: String.raw`\omega`, name: "각주파수", description: "가정한 1000 rad/s다." },
          ]}
          assumptions={["전압·전류가 같은 한 주파수의 정현파 정상 상태에 있다.", "C와 L은 일정한 이상 소자이고 시작 직후의 과도 응답은 사라졌다."]}
          interpretation="축전기의 −j1000 Ω은 1000 Ω이라는 크기와 −90°라는 전압·전류 각도 차이를 함께 뜻한다."
        />
        <CitationBlock source="MIT OpenCourseWare 6.002, Lecture 17, ‘The Impedance Model’ (Fall 2000 자료), 5–7쪽" citeKey={1} href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/66adf4d4611a57b949efa1b00a842a46_6002_l17.pdf">공식 강의안 5–7쪽은 정현파 정상 상태에서 저항 R, 축전기 1/(jωC), 인덕터 jωL을 전압·전류의 복소 진폭 관계로 묶는다. −j1000 Ω과 +j1000 Ω은 강의안의 실측이 아니라 본문의 가정값을 대입한 결과다.</CitationBlock>
</section>

<section id="divider" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 원문의 전압 분배에 같은 두 부품 넣기</h2>
<PhasorViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">원문 8쪽의 분배식은 <code>VC=Vi·ZC/(ZR+ZC)</code>다. 두 부품에 같은 전류가 흐르니 전체 전압에 출력 부품의 몫을 곱하면 되고, 분자와 분모에 jωC를 곱하면 분자는 1, 분모는 1+jωRC가 되어 앞서 예고한 출력식이 나온다.</p></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">저항 1 kΩ과 축전기 −j1000 Ω을 직렬로 놓았으니 전체는 1000−j1000 Ω이고, 복소평면에서 그 길이는 √(1000²+1000²)≈1414 Ω이다. 입력 최대 진폭 5 V를 나누면 전류 최대 진폭은 약 3.54 mA다. 이 전류에 −j1000 Ω을 곱한 것이 축전기 양단의 출력이라 최대 진폭은 3.54 V가 된다. 저항과 축전기를 따로따로 실수 1000 Ω으로 취급하면 각도를 놓친다.</p>
          <p className="leading-7">더 짧게는 축전기 몫 Z<sub>C</sub>/(R+Z<sub>C</sub>)=1/(1+jωRC)을 입력에 곱하면 된다. ωRC=1일 때 분모 1+j는 크기가 √2, 각도가 +45°이므로 출력÷입력의 크기는 1/√2≈0.707, 출력 각도는 −45°다. 5 V×0.707≈3.54 V로 앞 계산과 맞는다.</p>
          <p className="leading-7"><em>실수 저항 분배를 복소수로 옮기면 크기와 지연을 한 계산에서 얻는다.</em></p>
        </div>
        <ImpedanceViz />
        <ExplainedFormula
          question="ωRC=1에서 축전기 출력은 입력의 몇 배이고 얼마나 늦을까?"
          idea="두 직렬 임피던스 중 출력에 걸린 축전기의 몫을 구해 복소수의 길이·각도를 읽는다."
          formula={String.raw`H(j\omega)=\frac{1}{1+j\omega RC}`}
          annotatedFormula={String.raw`\underbrace{H(j\omega)}_{\text{출력÷입력}}=\frac{1}{1+j\omega RC}`}
          operations={[
            { expression: String.raw`\omega RC=1`, annotation: "1000 rad/s×1 kΩ×1 µF다." },
            { expression: String.raw`|H|=1/\sqrt2\approx0.707`, annotation: "5 V 최대 진폭이 약 3.54 V가 된다." },
            { expression: String.raw`\angle H=-45^\circ`, annotation: "출력은 입력보다 한 주기의 1/8만큼 늦다." },
          ]}
          terms={[
            { symbol: "H", name: "복소 진폭 비", description: "축전기 출력의 진폭과 위상을 입력에 대한 비로 담는다." },
            { symbol: "R,C", name: "저항·정전용량", description: "가정한 1 kΩ과 1 µF다." },
          ]}
          assumptions={["출력은 축전기 양단에서 읽고, 5 V는 RMS가 아닌 최대 진폭이다.", "정현파 정상 상태이며 선형·집중 소자 회로를 둔다."]}
          interpretation="초당 약 159번 반복하면 출력 최대 진폭은 약 3.54 V, 위상은 −45°다."
        />
        <CitationBlock source="MIT OpenCourseWare 6.002, Lecture 17, ‘The Impedance Model’ (Fall 2000 자료), 4·8쪽" citeKey={2} href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/66adf4d4611a57b949efa1b00a842a46_6002_l17.pdf">원본 4쪽은 RC의 1/(1+jωRC) 진폭·위상 표현을, 8쪽은 축전기 임피던스를 쓴 전압 분배를 제시한다. 0.707과 −45°는 같은 식에 1 kΩ·1 µF·1000 rad/s를 넣어 여기서 계산한 값이다.</CitationBlock>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 한 주파수로 요약할 수 있는 범위</h2>
<ShortExplainer spec={SSI_LIMITS} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">ω=100 rad/s라면 ωRC=0.1이라 축전기 출력은 입력의 약 0.995배인 4.98 V, 위상은 약 −5.7°로 입력과 거의 겹친다. ω=10000 rad/s라면 비가 약 0.0995여서 출력은 약 0.50 V, 위상은 약 −84.3°다. 반복이 느리면 축전기가 거의 따라오지만 빠르면 전하를 채우기도 전에 방향이 바뀌어 출력이 작아지는데, 이 관계를 여러 속도에 걸쳐 그리는 것이 다음 글의 주제다.</p>
          <p className="leading-7">임피던스 계산이 깔끔한 것은 선형 소자에 한 주파수의 정현파를 가하고 과도 응답이 사라졌을 때다. 한 번의 스위치, 급격한 펄스, 포화되는 인덕터, 전압에 따라 값이 바뀌는 축전기라면 주파수 하나만으로는 전체 파형을 정할 수 없다. 펄스도 여러 정현파 성분으로 나눠 성분마다 계산할 수는 있지만, 시작 상태와 실제 소자의 한계를 함께 봐야 한다.</p>
          <p className="leading-7"><em>복소수는 실제 파형을 바꾸지 않으며, 반복 응답의 크기와 시간을 한 쌍으로 계산해 주는 표현이다.</em></p>
        </div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이상 모델에서 ω가 0에 가까워지면 축전기 임피던스의 크기는 매우 커져서, 출력은 입력에 가까워지지만 전류는 0에 가까워진다. 반대로 ω가 매우 커지면 축전기 출력은 0에 가까워지고 전류 최대 진폭은 입력 최대 진폭을 R로 나눈 5 mA에 가까워진다. 그렇다고 높은 주파수의 실제 부품에서 기생 성분을 무시해도 되는 것은 아닌데, 여기서 본 것은 이상 부품의 식이기 때문이다.</p></div>
</section>

<section id="handoff" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 속도를 바꾸면 어떻게 될지 먼저 맞혀 보자</h2>
<ShortExplainer spec={SSI_HANDOFF} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7"><Link to="/electronics/circuits/storage-elements-and-transients#rc">앞 글의 1 ms 충전 시간</Link>은 이번에 본 ωRC=1의 경계 속도로 이어진다. 다음 글은 반복 속도를 넓게 바꾸며 출력 진폭과 위상을 그려서, 어느 신호를 남길지 읽는 방법을 설명한다.</p>
          <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> −j1000 Ω에서 j가 뜻하는 것은 무엇일까? (답: 8절) 5 V 최대 진폭을 넣은 출력은 왜 약 3.54 V일까? (답: 9절) 스위치를 막 켠 순간에도 같은 3.54 V가 보장될까? (답: 6·10절)</p>
        </div>
</section>
</div>;
}
