import { Link } from "react-router-dom";
import ExplainedFormula from "@/components/ui/explained-formula";
import BlockContractViz from "./viz/BlockContractViz";
import ParamBudgetViz from "./viz/ParamBudgetViz";
import ResidualGradientViz from "./viz/ResidualGradientViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { BLOCK_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function FeedForward() {
  return (
    <section id="transformer-block" className="mb-16 scroll-mt-20">
      <h2 className="mb-6 text-2xl font-bold">
        블록 하나에서 토큰 사이의 정보와 토큰 안의 특징은 어떤 순서로 섞일까?
      </h2>

      <ShortExplainer spec={BLOCK_HEAD_SHORT} />

      <BlockContractViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="ffn-block" className="scroll-mt-20">
          FFN은 어텐션이 모은 정보를 각 위치에서 비선형으로 가공한다
        </h3>
        <p className="leading-8">
          Attention 뒤의 FFN은 각 token 위치에 같은 parameter를 적용한다.
          위치끼리 직접 섞지는 않지만 d_model feature를 더 넓은 intermediate
          space로 보내 nonlinear transformation을 수행한다.
        </p>
        <p className="leading-8">
          Residual은 입력과 update를 더하므로 sublayer output shape가 d_model로
          돌아와야 한다. ReLU·GELU·SwiGLU의 함수와 gate 차이는
          <Link to="/cs/ai/activation-functions"> 활성화 함수를 설명한 글</Link>에서
          이어진다.
        </p>
      </div>

      <ExplainedFormula
        question="Original Transformer의 position-wise FFN은 한 token의 feature를 어떻게 확장하고 되돌리는가?"
        idea={
          <>
            첫 linear projection이 d_model에서 d_ff로 넓히고 activation이
            feature를 비선형으로 선택한다. 두 번째 projection은 residual
            addition을 위해 다시 d_model로 줄인다. 같은 W₁·W₂를 모든
            position이 공유한다.
          </>
        }
        formula={String.raw`\operatorname{FFN}(x_t)=W_2\,\phi(W_1x_t+b_1)+b_2`}
        annotatedFormula={String.raw`\operatorname{FFN}(x_t)=\underbrace{W_2}_{\text{d\_ff→d\_model 복귀}}\,\underbrace{\phi}_{\text{비선형 선택}}(\underbrace{W_1x_t+b_1}_{\text{d\_model→d\_ff 확장}})+b_2`}
        mobileFormula={String.raw`\begin{gathered}
          \operatorname{FFN}(x_t)=\underbrace{W_2}_{\substack{\text{d\_ff→d\_model}\\[2pt]\text{복귀}}}\\[9pt]
          \,\underbrace{\phi}_{\text{비선형 선택}}(\underbrace{W_1x_t+b_1}_{\substack{\text{d\_model→d\_ff}\\[2pt]\text{확장}}})+b_2
        \end{gathered}`}
        operations={[
          { expression: String.raw`W_1x_t+b_1`, annotation: ["token 하나의 feature를 d_ff로 넓힘", "d_model=4, d_ff=8이면 4·8+8개", "parameter"] },
          { expression: String.raw`\phi`, annotation: ["원 논문은 ReLU로 넓힌 feature를", "비선형으로 고른다"] },
          { expression: String.raw`W_2\,\phi(W_1x_t+b_1)+b_2`, annotation: ["residual에 더하려고 d_model로 되돌림", "8·4+4개를 더해 총 76개", "같은 W₁·W₂를 모든 position이 공유"] },
        ]}
        terms={[
          {
            symbol: "x_t",
            name: "one token state",
            description: "t번째 위치의 d_model 차원 hidden vector이다.",
          },
          {
            symbol: "W_1",
            name: "expansion projection",
            description: "d_model→d_ff로 feature space를 넓힌다.",
          },
          {
            symbol: "\\phi",
            name: "nonlinear activation",
            description:
              "원 논문은 ReLU, 여러 현대 model은 GELU·SiLU 기반 gate 등을 쓴다.",
          },
          {
            symbol: "W_2",
            name: "output projection",
            description:
              "d_ff→d_model로 되돌려 residual stream과 shape를 맞춘다.",
          },
        ]}
        assumptions={[
          "Original two-linear-layer FFN을 표기했다. SwiGLU는 projection 하나와 element-wise gate가 추가된다.",
          "d_ff=4d_model은 원 논문의 선택이지 모든 model의 법칙이 아니다.",
        ]}
        interpretation="Attention만 반복하면 token 간 weighted averaging에 치우칠 수 있다. FFN은 위치별 nonlinear feature transformation을 제공하며 Transformer parameter의 큰 비중을 차지한다."
      />

      <div id="paper-pre-ln" className="not-prose mt-8 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · On Layer Normalization in the Transformer Architecture</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            이 분석은 initialization 부근의 gradient behavior로 Post-LN이 warm-up에 더 민감해질 수 있는 이유와 Pre-LN의 경로 차이를
            설명한다. 전제가 특정 mean-field 가정과 실험 설정인 만큼 결론이 미치는 범위도 거기까지이다. 모든 깊이·optimizer·residual variant에서
            Pre-LN의 최종 성능이 늘 앞선다는 보장은 여기서 나오지 않는다.
          </p>
      </div>
      <div id="paper-glu" className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">논문 해설 · GLU Variants Improve Transformer</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            논문은 Transformer FFN에서 ReLU/GELU과 여러 gated linear unit을 controlled recipe로 비교해 GEGLU·SwiGLU 계열의 개선을
            보고했다. 이 개선은 activation 이름 하나의 보편 우월성이 아니라 parameter budget과 FFN 폭을 맞춰 놓은 실험 범위 안의 결과이다.
          </p>
      </div>
      <div id="paper-pure-attention-rank" className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4">
        <p className="text-xs font-bold text-primary">후속 분석 · Pure attention의 rank collapse</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
            Pure self-attention을 깊게 쌓으면 token representation이 uniform해지는 이론적 경향이 나타난다. 이 경향을 분석해 skip
            connection과 MLP의 역할을 갈라낸다. 어디까지나 simplified attention 조건에서 얻은 결과이므로 실제 trained Transformer가 반드시
            같은 속도로 collapse한다는 예측으로 읽어서는 안 된다.
          </p>
      </div>

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>
          작은 예로 <code>d_model=4</code>, <code>d_ff=8</code>이고 두 linear layer가
          모두 bias를 쓰면 parameter는 <code>4·8+8+8·4+4=76</code>개다. 같은
          FFN을 sequence의 모든 위치에 공유하므로 sequence length는 parameter 수에
          들어가지 않지만, 실제 연산량과 activation memory는 token 수에 비례한다.
        </p>

        <h3 id="model-shape" className="scroll-mt-20">
          모델의 폭과 깊이를 늘리면 어떻게 커질까?
        </h3>
        <p className="leading-8">
          Model 크기는 폭(width)과 깊이(depth)라는 서로 다른 두 축으로
          커진다. Width는 각 위치의 hidden vector 차원인 d_model(hidden
          dimension)이고, depth는 그 block을 몇 번 쌓는지 정하는 layer
          수(model depth)이다.
        </p>
      </div>

      <ParamBudgetViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          예를 들어 d_model=4096, layer 32개, head 32개(head dimension
          128)인 decoder-only model을 생각해 보자. Attention 한 layer의
          W_Q·W_K·W_V·W_O 네 d×d 행렬은 4d²≈6,710만 개이고, d_ff=4d_model인
          FFN의 두 행렬은 8d²≈1억 3,420만 개이므로 layer 하나가 12d²≈2억
          133만 개를 쓴다.
        </p>
        <p className="leading-8">
          32개 layer를 쌓으면 약 64.4억 개이고, 여기에 vocabulary 128,000개 ×
          d_model 4096의 embedding table 약 5.24억 개를 더하면 약 70억 개로
          흔히 7B급이라 부르는 규모에 가까워진다. 이 계산은 classic
          d_ff=4d_model 가정의 근사이며 SwiGLU처럼 다른 배수를 쓰는
          실제 model의 공개 parameter 수와는 다를 수 있다.
        </p>
        <p className="leading-8">
          같은 12d² 예산이라도 d_model을 늘려 폭을 넓힐 수도, layer 수를 늘려 깊이를 더할 수도 있다. 폭을 넓히면 한 층이 한 번에 표현하는 관계가 늘지만
          attention·FFN 연산량이 d²에 비례해 빠르게 커진다. 깊이를 늘리면 같은 폭에서 함수를 여러 번 합성해 표현력을 쌓는 대신 층이 깊어질수록 residual
          stream을 타고 흐르는 gradient가 불안정해지기 쉽다. 이 맞바꿈이 depth-width tradeoff이다.
        </p>

        <h3 id="residual-stream" className="scroll-mt-20">
          잔차를 계속 더해 층 사이에 정보를 전달한다
        </h3>
        <p className="leading-8">
          Residual connection은 sublayer가 낸 update F(x)로 state를 덮어 쓰지 않는다. 입력 x에 그대로 더해 y=x+F(x)를 만드는
          shortcut이다. 이 덧셈이 block마다 반복되면 누적 vector 하나가 쌓이고, 모든 layer가 그 vector를 읽고 쓰는 공유 통로로 보는 관점을 residual
          stream이라 부른다.
        </p>
        <p className="leading-8">
          역전파에서 y=x+F(x)의 x에 대한 Jacobian은 I+∂F/∂x로, 항등 항 I가
          그대로 남아 F가 작아도 gradient가 완전히 사라지지 않는다.
        </p>
      </div>

      <ResidualGradientViz />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="leading-8">
          예를 들어 32개 layer 각각의 update가 gradient를 0.9배로 줄인다면,
          residual 없이 F만 곱했을 때는 0.9³²≈0.034로 3.4%만 남는다.
          Identity 항이 있는 residual 경로는 각 layer에서 gradient를 1배로 그대로 넘겨
          32개 layer를 지나도 이 경로로 오는 몫은 줄지 않는다. 다만 전체 Jacobian I+∂F/∂x의 크기가 늘 1 이상이라는 보장은 아니다.
        </p>
        <p className="leading-8">
          Pre-norm은 F 앞에 normalization을 둔다. Sublayer는 늘 정규화된 입력을 보게 되고 update 자체의 초기 크기도 작게 유지되므로, 깊은
          network에서도 이 identity 경로의 이점이 학습 초반부터 안정적으로 작동한다. Post-norm은 덧셈 결과를 정규화하기 때문에 residual stream의 raw
          scale이 layer마다 달라져 warm-up 없이는 초기 gradient가 더 크게 흔들린다.
        </p>
      </div>

      <ExplainedFormula
        question="Pre-norm과 post-norm은 같은 residual block에서 normalization을 어디에 두는가?"
        idea={
          <>
            Pre-norm은 sublayer에 들어가기 전에 x를 정규화하고 update를 원래 x에
            더한다. Post-norm은 update를 더한 결과를 정규화한다. 순서가
            바뀌면 forward representation과 backward Jacobian이 모두 달라진다.
          </>
        }
        formula={String.raw`\begin{aligned}y_{\mathrm{pre}}&=x+F(\operatorname{Norm}(x))\\y_{\mathrm{post}}&=\operatorname{Norm}(x+F(x))\end{aligned}`}
        annotatedFormula={String.raw`\begin{aligned}y_{\mathrm{pre}}&=\underbrace{x}_{\text{정규화 안 된 stream}}+F(\underbrace{\operatorname{Norm}(x)}_{\text{입력만 정규화}})\\y_{\mathrm{post}}&=\underbrace{\operatorname{Norm}(x+F(x))}_{\text{더한 결과를 정규화}}\end{aligned}`}
        mobileFormula={String.raw`\begin{gathered}
          y_{\mathrm{pre}}=\underbrace{x}_{\text{정규화 안 된 stream}}\\[8pt]
          {}+F(\underbrace{\operatorname{Norm}(x)}_{\text{입력만 정규화}})\\[10pt]
          y_{\mathrm{post}}=\underbrace{\operatorname{Norm}(x+F(x))}_{\text{더한 결과를 정규화}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`x+F(\operatorname{Norm}(x))`, annotation: ["pre-norm: sublayer 입력만 정규화하고", "update는 원래 x에 그대로 더함", "많은 deep model이 쓰는 배치"] },
          { expression: String.raw`\operatorname{Norm}(x+F(x))`, annotation: ["post-norm: 더한 뒤 stream 자체를", "정규화, 원 Transformer의 배치", "순서가 바뀌면 forward·Jacobian 모두 달라짐"] },
        ]}
        terms={[
          {
            symbol: "x",
            name: "residual stream",
            description: "현재 sublayer에 들어오는 d_model hidden state이다.",
          },
          {
            symbol: "F",
            name: "attention or FFN update",
            description:
              "Residual stream에 더할 학습 가능한 sublayer output이다.",
          },
          {
            symbol: "Norm",
            name: "normalization",
            description:
              "LayerNorm·RMSNorm 등 feature scale을 다루는 연산이다.",
          },
        ]}
        assumptions={[
          "Dropout·residual scaling·parallel block 같은 추가 변형은 생략했다.",
          "Pre-norm이 모든 깊이와 learning rate에서 자동으로 안정적이라는 뜻은 아니다.",
        ]}
        interpretation="원 Transformer는 post-norm이었지만 많은 deep model은 optimization을 위해 pre-norm 또는 변형을 쓴다. Checkpoint를 재현할 때 norm type뿐 아니라 정확한 위치와 residual scaling까지 확인해야 한다."
      />

      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <h3 id="rmsnorm" className="scroll-mt-20">
          최근 모델은 정규화에 LayerNorm보다 RMSNorm을 많이 쓴다
        </h3>
        <p className="leading-8">
          위 식의 Norm 자리에 실제로 들어가는 함수는 오늘날 대부분 LayerNorm이
          아니라 RMSNorm이다. RMSNorm은 평균을 빼지 않고 vector의
          제곱평균(root mean square)으로만 나눈 뒤 학습 가능한 scale γ를
          곱한다.
        </p>
      </div>

      <ExplainedFormula
        question="RMSNorm은 LayerNorm과 달리 어떤 통계량 하나만으로 정규화하는가?"
        idea={
          <>
            평균을 빼는 대신 각 feature의 제곱을 평균 내 root mean square를
            구하고, 그 값으로 vector를 나눈 뒤 학습 가능한 scale을 곱한다.
            평균과 분산 두 reduction이 필요했던 LayerNorm과 달리 제곱평균
            하나만 계산한다.
          </>
        }
        formula={String.raw`\operatorname{RMSNorm}(x)=\frac{x}{\sqrt{\frac{1}{d}\sum_{i=1}^{d}x_i^2+\epsilon}}\odot\gamma`}
        annotatedFormula={String.raw`\operatorname{RMSNorm}(x)=\frac{x}{\underbrace{\sqrt{\frac{1}{d}\sum_{i=1}^{d}x_i^2+\epsilon}}_{\text{제곱평균 정규화}}}\odot\underbrace{\gamma}_{\text{학습 가능한 scale}}`}
        mobileFormula={String.raw`\begin{gathered}
          \operatorname{RMSNorm}(x)\\[2pt]
          =\frac{x}{\underbrace{\sqrt{\frac{1}{d}\sum_{i=1}^{d}x_i^2+\epsilon}}_{\text{제곱평균 정규화}}}\\[10pt]
          {}\odot\underbrace{\gamma}_{\text{학습 가능한 scale}}
        \end{gathered}`}
        operations={[
          { expression: String.raw`\frac{1}{d}\sum_{i=1}^{d}x_i^2`, annotation: ["Feature별 제곱을 평균 내", "vector 전체 크기의 척도를 만든다"] },
          { expression: String.raw`\odot\gamma`, annotation: ["정규화된 vector에", "feature별 학습 가능한 scale을 곱한다"] },
        ]}
        terms={[
          { symbol: "x", name: "입력 vector", description: "정규화할 d_model 차원의 hidden state이다." },
          { symbol: "d", name: "feature 차원 수", description: "제곱평균을 낼 때 나누는 기준량이다." },
          { symbol: String.raw`\epsilon`, name: "안정화 상수", description: "제곱평균이 0에 가까울 때 나눗셈이 발산하지 않도록 더하는 작은 값이다." },
          { symbol: String.raw`\gamma`, name: "학습 가능한 scale", description: "Feature마다 따로 학습되는 곱셈 parameter이며 LayerNorm과 달리 bias는 없다." },
        ]}
        assumptions={[
          "평균을 빼지 않으므로 입력이 이미 0 근처에 있지 않으면 LayerNorm과 다른 scale을 만들 수 있다.",
          "Bias 항 없이 scale만 학습한다는 점이 LayerNorm과의 parameter 차이이다.",
        ]}
        interpretation="Reduction 연산이 하나 줄어 GPU에서 더 적은 동기화·메모리 접근으로 계산할 수 있어 LLaMA·PaLM 계열을 포함한 최근 대형 model 다수가 LayerNorm 대신 RMSNorm을 쓴다. 속도 차이의 크기는 model·hardware·kernel 구현마다 다르다."
      />

      <div
        id="paper-rmsnorm"
        className="not-prose mt-6 scroll-mt-24 border-l border-border/80 pl-4"
      >
        <p className="text-xs font-bold text-primary">논문 해설 · Root Mean Square Layer Normalization</p>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          평균을 빼는 연산 없이 제곱평균만으로 재정규화해도 LayerNorm과 비슷한 안정화 효과를 내면서 reduction 연산과 실행 시간을 줄일 수 있다는 것을 여러
          model·task 실험으로 보였다. 그렇다고 모든 architecture·규모에서 LayerNorm을 완전히 걷어내라는 이야기는 아니다.
        </p>
      </div>
    </section>
  );
}
