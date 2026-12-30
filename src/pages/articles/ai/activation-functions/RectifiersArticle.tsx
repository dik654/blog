import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ActivationFamilyFlowViz from "./viz/ActivationFamilyFlowViz";


import NumericPath from "../../world-systems/NumericPath";
import AlgorithmBlock from "@/components/ui/algorithm-block";
import ActivationCurve from "./viz/ActivationCurve";
import SharedWeightFlipViz from "./viz/SharedWeightFlipViz";
import TwoGradientsViz from "./viz/TwoGradientsViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { CASE, COMPARISON, DYING, LEAKY, OVERVIEW, PARTS, RELU, TRACE } from "./viz/rectifierHeads.shorts";

export default function RectifierActivationsArticle(){return <article className="space-y-16">
<section id="overview" data-teach-level="S" className="space-y-6"><h2 className="text-2xl font-bold">1. 음수를 지우면 돌아갈 학습 신호까지 사라진다</h2>
<ShortExplainer spec={OVERVIEW} />
<p className="leading-8">두 칸이 숫자 −2와 3을 받았고, 음수만 0으로 바꾸기로 했다고 하자(가정). 앞으로 나가는 결과는 0과 3이다. 계산이 단순하고 양수의 크기도 그대로 남는데, 나중에 앞의 −2를 고치려 하면 조금 바꿔 봐야 출력에는 아무 변화가 없다는 문제에 부딪힌다.</p><p className="leading-8">같은 두 값에 음수 구간을 자르는 규칙, 조금 남기는 규칙, 부드럽게 눌러 남기는 규칙을 차례로 걸어 보면서, 각 규칙이 앞으로 어떤 값을 보내고 뒤의 학습 신호는 얼마나 돌려보내는지 함께 본다. 숫자 하나가 움직이는 방식과 여러 층 전체의 안정성은 따로 따진다.</p><p className="leading-8">입력은 (−2,3), 뒤에서 각 칸에 오는 변화율은 (4,4)로 끝까지 고정한다(가정). 조건이 같아야 음수를 남기는 선택이 실제로 무엇을 바꾸는지 드러난다.</p>
</section>
<section id="black-box" data-teach-level="B" className="space-y-6"><h2 className="text-2xl font-bold">2. 앞에서 통과했는지를 뒤에서 다시 묻는다</h2>
<NumericPath title="앞으로 0을 내는 칸은 뒤의 변화율도 0이 된다" steps={[{label:"두 입력",value:"−2, 3"},{label:"앞으로 보낸 값",value:"0, 3"},{label:"그 위치의 기울기",value:"0, 1"},{label:"뒤의 4를 곱하기",value:"0, 4"}]} />
<p className="leading-8">계산은 세 토막이다. 입력의 부호를 확인하고, 부호에 맞춰 값을 바꾸고, 그 구간의 기울기를 뒤에서 온 변화율에 곱한다. 음수를 0으로 지운 구간은 출력이 평평해서 기울기도 0이지만, 양수를 그대로 내보내는 구간의 기울기는 1이다.</p><p className="leading-8">앞의 값을 지우는 일과 뒤의 변화율을 지우는 일은 같은 선택에서 나온다. 이 연결을 작은 숫자로 확인한 다음에 오래 닫혀 있는 칸을 가려 보자.</p>
</section>
<section id="case" data-teach-level="0" className="space-y-6"><h2 className="text-2xl font-bold">3. −2를 살짝 옮겨도 0이면 돌아갈 변화율이 없다</h2>
<ShortExplainer spec={CASE} />
<p className="leading-8">−2를 −1.999로 조금 올려도 결과는 0이다. 이 구간의 변화율이 0이니 뒤에서 받은 4를 곱해도 0이 남는다. 거꾸로 3을 3.001로 올리면 출력도 0.001만큼 따라 움직이고, 기울기 1에 뒤의 4를 곱한 4가 앞 계산까지 간다.</p><p className="leading-8">여기서 구한 것은 앞 계산의 변화율일 뿐 가중치를 실제로 고친 것은 아니다. 뒤에 똑같이 4가 들어와도 지금 입력이 어느 구간에 있느냐에 따라 고칠 방향의 정보는 달라진다. 두 직선이 정확히 0에서 만나는 문제는 뒤에서 따로 다루기로 하자.</p><p className="leading-8">음수가 한 번 나온 것과 계속 음수에 머무는 것은 다른 일이다. 둘을 가르려면 어느 칸의 값을 어느 시간 범위에서 관측할지부터 정해야 한다.</p>
</section>
<section id="parts" data-teach-level="1" className="space-y-6"><h2 className="text-2xl font-bold">4. 부호를 판단하는 일과 관측을 기록하는 일</h2>
<ShortExplainer spec={PARTS} />
<p className="leading-8">값을 바꾸는 부분은 지금 입력 −2가 음수인지 판단하고, 기울기를 돌려보내는 부분은 그 판단을 받아 뒤의 4에 0을 곱한다. 학습 상태를 진단하는 부분은 같은 칸이 다음 자료에서도 음수였는지를 적어 둔다. 이번 한 번의 결과만으로는 앞으로 들어올 모든 입력을 알 수 없기 때문이다.</p><p className="leading-8">예컨대 다음 두 묶음에서 같은 칸의 값이 −1과 0.5였다면 마지막에는 다시 열린다(가정). 관측한 값이 −2,−1,−0.5처럼 전부 음수였다면 '그 범위에서는 계속 닫혀 있었다'까지는 말할 수 있다. 다만 그 기록 범위에 대한 말이지, 앞으로 절대 열리지 않는다는 주장은 아니다.</p><p className="leading-8">진단할 대상은 정해졌다. 음수 기울기를 아주 조금 남기면 지금 사례가 어떻게 달라지는지는 다음 절의 몫이다.</p>
<p className="leading-8">음수 경로 하나가 닫혔다고 해서 앞의 학습 값이 늘 멈추는 것은 아니다. 두 입력이 곱셈 값 하나를 함께 쓴다고 하자. 그 값이 1이고 더하는 값이 0이면 입력 −2와 3은 그대로 −2와 3이 된다. 출력 뒤에서는 각각 변화율 4가 오고, 두 기여를 더해 학습하기로 한다(가정).</p><SharedWeightFlipViz /><p className="leading-8">음수 입력의 길은 닫혀 있어 공유 값에 보태는 기여가 0이다. 양수 입력의 길은 열려 있으므로 4×3=12를 보태고, 합은 12가 된다. 이동 크기를 0.1로 잡고 이 공유 값을 고치면 1−0.1×12=−0.2다(가정). 한 입력의 길이 닫혀 있어도 같은 값을 건드리는 다른 길이 있었던 것이다.</p><p className="leading-8">같은 두 입력을 다시 넣으면 −2×(−0.2)=0.4, 3×(−0.2)=−0.6이 나온다. 아까 닫혔던 길이 열리는 대신 열렸던 길이 닫히는 셈이다. 이렇게 크게 움직인 것이 좋은 학습이라는 뜻은 아니다. 한 입력의 출력이 0이라는 것만 보고 학습 값이 영원히 안 바뀐다고 판단할 수는 없다는 점을 보이는 계산이다.</p><p className="leading-8">반대로 관찰한 자료가 모두 같은 길을 닫고 다른 경로의 기여도 이전 기록도 없다면, 이 계산만으로 그 값이 움직이기는 어렵다. 그러니 한 번의 출력, 여러 자료에서 열린 비율, 실제 학습 값이 변한 양은 따로 관찰해야 한다.</p><p className="leading-8">입력의 부호와 돌아오는 변화율의 부호 역시 별개다. 양수 입력은 길을 열지만 뒤에서 온 변화율이 음수라면 그 음수가 그대로 돌아간다. 열린 길이란 학습 값을 늘 늘리라는 지시가 아니라 이번 변화율을 통과시키라는 뜻이다.</p>
</section>
<section id="why-negative-path" data-teach-level="2" className="space-y-6"><h2 className="text-2xl font-bold">5. 음수를 조금 남기면 변화율도 가는 길이 생긴다</h2>
<ShortExplainer spec={LEAKY} />
<p className="leading-8">음수 입력을 0으로 만드는 대신 0.01배 해 보자(가정). −2는 −0.02가 되고 이 직선의 기울기는 0.01이라, 뒤 변화율 4를 곱한 0.04가 앞 계산에 전해진다. 양수 3은 전과 마찬가지로 3이고 뒤 변화율도 4다.</p><p className="leading-8">가는 통로 덕분에 국소 변화율이 완전히 끊기지는 않는다. 그래도 0.04는 원래 4의 100분의 1에 불과하다. 여러 층을 거치며 작아지는 문제나 잘못 잡은 학습 속도까지 이 선택 하나로 풀리지는 않으며, 음수 통로를 고정할지 학습으로 조절할지도 따로 정할 일이다.</p><p className="leading-8">음수를 어떻게 다루느냐에 따라 값과 변화율이 함께 달라졌다. 바로 이 선택들이 다음 절의 이름을 가른다.</p>
</section>
<section id="names" data-teach-level="3" className="space-y-6"><h2 className="text-2xl font-bold">6. 음수를 다루는 방식마다 이름이 다르다</h2>
<ActivationFamilyFlowViz mode="rectifiers" />
<p className="leading-8">표의 왼쪽 열은 먼저 살펴본 역할이고, 오른쪽 열은 이번 사례에서의 값이다.</p><div className="overflow-x-auto"><table className="w-full text-left text-sm"><thead><tr><th>먼저 본 역할</th><th>이름</th><th>이번 사례</th></tr></thead><tbody><tr><td>음수를 0으로, 양수는 그대로 보냄</td><td>ReLU</td><td>(−2,3)→(0,3)</td></tr><tr><td>여러 묶음에서 계속 음수여서 경로가 닫힘</td><td>Dying ReLU</td><td>한 번의 0과 구별</td></tr><tr><td>음수 기울기를 작은 고정값으로 남김</td><td>Leaky ReLU</td><td>−2×.01=−.02</td></tr><tr><td>음수 기울기를 학습 값으로 가짐</td><td>PReLU</td><td>a의 gradient도 계산</td></tr><tr><td>음수에서 지수 곡선의 하한으로 접근</td><td>ELU</td><td>음수 끝은 다시 평평해짐</td></tr><tr><td>정해진 상수와 초기화 조건으로 분포를 안정시킴</td><td>SELU</td><td>평균·분산의 조건부 분석</td></tr></tbody></table></div><p className="leading-8">한 계열 이름을 나눠 써도 음수 기울기를 다루는지 전체 분포를 다루는지 목표가 다르다. 그래서 먼저 한 입력의 경로를 그대로 대조한 뒤 원문의 조건을 확인한다.</p>
</section>
<section id="trace" data-teach-level="4" className="space-y-6"><h2 className="text-2xl font-bold">7. 같은 (−2,3)을 두 규칙에 끝까지 통과시키면</h2>
<ShortExplainer spec={TRACE} />
<p className="leading-8">ReLU 쪽은 (−2,3)→(0,3)이고 국소 기울기는 (0,1), 뒤 변화율 (4,4)와 곱하면 (0,4)가 된다. 음수 기울기 0.01을 둔 쪽은 (−2,3)→(−0.02,3), 기울기 (0.01,1), 뒤로 가는 값 (0.04,4)다. 입력도 뒤 변화율도 같은데 음수 칸만 달라졌다.</p><AlgorithmBlock title="음수 기울기를 둔 두 구간 함수 (의사코드)" input={["각 칸의 입력 z, 뒤 변화율 u, 음수 기울기 a", "사례 z=(−2,3), u=(4,4), a=0 또는 .01 (가정)"]} steps={[{code:"z > 0이면: 출력 ← z; 앞 변화율 ← u"},{code:"z < 0이면: 출력 ← a × z; 앞 변화율 ← a × u"},{code:"z = 0이면: 구현에서 고른 미분 규칙을 별도로 적용"}]} output="a=0이면 출력(0,3), 변화율(0,4); a=.01이면 출력(−.02,3), 변화율(.04,4)" /><p className="leading-8">두 값과 두 변화율이 하나로 이어졌다. 이제 아래 원문의 정의에 같은 숫자를 다시 넣어, 앞에서 설명한 구간 조건이 실제 정의와 맞는지 확인한다.</p>
</section>
<section id="relu" data-teach-level="5" className="space-y-6"><h2 className="text-2xl font-bold">8. 원문 식에서 음수 기울기를 0으로 두면 ReLU다</h2>
<ShortExplainer spec={RELU} />
<p>ReLU activation은 pre-activation z가 음수면 0을, 양수면 z를 그대로 낸다. Forward에서는 sparse activation이 생기고, backward에서는 양수였던 coordinate만 gradient를 흘려보내는 binary mask처럼 움직인다.</p>
<ExplainedFormula
        question="ReLU의 forward와 backward mask는 어떻게 이어질까?"
        idea={<>Forward는 0과 z 중 큰 쪽을 고른다. Backward는 forward 때 z가 양수였던 자리만 1로 열어 upstream gradient를 흘려보낸다.</>}
        formula={String.raw`a=\max(0,z),\qquad \frac{da}{dz}=\mathbf 1[z>0]`}
        annotatedFormula={String.raw`\begin{aligned}a&=\underbrace{\max(0,z)}_{\text{음수는 자르고 양수는 통과}}\\[4pt]m&=\underbrace{\mathbf 1[z>0]}_{\text{양수였던 위치만 gradient 통과}}\end{aligned}`}
        operations={[
          { expression: String.raw`\max(0,z)`, annotation: ["0과 pre-activation을 비교해", "음수 response는 제거하고 양수 값은 보존"] },
          { expression: String.raw`\mathbf 1[z>0]`, annotation: ["forward에서 열린 양수 위치를 기록해", "backward upstream gradient의 통과 mask 생성"] },
        ]}
        terms={[
          { symbol: "z", name: "pre-activation", description: "ReLU가 읽는 affine score" },
          { symbol: "a", name: "ReLU output", description: "0 이상으로 rectified된 activation" },
          { symbol: "m", name: "backward mask", description: "양수 자리는 1, 음수 자리는 0인 local derivative" },
          { symbol: "\\mathbf 1", name: "indicator", description: "조건이 참인 자리만 1로 여는 연산" },
        ]}
        assumptions={["z=0에는 표준 derivative가 없고, 예시는 흔한 convention대로 0을 고른다.", "Vector input에는 coordinate마다 따로 적용한다.", "Local derivative가 1이어도 network 전체의 gradient 보존이 보장되지는 않는다."]}
        interpretation="z=-2이면 a=0에 mask=0, z=3이면 a=3에 mask=1이다. ReLU의 장점과 실패는 똑같이 이 mask의 어느 쪽에 오래 머무느냐에서 나온다."
      />
      <div id="paper-relu"><CitationBlock source="Nair & Hinton — Rectified Linear Units Improve Restricted Boltzmann Machines" citeKey={1} type="paper" href="https://www.cs.toronto.edu/~fritz/absps/reluICML.pdf"><p><strong>문제:</strong> Binary stochastic hidden unit보다 풍부하면서 학습도 되는 representation을 만든다.</p><p><strong>기여:</strong> Rectified unit을 noisy replicated binary unit의 눈으로 해석하고 RBM에서 평가한다.</p><p><strong>전제:</strong> 논문의 RBM architecture·training·dataset 조건</p><p><strong>근거 범위:</strong> 2010년 rectified unit의 초기 해석과 실험</p><p><strong>말하지 않는 것:</strong> ReLU가 모든 deep architecture에서 늘 최적이라고 증명한 것은 아니다.</p></CitationBlock></div><p className="leading-8">He 등, Delving Deep into Rectifiers 2쪽 식 (1)의 실제 정의는 양수 yᵢ는 그대로 두고 0 이하에서는 aᵢyᵢ를 내며, 원문 설명대로 aᵢ=0이면 ReLU다. 처음의 y=(−2,3)에 a=0을 대입하면 (0,3)이 나오고, 두 열린 구간의 미분은 (0,1)이다.</p><p className="leading-8">입력 0에서는 양쪽 기울기가 서로 달라 표준 미분이 없다. 프로그램이 0을 돌려주게 정하는 것은 그 지점의 계산 규약일 뿐이다. 다음으로 a를 0이 아닌 값으로 두는 경우와 학습하는 경우를 비교한다.</p>
</section>
<section id="negative-slope" data-teach-level="6" className="space-y-6"><h2 className="text-2xl font-bold">9. 음수 기울기 a도 학습하면 무엇이 갱신할까?</h2>
<TwoGradientsViz />
<p>Negative-slope rectifier는 음수 입력을 0으로 만들지 않고 a배로 줄여 통과시킨다. Leaky ReLU는 a를 hyperparameter로 고정하고 PReLU는 a를 parameter로 학습한다. 끊겼던 local gradient는 되살아나지만 learning rate나 잘못된 initialization 같은 원인까지 모두 없애지는 않는다.</p>
<ExplainedFormula
        question="음수 slope a는 forward 값과 backward gradient를 어떻게 바꿀까?"
        idea={<>양수 구간은 identity 그대로 두고 음수 구간에서만 z에 a를 곱한다. 이 a가 backward의 local slope이기도 해서 upstream gradient가 지나갈 좁은 길이 남는다.</>}
        formula={String.raw`f_a(z)=\max(az,z),\qquad f_a'(z)=a\;(z<0)`}
        annotatedFormula={String.raw`\begin{aligned}y_-&=\underbrace{az}_{\text{음수 값을 a배로 보존}}\\[4pt]f_a(z)&=\underbrace{\max(y_-,z)}_{\text{음수 slope와 identity 중 선택}}\\[4pt]f_a'(z)&=\underbrace{a}_{\text{음수 gradient 통로}}\quad(z<0)\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}y_-=\underbrace{az}_{\text{음수 값을 a배로 보존}}\\[9pt]f_a(z)=\underbrace{\max(y_-,z)}_{\substack{\text{음수 slope와}\\[2pt]\text{identity 중 선택}}}\\[9pt]f_a'(z)=\underbrace{a}_{\substack{\text{음수 gradient}\\[2pt]\text{통로}}}\quad(z<0)\end{gathered}`}
        operations={[
          { expression: String.raw`az`, annotation: ["음수 input을 작은 slope로 축소해", "forward sign과 일부 크기를 남김"] },
          { expression: String.raw`\max(az,z)`, annotation: ["음수면 leaky, 양수면 identity를 골라", "ReLU와 같은 hinge 유지"] },
          { expression: String.raw`f_a'(z)=a`, annotation: ["음수 branch의 직선 기울기를 그대로 사용해", "upstream gradient가 완전히 0이 되는 것을 방지"] },
        ]}
        terms={[
          { symbol: "a", name: "negative slope", description: "Leaky ReLU는 고정하고 PReLU는 학습하는 작은 기울기" },
          { symbol: "z", name: "pre-activation", description: "Rectifier에 들어오는 affine score" },
          { symbol: "y_-", name: "negative branch value", description: "음수 구간에서 a배로 줄인 후보 값" },
          { symbol: "f_a'(z)", name: "local slope", description: "Backward의 upstream gradient에 곱하는 음수 branch 기울기" },
        ]}
        assumptions={["0<a<1인 전형적인 leaky setting을 쓴다.", "PReLU parameter의 scope가 channel-wise인지 shared인지 밝힌다.", "initialization·optimizer·parameter budget을 맞추고 baseline과 비교한다."]}
        interpretation="z=-2, a=0.01이면 output은 -0.02, local slope는 0.01이다. Gradient가 작아지긴 해도 0은 아니어서, 이 차이가 dead path를 누그러뜨린다."
      />
      <div id="paper-prelu"><CitationBlock source="He et al. — Delving Deep into Rectifiers" citeKey={2} type="paper" href="https://arxiv.org/abs/1502.01852"><p><strong>문제:</strong> Rectifier의 음수 구간과 깊은 network의 초기 signal scale을 함께 손본다.</p><p><strong>기여:</strong> PReLU와 rectifier-aware initialization을 제안하고 ImageNet에서 평가한다.</p><p><strong>전제:</strong> 논문의 CNN·training·parameterization 조건</p><p><strong>근거 범위:</strong> PReLU와 초기화를 결합한 vision 실험</p><p><strong>말하지 않는 것:</strong> 학습 slope 하나로 모든 dead unit이나 optimization 실패가 풀린다는 뜻은 아니다.</p></CitationBlock></div>
      <div id="paper-elu"><CitationBlock source="Clevert et al. — Fast and Accurate Deep Network Learning by ELUs" citeKey={3} type="paper" href="https://arxiv.org/abs/1511.07289"><p><strong>문제:</strong> Rectifier network의 positive mean shift를 줄이고 학습 속도를 높이려 한다.</p><p><strong>기여:</strong> 음수 포화 구간이 있는 ELU를 제안하고 당시 vision benchmark에서 비교한다.</p><p><strong>전제:</strong> 논문의 architecture·initialization·optimizer 조건</p><p><strong>근거 범위:</strong> ELU의 negative saturation과 당시 실험</p><p><strong>말하지 않는 것:</strong> Negative saturation이 모든 vanishing gradient를 막는다는 뜻은 아니다.</p></CitationBlock></div><p className="leading-8">원문 식 (1)에 a=0.01과 z=−2를 넣으면 −0.02다(원문은 입력을 y로 쓴다). 식 (3)에 따르면 음수 구간에서 출력의 a에 대한 변화율은 입력 z 그 자체다. 그래서 뒤 변화율 4를 받은 a의 gradient는 4×(−2)=−8이고, 양수 입력 3은 a를 쓰지 않으므로 이 경로의 기여는 0이다(가정).</p><p className="leading-8">이 값은 입력 쪽으로 돌아간 0.04와 다르다. 0.04는 z를 고칠 때의 변화율, −8은 a를 고칠 때의 변화율이다. 기울기를 공유한다면 해당 칸들이 a에 보태는 기여를 합친다. 원문은 a의 범위를 강제로 묶지 않고 초기값 0.25를 쓴다. 위의 max(az,z) 표현은 0&lt;a&lt;1이라고 밝힌 범위의 설명이므로, 임의로 학습된 a에는 원문의 부호별 정의를 적용해야 한다.</p><p className="leading-8">음수 입력에 지수 곡선을 쓰는 ELU에서 α=1이면 −2의 출력은 exp(−2)−1≈−0.864665다(가정). 음수 통로가 있어도 하한에 가까운 구간은 다시 평평해질 수 있는 셈이다. 다음 절은 이런 곡선과 전체 분포 조건을 함께 고른 방법을 다룬다.</p>
</section>
<section id="self-normalization" data-teach-level="6" className="space-y-6"><h2 className="text-2xl font-bold">10. SELU에 같은 값을 넣어도 두 값이 저절로 표준화되지는 않는다</h2>
<ActivationCurve mode="rectifiers" />
<p>Self-normalizing activation은 layer를 지나도 activation의 평균과 분산이 안정된 fixed point 근처로 돌아오게 하려는 설계다. 논문의 수축 논리를 적용하려면 SELU의 α·λ, LeCun normal initialization, feed-forward 조건과 AlphaDropout을 함께 써야 한다.</p>
<ExplainedFormula
        question="SELU의 식은 ordinary ELU와 다른 fixed-point recipe를 어떻게 담을까?"
        idea={<>음수에는 α(e^z-1), 양수에는 z를 쓰고 전체에 λ를 곱한다. 두 상수는 입력의 mean·variance mapping이 목표 fixed point 근처로 돌아오도록 짝지어 고른 값이다.</>}
        formula={String.raw`\operatorname{selu}(z)=\lambda\begin{cases}z&z>0\\\alpha(e^z-1)&z\le0\end{cases}`}
        annotatedFormula={String.raw`\begin{aligned}u_-&=\underbrace{\alpha(e^z-1)}_{\text{음수 값을 유한 하한으로 압축}}\\[4pt]u&=\underbrace{\begin{cases}z&z>0\\u_-&z\le0\end{cases}}_{\text{양수 identity와 음수 branch 선택}}\\[4pt]y&=\underbrace{\lambda u}_{\text{목표 mean·variance scale로 조정}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}u_-=\underbrace{\alpha(e^z-1)}_{\substack{\text{음수 값을 유한}\\[2pt]\text{하한으로 압축}}}\\[4pt]u=\underbrace{\begin{cases}z&z>0\\u_-&z\le0\end{cases}}_{\substack{\text{양수 identity와}\\[2pt]\text{음수 branch 선택}}}\\[4pt]y=\underbrace{\lambda u}_{\substack{\text{목표 mean·variance}\\[2pt]\text{scale로 조정}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\alpha(e^z-1)`, annotation: ["음수 input을 exponential tail로 눌러", "output mean을 낮추고 finite lower bound 생성"] },
          { expression: String.raw`\begin{cases}z&z>0\\u_-&z\le0\end{cases}`, annotation: ["부호에 따라 identity와 saturating branch를 골라", "비대칭 response 구성"] },
          { expression: String.raw`\lambda u`, annotation: ["두 branch의 output을 fixed scale로 확대해", "논문이 분석한 mean·variance mapping에 맞춤"] },
        ]}
        terms={[
          { symbol: "z", name: "pre-activation", description: "SELU에 들어오는 score" },
          { symbol: "\\alpha", name: "negative saturation constant", description: "음수 branch의 하한과 모양을 정하는 고정 상수" },
          { symbol: "\\lambda", name: "output scale constant", description: "output 전체의 scale을 맞추는 고정 상수" },
          { symbol: "u_-", name: "negative branch", description: "음수 input을 지수 곡선으로 눌러 둔 값" },
          { symbol: "y", name: "SELU output", description: "branch 선택과 λ scaling까지 마친 activation" },
        ]}
        assumptions={["논문의 α≈1.6733, λ≈1.0507을 쓴다.", "LeCun normal initialization과 feed-forward independence 근사를 함께 둔다.", "Dropout이 필요하면 ordinary dropout 말고 AlphaDropout 조건을 검토한다.", "residual·normalization·convolution 구조로 저절로 일반화되지는 않는다."]}
        interpretation="SELU는 ELU의 이름만 바꾼 것이 아니다. 함수·상수·초기 분포·architecture가 어울려 mean 0, variance 1 부근의 mapping을 만들 때에야 self-normalizing 주장을 평가할 수 있다."
      />
      <div id="paper-selu"><CitationBlock source="Klambauer et al. — Self-Normalizing Neural Networks" citeKey={4} type="paper" href="https://arxiv.org/abs/1706.02515"><p><strong>문제:</strong> Normalization layer 없이 깊은 feed-forward network의 activation mean·variance를 안정시킨다.</p><p><strong>기여:</strong> SELU의 fixed point와 contraction 조건, AlphaDropout recipe를 제안한다.</p><p><strong>전제:</strong> 독립에 가까운 입력·fan-in·LeCun initialization과 논문의 network 조건</p><p><strong>근거 범위:</strong> Self-normalization의 수학 조건과 논문 benchmark</p><p><strong>말하지 않는 것:</strong> SELU 함수만 끼우면 아무 CNN·RNN·Transformer나 저절로 정규화된다는 뜻은 아니다.</p></CitationBlock></div><p className="leading-8">Self-Normalizing Neural Networks 3쪽 식 (2)의 실제 정의에 입력 −2와 3을 넣어 보자. 원문의 α≈1.673263, λ≈1.050701을 쓰면 출력은 약 −1.520166과 3.152103이다. 음수 쪽 기울기는 λαexp(−2)≈0.237933, 양수 쪽은 λ≈1.050701이어서 뒤 변화율 4는 각각 약 0.951731과 4.202804가 된다.</p><p className="leading-8">두 출력의 평균은 약 0.815968이라 0이 아니다. SELU를 묶음마다 평균 0으로 강제하는 함수로 읽는 해석은 이 작은 예에서부터 틀린다. 원문의 분석 대상은 정해진 분포와 초기화 조건에서 여러 층의 평균·분산 변환이 고정점 가까이 돌아오는지 여부인 셈이다. 함수값 하나와 분포에 관한 정리는 구분해야 한다.</p>
