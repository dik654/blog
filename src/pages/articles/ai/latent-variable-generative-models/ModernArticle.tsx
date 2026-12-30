import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import ShortExplainer from "@/components/viz/ShortExplainer";
import {
  GenerativeFamilyLocator,
  GenerativeFamilyMapReturn,
} from "../shared/GenerativeFamilyLocator";
import ElboGapViz from "./viz/ElboGapViz";
import MarginalAreaViz from "./viz/MarginalAreaViz";
import { ELBO_HEAD_SHORT, OVERVIEW_HEAD_SHORT, PAPER_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function LatentVariableGenerativeModelsArticle() {
  return (
    <div className="space-y-16">
      <GenerativeFamilyLocator current="latent" />
      <section id="overview" className="scroll-mt-20">
        <span id="latent-cause" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          잠재 변수는 관측값을 만든 원인 중 직접 볼 수 없는 부분을 나타낸다
        </h2>
        <ShortExplainer spec={OVERVIEW_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Latent variable z</strong>는 data x를 만들었다고 가정하지만
            dataset에는 직접 기록되지 않은 변수다. 생성 순서는 먼저 prior에서 z를 뽑고,
            decoder가 그 z에서 x의 조건부 distribution을 만드는 것이다.
          </p>
        </div>
        <TermBreakdown
          title="숨은 원인을 도입할 때 생기는 네 분포"
          items={[
            {
              term: "Prior p(z)",
              description:
                "Observation을 보기 전 latent의 기준 distribution이다.",
              example: "Standard Gaussian을 자주 사용한다.",
              boundary: "사람이 원하는 의미 축과 자동으로 일치하지 않는다.",
            },
            {
              term: "Decoder p(x|z)",
              description:
                "주어진 latent가 observation을 만드는 조건부 distribution이다.",
              example: "z가 pose와 조명을 정하고 image likelihood를 낸다.",
              boundary:
                "출력 distribution 선택이 reconstruction 의미를 바꾼다.",
            },
            {
              term: "Marginal p(x)",
              description:
                "가능한 모든 z의 설명을 합한 observation density다.",
              example: "두 latent branch의 weighted sum이다.",
              boundary: "고차원 연속 z에서는 적분이 어려울 수 있다.",
            },
            {
              term: "Posterior p(z|x)",
              description:
                "이미 본 x를 어떤 z가 설명했을지 역으로 묻는 distribution이다.",
              example: "Image에서 pose 후보를 추론한다.",
              boundary:
                "Decoder가 쉬워도 posterior가 tractable하다는 보장은 없다.",
            },
          ]}
        />
        <ContentBoundary article="latent-variable-generative-models" />
      </section>

      <section id="marginalization" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          z를 보지 못했으니 가능한 설명을 모두 가중해 더한다
        </h2>
        <MarginalAreaViz />
        <ExplainedFormula
          question="왜 p(x)를 구할 때 latent별 conditional과 prior를 곱한 뒤 더할까?"
          idea={
            <p>
              각 z branch가 선택될 prior probability와 그 branch에서 x가 나올 conditional probability를 곱하면 그 branch의 joint
              contribution이 나온다. 어느 branch였는지 모르므로 모두 더한다.
            </p>
          }
          formula={String.raw`\begin{aligned}c_z&=p(z)p_\theta(x\mid z)\\p_\theta(x)&=\sum_z c_z\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}c_z&=\underbrace{p(z)p_\theta(x\mid z)}_{\text{branch 선택과 x 발생을 곱함}}\\p_\theta(x)&=\underbrace{\sum_z c_z}_{\text{숨은 branch를 모두 합함}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`p(z)p(x\mid z)`,
              annotation: [
                "branch prior와 conditional을 곱해",
                "그 branch의 joint contribution 계산",
              ],
            },
            {
              expression: String.raw`\sum_z`,
              annotation: [
                "어느 latent였는지 관측하지 못했으므로",
                "가능한 branch를 빠짐없이 합산",
              ],
            },
          ]}
          terms={[
            {
              symbol: "z",
              name: "Latent cause",
              description: "Dataset에 직접 관측되지 않은 생성 원인이다.",
            },
            {
              symbol: String.raw`p(z)`,
              name: "Prior weight",
              description: "각 latent branch가 선택될 기준 probability다.",
            },
            {
              symbol: String.raw`p_\theta(x\mid z)`,
              name: "Conditional evidence",
              description: "해당 branch가 x를 설명하는 정도다.",
            },
          ]}
          assumptions={[
            "Discrete z 예시이며 continuous z에서는 sum이 integral로 바뀐다.",
            "각 conditional과 prior가 normalized distribution이다.",
            "Latent label의 semantic identifiability는 별도 조건이다.",
          ]}
          interpretation="p(z=0)=.75, p(x|0)=.2, p(z=1)=.25, p(x|1)=.8이면 contribution은 .15와 .20이고 p(x)=.35이다."
        />
      </section>

      <section id="elbo" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          사후 분포를 직접 구하기 어려울 때 q(z|x)로 근사한다
        </h2>
        <ShortExplainer spec={ELBO_HEAD_SHORT} />
        <ExplainedFormula
          question="log p_θ(x)는 왜 E_q[log(p_θ(x,z)/q(z|x))]보다 크거나 같을까?"
          idea={
            <p>
              직접 계산 못 하는 marginal p(x)를 q(z|x)로 importance-weight해
              기댓값으로 바꾼다. log는 concave 함수이므로 Jensen&rsquo;s
              inequality가 log와 기댓값의 순서를 바꿀 때 부등호 방향을
              정한다. 이 부등식이 ELBO라는 이름의 근거다.
            </p>
          }
          formula={String.raw`\log p_\theta(x)=\log\mathbb E_{q(z\mid x)}\!\Big[\frac{p_\theta(x,z)}{q(z\mid x)}\Big]\ge\mathbb E_{q(z\mid x)}\!\Big[\log\frac{p_\theta(x,z)}{q(z\mid x)}\Big]=\mathcal L_{\mathrm{ELBO}}(x)`}
          annotatedFormula={String.raw`\begin{aligned}
p_\theta(x)&=\underbrace{\int p_\theta(x,z)\,dz}_{\text{직접 계산 불가능한 marginal}}\\
&=\underbrace{\mathbb E_{q(z\mid x)}\!\Big[\frac{p_\theta(x,z)}{q(z\mid x)}\Big]}_{\text{q로 곱하고 나눠 적분을 기댓값으로 재작성}}\\
\log p_\theta(x)&\ge\underbrace{\mathbb E_{q(z\mid x)}\!\Big[\log\frac{p_\theta(x,z)}{q(z\mid x)}\Big]}_{\text{log가 concave — Jensen 부등식으로 log를 기댓값 안으로 내림}}
\end{aligned}`} mobileFormula={String.raw`\begin{gathered}p_\theta(x)=\underbrace{\int p_\theta(x,z)\,dz}_{\substack{\text{직접 계산 불가능한}\\[2pt]\text{marginal}}}\\[10pt]=\underbrace{\mathbb E_{q(z\mid x)}\!\Big[\frac{p_\theta(x,z)}{q(z\mid x)}\Big]}_{\substack{\text{q로 곱하고 나눠}\\[2pt]\text{적분을 기댓값으로 재작성}}}\\[10pt]\log p_\theta(x)\\[8pt]\ge\underbrace{\mathbb E_{q(z\mid x)}\!\Big[\log\frac{p_\theta(x,z)}{q(z\mid x)}\Big]}_{\substack{\text{log가 concave —}\\[2pt]\text{Jensen 부등식으로}\\[2pt]\text{log를 기댓값 안으로 내림}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`\int p_\theta(x,z)\,dz`,
              annotation: [
                "z를 모두 marginalize해",
                "직접 계산 불가능한 evidence를 정의",
              ],
            },
            {
              expression: String.raw`\mathbb E_{q(z\mid x)}\Big[\frac{p_\theta(x,z)}{q(z\mid x)}\Big]`,
              annotation: [
                "q(z|x)로 곱하고 나눠",
                "적분을 q 아래 기댓값으로 재작성",
              ],
            },
            {
              expression: String.raw`\log\mathbb E[\cdot]\ge\mathbb E[\log(\cdot)]`,
              annotation: [
                "log의 concavity로",
                "기댓값 안으로 log를 내림(Jensen)",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`p_\theta(x,z)`,
              name: "Joint density",
              description: "Decoder와 prior가 함께 만드는 결합분포다.",
            },
            {
              symbol: String.raw`q(z\mid x)`,
              name: "Importance distribution",
              description:
                "적분을 기댓값으로 바꾸는 데 쓰는 approximate posterior다.",
            },
          ]}
          assumptions={[
            "q(z|x)>0인 곳에서 p_θ(x,z)>0이다(support가 겹친다).",
            "적분과 기댓값을 바꿔 쓸 수 있다.",
          ]}
          interpretation="이 부등식은 q가 무엇이든 항상 성립한다. q가 true posterior에 가까울수록 bound가 tight해질 뿐이다. 아래 식은 이 bound와 log evidence의 정확한 차이를 보여 준다."
        />
        <ExplainedFormula
          question="ELBO는 왜 log evidence보다 작고, 그 차이는 무엇일까?"
          idea={
            <p>
              Approximate posterior q로 reconstruction과 prior penalty를 계산하고 true posterior와의 KL을 더하면 정확한 log
              evidence가 된다.
            </p>
          }
          formula={String.raw`\begin{aligned}G(x)&=D_{\mathrm{KL}}(q_\phi\Vert p_\theta)\\\log p_\theta(x)&=\mathcal L_{\mathrm{ELBO}}(x)+G(x)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}q&=q_\phi(z\mid x)\\R(x)&=\underbrace{\mathbb E_q[\log p_\theta(x\mid z)]}_{\text{x 설명의 평균}}\\K(x)&=\underbrace{D_{\mathrm{KL}}(q\Vert p(z))}_{\text{prior 이탈 비용}}\\\mathcal L_{\mathrm{ELBO}}&=\underbrace{R(x)-K(x)}_{\text{설명 점수에서 비용을 뺌}}\\G(x)&=\underbrace{D_{\mathrm{KL}}(q\Vert p_\theta(z\mid x))}_{\text{posterior 근사 오차}}\\\log p_\theta(x)&=\underbrace{\mathcal L_{\mathrm{ELBO}}+G(x)}_{\text{gap을 더해 evidence 복원}}\end{aligned}`} mobileFormula={String.raw`\begin{aligned}q&=q_\phi(z\mid x)\\[7pt]R(x)&=\underbrace{\mathbb E_q[\log p_\theta(x\mid z)]}_{\text{x 설명의 평균}}\\[7pt]K(x)&=\underbrace{D_{\mathrm{KL}}(q\Vert p(z))}_{\text{prior 이탈 비용}}\\[7pt]\mathcal L_{\mathrm{ELBO}}&=\underbrace{R(x)-K(x)}_{\substack{\text{설명 점수에서}\\[2pt]\text{비용을 뺌}}}\\[7pt]G(x)&=\underbrace{D_{\mathrm{KL}}(q\Vert p_\theta(z\mid x))}_{\text{posterior 근사 오차}}\\[7pt]\log p_\theta(x)&=\underbrace{\mathcal L_{\mathrm{ELBO}}+G(x)}_{\substack{\text{gap을 더해}\\[2pt]\text{evidence 복원}}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\mathbb E_q[\log p(x\mid z)]`,
              annotation: [
                "q가 제안한 latent를 평균해",
                "observation 설명 점수 계산",
              ],
            },
            {
              expression: String.raw`-D_{\mathrm{KL}}(q\Vert p(z))`,
              annotation: [
                "posterior가 prior에서 벗어난 정도를 빼",
                "generation 가능한 latent 공간 유지",
              ],
            },
            {
              expression: String.raw`+D_{\mathrm{KL}}(q\Vert p(z\mid x))`,
              annotation: [
                "approximation gap을 다시 더해",
                "정확한 log evidence 복원",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`q_\phi(z\mid x)`,
              name: "Approximate posterior",
              description:
                "Encoder가 빠르게 계산하는 latent distribution이다.",
            },
            {
              symbol: String.raw`\mathcal L_{\mathrm{ELBO}}`,
              name: "Evidence lower bound",
              description: "학습 가능한 likelihood lower bound다.",
            },
            {
              symbol: String.raw`D_{\mathrm{KL}}(q\Vert p_\theta)`,
              name: "Inference gap",
              description:
                "q와 true posterior가 달라 생기는 정확한 차이다.",
            },
          ]}
          assumptions={[
            "q의 support가 posterior의 relevant region을 덮는다.",
            "Expectation gradient를 Monte Carlo로 계산할 수 있다.",
            "KL은 0 이상이므로 ELBO가 lower bound다.",
          ]}
          interpretation="q가 true posterior와 같으면 gap=0이라 ELBO=log p(x)이다. q가 중요한 mode를 놓치면 reconstruction이 좋아 보여도 bound가 느슨할 수 있다."
        />
        <ElboGapViz />
      </section>

      <section id="paper-aevb" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          근거 논문 《Auto-Encoding Variational Bayes》
        </h2>
        <ShortExplainer spec={PAPER_HEAD_SHORT} />
        <CitationBlock
          source="Auto-Encoding Variational Bayes"
          citeKey={1}
          href="https://arxiv.org/abs/1312.6114"
        >
          <strong>문제:</strong> intractable posterior가 있는 latent model을
          학습한다. <strong>기여:</strong> amortized encoder와
          reparameterization estimator를 제시한다. <strong>전제:</strong> 논문의
          differentiable latent family와 estimator다. <strong>근거 범위:</strong>{" "}
          ELBO 유도와 해당 실험이다. <strong>과장 금지:</strong>{" "}
          disentanglement·perceptual quality를 자동으로 보장하지는 않는다.
        </CitationBlock>
      </section>
      <GenerativeFamilyMapReturn current="latent" />
    </div>
  );
}
