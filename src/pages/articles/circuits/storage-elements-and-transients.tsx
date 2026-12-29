import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import StorageTransientViz from "./storage-elements-and-transients/viz/StorageTransientViz";
import ChargingSlopeViz from "./storage-elements-and-transients/viz/ChargingSlopeViz";
import RemainingGapGridViz from "./storage-elements-and-transients/viz/RemainingGapGridViz";
import ResistanceDoubleViz from "./storage-elements-and-transients/viz/ResistanceDoubleViz";

import NumericPath from "../world-systems/NumericPath";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  EL_CAP_CAPACITOR_SHORT,
  EL_CAP_CASE_SHORT,
  EL_CAP_HANDOFF_SHORT,
  EL_CAP_INDUCTOR_SHORT,
  EL_CAP_OVERVIEW_SHORT,
} from "./storage-elements-and-transients/viz/sectionHeads.shorts";

export default function StorageElementsAndTransientsArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 켠 직후와 오래 뒤 사이</h2>
<ShortExplainer spec={EL_CAP_OVERVIEW_SHORT} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">5 V를 연결했는데도 출력은 곧바로 5 V가 되지 않고, 1 ms 뒤에 약 3.16 V, 3 ms 뒤에 약 4.75 V에 머문다(가정). 입력이 같은데 흐른 시간에 따라 답이 다른 까닭은 회로 안에 직전의 상태가 남기 때문이다.</p><p className="leading-7">그러니 최종값을 구해 처음부터 대입하면 중간 과정이 통째로 사라진다. 무엇이 저장돼 있는지부터 정하고, 들어오는 양이 그 상태를 얼마나 빨리 바꾸는지 계산해 보자. 끝에서는 저장 방식 하나만 바꿔, 저항을 똑같이 바꿨는데 결과가 왜 반대로 나오는지도 확인한다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 입력만으로는 모자란 상자</h2>
<NumericPath title="이전 상태에서 다음 순간으로" steps={[{"label": "주어진 것", "value": "전원·연결·처음 상태", "detail": "처음에 비어 있는지 이미 차 있는지 정한다."}, {"label": "저장하는 장치", "value": "들어오는 만큼 변화", "detail": "직전 상태가 다음 순간으로 이어진다."}, {"label": "관측할 것", "value": "시간에 따른 출력", "detail": "직후·1 ms·오래 뒤를 따로 읽는다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">같은 5 V를 걸더라도 5 V가 이미 남아 있던 장치와 0 V에서 시작하는 장치는 출발점이 다르다. 앞 글의 저항 회로는 입력만 알면 지금 출력이 정해졌는데, 여기에 과거를 담는 상태가 하나 붙은 셈이다.</p><p className="leading-7">그래서 이 상자는 시작 상태와 경과 시간을 빼놓고는 답을 낼 수 없다. 시작 상태를 0으로 고정하고 작은 회로 하나를 열어 보자.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 처음 0 V인 두 판에 5 V를 연결하면</h2>
<ShortExplainer spec={EL_CAP_CASE_SHORT} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">여기서부터 나오는 조건은 모두 <strong>가정</strong>이다. 5 V 전원 뒤에 1 kΩ 저항을 잇고, 그 뒤에 서로 닿지 않는 도체 판 두 장을 연결해 두 판 사이 전압을 출력으로 읽는다. 이 부품은 전압을 1 V 올리는 데 전하 1 µC가 필요하고 처음 전압은 0 V다.</p><p className="leading-7">스위치를 닫은 순간을 시각 0으로 둔다. 이때는 저항에 5 V가 고스란히 걸려 5 mA가 들어오지만, 출력이 올라갈수록 저항에 남는 전압 차이가 작아져 들어오는 속도도 느려진다. 1 ms 뒤 3.16 V라는 답은 이 변화까지 센 결과인 셈이다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 공급·통로·저장·관측, 네 자리</h2>
<NumericPath title="전류 하나가 저장 상태를 바꾼다" steps={[{"label": "공급", "value": "5 V 유지", "detail": "목표가 되는 양끝 차이다."}, {"label": "통로", "value": "1 kΩ", "detail": "5 V에서 지금 출력을 뺀 차이가 걸린다."}, {"label": "두 판에 저장", "value": "처음 0 V", "detail": "들어온 전하만큼 판 사이 차이가 커진다."}, {"label": "관측", "value": "두 판 사이 전압", "detail": "1 ms 뒤 값을 읽는다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">통로를 지난 전하가 그대로 판에 쌓이니, 통로의 흐름과 저장량의 변화는 한 사건을 두 쪽에서 본 것이다. 저장량이 늘면 출력이 오르고, 출력이 오르면 통로에 걸리는 차이가 줄면서 오르는 속도가 점점 느려진다.</p><p className="leading-7">그림의 화살표는 신호가 차례로 한 번씩 처리된다는 뜻이 아니다. 전류와 전압은 같은 순간에 서로를 만족해야 한다. 그렇다면 출력은 왜 5 V로 단번에 뛰지 못할까?</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 왜 시간이 드는가</h2>
<ChargingSlopeViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">0 V에서 5 V로 올리려면 전하 5 µC를 옮겨야 하고, 같은 양을 더 짧은 시간에 옮기려면 그만큼 큰 전류가 있어야 한다. 그런데 이 회로의 전류는 첫 순간이 5 mA로 가장 크고 뒤로 갈수록 작아지므로, 유한한 전하를 0초 만에 한꺼번에 옮길 길은 없다.</p><p className="leading-7">5 mA가 끝까지 유지된다고 치면 1 ms에 5 µC가 다 들어간다. 실제로는 채워지는 동안 전류가 줄어 1 ms에 5 V에 닿지 못하니, 이전 값과 남은 차이를 매 순간 함께 따져야 한다.</p><p className="leading-7">이제 저장 부품과 그 성질에 이름을 붙이고, 같은 1 ms를 식으로 구해 보자.</p></div>
</section>

<section id="capacitor" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 두 판의 이름, 축전기와 정전용량</h2>
<ShortExplainer spec={EL_CAP_CAPACITOR_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">서로 닿지 않는 두 도체 판에 전하를 모으면 판 사이에 전압이 생기는데, 이 부품이 <strong>축전기</strong>다. 저장 전하 q와 전압 v의 비례값을 <strong>정전용량 C</strong>라고 하며, 1 µF라면 전압을 1 V 올릴 때 전하 1 µC가 든다.</p>
          <p className="leading-7">전류는 초당 옮긴 전하이므로 i=C·dv/dt로 쓴다. 처음 0 V였던 전압을 한순간에 5 V로 올리려면 이 이상 모형에서는 무한히 큰 순간 전류가 있어야 한다. 전원과 저항이 유한하면 전압은 끊기지 않고 이어지며 변한다.</p>
          <p className="leading-7">5 V까지 채우면 5 µC가 남고 저장 에너지는 ½Cv²=12.5 µJ다. 전원을 끊어도 전하가 빠질 길이 없으면 전압은 한동안 남는다. 다만 실제 축전기는 누설이 있어 영원히 버티지는 못하며, 여기서는 이상적인 축전기로 시간 변화부터 계산한다.</p>
          <p className="leading-7"><em>다음 순간의 출발점은 축전기의 직전 전압이다.</em></p>
        </div>
</section>

<section id="trace" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 0 V에서 1 ms와 3 ms까지</h2>
<NumericPath title="충전 중의 전압과 전류 (가정)" steps={[{"label": "닫은 직후", "value": "0 V · 5 mA", "detail": "저항에 5 V가 남는다."}, {"label": "1 ms 뒤", "value": "3.16 V · 1.84 mA", "detail": "저항에 약 1.84 V가 남는다."}, {"label": "3 ms 뒤", "value": "4.75 V · 0.25 mA", "detail": "저항에 약 0.25 V가 남는다."}, {"label": "아주 오래 뒤", "value": "5 V에 접근 · 0 mA에 접근", "detail": "같은 상태를 향해 점점 느려진다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">네 칸의 숫자는 따로따로 고른 값이 아니다. 어느 순간이든 출력 v를 알면 전류가 (5−v)/1000 A로 정해지고, 그 전류가 다시 다음 순간의 출력을 얼마나 바꿀지 정한다. 이 계산을 시간 전체에 걸친 식 하나로 묶는 일은 다음 절에서 한다.</p><p className="leading-7">시간이 1 ms에서 3 ms로 세 배가 되어도 전압은 세 배가 되지 않는데, 남은 차이 자체가 줄어 오르는 폭도 작아지기 때문이다. 아래 그림에서 시각을 바꿔 가며 이 관계를 확인해 보자.</p></div><StorageTransientViz />
</section>

<section id="rc" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 원문의 변화식을 적분한 3.16 V와 1% 시간</h2>
<RemainingGapGridViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 6.002 Lecture 12의 6–7쪽에 실린 원문 식은 <code>RC·dvC/dt + vC = vI</code>로, 전류 (vI−vC)/R과 C·dvC/dt가 같다고 두면 나온다. 이 회로에는 vI=5 V, RC=0.001 s, vC(0)=0 V를 넣는다.</p><p className="leading-7">남은 차이를 u=5−vC로 두면 du/dt=−u/(RC)가 된다. 양변을 u로 나눠 0부터 t까지 적분하면 ln(u/5)=−t/(RC), 곧 u=5e^(−t/RC)이고, 출력은 5에서 이 남은 차이를 뺀 값이다. <a href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/84f4b553fc6a1ddd7007465041c4e213_6002_l12.pdf#page=6" target="_blank" rel="noopener noreferrer">원문 6–7쪽의 방정식과 10–11쪽의 해</a>에 같은 초기 조건을 넣은 계산이다.</p></div><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">스위치를 닫은 뒤 저항에 걸리는 전압은 전원 5 V에서 축전기 전압 v를 뺀 값이라, 저항 전류는 (5−v)/1 kΩ이다. 이 전류가 축전기를 채우므로 C·dv/dt와도 같다.</p>
          <p className="leading-7">처음에는 v=0이라 5 mA가 흐르고, v가 커질수록 남은 전압 차이와 전류가 함께 줄어든다. 전류가 줄면 전압이 오르는 속도도 느려져 마지막 값 5 V에는 점점 가까워질 뿐이다.</p>
          <p className="leading-7">1 kΩ×1 µF=1 ms를 <strong>시간 상수 τ</strong>라고 한다. 1 ms 뒤 남은 차이는 처음 5 V의 e<sup>−1</sup>, 약 36.8%이므로 도착한 전압은 5×(1−e<sup>−1</sup>)≈3.16 V, 저항 전류는 약 1.84 mA다.</p>
          <p className="leading-7">3 ms 뒤에는 약 4.75 V까지 오르고 약 0.25 mA가 남는다. ‘3τ면 완전히 충전된다’는 말은 틀렸다. 아직 약 5%가 남아 있다.</p>
          <p className="leading-7"><em>시간 상수 하나가 지난 때는 변화가 끝나는 시각이 아니라 남은 차이가 약 36.8%로 줄어드는 시각이다.</em></p>
        </div>

        <ExplainedFormula
          question="처음 0 V인 1 µF는 1 ms 뒤 몇 V까지 올라갈까?"
          idea="남은 전압 차이가 지금 차이에 비례해 줄어드니, 5 V를 향하는 지수 응답이 된다."
          formula={String.raw`v_C(t)=V_s\left(1-e^{-t/(RC)}\right)`}
          annotatedFormula={String.raw`\underbrace{v_C(t)}_{\text{축전기 전압}}=V_s\left(1-e^{-t/(RC)}\right)`}
          operations={[
            { expression: String.raw`\tau=RC=1\,\mathrm{ms}`, annotation: "1 kΩ×1 µF다." },
            { expression: String.raw`v_C(\tau)\approx3.16\,\mathrm V`, annotation: "5 V의 약 63.2%다." },
            { expression: String.raw`i(\tau)\approx1.84\,\mathrm{mA}`, annotation: "남은 1.84 V를 1 kΩ으로 나눈다." },
          ]}
          terms={[
            { symbol: "v_C", name: "축전기 전압", description: "스위치를 닫은 뒤 두 판 사이에 쌓이는 전압" },
            { symbol: "R,C", name: "저항과 정전용량", description: "이 사례에서는 각각 1 kΩ과 1 µF다." },
            { symbol: "V_s", name: "전원 전압", description: "스위치를 닫으면 걸리는 5 V(가정)" },
            { symbol: "t", name: "닫은 뒤 시간", description: "스위치를 닫은 순간이 0이다." },
          ]}
          assumptions={["처음 축전기 전압은 0 V이고 전원은 이상적인 5 V 계단이다.", "저항·정전용량은 일정하며 배선 지연과 축전기 누설은 무시한다."]}
          interpretation="1 ms는 충전이 끝나는 시각이 아니다. 이때 전압은 약 3.16 V이고 남은 차이는 1.84 V다."
        />
        <CitationBlock source="MIT OpenCourseWare 6.002, Lecture 12, ‘Capacitors and First-Order Systems’ (Fall 2000 자료), 4–5·10–11쪽" citeKey={1} href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/84f4b553fc6a1ddd7007465041c4e213_6002_l12.pdf">
          원본 강의안 4–5쪽의 q=Cv·i=C dv/dt·저장 에너지와 10–11쪽의 RC 시간 상수·초기 조건을 확인했다. 이 글의 5 V·1 kΩ·1 µF는 강의안의 실험값이 아니라 같은 원리를 따라 계산하려고 둔 가정이다.
        </CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">최종값의 1% 안에 든다는 것은 남은 비율 e^(−t/τ)가 0.01 이하라는 말이다. 로그를 취하면 t≥τ ln100≈4.605τ가 되니, 이 회로에서는 약 4.605 ms부터 4.95 V 이상이다. 3τ에서 약 5%가 남는다는 앞의 설명과도 맞는다.</p></div>
</section>

<section id="inductor" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 저장 방식을 바꾸면 이어지는 변수도 바뀐다</h2>
<ShortExplainer spec={EL_CAP_INDUCTOR_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">이번에는 5 V 전원과 1 kΩ에 감은 선 하나를 직렬로 놓는다. 전류가 지나면 자기장이 생기고 거기에 에너지가 쌓이는데, 이 부품이 <strong>인덕터</strong>이고 자기장과 전류를 잇는 값이 <strong>인덕턴스 L</strong>이다.</p>
          <p className="leading-7">전류를 바꾸려면 양끝에 v<sub>L</sub>=L·di/dt만큼의 전압이 필요하다. 유한한 5 V로는 전류를 0에서 5 mA까지 한순간에 뛰게 할 수 없으므로, 전류는 처음 값 0에서 끊기지 않고 늘어난다.</p>
          <p className="leading-7">가정한 L=1 H, R=1 kΩ이면 L/R=1 ms다. 처음에는 전류가 0이라 저항의 전압 강하도 0이고 5 V 전부가 인덕터에 걸린다. 시간이 지나 전류가 커질수록 저항 강하는 늘고, 인덕터를 바꾸는 전압은 그만큼 줄어드는 셈.</p>
          <p className="leading-7">1 ms 뒤 전류는 최종 5 mA의 약 63.2%인 3.16 mA다. 오래 지나면 전류 5 mA, 이상 인덕터 양끝 전압 0 V가 되고 자기장에 저장된 에너지는 ½Li²=12.5 µJ다.</p>
          <p className="leading-7"><em>스위치를 닫은 직후에도 이어지는 상태가 축전기는 전압이고 인덕터는 전류다.</em></p>
        </div>
        <ExplainedFormula
          question="같은 5 V·1 kΩ에 1 H를 이으면 1 ms 뒤 전류는 얼마일까?"
          idea="전원 5 V가 저항 강하 Ri와 인덕터 변화 전압 L·di/dt로 나뉜다."
          formula={String.raw`i_L(t)=\frac{V_s}{R}\left(1-e^{-Rt/L}\right)`}
          annotatedFormula={String.raw`\underbrace{i_L(t)}_{\text{인덕터 전류}}=\frac{V_s}{R}\left(1-e^{-Rt/L}\right)`}
          operations={[
            { expression: String.raw`\tau_L=L/R=1\,\mathrm{ms}`, annotation: "1 H÷1 kΩ이다." },
            { expression: String.raw`i_L(\tau_L)\approx3.16\,\mathrm{mA}`, annotation: "최종 5 mA의 약 63.2%다." },
            { expression: String.raw`E_L(\infty)=12.5\,\mathrm{\mu J}`, annotation: "½×1 H×(5 mA)²이다." },
          ]}
          terms={[
            { symbol: "i_L", name: "인덕터 전류", description: "감은 선을 지나며 자기장을 만드는 전류" },
            { symbol: "L", name: "인덕턴스", description: "가정한 값 1 H. 전류를 바꾸는 데 필요한 전압을 정한다." },
            { symbol: "R", name: "직렬 저항", description: "가정한 값 1 kΩ. 최종 전류는 5 V/R이다." },
            { symbol: "V_s", name: "전원 전압", description: "스위치를 닫으면 걸리는 5 V(가정)" },
          ]}
          assumptions={["처음 인덕터 전류는 0이고, 이상적인 5 V 계단·1 H·1 kΩ을 둔다.", "감은 선 자체의 저항·포화·기생 용량은 뺀다."]}
          interpretation="1 ms 뒤 전류는 약 3.16 mA다. 축전기 전압처럼 63.2%가 나오지만 여기서 이어지는 물리량은 전류다."
        />
        <CitationBlock source="MIT OpenCourseWare 8.02, Chapter 11, ‘Inductance’ (Spring 2007), 10·17–19쪽" citeKey={2} href="https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2007/f5c35823a7faac0d893754ab42804e7e_chap11inductance.pdf">
          공식 강의 자료 10쪽 식 (11.3.4)의 자기장 저장 에너지 ½Li², 17–18쪽의 RL 상승식과 τ=L/R, 19쪽의 저항 열과 저장 에너지 장부를 확인했다. 강의 자료의 회로 수치와 본문의 가상 사례(1 H·1 kΩ·5 V)는 별개다.
        </CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT 8.02 자료의 식 (11.4.7)은 <code>I(t)=(ε/R)(1−e^(−t/τ))</code>이고, 식 (11.4.8)은 τ=L/R이다. ε에 5 V, R에 1000 Ω, L에 1 H, t에 0.001 s를 넣으면 (5 mA)(1−e^−1)=3.16 mA가 나온다. 앞 절의 3.16 V와 숫자 모양은 같지만 여기서 이어지는 상태와 출력의 단위는 전류다.</p><p className="leading-7">유도도 남은 차이를 쓰면 똑같이 된다. 최종 전류 5 mA에서 지금 전류를 뺀 값을 u로 두면 du/dt=−(R/L)u이고, 그 해 u=(5 mA)e^(−Rt/L)를 최종값에서 빼면 원문 식이 된다. 이 과정에서 시간 상수가 RC 대신 L/R로 바뀐다.</p></div>
</section>

<section id="boundary" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 저항을 늘리면 두 시간이 왜 반대로 갈까</h2>
<ResistanceDoubleViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">두 회로의 1 ms는 일부러 같게 고른 가정이다. 저장 부품은 그대로 두고 저항만 2 kΩ으로 늘리면, 전하가 들어오는 길이 더 막히는 축전기 회로는 τ=RC가 2 ms로 길어진다.</p>
          <p className="leading-7">인덕터 회로의 τ=L/R은 거꾸로 0.5 ms로 짧아지는데, 이 회로는 저항이 클수록 최종 전류도 5 V/2 kΩ=2.5 mA로 작아진다. ‘저항이 늘었다’는 말은 같아도 무엇을 저장하고 어떤 상태를 보느냐에 따라 시간이 가는 방향이 다르다.</p>
          <p className="leading-7">실제 축전기에는 누설과 직렬 저항이, 인덕터에는 권선 저항과 코어 포화가 있다. 스위치를 아주 빠르게 바꾸거나 배선이 길면 기생 성분도 드러난다.</p>
          <p className="leading-7">여기 쓴 지수식은 저장 부품 하나에 일정한 저항과 전원을 둔 1차 회로에서 나온 값이다. 저장 요소가 둘이면 서로 에너지를 주고받으며 흔들리기도 해서 지수 하나로는 모자란다.</p>
          <p className="leading-7"><em>시간 상수는 부품 이름에 붙은 속성이 아니라, 저장된 상태가 빠져나가거나 채워지는 회로 경로 전체가 정하는 값이다.</em></p>
        </div>
</section>

<section id="handoff" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 식 없이 먼저 예측해 보기</h2>
<ShortExplainer spec={EL_CAP_HANDOFF_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7"><Link to="/electronics/circuits/resistance-and-power-dissipation#heat">앞 글의 저항 열</Link>은 이번에도 에너지가 빠져나가는 길이었다. 스위치를 한 번 닫는 대신 입력을 계속 흔들면 저장 부품의 전압·전류는 얼마나 늦고 얼마나 작아질까? 다음 글은 그 반복 응답을 주파수와 임피던스로 나타낸다.</p>
          <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 축전기의 1 ms 뒤 전압은 왜 최종값의 63.2%일까? (답: 8절) 인덕터가 스위치 직후에 이어 가는 것은 전압과 전류 중 어느 쪽일까? (답: 9절) 저항을 두 배로 하면 두 회로의 시간 상수는 각각 어떻게 될까? (답: 10절)</p>
        </div>
</section>
</div>;
}