</section>
<section id="dying-relu" data-teach-level="7" className="space-y-6"><h2 className="text-2xl font-bold">11. 여러 자료에서 닫힌 경로와 다른 갱신 경로</h2>
<ShortExplainer spec={DYING} />
<p>sample 하나에서 activation이 0인 것은 정상적인 sparsity일 수 있다. Dying ReLU는 특정 unit의 pre-activation이 여러 batch와 step에 걸쳐 계속 음수라서 output과 local derivative가 모두 0인 상태를 가리킨다. 같은 unit을 기준으로 activation rate, pre-activation histogram, weight update norm을 추적해야 한다.</p>
<ExplainedFormula
        question="Unit이 실제로 dying state인지는 무엇을 관측해야 알 수 있을까?"
        idea={<>관측 window의 모든 sample에서 pre-activation이 0 이하이고, 그 탓에 local mask와 parameter update까지 계속 0인지를 함께 본다.</>}
        formula={String.raw`D_j=\mathbf 1[\max_{x\in\mathcal B_{1:K}}z_j(x)\le0]`}
        annotatedFormula={String.raw`\begin{aligned}z_j^{\max}&=\underbrace{\max_{x\in\mathcal B_{1:K}}z_j(x)}_{\text{여러 batch에서 가장 큰 pre-activation}}\\[4pt]D_j&=\underbrace{\mathbf 1[z_j^{\max}\le0]}_{\text{한 번도 열리지 않으면 dead 후보}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}z_j^{\max}=\underbrace{\max_{x\in\mathcal B_{1:K}}z_j(x)}_{\substack{\text{여러 batch에서}\\[2pt]\text{가장 큰 pre-activation}}}\\[9pt]D_j=\underbrace{\mathbf 1[z_j^{\max}\le0]}_{\substack{\text{한 번도 열리지 않으면}\\[2pt]\text{dead 후보}}}\end{gathered}`}
        operations={[
          { expression: String.raw`\max_{x\in\mathcal B_{1:K}}z_j(x)`, annotation: ["한 batch의 우연한 0과 구분하도록", "K개 batch 전체에서 가장 열린 순간을 찾음"] },
          { expression: String.raw`\mathbf 1[z_j^{\max}\le0]`, annotation: ["관측 window 내 최대값도 음수인지 판정해", "계속 닫힌 unit을 dead 후보로 표시"] },
        ]}
        terms={[
          { symbol: "j", name: "unit index", description: "추적하는 hidden unit의 번호" },
          { symbol: "\\mathcal B_{1:K}", name: "observation batches", description: "연속 K개 training batch의 sample 모음" },
          { symbol: "z_j(x)", name: "unit pre-activation", description: "Sample x에서 unit j가 ReLU 앞에서 만든 score" },
          { symbol: "D_j", name: "dead candidate flag", description: "관측 window에서 한 번도 양수가 아니면 1" },
        ]}
        assumptions={["K와 dataset coverage를 run artifact에 남긴다.", "이 flag 하나로 영구 사망이 증명되지는 않으므로 update norm과 이후 window를 함께 본다.", "large learning rate·bias drift·initialization·data shift를 가능한 원인으로 나눠 둔다."]}
        interpretation="한 batch의 0 activation rate가 높아도 다음 batch에서 양수가 나오면 D_j=0이다. 여러 window에서 D_j=1이고 update norm까지 0이면 gradient path가 실제로 닫혔다는 강한 증거다."
      /><p className="leading-8">3절에서 본 단 한 번의 −2는 사망 상태가 이어진다는 증거가 아니다. 관측 범위에 0.5가 한 번이라도 들어오면 그 구간의 최대값이 양수가 되어 위 표시는 0이 된다. 계속 음수여도 weight decay, momentum에 남은 과거 방향, 공유 parameter의 다른 경로가 실제 숫자를 바꿀 수 있다. 이 국소 미분이 0이라는 사실은 parameter 전체의 갱신이 반드시 0이라는 주장과 다르다.</p><p className="leading-8">관찰 규칙의 예를 하나 들면, 연속 10개 묶음에서 한 번도 열리지 않은 단위를 후보로 적고, 다음 두 관찰 구간에서 열린 비율이 1% 이상으로 돌아오면 회복 표시를 하는 식이다(가정). 10과 1%는 보편 기준이 아니므로 자료 범위와 기준의 버전을 함께 남긴다. 실제 update norm까지 확인해야 다른 경로의 이동과 이 경로의 회복을 가를 수 있다.</p>
