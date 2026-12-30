import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import BodeViz from "./frequency-shaping-and-bode/viz/BodeViz";
import LogAxisViz from "./frequency-shaping-and-bode/viz/LogAxisViz";
import WaveLagViz from "./frequency-shaping-and-bode/viz/WaveLagViz";
import SlopeViz from "./frequency-shaping-and-bode/viz/SlopeViz";
import OutputSwapViz from "./frequency-shaping-and-bode/viz/OutputSwapViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BODE_OVERVIEW_SPEC } from "./frequency-shaping-and-bode/viz/overview.shorts";
import { BODE_CASE_SPEC } from "./frequency-shaping-and-bode/viz/case.shorts";
import { BODE_NAMES_SPEC } from "./frequency-shaping-and-bode/viz/names.shorts";
import { BODE_CORNER_SPEC } from "./frequency-shaping-and-bode/viz/corner.shorts";
import { BODE_DB_SPEC } from "./frequency-shaping-and-bode/viz/db.shorts";
import { BODE_LIMITS_SPEC } from "./frequency-shaping-and-bode/viz/limits.shorts";

import NumericPath from "../world-systems/NumericPath";

export default function FrequencyShapingAndBodeArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 느리게 흔들 때와 빠르게 흔들 때</h2>
<ShortExplainer spec={BODE_OVERVIEW_SPEC} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">같은 5 V 크기의 반복 입력을 넣는데, 초당 약 16번 오르내리면 출력이 약 4.98 V이고 약 1590번 오르내리면 약 0.50 V밖에 안 된다(가정). 느린 변화는 크게 남기고 빠른 변화는 작게 남기는 회로인 셈이다.</p><p className="leading-7">앞 글에서 한 속도의 답을 구했으니, 이번에는 다른 반복 속도에서도 계산해 이어 붙인다. 출력의 크기와 늦는 정도를 나란히 그려 놓으면 어느 범위를 남길 수 있는지가 읽히고, 그 그림의 경계와 기울기가 어디서 나오는지도 같은 숫자로 확인할 수 있다.</p></div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 상자 앞뒤에서 재는 비</h2>
<NumericPath title="속도마다 같은 실험을 되풀이한다" steps={[{"label": "입력", "value": "최대 크기 5 V 고정", "detail": "반복 속도만 바꾼다."}, {"label": "회로", "value": "부품과 출력점 고정", "detail": "충분히 반복한 상태끼리 비교한다."}, {"label": "출력", "value": "입력에 대한 크기 비", "detail": "봉우리의 시차도 함께 적는다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">이 상자를 견줄 때는 출력값만 보아서는 모자란다. 입력이 5 V일 때 나온 0.50 V와 입력이 0.5 V일 때 나온 0.50 V는 줄어든 정도가 전혀 다르기 때문이다. 그래서 같은 방식으로 잰 출력을 입력으로 나눈 비를 쓴다.</p><p className="leading-7">주파수를 바꿀 때마다 출력은 같은 위치에서 읽어야 한다. 다른 부품의 양끝을 읽으면 같은 회로인데도 관측 결과가 달라진다. 그러니 연결 하나와 세 속도를 먼저 못 박아 두자.</p></div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 같은 부품, 세 가지 반복 속도</h2>
<ShortExplainer spec={BODE_CASE_SPEC} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">가정한 연결은 입력이 저항 1 kΩ을 먼저 지나고, 그 뒤에서 축전기 1 µF가 접지로 이어지는 회로다. 출력은 축전기 양끝에서 읽으며, 거기서 따로 전류를 끌어가는 장치는 없다고 둔다. 입력 5 V는 실효값이 아니라 최대 진폭이다.</p><p className="leading-7">견줄 속도는 약 15.915 Hz, 159.15 Hz, 1591.5 Hz로, 차례로 열 배씩 빨라진다. 출력 최대 진폭은 각각 약 4.98 V, 3.54 V, 0.50 V다. 가운데 어디에서도 출력이 갑자기 끊기지는 않는다.</p><p className="leading-7">먼저 이 세 숫자가 이어지는 곡선을 그리고, 그다음에 곡선에 붙는 이름과 눈금을 읽은 뒤 오른쪽 기울기가 어느 범위에서 맞는지 확인한다.</p></div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 출력점은 그대로, 속도만 바꾼다</h2>
<NumericPath title="같은 연결에서 세 번 읽기" steps={[{"label": "느리게", "value": "15.915 Hz → 4.98 V", "detail": "입력을 거의 따라온다."}, {"label": "가운데", "value": "159.15 Hz → 3.54 V", "detail": "출력은 입력의 약 0.707배다."}, {"label": "빠르게", "value": "1591.5 Hz → 0.50 V", "detail": "출력은 입력의 약 0.0995배다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">입력이 느리게 오르내리면 전하를 채우고 뺄 시간이 넉넉해서 축전기 전압이 입력을 거의 따라간다. 방향을 빠르게 바꾸면 다 채우기도 전에 다시 빼야 하니 변화 폭이 작아질 수밖에 없다.</p><p className="leading-7">이 그림에 서로 다른 필터 세 개가 있는 것은 아니다. 한 회로에 입력 속도만 하나씩 바꿔 넣은 관측 세 건이며, 입력과 출력의 최대 크기를 견준다는 조건도 세 경우가 똑같다.</p></div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 열 배 간격을 왜 같은 거리로 그릴까</h2>
<LogAxisViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">15.915에서 159.15로 가는 것도, 159.15에서 1591.5로 가는 것도 똑같이 열 배 증가다. 그런데 Hz 차이대로 가로 거리를 잡으면 두 번째 구간이 열 배 길어져 느린 쪽 변화가 좁은 곳에 몰린다. 여러 속도 범위를 한눈에 읽으려면 어떻게 해야 할까? 같은 배수를 같은 거리에 놓으면 된다.</p><p className="leading-7">출력 비도 1, 0.1, 0.01처럼 넓게 벌어질 수 있다. 같은 배율만큼 줄면 같은 세로 간격이 되도록 놓으면 작은 값의 변화까지 보인다. 가로와 세로의 눈금을 바꾸는 까닭이 여기 있는데, 눈금을 바꿔도 원래 출력 전압은 그대로다.</p><p className="leading-7">이제 통과하는 방향과 두 눈금에 이름을 붙일 차례다. 이름을 읽은 뒤에도 언제든 원래의 4.98·3.54·0.50 V로 되돌아올 수 있어야 한다.</p></div>
</section>

<section id="names" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 통과 방향과 눈금의 이름</h2>
<ShortExplainer spec={BODE_NAMES_SPEC} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">느린 성분은 크게 남기고 빠른 성분은 줄이는 이 연결이 <strong>저역 통과 필터</strong>다. 1초에 왕복하는 횟수가 열 배가 될 때마다 일정한 거리를 주는 눈금은 <strong>로그 주파수 축</strong>이라 하고, 그 축 위에 출력 크기 비와 입력에 대한 각도를 나란히 그린 그림은 <strong>보드 선도</strong>라고 부른다.</p><p className="leading-7">출력 크기 비를 적을 때 쓰는 데시벨 계산은 아래에서 따로 풀어 본다. 그보다 먼저 경계를 계산하고, 세 속도의 값을 같은 식으로 따라가 보자.</p></div>
</section>

<section id="corner" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 1 ms에서 159.15 Hz까지</h2>
<ShortExplainer spec={BODE_CORNER_SPEC} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">RC=1 ms이므로 입력 각주파수 ω가 ωRC=1을 만드는 곳은 ω<sub>c</sub>=1000 rad/s다. 흔히 쓰는 반복 빈도로 바꾸면 f<sub>c</sub>=ω<sub>c</sub>/(2π)≈159.15 Hz가 되고, 이 지점을 <strong>차단 주파수</strong> 또는 경계 주파수라 부른다. ‘차단’이라고 해서 출력이 0이 된다는 뜻은 아니다.</p><p className="leading-7">축전기 양단의 출력 비는 H=1/(1+jωRC)다. 경계에서는 크기가 1/√2≈0.707이라 5 V 최대 진폭이 약 3.54 V로 남고, 출력은 입력보다 45° 늦는다. 같은 회로를 시간으로 보면 1 ms짜리 저장 과정이고, 반복 입력으로 보면 약 159 Hz에서 변화가 두드러지는 것이다.</p><p className="leading-7"><em>경계는 ‘꺼지는 곳’이 아니라 출력 진폭이 저주파 기준의 약 70.7%가 되는 곳이다.</em></p></div><ExplainedFormula question="1 kΩ·1 µF에서 경계 주파수와 출력 최대 진폭은 얼마일까?" idea="저장 시간 RC의 역수를 경계 각주파수로 삼고, 복소 전압 분배의 크기를 읽는다." formula={String.raw`\omega_c=\frac{1}{RC}`} annotatedFormula={String.raw`\underbrace{\omega_c}_{\text{경계 각주파수}}=\frac{1}{RC}`} operations={[{expression:String.raw`RC=1\,\mathrm{ms}`,annotation:"1 kΩ×1 µF다."},{expression:String.raw`f_c=\frac{1000}{2\pi}\approx159.15\,\mathrm{Hz}`,annotation:"각주파수 1000 rad/s를 Hz로 바꾼다."},{expression:String.raw`5/\sqrt2\approx3.54\,\mathrm V`,annotation:"5 V 최대 진폭의 약 70.7%가 남는다."}]} terms={[{symbol:"R,C",name:"저항·정전용량",description:"이 글의 가상값 1 kΩ·1 µF다."},{symbol:String.raw`\omega_c`,name:"경계 각주파수",description:"ωRC=1이 되는 속도이며 단위는 rad/s다."},{symbol:"f_c",name:"경계 빈도",description:"1초에 반복하는 횟수이며 단위는 Hz다."}]} assumptions={["5 V는 최대 진폭이고, 출력은 부하 없는 축전기 양단에서 읽는다.","값이 일정한 이상적인 R·C와 정현파 정상 상태를 가정한다."]} interpretation="159 Hz 부근의 출력은 0이 아니라 최대 진폭 약 3.54 V다." /><CitationBlock source="MIT OpenCourseWare 6.002, Lecture 18, ‘Filters’ (Fall 2000 자료), 2–3쪽" citeKey={1} href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/d4e136975654a01f7fc2c9b49196d376_6002_l18.pdf">원본 2–3쪽에는 저항·축전기 분배식과, 축전기를 출력으로 읽는 저역 통과 회로가 나온다. 1 kΩ·1 µF·5 V와 159.15 Hz는 강의 자료의 실험값이 아니라 이 글의 가정 계산이다.</CitationBlock><WaveLagViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">세 속도에서 ωRC는 0.1, 1, 10이라서 출력 비 1/√(1+(ωRC)²)가 각각 약 0.9950, 0.7071, 0.09950이 된다. 여기에 5 V를 곱한 것이 처음에 본 4.98·3.54·0.50 V다. 입력보다 늦는 각도는 −arctan(ωRC), 곧 −5.7°·−45°·−84.3°다.</p></div>
</section>

<section id="db" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 전압비를 dB로 옮기고 되돌리기</h2>
<ShortExplainer spec={BODE_DB_SPEC} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">저주파에서 출력÷입력은 거의 1이고, 경계에서는 약 0.707, 경계의 열 배에서는 약 0.0995다. 0과 1 사이의 비를 긴 주파수 범위에 걸쳐 보이려고 <strong>데시벨 dB</strong>을 쓴다.</p><p className="leading-7">전압 진폭 비 A는 20 log<sub>10</sub>(A) dB로 적는다. 같은 기준과 임피던스 조건에서 전력비로 바꿀 때 쓰는 10 log와 섞어서는 안 된다.</p><p className="leading-7">A=1이면 0 dB, 0.707이면 약 −3.01 dB, 0.1이면 −20 dB다. 음수 dB는 출력 진폭이 입력보다 작다는 말이지 전압이 음수라는 말이 아니다. 이번 회로에서 경계의 열 배인 약 1591.5 Hz는 −20.043 dB이고 출력 최대 진폭은 약 0.50 V다.</p><p className="leading-7"><em>dB 눈금은 비율을 읽는 또 하나의 자다. 부호가 진폭 자체의 방향을 나타내지는 않는다.</em></p></div><ExplainedFormula question="경계에서 0.707배인 출력을 dB로 쓰면 얼마일까?" idea="같은 전압 기준으로 잰 최대 진폭 비에 20 log₁₀을 적용한다." formula={String.raw`G_{\mathrm{dB}}=20\log_{10}|H|`} annotatedFormula={String.raw`\underbrace{G_{\mathrm{dB}}}_{\text{진폭비의 dB}}=20\log_{10}|H|`} operations={[{expression:String.raw`|H(\omega_c)|=1/\sqrt2`,annotation:"경계의 진폭 비다."},{expression:String.raw`\begin{gathered}20\log_{10}(1/\sqrt2)\\[4pt]\approx-3.01\,\mathrm{dB}\end{gathered}`,annotation:"출력이 사라진 것은 아니다."},{expression:String.raw`20\log_{10}(0.1)=-20\,\mathrm{dB}`,annotation:"전압 진폭이 10분의 1이면 −20 dB다."}]} terms={[{symbol:"H",name:"출력÷입력",description:"무차원 복소 비이며 여기서는 그 크기를 쓴다."},{symbol:"G",name:"진폭비 dB",description:"같은 방식으로 잰 두 최대 진폭의 비를 옮긴 값이다."}]} assumptions={["입력과 출력은 같은 주파수의 정현파 최대 진폭이다.","전압 진폭 비를 표시한다. 전력비의 기준은 따로다."]} interpretation="경계의 −3.01 dB는 5 V 최대 입력에서 출력 약 3.54 V에 해당한다." /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">다음 절에서 인용하는 MIT Lecture 17의 4쪽 원문 크기식은 <code>1/√(1+ω²R²C²)</code>이다. ωRC=1을 넣어 1/√2를 얻고 그 비에 20log₁₀을 적용하면 −3.0103 dB가 나온다.</p><p className="leading-7">거꾸로 10^(−3.0103/20)을 계산하면 약 0.7071로 돌아온다. 원문의 응답식에 전압비의 로그 눈금을 얹었을 뿐이라 출력이 새로 달라진 것은 없다.</p><p className="leading-7">계수가 20인 것은 저항 조건이 같으면 전력비가 전압비의 제곱이 되어 10log₁₀(A²)=20log₁₀(A)가 성립하기 때문이다. 이 글의 그래프는 전압 진폭비를 보인다. 입력·출력 저항이 다른 회로의 전력 이득까지 같다고 읽으면 안 된다.</p></div>
</section>

<section id="plot" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 정확한 곡선과 근사 기울기</h2>
<SlopeViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">가로축에서 한 칸을 주파수 열 배, 곧 <strong>한 decade</strong>로 잡고 세로축에 dB와 위상을 따로 표시한 그림이 <strong>보드 선도</strong>다. 이 회로에서는 0.1f<sub>c</sub>가 약 −0.043 dB·−5.7°, f<sub>c</sub>가 −3.01 dB·−45°, 10f<sub>c</sub>가 −20.043 dB·−84.3°다. 열 배씩 오른쪽으로 갈수록 축전기 출력은 작아지고 더 늦는다.</p><p className="leading-7">경계보다 훨씬 위에서는 |H|≈1/(ωRC)라서 주파수를 열 배 올릴 때마다 출력 비가 거의 10분의 1, 약 −20 dB가 된다. 그런데 f<sub>c</sub>에서 10f<sub>c</sub>까지는 −3.01에서 −20.043 dB로, 차이가 약 −17.03 dB다.</p><p className="leading-7"><strong>−20 dB/dec는 높은 주파수에서의 근사 기울기</strong>다. 10f<sub>c</sub>에서 100f<sub>c</sub>로 가면 약 −19.96 dB만큼 바뀌어 근사값에 가까워진다.</p><p className="leading-7"><em>기울기를 말할 때는 정확한 곡선과 멀리서 그은 근사선을 구분해야 한다.</em></p></div><BodeViz /><CitationBlock source="MIT OpenCourseWare 6.002, Lecture 17, ‘The Impedance Model’ (Fall 2000 자료), 4쪽" citeKey={2} href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/66adf4d4611a57b949efa1b00a842a46_6002_l17.pdf">공식 강의안 4쪽의 RC 전달 함수와 진폭·위상 식을 주파수별로 계산했다. dB 수치와 −17.03 dB 비교는 그 식에 본문의 가정값을 대입한 결과다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">위의 원문 식에 ωRC=1과 10을 넣고 20log₁₀을 취하면 각각 −3.0103과 −20.0432 dB이고, 둘의 차이는 −17.0329 dB다. 분모의 1을 버리고 1/(ωRC)로 근사하는 것은 ωRC가 충분히 클 때뿐이므로, 경계에서 출발하는 첫 구간에 곧바로 −20 dB를 적용할 수는 없다.</p></div>
</section>

<section id="other-output" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 출력 부품을 바꿔 읽으면</h2>
<OutputSwapViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">1 kΩ과 1 µF를 그대로 두고, 입력이 축전기를 먼저 지난 뒤 저항이 접지로 이어지게 바꿔 저항 양단에서 출력을 읽으면 <strong>고역 통과 필터</strong>가 된다. 새 출력 비는 jωRC/(1+jωRC)다.</p><p className="leading-7">전류가 아주 천천히 바뀔 때는 축전기 임피던스의 크기가 커서 저항에 전압이 거의 남지 않는다. 빨라지면 저항 출력이 입력에 가까워진다.</p><p className="leading-7">0.1f<sub>c</sub>, f<sub>c</sub>, 10f<sub>c</sub>에서 저항 출력의 진폭 비는 각각 약 0.0995, 0.707, 0.995다. 경계는 여전히 약 159 Hz이고, 통과 방향을 정하는 것은 어느 쪽을 출력으로 삼느냐다. 실제로 재면 부하와 신호원의 저항이 붙을 수 있어 이 단순한 수치가 달라진다.</p><p className="leading-7"><em>필터 이름은 R·C 값만으로 정할 수 없다. 입력을 어디에 걸고 출력을 어디서 읽는지까지 알아야 한다.</em></p></div><CitationBlock source="MIT OpenCourseWare 6.002, Lecture 18, ‘Filters’ (Fall 2000 자료), 7쪽" citeKey={3} href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/d4e136975654a01f7fc2c9b49196d376_6002_l18.pdf">원본 7쪽에는 저역·고역 통과의 서로 다른 연결과 주파수 응답 모양이 나란히 실려 있다. 본문의 고역 통과 수치는 같은 이상 부품을 다시 배치해 저항 양단을 읽는 별도의 가정이다.</CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">MIT Lecture 18의 7쪽 원문 그림에서 고역 통과 회로는 입력 뒤에 C를, 아래 접지 쪽에 R을 두고 R 양끝을 출력으로 읽는다. 여기에 앞 글의 분배 규칙을 그대로 넣으면 <code>R/(R+1/(jωC))=jωRC/(1+jωRC)</code>가 된다.</p><p className="leading-7">이 식은 원문의 그림을 이 글에서 대수식으로 옮긴 것이다. 원문의 저역 연결과 고역 연결을 뒤바꿔 읽지 않으려면 출력점까지 함께 맞춰 봐야 한다.</p><p className="leading-7">ωRC=0.1·1·10을 크기식 ωRC/√(1+(ωRC)²)에 넣으면 0.0995·0.707·0.995가 나온다. 첫 회로와 반대로 변하는 원인은 부품값이 아니라 어느 부품의 전압을 출력으로 삼았느냐에 있다.</p></div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 부하까지 넣고 통과 범위 판단하기</h2>
<ShortExplainer spec={BODE_LIMITS_SPEC} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert"><p className="leading-7">지금까지의 그림은 부하가 없고 소자가 이상적이며 한 주파수의 정현파가 충분히 오래 이어질 때의 것이다. 축전기에 부하를 달면 전류가 갈라져 분배식이 달라지고, 실제 축전기의 누설·직렬 저항·기생 성분은 높은 주파수 쪽 모습까지 바꾼다. 경계 주파수 하나가 모든 신호의 품질을 보장해 주지는 않는다.</p><p className="leading-7">센서의 느린 온도 변화와 빠른 전기 잡음처럼 무엇을 통과시킬지 정해야 한다면, 관심 신호와 잡음이 차지하는 주파수 범위부터 잰다. 펄스에는 여러 주파수가 섞여 있고 시작 과도도 있어서 보드 선도의 한 점만으로는 시간 파형 전체를 알 수 없다.</p><p className="leading-7">다음 글에서는 이 필터를 증폭기 뒤에 되돌려 연결할 때 안정성이 어떻게 달라지는지 본다.</p><p className="leading-7"><strong>읽고 나서 답을 맞혀 보자.</strong> 159 Hz에서는 5 V가 0 V가 될까? (답: 7절) f<sub>c</sub>→10f<sub>c</sub>는 정확히 −20 dB일까? (답: 9절) 출력 위치를 바꾸면 느린 신호는 어느 쪽에서 작아질까? (답: 10절)</p><p className="leading-7"><Link to="/electronics/circuits/steady-state-and-impedance#divider">앞 글의 한 주파수 분배 계산</Link>으로 돌아가면 선도 위의 모든 점을 하나씩 검산할 수 있다.</p></div>
</section>
</div>;
}
