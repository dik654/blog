import ExplainedFormula from "@/components/ui/explained-formula";
import InteractionViz from "./viz/InteractionViz";

export default function Interaction() {
  return (
    <section id="interaction" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        Interaction은 “둘이 함께 있을 때” 달라지는 효과를 새 좌표로 만든다
      </h2>
      <div className="not-prose my-8"><InteractionViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          광고 노출 횟수의 효과가 신규 고객과 기존 고객에게 다르다면 두 피처의 영향은 그냥 더해지지 않는다. 면적, 부채비율, 객단가처럼 곱·비율·차이에 따로 업무 의미가 있을 때도 같다. Tree나 깊은 network가 일부 관계를 스스로 배울 수는 있지만, 작은 데이터와 선형 모델에서는 그 관계를 새 좌표로 직접 주면 필요한 함수가 단순해진다.
        </p>
        <p>
          계산에 앞서 단위와 정의부터 고정한다. 매출을 거래 수로 나눈 값은 거래가 없으면 정의되지 않는데, 작은 상수를 무작정 분모에 더하기보다 “거래 없음”, “금액 0”, “기록 누락”을 구분하는 indicator와 fallback을 정하는 편이 낫다. 두 원본 값이 같은 cutoff에서 사용 가능한지도 확인한다.
        </p>
      </div>

      <ExplainedFormula
        question="선형 모델에 곱 피처 하나를 추가하면 표현할 수 있는 관계가 어떻게 달라질까?"
        idea={<>원래 선형 모델에서 x₁의 효과 w₁은 x₂와 무관하게 고정돼 있다. 곱 x₁x₂를 새 피처로 넣으면 x₁의 기울기가 w₁+w₁₂x₂로 바뀌어, x₁의 효과가 x₂의 값에 따라 달라진다.</>}
        formula={String.raw`\begin{aligned}
\hat y&=b+w_1x_1+w_2x_2\\
&\quad+w_{12}x_1x_2,\\
\frac{\partial \hat y}{\partial x_1}&=w_1+w_{12}x_2.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
\hat y&=\underbrace{b+w_1x_1+w_2x_2}_{\text{각 feature의 main effect}}\\
&\quad+\underbrace{w_{12}x_1x_2}_{\text{둘이 함께 있을 때의 추가 효과}},\\
\frac{\partial \hat y}{\partial x_1}&=\underbrace{w_1}_{\text{x}_2\text{와 무관한 기울기}}+\underbrace{w_{12}x_2}_{\text{x}_2\text{에 따라 바뀌는 기울기}}.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\hat y=\underbrace{b+w_1x_1+w_2x_2}_{\text{각 feature의 main effect}}\\[9pt]\quad+\underbrace{w_{12}x_1x_2}_{\text{둘이 함께 있을 때의 추가 효과}},\\[9pt]\frac{\partial \hat y}{\partial x_1}=\underbrace{w_1}_{\text{x}_2\text{와 무관한 기울기}}\\[8pt]{}+\underbrace{w_{12}x_2}_{\text{x}_2\text{에 따라 바뀌는 기울기}}.\end{gathered}`}
        operations={[
          { expression: String.raw`b+w_1x_1+w_2x_2`, annotation: ["Intercept와 두 main effect를 더한 원래의 선형 예측이다."] },
          { expression: String.raw`w_{12}x_1x_2`, annotation: ["두 입력의 곱에 붙인 coefficient가 함께 변할 때의 추가 효과를 낸다."] },
          { expression: String.raw`w_1+w_{12}x_2`, annotation: ["x₁의 기울기에 x₂에 비례하는 몫이 더해지므로 x₁의 효과가 x₂를 따라 달라진다."] },
        ]}
        terms={[
          { symbol: "x₁, x₂", name: "원본 피처", description: "같은 cutoff에서 쓸 수 있고 단위가 정의된 두 입력이다." },
          { symbol: "x₁x₂", name: "interaction feature", description: "두 값이 함께 변할 때의 결합 효과를 담는 새 좌표다." },
          { symbol: "w₁₂", name: "interaction coefficient", description: "x₂가 변할 때 x₁의 효과가 얼마나 달라지는지를 정한다." },
          { symbol: String.raw`\partial\hat y/\partial x_1`, name: "x₁의 국소 효과", description: "다른 값을 고정하고 x₁을 조금 움직였을 때의 prediction 변화율이다." },
        ]}
        assumptions={["이 식은 linear regression scale의 interaction을 설명한다.", "Coefficient의 해석은 두 피처의 단위와 중심화 방식에 따라 달라진다.", "관측한 association을 표현할 뿐 causal effect를 저절로 식별하지는 않는다."]}
        interpretation="Interaction을 더하면 decision surface를 휠 수 있지만 가능한 조합을 다 만들 이유는 없다. 업무 가설이 있는 항부터 넣고 main effect도 함께 둔 채 validation에서 확인한다."
      />


      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>조합을 다 만들지 않고 가설로 좁힌다</h3>
        <p>
          범주형 교차와 고차 polynomial은 입력이 늘수록 조합 수가 빠르게 불어나고 드문 조합이 생긴다. 그래서 EDA나 domain rule에 근거가 있는 조합부터 넣고 regularization과 같은 fold의 ablation으로 확인한다. Hierarchy principle을 따라 interaction을 넣을 때 관련 main effect도 남겨 두면 coefficient 해석과 model 안정성이 나아지는 경우가 많다.
        </p>
        <p>
          중요도가 낮다는 이유만으로 바로 빼지도 않는다. 상관된 원본 피처가 대신 쓰였거나 특정 subgroup에서만 효과가 있을 수 있으니, 전체 metric과 함께 subgroup 성능과 seed별 coefficient 안정성을 본다.
        </p>
      </div>
    </section>
  );
}
