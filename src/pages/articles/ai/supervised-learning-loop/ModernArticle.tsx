import FactorStructureViz from "@/components/articles/factor-structure-viz";
import ContentBoundary from "@/components/articles/content-boundary";
import { CitationBlock } from "@/components/ui/citation-block";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TrainingLoopViz from "./TrainingLoopViz";
import LossCurveStepViz from "./viz/LossCurveStepViz";
import { SL_OVERVIEW_SHORT } from "./viz/overview.shorts";
import { SL_BLACKBOX_SHORT } from "./viz/blackbox.shorts";
import { SL_CASE_SHORT } from "./viz/case.shorts";
import { SL_PARTS_SHORT } from "./viz/parts.shorts";
import { SL_WHYPARTS_SHORT } from "./viz/whyparts.shorts";
import { SL_NAMES_SHORT } from "./viz/names.shorts";
import { SL_TRAINSTEP_SHORT } from "./viz/trainstep.shorts";
import { SL_SOURCEUPDATE_SHORT } from "./viz/sourceupdate.shorts";
import { SL_INFERENCE_SHORT } from "./viz/inference.shorts";

const DLB = "https://www.deeplearningbook.org/contents/ml.html";
const AUTODIFF = "https://jmlr.org/papers/v18/17-468.html";


import NumericPath from "../../world-systems/NumericPath";
import AlgorithmBlock from "@/components/ui/algorithm-block";

