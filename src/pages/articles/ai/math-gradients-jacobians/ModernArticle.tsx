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
          {[['다른 입력을 고정하고 한 입력만 바꾼다', '편미분(partial derivative), ∂f/∂x', '입력 변화량이 0에 가까워질 때, 결과 변화량을 입력 변화량으로 나눈 비율의 극한'], ['결과 하나의 입력별 비율을 모은다', '기울기(gradient), ∇f', '입력 순서대로 모은 편미분 벡터'], ['같은 길이로 움직일 방향을 정한다', '단위 방향, u', '길이를 1로 맞춘 방향'], ['그 방향의 변화율을 구한다', '방향미분, Dᵤf', '선택한 방향으로 움직일 때의 비율'], ['여러 결과의 편미분을 행으로 놓는다', '야코비안(Jacobian), J', '결과별·입력별 변화율 행렬'], ['입력 변화를 표에 통과시킨다', 'JVP, Jv', '야코비안과 입력 벡터의 곱'], ['출력 쪽 비중을 입력 쪽으로 되돌린다', 'VJP, wᵀJ', '출력 벡터와 야코비안의 곱']].map(row=><tr key={row[0]} className="border-t border-border">{row.map(cell=><td key={cell} className="min-w-[190px] p-3 align-top">{cell}</td>)}</tr>)}
        </tbody></table></div>
        <p>첫 규칙은 f(x,y)=x²+3y, 두 결과를 내는 둘째 규칙은 F(x,y)=(x+y,xy)라고 적는다. 둘은 출력 개수가 다른 별개의 계산 예다. 행렬곱에서는 입력 변화와 기울기를 열벡터로 쓰고, (4,3)처럼 괄호로 적은 값은 좌표 순서를 나타낸다.</p>
        <p>용어는 각 값이 어느 쪽을 잇는지 짧게 적는 방법이다. 처음의 f와 현재 위치 (2,−1)부터 다시 계산해 보자.</p>
      </section>
      <section id="partials" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">7 · 다른 좌표를 고정하면 4와 3이 남는다</h2>
        <ShortExplainer spec={PARTIALS_HEAD_SHORT} />
        <p>y=−1로 고정하면 f(x,−1)=x²−3이다. x를 2에서 2+h로 바꾸면 함숫값은 4h+h²만큼 변한다. h가 0이 아닐 때 이 변화량을 h로 나누면 4+h다. 앞에서 h=0.01일 때 얻은 비율이 4.01인 이유다.</p>
        <p>h가 0에 가까워질 때 4+h의 극한은 4다. 이 값이 x에 대한 편미분이다. 이번에는 x=2로 고정하면 f(2,y)=4+3y다. y를 h만큼 바꾸면 함숫값은 3h만큼 변하고, h가 0이 아니면 비율은 언제나 3h/h=3이다. 따라서 y에 대한 편미분은 3이다.</p>
        <ExplainedFormula
          question="f(x,y)=x²+3y의 (2,−1)에서 x와 y를 하나씩 바꿀 때 변화율은 각각 얼마일까?"
          idea={<>x만 바꾸면 3y는 그대로이고, y만 바꾸면 x²은 그대로다. 바꾼 뒤의 함숫값에서 처음 값을 빼면 고정한 항이 사라진다.</>}
          formula={String.raw`\frac{\partial f}{\partial x}=2x,\qquad \frac{\partial f}{\partial y}=3`}
          annotatedFormula={String.raw`\begin{aligned}\frac{\partial f}{\partial x}&=\underbrace{2x}_{\substack{y\text{를 고정한}\\x\text{ 쪽 변화율}}}\\[4pt]\frac{\partial f}{\partial y}&=\underbrace{3}_{\substack{x\text{를 고정한}\\y\text{ 쪽 변화율}}}\end{aligned}`}
          operations={[
            { expression: String.raw`\partial f/\partial x`, annotation: ["y를 고정하고 x²을 미분한다. x가 2일 때의 값을 구한다."], calculation: "2x = 2 × 2 = 4" },
            { expression: String.raw`\partial f/\partial y`, annotation: ["x를 고정한다. y를 0.01 늘리면 3y는 0.03 늘어난다."], calculation: "0.03 ÷ 0.01 = 3" },
          ]}
          terms={[
            { symbol: String.raw`\partial`, name: "편미분 기호", description: "여러 입력 중 하나만 변수로 두고 미분한다는 뜻이다." },
            { symbol: "x,y", name: "입력 좌표", description: "함수 f에 넣는 두 수다. 어느 한쪽만 바꿔 결과에 미치는 영향을 살핀다." },
          ]}
          assumptions={["각 편미분을 계산할 때 나머지 좌표를 고정한다.", "좌표의 물리 단위와 척도가 다르면 기울기 크기를 그대로 비교하지 않는다."]}
          interpretation="(2,−1)에서 x에 대한 편미분은 2×2=4다. y에 대한 편미분은 어느 점에서나 3이다."
        />
        <p>f의 입력 순서는 x, y이므로 기울기도 ∇f=(4,3)이다. 순서를 뒤집은 (3,4)를 쓰면 앞의 0.06과 0.08을 다른 입력에 배정하는 셈이다. 두 비율을 알면 원하는 방향의 변화율도 구할 수 있다.</p>
      </section>
      <section id="gradient-direction" data-teach-level="4" className="space-y-6">
        <h2 className="text-2xl font-bold">8 · 방향의 두 성분에 4와 3을 곱해 더한다</h2>
        <GradientProjectionViz />
        <p>앞의 이동 (0.06,0.08)은 길이가 √(0.06²+0.08²)=0.1이다. 두 성분을 각각 0.1로 나누면 길이가 1인 방향 벡터 u=(3/5,4/5)가 된다.</p>
        <p>이 방향의 변화율은 4×3/5+3×4/5=24/5=4.8이다. 여기에 이동 길이 0.1을 곱하면 앞서 예측한 증가량 0.48이 나온다.</p>
        <p>그림의 첫 장면에서 초록 점은 수선의 발이다. 원점에서 이 점까지 u 방향으로 잰 거리가 4.8이다. 기울기 화살표의 길이는 √(4²+3²)=5다. 원점과 초록 점, 화살표 끝을 이으면 빗변이 5이고 한 변이 4.8인 직각삼각형이 된다. 따라서 수선의 길이는 √(5²−4.8²)=1.4다.</p>
        <ExplainedFormula
          question="왜 기울기와 방향 벡터의 내적이 그 방향의 변화율일까?"
          idea={<>단위 방향 u의 각 성분은 한 단위 길이만큼 움직일 때 해당 좌표가 얼마나 변하는지를 나타낸다. 각 편미분에 같은 좌표의 성분을 곱해 더하면 그 방향의 변화율이 나온다.</>}
          formula={String.raw`\begin{aligned}D_u f&=\nabla f\cdot u\\&=\sum_i\frac{\partial f}{\partial x_i}u_i\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}D_u f&=\underbrace{\nabla f\cdot u}_{\substack{u\text{ 방향의}\\\text{변화율}}}\\[6pt]&=\sum_i\underbrace{\frac{\partial f}{\partial x_i}}_{\text{편미분}}\underbrace{u_i}_{\text{방향 성분}}\end{aligned}`}
          operations={[
            { expression: String.raw`(\partial f/\partial x_i)u_i`, annotation: ["두 좌표의 편미분에 방향 벡터의 성분을 각각 곱한다."], calculation: "4 × 0.6 = 2.4, 3 × 0.8 = 2.4" },
            { expression: String.raw`\sum_i`, annotation: ["두 좌표의 기여를 더하면 그 방향의 변화율이 나온다."], calculation: "2.4 + 2.4 = 4.8" },
            { expression: String.raw`(\nabla f\cdot u)\times0.1`, annotation: ["∇f·u는 u 방향의 변화율 4.8이다. 이동 길이 0.1을 곱하면 f의 예상 증가량이 된다."], calculation: "4.8 × 0.1 = 0.48" },
          ]}
          terms={[
            { symbol: "u", name: "단위 방향 벡터", description: "방향만 비교하려고 길이를 1로 맞춘 벡터다." },
            { symbol: String.raw`D_u f`, name: "방향미분", description: "현재 점에서 u 방향으로 움직일 때의 변화율이다. 부호가 있는 수 하나로 나타낸다." },
            { symbol: String.raw`\nabla f`, name: "기울기", description: "각 편미분을 입력 순서대로 모은 벡터다." },
          ]}
          assumptions={["f가 해당 점에서 미분 가능하고 유클리드 내적을 쓴다.", "손실 함수가 휘어 있으면 기울기와 반대 방향으로 움직여도 보폭이 클 때는 손실이 늘 수 있다."]}
          interpretation="기울기가 0이 아닌 점에서 단위 방향끼리 비교하면 기울기와 같은 방향에서 변화율이 가장 크고 반대 방향에서 가장 작다."
        />
        <p>왜 각 기여를 더할까? 현재 점에서 f가 미분 가능하면 작은 이동의 변화는 4Δx+3Δy에 이동 길이보다 빨리 줄어드는 오차를 더한 것이다. Δx=t·u₁, Δy=t·u₂를 넣고 t로 나눈 뒤 t→0으로 보내면 4u₁+3u₂가 남는다. 이것이 내적 ∇f·u다.</p>
        <p>기울기의 길이는 √(4²+3²)=5이다. 원점에서 볼 때 수선의 발이 u 쪽에 있으면 변화율은 양수이고, 반대쪽에 있으면 음수다. 기울기와 같은 방향 (4/5,3/5)의 변화율은 5이고, 반대 방향 (−4/5,−3/5)의 변화율은 −5다. 기울기에 직각인 방향에서는 수선의 발이 원점에 놓여 변화율이 0이다.</p>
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
        <p>F(x,y)=(x+y,xy)의 현재 위치는 (2,3)이고 결과는 (5,6)이다. 합 x+y의 두 편미분은 1과 1이다. 곱 xy에서 x만 바꾸면 변화율은 고정한 y의 값인 3이다. y만 바꾸면 변화율은 고정한 x의 값인 2다. 첫 행에 합의 변화율 (1,1)을, 둘째 행에 곱의 변화율 (3,2)를 적으면 J=[[1,1],[3,2]]이다.</p>
        <ExplainedFormula
          question="두 입력 변화가 두 결과 변화로 어떻게 전달될까?"
          idea={<>두 입력의 변화량을 x, y 순서로 모은 열벡터를 v라고 하자. 야코비안 J의 각 행과 v를 내적하면 합과 곱이 얼마나 변할지 각각 예측할 수 있다.</>}
          formula={String.raw`\begin{aligned}J&=J_F(x,y)=\begin{bmatrix}1&1\\y&x\end{bmatrix}\\v&=\begin{bmatrix}\Delta x\\\Delta y\end{bmatrix}\\\Delta F&\approx Jv\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}J&=J_F(x,y)=\underbrace{\begin{bmatrix}1&1\\y&x\end{bmatrix}}_{\substack{j\text{행 }i\text{열}\\\partial F_j/\partial x_i}}\\[7pt]v&=\underbrace{\begin{bmatrix}\Delta x\\\Delta y\end{bmatrix}}_{\text{입력 변화}}\\[7pt]\underbrace{\Delta F}_{\text{실제 변화}}&\approx\underbrace{Jv}_{\text{1차 예측}}\end{aligned}`}
          operations={[
            { expression: String.raw`\partial F_j/\partial x_i`, annotation: ["합의 두 편미분은 첫 행에, 곱의 두 편미분은 둘째 행에 적는다."], calculation: "첫 행 (1, 1), 둘째 행 (3, 2)" },
            { expression: String.raw`v`, annotation: ["어느 행이든 같은 입력의 변화량을 x, y 순서로 넣는다."], calculation: "Δx = 0.01, Δy = −0.02" },
            { expression: String.raw`Jv`, annotation: ["행마다 두 기여를 더한다. 곱을 예측하는 둘째 행을 보자."], calculation: "0.03 − 0.04 = −0.01" },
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
        <p>입력을 (2,3)에서 (2.01,2.98)로 바꿨으므로 두 행에 같은 v=(0.01,−0.02)를 넣는다. 첫 행에서 예측한 합의 변화는 0.01−0.02=−0.01이다. 처음 합 5에서 0.01을 빼면 4.99다. 실제 합도 2.01+2.98=4.99다.</p>
        <p>둘째 행에서 x의 기여는 3×0.01=+0.03이고 y의 기여는 2×(−0.02)=−0.04다. 둘을 더하면 3×0.01+2×(−0.02)=−0.01이다. 처음 곱 6에서 0.01을 빼면 5.99다.</p>
        <p>두 행의 변화율은 다르지만, 이번에는 합과 곱이 모두 0.01씩 줄어들 것으로 예측했다. Jv=(−0.01,−0.01)을 처음의 (5,6)에 더하면 예상 결과는 (4.99,5.99)다.</p>
        <p>실제 곱은 2.01×2.98=5.9898이다. 왜 예측값보다 작을까? (2+0.01)×(3−0.02)를 펼치면 두 변화량끼리 곱한 항도 생긴다. 1차 예측에서 빠진 이 항은 ΔxΔy=0.01×(−0.02)=−0.0002다. 예측값에 더하면 5.99−0.0002=5.9898이다.</p>
        <p>따라서 실제 결과는 (4.99,5.9898)이고 실제 변화는 ΔF=(−0.01,−0.0102)다.</p>
        <AlgorithmBlock title="입력 변화가 결과로 전달되는 한 번의 계산 (의사코드)" input={['현재 입력 (2,3), 작은 입력 변화 v=(0.01,−0.02)', 'F₁=x+y, F₂=xy']} steps={[{code:'현재 결과 ← (2+3, 2×3) = (5,6)'},{code:'J의 첫 행 ← (1,1); 둘째 행 ← (y,x) = (3,2)',note:'행은 결과, 열은 입력 순서다.'},{code:'Jv ← (1×0.01+1×(−0.02), 3×0.01+2×(−0.02))'},{code:'예측 결과 ← (5,6)+(−0.01,−0.01)'}]} output="예측 (4.99,5.99), 실제 (4.99,5.9898)" />
        <p>JVP가 필요한 경우에는 모든 편미분을 메모리에 표로 만들 필요가 없다. 계산을 앞으로 따라가며 주어진 변화 방향의 기여만 전달하면 Jv가 나온다. 여기의 작은 표는 방향과 행·열을 확인하려고 명시적으로 적었다.</p>
        <p>두 행에 값을 놓고 곱한 결과가 확인됐다. 이 행·열 약속을 원문의 표기와 맞춰 보자.</p>
      </section>
      <section id="source" data-teach-level="5-6" className="space-y-6">
        <h2 className="text-2xl font-bold">10 · 원문의 방향미분 식과 야코비안에 같은 수를 넣는다</h2>
        <ShortExplainer spec={SOURCE_HEAD_SHORT} />
        <p><a href={OPENSTAX_DIRECTION} className="font-semibold text-primary underline">OpenStax Calculus Volume 3 §4.6 식 (4.38)</a>은 <code>Dᵤf(x,y)=∇f(x,y)·u</code>이다. f=x²+3y와 (2,−1), u=(3/5,4/5)를 넣으면 12/5+12/5=24/5다. 이 점에서 기울기의 길이는 5다. 같은 절의 정리 4.13을 적용하면 방향미분의 최댓값은 5이고 최솟값은 −5다. 여기 쓴 수치는 이 글의 가정에 따라 계산했다.</p>
        <p><a href={MATRIX_CALCULUS} className="font-semibold text-primary underline">Parr·Howard, The Matrix Calculus You Need For Deep Learning v3, §4.1의 7쪽</a>은 결과 m개와 입력 n개를 m행 n열로 모은다. 원문의 기울기는 각 행을 이루는 가로 벡터다. 이 글에서 기울기를 열벡터로 쓸 때는 그 벡터를 전치해 행에 놓는다.</p>
        <ExplainedFormula
          question="원문의 편미분 행렬에서 각 행은 무엇을 계산할까?"
          idea={<>결과 하나의 입력별 변화율을 한 행에 모은다. 같은 입력 변화에 각 행을 적용하면 결과마다 변화 예측 하나를 얻는다.</>}
          formula={String.raw`\frac{\partial\mathbf y}{\partial\mathbf x}=\begin{bmatrix}\nabla f_1(\mathbf x)\\\nabla f_2(\mathbf x)\\\vdots\\\nabla f_m(\mathbf x)\end{bmatrix}`}
          annotatedFormula={String.raw`\underbrace{\frac{\partial\mathbf y}{\partial\mathbf x}}_{m\text{행 }n\text{열}}=\begin{bmatrix}\underbrace{\nabla f_1(\mathbf x)}_{\text{결과 1의 입력별 변화율}}\\\vdots\\\underbrace{\nabla f_m(\mathbf x)}_{\text{결과 }m\text{의 입력별 변화율}}\end{bmatrix}`} mobileFormula={String.raw`\underbrace{\frac{\partial\mathbf y}{\partial\mathbf x}}_{m\text{행 }n\text{열}}=\begin{bmatrix}\underbrace{\nabla f_1(\mathbf x)}_{\substack{\text{결과 1의}\\[2pt]\text{입력별 변화율}}}\\\vdots\\\underbrace{\nabla f_m(\mathbf x)}_{\substack{\text{결과 }m\\[2pt]\text{의 입력별 변화율}}}\end{bmatrix}`}
          operations={[{expression:String.raw`\nabla f_i(\mathbf x)`,annotation:['결과 i의 편미분을 입력 순서대로','한 행에 모은다.']},{expression:String.raw`\partial\mathbf y/\partial\mathbf x`,annotation:['각 결과에 한 행씩 배정해','m행 n열 행렬을 만든다.']}]}
          terms={[{symbol:'m',name:'결과 개수',description:'F는 합과 곱을 돌려주므로 m=2다.'},{symbol:'n',name:'입력 개수',description:'입력은 x와 y이므로 n=2다.'},{symbol:String.raw`\nabla f_i`,name:'원문의 기울기 표기',description:'원문은 기울기를 행벡터로 쓴다. 이 글에서 쓰는 열벡터를 전치하면 같은 행벡터가 된다.'}]}
          assumptions={['원문의 분자 배치(numerator layout) 표기에 따라 결과를 행에, 입력을 열에 놓는다.','v3 7쪽에서 이 행렬에는 식 번호가 붙어 있지 않다.','f₁과 f₂에 넣는 함수는 이 글에서 가정한 예다.']}
          interpretation="원문의 굵은 x는 두 입력을 모은 벡터다. f₁=x+y, f₂=xy로 두고 (2,3)을 대입하면 첫 행은 (1,1), 둘째 행은 (3,2)가 된다."
        />
        <p>이 행렬에 같은 v=(0.01,−0.02)를 넣으면 다시 (−0.01,−0.01)을 얻는다. 표기를 전치해 쓰는 문헌에서는 벡터 방향과 곱 순서도 함께 바꿔야 한다.</p>
        <div id="paper-multivariable-gradient"><CitationBlock source="MIT OpenCourseWare 18.02SC · Gradient and Directional Derivatives" citeKey={1} href={MIT_MULTIVARIABLE}><Evidence problem="다변수 함수에서 좌표별 변화율로 원하는 방향의 변화율을 구한다." contribution="공개 강의와 연습 문제로 편미분, 기울기, 방향미분, 연쇄법칙의 관계를 설명한다." assumptions="해당 점에서 함수가 미분 가능하고 유클리드 좌표계를 쓴다고 가정한다." scope="18.02SC의 해당 단원에서 다룬 계산과 기하학적 해석에 한정한다." notClaim="다른 노름이나 다양체, 비매끄러운 최적화 문제에 같은 결론을 그대로 적용할 수는 없다." /></CitationBlock></div>
        <div id="paper-jacobian-calculus"><CitationBlock source="The Matrix Calculus You Need For Deep Learning" citeKey={2} href={MATRIX_CALCULUS}><Evidence problem="입력과 출력이 모두 벡터일 때 미분 행렬의 모양과 연쇄법칙의 곱셈 순서를 구별한다." contribution="딥러닝 예제로 기울기와 야코비안을 구하고 벡터에 연쇄법칙을 적용하는 과정을 보인다." assumptions="함수가 미분 가능하고 행렬은 원문의 분자 배치 표기를 따른다." scope="행렬 미분을 설명하는 글과 그 안에서 식을 유도한 예를 근거로 삼는다." notClaim="이 유도만으로 모든 자동미분 구현의 메모리 사용량이나 성능을 보장할 수는 없다." /></CitationBlock></div>

        <p>식의 위치와 모양을 맞췄다. 마지막으로 각 좌표만 따로 보는 방법의 한계와 반대 방향의 곱을 구별하자.</p>
      </section>
      <section id="boundaries" data-teach-level="7" className="space-y-6">
        <h2 className="text-2xl font-bold">11 · 좌표별 비율만 있거나 단위를 바꾸면 무엇이 달라질까</h2>
        <ShortExplainer spec={BOUNDARIES_HEAD_SHORT} />
        <CoordinateOnlyTrapViz />
        <p>편미분이 모두 있어도 전체 함수가 미분 가능한 것은 아니다. r(x,y)=xy/(x²+y²)로 두되 원점의 값만 0으로 정해 보자(가정). 두 좌표축에서는 항상 값이 0이라 원점의 두 편미분도 0이다. 그러나 x=y=t≠0으로 접근하면 값이 늘 1/2이다. 원점에서 연속조차 아니므로 작은 이동을 하나의 선형식과 더 작은 오차로 설명할 수 없다.</p>
        <UnitRescaleViz />
        <p>어느 방향에서 함숫값이 가장 빠르게 줄어드는지는 거리를 재는 단위에 따라 달라진다. 첫 사례의 x를 z=100x로 다시 표시하면 같은 함수는 f(z/100,y)=z²/10000+3y이다(가정). 같은 위치는 (z,y)=(200,−1)이고 기울기는 (0.04,3)이다. 원래의 (4,3)과 비교하면 두 성분의 크기 순서가 바뀐다.</p>
        <p>z가 1만큼 늘어나는 것은 x가 0.01만큼 늘어나는 것과 같은 이동이다. 1차로 예측한 증가량도 0.04×1=4×0.01=0.04로 같다. 실제 증가량은 앞에서 구한 0.0401이다.</p>
        <p>그래서 단위를 맞춰 재척도화하거나 이동 거리를 재는 기준을 명시해야 두 방향을 같은 기준으로 비교할 수 있다.</p>
        <JvpVjpFlowViz />
        <p>JVP는 입력 변화 v에 야코비안 J를 곱해 결과의 변화를 1차로 예측한다. 이 예측값이 Jv다. VJP는 결과 쪽에 부여한 비중 w를 받아 입력 쪽 기여 wᵀJ를 구한다. 위의 J에서 출력 비중을 w=(2,−1)로 두면 wᵀJ=(−1,0)이다(가정). 두 결과를 2F₁−F₂로 합친 값의 입력별 민감도다. JVP에 넣은 v=(0.01,−0.02)는 두 입력의 변화량이고, VJP에 넣은 w는 두 결과에 준 비중이다.</p>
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
