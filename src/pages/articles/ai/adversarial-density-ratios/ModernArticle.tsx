import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import { CitationBlock } from "@/components/ui/citation";
import ExplainedFormula from "@/components/ui/explained-formula";
import { AdversarialRatioViz } from "../generative-theory/viz/ModernGenerativeTheoryViz";
import RealShareViz from "./viz/RealShareViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import { RATIO_TRAINING } from "./viz/training.shorts";
import {
  GenerativeFamilyLocator,
  GenerativeFamilyMapReturn,
} from "../shared/GenerativeFamilyLocator";

export default function AdversarialDensityRatiosArticle() {
  return (
    <div className="space-y-16">
      <GenerativeFamilyLocator current="adversarial" />
      <section id="overview" className="scroll-mt-20">
        <span id="two-sources" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          GAN은 두 sample source를 가려내는 문제에서 출발한다
        </h2>
        <AdversarialRatioViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Adversarial density-ratio signal</strong>은 generator의
            normalized density를 직접 계산하지 않는다. 대신 real sample과 generated
            sample이 같은 위치 x에 얼마나 모이는지를 discriminator가 비교해
            주는데, 그것이 이 신호다.
          </p>
        </div>
        <TermBreakdown
          title="두 source와 하나의 판별 함수"
          items={[
            {
              term: "Real distribution p_data",
              description: "Dataset sample이 온 source다.",
              example: "실제 얼굴 image 분포다.",
              boundary:
                "유한 dataset histogram과 population distribution을 구분한다.",
            },
            {
              term: "Generated distribution p_g",
              description: "z를 generator G에 넣어 만든 sample source다.",
              example: "x=G(z), z∼p(z)다.",
              boundary: "Normalized p_g(x)를 직접 계산할 필요는 없다.",
            },
            {
              term: "Discriminator D(x)",
              description: "입력 x가 real source에서 왔을 확률을 추정한다.",
              example: "D=.75는 local real 비율 신호다.",
              boundary: "모델 capacity와 optimization 상태에 의존한다.",
            },
          ]}
        />
        <ContentBoundary article="adversarial-density-ratios" />
      </section>

      <section id="optimal-ratio" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          두 density의 합으로 나누는 이유: source 확률로 정규화하기
        </h2>
        <RealShareViz />
        <ExplainedFormula
          question="왜 optimal discriminator는 p_data를 p_data+p_g로 나눌까?"
          idea={
            <p>
              같은 x가 real 또는 generated 두 source 중 하나에서 왔다고 보고,
              real contribution을 가능한 두 contribution의 합으로 나누면
              posterior source probability가 되기 때문이다.
            </p>
          }
          formula={String.raw`\begin{aligned}m(x)&=p_{\mathrm{data}}(x)+p_g(x)\\D^*(x)&=p_{\mathrm{data}}(x)/m(x)\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}m(x)&=\underbrace{p_{\mathrm{data}}(x)+p_g(x)}_{\text{두 source contribution의 합}}\\D^*(x)&=\underbrace{p_{\mathrm{data}}(x)/m(x)}_{\text{전체 중 real 몫으로 정규화}}\end{aligned}`}
          operations={[
            {
              expression: String.raw`p_{\mathrm{data}}(x)+p_g(x)`,
              annotation: [
                "두 source의 local density를 더해",
                "x가 나올 전체 contribution 계산",
              ],
            },
            {
              expression: String.raw`p_{\mathrm{data}}(x)/m(x)`,
              annotation: [
                "real contribution을 전체로 나눠",
                "real source posterior로 정규화",
              ],
            },
          ]}
          terms={[
            {
              symbol: String.raw`p_{\mathrm{data}}(x)`,
              name: "Real density",
              description: "x 부근의 real source density다.",
            },
            {
              symbol: String.raw`p_g(x)`,
              name: "Generated density",
              description: "x 부근의 generator source density다.",
            },
            {
              symbol: String.raw`D^*(x)`,
              name: "Pointwise optimal discriminator",
              description:
                "고정 generator에서 얻는 이상적 source probability다.",
            },
          ]}
          assumptions={[
            "Real과 generated source를 같은 prior weight로 sampling한다.",
            "Discriminator가 임의의 pointwise function을 표현할 수 있다.",
            "Generator를 고정하고 discriminator optimum을 계산한다.",
          ]}
          interpretation="Local density 비가 3:1이면 D*=3/(3+1)=.75다. 두 density가 같으면 .5지만, 덜 학습됐거나 상수인 discriminator가 내는 .5는 equality의 증거가 아니다."
        />
      </section>

      <section id="training-boundary" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          이상적 ratio와 실제 alternating training은 따로 본다
        </h2>
        <ShortExplainer spec={RATIO_TRAINING} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            Pointwise optimum을 original minimax value에 대입하면 Jensen–Shannon
            divergence와 연결된다. 하지만 finite network와 mini-batch를 쓰고 두
            optimizer가 함께 움직이는 실제 game에서는 non-convergence와 mode
            collapse가 생길 수 있다.
          </p>
          <p>
            Generator loss, detach, Lipschitz critic과 stabilization은{" "}
            <a href="/cs/ai/gan">GAN 기초</a>와 후속 글에서 다룬다. 여기서는
            density-ratio 신호가 왜 생기는지까지만 본다.
          </p>
        </div>
      </section>

      <section id="paper-gan" className="scroll-mt-20">
        <CitationBlock
          source="Generative Adversarial Nets"
          citeKey={1}
          href="https://arxiv.org/abs/1406.2661"
        >
          <strong>문제:</strong> normalized generator likelihood 없이 분포 학습.{" "}
          <strong>기여:</strong> minimax game과 optimal discriminator 분석.{" "}
          <strong>전제:</strong> 충분한 capacity와 pointwise optimum.{" "}
          <strong>근거 범위:</strong> 원 정리와 논문 실험.{" "}
          <strong>과장 금지:</strong> finite alternating training의 수렴 보장은 아니다.
        </CitationBlock>
      </section>
      <GenerativeFamilyMapReturn current="adversarial" />
    </div>
  );
}
