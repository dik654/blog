import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import ActivationFamilyFlowViz from "./viz/ActivationFamilyFlowViz";
import { OVERVIEW_HEAD_SHORT, BLACKBOX_HEAD_SHORT, PARTS_HEAD_SHORT, WHY_CURVE_HEAD_SHORT, NAMES_HEAD_SHORT, STEP_HEAD_SHORT, SIGMOID_HEAD_SHORT, TANH_HEAD_SHORT, COMPARISON_HEAD_SHORT } from "./viz/sectionHeads.shorts";

import NumericPath from "../../world-systems/NumericPath";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ActivationCurve from "./viz/ActivationCurve";
import HeightSlopeViz from "./viz/HeightSlopeViz";
import ForwardBackwardTraceViz from "./viz/ForwardBackwardTraceViz";

export default function ActivationFoundationsArticle(){return <article className="space-y-16">
<section id="overview" data-teach-level="S" className="space-y-6"><h2 className="text-2xl font-bold">1. 앞으로 보낼 값과 뒤로 보낼 변화율을 함께 고른다</h2>
<ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
<p className="leading-8">한 계산이 2라는 값을 만들었다. 다음 계산에는 0과 1 사이의 비율이 필요해서 이 값을 약 0.880797로 바꾸기로 했다고 하자 (가정). 그런데 값을 바꾸는 일은 여기서 끝나지 않는다. 나중에 답이 틀렸을 때 앞의 2를 조금 움직이면 최종 오차가 얼마나 달라질지도 알아야 하기 때문이다.</p><p className="leading-8">같은 2를 1로 잘라 보내는 규칙과 0.880797로 부드럽게 바꾸는 규칙은 결과의 범위가 비슷해 보여도 앞 계산을 고치는 과정에서는 서로 다른 정보를 준다. 숫자 하나를 앞으로 보내고 그 숫자에 대한 변화율을 뒤로 돌려보내는 두 방향을 같은 곡선 하나로 읽을 수 있다.</p><p className="leading-8">계속 쓸 입력은 2이고, 뒤 계산이 전달한 오차의 변화율은 3으로 둔다 (가정). 함수 이름을 붙이기 전에 값과 기울기가 왜 한 쌍이어야 하는지부터 확인한다.</p>
</section>
<section id="black-box" data-teach-level="B" className="space-y-6"><h2 className="text-2xl font-bold">2. 숫자를 바꾸는 상자를 양쪽 방향에서 읽기</h2>
<ShortExplainer spec={BLACKBOX_HEAD_SHORT} />
<p className="leading-8">앞 방향에서는 2를 받아 정해진 곡선의 높이를 다음 계산에 전달한다. 뒤 방향에서는 다음 계산이 보낸 변화율 3을 받아 지금 곡선의 기울기를 곱한 뒤 앞 계산에 돌려보낸다. 같은 곡선의 높이와 기울기가 서로 다른 일을 맡는 셈이다.</p><NumericPath title="같은 위치에서 앞 출력과 뒤 변화율을 계산한다" steps={[{label:"현재 입력",value:"2"},{label:"곡선의 높이",value:"0.880797"},{label:"곡선의 기울기",value:"0.104994"},{label:"뒤의 3을 곱하기",value:"0.314981"}]} /><p className="leading-8">이 수치는 뒤에서 정의할 부드러운 0–1 곡선의 계산값이다. 입력 2가 어느 지점에서 어떤 비율로 바뀌는지 한 걸음씩 열어 본다.</p>
</section>
<section id="case" data-teach-level="0" className="space-y-6"><h2 className="text-2xl font-bold">3. 입력을 조금 움직이면 출력은 얼마나 움직일까</h2>
<HeightSlopeViz />
<p className="leading-8">선택한 변환은 입력의 부호를 반대로 한 값에 지수를 취하고, 그 결과에 1을 더한 뒤 역수를 구한다. 입력 2에서는 e^(−2)≈0.135335이고 1을 더하면 1.135335, 역수는 약 0.880797이다. 입력이 커질수록 출력은 1에 가까워지지만 1을 넘지 않는다.</p><p className="leading-8">입력을 2에서 아주 조금 움직일 때 출력이 변하는 비율은 약 0.104994다. 뒤 계산의 오차가 출력 한 단위에 3만큼 반응한다면 입력 쪽 반응은 3×0.104994≈0.314981이다. 이 곱셈은 두 연속 변화의 비율을 이어 주는 계산이다.</p><p className="leading-8">첫 계산의 목표는 앞 방향의 값 0.880797과 뒤 방향에 곱할 0.104994를 혼동하지 않는 것이다. 상자 안에서 무엇을 저장하고 무엇을 다시 계산할지는 다음 절에서 정한다.</p>
<p className="leading-8">입력 2의 출력 0.880797은 다음 계산에 전달할 값이다. 기울기 0.104994는 입력을 아주 조금 바꿨을 때 출력이 얼마나 바뀌는지를 나타낸다. 출력이 크다고 변화도 반드시 큰 것은 아니며, 두 숫자를 뒤바꾸면 앞쪽으로 전달할 변화율도 달라진다.</p><p className="leading-8">같은 곡선에서 입력을 0으로 옮기면 출력은 0.5, 기울기는 0.25다. 입력 10에서는 출력이 약 0.999955까지 커지지만 기울기는 약 0.000045로 작아진다 (가정). 곡선의 높이와 그 자리의 기울기를 따로 보는 이유가 여기에 있다.</p></section>
<section id="parts" data-teach-level="1" className="space-y-6"><h2 className="text-2xl font-bold">4. 출력을 만드는 규칙과 기울기를 읽는 규칙</h2>
<ShortExplainer spec={PARTS_HEAD_SHORT} />
<p className="leading-8">상자를 열면 입력을 받는 곳, 곡선을 적용해 출력을 만드는 곳, 그 위치의 기울기를 읽는 곳이 있다. 입력 2를 앞으로 보낼 때 얻은 0.880797을 보관해 두면 뒤 계산에서는 이 값과 1에서 뺀 값을 곱해 기울기를 구할 수 있다.</p><p className="leading-8">같은 변환을 여러 숫자에 각각 적용한다면 위치마다 이 정보가 필요하다. 어떤 칸은 2처럼 1에 가깝고 다른 칸은 0처럼 가운데에 있을 수 있으므로, 배열 전체에 한 기울기를 곱하면 각 위치의 반응을 구분하지 못한다.</p><p className="leading-8">무엇을 계산하고 무엇을 다시 쓰는지가 보였으니, 곡선 없이 곱셈과 덧셈만 쌓거나 곡선을 계단으로 만들었을 때 생기는 한계를 볼 차례다.</p>
</section>
<section id="why-curve" data-teach-level="2" className="space-y-6"><h2 className="text-2xl font-bold">5. 단순한 합성과 딱 잘라 내는 규칙은 왜 한계가 있을까</h2>
<ShortExplainer spec={WHY_CURVE_HEAD_SHORT} />
<p className="leading-8">곱하고 더하는 계산은 여러 번 이어도 결국 한 번 곱하고 더하는 계산으로 합칠 수 있다. 입력 구간에 따라 다른 규칙을 만들려면 이 관계를 꺾거나 구부리는 변화가 필요하다. 두 스위치의 예는 <a href="/cs/ai/deep-learning-overview#why-parts" className="text-primary underline">딥러닝의 출발점</a>에서 직접 확인할 수 있다.</p><p className="leading-8">그렇다고 0보다 크면 무조건 1을 내도록 만들면 입력 2와 2.001에서 출력이 모두 1이다. 이 구간의 기울기는 0이라 뒤 변화율 3에 곱해도 앞에는 0만 전달된다. 최종 판정을 내리는 용도와 중간 계산을 미분으로 학습하는 용도는 이 지점에서 요구가 갈린다.</p><p className="leading-8">부드러운 곡선은 중간 기울기를 남기지만 양 끝에서는 너무 평평해질 수 있다. 이 역할과 한계에 이름을 붙여 세 규칙을 같은 입력으로 비교한다.</p>
</section>
<section id="names" data-teach-level="3" className="space-y-6"><h2 className="text-2xl font-bold">6. 활성함수의 이름은 출력의 의미와 함께 읽는다</h2>
<ShortExplainer spec={NAMES_HEAD_SHORT} />
<p className="leading-8">층 사이에서 값을 비선형으로 바꾸는 함수를 활성함수라 부르고, 여기에 넣기 전의 입력을 활성화 전 입력(pre-activation) z라 한다. 이번 사례에서 z는 2이고, 뒤 변화율에 곱할 현재 기울기(local derivative)는 0.104994다. 같은 2가 계단 함수에서는 1, Sigmoid에서는 0.880797, Tanh에서는 0.964028이 된다.</p>
<div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th>먼저 본 역할</th><th>이름</th><th>이번 사례</th></tr></thead><tbody><tr><td>층 사이에서 값을 비선형으로 바꾸는 함수</td><td>활성함수 (Activation function)</td><td>2를 다른 값으로 바꿈</td></tr><tr><td>활성함수에 넣기 전 입력</td><td>활성화 전 입력 (Pre-activation z)</td><td>2</td></tr><tr><td>뒤 변화율에 곱할 현재 기울기</td><td>국소 미분 (Local derivative)</td><td>0.104994</td></tr><tr><td>부호를 보고 0 또는 1을 고름</td><td>계단 함수 (Step function)</td><td>2→1</td></tr><tr><td>0–1 사이의 비율로 부드럽게 바꿈</td><td>Sigmoid</td><td>2→0.880797</td></tr><tr><td>−1–1 범위에서 부호를 남김</td><td>Tanh</td><td>2→0.964028</td></tr></tbody></table></div><ActivationFamilyFlowViz mode="foundations" /><p className="leading-8">이름을 붙인 뒤에도 높이와 기울기를 같은 입력 위치에서 읽는 원칙은 같다. 다음 절은 입력 2가 만들어지는 곳부터 뒤 변화율까지를 한 번에 잇는다.</p>
</section>
<section id="trace" data-teach-level="4" className="space-y-6"><h2 className="text-2xl font-bold">7. 입력 2의 앞 계산과 뒤 계산 이어 보기</h2>
<ForwardBackwardTraceViz />
<p className="leading-8">입력 x=2에 가중치 W=1과 이동량 b=0을 적용하면 z=2가 된다 (가정). Sigmoid를 거친 a≈0.880797이 다음 계산으로 전달된다. 뒤에서 dL/da=3을 받으면 da/dz≈0.104994를 곱해 dL/dz≈0.314981을 얻는다.</p><ExplainedFormula
        question="아핀 층(곱하고 더하는 층) 뒤에 활성함수를 둔 한 칸은 무엇을 계산할까?"
        idea={<>먼저 입력 특징을 가중치와 이동량으로 섞어 활성화 전 입력을 만들고, 비선형 반응 곡선을 적용해 다음 층이 읽을 표현을 만든다.</>}
        formula={String.raw`z=xW+b,\qquad a=f(z)`}
        annotatedFormula={String.raw`\begin{aligned}z&=\underbrace{xW+b}_{\text{feature를 affine하게 섞음}}\\[4pt]a&=\underbrace{f(z)}_{\text{구간별 nonlinear response 적용}}\end{aligned}`}
        operations={[
          { expression: String.raw`xW+b`, annotation: ["입력 좌표를 가중치로 섞고 이동량을 더해", "활성함수가 읽을 활성화 전 입력을 만든다"] },
          { expression: String.raw`f(z)`, annotation: ["같은 반응 곡선을 좌표마다 적용해", "깊게 쌓은 아핀 계산이 하나로 합쳐지는 것을 막는다"] },
        ]}
        terms={[
          { symbol: "x", name: "입력 특징", description: "현재 층이 받는 특징 벡터다." },
          { symbol: "W,b", name: "가중치와 이동량", description: "학습되는 아핀 변환의 매개변수다." },
          { symbol: "z", name: "활성화 전 입력", description: "활성함수를 적용하기 전의 범위 제한 없는 점수다." },
          { symbol: "f", name: "활성함수", description: "앞 방향의 출력과 국소 기울기를 함께 정하는 함수다." },
          { symbol: "a", name: "활성화 값", description: "다음 층으로 전달되는 출력 표현이다." },
        ]}
        assumptions={["예시는 행벡터 표기이며 프레임워크에 따라 전치 위치가 달라질 수 있다.", "f는 각 좌표에 독립적으로 적용하는 스칼라 활성함수다.", "비선형이라는 사실만으로 최적화나 일반화가 보장되지는 않는다."]}
        interpretation="활성함수가 없으면 연속한 아핀 층은 유효 가중치와 이동량 하나로 합칠 수 있다. f가 입력 구간별 반응을 바꾸면 다음 층이 영역마다 다른 아핀 변환을 만들 수 있다."
      /><p className="leading-8">이 예에서는 z=xW+b이므로 W에 대한 변화율에는 입력 x=2를 한 번 더 곱한다. dL/dW≈0.629962이고 b의 변화율은 약 0.314981이다. 아직 W나 b를 갱신하지 않았으며, 이 값으로 실제 숫자를 바꾸는 규칙은 <a href="/cs/ai/optimizers" className="text-primary underline">optimizer</a>가 맡는다.</p><AlgorithmBlock title="Sigmoid 한 칸의 앞·뒤 계산 (의사코드)" input={["x=2, W=1, b=0, 뒤 변화율 u=3 (가정)"]} steps={[{code:"z ← xW + b; a ← 1 / (1 + exp(−z))"},{code:"기울기 s ← a × (1 − a)"},{code:"dz ← u × s; dW ← dz × x; db ← dz"}]} output="a≈.880797, dz≈.314981, dW≈.629962, db≈.314981" /><p className="leading-8">한 위치의 계산을 끝까지 따라가 보았다. 다음 세 절에서는 실제 정의를 확인하며, 곡선을 바꾸면 같은 입력의 값과 변화율이 어떻게 달라지는지 본다.</p>
</section>
<section id="step-function" data-teach-level="5" className="space-y-6"><h2 className="text-2xl font-bold">8. 계단 함수에서는 작은 입력 변화가 앞쪽 학습으로 이어지지 않는다</h2>
<ShortExplainer spec={STEP_HEAD_SHORT} />
<p>
            계단 함수는 점수가 기준을 넘었는지만 보고 0 또는 1을 낸다. 스위치처럼 분명한 모양이지만 임계값(기준)을 빼면 모든 구간에서 점수를 조금
            움직여도 출력이 변하지 않는다. 그래서 최종 판정에 쓰는 앞 방향 결정과, 표준 역전파로 학습하는 은닉 활성함수는 따로 생각해야 한다.
          </p>
      <ExplainedFormula
        question="계단 함수가 은닉층의 표준 기울기 학습에 맞지 않는 이유는 무엇일까?"
        idea={<>임계값을 넘었는지를 지시함수로 만들면 앞 방향의 값은 분명하지만, 평평한 구간마다 미분이 0이라 뒤에서 온 변화율이 매개변수까지 이어지지 않는다.</>}
        formula={String.raw`H(z)=\mathbf 1[z\ge0],\qquad H'(z)=0\;(z\ne0)`}
        annotatedFormula={String.raw`\begin{aligned}H(z)&=\underbrace{\mathbf 1[z\ge0]}_{\text{threshold 통과면 1}}\\[4pt]H'(z)&=\underbrace{0}_{\text{평평한 구간은 변화 없음}}\quad(z\ne0)\end{aligned}`} mobileFormula={String.raw`\begin{aligned}H(z)&=\underbrace{\mathbf 1[z\ge0]}_{\text{threshold 통과면 1}}\\[4pt]H'(z)&=\underbrace{0}_{\substack{\text{평평한 구간은}\\[2pt]\text{변화 없음}}}\quad(z\ne0)\end{aligned}`}
        operations={[
          { expression: String.raw`\mathbf 1[z\ge0]`, annotation: ["연속 점수를 임계값과 비교해", "딱 잘라 낸 분류 표시로 바꾼다"] },
          { expression: String.raw`H'(z)=0`, annotation: ["임계값 밖에서는 출력이 변하지 않으므로", "뒤 방향의 국소 기울기도 0이다"] },
        ]}
        terms={[
          { symbol: "z", name: "점수", description: "임계값과 비교할 활성화 전 입력이다." },
          { symbol: "H(z)", name: "딱 잘라 낸 출력", description: "기준을 넘으면 1, 아니면 0이다." },
          { symbol: "H'(z)", name: "국소 미분", description: "출력이 점수 변화에 반응하는 국소 기울기다." },
          { symbol: "\\mathbf 1", name: "지시함수", description: "괄호 안 조건이 참이면 1, 거짓이면 0을 내는 연산이다." },
        ]}
        assumptions={["임계값 z=0에서는 불연속이라 표준 미분이 없다.", "대리 기울기(surrogate gradient) 방식은 앞 방향과 뒤 방향 규칙을 다르게 둔 별도 약속이다.", "출력 후처리의 딱 잘라 내는 판정에는 여전히 쓸 수 있다."]}
        interpretation="z=-0.01과 z=-10은 모두 0을 낸다. 같은 구간 안에서 가중치를 조금 바꿔도 출력이 그대로여서, 표준 연쇄 법칙은 학습 방향을 전달하지 못한다."
      /><p className="leading-8">NumPy의 heaviside 공식 정의는 x₁이 음수면 0, 양수면 1, 정확히 0이면 두 번째 인수 x₂를 낸다. 이 글의 H(z)=1[z≥0]는 x₂=1을 고른 경우다. 입력 2에서는 1, 입력 −2에서는 0이고 두 위치의 국소 기울기는 0이어서, 뒤 변화율 3은 모두 0으로 돌아간다.</p><p><a href="https://numpy.org/doc/stable/reference/generated/numpy.heaviside.html" className="text-primary underline">원문: NumPy heaviside의 piecewise 정의, 2026-10-04 확인</a></p><p className="leading-8">정확히 0에서 값을 1로 정했다고 미분이 생기지는 않는다. 불연속점의 함수값과 미분이 존재하는지는 서로 다른 질문이다. 다음에는 같은 2에서 기울기가 남는 곡선을 본다.</p>
</section>
<section id="sigmoid" data-teach-level="6" className="space-y-6"><h2 className="text-2xl font-bold">9. 공식 정의에 입력 2를 넣으면 값과 기울기를 다시 얻는다</h2>
<ShortExplainer spec={SIGMOID_HEAD_SHORT} />
<p>
            Sigmoid는 범위 제한이 없는 로짓(logit)을 0과 1 사이로 압축한다. 베르누이 확률이나 게이트 비율처럼 0–1의 의미가 필요한 곳에
            맞지만, 큰 양수와 큰 음수에서는 출력이 상한과 하한에 붙는다. 이 평평한 구간을 활성화 포화(saturation)라 부른다.
          </p>
      <ExplainedFormula
        question="Sigmoid의 출력과 국소 기울기를 한 번에 어떻게 읽을까?"
        idea={<>지수로 로짓의 부호와 크기를 양수 비율로 바꾼 뒤 1을 포함한 합으로 정규화한다. 미분은 출력 p와 남은 여유 1-p를 곱해서 구한다.</>}
        formula={String.raw`p=\sigma(z)=\frac1{1+e^{-z}},\qquad \sigma'(z)=p(1-p)`}
        annotatedFormula={String.raw`\begin{aligned}p&=\underbrace{\frac1{1+e^{-z}}}_{\text{logit을 0--1로 압축}}\\[4pt]s&=\underbrace{p(1-p)}_{\text{현재 출력의 local slope}}\end{aligned}`}
        operations={[
          { expression: String.raw`e^{-z}`, annotation: ["로짓의 방향과 크기를 양수 배율로 바꿔", "0과 1 사이 비율의 분모를 만든다"] },
          { expression: String.raw`1/(1+e^{-z})`, annotation: ["양수 배율을 1과 함께 정규화해", "베르누이 확률이나 게이트 비율을 만든다"] },
          { expression: String.raw`p(1-p)`, annotation: ["현재 출력과 상한까지 남은 여유를 곱해", "뒤 방향에서 쓸 국소 기울기를 계산한다"] },
        ]}
        terms={[
          { symbol: "z", name: "로짓", description: "확률로 바꾸기 전의 범위 제한 없는 점수다." },
          { symbol: "p", name: "Sigmoid 출력", description: "0과 1 사이의 확률 또는 게이트 비율이다." },
          { symbol: "s", name: "국소 기울기", description: "뒤 방향 신호에 곱하는 Sigmoid의 미분이다." },
          { symbol: "e", name: "지수의 밑", description: "로짓 차이를 곱셈 배율로 바꾸는 자연상수다." },
        ]}
        assumptions={["확률로 해석할 때는 목표값과 손실도 베르누이 약속을 따라야 한다.", "은닉층의 여러 야코비안과 잔차 경로는 이 국소 기울기 밖의 별도 요인이다.", "부동소수점 자료형과 손실 융합 구현에 따라 수치 안정화 방식이 달라진다."]}
        interpretation="z=0이면 p=0.5이고 기울기는 0.25다. z=10이면 p가 거의 1이라 p(1-p)가 거의 0이 되며, 이 지점에서 Sigmoid는 입력 변화를 거의 전달하지 않는다."
      /><p className="leading-8">PyTorch Sigmoid 공식 문서의 정의는 σ(x)=1/(1+exp(−x))이다. 같은 입력 2를 넣으면 약 0.880797이 나온다. 이를 미분하면 exp(−x)/(1+exp(−x))²이고, 앞 결과 p를 재사용하면 p(1−p)가 된다. 따라서 기울기는 약 0.104994이고 뒤 변화율은 3배인 약 0.314981이다.</p><p><a href="https://docs.pytorch.org/docs/2.14/generated/torch.nn.Sigmoid.html" className="text-primary underline">원문: PyTorch 2.14 Sigmoid의 정의</a></p><p className="leading-8">입력 0에서는 기울기가 0.25이고 입력 10에서는 약 0.0000454다. 출력이 상한에 붙을수록 입력을 조금 바꾸어도 결과가 거의 움직이지 않는 상태를 포화(saturation)라고 부른다. 부호를 보존하는 곡선에서도 이 문제가 남는지 비교해 보자.</p>
</section>
<section id="tanh" data-teach-level="6" className="space-y-6"><h2 className="text-2xl font-bold">10. 부호를 남기는 곡선도 양 끝에서는 기울기가 작아진다</h2>
<ShortExplainer spec={TANH_HEAD_SHORT} />
<p>
            Tanh는 실수 입력을 -1과 1 사이로 압축한다. 0 근처에서는 기울기가 1이라 부호가 있는 후보 상태를 비교적 그대로 전달하므로,
            순환 셀의 후보 값처럼 방향을 보존해야 하는 곳에 쓰인다. 하지만 절댓값이 큰 곳에서는 Sigmoid처럼 평평해진다.
          </p>
      <ExplainedFormula
        question="Tanh는 왜 0 근처에서는 신호를 살리고 큰 입력에서는 포화할까?"
        idea={<>앞 방향의 출력 h를 -1과 1 사이에 두고 미분은 1-h²으로 계산한다. h가 0이면 기울기가 1이고, ±1에 가까우면 기울기가 0이다.</>}
        formula={String.raw`h=\tanh(z),\qquad \frac{dh}{dz}=1-h^2`}
        annotatedFormula={String.raw`\begin{aligned}h&=\underbrace{\tanh(z)}_{\text{signed 값을 -1에서 1로 압축}}\\[4pt]s&=\underbrace{1-h^2}_{\text{경계에 가까울수록 slope 감소}}\end{aligned}`}
        operations={[
          { expression: String.raw`\tanh(z)`, annotation: ["입력의 음수·양수 방향을 보존하면서", "범위가 제한된 부호 있는 상태로 바꾼다"] },
          { expression: String.raw`1-h^2`, annotation: ["현재 출력 크기의 제곱을 1에서 빼", "0 중심에서 크고 경계에서 작은 기울기를 만든다"] },
        ]}
        terms={[
          { symbol: "z", name: "활성화 전 입력", description: "Tanh가 읽는 범위 제한 없는 입력이다." },
          { symbol: "h", name: "부호 있는 활성화 값", description: "-1과 1 사이의 출력 상태다." },
          { symbol: "s", name: "국소 기울기", description: "뒤 방향 신호에 곱할 Tanh의 미분이다." },
        ]}
        assumptions={["스칼라 좌표 하나의 식이며 벡터에는 원소별로 적용한다.", "출력이 0을 중심으로 한다는 점이 포화나 전체 네트워크의 기울기 문제를 없애지는 않는다.", "순환 게이트의 Sigmoid와 후보 값의 Tanh는 서로 다른 의미를 가진다."]}
        interpretation="z=0이면 h=0이고 기울기는 1이다. |z|가 커져 h≈±1이 되면 1-h²≈0이므로, 부호 있는 출력은 유지해도 작은 입력 차이는 거의 사라진다."
      /><p className="leading-8">PyTorch Tanh 공식 정의는 tanh(x)=(exp(x)−exp(−x))/(exp(x)+exp(−x))이다. 같은 입력 2를 넣으면 약 0.964028이고, 몫을 미분해 정리하면 기울기 1−tanh²(x)≈0.070651이 된다. 뒤 변화율 3을 곱하면 약 0.211952다.</p><p><a href="https://docs.pytorch.org/docs/2.14/generated/torch.nn.Tanh.html" className="text-primary underline">원문: PyTorch 2.14 Tanh의 정의</a></p><p className="leading-8">입력 0에서는 값 0과 기울기 1이 나오지만 큰 입력에서는 기울기가 작아진다. 0을 중심으로 양쪽 부호를 갖는다는 성질이 모든 위치에서 큰 변화율을 보장하지는 않는다. 아래 곡선에서 입력 위치를 움직이며 두 양을 함께 확인해 보자.</p><ActivationCurve mode="foundations" />
</section>
<section id="comparison" data-teach-level="7" className="space-y-6"><h2 className="text-2xl font-bold">11. 출력의 의미와 학습 경로를 함께 고른다</h2>
<ShortExplainer spec={COMPARISON_HEAD_SHORT} />
<p className="leading-8">뒤의 변화율 3을 받는 같은 입력 2에서도 Step은 0, Sigmoid는 약 0.314981, Tanh는 약 0.211952를 앞으로 돌려보냈다. 하나의 활성함수만 보고 전체 학습의 안정성을 판정하지 않고, 앞뒤 가중치와 여러 경로가 함께 만드는 변화율도 확인한다.</p><div className="grid gap-4 sm:grid-cols-3">
        {[
          ["Step", "딱 잘라 내는 판정", "은닉층 역전파에서 기울기가 0"],
          ["Sigmoid", "0–1 확률·게이트", "양 끝의 포화와 0이 아닌 중심"],
          ["Tanh", "−1–1 부호 있는 상태", "|z|가 클 때의 포화"],
        ].map(([name, meaning, boundary]) => <div key={name} className="rounded-xl border border-border p-4"><p className="font-bold">{name}</p><p className="mt-2 text-sm leading-6">{meaning}</p><p className="mt-2 text-xs leading-5 text-muted-foreground">한계 — {boundary}</p></div>)}
      </div>
      <p>은닉 순방향 층의 rectifier 계열은 <a href="/cs/ai/rectifier-activations" className="text-primary hover:underline">ReLU·rectifier 글</a>에서, Transformer의 GELU·SiLU·SwiGLU는 <a href="/cs/ai/gated-activations" className="text-primary hover:underline">smooth·gated activation 글</a>에서 이어진다.</p>
      <div id="paper-efficient-backprop"><CitationBlock source="LeCun et al. — Efficient BackProp" citeKey={1} type="paper" href="http://yann.lecun.com/exdb/publis/pdf/lecun-98b.pdf"><p><strong>문제:</strong> 기울기 기반 신경망의 학습을 입력·목표값의 크기 조정과 활성함수 선택까지 포함해 안정화하려 한다.</p><p><strong>기여:</strong> 중심 맞추기·정규화·Sigmoid 계열과 곡률 관점의 실용적인 학습 원칙을 정리했다.</p><p><strong>전제:</strong> 당시의 순방향 구조와 기울기 최적화를 분석한 범위다.</p><p><strong>근거 범위:</strong> Sigmoid와 Tanh의 크기 조정과 포화를 읽는 기반이다.</p><p><strong>말하지 않는 것:</strong> 특정 활성함수가 현대의 모든 구조에서 최적이라는 결과가 아니다.</p></CitationBlock></div>
      <div id="paper-glorot-saturation"><CitationBlock source="Glorot & Bengio — Understanding the Difficulty of Training Deep Feedforward Neural Networks" citeKey={2} type="paper" href="https://proceedings.mlr.press/v9/glorot10a.html"><p><strong>문제:</strong> 깊은 신경망에서 활성화 값과 기울기가 층을 지날 때 포화와 크기가 무너지는 원인을 분석한다.</p><p><strong>기여:</strong> 활성화 통계와 야코비안 특잇값, 입력·출력 연결 수에 맞춘 초기화를 연결했다.</p><p><strong>전제:</strong> 논문의 Sigmoid·Tanh 신경망과 데이터·최적화기 조건이다.</p><p><strong>근거 범위:</strong> 포화와 초기화 크기의 상호작용이다.</p><p><strong>말하지 않는 것:</strong> Xavier 초기화 하나가 모든 활성함수·정규화 조합에서 최적이라는 뜻은 아니다.</p></CitationBlock></div><ContentBoundary article="activation-functions" /><h3 className="text-xl font-semibold">읽은 내용으로 예측해 보자</h3><ol className="list-decimal space-y-3 pl-6"><li>Sigmoid 입력 2에서 출력 0.880797과 뒤로 곱할 0.104994는 각각 어디에 쓰일까? (답: 7절)</li><li>계단 함수에서 입력 2를 2.001로 바꾸면 뒤 변화율 3은 어떻게 전달될까? (답: 8절)</li><li>Tanh의 출력이 0을 중심으로 한다는 사실이 포화를 없애 줄까? (답: 10절)</li></ol>
</section>
</article>;}
