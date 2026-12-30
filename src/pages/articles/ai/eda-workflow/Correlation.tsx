import CorrelationViz from "./viz/CorrelationViz";
import CorrelationShapeViz from "./viz/CorrelationShapeViz";
import ExplainedFormula from "@/components/ui/explained-formula";

export default function Correlation() {
  return (
    <section id="correlation" className="mb-16 scroll-mt-20">
      <h2 className="text-2xl font-bold mb-6">상관계수는 관계를 찾는 출발점이지 피처 점수가 아니다</h2>
      <div className="not-prose my-8"><CorrelationViz /></div>
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <p>
          Pearson 상관계수가 요약하는 것은 선형 관계이고 Spearman 순위 상관계수가 요약하는 것은 단조 관계다. 둘을 나란히 놓으면 직선에 가깝게 변하는 피처와 값의 순서만 함께 움직이는 피처를 가를 수 있다. 상관이 낮아도 U자형 관계나 특정 집단에서만 나타나는 신호는 강할 수 있고, 거꾸로 상관이 높아도 누출이나 공통 원인이 만든 관계일 수 있다.
        </p>
        <p>
          전체 heatmap만으로는 모자라서 target별 분포, scatter plot, 시간·group·source별 slice를 함께 보는 까닭이 여기에 있다. 관계가 split마다 유지되는지 확인한 뒤에 변환이나 interaction 후보로 올리는 편이 안전하다.
        </p>
      </div>
      <div className="not-prose my-8"><CorrelationShapeViz /></div>
      <ExplainedFormula
        question="Pearson correlation은 두 변수의 선형 동행을 어떻게 단위 없는 값으로 만들까?"
        idea={<>각 값에서 평균을 뺀 deviation끼리 곱해 더하고, 두 변수의 deviation 크기로 나눈다. 단위가 사라진 −1에서 1 사이의 값이 선형 동행을 요약하지만, 원인의 방향이나 비선형 관계는 남지 않는다.</>}
        formula={String.raw`\begin{aligned}
r_{xy}&=\frac{\sum_i(x_i-\bar{x})(y_i-\bar{y})}
{\sqrt{\sum_i(x_i-\bar{x})^2}\sqrt{\sum_i(y_i-\bar{y})^2}},\\
x=[1,2,3],\ y=[2,4,6]&\Rightarrow r_{xy}=1.
\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}
r_{xy}&=\underbrace{\frac{\sum_i(x_i-\bar{x})(y_i-\bar{y})}
{\sqrt{\sum_i(x_i-\bar{x})^2}\sqrt{\sum_i(y_i-\bar{y})^2}},}_{\text{함께 움직인 크기 / 각 변수의 변동 크기}}\\
x=[1,2,3],\ y=[2,4,6]&\Rightarrow r_{xy}=1.
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}r_{xy}=\\[8pt]\underbrace{\frac{\sum_i(x_i-\bar{x})(y_i-\bar{y})} {\sqrt{{\sum_i}(x_i{-}\bar{x})^2}\sqrt{{\sum_i}(y_i{-}\bar{y})^2}},}_{\substack{\text{함께 움직인 크기 /}\\[2pt]\text{각 변수의 변동 크기}}}\\[9pt]x=[1,2,3],\ y=[2,4,6]\\[8pt]\Rightarrow r_{xy}=1.\end{gathered}`}
        operations={[
          { expression: String.raw`\frac{\sum_i(x_i-\bar{x})(y_i-\bar{y})} {\begin{gathered}\sqrt{\sum_i(x_i-\bar{x})^2}\quad\\[4pt]\quad\sqrt{\sum_i(y_i-\bar{y})^2}\end{gathered}}`, annotation: ["같은 행의 centered x와 y를 곱해 함께 움직인 방향을 더한다.", "두 변수의 변동 크기로 나누면 단위가 사라지고 −1에서 1 사이로 맞춰진다."] },
        ]}
        terms={[
          { symbol: String.raw`\bar{x},\bar{y}`, name: "sample means", description: "각 변수의 reference sample 평균이다." },
          { symbol: "r_xy", name: "Pearson correlation", description: "두 변수의 centered linear co-movement를 정규화한 값이다." },
          { symbol: "i", name: "paired row", description: "같은 analysis unit에서 관측한 x와 y의 짝이다." },
        ]}
        assumptions={[
          "각 x_i와 y_i가 같은 unit·시점의 올바른 pair다.",
          "두 변수의 variation이 0이 아니어야 하고, 극단값과 slice mixture는 따로 확인한다.",
          "r=1은 이 sample의 완전한 선형 관계일 뿐 x가 y의 원인이라는 증거는 아니다.",
        ]}
        interpretation="y=2x인 세 점은 r=1이다. 다만 숨은 group이 x와 y를 함께 바꿨을 수 있고, U자형처럼 강한 비선형 관계가 r≈0으로 보이기도 한다."
      />
      <div className="prose prose-neutral dark:prose-invert max-w-none">
        <h3>중복 피처와 다중공선성은 목적에 따라 다르게 다룬다</h3>
        <p>
          다중공선성이 문제가 되는 곳은 주로 선형 모델의 계수와 불확실성을 해석할 때다. VIF나 피처 간 상관계수가 진단을 돕지만, 고정 임계값 하나로 자동 삭제하면 뜻이 서로 다른 피처까지 잃을 수 있다. coefficient stability가 목적이면 중복 피처를 합치거나 regularization을 쓰고, 예측 성능이 목적이면 cross-validation으로 제거 전후를 비교하면 된다.
        </p>
        <p>
          트리 모델이라고 해서 상관된 피처가 성능에 아무 영향이 없다고 단정할 수는 없다. 중요도가 여러 피처로 나뉘고 sampling이나 regularization에 따라 뽑히는 피처가 달라질 수 있기 때문이다. 해석할 때는 permutation importance와 grouped importance를 함께 검토한다.
        </p>
      </div>
    </section>
  );
}
