import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import M from "@/components/ui/math";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRUNCATION_STEPS } from "../bptt/viz/steps.shorts";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import BPTTLearningFlowViz from "./viz/BPTTLearningFlowViz";
import StateGradientRecursionViz from "../bptt/viz/StateGradientRecursionViz";
import JacobianDirectionViz from "../bptt/viz/JacobianDirectionViz";
import GradientClippingViz from "../bptt/viz/GradientClippingViz";

export default function BPTT() {
  return (
    <>
    <section id="bptt" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">2. 끝에서 처음으로 돌아가며 기울기를 더한다</h2>
      <BPTTLearningFlowViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>순환 신경망을 세 시점만큼 펼치면 앞에서 다룬 신경망처럼 끝이 있는 계산 그래프가 된다. 끝에서 출발해 연산을 거꾸로 따라가며 미분하는 방법이 역방향 자동 미분이다. 이 방법을 시간 순서로 펼친 계산에 적용한 것이 <strong>시간 역전파(backpropagation through time, BPTT)</strong>다.</p>
        <p>마지막에 쓴 가중치에서 기여분 3을 얻으면 일단 기록해 둔다. 바로 앞에서 쓴 가중치의 기여분은 −1이므로 지금까지의 합은 2다. 첫 시점의 2까지 더해 4를 얻는다. 세 시점에 같은 <M>{"W_{hh}"}</M>를 썼으므로 이 합이 가중치 한 벌에 대한 기울기가 된다.</p>
      </div>
      <TermBreakdown
        title="시간 역전파를 읽는 데 필요한 네 동작"
        items={[
          { term: "시간축 펼치기(time unroll)", description: "같은 셀을 여러 번 부른 자리에 시점별 계산을 하나씩 그린다.", boundary: "각 시점의 상태는 달라져도 매개변수는 공유한다." },
          { term: "기울기 누적(gradient accumulation)", description: "같은 가중치를 쓴 자리마다 기울기에 보탠 값을 구해 더한다.", example: "2, −1, 3을 더한 4로 한 번 갱신한다." },
          { term: "야코비안 곱(Jacobian product)", description: "앞 상태의 작은 변화가 뒷 상태에 얼마나 전해지는지 나타내는 행렬을 차례로 곱한다.", boundary: "행렬은 방향에 따라 배율이 달라지고 곱하는 순서도 중요하다." },
          { term: "경로 자르기(truncation과 detach)", description: "상태 값은 다음 구간으로 넘기고 이전 구간으로 돌아가는 미분 경로는 끊는다.", boundary: "순방향으로 읽은 길이와 역방향으로 미분한 길이가 달라질 수 있다." },
        ]}
      />
      <ContentBoundary article="bptt" />

      <div id="paper-bptt" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · Backpropagation Through Time</p>
        <h3 className="mt-2 text-base font-bold">순환 계산을 펼치면 어느 순서로 미분할지 보인다</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Werbos는 미분 가능한 동적 시스템을 시간축 위에 펼친 뒤 계산 순서에 따라 도함수를 구하는 식과 구현 방법을 정리했다. 각 시점의 변화 규칙을 알고 유한한 구간에서 역방향으로 미분하면 그 구간의 정확한 기울기를 얻는다. 끝없이 이어지는 입력까지 일정한 메모리로 정확히 학습할 수 있다는 보장은 없다.
        </p>
      </div>
    </section>
    <section id="state-gradient" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">3. 한 상태에 현재 손실과 미래 손실이 함께 걸린다</h2>
      <StateGradientRecursionViz />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>네 시점에서 각각 손실을 잰다고 하자. 세 번째 상태를 바꾸면 세 번째 손실도, 그 상태를 받아 계산한 네 번째 손실도 달라진다. 네 번째 상태는 마지막이므로 네 번째 손실만 살피면 된다. 그래서 끝에서부터 계산한다.</p>
        <p>시점 t의 상태를 hₜ, 그때의 손실을 ℓₜ라고 쓰자. 전체 손실은 각 시점의 손실을 더한 값이다. hₜ를 조금 바꿀 때 전체 손실이 변하는 정도를 기울기 δₜ로 나타낸다. 아래 식은 기울기를 열벡터로 쓴다.</p>
      </div>

      <ExplainedFormula
        question="시점 t의 상태에서 두 경로의 기울기를 어떻게 합칠까?"
        idea={<>현재 출력에서 직접 오는 기울기에 다음 상태를 거쳐 돌아온 기울기를 더한다. 마지막부터 첫 시점까지 같은 덧셈을 반복한다.</>}
        formula={String.raw`\delta_t\equiv\frac{\partial\mathcal{L}}{\partial h_t}=\frac{\partial\ell_t}{\partial h_t}+\left(\frac{\partial h_{t+1}}{\partial h_t}\right)^{\!\top}\delta_{t+1}`}
        annotatedFormula={String.raw`\begin{aligned}
\delta_t
 &=\underbrace{\frac{\partial\ell_t}{\partial h_t}}_{\text{현재 손실에서 바로 옴}}\\
 &\quad+\underbrace{\left(\frac{\partial h_{t+1}}{\partial h_t}\right)^{\!\top}\delta_{t+1}}_{\text{다음 상태를 거쳐 돌아옴}}
\end{aligned}`}
        operations={[
          { expression: String.raw`\partial\ell_t/\partial h_t`, annotation: ["현재 손실에서", "직접 오는 기울기"] },
          { expression: String.raw`J_{t+1}^{\top}\delta_{t+1}`, annotation: ["다음 상태의 기울기를", "전치 야코비안으로 전달"] },
          { expression: String.raw`\text{direct}+\text{future}`, annotation: ["두 경로의 기울기를 더해", "현재 상태의 기울기를 계산"] },
        ]}
        terms={[
          { symbol: "\\delta_t", name: "상태의 기울기", description: "시점 t의 은닉 상태가 바뀔 때 전체 손실이 얼마나 변하는지 나타낸다." },
          { symbol: "\\partial\\ell_t/\\partial h_t", name: "현재 손실의 직접 경로", description: "지금 시점의 출력에서 바로 오는 기울기다." },
          { symbol: "\\partial h_{t+1}/\\partial h_t", name: "순환 야코비안", description: "현재 상태의 작은 변화가 다음 상태에 전해지는 방식을 행렬로 나타낸다." },
        ]}
        interpretation="현재 상태에 대한 기울기에는 그 상태가 영향을 준 모든 미래 손실이 반영된다. 이 값을 이용해 각 시점에서 가중치가 보탠 기여분을 구한다."
      />

    </section>
    <section id="jacobian-product" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">4. 과거로 갈수록 신호가 사라지거나 커지는 이유</h2>
      <JacobianDirectionViz />

      <ExplainedFormula
        question="상태의 작은 변화가 k번의 계산을 지나면 얼마나 달라질까?"
        idea={<>tanh를 쓰는 순환 신경망에서 가중치 행렬과 활성화 함수의 기울기를 합치면 한 시점의 야코비안을 얻는다. 여러 시점을 지나려면 이 행렬을 순서대로 곱한다.</>}
        formula={String.raw`\frac{\partial h_t}{\partial h_{t-k}}=\prod_{j=t-k+1}^{t}\underbrace{\operatorname{diag}\!\left(1-h_j^2\right)W_{hh}}_{J_j}`}
        annotatedFormula={String.raw`\begin{aligned}
D_j&=\underbrace{\operatorname{diag}(1-h_j^2)}_{\text{tanh의 국소 기울기}}\\[9pt]
J_j&=\underbrace{D_j}_{\text{좌표별 배율}}\\[-1pt]
&\quad\times\underbrace{W_{hh}}_{\text{이전 상태의 변환}}\\[9pt]
\frac{\partial h_t}{\partial h_{t-k}}
 &=\underbrace{J_tJ_{t-1}\cdots J_{t-k+1}}_{\substack{\text{행렬 k개를}\\\text{시간 순서로 합성}}}
\end{aligned}`}
        operations={[
          { expression: String.raw`\operatorname{diag}(1-h_j^2)`, annotation: ["tanh의 포화 정도로", "좌표마다 배율을 계산"] },
          { expression: String.raw`\operatorname{diag}(1-h_j^2)W_{hh}`, annotation: ["가중치와 배율을 합쳐", "한 시점의 야코비안을 계산"] },
          { expression: String.raw`J_t\cdots J_{t-k+1}`, annotation: ["행렬을 차례로 곱해", "먼 상태 사이의 영향을 계산"] },
        ]}
        terms={[
          { symbol: "J_j", name: "시점 j의 야코비안", description: "tanh의 도함수와 순환 가중치 행렬로 상태 변화의 미분을 나타낸다." },
          { symbol: "1-h_j^2", name: "tanh의 도함수", description: "상태가 ±1에 가까울수록 도함수는 0에 가까워진다." },
          { symbol: "\\prod J_j", name: "시간 순서로 곱한 행렬", description: "특이벡터가 가리키는 방향마다 크기가 다르게 줄거나 커질 수 있다." },
        ]}
        assumptions={["첫 계산에 해당하는 행렬부터 오른쪽에 둔다. 행렬을 곱하는 순서를 마음대로 바꿀 수 없다.", "순환 행렬의 고윳값 중 절댓값이 가장 큰 값인 스펙트럼 반지름만으로 비선형 상태 변화 전체를 판정할 수는 없다."]}
        interpretation="대부분의 방향에서 배율이 계속 1보다 작으면 기울기가 사라진다. 어떤 방향에서 1보다 큰 배율이 거듭 쌓이면 기울기가 폭발할 수 있다. 가중치뿐 아니라 시점마다 상태에 따라 달라지는 tanh의 도함수도 함께 봐야 한다."
      />
      <p>가중치 하나의 배율이 1.1이라도 tanh의 국소 기울기가 0.01이면 두 값을 곱한 배율은 0.011이다(가정). 매번 0.5를 곱하면 열 번 뒤에 약 0.00098만 남고, 매번 1.2를 곱하면 약 6.19배가 된다. 실제 행렬에서는 방향이 바뀔 수 있으므로 이 두 수는 배율이 일정한 경우의 예다.</p>

      <div id="paper-rnn-gradient" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · On the Difficulty of Training Recurrent Neural Networks</p>
        <h3 className="mt-2 text-base font-bold">상태가 지나온 경로에 따라 야코비안 곱이 달라진다</h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Pascanu, Mikolov, Bengio는 기울기가 사라지거나 폭발하는 과정을 수식과 기하학, 동역학 관점에서 분석했다. 기울기가 폭발할 때는 전체 기울기 벡터의 길이를 제한하는 방법을 제안했다.
        </p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          이 분석은 야코비안을 거듭 곱할 때 방향에 따라 달라지는 배율을 설명한다. 순환 행렬의 스펙트럼 반지름 하나로 모든 비선형 궤적에서 학습이 가능한지 판정할 수는 없다.
        </p>
      </div>
    </section>
    <section id="clipping" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">5. 너무 큰 기울기의 방향은 두고 길이만 줄인다</h2>
      <GradientClippingViz />

      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>전체 기울기 벡터의 길이를 노름(norm)이라고 하자. 기울기 클리핑(gradient clipping)은 이 길이가 상한 <M>{"c"}</M>를 넘었을 때 모든 성분을 같은 비율로 줄이는 방법이다. 한 번에 너무 멀리 움직여 학습이 불안정해질 위험을 줄인다.</p>
        <p>기울기가 (6, 8)이고 상한이 5라면(가정) 길이가 10이므로 두 성분에 0.5를 곱해 (3, 4)를 얻는다. 각 성분을 따로 5에서 자르면 (5, 5)가 되어 방향까지 달라진다.</p>
      </div>

      <ExplainedFormula
        question="기울기의 방향을 유지하면서 길이를 상한 이내로 줄이려면?"
        idea={<>상한을 현재 길이로 나눈 값과 1 중 작은 값을 곱한다. 기울기가 0이면 나눗셈을 건너뛰고 0을 그대로 쓴다.</>}
        formula={String.raw`g_{\text{clip}}=g\cdot\min\!\left(1,\frac{c}{\lVert g\rVert_2}\right)`}
        annotatedFormula={String.raw`\begin{aligned}
s&=\underbrace{\min\!\left(1,\frac{c}{\lVert g\rVert_2}\right)}_{\substack{\text{길이가 c를 넘을 때만}\\\text{축소 비율을 1 아래로}}}\\
g_{\rm clip}&=\underbrace{g}_{\text{원래 방향}}\cdot\underbrace{s}_{\text{같은 비율}}
\end{aligned}`}
        operations={[
          { expression: String.raw`c/\lVert g\rVert_2`, annotation: ["상한을 현재 길이로 나눠", "필요한 축소 비율 계산"] },
          { expression: String.raw`\min(1,c/\lVert g\rVert_2)`, annotation: ["작은 기울기에는 1을 곱하고", "큰 기울기만 축소"] },
          { expression: String.raw`g\times\text{scale}`, annotation: ["모든 성분에 같은 수를 곱해", "방향을 보존"] },
        ]}
        terms={[
          { symbol: "g", name: "전체 기울기", description: "매개변수를 갱신하기 전에 한데 모은 기울기 벡터다." },
          { symbol: "c", name: "길이의 상한", description: "전체 기울기의 길이에 허용하는 양수다." },
        ]}
        interpretation="길이가 c를 넘을 때만 c로 줄인다. 상한은 학습 기록에서 기울기 노름의 분포를 살펴 정한다. 이미 작아진 장기 신호는 이 방법으로 되살릴 수 없다."
      />
    </section>
    <section id="truncate" className="mb-20 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">6. 상태는 다음 구간으로 넘기고 미분은 멈춘다</h2>
      <ShortExplainer spec={TRUNCATION_STEPS} />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>긴 입력의 계산 그래프를 통째로 남기면 저장할 활성값과 역전파 시간이 입력 길이에 비례해 늘어난다. 절단 시간 역전파(truncated BPTT)에서는 입력을 구간으로 나눠 각 구간 안에서만 순방향 계산과 역전파를 한다.</p>
        <p>예를 들어 토큰을 128개씩 읽는다면 앞 구간의 마지막 상태를 다음 구간의 초기 상태로 넘긴다. 이때 앞 구간과의 미분 연결을 끊는 연산이 <code>detach</code>다. 값은 이어지지만 뒷 구간의 기울기는 경계를 넘지 못한다.</p>
        <p>입력 1만 토큰을 읽고도 마지막 손실로부터 1만 토큰 앞의 원인까지 직접 미분할 수 없는 이유다. 구간 길이를 고르면 필요한 메모리와 함께 기울기가 직접 닿는 거리도 정해진다. 모델이 실제로 얼마나 오래 정보를 쓰는지는 별도로 시험해야 한다.</p>

        <div id="paper-truncated-bptt" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
          <p className="text-xs font-bold text-primary">논문 해설 · On Training Recurrent Networks with Truncated BPTT</p>
          <h3 className="mt-2 text-base font-bold">입력을 읽은 범위와 기울기가 닿은 범위는 다를 수 있다</h3>
          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Tang과 Glass는 음성 인식에서 실시간으로 해독할 때와 한꺼번에 해독할 때 과거 입력을 얼마나 쓰는지 절단 시간 역전파와 연결해 살폈다. 그 결과는 논문의 해독 방식과 앞을 내다보는 범위, 음성 과제에 관한 것이다. 모든 과제에서 구간 길이를 모델의 실제 기억 길이로 볼 수는 없다.
          </p>
        </div>

        <h3>기울기가 지나가는 길을 바꾸면 어떨까?</h3>
        <p>초기값을 조정하거나 직교 행렬을 순환 가중치로 쓰거나 정규화를 적용하면 기본 순환 신경망이 더 안정적으로 학습할 수 있다. 그래도 모든 경로에서 오래된 정보가 남으리라는 보장은 없다.</p>
        <p>LSTM은 셀 상태에 값을 더하는 경로를 두고 게이트로 흐름을 조절한다. 중요한 정보가 매번 새로운 비선형 변환을 거칠 필요가 줄어든다. 다음 글에서는 이 경로를 미분해 앞에서 본 반복 곱과 비교한다.</p>
      </div>

      <div className="not-prose mt-8 flex flex-col gap-3 border-y border-border/70 py-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-bold text-foreground">게이트는 기울기가 지나가는 길을 어떻게 바꿀까?</p>
          <p className="mt-1 text-xs leading-5 text-muted-foreground">망각·입력·출력 게이트의 계산과 미분을 연결한다.</p>
        </div>
        <Link to="/cs/ai/lstm" className="shrink-0 text-sm font-bold text-primary hover:underline">LSTM으로 이어서 보기 →</Link>
      </div>
    </section>
    </>
  );
}
