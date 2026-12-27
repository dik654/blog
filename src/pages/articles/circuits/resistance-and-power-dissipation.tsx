import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ResistancePowerViz from "./resistance-and-power-dissipation/viz/ResistancePowerViz";
import CircuitLayoutViz from "./resistance-and-power-dissipation/viz/CircuitLayoutViz";
import CircuitReduceViz from "./resistance-and-power-dissipation/viz/CircuitReduceViz";
import RatingThresholdViz from "./resistance-and-power-dissipation/viz/RatingThresholdViz";

import ShortExplainer from "@/components/viz/ShortExplainer";
import { RP_CASE, RP_HEAT, RP_LIMITS, RP_NAMES, RP_OVERVIEW, RP_WHY } from "./resistance-and-power-dissipation/viz/section-flows.shorts";
import NumericPath from "../world-systems/NumericPath";

export default function ResistanceAndPowerDissipationArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 손대지 않은 부품이 더 뜨거워진다</h2>
<ShortExplainer spec={RP_OVERVIEW} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">첫 부품 하나를 지난 뒤 두 길로 갈라지는 회로에서 오른쪽 부품만 바꿨더니, 첫 부품이 내는 열이 36에서 51.84 mW로 커진다(가정). 한쪽 길이 바뀌면 두 길이 공통으로 지나는 첫 길의 흐름까지 바뀌기 때문인데, 교체한 곳만 살펴서는 이 변화를 놓친다.</p>
          <p className="leading-7">그래서 전원에서 본 전체 연결을 먼저 하나로 줄여 흐름을 구한 다음, 각 길로 다시 펼쳐 열을 센다. 마지막에 그 값을 실제 제조사 표의 허용값과 견줘 보면, 회로 계산이 부품 선택으로 넘어갈 때 밟는 순서를 한 번 다 지난 셈이다.</p>
        </div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 상자 하나로 줄였다가 다시 열기</h2>
