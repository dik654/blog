import { Link } from "react-router-dom";
import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { CitationBlock } from "@/components/ui/citation";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { AutoencoderFoundationViz } from "./viz/ModernAutoencoderViz";
import { BOTTLENECK_HEAD_SHORT, RECONSTRUCTION_HEAD_SHORT, EVALUATION_HEAD_SHORT } from "./viz/foundationHeads.shorts";
import TiedWeightsViz from "./viz/TiedWeightsViz";
import BcePenaltyViz from "./viz/BcePenaltyViz";
import AutoencoderSeriesLocator from "./shared/AutoencoderSeriesLocator";

export default function FoundationArticle() {
  return <div className="space-y-16">
    <section id="overview" className="scroll-mt-20">
      <h2 className="mb-4 text-2xl font-bold">네 숫자를 두 숫자로 줄였다가 되살려 본다</h2>
      <AutoencoderFoundationViz />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p className="text-lg leading-8">
          정답 표시는 없다. 복원할 자료 <code>[1.0, 0.0, 0.8, 0.2]</code> 자체가 비교 대상이다.
          위 그림은 두 값만 넘겨도 네 자리를 어느 정도 되살릴 수 있는지 눈으로 확인하게 해 준다.
        </p>
        <p>
          그림의 평균내기와 되돌리기는 계산 경로를 보여 주려고 둔 교육용 가정이다. 실제 학습에서는 두 계산의
          매개변수를 복원 오차가 줄어드는 방향으로 함께 고친다. 앞의 계산이
          <strong> encoder</strong>이고, 두 자리 중간값이 <strong>latent</strong>이며, 뒤의
          계산이 <strong> decoder</strong>이다.
        </p>
      </div>
      <TermBreakdown title="계산 경로의 대상 네 개" description="각 용어를 따로 정의한 뒤 위 그림의 복원 경로 하나로 잇는다." items={[
        { term: "Input · x", description: "복원하려는 관측값이다. Sample 하나의 shape·단위·값 범위를 먼저 고정한다.", example: "28×28 grayscale image 한 장은 784개 [0,1] 좌표로 펼칠 수 있다.", boundary: "Input이 target으로 재사용된다고 class label이 생기는 것은 아니다." },
        { term: "Encoder · fθ", description: "Input을 decoder에 넘길 latent representation으로 바꾸는 학습 가능한 함수이다.", example: "784 coordinates를 32 coordinates로 바꾼다.", boundary: "Encoder만 떼어 쓸지는 downstream 목적에 따라 별도로 정한다." },
        { term: "Latent · z", description: "Encoder output이자 decoder input인 중간 interface이다.", example: "z∈R³²이면 decoder가 보는 값은 32개 coordinate이다.", boundary: "32 coordinates는 32 bits나 32개의 사람다운 개념을 뜻하지 않는다." },
        { term: "Decoder · gφ", description: "Latent만 보고 input과 같은 shape의 reconstruction을 만드는 별도 함수이다.", example: "32 coordinates에서 784 pixel 값을 예측한다.", boundary: "Encoder의 수학적 inverse일 필요는 없다." },
      ]} />
      <ContentBoundary article="autoencoder" />
      <AutoencoderSeriesLocator current="autoencoder" />
    </section>

    <section id="bottleneck" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">좁은 통로</h2>
      <ShortExplainer spec={BOTTLENECK_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p><strong>Undercomplete bottleneck</strong>은 latent coordinate 수 <code>k</code>를 input dimension <code>n</code>보다 작게 두는 구조이다. 128개 coordinate에서 16개만 넘기면 coordinate 비율은 1/8이다. 그렇다고 곧바로 “16-bit 압축”이라 부르면 안 된다. real number의 precision과 network capacity가 남아 있기 때문이다.</p></div>
      <ExplainedFormula question="Encoder와 decoder의 domain을 어떻게 이어 한 번의 복원으로 만들까?" idea={<p>Encoder가 만든 z만 decoder에 넘긴다. 두 함수를 합성하되 input·latent·output shape를 식 안에 같이 표시한다.</p>} formula={String.raw`z=f_\theta(x),\quad \hat x=g_\phi(z)`} annotatedFormula={String.raw`\begin{aligned}x\in\mathbb R^n&\xrightarrow{\ \underbrace{f_\theta}_{\text{n개 입력에서 k개 latent를 선택}}\ }z\in\mathbb R^k\\z&\xrightarrow{\ \underbrace{g_\phi}_{\text{latent만 보고 input shape를 복원}}\ }\hat x\in\mathbb R^n\end{aligned}`} mobileFormula={String.raw`\begin{gathered}x\in\mathbb R^n\\[6pt]\xrightarrow{\underbrace{f_\theta}_{\text{n개 입력에서 k개 latent를 선택}}}z\in\mathbb R^k\\[12pt]z\xrightarrow{\underbrace{g_\phi}_{\text{latent만 보고 input shape를 복원}}}\hat x\in\mathbb R^n\\[6pt]\end{gathered}`} operations={[
        { expression: String.raw`f_\theta:\mathbb R^n\to\mathbb R^k`, annotation: ["input 정보를 latent interface로", "학습 가능한 방식으로 변환"] },
        { expression: String.raw`g_\phi:\mathbb R^k\to\mathbb R^n`, annotation: ["latent 이외의 우회 경로 없이", "비교 가능한 input shape를 생성"] },
        { expression: String.raw`k<n`, annotation: ["전달 coordinate 수를 줄여", "그대로 복사하기 어렵게 제한"] },
      ]} terms={[
        { symbol: "n", name: "Input dimension", description: "Sample 하나의 coordinate 수이다." },
        { symbol: "k", name: "Latent dimension", description: "Decoder에 전달되는 coordinate 수이다." },
        { symbol: "θ,φ", name: "Trainable parameters", description: "Encoder와 decoder가 loss를 함께 받는 parameter이다." },
      ]} assumptions={["Input과 reconstruction의 shape·좌표 의미가 대응한다.", "Decoder에는 z 밖의 input shortcut이 없다."]} interpretation="k<n은 가장 단순한 capacity 제약이다. Overcomplete model은 corruption·sparsity 같은 다른 제약이 필요할 수 있다." />
      <TiedWeightsViz />
      <TermBreakdown title="Encoder·decoder weight를 묶을지(tied) 따로 둘지(untied)" items={[
        {
          term: "Tied weights (W_d = W_e^T)",
          description: "Linear encoder z=W_e x+b_e, decoder x̂=W_d z+b_d에서 decoder weight를 따로 학습하지 않고 encoder weight의 transpose로 고정한다. Weight parameter 수가 절반으로 줄고(bias b_e, b_d는 그대로 따로 학습), PCA의 orthogonal basis와 비슷한 정규화 효과를 낸다.",
          example: "n=784, k=32이면 untied는 W_e·W_d를 각각 학습해 총 2×784×32개 weight가 필요하지만, tied는 W_e 하나만 학습하고 W_d=W_e^T로 재사용한다.",
          boundary: "Encoder·decoder 사이에 nonlinear activation이 있으면 tied weight가 정확한 inverse를 보장하지 않는다 — 여전히 근사적인 정규화 효과일 뿐이다.",
        },
        {
          term: "Untied weights",
          description: "Encoder와 decoder가 서로 독립된 parameter를 갖는다. 표현력은 더 크지만 그만큼 identity로 collapse하거나 overfit할 여지도 커진다.",
          boundary: "실무 선택은 모델 크기·데이터 양·regularization 필요도에 따라 갈린다. 두 방식 중 한쪽이 항상 우월하다는 보장은 없다.",
        },
      ]} />
    </section>

    <section id="reconstruction" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">복원 오차</h2>
      <ShortExplainer spec={RECONSTRUCTION_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert"><p>연속값에 MSE를 쓰면 fixed-variance Gaussian의 mean을 예측하는 것으로 해석할 수 있다. Binary coordinate에 BCE를 쓰면 Bernoulli probability를 예측하는 것이 된다. 그래서 loss는 이름만 보고 고르지 않고 관측값의 범위·likelihood·reduction과 함께 고른다.</p></div>
      <ExplainedFormula question="Batch의 모든 coordinate 오차를 왜 제곱하고 평균할까?" idea={<p>
            같은 위치의 차이를 먼저 만들고, 부호가 상쇄되지 않게 제곱한 뒤, batch와 feature 수가 달라도 비교할 수 있게 평균낸다.
          </p>} formula={String.raw`\mathcal L_{\rm MSE}=\frac1{Bn}\sum_{b=1}^{B}\lVert x^{(b)}-\hat x^{(b)}\rVert_2^2`} annotatedFormula={String.raw`\begin{aligned}r_j^{(b)}&=\underbrace{x_j^{(b)}-\hat x_j^{(b)}}_{\text{같은 좌표의 residual}}\\e^{(b)}&=\underbrace{\frac1n\sum_{j=1}^{n}(r_j^{(b)})^2}_{\text{sample 안에서 제곱·평균}}\\\mathcal L_{\rm MSE}&=\underbrace{\frac1B\sum_{b=1}^{B}e^{(b)}}_{\text{batch 전체를 평균}}\end{aligned}`} operations={[
        { expression: String.raw`x_j^{(b)}-\hat x_j^{(b)}`, annotation: ["같은 sample·coordinate에서", "복원 residual을 계산"] },
        { expression: String.raw`(x_j^{(b)}-\hat x_j^{(b)})^2`, annotation: ["양·음 residual을 상쇄하지 않고", "큰 오차를 더 크게 반영"] },
        { expression: String.raw`\frac1{Bn}\sum_{b,j}`, annotation: ["모든 기여를 누적한 뒤", "coordinate 수로 정규화"] },
      ]} terms={[
        { symbol: "B", name: "Batch size", description: "한 update에서 함께 보는 sample 수이다." },
        { symbol: "n", name: "Feature count", description: "Sample 하나에서 비교하는 coordinate 수이다." },
        { symbol: "x̂", name: "Reconstruction", description: "Decoder가 만든 input-shaped prediction이다." },
      ]} assumptions={["Feature scale과 missing-value policy가 고정되어 있다.", "MSE 해석에서는 coordinate noise scale을 같게 둔다."]} interpretation="작은 MSE는 해당 좌표 scale에서 가깝다는 뜻이다. Perceptual similarity나 downstream usefulness까지 자동으로 뜻하지는 않는다." />
      <BcePenaltyViz />
      <ExplainedFormula
        question="Coordinate가 [0,1] 확률처럼 해석될 때 loss는 MSE와 무엇이 달라질까?"
        idea={
          <p>
            각 coordinate를 독립 Bernoulli 확률로 보고 decoder output을 그 확률의 추정치로 삼는다. 실제 값이 1에 가까우면 예측도 1에 가까워야 loss가
            작아지고, 0에 가까우면 그 반대이다.
          </p>
        }
        formula={String.raw`\mathcal L_{\rm BCE}=-\frac1{Bn}\sum_{b=1}^{B}\sum_{j=1}^{n}\Big[x_j^{(b)}\log \hat x_j^{(b)}+(1-x_j^{(b)})\log(1-\hat x_j^{(b)})\Big]`}
        annotatedFormula={String.raw`\begin{aligned}
\ell_j^{(b)}&=\underbrace{-\Big[x_j^{(b)}\log \hat x_j^{(b)}+(1-x_j^{(b)})\log(1-\hat x_j^{(b)})\Big]}_{\text{coordinate 하나의 negative log-likelihood}}\\
\mathcal L_{\rm BCE}&=\underbrace{\frac1{Bn}\sum_{b,j}\ell_j^{(b)}}_{\text{모든 sample·coordinate 평균}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}\ell_j^{(b)}\\[8pt]=\underbrace{\begin{gathered}-\Big[x_j^{(b)}\log \hat x_j^{(b)}\\[5pt]+(1-x_j^{(b)})\log(1-\hat x_j^{(b)})\Big]\end{gathered}}_{\substack{\text{coordinate 하나의}\\[2pt]\text{negative log-likelihood}}}\\[12pt]\mathcal L_{\rm BCE}=\underbrace{\frac1{Bn}\sum_{b,j}\ell_j^{(b)}}_{\substack{\text{모든 sample·coordinate}\\[2pt]\text{평균}}}\end{gathered}`}
        operations={[
          {
            expression: String.raw`x_j\log \hat x_j`,
            annotation: ["실제 값이 1일 때", "예측 확률이 1에 가까울수록 벌점이 줄어듦"],
          },
          {
            expression: String.raw`(1-x_j)\log(1-\hat x_j)`,
            annotation: ["실제 값이 0일 때", "예측 확률이 0에 가까울수록 벌점이 줄어듦"],
          },
          {
            expression: String.raw`-[\cdot]`,
            annotation: ["두 항을 더한 log-likelihood 부호를 뒤집어", "최소화할 양의 loss로 변환"],
          },
        ]}
        terms={[
          {
            symbol: String.raw`x_j^{(b)}`,
            name: "실제 값 (0 또는 1 근방)",
            description: "[0,1] 범위로 정규화한 coordinate이다. 정확한 이진값과 연속 [0,1] target 모두 이 형태로 쓴다.",
          },
          {
            symbol: String.raw`\hat x_j^{(b)}`,
            name: "예측 확률",
            description: "Decoder output에 sigmoid를 씌워 (0,1) 구간으로 만든 예측이다.",
          },
        ]}
        assumptions={[
          "예측 x̂ⱼ는 항상 (0,1) 구간 안에 있어야 하므로 decoder 마지막 층에 sigmoid가 필요하다 — MSE에는 이 제약이 없다.",
          "이진 label뿐 아니라 [0,1] 사이 continuous target(정규화된 pixel 밝기 등)에도 그대로 적용하는 관례이다.",
        ]}
        interpretation="MSE는 residual 크기에 비례해 벌점을 주지만 BCE는 예측이 정답과 반대 극단일 때(0인데 예측이 1에 가깝거나 그 반대) log가 발산해 훨씬 크게 벌점을 준다. 이진에 가까운 데이터(binarized MNIST 등)에서는 BCE가 MSE보다 더 날카로운 gradient 신호를 만든다."
      />
    </section>

    <section id="evaluation" className="scroll-mt-20">
      <h2 className="mb-5 text-2xl font-bold">복원과 표현</h2>
      <ShortExplainer spec={EVALUATION_HEAD_SHORT} />
      <div className="prose prose-neutral max-w-none dark:prose-invert">
        <p>Capacity가 크고 제약이 약하면 model이 training input을 거의 그대로 복사하는 <strong>identity degeneracy</strong>에 가까워질 수 있다. 그래서 training reconstruction, held-out(학습에 쓰지 않고 따로 둔 자료) reconstruction, latent linear probe·retrieval·clustering을 다른 줄에 기록한다.</p>
        <ul>
          <li><strong>다음 정리</strong><br /><Link to="/cs/ai/linear-autoencoder-pca">Linear autoencoder가 PCA와 같아지는 조건</Link></li>
          <li><strong>다음 학습 목표</strong><br /><Link to="/cs/ai/denoising-masked-autoencoders">Corruption과 masking으로 clean target 복원하기</Link></li>
          <li><strong>다음 운영 문제</strong><br /><Link to="/cs/ai/reconstruction-anomaly-detection">Reconstruction score를 anomaly decision으로 calibration하기</Link></li>
          <li><strong>별도 sparse 경로</strong><br /><Link to="/cs/ai/sparse-autoencoder">Overcomplete dictionary와 sparsity frontier</Link></li>
        </ul>
      </div>
      <div id="paper-deep-autoencoder" className="not-prose mt-8 scroll-mt-24"><CitationBlock source="Hinton & Salakhutdinov — Reducing the Dimensionality of Data with Neural Networks" citeKey={1} type="paper" href="https://doi.org/10.1126/science.1127647">작은 central layer를 둔 deep autoencoder의 nonlinear dimensionality-reduction 실험이다. 논문의 pretraining·dataset·architecture 조건을 넘어 모든 autoencoder의 semantic latent를 보장한다고 일반화하지 않는다.</CitationBlock></div>
    </section>
  </div>;
}
