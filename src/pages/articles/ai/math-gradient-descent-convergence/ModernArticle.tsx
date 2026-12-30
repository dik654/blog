import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ProgressiveDetail from "@/components/articles/progressive-detail";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { GD_NAMES, GD_NEED, GD_PICTURE, GD_UPDATE } from "./viz/sections.shorts";
import DescentDynamicsViz from "./DescentDynamicsViz";
import BoundTermsViz from "./viz/BoundTermsViz";
import BoundVsActualViz from "./viz/BoundVsActualViz";
import DescentBoundViz from "./viz/DescentBoundViz";
import GapContractionViz from "./viz/GapContractionViz";
import OvershootViz from "./viz/OvershootViz";
import RegradientViz from "./viz/RegradientViz";
import StationaryShapesViz from "./viz/StationaryShapesViz";
import StepFactorViz from "./viz/StepFactorViz";
import StopSignalViz from "./viz/StopSignalViz";

const MIT = "https://ocw.mit.edu/courses/18-065-matrix-methods-in-data-analysis-signal-processing-and-machine-learning-spring-2018/resources/lecture-22-gradient-descent-downhill-to-a-minimum/";
const BOYD = "https://web.stanford.edu/~boyd/cvxbook/bv_cvxbook.pdf";

export default function GradientDescentConvergenceArticle() {
  return <article className="space-y-16">
    <section id="overview" data-teach-level="S" className="space-y-6">
      <h2 className="text-2xl font-bold">1 · 낮아지는 방향을 알아도 멀리 가면 점수가 커질 수 있다</h2>
      <DescentDynamicsViz />
      <p className="text-lg leading-8">현재 위치에서 점수가 어느 쪽으로 커지는지 알면 그 반대로 조금 움직여 볼 수 있다. 다만 방향을 맞췄다고 다음 점수가 줄어든다는 보장까지 생기지는 않는다. 이동 거리가 너무 크면 가장 낮은 위치를 지나쳐 반대편의 더 높은 곳에 닿을 수 있다.</p>
      <p>여기서는 현재 위치에서 다음 위치를 계산하는 규칙 하나를 되풀이한다. 시작값과 점수 함수는 그대로 두고 이동에 곱하는 수만 바꿔 그 차이가 경로를 어떻게 바꾸는지 본 다음, 어떤 조건에서 반복의 결과를 보장할 수 있는지 확인해 보자.</p>
      <p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p>
      <ol className="list-decimal space-y-2 pl-6"><li>f(x)=x²/2, x₀=4, η=0.5이면 세 번 뒤의 위치는 0.5일까?</li><li>같은 시작점에서 η=2를 쓰면 위치가 0으로 수렴할까?</li><li>기울기의 반대 방향을 골랐다는 사실만으로 어떤 η에서든 점수가 줄까?</li></ol>
      <p>답은 <strong>예, 아니요, 아니요</strong>이다. 한 단계의 방향과 실제 이동 거리를 함께 봐야 하며, 이 사례가 수렴하는지는 배율 |1−η|로 판정한다.</p>
      <ContentBoundary article="math-gradient-descent-convergence" />
    </section>
    <section id="black-box" data-teach-level="B" className="space-y-6">
      <h2 className="text-2xl font-bold">2 · 현재 위치와 기울기로 다음 위치를 만든다</h2>
      <RegradientViz />
      <p>점수를 입력의 제곱의 절반으로 정하자(가정). 앞 글의 제곱 함수에 1/2을 곱한 새 예로, 현재 입력의 기울기가 입력값 자체가 된다. 입력 4에서는 점수 8, 기울기 4이고, 가장 낮은 점수는 입력 0의 0이다.</p>
      <p>계산 장치는 현재 위치를 받아 기울기를 구한 뒤 그 기울기에 지정한 수를 곱해 현재 위치에서 뺀다. 곱하는 수를 0.5로 정하면 첫 이동에서 4의 절반인 2를 빼므로 다음 위치는 2이고, 점수는 8에서 2로 줄어든다.</p>
      <p>다음에는 새 위치 2에서 기울기를 다시 계산한다. 처음의 기울기 4를 계속 쓰는 것이 아니다. 같은 규칙을 반복하는 동안 위치, 기울기, 점수가 매번 함께 바뀐다.</p>
      <p>처음의 기울기 4를 계속 쓴다면 매번 2를 빼서 4→2→0→−2로 간다. 가장 낮은 위치를 찾고도 계속 지나치는 것이다. 현재 위치를 갱신하는 일과 그 위치의 기울기를 다시 평가하는 일이 한 묶음이어야 하는 까닭이다.</p>
    </section>
    <section id="case" data-teach-level="0" className="space-y-6">
      <h2 className="text-2xl font-bold">3 · 절반씩 빼면 4→2→1→0.5로 움직인다</h2>
      <OvershootViz />
      <div className="overflow-x-auto"><table className="w-full min-w-[470px] text-sm"><thead><tr><th className="p-3 text-left">현재 위치</th><th className="p-3 text-left">뺄 양</th><th className="p-3 text-left">다음 위치</th><th className="p-3 text-left">다음 점수</th></tr></thead><tbody>{[['4','0.5×4=2','2','2'],['2','0.5×2=1','1','0.5'],['1','0.5×1=0.5','0.5','0.125']].map(row=><tr key={row[0]} className="border-t border-border">{row.map((cell,i)=><td key={i} className="p-3">{cell}</td>)}</tr>)}</tbody></table></div>
      <p>이동에 곱하는 수를 2로 바꾸면 같은 시작값 4에서 8을 빼 −4가 된다. 그곳의 기울기는 −4라 다음에는 −8을 빼서 다시 4로 돌아온다. 위치는 바뀌지만 0까지의 거리 4와 점수 8은 그대로다.</p>
      <p>이번에는 3을 곱해 보자. 4에서 12를 빼면 −8, 거기서 −24를 빼면 16, 다시 48을 빼면 −32가 된다. 0까지의 거리는 4→8→16→32로, 점수는 8→32→128→512로 커진다.</p>
      <p>셋 다 현재 기울기의 반대로 움직였고, 다른 것은 곱한 수 0.5, 2, 3뿐이다. 내려가는 방향을 골랐다는 말과 실제 다음 값이 낮아졌다는 말은 이렇게 다른 결과를 낳을 수 있다.</p>
      <p>비교할 때는 같은 시작점에서 똑같이 세 번 이동했다. 한 경로에만 계산 기회를 더 주거나 점수 함수를 바꾸지 않았으니, 여기서 거리와 점수의 차이를 만든 원인은 이동에 곱한 수로 좁힐 수 있다. 다른 함수와 비교할 때도 이런 조건을 함께 맞춰야 한다.</p>
    </section>
    <section id="picture" data-teach-level="1" className="space-y-6">
      <h2 className="text-2xl font-bold">4 · 평가하고 이동한 뒤 새 위치에서 다시 시작한다</h2>
      <ShortExplainer spec={GD_PICTURE} />
      <div className="grid gap-4 border-y border-border py-5 sm:grid-cols-3" aria-label="위치와 기울기를 다시 계산하는 반복"><p><strong>현재 위치 평가</strong><br />위치 4, 기울기 4</p><p><strong>이동량 계산</strong><br />0.5×4를 빼 위치 2</p><p><strong>다음 반복</strong><br />위치 2에서 기울기 2를 다시 계산</p></div>
      <p>새 위치의 점수까지 확인하면 움직인 결과를 알 수 있다. 다만 여기서는 점수가 낮아질 때까지 이동 계수를 찾아 바꾸는 절차는 넣지 않았고, 고른 수 하나를 매번 곱하는 규칙이다. 실제 교재의 보폭 선택 방식과는 뒤에서 비교한다.</p>
      <p>매번 멈출 조건도 확인한다. 반복 횟수를 다 썼는지, 기울기가 충분히 작은지, 실제 이동이 작은지는 서로 다른 정보다. 어느 이유로 멈췄는지를 남겨야 결과가 좋은지 다시 판단할 수 있다.</p>
    </section>
    <section id="need" data-teach-level="2" className="space-y-6">
      <h2 className="text-2xl font-bold">5 · 방향·이동 계수·종료 조건을 함께 정해야 한다</h2>
      <ShortExplainer spec={GD_NEED} />
      <p>현재 기울기가 알려 주는 것은 가까운 범위의 정보다. 앞 글에서 본 기울기 변화의 상한이 있으면 어느 정도의 이동까지는 예측 오차를 통제할 수 있다. 그 상한과 상관없이 큰 수를 곱하면 위의 −8이나 16처럼 기대한 감소를 얻지 못할 수 있다.</p>
      <p>작게 움직였다고 성공한 것도 아니다. 기울기 4에 0.000001을 곱하면 이동은 0.000004뿐이다(가정). 가장 낮은 위치 0에서 여전히 거의 4만큼 떨어져 있는데도 “이동이 작다”는 종료 규칙은 만족할 수 있다.</p>
      <p>점수를 몇 배로 표현했는지도 영향을 준다. 같은 함수를 100배 한 점수는 가장 낮은 위치는 같지만 기울기도 100배다(가정). 같은 이동 계수를 쓰면 실제로 빼는 양이 100배가 된다. 위치의 단위와 점수의 크기를 정하지 않은 채 계수만 비교할 수는 없다.</p>
      <p>그래서 함수의 조건을 먼저 고정하고 이동 규칙을 적용한 뒤 실제 값과 종료 이유를 읽는 순서가 필요하다. 앞의 숫자 경로는 그대로 두고 이 반복에 쓰는 이름을 정리해 보자.</p>
    </section>
    <section id="names" data-teach-level="3" className="space-y-6">
      <h2 className="text-2xl font-bold">6 · 경사하강법의 보폭과 수렴의 뜻을 구별한다</h2>
      <ShortExplainer spec={GD_NAMES} />
      <div className="overflow-x-auto"><table className="w-full min-w-[610px] text-sm"><thead><tr><th className="p-3 text-left">이미 한 일</th><th className="p-3 text-left">이름과 표기</th><th className="p-3 text-left">이 예의 역할</th></tr></thead><tbody>{[['기울기 반대로 반복 이동한다','경사하강법(gradient descent)','현재 위치를 다시 평가해 이동'],['기울기에 곱할 수를 정한다','학습률 또는 보폭(learning rate), η','0.5, 2, 3이 서로 다른 경로를 만듦'],['반복 뒤 오차가 어떻게 줄지 제한한다','수렴 보장(convergence guarantee)','함수 조건과 이동 규칙을 함께 명시'],['기울기가 0인 곳을 찾는다','정지점(stationary point)','가장 낮은 위치인지는 별도 조건'],['반복을 끝낼 이유를 정한다','종료 신호(stopping signal)','기울기·이동량·횟수 중 확인한 조건']].map(row=><tr key={row[0]} className="border-t border-border">{row.map(cell=><td key={cell} className="min-w-[180px] p-3 align-top">{cell}</td>)}</tr>)}</tbody></table></div>
      <p>현재 위치를 xₜ, 다음 위치를 xₜ₊₁, 점수를 f(x)=x²/2라고 쓴다. t는 반복 횟수이고 η는 기울기에 곱하는 양수다. 여기서 보폭이라고 부르는 η 자체는 이동 거리와 다르며, 실제 거리는 η‖∇f(xₜ)‖다.</p>
      <p>원래 사례의 세 이동을 식 하나로 정리한 다음 다른 보폭도 같은 식으로 계산해 보자.</p>
    </section>
    <section id="update" data-teach-level="4" className="space-y-6">
      <h2 className="text-2xl font-bold">7 · 현재 위치에서 기울기의 η배를 빼면 (1−η)x가 된다</h2>
      <ShortExplainer spec={GD_UPDATE} />
      <p>f=x²/2의 기울기는 x이므로 xₜ−η∇f(xₜ)=xₜ−ηxₜ다. 현재 위치를 공통으로 묶으면 (1−η)xₜ가 남고, 이것이 이 제곱 예의 반복 배율이다.</p>
      <ExplainedFormula
        question="f(x)=x²/2에서 한 step update는 왜 (1−η)x가 될까?"
        idea={<>Derivative가 x이므로 현재 위치에서 빼야 할 direction의 크기도 x다. Learning rate η는 그 correction을 일부만 적용할지, 정확히 적용할지, 지나쳐 적용할지를 정한다.</>}
        formula={String.raw`x_{t+1}=x_t-\eta\nabla f(x_t)=(1-\eta)x_t`}
        annotatedFormula={String.raw`\begin{aligned}g_t&=\underbrace{\nabla f(x_t)}_{\text{현재 증가 방향}}=x_t\\[4pt]x_{t+1}&=\underbrace{x_t}_{\text{현재 위치}}-\underbrace{\eta g_t}_{\substack{\text{반대 방향으로}\text{적용할 correction}}}\\[4pt]&=\underbrace{(1-\eta)x_t}_{\text{한 step 수축 또는 확대}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}g_t=\underbrace{\nabla f(x_t)}_{\text{현재 증가 방향}}=x_t\\[9pt]x_{t+1}=\underbrace{x_t}_{\text{현재 위치}}\\[8pt]{}-\underbrace{\eta g_t}_{\substack{\text{반대 방향으로}\\[2pt]\text{적용할 correction}}}\\[9pt]=\underbrace{(1-\eta)x_t}_{\text{한 step 수축 또는 확대}}\end{gathered}`}
        operations={[{ expression: String.raw`-\nabla f`, annotation: ["가장 빠른 증가 방향의", "부호를 바꿔 local descent direction 선택"] }, { expression: String.raw`\eta g_t`, annotation: ["방향 벡터에 보폭을 곱해", "실제 parameter 이동량 생성"] }, { expression: String.raw`(1-\eta)x_t`, annotation: ["현재 위치와 correction을 합쳐", "다음 iterate의 scale factor 확인"] }]}
        terms={[{ symbol: "g_t", name: "Current gradient", description: "현재 iterate에서 평가한 slope다." }, { symbol: String.raw`\eta`, name: "Learning rate", description: "Correction의 scalar 크기다." }]}
        assumptions={["Unconstrained differentiable scalar quadratic이다.", "Negative gradient가 local descent라는 사실은 arbitrary large η에서의 감소를 보장하지 않는다."]}
        interpretation="η가 0에 가까우면 천천히 움직이고, η=1이면 한 step에 0으로 가며, η가 2 이상이면 수축 조건을 잃는다."
      />
      <AlgorithmBlock title="세 번 이동하는 계산 순서 (의사코드)" input={['f(x)=x²/2, x=4, η=0.5']} steps={[{code:'g ← 현재 x에서 계산한 기울기',note:'처음은 4, 다음은 2, 그다음은 1이다.'},{code:'다음 x ← x − ηg',note:'2, 1, 0.5를 차례로 얻는다.'},{code:'현재 x ← 다음 x',note:'새 위치를 다음 반복의 출발점으로 쓴다.'}]} output="세 번 뒤 x=0.5, f(x)=0.125" />
      <p>입력이 여러 개여도 원리는 같다. −∇f 쪽의 작은 이동 d=−η∇f는 직선 예측을 −η‖∇f‖²만큼 바꾸므로, 기울기가 0이 아니고 η&gt;0이면 음수다. 유한한 이동에서 실제 감소를 보장하려면 여기에 곡률이 만드는 오차까지 따져야 한다.</p>
    </section>
    <section id="step-size" data-teach-level="4" className="space-y-6">
      <h2 className="text-2xl font-bold">8 · 배율의 크기가 1보다 작으면 0까지의 거리가 줄어든다</h2>
      <StepFactorViz />
      <ExplainedFormula
        question="η=0.5, 2, 3의 경로가 다른 까닭을 반복 배율 하나로 어떻게 읽을까?"
        idea={<>한 step 식을 t번 반복하면 초기 위치에 (1−η)를 t번 곱하게 된다. 절댓값이 1보다 작아야 크기가 줄고, 음수이면 좌우를 번갈아 오간다.</>}
        formula={String.raw`x_t=(1-\eta)^t x_0`}
        annotatedFormula={String.raw`\begin{aligned}x_t&=\underbrace{(1-\eta)^t}_{\substack{\text{같은 step 배율을}\\t\text{번 누적}}}\underbrace{x_0}_{\text{초기 위치}}\\[5pt]|1-\eta|&\underbrace{<1}_{\text{거리 수축 조건}}\end{aligned}`}
        operations={[{ expression: String.raw`(1-\eta)^t`, annotation: ["한 step의 scale factor를", "매 반복마다 곱해 전체 경로 계산"] }, { expression: String.raw`|1-\eta|<1`, annotation: ["부호가 바뀌는 경우까지 포함해", "distance magnitude가 줄어드는지 판정"] }]}
        terms={[{ symbol: "t", name: "Iteration count", description: "Update를 적용한 횟수다." }, { symbol: String.raw`|1-\eta|`, name: "Contraction factor", description: "이 quadratic에서 한 step 뒤의 거리 비율이다." }]}
        assumptions={["f(x)=x²/2인 1차원 quadratic의 exact recurrence다.", "curvature가 다르면 안정 구간이 L에 따라 바뀐다."]}
        interpretation="η=0.5는 factor 0.5, η=2는 −1, η=3은 −2이므로 각각 수축·진동·발산한다."
      />
      <p>x₀=4처럼 0이 아닌 곳에서 시작하면 |1−η|&lt;1, 즉 0&lt;η&lt;2에서 0으로 수렴한다. η=0은 위치를 그대로 두고, η=2는 같은 거리를 왕복하며, η&gt;2는 부호를 바꾸면서 거리를 키운다. 처음부터 x₀=0이면 기울기도 0이라 이 모든 고정 η에서 그대로 0이다.</p>
      <div className="overflow-x-auto"><table className="w-full min-w-[490px] text-sm"><thead><tr><th className="p-3 text-left">η</th><th className="p-3 text-left">배율 1−η</th><th className="p-3 text-left">위치 x₀→x₁→x₂→x₃</th></tr></thead><tbody>{[['0.5','0.5','4→2→1→0.5'],['1','0','4→0→0→0'],['1.5','−0.5','4→−2→1→−0.5'],['2','−1','4→−4→4→−4'],['3','−2','4→−8→16→−32']].map(row=><tr key={row[0]} className="border-t border-border">{row.map((cell,column)=><td key={column} className="p-3">{cell}</td>)}</tr>)}</tbody></table></div>
      <p>좌우를 번갈아 간다는 사실만으로 실패라고 판단하지는 않는다. η=1.5는 부호를 바꾸면서도 거리가 절반씩 줄어든다. 이 함수의 점수는 위치의 제곱에 비례하므로 거리 배율이 0.5이면 점수 배율은 0.25다. η=0.5의 점수 8→2→0.5→0.125도 같은 관계다.</p>
      <DescentBoundViz />
      <p>앞 글의 하강 보조정리에 d=−η∇f를 넣으면 다음 값은 f(x)−η(1−Lη/2)‖∇f(x)‖² 이하다. 0&lt;η&lt;2/L이고 경로 전체에 같은 L을 적용할 수 있으면 기울기가 0이 아닌 곳에서 감소가 보장된다. η=1/L은 그 감소량을 ‖∇f‖²/(2L)로 정리하기 쉬운 선택이다.</p>
      <p>우리 f는 L=1이라 1/L=1이고 한 번에 0으로 간다. 이 함수 하나의 정확한 답을 모든 손실의 최적 보폭으로 일반화해서는 안 된다. f=ax²/2, a&gt;0이면 반복 배율은 1−ηa이고 안정 범위도 0&lt;η&lt;2/a로 바뀐다.</p>
    </section>
    <section id="convergence" data-teach-level="4" className="space-y-6">
      <h2 className="text-2xl font-bold">9 · 한 번의 감소와 현재 오차를 연결하면 반복 뒤의 경계가 나온다</h2>
      <GapContractionViz />
      <p>현재 함수값과 최솟값의 차이를 Δₜ=f(xₜ)−f(x*)라고 하자. 전역에서 μ-강하게 볼록하고 L-매끄러우며 정확한 기울기와 η=1/L을 쓴다고 가정한다. 최소점이 존재하고 0&lt;μ≤L이며 입력 공간은 제약 없는 유클리드 공간이다.</p>
      <p>매끄러움은 다음 값이 적어도 ‖∇f‖²/(2L)만큼 줄어든다고 보장하고, 강한 볼록성은 ‖∇f‖²≥2μΔₜ를 준다. 둘을 이으면 다음 오차는 Δₜ−(μ/L)Δₜ=(1−μ/L)Δₜ 이하다. 이 관계를 매번 반복하면 어떤 경계가 나올까? 아래 식이 그 답이다.</p>
      <ExplainedFormula
        question="μ-strongly convex·L-smooth에서 η=1/L이면 objective gap은 왜 줄어들까?"
        idea={<>Smoothness가 한 step의 감소를 보장하고, strong convexity가 현재 gradient 크기를 objective gap에 연결한다. 두 inequality를 이으면 매 step의 contraction factor가 나온다.</>}
        formula={String.raw`\Delta_t\le\left(1-\frac\mu L\right)^t\Delta_0`}
        annotatedFormula={String.raw`\begin{aligned}\Delta_t&=\underbrace{f(x_t)-f(x^*)}_{\text{현재 objective gap}}\\[4pt]\Delta_t&\le\underbrace{\left(1-\frac\mu L\right)^t}_{\substack{\text{curvature 비율이 만든}\\\text{반복 contraction}}}\underbrace{\Delta_0}_{\text{초기 gap}}\end{aligned}`}
        operations={[{ expression: String.raw`\mu/L`, annotation: ["최소 curvature를 최대 curvature로 나눠", "한 step에 확보할 progress scale 계산"] }, { expression: String.raw`1-\mu/L`, annotation: ["현재 gap에서 progress fraction을 빼", "남을 수 있는 gap의 비율 계산"] }, { expression: String.raw`(1-\mu/L)^t`, annotation: ["같은 upper-bound factor를", "t번 곱해 반복 bound 생성"] }]}
        terms={[{ symbol: String.raw`\Delta_t`, name: "Objective gap", description: "현재 objective와 optimal value의 차이다." }, { symbol: "L", name: "Smoothness upper scale", description: "가장 급한 curvature 방향의 상한이다." }, { symbol: String.raw`\mu`, name: "Strong-convexity lower scale", description: "가장 평평한 방향의 최소 curvature다." }]}
        assumptions={["전역 μ-strong convexity·L-smoothness, exact full gradient, η=1/L이다.", "0<μ≤L이고 minimizer가 존재한다."]}
        interpretation="L/μ가 클수록 contraction factor가 1에 가까워져 같은 fixed-step method의 bound가 느려진다."
      />
      <ProgressiveDetail title="강한 볼록성이 기울기와 오차를 잇는 이유" preview="함수 아래에 놓인 이차식을 다른 위치 y에 대해 최소화하면 현재 값에서 빼도 되는 오차 상한이 나온다.">
        <p>강한 볼록성은 모든 y에서 f(y)≥f(x)+gᵀ(y−x)+(μ/2)‖y−x‖²를 준다. 여기서 g=∇f(x)다. 오른쪽을 y에 대해 최소화하면 y=x−g/μ에서 f(x)−‖g‖²/(2μ)가 된다. 따라서 최솟값 f(x*)도 이 하한 이상이고 Δ≤‖g‖²/(2μ)다.</p>
        <p>양변에 2μ를 곱하면 ‖g‖²≥2μΔ다. 입력에 별도 제약이 없는 경우의 유도이며, μ가 양수여야 나눌 수 있다. 기울기가 작을수록 오차도 작다는 연결이 이 전제에서 나온다.</p>
      </ProgressiveDetail>
      <BoundVsActualViz />
      <p>μ=2, L=8이면 한 번의 오차 비율 상한은 3/4이고 네 번 뒤에는 Δ₄≤(3/4)⁴Δ₀=(81/256)Δ₀다(가정). 81/256은 약 0.3164다. 매번 오차가 정확히 3/4로 변한다는 주장은 아니다.</p>
      <p>실제 차이를 보려고 q(x,y)=x²+4y²의 (1,0)에서 η=1/8로 시작한다(가정). 이 함수는 μ=2, L=8이다. x는 매번 3/4배가 되고 y는 0이므로 네 번 뒤 점수는 (3/4)⁸=6561/65536, 약 0.1001이다. 초기 오차 1의 상한 81/256보다 작다.</p>
      <p>원래 f=x²/2는 μ=L=1이라 η=1이면 한 번 뒤 오차가 0이다. η=0.5의 4→2→1 경로는 방금 정한 정리의 전제 η=1/L에 맞지 않으므로 8절의 정확한 반복식으로 따로 계산한다.</p>
    </section>
    <section id="source" data-teach-level="5-6" className="space-y-6">
      <h2 className="text-2xl font-bold">10 · 실제 교재의 한 번 감소 식에 시작값 4를 대입한다</h2>
      <BoundTermsViz />
      <p><a className="font-semibold text-primary underline" href={MIT}>MIT 18.065 Lecture 22의 공식 요약</a>은 새 위치를 X=x−s(∂F/∂x)로 쓴다. 원문의 s를 이 글의 η에 맞추고 F=x²/2, x=4, s=0.5를 넣으면 X=4−0.5×4=2다. 같은 식을 새 x=2에서 다시 계산하면 X=1이다.</p>
      <p><a className="font-semibold text-primary underline" href={`${BOYD}#page=480`}>Boyd·Vandenberghe 인쇄 466쪽 식 (9.17)</a>은 기울기 반대 방향의 보폭 t에 따른 함수값을 제한한다. 여기서 원문의 t는 보폭이라 이 글의 반복 횟수 t와 다르며, 이 식에 대입할 때만 원문의 t를 η로 읽는다.</p>
      <ExplainedFormula question="원문 식 (9.17)은 4에서 보폭 0.5로 이동한 점수를 어디까지 제한할까?"
        idea={<>원문의 M은 기울기 변화의 상한에 해당한다. 이동의 선형 감소와 제곱 오차 여유를 같은 기울기 크기로 계산한다.</>}
        formula={String.raw`\widetilde f(t)\le f(x)-t\lVert\nabla f(x)\rVert_2^2+\frac{Mt^2}{2}\lVert\nabla f(x)\rVert_2^2`}
        annotatedFormula={String.raw`\begin{gathered}\widetilde f(t)\le f(x)-t\lVert\nabla f(x)\rVert_2^2+\frac{Mt^2}{2}\lVert\nabla f(x)\rVert_2^2\\[8pt]\widetilde f(0.5)\le\underbrace{8}_{f(4)}-\underbrace{0.5\times16}_{t\lVert\nabla f\rVert^2}+\underbrace{\frac{1\times0.5^2}{2}\times16}_{\text{오차 여유 }2}=2\end{gathered}`}
        mobileFormula={String.raw`\begin{gathered}\widetilde f(t)\le f(x)-t\lVert\nabla f(x)\rVert_2^2\\[8pt]{}+\frac{Mt^2}{2}\lVert\nabla f(x)\rVert_2^2\\[9pt]\widetilde f(0.5)\le\underbrace{8}_{f(4)}-\underbrace{0.5\times16}_{t\lVert\nabla f\rVert^2}\\[8pt]{}+\underbrace{\frac{1\times0.5^2}{2}\times16}_{\text{오차 여유 }2}=2\end{gathered}`}
        operations={[{expression:String.raw`\lVert\nabla f(4)\rVert^2=4^2=16`,annotation:['같은 시작점의 기울기를 제곱해','두 변화 항에 공통으로 사용']},{expression:'8-8+2=2',annotation:['선형 감소와 오차 여유를 더해','다음 점수의 상한을 계산']}]}
        terms={[{symbol:'t',name:'원문의 보폭',description:'이 대입에서는 0.5이며 반복 횟수가 아니다.'},{symbol:'M=1',name:'원문의 굽음 상한',description:'f=x²/2의 L=1과 같다.'},{symbol:String.raw`\widetilde f(t)`,name:'보폭에 따른 점수',description:'원문은 f(x−t∇f(x))를 이 기호로 줄여 쓴다.'}]}
        assumptions={['원문은 관심 집합에서 두 번 미분 가능한 강한 볼록 함수의 굽음 상한을 쓴다.','제곱 함수 사례는 모든 실수에서 그 조건을 만족한다.']}
        interpretation="실제 새 위치 2의 점수 f(2)=2는 상한과 같다. 보폭 3을 넣으면 상한이 8−48+72=32가 되는데, 감소를 보장하지 않는 까닭도 같은 식에서 드러난다." />
      <p>같은 466쪽의 Algorithm 9.3은 보폭을 정확한 선 탐색이나 되돌림 탐색으로 고른다. 고정 η=0.5를 매번 쓰는 우리 규칙과는 이 단계가 다르다. 이 제곱 함수에서 정확한 선 탐색은 4에서 0까지 가는 보폭 1을 택한다.</p>
      <p>467쪽 식 (9.18)의 기하급수 오차 경계도 그 문맥에서는 정확한 선 탐색을 분석한 결과다. 9절의 고정 η=1/L 경계는 8절의 감소식과 강한 볼록성을 직접 이어 유도했다. 경계의 모양이 같아도 보폭을 고르는 전제는 함께 읽어야 한다.</p>
      <div id="paper-gradient-descent"><CitationBlock source="MIT 18.065 · Gradient Descent" citeKey={1} href={MIT}><Evidence problem="Quadratic objective에서 direction·step size·curvature가 반복 경로를 만드는 방식" contribution="Gradient descent와 zig-zag·convergence intuition을 level-set geometry로 설명" assumptions="강의의 differentiable quadratic과 stated step 조건" scope="First-order descent의 입문 계산·기하" notClaim="모든 neural-network training의 global convergence 보장이 아님" /></CitationBlock></div>
      <div id="paper-convergence-theory"><CitationBlock source="Boyd & Vandenberghe · Convex Optimization" citeKey={2} href={BOYD}><Evidence problem="Optimization theorem의 함수 구조·algorithm·step 전제를 분리하는 문제" contribution="Convex·smooth objective에서 descent method의 bound를 체계화" assumptions="각 theorem의 convexity·smoothness·feasibility 조건" scope="Convex first-order convergence analysis" notClaim="Small gradient가 nonconvex global optimum이나 deployment quality를 보장하지 않음" /></CitationBlock></div>
      <p>한 번의 실제 이동과 원문 경계를 맞춰 보았으니 남은 것은 계산이 멈춘 이유와 최적점의 뜻을 구별하는 일이다.</p>
    </section>
    <section id="stopping-boundary" data-teach-level="7" className="space-y-6">
      <h2 className="text-2xl font-bold">11 · 작은 기울기와 작은 이동은 서로 다른 종료 이유다</h2>
      <StationaryShapesViz />
      <p>x², −x², x²−y²는 모두 원점에서 기울기가 0이다. 그런데 첫 함수에서는 원점이 주변보다 낮고 둘째에서는 높으며, 셋째는 x 방향으로 가면 커지고 y 방향으로 가면 작아지는 안장점이다. 볼록성 같은 전제가 없으면 정지점이라는 사실만으로 전역 최소점이라고 할 수 없다.</p>
      <p>앞의 x=4, η=0.000001에서는 이동량이 0.000004인데 기울기 크기는 4다. 이동 허용오차를 0.00001로 정하면 작게 움직였다는 조건으로 멈추지만 기울기가 작다는 조건을 만족한 것은 아니다(가정). η와 실제로 발동한 종료 조건을 함께 기록한다.</p>
      <p>기울기 크기, 실제 이동량, 최대 반복 횟수 가운데 하나라도 정한 기준을 만족하면 끝내는 규칙을 쓸 수 있다. 이는 가능한 종료 정책 하나일 뿐이다. 세 조건이 같은 뜻은 아니므로 실제로 어느 조건이 성립했는지 함께 확인한다.</p>
      <ProgressiveDetail title="세 종료 조건을 하나의 식으로 적으면" preview="기울기 크기의 허용오차, 이동량의 허용오차, 최대 반복 횟수를 서로 다른 기준으로 두고 OR로 연결한다. 각 기준의 단위를 먼저 고정한다.">
      <ExplainedFormula
        question="왜 gradient norm 하나만 보지 않고 update와 budget을 함께 기록할까?"
        idea={<>Small gradient는 flat scale이나 saddle에서도 나올 수 있고, tiny learning rate는 gradient가 커도 update를 작게 만든다. 서로 다른 신호를 분리해야 멈춘 이유를 재현할 수 있다.</>}
        formula={String.raw`\lVert\nabla f(x_t)\rVert\le\varepsilon_g\quad\lor\quad\lVert x_{t+1}-x_t\rVert\le\varepsilon_x\quad\lor\quad t=T`}
        annotatedFormula={String.raw`\begin{aligned}\underbrace{\lVert\nabla f(x_t)\rVert\le\varepsilon_g}_{\text{first-order slope가 작음}}\quad&\lor\\\underbrace{\lVert x_{t+1}-x_t\rVert\le\varepsilon_x}_{\text{실제 update가 작음}}\quad&\lor\\\underbrace{t=T}_{\text{반복 budget 소진}}&\end{aligned}`}
        operations={[{ expression: String.raw`\lVert\nabla f\rVert`, annotation: ["coordinate slope를 norm으로 묶어", "first-order stationary proximity 측정"] }, { expression: String.raw`\lVert x_{t+1}-x_t\rVert`, annotation: ["실제 두 iterate를 빼고 norm을 취해", "optimizer가 움직인 크기 측정"] }, { expression: String.raw`\lor`, annotation: ["서로 다른 stop reason 중", "어느 조건이 발동했는지 기록"] }]}
        terms={[{ symbol: String.raw`\varepsilon_g`, name: "Gradient tolerance", description: "Slope가 충분히 작다고 보는 threshold다." }, { symbol: String.raw`\varepsilon_x`, name: "Update tolerance", description: "실제 이동이 충분히 작다고 보는 threshold다." }, { symbol: "T", name: "Iteration budget", description: "허용한 최대 update 횟수다." }]}
        assumptions={["각 norm·threshold의 단위와 reduction을 고정한다.", "OR로 멈췄다는 사실은 validation success나 global optimality를 증명하지 않는다."]}
        interpretation="어떤 조건으로 언제 멈췄는지 기록한다. 새 데이터의 품질, 계산의 안정성, 소요 시간과 메모리는 쓸지 말지 정할 때 따로 평가한다."
      />
      </ProgressiveDetail>
      <StopSignalViz />
      <p>예를 들어 f=x²/2, x₀=4, η=0.5에서 기울기 허용오차를 0.6으로 두면 세 번 이동한 x=0.5에서 멈출 수 있고, 이때 점수 오차는 0.125다(가정). 반복 한도 2를 먼저 두었다면 x=1, 점수 0.5에서 끝났을 것이다. 종료 이유가 다르면 남은 오차도 다르다.</p>
      <p>제약이 있으면 단순한 이동이 허용 범위 밖으로 나갈 수 있고, 미분할 수 없는 곳에서는 사용할 기울기 규칙을 정해야 한다. 일부 데이터의 기울기만 쓰는 학습, 계산 오차, 누적 상태를 쓰는 다른 최적화 방법에도 여기의 정확한 반복식을 그대로 갖다 붙이지 않는다.</p>
      <p>학습을 멈춘 뒤에는 보지 않은 데이터의 품질과 필요한 안전 조건을 따로 평가한다. 고른 모델의 버전과 설정을 남기고 실제 장치의 시간·메모리 제약을 확인한 다음, 문제가 생기면 돌아갈 모델도 정해 둔다. 수학적 반복이 끝났다고 이런 사용 조건이 채워지는 것은 아니다.</p>
      <ol className="list-decimal space-y-3 pl-6"><li>같은 x₀=4에서 η=1.5와 η=2는 모두 좌우를 오가는데 왜 하나는 0으로 가고 하나는 그렇지 않을까? (답: 8절)</li><li>μ=2, L=8, η=1/L일 때 네 번 뒤 오차 비율의 상한은 얼마이며 실제 값은 항상 그와 같을까? (답: 9절)</li><li>기울기 크기 4에 η=0.000001을 썼다면 작은 이동만 보고 최적점 근처라고 말할 수 있을까? (답: 11절)</li></ol>
    </section>
  </article>;
}

function Evidence({ problem, contribution, assumptions, scope, notClaim }: { problem: string; contribution: string; assumptions: string; scope: string; notClaim: string }) { return <div className="space-y-2"><p><strong>문제:</strong> {problem}</p><p><strong>핵심 아이디어:</strong> {contribution}</p><p><strong>중요 가정:</strong> {assumptions}</p><p><strong>근거 범위:</strong> {scope}</p><p><strong>일반화 금지:</strong> {notClaim}</p></div>; }
