import { Link } from "react-router-dom";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import JunctionBiasViz from "./pn-junction-and-rectification/viz/JunctionBiasViz";
import ChargeBoundaryViz from "./pn-junction-and-rectification/viz/ChargeBoundaryViz";
import ClosedLoopViz from "./pn-junction-and-rectification/viz/ClosedLoopViz";
import BarrierBiasViz from "./pn-junction-and-rectification/viz/BarrierBiasViz";
import ExponentLadderViz from "./pn-junction-and-rectification/viz/ExponentLadderViz";
import TermCrossViz from "./pn-junction-and-rectification/viz/TermCrossViz";
import TurnOnCurveViz from "./pn-junction-and-rectification/viz/TurnOnCurveViz";

import NumericPath from "../world-systems/NumericPath";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  PN_CALC_SHORT,
  PN_CASE_SHORT,
  PN_DIFFUSION_SHORT,
  PN_HANDOFF_SHORT,
  PN_OVERVIEW_SHORT,
} from "./pn-junction-and-rectification/viz/sections.shorts";

export default function PnJunctionAndRectificationArticle() {
return <div className="space-y-16">
<section id="overview" data-teach-level="S" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">1. 방향만 바꿨는데 왜 이렇게 다를까</h2>
<ShortExplainer spec={PN_OVERVIEW_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            두 영역을 이은 작은 소자에 0.5 V를 걸면 약 0.251 mA가 흐르는데, 방향을 거꾸로 해 −0.5 V를 걸면 약 −1 pA밖에 흐르지 않는다(가정). 앞 글의 저항이라면 크기가 같고 부호만 뒤집혀야 하지만 여기서는 그렇지 않다. 두 영역이 만나는 경계 안에서 무엇이 달라지는지 들여다봐야 한다.
          </p>
          <p className="leading-7">
            그러려면 먼저 전하가 많은 곳에서 적은 곳으로 퍼지는 장면을 보고, 전하가 옮겨 간 뒤 경계에 무엇이 남는지를 따라가야 한다. 남은 전하는 처음의 이동에 맞서는 전기장을 만든다. 바깥 전압이 이 장벽을 높이거나 낮추는 과정까지 알면, 한 소자에서 방향에 따라 크게 갈리는 전류를 같은 그림으로 설명할 수 있다.
          </p>
        </div>
</section>

<section id="outside" data-teach-level="B" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">2. 양끝 전압과 단자 전류</h2>
<NumericPath title="상자 밖에서 비교할 조건" steps={[{"label": "정하는 것", "value": "전압·온도", "detail": "같은 소자에서 방향과 크기를 바꾼다."}, {"label": "두 영역의 경계", "value": "아직 열지 않은 내부", "detail": "전압 방향에 따라 흐름이 달라진다."}, {"label": "읽는 것", "value": "단자 전류", "detail": "양수 방향을 정하고 크기를 비교한다."}]} /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            전류를 정하는 것은 양끝 전압만이 아니어서, 온도와 소자의 구조가 달라져도 전류는 바뀐다. 그래서 여기서는 온도와 소자를 그대로 둔 채 전압의 영향만 본다.
          </p>
          <p className="leading-7">
            전류는 정공이 많은 쪽에서 전자가 많은 쪽으로 흐를 때를 양수로 잡고, 음수라면 반대 방향이라고 읽는다. 이 기준 하나를 두고 +0.5 V, +0.6 V, −0.5 V를 차례로 넣어 보자.
          </p>
        </div>
</section>

<section id="case" data-teach-level="0" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">3. 300 K의 한 소자, 바꾸는 것은 전압뿐</h2>
<ShortExplainer spec={PN_CASE_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            수치는 모두 <strong>가정</strong>이다. 온도는 300 K이고, 정공이 많은 왼쪽 영역과 전자가 많은 오른쪽 영역의 도핑 농도는 각각 10¹⁶ cm⁻³이다. 역방향의 작은 전류를 정하는 기준값은 별도로 1 pA라고 두는데, 농도만으로 계산해 낸 값은 아니다.
          </p>
          <p className="leading-7">
            왼쪽을 오른쪽보다 0.5 V 높이면 약 0.251 mA, 0.6 V 높이면 약 12.03 mA가 흐른다. 거꾸로 왼쪽을 0.5 V 낮추면 약 −1 pA이고, 전압을 주지 않은 열평형 상태에서는 단자 순전류가 0이다.
          </p>
          <p className="leading-7">
            겨우 0.1 V를 더했는데 왜 전류가 약 48배가 될까? 내부에 전기장이 생겼는데도 바깥에서 전력을 꺼낼 수 없는 까닭은 무엇일까? 두 물음 모두 이 소자 하나에서 확인한다.
          </p>
        </div>
</section>

<section id="picture" data-teach-level="1" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">4. 건너가는 전하와 제자리에 남는 전하</h2>
<NumericPath title="붙인 뒤 생기는 경계의 변화" steps={[{"label": "붙이기 전", "value": "왼쪽 정공 · 오른쪽 전자", "detail": "각 영역에서 많은 이동 전하가 다르다."}, {"label": "서로 건너기", "value": "전자 ← · 정공 →", "detail": "농도가 높은 쪽에서 낮은 쪽으로 퍼진다."}, {"label": "경계에 남기", "value": "왼쪽 − · 오른쪽 +", "detail": "원자 자리에 고정된 전하가 드러난다."}, {"label": "이동을 되돌리기", "value": "오른쪽 → 왼쪽 전기장", "detail": "처음 퍼지는 흐름에 맞서는 효과가 생긴다."}]} /><ChargeBoundaryViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            전자와 정공이 만나서 없어지는 것은 움직일 수 있는 전자·정공 쌍이지 전하 전체가 아니다. 결정 속에 고정된 이온은 함께 건너가지 않기 때문에 경계 양쪽의 전하 분포가 달라진다.
          </p>
          <p className="leading-7">
            오른쪽의 양전하와 왼쪽의 음전하가 만드는 전기장은 정공을 왼쪽으로, 전자를 오른쪽으로 민다. 농도 차이 때문에 퍼지던 방향과 정반대다. 두 움직임이 어떻게 맞서는지를 보면 평형이 설명된다.
          </p>
        </div>
</section>

<section id="why" data-teach-level="2" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">5. 퍼지기만 한다면 평형은 어디서 올까</h2>
<ClosedLoopViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            농도 차이로 퍼지는 흐름만 세면 전하는 끝없이 건너가기만 해야 한다. 실제로는 건너간 뒤에 남은 고정 전하가 전기장을 만들어 반대 흐름이 생기고, 두 효과가 맞는 곳에서 바깥 단자의 순전류가 0이 된다.
          </p>
          <p className="leading-7">
            그러니 순전류 0을 내부 전기장 0으로 읽어서는 안 된다. 안에서 두 흐름이 서로 지우고 있을 수 있기 때문이다. 접합의 장벽만 떼어 작은 전지처럼 써 보려 해도, 접촉 부분까지 포함한 열평형 회로에는 지속적인 전류가 생기지 않는다.
          </p>
          <p className="leading-7">
            이제 두 흐름과 경계에 이름을 붙이고, 그다음에 바깥 전압을 걸어 이 균형을 흔들어 보자.
          </p>
        </div>
</section>

<section id="diffusion" data-teach-level="3" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">6. 퍼짐·빈 경계·내부 전위차의 이름</h2>
<ShortExplainer spec={PN_DIFFUSION_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            붙이기 전에는 왼쪽에 정공이, 오른쪽에 전자가 훨씬 많다고 두고, 3절에서 가정한 각 영역 10¹⁶ cm⁻³ 도핑과 300 K의 평형 농도를 다시 쓴다. 붙이고 나면 오른쪽 전자는 왼쪽으로, 왼쪽 정공은 오른쪽으로 퍼진다. 붐비는 곳의 사람이 빈 곳으로 옮겨 가는 모습과 비슷한데, 여기서는 전하를 띤 입자의 농도 차이가 그 원인이다.
          </p>
          <p className="leading-7">
            이 움직임이 <strong>확산</strong>이다. 경계를 건넌 전자와 정공은 서로 만나 사라질 수 있어서, 경계 근처에는 움직이는 전하가 벌크보다 적어진다.
          </p>
          <p className="leading-7">
            앞 글에서 도핑한 영역이 거의 중성이라고 한 것은 접합에서 멀리 떨어진 자리를 두고 한 말이었다. 경계까지 늘 중성이라고 놓으면 곧 생길 전기장을 설명할 길이 없다.
          </p>
          <p className="leading-7"><em>처음에는 전자가 n형에서 p형으로, 정공은 p형에서 n형으로 퍼진다.</em></p>
        </div><h3 id="depletion" className="mt-8 text-xl font-semibold">이동 전하가 줄어든 경계와 그 장벽</h3><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            오른쪽에서 전자가 빠져나간 자리에는 움직이지 못하는 양전하 도너 이온이, 왼쪽에서 정공이 빠져나간 자리에는 음전하 억셉터 이온이 남는다. 두 고정 전하가 마주 보는 좁은 영역에는 전기장이 생기고, 그 방향은 양전하가 남은 오른쪽에서 음전하가 남은 왼쪽을 향한다.
          </p>
          <p className="leading-7">
            이렇게 움직이는 전하가 줄고 고정 이온이 남은 자리를 <strong>공핍 영역</strong>이라고 부른다. 여기의 전기장은 전자와 정공이 확산으로 더 넘어가려는 것을 막아서, 붙인 순간 시작된 이동이 끝없이 이어지지는 않는다.
          </p>
          <p className="leading-7">
            열평형에서는 농도 차이가 밀어내는 흐름과 전기장이 되돌리는 흐름이 서로 맞는다. 미시적으로는 두 방향의 움직임이 계속 있지만, 바깥 단자로 나오는 순전류는 0이다.
          </p>
          <p className="leading-7">
            경계에 걸린 전위 차이가 <strong>내장 전위</strong>다. 접합 안에 전위 차이가 있다고 해서 바깥 저항에서 전력을 꺼낼 수 있는 것은 아니다. 닫힌 열평형 회로에서는 접촉 부분까지 포함한 전기화학적 균형이 맞아 순환 전류가 생기지 않는다.
          </p>
          <p className="leading-7">
            전류를 얻으려면 바깥에서 전압을 걸거나 빛처럼 에너지를 넣어 주어야 한다.
          </p>
          <p className="leading-7"><em>경계에 남은 고정 이온의 전기장이 확산을 막아, 접합은 스스로 평형을 이룬다.</em></p>
        </div>
</section>

<section id="bias" data-teach-level="4" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">7. 같은 경계에 +0.5·+0.6·−0.5 V를 차례로 걸면</h2>
<BarrierBiasViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            정공이 많은 왼쪽 단자를 전원의 높은 전위 쪽에 이으면, 바깥 전기장이 앞서 생긴 장벽을 낮춘다. 그러면 더 많은 전자와 정공이 경계를 넘어 반대편으로 들어가고, 그곳에서는 수가 적은 소수 캐리어가 된다. 이 방향이 <strong>순방향 바이어스</strong>다.
          </p>
          <p className="leading-7">
            전원을 거꾸로 걸면 장벽과 공핍 영역이 커져 다수 캐리어가 건너기 어려워지는데, 이것이 <strong>역방향 바이어스</strong>다.
          </p>
          <p className="leading-7">
            그렇다고 역방향 전류가 반드시 0인 것은 아니다. 열로 생긴 소수 캐리어도 움직이고, 역전압이 크면 항복이 일어날 수도 있다. 앞의 가상 예에서 역방향 전류를 0이 아니라 거의 −1 pA로 적은 까닭이다.
          </p>
          <p className="leading-7"><em>왼쪽 단자를 높이면 장벽이 낮아지고, 낮추면 높아진다. 이 차이가 전류로 얼마나 벌어지는지는 식으로 세어 본다.</em></p>
        </div>
        <JunctionBiasViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            0 V 열평형에서 출발해 왼쪽을 +0.5 V로 높이면 장벽이 낮아져 약 0.251 mA가 흐르고, +0.6 V까지 높이면 건너가는 전하가 크게 늘어 약 12.03 mA가 된다. 반대로 −0.5 V에서는 장벽이 높아져 작은 반대 전류 약 −1 pA만 남는다. 모두 다음 절의 이상식을 같은 조건에 적용해 얻은 값이다.
          </p>
          <p className="leading-7">
            여기서 비교하는 것은 전압을 바꾼 뒤 안정된 전류다. 바꾸는 순간 경계의 전하를 충전하느라 생기는 시간 변화와 실제 소자의 항복은 이 세 숫자에 아직 넣지 않았다.
          </p>
        </div>
</section>

<section id="calculation" data-teach-level="5" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">8. 두 전류 성분을 합친 원문의 식에 넣어 보기</h2>
<ShortExplainer spec={PN_CALC_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            이제 처음 사례의 0.5 V와 0.6 V로 돌아가자. 300 K에서 열에너지를 전하량으로 나눈 kT/q는 약 25.85 mV이고, 이 값이 전압을 재는 눈금이 된다. 가상 접합의 역방향 기준 전류는 1 pA로 가정한다.
          </p>
          <p className="leading-7">
            10¹⁶ cm⁻³이라는 농도 하나에서 1 pA가 나오는 것은 아니다. 면적, 확산 길이, 소수 캐리어 수명 같은 소자 조건이 더 있어야 한다.
          </p>
          <p className="leading-7">
            Shockley의 1949년 원문 461쪽 식 (4.22)는 두 캐리어의 역방향 포화 성분을 더한 뒤 그 합에 지수 항을 곱한다. 원문은 단위 면적이 기준이므로 전체 전류로 옮길 때는 접합 면적도 곱해야 한다.
          </p>
          <p className="leading-7">
            원문이 분석한 것은 접합의 전류 성분이고, 아래의 현대식 기호와 실리콘 가상 수치는 배우기 좋게 다시 적은 것이다.
          </p>
        </div>
        <ExplainedFormula
          question="전압을 0.5 V에서 0.6 V로 올리면 이상 접합의 전류는 얼마가 될까?"
          idea="전압이 열전압 25.85 mV만큼 오를 때마다 지수의 입력이 1씩 는다. 지수 값에서 1을 뺀 다음 포화 전류를 곱하면 전류가 나온다."
          formula={String.raw`I=I_s\left(e^{V/V_T}-1\right),\qquad V_T=\frac{kT}{q}`}
          annotatedFormula={String.raw`\underbrace{I}_{\text{접합 전류}}=\underbrace{I_s}_{\text{포화 전류}}\left(e^{\overbrace{V/V_T}^{\text{전압÷열전압}}}-1\right)`} mobileFormula={String.raw`\underbrace{I}_{\substack{\text{접합}\\[2pt]\text{전류}}}=\underbrace{I_s}_{\substack{\text{포화}\\[2pt]\text{전류}}}\left(e^{\overbrace{V/V_T}^{\text{전압÷열전압}}}-1\right)`}
          operations={[
            { expression: String.raw`0.5/0.02585\approx19.34`, annotation: "0.5 V를 열전압으로 나눈 값이 지수의 입력이다." },
            { expression: String.raw`I(0.5\,\mathrm V)\approx0.251\,\mathrm{mA}`, annotation: "괄호 안의 지수 값에서 1을 빼고, 가정한 1 pA를 곱한다." },
            { expression: String.raw`0.6/0.02585\approx23.21`, annotation: "0.1 V를 올리면 지수 입력이 약 3.87 커진다." },
            { expression: String.raw`I(0.6\,\mathrm V)\approx12.03\,\mathrm{mA}`, annotation: "같은 가정에서 전류는 약 47.9배가 된다." },
          ]}
          terms={[
            { symbol: "I", name: "단자 전류", description: "순방향을 양수로 잡은 전류이며 단위는 암페어다." },
            { symbol: "I_s", name: "포화 전류", description: "이 글에서 1 pA로 둔 가정값으로, 실제로는 소자마다 다르다." },
            { symbol: "V", name: "단자 전압", description: "왼쪽 p형 쪽 전위에서 오른쪽 n형 쪽 전위를 뺀 값이다." },
            { symbol: "V_T", name: "열전압", description: "300 K에서 약 25.85 mV. k는 볼츠만 상수, T는 절대온도, q는 기본 전하량이다." },
          ]}
          assumptions={["온도가 300 K로 일정하고 이상 계수가 1인 접합이다.", "직렬 저항·재결합·고전류 주입·항복의 영향은 무시한다.", "1 pA는 논문의 측정값이 아니라 이 글의 가정이다."]}
          interpretation="0.5 V에서는 약 0.251 mA, 0.6 V에서는 약 12.03 mA다. 역방향 −0.5 V에서는 지수 항이 거의 0이라 약 −1 pA만 남고, 0 V에서는 0 A다."
        />
        <CitationBlock
          source="W. Shockley, ‘The Theory of p-n Junctions in Semiconductors and p-n Junction Transistors,’ Bell System Technical Journal 28 (1949), 461쪽 식 (4.18)–(4.22)"
          citeKey={1}
          href="https://vtda.org/pubs/BSTJ/vol28-1949/articles/bstj28-3-435.pdf"
        >
          원문 461쪽 스캔에서 정공·전자 성분이 각각 전압에 따라 변하는 식 (4.18),
          (4.19)와 두 성분을 합친 식 (4.22)를 확인했다. 원문의 마지막 줄은
          I<sub>ps</sub>와 I<sub>ns</sub>의 합에 (e<sup>qv₀/kT</sup>−1)을
          곱한다. 여기서는 균일한 접합의 면적까지 곱한 합을 I<sub>s</sub>로 두고, qv₀/kT는 V/V<sub>T</sub>로
          썼다. 1 pA와 0.5·0.6 V는 원문의 측정값이 아니다.
        </CitationBlock>
        <div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            MIT 6.720J의 접합 강의도 같은 이상 전류식을 쓰면서, 순방향에서는 장벽이 낮아지고 역방향에서는 높아진다는 물리 설명을 나란히 둔다. 앞 절의 전하 그림과 이 식이 서로 다른 이야기가 아니라는 것을 확인할 수 있다.
          </p>
          <p className="leading-7">
            같은 가상 사례에서 0.1 V를 올렸을 뿐인데 전류비가 큰 것은 지수의 입력이 약 3.87 늘기 때문이다.
          </p>
          <p className="leading-7"><em>1 pA와 300 K를 같은 식에 넣으면 0.5 V와 0.6 V의 전류는 약 48배 차이가 나고, −0.5 V에서는 약 −1 pA가 된다.</em></p>
        </div>
        <CitationBlock
          source="MIT OpenCourseWare 6.720J, Lecture 14, p-n Junction Diode I–V Characteristics (2007), 강의안 17쪽"
          citeKey={2}
          href="https://ocw.mit.edu/courses/6-720j-integrated-microelectronic-devices-spring-2007/369ddf4748729cfe5fe48c7528fd1d42_lecture14.pdf"
        >
          강의안에서 이상 접합의 I–V 식과 순방향·역방향의 장벽 변화를 확인했다.
          원전을 대신하는 근거는 아니고, 현대 표기와 작동 조건을 맞춰 보려고
          읽은 교육용 자료다.
        </CitationBlock>
</section>

<section id="ratio" data-teach-level="6" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">9. 약 48배를 지수 항으로 검산하기</h2>
<ExponentLadderViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            Shockley 원문 461쪽 식 (4.22)의 마지막 줄은 <code>I₀(v₀)=(Ips+Ins)[e^(qv₀/kT)−1]</code>이다. 원문은 전류를 단위 면적 기준으로 다루며, 앞선 454쪽의 식 (3.12)만 봐도 이를 전류 밀도라고 밝혀 둔다.
          </p>
          <p className="leading-7">
            그래서 전체 단자 전류로 바꾸려면 균일한 접합 면적을 곱해야 한다. 본문의 Is는 그 면적까지 포함한 총 포화 전류이고, 1 pA는 가정한 값이다.
          </p>
          <p className="leading-7">
            두 순방향 전압에서 전류의 비를 내면 같은 Is가 약분되어, 정확한 비는 [e^(0.6/0.02585)−1]/[e^(0.5/0.02585)−1]이 된다. 두 지수 항이 1보다 훨씬 커서 −1을 무시하면 e^((0.6−0.5)/0.02585)=e^3.8685≈47.87이다. 앞에서 약 47.9배, 약 48배라고 쓴 값이 이것이다.
          </p>
        </div><TermCrossViz /><div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            이 근사는 두 순방향 전류가 기준 전류보다 충분히 클 때에만 맞는다. 0 V 근처에서 −1을 버리면 전류가 0이어야 한다는 조건을 잃어버린다. −0.5 V에서는 거꾸로 지수 항이 아주 작아져 I≈−Is가 남는다. 원문의 같은 식인데 살아남는 항이 다른 것이다.
          </p>
        </div>
</section>

<section id="limits" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">10. 켜짐의 기준과 이상식이 맞는 범위</h2>
<TurnOnCurveViz />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            ‘0.6 V가 되면 켜진다’고 흔히 외우지만, 이 가상 접합은 0.5 V에서도 0.251 mA를 흘린다. 전류가 얼마 이상일 때 켜졌다고 부를지는 회로가 정한다. 기준 전류 1 pA가 달라지거나 온도가 바뀌면 같은 전류를 얻는 데 필요한 전압도 달라진다.
          </p>
          <p className="leading-7">
            실제 접합에는 재결합, 직렬 저항, 높은 주입 수준, 표면 누설까지 더해진다. 0.6 V에서 12.03 mA라는 결과는 이상 모델로 계산한 값이지 제품이 보증하는 값이 아니다.
          </p>
          <p className="leading-7">
            역방향도 사정이 같다. 작고 안전한 역전압에서 −I<sub>s</sub>에 가까워진다는 모형을 정격 너머까지 늘려 써서는 안 된다. 역전압이 크면 항복이 시작될 수 있고, 실제 누설 전류는 온도와 결함에 민감하다. 회로를 설계할 때는 해당 소자의 데이터시트에서 전류·전압·온도 조건을 확인해야 한다.
          </p>
          <p className="leading-7"><em>이상식의 전류는 계산값이다. 실제 소자라면 온도와 정격, 누설과 항복 조건을 따로 확인해야 한다.</em></p>
        </div>
</section>

<section id="handoff" data-teach-level="7" className="scroll-mt-20">
<h2 className="mb-6 text-2xl font-bold">11. 방향과 전압을 바꾸면 어떻게 될까</h2>
<ShortExplainer spec={PN_HANDOFF_SHORT} />
<div className="prose prose-neutral my-6 max-w-none dark:prose-invert">
          <p className="leading-7">
            지금까지는 두 영역을 직접 붙이고 바깥 전압으로 경계의 장벽을 바꿨다. 다음에는 전극을 절연층 너머에 두어, 전류를 직접 넣지 않고도 표면에 모이는 전하를 바꿔 본다. 이 표면 제어가 뒤에서 다룰 스위치 소자의 바탕이다.
          </p>
          <p className="leading-7">
            접합 건너편의 소수 캐리어가 왜 전류식에 들어가는지 더 또렷이 보고 싶다면 <Link to="/electronics/semiconductors/bands-and-doping#count">도핑 글의 전자·정공 농도 계산</Link>을 다시 보면 된다.
          </p>
          <p className="leading-7"><strong>읽었다면 예측해 보자.</strong> 바깥 전압이 0 V인데도 접합 안에 전기장이 있는 까닭은 무엇일까? (답: 5·6절) 0.5 V에서 0.6 V로 올릴 때 전류는 왜 0.1 V만큼 선형으로 늘지 않을까? (답: 8·9절) 역방향 전압을 계속 높여도 −1 pA가 그대로일까? (답: 10절)</p>
        </div>
</section>
</div>;
}