</section>
<section id="comparison" data-teach-level="7" className="space-y-6"><h2 className="text-2xl font-bold">12. 값의 분포와 비용까지 같은 조건에서 비교한다</h2>
<ShortExplainer spec={COMPARISON} />
<p>seed·initialization·optimizer를 고정하고 activation histogram, dead-unit rate, gradient norm, validation metric을 함께 남긴다. Smooth self-gate와 Transformer의 gated FFN은 <a href="/cs/ai/gated-activations" className="text-primary hover:underline">다음 글</a>에서 parameter·kernel budget까지 나눠 따진다.</p><p className="leading-8">속도를 견준다면 입력 크기·정밀도·장치를 맞추고 준비 실행을 거친 뒤 실제 경과 시간을 잰다. 음수 경로를 연 효과, 계산 비용, 검증 자료에서의 품질 변화가 함께 남아야 함수 이름만 바꾼 결론에 빠지지 않는다.</p><ContentBoundary article="rectifier-activations" /><h3 className="text-xl font-semibold">읽은 내용으로 예측해 보기</h3><ol className="list-decimal space-y-3 pl-6"><li>입력 −2, 뒤 변화율 4에서 음수 기울기 .01을 남기면 앞 변화율은 얼마일까? (답: 7절)</li><li>같은 사례에서 학습하는 음수 기울기 a의 gradient가 .04가 아닌 −8인 까닭은 무엇일까? (답: 9절)</li><li>SELU 출력 두 개의 평균이 0이 아닌데도 원문의 조건부 주장이 바로 틀린 것은 아닌 이유는 무엇일까? (답: 10절)</li></ol>
</section>
</article>;}