export default function SupervisedLearningLoopArticle(){return <article className="space-y-16">
<section id="overview" data-teach-level="S" className="space-y-6"><h2 className="text-2xl font-bold">1. 정답과의 차이로 계산에 쓰는 숫자를 고친다</h2>
<ShortExplainer spec={SL_OVERVIEW_SHORT} />
<p className="leading-8">입력 1에는 2를, 입력 2에는 4를 답하는 계산을 만들고 싶다. 우선 입력에 1을 곱해 답하게 했더니 각각 1과 2가 나왔고, 두 답 모두 작다. 정답을 본 뒤 곱하는 수를 조금 키우면 다음 답이 가까워질 것이다. 이 입력·정답·시작값은 계산을 확인하기 위한 가정이다 (가정).</p><p className="leading-8">실제 학습에서도 사람이 모든 답을 계산식으로 적어 넣지 않고, 현재 답과 정답 사이의 차이로 조절 가능한 숫자를 고친다. 이때 답을 만드는 일, 얼마나 틀렸는지 재는 일, 어느 숫자를 얼마나 고칠지 정하는 일을 구분해야 잘못된 갱신이 어디서 생겼는지 찾을 수 있다.</p><p className="leading-8">끝까지 쓸 자료는 두 쌍 (1, 2), (2, 4)이다. 처음 곱하는 수는 1, 한 번에 움직이는 크기를 조절하는 수는 0.1로 둔다 (가정). 확인할 결과는 한 번 고친 뒤 곱하는 수가 1.25가 되는 경로다.</p><p className="font-semibold">그림을 보기 전에 세 가지를 예측해 보자.</p><ol className="list-decimal space-y-2 pl-6"><li>θ=1에서 두 예측 1·2와 정답 2·4의 평균 ½제곱오차는 1.25일까?</li><li>두 gradient 기여 −1과 −4를 평균하면 −2.5일까?</li><li>Learning rate 0.1이면 θ′=1−0.1×(−2.5)=1.25일까?</li></ol><p>답은 <strong>예, 예, 예</strong>이다. Forward, loss, backward, update를 한 숫자 경로로 나누어 보면 같은 1.25라도 손실과 parameter가 다른 값임을 구별할 수 있다.</p><TrainingLoopViz /><ContentBoundary article="supervised-learning-loop" />
</section>
<section id="black-box" data-teach-level="B" className="space-y-6"><h2 className="text-2xl font-bold">2. 답 만들기와 숫자 고치기는 다른 일이다</h2>
<ShortExplainer spec={SL_BLACKBOX_SHORT} />
<p className="leading-8">계산은 네 부분을 차례로 지난다. 먼저 두 문제를 받아 현재 규칙으로 답을 만들고, 정답과의 차이를 하나의 점수로 모은다. 규칙의 숫자를 움직일 때 그 점수가 어느 방향으로 변하는지 계산한 다음, 그 방향으로 규칙의 숫자를 한 번 고치는 것이 마지막이다.</p><NumericPath title="현재 규칙으로 채점한 뒤 다음 규칙을 만든다" steps={[{label:"현재 답",value:"1, 2"},{label:"틀린 정도",value:"1.25"},{label:"변화 방향",value:"−2.5"},{label:"새 곱셈 수",value:"1.25"}]} /><p className="leading-8">가운데 1.25는 틀린 정도이고 마지막 1.25는 새 곱셈 수다. 숫자는 우연히 같지만 역할과 단위가 다르다. 이 둘을 한 변수에 덮어쓰지 않으려면 각 부분이 무엇을 받아 무엇을 내는지 따라가 봐야 한다.</p>
</section>
<section id="case" data-teach-level="0" className="space-y-6"><h2 className="text-2xl font-bold">3. 두 오차를 제곱해 같은 기준으로 평균한 점수</h2>
<ShortExplainer spec={SL_CASE_SHORT} />
<p className="leading-8">첫 문제의 답은 1, 정답은 2이므로 차이는 −1이다. 둘째 문제는 답이 2, 정답이 4라서 차이가 −2다. 양수와 음수 오차가 서로 지워지지 않게 제곱하고, 뒤에서 미분을 간단히 하려고 각각 절반을 취하면 두 문제의 점수는 0.5와 2, 평균은 1.25이다.</p><p className="leading-8">두 문제를 같은 비중으로 평균한 것은 한 문제만 잘 맞히는 쪽으로 움직이지 않게 하려는 것이고, 이 선택은 정의다. 절반을 빼거나 합계만 쓰면 틀린 순위는 같더라도 변화량의 크기가 달라지므로, 이동 크기도 함께 살펴야 한다.</p><p className="leading-8">이 점수는 현재 답을 평가한 숫자다. 어떤 숫자를 고칠지 알아내려면 입력과 정답을 계산 경로에서 분리해 두어야 한다.</p>
</section>
<section id="parts" data-teach-level="1" className="space-y-6"><h2 className="text-2xl font-bold">4. 채점 상자 안의 두 비교와 하나의 합산</h2><ShortExplainer spec={SL_PARTS_SHORT} /><p className="leading-8">채점 단계를 열면 첫 답 1과 첫 정답 2의 차이, 둘째 답 2와 둘째 정답 4의 차이를 구하는 두 부분이 있다. 각 차이를 제곱하고 절반을 취한 뒤 마지막 부분이 두 값을 평균한다. 답을 만드는 데 쓰는 공통 수 1은 아직 바꾸지 않는다.</p><NumericPath title="두 문제를 따로 비교한 뒤 한 점수로 모은다" steps={[{label:"각 답과 정답",value:"1−2, 2−4"},{label:"각 차이의 제곱 절반",value:"0.5, 2"},{label:"두 점수의 평균",value:"1.25"}]} /><p className="leading-8">두 비교는 따로 진행하지만 마지막 점수는 하나다. 같은 값을 언제 공유하고 언제 숨겨야 하는지 정해야 이 구조가 새 문제에도 쓸 수 있는 규칙을 배운다.</p></section><section id="why-parts" data-teach-level="2" className="space-y-6"><h2 className="text-2xl font-bold">5. 정답은 채점에만 쓰고 답을 만들 때는 숨기는 이유</h2>
<ShortExplainer spec={SL_WHYPARTS_SHORT} />
<p className="leading-8">입력 2로 답을 만드는 계산이 정답 4까지 읽을 수 있다면, 곱셈 규칙을 배우지 않고 정답을 그대로 복사할 수 있다. 그러면 정답을 모르는 새 문제에서 같은 동작을 할 수 없다. 그래서 답을 만드는 부분에는 입력만 전달하고, 채점하는 부분에서 정답을 따로 비교한다.</p><p className="leading-8">또한 두 문제는 같은 곱셈 수를 써야 한다. 첫 문제용 수와 둘째 문제용 수를 따로 저장하면 새로운 입력에 쓸 공통 규칙이 사라지기 때문이다. 한 번 채점하는 동안에는 이 공통 수를 고정하고, 두 문제의 기여를 모두 모은 다음 한 번 바꾼다.</p><p className="leading-8">무엇을 숨기고 무엇을 공유할지가 정해졌다. 이 역할에 이름을 붙이면 큰 사진 배열을 넣어도 같은 계산 순서를 유지할 수 있다.</p>
</section>
<section id="names" data-teach-level="3" className="space-y-6"><h2 className="text-2xl font-bold">6. 한 바퀴의 역할에 붙는 실제 용어</h2><ShortExplainer spec={SL_NAMES_SHORT} /><p className="leading-8">정답을 숨겨 답을 만들고, 차이를 모아 공유하는 수를 한 번 고치는 역할을 확인했다. 아래 이름들은 이 역할을 문서와 코드에서 찾는 데 쓰인다.</p><div className="overflow-x-auto"><table className="w-full min-w-[600px] text-left text-sm leading-7"><thead><tr><th className="w-1/2 p-3">앞에서 본 역할</th><th className="p-3">표준 이름과 뜻</th></tr></thead><tbody><tr><td className="border-t border-border p-3">답을 만들 때 주어지는 1과 2</td><td className="border-t border-border p-3">Input feature: 모델이 실제로 받는 관측값 x이다.</td></tr><tr><td className="border-t border-border p-3">채점할 때 비교하는 2와 4</td><td className="border-t border-border p-3">Target: 예측과 비교할 정답 y이다.</td></tr><tr><td className="border-t border-border p-3">입력에 공통 수 θ를 곱하는 계산</td><td className="border-t border-border p-3">Parameterized model: 조절 가능한 숫자를 가진 같은 함수 fθ(x)=θx이다.</td></tr><tr><td className="border-t border-border p-3">학습으로 직접 고치는 공통 수 θ</td><td className="border-t border-border p-3">Parameter: 현재 답을 만드는 조절 가능한 숫자이다.</td></tr><tr><td className="border-t border-border p-3">이번 이동 크기로 정한 0.1</td><td className="border-t border-border p-3">Hyperparameter: 학습 규칙을 정하는 설정이며 이번 계산에서 직접 미분해 고치는 θ와 다르다.</td></tr><tr><td className="border-t border-border p-3">현재 θ를 고정한 채 답을 만들기</td><td className="border-t border-border p-3">Forward pass: 예측과 이후 계산에 필요한 중간값을 만든다.</td></tr><tr><td className="border-t border-border p-3">얼마나 틀렸는지를 하나로 모으기</td><td className="border-t border-border p-3">Loss: 이번 예에서는 개별 ½제곱오차의 평균이다.</td></tr><tr><td className="border-t border-border p-3">θ별로 손실의 변화율을 계산하기</td><td className="border-t border-border p-3">Backward: 뒤에서 앞으로 미분을 연결해 변화율을 계산한다.</td></tr><tr><td className="border-t border-border p-3">계산된 변화율로 θ를 실제로 바꾸기</td><td className="border-t border-border p-3">Optimizer update: 학습된 수를 다음 값으로 이동하는 단계이다.</td></tr></tbody></table></div><p className="leading-8">사진 분류에서는 input이 사진 숫자 배열이고 target이 고양이 같은 정답 이름이다. Target이 반드시 사람이 붙인 이름일 필요는 없다. 입력 일부를 가리고 그 부분을 맞히는 self-supervised 학습은 자료에서 정답을 만든다. 이 경우에도 가린 정답을 답을 만드는 경로에 그대로 노출하면 과제가 달라진다.</p><p className="leading-8">변화율을 계산하는 것과 숫자를 바꾸는 것을 구별하면 각각의 오류를 찾기 쉽다. 같은 규칙에 여러 문제를 함께 넣는 배열의 모양도 확인해 보자.</p></section>
<section id="tensor-batch" data-calculation-explained data-teach-level="3" className="space-y-6"><h2 className="text-2xl font-bold">7. 여러 문제를 묶어도 각 축의 뜻은 지킨다</h2>
<FactorStructureViz
  eyebrow="사진 묶음의 네 축"
  title="32장의 사진마다 RGB 세 장이 있고, 각 색 장은 224×224칸이다"
  description="첫 축은 사진 묶음, 둘째는 한 사진의 색, 셋째와 넷째는 세로와 가로이다. 축을 바꾸면 같은 숫자라도 뜻이 바뀐다."
  factors={[
    {label:"B · 사진",value:"32장",detail:"서로 다른 입력 32개",marks:8,accent:true},
    {label:"C · 색",value:"3 channel",detail:"사진마다 R·G·B 세 장",marks:3},
    {label:"H · 세로",value:"224칸",detail:"색 장 하나의 높이",marks:7},
    {label:"W · 가로",value:"224칸",detail:"색 장 하나의 너비",marks:7},
  ]}
  equation="B 32 × C 3 × H 224 × W 224"
  result="shape = 32×3×224×224"
  note="3×32×224×224는 사진 3장과 channel 32개라는 다른 약속이다. 숫자의 곱만 같아도 축의 뜻은 같지 않다."
/>
<p className="leading-8">축마다 의미를 붙인 숫자 배열을 tensor라고 부른다. 서로 다른 문제 여러 개를 같은 계산에 넣는 묶음이 batch이다. 이 예는 두 행에 각각 입력 한 개를 둔 2×1 배열이며, 두 행이 같은 θ를 공유한다.</p><p className="leading-8">사진이라면 RGB 세 색을 channel 축으로 두고, 세로와 가로를 별도 축으로 둔다. 사진 32장을 묶은 배열의 한 가지 약속은 B×C×H×W이다. 이 사례에서는 사진 32장 × 사진마다 색 channel 3개 × channel마다 세로 224칸 × 가로 224칸이므로 shape가 32×3×224×224이다 (가정). 숫자 32가 항상 문제 개수를 뜻하는 것은 아니므로, 배열 크기와 함께 축 순서를 확인한다.</p><p className="leading-8">B와 C를 바꿔 3×32×224×224를 전달하면 첫 축은 사진 3장, 둘째 축은 사진마다 channel 32개라는 다른 뜻이 된다. 일부 계산은 형태 검사를 통과하더라도 원래의 사진 32장·색 3개와는 다른 배열이다. 반대로 두 축 크기가 같으면 모양 자체도 같아져 더 찾기 어렵다. 입력 한 행에 알려진 값을 넣어 어느 축으로 결과가 움직이는지 확인해야 하는 이유이다.</p><p className="leading-8">두 행을 묶어도 각 행의 답과 오차를 계산한 뒤 하나의 갱신으로 모은다는 원칙은 같다. 이제 첫 절의 숫자를 그 순서대로 움직여 보자.</p>
</section>
<section id="training-step" data-teach-level="4" className="space-y-6"><h2 className="text-2xl font-bold">8. 1에서 시작한 공통 숫자가 1.25가 되는 한 바퀴</h2>
<ShortExplainer spec={SL_TRAINSTEP_SHORT} />
<p className="leading-8">θ=1일 때 두 예측은 1과 2, 개별 손실은 0.5와 2다. 손실 ½(θx−y)²를 θ로 미분하면 (θx−y)x가 되는데, 안쪽 차이가 θ에 따라 x배로 움직이기 때문이다. 첫 행의 기여는 (1−2)×1=−1, 둘째 행의 기여는 (2−4)×2=−4가 된다.</p><p className="leading-8">두 기여를 평균하면 (−1−4)/2=−2.5이고, 이것이 gradient, 곧 현재 지점의 변화율이다. 이동 크기 0.1을 곱한 반대 방향으로 고치면 θ′=1−0.1×(−2.5)=1.25가 된다. 새 예측은 1.25와 2.5, 새 개별 손실은 0.28125와 1.125, 평균은 0.703125이다.</p><ExplainedFormula
          question="한 batch의 오차가 parameter update로 이어지는 이유는 무엇일까?"
          idea={<>각 example의 loss를 같은 기준으로 평균한 뒤, 그 평균이 가장 빠르게 증가하는 gradient의 반대 방향으로 parameter를 조금 이동한다.</>}
          formula={String.raw`\hat y_i=f_\theta(x_i),\quad \mathcal L_B=\frac{1}{|B|}\sum_{i\in B}\ell(\hat y_i,y_i),\quad \theta_{t+1}=\theta_t-\eta\nabla_\theta\mathcal L_B`}
          annotatedFormula={String.raw`\begin{aligned}\hat y_i&=\underbrace{f_\theta(x_i)}_{\substack{\text{현재 parameter로}\text{prediction 생성}}}\\[4pt]\mathcal L_B&=\underbrace{\frac{1}{|B|}\sum_{i\in B}\ell(\hat y_i,y_i)}_{\substack{\text{example 오차를 모아}\text{batch 평균 생성}}}\\[4pt]\theta_{t+1}&=\underbrace{\theta_t-\eta\nabla_\theta\mathcal L_B}_{\substack{\text{loss가 줄어드는 쪽으로}\text{parameter 이동}}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}\hat y_i&=\underbrace{f_\theta(x_i)}_{\substack{\text{현재 parameter로}\\[2pt]\text{prediction 생성}}}\\[4pt]\mathcal L_B&=\underbrace{\frac{1}{|B|}\sum_{i\in B}\ell(\hat y_i,y_i)}_{\substack{\text{example 오차를 모아}\\[2pt]\text{batch 평균 생성}}}\\[4pt]\theta_{t+1}&=\underbrace{\theta_t-\eta\nabla_\theta\mathcal L_B}_{\substack{\text{loss가 줄어드는 쪽으로}\\[2pt]\text{parameter 이동}}}\end{aligned}`}
          operations={[
            { expression: String.raw`f_\theta(x_i)`, annotation: ["같은 model을", "i번째 input에 적용"] },
            { expression: String.raw`\frac{1}{|B|}\sum_{i\in B}\ell_i`, annotation: ["example별 오차를 합하고", "batch 크기로 평균"] },
            { expression: String.raw`-\eta\nabla_\theta\mathcal L_B`, annotation: ["증가 방향의 반대로", "learning-rate만큼 이동"] },
          ]}
          terms={[
            { symbol: "x_i,y_i", name: "Example pair", description: "i번째 input과 target이다." },
            { symbol: String.raw`f_\theta`, name: "Parameterized model", description: "모든 batch row가 공유하는 현재 model이다." },
            { symbol: String.raw`\ell,\mathcal L_B`, name: "Example loss와 batch objective", description: "개별 오차와 그 평균이다." },
            { symbol: String.raw`\nabla_\theta\mathcal L_B`, name: "Gradient", description: "Parameter별 local sensitivity이다." },
            { symbol: String.raw`\eta`, name: "Learning rate", description: "한 update의 이동 크기를 조절하는 hyperparameter이다." },
          ]}
          assumptions={["기본 gradient descent를 보이는 식이며 AdamW는 추가 state와 update 규칙을 쓴다.", "Loss 감소가 새로운 data의 성능 향상을 자동으로 뜻하지는 않는다."]}
          interpretation="Backpropagation은 gradient를 계산하고 optimizer는 그 gradient로 parameter를 바꾼다. 두 책임을 한 단어로 합치지 않는다."
        /><p className="leading-8">같은 두 문제를 합계로 모으면 gradient는 −5이다. 이동 크기 0.1을 그대로 쓰면 θ′=1.5로 더 멀리 움직이고, 평균을 합계로 바꾸면서 같은 크기의 갱신을 유지하려면 이 예에서는 이동 크기를 0.05로 바꿔야 한다. 데이터 묶음의 크기와 손실을 모으는 방식은 함께 기록해야 한다.</p><AlgorithmBlock title="두 행의 평균 손실로 한 번 갱신하기 (의사코드)" input={["(x,y) = [(1,2),(2,4)], θ=1, 이동 크기=0.1 (가정)"]} steps={[{code:"각 행의 예측 ŷᵢ ← θ × xᵢ"},{code:"개별 손실 ℓᵢ ← (ŷᵢ − yᵢ)² / 2"},{code:"g ← ((ŷ₁ − y₁)x₁ + (ŷ₂ − y₂)x₂) / 2"},{code:"새 θ ← θ − 0.1 × g",note:"두 행 모두 기존 θ로 계산한 뒤 마지막에 한 번 바꾼다."}]} output="g=−2.5, 새 θ=1.25, 같은 자료의 새 평균 손실=0.703125" /><p className="leading-8">이 계산에서는 손실이 줄었지만 모든 이동 크기에 대해 그런 것은 아니다. 우선 원문의 갱신 식과 이번 대입이 같은 동작인지 확인해 보자.</p>
</section>
<section id="source-update" data-teach-level="5" className="space-y-6"><h2 className="text-2xl font-bold">9. 원문의 평균 기울기와 갱신 식에 대입해 보면</h2>
<ShortExplainer spec={SL_SOURCEUPDATE_SHORT} />
<p className="leading-8">Deep Learning 5.9절 149–150쪽의 식 (5.98)은 m′개 문제의 손실 변화율을 평균하고, 식 (5.99)은 그 평균 g의 반대 방향으로 θ를 움직인다. 원문은 이동 크기를 ε로 쓴다. 이 글의 η와 같은 역할이며, 여기서는 ε=0.1이다.</p><ExplainedFormula question="원문 식 (5.98)–(5.99)에 두 행의 기여를 넣으면 무엇이 바뀔까?" idea={<>문제 수 m′로 나누어 평균 기울기를 만들고, 그 기울기만큼 현재 parameter를 옮긴다.</>} formula={String.raw`g=\frac{1}{m'}\nabla_\theta\sum_{i=1}^{m'}L(x^{(i)},y^{(i)},\theta),\qquad\theta\leftarrow\theta-\epsilon g`} annotatedFormula={String.raw`g=\underbrace{\frac{1}{m'}}_{\text{문제 수로 평균}}\underbrace{\nabla_\theta\sum_{i=1}^{m'}L(x^{(i)},y^{(i)},\theta)}_{\text{각 문제의 변화율을 모음}},\qquad\theta\leftarrow\theta-\underbrace{\epsilon g}_{\text{이동 크기와 방향}}`} mobileFormula={String.raw`\begin{gathered}g=\underbrace{\frac{1}{m^\prime}}_{\text{평균}}\underbrace{\nabla_\theta\sum_{i=1}^{m^\prime}L(x^{(i)},y^{(i)},\theta)}_{\text{각 문제의 기울기를 더함}}\\[14pt]\theta\leftarrow\theta-\underbrace{\epsilon g}_{\text{학습률과 평균 기울기의 곱}}\end{gathered}`} operations={[{expression:String.raw`\frac{1}{m'}`,annotation:["이번 묶음의 문제 수 2로 나누어","평균 변화율을 만든다"]},{expression:String.raw`\epsilon g`,annotation:["0.1에 −2.5를 곱한 뒤","현재 θ에서 뺀다"]}]} terms={[{symbol:"m'",name:"이번 묶음의 크기",description:"전체 자료 크기가 아니라 이번에 계산하는 두 행이다."},{symbol:"g",name:"평균 gradient",description:"이 예에서는 (−1−4)/2=−2.5이다."},{symbol:String.raw`\epsilon`,name:"이동 크기",description:"원문의 learning rate 기호이다."}]} assumptions={["미분 가능한 행별 손실을 평균하는 경우이다.","이번 예는 ½제곱오차를 쓰며, 원문이 예로 드는 음의 로그우도와 같은 값이라고 주장하지 않는다."]} interpretation="원문 순서에 따라 g=−2.5를 먼저 만든 뒤 θ=1을 1.25로 바꾼다. 평균 손실 자체를 θ에서 빼는 계산이 아니다." /><a href="https://www.deeplearningbook.org/contents/ml.html" target="_blank" rel="noreferrer" className="text-primary underline">원문: Deep Learning 5.9절, 식 (5.98)–(5.99)</a><p className="leading-8">손실의 변화율을 구하는 일과 숫자를 바꾸는 일은 원문에서도 분리된다. 실제로 쓰거나 다시 학습할 때는 어떤 상태를 남겨야 하는지도 달라진다.</p>
</section>
<section id="inference" data-teach-level="6" className="space-y-6"><h2 className="text-2xl font-bold">10. 학습을 멈춘 뒤에는 같은 숫자로 새 답만 계산한다</h2>
<ShortExplainer spec={SL_INFERENCE_SHORT} />
<p className="leading-8">한 번 갱신한 θ=1.25를 고정하고 새 입력 3을 넣으면 3.75가 나온다. Deep Learning 5.1.4절 107쪽의 식 (5.13)은 실제 예측을 ŷ=wᵀx+b로 쓴다. 입력 한 칸인 이번 사례에서는 w=1.25, x=3, b=0을 넣어 3.75를 얻는다.</p><p className="leading-8">이처럼 parameter를 고정하고 답을 계산하는 사용을 inference라고 한다. 정답이나 backward, optimizer update는 이 계산에 필요하지 않다. 한 번 학습했다고 정답 규칙인 2배에 도달한 것도 아니다.</p><p className="leading-8">학습을 이어 하려면 어떤 두 행을 어떤 순서로 썼는지, θ의 저장값, 손실 정의와 평균 방식, 이동 크기, optimizer의 추가 상태를 보존해야 한다. 이 예의 단순 갱신은 과거 변화율을 저장하지 않지만 다른 갱신법은 과거 값을 다음 계산에 쓴다. 저장한 parameter 묶음을 checkpoint라고 부른다.</p><p className="leading-8">Inference에서 고정되는 것은 학습한 parameter이다. 긴 문장을 생성할 때 이미 계산한 중간값을 저장하는 KV cache처럼 실행 중 변하는 상태는 남을 수 있고, 메모리, 묶음 크기, 응답 시간도 여전히 확인 대상이다.</p>        <div id="paper-supervised-learning"><CitationBlock source="Deep Learning Book · Machine Learning Basics" citeKey={1} href={DLB}><Evidence problem="Supervised learning의 input·target·model·empirical objective 역할 구분" contribution="Learning algorithm과 generalization을 공통 표기로 정리" assumptions="명시된 data-generating process와 loss·model family" scope="교과서의 supervised learning 기본 정의" notClaim="특정 architecture나 optimizer의 우월성 보장이 아니다" /></CitationBlock></div>


        <div id="paper-autodiff-survey"><CitationBlock source="Automatic Differentiation in Machine Learning: a Survey" citeKey={2} href={AUTODIFF}><Evidence problem="Derivative 계산과 optimization update를 구분" contribution="Forward·reverse accumulation과 computational graph 비용을 정리" assumptions="Primitive derivative와 추적 가능한 program" scope="Autodiff 계산 원리와 implementation taxonomy" notClaim="Optimizer 수렴이나 generalization을 보장하지 않는다" /></CitationBlock></div>
<p className="leading-8">실제 라이브러리의 미분은 여러 계산의 변화율을 이어 계산한다. 그 내부 경로는 <a href="/cs/ai/reverse-mode-autodiff" className="text-primary underline">역방향 자동미분</a>에서 이어서 살펴본다.</p>
</section>
<section id="limits" data-teach-level="7" className="space-y-6"><h2 className="text-2xl font-bold">11. 손실 감소는 어디까지 보장하나</h2>
<LossCurveStepViz />
<p className="leading-8">이동 크기를 1로 바꾸면 같은 g=−2.5에서 θ′=3.5가 된다. 새 예측은 3.5와 7, 개별 손실은 1.125와 4.5, 평균은 2.8125로 처음의 1.25보다 커진다. 현재 변화율의 반대 방향이라는 조건만으로 큰 이동 뒤의 손실 감소가 보장되지는 않는다.</p><p className="leading-8">0.1을 쓴 원래 예에서 손실이 줄었다고 처음 보지 않은 자료까지 잘 맞힌다는 결론이 나오지는 않는다. 틀린 정답을 학습하거나 실제 사용 때와 다른 입력을 보면 연습 점수와 실제 성능이 갈라진다. 학습·선택·최종 평가 자료를 나누는 이유는 <a href="/cs/ai/train-validation-test" className="text-primary underline">다음 글</a>에서 확인한다.</p><h3 className="text-xl font-semibold">읽은 내용으로 예측해 보자</h3><ol className="list-decimal space-y-3 pl-6"><li>두 행의 기여를 평균하지 않고 더하면서 이동 크기 0.1을 유지하면 새 θ는 얼마일까? (답: 8절)</li><li>θ=1.25를 고정한 뒤 입력 3을 넣을 때 정답이나 backward가 필요할까? (답: 10절)</li><li>같은 첫 기울기에 이동 크기 1을 쓰면 손실은 왜 오히려 커질까? (답: 11절)</li></ol>
</section>
</article>;}
function Evidence({ problem, contribution, assumptions, scope, notClaim }: { problem: string; contribution: string; assumptions: string; scope: string; notClaim: string }) { return <div className="space-y-2"><p><strong>문제:</strong> {problem}</p><p><strong>핵심 아이디어:</strong> {contribution}</p><p><strong>중요 가정:</strong> {assumptions}</p><p><strong>근거 범위:</strong> {scope}</p><p><strong>일반화 금지:</strong> {notClaim}</p></div>; }
