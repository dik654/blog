import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { SKIP_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import ResidualPathViz from "./viz/ResidualPathViz";
import ShapeContractViz from "./viz/ShapeContractViz";

export default function SkipConnection() {
  return (
    <section id="skip-connection" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        입력을 보존하는 경로는 순전파와 역전파에서 어떻게 갈라질까?
      </h2>

      <ShortExplainer spec={SKIP_HEAD_SHORT} />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          Shape가 같은 block에서는 입력 <code>x</code>를 parameter 없이 그대로
          더한다. 그러면 forward에는 기존 representation을 보존하는 경로가
          생기고, backward에는 residual branch Jacobian을 거치지 않는 identity
          항이 생긴다.
        </p>
        <p className="leading-8">
          이를 “gradient가 절대 사라지지 않는다”로 줄이면 정확하지 않다. Identity 항과 residual Jacobian이 상쇄될 수 있고, 여러
          block의 product는 여전히 initialization·normalization과 activation의
          영향을 받는다.
        </p>
      </div>

      <ResidualPathViz />

      <ExplainedFormula
        question="Residual block 한 개를 역전파할 때 입력 gradient에는 어떤 두 경로가 나타날까?"
        idea={
          <>
            Output y=x+F(x)를 x로 미분하면 shortcut의 identity Jacobian과
            residual branch의 Jacobian이 더해지고, upstream gradient는 이 합을
            통과한다.
          </>
        }
        formula={String.raw`\frac{\partial\mathcal L}{\partial x}=\frac{\partial\mathcal L}{\partial y}\left(I+J_F(x)\right)`}
        annotatedFormula={String.raw`\frac{\partial\mathcal L}{\partial x}=\underbrace{\frac{\partial\mathcal L}{\partial y}}_{\text{뒤에서 온 gradient}}\left(\underbrace{I}_{\text{shortcut 경로}}+\underbrace{J_F(x)}_{\text{residual branch 경로}}\right)`} mobileFormula={String.raw`\begin{gathered}\frac{\partial\mathcal L}{\partial x}=\underbrace{\frac{\partial\mathcal L}{\partial y}}_{\substack{\text{뒤에서 온}\\[2pt]\text{gradient}}}\\[8pt]\left(\underbrace{I}_{\substack{\text{shortcut}\\[2pt]\text{경로}}}+\underbrace{J_F(x)}_{\substack{\text{residual}\\[2pt]\text{branch 경로}}}\right)\end{gathered}`}
        operations={[
          { expression: String.raw`I+J_F(x)`, annotation: ["y=x+F(x)를 x로 미분하면 parameter 없는","shortcut의 I와 residual branch의 Jacobian이","더해진다. J_F가 작아도 I는 남는다"] },
          { expression: String.raw`\frac{\partial\mathcal L}{\partial y}\left(I+J_F(x)\right)`, annotation: ["block output에 도착한 upstream gradient가","두 경로의 합을 통과해 앞 block으로 간다.","J_F만 연속으로 곱해지는 경로가 아니게 된다"] },
        ]}
        terms={[
          {
            symbol: "\\partial\\mathcal L/\\partial y",
            name: "upstream gradient",
            description:
              "뒤 layer에서 현재 block output으로 전달된 gradient이다.",
          },
          {
            symbol: "I",
            name: "identity Jacobian",
            description:
              "Parameter 없는 shortcut x→y가 만드는 직접 미분 항이다.",
          },
          {
            symbol: "J_F(x)",
            name: "residual Jacobian",
            description:
              "Residual branch F가 입력 변화에 얼마나 민감한지 나타내는 Jacobian이다.",
          },
          {
            symbol: "\\partial\\mathcal L/\\partial x",
            name: "input gradient",
            description:
              "두 path의 contribution을 합쳐 앞 block으로 보내는 gradient이다.",
          },
        ]}
        assumptions={[
          "Addition 뒤 activation이 없는 단순 form이다. Original v1의 post-add ReLU는 추가 Jacobian을 만든다.",
          "Row-vector convention으로 표기했으며 구현의 tensor-Jacobian product와 같은 뜻이다.",
        ]}
        interpretation="Shortcut 덕분에 JF 하나의 연속 곱만 거치지 않는 term이 생긴다. 하지만 I+JF의 spectral property까지 보장하지는 않으므로 gradient 크기의 절대 하한으로 해석하면 안 된다."
      />

      <ExplainedFormula
        question="여러 identity residual block을 지나면 먼 layer의 state는 어떻게 전개될까?"
        idea={
          <>
            각 block의 xₗ₊₁=xₗ+Fₗ(xₗ)를 연속해서 대입하면, 먼 state는 시작
            state와 중간 residual update들의 합으로 나타난다. 이 전개는
            identity shortcut이 유지될 때 가장 직접적이다.
          </>
        }
        formula={String.raw`x_L=x_l+\sum_{i=l}^{L-1}F_i(x_i)`}
        annotatedFormula={String.raw`x_L=\underbrace{x_l}_{\text{시작 state 그대로}}+\underbrace{\sum_{i=l}^{L-1}F_i(x_i)}_{\text{중간 block update의 합}}`} mobileFormula={String.raw`x_L=\underbrace{x_l}_{\substack{\text{시작 state}\\[2pt]\text{그대로}}}+\underbrace{\sum_{i=l}^{L-1}F_i(x_i)}_{\substack{\text{중간 block}\\[2pt]\text{update의 합}}}`}
        operations={[
          { expression: String.raw`\sum_{i=l}^{L-1}F_i(x_i)`, annotation: ["x_{l+1}=x_l+F_l(x_l)을 L까지 연속 대입하면","중간 residual branch들의 출력이 곱이 아니라","합으로 쌓인다."] },
          { expression: String.raw`x_l+\sum_{i=l}^{L-1}F_i(x_i)`, annotation: ["먼 state x_L이 시작 state x_l을 그대로 품으므로","representation과 gradient에 짧은 경로가 생긴다.","identity shortcut이 유지될 때만 이 형태다"] },
        ]}
        terms={[
          {
            symbol: "x_l,x_L",
            name: "두 block state",
            description: "l번째 block 입력과 더 먼 L번째 block의 state이다.",
          },
          {
            symbol: "F_i(x_i)",
            name: "stage별 update",
            description:
              "i번째 residual branch가 현재 state에 더한 변화이다.",
          },
          {
            symbol: "\\sum_{i=l}^{L-1}",
            name: "누적 residual",
            description: "두 state 사이 모든 residual update의 합이다.",
          },
        ]}
        assumptions={[
          "Shortcut과 addition 뒤 mapping이 identity인 이상화된 pre-activation 전개이다.",
          "Projection이나 post-add activation이 있으면 단순한 합에 해당 mapping이 추가된다.",
        ]}
        interpretation="먼 state가 시작 state를 직접 포함하므로 representation과 gradient에 짧은 경로가 생긴다. 모든 layer contribution이 같은 중요도를 갖는다는 뜻은 아니다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3>원소끼리 더하려면 텐서의 각 축을 어떻게 맞춰야 할까?</h3>
        <p className="leading-8">
          Residual output과 shortcut은 batch를 제외한 spatial·channel shape가 같아야 더할 수 있다. Stage transition에서는
          projection을 쓰는 경우가 흔하다.
        </p>
        <p className="leading-8">
          Residual branch의 stride로 resolution을 줄이고 shortcut에도 같은 stride의 1×1 convolution을
          적용해 channel을 맞춘다. 이 shortcut에는 parameter가 생기니 더 이상 순수 identity path가 아니고, compute와 gradient
          path도 함께 달라진다.
        </p>
      </div>

      <ShapeContractViz />
    </section>
  );
}
