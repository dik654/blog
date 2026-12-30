import ContentBoundary from "@/components/articles/content-boundary";
import TermBreakdown from "@/components/articles/term-breakdown";
import ExplainedFormula from "@/components/ui/explained-formula";
import { AutoregressiveFactorViz } from "../generative-theory/viz/ModernGenerativeTheoryViz";
import {
  GenerativeFamilyLocator,
  GenerativeFamilyMapReturn,
} from "../shared/GenerativeFamilyLocator";
import ProbabilityPathViz from "./viz/ProbabilityPathViz";
import ShortExplainer from "@/components/viz/ShortExplainer";
import TrainVsSampleViz from "./viz/TrainVsSampleViz";
import { BOUNDARY_HEAD_SHORT } from "./viz/sectionHeads.shorts";

export default function AutoregressiveGenerativeModelsArticle() {
  return (
    <div className="space-y-16">
      <GenerativeFamilyLocator current="autoregressive" />
      <section id="overview" className="scroll-mt-20">
        <span id="sequence" className="scroll-mt-20" />
        <h2 className="mb-6 text-2xl font-bold">
          자기회귀 모델은 왼쪽부터 한 칸씩 순서대로 생성한다
        </h2>
        <AutoregressiveFactorViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p className="text-lg leading-8">
            <strong>Autoregressive generative model</strong>은 다음 위치의
            distribution을 이미 본 prefix에 조건화한다. 전체 문장 확률을 한
            번에 새로 정의하지 않고 probability chain rule로 쪼개 쓴다.
          </p>
        </div>
        <TermBreakdown
          title="순서를 따라 생기는 세 가지 대상"
          items={[
            {
              term: "Token xₜ",
              description: "Sequence의 t번째 observation이다.",
              example: "‘나는 학교에’ 다음에 오는 token이다.",
              boundary:
                "Image라면 token 자리에 pixel이나 patch를 놓는 ordering이 될 수도 있다.",
            },
            {
              term: "Prefix x₍<t₎",
              description: "현재 위치보다 앞에서 이미 알려진 token 묶음이다.",
              example: "t=4이면 x₁, x₂, x₃이다.",
              boundary:
                "Generation 때는 model이 직전에 뽑은 token도 포함된다.",
            },
            {
              term: "Conditional p(xₜ|x₍<t₎)",
              description:
                "Prefix가 주어졌을 때 다음 token이 따르는 normalized distribution이다.",
              example: "Vocabulary 전체 probability의 합은 1이다.",
              boundary: "Ordering과 model capacity에 따라 결과가 달라진다.",
            },
          ]}
        />
        <ContentBoundary article="autoregressive-generative-models" />
      </section>

      <section id="factorization" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          조건부 확률을 차례로 곱해 결합 확률을 구한다
        </h2>
        <ProbabilityPathViz />
        <ExplainedFormula
          question="왜 sequence probability가 prefix conditional의 곱이 될까?"
          idea={
            <p>
              첫 token이 나올 확률과, 그 결과를 조건으로 둘째 token이 나올 확률은 같은 event path에서 이어서 일어나므로 곱한다.
            </p>
          }
          formula={String.raw`\begin{aligned}q_t&=p_\theta(x_t\mid x_{<t})\\p_\theta(x_{1:T})&=\prod_{t=1}^{T}q_t\end{aligned}`}
          annotatedFormula={String.raw`\begin{aligned}q_1&=\underbrace{p_\theta(x_1)}_{\text{첫 event 확률}}\\q_t&=\underbrace{p_\theta(x_t\mid x_{<t})}_{\text{prefix 뒤 다음 event}}\\p_\theta(x_{1:T})&=\underbrace{\prod_{t=1}^{T}q_t}_{\text{같은 sequence 경로라 곱함}}\\\log p_\theta(x_{1:T})&=\underbrace{\sum_{t=1}^{T}\log q_t}_{\text{확률 곱을 log 합으로}}\end{aligned}`} mobileFormula={String.raw`\begin{gathered}q_1=\underbrace{p_\theta(x_1)}_{\text{첫 event 확률}}\\[8pt]q_t=\underbrace{p_\theta(x_t\mid x_{<t})}_{\text{prefix 뒤 다음 event}}\\[8pt]p_\theta(x_{1:T})=\underbrace{\prod_{t=1}^{T}q_t}_{\substack{\text{같은 sequence}\\[2pt]\text{경로라 곱함}}}\\[8pt]\log p_\theta(x_{1:T})=\underbrace{\sum_{t=1}^{T}\log q_t}_{\substack{\text{확률 곱을}\\[2pt]\text{log 합으로}}}\end{gathered}`}
          operations={[
            {
              expression: String.raw`p(x_1)p(x_2\mid x_1)`,
              annotation: [
                "이어지는 event의 확률을 곱해",
                "두 token의 joint probability를 만든다",
              ],
            },
            {
              expression: String.raw`\prod_{t=1}^{T}`,
              annotation: [
                "같은 conditional 연결을 T번 반복해",
                "전체 sequence 확률을 만든다",
              ],
            },
            {
              expression: String.raw`\log\prod_t`,
              annotation: [
                "log로 product를 sum으로 바꿔",
                "token별 loss를 안정적으로 쌓는다",
              ],
            },
          ]}
          terms={[
            {
              symbol: "T",
              name: "Sequence length",
              description: "평가하거나 생성할 token 수이다.",
            },
            {
              symbol: String.raw`x_{<t}`,
              name: "Prefix",
              description: "t보다 앞선 token 전체이다.",
            },
            {
              symbol: String.raw`p_\theta(x_t\mid x_{<t})`,
              name: "Next-token distribution",
              description: "현재 prefix가 정한 다음 token의 확률이다.",
            },
          ]}
          assumptions={[
            "token ordering과 vocabulary는 고정되어 있다.",
            "각 conditional은 vocabulary 전체에서 normalized된다.",
            "Factorization은 exact하지만 learned conditional이 정확하다는 보장은 없다.",
          ]}
          interpretation="p(x₁=1)=.6, p(x₂=0|x₁=1)=.5이면 sequence (1,0)의 joint probability는 .3이다. 두 event가 같은 경로에서 모두 일어나야 하므로 더하지 않고 곱한다."
        />
      </section>

      <section id="train-sample" className="scroll-mt-20">
        <h2 className="mb-5 text-2xl font-bold">
          학습할 때는 앞의 정답을 알지만 생성할 때는 앞선 결과를 기다린다
        </h2>
        <TrainVsSampleViz />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <p>
            <strong>Teacher forcing</strong>에서는 dataset의 모든 target token이
            이미 있으므로 각 위치 score를 GPU에서 함께 계산할 수 있다.
            생성할 때는 x₁을 뽑아야 x₂의 조건이 생기고, 그래서 T개의 sampling
            decision이 순서대로 이어진다.
          </p>
          <p>
            그러니 exact likelihood가 있다는 것과 low-latency sampling이 가능하다는 것은 서로 다른 장점이다. KV cache는 이전 hidden projection의
            재계산을 줄여 주지만 token dependency 자체를 없애지는 않는다.
          </p>
        </div>
      </section>

      <section id="boundary" className="scroll-mt-20">
        <h2 className="mb-4 text-2xl font-bold">
          생성 순서와 노출 편향, 지연 시간을 함께 기록한다
        </h2>
        <ShortExplainer spec={BOUNDARY_HEAD_SHORT} />
        <div className="prose prose-neutral max-w-none dark:prose-invert">
          <ul>
            <li>
              같은 joint라도 ordering이 다르면 conditional task가 달라진다.
            </li>
            <li>
              Training의 true prefix와 generation의 sampled prefix 사이에
              exposure gap이 생길 수 있다.
            </li>
            <li>
              NLL·tokens/s·time-to-first-token·memory는 별도 열로 평가한다.
            </li>
          </ul>
        </div>
      </section>
      <GenerativeFamilyMapReturn current="autoregressive" />
    </div>
  );
}
