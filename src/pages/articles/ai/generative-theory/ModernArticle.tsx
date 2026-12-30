import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { GenerativeMapViz } from "./viz/ModernGenerativeTheoryViz";
import LikelihoodToNllViz from "./viz/LikelihoodToNllViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { TRACTABILITY_HEAD_SHORT, FAMILY_MAP_HEAD_SHORT } from "./viz/sectionHeads.shorts";
import {
  GenerativeFamilyLocator,
  GenerativeFamilyMapReturn,
} from "../shared/GenerativeFamilyLocator";

export default function GenerativeTheoryArticle() {
  return (
    <div className="space-y-16">
      <GenerativeFamilyLocator current="map" />
      <section id="overview" className="scroll-mt-20">
        <h2 className="mb-6 text-2xl font-bold">
          무엇이 나올 수 있는지부터 정한다
        </h2>
        <GenerativeMapViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Generative model</strong>은 관측한 sample 하나를 그대로
            복사하는 함수가 아니라, 나올 수 있는 observation 전체에
            probability 또는 sampling rule을 두는 모델이다. 어떤 model family를
            쓸지 고르기 전에 observation과 condition이 어떤 형태인지부터
            고정해야 하는 까닭이 여기에 있다.
          </p>
        </div>
        <TermBreakdown
          title="생성 문제를 이루는 네 요소를 하나씩 고정한다"
          items={[
            {
              term: "Observation x",
              description: "모델이 확률을 매기거나 새로 생성할 대상이다.",
              example: "256×256 RGB image 또는 token sequence이다.",
              boundary: "해상도·tokenization·값 범위까지 support에 포함한다.",
            },
            {
              term: "Condition c",
              description: "생성 범위를 좁히는 추가 입력이다.",
              example: "‘검은 고양이’ prompt나 class label이다.",
              boundary: "Condition이 없으면 p(x), 있으면 p(x|c)로 구분한다.",
            },
            {
              term: "Distribution",
              description:
                "가능한 x마다 probability mass 또는 density를 두는 규칙이다.",
              example: "고양이처럼 보이는 여러 image 영역에 mass를 둔다.",
              boundary: "Training sample 목록 자체와 distribution은 다르다.",
            },
            {
              term: "New sample",
              description:
                "학습 뒤 distribution에서 뽑은 새로운 observation이다.",
              example: "Dataset에 없던 검은 고양이 image이다.",
              boundary:
                "새롭다는 사실만으로 quality·안전·저작권을 보장하지 않는다.",
            },
          ]}
        />
        <ContentBoundary article="generative-theory" />
      </section>

      <section id="tractability" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          계산할 수 있다는 말은 무엇을 뜻할까
        </h2>
        <ShortExplainer spec={TRACTABILITY_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Tractable</strong>은 수학적으로 존재한다는 뜻이 아니라,
            학습·평가·생성 중 필요한 양을 실제 시간과 메모리 안에서 계산할 수
            있다는 뜻이다. Density 평가, latent inference, 새 sample 생성은
            서로 다른 기능이어서, 이 가운데 무엇을 직접 계산하게 만들었는지에
            따라 아래 갈래가 나뉜다.
          </p>
          <ul>
            <li>
              <strong>Autoregressive:</strong> exact conditional likelihood를
              얻는 대신 순서대로 생성한다.
            </li>
            <li>
              <strong>Latent variable:</strong> 숨은 원인을 적분하고, 어려우면
              posterior를 근사한다.
            </li>
            <li>
              <strong>Flow:</strong> exact density를 얻으려고 가역 변환을
              쓴다.
            </li>
            <li>
              <strong>GAN·score:</strong> normalized density 대신 비교 또는 방향
              신호를 배운다.
            </li>
          </ul>
        </div>
      </section>

      <section id="evaluation" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          우도만으로는 생성 품질을 어디까지 평가할 수 있을까?
        </h2>
        <LikelihoodToNllViz />
        <ExplainedFormula
          question="여러 observation에 model이 준 probability를 하나의 학습 점수로 어떻게 모을까?"
          idea={
            <p>
              독립인 관측값들의 확률을 곱한다. 작은 숫자를 계속 곱하는 대신 로그를 더하고, 부호를 바꾼 다음 관측 수로 나눈다.
            </p>
          }
          formula={String.raw`\begin{aligned}\mathcal L&=\prod_{i=1}^{N}p_\theta(x_i)\\\ell&=\log\mathcal L\\\operatorname{NLL}&=-\ell/N\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}\mathcal L&=\underbrace{\prod_{i=1}^{N}p_\theta(x_i)}_{\text{모든 sample event라 곱함}}\\\ell&=\underbrace{\sum_{i=1}^{N}\log p_\theta(x_i)}_{\text{확률 곱을 log 합으로}}\\\operatorname{NLL}&=\underbrace{-\ell/N}_{\text{부호 반전 후 sample 평균}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`\prod_i p_\theta(x_i)`,
              annotation: [
                "독립 sample 확률을 곱해",
                "dataset 전체 likelihood 구성",
              ],
            },
            {
              expression: String.raw`\sum_i\log p_\theta(x_i)`,
              annotation: [
                "log로 product를 sum으로 바꿔",
                "underflow 없이 누적",
              ],
            },
            {
              expression: String.raw`-\ell/N`,
              annotation: [
                "부호를 뒤집고 sample 수로 나눠",
                "작을수록 좋은 평균 NLL 구성",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`p_\theta(x_i)`,
              name: "Observation probability",
              description:
                "Parameter θ의 model이 i번째 data에 준 mass 또는 density이다.",
            },
            {
              symbol: "N",
              name: "Dataset size",
              description: "같은 평가 계약으로 점수화한 observation 수이다.",
            },
            {
              symbol: String.raw`\mathcal L`,
              name: "Likelihood",
              description:
                "관측 dataset을 model parameter의 함수로 읽은 값이다.",
            },
          ]}
          assumptions={[
            "같은 평가 기준으로 각 표본을 독립적으로 평가한다. 표본마다 조건 cᵢ가 주어진 예에서는 식의 pθ(xᵢ)를 pθ(xᵢ|cᵢ)로 읽는다.",
            "Continuous density 값은 probability mass와 단위가 다르다.",
            "NLL만으로 perceptual quality·coverage·condition fidelity를 결론내리지 않는다.",
          ]}
          interpretation="서로 다른 조건에서 관측한 값의 확률이 각각 .8과 .25라면 likelihood=.2, log-likelihood≈−1.609, 평균 NLL≈.805이다. 같은 숫자만으로 image가 더 자연스러운지는 알 수 없다."
        />
      </section>

      <section id="family-map" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          필요한 연산은 어느 글이 맡을까
        </h2>
        <ShortExplainer spec={FAMILY_MAP_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Sequence likelihood는{" "}
            <a href="/cs/ai/autoregressive-generative-models">자기회귀 글</a>에서,
            숨은 원인과 ELBO는{" "}
            <a href="/cs/ai/latent-variable-generative-models">잠재변수 글</a>에서,
            가역 density는 <a href="/cs/ai/normalizing-flows">flow 글</a>에서
            이어 다룬다. GAN의 비교 신호와 score는 각각 별도 글에서 시작한다.
          </p>
        </div>
      </section>
      <GenerativeFamilyMapReturn current="map" />
    </div>
  );
}