<NumericPath title="전체 흐름을 구한 뒤 부품마다 열을 나누기" steps={[{"label": "전원에서 보기", "value": "전체 연결 하나", "detail": "공급할 때 얼마나 흐르는지 구한다."}, {"label": "각 길로 펼치기", "value": "세 부품의 몫", "detail": "부품마다 받은 차이와 흐름을 구한다."}, {"label": "실제 표와 비교", "value": "부품별 허용값", "detail": "온도·장착 조건도 함께 확인한다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">상자로 줄이는 동안에는 입구에서 보이는 관계만 남는다. 내부에서 36·18·18 mW가 생기는지, 한 부품에 72 mW가 몰리는지는 이 상자만 봐서는 알 수 없다. 전체 계산을 마치고 나면 세 부품을 반드시 다시 펼쳐야 하는 이유다.</p>
          <p className="leading-7">공급하는 양과 쓰는 양의 합이 맞아떨어져도 한 부품은 허용값을 넘을 수 있다. 그렇다면 합계 검산과 부품별 판단은 어디에서 갈라질까? 구체적인 연결을 놓고 보자.</p>
        </div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 오른쪽의 2를 1로 바꾸면</h2>
<ShortExplainer spec={RP_CASE} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">숫자는 모두 설명을 위한 <strong>가정</strong>이다. 공급하는 양끝 차이는 12 V, 첫 부품은 1 kΩ, 뒤의 두 갈래는 2 kΩ씩이어서 처음에는 첫 길에 6 mA, 두 갈래에 3 mA씩 흐른다. 여기까지는 <Link to="/electronics/circuits/lumped-circuit-and-conservation#solve">앞 글에서 계산한 같은 회로</Link> 그대로다.</p>
          <p className="leading-7">연결은 그대로 둔 채 오른쪽 부품만 1 kΩ으로 바꾸면 첫 길은 7.2 mA로 늘고, 왼쪽은 2.4 mA로 줄고, 오른쪽은 4.8 mA가 된다. 각 부품의 열은 51.84·11.52·23.04 mW. 이 세 숫자를 전체 계산부터 차례로 다시 얻어 보자.</p>
        </div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 모두 지나는 길, 나눠 지나는 길</h2>
<NumericPath title="바꾼 회로의 연결" steps={[{"label": "주는 쪽", "value": "12 V", "detail": "전체 연결 양끝에 걸린다."}, {"label": "공통 길", "value": "첫 1 kΩ", "detail": "갈림길에 닿기 전에 모두 지난다."}, {"label": "두 갈래", "value": "2 kΩ ∥ 1 kΩ", "detail": "두 길의 위·아래 점이 같다."}, {"label": "돌아오는 쪽", "value": "기준 0 V", "detail": "두 흐름이 다시 합쳐진다."}]} /><CircuitLayoutViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">첫 부품 뒤의 두 갈래는 같은 두 점을 함께 쓴다. 따라서 두 점 사이의 차이는 두 갈래가 똑같이 받고, 지나가는 양은 두 갈래를 합쳐야 한다. 첫 부품과 갈림길 전체는 차례로 놓여 있어 같은 총량이 통과하며, 이번에는 양끝 차이를 더한다.</p>
          <p className="leading-7">두 연결을 구분하고 나면 어떤 값을 더해야 할지가 보인다. 그런데 저항값은 왜 아무 자리에서나 그냥 더하면 안 될까?</p>
        </div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 입구에서 같아야 바꿔 넣는다</h2>
<ShortExplainer spec={RP_WHY} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">두 2 kΩ 갈래에 6 V가 걸리면 3 mA씩, 합해서 6 mA가 흐른다. 이 두 갈래를 1 kΩ 하나로 바꿔도 입구에서는 같은 6 V에 같은 6 mA가 흐르지만, 4 kΩ으로 더해 버리면 1.5 mA가 되어 원래 연결과 달라진다.</p>
          <p className="leading-7">갈림길 없이 이은 두 부품은 사정이 반대다. 같은 양이 차례로 지나가므로, 부품마다 생긴 전압 차이를 더해야 전체 차이가 맞는다. 조건이 다른 두 연결을 같은 덧셈으로 처리하는 순간 회로의 모양이 계산에서 사라진다.</p>
          <p className="leading-7">그러니 먼저 입구에서 같은 관계를 보이는 대체값을 구하고, 내부의 열을 구할 때는 원래 연결을 다시 펼친다. 남은 일은 이 관계들에 이름을 붙이는 것이다.</p>
        </div>
</section>

<section id="names" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 직렬·병렬·등가라는 이름</h2>
<ShortExplainer spec={RP_NAMES} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">같은 흐름이 차례로 지나는 연결을 <strong>직렬</strong>, 같은 두 점에 갈래들이 붙는 연결을 <strong>병렬</strong>이라 부른다. 입구에서 같은 전압·전류 관계를 보이는 대체값은 <strong>등가저항</strong>이다. 세 용어는 모두 연결과 관측 위치를 먼저 정해야 뜻이 생긴다.</p>
          <p className="leading-7">직렬인 두 부품은 전압이 더해지므로 R₁+R₂가 되고, 병렬인 두 갈래는 전류가 더해지므로 역수를 합친다. 원래의 두 2 kΩ 갈래로 이 차이를 확인한 뒤에 바꾼 회로를 계산한다.</p>
        </div><h3 id="one-path" className="mt-8 text-xl font-semibold">한 길을 값 하나로 줄이기</h3><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">첫 1 kΩ 뒤에 갈림길이 없다고 상상해 보자. 1 kΩ 두 개를 연달아 이으면 두 부품에 같은 전류가 흐르고, 전압은 각 부품의 저항에 비례해 나뉜다. 12 V가 두 1 kΩ에 6 V씩 걸리니 전류는 6 mA다.</p>
          <p className="leading-7">전원에서는 두 부품을 2 kΩ 하나로 바꿨을 때와 같은 전류가 보인다. 이것이 <strong>직렬 합성</strong>이다.</p>
          <p className="leading-7">두 저항이 같은 전류 I를 공유할 때 전압 강하는 IR<sub>1</sub>과 IR<sub>2</sub>이고, 둘을 더하면 I(R<sub>1</sub>+R<sub>2</sub>)가 된다. 그래서 전원에서 본 <strong>등가저항</strong>은 두 값의 합이다.</p>
          <p className="leading-7">‘등가’는 전원 단자에서 보이는 전압·전류가 같다는 뜻일 뿐, 내부 부품의 온도까지 값 하나가 대신해 주지는 않는다.</p>
          <p className="leading-7"><em>직렬로 줄인 2 kΩ은 전원 전류를 알려 주지만, 어느 저항이 몇 mW를 내는지는 다시 펼쳐야 알 수 있다.</em></p>
        </div>
</section>

<section id="two-paths" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 줄였다가 펼치면 7.2·2.4·4.8</h2>
<CircuitReduceViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">원래 회로의 두 2 kΩ은 같은 갈림길과 접지에 닿아 있어 각자 6 V를 받고 3 mA씩, 합 6 mA를 흘린다. 전원 쪽에서 두 길을 하나로 줄이면 6 V에 6 mA가 흐르는 1 kΩ과 같다.</p>
          <p className="leading-7">이 <strong>병렬 합성</strong>은 전압이 같고 전류가 더해진다는 사실에서 나온다. 1/R<sub>eq</sub>=1/R<sub>2</sub>+1/R<sub>3</sub>라는 역수식은 그 말을 기호로 적은 것뿐이다.</p>
          <p className="leading-7">따라서 원래 회로는 첫 1 kΩ과 두 갈래의 등가 1 kΩ이 직렬로 놓인 2 kΩ이다. 12 V÷2 kΩ=6 mA이고, 첫 저항의 6 V를 빼면 갈림길도 6 V가 된다.</p>
          <p className="leading-7">이제 오른쪽을 1 kΩ으로 바꿔 보자. 두 갈래의 등가는 2/3 kΩ, 전체는 5/3 kΩ이 되어 전원에서 7.2 mA가 흐른다. 첫 1 kΩ에 7.2 V가 걸리므로 갈림길에 남는 것은 4.8 V다.</p>
          <p className="leading-7">왼쪽은 4.8 V÷2 kΩ=2.4 mA, 오른쪽은 4.8 V÷1 kΩ=4.8 mA.</p>
          <p className="leading-7"><em>오른쪽 길이 쉬워진 만큼 첫 부품의 전압 강하가 커졌고, 왼쪽에 남는 전압은 6 V에서 4.8 V로 줄었다.</em></p>
        </div>
        <ResistancePowerViz />
        <ExplainedFormula
          question="오른쪽을 1 kΩ으로 바꿨을 때 전원에서 본 저항과 전류는?"
          idea="같은 전압을 받는 두 갈래를 먼저 합친 뒤 첫 1 kΩ을 직렬로 더한다."
          formula={String.raw`R_{eq}=R_1+\frac{R_2R_3}{R_2+R_3}`}
          annotatedFormula={String.raw`R_{eq}=\underbrace{R_1}_{\text{공통 길}}+\underbrace{\frac{R_2R_3}{R_2+R_3}}_{\text{두 갈래}}`}
          operations={[
            { expression: String.raw`R_{parallel}=\frac{2\times1}{2+1}=\frac23\,\mathrm{k\Omega}`, annotation: "kΩ 단위의 두 갈래를 합친다." },
            { expression: String.raw`R_{eq}=\frac53\,\mathrm{k\Omega}`, annotation: "첫 1 kΩ을 더한다." },
            { expression: String.raw`I_s=7.2\,\mathrm{mA}`, annotation: "12 V를 전체 5/3 kΩ으로 나눈다." },
          ]}
          terms={[
            { symbol: "R_{eq}", name: "전체 등가저항", description: "전원 단자에서 같은 전압·전류를 보이는 저항 하나다." },
            { symbol: "R_1", name: "첫 저항", description: "갈림길 전에 있는 1 kΩ이다." },
            { symbol: "R_2,R_3", name: "두 갈래", description: "왼쪽 2 kΩ과 바꾼 오른쪽 1 kΩ이다." },
          ]}
          assumptions={["도선과 전원 내부 저항을 무시하고 각 저항값이 일정한 직류 정상 상태를 둔다.", "kΩ 단위로 계산하면 전류는 mA가 된다."]}
          interpretation="전체 전류가 늘어도 왼쪽 전류는 줄 수 있다. 전류 분배는 갈림길의 새 전압 4.8 V로 다시 계산해야 한다."
        />
</section>

<section id="heat" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 전력식에 부품마다 다른 숫자를</h2>
<ShortExplainer spec={RP_HEAT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">MIT 6.002 Lecture 22의 첫 저항 예제에는 <code>P=VI=V²/R</code>이라는 식이 적혀 있다. 여기서 V와 I는 그 저항의 양끝 차이와 통과 전류다. <a href="https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/62cc78db14ad37dede55c361711ba2ae_6002_l22.pdf" target="_blank" rel="noopener noreferrer">공식 강의안의 Example 1</a>에서 두 측정 위치를 함께 볼 수 있고, 아래에서는 V=IR을 대입한 I²R도 쓴다.</p>
          <p className="leading-7">원래 회로의 열은 첫 부품이 6 V×6 mA=36 mW, 두 갈래가 각각 6 V×3 mA=18 mW다. 합계 72 mW는 전원의 12 V×6 mA와 같다. 이제 오른쪽을 바꾼 숫자를 같은 식에 넣을 차례다.</p>
          <p className="leading-7">저항에 전압 V가 걸린 채 전류 I가 흐르면 V×I만큼의 에너지가 매초 열로 바뀐다. 같은 동작 범위에서는 V=IR이라 P=I²R이나 V²/R로도 쓸 수 있고, 같은 저항이라면 전류가 두 배일 때 열은 네 배가 된다.</p>
          <p className="leading-7">다만 이 식에 넣는 I와 V는 반드시 <strong>그 부품</strong>의 값이어야 한다. 전원 전류 7.2 mA를 왼쪽 갈래의 전류라고 넣으면 틀린다.</p>
          <p className="leading-7">바꾼 회로에서 첫 1 kΩ은 7.2 mA가 지나 51.84 mW, 왼쪽 2 kΩ은 2.4 mA가 지나 11.52 mW, 오른쪽 1 kΩ은 4.8 mA가 지나 23.04 mW를 낸다.</p>
          <p className="leading-7">합 86.4 mW는 전원이 낸 12 V×7.2 mA와 같다. 등가저항 5/3 kΩ으로 구한 전체 전력이 86.4 mW인지도 이 검산으로 확인된다.</p>
          <p className="leading-7"><em>전체 열은 등가저항만으로 구할 수 있어도, 가장 뜨거운 자리를 찾으려면 부품을 하나씩 펼쳐 비교해야 한다.</em></p>
        </div>
        <ExplainedFormula
          question="값을 바꾼 회로에서 첫 1 kΩ은 몇 mW를 낼까?"
          idea="첫 부품을 통과하는 전체 전류 7.2 mA를 그 부품의 저항에 넣는다."
          formula={String.raw`P_1=I_s^2R_1`}
          annotatedFormula={String.raw`\underbrace{P_1}_{\text{첫 부품 열}}=I_s^2R_1`}
          operations={[
            { expression: String.raw`P_1=51.84\,\mathrm{mW}`, annotation: "(7.2 mA)²×1 kΩ이다." },
            { expression: String.raw`P_{sum}=86.4\,\mathrm{mW}`, annotation: "51.84+11.52+23.04 mW로 검산한다." },
          ]}
          terms={[
            { symbol: "P_1", name: "첫 부품의 소비 전력", description: "열로 내보내야 하는 에너지의 초당 양이다." },
            { symbol: "I_s", name: "전원 전류", description: "갈림길 전 첫 부품을 지나므로 7.2 mA다." },
          ]}
          assumptions={["저항이 일정하고 전력은 시간 평균의 직류 정상 상태 값이다.", "부품의 온도 상승은 이 전력만으로 결정되지 않고 실장·주변 온도도 필요하다."]}
          interpretation="오른쪽을 1 kΩ으로 바꾸자 첫 부품의 열은 36에서 51.84 mW로 커졌다."
        />
</section>

<section id="rating" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 표의 허용값과 같은 단위로 견주기</h2>
<RatingThresholdViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">Vishay 공식 데이터시트 2쪽의 D11/CRCW0603 e3 열은 <code>P70: 0.10 W / 0.125 W</code>로 표준 동작과 확장 동작을 나눠 적는다. mW로 바꾸면 100과 125다. 어느 값을 적용할지는 열 제목과 동작 조건까지 읽어야 정할 수 있다.</p>
          <p className="leading-7">계산으로 51.84 mW를 얻었으면 실제 부품표의 허용 전력과 맞대 본다. 예로 든 Vishay의 D11/CRCW0603 e3 두꺼운 막 저항은 1 kΩ을 만들 수 있는 저항 범위를 포함한다.</p>
          <p className="leading-7">2026년 4월 개정 데이터시트 2쪽은 이 크기에 대해 70 °C 기준 전력을 <strong>표준 동작</strong> 0.10 W, 확장 동작 0.125 W로 따로 표시한다.</p>
          <p className="leading-7">본문 회로의 첫 부품이 내는 51.84 mW는 표준 0.10 W보다 낮다. 하지만 그 사실만으로 어떤 기판·주변 온도에서도 안전하다고 결론낼 수는 없다.</p>
          <p className="leading-7">같은 가상 1 kΩ을 갈림길 없이 12 V에 직접 연결하면 12²/1000=0.144 W, 곧 144 mW다. 표준 0.10 W는 물론 확장 0.125 W도 넘는다. 제품의 전압 한계와 저항 허용차도 따로 확인해야 한다.</p>
          <p className="leading-7">1쪽에는 부품 표면 온도가 허용치를 넘지 않아야 정격 전력을 쓸 수 있고, 온도 상승은 기판을 포함한 열저항에 달렸다는 설명이 있다. 저항값 1 kΩ과 전력 정격 0.10 W는 서로 다른 질문에 답하는 셈이다.</p>
          <p className="leading-7"><em>첫 부품의 51.84 mW는 이 데이터시트의 표준 정격 아래지만, 12 V 직결의 144 mW는 그 정격 위다.</em></p>
        </div>
        <CitationBlock source="Vishay, D/CRCW e3 Standard Thick Film Chip Resistors, document 20035, revision 14-Apr-2026, 1–2쪽" citeKey={1} href="https://www.vishay.com/docs/20035/dcrcwe3.pdf">
          공식 데이터시트 1쪽에서 D11/CRCW0603 e3의 저항 범위·전압·열 조건을, 2쪽에서 표준 0.10 W·확장 0.125 W 구분을 확인했다. 12 V 회로와 51.84·144 mW는 제품 시험 결과가 아니라 이 글의 가상 회로에서 계산한 값이다.
        </CitationBlock><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">표준 0.10 W 하나만 전력식에 넣어 이상적인 1 kΩ의 양끝 차이를 거꾸로 구하면 √(0.10 W×1000 Ω)=10 V가 나온다. 어디까지나 이 전력 조건에서 얻은 계산 경계다. 실제 사용 전압은 표의 전압 한계, 주변 온도, 기판의 열 방출 조건까지 함께 만족해야 한다.</p>
        </div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 허용차와 장착 조건이 바뀐다면</h2>
<ShortExplainer spec={RP_LIMITS} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">부품에 적힌 1 kΩ은 보통 한 온도에서의 공칭값이고 허용차가 따라붙는다. Vishay 표에는 ±1%와 ±5% 선택지가 있으며 온도계수도 별도다. 저항값이 달라지면 등가저항과 갈림길 전압이 함께 바뀌고, 열 때문에 값이 또 달라질 수 있다.</p>
          <p className="leading-7">그래서 정밀한 회로는 공칭값만으로 끝내지 않는다. 전력 정격과 비교할 때는 부품의 실제 장착 조건과 주변 온도, 허용차를 넣어 가장 불리한 조합을 본다.</p>
          <p className="leading-7">지금까지 다룬 것은 시간이 지나도 바뀌지 않는 직류 상태였다. 전원을 막 연결한 순간에는 축전기나 코일에 에너지가 쌓이거나 빠지면서 전류가 한동안 변하는데, 그 잠깐의 변화는 다음 글에서 같은 전압·전류 언어로 계산한다.</p>
          <p className="leading-7"><strong>읽고 나서 예측해 보자.</strong> 오른쪽 저항을 낮췄는데 왼쪽 전류는 왜 줄었을까? (답: 7절) 첫 부품의 열을 구할 때 7.2 mA를 쓰는 이유는? (답: 8절) 1 kΩ이라는 값만 보고 12 V 직결이 되는지 정할 수 있을까? (답: 9절)</p>
          <p className="leading-7"><Link to="/electronics/circuits/lumped-circuit-and-conservation#power">앞 글의 72 mW 전력 검산</Link>으로 돌아가 세 부품의 숫자를 다시 확인해도 좋다.</p>
        </div>
</section>
</div>;
}
