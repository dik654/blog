import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import SensitivityShapeViz from "./SensitivityShapeViz";
import { BLACKBOX_HEAD_SHORT, CASE_HEAD_SHORT, PICTURE_HEAD_SHORT, NEED_HEAD_SHORT, NAMES_HEAD_SHORT, PARTIALS_HEAD_SHORT, SOURCE_HEAD_SHORT, BOUNDARIES_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import GradientProjectionViz from "./viz/GradientProjectionViz";
import JacobianRowsViz from "./viz/JacobianRowsViz";
import ProductResidualViz from "./viz/ProductResidualViz";
import CoordinateOnlyTrapViz from "./viz/CoordinateOnlyTrapViz";
import UnitRescaleViz from "./viz/UnitRescaleViz";
import JvpVjpFlowViz from "./viz/JvpVjpFlowViz";

const MIT_MULTIVARIABLE = "https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/pages/2.-partial-derivatives/part-b-chain-rule-gradient-and-directional-derivatives/";
const MATRIX_CALCULUS = "https://arxiv.org/abs/1802.01528v3";
const OPENSTAX_DIRECTION = "https://openstax.org/books/calculus-volume-3/pages/4-6-directional-derivatives-and-the-gradient";

export default function GradientsJacobiansArticle() {
  return (
    <article className="space-y-16">
      <section id="overview" data-teach-level="S" className="space-y-6">
        <h2 className="text-2xl font-bold">1 · 바꿀 입력이 여러 개이면 변화의 원인을 어떻게 나눌까</h2>
        <SensitivityShapeViz />
        <p className="text-lg leading-8">
            모델의 오차는 수많은 숫자에 달려 있다. 여러 숫자를 한꺼번에 바꿔 결과가 줄었어도 각각이 얼마나 기여했는지는 바로 드러나지 않는다. 반면 하나씩 바꿔 본 비율을 모으면
            입력 여럿을 함께 움직일 때의 결과까지 예측할 수 있다.
          </p>
        <p>
            앞 글에서는 입력 하나의 작은 변화율을 구했다. 이번에는 입력 두 개에서 시작해 결과 하나가 변하는 방향을 찾고, 결과도 두 개이면 같은 정보를 표로 정리한다. 핵심은 각 숫자가
            어떤 입력과 어떤 결과를 잇는지다.
          </p>
        <p>계산 규칙은 고정하고 현재 위치 주변만 살핀다. 먼저 입력과 결과의 개수를 구별하자.</p>
        <p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p>
        <ol className="list-decimal space-y-2 pl-6"><li>f(x,y)=x²+3y의 (2,−1)에서 입력별 변화율은 4와 3일까?</li><li>(0.06,0.08)만큼 움직일 때 1차 변화 예측은 0.48일까?</li><li>결과가 둘이면 변화율도 결과마다 따로 모아야 할까?</li></ol>
        <p>답은 <strong>예, 예, 예</strong>다. 각 입력의 작은 기여를 결과별로 합치는 구조가 기울기와 야코비안의 핵심이다.</p>
        <ContentBoundary article="math-gradients-jacobians" />
      </section>
      <section id="black-box" data-teach-level="B" className="space-y-6">
        <h2 className="text-2xl font-bold">2 · 두 수를 받아 한 수를 돌려주는 계산을 살펴본다</h2>
        <ShortExplainer spec={BLACKBOX_HEAD_SHORT} />
        <p>첫째 수를 제곱하고 둘째 수의 세 배를 더하는 장치를 둔다(가정). 첫째 수 2와 둘째 수 −1을 넣으면 4−3=1이다. 입력은 둘이지만 결과는 하나다.</p>
        <p>첫째 수만 2.01로 바꾸면 결과가 1.0401이다. 처음의 2로 돌려놓고 둘째 수만 −0.99로 바꾸면 1.03이다(가정). 같은 0.01만큼 움직였어도 결과의 변화는 0.0401과 0.03으로 다르다.</p>
        <p>이 비교에서 첫째 수를 움직일 때 둘째 수를 고정한 것은 변화의 원인을 분리하기 위해서다. 두 입력을 동시에 바꾸는 경우는 각자의 비율을 얻은 뒤에 계산한다.</p>
      </section>
      <section id="case" data-teach-level="0" className="space-y-6">
        <h2 className="text-2xl font-bold">3 · 같은 0.01 이동이 0.0401과 0.03을 만든다</h2>
        <ShortExplainer spec={CASE_HEAD_SHORT} />
        <p>
            첫째 입력은 0.0401/0.01=4.01이고 둘째 입력은 0.03/0.01=3이다. 첫째 입력의 간격을 더 줄이면 비율이 4로 가까워지는 반면, 둘째 입력은 세 배 하는 규칙이라
            간격과 무관하게 3이다. 지금 위치의 두 비율을 입력 순서대로 적으면 4와 3이 된다.
          </p>
        <p>둘을 함께 움직이는 작은 예로 첫째 수를 0.06, 둘째 수를 0.08 늘려 보자(가정). 각 비율에 움직인 양을 곱해 더하면 변화 예측은 4×0.06+3×0.08=0.48이다. 실제 결과는 2.06²+3×(−0.92)=1.4836이므로 실제 변화는 0.4836이고 예측과 약간 다르다.</p>
        <p>결과가 둘인 계산도 뒤에서 확인한다. 두 입력의 합과 곱을 함께 돌려주는 규칙에 2와 3을 넣으면 결과는 5와 6이다(가정). 입력을 2.01과 2.98로 바꾸면 결과는 4.99와 5.9898이다. 한 결과의 변화가 아니라 각각의 변화를 구해야 한다.</p>
        <p>
            한 결과에서는 입력별 기여를 더했고, 결과가 둘이면 그 합산을 결과마다 따로 한다. 두 경우의 숫자를 그대로 둔 채 표의 역할을 보자.
          </p>
      </section>
      <section id="picture" data-teach-level="1" className="space-y-6">
        <h2 className="text-2xl font-bold">4 · 입력별 기여를 모아 결과별로 합친다</h2>
        <ShortExplainer spec={PICTURE_HEAD_SHORT} />
        <p>
            4는 첫째 입력과 결과를 잇고 3은 둘째 입력과 같은 결과를 잇는다. 결과가 두 개라면 이런 관계도 두 묶음이 된다. 입력 순서나 결과 순서를 바꾸면 숫자를 놓는 위치도
            함께 바꾼다.
          </p>
        <div className="grid gap-4 border-y border-border py-5 sm:grid-cols-3" aria-label="입력 변화의 기여를 합하는 흐름">
          <p><strong>어느 입력을 움직이나?</strong><br />첫째 0.06, 둘째 0.08</p>
          <p><strong>각각 몇 배로 전달되나?</strong><br />현재 위치에서 4배, 3배</p>
          <p><strong>예상한 증가량은?</strong><br />0.24+0.24=0.48</p>
        </div>
        <p>전달 비율을 모으는 구조가 보인다. 이제 같은 표로 방향을 비교할 때 필요한 조건을 확인하자.</p>
      </section>
      <section id="need" data-teach-level="2" className="space-y-6">
        <h2 className="text-2xl font-bold">5 · 순서와 이동 길이를 맞춰야 방향을 비교할 수 있다</h2>
        <ShortExplainer spec={NEED_HEAD_SHORT} />
        <p>0.06과 0.08의 순서를 바꾸면 예측도 4×0.08+3×0.06=0.50으로 바뀐다. 값 두 개가 있다는 정보만으로는 부족하고, 각 값이 어느 입력을 가리키는지 정해야 한다.</p>
        <p>더 멀리 움직인 결과가 더 많이 변했다고 해서 그 방향이 더 민감하다고 말할 수도 없다. 0.06과 0.08을 각각 두 배 하면 방향은 같지만 이동 길이와 1차 변화 예측은 두 배다. 방향만 비교하려면 이동 길이를 같은 기준으로 맞춘다.</p>
        <p>현재 위치도 유지해야 한다. 첫째 입력을 제곱하므로 첫째 입력의 위치가 바뀌면 전달 비율이 달라진다. 표는 계산 장치에 영구히 붙은 상수가 아니라 특정 위치에서 만든 요약이다.</p>
        <p>결과마다 기여를 따로 모으는 이유도 있다. 합 5와 곱 6을 하나의 숫자로 더해 버리면 각각이 얼마나 변했는지 알 수 없다. 두 결과를 어떤 비중으로 합쳐 평가할지는 별도로 정하는 선택이다. 지금은 입력마다 두 결과를 어떻게 바꾸는지까지 남겨 두어야 나중에 그 선택에 맞춰 다시 계산할 수 있다.</p>
        <p>한 결과 안에서 입력들의 기여를 더하는 일과 여러 결과를 하나의 점수로 합치는 일은 구별한다. 첫 번째 계산에서는 결과가 0.48만큼 늘어날 것으로 예측했고, 실제로는 0.4836만큼 늘었다. 합과 곱의 계산에서는 각 결과마다 그런 변화량을 하나씩 구한다.</p>
        <p>입력을 하나씩 움직이는 작업, 비율을 모은 표, 길이를 맞춘 방향에 이제 수학의 이름을 붙이자.</p>
      </section>
      <section id="names" data-teach-level="3" className="space-y-6">
        <h2 className="text-2xl font-bold">6 · 편미분을 모으면 기울기와 야코비안이 된다</h2>
        <ShortExplainer spec={NAMES_HEAD_SHORT} />
        <div className="overflow-x-auto"><table className="w-full min-w-[660px] text-sm"><thead><tr><th className="p-3 text-left">이미 한 일</th><th className="p-3 text-left">이름과 표기</th><th className="p-3 text-left">뜻</th></tr></thead><tbody>
          {[['나머지를 고정하고 입력 하나를 움직인다', '편미분(partial derivative), ∂f/∂x', '선택한 좌표의 변화율'], ['결과 하나의 입력별 비율을 모은다', '기울기(gradient), ∇f', '입력 순서대로 모은 편미분 벡터'], ['같은 길이로 움직일 방향을 정한다', '단위 방향, u', '길이를 1로 맞춘 방향'], ['그 방향의 변화율을 구한다', '방향미분, Dᵤf', '선택한 방향으로 움직일 때의 비율'], ['여러 결과의 편미분을 행으로 놓는다', '야코비안(Jacobian), J', '결과별·입력별 변화율 행렬'], ['입력 변화를 표에 통과시킨다', 'JVP, Jv', '야코비안과 입력 벡터의 곱'], ['출력 쪽 비중을 입력 쪽으로 되돌린다', 'VJP, wᵀJ', '출력 벡터와 야코비안의 곱']].map(row=><tr key={row[0]} className="border-t border-border">{row.map(cell=><td key={cell} className="min-w-[190px] p-3 align-top">{cell}</td>)}</tr>)}
        </tbody></table></div>
        <p>첫 규칙은 f(x,y)=x²+3y, 두 결과를 내는 둘째 규칙은 F(x,y)=(x+y,xy)라고 적는다. 둘은 출력 개수가 다른 별개의 계산 예다. 행렬곱에서는 입력 변화와 기울기를 열벡터로 쓰고, (4,3)처럼 괄호로 적은 값은 좌표 순서를 나타낸다.</p>
        <p>용어는 각 값이 어느 쪽을 잇는지 짧게 적는 방법이다. 처음의 f와 현재 위치 (2,−1)부터 다시 계산해 보자.</p>
      </section>
      <section id="partials" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">7 · 다른 좌표를 고정하면 4와 3이 남는다</h2>
        <ShortExplainer spec={PARTIALS_HEAD_SHORT} />
        <p>
            y=−1을 고정하면 f(x,−1)=x²−3이다. x=2에서 x를 h만큼 늘릴 때 변화는 4h+h²이고, h로 나눈 뒤 간격을 줄이면 4가 남는다. x=2를 고정하면
            f(2,y)=4+3y이므로 y 변화 h는 결과 변화 3h를 만들고 그 비율은 3이다.
          </p>
        <ExplainedFormula
          question="f(x,y)=x²+3y의 (2,−1)에서 두 손잡이는 각각 얼마나 민감할까?"
          idea={<>한 번에는 좌표 하나만 움직인다. 고정한 좌표의 항은 그 편미분에서 상수로 취급한다.</>}
          formula={String.raw`\frac{\partial f}{\partial x}=2x,\qquad \frac{\partial f}{\partial y}=3`}
          annotatedFormula={String.raw`\begin{aligned}\frac{\partial f}{\partial x}&=\underbrace{2x}_{\substack{y\text{를 고정하고}\\x\text{만 움직인 rate}}}\\[4pt]\frac{\partial f}{\partial y}&=\underbrace{3}_{\substack{x\text{를 고정하고}\\y\text{만 움직인 rate}}}\end{aligned}`}
          operations={[
            { expression: String.raw`\partial f/\partial x`, annotation: ["y 이동을 0으로 고정하고", "x 방향 변화만 분리"] },
            { expression: String.raw`\partial f/\partial y`, annotation: ["x 이동을 0으로 고정하고", "y 방향 변화만 분리"] },
          ]}
          terms={[
            { symbol: String.raw`\partial`, name: "Partial symbol", description: "여러 입력 중 선택한 좌표에 대한 미분임을 표시한다." },
            { symbol: "x,y", name: "Input coordinates", description: "서로 독립적으로 움직여 보는 두 손잡이다." },
          ]}
          assumptions={["각 편미분을 계산할 때 나머지 좌표를 고정한다.", "좌표의 물리 단위와 척도가 다르면 기울기 크기를 그대로 비교하지 않는다."]}
          interpretation="(2,−1)에서 x 손잡이의 국소 변화율은 4, y 손잡이는 3이다."
        />
        <p>f의 입력 순서는 x, y이므로 기울기도 ∇f=(4,3)이다. 순서를 뒤집은 (3,4)를 쓰면 앞의 0.06과 0.08을 다른 입력에 배정하는 셈이다. 이제 이 두 비율로 임의의 방향을 계산하자.</p>
      </section>
      <section id="gradient-direction" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">8 · 방향의 두 성분에 4와 3을 곱해 더한다</h2>
        <GradientProjectionViz />
        <p>
            앞의 이동 (0.06,0.08)은 길이가 √(0.06²+0.08²)=0.1이다. 길이 1로 맞추면 u=(3/5,4/5)이고 이 방향의 변화율은
            4×3/5+3×4/5=24/5=4.8이다. 다시 이동 길이 0.1을 곱하면 앞서 구한 변화 예측 0.48이 나온다.
          </p>
        <ExplainedFormula
          question="왜 기울기와 방향 벡터의 내적이 그 방향의 변화율일까?"
          idea={<>작은 이동 Δx를 방향 u의 배수로 두면 각 좌표 변화에 해당 편미분을 곱해 더한다. 내적이 바로 이 좌표별 기여의 합이다.</>}
          formula={String.raw`\begin{aligned}D_u f&=\nabla f\cdot u\\&=\sum_i\frac{\partial f}{\partial x_i}u_i\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}D_u f&=\underbrace{\nabla f\cdot u}_{\substack{\text{방향 }u\text{로}\\\text{gradient를 투영}}}\\[6pt]&=\sum_i\underbrace{\frac{\partial f}{\partial x_i}}_{\text{slope }i}\underbrace{u_i}_{\text{move }i}\end{aligned}`}
          operations={[
            { expression: String.raw`(\partial f/\partial x_i)u_i`, annotation: ["coordinate i의 local slope에", "그 coordinate로 움직인 비율을 곱함"] },
            { expression: String.raw`\sum_i`, annotation: ["모든 coordinate가 만든", "output 변화 contribution을 합산"] },
            { expression: String.raw`\nabla f\cdot u`, annotation: ["gradient에서", "선택한 방향 성분만 projection"] },
          ]}
          terms={[
            { symbol: "u", name: "Unit direction", description: "길이 1로 맞춘 이동 방향이다." },
            { symbol: String.raw`D_u f`, name: "Directional derivative", description: "u 방향의 국소 변화율(스칼라)이다." },
            { symbol: String.raw`\nabla f`, name: "Gradient", description: "모든 좌표의 편미분을 모은 벡터다." },
          ]}
          assumptions={["f가 해당 점에서 미분 가능하고 유클리드 내적을 쓴다.", "유한한 걸음에서는 곡률 때문에 음의 기울기 방향 이동도 손실 감소를 보장하지 않을 수 있다."]}
          interpretation="단위 방향 가운데 기울기와 같은 방향이 내적을 가장 크게 만들고, 반대 방향이 국소 감소를 가장 크게 만든다."
        />
        <p>왜 각 기여를 더할까? 현재 점에서 f가 미분 가능하면 작은 이동의 변화는 4Δx+3Δy에 이동 길이보다 빨리 줄어드는 오차를 더한 것이다. Δx=t·u₁, Δy=t·u₂를 넣고 t로 나눈 뒤 t→0으로 보내면 4u₁+3u₂가 남는다. 이것이 내적 ∇f·u다.</p>
        <p>기울기의 길이는 √(4²+3²)=5이다. 같은 길이의 방향 중 ∇f와 나란한 (4/5,3/5)가 변화율 5를, 반대인 (−4/5,−3/5)가 −5를 만든다. 앞의 (3/5,4/5)는 방향이 조금 달라 4.8이었다.</p>
        <ProgressiveDetail title="왜 다른 단위 방향은 5보다 큰 변화율을 만들 수 없을까" preview="코시–슈바르츠 부등식으로 내적의 절댓값은 두 길이의 곱을 넘지 않는다. 단위 방향에서는 상한이 기울기 길이 5다.">
          <p><a className="font-semibold text-primary underline" href="/cs/ai/math-vectors-inner-products#cauchy-schwarz">코시–슈바르츠 부등식</a>은 |∇f·u|≤‖∇f‖‖u‖이다. ‖u‖=1로 정했으므로 상한은 5다. 같은 방향일 때 +5, 반대일 때 −5로 등호가 성립한다. 기울기가 0이면 모든 방향의 1차 변화율도 0이며, 이 정보만으로는 감소 방향 하나를 고를 수 없다.</p>
        </ProgressiveDetail>
        <p>이 결론은 미분 가능한 점에서 보통의 유클리드 길이로 단위 방향을 비교할 때의 국소 결과다. 유한한 한 걸음의 크기까지 정해 주지는 않는다. 그 크기를 정하는 문제는 <a className="font-semibold text-primary underline" href="/cs/ai/math-gradient-descent-convergence">경사하강법의 수렴</a>에서 다룬다.</p>
        <p>결과 하나에서는 벡터 하나로 충분했다. 결과가 둘인 두 번째 가정 사례에서는 결과마다 이 계산을 반복한다.</p>
      </section>
      <section id="jacobian" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">9 · 합과 곱의 변화는 서로 다른 행에서 계산한다</h2>
        <JacobianRowsViz />
        <p><Link className="font-semibold text-primary underline" to="/cs/ai/math-functions-derivatives-gradients#chain-rule">연쇄법칙 그림</Link>에서는 한 입력의 변화가 두 함수를 차례로 지났다. 여기서는 x와 y가 모두 입력이고, 두 수의 합과 곱이 결과다. 두 입력을 동시에 바꿀 때 각 입력의 기여를 같은 행에서 더해 결과별 변화를 예측한다.</p>
        <p>F(x,y)=(x+y,xy)의 현재 위치는 (2,3)이고 결과는 (5,6)이다. 합 x+y의 두 편미분은 1과 1이다. 곱 xy는 y를 고정하고 x를 움직이면 비율이 y=3, x를 고정하고 y를 움직이면 비율이 x=2다. 결과 순서대로 행을 쌓으면 J=[[1,1],[3,2]]이다.</p>
        <ExplainedFormula
          question="두 입력 변화가 두 결과 변화로 어떻게 전달될까?"
          idea={<>두 입력의 변화량을 x, y 순서로 모은 열벡터를 v라고 하자. 야코비안 J의 각 행과 v를 내적하면 합과 곱이 얼마나 변할지 각각 예측할 수 있다.</>}
          formula={String.raw`\begin{aligned}J&=J_F(x,y)=\begin{bmatrix}1&1\\y&x\end{bmatrix}\\v&=\begin{bmatrix}\Delta x\\\Delta y\end{bmatrix}\\\Delta F&\approx Jv\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}J&=J_F(x,y)=\underbrace{\begin{bmatrix}1&1\\y&x\end{bmatrix}}_{\substack{j\text{행 }i\text{열}\\\partial F_j/\partial x_i}}\\[7pt]v&=\underbrace{\begin{bmatrix}\Delta x\\\Delta y\end{bmatrix}}_{\text{입력 변화}}\\[7pt]\underbrace{\Delta F}_{\text{실제 변화}}&\approx\underbrace{Jv}_{\text{1차 예측}}\end{aligned}`}
          operations={[
            { expression: String.raw`\partial F_j/\partial x_i`, annotation: ["결과 j를 입력 i에 대해 편미분해", "행렬의 j행 i열에 적는다."] },
            { expression: String.raw`Jv`, annotation: ["각 열의 변화율에 그 입력의 이동량을 곱하고", "같은 행에서 두 기여를 더한다."] },
          ]}
          terms={[
            { symbol: "J", name: "야코비안", description: "첫 행에는 합의 변화율을, 둘째 행에는 곱의 변화율을 적는다. 두 열은 각각 입력 x와 y에 해당한다." },
            { symbol: "v", name: "입력 변화 벡터", description: "x의 변화량 Δx와 y의 변화량 Δy를 순서대로 적은 열벡터다." },
            { symbol: String.raw`\Delta F`, name: "실제 변화", description: "입력을 바꾼 뒤의 합과 곱에서 처음의 합과 곱을 각각 뺀 값이다." },
            { symbol: "Jv", name: "변화 예측", description: "두 결과의 변화를 현재 위치의 변화율로 어림한 값이다." },
          ]}
          assumptions={["이 글은 결과가 행이고 입력이 열인 야코비안 표기를 쓴다.", "입력 변화 벡터 v의 길이가 충분히 작고 F가 해당 점에서 미분 가능하다."]}
          interpretation="두 입력의 변화량을 더하면 합의 실제 변화와 정확히 맞는다. 곱에서는 두 입력의 변화량을 곱한 항이 1차 예측에서 빠진다."
        />
        <ProductResidualViz />
        <p>
            같은 입력 변화 v=(0.01,−0.02)를 두 행에 적용하면 첫 행은 0.01−0.02=−0.01, 둘째 행은 3×0.01+2×(−0.02)=−0.01이다.
            변화 예측 Jv=(−0.01,−0.01)을 처음의 (5,6)에 더하면 예상 결과는 (4.99,5.99)다.
            실제 결과는 (4.99,5.9898)이므로 실제 변화는 ΔF=(−0.01,−0.0102)다. 곱의 실제 변화에서 예측값을 빼면 −0.0002가 남는다. 곱을 전개할 때 생략한 항 ΔxΔy=0.01×(−0.02)=−0.0002가 이 차이를 만든다.
          </p>
        <AlgorithmBlock title="입력 변화가 결과로 전달되는 한 번의 계산 (의사코드)" input={['현재 입력 (2,3), 작은 입력 변화 v=(0.01,−0.02)', 'F₁=x+y, F₂=xy']} steps={[{code:'현재 결과 ← (2+3, 2×3) = (5,6)'},{code:'J의 첫 행 ← (1,1); 둘째 행 ← (y,x) = (3,2)',note:'행은 결과, 열은 입력 순서다.'},{code:'Jv ← (1×0.01+1×(−0.02), 3×0.01+2×(−0.02))'},{code:'예측 결과 ← (5,6)+(−0.01,−0.01)'}]} output="예측 (4.99,5.99), 실제 (4.99,5.9898)" />
        <p>JVP가 필요한 경우에는 모든 편미분을 메모리에 표로 만들 필요가 없다. 계산을 앞으로 따라가며 주어진 변화 방향의 기여만 전달하면 Jv가 나온다. 여기의 작은 표는 방향과 행·열을 확인하려고 명시적으로 적었다.</p>
        <p>두 행에 값을 놓고 곱한 결과가 확인됐다. 이 행·열 약속을 원문의 표기와 맞춰 보자.</p>
      </section>
      <section id="source" data-teach-level="5-6" className="space-y-6">
        <h2 className="text-2xl font-bold">10 · 원문의 방향미분 식과 야코비안에 같은 수를 넣는다</h2>
        <ShortExplainer spec={SOURCE_HEAD_SHORT} />
        <p><a href={OPENSTAX_DIRECTION} className="font-semibold text-primary underline">OpenStax Calculus Volume 3 §4.6 식 (4.38)</a>은 <code>Dᵤf(x,y)=∇f(x,y)·u</code>이다. f=x²+3y와 (2,−1), u=(3/5,4/5)를 넣으면 12/5+12/5=24/5다. 같은 절 정리 4.13의 최대·최소 방향미분은 여기서 기울기 길이 5와 −5가 된다. 이 수치는 우리의 가정 사례이며 교재의 다른 수치 예제를 가져온 것이 아니다.</p>
        <p><a href={MATRIX_CALCULUS} className="font-semibold text-primary underline">Parr·Howard, The Matrix Calculus You Need For Deep Learning v3, §4.1의 7쪽</a>은 결과 m개와 입력 n개를 m행 n열로 모은다. 원문의 기울기는 각 행을 이루는 가로 벡터다. 이 글에서 기울기를 열벡터로 쓸 때는 그 벡터를 전치해 행에 놓는다.</p>
        <ExplainedFormula
          question="원문의 편미분 행렬에서 각 행은 무엇을 계산할까?"
          idea={<>결과 하나의 입력별 변화율을 한 행에 모은다. 같은 입력 변화에 각 행을 적용하면 결과마다 변화 예측 하나를 얻는다.</>}
          formula={String.raw`\frac{\partial\mathbf y}{\partial\mathbf x}=\begin{bmatrix}\nabla f_1(\mathbf x)\\\nabla f_2(\mathbf x)\\\vdots\\\nabla f_m(\mathbf x)\end{bmatrix}`}
          annotatedFormula={String.raw`\underbrace{\frac{\partial\mathbf y}{\partial\mathbf x}}_{m\text{행 }n\text{열}}=\begin{bmatrix}\underbrace{\nabla f_1(\mathbf x)}_{\text{결과 1의 입력별 변화율}}\\\vdots\\\underbrace{\nabla f_m(\mathbf x)}_{\text{결과 }m\text{의 입력별 변화율}}\end{bmatrix}`} mobileFormula={String.raw`\underbrace{\frac{\partial\mathbf y}{\partial\mathbf x}}_{m\text{행 }n\text{열}}=\begin{bmatrix}\underbrace{\nabla f_1(\mathbf x)}_{\substack{\text{결과 1의}\\[2pt]\text{입력별 변화율}}}\\\vdots\\\underbrace{\nabla f_m(\mathbf x)}_{\substack{\text{결과 }m\\[2pt]\text{의 입력별 변화율}}}\end{bmatrix}`}
          operations={[{expression:String.raw`\nabla f_i(\mathbf x)`,annotation:['원문에서 결과 i의 편미분을','가로 한 행으로 모음']},{expression:String.raw`\partial\mathbf y/\partial\mathbf x`,annotation:['m개 결과와 n개 입력의 관계를','m행 n열로 놓음']}]}
          terms={[{symbol:'m',name:'결과 개수',description:'우리 F는 합과 곱 두 결과이므로 2이다.'},{symbol:'n',name:'입력 개수',description:'x와 y 두 입력이므로 2이다.'},{symbol:String.raw`\nabla f_i`,name:'원문 표기의 행 기울기',description:'원문은 가로 벡터를 쌓는다. 열 기울기 표기와는 전치 관계이다.'}]}
          assumptions={['원문의 numerator layout을 그대로 적었다.','식 자체에 번호가 없는 v3 7쪽 행렬이다.','아래의 f₁과 f₂ 대입은 우리의 가정 사례이다.']}
          interpretation="원문 f₁에 x+y, f₂에 xy를 놓고 입력 (2,3)을 대입하면 첫 행 (1,1), 둘째 행 (3,2)가 된다. 원문의 굵은 x는 이 글의 두 입력 전체를 뜻한다."
        />
        <p>이 행렬에 같은 v=(0.01,−0.02)를 넣으면 다시 (−0.01,−0.01)을 얻는다. 표기를 전치해 쓰는 문헌에서는 벡터 방향과 곱 순서도 함께 바꿔야 한다.</p>
        <div id="paper-multivariable-gradient"><CitationBlock source="MIT OpenCourseWare 18.02SC · Gradient and Directional Derivatives" citeKey={1} href={MIT_MULTIVARIABLE}><Evidence problem="다변수 함수의 coordinate별 rate를 방향과 기하로 연결하는 문제" contribution="Partial derivative·gradient·directional derivative·chain rule를 공개 강의와 문제로 설명" assumptions="명시된 multivariable differentiability와 Euclidean coordinate 조건" scope="18.02SC 해당 단원의 계산·기하" notClaim="Arbitrary norm·manifold·nonsmooth optimization의 보편적 결과가 아님" /></CitationBlock></div>
        <div id="paper-jacobian-calculus"><CitationBlock source="The Matrix Calculus You Need For Deep Learning" citeKey={2} href={MATRIX_CALCULUS}><Evidence problem="Vector input·output derivative의 shape와 chain rule convention 혼동" contribution="Gradient·Jacobian과 vectorized chain rule를 deep-learning example에 맞춰 정리" assumptions="논문이 선언한 numerator-layout convention과 differentiability" scope="Matrix calculus tutorial과 worked derivation" notClaim="모든 autodiff implementation의 memory·performance contract가 아님" /></CitationBlock></div>

        <p>식의 위치와 모양을 맞췄다. 마지막으로 각 좌표만 따로 보는 방법의 한계와 반대 방향의 곱을 구별하자.</p>
      </section>
      <section id="boundaries" data-teach-level="7" className="space-y-6">
        <h2 className="text-2xl font-bold">11 · 좌표별 비율만 있거나 단위를 바꾸면 무엇이 달라질까</h2>
        <ShortExplainer spec={BOUNDARIES_HEAD_SHORT} />
        <CoordinateOnlyTrapViz />
        <p>편미분이 모두 있어도 전체 함수가 미분 가능한 것은 아니다. r(x,y)=xy/(x²+y²)로 두되 원점의 값만 0으로 정해 보자(가정). 두 좌표축에서는 항상 값이 0이라 원점의 두 편미분도 0이다. 그러나 x=y=t≠0으로 접근하면 값이 늘 1/2이다. 원점에서 연속조차 아니므로 작은 이동을 하나의 선형식과 더 작은 오차로 설명할 수 없다.</p>
        <UnitRescaleViz />
        <p>
            어느 방향을 빠르게 줄일지도 좌표 단위에 영향을 받는다. 첫 사례의 x를 z=100x로 다시 표시하면 같은 함수는 f(z/100,y)=z²/10000+3y이다(가정). 같은
            위치는 (z,y)=(200,−1)이고 기울기 성분은 (0.04,3)이다. 원래의 (4,3)과 크기 순서가 바뀌었지만 z의 1 이동은 x의 0.01 이동과 같은 변화이고,
            비율도 0.04×1=4×0.01로 같다.
          </p>
        <p>그래서 단위를 맞춰 재척도화하거나 이동 거리를 재는 기준을 명시해야 두 방향을 같은 기준으로 비교할 수 있다.</p>
        <JvpVjpFlowViz />
        <p>JVP는 입력 변화 v를 앞으로 보내 결과 변화 Jv를 구한다. VJP는 결과 쪽에 부여한 비중 w를 받아 입력 쪽 기여 wᵀJ를 구한다. 위의 J에서 출력 비중을 w=(2,−1)로 두면 wᵀJ=(−1,0)이다(가정). 두 결과를 2F₁−F₂로 합친 값의 입력별 민감도다. 입력 쪽 .01과 −.02를 넣은 JVP와는 시작하는 벡터의 의미가 다르다.</p>
        <p>일반적으로 J가 m행 n열이면 JVP의 v는 입력 쪽 길이 n, Jv는 출력 쪽 길이 m이다. VJP의 w는 출력 쪽 길이 m이고 wᵀJ는 입력 쪽 길이 n인 행벡터다. 열벡터로 돌려주면 Jᵀw로 표기한다. VJP도 계산을 역순으로 따라가며 필요한 기여만 합칠 수 있어 전체 J 저장이 필수는 아니다.</p>
        <p>그 역순 전달을 실제 계산 경로에서 누적하는 방법은 <a className="font-semibold text-primary underline" href="/cs/ai/reverse-mode-autodiff">역방향 자동미분</a>에서 설명한다. 이렇게 얻은 기울기를 얼마만큼의 변경으로 바꿀지는 <a className="font-semibold text-primary underline" href="/cs/ai/optimizers">옵티마이저</a>의 역할이다.</p>
        <ol className="list-decimal space-y-3 pl-6">
          <li>기울기 (4,3)에서 방향 (3/5,4/5)보다 (4/5,3/5)의 증가율이 큰 이유는 무엇일까? (답: 8절)</li>
          <li>Jv의 곱 결과가 (−0.01,−0.01)인데 실제 곱 xy의 변화는 −0.0102이다. 남은 항은 무엇일까? (답: 9절)</li>
          <li>두 좌표축에서 각각 미분계수가 0이면 모든 방향에서 연속이라고 결론 내릴 수 있을까? (답: 11절)</li>
        </ol>
      </section>
    </article>
  );
}

function Evidence({ problem, contribution, assumptions, scope, notClaim }: { problem: string; contribution: string; assumptions: string; scope: string; notClaim: string }) { return <div className="space-y-2"><p><strong>문제:</strong> {problem}</p><p><strong>핵심 아이디어:</strong> {contribution}</p><p><strong>중요 가정:</strong> {assumptions}</p><p><strong>근거 범위:</strong> {scope}</p><p><strong>일반화 금지:</strong> {notClaim}</p></div>; }
